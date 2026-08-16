const mongoose = require('mongoose');
const Transaction = require('../models/Transaction');

// @desc    Get category-wise spending distribution
// @route   GET /api/analytics/categories
exports.getCategoryBreakdown = async (req, res, next) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user._id);
    const { startDate, endDate, type = 'expense' } = req.query;

    const matchQuery = { userId, type };

    if (startDate || endDate) {
      matchQuery.date = {};
      if (startDate) matchQuery.date.$gte = new Date(startDate);
      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        matchQuery.date.$lte = end;
      }
    }

    const breakdown = await Transaction.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: '$categoryId',
          totalAmount: { $sum: '$amount' },
          transactionCount: { $sum: 1 },
        },
      },
      { $sort: { totalAmount: -1 } },
      {
        $lookup: {
          from: 'categories',
          localField: '_id',
          foreignField: '_id',
          as: 'category',
        },
      },
      { $unwind: '$category' },
      {
        $project: {
          _id: 1,
          name: '$category.name',
          icon: '$category.icon',
          color: '$category.color',
          totalAmount: 1,
          transactionCount: 1,
        },
      },
    ]);

    const totalPeriodAmount = breakdown.reduce((sum, item) => sum + item.totalAmount, 0);

    const formattedData = breakdown.map((item) => ({
      ...item,
      percentage: totalPeriodAmount > 0 ? Number(((item.totalAmount / totalPeriodAmount) * 100).toFixed(1)) : 0,
    }));

    res.status(200).json({
      success: true,
      totalAmount: totalPeriodAmount,
      data: formattedData,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get monthly spending trend for the current year
// @route   GET /api/analytics/monthly
exports.getMonthlyTrends = async (req, res, next) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user._id);
    const year = parseInt(req.query.year, 10) || new Date().getFullYear();

    const startOfYear = new Date(year, 0, 1);
    const endOfYear = new Date(year, 11, 31, 23, 59, 59, 999);

    const monthlyData = await Transaction.aggregate([
      {
        $match: {
          userId,
          date: { $gte: startOfYear, $lte: endOfYear },
        },
      },
      {
        $group: {
          _id: {
            month: { $month: '$date' },
            type: '$type',
          },
          total: { $sum: '$amount' },
        },
      },
    ]);

    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    // Initialize standard 12-month array
    const result = monthNames.map((name, index) => ({
      month: name,
      monthIndex: index + 1,
      income: 0,
      expense: 0,
      net: 0,
    }));

    monthlyData.forEach((item) => {
      const monthIdx = item._id.month - 1;
      if (item._id.type === 'income') {
        result[monthIdx].income = item.total;
      } else if (item._id.type === 'expense') {
        result[monthIdx].expense = item.total;
      }
      result[monthIdx].net = result[monthIdx].income - result[monthIdx].expense;
    });

    res.status(200).json({
      success: true,
      year,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get daily spending trend for the last 30 days
// @route   GET /api/analytics/daily
exports.getDailySpending = async (req, res, next) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user._id);
    const days = parseInt(req.query.days, 10) || 30;

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    startDate.setHours(0, 0, 0, 0);

    const dailyData = await Transaction.aggregate([
      {
        $match: {
          userId,
          type: 'expense',
          date: { $gte: startDate },
        },
      },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
          totalSpent: { $sum: '$amount' },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
      {
        $project: {
          _id: 0,
          date: '$_id',
          totalSpent: 1,
          count: 1,
        },
      },
    ]);

    res.status(200).json({
      success: true,
      days,
      data: dailyData,
    });
  } catch (error) {
    next(error);
  }
};