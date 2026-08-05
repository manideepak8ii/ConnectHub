const Post = require("../models/Post");

// GET /posts
async function getPosts(req, res) {
  try {
    const posts = await Post.find();

    res.json({
      success: true,
      count: posts.length,
      data: posts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

// POST /posts
async function createPost(req, res) {
  try {

    const post = await Post.create(req.body);

    res.status(201).json({
      success: true,
      message: "Post created successfully",
      data: post,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
}

module.exports = {
  getPosts,
  createPost,
};