const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    author: {
      id: {
        type: String,
        required: true,
      },

      name: {
        type: String,
        required: true,
      },

      username: {
        type: String,
        default: "",
      },

      role: {
        type: String,
        default: "",
      },

      avatar: {
        type: String,
        default: "",
      },
    },

    content: {
      type: String,
      required: true,
      trim: true,
    },

    image: {
      type: String,
      default: "",
    },

    timestamp: {
      type: String,
      default: "Just now",
    },

    likes: {
      type: Number,
      default: 0,
    },

    comments: {
      type: Number,
      default: 0,
    },

    shares: {
      type: Number,
      default: 0,
    },

    bookmarked: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Post", postSchema);