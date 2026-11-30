const session = require("express-session");
const mongoModule = require("connect-mongo");
const MongoStore = mongoModule.MongoStore || mongoModule.default || mongoModule;

// Store login sessions in MongoDB Atlas.
function configureSession(app) {
  const mongoUrl = process.env.MONGODB_URI;
  const secret = process.env.SESSION_SECRET;

  if (!mongoUrl || !secret || secret.length < 32) {
    throw new Error("MONGODB_URI and a SESSION_SECRET of at least 32 characters are required.");
  }

  if (process.env.NODE_ENV === "production") {
    app.set("trust proxy", 1);
  }

  app.use(session({
    name: "coursework.sid",
    secret: secret,
    resave: false,
    saveUninitialized: false,
    store: typeof MongoStore.create === "function"
      ? MongoStore.create({
          mongoUrl: mongoUrl,
          collectionName: "sessions"
        })
      : new MongoStore({
          mongoUrl: mongoUrl,
          collectionName: "sessions"
        }),
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000
    }
  }));
}

module.exports = configureSession;
