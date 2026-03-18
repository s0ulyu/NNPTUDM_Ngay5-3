const express = require('express');
const router = express.Router();
const Role = require('../models/role');
const User = require('../models/user');

// 1. Read All (GET /roles)
router.get('/', async (req, res) => {
  try {
    const roles = await Role.find();
    res.json(roles);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 2. Read One (GET /roles/:id)
router.get('/:id', async (req, res) => {
  try {
    const role = await Role.findOne({ id: req.params.id });
    if (!role) return res.status(404).json({ message: 'Không tìm thấy Role' });
    res.json(role);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// YÊU CẦU ĐỀ BÀI: Lấy tất cả user trong một role (GET /roles/:id/users)
router.get('/:id/users', async (req, res) => {
  try {
    const users = await User.find({ "role.id": req.params.id });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 3. Create (POST /roles)
router.post('/', async (req, res) => {
  const role = new Role(req.body);
  try {
    const newRole = await role.save();
    res.status(201).json(newRole);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 4. Update (PUT /roles/:id)
router.put('/:id', async (req, res) => {
  try {
    const updatedRole = await Role.findOneAndUpdate({ id: req.params.id }, req.body, { new: true });
    res.json(updatedRole);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 5. Delete (DELETE /roles/:id)
router.delete('/:id', async (req, res) => {
  try {
    await Role.findOneAndDelete({ id: req.params.id });
    res.json({ message: 'Đã xóa Role thành công' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;