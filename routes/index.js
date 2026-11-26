const express = require('express');
const router = express.Router();

// Display the splash homepage.
router.get('/', function(req, res) {
  res.render('index', { title: 'Home' });
});

// Display the assignment workspace.
// MongoDB retrieval will be implemented in a later phase.
router.get('/assignments', function(req, res) {
  res.render('assignments', { title: 'Assignments' });
});

module.exports = router;
