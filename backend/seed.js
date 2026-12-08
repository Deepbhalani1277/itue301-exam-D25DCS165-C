require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const { Doctor, User } = require('./models');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Promise.all([Doctor.init(), User.init()]);
  const doctors = [
    { name: 'Dr. Anaya Shah', specialization: 'General medicine', consultationFee: 500, isAvailable: true },
    { name: 'Dr. Rohan Mehta', specialization: 'Cardiology', consultationFee: 850, isAvailable: true },
    { name: 'Dr. Kavya Desai', specialization: 'Dermatology', consultationFee: 700, isAvailable: false }
  ];
  for (const doctor of doctors) {
    await Doctor.updateOne({ name: doctor.name }, { $setOnInsert: doctor }, { upsert: true });
  }
  if (process.env.SEED_DOCTOR_EMAIL && process.env.SEED_DOCTOR_PASSWORD) {
    const email = process.env.SEED_DOCTOR_EMAIL.trim().toLowerCase();
    await User.updateOne({ email }, { $setOnInsert: {
      email, name: 'Dr. Anaya Shah', phone: '9000000000', role: 'doctor',
      password: await bcrypt.hash(process.env.SEED_DOCTOR_PASSWORD, 12)
    } }, { upsert: true });
  }
  console.log('MediSlot seed complete.');
}
seed().catch(error => { console.error(error.message); process.exitCode = 1; }).finally(() => mongoose.disconnect());
