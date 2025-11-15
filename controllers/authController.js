const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Fixed admin credentials (as per requirement)
const ADMIN_EMAIL = 'admin@codesfortomorrow.com';
const ADMIN_PASSWORD = 'Admin123!@#'; // plain text for compare (we could hash but requirement fixed)

exports.login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'email and password required' });
  if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  const payload = { email: ADMIN_EMAIL, role: 'admin' };
  const token = jwt.sign(payload, process.env.JWT_SECRET || 'change_this_to_secure_secret', { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
  return res.json({ token });
};
