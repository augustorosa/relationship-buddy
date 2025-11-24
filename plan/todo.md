# Relationship Buddy - Development Todos

## Phase 1: Scaffold & MVP

### Infrastructure & Setup
- [ ] Initialize monorepo structure (apps/web, apps/api)
- [ ] Set up Docker Compose with all services (web, api, worker, postgres, redis)
- [ ] Create .env.example with all required environment variables
- [ ] Set up database migration tool (Prisma or TypeORM)
- [ ] Create initial database schema migration
- [ ] Configure TypeScript, ESLint, Prettier across workspace
- [ ] Set up testing framework (Jest for backend)

### Backend (NestJS)
- [ ] Initialize NestJS application structure
- [ ] Create Auth module with email/password + JWT
- [ ] Create Contacts module with CRUD endpoints
- [ ] Create Tags module with CRUD endpoints
- [ ] Create Touchpoints module with CRUD endpoints
- [ ] Create Cadence module with weekly selection logic
- [ ] Set up BullMQ for background jobs
- [ ] Create weekly cadence selection job
- [ ] Add CSV import endpoint for contacts
- [ ] Add database seed script for development

### Frontend (Next.js)
- [ ] Initialize Next.js application
- [ ] Set up authentication pages (login/signup)
- [ ] Create main dashboard layout
- [ ] Build contacts list view with pagination
- [ ] Build contact detail/edit form
- [ ] Build tags management UI
- [ ] Build weekly suggestions card/component
- [ ] Build touchpoint logging form
- [ ] Set up API client (React Query/SWR)
- [ ] Add CSV upload component for contacts

### Documentation
- [ ] Create README.md with setup instructions
- [ ] Document Docker workflow
- [ ] Document database migrations
- [ ] Document API endpoints

## Phase 2: Contacts+ Integration (Future)
- [ ] Implement Contacts+ OAuth flow
- [ ] Create Contacts+ API client wrapper
- [ ] Build sync worker for Contacts+ contacts
- [ ] Build sync worker for Contacts+ tags
- [ ] Handle token refresh logic
- [ ] Add sync status UI
- [ ] Implement conflict resolution for duplicates

## Phase 3: LinkedIn Integration (Future)
- [ ] Research LinkedIn API/export options
- [ ] Implement LinkedIn import flow
- [ ] Handle LinkedIn-specific data mapping

## Phase 4: Email Integration (Future)
- [ ] Research email provider APIs (Gmail, Outlook)
- [ ] Implement email contact sync
- [ ] Add email composition integration

## Phase 5: Advanced Features (Future)
- [ ] Email digest notifications
- [ ] Snooze functionality for cadence tasks
- [ ] Advanced filtering and search
- [ ] Analytics dashboard
- [ ] AI-powered outreach suggestions

