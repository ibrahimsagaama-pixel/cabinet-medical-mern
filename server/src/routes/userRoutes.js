const express = require('express');
const router = express.Router();
const { getAllUsers, updateRole } = require('../controllers/userController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

router.get('/', protect, adminOnly, getAllUsers);
router.put('/:id/role', protect, adminOnly, updateRole);

module.exports = router;
