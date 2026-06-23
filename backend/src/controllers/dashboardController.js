import dbService from '../services/dbService.js';

const dashboardController = {
  // Get main KPI card stats
  getStats: async (req, res, next) => {
    try {
      const stats = await dbService.getDashboardStats();
      res.status(200).json({
        success: true,
        data: stats
      });
    } catch (error) {
      next(error);
    }
  },

  // Get tickets breakdown by category
  getCategories: async (req, res, next) => {
    try {
      const stats = await dbService.getCategoryStats();
      res.status(200).json({
        success: true,
        data: stats
      });
    } catch (error) {
      next(error);
    }
  },

  // Get tickets breakdown by priority
  getPriorities: async (req, res, next) => {
    try {
      const stats = await dbService.getPriorityStats();
      res.status(200).json({
        success: true,
        data: stats
      });
    } catch (error) {
      next(error);
    }
  },

  // Get tickets breakdown by status
  getStatus: async (req, res, next) => {
    try {
      const stats = await dbService.getStatusStats();
      res.status(200).json({
        success: true,
        data: stats
      });
    } catch (error) {
      next(error);
    }
  },

  // Get ticket creation timeline over time
  getTimeline: async (req, res, next) => {
    try {
      const stats = await dbService.getTimelineStats();
      res.status(200).json({
        success: true,
        data: stats
      });
    } catch (error) {
      next(error);
    }
  }
};

export default dashboardController;
