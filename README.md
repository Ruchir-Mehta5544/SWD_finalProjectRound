# Munchies Marketplace

Hostel-based marketplace for BITS students to browse hostel stores, add items to cart, and place bookings. Store owners can create stores and inventory, while admins have basic user blocking controls.

## Tech Stack

- Frontend: Next.js
- Backend: Express.js
- Database: MongoDB with Mongoose
- Email-ready dependency: Nodemailer

## Local Setup

### Backend

```bash
cd server
npm install
npm run dev
```

Required `server/.env`:

```env
MONGO_URI=mongodb://127.0.0.1:27017/munchies
JWT_SECRET=mysecretkey
```

MongoDB must be running locally on port `27017`, or replace `MONGO_URI` with a MongoDB Atlas `mongodb+srv://...` URL.

### Seed Hostel Stores

After MongoDB is running:

```bash
cd server
npm run seed
```

This creates owner accounts and starter stores for:

Valmiki, Vishwakarma, Vyas, Ram, Krishna, Shankar, Budh, Gandhi, Malaviya, Meera, Ganga.

Seeded owner emails follow this format:

```text
valmiki.owner@munchies.local
```

All seeded owner passwords are:

```text
owner123
```

The seed also creates demo user and admin accounts:

```text
student@munchies.local / user123
admin@munchies.local / admin123
```

Room numbers are validated from `000` to `399`.

### Frontend

```bash
cd client
npm install
npm run dev
```

Optional frontend env:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Open `http://localhost:3000`.

## Main API Areas

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/store`
- `GET /api/store/hostels`
- `POST /api/store/create`
- `POST /api/store/item/create`
- `GET /api/cart`
- `POST /api/cart/add`
- `POST /api/booking/checkout`
- `GET /api/booking/my-bookings`
- `GET /api/booking/owner-bookings`
- `PUT /api/admin/users/:id/block`
- `PUT /api/admin/users/:id/role`
- `PUT /api/admin/users/:id/store-block/:storeId`
