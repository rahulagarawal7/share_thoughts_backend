const express = require("express");
const router = express.Router();
const Post = require("../models/Post");

// GET all posts
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find().sort({ timestamp: -1 });
    res.json(posts.map((post) => post.getPublicData()));
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch posts" });
  }
});

// POST create new post
router.post("/", async (req, res) => {
  try {
    const { name, content, showName } = req.body;
    const newPost = new Post({ name, content, showName });
    await newPost.save();
    res.json(newPost.getPublicData());
  } catch (err) {
    res.status(400).json({ error: "Failed to create post" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deletedPost = await Post.findByIdAndDelete(req.params.id);
    if (!deletedPost) {
      return res.status(404).json({ error: "Post not found" });
    }
    res.json({ message: "Post deleted successfully", id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete post" });
  }
});

module.exports = router;
