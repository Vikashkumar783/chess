import datetime
import os
import re
from bson import ObjectId
import certifi
from pymongo import MongoClient
import bcrypt

GUEST_NAMES = {"guest", "anonymous", "white", "black"}

def _exact_ci(value: str) -> dict:
    return {"$regex": f"^{re.escape(value)}$", "$options": "i"}

def _is_guest_or_bot(name: str) -> bool:
    if not name:
        return True
    low = name.strip().lower()
    return low in GUEST_NAMES or "bot" in low or low == "master ai" or low.endswith(" ai")

# MongoDB Client setup (supports MongoDB Atlas / cloud env vars)
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/")
MONGO_DB_NAME = os.getenv("MONGO_DB_NAME", "chess_platform")
try:
    client_kwargs = {"serverSelectionTimeoutMS": 5000}
    if MONGO_URI.startswith("mongodb+srv://") or "mongodb.net" in MONGO_URI:
        client_kwargs["tlsCAFile"] = certifi.where()
    client = MongoClient(MONGO_URI, **client_kwargs)
    db = client[MONGO_DB_NAME]
    games_collection = db["games"]
    users_collection = db["users"]
except Exception as e:
    print(f"MongoDB connection initialization warning: {e}")
    client = None
    db = None
    games_collection = None
    users_collection = None

def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

def verify_password(password: str, hashed: str) -> bool:
    try:
        return bcrypt.checkpw(password.encode('utf-8'), hashed.encode('utf-8'))
    except Exception:
        return False

def check_username_available(username: str) -> bool:
    username = username.strip()
    if not username or len(username) < 3 or _is_guest_or_bot(username) or users_collection is None:
        return False
    try:
        existing = users_collection.find_one({"username": _exact_ci(username)})
        return existing is None
    except Exception:
        return True

def register_user(username: str, password: str, email: str = "", skill_level: str = "beginner", avatar: str = "♟️"):
    username = username.strip()
    if not username or len(username) < 3:
        return {"error": "Username must be at least 3 characters"}
    if _is_guest_or_bot(username):
        return {"error": "That username is reserved"}
    if not password or len(password) < 4:
        return {"error": "Password must be at least 4 characters"}

    if users_collection is None:
        return {"error": "Database unavailable"}

    # Chess.com-style starting Elo based on user skill selection
    elo_map = {
        "new": 800,
        "beginner": 1200,
        "intermediate": 1500,
        "advanced": 1800
    }
    starting_elo = elo_map.get(skill_level, 1200)

    try:
        # Case-insensitive check
        existing = users_collection.find_one({"username": _exact_ci(username)})
        if existing:
            return {"error": f"Username '{username}' is already taken"}

        pw_hash = hash_password(password)
        now = datetime.datetime.now(datetime.timezone.utc)
        user_doc = {
            "username": username,
            "password_hash": pw_hash,
            "email": email.strip() if email else "",
            "avatar": avatar or "♟️",
            "skill_level": skill_level or "beginner",
            "elo": starting_elo,
            "wins": 0,
            "losses": 0,
            "draws": 0,
            "created_at": now
        }
        res = users_collection.insert_one(user_doc)
        user_doc["_id"] = str(res.inserted_id)
        user_doc.pop("password_hash", None)
        return {"status": "ok", "user": user_doc}
    except Exception as e:
        return {"error": str(e)}

def authenticate_user(username_or_email: str, password: str):
    identifier = username_or_email.strip()
    if not identifier or not password:
        return {"error": "Username and password required"}

    if users_collection is None:
        return {"error": "Database unavailable"}

    try:
        # Allow login via username or email
        user = users_collection.find_one({
            "$or": [
                {"username": _exact_ci(identifier)},
                {"email": _exact_ci(identifier)}
            ]
        })
        if not user:
            return {"error": "Invalid username or password"}

        pw_hash = user.get("password_hash")
        if not pw_hash:
            # If guest account claimed, set password now
            pw_hash = hash_password(password)
            users_collection.update_one({"_id": user["_id"]}, {"$set": {"password_hash": pw_hash}})
        elif not verify_password(password, pw_hash):
            return {"error": "Invalid username or password"}

        user["_id"] = str(user["_id"])
        user.pop("password_hash", None)
        total = user.get("wins", 0) + user.get("losses", 0) + user.get("draws", 0)
        user["winrate"] = round((user.get("wins", 0) / total * 100), 1) if total > 0 else 0
        user["total_games"] = total
        return {"status": "ok", "user": user}
    except Exception as e:
        return {"error": str(e)}

