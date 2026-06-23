import dbService from '../services/dbService.js';
import aiService from '../services/aiService.js';
import emailService from '../services/emailService.js';
import logger from '../utils/logger.js';

const ticketController = {
  // Create a new support ticket
  createTicket: async (req, res, next) => {
    try {
      const { name, email, title, description } = req.body;
      logger.info(`Received new ticket submission from ${email}: "${title}"`);

      // 1. Run AI analysis
      logger.info('Analyzing ticket details with AI engine...');
      const aiAnalysis = await aiService.analyzeTicket(title, description);
      logger.info('AI analysis completed successfully.');

      // 2. Prepare database payload
      const ticketPayload = {
        name,
        email,
        title,
        description,
        category: aiAnalysis.category,
        priority: aiAnalysis.priority,
        sentiment: aiAnalysis.sentiment,
        assigned_team: aiAnalysis.assigned_team,
        suggested_solution: aiAnalysis.suggested_solution,
        duplicate_ticket: aiAnalysis.duplicate_ticket || 'No',
        auto_reply: aiAnalysis.auto_reply,
        status: 'Open'
      };

      // 3. Save to database
      const ticket = await dbService.createTicket(ticketPayload);
      logger.info(`Ticket created successfully with ID: ${ticket.id}`);

      // 4. Send real-time auto-reply (non-blocking async task)
      emailService.sendAutoReply(
        ticket.email,
        ticket.name,
        ticket.title,
        ticket.auto_reply,
        ticket.id
      ).catch(err => {
        logger.error(`Background auto-reply dispatch failed: ${err.message}`);
      });

      res.status(201).json({
        success: true,
        data: ticket
      });
    } catch (error) {
      next(error);
    }
  },

  // Get all support tickets
  getTickets: async (req, res, next) => {
    try {
      const { status, priority, category, team, search } = req.query;
      
      const tickets = await dbService.getAllTickets({
        status,
        priority,
        category,
        team,
        search
      });

      res.status(200).json({
        success: true,
        count: tickets.length,
        data: tickets
      });
    } catch (error) {
      next(error);
    }
  },

  // Get a single support ticket by ID (including history logs)
  getTicketById: async (req, res, next) => {
    try {
      const { id } = req.params;
      const ticket = await dbService.getTicketById(id);

      if (!ticket) {
        return res.status(404).json({
          success: false,
          error: `Ticket not found with ID ${id}`
        });
      }

      res.status(200).json({
        success: true,
        data: ticket
      });
    } catch (error) {
      next(error);
    }
  },

  // Update a ticket's status
  updateTicket: async (req, res, next) => {
    try {
      const { id } = req.params;
      const { status } = req.body;

      if (!status) {
        return res.status(400).json({
          success: false,
          error: 'Status field is required to update ticket'
        });
      }

      logger.info(`Updating status of ticket #${id} to "${status}"`);
      const updatedTicket = await dbService.updateTicketStatus(id, status);

      res.status(200).json({
        success: true,
        data: updatedTicket
      });
    } catch (error) {
      next(error);
    }
  },

  // Delete a ticket
  deleteTicket: async (req, res, next) => {
    try {
      const { id } = req.params;
      logger.info(`Deleting ticket #${id}`);
      
      const success = await dbService.deleteTicket(id);

      if (!success) {
        return res.status(404).json({
          success: false,
          error: `Ticket not found with ID ${id}`
        });
      }

      res.status(200).json({
        success: true,
        message: `Ticket #${id} deleted successfully`
      });
    } catch (error) {
      next(error);
    }
  }
};

export default ticketController;
