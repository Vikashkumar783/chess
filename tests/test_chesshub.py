import json
import os
import socket
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
import uuid

import chess
import pytest
import uvicorn
from websockets.sync.client import connect as ws_connect

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
from backend.main import app
from backend.database import users_collection, games_collection


def _free_port() -> int:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


@pytest.fixture(scope="module")
def live_server():
    port = _free_port()
    config = uvicorn.Config(app, host="127.0.0.1", port=port, log_level="warning")
    server = uvicorn.Server(config)
    thread = threading.Thread(target=server.run, daemon=True)
    thread.start()

    base_url = f"http://127.0.0.1:{port}"
    ws_base = f"ws://127.0.0.1:{port}"
    deadline = time.time() + 8
    while time.time() < deadline:
        try:
            with urllib.request.urlopen(f"{base_url}/api/health", timeout=1) as resp:
                if resp.status == 200:
                    break
        except Exception:
            time.sleep(0.1)
    else:
        raise RuntimeError("Live test server failed to start")

    yield base_url, ws_base
    server.should_exit = True
    thread.join(timeout=3)


def _http_json(url: str, method: str = "GET", payload=None):
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    headers = {"Content-Type": "application/json"} if payload is not None else {}
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=5) as resp:
            return resp.status, json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        return e.code, json.loads(e.read().decode("utf-8"))


def test_health_and_static_assets(live_server):
    base_url, _ = live_server
    status, body = _http_json(f"{base_url}/api/health")
    assert status == 200
    assert body["status"] == "ok"

    for path in [
        "/",
        "/manifest.json",
        "/sw.js",
        "/privacy",
        "/privacy.html",
        "/css/style.css",
        "/js/config.js",
        "/js/admob.js",
        "/js/chess.min.js",
        "/js/local-engine.js",
        "/js/app.js",
        "/icons/icon-192.svg",
        "/icons/icon-512.svg",
    ]:
        with urllib.request.urlopen(f"{base_url}{path}", timeout=5) as resp:
            assert resp.status == 200, f"Failed asset {path}: {resp.status}"


def test_engine_evaluate_and_bot_moves(live_server):
    base_url, _ = live_server
    start_fen = chess.STARTING_FEN
    status, data = _http_json(f"{base_url}/api/engine/evaluate", "POST", {"fen": start_fen})
    assert status == 200
    assert "score" in data and "eval_text" in data and "win_rate" in data

    # Mate in 1 position: White Queen on h5 -> Qxf7#
    mate_in_1_fen = "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4"
    status, data = _http_json(f"{base_url}/api/engine/evaluate", "POST", {"fen": mate_in_1_fen})
    assert status == 200
    assert data["eval_text"] == "+M1"

    for diff in ("beginner", "intermediate", "master"):
        status, body = _http_json(f"{base_url}/api/bot/move", "POST", {"fen": start_fen, "difficulty": diff})
        assert status == 200
        assert "uci" in body and len(body["uci"]) >= 4
        b = chess.Board(start_fen)
        assert chess.Move.from_uci(body["uci"]) in b.legal_moves

    status, body = _http_json(f"{base_url}/api/bot/move", "POST", {"fen": mate_in_1_fen, "difficulty": "beginner"})
    assert status == 200
    assert body["uci"] == "h5f7"
    assert body["is_checkmate"] is True


