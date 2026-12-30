# NEXUS — Smart Home Automation System

A full-stack Smart Home Automation platform built with **React**, **Vite**, **Express**, **Socket.IO**, **Three.js**, and **MongoDB** (with an automatic high-speed **In-Memory Data Store** fallback when local MongoDB is unavailable).

---

## Key Features

- **Apple-Inspired UI & iPhone Interactions**
  - Light (`#F5F5F7` / `#FFFFFF` / `#0071E3`) and Dark (`#000000` / `#1D1D1F` / `#0A84FF`) modes with frosted translucent glass surfaces (`backdrop-filter: saturate(180%) blur(20px)`).
  - **Dynamic Island Live Activity** pill in the header with expandable quick controls (`All Standby`, `Security`).
  - **Apple macOS/iPadOS Left Sidebar** with grouped sections, colorful SF-style icon squircles, smooth hide/show collapse animation, and a responsive **iOS Bottom Tab Bar** + slide-over drawer on mobile.
  - Apple Segmented Control (`All` / `Active` / `Standby`) for quick appliance filtering and iOS green (`#34C759`) toggle switches.
- **JWT Authentication & Role-Based Access**
  - iPhone Lock-Screen-inspired authentication (`Sign In`, `Create Account`, `Reset Password`) backed by `bcryptjs` and `jsonwebtoken`.
  - Session verification via `GET /api/auth/me` on load (no automatic admin login on reload).
- **Separate Admin Console**
  - Dedicated, isolated **NEXUS Admin Console** (`admin` role only) with protected `/api/admin/*` endpoints for CRUD IoT device registry, user account management, and system audit logs.
- **Smart Home Capabilities**
  - **Real-Time Sync:** Instant device state, security, and notification updates via **Socket.IO**.
  - **3D Floor Plan:** Interactive Three.js 3D villa visualization.
  - **Device & Room Control:** Per-room climate, wattage tracking, brightness/appliance controls, and automation scenes (`Good Morning`, `Movie Night`, `Sleep Mode`, `Away Mode`).
  - **Automation, Scheduling, Energy & Voice:** Rule engine, schedules, Chart.js / Recharts energy analytics, voice assistant, and activity reports.

---

## Tech Stack

- **Frontend (`client/`):** React 18, Vite 5, Tailwind CSS, Lucide React, Three.js, Chart.js (`react-chartjs-2`), Socket.IO Client
- **Backend (`server/`):** Node.js, Express 4, Socket.IO 4, Mongoose 8, `jsonwebtoken`, `bcryptjs`

---

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended)
- **npm**
- **MongoDB** (optional — falls back automatically to the built-in In-Memory Data Store if MongoDB is not running)

### Installation & Running

```bash
# Install dependencies (if not already installed)
npm install
npm --prefix client install
npm --prefix server install

# Run both backend (port 5000) and frontend (port 3000) concurrently
npm run dev
```

- **Frontend:** http://localhost:3000/
- **Backend API & Socket.IO:** http://localhost:5000/

### Other Scripts

```bash
# Build client production bundle
npm run build

# Start backend server only
npm start

# Seed database
npm run seed
```

---

## Demo Accounts (In-Memory Store)

| Role | Email | Password |
| :--- | :--- | :--- |
| **Administrator** | `admin@nexus.io` | `admin123` |
| **Resident (User)** | `user@nexus.io` | `user123` |
