# Kuiper-Darkstar Racing — website

The website files for Kuiper-Darkstar Racing. The site is one large HTML page.

Live copy on GitHub Pages: <https://darkstarspace.github.io/kdr-site/>

## How it works

The page does not run on any laptop. GitHub stores the files and GitHub Pages
serves them. Push a change and the site rebuilds by itself in about one minute.

The build is the workflow in `.github/workflows/pages.yml`. It publishes the
folder `public/` on every push to `main`.

There are two copies of the site:

| Address | How it updates |
| --- | --- |
| <https://darkstarspace.github.io/kdr-site/> | By itself, on a push to `main`. |
| <https://kdr.freebuff.site> | Only when the folder is deployed to the Freebuff site `kdr`. A push does not change it. |
| <https://www.kdr.dvidpi.net> | Custom domain of the second Freebuff site. Updates on a deploy to that site. |
| <https://kdrteam.freebuff.site> | Same second site. It sends you to `www.kdr.dvidpi.net`. |

A change to `public/` needs a push and a deploy to show on both.

## Files

| Path | What it is |
| --- | --- |
| `public/index.html` | The homepage. Most text, styles and scripts are inside it. |
| `public/maintenance.html` | A copy of the homepage. Kept as a spare. |
| `public/wip.html` | The "updates in the wind tunnel" screen. Always online at `https://kdr.freebuff.site/wip.html`. |
| `public/images/` | Logos and photos. `index.html` uses `afro-banner.webp`, `ptcc-banner.webp` and an inline logo. |
| `_archive/index.html` | An older copy of the homepage. Not published. |
| `AGENTS.md` | Rules for AI sessions. It tells them to fill Latest Result and Overall Results together. |
| `.github/copilot-instructions.md` | The same rules, in the short form that GitHub Copilot reads. |
| `deploy.json`, `worker.js` | Settings for hosting on Freebuff sites. Not used by GitHub Pages. |

## Edit from another computer with Freebuff

1. Install Freebuff and Git on that computer.
2. Get the files:
   ```
   git clone https://github.com/DarkstarSpace/kdr-site.git
   ```
3. Open the `kdr-site` folder in Freebuff and make your changes.
4. Commit and push:
   ```
   git add -A
   git commit -m "Short note about the change"
   git push
   ```
   The first push on a new computer asks you to sign in to GitHub.

## Edit in the browser, without any computer

1. Open <https://github.com/DarkstarSpace/kdr-site>.
2. Open `public/index.html` and click the pencil icon.
3. Change the text and click **Commit changes**.

The same workflow publishes it.

## Show the "updates in the wind tunnel" screen

The screen is saved in `public/wip.html`. It stays online at
<https://kdr.freebuff.site/wip.html>, so you can always open it.

To show it as the main page, change one word in `public/index.html`:

```html
<meta name="kdr-wip" content="on">
```

Then push and deploy. To show the full site again, set the word back to `off`.

## Rules of thumb

- The repo is the one source of the site. A change that is not pushed does not
  show on the live site.
- To find text in `public/index.html`, search for the words you see on the page.
- To change a photo, put the new file in `public/images/` and keep the same file
  name. Then the page finds it without other edits.
- A Freebuff project folder on a laptop is not stored in your Freebuff account.
  Another computer sees the site only after you clone the repo.

## Troubleshooting

- The workflow shows red at **Actions** → **Configure Pages**: Pages is off.
  Turn it on at **Settings** → **Pages** → **Source** → **GitHub Actions**.
- The site still shows old text after a successful deploy: wait a minute, then
  reload with `Ctrl+F5`. GitHub keeps a cached copy for a short time.
- The workflow shows red at **Actions** → **Deploy**: GitHub had a short hiccup.
  Open **Actions**, pick the run and click **Re-run jobs**. If you cannot, push
  any small change again.
