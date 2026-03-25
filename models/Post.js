const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,  // Every post needs a title
  },
  content: {
    type: String,
    required: true,  // The main blog content
  },
  author: {
    type: String,
    required: true,  // Who wrote the post
  },
}, {
  timestamps: true  // Automatically adds createdAt and updatedAt
});

module.exports = mongoose.model('Post', postSchema);