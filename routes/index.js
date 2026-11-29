const express = require('express');
const router = express.Router();
const Assignment = require('../models/Assignment');

// Display the splash homepage.
router.get('/', function(req, res) {
  res.render('index', { title: 'Home' });
});

// READ: Retrieve assignments from MongoDB, sorted by due date.
router.get('/assignments', async function(req, res, next) {
  try {
    const assignments = await Assignment.find().sort({ dueDate: 1 });

    res.render('assignments', {
      title: 'Assignments',
      assignments: assignments
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
