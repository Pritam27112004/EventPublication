const mongoose = require('mongoose');
const Event = require('../models/Event');
const Registration = require('../models/Registration');
const generateRegistrationId = require('../utils/generateRegistrationId');
const { sendRegistrationConfirmation } = require('../services/emailService');

/**
 * @desc    Register a participant for an event (Frictionless, Concurrency-Safe)
 * @route   POST /api/events/:id/register
 * @access  Public
 */
const registerForEvent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const {
      fullName,
      email,
      phone,
      college,
      department,
      year,
      ieeeMember,
      ieeeMembershipId,
    } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid event ID format',
      });
    }

    // 1. Fetch Event
    const event = await Event.findById(id);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found',
      });
    }

    // 2. Check Event Status
    if (event.status === 'CANCELLED') {
      return res.status(400).json({
        success: false,
        message: 'This event has been cancelled and is not accepting registrations.',
      });
    }

    if (event.status === 'COMPLETED') {
      return res.status(400).json({
        success: false,
        message: 'This event has already concluded.',
      });
    }

    if (
      event.status !== 'REGISTRATION_OPEN' &&
      event.status !== 'PUBLISHED'
    ) {
      return res.status(400).json({
        success: false,
        message: 'Registration is currently closed for this event.',
      });
    }

    // 3. Check Registration Deadline
    const now = new Date();
    if (event.registrationDeadline && new Date(event.registrationDeadline) < now) {
      return res.status(400).json({
        success: false,
        message: 'The registration deadline for this event has passed.',
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    // 4. Duplicate Check
    const existingRegistration = await Registration.findOne({
      eventId: event._id,
      email: cleanEmail,
    });

    if (existingRegistration) {
      return res.status(409).json({
        success: false,
        message: 'You are already registered for this event with this email address.',
        data: {
          registrationId: existingRegistration.registrationId,
          registeredAt: existingRegistration.registeredAt,
        },
      });
    }

    // 5. Concurrency-Safe Atomic Capacity Check & Increment
    const updatedEvent = await Event.findOneAndUpdate(
      {
        _id: event._id,
        registrationCount: { $lt: event.maxParticipants },
      },
      {
        $inc: { registrationCount: 1 },
      },
      { new: true }
    );

    if (!updatedEvent) {
      return res.status(400).json({
        success: false,
        message: 'Event is full! Maximum participant capacity has been reached.',
      });
    }

    // 6. Generate Unique Registration ID
    const registrationId = await generateRegistrationId();

    // 7. Save Registration Document
    let registration;
    try {
      registration = await Registration.create({
        eventId: event._id,
        registrationId,
        fullName: fullName.trim(),
        email: cleanEmail,
        phone: phone.trim(),
        college: college.trim(),
        department: department.trim(),
        year,
        ieeeMember: Boolean(ieeeMember),
        ieeeMembershipId: ieeeMember ? (ieeeMembershipId || '').trim() : '',
        registeredAt: new Date(),
      });
    } catch (saveError) {
      // Roll back capacity counter if registration failed (e.g. duplicate key race condition)
      await Event.findByIdAndUpdate(event._id, {
        $inc: { registrationCount: -1 },
      });
      throw saveError;
    }

    // 8. Trigger Email Confirmation Asynchronously (Non-blocking)
    sendRegistrationConfirmation({
      toEmail: registration.email,
      fullName: registration.fullName,
      eventTitle: event.title,
      eventDate: event.date,
      eventTime: event.startTime,
      eventVenue: event.venue,
      eventMode: event.mode,
      registrationId: registration.registrationId,
      speakerName: event.speakerName,
    }).catch((emailErr) => {
      console.warn('[RegistrationController] Email send warning:', emailErr.message);
    });

    // 9. Return Successful Response
    res.status(201).json({
      success: true,
      message: 'Registration successful! Confirmation has been sent to your email.',
      data: {
        registrationId: registration.registrationId,
        fullName: registration.fullName,
        email: registration.email,
        college: registration.college,
        registeredAt: registration.registeredAt,
        event: {
          id: event._id,
          title: event.title,
          date: event.date,
          startTime: event.startTime,
          endTime: event.endTime,
          venue: event.venue,
          mode: event.mode,
          speakerName: event.speakerName,
          bannerImage: event.bannerImage,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Check registration status by email for an event
 * @route   GET /api/events/:id/check-registration
 * @access  Public
 */
const checkRegistration = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email parameter is required',
      });
    }

    const registration = await Registration.findOne({
      eventId: id,
      email: email.trim().toLowerCase(),
    });

    if (!registration) {
      return res.status(200).json({
        success: true,
        registered: false,
      });
    }

    res.status(200).json({
      success: true,
      registered: true,
      data: {
        registrationId: registration.registrationId,
        registeredAt: registration.registeredAt,
        fullName: registration.fullName,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerForEvent,
  checkRegistration,
};

