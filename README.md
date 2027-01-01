# Strength Log (PWA), CSP-safe build

Works on servers that send a strict Content-Security-Policy header (for example `default-src 'self'`, as Pi-hole's web server does): there is no inline script, no inline CSS and no inline images. Everything is loaded from separate files.

Keep these together in one folder: `index.html`, `style.css`, `app.js`, `sw.js`, `manifest.webmanifest`, `icons/` and `img/`.

## Pi-hole (or any web server)
1. Copy the whole `strength-log` folder, including `icons` and `img`, to the server, for example `/var/www/html/strength-log/`.
2. Make sure the files are readable by the web server: `sudo chmod -R a+rX /var/www/html/strength-log`
3. Open `http://<your-pihole-address>/strength-log/` on the iPad (Safari), then Share > Add to Home Screen.
4. To update later, copy the new files over the old ones and reload.

Plain `http://` on a home network works for Add to Home Screen and for saving logs. Offline caching (the service worker) only turns on over `https://`. Use the same address every time (name or IP): logs are stored per address, so a different address starts with empty data.

## GitHub Pages
Upload the *contents* of this folder to the repository (including the `icons` and `img` folders), then Settings > Pages > deploy from `main`, root folder. This gives you `https://` and offline use.

## Notes
- Use **Program > Backup & data > Export JSON** regularly. Clearing the browser's website data deletes your logs.
- When updating over GitHub or https, change the version number in `sw.js` (for example `v12` to `v13`) so devices refresh their saved copy.
- StrengthLevel standards are loaded from the optional local-only `strengthlevel.local.json` file beside `app.js`. Git ignores this file. Keep it on your own machine or private network; it is not included in repository exports or public hosting.
