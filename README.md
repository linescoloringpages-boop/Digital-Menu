# Menu Builder – publish and install

This folder is a complete installable web app (PWA). Everything is static: no server code.

## Files
| File | Purpose |
|---|---|
| `index.html` | The whole app |
| `manifest.webmanifest` | App name, colors and icons (makes it installable) |
| `sw.js` | Service worker: lets the app open offline |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` | App icons |
| `_headers` | Netlify setting so updates reach users quickly |

## Option A – fastest: Netlify drag and drop (about 2 minutes)
1. Create a free account at netlify.com.
2. Open **Sites** and drag this whole folder onto the "Drag and drop your site folder here" area.
3. Netlify gives you an address like `https://random-name.netlify.app`. Open it on your phone.
4. Optional: **Site configuration > Change site name** to pick a nicer address, or **Domain management** to connect your own domain.

## Option B – recommended: GitHub + Netlify (automatic updates)
1. Create a free account at github.com and make a new repository (for example `menu-builder`).
2. Upload all files in this folder to the repository (**Add file > Upload files**). `index.html` must be in the root.
3. In Netlify choose **Add new site > Import an existing project > GitHub**, pick the repository, leave the build command empty and set the publish directory to `/` (the root).
4. From now on every change you save in GitHub is published automatically.

GitHub Pages also works (Settings > Pages > Deploy from branch > main / root), but the address will be `https://YOUR-NAME.github.io/menu-builder/`.

## Install on a phone
**Android (Chrome):** open the site, tap the three dots, then **Install app** (or **Add to Home screen**).

**iPhone / iPad (Safari only):** open the site in Safari, tap **Share**, then **Add to Home Screen**, then **Add**.

**Computer (Chrome or Edge):** click the install icon at the right of the address bar.

The app then appears on the home screen with its own icon and opens full screen.

## Important notes
- **Data is stored per device and per address.** Menus you made in the preview or on another address do not move to the new address. Work in the installed app or the final address.
- **iPhone:** the installed home-screen app has its own storage, separate from Safari. Install first, then create your menus inside the installed app.
- **Backups.** Open the **Menus** tab and press **Export backup** regularly. It downloads a `.json` file. To restore or move to another device, use **Import backup** (or **Paste backup text**) and choose to replace everything or only add the saved menus. Clearing browser data deletes saved menus, so keep the file somewhere safe.
- Customers cannot see your menus until a server is added (next phase).
- **Offline:** after the first visit the app opens without internet. The QR codes and fonts need to have been loaded once.
- **Updating:** after you publish a new version, reopen the app twice to load it.

## PayPal payments
1. Create a free PayPal Business account and open developer.paypal.com > **Apps & Credentials**.
2. Create an app (Sandbox first). Copy its **Client ID**. Never share the Secret.
3. In the app, open the **Items** tab > **Checkout & payments** and paste the Client ID. Optionally add a **PayPal.Me username** as a fallback.
4. Set which options customers can use (Dine in, Pickup, Delivery) and the extra fee for each. Add your restaurant address for pickup.
5. Test with a Sandbox buyer account. When everything works, replace the Sandbox Client ID with your **Live** Client ID.

PayPal buttons only load when the app runs at its own web address (for example on Netlify), not inside a preview window.
The payment result is confirmed in the customer's browser. For a bank-grade check of every payment, a server is needed (next phase). Always compare orders with your PayPal activity page.
