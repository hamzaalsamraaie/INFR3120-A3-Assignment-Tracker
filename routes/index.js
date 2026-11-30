const express = require('express');
const router = express.Router();
const Assignment = require('../models/Assignment');
const requireAuth = require("../middleware/requireAuth");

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
router.get('/assignments/new', requireAuth, function(req, res) {
  res.render('assignment-new', {
    title: 'Add Assignment',
    errorMessage: '',
    values: {}
  });
});

router.post('/assignments/new', requireAuth, async function(req, res, next) {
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


// UPDATE: GET displays the selected assignment's existing details.
router.get('/assignments/:id/edit', requireAuth, async function(req, res, next) {
  try {
    if (!Assignment.db.base.isValidObjectId(req.params.id)) {
      return res.status(404).send('Assignment not found.');
    }

    const assignment = await Assignment.findById(req.params.id);

    if (!assignment) {
      return res.status(404).send('Assignment not found.');
    }

    res.render('assignment-edit', {
      title: 'Edit Assignment',
      assignment: assignment,
      errorMessage: ''
    });
  } catch (error) {
    next(error);
  }
});

// UPDATE: POST saves the edited fields to MongoDB.
router.post('/assignments/:id/edit', requireAuth, async function(req, res, next) {
  try {
    if (!Assignment.db.base.isValidObjectId(req.params.id)) {
      return res.status(404).send('Assignment not found.');
    }

    const assignment = await Assignment.findById(req.params.id);

    if (!assignment) {
      return res.status(404).send('Assignment not found.');
    }

    assignment.course = req.body.course;
    assignment.title = req.body.title;
    assignment.dueDate = req.body.dueDate;
    assignment.priority = req.body.priority;
    assignment.status = req.body.status;
    assignment.notes = req.body.notes;

    await assignment.save();
    res.redirect('/assignments');
  } catch (error) {
    if (error.name === 'ValidationError' ||
        error.name === 'CastError') {
      return res.status(400).send(
        'Invalid assignment details. Please return and correct the form.'
      );
    }
    next(error);
  }
});


// DELETE: Remove the MongoDB document matching the selected ID.
// The user confirms the action before this POST request is sent.
router.post('/assignments/:id/delete', requireAuth, async function(req, res, next) {
  try {
    if (!Assignment.db.base.isValidObjectId(req.params.id)) {
      return res.status(404).send('Assignment not found.');
    }

    const deletedAssignment = await Assignment.findByIdAndDelete(
      req.params.id
    );

    if (!deletedAssignment) {
      return res.status(404).send('Assignment not found.');
    }

    res.redirect('/assignments');
  } catch (error) {
    next(error);
  }
});

module.exports = router;
