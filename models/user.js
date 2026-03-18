const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: String,
  password: { type: String, select: false },
  email: String,
  fullName: String,
  avatarUrl: String,
  status: Boolean,
  loginCount: Number,
  role: {
    id: String,
    name: String,
    description: String
  },
  creationAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
