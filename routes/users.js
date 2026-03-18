var express = require('express');
var router = express.Router();
const User = require('../models/user');

// 1. Read All (GET /users)
router.get('/', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 2. Read One (GET /users/:username)
router.get('/:username', async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username });
    if (!user) return res.status(404).json({ message: 'Không tìm thấy User' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 3. Create (POST /users)
router.post('/', async (req, res) => {
  const user = new User(req.body);
  try {
    const newUser = await user.save();
    res.status(201).json(newUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 4. Update (PUT /users/:username)
router.put('/:username', async (req, res) => {
  try {
    const updatedUser = await User.findOneAndUpdate({ username: req.params.username }, req.body, { new: true });
    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 5. Delete (DELETE /users/:username)
router.delete('/:username', async (req, res) => {
  try {
    await User.findOneAndDelete({ username: req.params.username });
    res.json({ message: 'Đã xóa User thành công' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
