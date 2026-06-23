# AI Support Ticket Intelligence and Resolution Assistant

## Overview

AI Support Ticket Intelligence and Resolution Assistant is a full-stack web application designed to automate customer support ticket management using Artificial Intelligence.

The system analyzes incoming support tickets, classifies issue types, predicts priority levels, recommends possible solutions, detects duplicate issues, assigns tickets to appropriate teams, and provides an analytics dashboard for administrators.

This project was developed as part of the Infospark AI-Powered Internship Problem Statements.

---

## Problem Statement

Build a customer support intelligence platform that:

- Classifies support tickets
- Prioritizes urgency
- Suggests likely solutions using AI
- Detects duplicate issues
- Automates ticket assignment workflows
- Provides ticket analytics and reporting

---

## Business Context

Software companies receive large volumes of support requests every day.

Manual ticket analysis often results in:

- Delayed responses
- Incorrect routing
- Duplicate tickets
- Increased operational costs

This system improves support efficiency through AI-powered automation.

---

## Objective

Create an AI-powered customer support workflow automation prototype capable of:

- Understanding support requests
- Classifying issues automatically
- Prioritizing urgent tickets
- Recommending solutions
- Assigning tickets to appropriate teams
- Providing actionable insights through dashboards

---

# Core Features

## 1. Support Ticket Submission Interface

Users can submit support requests using:

- Name
- Email
- Ticket Title
- Detailed Description

---

## 2. AI Ticket Classification

Automatically categorizes tickets into:

- Authentication
- Payment
- Frontend/UI
- Backend/API
- Database
- Security
- Network
- Performance
- Other

---

## 3. Priority Scoring

AI determines urgency levels:

- Low
- Medium
- High
- Critical

---

## 4. Suggested Resolution Recommendations

Generates solution suggestions for support teams.

Example:

```text
Issue:
Unable to login after password reset

Suggestion:
Verify password reset token validation and authentication logs.
```

---

## 5. Duplicate Issue Detection

Detects similar existing tickets and prevents duplicate handling.

Example:

```text
92% Similar to Ticket #104
```

---

## 6. Internal Assignment Workflow

Automatically routes tickets to:

- Frontend Team
- Backend Team
- Database Team
- DevOps Team
- Security Team

---

## 7. Ticket Analytics Dashboard

Provides:

- Total Tickets
- Open Tickets
- Resolved Tickets
- High Priority Tickets

Analytics include:

- Tickets by Category
- Priority Distribution
- Status Distribution
- Ticket Trends

---

## Additional Features

### Sentiment Analysis

Detects customer sentiment:

- Positive
- Neutral
- Frustrated
- Angry

---

### Auto Reply Generation

Creates automated responses for customers after ticket submission.

---

# Technology Stack

| Layer | Technology |
|---------|------------|
| Frontend | React.js + Tailwind CSS |
| Backend | Node.js + Express.js |
| Database | Supabase PostgreSQL |
| AI Layer | Google Gemini API |
| Charts | Recharts |
| API Communication | Axios |

---

# System Architecture

```text
Customer
    ↓
Ticket Submission Form
    ↓
Backend API
    ↓
Gemini AI Analysis
    ↓
Ticket Classification
Priority Prediction
Sentiment Analysis
Duplicate Detection
Solution Recommendation
Team Assignment
    ↓
Supabase Database
    ↓
Admin Dashboard
    ↓
Analytics & Reporting
```

---

# Project Structure

```text
AI-Support-Ticket-System/

├── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   └── layouts/
│
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── middleware/
│   │   ├── config/
│   │   └── utils/
│
├── database/
│   ├── schema.sql
│   └── seed.sql
│
├── docs/
│   ├── api-contract.md
│   └── database-schema.md
│
└── README.md
```

---

# Installation

## Clone Repository

```bash
git clone https://github.com/Kavi-Anand/AI-Support-Ticket-System.git

cd AI-Support-Ticket-System
```

---

## Install Dependencies

```bash
npm install
```

---

## Configure Environment Variables

Create:

```env
backend/.env
```

Add:

```env
PORT=5000

GEMINI_API_KEY=YOUR_GEMINI_API_KEY

SUPABASE_URL=YOUR_SUPABASE_URL

SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

---

## Run Application

```bash
npm run dev
```

Frontend:

```text
http://localhost:3000
```

Backend:

```text
http://localhost:5000
```

---

# Expected Deliverable

A functioning AI-powered support operations intelligence prototype capable of:

- Ticket Submission
- Ticket Classification
- Priority Prediction
- Resolution Recommendations
- Duplicate Detection
- Internal Assignment Workflow
- Ticket Analytics Dashboard

---

# Team Members

| Name | Role |
|--------|--------|
| Kavi Anand | AI Developer & Integration |
| Kiran | Frontend Developer |
| Kaashvi | Backend Developer |
| Keerthana | Database Developer |

---

# Future Enhancements

- Email Notifications
- Role-Based Authentication
- Live Chat Integration
- Knowledge Base Suggestions
- Multi-language Support
- Advanced Ticket Similarity Detection

---

## Developed for Infospark AI-Powered Internship Program
