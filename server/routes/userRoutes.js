import express from 'express';
import { body } from 'express-validator';
import { getUsers, inviteUser, updateUser, toggleUserActive } from '../controllers/userController.js';
import { protect, authorize } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = express.Router();
router.use(protect);

router.get('/', getUsers);

router.post(
  '/invite',
  authorize('admin'),
  [body('name').notEmpty(), body('email').isEmail()],
  validate,
  inviteUser
);

router.put('/:id', updateUser);
router.put('/:id/toggle-active', authorize('admin'), toggleUserActive);

export default router;
