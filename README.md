# AI Support Ticket Intelligence and Resolution Assistant

A production-ready full-stack customer support ticket management application. It features automated AI ticket classification, priority prediction, sentiment parsing, duplicate routing, auto-drafted email replies, and an administrator analytics dashboard.

---

## 🚀 Key Features

1. **AI Analysis Engine (Gemini AI)**: Analyzes tickets instantly to determine Category, Priority, Sentiment, Assigned Team, Duplicate Status, and drafts a personalized Auto Reply.
2. **Supabase PostgreSQL Integration**: Standard relational schema with database-level constraints and audit logs.
3. **Local Database & AI Fallback**: If Gemini or Supabase environment variables are missing, the system activates local JSON database overrides and rule-based mock analysis so the application runs immediately without configuration.
4. **Interactive Admin Workspace**: Manage statuses, search queries, filter by category/priority/assigned team, view history audit logs, and trigger deletions.
5. **Analytics Dashboard**: Responsive charts rendering ticket categories, priorities, statuses, and throughput over time.

---

## 🛠️ Tech Stack

* **Frontend**: React.js (Vite compiler), Tailwind CSS v4.0, Recharts (Responsive charts), Lucide Icons, Axios.
* **Backend**: Node.js, Express.js, Google Generative AI (Gemini SDK), Supabase JS Client, Morgan, Express-Validator.
* **Database**: Supabase PostgreSQL.

---

## 📁 Directory Structure

```text
├── backend/                  # Express REST API
│   ├── data/                 # Offline JSON database directory (fallback)
│   ├── src/
│   │   ├── config/           # Database and Gemini configuration
│   │   ├── controllers/      # Route controllers (tickets, dashboard)
│   │   ├── middleware/       # Express validator and error catchers
│   │   ├── routes/           # REST endpoints mapping
│   │   ├── services/         # DB access queries & Gemini AI wrappers
│   │   └── utils/            # Shared loggers
│   └── package.json
│
├── frontend/                 # React Single Page App
│   ├── src/
│   │   ├── components/       # Shared UI card / table components
│   │   ├── layouts/          # Admin MainLayout wrapping dashboard view
│   │   ├── pages/            # Ticket Submission, Result, Dashboard, Analytics, Details
│   │   ├── services/         # Axios API connection
│   │   ├── App.jsx           # Client-side router definition
│   │   ├── index.css         # Tailwind v4.0 setup & premium scrollbars
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── database/                 # Supabase setups
│   ├── schema.sql            # Table definitions
│   └── seed.sql              # Mock tickets seed queries
│
├── docs/                     # Systems contracts
│   ├── api-contract.md       # API requests/responses contracts
│   └── database-schema.md    # ER diagrams and columns definitions
│
├── package.json              # Monorepo orchestration
└── README.md
```

---

## ⚙️ Installation & Setup

Ensure you have [Node.js (v18+)](https://nodejs.org/) installed.

### 1. Clone & Install Dependencies
Run the root-level script to install dependencies for the root package, frontend, and backend automatically:

```bash
npm run install-all
```

### 2. Configure Environment Variables
Copy `.env.example` in the backend directory to `.env`:

```bash
cp backend/.env.example backend/.env
# On Windows PowerShell:
copy backend\.env.example backend\.env
```

Open `backend/.env` and edit the properties:
```ini
PORT=5000

# Google AI Studio API Key (Leave blank to use local Mock Analyzer)
GEMINI_API_KEY=your_gemini_api_key_here

# Supabase Credentials (Leave blank to use local JSON file database fallback)
SUPABASE_URL=your_supabase_url_here
SUPABASE_KEY=your_supabase_anon_key_here
```

### 3. Initialize Database (Optional)
If utilizing Supabase, execute the queries inside [database/schema.sql](database/schema.sql) and [database/seed.sql](database/seed.sql) in your Supabase SQL Editor.

If running offline (without Supabase keys), the local database will auto-initialize with seed data under `backend/data/local_db.json` when the server starts.

---

## 🏃 Running the Application

Start both the Vite dev server and Express backend concurrently:

```bash
npm run dev
```

* **Frontend Customer Portal / Admin**: `http://localhost:3000`
* **Backend REST API**: `http://localhost:5000`

---

## 🧪 Verification Checklists

### 1. Customer View
- Navigate to `http://localhost:3000/`.
- Fill in Name, Email, Ticket Title, and Description.
- Submit the ticket. A loading animation will appear while the AI analyzes the request.
- The page will redirect to the **Result Page**, showcasing categories, priorities, sentiment, and the auto-reply.

### 2. Admin Workspace
- Navigate to `http://localhost:3000/admin`.
- Review the metrics cards.
- Search for a ticket or toggle filter dropdowns.
- Click "View Details" to view audit logs and status transitions.
- Change ticket status (e.g. from Open to In Progress) and verify it logs the transaction.
- Navigate to the **Analytics Dashboard** to check statistics graphs.