def delete_user_account(username: str, password: str):
    """Permanently delete a registered user account after password verification."""
    clean_name = (username or "").strip()
    if not clean_name or _is_guest_or_bot(clean_name):
        return {"error": "Invalid user account"}
    if not password:
        return {"error": "Password is required to delete account"}
    if users_collection is None:
        return {"error": "Database unavailable"}

    try:
        user = users_collection.find_one({"username": _exact_ci(clean_name)})
        if not user:
            return {"error": "User not found"}

        pw_hash = user.get("password_hash")
        if pw_hash and not verify_password(password, pw_hash):
            return {"error": "Incorrect password"}

        canonical = user["username"]
        users_collection.delete_one({"_id": user["_id"]})

        # Anonymize player name in saved match history so personal data is removed
        if games_collection is not None:
            games_collection.update_many(
                {"white_player": canonical},
                {"$set": {"white_player": "Deleted User"}}
            )
            games_collection.update_many(
                {"black_player": canonical},
                {"$set": {"black_player": "Deleted User"}}
            )

        return {"status": "ok", "deleted": canonical}
    except Exception as e:
        return {"error": str(e)}

def get_or_create_user(username: str):
    username = username.strip() if username else "Guest"
    default_user = {
        "username": username,
        "avatar": "👤",
        "elo": 1200,
        "wins": 0,
        "losses": 0,
        "draws": 0,
        "created_at": datetime.datetime.now(datetime.timezone.utc)
    }
    if users_collection is None or _is_guest_or_bot(username):
        return default_user

    try:
        user = users_collection.find_one({"username": _exact_ci(username)})
        if not user:
            user = dict(default_user)
            res = users_collection.insert_one(user)
            user["_id"] = str(res.inserted_id)
        else:
            user["_id"] = str(user["_id"])
            user.pop("password_hash", None)
        return user
    except Exception as e:
        print(f"Error in get_or_create_user: {e}")
        return default_user

def update_username(old_username: str, new_username: str):
    old_clean = (old_username or "").strip()
    new_clean = (new_username or "").strip()
    if len(new_clean) < 3:
        return {"error": "Username must be at least 3 characters"}
    if _is_guest_or_bot(new_clean):
        return {"error": "That username is reserved"}
    if users_collection is None:
        return {"error": "Database unavailable"}

    try:
        user = users_collection.find_one({"username": _exact_ci(old_clean)})
        if not user:
            return {"error": "User not found"}

        if old_clean.lower() != new_clean.lower():
            existing = users_collection.find_one({"username": _exact_ci(new_clean)})
            if existing:
                return {"error": f"Username '{new_clean}' is already taken"}

        users_collection.update_one({"_id": user["_id"]}, {"$set": {"username": new_clean}})
        user["username"] = new_clean
        user["_id"] = str(user["_id"])
        user.pop("password_hash", None)
        total = user.get("wins", 0) + user.get("losses", 0) + user.get("draws", 0)
        user["winrate"] = round((user.get("wins", 0) / total * 100), 1) if total > 0 else 0
        user["total_games"] = total
        return {"status": "ok", "user": user}
    except Exception as e:
        return {"error": str(e)}

def delete_user_account(username: str, password: str):
    """Permanently delete a registered user account after password verification."""
    clean_name = (username or "").strip()
    if not clean_name or _is_guest_or_bot(clean_name):
        return {"error": "Invalid user account"}
    if not password:
        return {"error": "Password is required to delete account"}
    if users_collection is None:
        return {"error": "Database unavailable"}

    try:
        user = users_collection.find_one({"username": _exact_ci(clean_name)})
        if not user:
            return {"error": "User not found"}

        pw_hash = user.get("password_hash")
        if pw_hash and not verify_password(password, pw_hash):
            return {"error": "Incorrect password"}

        canonical = user["username"]
        users_collection.delete_one({"_id": user["_id"]})

        # Anonymize player name in saved match history so personal data is removed
        if games_collection is not None:
            games_collection.update_many(
                {"white_player": canonical},
                {"$set": {"white_player": "Deleted User"}}
            )
            games_collection.update_many(
                {"black_player": canonical},
                {"$set": {"black_player": "Deleted User"}}
            )

        return {"status": "ok", "deleted": canonical}
    except Exception as e:
        return {"error": str(e)}

