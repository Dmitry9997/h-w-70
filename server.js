require("dotenv").config();
const express = require("express");
const path = require("path");
const favicon = require("serve-favicon");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const app = express();
const PORT = process.env.PORT || 3000;

// MongoDB
const MONGO_URI =
  process.env.MONGO_URI || "mongodb://localhost:27017/mydatabase";
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB error:", err));

// Models
const User = require("./models/User");
const Article = require("./models/Article");

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
// optional favicon - if you add public/favicon.ico it'll be served
try {
  app.use(favicon(path.join(__dirname, "public", "favicon.ico")));
} catch (e) {}
app.use(methodOverride("_method"));
app.use(cookieParser());
app.use(
  session({
    secret: process.env.SESSION_SECRET || "defaultsecret",
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true },
  })
);

// Passport
app.use(passport.initialize());
app.use(passport.session());

passport.use(
  new LocalStrategy(
    { usernameField: "email" },
    async (email, password, done) => {
      try {
        const user = await User.findOne({ email });
        if (!user) return done(null, false, { message: "Invalid email" });
        const ok = await user.comparePassword(password);
        if (!ok) return done(null, false, { message: "Invalid password" });
        return done(null, user);
      } catch (err) {
        return done(err);
      }
    }
  )
);

passport.serializeUser((user, done) => done(null, user._id));
passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err);
  }
});

// View engines
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug");
app.engine("ejs", require("ejs").__express);

// Routes (render + API)
app.use("/", require("./routes/auth"));
app.use("/users", require("./routes/users"));
app.use("/articles", require("./routes/articles"));

// API prefixes for React (JSON)
app.use("/api/users", require("./routes/users"));
app.use("/api/articles", require("./routes/articles"));

app.listen(PORT, () =>
  console.log(`✅ Server running at http://localhost:${PORT}`)
);
