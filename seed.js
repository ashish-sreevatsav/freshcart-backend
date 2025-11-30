require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDatabase = require('./config/database');
const User = require('./models/User');
const Category = require('./models/Category');
const Product = require('./models/Product');

const seedData = async () => {
  try {
    await connectDatabase();

    // Clear existing data
    await User.deleteMany();
    await Category.deleteMany();
    await Product.deleteMany();

    console.log('✓ Data cleared!');

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@freshcart.com',
      password: 'admin123',
      role: 'admin',
      phone: '1234567890',
    });

    // Create test user
    const user = await User.create({
      name: 'John Doe',
      email: 'user@freshcart.com',
      password: 'user123',
      role: 'user',
      phone: '9876543210',
      addresses: [
        {
          addressType: 'home',
          street: '123 Main St',
          city: 'New York',
          state: 'NY',
          postalCode: '10001',
          country: 'USA',
          isDefault: true,
        },
      ],
    });

    console.log('✓ Users created!');

    // Create categories (using .create() to trigger pre-save hooks)
    const categoryData = [
      {
        name: 'Fruits & Vegetables',
        description: 'Fresh fruits and vegetables',
      },
      { name: 'Dairy & Eggs', description: 'Milk, cheese, eggs, and more' },
      { name: 'Bakery', description: 'Bread, cakes, and pastries' },
      { name: 'Beverages', description: 'Juices, sodas, and drinks' },
      { name: 'Snacks', description: 'Chips, cookies, and snacks' },
      { name: 'Meat & Seafood', description: 'Fresh meat and seafood' },
      {
        name: 'Pantry Staples',
        description: 'Rice, pasta, oils, and spices',
      },
      {
        name: 'Frozen Foods',
        description: 'Frozen vegetables, meals, and desserts',
      },
      { name: 'Personal Care', description: 'Soaps, shampoos, and hygiene' },
      { name: 'Household', description: 'Cleaning supplies and essentials' },
    ];

    const categories = [];
    for (const cat of categoryData) {
      const category = await Category.create(cat);
      categories.push(category);
    }

    console.log('✓ Categories created!');

    // Create products
    const products = [
      {
        name: 'Fresh Apples',
        description:
          'Crisp and sweet red apples, perfect for snacking or baking. Grown locally with care.',
        price: 3.99,
        discountPrice: 2.99,
        category: categories[0]._id,
        brand: 'Fresh Farm',
        unit: 'lb',
        unitValue: 1,
        stock: 100,
        rating: 4.5,
        numReviews: 25,
        isFeatured: true,
        tags: ['fresh', 'organic', 'fruits'],
      },
      {
        name: 'Organic Bananas',
        description:
          'Yellow ripe bananas packed with potassium. Perfect for smoothies and breakfast.',
        price: 1.99,
        category: categories[0]._id,
        brand: 'Organic Choice',
        unit: 'lb',
        unitValue: 1,
        stock: 150,
        rating: 4.8,
        numReviews: 40,
        isFeatured: true,
        tags: ['fresh', 'organic', 'fruits'],
      },
      {
        name: 'Fresh Carrots',
        description:
          'Crunchy orange carrots rich in vitamins. Great for salads and cooking.',
        price: 2.49,
        category: categories[0]._id,
        brand: 'Garden Fresh',
        unit: 'lb',
        unitValue: 1,
        stock: 80,
        rating: 4.6,
        numReviews: 18,
        tags: ['fresh', 'vegetables', 'organic'],
      },
      {
        name: 'Whole Milk',
        description:
          'Fresh whole milk 1 gallon. Rich and creamy from grass-fed cows.',
        price: 4.49,
        category: categories[1]._id,
        brand: 'Dairy Best',
        unit: 'gallon',
        unitValue: 1,
        stock: 75,
        rating: 4.6,
        numReviews: 30,
        tags: ['dairy', 'fresh'],
      },
      {
        name: 'Large Eggs',
        description:
          'Farm fresh large eggs - 12 count. Grade A quality from free-range chickens.',
        price: 3.99,
        discountPrice: 3.49,
        category: categories[1]._id,
        brand: 'Farm Fresh',
        unit: 'dozen',
        unitValue: 12,
        stock: 200,
        rating: 4.9,
        numReviews: 55,
        isFeatured: true,
        tags: ['eggs', 'fresh', 'protein'],
      },
      {
        name: 'Cheddar Cheese',
        description: 'Sharp cheddar cheese block, aged to perfection. 8 oz.',
        price: 5.99,
        category: categories[1]._id,
        brand: 'Cheese Master',
        unit: 'oz',
        unitValue: 8,
        stock: 60,
        rating: 4.7,
        numReviews: 22,
        tags: ['dairy', 'cheese'],
      },
      {
        name: 'White Bread',
        description:
          'Soft white sandwich bread, freshly baked daily. 20 oz loaf.',
        price: 2.49,
        category: categories[2]._id,
        brand: "Baker's Best",
        unit: 'loaf',
        unitValue: 1,
        stock: 80,
        rating: 4.3,
        numReviews: 20,
        tags: ['bakery', 'bread'],
      },
      {
        name: 'Croissants',
        description:
          'Buttery, flaky croissants. Pack of 4. Perfect for breakfast.',
        price: 4.99,
        discountPrice: 3.99,
        category: categories[2]._id,
        brand: 'French Bakery',
        unit: 'pcs',
        unitValue: 4,
        stock: 45,
        rating: 4.8,
        numReviews: 32,
        isFeatured: true,
        tags: ['bakery', 'pastry', 'french'],
      },
      {
        name: 'Orange Juice',
        description:
          'Fresh squeezed orange juice 64 oz. No added sugar, 100% pure.',
        price: 5.99,
        category: categories[3]._id,
        brand: 'Sunny Day',
        unit: 'oz',
        unitValue: 64,
        stock: 90,
        rating: 4.7,
        numReviews: 35,
        tags: ['beverage', 'juice', 'fresh'],
      },
      {
        name: 'Cola Soda',
        description: 'Classic cola soda. 2-liter bottle. Refreshing taste.',
        price: 2.99,
        category: categories[3]._id,
        brand: 'Fizzy Drinks',
        unit: 'liter',
        unitValue: 2,
        stock: 120,
        rating: 4.4,
        numReviews: 28,
        tags: ['beverage', 'soda', 'carbonated'],
      },
      {
        name: 'Potato Chips',
        description:
          'Classic salted potato chips. 8 oz bag. Crispy and delicious.',
        price: 3.49,
        discountPrice: 2.99,
        category: categories[4]._id,
        brand: 'Crispy Snacks',
        unit: 'oz',
        unitValue: 8,
        stock: 120,
        rating: 4.4,
        numReviews: 45,
        tags: ['snacks', 'chips', 'salty'],
      },
      {
        name: 'Chocolate Cookies',
        description: 'Double chocolate chip cookies. 12 oz package.',
        price: 4.49,
        category: categories[4]._id,
        brand: 'Sweet Treats',
        unit: 'oz',
        unitValue: 12,
        stock: 85,
        rating: 4.6,
        numReviews: 38,
        tags: ['snacks', 'cookies', 'chocolate', 'sweet'],
      },
      {
        name: 'Chicken Breast',
        description:
          'Fresh boneless skinless chicken breast. High quality protein.',
        price: 7.99,
        category: categories[5]._id,
        brand: 'Premium Meat',
        unit: 'lb',
        unitValue: 1,
        stock: 50,
        rating: 4.8,
        numReviews: 28,
        isFeatured: true,
        tags: ['meat', 'chicken', 'protein', 'fresh'],
      },
      {
        name: 'Atlantic Salmon',
        description:
          'Fresh wild-caught Atlantic salmon fillets. Rich in omega-3.',
        price: 12.99,
        category: categories[5]._id,
        brand: 'Ocean Fresh',
        unit: 'lb',
        unitValue: 1,
        stock: 35,
        rating: 4.9,
        numReviews: 42,
        isFeatured: true,
        tags: ['seafood', 'fish', 'salmon', 'fresh'],
      },
      {
        name: 'Basmati Rice',
        description:
          'Premium long grain basmati rice. 5 lb bag. Aromatic and fluffy.',
        price: 9.99,
        category: categories[6]._id,
        brand: 'Royal Grain',
        unit: 'lb',
        unitValue: 5,
        stock: 60,
        rating: 4.9,
        numReviews: 50,
        tags: ['rice', 'pantry', 'staple'],
      },
      {
        name: 'Olive Oil',
        description: 'Extra virgin olive oil. 16 oz bottle. Cold pressed.',
        price: 11.99,
        category: categories[6]._id,
        brand: 'Mediterranean Gold',
        unit: 'oz',
        unitValue: 16,
        stock: 70,
        rating: 4.8,
        numReviews: 35,
        tags: ['oil', 'pantry', 'cooking'],
      },
      {
        name: 'Pasta Spaghetti',
        description: 'Italian pasta spaghetti. 1 lb box. Authentic taste.',
        price: 2.99,
        category: categories[6]._id,
        brand: 'Pasta Italia',
        unit: 'lb',
        unitValue: 1,
        stock: 100,
        rating: 4.5,
        numReviews: 24,
        tags: ['pasta', 'pantry', 'italian'],
      },
      {
        name: 'Frozen Pizza',
        description:
          'Deluxe cheese frozen pizza. 12 inch. Ready in 15 minutes.',
        price: 6.99,
        discountPrice: 5.99,
        category: categories[7]._id,
        brand: 'Quick Meal',
        unit: 'pcs',
        unitValue: 1,
        stock: 70,
        rating: 4.5,
        numReviews: 38,
        tags: ['frozen', 'pizza', 'quick meal'],
      },
      {
        name: 'Frozen Vegetables Mix',
        description:
          'Mixed frozen vegetables. 16 oz bag. Carrots, peas, corn, beans.',
        price: 3.49,
        category: categories[7]._id,
        brand: 'Frozen Fresh',
        unit: 'oz',
        unitValue: 16,
        stock: 95,
        rating: 4.4,
        numReviews: 26,
        tags: ['frozen', 'vegetables', 'healthy'],
      },
      {
        name: 'Hand Soap',
        description:
          'Antibacterial hand soap. 16 oz pump bottle. Fresh scent.',
        price: 3.99,
        category: categories[8]._id,
        brand: 'Clean Hands',
        unit: 'oz',
        unitValue: 16,
        stock: 110,
        rating: 4.6,
        numReviews: 31,
        tags: ['personal care', 'hygiene', 'soap'],
      },
      {
        name: 'Shampoo',
        description: 'Moisturizing shampoo for all hair types. 12 oz bottle.',
        price: 5.99,
        category: categories[8]._id,
        brand: 'Hair Care Pro',
        unit: 'oz',
        unitValue: 12,
        stock: 75,
        rating: 4.5,
        numReviews: 29,
        tags: ['personal care', 'shampoo', 'hair'],
      },
      {
        name: 'Laundry Detergent',
        description:
          'Powerful laundry detergent. 64 oz. Fresh clean scent. 40 loads.',
        price: 12.99,
        category: categories[9]._id,
        brand: 'Clean Pro',
        unit: 'oz',
        unitValue: 64,
        stock: 55,
        rating: 4.7,
        numReviews: 44,
        tags: ['household', 'laundry', 'cleaning'],
      },
      {
        name: 'Paper Towels',
        description: 'Absorbent paper towels. Pack of 6 rolls.',
        price: 8.99,
        discountPrice: 7.49,
        category: categories[9]._id,
        brand: 'Soft Plus',
        unit: 'pcs',
        unitValue: 6,
        stock: 90,
        rating: 4.5,
        numReviews: 36,
        tags: ['household', 'paper', 'cleaning'],
      },
    ];

    // Create products one by one to trigger pre-save hooks
    for (const product of products) {
      await Product.create(product);
    }

    console.log('✓ Products created!');
    console.log('\n========================================');
    console.log('🎉 Data seeding completed successfully!');
    console.log('========================================');
    console.log('\n📧 Sample Login Credentials:');
    console.log('   Admin: admin@freshcart.com / admin123');
    console.log('   User:  user@freshcart.com / user123');
    console.log('\n📊 Database Statistics:');
    console.log(`   Users: 2`);
    console.log(`   Categories: ${categories.length}`);
    console.log(`   Products: ${products.length}`);
    console.log('========================================\n');

    process.exit();
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
