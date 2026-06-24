import { Router } from 'express';
import { requireAuth, allow } from '../middleware/auth.js';
import Product from '../models/Product.js';

const router = Router();

router.post('/', requireAuth, allow('vendor'), async (req, res) => {
  const p = await Product.create({ ...req.body, vendor: req.user._id });
  res.status(201).json(p);
});

router.get('/mine', requireAuth, allow('vendor'), async (req, res) => {
  const list = await Product.find({ vendor: req.user._id });
  res.json(list);
});

router.get('/', async (req, res) => {
  const { vendorId } = req.query;
  const q = vendorId ? { vendor: vendorId } : {};
  const list = await Product.find(q).populate('vendor','name category');
  res.json(list);
});

router.patch('/:id', requireAuth, allow('vendor','admin'), async (req,res) => {
  const p = await Product.findById(req.params.id);
  if (!p) return res.status(404).json({ message: 'Not found' });
  if (req.user.role==='vendor' && String(p.vendor)!==String(req.user._id))
    return res.status(403).json({ message:'Not owner' });
  Object.assign(p, req.body);
  await p.save();
  res.json(p);
});

router.delete('/:id', requireAuth, allow('vendor','admin'), async (req,res)=>{
  const p = await Product.findById(req.params.id);
  if (!p) return res.status(404).json({ message: 'Not found' });
  if (req.user.role==='vendor' && String(p.vendor)!==String(req.user._id))
    return res.status(403).json({ message:'Not owner' });
  await p.deleteOne();
  res.json({ ok:true });
});

export default router;
