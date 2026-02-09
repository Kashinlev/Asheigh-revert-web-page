# Revert Skincare – Landing Page

A minimal, fully responsive landing page for **Revert**, a skincare soap focused on gentle, barrier-respecting cleansing.

## Structure

- `index.html` – Main single-page site with sections for hero, about, benefits, ingredients, ritual, testimonials, FAQ, and a “join the waitlist” contact section.
- `styles.css` – Mobile‑first, responsive layout and visual styling.
- `script.js` – Navigation toggle, smooth scrolling, simple waitlist form handling, and dynamic year.
- `assets/` – Contains the Revert logo image that is referenced in the hero and header.

## Running locally

No build tools are required – this is a static site.

1. Open `index.html` directly in your browser, **or**
2. Serve the folder with any static file server, for example:

   ```bash
   npx serve .
   ```

## Customization

- Update copy directly in `index.html` (section headings, descriptions, FAQ, etc.).
- Adjust colors, spacing, and typography tokens at the top of `styles.css`.
- Swap or add images under the `assets/` folder and update the `img` `src` values in `index.html`.

