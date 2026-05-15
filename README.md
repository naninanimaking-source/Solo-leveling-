# Solo Leveling Glow Up System

## Overview
A feature-complete, aesthetic fitness and lifestyle application inspired by the "Solo Leveling" system and "Glow Up Daily". Built with Next.js 14, Tailwind CSS, Framer Motion, and Prisma.

## Features (20+)
- **System Dashboard**: Track your Level, XP (Mana), and Health.
- **Daily Quests**: Aesthetic habit tracker with smooth transitions.
- **Shadow Training**: AI Workout Agent with 1000+ exercise solutions.
- **Elixir Lab**: AI Nutrition Agent for meal plans and macro tracking.
- **Void State**: Meditation timer with mana calibration animations.
- **Apex Projection**: AI Height Predictor based on genetics.
- **Outer Shell**: Skincare routine tracker.
- **Memory Sync**: Daily journaling system.
- **Pulse Scan**: Mocked heart rate bio-signature scan.
- **Ego Spike**: Instant motivation quotes from the system.
- **Technique Vault**: Searchable library of 1000+ exercises.
- **Hydration Sync**: Water tracker with goal management.
- **Admin System**: Restricted area (Code: 3490) with "Solo Leveling" unlock animations.
- **Sovereign Admin Agent**: Powerful AI for data analytics and system management.
- **Robust System**: AI-driven security and error handling monitoring.
- **Pro Mode Evolution**: Subscription-gated features (₹199/₹400 tiers).
- **Razorpay Integration**: Backend webhook handler for automated Pro status updates.
- **Pastel Aesthetic**: Non-neon, minimalist design with smooth motion.

## Technical Details
- **Frontend**: Next.js 14 (App Router), TypeScript, Framer Motion, Lucide React.
- **Backend**: Next.js API Routes, Prisma ORM, SQLite.
- **AI**: OpenRouter integration using `qwen/qwen3-coder:free`.
- **Security**: JWT-based session management, Middleware protection, "Robust System" monitoring.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Initialize database:
   ```bash
   npx prisma migrate dev --name init
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Access the app:
   - Dashboard: `/dashboard`
   - Admin Panel: `/admin` (Code: 3490)
   - Login: `/login` (Use `admin@system.com` for full access)

## Razorpay Webhook URL
For production, use: `https://your-domain.com/api/webhooks/razorpay`
Logic: Handles `payment.captured` and `subscription.halted` events to toggle `isPro` status.

## Robust System
The `Robust System Agent` ensures the app stays stable under load and self-heals from errors. It is integrated into the core architecture via `lib/agents/robustSystem.ts` and `middleware.ts`.
