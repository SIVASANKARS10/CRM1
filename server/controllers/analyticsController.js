import Lead from '../models/Lead.js';
import User from '../models/User.js';

// @route   GET /api/analytics/monthly
// @access  Private
export async function getMonthlyTrends(req, res, next) {
  try {
    const data = await Lead.aggregate([
      {
        $group: {
          _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
          leads: { $sum: 1 },
          revenue: { $sum: '$value' },
          converted: { $sum: { $cond: [{ $eq: ['$status', 'converted'] }, 1, 0] } },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);
    res.json({ monthly: data });
  } catch (err) {
    next(err);
  }
}

// @route   GET /api/analytics/sources
// @access  Private
export async function getSourceBreakdown(req, res, next) {
  try {
    const data = await Lead.aggregate([
      { $group: { _id: '$source', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);
    res.json({ sources: data });
  } catch (err) {
    next(err);
  }
}

// @route   GET /api/analytics/pipeline
// @access  Private
export async function getPipelineBreakdown(req, res, next) {
  try {
    const data = await Lead.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 }, value: { $sum: '$value' } } },
    ]);
    res.json({ pipeline: data });
  } catch (err) {
    next(err);
  }
}

// @route   GET /api/analytics/team
// @access  Private (admin, manager)
export async function getTeamPerformance(req, res, next) {
  try {
    const users = await User.find({ isActive: true });
    const data = await Promise.all(
      users.map(async (u) => {
        const leads = await Lead.countDocuments({ assignedTo: u._id });
        const converted = await Lead.countDocuments({ assignedTo: u._id, status: 'converted' });
        const revenue = await Lead.aggregate([
          { $match: { assignedTo: u._id, status: 'converted' } },
          { $group: { _id: null, total: { $sum: '$value' } } },
        ]);
        return {
          name: u.name,
          leads,
          converted,
          revenue: revenue[0]?.total || 0,
          rate: leads ? Math.round((converted / leads) * 100) : 0,
        };
      })
    );
    res.json({ team: data });
  } catch (err) {
    next(err);
  }
}
