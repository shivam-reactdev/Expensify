const mongoose = require('mongoose');
const Transaction = require('../models/Transaction');

// @desc    Get dashboard summary (Lifetime balance, current month stats, recent transactions)
// @route   GET /api/dashboard/summary
exports.getDashboardSummary = async (req, res, next) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user._id);

    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);

    const [summaryResult, recentTransactions, monthlyCategorySpending] = await Promise.all([
      // 1. Overall & Current Month Totals
      Transaction.aggregate([
        { $match: { userId } },
        {
          $facet: {
            lifetime: [
              {
                $group: {
                  _id: null,
                  totalIncome: {
                    $sum: { $cond: [{ $eq: ['$type', 'income'] }, '$amount', 0] },
                  },
                  totalExpense: {
                    $sum: { $cond: [{ $eq: ['$type', 'expense'] }, '$amount', 0] },
                  },
                },
              },
            ],
            currentMonth: [
              {
                $match: {
                  date: { $gte: startOfMonth, $lte: endOfMonth },
                },
              },
              {
                $group: {
                  _id: null,
                  monthIncome: {
                    $sum: { $cond: [{ $eq: ['$type', 'income'] }, '$amount', 0] },
                  },
                  monthExpense: {
                    $sum: { $cond: [{ $eq: ['$type', 'expense'] }, '$amount', 0] },
                  },
                },
              },
            ],
          },
        },
      ]),

      // 2. 5 Most Recent Transactions
      Transaction.find({ userId })
        .populate('categoryId', 'name icon color type')
        .sort({ date: -1 })
        .limit(5),

      // 3. Top 4 spending categories for the current month
      Transaction.aggregate([
        {
          $match: {
            userId,
            type: 'expense',
            date: { $gte: startOfMonth, $lte: endOfMonth },
          },
        },
        {
          $group: {
            _id: '$categoryId',
            totalSpent: { $sum: '$amount' },
            count: { $sum: 1 },
          },
        },
        { $sort: { totalSpent: -1 } },
        { $limit: 4 },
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
            totalSpent: 1,
            count: 1,
          },
        },
      ]),
    ]);

    const lifetimeStats = summaryResult[0].lifetime[0] || { totalIncome: 0, totalExpense: 0 };
    const monthStats = summaryResult[0].currentMonth[0] || { monthIncome: 0, monthExpense: 0 };

    const totalBalance = lifetimeStats.totalIncome - lifetimeStats.totalExpense;
    const netSavingsThisMonth = monthStats.monthIncome - monthStats.monthExpense;

    res.status(200).json({
      success: true,
      data: {
        balance: {
          totalBalance,
          totalIncome: lifetimeStats.totalIncome,
          totalExpense: lifetimeStats.totalExpense,
        },
        currentMonth: {
          income: monthStats.monthIncome,
          expense: monthStats.monthExpense,
          netSavings: netSavingsThisMonth,
          savingsRate: monthStats.monthIncome > 0 
            ? Math.round((netSavingsThisMonth / monthStats.monthIncome) * 100) 
            : 0,
        },
        topCategoriesThisMonth: monthlyCategorySpending,
        recentTransactions,
      },
    });
  } catch (error) {
    next(error);
  }
};