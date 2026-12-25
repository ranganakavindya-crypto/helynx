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

## Pages

- `index.html`: the 3D city, with every service, the games arcade, "Build your own" and the contact form.
- `projects.html`: all projects, with filters.
- `games.html`: the games. Each one has a small teaser that plays in the browser.
- `about.html`: the company, services, how you work, founders.
- `contact.html`: sends visitors to the contact form in the city.

## Add your projects, games, photos and contact details

1. Open `editor.html` in your browser (double-click it, or visit `/editor.html` on your live site).
2. Add projects and games, drop in pictures, fill in your contact details and founders. Pictures are resized for you.
3. Press **Download content.js**.
4. In your GitHub repository choose **Add file > Upload files**, drop that `content.js` in and commit. It replaces the old one.

The editor only makes a file on your own computer, so nobody can change your site with it. Delete the three sample designs once you have your own projects. Tick "Show on a billboard in the 3D city" for your best projects (up to 14); the others show only on the Projects page.

Other text is in the `.html` files. Colours and layout are in `style.css` (city, menu, windows) and `pages.css` (the other pages).

## Change the 3D or the interactions

The code is in `src/`: `world.js` is the city and the camera route, `places.js` the buildings, `lynx.js` the robot lynx, `main.js` the city's buttons, `pages.js` the other pages, `play.js` the games, `art.js` the drawn project pictures, `ui.js` the menu and windows. With Node.js installed, run `npm install` once, then `npm run build` after each change.

## Logo files

`assets/helynx-logo.svg` (full), `assets/helynx-mark.svg` (lynx only), `assets/helynx-wordmark.svg` and `helynx-wordmark-dark.svg` (name only).

## Speed

The city tests each device while it loads, picks light, medium or full quality by itself, and lowers the sharpness if the frame rate drops. To see a level yourself, add `?quality=low`, `?quality=medium` or `?quality=high` to the address. A device without 3D gets the same content as a normal page.
