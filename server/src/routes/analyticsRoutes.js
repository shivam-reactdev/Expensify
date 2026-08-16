const express = require('express');
const router = express.Router();
const {
  getCategoryBreakdown,
  getMonthlyTrends,
  getDailySpending,
} = require('../controllers/analyticsController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/categories', getCategoryBreakdown);
router.get('/monthly', getMonthlyTrends);
router.get('/daily', getDailySpending);

module.exports = router;