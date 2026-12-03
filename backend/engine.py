import random
from typing import Dict, Optional, Tuple
import chess

# Piece-Square Tables for positional chess evaluation (from White's perspective)
PAWN_TABLE = [
    0,  0,  0,  0,  0,  0,  0,  0,
    50, 50, 50, 50, 50, 50, 50, 50,
    10, 10, 20, 30, 30, 20, 10, 10,
     5,  5, 10, 25, 25, 10,  5,  5,
     0,  0,  0, 20, 20,  0,  0,  0,
     5, -5,-10,  0,  0,-10, -5,  5,
     5, 10, 10,-20,-20, 10, 10,  5,
     0,  0,  0,  0,  0,  0,  0,  0
]

KNIGHT_TABLE = [
    -50,-40,-30,-30,-30,-30,-40,-50,
    -40,-20,  0,  0,  0,  0,-20,-40,
    -30,  0, 10, 15, 15, 10,  0,-30,
    -30,  5, 15, 20, 20, 15,  5,-30,
    -30,  0, 15, 20, 20, 15,  0,-30,
    -30,  5, 10, 15, 15, 10,  5,-30,
    -40,-20,  0,  5,  5,  0,-20,-40,
    -50,-40,-30,-30,-30,-30,-40,-50
]

BISHOP_TABLE = [
    -20,-10,-10,-10,-10,-10,-10,-20,
    -10,  0,  0,  0,  0,  0,  0,-10,
    -10,  0,  5, 10, 10,  5,  0,-10,
    -10,  5,  5, 10, 10,  5,  5,-10,
    -10,  0, 10, 10, 10, 10,  0,-10,
    -10, 10, 10, 10, 10, 10, 10,-10,
    -10,  5,  0,  0,  0,  0,  5,-10,
    -20,-10,-10,-10,-10,-10,-10,-20
]

ROOK_TABLE = [
      0,  0,  0,  0,  0,  0,  0,  0,
      5, 10, 10, 10, 10, 10, 10,  5,
     -5,  0,  0,  0,  0,  0,  0, -5,
     -5,  0,  0,  0,  0,  0,  0, -5,
     -5,  0,  0,  0,  0,  0,  0, -5,
     -5,  0,  0,  0,  0,  0,  0, -5,
     -5,  0,  0,  0,  0,  0,  0, -5,
      0,  0,  0,  5,  5,  0,  0,  0
]

QUEEN_TABLE = [
    -20,-10,-10, -5, -5,-10,-10,-20,
    -10,  0,  0,  0,  0,  0,  0,-10,
    -10,  0,  5,  5,  5,  5,  0,-10,
     -5,  0,  5,  5,  5,  5,  0, -5,
      0,  0,  5,  5,  5,  5,  0, -5,
    -10,  5,  5,  5,  5,  5,  0,-10,
    -10,  0,  5,  0,  0,  0,  0,-10,
    -20,-10,-10, -5, -5,-10,-10,-20
]

KING_TABLE = [
    -30,-40,-40,-50,-50,-40,-40,-30,
    -30,-40,-40,-50,-50,-40,-40,-30,
    -30,-40,-40,-50,-50,-40,-40,-30,
    -30,-40,-40,-50,-50,-40,-40,-30,
    -20,-30,-30,-40,-40,-30,-30,-20,
    -10,-20,-20,-20,-20,-20,-20,-10,
     20, 20,  0,  0,  0,  0, 20, 20,
     20, 30, 10,  0,  0, 10, 30, 20
]

PIECE_VALUES = {
    chess.PAWN: 100,
    chess.KNIGHT: 320,
    chess.BISHOP: 330,
    chess.ROOK: 500,
    chess.QUEEN: 900,
    chess.KING: 20000
}

TABLES = {
    chess.PAWN: PAWN_TABLE,
    chess.KNIGHT: KNIGHT_TABLE,
    chess.BISHOP: BISHOP_TABLE,
    chess.ROOK: ROOK_TABLE,
    chess.QUEEN: QUEEN_TABLE,
    chess.KING: KING_TABLE
}

def evaluate_board(board: chess.Board) -> int:
    """
    Evaluates board in centipawns:
    Positive score means White is winning.
    Negative score means Black is winning.
    """
    if board.is_checkmate():
        return -99999 if board.turn == chess.WHITE else 99999
    if board.is_stalemate() or board.is_insufficient_material() or board.can_claim_fifty_moves() or board.can_claim_threefold_repetition():
        return 0
        
    score = 0
    for sq in chess.SQUARES:
        piece = board.piece_at(sq)
        if piece:
            val = PIECE_VALUES[piece.piece_type]
            table = TABLES[piece.piece_type]
            idx = sq if piece.color == chess.WHITE else chess.square_mirror(sq)
            pst_val = table[idx]
            if piece.color == chess.WHITE:
                score += (val + pst_val)
            else:
                score -= (val + pst_val)
                
    # Mobility factor
    if board.turn == chess.WHITE:
        score += len(list(board.legal_moves)) * 3
    else:
        score -= len(list(board.legal_moves)) * 3
        
    return score

