import os
import time
import datetime
from typing import Optional
import chess
from fastapi import FastAPI, WebSocket, WebSocketDisconnect, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, JSONResponse
from pydantic import BaseModel

from .database import (
    save_game,
    get_recent_games,
    get_game_by_id,
    get_leaderboard,
    get_or_create_user,
    register_user,
    authenticate_user,
    check_username_available,
    update_username,
    delete_user_account
)
from .engine import get_best_move, evaluate_position
from .rooms import room_manager

app = FastAPI(title="ChessMaster Online Platform", version="2.1")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request Models
class BotMoveRequest(BaseModel):
    fen: str
    difficulty: str = "intermediate"

class EvaluateRequest(BaseModel):
    fen: str

class RegisterRequest(BaseModel):
    username: str
    password: str
    email: Optional[str] = ""
    skill_level: Optional[str] = "beginner"
    avatar: Optional[str] = "♟️"

class LoginRequest(BaseModel):
    username: str
    password: str

class SaveGameRequest(BaseModel):
    white_player: str
    black_player: str
    result: str # "1-0", "0-1", "1/2-1/2"
    pgn: str
    moves_count: int
    mode: str = "bot"

class UpdateProfileRequest(BaseModel):
    old_username: str
    new_username: str

class DeleteAccountRequest(BaseModel):
    username: str
    password: str

def _save_room_game(room, result: str, reason: str):
    save_game({
        "white_player": room.usernames.get("w", "White"),
        "black_player": room.usernames.get("b", "Black"),
        "result": result,
        "pgn": room.get_pgn(),
        "moves_count": len(room.pgn_moves),
        "mode": "multiplayer",
        "reason": reason
    })

@app.get("/api/health")
def api_health():
    return {"status": "ok", "version": "2.1"}

@app.get("/api/auth/check-username")
def api_check_username(username: str):
    available = check_username_available(username)
    return {"username": username, "available": available}

@app.post("/api/auth/register")
def api_register(req: RegisterRequest):
    res = register_user(
        username=req.username,
        password=req.password,
        email=req.email or "",
        skill_level=req.skill_level or "beginner",
        avatar=req.avatar or "♟️"
    )
    if "error" in res:
        return JSONResponse(status_code=400, content=res)
    return res

@app.post("/api/auth/login")
def api_login(req: LoginRequest):
    res = authenticate_user(req.username, req.password)
    if "error" in res:
        return JSONResponse(status_code=400, content=res)
    return res

@app.post("/api/auth/delete-account")
def api_delete_account(req: DeleteAccountRequest):
    res = delete_user_account(req.username, req.password)
    if "error" in res:
        return JSONResponse(status_code=400, content=res)
    return res

@app.post("/api/bot/move")
def bot_move(req: BotMoveRequest):
    move_uci = get_best_move(req.fen, req.difficulty)
    if not move_uci:
        return {"error": "No legal moves or game over"}
    
    try:
        b = chess.Board(req.fen)
        move = chess.Move.from_uci(move_uci)
        san = b.san(move)
        b.push(move)
        
        return {
            "uci": move_uci,
            "from": move_uci[:2],
            "to": move_uci[2:4],
            "promotion": move_uci[4:] if len(move_uci) > 4 else None,
            "san": san,
            "fen_after": b.fen(),
            "is_checkmate": b.is_checkmate(),
            "is_check": b.is_check(),
            "is_draw": b.is_stalemate() or b.is_insufficient_material() or b.can_claim_fifty_moves() or b.can_claim_threefold_repetition()
        }
    except Exception as e:
        return {"error": str(e)}

@app.post("/api/engine/evaluate")
def engine_evaluate(req: EvaluateRequest):
    return evaluate_position(req.fen)

@app.post("/api/games/save")
def api_save_game(req: SaveGameRequest):
    game_id = save_game(req.model_dump())
    return {"status": "saved", "id": game_id}

@app.get("/api/games")
def api_games():
    return get_recent_games()

@app.get("/api/games/{game_id}")
def api_game_detail(game_id: str):
    game = get_game_by_id(game_id)
    if not game:
        return JSONResponse(status_code=404, content={"error": "Game not found"})
    return game

@app.get("/api/leaderboard")
def api_leaderboard():
    return get_leaderboard()

@app.get("/api/user/{username}")
def api_user(username: str):
    user = get_or_create_user(username)
    total = user.get("wins", 0) + user.get("losses", 0) + user.get("draws", 0)
    user["winrate"] = round((user.get("wins", 0) / total * 100), 1) if total > 0 else 0
    user["total_games"] = total
    return user

@app.put("/api/user/profile")
def api_update_profile(req: UpdateProfileRequest):
    res = update_username(req.old_username, req.new_username)
    if "error" in res:
        return JSONResponse(status_code=400, content=res)
    return res

