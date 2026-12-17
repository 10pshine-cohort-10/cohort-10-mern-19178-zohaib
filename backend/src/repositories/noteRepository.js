const pool = require('../config/db');

async function findAllByUser(userId) {
  const [rows] = await pool.query(
    'SELECT * FROM notes WHERE user_id = ? ORDER BY updated_at DESC',
    [userId]
  );
  
  return rows;
}

async function findById(id, userId) {
  const [rows] = await pool.query(
    'SELECT * FROM notes WHERE id = ? AND user_id = ?',
    [id, userId]
  );
  return rows[0];
}

async function create(userId, title, content) {
  const [result] = await pool.query(
    'INSERT INTO notes (user_id, title, content) VALUES (?, ?, ?)',
    [userId, title, content]
  );
  return result.insertId;
}

async function update(id, userId, title, content) {
  const [result] = await pool.query(
    'UPDATE notes SET title = ?, content = ? WHERE id = ? AND user_id = ?',
    [title, content, id, userId]
  );
  return result.affectedRows;
}

async function remove(id, userId) {
  const [result] = await pool.query(
    'DELETE FROM notes WHERE id = ? AND user_id = ?',
    [id, userId]
  );
  return result.affectedRows;
}

module.exports = { findAllByUser, findById, create, update, remove };