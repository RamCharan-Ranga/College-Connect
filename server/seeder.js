require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/User');

const seedAdmin = async () => {
  try {
    await connectDB();

    const adminEmail = 'admin@bvrit.ac.in';
    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: adminEmail });

    if (existingAdmin) {
      console.log('Super Admin already exists!');
      process.exit(0);
    }

    console.log('Creating Super Admin account...');
    
    const adminUser = await User.create({
      name: 'Super Admin',
      email: adminEmail,
      password: 'adminpassword123',
      role: 'admin',
      branch: 'CSE', // Required by schema
      year: 4, // Required by schema
    });

    console.log('Super Admin created successfully!');
    console.log('---------------------------------');
    console.log('Email: ' + adminEmail);
    console.log('Password: adminpassword123');
    console.log('---------------------------------');

    process.exit(0);
  } catch (error) {
    console.error(`Error seeding admin: ${error.message}`);
    process.exit(1);
  }
};

seedAdmin();
