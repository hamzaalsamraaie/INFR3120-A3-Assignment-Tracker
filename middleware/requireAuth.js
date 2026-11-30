// Restrict write operations to users logged in through Passport.
function requireAuth(req, res, next) {
  if (req.isAuthenticated && req.isAuthenticated()) {
    return next();
  }

  if (req.method === 'GET') {
    return res.redirect('/login');
  }

  return res.status(403).send('Please sign in to modify assignments.');
}

module.exports = requireAuth;
