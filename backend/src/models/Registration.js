const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema(
  {
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: [true, 'Event ID is required'],
      index: true,
    },
    registrationId: {
      type: String,
      required: [true, 'Registration ID is required'],
      unique: true,
      trim: true,
      index: true,
    },
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      lowercase: true,
      trim: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email address',
      ],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      maxlength: [20, 'Phone number cannot exceed 20 characters'],
    },
    college: {
      type: String,
      required: [true, 'College / Institution name is required'],
      trim: true,
      maxlength: [200, 'College name cannot exceed 200 characters'],
    },
    department: {
      type: String,
      required: [true, 'Department / Stream is required'],
      trim: true,
      maxlength: [100, 'Department cannot exceed 100 characters'],
    },
    year: {
      type: String,
      required: [true, 'Year of study is required'],
      enum: [
        '1st Year',
        '2nd Year',
        '3rd Year',
        '4th Year',
        'Postgraduate (M.Tech/MCA/MS)',
        'PhD Scholar',
        'Faculty / Professional',
        'Other',
      ],
    },
    ieeeMember: {
      type: Boolean,
      required: [true, 'IEEE membership status is required'],
      default: false,
    },
    ieeeMembershipId: {
      type: String,
      trim: true,
      default: '',
    },
    registeredAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(doc, ret) {
        delete ret.__v;
        return ret;
      },
    },
  }
);

// Compound unique index to strictly prevent duplicate registration for the same event and email
registrationSchema.index({ eventId: 1, email: 1 }, { unique: true });
registrationSchema.index({ eventId: 1, registeredAt: -1 });

const Registration = mongoose.model('Registration', registrationSchema);

module.exports = Registration;

