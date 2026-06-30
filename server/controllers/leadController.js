import Lead from '../models/Lead.js';
import Activity from '../models/Activity.js';
import Notification from '../models/Notification.js';

// @route   GET /api/leads
// @access  Private
export async function getLeads(req, res, next) {
  try {
    const {
      search, status, priority, source, industry, assignedTo,
      sortBy = 'createdAt', sortDir = 'desc', page = 1, limit = 10,
    } = req.query;

    const filter = {};
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (source) filter.source = source;
    if (industry) filter.industry = industry;
    if (assignedTo) filter.assignedTo = assignedTo;
    if (search) filter.$text = { $search: search };

    // Non-admins/managers only see their own leads
    if (req.user.role === 'executive') filter.assignedTo = req.user._id;

    const skip = (Number(page) - 1) * Number(limit);
    const sort = { [sortBy]: sortDir === 'asc' ? 1 : -1 };

    const [leads, total] = await Promise.all([
      Lead.find(filter).populate('assignedTo', 'name email').sort(sort).skip(skip).limit(Number(limit)),
      Lead.countDocuments(filter),
    ]);

    res.json({ leads, total, page: Number(page), totalPages: Math.ceil(total / Number(limit)) });
  } catch (err) {
    next(err);
  }
}

// @route   GET /api/leads/:id
// @access  Private
export async function getLead(req, res, next) {
  try {
    const lead = await Lead.findById(req.params.id).populate('assignedTo', 'name email');
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    res.json({ lead });
  } catch (err) {
    next(err);
  }
}

// @route   POST /api/leads
// @access  Private
export async function createLead(req, res, next) {
  try {
    const lead = await Lead.create(req.body);
    await Activity.create({
      lead: lead._id,
      type: 'note',
      title: 'Lead Created',
      description: `${lead.name} from ${lead.company} added to the pipeline`,
      createdBy: req.user._id,
    });
    if (lead.assignedTo) {
      await Notification.create({
        user: lead.assignedTo,
        type: 'lead_assigned',
        title: 'New Lead Assigned',
        message: `${lead.name} from ${lead.company} has been assigned to you`,
        link: `/leads/${lead._id}`,
      });
    }
    res.status(201).json({ lead });
  } catch (err) {
    next(err);
  }
}

// @route   PUT /api/leads/:id
// @access  Private
export async function updateLead(req, res, next) {
  try {
    const existing = await Lead.findById(req.params.id);
    if (!existing) return res.status(404).json({ message: 'Lead not found' });

    const statusChanged = req.body.status && req.body.status !== existing.status;
    const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });

    if (statusChanged) {
      await Activity.create({
        lead: lead._id,
        type: 'status_change',
        title: 'Status Updated',
        description: `Status changed from "${existing.status}" to "${lead.status}"`,
        createdBy: req.user._id,
      });
      if (lead.status === 'converted' && lead.assignedTo) {
        await Notification.create({
          user: lead.assignedTo,
          type: 'lead_converted',
          title: 'Deal Closed! 🎉',
          message: `${lead.name} from ${lead.company} was converted`,
          link: `/leads/${lead._id}`,
        });
      }
    }
    res.json({ lead });
  } catch (err) {
    next(err);
  }
}

// @route   DELETE /api/leads/:id
// @access  Private (admin, manager)
export async function deleteLead(req, res, next) {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    res.json({ message: 'Lead deleted successfully' });
  } catch (err) {
    next(err);
  }
}

// @route   POST /api/leads/bulk-delete
// @access  Private (admin, manager)
export async function bulkDeleteLeads(req, res, next) {
  try {
    const { ids } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ message: 'ids array is required' });
    }
    const result = await Lead.deleteMany({ _id: { $in: ids } });
    res.json({ message: `${result.deletedCount} leads deleted` });
  } catch (err) {
    next(err);
  }
}

// @route   POST /api/leads/bulk-assign
// @access  Private (admin, manager)
export async function bulkAssignLeads(req, res, next) {
  try {
    const { ids, assignedTo } = req.body;
    if (!Array.isArray(ids) || ids.length === 0 || !assignedTo) {
      return res.status(400).json({ message: 'ids array and assignedTo are required' });
    }
    await Lead.updateMany({ _id: { $in: ids } }, { assignedTo });
    res.json({ message: `${ids.length} leads reassigned` });
  } catch (err) {
    next(err);
  }
}

// @route   GET /api/leads/stats/summary
// @access  Private
export async function getLeadStats(req, res, next) {
  try {
    const filter = req.user.role === 'executive' ? { assignedTo: req.user._id } : {};

    const [statusCounts, totalValue, converted] = await Promise.all([
      Lead.aggregate([{ $match: filter }, { $group: { _id: '$status', count: { $sum: 1 } } }]),
      Lead.aggregate([{ $match: filter }, { $group: { _id: null, total: { $sum: '$value' } } }]),
      Lead.countDocuments({ ...filter, status: 'converted' }),
    ]);

    const totalLeads = await Lead.countDocuments(filter);
    const statusMap = statusCounts.reduce((acc, s) => ({ ...acc, [s._id]: s.count }), {});

    res.json({
      totalLeads,
      newLeads: statusMap.new || 0,
      contacted: statusMap.contacted || 0,
      qualified: statusMap.qualified || 0,
      proposalSent: statusMap.proposal || 0,
      negotiation: statusMap.negotiation || 0,
      converted: statusMap.converted || 0,
      lost: statusMap.lost || 0,
      totalRevenue: totalValue[0]?.total || 0,
      conversionRate: totalLeads ? ((converted / totalLeads) * 100).toFixed(1) : 0,
    });
  } catch (err) {
    next(err);
  }
}
