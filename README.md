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
