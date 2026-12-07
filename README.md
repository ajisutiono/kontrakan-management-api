# Kontrakan Management API

![CI](https://github.com/ajisutiono/kontrakan-management-api/actions/workflows/ci.yml/badge.svg)

A REST API for managing rental properties (boarding houses / kost), built with **Clean Architecture** and strict **separation of concerns** — explicitly separating business logic, infrastructure, and HTTP layers.

> Built as a backend portfolio project, with a focus on scalable architecture, testability, and code quality.

**Live API:** https://kontrakan-management-api-production.up.railway.app

> Hosted on a free tier. The first request after a period of inactivity may be slow while the service wakes up.


---

## Architecture

Follows **Clean Architecture** with 4 layers:

```
src/
├── Domains/          # Entities + abstract interfaces (pure business rules)
├── Applications/     # Use Cases (orchestration logic)
├── Infrastructures/  # Database, repositories, security (implementation details)
└── Interfaces/       # HTTP handlers, controllers, routers
```

**Design decisions:**
- **Awilix** for Dependency Injection — enables easy testing and decoupling between layers
- **Repository pattern without ORM** — PostgreSQL queries written manually for full control
- **Authorization in Use Case, not middleware** — role and ownership rules live in the business layer; middleware only authenticates the JWT
- **Domain Errors + Translator** — entities throw coded errors (`REGISTER_ROOM.NOT_CONTAIN_NEEDED_PROPERTY`) that are translated to HTTP errors in one place
- **Identity always comes from the JWT** — `ownerId`, `tenantId`, and `role` are never read from the request body or query, so users cannot act on behalf of someone else
- **Atomic booking and cancellation** — creating a booking marks the room as `booked` in a single SQL statement (CTE), and cancelling frees the room the same way. Two tenants racing for the same room cannot both succeed
- **Partial unique index** — the database itself guarantees a room has at most one `active` booking, while any number of `cancelled` ones are kept as history

---

## Tech Stack

| Layer | Tech |
|---|---|
| Runtime | Node.js 18+ (ESM) |
| Framework | Express 5 |
| Database | PostgreSQL (raw queries, no ORM) |
| Migrations | node-pg-migrate |
| Auth | JWT (Access Token + Refresh Token) |
| DI Container | Awilix |
| Testing | Vitest + Supertest |

---

## Features

- [x] Authentication — Register, Login, Refresh Token, Logout
- [x] Room management — full CRUD with filtering, pagination, and role-based access
- [x] Owner dashboard — view own rooms (available + booked)
- [x] Booking management — tenants book rooms, tenants and owners can view and cancel bookings
- [ ] Tenant management
- [ ] Payment management

---

## API Endpoints

All endpoints except register and login require `Authorization: Bearer <access_token>`.

### Authentication

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/users` | Register a new user | — |
| POST | `/api/authentications` | Login | — |
| PUT | `/api/authentications` | Refresh access token | — |
| DELETE | `/api/authentications` | Logout | — |

### Rooms

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/rooms` | List available rooms (public marketplace) | All roles |
| GET | `/api/rooms/:id` | Get room detail | All roles |
| POST | `/api/rooms` | Add a new room | Owner |
| PUT | `/api/rooms/:id` | Update a room (partial update) | Owner of the room |
| DELETE | `/api/rooms/:id` | Delete a room | Owner of the room |

`GET /api/rooms` query params: `ownerId`, `minPrice`, `maxPrice`, `page`, `limit`. It always returns `available` rooms only; the status cannot be overridden by the client.

### Bookings

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/bookings` | Book a room | Tenant |
| PATCH | `/api/bookings/:id/cancel` | Cancel a booking | Tenant who made it, or owner of the room |

### Dashboard (current user)

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/me/rooms` | List all own rooms (available + booked) | Owner |
| GET | `/api/me/bookings` | Tenant: own bookings. Owner: bookings in own rooms | Tenant, Owner |

`GET /api/me/rooms` query params: `status`, `minPrice`, `maxPrice`, `page`, `limit`.
`GET /api/me/bookings` query params: `status` (`active` / `cancelled`), `roomId`, `page`, `limit`.

---

## Business Rules

**Booking**
- Only a **tenant** can create a booking. Owners manage availability through `PUT /api/rooms/:id`.
- A room can only be booked while it is `available`. Booking it sets the room to `booked`.
- `start_date` uses the `YYYY-MM-DD` format.

**Cancellation**
- A **tenant** can cancel only their own booking. An **owner** can cancel only bookings in their own rooms.
- A booking that is already `cancelled` cannot be cancelled again (`400`).
- Authorization is checked **before** the booking status, so someone without access cannot learn the status of another user's booking (`403`, never `400`).
- Cancelling sets the booking to `cancelled` and the room back to `available`, so the room can be booked again.

---

## Request & Response Examples

### POST /api/users
```bash
POST /api/users
Content-Type: application/json

{
  "name": "User Name",
  "email": "user@mail.com",
  "password": "Password1!",
  "role": "owner"
}
```
```json
{
  "status": "success",
  "data": {
    "registeredUser": {
      "id": "uuid",
      "name": "User Name",
      "role": "owner"
    }
  }
}
```

### GET /api/rooms
```bash
GET /api/rooms?minPrice=500000&maxPrice=1500000&page=1&limit=10
Authorization: Bearer <access_token>
```
```json
{
  "status": "success",
  "data": [
    {
      "id": "uuid",
      "room_number": "01",
      "type": "30/60",
      "price": 1000000,
      "facilities": ["AC", "private bathroom"],
      "status": "available",
      "owner_id": "uuid",
      "owner_name": "Budi Santoso",
      "owner_email": "budi@mail.com"
    }
  ],
  "meta": {
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 25,
      "totalPages": 3
    }
  }
}
```

### PUT /api/rooms/:id
Send only the fields you want to change.
```bash
PUT /api/rooms/uuid
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "price": 1500000,
  "facilities": ["AC", "private bathroom", "wifi"]
}
```
```json
{
  "status": "success",
  "data": {
    "id": "uuid",
    "owner_id": "uuid",
    "room_number": "01",
    "type": "30/60",
    "price": 1500000,
    "facilities": ["AC", "private bathroom", "wifi"],
    "status": "available",
    "updated_at": "2026-12-02T04:00:00.000Z"
  }
}
```

### POST /api/bookings
```bash
POST /api/bookings
Authorization: Bearer <tenant_access_token>
Content-Type: application/json

{
  "room_id": "uuid",
  "start_date": "2026-12-15"
}
```
```json
{
  "status": "success",
  "data": {
    "id": "uuid",
    "room_id": "uuid",
    "tenant_id": "uuid",
    "start_date": "2026-12-15",
    "status": "active"
  }
}
```

### GET /api/me/bookings
```bash
GET /api/me/bookings?status=active&page=1&limit=10
Authorization: Bearer <access_token>
```
```json
{
  "status": "success",
  "data": [
    {
      "id": "uuid",
      "start_date": "2026-12-15",
      "status": "active",
      "tenant_id": "uuid",
      "tenant_name": "Tenant Name",
      "room_id": "uuid",
      "room_number": "01",
      "type": "30/60",
      "price": 1000000
    }
  ],
  "meta": {
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 1,
      "totalPages": 1
    }
  }
}
```

### PATCH /api/bookings/:id/cancel
```bash
PATCH /api/bookings/uuid/cancel
Authorization: Bearer <access_token>
```
```json
{
  "status": "success",
  "data": {
    "id": "uuid",
    "room_id": "uuid",
    "tenant_id": "uuid",
    "start_date": "2026-12-15",
    "status": "cancelled"
  }
}
```

### Common error responses

| Status | When |
|---|---|
| `400` | Invalid payload, or the request breaks a business rule (room not available, booking already cancelled) |
| `401` | Missing or invalid access token |
| `403` | Role or ownership does not allow the action |
| `404` | Resource does not exist |

Error responses include a `message` field describing the problem.

---

## Testing

This project prioritizes test coverage and reliability. Coverage target: **100%**.

```bash
# Run all tests with a coverage report
npm test

# Watch mode
npm run test:watch
```

**Test types:**
- **Unit tests** — use cases, domain entities, and abstract repositories (with mocks)
- **Repository tests** — real SQL against a test PostgreSQL database
- **Integration tests** — HTTP endpoints with Supertest against a real database

**Integration test coverage includes:**
- Authentication (`401` for missing or invalid token)
- Authorization (role-based access and ownership checks, including that rejected requests leave the data untouched)
- Input validation (`400` for missing fields, wrong data types, invalid dates)
- Filtering (`ownerId`, `minPrice`, `maxPrice`, `status`, `roomId`, and combinations)
- Pagination (limit, page, metadata, no overlap between pages)
- Business rules (booking an unavailable room, cancelling twice, rebooking after cancellation)
- Edge cases (empty results, query parameters that try to override identity or status)

---

## Getting Started

### Prerequisites
- Node.js >= 18
- PostgreSQL

### Installation

```bash
git clone https://github.com/ajisutiono/kontrakan-management-api.git
cd kontrakan-management-api
npm install
cp .env.example .env   # fill in your DB configuration
npm run migrate up
npm run start:dev
```

### Environment Variables

```env
HOST=localhost
PORT=3000

PGHOST=localhost
PGPORT=5432
PGDATABASE=your_db
PGUSER=postgres
PGPASSWORD=yourpassword

ACCESS_TOKEN_KEY=your_access_token_secret
REFRESH_TOKEN_KEY=your_refresh_token_secret
ACCESS_TOKEN_AGE=1800
```

### Running tests

Tests use a separate database configured in `.test.env` (same variables as above, pointing to a test database). Create it, then run the migrations against it before running the tests:

```bash
npm run migrate:test -- up
npm test
```

---

## Roadmap

- API documentation (OpenAPI / Swagger UI)
- Tenant management
- Payment management