def test_auth_profile_game_save_and_leaderboard(live_server):
    base_url, _ = live_server
    uid = uuid.uuid4().hex[:8]
    uname = f"TestUser_{uid}"
    renamed = f"Renamed_{uid}"
    game_id = None

    try:
        status, body = _http_json(f"{base_url}/api/auth/check-username?username={urllib.parse.quote(uname)}")
        assert status == 200 and body["available"] is True

        status, body = _http_json(f"{base_url}/api/auth/check-username?username=Guest")
        assert status == 200 and body["available"] is False

        status, reg_data = _http_json(f"{base_url}/api/auth/register", "POST", {
            "username": uname,
            "password": "secret123",
            "email": f"{uname}@example.com",
            "skill_level": "intermediate",
            "avatar": "🐴",
        })
        assert status == 200 and reg_data["user"]["elo"] == 1500

        status, login_data = _http_json(f"{base_url}/api/auth/login", "POST", {
            "username": uname,
            "password": "secret123",
        })
        assert status == 200 and login_data["user"]["username"] == uname

        status, prof_data = _http_json(f"{base_url}/api/user/profile", "PUT", {
            "old_username": uname,
            "new_username": renamed,
        })
        assert status == 200 and prof_data["user"]["username"] == renamed

        status, save_data = _http_json(f"{base_url}/api/games/save", "POST", {
            "white_player": renamed,
            "black_player": "Marko (Bot)",
            "result": "1-0",
            "pgn": "1. e4 e5 2. Qh5 Nc6 3. Bc4 Nf6 4. Qxf7#",
            "moves_count": 7,
            "mode": "bot",
        })
        assert status == 200
        game_id = save_data["id"]

        status, user_data = _http_json(f"{base_url}/api/user/{urllib.parse.quote(renamed)}")
        assert status == 200
        assert user_data["elo"] == 1505
        assert user_data["wins"] == 1

        status, lb_data = _http_json(f"{base_url}/api/leaderboard")
        assert status == 200
        names = [u["username"].lower() for u in lb_data]
        assert "guest" not in names

        if game_id not in ("local_offline_id", "error_saving_id"):
            status, detail = _http_json(f"{base_url}/api/games/{game_id}")
            assert status == 200
            assert detail["white_player"] == renamed

        # Account deletion: wrong password rejected, valid password deletes & anonymizes
        status, bad_del = _http_json(f"{base_url}/api/auth/delete-account", "POST", {
            "username": renamed,
            "password": "wrongpassword",
        })
        assert status == 400 and "error" in bad_del

        status, ok_del = _http_json(f"{base_url}/api/auth/delete-account", "POST", {
            "username": renamed,
            "password": "secret123",
        })
        assert status == 200 and ok_del["deleted"] == renamed

        status, post_del_login = _http_json(f"{base_url}/api/auth/login", "POST", {
            "username": renamed,
            "password": "secret123",
        })
        assert status == 400

        if game_id not in ("local_offline_id", "error_saving_id"):
            status, detail_after = _http_json(f"{base_url}/api/games/{game_id}")
            assert status == 200
            assert detail_after["white_player"] == "Deleted User"
    finally:
        if users_collection is not None:
            users_collection.delete_many({"username": {"$in": [uname, renamed]}})
        if games_collection is not None:
            if game_id and game_id not in ("local_offline_id", "error_saving_id"):
                from bson import ObjectId
                games_collection.delete_one({"_id": ObjectId(game_id)})
            else:
                games_collection.delete_many({"white_player": {"$in": [uname, renamed]}})


def test_multiplayer_websocket_flow(live_server):
    _, ws_base = live_server
    room_id = f"TEST-{uuid.uuid4().hex[:6].upper()}"
    try:
        with ws_connect(f"{ws_base}/ws/room/{room_id}?username=Guest&time_control=300") as ws_w:
            init_w = json.loads(ws_w.recv())
            assert init_w["type"] == "init" and init_w["assigned_color"] == "w"
            joined_w = json.loads(ws_w.recv())
            assert joined_w["type"] == "player_joined"

            with ws_connect(f"{ws_base}/ws/room/{room_id}?username=Guest&time_control=300") as ws_b:
                init_b = json.loads(ws_b.recv())
                assert init_b["type"] == "init" and init_b["assigned_color"] == "b" and init_b["ready"] is True

                joined_w2 = json.loads(ws_w.recv())
                assert joined_w2["type"] == "player_joined" and joined_w2["ready"] is True
                joined_b2 = json.loads(ws_b.recv())
                assert joined_b2["type"] == "player_joined" and joined_b2["ready"] is True

                # Black tries moving out of turn
                ws_b.send(json.dumps({"type": "move", "uci": "e7e5"}))
                err = json.loads(ws_b.recv())
                assert err["type"] == "error"

                # White plays e2e4
                ws_w.send(json.dumps({"type": "move", "uci": "e2e4"}))
                mv_w = json.loads(ws_w.recv())
                mv_b = json.loads(ws_b.recv())
                assert mv_w["type"] == "move" and mv_w["san"] == "e4"
                assert mv_b["type"] == "move" and mv_b["san"] == "e4"

                # Chat message
                ws_w.send(json.dumps({"type": "chat", "message": "GLHF!"}))
                cw = json.loads(ws_w.recv())
                cb = json.loads(ws_b.recv())
                assert cw["type"] == "chat" and cw["message"] == "GLHF!"
                assert cb["type"] == "chat" and cb["message"] == "GLHF!"

                # Resign + Rematch
                ws_b.send(json.dumps({"type": "resign"}))
                go_w = json.loads(ws_w.recv())
                go_b = json.loads(ws_b.recv())
                assert go_w["type"] == "game_over" and go_w["result"] == "1-0"
                assert go_b["type"] == "game_over" and go_b["result"] == "1-0"

                ws_w.send(json.dumps({"type": "rematch_offer"}))
                ro_b = json.loads(ws_b.recv())
                assert ro_b["type"] == "rematch_offered"

                ws_b.send(json.dumps({"type": "rematch_offer"}))
                rs_w = json.loads(ws_w.recv())
                rs_b = json.loads(ws_b.recv())
                assert rs_w["type"] == "rematch_started"
                assert rs_b["type"] == "rematch_started"
    finally:
        if games_collection is not None:
            games_collection.delete_many({"white_player": "Guest", "black_player": "Guest", "mode": "multiplayer"})