# WebSocket for Multiplayer Live Play
@app.websocket("/ws/room/{room_id}")
async def websocket_room(
    websocket: WebSocket,
    room_id: str,
    username: str = Query("Guest"),
    time_control: int = Query(300)
):
    await websocket.accept()
    room = room_manager.get_or_create_room(room_id)
    
    # Assign color: White -> Black -> Spectator
    if "w" not in room.players:
        color = "w"
    elif "b" not in room.players:
        color = "b"
    else:
        color = "spectator"
        
    user_data = get_or_create_user(username)
    user_elo = user_data.get("elo", 1200)

    if color in ["w", "b"]:
        room.players[color] = websocket
        room.usernames[color] = username
        room.ratings[color] = user_elo
    else:
        room.spectators.append(websocket)
        
    # Start game if both players connected and not yet started
    if "w" in room.players and "b" in room.players and not room.is_started:
        room.start_game(time_control)

    # Send initial state to the connecting client
    await websocket.send_json({
        "type": "init",
        "assigned_color": color,
        "state": room.get_state(),
        "chat_history": room.chat_history[-30:],
        "ready": len(room.players) >= 2
    })
    
    # Notify room of player joined
    await room.broadcast({
        "type": "player_joined",
        "color": color,
        "username": username,
        "rating": user_elo,
        "ready": len(room.players) >= 2,
        "state": room.get_state()
    })
    
    try:
        while True:
            data = await websocket.receive_json()
            action = data.get("type")
            
            # Check clock timeout periodically
            timed_out_color = room.check_timeout()
            if timed_out_color and not room.is_game_over:
                winner_color = "b" if timed_out_color == "w" else "w"
                winner_name = room.usernames[winner_color]
                result = "0-1" if timed_out_color == "w" else "1-0"
                reason = f"{room.usernames[timed_out_color]} ran out of time. {winner_name} wins!"
                
                room.is_game_over = True
                room.result = result
                room.winner = winner_name
                room.game_over_reason = reason
                
                # Save to database
                _save_room_game(room, result, reason)
                
                await room.broadcast({
                    "type": "game_over",
                    "result": result,
                    "winner": winner_name,
                    "reason": reason,
                    "clocks": room.get_current_clocks()
                })
                continue

            if action == "move":
                if room.is_game_over:
                    await websocket.send_json({"type": "error", "message": "Game is already over"})
                    continue

                # Turn validation
                current_turn = "w" if room.board.turn == chess.WHITE else "b"
                if color != current_turn:
                    await websocket.send_json({"type": "error", "message": "Not your turn"})
                    continue
                    
                uci = data.get("uci")
                if not uci:
                    continue

                try:
                    move = chess.Move.from_uci(uci)
                    if move in room.board.legal_moves:
                        san = room.board.san(move)
                        room.update_clock_on_move(color)
                        room.board.push(move)
                        room.pgn_moves.append(san)
                        room.uci_moves.append(uci)
                        
                        is_checkmate = room.board.is_checkmate()
                        is_check = room.board.is_check()
                        is_draw = (
                            room.board.is_stalemate() or
                            room.board.is_insufficient_material() or
                            room.board.can_claim_fifty_moves() or
                            room.board.can_claim_threefold_repetition()
                        )
                        
                        game_over_info = None
                        if is_checkmate:
                            winner_color = color
                            winner_name = room.usernames[winner_color]
                            result = "1-0" if winner_color == "w" else "0-1"
                            reason = f"Checkmate! {winner_name} wins."
                            
                            room.is_game_over = True
                            room.result = result
                            room.winner = winner_name
                            room.game_over_reason = reason
                            
                            _save_room_game(room, result, reason)
                            game_over_info = {"result": result, "winner": winner_name, "reason": reason}
                            
                        elif is_draw:
                            result = "1/2-1/2"
                            reason = "Game drawn by stalemate / insufficient material / repetition."
                            room.is_game_over = True
                            room.result = result
                            room.winner = "Draw"
                            room.game_over_reason = reason
                            
                            _save_room_game(room, result, reason)
                            game_over_info = {"result": result, "winner": "Draw", "reason": reason}

                        # Broadcast move to all players & spectators
                        await room.broadcast({
                            "type": "move",
                            "color": color,
                            "from": uci[:2],
                            "to": uci[2:4],
                            "promotion": uci[4:] if len(uci) > 4 else None,
                            "uci": uci,
                            "san": san,
                            "fen": room.board.fen(),
                            "turn": "w" if room.board.turn == chess.WHITE else "b",
                            "is_checkmate": is_checkmate,
                            "is_check": is_check,
                            "is_draw": is_draw,
                            "clocks": room.get_current_clocks(),
                            "game_over": game_over_info
                        })
                    else:
                        await websocket.send_json({"type": "error", "message": "Illegal move"})
                except Exception as e:
                    await websocket.send_json({"type": "error", "message": str(e)})

            elif action == "chat":
                msg = data.get("message", "").strip()
                if msg:
                    chat_entry = {
                        "type": "chat",
                        "sender": room.usernames.get(color, username),
                        "color": color,
                        "message": msg[:200],
                        "time": datetime.datetime.now().strftime("%H:%M")
                    }
                    room.chat_history.append(chat_entry)
                    if len(room.chat_history) > 50:
                        room.chat_history.pop(0)
                    await room.broadcast(chat_entry)

            elif action == "resign":
                if color in ["w", "b"] and not room.is_game_over:
                    winner_color = "b" if color == "w" else "w"
                    winner_name = room.usernames[winner_color]
                    result = "0-1" if color == "w" else "1-0"
                    reason = f"{room.usernames[color]} resigned. {winner_name} wins!"
                    
                    room.is_game_over = True
                    room.result = result
                    room.winner = winner_name
                    room.game_over_reason = reason
                    
                    _save_room_game(room, result, reason)
                    
                    await room.broadcast({
                        "type": "game_over",
                        "result": result,
                        "winner": winner_name,
                        "reason": reason
                    })

            elif action == "draw_offer":
                if color in ["w", "b"] and not room.is_game_over:
                    room.draw_offered_by = color
                    await room.broadcast_to_others(websocket, {
                        "type": "draw_offered",
                        "from_color": color,
                        "from_username": room.usernames[color]
                    })

            elif action == "draw_response":
                if color in ["w", "b"] and room.draw_offered_by and room.draw_offered_by != color:
                    accept = data.get("accept", False)
                    if accept and not room.is_game_over:
                        result = "1/2-1/2"
                        reason = "Game drawn by mutual agreement."
                        room.is_game_over = True
                        room.result = result
                        room.winner = "Draw"
                        room.game_over_reason = reason
                        
                        _save_room_game(room, result, reason)
                        
                        await room.broadcast({
                            "type": "game_over",
                            "result": result,
                            "winner": "Draw",
                            "reason": reason
                        })
                    else:
                        room.draw_offered_by = None
                        await room.broadcast_to_others(websocket, {
                            "type": "draw_declined",
                            "by_username": room.usernames[color]
                        })

            elif action == "rematch_offer":
                if color in ["w", "b"]:
                    room.rematch_votes.add(color)
                    if len(room.rematch_votes) >= 2:
                        # Both players agree to rematch -> swap colors and restart
                        ws_w = room.players.get("w")
                        ws_b = room.players.get("b")
                        u_w = room.usernames.get("w")
                        u_b = room.usernames.get("b")
                        r_w = room.ratings.get("w")
                        r_b = room.ratings.get("b")
                        
                        # Swap colors
                        room.players = {"w": ws_b, "b": ws_w}
                        room.usernames = {"w": u_b, "b": u_w}
                        room.ratings = {"w": r_b, "b": r_w}
                        
                        room.start_game()
                        
                        await room.broadcast({
                            "type": "rematch_started",
                            "state": room.get_state()
                        })
                    else:
                        await room.broadcast_to_others(websocket, {
                            "type": "rematch_offered",
                            "from_username": room.usernames[color]
                        })

            elif action == "ping_clock":
                await websocket.send_json({
                    "type": "clock_sync",
                    "clocks": room.get_current_clocks()
                })
                
    except WebSocketDisconnect:
        removed_color = room_manager.remove_player(room_id, websocket)
        await room.broadcast({
            "type": "player_left",
            "color": removed_color or color,
            "username": username
        })

