const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

// Protect all admin routes with JWT + admin role verification
router.use(authMiddleware, adminMiddleware);

router.get('/users', adminController.getUsers);
router.delete('/users/:id', adminController.deleteUser);
router.get('/logs', adminController.getSystemLogs);

module.exports = router;
