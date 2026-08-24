const mongoose = require('mongoose');
const Event = require('../models/Event');

/**
 * @desc    Get all public events with filtering, search, and sorting
 * @route   GET /api/events
 * @access  Public
 */
const getEvents = async (req, res, next) => {
  try {
    const {
      search,
      eventType,
      mode,
      status,
      timeframe,
      sortBy = 'date_asc',
      page = 1,
      limit = 12,
    } = req.query;

    const query = {};

    // Filter out DRAFT events from public viewing unless specifically in admin mode
    if (status) {
      query.status = status;
    } else {
      query.status = { $ne: 'DRAFT' };
    }

    // Filter by Event Type
    if (eventType && eventType !== 'All') {
      query.eventType = eventType;
    }

    // Filter by Mode
    if (mode && mode !== 'All') {
      query.mode = mode;
    }

    // Filter by Timeframe (upcoming vs past)
    const now = new Date();
    if (timeframe === 'upcoming') {
      query.date = { $gte: new Date(now.setHours(0, 0, 0, 0)) };
    } else if (timeframe === 'past') {
      query.date = { $lt: new Date(now.setHours(0, 0, 0, 0)) };
    }

    // Search by title, description, speaker, or venue
    if (search && search.trim()) {
      const searchRegex = new RegExp(search.trim(), 'i');
      query.$or = [
        { title: searchRegex },
        { description: searchRegex },
        { speakerName: searchRegex },
        { venue: searchRegex },
        { eventType: searchRegex },
      ];
    }

    // Sorting
    let sortOptions = { date: 1 };
    if (sortBy === 'date_desc') {
      sortOptions = { date: -1 };
    } else if (sortBy === 'date_asc') {
      sortOptions = { date: 1 };
    } else if (sortBy === 'popular') {
      sortOptions = { registrationCount: -1 };
    } else if (sortBy === 'newest') {
      sortOptions = { createdAt: -1 };
    }

    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 12;
    const skip = (pageNum - 1) * limitNum;

    const total = await Event.countDocuments(query);
    const events = await Event.find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(limitNum);

    res.status(200).json({
      success: true,
      count: events.length,
      total,
      totalPages: Math.ceil(total / limitNum) || 1,
      currentPage: pageNum,
      data: events,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single event by ID or Slug
 * @route   GET /api/events/:id
 * @access  Public
 */
const getEventByIdOrSlug = async (req, res, next) => {
  try {
    const { id } = req.params;
    let event = null;

    if (mongoose.Types.ObjectId.isValid(id)) {
      event = await Event.findById(id);
    }

    if (!event) {
      event = await Event.findOne({ slug: id });
    }

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found',
      });
    }

    res.status(200).json({
      success: true,
      data: event,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getEvents,
  getEventByIdOrSlug,
};

