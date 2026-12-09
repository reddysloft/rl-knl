# Reddy's Loft — Pigeon Racing Website

A responsive, dark-themed showcase website (Black · Grey · White · Gold) for a pigeon racing loft.

## Pages
- `index.html` — Home
- `about.html` — About
- `pigeons.html` — Pigeons (breeders & racers)
- `results.html` — Race results
- `for-sale.html` — Birds for sale
- `news.html` — News & updates
- `contact.html` — Contact (with mailto form)

## How to view it
Just open `index.html` in any browser. No build step required.

(Optional) To run a local server:
```bash
# Python
python -m http.server 8000
# then visit http://localhost:8000
```

## How to customise

### 1. Your name, contact details & menu — `js/main.js`
Edit the `SITE` object at the top:
```js
const SITE = {
  name: "Reddy's Loft",
  logo: "images/logo.png",   // your logo image
  tagline: "Racing Pigeons",
  email: "you@example.com",
  phone: "+00 000 000 0000",
  location: "Your City, Country",
  socials: { facebook: "#", instagram: "#", youtube: "#" },
};
```
The header and footer are generated from here, so you only edit them once.

### 2. Colours & fonts — `css/styles.css`
All colours live in the `:root` block at the top. The gold is `--gold: #d4af37`.
Change it to match your logo exactly and the whole site updates.

### 3. Your logo
Your gold wing logo (`images/logo.png`) is already wired into the header and footer
via `SITE.logo` in `js/main.js`. To use a different file, change that path.

### 4. Photos
Put images in `images/`. Then:
- **Pigeon / card photos:** inside a `.card-media`, replace the emoji with
  `<img src="images/mybird.jpg" alt="Bird name">`.
- **Hero background:** in `index.html` give the `.hero-bg` a background image, or in
  `css/styles.css` set a `background-image` on `.hero-bg`.

### 5. Content
All text in the `.html` files is placeholder — replace with your real story,
pigeon details, results, listings, and news.

## Deploying (free options)
- **Netlify:** drag the project folder onto https://app.netlify.com/drop
- **GitHub Pages:** push to a repo, enable Pages on the main branch
- **Any web host:** upload all files via FTP

## Contact form
The form uses a `mailto:` fallback (opens the visitor's email app). To receive
submissions directly, sign up for a free form service like Formspree and point the
form's `action` at it, or add a small backend.
