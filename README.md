# Production-Ready MERN E-Commerce Boilerplate

This repository contains a complete MERN stack e-commerce foundation with:

- JWT + Google OAuth (Passport.js)
- Razorpay integration
- Product, cart, wishlist, and order management
- Admin dashboard for users/orders/metrics
- Nodemailer transactional emails
- Cloudinary + Multer image uploads
- Role-based access control (Admin/User)
- Real-time order status tracking with Socket.io
- React + Tailwind CSS frontend

## Project structure

- `backend`: Node.js/Express API + Socket.io
- `frontend`: React/Vite storefront and admin interface

## Download and install in order

Use these commands exactly in order:

```bash
git clone <your-repo-url>
cd Intelligence-interface
./scripts_setup.sh
```

If you prefer manual steps:

```bash
npm install
npm --prefix backend install
npm --prefix frontend install
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Then run both apps:

```bash
npm --prefix backend run dev
npm --prefix frontend run dev
```

## Backend setup

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

## Frontend setup

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## Core API routes

- Auth: `/api/auth/register`, `/api/auth/login`, `/api/auth/google`
- Products: `/api/products`
- Cart: `/api/cart`
- Wishlist: `/api/wishlist`
- Orders + Payment: `/api/orders`, `/api/orders/verify-payment`
- Admin: `/api/admin/overview`, `/api/admin/users`

## Production notes

- Add strict schema validation and audit logging for compliance.
- Configure HTTPS, secure cookies, and CSRF protection at gateway level.
- Store secrets in managed vaults (AWS/GCP/Azure).
- Add test suites (unit/integration/e2e) before go-live.
