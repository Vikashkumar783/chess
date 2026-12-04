// ==========================================
// Chess.com Clone - Complete Web Application
// ==========================================

// Pieces SVG Definitions
const PIECES_SVG = {
    'wp': '<svg viewBox="0 0 45 45"><path d="m 22.5,9 c -2.21,0 -4,1.79 -4,4 0,0.89 0.29,1.71 0.78,2.38 C 17.33,16.5 16,18.59 16,21 c 0,2.03 0.94,3.84 2.41,5.03 C 15.41,27.09 11,31.58 11,39.5 H 34 C 34,31.58 29.59,27.09 26.59,26.03 28.06,24.84 29,23.03 29,21 29,18.59 27.67,16.5 25.72,15.38 26.21,14.71 26.5,13.89 26.5,13 c 0,-2.21 -1.79,-4 -4,-4 z" fill="#ffffff" stroke="#000000" stroke-width="1.5" stroke-linecap="round"/></svg>',
    'wn': '<svg viewBox="0 0 45 45"><path d="m 22,10 c 10.5,1 16.5,8 16,29 H 15 c 0,-9 10,-6.5 8,-21" fill="#ffffff" stroke="#000000" stroke-width="1.5"/><path d="m 24,18 c 0.38,2.91 -5.55,7.37 -8,9 -3,2 -2.82,4.34 -5,4 -1.042,-0.94 1.41,-3.04 0,-3 -1,0 0.19,1.23 -1,2 -1,0 -4.0031,-0.46 -4,-4 0,-2 6,-12 6,-12 0,0 1.89,-1.9 2,-3.5 -0.73,-0.99 -0.5,-2 -0.5,-3 1,-1 3,2.5 3,2.5 z" fill="#ffffff" stroke="#000000" stroke-width="1.5"/></svg>',
    'wb': '<svg viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g fill="#fff" stroke-linecap="butt"><path d="m 9,36 c 3.39,-0.97 10.11,0.43 13.5,-2 3.39,2.43 10.11,1.03 13.5,2 0,0 1.65,0.54 3,2 -0.68,0.97 -1.65,0.99 -3,1 -3.39,-0.97 -10.11,0.46 -13.5,-1 -3.39,1.46 -10.11,0.03 -13.5,1 -1.354,-0.01 -2.324,-0.03 -3,-1 1.35,-1.46 3,-2 3,-2 z"/><path d="m 15,32 c 2.5,2.5 12.5,2.5 15,0 .5,-1.5 0,-2 0,-2 0,-2.5 -2.5,-4 -2.5,-4 5.5,-1.5 6,-11.5 -5,-15.5 -11,4 -10.5,14 -5,15.5 0,0 -2.5,1.5 -2.5,4 0,0 -.5.5 0,2 z"/><path d="m 25 8 a 2.5 2.5 0 1 1 -5 0 2.5 2.5 0 1 1 5 0 z"/></g><path d="m 17.5,26 h 10M 15,30 h 15m -7.5,-14.5 v 5m -2.5,-2.5 h 5"/></g></svg>',
    'wr': '<svg viewBox="0 0 45 45"><g fill="#fff" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m 9,39 h 27 v -3 H 9 v 3 z m 3,-3 v -4 h 21 v 4 H 12 z m -1,-22 h 23 v 4 H 11 v -4 z m -2,-4 h 27 v 3 H 9 v -3 z"/><path d="m 12,12 v 6 h 3 v -4 h 4 v 4 h 2 v -4 h 4 v 4 h 3 v -6 H 12 z"/><path d="m 14,29.5 v -13 h 17 v 13 z"/></g></svg>',
    'wq': '<svg viewBox="0 0 45 45"><g fill="#fff" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m 8.5,14 c 0,1.5 1,2 1,2 0,0 1.5,-0.5 1.5,-2 0,-1.5 -1,-2 -1,-2 0,0 -1.5,0.5 -1.5,2 z m 7,-3.5 c 0,1.5 1,2 1,2 0,0 1.5,-0.5 1.5,-2 0,-1.5 -1,-2 -1,-2 0,0 -1.5,0.5 -1.5,2 z m 7,-2 c 0,1.5 1,2 1,2 0,0 1.5,-0.5 1.5,-2 0,-1.5 -1,-2 -1,-2 0,0 -1.5,0.5 -1.5,2 z m 7,2 c 0,1.5 1,2 1,2 0,0 1.5,-0.5 1.5,-2 0,-1.5 -1,-2 -1,-2 0,0 -1.5,0.5 -1.5,2 z m 7,3.5 c 0,1.5 1,2 1,2 0,0 1.5,-0.5 1.5,-2 0,-1.5 -1,-2 -1,-2 0,0 -1.5,0.5 -1.5,2 z"/><path d="m 9,26 c 8.5,-1.5 21,-1.5 27,0 l 2,-12 -7,11 -4,-13 -4.5,13 -4,-13 -7,11 2,12 z"/><path d="m 9,26 c 0,2 1.5,2 2.5,4 1,1.5 1,1 0.5,3.5 -1.5,1 -1.5,2.5 -1.5,2.5 -1.5,1.5 0.5,2.5 0.5,2.5 6.5,1 16.5,1 23,0 0,0 1.5,-1 0.5,-2.5 0,0 0,-1.5 -1.5,-2.5 -0.5,-2.5 -0.5,-2 0.5,-3.5 1,-2 2.5,-2 2.5,-4-8.5,-1.5 -18.5,-1.5 -27,0 z"/></g></svg>',
    'wk': '<svg viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m 22.5,11.63 v 3.79 M 20.6,13.5 h 3.8 M 22.5,25 c 0,-4.5 -4.5,-7 -4.5,-7 3,0 4.5,-2 4.5,-3.5 0,1.5 1.5,3.5 4.5,3.5 0,0 -4.5,2.5 -4.5,7 z" stroke-linejoin="miter"/><path d="m 11.5,37 c 5.5,3.5 15.5,3.5 21,0 v -7 c 0,0 9,-4.5 6,-10.5 -4,-1 -6,2 -6,2 0,0 0,-4 -5,-4 -6,0 -5,4 -5,4 0,0 -2,-2 -6,-2 -3,6 6,10.5 6,10.5 v 7 z" fill="#fff"/></g></svg>',
    'bp': '<svg viewBox="0 0 45 45"><path d="m 22.5,9 c -2.21,0 -4,1.79 -4,4 0,0.89 0.29,1.71 0.78,2.38 C 17.33,16.5 16,18.59 16,21 c 0,2.03 0.94,3.84 2.41,5.03 C 15.41,27.09 11,31.58 11,39.5 H 34 C 34,31.58 29.59,27.09 26.59,26.03 28.06,24.84 29,23.03 29,21 29,18.59 27.67,16.5 25.72,15.38 26.21,14.71 26.5,13.89 26.5,13 c 0,-2.21 -1.79,-4 -4,-4 z" fill="#1c1b18" stroke="#000000" stroke-width="1.5"/></svg>',
    'bn': '<svg viewBox="0 0 45 45"><path d="m 22,10 c 10.5,1 16.5,8 16,29 H 15 c 0,-9 10,-6.5 8,-21" fill="#1c1b18" stroke="#000000" stroke-width="1.5"/><path d="m 24,18 c 0.38,2.91 -5.55,7.37 -8,9 -3,2 -2.82,4.34 -5,4 -1.042,-0.94 1.41,-3.04 0,-3 -1,0 0.19,1.23 -1,2 -1,0 -4.0031,-0.46 -4,-4 0,-2 6,-12 6,-12 0,0 1.89,-1.9 2,-3.5 -0.73,-0.99 -0.5,-2 -0.5,-3 1,-1 3,2.5 3,2.5 z" fill="#1c1b18" stroke="#000000" stroke-width="1.5"/><circle cx="16" cy="18" r="1.5" fill="#fff"/></svg>',
    'bb': '<svg viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g fill="#1c1b18" stroke-linecap="butt"><path d="m 9,36 c 3.39,-0.97 10.11,0.43 13.5,-2 3.39,2.43 10.11,1.03 13.5,2 0,0 1.65,0.54 3,2 -0.68,0.97 -1.65,0.99 -3,1 -3.39,-0.97 -10.11,0.46 -13.5,-1 -3.39,1.46 -10.11,0.03 -13.5,1 -1.354,-0.01 -2.324,-0.03 -3,-1 1.35,-1.46 3,-2 3,-2 z"/><path d="m 15,32 c 2.5,2.5 12.5,2.5 15,0 .5,-1.5 0,-2 0,-2 0,-2.5 -2.5,-4 -2.5,-4 5.5,-1.5 6,-11.5 -5,-15.5 -11,4 -10.5,14 -5,15.5 0,0 -2.5,1.5 -2.5,4 0,0 -.5.5 0,2 z"/><path d="m 25 8 a 2.5 2.5 0 1 1 -5 0 2.5 2.5 0 1 1 5 0 z"/></g><path d="m 17.5,26 h 10M 15,30 h 15m -7.5,-14.5 v 5m -2.5,-2.5 h 5" stroke="#fff"/></g></svg>',
    'br': '<svg viewBox="0 0 45 45"><g fill="#1c1b18" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m 9,39 h 27 v -3 H 9 v 3 z m 3,-3 v -4 h 21 v 4 H 12 z m -1,-22 h 23 v 4 H 11 v -4 z m -2,-4 h 27 v 3 H 9 v -3 z"/><path d="m 12,12 v 6 h 3 v -4 h 4 v 4 h 2 v -4 h 4 v 4 h 3 v -6 H 12 z"/><path d="m 14,29.5 v -13 h 17 v 13 z"/></g></svg>',
    'bq': '<svg viewBox="0 0 45 45"><g fill="#1c1b18" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m 8.5,14 c 0,1.5 1,2 1,2 0,0 1.5,-0.5 1.5,-2 0,-1.5 -1,-2 -1,-2 0,0 -1.5,0.5 -1.5,2 z m 7,-3.5 c 0,1.5 1,2 1,2 0,0 1.5,-0.5 1.5,-2 0,-1.5 -1,-2 -1,-2 0,0 -1.5,0.5 -1.5,2 z m 7,-2 c 0,1.5 1,2 1,2 0,0 1.5,-0.5 1.5,-2 0,-1.5 -1,-2 -1,-2 0,0 -1.5,0.5 -1.5,2 z m 7,2 c 0,1.5 1,2 1,2 0,0 1.5,-0.5 1.5,-2 0,-1.5 -1,-2 -1,-2 0,0 -1.5,0.5 -1.5,2 z m 7,3.5 c 0,1.5 1,2 1,2 0,0 1.5,-0.5 1.5,-2 0,-1.5 -1,-2 -1,-2 0,0 -1.5,0.5 -1.5,2 z"/><path d="m 9,26 c 8.5,-1.5 21,-1.5 27,0 l 2,-12 -7,11 -4,-13 -4.5,13 -4,-13 -7,11 2,12 z"/><path d="m 9,26 c 0,2 1.5,2 2.5,4 1,1.5 1,1 0.5,3.5 -1.5,1 -1.5,2.5 -1.5,2.5 -1.5,1.5 0.5,2.5 0.5,2.5 6.5,1 16.5,1 23,0 0,0 1.5,-1 0.5,-2.5 0,0 0,-1.5 -1.5,-2.5 -0.5,-2.5 -0.5,-2 0.5,-3.5 1,-2 2.5,-2 2.5,-4-8.5,-1.5 -18.5,-1.5 -27,0 z"/></g></svg>',
    'bk': '<svg viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m 22.5,11.63 v 3.79 M 20.6,13.5 h 3.8 M 22.5,25 c 0,-4.5 -4.5,-7 -4.5,-7 3,0 4.5,-2 4.5,-3.5 0,1.5 1.5,3.5 4.5,3.5 0,0 -4.5,2.5 -4.5,7 z" stroke-linejoin="miter"/><path d="m 11.5,37 c 5.5,3.5 15.5,3.5 21,0 v -7 c 0,0 9,-4.5 6,-10.5 -4,-1 -6,2 -6,2 0,0 0,-4 -5,-4 -6,0 -5,4 -5,4 0,0 -2,-2 -6,-2 -3,6 6,10.5 6,10.5 v 7 z" fill="#1c1b18"/><circle cx="22.5" cy="20" r="1.5" fill="#fff"/></g></svg>'
};

