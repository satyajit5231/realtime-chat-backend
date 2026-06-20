# Real-Time Chat Application (Backend)

A scalable real-time backend using Node.js, Express.js, Socket.IO, PostgreSQL, and JWT authentication.

## Features
- WebSocket real-time messaging with Socket.IO (multi-room)
- JWT authentication for REST API and Socket connections
- Rate limiting — 100 requests / 15 min per IP
- PostgreSQL message persistence with B-tree indexing
- Role-based middleware pipeline with global error handling
- 90%+ test coverage with Jest + Supertest
- Docker support + GitHub Actions CI/CD
- AWS EC2 deployment ready

## Tech Stack
Node.js 18 | Express.js | Socket.IO | PostgreSQL | JWT | Docker | GitHub Actions

## Project Structure
```
src/
├── config/         # DB connection, logger
├── controllers/    # Route handlers
├── middleware/     # Auth, validation, error handler
├── models/         # Sequelize models (User, Room, Message)
├── routes/         # Express routes
├── services/       # Business logic
└── socket/         # Socket.IO chat handler
tests/              # Jest + Supertest tests
```

## Quick Start

### 1. Clone and install
```bash
git clone https://github.com/satyajit5231/chat-app.git
cd chat-app
npm install
```

### 2. Setup environment
```bash
cp .env.example .env
# Edit .env with your PostgreSQL credentials and JWT secret
```

### 3. Create PostgreSQL database
```sql
CREATE DATABASE chatapp;
```

### 4. Run
```bash
npm run dev       # Development
npm start         # Production
npm test          # Run tests
```

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login, get token |
| GET | /api/auth/me | Get current user |

### Rooms
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/rooms | List all rooms |
| GET | /api/rooms/:id | Get room by ID |
| POST | /api/rooms | Create room |

### Messages
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/messages/room/:roomId | Get message history |

## Socket Events

| Event (client emits) | Payload | Description |
|----------------------|---------|-------------|
| join_room | roomId | Join a chat room |
| leave_room | roomId | Leave a room |
| send_message | { roomId, content } | Send a message |
| typing | roomId | Typing indicator |
| stop_typing | roomId | Stop typing |

| Event (server emits) | Description |
|----------------------|-------------|
| message_history | Last 50 messages on join |
| receive_message | New message broadcast |
| user_joined | User joined notification |
| user_left | User left notification |
| user_typing | Typing indicator |

## AWS EC2 Deployment
See GitHub Actions workflow — auto-deploys to EC2 on push to main using PM2.
