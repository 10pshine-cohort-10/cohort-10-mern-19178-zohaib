const noteService = require('../services/noteService');

function handleError(res, err) {
  const status = err.message === 'Note not found' ? 404 : 500;
  res.status(status).json({ message: err.message });
}

function validate(body) {
  const { title, content } = body || {};
  if (typeof title !== 'string' || !title.trim()) {
    return { error: 'Title is required' };
  }
  if (content !== undefined && typeof content !== 'string') {
    return { error: 'Content must be a string' };
  }
  return { title: title.trim(), content: content || '' };
}

async function getAll(req, res) {
  try {
    res.json(await noteService.getAll(req.user.id));
  } catch (err) {
    handleError(res, err);
  }
}

async function getOne(req, res) {
  try {
    res.json(await noteService.getOne(req.params.id, req.user.id));
  } catch (err) {
    handleError(res, err);
  }
}

async function create(req, res) {
  try {
    const data = validate(req.body);
    if (data.error) {
      return res.status(400).json({ message: data.error });
    }
    const note = await noteService.create(req.user.id, data.title, data.content);
    res.status(201).json(note);
  } catch (err) {
    handleError(res, err);
  }
}

async function update(req, res) {
  try {
    const data = validate(req.body);
    if (data.error) {
      return res.status(400).json({ message: data.error });
    }
    const note = await noteService.update(req.params.id, req.user.id, data.title, data.content);
    res.json(note);
  } catch (err) {
    handleError(res, err);
  }
}

async function remove(req, res) {
  try {
    await noteService.remove(req.params.id, req.user.id);
    res.status(204).send();
  } catch (err) {
    handleError(res, err);
  }
}

module.exports = { getAll, getOne, create, update, remove };