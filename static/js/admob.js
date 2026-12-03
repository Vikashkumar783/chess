// ==========================================
// Google AdMob Integration for Capacitor Android
// Safely no-ops on Web/PWA and runs native ads inside Android APK.
// ==========================================
class ChessAdMobController {
    constructor() {
        const cfg = (window.CHESSHUB_CONFIG && window.CHESSHUB_CONFIG.ADMOB) || {};
        this.enabled = cfg.ENABLED !== false;
        this.testing = cfg.TESTING !== false;
        this.interstitialFrequency = Math.max(1, Number(cfg.INTERSTITIAL_FREQUENCY || 2));
        this.bannerId = cfg.BANNER_ID || 'ca-app-pub-3940256099942544/6300978111';
        this.interstitialId = cfg.INTERSTITIAL_ID || 'ca-app-pub-3940256099942544/1033173712';
        this.rewardedId = cfg.REWARDED_ID || 'ca-app-pub-3940256099942544/5224354917';

        this.initialized = false;
        this.interstitialReady = false;
        this.rewardedReady = false;
        this.gamesCompleted = 0;
    }

    getPlugin() {
        const cap = window.Capacitor;
        if (!cap || typeof cap.isNativePlatform !== 'function' || !cap.isNativePlatform()) {
            return null;
        }
        return (cap.Plugins && cap.Plugins.AdMob) ? cap.Plugins.AdMob : null;
    }

    isNativeAvailable() {
        return this.enabled && Boolean(this.getPlugin());
    }

    async init() {
        const plugin = this.getPlugin();
        if (!this.enabled || !plugin || this.initialized) return;

        try {
            await plugin.initialize({
                initializeForTesting: this.testing
            });
            this.initialized = true;
            document.body.classList.add('has-native-banner');
            await this.showBanner();
            this.prepareInterstitial();
            this.prepareRewarded();
        } catch (err) {
            console.warn('AdMob init skipped:', err);
        }
    }

    async showBanner() {
        const plugin = this.getPlugin();
        if (!plugin) return;
        try {
            await plugin.showBanner({
                adId: this.bannerId,
                adSize: 'ADAPTIVE_BANNER',
                position: 'BOTTOM_CENTER',
                margin: 0,
                isTesting: this.testing
            });
        } catch (err) {
            console.warn('AdMob banner failed:', err);
        }
    }

    async prepareInterstitial() {
        const plugin = this.getPlugin();
        if (!plugin) return;
        try {
            await plugin.prepareInterstitial({
                adId: this.interstitialId,
                isTesting: this.testing
            });
            this.interstitialReady = true;
        } catch (err) {
            this.interstitialReady = false;
        }
    }

    async onGameCompleted() {
        this.gamesCompleted += 1;
        const plugin = this.getPlugin();
        if (!plugin || !this.enabled) return;

        if (this.gamesCompleted % this.interstitialFrequency !== 0) return;
        if (!this.interstitialReady) {
            this.prepareInterstitial();
            return;
        }

        try {
            this.interstitialReady = false;
            await plugin.showInterstitial();
        } catch (err) {
            console.warn('AdMob interstitial skipped:', err);
        } finally {
            this.prepareInterstitial();
        }
    }

    async prepareRewarded() {
        const plugin = this.getPlugin();
        if (!plugin) return;
        try {
            await plugin.prepareRewardVideoAd({
                adId: this.rewardedId,
                isTesting: this.testing
            });
            this.rewardedReady = true;
        } catch (err) {
            this.rewardedReady = false;
        }
    }

    async requestRewardedAction(onReward, onStatus) {
        const plugin = this.getPlugin();
        if (!plugin || !this.enabled) {
            onReward();
            return;
        }

        if (!this.rewardedReady) {
            if (onStatus) onStatus('Loading reward ad...');
            await this.prepareRewarded();
        }

        if (!this.rewardedReady) {
            // Do not block player if ad network has no fill or offline
            onReward();
            return;
        }

        let rewarded = false;
        const handles = [];
        const cleanup = async () => {
            while (handles.length) {
                const h = handles.pop();
                try { await h.remove(); } catch (e) {}
            }
        };

        try {
            handles.push(await plugin.addListener('onRewardedVideoAdReward', () => {
                rewarded = true;
            }));
            this.rewardedReady = false;
            await plugin.showRewardVideoAd();
            if (rewarded) {
                onReward();
            } else if (onStatus) {
                onStatus('Watch full ad to unlock reward');
            }
        } catch (err) {
            console.warn('AdMob rewarded error:', err);
            onReward();
        } finally {
            await cleanup();
            this.prepareRewarded();
        }
    }
}

window.chessAdMob = new ChessAdMobController();
