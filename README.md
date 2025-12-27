# Project 

A production-ready Node.js backend template with TypeScript, Express, TypeORM, and PostgreSQL.

## Tech Stack
- Node.js & TypeScript
- Express
- PostgreSQL
- TypeORM
- Docker & Docker Compose

## Project Structure

```
├── src/
│   ├── app.ts                    # Application entry point
│   ├── data-source.ts            # TypeORM data source configuration
│   ├── routes.ts                 # API route definitions
│   ├── swagger.ts                # Swagger configuration
│   ├── controllers/              # HTTP request handlers
│   ├── domain/                   # Business logic and domain models
│   ├── entities/                 # TypeORM entity definitions
│   ├── repositories/             # Data access layer
│   └── services/                 # Business logic layer
├── docker-compose.yml            # Docker services configuration
├── Dockerfile                    # Container image definition
├── package.json                  # Dependencies and scripts
└── tsconfig.json                 # TypeScript configuration
```

## Setup

### Prerequisites
- Node.js 20+
- PostgreSQL 15+ (or use Docker)

### Installation

1. **Clone and Install**
   ```bash
   npm install
   ```

2. **Configure Environment**
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials
   ```

3. **Database Setup**
   - Option A: Use Docker Compose
     ```bash
     docker-compose up -d db
     ```
   - Option B: Use local PostgreSQL and create database manually

4. **Run Development Server**
   ```bash
   npm run dev
   ```

5. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

## Using Docker

### Run entire stack
```bash
docker-compose up -d
```

### View logs
```bash
docker-compose logs -f app
```

### Stop services
```bash
docker-compose down
```

## API Documentation

Once running, access Swagger documentation at:
```
http://localhost:3000/api-docs
```

## Development Guidelines

### Architecture Layers

1. **Controllers**: Handle HTTP requests/responses, validation
2. **Services**: Business logic, orchestration
3. **Repositories**: Database operations
4. **Entities**: Database models (TypeORM)
5. **Domain**: Pure business logic, strategy patterns


## Scripts

- `npm run dev` - Start development server with ts-node
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run production build
- `npm run typeorm` - TypeORM CLI commands

## Environment Variables

See `.env.example` for all available configuration options.

# Seed data
npx ts-node scripts/seed.ts