// Web Audio API Sound Synthesizer
class SoundController {
    constructor() {
        this.ctx = null;
        this.muted = false;
    }

    init() {
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) this.ctx = new AudioCtx();
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    playMove() {
        if (this.muted) return;
        this.init();
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(360, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(120, this.ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.35, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.08);
    }

    playCapture() {
        if (this.muted) return;
        this.init();
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(260, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(70, this.ctx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.45, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.12);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.12);
    }

    playCastle() {
        if (this.muted) return;
        this.playMove();
        setTimeout(() => this.playMove(), 90);
    }

    playCheck() {
        if (this.muted) return;
        this.init();
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(650, this.ctx.currentTime);
        osc.frequency.setValueAtTime(880, this.ctx.currentTime + 0.09);
        gain.gain.setValueAtTime(0.28, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.28);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.28);
    }

    playVictory() {
        if (this.muted) return;
        this.init();
        if (!this.ctx) return;
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C, E, G, High C
        notes.forEach((freq, idx) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.1);
            gain.gain.setValueAtTime(0.3, this.ctx.currentTime + idx * 0.1);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + idx * 0.1 + 0.3);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(this.ctx.currentTime + idx * 0.1);
            osc.stop(this.ctx.currentTime + idx * 0.1 + 0.3);
        });
    }

    playDefeat() {
        if (this.muted) return;
        this.init();
        if (!this.ctx) return;
        const notes = [440, 392, 349.23, 293.66]; // A, G, F, D
        notes.forEach((freq, idx) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.12);
            gain.gain.setValueAtTime(0.25, this.ctx.currentTime + idx * 0.12);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + idx * 0.12 + 0.25);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(this.ctx.currentTime + idx * 0.12);
            osc.stop(this.ctx.currentTime + idx * 0.12 + 0.25);
        });
    }
}
const sounds = new SoundController();

// Main Application Controller
class ChessApp {
    constructor() {
        this.game = new Chess();
        this.orientation = 'w'; // Visual board orientation ('w' or 'b')
        this.playerColor = 'w'; // Side controlled by the human player ('w', 'b', or 'spectator')
        this.selectedSideSetting = 'w'; // 'w', 'b', or 'random'
        this.mode = 'bot'; // 'bot' | 'multiplayer'
        this.botDifficulty = 'beginner';
        this.botName = 'Marko';
        this.botRating = 400;

        // Server Base URL (supports web origin, configured production URL, or Capacitor Android WebView)
        this.defaultServerUrl = ((window.CHESSHUB_CONFIG && window.CHESSHUB_CONFIG.DEFAULT_SERVER_URL) || '').replace(/\/+$/, '');
        this.serverUrl = (localStorage.getItem('chess_server_url') || '').replace(/\/+$/, '');

        // Current User Profile & Authentication
        this.selectedSkill = 'beginner';
        this.selectedAvatar = '♟️';
        const savedAuth = localStorage.getItem('chess_auth_user') || sessionStorage.getItem('chess_auth_user');
        if (savedAuth) {
            try {
                this.authUser = JSON.parse(savedAuth);
                this.currentUser = this.authUser.username;
                this.userElo = this.authUser.elo || 1200;
            } catch (e) {
                this.authUser = null;
                this.currentUser = 'Guest';
                this.userElo = 1200;
            }
        } else {
            this.authUser = null;
            this.currentUser = 'Guest';
            this.userElo = 1200;
        }

        // Move & Selection State
        this.selectedSquare = null;
        this.draggedSquare = null;
        this.touchDragState = null;
        this.lastMove = null;
        this.hintMove = null;
        this.isWaitingForBot = false;
        this.gameOverHandled = false;
        this.boardTheme = localStorage.getItem('chess_board_theme') || 'classic';
        
        // Move Navigation / Stepper State
        this.historyStates = []; // Array of { fen, san, from, to }
        this.reviewIndex = null; // null = live board, 0..n = past ply

        // Clocks & Timer
        this.timeLimit = 300; // seconds (5 min default)
        this.whiteTime = 300;
        this.blackTime = 300;
        this.timerInterval = null;
        this.timerActive = false;
        this.clockStarted = false;

        // Evaluation Bar
        this.showEval = true;

        // Multiplayer WS
        this.ws = null;
        this.roomId = null;
        this.myColor = 'w';
        this.oppName = 'Waiting for Friend...';
        this.clockPingInterval = null;

        this.initDOM();
        this.applyBoardTheme(this.boardTheme);
        this.registerServiceWorker();
        if (window.chessAdMob) window.chessAdMob.init();
        this.loadUserProfile();
        this.setupEventListeners();
        this.startNewGame();
        this.checkUrlRoomInvite();

        // Show Log In / Sign Up / Play as Guest prompt on initial visit if not signed in
        const urlParams = new URLSearchParams(window.location.search);
        const isGuestDemo = urlParams.get('guest') === '1' || urlParams.get('demo') === '1';
        if (isGuestDemo) {
            sessionStorage.setItem('chess_guest_chosen', '1');
        } else if (!this.authUser && !sessionStorage.getItem('chess_guest_chosen')) {
            this.openAuthModal();
        }
    }

    isLocalDevOrigin() {
        const host = window.location.hostname;
        const port = window.location.port;
        return (host === '127.0.0.1' || host === 'localhost') && Boolean(port) && !window.Capacitor;
    }

