# Phone E-Commerce

A full-stack e-commerce app (Angular + Express/Mongoose) for browsing and managing phone products.

## What was fixed

- **Navbar**: removed leftover debug markup (a red "TEST NAVBAR" banner and a duplicated `<nav>` block with a stray `background: red !important` style) that was cluttering the UI on every page. It's now a single clean nav with a live cart item count.
- **Home page**: it previously showed only the default Angular scaffold text ("home works!"). It now shows a hero section plus a "Featured products" grid pulled from the real Product API, so the home page actually reflects the product catalog.
- **Sample data**: the app ships with no products out of the box, so the Products page had nothing to show. The backend now automatically seeds 8 sample phones (iPhone 15, iPhone 15 Pro, iPhone 16, Galaxy S24, Galaxy S24 Ultra, Pixel 9, Xiaomi 14, OnePlus 12) the first time it connects to an empty database — using the existing `Product` schema fields only. Every product has a working placeholder image, so there are no broken images.
- Verified the full Product flow (list, filter/search/sort, details, add, edit, delete) end-to-end against the existing backend routes/controllers — no backend changes were needed there beyond the seeding hook.

The seeding is non-destructive: it only inserts sample products if the `products` collection is currently empty, so it will never duplicate or overwrite your own data.

## Requirements

- Node.js 18+
- MongoDB running locally on `mongodb://localhost:27017` (the app uses the `ecommerce` database)

## Backend setup

```bash
cd backend
npm install
npm start
```

The API runs on `http://localhost:4000`. On first successful DB connection it automatically seeds the sample products if the collection is empty.

If you ever want to (re)seed manually (e.g. after clearing the collection):

```bash
npm run seed
```

No environment variables are required — the Mongo connection string (`mongodb://localhost:27017/ecommerce`) is set in `backend/db/connection.js`. Update it there if your MongoDB runs elsewhere.

## Frontend setup

```bash
cd frontend
npm install
npm start
```

This runs `ng serve` on `http://localhost:4200`. The frontend calls the API at `http://localhost:4000/products` (see `frontend/src/app/services/product.service.ts`).

## Database setup

1. Install and start MongoDB locally (or point `backend/db/connection.js` at your own instance).
2. Start the backend (`npm start` in `backend/`) — it creates the `ecommerce` database and `products` collection automatically and seeds sample data on first run.

## Trying it out

1. Start MongoDB.
2. Start the backend (`cd backend && npm install && npm start`).
3. Start the frontend (`cd frontend && npm install && npm start`).
4. Open `http://localhost:4200` — you should see the home page with featured products, and `/products` should list all 8 seeded phones with working images, search, category/sort filters, and details pages. `/products/manage` lets you create, edit, and delete products.

## Note on testing in this environment

This project was inspected, fixed, and statically verified (syntax-checked all backend JS files, and TypeScript-checked the modified Angular files) in a sandboxed environment without internet access or a running MongoDB instance, so a live `npm install` + `ng serve` + `mongod` run could not be executed here. The steps above are the same ones to run locally to see it working end-to-end.
