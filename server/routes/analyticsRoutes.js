import express from 'express';
import {
  getMonthlyTrends, getSourceBreakdown, getPipelineBreakdown, getTeamPerformance,
} from '../controllers/analyticsController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();
router.use(protect);

router.get('/monthly', getMonthlyTrends);
router.get('/sources', getSourceBreakdown);
router.get('/pipeline', getPipelineBreakdown);
router.get('/team', authorize('admin', 'manager'), getTeamPerformance);

export default router;
