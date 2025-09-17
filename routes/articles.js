const express = require("express");
const router = express.Router();
const Article = require("../models/Article");

// Web: list articles
router.get("/", async (req, res) => {
  const theme = req.cookies.theme || "light";
  const articles = await Article.find().populate("author", "name email");
  if (req.originalUrl.startsWith("/api/")) return res.json(articles);
  res.render("articles/index.ejs", { articles, theme });
});

// Web: article detail
router.get("/:id", async (req, res) => {
  const article = await Article.findById(req.params.id).populate(
    "author",
    "name email"
  );
  if (!article) return res.status(404).send("Article not found");
  if (req.originalUrl.startsWith("/api/")) return res.json(article);
  res.render("articles/article.ejs", {
    article,
    theme: req.cookies.theme || "light",
  });
});

// API/Create article
router.post("/", async (req, res) => {
  try {
    const article = new Article(req.body);
    await article.save();
    res.json({ success: true, article });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
