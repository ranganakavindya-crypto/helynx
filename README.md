# Helynx website

A static site. No server and no build step needed to publish it.

## Publish on GitHub Pages

1. On GitHub, create a new **public** repository, for example `helynx`.
2. Choose **uploading an existing file**, then drag in everything inside this folder (`index.html` must sit at the top level, not inside another folder). Commit.
3. Open **Settings > Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, Branch to **main** and folder to **/ (root)**. Save.
4. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/helynx/`.

Or from a terminal, inside this folder:

```
git init -b main
git add .
git commit -m "Helynx website"
git remote add origin https://github.com/YOUR-USERNAME/helynx.git
git push -u origin main
```

Once the site is live, change `assets/share.jpg` in the `og:image` line of `index.html` to its full address, so link previews on WhatsApp and LinkedIn show the logo.

## Add your projects, photos and contact details

1. Open `editor.html` in your browser (double-click it, or visit `/editor.html` on your live site).
2. Add projects and drop in pictures, fill in your contact details and founders. Pictures are resized for you.
3. Press **Download content.js**.
4. In your GitHub repository choose **Add file > Upload files**, drop that `content.js` in and commit. It replaces the old one.

The editor only makes a file on your own computer, so nobody can change your site with it. Delete the three sample designs once you have your own projects. If no projects are left, the Work section hides itself.

Each project gets its own billboard in the city (up to 14).

Other text is in `index.html`, colours and layout in `style.css`.

## Change the 3D or the interactions

The code is in `src/`: `world.js` is the city and the camera route, `places.js` the buildings, `lynx.js` the robot lynx, `main.js` the buttons and panels. With Node.js installed, run `npm install` once, then `npm run build` after each change.

## Logo files

`assets/helynx-logo.svg` (full), `assets/helynx-mark.svg` (lynx only), `assets/helynx-wordmark.svg` and `helynx-wordmark-dark.svg` (name only).
