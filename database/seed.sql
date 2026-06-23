-- Seed data for AI Support Ticket Intelligence and Resolution Assistant

INSERT INTO tickets (
    name, email, title, description, category, priority, sentiment, 
    assigned_team, suggested_solution, duplicate_ticket, auto_reply, status, created_at
) VALUES 
(
    'John Doe', 
    'john.doe@example.com', 
    'Unable to reset my account password', 
    'I tried resetting my password multiple times using the forgot password page but I am not receiving any recovery email. This is blocking my work.', 
    'Authentication', 
    'High', 
    'Frustrated', 
    'Backend Team', 
    'Verify that the email service configuration is running correctly and check spam folders. If credentials are correct, check the smtp logs.', 
    'No', 
    'Hi John, thank you for reaching out. We have logged a ticket regarding your password reset issue. Our Backend Team is currently investigating the email dispatch subsystem. You should receive a status update shortly.', 
    'Open', 
    CURRENT_TIMESTAMP - INTERVAL '5 days'
),
(
    'Alice Smith', 
    'alice.smith@example.com', 
    'Payment failed but card was charged twice', 
    'I was purchasing the premium subscription and got a checkout timeout error. However, my bank app shows that my card was charged twice for $49! Please refund immediately.', 
    'Payment', 
    'Critical', 
    'Angry', 
    'Backend Team', 
    'Cross-reference the transaction reference with Stripe/PayPal logs. If a duplicate payment occurred without a webhook completion, trigger a refund for the second transaction.', 
    'No', 
    'Hello Alice, we apologize for the double transaction. Your critical ticket has been forwarded to the Backend Team with priority High/Critical. We are verifying the charge with our payment processor to initiate a refund immediately.', 
    'Open', 
    CURRENT_TIMESTAMP - INTERVAL '4 days'
),
(
    'Bob Johnson', 
    'bob.j@example.com', 
    'Slow load time on database queries', 
    'The analytics dashboard page is taking over 15 seconds to load. We have over 100k records now and the database seems to be throttling during search queries.', 
    'Database', 
    'High', 
    'Neutral', 
    'Database Team', 
    'Create appropriate indices on the search query columns (e.g. status, created_at) and analyze the explain plan of slow queries to optimize query execution.', 
    'No', 
    'Hi Bob, we are analyzing the query performance on the dashboard. Your ticket is assigned to the Database Team. They will check the indexing and query execution plans to restore fast responses.', 
    'In Progress', 
    CURRENT_TIMESTAMP - INTERVAL '3 days'
),
(
    'Charlie Brown', 
    'charlie@peanuts.com', 
    'Logo alignment is off on mobile browser', 
    'When viewing the landing page on an iPhone 14 Pro, the main logo overlaps with the navigation menu. It works fine on desktop though.', 
    'Frontend/UI', 
    'Low', 
    'Positive', 
    'Frontend Team', 
    'Adjust the flex layout container and add responsive padding classes for mobile breakpoints to prevent overlapping with the navigation bar.', 
    'No', 
    'Hello Charlie, thank you for reporting the UI bug. We are glad you like the product! Our Frontend Team will adjust the responsive layout styles for mobile devices in the next design update.', 
    'Resolved', 
    CURRENT_TIMESTAMP - INTERVAL '2 days'
),
(
    'Diana Prince', 
    'diana.p@justice.org', 
    'SSL Certificate validation failure on api subdomain', 
    'Our automation scripts are failing when calling https://api.infospark.com. It returns an SSL Handshake error. Please check if the certificate expired.', 
    'Network', 
    'Critical', 
    'Critical', 
    'DevOps Team', 
    'Renew the Let''s Encrypt SSL certificate on the load balancer or ingress controller and ensure automated cron renewal script is active.', 
    'No', 
    'Hi Diana, thank you for notifying us. The SSL handshake issue is classified as Critical and has been routed to the DevOps Team to renew/re-verify the certificate.', 
    'Open', 
    CURRENT_TIMESTAMP - INTERVAL '1 day'
),
(
    'Emma Watson', 
    'emma@hogwarts.edu', 
    'SQL Injection vulnerability in search field', 
    'I noticed that typing single quotes into the user search field triggers a raw SQL syntax error. This suggests the query is not parameterized and is vulnerable to injection.', 
    'Security', 
    'Critical', 
    'Neutral', 
    'Security Team', 
    'Refactor the search query in the backend controller to use parameterized queries or an ORM to properly sanitize input parameters before database execution.', 
    'No', 
    'Hello Emma, thank you for responsibly disclosing this potential vulnerability. We have flagged this as Critical and our Security Team is patching the search inputs to ensure proper parameterization.', 
    'In Progress', 
    CURRENT_TIMESTAMP - INTERVAL '12 hours'
);

-- Insert corresponding logs
INSERT INTO ticket_logs (ticket_id, action, updated_at) VALUES
(1, 'Ticket created and analyzed by AI', CURRENT_TIMESTAMP - INTERVAL '5 days'),
(2, 'Ticket created and analyzed by AI', CURRENT_TIMESTAMP - INTERVAL '4 days'),
(3, 'Ticket created and analyzed by AI', CURRENT_TIMESTAMP - INTERVAL '3 days'),
(3, 'Status updated to In Progress by Admin', CURRENT_TIMESTAMP - INTERVAL '2 days'),
(4, 'Ticket created and analyzed by AI', CURRENT_TIMESTAMP - INTERVAL '2 days'),
(4, 'Status updated to Resolved by Admin', CURRENT_TIMESTAMP - INTERVAL '1 day'),
(5, 'Ticket created and analyzed by AI', CURRENT_TIMESTAMP - INTERVAL '1 day'),
(6, 'Ticket created and analyzed by AI', CURRENT_TIMESTAMP - INTERVAL '12 hours'),
(6, 'Status updated to In Progress by Admin', CURRENT_TIMESTAMP - INTERVAL '10 hours');
