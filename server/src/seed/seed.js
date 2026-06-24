import 'dotenv/config';
import mongoose from 'mongoose';
import Membership from '../models/Membership.js';
import User from '../models/User.js';

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Membership.deleteMany({});
  await User.deleteMany({ role: { $in: ['admin'] } });

  const mems = await Membership.insertMany([
    { title: '6 months', durationMonths: 6, price: 0 },
    { title: '1 year', durationMonths: 12, price: 0 },
    { title: '2 years', durationMonths: 24, price: 0 }
  ]);

  await User.create({
    name: 'Admin',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin'
  });

  console.log('Seeded', mems.length, 'memberships & admin admin@example.com/admin123');
  await mongoose.disconnect();
};
run();
