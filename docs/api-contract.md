# REST API Contract Documentation

This documentation specifies the endpoints, request payloads, and response objects for the AI Support Ticket Intelligence and Resolution Assistant backend.

## Base URL
`/api`

---

## Ticket Endpoints

### 1. Submit a Support Ticket
Analyze a new support request using AI and save it in the database.

* **URL:** `/tickets`
* **Method:** `POST`
* **Headers:** `Content-Type: application/json`
* **Request Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john.doe@example.com",
    "title": "Database connection timeout during authentication",
    "description": "We are getting ConnectionTimeoutError from our PostgreSQL database when trying to sign in from the mobile client."
  }
  ```
* **Success Response (201 Created):**
  ```json
  {
    "success": true,
    "data": {
      "id": 7,
      "name": "John Doe",
      "email": "john.doe@example.com",
      "title": "Database connection timeout during authentication",
      "description": "We are getting ConnectionTimeoutError from our PostgreSQL database when trying to sign in from the mobile client.",
      "category": "Database",
      "priority": "High",
      "sentiment": "Frustrated",
      "assigned_team": "Database Team",
      "suggested_solution": "Analyze PostgreSQL active process list, create indices on search fields, and clear idle connections.",
      "duplicate_ticket": "No",
      "auto_reply": "Hi John, thank you for reaching out to us. We have received your request regarding...",
      "status": "Open",
      "created_at": "2026-06-23T12:00:00.000Z"
    }
  }
  ```

---

### 2. Fetch All Support Tickets
Retrieve tickets with optional query filters.

* **URL:** `/tickets`
* **Method:** `GET`
* **Query Parameters (Optional):**
  - `status`: Filter by `Open`, `In Progress`, or `Resolved`.
  - `priority`: Filter by `Low`, `Medium`, `High`, or `Critical`.
  - `category`: Filter by category name.
  - `team`: Filter by assigned team name.
  - `search`: Search within fields `title`, `description`, `name`, or `email`.
* **Success Response (200 OK):**
  ```json
  {
    "success": true,
    "count": 1,
    "data": [
      {
        "id": 1,
        "name": "John Doe",
        "email": "john.doe@example.com",
        "title": "Unable to reset my account password",
        "description": "I tried resetting my password multiple times using...",
        "category": "Authentication",
        "priority": "High",
        "sentiment": "Frustrated",
        "assigned_team": "Backend Team",
        "suggested_solution": "Verify email SMTP settings...",
        "duplicate_ticket": "No",
        "auto_reply": "Hi John...",
        "status": "Open",
        "created_at": "2026-06-23T12:00:00.000Z"
      }
    ]
  }
  ```

---

### 3. Fetch Single Ticket by ID
Get detailed metadata and timeline logs for a specific ticket.

* **URL:** `/tickets/:id`
* **Method:** `GET`
* **Success Response (200 OK):**
  ```json
  {
    "success": true,
    "data": {
      "id": 1,
      "name": "John Doe",
      "email": "john.doe@example.com",
      "title": "Unable to reset my account password",
      "description": "I tried resetting my password multiple times...",
      "category": "Authentication",
      "priority": "High",
      "sentiment": "Frustrated",
      "assigned_team": "Backend Team",
      "suggested_solution": "Verify email SMTP...",
      "duplicate_ticket": "No",
      "auto_reply": "Hi John...",
      "status": "Open",
      "created_at": "2026-06-23T12:00:00.000Z",
      "logs": [
        {
          "id": 1,
          "ticket_id": 1,
          "action": "Ticket created and analyzed by AI",
          "updated_at": "2026-06-23T12:00:00.000Z"
        }
      ]
    }
  }
  ```

---

### 4. Update Ticket Status
Modify the ticket resolution status and create an audit log.

* **URL:** `/tickets/:id`
* **Method:** `PUT`
* **Headers:** `Content-Type: application/json`
* **Request Body:**
  ```json
  {
    "status": "In Progress"
  }
  ```
* **Success Response (200 OK):**
  ```json
  {
    "success": true,
    "data": {
      "id": 1,
      "status": "In Progress",
      "name": "John Doe",
      "email": "john.doe@example.com"
      // other fields remain unchanged
    }
  }
  ```

---

### 5. Delete Ticket
Remove a ticket and its associated audit logs from database.

* **URL:** `/tickets/:id`
* **Method:** `DELETE`
* **Success Response (200 OK):**
  ```json
  {
    "success": true,
    "message": "Ticket #1 deleted successfully"
  }
  ```

---

## Dashboard Analytics Endpoints

### 1. Fetch KPI Statistics
Get total counts for dashboard indicator cards.

* **URL:** `/dashboard/stats`
* **Method:** `GET`
* **Success Response (200 OK):**
  ```json
  {
    "success": true,
    "data": {
      "total": 6,
      "open": 4,
      "resolved": 1,
      "highPriority": 4
    }
  }
  ```

### 2. Fetch Category Breakdown
Get ticket distribution metrics by category.

* **URL:** `/dashboard/categories`
* **Method:** `GET`
* **Success Response (200 OK):**
  ```json
  {
    "success": true,
    "data": [
      { "category": "Authentication", "count": 1 },
      { "category": "Payment", "count": 1 }
    ]
  }
  ```

### 3. Fetch Priority Breakdown
Get ticket counts categorized by priority level.

* **URL:** `/dashboard/priorities`
* **Method:** `GET`
* **Success Response (200 OK):**
  ```json
  {
    "success": true,
    "data": [
      { "priority": "Low", "count": 1 },
      { "priority": "Medium", "count": 0 },
      { "priority": "High", "count": 2 },
      { "priority": "Critical", "count": 3 }
    ]
  }
  ```

### 4. Fetch Status Breakdown
Get ticket counts categorized by status.

* **URL:** `/dashboard/status`
* **Method:** `GET`
* **Success Response (200 OK):**
  ```json
  {
    "success": true,
    "data": [
      { "status": "Open", "count": 4 },
      { "status": "In Progress", "count": 1 },
      { "status": "Resolved", "count": 1 }
    ]
  }
  ```

### 5. Fetch Submission Timeline
Get ticket counts created per day over the last 14 days.

* **URL:** `/dashboard/timeline`
* **Method:** `GET`
* **Success Response (200 OK):**
  ```json
  {
    "success": true,
    "data": [
      { "date": "2026-06-20", "count": 1 },
      { "date": "2026-06-21", "count": 0 },
      { "date": "2026-06-22", "count": 2 }
    ]
  }
  ```
