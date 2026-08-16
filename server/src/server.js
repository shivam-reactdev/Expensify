require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');
const seedDefaultCategories = require('./utils/seedCategories');

const PORT = process.env.PORT || 5000;

connectDB().then(async () => {
  await seedDefaultCategories();
  
  app.listen(PORT, () => {
    console.log(`🚀 Expensify Server running on http://localhost:${PORT} [${process.env.NODE_ENV || 'development'} mode]`);
  });
});