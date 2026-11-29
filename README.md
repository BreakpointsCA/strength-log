# Strength Log (PWA)

Files: `index.html`, `manifest.webmanifest`, `sw.js`, `icons/`. Keep them together in the same folder.

## Publish on GitHub Pages
1. Sign in at github.com, click **New repository**, name it `strength-log`, set it to **Public**, and create it.
2. On the repository page click **Add file > Upload files**. Unzip this package first and drag in the *contents* of the `strength-log` folder (`index.html`, `manifest.webmanifest`, `sw.js` and the `icons` folder). Click **Commit changes**.
3. Go to **Settings > Pages**. Under *Build and deployment*, set **Source: Deploy from a branch**, **Branch: main**, **Folder: / (root)**, then **Save**.
4. Wait 1 to 2 minutes. Your app is at `https://YOUR-USERNAME.github.io/strength-log/`.

## Install on the iPad
1. Open that link in **Safari**.
2. Tap **Share > Add to Home Screen > Add**.
3. Open it from the Home Screen icon.

## Notes
- Data is stored on the iPad inside the installed app. Use **Program > Backup & data > Export JSON** regularly.
- The installed app and the same page opened in Safari keep separate data. Pick one, or move logs with Export/Import.
- To update the app later, upload the new `index.html` to the repository, and change `strength-log-v1` in `sw.js` to `v2` so devices refresh their cache.
