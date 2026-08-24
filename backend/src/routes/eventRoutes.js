const express = require('express');
const { body } = require('express-validator');
const {
  getEvents,
  getEventByIdOrSlug,
} = require('../controllers/eventController');
const {
  registerForEvent,
  checkRegistration,
} = require('../controllers/registrationController');
const { handleValidationErrors } = require('../middleware/validationMiddleware');

const router = express.Router();

// Registration form validation rules
const registrationValidation = [
  body('fullName')
    .trim()
    .notEmpty()
    .withMessage('Full Name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Full name must be between 2 and 100 characters'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email address is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),
  body('phone')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required')
    .matches(/^[0-9+()-\s]{7,20}$/)
    .withMessage('Please provide a valid phone number (7-20 digits)'),
  body('college')
    .trim()
    .notEmpty()
    .withMessage('College / Institution name is required')
    .isLength({ min: 2, max: 200 })
    .withMessage('College name must be between 2 and 200 characters'),
  body('department')
    .trim()
    .notEmpty()
    .withMessage('Department / Stream is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Department must be between 2 and 100 characters'),
  body('year')
    .trim()
    .notEmpty()
    .withMessage('Year of study is required'),
  body('ieeeMember')
    .isBoolean()
    .withMessage('IEEE Member status must be a boolean value'),
  body('ieeeMembershipId')
    .optional()
    .trim(),
  handleValidationErrors,
];

// Public Event Routes
router.get('/', getEvents);
router.get('/:id', getEventByIdOrSlug);
router.post('/:id/register', registrationValidation, registerForEvent);
router.get('/:id/check-registration', checkRegistration);

module.exports = router;

