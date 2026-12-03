// Global runtime configuration for ChessHub
// DEFAULT_SERVER_URL connects the Android APK and GitHub Pages frontend to your
// live Render backend. Leave empty ('') only for local development.
window.CHESSHUB_CONFIG = {
    DEFAULT_SERVER_URL: 'https://chesshub-zc4m.onrender.com',

    // Google AdMob configuration (Android Capacitor App)
    // Default IDs below are Google's official Android TEST Ad Unit IDs.
    // Before uploading to Google Play Store:
    //   1. Replace ADMOB.TESTING with false
    //   2. Put your real AdMob Ad Unit IDs below
    //   3. Put your real AdMob App ID in android/app/src/main/res/values/strings.xml
    ADMOB: {
        ENABLED: true,
        TESTING: true,
        INTERSTITIAL_FREQUENCY: 2,
        BANNER_ID: 'ca-app-pub-3940256099942544/6300978111',
        INTERSTITIAL_ID: 'ca-app-pub-3940256099942544/1033173712',
        REWARDED_ID: 'ca-app-pub-3940256099942544/5224354917'
    }
};
