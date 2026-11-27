# WhatsApp CRM SaaS

A full-stack multi-tenant WhatsApp CRM platform. Manage leads, run campaigns, automate conversations, and track revenue — all powered by the WhatsApp Business API.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, TailwindCSS, React Router v6 |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose) |
| Real-time | Socket.io |
| Payments | Razorpay |
| WhatsApp | Meta WhatsApp Business Cloud API |
| Auth | JWT (jsonwebtoken) |
| Scheduling | node-cron |
| Email | Nodemailer |

---

## Project Structure

```
whatsapp-crm-saas/
├── frontend/          # React + Vite app
│   └── src/
│       ├── components/   # Reusable UI components
│       ├── pages/        # Route-level pages
│       ├── admin/        # Admin panel pages
│       ├── layouts/      # Auth / Dashboard / Admin layouts
│       ├── routes/       # AppRoutes, ProtectedRoute, AdminRoute
│       ├── services/     # Axios API service wrappers
│       └── context/      # Auth, Socket, Workspace contexts
│
├── backend/           # Express API server
│   └── src/
│       ├── config/       # DB, env, cors, socket
│       ├── models/       # Mongoose models (14 models)
│       ├── controllers/  # Route handlers (11 controllers)
│       ├── routes/       # Express routers (12 route files)
│       ├── services/     # Business logic (8 services)
│       ├── integrations/ # WhatsApp webhook, Razorpay
│       ├── middleware/   # Auth, admin, tenant, subscription, rate limit
│       ├── jobs/         # Cron jobs (campaign, followup, subscription, report)
│       ├── sockets/      # Socket.io event handlers
│       └── utils/        # Token, email, response helpers
│
└── docs/
    ├── database-schema.md
    ├── api-documentation.md
    └── workflow.md
```

---

## Getting Started

### Prerequisites
- Node.js >= 18
- MongoDB (local or Atlas)
- Razorpay account
- Meta WhatsApp Business API access

### Backend Setup

```bash
cd backend
npm install
# Copy and fill in environment variables
cp .env .env.local   # edit .env with your credentials
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
# Create .env from example
echo "VITE_API_URL=http://localhost:5000" > .env
npm run dev
```

Frontend runs on **http://localhost:3000**  
Backend runs on **http://localhost:5000**

---

## Environment Variables

See `backend/.env` for all required variables:

- `MONGO_URI` — MongoDB connection string
- `JWT_SECRET` — Secret for signing tokens
- `WA_PHONE_NUMBER_ID` / `WA_ACCESS_TOKEN` — WhatsApp Business API credentials
- `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` — Razorpay payment credentials
- `SMTP_*` — Email (Nodemailer) configuration

---

## Key Features

- **Live Chat** — Real-time WhatsApp inbox with agent assignment and socket-based updates
- **Campaigns** — Scheduled bulk messaging with delivery analytics
- **CRM & Pipeline** — Kanban lead tracking with automated follow-up tasks
- **Flow Builder** — No-code chatbot flows triggered by keywords or events
- **Contacts** — Import, tag, and segment your contacts
- **Reports** — Message delivery, campaign ROI, and agent performance metrics
- **Subscriptions** — Razorpay-powered plans with trial, billing, and usage limits
- **Admin Panel** — User management, plan configuration, and revenue analytics
- **Multi-tenancy** — Full workspace isolation; every query is scoped by workspace ID

---

## Documentation

- [Database Schema](docs/database-schema.md)
- [API Documentation](docs/api-documentation.md)
- [Workflow Guide](docs/workflow.md)
