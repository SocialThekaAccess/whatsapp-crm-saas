const Membership = require('../models/Membership');
const Workspace = require('../models/Workspace');

exports.requireWorkspace = async (req, res, next) => {
  try {
    if (!req.workspaceId) {
      return res.status(400).json({ success: false, message: 'No workspace in token' });
    }

    const workspace = await Workspace.findById(req.workspaceId);
    if (!workspace || !workspace.isActive) {
      return res.status(403).json({ success: false, message: 'Workspace not found or inactive' });
    }

    // Verify user is a member of this workspace
    const membership = await Membership.findOne({
      workspace: req.workspaceId,
      user: req.userId,
      status: 'active',
    });
    if (!membership && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied to this workspace' });
    }

    req.workspace = workspace;
    req.memberRole = membership?.role;
    next();
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
