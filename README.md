# LEGIT FIGHTERS — Phase 10

Phase 10 expands the fighter roster and customization while retaining the Three.js client, Express/Socket.IO multiplayer server, ranked ELO, friends, invites, arenas, training and Phase 9 combat.

## Phase 10 additions
- **Eight playable fighters:** Striker, Shadow, Titan, Volt, Ronin, Blaze, Frost and Phantom.
- **Distinct abilities/passives:** fighter-specific special damage; Blaze applies a short burn, Frost slows an opponent briefly, Ronin recovers energy on special, and Phantom has a shorter dodge cooldown.
- **Six cosmetic skins:** Classic, Crimson, Ice, Gold, Shadow and Toxic.
- **Unlock shop:** unlock four additional fighters and two additional skins with earned coins.
- **Visual roster identity:** new fighter silhouettes/details and fighter-specific color palettes.
- **Loadout support:** selected fighter and skin are carried into private rooms and ranked matchmaking.

## Progression notes
Coins and cosmetic/fighter unlocks are stored in browser local storage on the device. Account cloud sync for the existing profile/coins/skins remains available from Phase 8; this phase's new fighter unlock list is currently device-local. Do not treat client-side unlock storage as cheat-proof.

## Run
1. Install Node.js 18 or newer.
2. Run `npm install`.
3. Run `npm start`.
4. Open `http://localhost:3000`. For online play, deploy the Node server to a public HTTPS host.

Global Leaderboard is intentionally excluded. Syntax and archive checks are included in this phase; real two-device gameplay and latency testing are still required.


## Phase 11 — Arenas & Environments

- Six selectable arenas: Neon, Dojo, Night City Rooftop, Desert Colosseum, Frost Citadel and Volcano Core.
- Arena-specific background, fog, floor/grid palette and key lighting.
- Procedural low-poly arena structures and landmarks.
- Lightweight weather particle effects: rain, snow, dust and ash.
- Friend rooms use the host-selected arena; ranked matches select from the six arenas on the server.
- Weather uses a single Three.js Points object per arena to keep mobile draw calls low.

Global Leaderboard is intentionally not included.


## Phase 12 — Audio & Animations

- Procedural sound effects for punches, kicks, heavy attacks, specials, finishers, parry, dodge, block, hit reactions, victory and defeat.
- Low-volume synthesized arena ambience with an in-game SOUND ON/OFF control.
- Timed punch/heavy/finisher swings, kick leg extension, dodge lean, hit/stagger recoil, block/parry guard pose and movement bounce.
- Audio is generated locally with Web Audio; no external audio downloads or extra dependencies are required.
- Sound preference is saved on-device. Audio starts after the first user interaction to comply with mobile browser autoplay restrictions.

Global Leaderboard remains intentionally excluded. Browser syntax and archive checks are included; real-device sound latency and two-device multiplayer tests remain pending.


## Phase 13 — Progression System

- Player XP and levels (500 XP per level).
- Daily match/win missions and weekly match/win missions with milestone coin rewards.
- Five-tier free Battle Pass; each tier requires 250 cumulative XP and can be claimed once.
- Achievement unlocks for first match, win milestones, combo milestone and boss victory.
- Profile displays level, XP and achievement count.
- Progress is stored locally on the device; account cloud sync in this phase still syncs the existing profile fields only, not progression data.
- Global Leaderboard intentionally excluded.

Browser/server syntax and ZIP integrity checks are required before release. Real-device multiplayer and cross-device progression sync remain pending.


## Phase 14 — Security & Anti-Cheat

- Server-side movement bounds and finite-number validation remain authoritative for gameplay inputs and combat.
- Per-socket event throttles for gameplay input, ranked queue, room creation/join and friend invites.
- Per-IP HTTP API request throttles, with tighter limits for registration and login.
- Profile updates reject client-authored coins, XP, rating and match statistics; cosmetic selections are restricted to already-owned skins.
- Basic security response headers and disabled Express fingerprint header.
- Ranked disconnect forfeits finalize the match and update rating, rewards and match history.
- Global Leaderboard intentionally excluded.

This is a baseline anti-abuse layer, not a guarantee against sophisticated cheating. Before public release, deploy behind HTTPS, configure trusted proxy settings correctly, use persistent shared sessions/database storage, and perform penetration/load testing. Real-device and two-device multiplayer testing remain pending.


## Phase 15 — Android App Conversion

- Capacitor 7 Android project configuration (`com.legit.fighters`, app name LEGIT FIGHTERS).
- Android web asset preparation script copies the game client into `www/`.
- Generated app icon and splash artwork in `assets/`.
- Server Settings button stores a deployed HTTPS Node.js backend URL on-device; API requests and Socket.IO use that URL.
- Training mode remains available offline; online rooms, Ranked, accounts and friends require the Node.js backend to be deployed and reachable.
- Online/offline connection status messaging and Android WebView back-navigation handling.
- GitHub Actions workflow builds a debug APK and uploads it as an artifact.

### Build APK using GitHub Actions (phone-only workflow)
1. Upload this project to a GitHub repository.
2. Open **Actions → Build LEGIT FIGHTERS Android APK → Run workflow**.
3. Wait for the workflow to finish, open its run, and download the `LEGIT-FIGHTERS-debug-apk` artifact.
4. Extract the artifact ZIP and install `app-debug.apk` on Android. Allow installation from the browser/file app if Android asks.
5. First deploy the Node.js server folder to a public HTTPS Node host. Open the app → **SERVER SETTINGS** → paste that HTTPS server URL.

### Local Android build
Requires Node.js 20+, Java 21 and Android SDK: `npm install`, `npm run web:prepare`, `npx cap add android`, `npx capacitor-assets generate --android`, `npx cap sync android`, then `cd android && ./gradlew assembleDebug`.

This archive is a source project, not a prebuilt or device-tested APK. GitHub Actions must complete successfully before an APK is available. Global Leaderboard remains intentionally excluded.


## Phase 16 — Final Optimization & Release Preparation

- Three.js is bundled locally in the Android web assets; the game no longer needs a CDN fetch for its 3D engine after installation. Online multiplayer still requires the configured HTTPS Node.js backend.
- Mobile rendering uses a lower pixel-ratio cap and reduced shadow-map resolution to reduce GPU and memory load; desktop retains a higher quality cap.
- Rendering pauses while the app is backgrounded and resumes when foregrounded. Active match input is neutralized when the app is hidden.
- WebGL context loss/restoration and resize handling are covered with recovery hooks.
- Capacitor status bar is configured not to overlay the game content.
- GitHub Actions checks server/build-script syntax, prepares local web assets and produces a Debug APK artifact plus build metadata.
- `/health` reports service status, uptime, account count and active room count without caching.

### Final release checklist
1. Deploy the Node.js server behind HTTPS and set that URL in the app's SERVER SETTINGS.
2. Build the Debug APK using GitHub Actions and install it on the target Android device.
3. Test Training Mode with airplane mode enabled; test accounts, rooms, Ranked and Friends with internet enabled.
4. Test app background/foreground, incoming calls, screen rotation, sound, and two-device matches.
5. Back up the server `server/data/accounts.json` file and plan persistent database/session storage before public launch.
6. Configure production signing keys securely in GitHub Secrets before distributing a signed release APK.

This is release preparation, not a claim of store-ready certification. Device, network, thermal and two-player tests must still be completed. Global Leaderboard remains intentionally excluded.
