import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import Admin from '../models/Admin.js';

const SEED_ADMIN = {
  staffId: 'ADM-001',
  email: 'admin@sanskarsamruddhi.edu.in',
  fullName: 'Super Administrator',
  role: 'Super Administrator',
  department: 'Administration',
  academicWing: 'All Wings',
};

async function seedAdmin() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('MONGODB_URI is missing in server/.env');
    process.exit(1);
  }

  const plainPassword = process.env.SEED_ADMIN_PASSWORD || 'SsseAdmin@2026!';

  await mongoose.connect(uri);
  console.log(`Connected to MongoDB: ${mongoose.connection.host}`);

  const existing = await Admin.findOne({
    $or: [{ email: SEED_ADMIN.email }, { staffId: SEED_ADMIN.staffId }],
  });

  if (existing) {
    console.log('Verified admin account already exists (idempotent skip):');
    console.log(`  Staff ID : ${existing.staffId}`);
    console.log(`  Email    : ${existing.email}`);
    console.log(`  Role     : ${existing.role}`);
    await mongoose.disconnect();
    return;
  }

  const passwordHash = await bcrypt.hash(plainPassword, 12);
  const created = await Admin.create({
    ...SEED_ADMIN,
    passwordHash,
    isActive: true,
  });

  console.log('Seeded verified admin account:');
  console.log(`  Staff ID : ${created.staffId}`);
  console.log(`  Email    : ${created.email}`);
  console.log(`  Password : ${plainPassword}`);
  console.log(`  Role     : ${created.role}`);

  await mongoose.disconnect();
}

seedAdmin().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
