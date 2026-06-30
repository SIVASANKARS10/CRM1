import Activity from '../models/Activity.js';

// @route   GET /api/activities?lead=:leadId
// @access  Private
export async function getActivities(req, res, next) {
  try {
    const filter = {};
    if (req.query.lead) filter.lead = req.query.lead;
    const activities = await Activity.find(filter)
      .populate('createdBy', 'name')
      .populate('lead', 'name company')
      .sort({ createdAt: -1 })
      .limit(Number(req.query.limit) || 50);
    res.json({ activities });
  } catch (err) {
    next(err);
  }
}

// @route   POST /api/activities
// @access  Private
export async function createActivity(req, res, next) {
  try {
    const activity = await Activity.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ activity });
  } catch (err) {
    next(err);
  }
}
