
/**
 * Admin-only routes: manage users, announcements, tasks.
 * Access: teacher or secretary
 */
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Lesson = require('../models/Lesson');

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';

// middleware to protect routes
function authMiddleware(req, res, next){
  const header = req.headers.authorization;
  if(!header) return res.status(401).json({ message: 'No token' });
  const token = header.split(' ')[1];
  try{
    const data = jwt.verify(token, JWT_SECRET);
    req.user = data;
    next();
  } catch(e){
    return res.status(401).json({ message: 'Invalid token' });
  }
}

function staffOnly(req, res, next){
  if (req.user && (req.user.role === 'teacher' || req.user.role === 'secretary')) return next();
  return res.status(403).json({ message: 'Requires staff role' });
}

router.use(authMiddleware);
router.use(staffOnly);

// get all users
router.get('/users', async (req, res) => {
  const users = await User.find().select('-passwordHash');
  res.json(users);
});

// create a user (admin)
router.post('/users', async (req, res) => {
  const { name, email, password, role } = req.body;
  const bcrypt = require('bcrypt');
  const existing = await User.findOne({ email });
  if (existing) return res.status(400).json({ message: 'Email exists' });
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);
  const u = new User({ name, email, passwordHash: hash, role });
  await u.save();
  res.json({ message: 'User created' });
});

// create lesson
router.post('/lessons', async (req, res) => {
  const { title, desc, url } = req.body;
  const lesson = new Lesson({ title, desc, url, authorId: req.user.uid });
  await lesson.save();
  res.json({ message: 'Lesson created' });
});

module.exports = router;
