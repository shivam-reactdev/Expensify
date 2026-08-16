const Category = require('../models/Category');

// @desc    Get user + system default categories
// @route   GET /api/categories
exports.getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find({
      $or: [{ userId: req.user._id }, { isDefault: true }],
    }).sort({ isDefault: -1, name: 1 });

    res.status(200).json({
      success: true,
      count: categories.length,
      data: categories,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create custom category
// @route   POST /api/categories
exports.createCategory = async (req, res, next) => {
  try {
    const { name, icon, color, type } = req.body;

    const existing = await Category.findOne({
      userId: req.user._id,
      name: { $regex: new RegExp(`^${name.trim()}$`, 'i') },
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'A category with this name already exists.',
      });
    }

    const category = await Category.create({
      userId: req.user._id,
      name: name.trim(),
      icon: icon || 'tag',
      color: color || '#64748b',
      type: type || 'expense',
      isDefault: false,
    });

    res.status(201).json({ success: true, data: category });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete custom category
// @route   DELETE /api/categories/:id
exports.deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findOne({
      _id: req.params.id,
      userId: req.user._id, // Enforce ownership
      isDefault: false, // Disallow deleting system categories
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Custom category not found or cannot be deleted.',
      });
    }

    await category.deleteOne();
    res.status(200).json({ success: true, message: 'Category deleted successfully.' });
  } catch (error) {
    next(error);
  }
};