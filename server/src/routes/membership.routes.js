import { Router } from 'express';
import { requireAuth, allow } from '../middleware/auth.js';
import Membership from '../models/Membership.js';

const router = Router();

router.get('/', requireAuth, allow('admin'), async (_req,res) => {
  res.json(await Membership.find().sort('durationMonths'));
});

router.post('/', requireAuth, allow('admin'), async (req,res) => {
  const mem = await Membership.create(req.body);
  res.status(201).json(mem);
});

router.patch('/:id', requireAuth, allow('admin'), async (req,res) => {
  const mem = await Membership.findByIdAndUpdate(req.params.id, req.body, { new:true });
  res.json(mem);
});

router.delete('/:id', requireAuth, allow('admin'), async (req,res) => {
  await Membership.findByIdAndDelete(req.params.id);
  res.json({ ok:true });
});

export default router;
