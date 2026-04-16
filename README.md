# QuizSync Backend

QuizSync Backend is an Express + TypeScript API for the QuizSync project. It uses Prisma for database access, Zod for request validation, bcryptjs for password hashing, and a layered architecture with controllers, services, and repositories.

## What This Project Does

- Provides an API health check.
- Handles user registration.
- Hashes passwords before storing them.
- Seeds a default admin user.
- Uses a reusable response helper for consistent API responses.

## Tech Stack

- Node.js
- Express
- TypeScript
- Prisma
- PostgreSQL
- Zod
- bcryptjs

## Project Structure

```text
app/
	config/        Environment and Prisma setup
	constants/     Shared constants such as roles
	controller/    HTTP controllers
	errors/        Custom application errors
	libs/          Utility libraries such as bcrypt helpers
	middleware/    Express middleware
	repositories/  Database access layer
	router/        Route definitions
	schemas/       Zod request schemas
	services/      Business logic layer
	utils/         Shared helpers such as API responses
prisma/
	schema.prisma  Prisma schema
	migrations/    Database migrations
	seed.ts        Admin seed script
generated/
	prisma/        Generated Prisma client
```

## Architecture

The project follows a layered approach:

1. Router: receives the request and forwards it to the controller.
2. Controller: handles HTTP concerns and response formatting.
3. Service: contains business logic.
4. Repository: handles Prisma/database access.
5. Utilities: shared helpers like encryption and response formatting.

## Available Scripts

```bash
npm run dev
npm run start:ts
npm run build
npm start
npm run db:seed
npm run clean
```

### Script Details

- `npm run dev` starts the app in watch mode.
- `npm run start:ts` runs the app directly with `tsx`.
- `npm run build` compiles the TypeScript project.
- `npm start` runs the compiled app from `dist`.
- `npm run db:seed` seeds the default admin user.
- `npm run clean` removes the `dist` folder.

## Environment Variables

Create a `.env` file in the project root and set at least:

```env
DATABASE_URL="your_postgres_connection_string"
```

The app also loads environment variables through `app/config/env.ts`.

## Database Setup

1. Make sure PostgreSQL is running.
2. Set `DATABASE_URL` in `.env`.
3. Run the Prisma migrations.
4. Seed the admin user.

Example:

```bash
npx prisma migrate dev
npm run db:seed
```

## Seeded Admin User

The seed script creates or updates this admin account:

- Name: Admin
- Email: Admin@gmail.com
- Password: Admin@123

## API Endpoints

### Health Check

```http
GET /api/health
```

Returns a standard success response.

### Register User

```http
POST /api/auth/register
```

Request body example:

```json
{
	"email": "user@example.com",
	"password": "secret123",
	"firstName": "John",
	"lastName": "Doe",
	"role": "STUDENT"
}
```

Validation rules:

- `email` must be a valid email.
- `password` must be at least 6 characters.
- `firstName` is required.
- `lastName` is optional.
- `role` must be one of `ADMIN`, `TEACHER`, or `STUDENT`.

## Response Format

The project uses shared helpers in `app/utils/response.ts`.

Success response:

```json
{
	"success": true,
	"message": "...",
	"data": {},
	"timestamp": "2026-04-16T00:00:00.000Z"
}
```

Error response:

```json
{
	"success": false,
	"message": "...",
	"errors": {},
	"timestamp": "2026-04-16T00:00:00.000Z"
}
```

## Notes

- Prisma uses the generated client in `generated/prisma`.
- The project is structured for incremental growth, so new features should follow the same router -> controller -> service -> repository flow.
- The admin seed script is idempotent, so running it multiple times updates the same admin record.