# Mount static frontend (both /static/* and root-relative /css, /js, /icons for Capacitor & PWA compatibility)
static_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "static")
app.mount("/static", StaticFiles(directory=static_dir), name="static")
app.mount("/css", StaticFiles(directory=os.path.join(static_dir, "css")), name="css")
app.mount("/js", StaticFiles(directory=os.path.join(static_dir, "js")), name="js")
app.mount("/icons", StaticFiles(directory=os.path.join(static_dir, "icons")), name="icons")

@app.get("/manifest.json")
def manifest():
    return FileResponse(
        os.path.join(static_dir, "manifest.json"),
        media_type="application/manifest+json",
        headers={"Cache-Control": "no-cache"}
    )

@app.get("/sw.js")
def service_worker():
    return FileResponse(
        os.path.join(static_dir, "sw.js"),
        media_type="application/javascript",
        headers={"Cache-Control": "no-cache, no-store, must-revalidate"}
    )

@app.get("/privacy")
@app.get("/privacy.html")
def privacy_policy():
    return FileResponse(
        os.path.join(static_dir, "privacy.html"),
        media_type="text/html",
        headers={"Cache-Control": "no-cache"}
    )

@app.api_route("/", methods=["GET", "HEAD"])
def index():
    return FileResponse(
        os.path.join(static_dir, "index.html"),
        headers={"Cache-Control": "no-cache, no-store, must-revalidate"}
    )
