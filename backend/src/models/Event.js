const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Event title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    slug: {
      type: String,
      trim: true,
      lowercase: true,
    },
    description: {
      type: String,
      required: [true, 'Event description is required'],
      trim: true,
    },
    eventType: {
      type: String,
      required: [true, 'Event type is required'],
      enum: [
        'Workshop',
        'Seminar',
        'Technical Session',
        'Hackathon',
        'Conference',
        'Webinar',
        'Competition',
        'Other',
      ],
      default: 'Workshop',
    },
    date: {
      type: Date,
      required: [true, 'Event date is required'],
    },
    startTime: {
      type: String,
      required: [true, 'Start time is required'],
      trim: true,
    },
    endTime: {
      type: String,
      trim: true,
      default: '',
    },
    venue: {
      type: String,
      required: [true, 'Venue or platform is required'],
      trim: true,
    },
    mode: {
      type: String,
      required: [true, 'Event mode is required'],
      enum: ['Offline', 'Online', 'Hybrid'],
      default: 'Offline',
    },
    speakerName: {
      type: String,
      trim: true,
      default: '',
    },
    speakerDesignation: {
      type: String,
      trim: true,
      default: '',
    },
    registrationDeadline: {
      type: Date,
      required: [true, 'Registration deadline is required'],
    },
    maxParticipants: {
      type: Number,
      required: [true, 'Maximum participants limit is required'],
      min: [1, 'Maximum participants must be at least 1'],
      default: 100,
    },
    bannerImage: {
      type: String,
      trim: true,
      default: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
    },
    status: {
      type: String,
      enum: [
        'DRAFT',
        'PUBLISHED',
        'REGISTRATION_OPEN',
        'REGISTRATION_CLOSED',
        'COMPLETED',
        'CANCELLED',
      ],
      default: 'DRAFT',
    },
    registrationCount: {
      type: Number,
      default: 0,
      min: [0, 'Registration count cannot be negative'],
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
    prerequisites: {
      type: String,
      trim: true,
      default: '',
    },
    contactEmail: {
      type: String,
      trim: true,
      default: 'ieeecs.chapter@ieeecs.org',
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform(doc, ret) {
        delete ret.__v;
        return ret;
      },
    },
  }
);

// Slug auto-generation before saving
eventSchema.pre('save', function (next) {
  if (!this.slug && this.title) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
  next();
});

// Compound and search indexes for fast lookup and filtering
eventSchema.index({ status: 1, date: 1 });
eventSchema.index({ eventType: 1 });
eventSchema.index({ title: 'text', description: 'text', speakerName: 'text' });

const Event = mongoose.model('Event', eventSchema);

module.exports = Event;

