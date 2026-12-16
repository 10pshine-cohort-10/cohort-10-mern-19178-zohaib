const authService = require('../services/authService');

async function signup(req, res) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' });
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
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }
    const result = await authService.login(email, password);
    res.json(result);
    
  } catch (err) {
    const status = err.message === 'Invalid credentials' ? 401 : 500;
    res.status(status).json({ message: err.message });

  }
}

module.exports = { signup, login };