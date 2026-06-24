import { Router } from 'express';
import { requireAuth, allow } from '../middleware/auth.js';
import Order from '../models/Order.js';
import Product from '../models/Product.js';

const router = Router();

router.post('/', requireAuth, allow('user'), async (req, res) => {
  const { items = [], vendorId, shipping } = req.body;
  if (!items.length) return res.status(400).json({ message:'Empty cart' });

  const full = await Promise.all(items.map(async it => {
    const p = await Product.findById(it.productId);
    return { product: p._id, qty: it.qty, price: p.price };
  }));
  const total = full.reduce((s, i) => s + i.qty * i.price, 0);

  const order = await Order.create({
    user: req.user._id, vendor: vendorId, items: full, total, shipping
  });
  res.status(201).json(order);
});

router.get('/mine', requireAuth, allow('user'), async (req, res) => {
  const list = await Order.find({ user: req.user._id }).populate('vendor','name').sort('-createdAt');
  res.json(list);
});

router.get('/vendor', requireAuth, allow('vendor'), async (req, res) => {
  const list = await Order.find({ vendor: req.user._id }).populate('user','name email').sort('-createdAt');
  res.json(list);
});

router.patch('/:id/status', requireAuth, allow('vendor','admin'), async (req, res) => {
  const { status } = req.body;
  const allowed = ['Received','Ready for Shipping','Out for Delivery'];
  if (!allowed.includes(status)) return res.status(400).json({ message:'Invalid status' });

  const o = await Order.findById(req.params.id);
  if (!o) return res.status(404).json({ message:'Not found' });
  if (req.user.role==='vendor' && String(o.vendor)!==String(req.user._id))
    return res.status(403).json({ message:'Not your order' });

  o.status = status;
  await o.save();
  res.json(o);
});

export default router;
