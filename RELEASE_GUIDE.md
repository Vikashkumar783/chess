# ChessHub Monetization & Play Store Release Guide

## 1. Live Backend & Database
- **Production Backend:** `https://chesshub-zc4m.onrender.com` (configured in `static/js/config.js`)
- **Privacy Policy URL (for Play Console & AdMob):** `https://chesshub-zc4m.onrender.com/privacy.html`
- **Account Deletion:** Built into Player Profile modal -> *Danger Zone* (`POST /api/auth/delete-account`).

---

## 2. Google AdMob Setup (Earning)
By default, `static/js/config.js` and `android/app/src/main/res/values/strings.xml` use **Google's official Android TEST Ad IDs** so you can safely test without violating AdMob policy.

Before uploading to Google Play Store:
1. Create an account at [admob.google.com](https://admob.google.com) -> **Apps -> Add App -> Android**.
2. Create 3 Ad Units:
   - **Banner** (shown at the bottom of the screen)
   - **Interstitial** (shown automatically every 2 completed matches)
   - **Rewarded** (unlocked when user taps **💡 Hint** or **↩️ Undo** in Bot mode)
3. Update your real IDs:
   - `android/app/src/main/res/values/strings.xml` -> `<string name="admob_app_id">ca-app-pub-XXXX~YYYY</string>`
   - `static/js/config.js`:
     - Set `ADMOB.TESTING: false`
     - Replace `BANNER_ID`, `INTERSTITIAL_ID`, and `REWARDED_ID` with your real Ad Unit IDs.

---

## 3. Unique Package ID & Signed `.aab` Build (Play Store)
Run these steps on a machine with **JDK 17+** and **Android Studio / Android SDK**:

1. **Change Package ID** (replace `com.chesshub.app` with your own unique ID, e.g. `com.vikash.chesshub`):
   - `capacitor.config.json` (`appId`)
   - `android/app/build.gradle` (`applicationId` and `namespace`)
   - `android/app/src/main/res/values/strings.xml` (`package_name`, `custom_url_scheme`)
2. **Sync web assets & plugins to Android:**
   ```bash
   npx cap sync android
   ```
3. **Create an Upload Keystore (once, keep it safe!):**
   ```bash
   keytool -genkey -v -keystore chesshub-release.jks -keyalg RSA -keysize 2048 -validity 10000 -alias chesshub
   ```
4. **Build Signed Android App Bundle (`.aab`) in Android Studio:**
   - Run `npx cap open android`
   - Menu: **Build -> Generate Signed Bundle / APK -> Android App Bundle**
   - Select `chesshub-release.jks` -> **release** -> output at `android/app/release/app-release.aab`
5. **Upload `app-release.aab` to Google Play Console** -> complete 12-tester / 14-day closed testing (for new personal accounts) -> Publish!
