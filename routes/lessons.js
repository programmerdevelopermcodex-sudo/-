
const express = require('express');
const router = express.Router();
const Lesson = require('../models/Lesson');

// public: list lessons
router.get('/', async (req, res) => {
  const list = await Lesson.find().sort({ createdAt: -1 }).limit(100);
  res.json(list);
});

module.exports = router;
