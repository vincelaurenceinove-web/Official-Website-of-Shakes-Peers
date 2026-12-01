# Shakes Peers Official Website

A responsive, black-and-gold website starter for GitHub Pages.

## Files
- `index.html` — website structure and page content
- `styles.css` — responsive styling and visual design
- `script.js` — yearly photo galleries and member profiles
- `assets/photos/2022` through `assets/photos/2026` — put each year's photos here
- `assets/members` — put member portraits here

## Preview locally
Open `index.html` in a browser. For best results, use VS Code with the Live Server extension.

## Add gallery photos
1. Put an image in its matching year folder. Example: `assets/photos/2022/first-gathering.jpg`.
2. Open `script.js`.
3. Find the matching year inside `const memories`.
4. Add an entry, keeping the commas and quotation marks:

```js
"2022": [
  {
    src: "assets/photos/2022/first-gathering.jpg",
    caption: "The beginning",
    alt: "Shakes Peers first gathering"
  },
  {
    src: "assets/photos/2022/year-end.jpg",
    caption: "Year-end celebration",
    alt: "Shakes Peers celebrating together"
  }
],
```

Repeat for 2023, 2024, 2025, and 2026. The year tabs and image lightbox work automatically.

## Add individual member profiles
1. Put the member's portrait in `assets/members/`. Use simple filenames, such as `alex-santos.jpg`.
2. In `script.js`, add a member entry under `peers` or `jr`:

```js
peers: [
  {
    name: "Member Name",
    role: "SHAKES PEERS",
    image: "assets/members/member-name.jpg",
    bio: "Write a short introduction about this member."
  }
],
```

For Shakes Peers Jr., add the entry inside `jr`. You can add as many members as you need. If you do not have a portrait yet, leave out the `image` property and the site will show initials.

## Publish using GitHub Pages
1. Create a GitHub repository, for example `shakes-peers`.
2. Upload `index.html`, `styles.css`, `script.js`, and the entire `assets` folder to the repository root.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then save.
6. Wait for GitHub Pages to publish. Your site will be available at `https://YOUR-USERNAME.github.io/shakes-peers/`.

If you use a repository named `YOUR-USERNAME.github.io`, the site can publish at the root domain instead.

## Important
- Use compressed JPG or WebP photos where possible so the website loads quickly.
- Ask members for permission before publishing their photos and personal details.
- Do not upload private information such as phone numbers or home addresses.
- The website currently contains placeholder content, not real member names or photographs.
