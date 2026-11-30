const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;

// Store only the minimum information needed for a login session.
passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((user, done) => done(null, user));

function configurePassport() {
  const baseUrl = process.env.BASE_URL;
  if (!baseUrl) throw new Error('BASE_URL is required for OAuth.');

  if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
    throw new Error('Google OAuth credentials are missing.');
  }

  if (!process.env.GITHUB_CLIENT_ID || !process.env.GITHUB_CLIENT_SECRET) {
    throw new Error('GitHub OAuth credentials are missing.');
  }

  passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: baseUrl + '/auth/google/callback',
    state: true
  }, (accessToken, refreshToken, profile, done) => {
    done(null, {
      provider: 'google',
      id: profile.id,
      displayName: profile.displayName || 'Google User'
    });
  }));

  passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: baseUrl + '/auth/github/callback',
    state: true
  }, (accessToken, refreshToken, profile, done) => {
    done(null, {
      provider: 'github',
      id: profile.id,
      displayName: profile.displayName || profile.username || 'GitHub User'
    });
  }));

  return passport;
}

module.exports = configurePassport;
