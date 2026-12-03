# ♟️ ChessHub - Chess.com Clone Platform

A full-featured, real-time online chess platform inspired by Chess.com, featuring modern responsive UI, AI bot opponents with difficulty levels, live WebSocket multiplayer, live in-game chat, real-time engine evaluation bar, drag-and-drop & click-to-move gameplay, move stepper navigation, piece capture tracking with material score difference, and MongoDB match persistence with ELO leaderboard ranking.

---

## 🌟 Key Features

### 1. 🎮 Game Modes
- **Play vs Bot**:
  - **Marko (Beginner - 400 ELO)**: Casual play with basic captures and casual pawn pushes.
  - **Nelson (Tactician - 1300 ELO)**: Minimax alpha-beta search (depth 2) with piece-square evaluation tables.
  - **Master AI (Master - 2000 ELO)**: Deep alpha-beta search (depth 3-4) with captures ordering and checkmate detection.
- **Play with Friend (Online Multiplayer)**:
  - Create custom room codes with one-click copy.
  - Real-time synchronized turn validation and board updates over WebSockets.
  - Color assignment (White, Black, Spectators).
  - Resignations, draw offers, draw acceptance/declines, and rematch requests.
  - Live in-game chat room with timestamps and player badges.
- **Move History & Review**:
  - Interactive stepper (`⏮ First`, `◀ Prev`, `▶ Next`, `⏭ Live`) and keyboard arrow key navigation.
  - Click on any move notation in the moves table to view board state at that ply.
  - Review saved matches from MongoDB directly on the board.

### 2. ♟️ Board & Gameplay Interactions
- **Drag & Drop + Click-to-Move**:
  - Smooth HTML5 drag-and-drop with target square highlight and active piece styling.
  - Click-to-move alternative with valid move dots and capture rings.
- **Pawn Promotion Modal**:
  - Graphical piece selector (Queen, Rook, Bishop, Knight) with piece SVGs.
- **Real-Time Evaluation Bar**:
  - Vertical dynamic evaluation bar adjacent to the board.
  - Positional centipawn score (+1.5, -0.8, M1, etc.) and win percentage estimation.
  - Toggle on/off via navbar.
- **Captured Pieces & Material Advantage**:
  - Live display of captured pieces for White and Black.
  - Dynamic material difference badge (e.g. `+3` or `+5`).
- **Sound Effects (Web Audio API)**:
  - Zero-latency synthesized sound effects: Move, Capture, Castle, Check, Promotion, Victory, Defeat.
  - One-click mute/unmute button in the navbar.
- **Board Orientation**:
  - Flip board orientation anytime (play as White or Black).

### 3. 💾 Database & User Profiles (MongoDB)
- **User Authentication (Login & Sign Up)**:
  - Secure account registration & login with salted `bcrypt` password hashing.
  - Tabbed modal dialog for seamless Sign In / New User Registration.
  - Guest mode fallback allowing instant play without login.
- **ELO Rating System**:
  - Standard Elo calculation (K=32) updating upon match completion.
- **Leaderboard**:
  - Ranks players by ELO, tracking Wins, Losses, Draws, and Win Rate %.
- **Match History**:
  - Automatically saves finished matches with PGN, moves count, result, and timestamp.
- **User Profile Modal**:
  - View personal statistics and edit player username.

---

## 🏗️ Architecture & Project Structure

```
chess_clone/
├── backend/
│   ├── database.py     # MongoDB connection, Elo updates, user profiles, game persistence
│   ├── engine.py       # Minimax alpha-beta chess engine, piece-square tables, eval bar logic
│   ├── main.py         # FastAPI application, REST endpoints, and WebSocket room handler
│   └── rooms.py        # Multiplayer room state manager, clock management, player roles
├── static/
│   ├── css/
│   │   └── style.css   # Chess.com-style dark theme, board layout, eval bar, responsive design
│   ├── js/
│   │   └── app.js      # Frontend controller, drag-drop, audio synthesizer, WebSocket sync
│   └── index.html      # Single Page Application HTML markup
├── run.sh              # Start server script
└── README.md           # Documentation
```

---

## 🚀 Quick Start

### Prerequisites
- Python 3.10+
- MongoDB (running locally on port 27017 or configured in `backend/database.py`)
- Python packages: `fastapi`, `uvicorn`, `chess`, `pymongo`, `pydantic`

### Running the Application
1. Make sure MongoDB is active:
   ```bash
   sudo systemctl start mongod
   ```
2. Start the FastAPI server using the run script:
   ```bash
   ./run.sh
   ```
   Or directly via uvicorn:
   ```bash
   python3 -m uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload
   ```
3. Open your browser and navigate to:
   ```
   http://localhost:8000
   ```

---

## 📡 API Reference

### REST Endpoints
- `POST /api/bot/move`: Get best move for a given FEN and difficulty level.
- `POST /api/engine/evaluate`: Evaluate board FEN for evaluation bar and win probability.
- `POST /api/games/save`: Save a match result and PGN to MongoDB.
- `GET /api/games`: Retrieve recent matches.
- `GET /api/games/{game_id}`: Retrieve match details by ID.
- `GET /api/leaderboard`: Retrieve top ranked players and their ELO stats.
- `GET /api/user/{username}`: Retrieve user profile statistics.

### WebSocket Endpoint
- `WS /ws/room/{room_id}?username={username}&time_control={seconds}`:
  - Real-time multiplayer synchronization, move broadcasting, live clock sync, in-game chat, draw offers, and rematch coordination.

---

## 📱 Android App Support (PWA + Native Capacitor APK)

ChessHub works on Android in **two ways**:

### Option 1: Install Instantly as a PWA (No APK Build Required)
1. Start the FastAPI server (`./run.sh`) and open the URL in Chrome on Android.
2. Tap Chrome menu (`⋮`) → **Add to Home screen / Install app**.
3. Runs full-screen with offline Bot AI (`static/js/local-engine.js`) via the service worker (`static/sw.js`).

### Option 2: Native Android APK (Capacitor project in `android/`)
A ready-to-build Capacitor Android project is included in `android/` (`com.chesshub.app`).
- **Offline Bot AI & Evaluation Bar** work directly inside the APK with zero backend needed.
- **Online Multiplayer / Login / Leaderboard**: Tap the `⚙️` button in the app navbar and set your backend server URL (e.g., `http://<YOUR_PC_LAN_IP>:8000` or your deployed HTTPS server URL).
- To build the APK on a machine with **JDK 17+** and **Android SDK / Android Studio**:
  ```bash
  npx cap sync android
  cd android && ./gradlew assembleDebug
  ```
  The generated APK will be at `android/app/build/outputs/apk/debug/app-debug.apk`.
