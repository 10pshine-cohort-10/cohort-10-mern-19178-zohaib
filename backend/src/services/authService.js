const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userRepository = require('../repositories/userRepository');

async function signup(name, email, password) {
  const existing = await userRepository.findByEmail(email);
  if (existing) {
    throw new Error('Email already registered');

  }

  const passwordHash = await bcrypt.hash(password, 10);
  const id = await userRepository.createUser(name, email, passwordHash);
  return { id, name, email };
}

async function login(email, password) {
  const user = await userRepository.findByEmail(email);
  if (!user) {
    throw new Error('Invalid credentials');
  }

  const match = await bcrypt.compare(password, user.password_hash);
  if (!match) {
    throw new Error('Invalid credentials');
  }

  const token = jwt.sign(
    { id: user.id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
    
  );
  return { token, user: { id: user.id, name: user.name, email: user.email } };
}

module.exports = { signup, login };