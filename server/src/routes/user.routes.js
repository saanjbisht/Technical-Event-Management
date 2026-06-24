import { Router } from 'express';
import { requireAuth, allow } from '../middleware/auth.js';
import User from '../models/User.js';

const router = Router();

router.get('/', requireAuth, allow('admin'), async (_req, res) => {
  const users = await User.find({ role: 'user' }).select('-password');
  res.json(users);
});

router.patch('/:id', requireAuth, allow('admin'), async (req, res) => {
  const { name, email } = req.body;
  const u = await User.findByIdAndUpdate(req.params.id, { name, email }, { new: true }).select('-password');
  res.json(u);
});

export default router;
