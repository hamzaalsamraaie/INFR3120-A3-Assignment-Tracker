const express = require("express");
const passport = require("passport");
const router = express.Router();

// Visitors can choose either supported login provider.
router.get("/login", (req, res) => {
  if (req.isAuthenticated()) return res.redirect("/assignments");
  res.render("login", { title: "Sign In" });
});

// Google OAuth login and callback.
router.get("/auth/google", passport.authenticate("google", {
  scope: ["profile"], state: true
}));
router.get("/auth/google/callback",
  passport.authenticate("google", { failureRedirect: "/login" }),
  (req, res) => res.redirect("/assignments")
);

// GitHub OAuth login and callback.
router.get("/auth/github", passport.authenticate("github", {
  scope: ["read:user"], state: true
}));
router.get("/auth/github/callback",
  passport.authenticate("github", { failureRedirect: "/login" }),
  (req, res) => res.redirect("/assignments")
);

// End the Passport login session.
router.post("/logout", (req, res, next) => {
  req.logout((error) => {
    if (error) return next(error);
    req.session.destroy((sessionError) => {
      if (sessionError) return next(sessionError);
      res.clearCookie("coursework.sid", { path: "/" });
      res.redirect("/");
    });
  });
});

module.exports = router;
