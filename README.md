# Arcade

A homepage for our games. Flip through the screenshots, open a game's card, and press Play to go to that game's own site.

The games are not in this repo. The Arcade only links to them, so an update to a game shows up straight away with no change here.

## Add a game

1. Put the game online. If it is an `index.html` in a GitHub repo, open that repo's **Settings > Pages**, choose **Deploy from a branch**, pick the main branch and `/ (root)`, and save.
2. Add two to four screenshots to `shots/` (16:9, about 1120 x 630).
3. Open `games.js`, copy one `{ ... }` block and fill in the details. The top of the file explains each line.

The card shows "Opening soon" instead of a Play button until the game's site answers.

## Files

| File | What it does |
| --- | --- |
| `games.js` | The list of games. Usually the only file to edit |
| `index.html`, `style.css`, `app.js` | The Arcade itself. No build step |
| `shots/` | Screenshots |
| `robots.txt` | Keeps crawlers out. Works together with the `noindex` tag in `index.html` |
| `CNAME` | The Arcade's web address |

## Try it on your computer

Run `python3 -m http.server` in this folder and open `http://localhost:8000`.
