import express from 'express';
import { getActivities, createActivity } from '../controllers/activityController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
router.use(protect);

router.get('/', getActivities);
router.post('/', createActivity);

export default router;
