# Telegram Partner Program Agency Bot

## Overview

This project develops a comprehensive Telegram bot and a complementary web dashboard to manage a partner program for trading platforms (Forex, Binary, Crypto). It aims to provide a robust system for user engagement, commission tracking, and administrative oversight, facilitating growth and efficient operation of an agency-model partner program. The system is designed for high scalability and real-time data management.

**Key Capabilities:**
- Automated user onboarding and verification.
- Comprehensive platform and program management.
- Real-time commission tracking and withdrawal processing.
- Advanced administrative controls for user, platform, and earnings management.
- Integrated support system and analytics.

## User Preferences

- NEVER change the main dashboard button layout without explicit user permission and confirmation
- The current button layout is: Dashboard | Brokers | Account | Referrals | Commission | Withdrawal | Leaderboard | Refresh | Support
- Any new features should be added to existing button handlers, not by changing the button layout

## System Architecture

The system comprises a Telegram Bot for user and admin interactions, a React-based Web Dashboard for real-time monitoring, and a PostgreSQL database for data persistence.

**UI/UX Decisions:**
- **Telegram Bot:** Employs button-first navigation using inline keyboards, professional messaging with Telegram markdown, and an agency-level tone. The dashboard includes a random pixel art image as a caption.
- **Web Dashboard (Admin):** Utilizes Shadcn UI components for a modern and responsive interface.
- **Telegram Mini App:** Mobile-optimized interface for quick stats, matching Telegram's native design with automatic theme adaptation.

**Technical Implementations:**
- **Bot Logic:** Managed in `server/bot/index.ts` with message templates and keyboard configurations separated. User states are tracked in the database for multi-step flows.
- **Backend:** Node.js with Express.js (`server/index.ts`) handles API endpoints for the dashboard.
- **Frontend:** React application (`client/`) provides the web-based admin dashboard.
- **Database ORM:** Drizzle ORM is used for defining the database schema and interacting with PostgreSQL.
- **Security:** Access key verification, email OTP for account creation, and a 6-digit PIN for withdrawal security are implemented. Unverified users are blocked from protected routes.
- **Automated Tasks:** A scheduler module handles automated weekly user reports and daily admin summaries.
- **Commission Calculation:** Automated calculation of commissions based on platform rates upon deposit verification.

**Feature Specifications:**

**User Features:**
- Account creation with email/OTP verification.
- Platform browsing by category, program request submission, referral link management.
- Commission and withdrawal tracking, gift code redemption, leaderboard.
- Multi-step withdrawal process with payment method selection and validation.
- Support ticket system with categories, live chat/FAQ, and ticket management.
- "Quick Stats" Telegram Mini App for real-time performance overview.
- Weekly user reports and withdrawal PIN security.
- Deposit verification system with platform selection.

**Admin Features:**
- Global statistics, user management (ban/unban), platform CRUD.
- Access key generation, program request approval, broadcast messages.
- Activity log monitoring, withdrawal approval, registration/earnings overview.
- Leaderboard management (hide/show users, freeze/unfreeze earnings), manual leaderboard rank control.
- User balance management, gift code manager (create/view/enable/disable).
- Deposit verification approval/rejection with balance updates.
- Support ticket management (view, reply, status updates).
- Daily admin summary reports.
- Comprehensive Broker Hub for detailed platform control (status, earnings potential, commission type, etc.).

**Core Architectural Decisions:**
- Separation of concerns: Client, Server (bot, API), and Shared schema.
- Event-driven architecture for bot interactions.
- Centralized database for all system states and data.
- Robust error handling and logging for all critical actions.

## External Dependencies

- **PostgreSQL:** Primary database for all persistent data storage.
- **Telegram Bot API:** For all bot interactions and message handling.
- **SendGrid:** Email service for OTP delivery. (If SendGrid fails, OTPs are shown in bot messages as a fallback).
- **React:** Frontend library for the web dashboard.
- **Express.js:** Web application framework for the backend API.
- **Drizzle ORM:** TypeScript ORM for database interactions.