    getApiBase() {
        if (this.serverUrl) return this.serverUrl;
        if (this.defaultServerUrl && !this.isLocalDevOrigin()) return this.defaultServerUrl;
        if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
            return '';
        }
        return 'http://10.0.2.2:8000';
    }

    apiFetch(path, options = {}) {
        return fetch(`${this.getApiBase()}${path}`, options);
    }

    getWsUrl(roomId) {
        const query = `username=${encodeURIComponent(this.currentUser)}&time_control=${this.timeLimit}`;
        const activeBase = this.serverUrl || (!this.isLocalDevOrigin() ? this.defaultServerUrl : '');
        if (activeBase) {
            const wsBase = activeBase.replace(/^http:/i, 'ws:').replace(/^https:/i, 'wss:');
            return `${wsBase}/ws/room/${encodeURIComponent(roomId)}?${query}`;
        }
        if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
            const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
            return `${protocol}//${window.location.host}/ws/room/${encodeURIComponent(roomId)}?${query}`;
        }
        return `ws://10.0.2.2:8000/ws/room/${encodeURIComponent(roomId)}?${query}`;
    }

    registerServiceWorker() {
        if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
            navigator.serviceWorker.register('./sw.js').catch(() => {});
        }
    }

    showToast(message, type = 'info') {
        const container = document.getElementById('toastContainer');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerText = message;
        container.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity 0.25s';
            setTimeout(() => toast.remove(), 260);
        }, 2800);
    }

    showConfirm({ title = 'Confirm', message = 'Are you sure?', icon = '❓', okText = 'Yes', cancelText = 'Cancel' }) {
        return new Promise((resolve) => {
            const modal = document.getElementById('confirmModal');
            if (!modal) {
                resolve(window.confirm(message));
                return;
            }
            document.getElementById('confirmIcon').innerText = icon;
            document.getElementById('confirmTitle').innerText = title;
            document.getElementById('confirmMessage').innerText = message;
            const okBtn = document.getElementById('confirmOkBtn');
            const cancelBtn = document.getElementById('confirmCancelBtn');
            okBtn.innerText = okText;
            cancelBtn.innerText = cancelText;

            const cleanup = (result) => {
                modal.classList.add('hidden');
                okBtn.onclick = null;
                cancelBtn.onclick = null;
                resolve(result);
            };
            okBtn.onclick = () => cleanup(true);
            cancelBtn.onclick = () => cleanup(false);
            modal.classList.remove('hidden');
        });
    }

    persistAuthUser(user, remember = true) {
        this.authUser = user;
        this.currentUser = user.username;
        const serialized = JSON.stringify(user);
        if (remember) {
            localStorage.setItem('chess_auth_user', serialized);
            sessionStorage.removeItem('chess_auth_user');
        } else {
            sessionStorage.setItem('chess_auth_user', serialized);
            localStorage.removeItem('chess_auth_user');
        }
    }

    rebuildHistoryStatesFromCurrentGame() {
        const verboseMoves = this.game.history({ verbose: true });
        const replay = new Chess();
        this.historyStates = [];
        verboseMoves.forEach((m) => {
            replay.move(m);
            this.historyStates.push({
                fen: replay.fen(),
                san: m.san,
                from: m.from,
                to: m.to
            });
        });
        this.lastMove = verboseMoves.length > 0 ? verboseMoves[verboseMoves.length - 1] : null;
        this.reviewIndex = null;
        if (this.reviewBanner) this.reviewBanner.classList.add('hidden');
    }

    initDOM() {
        this.boardEl = document.getElementById('chessboard');
        this.movesBody = document.getElementById('movesBody');
        this.statusText = document.getElementById('gameStatusText');
        this.reviewBanner = document.getElementById('reviewBanner');
        this.evalBarWrapper = document.getElementById('evalBarWrapper');
        this.evalFillWhite = document.getElementById('evalFillWhite');
        this.evalFillBlack = document.getElementById('evalFillBlack');
        this.evalScoreText = document.getElementById('evalScoreText');

        this.whiteClockEl = document.getElementById('selfClock');
        this.blackClockEl = document.getElementById('opponentClock');
        this.selfNameEl = document.getElementById('selfName');
        this.selfRatingEl = document.getElementById('selfRating');
        this.selfAvatarEl = document.getElementById('selfAvatar');
        this.selfCardEl = document.getElementById('selfCard');

        this.oppNameEl = document.getElementById('opponentName');
        this.oppRatingEl = document.getElementById('opponentRating');
        this.oppAvatarEl = document.getElementById('opponentAvatar');
        this.oppCardEl = document.getElementById('opponentCard');

        this.navUsernameEl = document.getElementById('navUsername');
        this.navEloEl = document.getElementById('navElo');
        this.navAvatarEl = document.getElementById('navAvatar');

        this.selfCapturedEl = document.getElementById('selfCaptured');
        this.oppCapturedEl = document.getElementById('opponentCaptured');
        this.selfDiffEl = document.getElementById('selfDiff');
        this.oppDiffEl = document.getElementById('opponentDiff');
    }

    async loadUserProfile() {
        const navLoginBtn = document.getElementById('navLoginBtn');
        const userProfileBtn = document.getElementById('userProfileBtn');
        const navLogoutBtn = document.getElementById('navLogoutBtn');

        if (this.authUser) {
            navLoginBtn.classList.add('hidden');
            userProfileBtn.classList.remove('hidden');
            navLogoutBtn.classList.remove('hidden');

            const avatarIcon = (this.authUser && this.authUser.avatar) ? this.authUser.avatar : this.currentUser.charAt(0).toUpperCase();
            this.navUsernameEl.innerText = this.currentUser;
            this.navAvatarEl.innerText = avatarIcon;
            this.selfAvatarEl.innerText = avatarIcon;

            try {
                const resp = await this.apiFetch(`/api/user/${encodeURIComponent(this.currentUser)}`);
                if (resp.ok) {
                    const data = await resp.json();
                    this.userElo = data.elo || 1200;
                    this.navEloEl.innerText = `${this.userElo} ELO`;
                    this.selfRatingEl.innerText = `Rating: ${this.userElo}`;
                }
            } catch (e) {
                console.warn("Could not fetch user profile:", e);
            }
        } else {
            navLoginBtn.classList.remove('hidden');
            userProfileBtn.classList.add('hidden');
            navLogoutBtn.classList.add('hidden');

            this.selfNameEl.innerText = `Guest (${this.playerColor === 'w' ? 'White' : 'Black'})`;
            this.selfAvatarEl.innerText = '👤';
            this.selfRatingEl.innerText = 'Rating: 1200';
            this.navUsernameEl.innerText = 'Guest';
            this.navAvatarEl.innerText = 'G';
            this.navEloEl.innerText = '1200 ELO';
        }

        this.updatePlayerLabels();
    }

    setupEventListeners() {
        // Tab switching
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
                btn.classList.add('active');
                const tab = btn.dataset.tab;
                const tabContent = document.getElementById(`tab-${tab}`);
                if (tabContent) tabContent.classList.add('active');
                if (tab === 'leaderboard') this.loadLeaderboard();
                if (tab === 'history') this.loadHistory();
            });
        });

        // Mode toggling
        document.getElementById('modeBotBtn').addEventListener('click', () => {
            document.getElementById('modeBotBtn').classList.add('active');
            document.getElementById('modeFriendBtn').classList.remove('active');
            document.getElementById('botConfigSection').classList.remove('hidden');
            document.getElementById('friendConfigSection').classList.add('hidden');
            this.mode = 'bot';
            this.oppAvatarEl.innerText = '🤖';
            this.oppNameEl.innerText = `${this.botName} (Bot)`;
            this.oppRatingEl.innerText = `Rating: ${this.botRating}`;
        });

        document.getElementById('modeFriendBtn').addEventListener('click', () => {
            document.getElementById('modeFriendBtn').classList.add('active');
            document.getElementById('modeBotBtn').classList.remove('active');
            document.getElementById('botConfigSection').classList.add('hidden');
            document.getElementById('friendConfigSection').classList.remove('hidden');
            this.mode = 'multiplayer';
            this.oppAvatarEl.innerText = '👥';
            this.oppNameEl.innerText = 'Waiting for Friend...';
            this.oppRatingEl.innerText = 'Online Match';
        });

        // Bot selection
        document.querySelectorAll('.bot-card').forEach(card => {
            card.addEventListener('click', () => {
                document.querySelectorAll('.bot-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                this.botDifficulty = card.dataset.bot;
                this.botName = card.dataset.name;
                this.botRating = parseInt(card.dataset.rating, 10);
                this.oppNameEl.innerText = `${this.botName} (Bot)`;
                this.oppRatingEl.innerText = `Rating: ${this.botRating}`;
            });
        });

        // Side selection
        document.querySelectorAll('.side-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.side-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.selectedSideSetting = btn.dataset.color || 'w';
                const resolved = this.selectedSideSetting === 'random' ? (Math.random() < 0.5 ? 'w' : 'b') : this.selectedSideSetting;
                this.playerColor = resolved;
                this.orientation = resolved;
                this.updatePlayerLabels();
                this.renderBoard();
            });
        });

        // Time control selection
        document.querySelectorAll('.time-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.time-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.timeLimit = parseInt(btn.dataset.time, 10);
                if (this.mode === 'bot' && this.game.history().length === 0) {
                    this.whiteTime = this.timeLimit;
                    this.blackTime = this.timeLimit;
                    this.timerActive = (this.timeLimit > 0);
                    this.updateClockDisplays();
                }
            });
        });

        // Start Bot Game
        document.getElementById('startBotGameBtn').addEventListener('click', () => {
            this.mode = 'bot';
            if (this.ws) {
                try { this.ws.close(); } catch (e) {}
                this.ws = null;
            }
            const resolved = this.selectedSideSetting === 'random' ? (Math.random() < 0.5 ? 'w' : 'b') : this.selectedSideSetting;
            this.playerColor = resolved;
            this.orientation = resolved;
            this.startNewGame();
            document.querySelector('[data-tab="moves"]').click();
        });

        // Multiplayer: Generate Room
        document.getElementById('createRoomBtn').addEventListener('click', () => {
            const code = 'CHESS-' + Math.floor(1000 + Math.random() * 9000);
            this.mode = 'multiplayer';
            this.roomId = code;
            document.getElementById('roomCodeText').innerText = code;
            document.getElementById('roomShareBox').classList.remove('hidden');
            document.getElementById('roomStatusText').innerText = 'Connecting to room...';
            this.connectWebSocket(code);
        });

        // Multiplayer: Join Room
        document.getElementById('joinRoomBtn').addEventListener('click', () => {
            const input = document.getElementById('joinRoomInput').value.trim().toUpperCase();
            if (!input) {
                this.showToast('Please enter a room code', 'warn');
                return;
            }
            this.mode = 'multiplayer';
            this.roomId = input;
            this.connectWebSocket(input);
        });

        // Copy Room Code
        document.getElementById('copyRoomBtn').addEventListener('click', async () => {
            if (this.roomId) {
                try {
                    await navigator.clipboard.writeText(this.roomId);
                    this.showToast(`Room Code copied: ${this.roomId}`);
                } catch (e) {
                    this.showToast(`Room Code: ${this.roomId}`);
                }
            }
        });

        // Share Room Invite Link
        const shareRoomBtn = document.getElementById('shareRoomBtn');
        if (shareRoomBtn) {
            shareRoomBtn.addEventListener('click', () => this.shareRoomInvite());
        }

        // Board Theme Selection
        document.querySelectorAll('#boardThemeSelector .theme-chip').forEach((btn) => {
            btn.addEventListener('click', () => {
                this.applyBoardTheme(btn.dataset.theme || 'classic');
                this.showToast(`Theme changed to ${btn.dataset.theme}`);
            });
        });

        // Nav Tools: Flip Board (only rotates visual orientation)
        document.getElementById('flipBoardBtn').addEventListener('click', () => {
            this.orientation = (this.orientation === 'w') ? 'b' : 'w';
            this.updatePlayerLabels();
            this.renderBoard();
            this.updateCapturedPieces();
            this.updateClockDisplays();
            this.updateEvaluation();
        });

        // Nav Tools: Toggle Eval Bar
        const evalBtn = document.getElementById('toggleEvalBtn');
        evalBtn.addEventListener('click', () => {
            this.showEval = !this.showEval;
            evalBtn.classList.toggle('active', this.showEval);
            this.evalBarWrapper.classList.toggle('hidden', !this.showEval);
            if (this.showEval) this.updateEvaluation();
        });

        // Nav Tools: Toggle Sound
        const soundBtn = document.getElementById('toggleSoundBtn');
        soundBtn.addEventListener('click', () => {
            sounds.muted = !sounds.muted;
            soundBtn.innerHTML = sounds.muted
                ? '🔇 <span class="nav-label">Mute</span>'
                : '🔊 <span class="nav-label">Sound</span>';
            soundBtn.classList.toggle('active', !sounds.muted);
        });

        // Server / Android Settings Modal
        const serverBtn = document.getElementById('serverSettingsBtn');
        if (serverBtn) {
            serverBtn.addEventListener('click', () => this.openServerSettingsModal());
        }
        const closeServerBtn = document.getElementById('closeServerSettingsBtn');
        if (closeServerBtn) {
            closeServerBtn.addEventListener('click', () => {
                document.getElementById('serverSettingsModal').classList.add('hidden');
            });
        }
        const saveServerBtn = document.getElementById('saveServerUrlBtn');
        if (saveServerBtn) {
            saveServerBtn.addEventListener('click', async () => {
                const raw = document.getElementById('serverUrlInput').value.trim().replace(/\/+$/, '');
                this.serverUrl = raw;
                if (raw) localStorage.setItem('chess_server_url', raw);
                else localStorage.removeItem('chess_server_url');
                const ok = await this.checkServerHealth();
                if (ok) {
                    this.showToast('Connected to backend server!');
                    this.loadUserProfile();
                } else {
                    this.showToast('Server unreachable — Offline Bot AI remains available', 'warn');
                }
            });
        }
        const resetServerBtn = document.getElementById('resetServerUrlBtn');
        if (resetServerBtn) {
            resetServerBtn.addEventListener('click', async () => {
                this.serverUrl = '';
                localStorage.removeItem('chess_server_url');
                document.getElementById('serverUrlInput').value = '';
                await this.checkServerHealth();
                this.showToast('Reset to default server origin');
            });
        }

        // User Profile Modal
        document.getElementById('userProfileBtn').addEventListener('click', () => {
            this.openUserProfileModal();
        });
        document.getElementById('closeProfileModalBtn').addEventListener('click', () => {
            document.getElementById('userProfileModal').classList.add('hidden');
        });
        document.getElementById('saveProfileBtn').addEventListener('click', async () => {
            const nameInput = document.getElementById('usernameInput').value.trim();
            if (!nameInput || nameInput.length < 3) {
                this.showToast('Username must be at least 3 characters', 'error');
                return;
            }
            if (this.authUser) {
                try {
                    const resp = await this.apiFetch('/api/user/profile', {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            old_username: this.currentUser,
                            new_username: nameInput
                        })
                    });
                    const data = await resp.json();
                    if (!resp.ok || data.error) {
                        this.showToast(data.error || 'Could not update profile', 'error');
                        return;
                    }
                    const remember = Boolean(localStorage.getItem('chess_auth_user'));
                    this.persistAuthUser(data.user, remember);
                    this.showToast('Profile updated!');
                } catch (e) {
                    this.showToast('Network error updating profile', 'error');
                    return;
                }
            } else {
                this.currentUser = nameInput;
            }
            this.loadUserProfile();
            document.getElementById('userProfileModal').classList.add('hidden');
        });

        const deleteAccBtn = document.getElementById('deleteAccountBtn');
        if (deleteAccBtn) {
            deleteAccBtn.addEventListener('click', async () => {
                if (!this.authUser) return;
                const pwInput = document.getElementById('deleteAccountPassword');
                const password = pwInput ? pwInput.value : '';
                if (!password) {
                    this.showToast('Please enter your password to delete account', 'error');
                    return;
                }
                const yes = await this.showConfirm({
                    icon: '⚠️',
                    title: 'Delete Account Permanently',
                    message: 'This will permanently delete your ChessHub account, ELO, and login details. Continue?',
                    okText: 'Delete Forever'
                });
                if (!yes) return;

                try {
                    const resp = await this.apiFetch('/api/auth/delete-account', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            username: this.currentUser,
                            password
                        })
                    });
                    const data = await resp.json();
                    if (!resp.ok || data.error) {
                        this.showToast(data.error || 'Could not delete account', 'error');
                        return;
                    }
                    if (pwInput) pwInput.value = '';
                    document.getElementById('userProfileModal').classList.add('hidden');
                    this.clearAuthSession('Account deleted permanently');
                } catch (e) {
                    this.showToast('Network error deleting account', 'error');
                }
            });
        }

        // Auth Modal Handlers
        const navLogin = document.getElementById('navLoginBtn');
        if (navLogin) {
            navLogin.addEventListener('click', (e) => {
                e.preventDefault();
                this.openAuthModal();
            });
        }

        const tabLogin = document.getElementById('tabLoginBtn');
        const tabReg = document.getElementById('tabRegisterBtn');
        const loginF = document.getElementById('loginForm');
        const regF = document.getElementById('registerForm');
        const alertB = document.getElementById('authAlert');

        const activateTab = (tab) => {
            if (tab === 'login') {
                if (tabLogin) tabLogin.classList.add('active');
                if (tabReg) tabReg.classList.remove('active');
                if (loginF) loginF.classList.remove('hidden');
                if (regF) regF.classList.add('hidden');
            } else {
                if (tabReg) tabReg.classList.add('active');
                if (tabLogin) tabLogin.classList.remove('active');
                if (regF) regF.classList.remove('hidden');
                if (loginF) loginF.classList.add('hidden');
            }
            if (alertB) alertB.classList.add('hidden');
        };

        if (tabLogin) tabLogin.addEventListener('click', () => activateTab('login'));
        if (tabReg) tabReg.addEventListener('click', () => activateTab('register'));

        const linkReg = document.getElementById('linkToRegister');
        if (linkReg) linkReg.addEventListener('click', (e) => { e.preventDefault(); activateTab('register'); });

        const linkLog = document.getElementById('linkToLogin');
        if (linkLog) linkLog.addEventListener('click', (e) => { e.preventDefault(); activateTab('login'); });

        // Password Show/Hide Toggles
        const toggleLoginPw = document.getElementById('toggleLoginPwBtn');
        if (toggleLoginPw) {
            toggleLoginPw.addEventListener('click', () => {
                const inp = document.getElementById('loginPassword');
                if (inp) {
                    inp.type = (inp.type === 'password') ? 'text' : 'password';
                    toggleLoginPw.innerText = (inp.type === 'password') ? '👁️' : '🙈';
                }
            });
        }

        const toggleRegPw = document.getElementById('toggleRegPwBtn');
        if (toggleRegPw) {
            toggleRegPw.addEventListener('click', () => {
                const inp = document.getElementById('regPassword');
                if (inp) {
                    inp.type = (inp.type === 'password') ? 'text' : 'password';
                    toggleRegPw.innerText = (inp.type === 'password') ? '👁️' : '🙈';
                }
            });
        }

        // Chess.com Skill Selector Cards
        document.querySelectorAll('.skill-card').forEach(card => {
            card.addEventListener('click', () => {
                document.querySelectorAll('.skill-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                this.selectedSkill = card.dataset.skill || 'beginner';
            });
        });

        // Avatar Choices
        document.querySelectorAll('.avatar-opt').forEach(opt => {
            opt.addEventListener('click', () => {
                document.querySelectorAll('.avatar-opt').forEach(o => o.classList.remove('active'));
                opt.classList.add('active');
                this.selectedAvatar = opt.dataset.avatar || '♟️';
            });
        });

        // Real-Time Username Availability Check (Debounced)
        const regUsernameInp = document.getElementById('regUsername');
        const regFeedback = document.getElementById('regUsernameFeedback');
        let checkUsernameTimeout = null;

        if (regUsernameInp && regFeedback) {
            regUsernameInp.addEventListener('input', () => {
                clearTimeout(checkUsernameTimeout);
                const u = regUsernameInp.value.trim();
                if (u.length < 3) {
                    regFeedback.innerText = '';
                    regFeedback.className = 'username-feedback';
                    return;
                }
                regFeedback.innerText = 'Checking...';
                regFeedback.className = 'username-feedback';
                checkUsernameTimeout = setTimeout(async () => {
                    try {
                        const r = await this.apiFetch(`/api/auth/check-username?username=${encodeURIComponent(u)}`);
                        const d = await r.json();
                        if (d.available) {
                            regFeedback.innerText = '✓ Available';
                            regFeedback.className = 'username-feedback available';
                        } else {
                            regFeedback.innerText = '✗ Taken';
                            regFeedback.className = 'username-feedback taken';
                        }
                    } catch (e) {
                        regFeedback.innerText = '';
                    }
                }, 300);
            });
        }

        const closeAuth = document.getElementById('closeAuthModalBtn');
        if (closeAuth) {
            closeAuth.addEventListener('click', () => {
                sessionStorage.setItem('chess_guest_chosen', '1');
                document.getElementById('authModal').classList.add('hidden');
            });
        }
        const contGuest = document.getElementById('continueGuestBtn');
        if (contGuest) {
            contGuest.addEventListener('click', () => {
                sessionStorage.setItem('chess_guest_chosen', '1');
                document.getElementById('authModal').classList.add('hidden');
                this.showToast('Playing as Guest');
            });
        }

        // Login Handler
        const doLogin = async () => {
            const usernameInput = document.getElementById('loginUsername');
            const passwordInput = document.getElementById('loginPassword');
            const btn = document.getElementById('submitLoginBtn');
            const alertBox = document.getElementById('authAlert');
            const username = usernameInput ? usernameInput.value.trim() : '';
            const password = passwordInput ? passwordInput.value : '';

            if (!username || !password) {
                alertBox.className = 'auth-alert error';
                alertBox.innerText = 'Please enter username (or email) and password';
                alertBox.classList.remove('hidden');
                return;
            }

            btn.disabled = true;
            btn.innerText = 'Signing in...';

            try {
                const resp = await this.apiFetch('/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, password })
                });
                const data = await resp.json();
                btn.disabled = false;
                btn.innerText = 'Log In';

                if (!resp.ok || data.error) {
                    alertBox.className = 'auth-alert error';
                    alertBox.innerText = data.error || 'Login failed';
                    alertBox.classList.remove('hidden');
                } else {
                    alertBox.className = 'auth-alert success';
                    alertBox.innerText = `Welcome back, ${data.user.username}!`;
                    alertBox.classList.remove('hidden');
                    const remember = document.getElementById('rememberMeCheckbox')?.checked !== false;
                    this.persistAuthUser(data.user, remember);
                    setTimeout(() => {
                        document.getElementById('authModal').classList.add('hidden');
                        this.loadUserProfile();
                    }, 400);
                }
            } catch (err) {
                btn.disabled = false;
                btn.innerText = 'Log In';
                alertBox.className = 'auth-alert error';
                alertBox.innerText = 'Network error during login';
                alertBox.classList.remove('hidden');
            }
        };

        const submitLogin = document.getElementById('submitLoginBtn');
        if (submitLogin) submitLogin.addEventListener('click', doLogin);

        const loginPass = document.getElementById('loginPassword');
        if (loginPass) {
            loginPass.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') doLogin();
            });
        }

        // Register Handler (Chess.com Onboarding)
        const doRegister = async () => {
            const username = document.getElementById('regUsername').value.trim();
            const password = document.getElementById('regPassword').value;
            const confirmPw = document.getElementById('regConfirmPassword').value;
            const email = (document.getElementById('regEmail')?.value || '').trim();
            const btn = document.getElementById('submitRegisterBtn');
            const alertBox = document.getElementById('authAlert');

            if (!username || username.length < 3) {
                alertBox.className = 'auth-alert error';
                alertBox.innerText = 'Username must be at least 3 characters';
                alertBox.classList.remove('hidden');
                return;
            }

            if (!password || password.length < 4) {
                alertBox.className = 'auth-alert error';
                alertBox.innerText = 'Password must be at least 4 characters';
                alertBox.classList.remove('hidden');
                return;
            }

            if (password !== confirmPw) {
                alertBox.className = 'auth-alert error';
                alertBox.innerText = 'Passwords do not match';
                alertBox.classList.remove('hidden');
                return;
            }

            btn.disabled = true;
            btn.innerText = 'Creating account...';

            try {
                const resp = await this.apiFetch('/api/auth/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        username,
                        password,
                        email,
                        skill_level: this.selectedSkill || 'beginner',
                        avatar: this.selectedAvatar || '♟️'
                    })
                });
                const data = await resp.json();
                btn.disabled = false;
                btn.innerText = 'Create Free Account';

                if (!resp.ok || data.error) {
                    alertBox.className = 'auth-alert error';
                    alertBox.innerText = data.error || 'Registration failed';
                    alertBox.classList.remove('hidden');
                } else {
                    alertBox.className = 'auth-alert success';
                    alertBox.innerText = `Welcome to ChessHub, ${data.user.username}! Starting ELO: ${data.user.elo}`;
                    alertBox.classList.remove('hidden');
                    this.persistAuthUser(data.user, true);
                    setTimeout(() => {
                        document.getElementById('authModal').classList.add('hidden');
                        this.loadUserProfile();
                    }, 600);
                }
            } catch (err) {
                btn.disabled = false;
                btn.innerText = 'Create Free Account';
                alertBox.className = 'auth-alert error';
                alertBox.innerText = 'Network error during registration';
                alertBox.classList.remove('hidden');
            }
        };

        const submitReg = document.getElementById('submitRegisterBtn');
        if (submitReg) submitReg.addEventListener('click', doRegister);

        const regConfirm = document.getElementById('regConfirmPassword');
        if (regConfirm) {
            regConfirm.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') doRegister();
            });
        }

        // Logout
        document.getElementById('navLogoutBtn').addEventListener('click', async () => {
            const yes = await this.showConfirm({
                icon: '🚪',
                title: 'Log Out',
                message: 'Log out of your account?',
                okText: 'Log Out'
            });
            if (yes) {
                this.clearAuthSession('Logged out');
            }
        });

        // Game Actions
        const hintBtn = document.getElementById('hintBtn');
        if (hintBtn) {
            hintBtn.addEventListener('click', () => this.requestHint());
        }
        const undoBtn = document.getElementById('undoBtn');
        if (undoBtn) {
            undoBtn.addEventListener('click', () => this.requestUndo());
        }

        document.getElementById('resignBtn').addEventListener('click', async () => {
            if (this.game.game_over() || this.gameOverHandled) return;
            if (this.mode === 'multiplayer' && this.myColor === 'spectator') return;
            const yes = await this.showConfirm({
                icon: '🏳️',
                title: 'Resign Match',
                message: 'Are you sure you want to resign this match?',
                okText: 'Resign'
            });
            if (yes) {
                if (this.mode === 'multiplayer' && this.ws) {
                    this.ws.send(JSON.stringify({ type: 'resign' }));
                } else {
                    const result = this.playerColor === 'w' ? '0-1' : '1-0';
                    this.handleGameOver("Resignation", result);
                }
            }
        });

        document.getElementById('offerDrawBtn').addEventListener('click', () => {
            if (this.game.game_over() || this.gameOverHandled) return;
            if (this.mode === 'multiplayer' && this.ws) {
                if (this.myColor === 'spectator') return;
                this.ws.send(JSON.stringify({ type: 'draw_offer' }));
                this.showToast("Draw offer sent to opponent.");
            } else {
                // In bot mode, bot evaluates position score
                if (Math.abs(this.currentEvalScore || 0) < 150 && this.game.history().length >= 6) {
                    this.showToast(`${this.botName} accepted the draw!`);
                    this.handleGameOver("Draw by Agreement", "1/2-1/2");
                } else {
                    this.showToast(`${this.botName} declined the draw offer.`, 'warn');
                }
            }
        });

        document.getElementById('newGameBtn').addEventListener('click', () => {
            if (this.mode === 'multiplayer' && this.ws) {
                if (this.myColor === 'spectator') return;
                this.ws.send(JSON.stringify({ type: 'rematch_offer' }));
                this.showToast("Rematch request sent to opponent.");
            } else {
                this.startNewGame();
            }
        });

        document.getElementById('copyPgnBtn').addEventListener('click', async () => {
            const pgn = this.game.pgn();
            try {
                await navigator.clipboard.writeText(pgn || "1. ");
                this.showToast("PGN copied to clipboard!");
            } catch (e) {
                this.showToast("Copy failed on this device", 'warn');
            }
        });

        document.getElementById('rematchBtn').addEventListener('click', () => {
            document.getElementById('gameOverModal').classList.add('hidden');
            if (this.mode === 'multiplayer' && this.ws) {
                this.ws.send(JSON.stringify({ type: 'rematch_offer' }));
                this.showToast("Rematch request sent!");
            } else {
                this.startNewGame();
            }
        });

        document.getElementById('closeModalBtn').addEventListener('click', () => {
            document.getElementById('gameOverModal').classList.add('hidden');
        });

        // Stepper Navigation Controls
        document.getElementById('stepStartBtn').addEventListener('click', () => this.stepToMove(0));
        document.getElementById('stepPrevBtn').addEventListener('click', () => this.stepRelative(-1));
        document.getElementById('stepNextBtn').addEventListener('click', () => this.stepRelative(1));
        document.getElementById('stepLiveBtn').addEventListener('click', () => this.returnToLive());
        document.getElementById('returnLiveBtn').addEventListener('click', () => this.returnToLive());

        // Keyboard arrow navigation
        window.addEventListener('keydown', (e) => {
            if (e.target.tagName === 'INPUT') return;
            if (e.key === 'ArrowLeft') this.stepRelative(-1);
            if (e.key === 'ArrowRight') this.stepRelative(1);
        });

        // Chat Send
        const sendChat = () => {
            const input = document.getElementById('chatInput');
            const msg = input.value.trim();
            if (msg && this.ws) {
                this.ws.send(JSON.stringify({ type: 'chat', message: msg }));
                input.value = '';
            } else if (msg && this.mode === 'bot') {
                this.appendChatMessage(this.currentUser, this.orientation, msg, 'Just now');
                input.value = '';
                setTimeout(() => {
                    const replies = ["Good luck!", "Nice move!", "Let's see...", "I will win this!"];
                    const reply = replies[Math.floor(Math.random() * replies.length)];
                    this.appendChatMessage(this.botName, this.orientation === 'w' ? 'b' : 'w', reply, 'Just now');
                }, 800);
            }
        };
        document.getElementById('sendChatBtn').addEventListener('click', sendChat);
        document.getElementById('chatInput').addEventListener('keydown', (e) => {
            if (e.key === 'Enter') sendChat();
        });

        // Draw response buttons
        document.getElementById('acceptDrawBtn').addEventListener('click', () => {
            document.getElementById('drawOfferModal').classList.add('hidden');
            if (this.ws) this.ws.send(JSON.stringify({ type: 'draw_response', accept: true }));
        });
        document.getElementById('declineDrawBtn').addEventListener('click', () => {
            document.getElementById('drawOfferModal').classList.add('hidden');
            if (this.ws) this.ws.send(JSON.stringify({ type: 'draw_response', accept: false }));
        });

        // Refresh buttons
        document.getElementById('refreshLeaderboardBtn').addEventListener('click', () => this.loadLeaderboard());
        document.getElementById('refreshHistoryBtn').addEventListener('click', () => this.loadHistory());
    }

    updatePlayerLabels() {
        if (this.mode === 'multiplayer' && this.myColor === 'spectator') {
            this.selfNameEl.innerText = `${this.currentUser} (Spectator)`;
            return;
        }
        const activeColor = (this.mode === 'multiplayer') ? this.myColor : this.playerColor;
        const isWhite = (activeColor === 'w');
        this.selfNameEl.innerText = `${this.currentUser} (${isWhite ? 'White' : 'Black'})`;
        if (this.mode === 'bot') {
            this.oppNameEl.innerText = `${this.botName} (${isWhite ? 'Black' : 'White'})`;
        }
    }

    startNewGame() {
        this.game.reset();
        this.selectedSquare = null;
        this.draggedSquare = null;
        this.lastMove = null;
        this.hintMove = null;
        this.isWaitingForBot = false;
        this.gameOverHandled = false;
        this.reviewIndex = null;
        this.historyStates = [];

        this.whiteTime = this.timeLimit;
        this.blackTime = this.timeLimit;
        this.timerActive = (this.timeLimit > 0);
        this.clockStarted = false;
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }

        this.updatePlayerLabels();
        this.renderBoard();
        this.updateMovesTable();
        this.updateStatus();
        this.updateCapturedPieces();
        this.updateEvaluation();
        this.updateClockDisplays();

        if (this.mode === 'bot' && this.playerColor === 'b') {
            this.triggerBotMove();
        }
    }

    // ------------------------------------------
    // Board Rendering & Move Interaction
    // ------------------------------------------
    renderBoard() {
        this.boardEl.innerHTML = '';
        const isFlipped = (this.orientation === 'b');
        const ranks = isFlipped ? [1,2,3,4,5,6,7,8] : [8,7,6,5,4,3,2,1];
        const files = isFlipped ? ['h','g','f','e','d','c','b','a'] : ['a','b','c','d','e','f','g','h'];

        const boardInstance = this.getDisplayBoard();
        const inCheck = boardInstance.in_check();
        const turnColor = boardInstance.turn();

        ranks.forEach((rank, rIdx) => {
            files.forEach((file, fIdx) => {
                const sq = `${file}${rank}`;
                const squareEl = document.createElement('div');
                const isLight = (rIdx + fIdx) % 2 === 0;
                squareEl.className = `square ${isLight ? 'light' : 'dark'}`;
                squareEl.dataset.square = sq;

                // Rank notation
                if (fIdx === 7) {
                    const rCoord = document.createElement('span');
                    rCoord.className = 'coord rank';
                    rCoord.innerText = rank;
                    squareEl.appendChild(rCoord);
                }
                // File notation
                if (rIdx === 7) {
                    const fCoord = document.createElement('span');
                    fCoord.className = 'coord file';
                    fCoord.innerText = file;
                    squareEl.appendChild(fCoord);
                }

                // Last move highlight
                if (this.lastMove && (this.lastMove.from === sq || this.lastMove.to === sq)) {
                    squareEl.classList.add('last-move');
                }

                // Selected square highlight
                if (this.selectedSquare === sq) {
                    squareEl.classList.add('selected');
                }

                // Best-move hint highlight
                if (this.hintMove && (this.hintMove.from === sq || this.hintMove.to === sq)) {
                    squareEl.classList.add('hint-square');
                }

                // King check highlight
                const piece = boardInstance.get(sq);
                if (piece && piece.type === 'k' && piece.color === turnColor && inCheck) {
                    squareEl.classList.add('check');
                }

                // Piece rendering
                if (piece) {
                    const pieceEl = document.createElement('div');
                    pieceEl.className = 'piece';
                    pieceEl.dataset.square = sq;
                    pieceEl.innerHTML = PIECES_SVG[`${piece.color}${piece.type}`];

                    // Enable Drag & Drop (desktop + mobile touch) only if viewing live board and turn is valid
                    const isMovable = this.reviewIndex === null && !this.game.game_over() && !this.gameOverHandled && !this.isWaitingForBot &&
                        (this.mode !== 'bot' || piece.color === this.playerColor) &&
                        (this.mode !== 'multiplayer' || (piece.color === this.myColor && piece.color === turnColor));

                    if (isMovable) {
                        pieceEl.draggable = true;
                        pieceEl.addEventListener('dragstart', (e) => this.handleDragStart(e, sq));
                        pieceEl.addEventListener('dragend', (e) => this.handleDragEnd(e));
                        pieceEl.addEventListener('touchstart', (e) => this.handleTouchStart(e, sq, pieceEl), { passive: false });
                    }

                    squareEl.appendChild(pieceEl);
                }

                // Drag & Drop drop target listeners
                squareEl.addEventListener('dragover', (e) => this.handleDragOver(e, squareEl));
                squareEl.addEventListener('dragleave', () => squareEl.classList.remove('drag-over'));
                squareEl.addEventListener('drop', (e) => this.handleDrop(e, sq, squareEl));

                // Square click listener
                squareEl.addEventListener('click', () => this.handleSquareClick(sq));

                this.boardEl.appendChild(squareEl);
            });
        });

        // Add Legal Move Hint Circles
        if (this.selectedSquare && this.reviewIndex === null) {
            const moves = this.game.moves({ square: this.selectedSquare, verbose: true });
            moves.forEach(m => {
                const targetSqEl = this.boardEl.querySelector(`[data-square="${m.to}"]`);
                if (targetSqEl) {
                    const hint = document.createElement('div');
                    hint.className = m.captured ? 'move-hint-capture' : 'move-hint-dot';
                    targetSqEl.appendChild(hint);
                }
            });
        }

        // Active turn cards styling
        this.updateActiveTurnCard();
    }

    getDisplayBoard() {
        if (this.reviewIndex !== null && this.historyStates[this.reviewIndex]) {
            const tempBoard = new Chess();
            tempBoard.load(this.historyStates[this.reviewIndex].fen);
            return tempBoard;
        }
        return this.game;
    }

    updateActiveTurnCard() {
        const board = this.getDisplayBoard();
        const turn = board.turn();
        const selfColor = (this.mode === 'multiplayer') ? (this.myColor === 'b' ? 'b' : 'w') : this.playerColor;
        const isSelfTurn = (turn === selfColor);

        this.selfCardEl.classList.toggle('active-turn', isSelfTurn);
        this.oppCardEl.classList.toggle('active-turn', !isSelfTurn);
    }

    // ------------------------------------------
    // Touch Drag and Drop (Android / Mobile)
    // ------------------------------------------
    handleTouchStart(e, sq, pieceEl) {
        if (this.reviewIndex !== null || e.touches.length !== 1) return;
        const touch = e.touches[0];
        const rect = pieceEl.getBoundingClientRect();

        // Create floating ghost piece
        const ghost = document.createElement('div');
        ghost.className = 'touch-drag-ghost';
        ghost.style.width = `${rect.width}px`;
        ghost.style.height = `${rect.height}px`;
        ghost.style.left = `${touch.clientX}px`;
        ghost.style.top = `${touch.clientY}px`;
        ghost.innerHTML = pieceEl.innerHTML;
        document.body.appendChild(ghost);

        this.touchDragState = {
            from: sq,
            ghost,
            startX: touch.clientX,
            startY: touch.clientY,
            moved: false
        };

        const onTouchMove = (ev) => {
            if (!this.touchDragState || ev.touches.length !== 1) return;
            const t = ev.touches[0];
            if (Math.hypot(t.clientX - this.touchDragState.startX, t.clientY - this.touchDragState.startY) > 6) {
                this.touchDragState.moved = true;
            }
            ev.preventDefault();
            this.touchDragState.ghost.style.left = `${t.clientX}px`;
            this.touchDragState.ghost.style.top = `${t.clientY}px`;

            document.querySelectorAll('.square.drag-over').forEach(s => s.classList.remove('drag-over'));
            const el = document.elementFromPoint(t.clientX, t.clientY);
            const sqEl = el ? el.closest('.square') : null;
            if (sqEl) sqEl.classList.add('drag-over');
        };

        const onTouchEnd = (ev) => {
            window.removeEventListener('touchmove', onTouchMove);
            window.removeEventListener('touchend', onTouchEnd);
            window.removeEventListener('touchcancel', onTouchEnd);
            document.querySelectorAll('.square.drag-over').forEach(s => s.classList.remove('drag-over'));

            if (!this.touchDragState) return;
            const state = this.touchDragState;
            this.touchDragState = null;
            if (state.ghost && state.ghost.parentNode) state.ghost.remove();

            if (!state.moved) {
                // Treat as tap-to-select/move
                this.handleSquareClick(state.from);
                return;
            }

            const t = ev.changedTouches[0];
            const el = document.elementFromPoint(t.clientX, t.clientY);
            const sqEl = el ? el.closest('.square') : null;
            const targetSq = sqEl ? sqEl.dataset.square : null;
            if (targetSq && targetSq !== state.from) {
                this.attemptMove(state.from, targetSq);
            }
        };

        window.addEventListener('touchmove', onTouchMove, { passive: false });
        window.addEventListener('touchend', onTouchEnd);
        window.addEventListener('touchcancel', onTouchEnd);
    }

    // ------------------------------------------
    // Drag and Drop Handlers
    // ------------------------------------------
    handleDragStart(e, sq) {
        if (this.reviewIndex !== null) return;
        this.draggedSquare = sq;
        this.selectedSquare = sq;
        e.dataTransfer.setData('text/plain', sq);
        e.dataTransfer.effectAllowed = 'move';
        setTimeout(() => {
            const piece = e.target;
            if (piece) piece.classList.add('dragging');
            this.renderBoard();
        }, 0);
    }

    handleDragOver(e, squareEl) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        squareEl.classList.add('drag-over');
    }

    handleDragEnd(e) {
        if (e.target) e.target.classList.remove('dragging');
        document.querySelectorAll('.square').forEach(sq => sq.classList.remove('drag-over'));
        this.draggedSquare = null;
    }

    handleDrop(e, targetSq, squareEl) {
        e.preventDefault();
        squareEl.classList.remove('drag-over');
        if (!this.draggedSquare) return;

        const from = this.draggedSquare;
        const to = targetSq;
        this.draggedSquare = null;

        if (from === to) return;
        this.attemptMove(from, to);
    }

    // ------------------------------------------
    // Square Click Handler (Click-to-Move)
    // ------------------------------------------
    handleSquareClick(sq) {
        if (this.reviewIndex !== null) {
            this.returnToLive();
            return;
        }

        if (this.game.game_over() || this.gameOverHandled || this.isWaitingForBot) return;
        if (this.mode === 'multiplayer' && this.game.turn() !== this.myColor) return;

        const piece = this.game.get(sq);

        if (this.selectedSquare) {
            if (this.selectedSquare === sq) {
                this.selectedSquare = null;
                this.renderBoard();
                return;
            }

            // Clicking another piece of current turn color switches selection
            if (piece && piece.color === this.game.turn()) {
                if (this.mode === 'bot' && piece.color !== this.playerColor) return;
                this.selectedSquare = sq;
                this.renderBoard();
                return;
            }

            // Attempt move from selected square to clicked square
            this.attemptMove(this.selectedSquare, sq);
        } else {
            // Select piece
            if (piece && piece.color === this.game.turn()) {
                if (this.mode === 'bot' && piece.color !== this.playerColor) return;
                this.selectedSquare = sq;
                this.renderBoard();
            }
        }
    }

    attemptMove(from, to) {
        const piece = this.game.get(from);
        if (!piece) return;

        // Check for Pawn Promotion
        const isPromotion = piece.type === 'p' && 
            ((piece.color === 'w' && to[1] === '8') || (piece.color === 'b' && to[1] === '1'));

        if (isPromotion) {
            // Check if move is legal with default queen promotion first
            const moves = this.game.moves({ square: from, verbose: true });
            const isLegalTarget = moves.some(m => m.to === to);
            if (isLegalTarget) {
                this.showPromotionDialog(from, to);
                return;
            }
        }

        this.executeMove(from, to, 'q');
    }

    executeMove(from, to, promotion = 'q') {
        const move = this.game.move({ from, to, promotion });
        if (move) {
            this.selectedSquare = null;
            this.hintMove = null;
            this.lastMove = move;

            // Audio cues
            if (move.flags.includes('k') || move.flags.includes('q')) {
                sounds.playCastle();
            } else if (move.captured) {
                sounds.playCapture();
            } else {
                sounds.playMove();
            }

            if (this.game.in_check()) {
                sounds.playCheck();
            }

            // Save history position for move stepper
            this.historyStates.push({
                fen: this.game.fen(),
                san: move.san,
                from: move.from,
                to: move.to
            });

            this.renderBoard();
            this.updateMovesTable();
            this.updateStatus();
            this.updateCapturedPieces();
            this.updateEvaluation();

            // Start clock after the first move is played
            if (this.mode === 'bot' && !this.clockStarted && !this.game.game_over()) {
                this.clockStarted = true;
                this.startTimer();
            }

            // Multiplayer Send
            if (this.mode === 'multiplayer' && this.ws) {
                const uci = `${from}${to}${move.promotion || ''}`;
                this.ws.send(JSON.stringify({ type: 'move', uci }));
            }

            // Bot response
            if (this.mode === 'bot' && !this.game.game_over()) {
                this.triggerBotMove();
            }

            // Game over check
            if (this.game.game_over()) {
                this.checkGameOver();
            }
        } else {
            this.selectedSquare = null;
            this.renderBoard();
        }
    }

    // ------------------------------------------
    // Bot Opponent Logic (Online API + Offline JS Fallback)
    // ------------------------------------------
    applyBotMoveResult(data) {
        if (!data || !data.from || !data.to) {
            this.isWaitingForBot = false;
            return;
        }
        setTimeout(() => {
            const move = this.game.move({
                from: data.from,
                to: data.to,
                promotion: data.promotion || 'q'
            });
            this.lastMove = move;
            this.isWaitingForBot = false;

            if (move) {
                if (move.flags.includes('k') || move.flags.includes('q')) {
                    sounds.playCastle();
                } else if (move.captured) {
                    sounds.playCapture();
                } else {
                    sounds.playMove();
                }

                if (this.game.in_check()) {
                    sounds.playCheck();
                }

                this.historyStates.push({
                    fen: this.game.fen(),
                    san: move.san,
                    from: move.from,
                    to: move.to
                });
            }

            this.renderBoard();
            this.updateMovesTable();
            this.updateStatus();
            this.updateCapturedPieces();
            this.updateEvaluation();

            // Start clock after the first move is played
            if (this.mode === 'bot' && !this.clockStarted && !this.game.game_over()) {
                this.clockStarted = true;
                this.startTimer();
            }

            if (this.game.game_over()) {
                this.checkGameOver();
            }
        }, 350);
    }

    async triggerBotMove() {
        this.isWaitingForBot = true;
        this.statusText.innerText = `${this.botName} is thinking...`;
        const currentFen = this.game.fen();

        try {
            const resp = await this.apiFetch('/api/bot/move', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    fen: currentFen,
                    difficulty: this.botDifficulty
                })
            });
            if (!resp.ok) throw new Error('Server bot error');
            const data = await resp.json();

            if (data.uci) {
                this.applyBotMoveResult(data);
            } else {
                this.isWaitingForBot = false;
            }
        } catch (e) {
            // Fallback to local JS chess engine for offline PWA / Android APK play
            if (window.LocalChessEngine) {
                const localMove = window.LocalChessEngine.getBestMove(currentFen, this.botDifficulty);
                if (localMove) {
                    this.applyBotMoveResult(localMove);
                    return;
                }
            }
            console.error("Bot Move Error:", e);
            this.isWaitingForBot = false;
        }
    }

    // ------------------------------------------
    // Pawn Promotion Dialog
    // ------------------------------------------
    showPromotionDialog(from, to) {
        const modal = document.getElementById('promotionModal');
        const choices = document.getElementById('promotionChoices');
        choices.innerHTML = '';
        const color = this.game.turn();
        const pieces = ['q', 'r', 'b', 'n'];

        pieces.forEach(p => {
            const btn = document.createElement('button');
            btn.className = 'promotion-piece-btn';
            btn.innerHTML = PIECES_SVG[`${color}${p}`];
            btn.onclick = () => {
                modal.classList.add('hidden');
                this.executeMove(from, to, p);
            };
            choices.appendChild(btn);
        });
        modal.classList.remove('hidden');
    }

    // ------------------------------------------
    // Captured Pieces & Material Counter
    // ------------------------------------------
    updateCapturedPieces() {
        const pieceValues = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
        const startingCounts = { p: 8, n: 2, b: 2, r: 2, q: 1 };

        const currentCounts = {
            w: { p: 0, n: 0, b: 0, r: 0, q: 0 },
            b: { p: 0, n: 0, b: 0, r: 0, q: 0 }
        };

        const board = this.getDisplayBoard();
        for (let r = 1; r <= 8; r++) {
            for (let f of ['a','b','c','d','e','f','g','h']) {
                const piece = board.get(`${f}${r}`);
                if (piece && piece.type !== 'k') {
                    currentCounts[piece.color][piece.type]++;
                }
            }
        }

        // White captured (Black pieces missing)
        const whiteCaptured = [];
        let whiteMaterial = 0;
        ['q','r','b','n','p'].forEach(type => {
            const missing = startingCounts[type] - currentCounts['b'][type];
            for (let i = 0; i < missing; i++) {
                whiteCaptured.push(`b${type}`);
                whiteMaterial += pieceValues[type];
            }
        });

        // Black captured (White pieces missing)
        const blackCaptured = [];
        let blackMaterial = 0;
        ['q','r','b','n','p'].forEach(type => {
            const missing = startingCounts[type] - currentCounts['w'][type];
            for (let i = 0; i < missing; i++) {
                blackCaptured.push(`w${type}`);
                blackMaterial += pieceValues[type];
            }
        });

        const isWhiteSelf = (this.orientation === 'w');
        const selfPieces = isWhiteSelf ? whiteCaptured : blackCaptured;
        const oppPieces = isWhiteSelf ? blackCaptured : whiteCaptured;

        const renderMini = (container, pieces) => {
            container.innerHTML = pieces.map(p => `
                <span class="captured-piece-mini">${PIECES_SVG[p]}</span>
            `).join('');
        };

        renderMini(this.selfCapturedEl, selfPieces);
        renderMini(this.oppCapturedEl, oppPieces);

        // Material difference indicator (+1, +3, etc.)
        const selfScore = isWhiteSelf ? whiteMaterial : blackMaterial;
        const oppScore = isWhiteSelf ? blackMaterial : whiteMaterial;
        const diff = selfScore - oppScore;

        if (diff > 0) {
            this.selfDiffEl.innerText = `+${diff}`;
            this.selfDiffEl.style.display = 'inline-block';
            this.oppDiffEl.style.display = 'none';
        } else if (diff < 0) {
            this.oppDiffEl.innerText = `+${Math.abs(diff)}`;
            this.oppDiffEl.style.display = 'inline-block';
            this.selfDiffEl.style.display = 'none';
        } else {
            this.selfDiffEl.style.display = 'none';
            this.oppDiffEl.style.display = 'none';
        }
    }

    // ------------------------------------------
    // Real-Time Evaluation Bar (Online API + Local Fallback)
    // ------------------------------------------
    applyEvalData(data) {
        if (!data || data.score === undefined) return;
        this.currentEvalScore = data.score;
        const winRate = data.win_rate || 50; // White's win percentage

        // Position bar visually
        const isWhiteOnBottom = (this.orientation === 'w');
        const whiteHeight = isWhiteOnBottom ? winRate : (100 - winRate);
        const blackHeight = 100 - whiteHeight;

        this.evalFillWhite.style.height = `${whiteHeight}%`;
        this.evalFillBlack.style.height = `${blackHeight}%`;

        this.evalScoreText.innerText = data.eval_text || '0.0';
        this.evalScoreText.classList.toggle('black-favored', !data.white_advantage);
    }

    async updateEvaluation() {
        if (!this.showEval) return;
        const fen = this.getDisplayBoard().fen();
        try {
            const resp = await this.apiFetch('/api/engine/evaluate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fen })
            });
            if (!resp.ok) throw new Error('Eval server error');
            const data = await resp.json();
            this.applyEvalData(data);
        } catch (e) {
            if (window.LocalChessEngine) {
                this.applyEvalData(window.LocalChessEngine.evaluatePosition(fen));
            }
        }
    }

    // ------------------------------------------
    // Interactive Move Table & Stepper Review
    // ------------------------------------------
    updateMovesTable() {
        const history = this.game.history({ verbose: true });
        this.movesBody.innerHTML = '';

        for (let i = 0; i < history.length; i += 2) {
            const row = document.createElement('tr');
            const moveNum = Math.floor(i / 2) + 1;
            const wIdx = i;
            const bIdx = i + 1;

            const wSan = history[wIdx] ? history[wIdx].san : '';
            const bSan = history[bIdx] ? history[bIdx].san : '';

            row.innerHTML = `
                <td><strong>${moveNum}.</strong></td>
                <td><span class="move-cell" data-index="${wIdx}">${wSan}</span></td>
                <td><span class="move-cell" data-index="${bIdx}">${bSan}</span></td>
            `;

            this.movesBody.appendChild(row);
        }

        // Attach click listener to each SAN move
        this.movesBody.querySelectorAll('.move-cell').forEach(cell => {
            cell.addEventListener('click', () => {
                const idx = parseInt(cell.dataset.index, 10);
                if (!isNaN(idx)) this.stepToMove(idx);
            });
        });

        // Highlight active step
        this.highlightActiveMoveCell();

        // Scroll to latest move
        const container = document.querySelector('.moves-table-container');
        if (container && this.reviewIndex === null) {
            container.scrollTop = container.scrollHeight;
        }
    }

    highlightActiveMoveCell() {
        this.movesBody.querySelectorAll('.move-cell').forEach(cell => cell.classList.remove('active-step'));
        if (this.reviewIndex !== null) {
            const active = this.movesBody.querySelector(`.move-cell[data-index="${this.reviewIndex}"]`);
            if (active) active.classList.add('active-step');
        }
    }

    stepToMove(index) {
        if (index < 0 || index >= this.historyStates.length) return;
        this.reviewIndex = index;
        const state = this.historyStates[index];
        this.lastMove = { from: state.from, to: state.to };
        this.reviewBanner.classList.remove('hidden');
        this.renderBoard();
        this.highlightActiveMoveCell();
        this.updateCapturedPieces();
        this.updateEvaluation();
    }

    stepRelative(delta) {
        if (this.historyStates.length === 0) return;
        let target = (this.reviewIndex === null ? this.historyStates.length - 1 : this.reviewIndex) + delta;
        if (target >= this.historyStates.length) {
            this.returnToLive();
        } else if (target >= 0) {
            this.stepToMove(target);
        }
    }

    returnToLive() {
        this.reviewIndex = null;
        this.reviewBanner.classList.add('hidden');
        const history = this.game.history({ verbose: true });
        this.lastMove = history.length > 0 ? history[history.length - 1] : null;
        this.renderBoard();
        this.highlightActiveMoveCell();
        this.updateCapturedPieces();
        this.updateEvaluation();
    }

    // ------------------------------------------
    // Game Status & Clocks
    // ------------------------------------------
    updateStatus() {
        if (this.game.in_checkmate()) {
            const winner = this.game.turn() === 'w' ? 'Black' : 'White';
            this.statusText.innerText = `Checkmate! ${winner} wins.`;
        } else if (this.game.in_draw()) {
            this.statusText.innerText = "Game drawn!";
        } else if (this.game.in_check()) {
            this.statusText.innerText = `${this.game.turn() === 'w' ? 'White' : 'Black'} is in Check!`;
        } else {
            this.statusText.innerText = `${this.game.turn() === 'w' ? 'White' : 'Black'} to move`;
        }
    }

    startTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
        this.updateClockDisplays();
        if (!this.timerActive || !this.clockStarted) {
            return;
        }

        this.timerInterval = setInterval(() => {
            if (this.game.game_over() || this.gameOverHandled) {
                clearInterval(this.timerInterval);
                this.timerInterval = null;
                return;
            }

            if (this.game.turn() === 'w') {
                this.whiteTime = Math.max(0, this.whiteTime - 1);
                if (this.whiteTime <= 0 && this.mode === 'bot') {
                    this.handleGameOver("Time Out", "0-1");
                }
            } else {
                this.blackTime = Math.max(0, this.blackTime - 1);
                if (this.blackTime <= 0 && this.mode === 'bot') {
                    this.handleGameOver("Time Out", "1-0");
                }
            }
            this.updateClockDisplays();
        }, 1000);
    }

    updateClockDisplays() {
        if (!this.timerActive) {
            this.whiteClockEl.innerText = '∞';
            this.blackClockEl.innerText = '∞';
            this.whiteClockEl.classList.remove('active', 'low-time');
            this.blackClockEl.classList.remove('active', 'low-time');
            return;
        }

        const format = (t) => {
            const m = Math.floor(t / 60);
            const s = Math.floor(t % 60);
            return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
        };

        const isWhiteSelf = (this.orientation === 'w');
        const selfTime = isWhiteSelf ? this.whiteTime : this.blackTime;
        const oppTime = isWhiteSelf ? this.blackTime : this.whiteTime;

        this.whiteClockEl.innerText = format(selfTime);
        this.blackClockEl.innerText = format(oppTime);

        const selfIsTurn = this.clockStarted && (this.game.turn() === (isWhiteSelf ? 'w' : 'b'));
        const oppIsTurn = this.clockStarted && (this.game.turn() !== (isWhiteSelf ? 'w' : 'b'));
        this.whiteClockEl.classList.toggle('active', selfIsTurn);
        this.blackClockEl.classList.toggle('active', oppIsTurn);

        this.whiteClockEl.classList.toggle('low-time', selfTime <= 20 && selfTime > 0);
        this.blackClockEl.classList.toggle('low-time', oppTime <= 20 && oppTime > 0);
    }

    // ------------------------------------------
    // Game Over Handling & Persistence
    // ------------------------------------------
    checkGameOver() {
        if (this.game.in_checkmate()) {
            const result = this.game.turn() === 'w' ? '0-1' : '1-0';
            this.handleGameOver("Checkmate", result);
        } else if (this.game.in_draw()) {
            this.handleGameOver("Draw", "1/2-1/2");
        }
    }

    handleGameOver(reason, result) {
        if (this.gameOverHandled) return;
        this.gameOverHandled = true;
        clearInterval(this.timerInterval);

        const modal = document.getElementById('gameOverModal');
        const title = document.getElementById('gameOverTitle');
        const desc = document.getElementById('gameOverDesc');
        const icon = document.getElementById('gameOverIcon');

        const selfColor = (this.mode === 'multiplayer') ? this.myColor : this.playerColor;
        let winnerStr = "Draw";
        let isWin = false;
        if (result === '1-0') {
            winnerStr = "White Wins!";
            isWin = (selfColor === 'w');
        } else if (result === '0-1') {
            winnerStr = "Black Wins!";
            isWin = (selfColor === 'b');
        }

        if (result === '1/2-1/2') {
            if (icon) icon.innerText = '🤝';
        } else if (isWin) {
            if (icon) icon.innerText = '🏆';
            sounds.playVictory();
        } else {
            if (icon) icon.innerText = '😔';
            if (selfColor !== 'spectator') sounds.playDefeat();
        }

        title.innerText = winnerStr;
        desc.innerText = `Result: ${result} (${reason})`;
        modal.classList.remove('hidden');

        if (window.chessAdMob) {
            window.chessAdMob.onGameCompleted();
        }

        // Backend WebSocket room already persists multiplayer matches & updates ELO.
        // In Bot mode, persist finished match from the client.
        if (this.mode === 'bot') {
            const whitePlayer = (this.playerColor === 'w') ? this.currentUser : `${this.botName} (Bot)`;
            const blackPlayer = (this.playerColor === 'b') ? this.currentUser : `${this.botName} (Bot)`;

            this.apiFetch('/api/games/save', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    white_player: whitePlayer,
                    black_player: blackPlayer,
                    result: result,
                    pgn: this.game.pgn(),
                    moves_count: this.game.history().length,
                    mode: 'bot'
                })
            }).then(() => this.loadUserProfile()).catch(() => {});
        } else {
            setTimeout(() => this.loadUserProfile(), 350);
        }
    }

    // ------------------------------------------
    // Online Multiplayer WebSocket
    // ------------------------------------------
    connectWebSocket(roomId) {
        if (this.ws) {
            try { this.ws.close(); } catch (e) {}
        }

        const url = this.getWsUrl(roomId);
        this.ws = new WebSocket(url);

        this.ws.onerror = () => {
            this.showToast('Unable to connect to multiplayer server. Check ⚙️ Server settings.', 'error');
        };

        this.ws.onmessage = (event) => {
            const data = JSON.parse(event.data);
            this.handleWebSocketMessage(data);
        };

        this.ws.onclose = () => {
            if (this.clockPingInterval) clearInterval(this.clockPingInterval);
        };

        // Ping clock sync every 3s
        this.clockPingInterval = setInterval(() => {
            if (this.ws && this.ws.readyState === WebSocket.OPEN) {
                this.ws.send(JSON.stringify({ type: 'ping_clock' }));
            }
        }, 3000);
    }

    async handleWebSocketMessage(data) {
        if (data.type === 'init') {
            this.myColor = data.assigned_color;
            this.playerColor = this.myColor;
            this.orientation = (this.myColor === 'b') ? 'b' : 'w';
            this.gameOverHandled = Boolean(data.state && data.state.is_game_over);

            if (data.state) {
                this.game.reset();
                if (data.state.pgn) {
                    this.game.load_pgn(data.state.pgn);
                } else if (data.state.fen) {
                    this.game.load(data.state.fen);
                }
                this.rebuildHistoryStatesFromCurrentGame();

                if (typeof data.state.time_control === 'number') {
                    this.timeLimit = data.state.time_control;
                    this.timerActive = (this.timeLimit > 0);
                }
                if (data.state.clocks) {
                    this.whiteTime = data.state.clocks.w;
                    this.blackTime = data.state.clocks.b;
                }
                const oppColor = (this.myColor === 'b') ? 'w' : 'b';
                this.oppName = data.state.usernames[oppColor] || 'Opponent';
                this.oppNameEl.innerText = this.oppName;
                this.oppRatingEl.innerText = `Rating: ${data.state.ratings[oppColor] || 1200}`;

                if (data.ready) {
                    const statusEl = document.getElementById('roomStatusText');
                    if (statusEl) statusEl.innerText = "Connected! Match live.";
                    document.querySelector('[data-tab="moves"]').click();
                    this.clockStarted = !this.gameOverHandled;
                    this.startTimer();
                } else {
                    this.clockStarted = false;
                    if (this.timerInterval) {
                        clearInterval(this.timerInterval);
                        this.timerInterval = null;
                    }
                }
            }

            if (data.chat_history) {
                const chatContainer = document.getElementById('chatMessages');
                chatContainer.innerHTML = '';
                data.chat_history.forEach(c => this.appendChatMessage(c.sender, c.color, c.message, c.time));
            }

            this.updatePlayerLabels();
            this.renderBoard();
            this.updateMovesTable();
            this.updateStatus();
            this.updateCapturedPieces();
            this.updateEvaluation();
            this.updateClockDisplays();

        } else if (data.type === 'player_joined') {
            if (data.state) {
                const oppColor = (this.myColor === 'b') ? 'w' : 'b';
                this.oppName = data.state.usernames[oppColor] || 'Opponent';
                this.oppNameEl.innerText = this.oppName;
                this.oppRatingEl.innerText = `Rating: ${data.state.ratings[oppColor] || 1200}`;
                if (typeof data.state.time_control === 'number') {
                    this.timeLimit = data.state.time_control;
                    this.timerActive = (this.timeLimit > 0);
                }
                if (data.state.clocks) {
                    this.whiteTime = data.state.clocks.w;
                    this.blackTime = data.state.clocks.b;
                }
            }
            if (data.ready) {
                const statusEl = document.getElementById('roomStatusText');
                if (statusEl) statusEl.innerText = "Friend connected! Match live.";
                document.querySelector('[data-tab="moves"]').click();
                this.clockStarted = true;
                this.startTimer();
            }

        } else if (data.type === 'player_left') {
            this.showToast(`${data.username || 'Player'} left the room.`, 'warn');
            const statusEl = document.getElementById('roomStatusText');
            if (statusEl) statusEl.innerText = `${data.username || 'Opponent'} disconnected.`;

        } else if (data.type === 'move') {
            // Apply move only if not already played locally
            if (this.game.fen() !== data.fen) {
                const moved = this.game.move({
                    from: data.from,
                    to: data.to,
                    promotion: data.promotion || 'q'
                });
                if (!moved && data.fen) {
                    this.game.load(data.fen);
                }
                this.lastMove = { from: data.from, to: data.to };

                if (data.san && data.san.includes('x')) sounds.playCapture();
                else sounds.playMove();
                if (data.is_check) sounds.playCheck();

                this.historyStates.push({
                    fen: data.fen,
                    san: data.san,
                    from: data.from,
                    to: data.to
                });
            }

            if (data.clocks) {
                this.whiteTime = data.clocks.w;
                this.blackTime = data.clocks.b;
            }

            this.renderBoard();
            this.updateMovesTable();
            this.updateStatus();
            this.updateCapturedPieces();
            this.updateEvaluation();
            this.updateClockDisplays();

            if (data.game_over) {
                this.handleGameOver(data.game_over.reason, data.game_over.result);
            }

        } else if (data.type === 'game_over') {
            this.handleGameOver(data.reason, data.result);

        } else if (data.type === 'chat') {
            this.appendChatMessage(data.sender, data.color, data.message, data.time);

        } else if (data.type === 'draw_offered') {
            document.getElementById('drawOfferDesc').innerText = `${data.from_username} has offered a draw.`;
            document.getElementById('drawOfferModal').classList.remove('hidden');

        } else if (data.type === 'draw_declined') {
            this.showToast(`${data.by_username} declined the draw offer.`, 'warn');

        } else if (data.type === 'rematch_offered') {
            const accepted = await this.showConfirm({
                icon: '🔄',
                title: 'Rematch Offered',
                message: `${data.from_username} wants a rematch! Accept?`,
                okText: 'Accept Rematch',
                cancelText: 'Decline'
            });
            if (accepted && this.ws) {
                this.ws.send(JSON.stringify({ type: 'rematch_offer' }));
            }

        } else if (data.type === 'rematch_started') {
            document.getElementById('gameOverModal').classList.add('hidden');
            if (this.myColor === 'w' || this.myColor === 'b') {
                this.myColor = (this.myColor === 'w') ? 'b' : 'w';
                this.playerColor = this.myColor;
                this.orientation = this.myColor;
            }
            if (data.state && typeof data.state.time_control === 'number') {
                this.timeLimit = data.state.time_control;
            }
            this.startNewGame();
            if (data.state) {
                const oppColor = (this.myColor === 'b') ? 'w' : 'b';
                this.oppName = data.state.usernames[oppColor] || 'Opponent';
                this.oppNameEl.innerText = this.oppName;
                this.oppRatingEl.innerText = `Rating: ${data.state.ratings[oppColor] || 1200}`;
                this.clockStarted = true;
                this.startTimer();
            }

        } else if (data.type === 'clock_sync') {
            if (data.clocks) {
                this.whiteTime = data.clocks.w;
                this.blackTime = data.clocks.b;
                this.updateClockDisplays();
            }
        } else if (data.type === 'error') {
            this.showToast(data.message || 'Move rejected by server', 'error');
        }
    }

    escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    appendChatMessage(sender, color, message, time) {
        const container = document.getElementById('chatMessages');
        const isSelf = (sender === this.currentUser);
        const msgEl = document.createElement('div');
        msgEl.className = `chat-msg ${isSelf ? 'self-msg' : ''}`;
        const colorLabel = color === 'w' ? 'White' : (color === 'b' ? 'Black' : 'Spectator');
        msgEl.innerHTML = `
            <div class="chat-msg-header">
                <span class="chat-msg-sender">${this.escapeHtml(sender)} (${colorLabel})</span>
                <span>${this.escapeHtml(time || '')}</span>
            </div>
            <div class="chat-msg-body">${this.escapeHtml(message)}</div>
        `;
        container.appendChild(msgEl);
        container.scrollTop = container.scrollHeight;
    }

    async checkServerHealth() {
        const pill = document.getElementById('serverStatusPill');
        try {
            const resp = await this.apiFetch('/api/health');
            if (!resp.ok) throw new Error('Bad response');
            const data = await resp.json();
            if (pill) {
                pill.className = 'server-status-pill online';
                pill.innerText = `✓ Connected to backend (${this.getApiBase() || window.location.origin}) • v${data.version || '2.1'}`;
            }
            return true;
        } catch (e) {
            if (pill) {
                pill.className = 'server-status-pill offline';
                pill.innerText = '⚠ Backend unreachable — Offline Bot AI is active';
            }
            return false;
        }
    }

    openServerSettingsModal() {
        const modal = document.getElementById('serverSettingsModal');
        const input = document.getElementById('serverUrlInput');
        if (input) input.value = this.serverUrl || '';
        if (modal) modal.classList.remove('hidden');
        this.checkServerHealth();
    }

    // ------------------------------------------
    // Authentication Modal (Login / Sign Up)
    // ------------------------------------------
    openAuthModal() {
        const modal = document.getElementById('authModal');
        if (!modal) return;
        const alertBox = document.getElementById('authAlert');
        if (alertBox) alertBox.classList.add('hidden');

        const lu = document.getElementById('loginUsername');
        const lp = document.getElementById('loginPassword');
        const ru = document.getElementById('regUsername');
        const rp = document.getElementById('regPassword');
        const rcp = document.getElementById('regConfirmPassword');
        if (lu) lu.value = '';
        if (lp) lp.value = '';
        if (ru) ru.value = '';
        if (rp) rp.value = '';
        if (rcp) rcp.value = '';

        const rEmail = document.getElementById('regEmail');
        if (rEmail) rEmail.value = '';
        const rFeedback = document.getElementById('regUsernameFeedback');
        if (rFeedback) { rFeedback.innerText = ''; rFeedback.className = 'username-feedback'; }

        this.selectedSkill = 'beginner';
        this.selectedAvatar = '♟️';
        document.querySelectorAll('.skill-card').forEach(c => {
            c.classList.toggle('active', c.dataset.skill === 'beginner');
        });
        document.querySelectorAll('.avatar-opt').forEach(o => {
            o.classList.toggle('active', o.dataset.avatar === '♟️');
        });

        const tabLoginBtn = document.getElementById('tabLoginBtn');
        const tabRegBtn = document.getElementById('tabRegisterBtn');
        const loginForm = document.getElementById('loginForm');
        const regForm = document.getElementById('registerForm');

        if (tabLoginBtn) tabLoginBtn.classList.add('active');
        if (tabRegBtn) tabRegBtn.classList.remove('active');
        if (loginForm) loginForm.classList.remove('hidden');
        if (regForm) regForm.classList.add('hidden');

        modal.classList.remove('hidden');
    }

    // ------------------------------------------
    // User Profile Modal
    // ------------------------------------------
    clearAuthSession(toastMessage = '') {
        localStorage.removeItem('chess_auth_user');
        sessionStorage.removeItem('chess_auth_user');
        sessionStorage.removeItem('chess_guest_chosen');
        this.authUser = null;
        this.currentUser = 'Guest';
        this.loadUserProfile();
        if (toastMessage) this.showToast(toastMessage);
        this.openAuthModal();
    }

    async openUserProfileModal() {
        const modal = document.getElementById('userProfileModal');
        document.getElementById('usernameInput').value = this.currentUser;
        const deleteSection = document.getElementById('deleteAccountSection');
        const deletePwInput = document.getElementById('deleteAccountPassword');
        if (deletePwInput) deletePwInput.value = '';
        if (deleteSection) {
            deleteSection.classList.toggle('hidden', !this.authUser);
        }

        try {
            const resp = await this.apiFetch(`/api/user/${encodeURIComponent(this.currentUser)}`);
            if (resp.ok) {
                const u = await resp.json();
                document.getElementById('profileElo').innerText = u.elo;
                document.getElementById('profileTotal').innerText = u.total_games;
                document.getElementById('profileWins').innerText = u.wins;
                document.getElementById('profileLosses').innerText = u.losses;
                document.getElementById('profileDraws').innerText = u.draws;
                document.getElementById('profileWinrate').innerText = `${u.winrate}%`;
            }
        } catch (e) {
            console.warn(e);
        }
        modal.classList.remove('hidden');
    }

    // ------------------------------------------
    // Leaderboard & History Fetching
    // ------------------------------------------
    async loadLeaderboard() {
        const el = document.getElementById('leaderboardList');
        try {
            const resp = await this.apiFetch('/api/leaderboard');
            const data = await resp.json();
            if (!data || data.length === 0) {
                el.innerHTML = '<div class="loading-spinner">No players on the leaderboard yet. Play matches to rank up!</div>';
                return;
            }
            el.innerHTML = data.map((u, i) => `
                <div class="player-row">
                    <span class="rank-num">#${i + 1}</span>
                    <span style="font-weight:700;">${this.escapeHtml(u.username)}</span>
                    <span style="font-size:12px; color:#aaa;">${u.wins}W / ${u.losses}L / ${u.draws}D</span>
                    <span class="elo-val">${u.elo} ELO</span>
                </div>
            `).join('');
        } catch (e) {
            el.innerHTML = '<div class="loading-spinner">Error loading leaderboard.</div>';
        }
    }

    async loadHistory() {
        const el = document.getElementById('historyList');
        try {
            const resp = await this.apiFetch('/api/games');
            const data = await resp.json();
            if (!data || data.length === 0) {
                el.innerHTML = '<div class="loading-spinner">No saved games in MongoDB yet.</div>';
                return;
            }
            el.innerHTML = data.map(g => `
                <div class="history-row" data-id="${g.id || ''}" data-white="${encodeURIComponent(g.white_player || 'White')}" data-black="${encodeURIComponent(g.black_player || 'Black')}" data-pgn="${encodeURIComponent(g.pgn || '')}">
                    <div>
                        <div style="font-weight:700;">${this.escapeHtml(g.white_player)} vs ${this.escapeHtml(g.black_player)}</div>
                        <div style="font-size:11px; color:#aaa;">${this.escapeHtml(g.saved_at)} • ${g.moves_count} moves • ${this.escapeHtml(g.mode || 'bot')}</div>
                    </div>
                    <span class="elo-val">${this.escapeHtml(g.result)}</span>
                </div>
            `).join('');

            // Click match to load into board for interactive review
            el.querySelectorAll('.history-row').forEach(row => {
                row.addEventListener('click', () => {
                    const pgn = decodeURIComponent(row.dataset.pgn);
                    const whiteName = decodeURIComponent(row.dataset.white || 'White');
                    const blackName = decodeURIComponent(row.dataset.black || 'Black');
                    if (pgn) {
                        clearInterval(this.timerInterval);
                        this.gameOverHandled = true;
                        this.game.reset();
                        this.game.load_pgn(pgn);
                        this.rebuildHistoryStatesFromCurrentGame();

                        const isFlipped = (this.orientation === 'b');
                        this.selfNameEl.innerText = isFlipped ? `${blackName} (Black)` : `${whiteName} (White)`;
                        this.oppNameEl.innerText = isFlipped ? `${whiteName} (White)` : `${blackName} (Black)`;

                        this.renderBoard();
                        this.updateMovesTable();
                        this.updateStatus();
                        this.updateCapturedPieces();
                        this.updateEvaluation();
                        document.querySelector('[data-tab="moves"]').click();
                        this.showToast('Loaded match for review — use ⏮ ◀ ▶ ⏭ to step through moves');
                    } else {
                        this.showToast('This match has no PGN moves recorded.', 'warn');
                    }
                });
            });
        } catch (e) {
            el.innerHTML = '<div class="loading-spinner">Error loading match history.</div>';
        }
    }

    // ------------------------------------------
    // Board Themes, Invite Share, Hint & Undo (Rewarded Ads)
    // ------------------------------------------
    applyBoardTheme(themeName = 'classic') {
        const valid = ['classic', 'ocean', 'wood', 'midnight'];
        const chosen = valid.includes(themeName) ? themeName : 'classic';
        this.boardTheme = chosen;
        localStorage.setItem('chess_board_theme', chosen);

        if (chosen === 'classic') {
            document.documentElement.removeAttribute('data-theme');
        } else {
            document.documentElement.setAttribute('data-theme', chosen);
        }

        document.querySelectorAll('#boardThemeSelector .theme-chip').forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.theme === chosen);
        });
    }

    checkUrlRoomInvite() {
        try {
            const params = new URLSearchParams(window.location.search);
            const roomParam = (params.get('room') || '').trim().toUpperCase();
            if (!roomParam) return;
            const joinInput = document.getElementById('joinRoomInput');
            if (joinInput) joinInput.value = roomParam;
            const friendBtn = document.getElementById('modeFriendBtn');
            if (friendBtn) friendBtn.click();
            this.mode = 'multiplayer';
            this.roomId = roomParam;
            this.connectWebSocket(roomParam);
            this.showToast(`Joining room ${roomParam}...`);
        } catch (e) {}
    }

    async shareRoomInvite() {
        if (!this.roomId) {
            this.showToast('Generate or join a room first', 'warn');
            return;
        }
        const shareBase = (window.location.protocol === 'http:' || window.location.protocol === 'https:')
            ? `${window.location.origin}${window.location.pathname}`
            : (this.defaultServerUrl || 'https://chesshub-zc4m.onrender.com/');
        const inviteUrl = `${shareBase}?room=${encodeURIComponent(this.roomId)}`;
        const shareText = `Play Chess with me on ChessHub! Room: ${this.roomId}\n${inviteUrl}`;

        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'ChessHub Multiplayer Invite',
                    text: `Join my ChessHub match (Room: ${this.roomId})`,
                    url: inviteUrl
                });
                return;
            } catch (e) {}
        }

        try {
            await navigator.clipboard.writeText(shareText);
            this.showToast('Invite link copied — share on WhatsApp!');
        } catch (e) {
            this.showToast(`Share code: ${this.roomId}`);
        }
    }

    requestHint() {
        if (this.mode !== 'bot') {
            this.showToast('Hints are available in Play vs Bot mode only', 'warn');
            return;
        }
        if (this.reviewIndex !== null || this.game.game_over() || this.gameOverHandled || this.isWaitingForBot) {
            return;
        }
        if (this.game.turn() !== this.playerColor) {
            this.showToast('Wait for your turn to get a hint', 'warn');
            return;
        }

        const grantHint = async () => {
            const fen = this.game.fen();
            let best = null;
            if (window.LocalChessEngine) {
                best = window.LocalChessEngine.getBestMove(fen, 'master');
            }
            if (!best) {
                try {
                    const resp = await this.apiFetch('/api/bot/move', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ fen, difficulty: 'master' })
                    });
                    if (resp.ok) best = await resp.json();
                } catch (e) {}
            }
            if (best && best.from && best.to) {
                this.hintMove = { from: best.from, to: best.to };
                this.renderBoard();
                this.showToast(`Hint: Try ${best.san || `${best.from} → ${best.to}`}`);
            } else {
                this.showToast('No hint available for this position', 'warn');
            }
        };

        if (window.chessAdMob) {
            window.chessAdMob.requestRewardedAction(grantHint, (msg) => this.showToast(msg));
        } else {
            grantHint();
        }
    }

    requestUndo() {
        if (this.mode !== 'bot') {
            this.showToast('Undo is available in Play vs Bot mode only', 'warn');
            return;
        }
        if (this.isWaitingForBot || this.game.game_over() || this.gameOverHandled) {
            return;
        }
        const historyLen = this.game.history().length;
        const pliesNeeded = (this.game.turn() === this.playerColor) ? 2 : 1;
        if (historyLen < pliesNeeded) {
            this.showToast('No moves to undo yet', 'warn');
            return;
        }

        const performUndo = () => {
            for (let i = 0; i < pliesNeeded; i++) {
                this.game.undo();
            }
            this.selectedSquare = null;
            this.hintMove = null;
            this.rebuildHistoryStatesFromCurrentGame();
            this.renderBoard();
            this.updateMovesTable();
            this.updateStatus();
            this.updateCapturedPieces();
            this.updateEvaluation();
            this.showToast('Move undone');
        };

        if (window.chessAdMob) {
            window.chessAdMob.requestRewardedAction(performUndo, (msg) => this.showToast(msg));
        } else {
            performUndo();
        }
    }
}

// Start application when DOM is ready
window.addEventListener('DOMContentLoaded', () => {
    window.chessApp = new ChessApp();
});
