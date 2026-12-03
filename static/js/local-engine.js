// ==========================================
// Local Client-Side Chess Engine (Offline Fallback)
// Mirrors backend/engine.py for offline PWA & Android APK play
// ==========================================

(function (global) {
    const PIECE_VALUES = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000 };

    const PAWN_TABLE = [
         0,  0,  0,  0,  0,  0,  0,  0,
        50, 50, 50, 50, 50, 50, 50, 50,
        10, 10, 20, 30, 30, 20, 10, 10,
         5,  5, 10, 25, 25, 10,  5,  5,
         0,  0,  0, 20, 20,  0,  0,  0,
         5, -5,-10,  0,  0,-10, -5,  5,
         5, 10, 10,-20,-20, 10, 10,  5,
         0,  0,  0,  0,  0,  0,  0,  0
    ];

    const KNIGHT_TABLE = [
        -50,-40,-30,-30,-30,-30,-40,-50,
        -40,-20,  0,  0,  0,  0,-20,-40,
        -30,  0, 10, 15, 15, 10,  0,-30,
        -30,  5, 15, 20, 20, 15,  5,-30,
        -30,  0, 15, 20, 20, 15,  0,-30,
        -30,  5, 10, 15, 15, 10,  5,-30,
        -40,-20,  0,  5,  5,  0,-20,-40,
        -50,-40,-30,-30,-30,-30,-40,-50
    ];

    const BISHOP_TABLE = [
        -20,-10,-10,-10,-10,-10,-10,-20,
        -10,  0,  0,  0,  0,  0,  0,-10,
        -10,  0,  5, 10, 10,  5,  0,-10,
        -10,  5,  5, 10, 10,  5,  5,-10,
        -10,  0, 10, 10, 10, 10,  0,-10,
        -10, 10, 10, 10, 10, 10, 10,-10,
        -10,  5,  0,  0,  0,  0,  5,-10,
        -20,-10,-10,-10,-10,-10,-10,-20
    ];

    const ROOK_TABLE = [
         0,  0,  0,  0,  0,  0,  0,  0,
         5, 10, 10, 10, 10, 10, 10,  5,
        -5,  0,  0,  0,  0,  0,  0, -5,
        -5,  0,  0,  0,  0,  0,  0, -5,
        -5,  0,  0,  0,  0,  0,  0, -5,
        -5,  0,  0,  0,  0,  0,  0, -5,
        -5,  0,  0,  0,  0,  0,  0, -5,
         0,  0,  0,  5,  5,  0,  0,  0
    ];

    const QUEEN_TABLE = [
        -20,-10,-10, -5, -5,-10,-10,-20,
        -10,  0,  0,  0,  0,  0,  0,-10,
        -10,  0,  5,  5,  5,  5,  0,-10,
         -5,  0,  5,  5,  5,  5,  0, -5,
          0,  0,  5,  5,  5,  5,  0, -5,
        -10,  5,  5,  5,  5,  5,  0,-10,
        -10,  0,  5,  0,  0,  0,  0,-10,
        -20,-10,-10, -5, -5,-10,-10,-20
    ];

    const KING_TABLE = [
        -30,-40,-40,-50,-50,-40,-40,-30,
        -30,-40,-40,-50,-50,-40,-40,-30,
        -30,-40,-40,-50,-50,-40,-40,-30,
        -30,-40,-40,-50,-50,-40,-40,-30,
        -20,-30,-30,-40,-40,-30,-30,-20,
        -10,-20,-20,-20,-20,-20,-20,-10,
         20, 20,  0,  0,  0,  0, 20, 20,
         20, 30, 10,  0,  0, 10, 30, 20
    ];

    const TABLES = {
        p: PAWN_TABLE,
        n: KNIGHT_TABLE,
        b: BISHOP_TABLE,
        r: ROOK_TABLE,
        q: QUEEN_TABLE,
        k: KING_TABLE
    };

    function evaluateBoard(game) {
        if (game.in_checkmate()) {
            return game.turn() === 'w' ? -99999 : 99999;
        }
        if (game.in_draw() || game.in_stalemate() || game.in_threefold_repetition() || game.insufficient_material()) {
            return 0;
        }

        const board = game.board();
        let score = 0;
        for (let r = 0; r < 8; r++) {
            for (let f = 0; f < 8; f++) {
                const piece = board[r][f];
                if (!piece) continue;
                const val = PIECE_VALUES[piece.type] || 0;
                const table = TABLES[piece.type];
                const idx = piece.color === 'w' ? r * 8 + f : (7 - r) * 8 + f;
                const pst = table ? table[idx] : 0;
                if (piece.color === 'w') score += val + pst;
                else score -= val + pst;
            }
        }
        return score;
    }

    function orderMoves(moves) {
        return moves.sort((a, b) => {
            const sa = (a.captured ? 1000 + (PIECE_VALUES[a.captured] || 100) : 0) + (a.promotion ? 800 : 0) + (a.san.includes('+') ? 200 : 0);
            const sb = (b.captured ? 1000 + (PIECE_VALUES[b.captured] || 100) : 0) + (b.promotion ? 800 : 0) + (b.san.includes('+') ? 200 : 0);
            return sb - sa;
        });
    }

    function alphaBeta(game, depth, alpha, beta, maximizing) {
        if (depth === 0 || game.game_over()) {
            return { score: evaluateBoard(game), move: null };
        }

        const moves = orderMoves(game.moves({ verbose: true }));
        let bestMove = moves[0] || null;

        if (maximizing) {
            let maxEval = -Infinity;
            for (const m of moves) {
                game.move(m);
                const res = alphaBeta(game, depth - 1, alpha, beta, false);
                game.undo();
                if (res.score > maxEval) {
                    maxEval = res.score;
                    bestMove = m;
                }
                alpha = Math.max(alpha, res.score);
                if (beta <= alpha) break;
            }
            return { score: maxEval, move: bestMove };
        } else {
            let minEval = Infinity;
            for (const m of moves) {
                game.move(m);
                const res = alphaBeta(game, depth - 1, alpha, beta, true);
                game.undo();
                if (res.score < minEval) {
                    minEval = res.score;
                    bestMove = m;
                }
                beta = Math.min(beta, res.score);
                if (beta <= alpha) break;
            }
            return { score: minEval, move: bestMove };
        }
    }

    function getLocalBestMove(fen, difficulty) {
        const game = new Chess(fen);
        if (game.game_over()) return null;
        const moves = game.moves({ verbose: true });
        if (!moves.length) return null;

        // Check immediate checkmate
        for (const m of moves) {
            game.move(m);
            const mate = game.in_checkmate();
            game.undo();
            if (mate) {
                return {
                    from: m.from,
                    to: m.to,
                    promotion: m.promotion || null,
                    san: m.san,
                    uci: `${m.from}${m.to}${m.promotion || ''}`
                };
            }
        }

        let chosen;
        if (difficulty === 'beginner') {
            const captures = moves.filter(m => m.captured);
            if (captures.length && Math.random() < 0.5) {
                chosen = captures[Math.floor(Math.random() * captures.length)];
            } else {
                chosen = moves[Math.floor(Math.random() * moves.length)];
            }
        } else {
            const depth = difficulty === 'master' ? (moves.length > 22 ? 2 : 3) : 2;
            const maximizing = game.turn() === 'w';
            const res = alphaBeta(game, depth, -Infinity, Infinity, maximizing);
            chosen = res.move || moves[0];
        }

        return {
            from: chosen.from,
            to: chosen.to,
            promotion: chosen.promotion || null,
            san: chosen.san,
            uci: `${chosen.from}${chosen.to}${chosen.promotion || ''}`
        };
    }

    function evaluateLocalPosition(fen) {
        const game = new Chess(fen);
        if (game.in_checkmate()) {
            const whiteWon = game.turn() === 'b';
            return {
                score: whiteWon ? 99999 : -99999,
                eval_text: 'M0',
                white_advantage: whiteWon,
                win_rate: whiteWon ? 100 : 0,
                is_game_over: true
            };
        }
        if (game.in_draw()) {
            return {
                score: 0,
                eval_text: '0.0',
                white_advantage: true,
                win_rate: 50,
                is_game_over: true
            };
        }

        const score = evaluateBoard(game);
        const evalPawns = Math.round(score / 10) / 10;
        const evalText = evalPawns > 0 ? `+${evalPawns.toFixed(1)}` : evalPawns.toFixed(1);
        const clamped = Math.max(-1500, Math.min(1500, score));
        const winRate = Math.max(5, Math.min(95, Math.round((50 + clamped / 30) * 10) / 10));

        return {
            score,
            eval_text: evalText,
            eval_pawns: evalPawns,
            white_advantage: score >= 0,
            win_rate: winRate,
            is_game_over: false
        };
    }

    global.LocalChessEngine = {
        getBestMove: getLocalBestMove,
        evaluatePosition: evaluateLocalPosition
    };
})(window);
