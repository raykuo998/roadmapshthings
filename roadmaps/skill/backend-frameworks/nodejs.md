# Node.js Roadmap

> Node.js 後端開發技能學習路線圖

---

## Basic (基礎)

### Node.js Fundamentals
- What is Node.js & How it Works
- Event Loop & Non-Blocking I/O
- Node.js vs Browser JavaScript
- Running Node.js Scripts
- REPL (Read-Eval-Print Loop)

### Modules & Package Management
- CommonJS (require/module.exports)
- ES Modules (import/export)
- npm Basics (install, scripts, versioning)
- package.json & package-lock.json
- Creating & Publishing Packages

### Core Modules
- fs (File System)
- path
- http / https
- events (EventEmitter)
- os & process
- stream & buffer

### Asynchronous JavaScript in Node
- Callbacks & Callback Hell
- Promises
- Async/Await
- Error Handling Patterns

---

## Intermediate (進階)

### Express.js
- Routing & Route Parameters
- Middleware (Built-in, Third-party, Custom)
- Request & Response Objects
- Error Handling Middleware
- Static File Serving
- Template Engines (EJS, Pug)

### REST API Development
- CRUD Operations
- HTTP Methods & Status Codes
- Request Validation (Joi, Zod)
- API Versioning
- Pagination & Filtering
- File Uploads (Multer)

### Database Integration
- PostgreSQL with pg / Knex.js
- MongoDB with Mongoose
- Prisma ORM
- Sequelize ORM
- Database Migrations
- Connection Pooling

### Authentication & Authorization
- Session-based Auth (express-session)
- JWT Authentication (jsonwebtoken)
- Passport.js Strategies
- OAuth 2.0 Integration
- Role-Based Access Control
- Password Hashing (bcrypt)

### Testing
- Jest / Vitest
- Supertest (API Testing)
- Mocking & Stubbing
- Integration Testing
- Code Coverage

### Error Handling & Logging
- Centralized Error Handling
- Custom Error Classes
- Winston / Pino Logger
- Morgan (HTTP Logging)
- Debug Module

---

## Advanced (高級)

### Advanced Frameworks
- Fastify (High Performance)
- NestJS (Enterprise, TypeScript-first)
- Hono (Lightweight, Edge)
- Koa.js

### Real-Time Communication
- WebSockets (ws library)
- Socket.io
- Server-Sent Events (SSE)
- Long Polling

### Task Queues & Background Jobs
- Bull / BullMQ (Redis-based)
- Agenda.js
- Node-cron (Scheduling)
- Worker Threads

### Performance & Scaling
- Cluster Module
- PM2 Process Manager
- Memory Leak Detection
- Profiling & Benchmarking
- Caching with Redis
- Rate Limiting

### Security
- Helmet.js (HTTP Headers)
- CORS Configuration
- Input Sanitization
- SQL Injection Prevention
- XSS & CSRF Protection
- Rate Limiting (express-rate-limit)

### Deployment & DevOps
- Docker & Docker Compose
- CI/CD Pipelines
- AWS Lambda / Serverless
- Vercel / Railway / Fly.io
- Environment Configuration
- Health Checks & Graceful Shutdown
