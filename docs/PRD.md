# PRD: Solo Leveling Glow Up App

## Overview
A comprehensive fitness and lifestyle application inspired by "Solo Leveling" and "Glow Up Daily". The app focuses on "leveling up" the user through physical, mental, and social habits.

## Core Features

### 1. AI Agents
- **Nutrition Agent**: Personalized diet plans and meal analysis.
- **Workout Agent**: Custom workout generation using a library of 1000+ exercises.
- **Admin Agent**: Most powerful agent. Can query all user data, create/remove virtual agents, and handle system-level analytics.
- **Robust System Agent**: Monitors security, handles errors, and ensures data management performance (even with high concurrency).

### 2. Subscription (Pro Mode)
- Access to Pro Mode features upon subscription.
- Integration with Razorpay (simulated webhooks).
- Subscription tiers: ₹199 and ₹400.

### 3. Features (20+)
1. AI Coach (General chat guidance)
2. AI Meal Analysis (Quick add)
3. Height Predictor (AI assisted)
4. Exercise Library (1000+ solutions)
5. Guided Workouts (Timers, visual cues)
6. Custom Workout Creator
7. Jawline Routine
8. Face Debloat Plan
9. Skincare Quality Plan
10. Tallmaxxing (Height mobility)
11. Meditation Sessions
12. Mental Wins (Quick tasks)
13. Motivation (Instant messages)
14. Daily Journaling
15. Calorie/Macro Tracking
16. Water Tracker (Daily goals)
17. Heart Rate (Mocked camera flow)
18. Task List (Physical, Mindset, Social)
19. Streak Tracking
20. Habit Tracker (Aesthetic)
21. Admin Panel (Locked with code 3490)
22. Admin AI (Data/Analytics)

### 4. Admin Panel
- Access via code `3490`.
- "Solo Leveling" animation on unlock (Blur -> Locked Icon -> Animation -> Dashboard).
- Data management handled by Admin Agent.

### 5. Technical Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Framer Motion
- **Database**: SQLite with Prisma
- **AI**: OpenRouter (qwen/qwen3-next-80b-a3b-instruct:free, qwen/qwen3-coder:free)
- **Webhooks**: Razorpay `payment.captured` and `subscription.halted`
