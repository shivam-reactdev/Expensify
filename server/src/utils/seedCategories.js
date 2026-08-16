const Category = require('../models/Category');

const DEFAULT_CATEGORIES = [
  { name: 'Food & Dining', icon: 'utensils', color: '#f97316', type: 'expense' },
  { name: 'Transport', icon: 'car', color: '#06b6d4', type: 'expense' },
  { name: 'Shopping', icon: 'shopping-bag', color: '#ec4899', type: 'expense' },
  { name: 'Rent & Housing', icon: 'home', color: '#8b5cf6', type: 'expense' },
  { name: 'Bills & Utilities', icon: 'zap', color: '#eab308', type: 'expense' },
  { name: 'Education', icon: 'graduation-cap', color: '#3b82f6', type: 'expense' },
  { name: 'Health & Medical', icon: 'heart-pulse', color: '#ef4444', type: 'expense' },
  { name: 'Entertainment', icon: 'film', color: '#a855f7', type: 'expense' },
  { name: 'Travel', icon: 'plane', color: '#14b8a6', type: 'expense' },
  { name: 'Subscriptions', icon: 'tv', color: '#6366f1', type: 'expense' },
  { name: 'Salary', icon: 'briefcase', color: '#22c55e', type: 'income' },
  { name: 'Investments', icon: 'trending-up', color: '#10b981', type: 'income' },
  { name: 'Freelance & Bonus', icon: 'award', color: '#84cc16', type: 'income' },
  { name: 'Other', icon: 'more-horizontal', color: '#64748b', type: 'both' },
];

const seedDefaultCategories = async () => {
  try {
    const count = await Category.countDocuments({ isDefault: true });
    if (count === 0) {
      const formatted = DEFAULT_CATEGORIES.map((cat) => ({
        ...cat,
        userId: null,
        isDefault: true,
      }));
      await Category.insertMany(formatted);
      console.log('📦 System default categories seeded successfully.');
    }
  } catch (error) {
    console.error('❌ Failed to seed default categories:', error.message);
  }
};

module.exports = seedDefaultCategories;