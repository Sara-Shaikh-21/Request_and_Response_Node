# Bus Booking App with Sequelize Associations

## Foreign Keys and Associations

A **foreign key** is a column in one table that references the primary key of another table. It enforces referential integrity so a booking cannot point to a nonexistent user or bus, and lets Sequelize join related records efficiently.

- `Bookings.userId` → `Users.id`
- `Bookings.busId` → `Buses.id`

One-to-Many associations defined in `models/associations.js`:
- `User.hasMany(Booking)` / `Booking.belongsTo(User)` — a user can make multiple bookings.
- `Bus.hasMany(Booking)` / `Booking.belongsTo(Bus)` — a bus can have multiple bookings.

## Setup

1. Create the database with `create_database.sql` (`CREATE DATABASE IF NOT EXISTS bus_booking_associations_db;`).
2. Copy `.env.example` to `.env` and set your MySQL credentials.
3. `npm install`
4. Optional: `npm run seed` recreates tables and inserts sample users, buses, and bookings with `userId`/`busId`.
5. `npm start` runs on `http://localhost:3000`.

## API Endpoints (Postman)

- `POST /users` — `{ "name": "John Doe", "email": "john@example.com" }`
- `POST /buses` — `{ "busNumber": "MH12AB1234", "totalSeats": 40, "availableSeats": 30 }`
- `POST /bookings` — `{ "userId": 1, "busId": 1, "seatNumber": 10 }`
- `GET /users`, `GET /buses`, `GET /bookings` (with included user/bus details)
- `GET /buses/available/:seats`
- `GET /users/:id/bookings` — bookings for a user with `bus: { busNumber }`
- `GET /buses/:id/bookings` — bookings for a bus with `user: { name, email }`