def move_score(board: chess.Board, move: chess.Move) -> int:
    """Heuristic move ordering score for alpha-beta efficiency."""
    score = 0
    if board.is_capture(move):
        victim = board.piece_at(move.to_square)
        attacker = board.piece_at(move.from_square)
        victim_val = PIECE_VALUES.get(victim.piece_type, 100) if victim else 100
        attacker_val = PIECE_VALUES.get(attacker.piece_type, 100) if attacker else 100
        score += 1000 + (victim_val - attacker_val // 10)
    if move.promotion:
        score += 800
    if board.gives_check(move):
        score += 200
    return score

def alpha_beta(board: chess.Board, depth: int, alpha: float, beta: float, maximizing: bool) -> Tuple[int, Optional[chess.Move]]:
    if depth == 0 or board.is_game_over():
        return evaluate_board(board), None
    
    best_move = None
    moves = list(board.legal_moves)
    # Order moves by capture & check potential
    moves.sort(key=lambda m: move_score(board, m), reverse=True)
    
    if maximizing:
        max_eval = -float('inf')
        for move in moves:
            board.push(move)
            eval_score, _ = alpha_beta(board, depth - 1, alpha, beta, False)
            board.pop()
            if eval_score > max_eval:
                max_eval = eval_score
                best_move = move
            alpha = max(alpha, eval_score)
            if beta <= alpha:
                break
        return max_eval, best_move
    else:
        min_eval = float('inf')
        for move in moves:
            board.push(move)
            eval_score, _ = alpha_beta(board, depth - 1, alpha, beta, True)
            board.pop()
            if eval_score < min_eval:
                min_eval = eval_score
                best_move = move
            beta = min(beta, eval_score)
            if beta <= alpha:
                break
        return min_eval, best_move

def evaluate_position(fen: str) -> Dict:
    """
    Evaluates current board FEN and returns:
    - centipawn score
    - formatted evaluation (+1.2, -0.5, #M3)
    - winning side
    - white win percentage (0 to 100)
    """
    try:
        board = chess.Board(fen)
    except Exception:
        return {"error": "Invalid FEN"}

    if board.is_checkmate():
        winner = "Black" if board.turn == chess.WHITE else "White"
        return {
            "score": -99999 if board.turn == chess.WHITE else 99999,
            "eval_text": "M0" if board.turn == chess.WHITE else "M0",
            "white_advantage": False if board.turn == chess.WHITE else True,
            "win_rate": 0 if board.turn == chess.WHITE else 100,
            "turn": "w" if board.turn == chess.WHITE else "b",
            "is_game_over": True,
            "reason": f"Checkmate - {winner} wins"
        }

    if board.is_stalemate() or board.is_insufficient_material() or board.can_claim_fifty_moves() or board.can_claim_threefold_repetition():
        return {
            "score": 0,
            "eval_text": "0.0",
            "white_advantage": True,
            "win_rate": 50,
            "turn": "w" if board.turn == chess.WHITE else "b",
            "is_game_over": True,
            "reason": "Draw"
        }

    score = evaluate_board(board)
    # Check if there is mate in 1
    for move in board.legal_moves:
        board.push(move)
        if board.is_checkmate():
            board.pop()
            return {
                "score": 99000 if board.turn == chess.WHITE else -99000,
                "eval_text": "+M1" if board.turn == chess.WHITE else "-M1",
                "white_advantage": (board.turn == chess.WHITE),
                "win_rate": 99 if board.turn == chess.WHITE else 1,
                "turn": "w" if board.turn == chess.WHITE else "b",
                "is_game_over": False
            }
        board.pop()

    eval_pawns = round(score / 100.0, 1)
    eval_text = f"+{eval_pawns}" if eval_pawns > 0 else f"{eval_pawns}"
    
    # Calculate White's win percentage from sigmoid
    # 0 = 50%, +400 centipawns = ~75%, -400 centipawns = ~25%
    clamped_score = max(-1500, min(1500, score))
    win_rate = round(50 + (clamped_score / 30.0), 1)
    win_rate = max(5, min(95, win_rate))

    return {
        "score": score,
        "eval_text": eval_text,
        "eval_pawns": eval_pawns,
        "white_advantage": score >= 0,
        "win_rate": win_rate,
        "turn": "w" if board.turn == chess.WHITE else "b",
        "is_game_over": False
    }

def get_best_move(fen: str, difficulty: str = "intermediate") -> Optional[str]:
    board = chess.Board(fen)
    if board.is_game_over():
        return None
        
    legal_moves = list(board.legal_moves)
    if not legal_moves:
        return None
        
    is_white = (board.turn == chess.WHITE)
    
    # First check if there is an immediate checkmate move
    for m in legal_moves:
        board.push(m)
        if board.is_checkmate():
            board.pop()
            return m.uci()
        board.pop()
    
    if difficulty == "beginner":
        # Marko (400 ELO): plays beginner level, avoids hanging pieces when simple alternative exists
        captures = [m for m in legal_moves if board.is_capture(m)]
        safe_moves = []
        for m in legal_moves:
            board.push(m)
            moved_piece = board.piece_at(m.to_square)
            is_hanging = moved_piece is not None and board.is_attacked_by(board.turn, m.to_square) and not board.is_attacked_by(not board.turn, m.to_square)
            board.pop()
            if not is_hanging:
                safe_moves.append(m)

        if captures and random.random() < 0.55:
            safe_captures = [m for m in captures if m in safe_moves]
            move = random.choice(safe_captures or captures)
        else:
            move = random.choice(safe_moves or legal_moves)
        return move.uci()
        
    elif difficulty == "intermediate":
        # Nelson (1300 ELO): depth 2 minimax with piece-square evaluation
        _, move = alpha_beta(board, depth=2, alpha=-float('inf'), beta=float('inf'), maximizing=is_white)
        return move.uci() if move else random.choice(legal_moves).uci()
        
    else:
        # Master AI (2000 ELO): depth 3-4 minimax
        depth = 3 if len(legal_moves) > 18 else 4
        _, move = alpha_beta(board, depth=depth, alpha=-float('inf'), beta=float('inf'), maximizing=is_white)
        return move.uci() if move else random.choice(legal_moves).uci()
