# Instructions for ChatGPT / Codex

This repo is the website of Rohat's Cafe (Ireland). The owner, Mustafa, asks for changes in plain words. Reply in his language; anything shown on the website is in British English.

## What is live

- Phone menu (QR codes): https://rohatscafe.ie/
- TV board on the upright LG TV: http://rohatscafe.ie/tv/?rotate=270&undark
- Hosted on GitHub Pages from branch main, folder root. Plain HTML, CSS and JavaScript, no build step.

## Files

- menu.js: all prices, drinks, extras and cafe details. Prices in euro like 3.90. Two sizes use prices { s, r } (Small 8 oz, Regular 12 oz); one size uses { one }.
- index.html, styles.css, app.js: phone menu page.
- tv/index.html, tv/art.js: TV board; it reads ../menu.js and reloads every 30 minutes. Keep ?rotate=270 and ?undark working.
- assets/: logo, icons, shopfront photo.
- CNAME: must contain rohatscafe.ie. Never delete or change it.

## Rules

- Price, item or detail changes: edit only menu.js and change nothing else.
- Keep changes small. No restyling, new libraries, file renames or layout changes unless asked.
- Make changes as a pull request to main and list every changed price or item as before -> after.
- Check menu.js still parses (brackets, commas, quotes) before finishing.
- Do not change GitHub Pages settings or rename the repo.
- Do not delete the old repo omersarica/rohat-cafe-menu: early printed QR codes open it and it forwards to rohatscafe.ie.
