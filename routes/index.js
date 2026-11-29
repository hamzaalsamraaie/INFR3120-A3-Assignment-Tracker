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


// CREATE: GET displays the form; POST saves its data to MongoDB.
router.get('/assignments/new', function(req, res) {
  res.render('assignment-new', {
    title: 'Add Assignment',
    errorMessage: '',
    values: {}
  });
});

router.post('/assignments/new', async function(req, res, next) {
  const values = {
    course: req.body.course,
    title: req.body.title,
    dueDate: req.body.dueDate,
    priority: req.body.priority,
    status: req.body.status,
    notes: req.body.notes
  };

  try {
    const assignment = new Assignment(values);
    await assignment.save();
    res.redirect('/assignments');
  } catch (error) {
    if (error.name === 'ValidationError' ||
        error.name === 'CastError') {
      return res.status(400).render('assignment-new', {
        title: 'Add Assignment',
        errorMessage: 'Please check your assignment details.',
        values: values
      });
    }
    next(error);
  }
});

module.exports = router;
