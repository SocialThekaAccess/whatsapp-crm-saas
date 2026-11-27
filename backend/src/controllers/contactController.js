const Contact = require('../models/Contact');
const { success, error } = require('../utils/responseHandler');

exports.getAll = async (req, res) => {
  try {
    const { search, tag, page = 1, limit = 20 } = req.query;
    const filter = { workspace: req.workspaceId };
    if (search) filter.$or = [{ name: new RegExp(search, 'i') }, { phone: new RegExp(search, 'i') }];
    if (tag) filter.tags = tag;
    const contacts = await Contact.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(Number(limit));
    const total = await Contact.countDocuments(filter);
    return success(res, { contacts, total, page: Number(page) });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getById = async (req, res) => {
  try {
    const contact = await Contact.findOne({ _id: req.params.id, workspace: req.workspaceId });
    if (!contact) return error(res, 'Contact not found', 404);
    return success(res, { contact });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.create = async (req, res) => {
  try {
    const contact = await Contact.create({ ...req.body, workspace: req.workspaceId });
    return success(res, { contact }, 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.update = async (req, res) => {
  try {
    const contact = await Contact.findOneAndUpdate({ _id: req.params.id, workspace: req.workspaceId }, req.body, { new: true });
    if (!contact) return error(res, 'Contact not found', 404);
    return success(res, { contact });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.remove = async (req, res) => {
  try {
    await Contact.findOneAndDelete({ _id: req.params.id, workspace: req.workspaceId });
    return success(res, { message: 'Contact deleted.' });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.importContacts = async (req, res) => {
  try {
    const contacts = req.body.contacts.map((c) => ({ ...c, workspace: req.workspaceId }));
    const result = await Contact.insertMany(contacts, { ordered: false });
    return success(res, { imported: result.length }, 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};
