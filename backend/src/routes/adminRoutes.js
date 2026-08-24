const express = require('express');
const { body } = require('express-validator');
const {
  getDashboardStats,
  getAdminEvents,
  getAdminEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  getEventParticipants,
  exportEventParticipantsExcel,
} = require('../controllers/adminController');
const { protectAdmin } = require('../middleware/authMiddleware');
const { handleValidationErrors } = require('../middleware/validationMiddleware');

const router = express.Router();

// Apply admin authentication to all admin routes
router.use(protectAdmin);

// Event creation / update validation rules
const eventValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Event title is required')
    .isLength({ max: 200 })
    .withMessage('Title cannot exceed 200 characters'),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Event description is required'),
  body('eventType')
    .trim()
    .notEmpty()
    .withMessage('Event type is required'),
  body('date')
    .notEmpty()
    .withMessage('Event date is required')
    .isISO8601()
    .withMessage('Date must be a valid ISO date'),
  body('startTime')
    .trim()
    .notEmpty()
    .withMessage('Start time is required'),
  body('venue')
    .trim()
    .notEmpty()
    .withMessage('Venue or meeting link is required'),
  body('mode')
    .isIn(['Offline', 'Online', 'Hybrid'])
    .withMessage('Mode must be Offline, Online, or Hybrid'),
  body('registrationDeadline')
    .notEmpty()
    .withMessage('Registration deadline is required')
    .isISO8601()
    .withMessage('Registration deadline must be a valid ISO date'),
  body('maxParticipants')
    .isInt({ min: 1 })
    .withMessage('Maximum participants must be at least 1'),
  handleValidationErrors,
];

// Dashboard Analytics
router.get('/dashboard', getDashboardStats);

// Event Management CRUD
router.get('/events', getAdminEvents);
router.post('/events', eventValidation, createEvent);
router.get('/events/:id', getAdminEventById);
router.put('/events/:id', updateEvent);
router.delete('/events/:id', deleteEvent);

// Participant Management & Excel Export
router.get('/events/:id/participants', getEventParticipants);
router.get('/events/:id/participants/export', exportEventParticipantsExcel);

module.exports = router;

