// models/Post.js
import mongoose from 'mongoose';

const PostSchema = new mongoose.Schema({
  author: { type: String, required: true },
  title: { type: String, required: true },
  body: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

// The "mongoose.models.Post ||" prevents Next.js from throwing an error 
// when it tries to overwrite the model during hot-reloading.
export default mongoose.models.Post || mongoose.model('Post', PostSchema);