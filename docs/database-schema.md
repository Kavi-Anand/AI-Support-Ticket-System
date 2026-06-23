# PostgreSQL Database Schema

This document details the database architecture and tables utilized by the **AI Support Ticket Intelligence and Resolution Assistant** on Supabase PostgreSQL.

```mermaid
erDiagram
    TICKETS {
        int id PK
        string name
        string email
        string title
        string description
        string category
        string priority
        string sentiment
        string assigned_team
        string suggested_solution
        string duplicate_ticket
        string auto_reply
        string status
        timestamp created_at
    }
    TICKET_LOGS {
        int id PK
        int ticket_id FK
        string action
        timestamp updated_at
    }
    TICKETS ||--o{ TICKET_LOGS : "tracks status history"
```

---

## 1. Table: `tickets`
Stores the complete state and metadata of all submitted customer support tickets.

| Column | Data Type | Constraints | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `INT` | `PRIMARY KEY` (Auto-incrementing) | *Serial* | Unique identifier of the ticket. |
| `name` | `VARCHAR(255)` | `NOT NULL` | - | Customer's full name. |
| `email` | `VARCHAR(255)` | `NOT NULL` | - | Customer's contact email. |
| `title` | `VARCHAR(255)` | `NOT NULL` | - | Brief title/summary of the issue. |
| `description` | `TEXT` | `NOT NULL` | - | Deep technical details of the request. |
| `category` | `VARCHAR(50)` | `NOT NULL`, `CHECK` (see enum list) | - | AI-classified category. |
| `priority` | `VARCHAR(20)` | `NOT NULL`, `CHECK` (`Low`, `Medium`, `High`, `Critical`) | - | AI-predicted priority level. |
| `sentiment` | `VARCHAR(20)` | `NOT NULL`, `CHECK` (`Positive`, `Neutral`, `Frustrated`, `Angry`) | - | AI-detected customer sentiment. |
| `assigned_team` | `VARCHAR(50)` | `NOT NULL`, `CHECK` (see team list) | - | Targeted service group routing. |
| `suggested_solution` | `TEXT` | - | - | AI-generated action plan. |
| `duplicate_ticket` | `VARCHAR(255)` | - | `'No'` | Records if a duplicate was identified. |
| `auto_reply` | `TEXT` | - | - | Auto-drafted customer email reply. |
| `status` | `VARCHAR(20)` | `NOT NULL`, `CHECK` (`Open`, `In Progress`, `Resolved`) | `'Open'` | Current status of ticket resolution. |
| `created_at` | `TIMESTAMP` | `WITH TIME ZONE` | `CURRENT_TIMESTAMP` | Submission timestamp. |

### Domain Constraints (CHECK lists)
- **`category`**: `'Authentication'`, `'Payment'`, `'Database'`, `'Frontend/UI'`, `'Backend/API'`, `'Network'`, `'Security'`, `'Performance'`, `'Other'`
- **`assigned_team`**: `'Frontend Team'`, `'Backend Team'`, `'Database Team'`, `'DevOps Team'`, `'Security Team'`

---

## 2. Table: `ticket_logs`
Tracks state changes, audit entries, and representative interactions over a ticket's lifecycle.

| Column | Data Type | Constraints | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `INT` | `PRIMARY KEY` (Auto-incrementing) | *Serial* | Unique log identifier. |
| `ticket_id` | `INT` | `FOREIGN KEY` references `tickets(id)` ON DELETE CASCADE | - | Target ticket reference. |
| `action` | `VARCHAR(255)` | `NOT NULL` | - | Description of the action (e.g. 'Status updated to Resolved by Admin'). |
| `updated_at` | `TIMESTAMP` | `WITH TIME ZONE` | `CURRENT_TIMESTAMP` | Action completion timestamp. |

---

## 3. Index Optimization
To support low-latency loads on the dashboard management interface, indices are created on frequently queried/filtered columns:

```sql
CREATE INDEX idx_tickets_status ON tickets(status);
CREATE INDEX idx_tickets_priority ON tickets(priority);
CREATE INDEX idx_tickets_category ON tickets(category);
```
