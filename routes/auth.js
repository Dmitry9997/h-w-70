const express = require("express");
const router = express.Router();
const passport = require("passport");
const User = require("../models/User");

router.get("/", (req, res) => {
  const theme = req.cookies.theme || "light";
  if (req.isAuthenticated())
    return res.render("index", { username: req.user.name, theme });
  return res.render("home", { theme });
});

router.get("/register", (req, res) =>
  res.render("register", { theme: req.cookies.theme || "light" })
);

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password || password.length < 6)
      return res.status(400).send("Invalid input");
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).send("User exists");
    const user = new User({ name, email, password });
    await user.save();
    res.redirect("/login");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

router.get("/login", (req, res) =>
  res.render("login", { theme: req.cookies.theme || "light" })
);

router.post(
  "/login",
  passport.authenticate("local", {
    successRedirect: "/",
    failureRedirect: "/login",
  })
);

router.get("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    res.redirect("/login");
  });
});

module.exports = router;
