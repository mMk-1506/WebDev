const express = require("express");
const mongoose = require("mongoose");
const Post = require("../models/Post");
const User = require("../models/User");

const router = express.Router();

// POST /posts - Create a new post linked to a User ObjectId
router.post("/", async (req, res) => {
  try {
    const { title, content, authorId } = req.body;
    if (!title || !content || !authorId) {
      return res.status(400).json({ message: "Title, content, and authorId are required." });
    }

    if (!mongoose.Types.ObjectId.isValid(authorId)) {
      return res.status(400).json({ message: "Invalid authorId." });
    }

    const userExists = await User.findById(authorId);
    if (!userExists) {
      return res.status(404).json({ message: "Referenced user not found." });
    }

    const post = await Post.create({
      title,
      content,
      author: authorId,
    });

    const populatedPost = await post.populate("author", "name email");
    res.status(201).json(populatedPost);
  } catch (error) {
    res.status(400).json({ message: "Failed to create post", error: error.message });
  }
});

// GET /posts - Retrieve all posts with populated user details
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("author", "name email")
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch posts", error: error.message });
  }
});

module.exports = router;