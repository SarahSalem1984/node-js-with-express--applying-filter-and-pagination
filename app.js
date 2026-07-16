// app.js
const express = require('express');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');

const app = express();
const PORT = 3000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());

// Use product routes
app.use('/api/v1/products', productRoutes);

// Insert sample data if collection is empty
const Product = require('./models/Product');

const insertSampleData = async () => {
  const count = await Product.countDocuments();
  if (count === 0) {
    await Product.insertMany([
      { name: 'Laptop', category: 'electronics', price: 999, inStock: true },
      { name: 'Smartphone', category: 'electronics', price: 699, inStock: false },
      { name: 'T-Shirt', category: 'clothing', price: 20, inStock: true },
      { name: 'Jeans', category: 'clothing', price: 40, inStock: true },
      { name: 'Headphones', category: 'electronics', price: 199, inStock: true },
      { name: 'Blender', category: 'home appliances', price: 50, inStock: false },
      { name: 'Microwave', category: 'home appliances', price: 150, inStock: true },
    ]);
    console.log('Sample data inserted.');
  }
};

// Call insertSampleData once on server start
insertSampleData().then(() => {
  // Start server after data insertion
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
});