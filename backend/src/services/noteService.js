const noteRepository = require('../repositories/noteRepository');

async function getAll(userId) {
  return noteRepository.findAllByUser(userId);
}

async function getOne(id, userId) {
  const note = await noteRepository.findById(id, userId);
  if (!note) throw new Error('Note not found');
  return note;
}

async function create(userId, title, content) {
  const id = await noteRepository.create(userId, title, content);
  return noteRepository.findById(id, userId);
}

async function update(id, userId, title, content) {
  const affected = await noteRepository.update(id, userId, title, content);
  if (!affected) throw new Error('Note not found');
  return noteRepository.findById(id, userId);
}

async function remove(id, userId) {
  const affected = await noteRepository.remove(id, userId);
  if (!affected) throw new Error('Note not found');
}

module.exports = { getAll, getOne, create, update, remove };