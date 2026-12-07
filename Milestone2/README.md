# Kadai Store - React E-Commerce Storefront

Milestone Project 2. A responsive online store front end built with React. Product data comes from the free [Fake Store API](https://fakestoreapi.com). Users can browse, search, filter, sort, view product details and manage a shopping cart.

**Live site:** _add your Vercel / Netlify link here_

## Screenshots

| Mobile | Desktop |
| ------ | ------- |
| _add screenshot_ | _add screenshot_ |

(Save images in a `screenshots/` folder and link them here.)

## Features

Core
- Product listing with image, title, price and rating (fetched from the API)
- Loading indicator and friendly error message with a retry button
- Product details page at `/product/:id`
- Add to cart from cards and the details page
- Cart page: increase, decrease, remove, item totals and grand total
- Live cart badge in the navbar
- Routing: Home, Product Details, Cart and a 404 page
- Responsive layout for mobile, tablet and desktop

Extra
- Category filter (uses the categories endpoint)
- Search by title as you type
- Sort by price (low to high, high to low)
- Cart saved in `localStorage` so it survives a refresh
- Empty cart state with a "Continue shopping" link
- Bonus: custom hook (`useFetch`), pagination, dark mode

## Tech stack

React 18, Vite, React Router v6, Context API + `useReducer`, plain CSS, fetch, Git/GitHub.

## Setup

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

Build for production: `npm run build` (output in `dist/`).

## Folder structure

```
src/
  api/          API URLs
  components/   Navbar, ProductCard, Filters, CartItem, Rating, Loader, ErrorMessage, Pagination
  context/      CartContext (cart state shared across the app)
  hooks/        useFetch (loading / error handling)
  pages/        Home, ProductDetails, Cart, NotFound
```

## Deployment

- **Vercel:** import the GitHub repo. Framework preset: Vite. `vercel.json` handles page refreshes on routes.
- **Netlify:** build command `npm run build`, publish directory `dist`. `public/_redirects` handles routes.

## AI usage note

_Edit this before submitting:_ AI (Claude) was used to generate the initial project structure and code. I reviewed every component and can explain how it works.
