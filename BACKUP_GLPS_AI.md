# GLPS AI - Complete Backup & Deployment Guide

## Overview

**Project Name:** Glps AI - Telegram Partner Program Agency Bot  
**Version:** Production  
**Last Updated:** January 23, 2026

This document contains everything needed to rebuild, host, and relaunch the Glps AI bot on any platform.

---

## Table of Contents

1. [Project Structure](#project-structure)
2. [Environment Variables](#environment-variables)
3. [Database Schema](#database-schema)
4. [Installation Guide](#installation-guide)
5. [Deployment Options](#deployment-options)
6. [Core Files Reference](#core-files-reference)

---

## Project Structure

```
glps-ai/
├── client/                     # React Frontend (Web Dashboard)
│   ├── src/
│   │   ├── components/
│   │   │   └── ui/            # Shadcn UI components
│   │   ├── hooks/
│   │   │   └── use-toast.ts
│   │   ├── lib/
│   │   │   ├── queryClient.ts
│   │   │   └── utils.ts
│   │   ├── pages/
│   │   │   ├── dashboard.tsx   # Admin web dashboard
│   │   │   ├── mini-app.tsx    # Telegram Mini App
│   │   │   └── not-found.tsx
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   └── index.html
├── server/
│   ├── bot/
│   │   ├── index.ts           # Main bot logic & handlers
│   │   ├── messages.ts        # Telegram message templates
│   │   └── keyboards.ts       # Inline keyboard configurations
│   ├── storage.ts             # Database operations (IStorage interface)
│   ├── routes.ts              # API endpoints for dashboard
│   ├── scheduler.ts           # Automated reports scheduler
│   ├── vite.ts                # Vite server configuration
│   └── index.ts               # Express server entry point
├── shared/
│   └── schema.ts              # Drizzle ORM schema & types
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.ts
├── drizzle.config.ts
├── components.json
└── replit.md
```

---

## Environment Variables

Create a `.env` file with the following variables:

```env
# Required - Telegram Bot
TELEGRAM_BOT_TOKEN=your_telegram_bot_token_here

# Required - Admin Configuration
ADMIN_TELEGRAM_ID=your_admin_telegram_id_here

# Required - Database (PostgreSQL)
DATABASE_URL=postgresql://user:password@host:port/database

# Required - Session
SESSION_SECRET=your_random_session_secret_here

# Optional - SendGrid Email (for OTP)
SENDGRID_API_KEY=your_sendgrid_api_key_here

# Optional - App URL for Mini App
REPLIT_DEV_DOMAIN=your_domain_here
APP_URL=https://your-app-url.com
```

### How to Get Environment Variables:

1. **TELEGRAM_BOT_TOKEN**: Create a bot via @BotFather on Telegram
2. **ADMIN_TELEGRAM_ID**: Use @userinfobot to get your Telegram user ID
3. **DATABASE_URL**: Set up PostgreSQL (Neon, Supabase, Railway, local, etc.)
4. **SENDGRID_API_KEY**: Sign up at sendgrid.com for email OTP delivery

---

## Database Schema

### Tables Overview

| Table | Purpose |
|-------|---------|
| `telegram_users` | User profiles, verification, admin status |
| `access_keys` | Generated keys for new user verification |
| `platforms` | Trading platforms with commission details |
| `program_requests` | User requests for referral links |
| `referrals` | Tracked referrals per user/platform |
| `commissions` | Commission records with amounts |
| `withdrawals` | Withdrawal requests with payment details |
| `activity_logs` | All user/admin actions for auditing |
| `broadcasts` | Broadcast message history |
| `manual_leaderboard_entries` | Admin-created leaderboard entries |
| `gift_codes` | Admin-created gift codes |
| `gift_code_redemptions` | Tracks code redemptions |
| `user_balances` | Separate balance tracking |
| `deposit_verifications` | Deposit verification requests |
| `support_tickets` | Support ticket system |
| `ticket_messages` | Ticket conversation messages |

### Initialize Database

```bash
npm run db:push
```

---

## Installation Guide

### Prerequisites

- Node.js 18+ or 20+
- PostgreSQL database
- npm or yarn

### Step-by-Step Installation

```bash
# 1. Clone or extract the project
cd glps-ai

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Edit .env with your values

# 4. Push database schema
npm run db:push

# 5. Start development server
npm run dev

# 6. For production build
npm run build
npm start
```

---

## Deployment Options

### Option 1: Replit

1. Import project to Replit
2. Add secrets in the Secrets tab
3. Run `npm run dev`
4. Deploy via "Deploy" button

### Option 2: Railway

```bash
# railway.json
{
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "npm start",
    "restartPolicyType": "ON_FAILURE"
  }
}
```

1. Connect GitHub repo
2. Add environment variables
3. Deploy

### Option 3: Docker

```dockerfile
# Dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 5000

CMD ["npm", "start"]
```

```yaml
# docker-compose.yml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "5000:5000"
    environment:
      - DATABASE_URL=${DATABASE_URL}
      - TELEGRAM_BOT_TOKEN=${TELEGRAM_BOT_TOKEN}
      - ADMIN_TELEGRAM_ID=${ADMIN_TELEGRAM_ID}
      - SESSION_SECRET=${SESSION_SECRET}
    depends_on:
      - db
  
  db:
    image: postgres:15
    environment:
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=password
      - POSTGRES_DB=glpsai
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

### Option 4: VPS (Ubuntu/Debian)

```bash
# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# Clone project
git clone your-repo-url glps-ai
cd glps-ai

# Install dependencies
npm install

# Set up PM2 for process management
npm install -g pm2

# Start with PM2
pm2 start npm --name "glps-ai" -- start
pm2 save
pm2 startup
```

### Option 5: Vercel + External DB

1. Connect GitHub repo to Vercel
2. Add environment variables
3. Use external PostgreSQL (Neon, Supabase)
4. Deploy

---

## Core Files Reference

### package.json

```json
{
  "name": "glps-ai",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "NODE_ENV=development tsx server/index.ts",
    "build": "vite build",
    "start": "NODE_ENV=production node dist/server/index.js",
    "db:push": "drizzle-kit push",
    "db:studio": "drizzle-kit studio"
  },
  "dependencies": {
    "@hookform/resolvers": "^3.9.1",
    "@neondatabase/serverless": "^0.10.4",
    "@radix-ui/react-accordion": "^1.2.2",
    "@radix-ui/react-avatar": "^1.1.2",
    "@radix-ui/react-checkbox": "^1.1.3",
    "@radix-ui/react-dialog": "^1.1.4",
    "@radix-ui/react-dropdown-menu": "^2.1.4",
    "@radix-ui/react-label": "^2.1.1",
    "@radix-ui/react-popover": "^1.1.4",
    "@radix-ui/react-scroll-area": "^1.2.2",
    "@radix-ui/react-select": "^2.1.4",
    "@radix-ui/react-separator": "^1.1.1",
    "@radix-ui/react-slot": "^1.1.1",
    "@radix-ui/react-switch": "^1.1.2",
    "@radix-ui/react-tabs": "^1.1.2",
    "@radix-ui/react-toast": "^1.2.4",
    "@radix-ui/react-tooltip": "^1.1.6",
    "@sendgrid/mail": "^8.1.4",
    "@tanstack/react-query": "^5.60.5",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "drizzle-orm": "^0.39.1",
    "drizzle-zod": "^0.7.0",
    "express": "^4.21.2",
    "express-session": "^1.18.1",
    "lucide-react": "^0.460.0",
    "memorystore": "^1.6.7",
    "node-telegram-bot-api": "^0.66.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-hook-form": "^7.54.0",
    "recharts": "^2.15.0",
    "tailwind-merge": "^2.5.5",
    "tailwindcss-animate": "^1.0.7",
    "wouter": "^3.3.5",
    "ws": "^8.18.0",
    "zod": "^3.23.8"
  },
  "devDependencies": {
    "@types/express": "^5.0.0",
    "@types/express-session": "^1.18.1",
    "@types/node": "^22.10.1",
    "@types/node-telegram-bot-api": "^0.64.7",
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "@types/ws": "^8.5.13",
    "@vitejs/plugin-react": "^4.3.4",
    "autoprefixer": "^10.4.20",
    "drizzle-kit": "^0.30.1",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.15",
    "tsx": "^4.19.2",
    "typescript": "^5.6.3",
    "vite": "^5.4.11"
  }
}
```

---

## Bot Features Summary

### User Features
- Access key verification system
- Account creation with email OTP
- Platform browsing by category (Forex, Binary, Crypto)
- Program request submission
- Referral link management with display
- Commission tracking
- Withdrawal requests with PIN security
- Leaderboard
- Gift code redemption
- Deposit verification
- Support ticket system with photo attachments
- Telegram Mini App for quick stats
- Weekly performance reports

### Admin Features
- Global statistics view
- User management (list, view, ban/unban)
- Platform CRUD operations (Broker Hub)
- Access key generation
- Program request approval/decline
- Broadcast messages
- Activity log monitoring
- Withdrawal approval/decline
- Leaderboard management
- User balance management
- Gift code manager
- Deposit verification system
- Support ticket management
- Daily admin summary reports
- Platform analytics display

---

## Bot Commands

- `/start` - Start bot, shows access key prompt or dashboard
- `/admin` - Admin panel (admin only)

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/stats` | Global statistics |
| GET | `/api/users` | All users |
| GET | `/api/platforms` | All platforms |
| GET | `/api/requests` | Program requests |
| GET | `/api/access-keys` | Access keys |
| GET | `/api/activity-logs` | Activity logs |
| GET | `/api/withdrawals` | Withdrawals |
| GET | `/api/mini-app/stats` | Mini app user stats |

---

## Backup Checklist

Before migrating, ensure you have:

- [ ] All source code files
- [ ] `.env` file with all environment variables
- [ ] Database backup (pg_dump)
- [ ] package.json and package-lock.json
- [ ] This documentation file

### Database Backup Command

```bash
# Export database
pg_dump -h host -U user -d database > backup.sql

# Import database
psql -h host -U user -d database < backup.sql
```

---

## Support & Troubleshooting

### Common Issues

1. **Bot not responding**: Check TELEGRAM_BOT_TOKEN
2. **Database connection failed**: Verify DATABASE_URL format
3. **OTP not sending**: Check SENDGRID_API_KEY or use fallback (shows in bot message)
4. **Port in use**: Change port or kill existing process

### Logs

```bash
# View PM2 logs
pm2 logs glps-ai

# Docker logs
docker logs container_name
```

---

## License

This project is proprietary. All rights reserved.

---

**Backup Generated:** January 23, 2026  
**Platform:** Glps AI Telegram Bot
