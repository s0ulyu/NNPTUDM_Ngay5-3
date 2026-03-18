const mongoose = require('mongoose');

const roleSchema = new mongoose.Schema({
  id: String,
  name: String,
  description: String,
  creationAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Role', roleSchema);
