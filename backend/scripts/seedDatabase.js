import Product from '../models/Product.js';
import User from '../models/User.js';

const seedDatabase = async () => {
  try {
    console.log('Starting database seed...');

    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({});

    // Create admin user
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@shopify.com',
      password: 'Admin@123',
      role: 'admin',
      phone: '+1-800-000-0000',
      isActive: true,
    });

    // Create sample users
    const sampleUser = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'Password@123',
      role: 'user',
      phone: '+1-555-000-0000',
      address: {
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipcode: '10001',
        country: 'USA',
      },
    });

    console.log('✅ Users created');

    // Create sample products
    const products = [
      {
        name: 'Wireless Headphones',
        description: 'Premium noise-cancelling wireless headphones with 30-hour battery life',
        price: 199.99,
        discountPrice: 149.99,
        category: 'Electronics',
        stock: 50,
        images: [
          'https://via.placeholder.com/400x300?text=Wireless+Headphones',
          'https://via.placeholder.com/400x300?text=Headphones+2',
        ],
        rating: 4.5,
        tags: ['electronics', 'audio', 'wireless'],
      },
      {
        name: 'Smart Watch',
        description: 'Feature-rich smartwatch with health tracking and notifications',
        price: 299.99,
        discountPrice: 249.99,
        category: 'Electronics',
        stock: 30,
        images: ['https://via.placeholder.com/400x300?text=Smart+Watch'],
        rating: 4.3,
        tags: ['electronics', 'wearable'],
      },
      {
        name: 'Running Shoes',
        description: 'Comfortable and durable running shoes for all terrains',
        price: 89.99,
        discountPrice: 69.99,
        category: 'Sports',
        stock: 75,
        images: ['https://via.placeholder.com/400x300?text=Running+Shoes'],
        rating: 4.2,
        tags: ['sports', 'shoes'],
      },
      {
        name: 'Yoga Mat',
        description: 'Non-slip yoga mat with carrying strap',
        price: 49.99,
        category: 'Sports',
        stock: 100,
        images: ['https://via.placeholder.com/400x300?text=Yoga+Mat'],
        rating: 4.0,
        tags: ['sports', 'yoga'],
      },
      {
        name: 'Coffee Maker',
        description: 'Programmable coffee maker with thermal carafe',
        price: 79.99,
        discountPrice: 59.99,
        category: 'Home & Garden',
        stock: 40,
        images: ['https://via.placeholder.com/400x300?text=Coffee+Maker'],
        rating: 4.4,
        tags: ['home', 'kitchen'],
      },
      {
        name: 'Desk Lamp',
        description: 'LED desk lamp with adjustable brightness',
        price: 39.99,
        category: 'Home & Garden',
        stock: 60,
        images: ['https://via.placeholder.com/400x300?text=Desk+Lamp'],
        rating: 4.1,
        tags: ['home', 'lighting'],
      },
      {
        name: 'Winter Jacket',
        description: 'Warm and stylish winter jacket',
        price: 129.99,
        discountPrice: 99.99,
        category: 'Fashion',
        stock: 25,
        images: ['https://via.placeholder.com/400x300?text=Winter+Jacket'],
        rating: 4.6,
        tags: ['fashion', 'clothing', 'winter'],
      },
      {
        name: 'Sunglasses',
        description: 'UV protection sunglasses with polarized lenses',
        price: 149.99,
        category: 'Fashion',
        stock: 80,
        images: ['https://via.placeholder.com/400x300?text=Sunglasses'],
        rating: 4.2,
        tags: ['fashion', 'accessories'],
      },
    ];

    await Product.insertMany(products);
    console.log('✅ Products created');

    console.log('✅ Database seed completed successfully!');
    console.log('Admin credentials:');
    console.log('Email: admin@shopify.com');
    console.log('Password: Admin@123');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

export default seedDatabase;
