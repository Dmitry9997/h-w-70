const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Web: list users (render)
router.get("/", async (req, res) => {
  const theme = req.cookies.theme || "light";
  const users = await User.find();
  if (req.originalUrl.startsWith("/api/")) return res.json(users);
  res.render("users/index", { users, theme });
});

// Web: user profile
router.get("/:id", async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).send("User not found");
  if (req.originalUrl.startsWith("/api/")) return res.json(user);
  res.render("users/users", { user, theme: req.cookies.theme || "light" });
});

// API: create user (JSON)
router.post("/", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.json({ success: true, user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
