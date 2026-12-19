# The World of Erithael — Political Map

## Files
- `world.html` — new standalone map page
- `css/world.css` — page styling
- `js/world.js` — zoom, pan, territory selection, and settlement index
- `assets/erithael-world-map.webp` — original unmarked map artwork

## Add to GitHub Pages
Copy the files and folders into the root of the existing site, preserving this structure:

```text
/
├── index.html
├── world.html
├── css/
│   └── world.css
├── js/
│   └── world.js
└── assets/
    └── erithael-world-map.webp
```

If your site already has `css` or `js` folders, add these files without replacing existing files.

Add a link to the existing navigation in `index.html`:

```html
<a href="world.html">The World</a>
```

If the existing navigation uses a different element or class, copy the link into that same navigation structure.

## Important map notes
- The five kingdom shapes and four free-city shapes are first-pass boundaries traced from the user's red and blue marked reference.
- Their borders are intentionally irregular and guided by visible mountain ridges, coastlines, waterways, and terrain transitions.
- The labels are working labels, not canon names.
- The settlement register is included, but settlement markers are not plotted until their exact positions on the map are confirmed.
- To add a confirmed landmark, add an object to the `landmarks` array near the top of `js/world.js`. Use coordinates in the SVG's 938 × 931 viewBox.
- The kingdom/free-city colours are temporary and can be changed later.
