import time
import asyncio
from typing import Dict, List, Optional, Set
from fastapi import WebSocket
import chess

class Room:
    def __init__(self, room_id: str):
        self.room_id = room_id
        self.board = chess.Board()
        # Sockets
        self.players: Dict[str, WebSocket] = {} # "w" -> ws, "b" -> ws
        self.spectators: List[WebSocket] = []
        # Player info
        self.usernames: Dict[str, str] = {"w": "White", "b": "Black"}
        self.ratings: Dict[str, int] = {"w": 1200, "b": 1200}
        # Moves & History
        self.pgn_moves: List[str] = []
        self.uci_moves: List[str] = []
        # Clocks
        self.time_control = 300 # seconds (5 mins default, 0 = unlimited)
        self.time_left: Dict[str, float] = {"w": 300.0, "b": 300.0}
        self.last_move_time: Optional[float] = None
        # Game status
        self.is_started = False
        self.is_game_over = False
        self.result: Optional[str] = None
        self.game_over_reason: Optional[str] = None
        self.winner: Optional[str] = None
        # In-game negotiations
        self.draw_offered_by: Optional[str] = None
        self.rematch_votes: Set[str] = set()
        # Chat
        self.chat_history: List[dict] = []

    def start_game(self, time_control: Optional[int] = None):
        if time_control is not None:
            self.time_control = time_control
        self.board.reset()
        self.pgn_moves = []
        self.uci_moves = []
        self.time_left = {"w": float(self.time_control), "b": float(self.time_control)}
        self.last_move_time = time.time() if self.time_control > 0 else None
        self.is_started = True
        self.is_game_over = False
        self.result = None
        self.game_over_reason = None
        self.winner = None
        self.draw_offered_by = None
        self.rematch_votes.clear()

    def update_clock_on_move(self, color_that_moved: str):
        if self.time_control <= 0 or not self.last_move_time:
            self.last_move_time = time.time()
            return

        now = time.time()
        elapsed = now - self.last_move_time
        self.time_left[color_that_moved] = max(0.0, self.time_left[color_that_moved] - elapsed)
        self.last_move_time = now

    def check_timeout(self) -> Optional[str]:
        """Checks if active player ran out of time. Returns losing color if timed out."""
        if self.time_control <= 0 or not self.is_started or self.is_game_over or not self.last_move_time:
            return None
        
        active_color = "w" if self.board.turn == chess.WHITE else "b"
        elapsed = time.time() - self.last_move_time
        remaining = self.time_left[active_color] - elapsed
        if remaining <= 0:
            self.time_left[active_color] = 0.0
            return active_color
        return None

    def get_current_clocks(self) -> Dict[str, int]:
        if self.time_control <= 0:
            return {"w": 0, "b": 0}
        
        clocks = {
            "w": int(self.time_left["w"]),
            "b": int(self.time_left["b"])
        }
        
        if self.is_started and not self.is_game_over and self.last_move_time:
            active_color = "w" if self.board.turn == chess.WHITE else "b"
            elapsed = time.time() - self.last_move_time
            clocks[active_color] = max(0, int(self.time_left[active_color] - elapsed))
            
        return clocks

    async def broadcast(self, message: dict):
        targets = list(self.players.values()) + list(self.spectators)
        for ws in targets:
            try:
                await ws.send_json(message)
            except Exception:
                pass

    async def broadcast_to_others(self, exclude_ws: WebSocket, message: dict):
        targets = list(self.players.values()) + list(self.spectators)
        for ws in targets:
            if ws != exclude_ws:
                try:
                    await ws.send_json(message)
                except Exception:
                    pass

    def get_pgn(self) -> str:
        parts = []
        for i in range(0, len(self.pgn_moves), 2):
            move_num = (i // 2) + 1
            w_move = self.pgn_moves[i]
            if i + 1 < len(self.pgn_moves):
                parts.append(f"{move_num}. {w_move} {self.pgn_moves[i + 1]}")
            else:
                parts.append(f"{move_num}. {w_move}")
        return " ".join(parts)

    def get_state(self) -> dict:
        return {
            "room_id": self.room_id,
            "fen": self.board.fen(),
            "turn": "w" if self.board.turn == chess.WHITE else "b",
            "is_started": self.is_started,
            "is_game_over": self.is_game_over,
            "result": self.result,
            "winner": self.winner,
            "reason": self.game_over_reason,
            "time_control": self.time_control,
            "clocks": self.get_current_clocks(),
            "usernames": self.usernames,
            "ratings": self.ratings,
            "moves": self.pgn_moves,
            "uci_moves": self.uci_moves,
            "pgn": self.get_pgn(),
            "is_check": self.board.is_check(),
            "is_checkmate": self.board.is_checkmate(),
            "is_draw": self.board.is_stalemate() or self.board.is_insufficient_material() or self.board.can_claim_fifty_moves() or self.board.can_claim_threefold_repetition(),
            "players_connected": list(self.players.keys())
        }

class RoomManager:
    def __init__(self):
        self.rooms: Dict[str, Room] = {}

    def get_or_create_room(self, room_id: str) -> Room:
        clean_id = room_id.strip().upper()
        if clean_id not in self.rooms:
            self.rooms[clean_id] = Room(clean_id)
        return self.rooms[clean_id]

    def remove_player(self, room_id: str, ws: WebSocket) -> Optional[str]:
        clean_id = room_id.strip().upper()
        if clean_id in self.rooms:
            room = self.rooms[clean_id]
            removed_color = None
            for color, sock in list(room.players.items()):
                if sock == ws:
                    removed_color = color
                    del room.players[color]
                    break
            if ws in room.spectators:
                room.spectators.remove(ws)
                
            if len(room.players) == 0 and len(room.spectators) == 0:
                del self.rooms[clean_id]
            return removed_color
        return None

room_manager = RoomManager()
