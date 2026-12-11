# Personal Finance Management API

A RESTful API for managing personal finances, built with Node.js, Express.js, Prisma ORM, and PostgreSQL. This project provides features for recording income and expenses, managing transaction categories, and generating financial reports.

## Features

- **Authentication**
  - User registration and login.
  - Password hashing using bcrypt.
  - JWT-based authentication.
  - Protected API endpoints.

- **Category Management**
  - Create, retrieve, update, and delete transaction categories.
  - Separate income and expense categories.
  - Default categories automatically created during registration.
  - Prevent deletion of categories that are already used by transactions.

- **Transaction Management**
  - Record income and expenses.
  - Retrieve transactions with pagination.
  - Update and delete transactions.
  - Filter transactions by type, category, and date range.
  - Search transactions by description.
  - Each user can only access their own transactions.

- **Financial Reports**
  - Calculate total income.
  - Calculate total expenses.
  - Calculate net balance.
  - Display transaction counts.
  - Summarize transactions by category.
  - Filter reports by month, year, or custom date range.

- **Security and Validation**
  - JWT authentication middleware.
  - Input validation using Zod.
  - Password hashing using bcrypt.
  - User data isolation.
  - Centralized error handling through Global Error Handler.

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| PostgreSQL | Relational database |
| Prisma ORM | Database access and management |
| JSON Web Token (JWT) | Authentication |
| bcrypt | Password hashing |
| Zod | Input validation |
| dotenv | Environment variable management |

## Project Structure

```text
pencatatan-keuangan-api/
├── generated/
│   └── prisma/
├── prisma/
│   ├── migrations/
│   └── schema.prisma
├── src/
│   ├── config/
│   │   └── prisma.js
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── category.controller.js
│   │   ├── transaction.controller.js
│   │   └── report.controller.js
│   ├── middlewares/
│   │   ├── auth.middleware.js
│   │   └── error.middleware.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── category.routes.js
│   │   ├── transaction.routes.js
│   │   └── report.routes.js
│   ├── services/
│   │   ├── auth.service.js
│   │   ├── category.service.js
│   │   ├── transaction.service.js
│   │   └── report.service.js
│   ├── validators/
│   │   ├── auth.validator.js
│   │   ├── category.validator.js
│   │   ├── transaction.validator.js
│   │   └── report.validator.js
│   └── app.js
├── .env.example
├── .gitignore
├── package.json
├── prisma.config.ts
└── server.js
```

## Database Design

The application uses three main entities:

### 1. Users

Stores registered user information, including name, email, and hashed password.

### 2. Categories

Stores transaction categories belonging to individual users. Each category has a type:

- `INCOME`
- `EXPENSE`

### 3. Transactions

Stores income and expense records, including amount, category, transaction date, and optional description.

Transaction type is determined by the associated category.

## Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- PostgreSQL

### 1. Clone the repository

```bash
git clone https://github.com/sesaputra/pencatatan-keuangan-API.git
```

### 2. Navigate to the project directory

```bash
cd pencatatan-keuangan-API
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root directory.

```env
PORT=3000

DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/pencatatan_keuangan"

JWT_SECRET=your_jwt_secret
```

Replace the database credentials and JWT secret with your own configuration.

### 5. Generate Prisma Client

```bash
npx prisma generate
```

### 6. Run database migrations

```bash
npx prisma migrate dev
```

### 7. Start the server

```bash
node server.js
```

The API will be available at:

```text
http://localhost:3000
```

## API Endpoints

Base URL:

```text
http://localhost:3000
```

### Authentication

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | No |
| POST | `/api/auth/login` | Login user | No |

### Categories

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/categories` | Retrieve all categories |
| POST | `/api/categories` | Create a new category |
| PUT | `/api/categories/:id` | Update a category |
| DELETE | `/api/categories/:id` | Delete a category |

All category endpoints require authentication.

### Transactions

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/transactions` | Retrieve transactions |
| POST | `/api/transactions` | Create a transaction |
| PUT | `/api/transactions/:id` | Update a transaction |
| DELETE | `/api/transactions/:id` | Delete a transaction |

All transaction endpoints require authentication.

### Financial Reports

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/reports` | Retrieve financial reports |

All report endpoints require authentication.

Supported report filters:

- `month`: Month number (1–12).
- `year`: Report year.
- `startDate`: Custom start date (`YYYY-MM-DD`).
- `endDate`: Custom end date (`YYYY-MM-DD`).

Example:

```text
GET /api/reports?month=12&year=2026
```

Or:

```text
GET /api/reports?startDate=2026-12-01&endDate=2026-12-31
```

### Authentication Header

Protected endpoints require a JWT token.

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## Error Handling

The application implements a centralized error-handling mechanism using Express middleware.

It handles:

- Validation errors.
- Authentication errors.
- Resource not found errors.
- Duplicate resource errors.
- Unexpected server errors.

This approach provides consistent API error responses and keeps error-handling logic separate from controllers.

## License

This project was developed as a personal learning and portfolio project.
