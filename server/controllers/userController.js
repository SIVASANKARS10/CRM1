import User from '../models/User.js';
import Lead from '../models/Lead.js';

// @route   GET /api/users
// @access  Private
export async function getUsers(req, res, next) {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    // Attach computed lead stats
    const enriched = await Promise.all(
      users.map(async (u) => {
        const leadsCount = await Lead.countDocuments({ assignedTo: u._id });
        const convertedCount = await Lead.countDocuments({ assignedTo: u._id, status: 'converted' });
        return { ...u.toSafeObject(), leadsCount, convertedCount };
      })
    );
    res.json({ users: enriched });
  } catch (err) {
    next(err);
  }
}

// @route   POST /api/users/invite
// @access  Private (admin)
export async function inviteUser(req, res, next) {
  try {
    const { name, email, role, department, phone } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ message: 'A user with this email already exists' });

    // Generate a temporary password; in production you'd email a setup link instead
    const tempPassword = Math.random().toString(36).slice(-10);
    const user = await User.create({ name, email, password: tempPassword, role, department, phone });

    // TODO: send invitation email with a password-setup link
    res.status(201).json({ user: user.toSafeObject(), tempPassword });
  } catch (err) {
    next(err);
  }
}

// @route   PUT /api/users/:id
// @access  Private (admin or self)
export async function updateUser(req, res, next) {
  try {
    if (req.user.role !== 'admin' && req.user._id.toString() !== req.params.id) {
      return res.status(403).json({ message: 'Not authorized to edit this user' });
    }
    const updates = { ...req.body };
    delete updates.password; // use separate endpoint for password changes
    const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user: user.toSafeObject() });
  } catch (err) {
    next(err);
  }
}

// @route   PUT /api/users/:id/toggle-active
// @access  Private (admin)
export async function toggleUserActive(req, res, next) {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.isActive = !user.isActive;
    await user.save();
    res.json({ user: user.toSafeObject() });
  } catch (err) {
    next(err);
  }
}
