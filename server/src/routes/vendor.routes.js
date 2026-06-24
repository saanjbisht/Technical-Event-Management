import { Router } from 'express';
import { requireAuth, allow } from '../middleware/auth.js';
import User from '../models/User.js';
import Membership from '../models/Membership.js';

const router = Router();

router.get('/', requireAuth, allow('admin'), async (_req,res) => {
  const vendors = await User.find({ role: 'vendor' }).populate('membership','title durationMonths');
  res.json(vendors);
});

router.patch('/:id', requireAuth, allow('admin'), async (req,res) => {
  const { name, email, vendorActive, membershipId } = req.body;
  const upd = { name, email, vendorActive };
  if (membershipId) {
    const mem = await Membership.findById(membershipId);
    if (!mem) return res.status(404).json({ message:'Membership not found' });
    upd.membership = mem._id;
  }
  const v = await User.findByIdAndUpdate(req.params.id, upd, { new:true }).select('-password');
  res.json(v);
});

export default router;