def update_elo(winner_username: str, loser_username: str, is_draw=False):
    if users_collection is None:
        return
    if _is_guest_or_bot(winner_username) or _is_guest_or_bot(loser_username):
        return

    try:
        winner = get_or_create_user(winner_username)
        loser = get_or_create_user(loser_username)
        w_name = winner["username"]
        l_name = loser["username"]

        # Standard Elo formula
        k = 32
        ra = winner.get("elo", 1200)
        rb = loser.get("elo", 1200)
        ea = 1 / (1 + 10 ** ((rb - ra) / 400))
        eb = 1 / (1 + 10 ** ((ra - rb) / 400))

        if is_draw:
            new_ra = int(round(ra + k * (0.5 - ea)))
            new_rb = int(round(rb + k * (0.5 - eb)))
            users_collection.update_one({"username": w_name}, {"$set": {"elo": new_ra}, "$inc": {"draws": 1}})
            users_collection.update_one({"username": l_name}, {"$set": {"elo": new_rb}, "$inc": {"draws": 1}})
        else:
            new_ra = int(round(ra + k * (1.0 - ea)))
            new_rb = int(round(rb + k * (0.0 - eb)))
            users_collection.update_one({"username": w_name}, {"$set": {"elo": new_ra}, "$inc": {"wins": 1}})
            users_collection.update_one({"username": l_name}, {"$set": {"elo": new_rb}, "$inc": {"losses": 1}})
    except Exception as e:
        print(f"Error updating elo: {e}")

def save_game(game_data: dict):
    game_data["saved_at"] = datetime.datetime.now(datetime.timezone.utc)
    if games_collection is None:
        return "local_offline_id"

    try:
        res = games_collection.insert_one(game_data)
        game_id = str(res.inserted_id)
        game_data["_id"] = game_id

        # If winner and loser known, update elo
        result = game_data.get("result")
        if result in ["1-0", "0-1", "1/2-1/2"]:
            w = game_data.get("white_player", "")
            b = game_data.get("black_player", "")
            if w and b and not _is_guest_or_bot(w) and not _is_guest_or_bot(b):
                if result == "1-0":
                    update_elo(w, b, is_draw=False)
                elif result == "0-1":
                    update_elo(b, w, is_draw=False)
                else:
                    update_elo(w, b, is_draw=True)
            elif w and b:
                # Bot match or vs Guest: only update non-guest, non-bot human player
                candidates = [p for p in (w, b) if not _is_guest_or_bot(p)]
                if len(candidates) == 1 and users_collection is not None:
                    human_player = candidates[0]
                    is_human_white = (human_player == w)
                    human_won = (result == "1-0" and is_human_white) or (result == "0-1" and not is_human_white)
                    is_draw = (result == "1/2-1/2")
                    user_doc = get_or_create_user(human_player)
                    canonical_name = user_doc["username"]

                    if is_draw:
                        users_collection.update_one({"username": canonical_name}, {"$inc": {"draws": 1}})
                    elif human_won:
                        users_collection.update_one({"username": canonical_name}, {"$inc": {"wins": 1, "elo": 5}})
                    else:
                        users_collection.update_one(
                            {"username": canonical_name},
                            {"$inc": {"losses": 1, "elo": -3}}
                        )

        return game_id
    except Exception as e:
        print(f"Error saving game: {e}")
        return "error_saving_id"

def get_recent_games(limit=25):
    if games_collection is None:
        return []
    try:
        games = list(games_collection.find({}).sort("saved_at", -1).limit(limit))
        result = []
        for g in games:
            item = dict(g)
            item["id"] = str(item.pop("_id", ""))
            if "saved_at" in item and isinstance(item["saved_at"], datetime.datetime):
                item["saved_at"] = item["saved_at"].strftime("%Y-%m-%d %H:%M")
            result.append(item)
        return result
    except Exception as e:
        print(f"Error fetching recent games: {e}")
        return []

def get_game_by_id(game_id: str):
    if games_collection is None:
        return None
    try:
        game = games_collection.find_one({"_id": ObjectId(game_id)})
        if game:
            game["id"] = str(game.pop("_id"))
            if "saved_at" in game and isinstance(game["saved_at"], datetime.datetime):
                game["saved_at"] = game["saved_at"].strftime("%Y-%m-%d %H:%M")
            return game
        return None
    except Exception as e:
        print(f"Error getting game by id: {e}")
        return None

def get_leaderboard(limit=15):
    if users_collection is None:
        return []
    try:
        users = list(
            users_collection.find(
                {"username": {"$nin": ["Guest", "guest", "Anonymous", "anonymous"]}},
                {"_id": 0, "password_hash": 0}
            ).sort("elo", -1).limit(limit)
        )
        for u in users:
            total = u.get("wins", 0) + u.get("losses", 0) + u.get("draws", 0)
            u["winrate"] = round((u.get("wins", 0) / total * 100), 1) if total > 0 else 0
            u["total_games"] = total
        return users
    except Exception as e:
        print(f"Error fetching leaderboard: {e}")
        return []
