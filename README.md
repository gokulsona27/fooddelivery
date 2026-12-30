# Foodie Hub

A modern, responsive static online food-ordering website built with semantic HTML5, modern CSS3, and vanilla JavaScript. Customers can browse categories, search and sort dishes, apply promo codes, manage a persistent shopping cart stored in `localStorage`, and submit a validated contact inquiry—no backend or database required.

## Features

- **Responsive Navigation Bar**: Single-line sticky navigation with smooth scrolling, active section tracking, live cart counter, and collapsible mobile menu.
- **Editorial Hero Section**: Full-bleed food showcase with `"Delicious Food, Delivered Fresh!"`, dual CTAs, and service highlights.
- **Interactive Food Categories**: 6 visual category cards (`Pizza`, `Burgers`, `Biryani`, `Pasta`, `Desserts`, `Beverages`) that filter the menu on click.
- **Popular Food Items**: 10 chef-crafted dishes with images, descriptions, Indian Rupee (`₹`) prices, star ratings, category filter tabs, live search, and sorting.
- **Special Offers**: Promotional section highlighting **`FIRST20`** (20% off first order) with one-click copy and auto-apply to cart.
- **Persistent Shopping Cart Drawer**:
  - Add, increment, decrement, remove, and clear items
  - Apply/remove promo code (`FIRST20`)
  - Automatic calculation of subtotal, discount, delivery (`Free` above `₹499`, else `₹40`), and grand total
  - Stored in `localStorage` so cart items survive page refreshes
  - Static demo order confirmation summary
- **About Us & Why Choose Us**: Story section paired with four core guarantees (`Fresh Ingredients`, `Fast Delivery`, `Affordable Prices`, `Best Quality Food`).
- **Contact Form Validation**: Accessible client-side validation for Name, Email, and Message fields with inline errors and confirmation feedback.
- **Toast Notifications**: Smooth feedback messages when items are added, removed, promo codes are applied, or forms are submitted.

## Technologies Used

- HTML5
- CSS3 (CSS custom properties, Grid, Flexbox, responsive media queries)
- Vanilla JavaScript (ES6+, `localStorage` API)
- Google Fonts (`Bricolage Grotesque` & `Plus Jakarta Sans`)
- Font Awesome 6 icons
- Vite (lightweight local dev server & production bundler configured with `base: './'`)
- GitHub Actions (automated GitHub Pages deployment)

## Project Folder Structure

```text
foodie-hub/
├── .github/
│   └── workflows/
│       └── deploy.yml      # Automatic GitHub Pages deployment workflow
├── css/
│   └── style.css           # Complete responsive styling & design tokens
├── images/
│   ├── hero-spread.jpg
│   ├── pizza.jpg
│   ├── pizza-classic.jpg
│   ├── burger.jpg
│   ├── burger-classic.jpg
│   ├── biryani.jpg
│   ├── biryani-royal.jpg
│   ├── pasta.jpg
│   ├── pasta-arrabbiata.jpg
│   ├── dessert.jpg
│   └── beverage.jpg
├── js/
│   └── script.js           # Filtering, cart, localStorage, promo & validation logic
├── .gitignore
├── .nojekyll               # Disables Jekyll processing on GitHub Pages
├── index.html              # Root static entry page
├── package.json            # Dev & build scripts
├── README.md               # Documentation
└── vite.config.ts          # Relative base path & static asset copy config
```

## Installation & Running Locally

Make sure you have [Node.js](https://nodejs.org/) (v18+ recommended) installed.

```bash
# 1. Install dependencies
npm install

# 2. Start the local development server
npm run dev
```

Open the local URL printed in your terminal (for example `http://localhost:3000`).

## Building for Production

```bash
npm run build
```

This builds the optimized static website into the `dist/` directory, including relative paths, copied `images/`, and `.nojekyll`. You can preview the production bundle locally with:

```bash
npm run preview
```

## Pushing to GitHub & Deploying to GitHub Pages

1. **Create a new repository on GitHub** (e.g., `foodie-hub`). Do not initialize it with a README if you already have these files locally.
2. **Push your code to the `main` branch**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Foodie Hub static website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/foodie-hub.git
   git push -u origin main
   ```
3. **Enable GitHub Pages**:
   - Go to your repository on GitHub.
   - Navigate to **Settings** → **Pages**.
   - Under **Build and deployment** → **Source**, choose **GitHub Actions**.
4. **Automatic Deployment**:
   - Every push to `main` triggers `.github/workflows/deploy.yml`, which runs `npm install` and `npm run build` and publishes `./dist` to GitHub Pages.
   - You can check deployment progress under the **Actions** tab of your repository.

### Deployment URL Format

Once deployed, your live website will be available at:

```text
https://<your-username>.github.io/<repository-name>/
```

For example: `https://alexdev.github.io/foodie-hub/`
