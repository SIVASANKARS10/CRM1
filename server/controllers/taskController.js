import Task from '../models/Task.js';

// @route   GET /api/tasks
// @access  Private
export async function getTasks(req, res, next) {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.lead) filter.lead = req.query.lead;
    if (req.user.role === 'executive') filter.assignedTo = req.user._id;

    const tasks = await Task.find(filter)
      .populate('assignedTo', 'name')
      .populate('lead', 'name company')
      .sort({ dueDate: 1 });
    res.json({ tasks });
  } catch (err) {
    next(err);
  }
}

// @route   POST /api/tasks
// @access  Private
export async function createTask(req, res, next) {
  try {
    const task = await Task.create({ ...req.body, assignedTo: req.body.assignedTo || req.user._id });
    res.status(201).json({ task });
  } catch (err) {
    next(err);
  }
}

// @route   PUT /api/tasks/:id
// @access  Private
export async function updateTask(req, res, next) {
  try {
    const updates = { ...req.body };
    if (updates.status === 'completed') updates.completedAt = new Date();
    const task = await Task.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ task });
  } catch (err) {
    next(err);
  }
}

// @route   DELETE /api/tasks/:id
// @access  Private
export async function deleteTask(req, res, next) {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted' });
  } catch (err) {
    next(err);
  }
}
