import { Router } from 'express';
import ticketController from '../controllers/ticketController.js';
import { validateTicketSubmission, validateStatusUpdate } from '../middleware/validation.js';

const router = Router();

// Ticket CRUD endpoints
router.post('/', validateTicketSubmission, ticketController.createTicket);
router.get('/', ticketController.getTickets);
router.get('/:id', ticketController.getTicketById);
router.put('/:id', validateStatusUpdate, ticketController.updateTicket);
router.delete('/:id', ticketController.deleteTicket);

export default router;
