# Clean Sweep Backend Refactor

This project refactors the original monolithic Express backend into a layered architecture without changing the API contract or Prisma schema.

## Architecture

```text
HTTP request
    ↓
routes/         Maps HTTP methods and paths to controllers
    ↓
controllers/    Handles request parsing, validation, and HTTP responses
    ↓
services/       Owns business operations, data transformation, and Prisma access
    ↓
Prisma          Persists data in SQLite
```

The application entry point is intentionally limited to Express initialization, JSON middleware, route mounting, and server startup. Database access is isolated to `services/`, while route modules contain no business logic.

## Project structure

```text
.
├── app.js
├── controllers/
│   ├── postController.js
│   └── userController.js
├── routes/
│   ├── postRoutes.js
│   └── userRoutes.js
├── services/
│   ├── database.js
│   ├── postService.js
│   └── userService.js
└── prisma/
    ├── schema.prisma
    └── seed.js
```

## Run locally

```bash
npm install
npx prisma generate
npx prisma db push
npx prisma db seed
npm start
```

The server listens on `http://localhost:3000`.

## API endpoints

| Method | Path | Behavior |
|---|---|---|
| GET | `/users` | Returns active users with their posts and `fullName`. |
| GET | `/users/:id` | Returns one user with posts, or `404` when absent. |
| POST | `/users` | Creates a user, returning `201`, `400`, or `409` as before. |
| DELETE | `/users/:id` | Soft-deactivates a user. |
| GET | `/posts` | Returns published posts with authors, newest first. |
| GET | `/posts/:id` | Returns one post with its author, or `404` when absent. |
| POST | `/posts` | Creates an unpublished post after validating its author. |
| PATCH | `/posts/:id/publish` | Publishes a post. |

A ready-to-import Postman collection is included at `postman/clean-sweep.postman_collection.json`.

## Verification

The refactor was verified against a clean seeded database using the same requests and order as the baseline implementation. All endpoint status codes matched, and all JSON payloads were equivalent; only SQLite-generated `createdAt` timestamps differed between independent runs.

Static checks also confirmed that there are no `prisma.*` calls in `app.js`, `routes/`, or `controllers/`. All Prisma operations are located in `services/`.
