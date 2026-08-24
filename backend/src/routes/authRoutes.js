const express = require('express');
const { body } = require('express-validator');
const {
  loginAdmin,
  getAdminProfile,
  updateAdminProfile,
} = require('../controllers/authController');
const { protectAdmin } = require('../middleware/authMiddleware');
const { handleValidationErrors } = require('../middleware/validationMiddleware');

const router = express.Router();

// Validation rule for login
const loginValidation = [
  body('email')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password is required'),
  handleValidationErrors,
];

router.post('/login', loginValidation, loginAdmin);
router.get('/me', protectAdmin, getAdminProfile);
router.put('/profile', protectAdmin, updateAdminProfile);

module.exports = router;

