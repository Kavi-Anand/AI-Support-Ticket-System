import { Router } from 'express';
import dashboardController from '../controllers/dashboardController.js';

const router = Router();

// Dashboard stats endpoints
router.get('/stats', dashboardController.getStats);
router.get('/categories', dashboardController.getCategories);
router.get('/priorities', dashboardController.getPriorities);
router.get('/status', dashboardController.getStatus);
router.get('/timeline', dashboardController.getTimeline);

export default router;
