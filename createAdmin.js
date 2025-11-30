require('dotenv').config();
const mongoose = require('mongoose');
const readline = require('readline');
const connectDatabase = require('./config/database');
const User = require('./models/User');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = (query) => {
  return new Promise((resolve) => rl.question(query, resolve));
};

const createAdmin = async () => {
  try {
    console.log('\n========================================');
    console.log('     Create Admin User');
    console.log('========================================\n');

    await connectDatabase();

    const name = await question('Admin Name: ');
    const email = await question('Admin Email: ');
    const password = await question('Admin Password: ');
    const phone = await question('Phone Number (optional): ');

    // Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      console.log('\n❌ Error: User with this email already exists!');
      
      const update = await question('\nDo you want to update this user to admin? (yes/no): ');
      
      if (update.toLowerCase() === 'yes' || update.toLowerCase() === 'y') {
        existingUser.role = 'admin';
        if (name) existingUser.name = name;
        if (phone) existingUser.phone = phone;
        await existingUser.save();
        
        console.log('\n✅ User updated to admin successfully!');
        console.log('\n========================================');
        console.log('Admin Credentials:');
        console.log(`Email: ${existingUser.email}`);
        console.log(`Role: ${existingUser.role}`);
        console.log('========================================\n');
      } else {
        console.log('\n❌ Admin creation cancelled.');
      }
    } else {
      // Create new admin user
      const admin = await User.create({
        name,
        email,
        password,
        phone: phone || undefined,
        role: 'admin',
      });

      console.log('\n✅ Admin user created successfully!');
      console.log('\n========================================');
      console.log('Admin Credentials:');
      console.log(`Name: ${admin.name}`);
      console.log(`Email: ${admin.email}`);
      console.log(`Role: ${admin.role}`);
      console.log('========================================');
      console.log('\n⚠️  IMPORTANT: Keep these credentials secure!');
      console.log('You can now login to admin panel with these credentials.\n');
    }

    rl.close();
    process.exit();
  } catch (error) {
    console.error('\n❌ Error creating admin user:', error.message);
    rl.close();
    process.exit(1);
  }
};

createAdmin();
