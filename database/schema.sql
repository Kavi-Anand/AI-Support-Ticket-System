-- AI Support Ticket Intelligence and Resolution Assistant Database Schema

-- Drop tables if they exist (for easy re-runs)
DROP TABLE IF EXISTS ticket_logs;
DROP TABLE IF EXISTS tickets;

-- Create tickets table
CREATE TABLE tickets (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(50) NOT NULL CHECK (
        category IN (
            'Authentication',
            'Payment',
            'Database',
            'Frontend/UI',
            'Backend/API',
            'Network',
            'Security',
            'Performance',
            'Other'
        )
    ),
    priority VARCHAR(20) NOT NULL CHECK (
        priority IN ('Low', 'Medium', 'High', 'Critical')
    ),
    sentiment VARCHAR(20) NOT NULL CHECK (
        sentiment IN ('Positive', 'Neutral', 'Frustrated', 'Angry')
    ),
    assigned_team VARCHAR(50) NOT NULL CHECK (
        assigned_team IN (
            'Frontend Team',
            'Backend Team',
            'Database Team',
            'DevOps Team',
            'Security Team'
        )
    ),
    suggested_solution TEXT,
    duplicate_ticket VARCHAR(255) DEFAULT 'No',
    auto_reply TEXT,
    status VARCHAR(20) NOT NULL DEFAULT 'Open' CHECK (
        status IN ('Open', 'In Progress', 'Resolved')
    ),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create ticket_logs table for audit history
CREATE TABLE ticket_logs (
    id SERIAL PRIMARY KEY,
    ticket_id INT REFERENCES tickets(id) ON DELETE CASCADE,
    action VARCHAR(255) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexing for dashboard performance
CREATE INDEX idx_tickets_status ON tickets(status);
CREATE INDEX idx_tickets_priority ON tickets(priority);
CREATE INDEX idx_tickets_category ON tickets(category);
