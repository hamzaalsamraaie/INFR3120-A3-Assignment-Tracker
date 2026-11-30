const crypto = require("crypto");

module.exports = function csrfProtection(req, res, next) {
  const authenticated =
    typeof req.isAuthenticated === "function" &&
    req.isAuthenticated();

  if (req.method === "GET" &&
      authenticated &&
      !req.session.csrfToken) {
    req.session.csrfToken =
      crypto.randomBytes(32).toString("hex");
  }

  res.locals.csrfToken = authenticated
    ? req.session.csrfToken || ""
    : "";

  const protectedPost =
    req.method === "POST" &&
    (
      req.path === "/logout" ||
      req.path === "/assignments/new" ||
      /^\/assignments\/[^/]+\/(edit|delete)$/.test(req.path)
    );

  if (!protectedPost) return next();

  const expected = req.session.csrfToken;
  const received = req.body && req.body._csrf;

  if (!authenticated ||
      typeof expected !== "string" ||
      typeof received !== "string") {
    return res.status(403).send(
      "Invalid or missing security token."
    );
  }

  const a = Buffer.from(expected);
  const b = Buffer.from(received);

  if (a.length !== b.length ||
      !crypto.timingSafeEqual(a, b)) {
    return res.status(403).send(
      "Invalid or missing security token."
    );
  }

  next();
};
