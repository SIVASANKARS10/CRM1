import express from 'express';
import { body } from 'express-validator';
import {
  getLeads, getLead, createLead, updateLead, deleteLead,
  bulkDeleteLeads, bulkAssignLeads, getLeadStats,
} from '../controllers/leadController.js';
import { protect, authorize } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = express.Router();

router.use(protect); // all lead routes require auth

router.get('/', getLeads);
router.get('/stats/summary', getLeadStats);
router.get('/:id', getLead);

router.post(
  '/',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('company').notEmpty().withMessage('Company is required'),
    body('email').isEmail().withMessage('Valid email is required'),
  ],
  validate,
  createLead
);

router.put('/:id', updateLead);
router.delete('/:id', authorize('admin', 'manager'), deleteLead);

router.post('/bulk-delete', authorize('admin', 'manager'), bulkDeleteLeads);
router.post('/bulk-assign', authorize('admin', 'manager'), bulkAssignLeads);

export default router;
