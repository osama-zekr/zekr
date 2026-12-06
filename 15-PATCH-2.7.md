# Delta from the 2.6 source snapshot to 2.7

The full 2.7 sources are inside `zekr-2.7.apk` (release v2.7.0) at `assets/app.js` and
`assets/index.html`; unzip the APK to recover them. The only changes from `10-zk-src.zip`
(the 2.6 snapshot) are three edits in `app.js`:

1. Home countdown now updates in place instead of redrawing the page every 30s:
   the interval block at the end of app.js only sets `.prayer-big` and `#cd` text.

2. `viewHome()` gives the countdown line an id:
   `'<div class="small" id="cd">' + countdown(t.nextAt) + '</div>'`

3. `ZK.rebuild()` asks before wiping the board:
   `if (S.sections && S.sections.length && !confirm('...')) return;`

Nothing else changed between 2.6 and 2.7. Build, sign and upload steps are in NOTES.md.
