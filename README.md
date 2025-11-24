# Relationship Buddy

A tool to help maintain relationships by scheduling outreach to your network. Import contacts from LinkedIn, Contacts+, and email platforms, tag them, and get weekly suggestions for who to call or email.

## Features

- **Contact Management**: Import and manage contacts from multiple sources
- **Tagging System**: Organize contacts with custom tags
- **Weekly Cadence**: Automatically suggests 2 contacts to call and 2 to email each week
- **Touchpoint Tracking**: Log calls, emails, and meetings
- **CSV Import**: Import contacts from CSV files
- **Docker Support**: Run everything locally in containers

## Tech Stack

- **Backend**: NestJS (TypeScript), Prisma, PostgreSQL, BullMQ, Redis
- **Frontend**: Next.js 14, React Query, Tailwind CSS
- **Infrastructure**: Docker Compose

## Getting Started

### Prerequisites

- Node.js 18+
- Docker and Docker Compose
- Git

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd relationship-buddy
   ```

2. **Copy environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and update any values as needed.

3. **Start Docker services**
   ```bash
   npm run docker:up
   ```
   This starts PostgreSQL and Redis containers.

4. **Install dependencies**
   ```bash
   npm install
   ```

5. **Set up the database**
   ```bash
   cd apps/api
   npx prisma generate
   npx prisma migrate dev --name init
   npx prisma db seed
   ```

6. **Start the development servers**
   ```bash
   # From root directory
   npm run dev
   ```

   Or start individually:
   ```bash
   # Terminal 1 - API
   cd apps/api
   npm run start:dev

   # Terminal 2 - Web
   cd apps/web
   npm run dev

   # Terminal 3 - Worker (optional for background jobs)
   cd apps/api
   npm run start:worker
   ```

7. **Access the application**
   - Web: http://localhost:3000
   - API: http://localhost:3001
   - Demo credentials: `demo@example.com` / `demo123`

## Project Structure

```
relationship-buddy/
├── apps/
│   ├── api/          # NestJS backend
│   └── web/          # Next.js frontend
├── plan/
│   └── todo.md       # Development todos
├── docs/             # Documentation (to be added)
├── docker-compose.yml
└── package.json      # Root workspace config
```

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login

### Contacts
- `GET /contacts` - List contacts (paginated)
- `POST /contacts` - Create contact
- `GET /contacts/:id` - Get contact details
- `PATCH /contacts/:id` - Update contact
- `DELETE /contacts/:id` - Delete contact

### Tags
- `GET /tags` - List tags
- `POST /tags` - Create tag
- `DELETE /tags/:id` - Delete tag
- `POST /tags/:tagId/contacts/:contactId` - Add tag to contact
- `DELETE /tags/:tagId/contacts/:contactId` - Remove tag from contact

### Touchpoints
- `GET /touchpoints` - List touchpoints
- `POST /touchpoints` - Create touchpoint
- `GET /touchpoints/:id` - Get touchpoint

### Cadence
- `POST /cadence/generate` - Generate weekly tasks
- `GET /cadence/tasks` - Get weekly tasks
- `POST /cadence/tasks/:id/complete` - Complete task
- `POST /cadence/tasks/:id/snooze` - Snooze task

### Sync
- `POST /sync/csv` - Import contacts from CSV

## Database Migrations

```bash
cd apps/api
npx prisma migrate dev --name <migration-name>
npx prisma generate
```

## Docker Commands

```bash
# Start all services
npm run docker:up

# Stop all services
npm run docker:down

# View logs
npm run docker:logs

# Or use docker-compose directly
docker-compose up -d
docker-compose logs -f
docker-compose down
```

## Development

### Running Tests
```bash
cd apps/api
npm test
```

### Linting
```bash
npm run lint
```

### Database Studio
```bash
cd apps/api
npx prisma studio
```

## Roadmap

See `plan/todo.md` for current development todos.

- [x] Phase 1: MVP with CSV import and basic cadence
- [ ] Phase 2: Contacts+ integration
- [ ] Phase 3: LinkedIn integration
- [ ] Phase 4: Email provider integration
- [ ] Phase 5: Advanced features (analytics, AI suggestions)

## License

MIT

