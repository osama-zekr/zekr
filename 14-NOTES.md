# zekr build state (stage 2)

## Where things are
- Sources: /tmp/zk/app/src/main (java + assets). Build: /tmp/zk/build.sh (aapt2+ecj+d8+zipalign+apksigner, SDK /tmp/sdk).
- Unsigned output: /tmp/zk/out/aligned22.apk (v2.2, versionCode 4).
- Keystore: /tmp/zk/key/zekr.jks (PKCS12, alias zekr). Password ONLY in vault item "zekr android signing key".
  Encrypted blob in repo: 4-zekr-signing-key.jks.enc (AES-256-CBC, PBKDF2 200k).
  To sign: `tools vault write-file --name 'zekr android signing key' --key password --return-channel whatsapp`
  -> needs the user's approval tap (request_FJO6CQZYCVJVEWXZK6CZI23Q2FFXB7DH). Then apksigner with that file, delete the file.
- Retired key: /tmp/zk/key/zekr-old.jks (stage 1 only; password lost, do not use).

## Delivery
- GitHub rejects .apk uploads ("We don't support that file type"). Upload a .zip via
  https://github.com/osama-zekr/zekr/upload/main (upload-file on the "choose your files" button,
  wait ~15s before committing, commit summary filled, then Commit changes).
- v2.1 live: https://github.com/osama-zekr/zekr/raw/main/6-zekr-2.1-apk.zip

## Shipped
- 2.0: prayer times (Egyptian General Authority, verified vs aladhan method=5), adhan notifications with "صليت",
  azkar morning/evening reminders, widget, full Quran (Uthmani text bundled + Alafasy audio streamed), onboarding.
- 2.1: day switcher, بنودك editor (add/del items+sections), per-item daily reminder time, daily snapshots.
- 2.2 (built, unsigned): 14-day streak bar + sleep advice + task dates on home; reports rebuilt
  (6 ranges incl custom, donut, prayer totals, أقوى بند/محتاج اهتمام, section bars with sub-stats,
  كل البنود weakest->strongest with 21-day item history); settings theme light/dark + 5 accent colors + erase all;
  per-item and per-section icons, per-item day schedules, templates (الصحة/العناية/تطوير نفسي/رمضان).

## Next (parity gaps still open)
1. Fajr alarm screen (rings, stop requires a code he keeps away from bed; no offline QR decoder without a camera lib).
2. 40-day Fajr challenge (يومي has it in home + settings).
3. "آية أو حديث بعد كل صلاة" toggle.
4. Week-start setting; rest-days/exclusions in reports.
5. Visual polish pass: match يومي's card spacing/typography.

## Visual verification harness
Headless Chrome is available in the workspace box. Build /tmp/zk/app/src/main/assets/preview.html by
injecting a window.ZN stub + seeded data before <script src="zk-data.js">, then:
google-chrome --headless=new --disable-gpu --no-sandbox --window-size=430,932 --virtual-time-budget=4000 \
  --screenshot=/downloads/shots22/x.png "file:///tmp/zk/app/src/main/assets/preview.html#reports"
(hashes: "" home, reports, settings, edit). Delete preview.html before building the APK.

## Gotchas
- Buttons with class="chip" need background:transparent in CSS or the UA button background hides the text.
- No lambdas (ecj -1.8); use anonymous inner classes.
- يومي has NO license: never copy its code/CSS/assets, only its feature set.
