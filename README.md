# Juli Bags

An Arabic (right-to-left) online store for a handmade bag brand: beaded, pearl and crochet bags, plus beaded gifts. Customers browse the catalog and order through WhatsApp. An admin dashboard lets the owner add, edit and delete products.

**Live demo: [juli-bags.com](https://juli-bags.com)**

![Juli Bags home page](docs/screenshots/home.jpg)

## What it does

- Shows 35 products in 6 categories: name bags, frame bags, girls' bags, crochet bags, beaded bags and beaded gifts.
- Lets a customer order any product through WhatsApp. The message opens already filled in, with the product name and a link to its photo.
- Gives the store owner a private dashboard to manage products and their photos.

## Features

**Storefront**

- Responsive RTL design for mobile and desktop
- Category pages with pagination
- Swipeable photo gallery on each product, with a full-size view
- WhatsApp ordering button on every product
- WebP images with lazy loading, so pages load fast
- Custom 404 page and scroll-to-top on navigation
- Visitor analytics with Vercel Analytics

**Admin dashboard**

- Login with JWT, and routes that only a logged-in admin can open
- Add, edit and delete products
- Upload several photos per product to Cloudinary
- When a product or photo is deleted, its files are removed from Cloudinary too

**Security**

- Rate limiting on the whole API, with a stricter limit on admin routes
- Security headers with Helmet
- CORS that only accepts the site's own address
- Uploads checked for file type and size (images only, up to 20 MB)
- The CMS token stays on the server and is never sent to the browser

## Screenshots

| Products | Category page |
| --- | --- |
| ![Product grid](docs/screenshots/products.jpg) | ![Crochet bags category](docs/screenshots/category.jpg) |

**On mobile**

<p>
  <img src="docs/screenshots/mobile-home.jpg" alt="Home page on mobile" width="260" />
  <img src="docs/screenshots/mobile-category.jpg" alt="Category page on mobile" width="260" />
</p>

## Languages

- JavaScript (React with JSX on the frontend, Node.js on the backend)
- HTML
- CSS (Tailwind CSS)

## Tools and libraries

| Area | Tools |
| --- | --- |
| Frontend | React 19, Vite, React Router, Tailwind CSS, Swiper, Axios, React Icons |
| Backend | Node.js, Express 5, JSON Web Token, Multer, Helmet, express-rate-limit, CORS, dotenv |
| CMS and database | Strapi 5, PostgreSQL (Supabase) |
| Images | Cloudinary |
| Hosting and analytics | Vercel, Vercel Analytics |
| Code quality | ESLint |

## How it works

```
Storefront (React)  ──>  product catalog and images stored in the repo

Admin (React)  ──>  Express API  ──>  Strapi  ──>  PostgreSQL
                         └──────────>  Cloudinary (photos)
```

The live storefront reads its catalog from [`products.js`](frontend/src/data/products.js), so it needs no server and loads quickly. The admin dashboard, Express API and Strapi run separately. Changes made in the dashboard do not change the live catalog.

## Run locally

You need Node.js 20.19+, 22.12+ or 24.

```bash
git clone https://github.com/Halil2005185/julibags.git
cd julibags/frontend
npm install
npm run dev
```

Open the address shown in the terminal. The storefront needs no environment variables.

<details>
<summary>Run the admin dashboard, API and CMS</summary>

You also need a PostgreSQL database and a Cloudinary account.

**1. Strapi**: create `strapi/.env` from [`.env.example`](strapi/.env.example) and fill in:

```
DATABASE_CLIENT=postgres
DATABASE_URL=
DATABASE_SSL=true
CLOUDINARY_NAME=
CLOUDINARY_KEY=
CLOUDINARY_SECRET=
```

```bash
cd strapi
npm install
npm run develop
```

With Supabase, also add `DATABASE_SSL_REJECT_UNAUTHORIZED=false` for local development.

Create an admin account at `http://localhost:1337/admin`, then create an API token under Settings > API Tokens. Under Users & Permissions > Roles > Public, allow `find` and `findOne` for Product and Category.

**2. Express API**: create `backend/.env`:

```
PORT=5000
FRONTEND_URL=http://localhost:5173
STRAPI_URL=http://localhost:1337
STRAPI_API_TOKEN=
JWT_SECRET=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

```bash
cd backend
npm install
node index.js
```

**3. Frontend**: create `frontend/.env`, then restart the dev server:

```
VITE_API_URL=http://localhost:1337
VITE_BACKEND_URL=http://localhost:5000
```

Log in at `/admin/adminLogin101` with your Strapi admin account.

</details>

## Project structure

```
frontend/   React storefront and admin dashboard
backend/    Express API for login, products and photo uploads
strapi/     Strapi CMS with the product and category models
docs/       Screenshots used in this README
```

## Author

Halil Ismail, [GitHub](https://github.com/Halil2005185)
