const authService = require('../services/authService');

const MAX_PASSWORD_BYTES = 72;

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim() !== '';
}

function passwordTooLong(password) {
  return Buffer.byteLength(password, 'utf8') > MAX_PASSWORD_BYTES;
}

async function signup(req, res) {
  try {
    const { name, email, password } = req.body || {};
    if (!isNonEmptyString(name) || !isNonEmptyString(email) || !isNonEmptyString(password)) {
      return res.status(400).json({ message: 'Name, email and password are required' });
    }
    if (passwordTooLong(password)) {
      return res.status(400).json({ message: 'Password must be at most 72 bytes' });
    }
    const user = await authService.signup(name, email, password);
    res.status(201).json(user);
  } catch (err) {
    const status = err.message === 'Email already registered' ? 409 : 500;
    res.status(status).json({ message: err.message });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body || {};
    if (!isNonEmptyString(email) || !isNonEmptyString(password)) {
      return res.status(400).json({ message: 'Email and password are required' });
    }
    if (passwordTooLong(password)) {
      return res.status(400).json({ message: 'Password must be at most 72 bytes' });
    }
    const result = await authService.login(email, password);
    res.json(result);
  } catch (err) {
    const status = err.message === 'Invalid credentials' ? 401 : 500;
    res.status(status).json({ message: err.message });
  }
}

module.exports = { signup, login };