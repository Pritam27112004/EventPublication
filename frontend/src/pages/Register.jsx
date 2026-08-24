import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Shield,
  Loader2,
  Lock,
} from 'lucide-react';
import eventService from '../services/eventService';
import registrationService from '../services/registrationService';
import LoadingSpinner from '../components/LoadingSpinner';

const YEAR_OPTIONS = [
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
  'Postgraduate (M.Tech/MCA/MS)',
  'PhD Scholar',
  'Faculty / Professional',
  'Other',
];

const Register = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loadingEvent, setLoadingEvent] = useState(true);
  const [eventError, setEventError] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    college: '',
    department: '',
    year: '3rd Year',
    ieeeMember: false,
    ieeeMembershipId: '',
  });

  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState(null);

  // Fetch Event details to ensure it is open for registration
  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoadingEvent(true);
        setEventError(null);
        const res = await eventService.getEventById(id);
        if (res.success && res.data) {
          const ev = res.data;

          // Check if event is actually open
          if (ev.status !== 'REGISTRATION_OPEN' && ev.status !== 'PUBLISHED') {
            setEventError('Registration is closed for this event.');
          } else if (ev.registrationCount >= ev.maxParticipants) {
            setEventError('Event is full! Maximum capacity has been reached.');
          } else if (ev.registrationDeadline && new Date(ev.registrationDeadline) < new Date()) {
            setEventError('Registration deadline for this event has passed.');
          }

          setEvent(ev);
        } else {
          setEventError('Event not found.');
        }
      } catch (err) {
        console.error('Error loading event:', err);
        setEventError('Unable to load event details.');
      } finally {
        setLoadingEvent(false);
      }
    };

    fetchEvent();
  }, [id]);

  const validateForm = () => {
    const errors = {};

    if (!formData.fullName.trim()) {
      errors.fullName = 'Full Name is required';
    } else if (formData.fullName.trim().length < 2) {
      errors.fullName = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      errors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!/^[0-9+()-\s]{7,20}$/.test(formData.phone.trim())) {
      errors.phone = 'Please enter a valid phone number';
    }

    if (!formData.college.trim()) {
      errors.college = 'College / Institution name is required';
    }

    if (!formData.department.trim()) {
      errors.department = 'Department / Branch is required';
    }

    if (!formData.year) {
      errors.year = 'Year of study is required';
    }

    if (formData.ieeeMember && !formData.ieeeMembershipId.trim()) {
      errors.ieeeMembershipId = 'Please enter your IEEE Membership ID';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    // Clear individual error on edit
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setSubmitting(true);
      setServerError(null);

      const payload = {
        fullName: formData.fullName.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        college: formData.college.trim(),
        department: formData.department.trim(),
        year: formData.year,
        ieeeMember: formData.ieeeMember,
        ieeeMembershipId: formData.ieeeMember ? formData.ieeeMembershipId.trim() : '',
      };

      const res = await registrationService.register(event._id, payload);

      if (res.success && res.data) {
        // Navigate to success confirmation page with state
        navigate(`/events/${event._id}/success`, {
          replace: true,
          state: {
            registration: res.data,
            event: res.data.event || event,
          },
        });
      } else {
        setServerError(res.message || 'Registration failed. Please try again.');
      }
    } catch (err) {
      console.error('Registration failed:', err);
      const errMsg =
        err.response?.data?.message ||
        'Registration failed. You might already be registered with this email.';
      setServerError(errMsg);
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingEvent) {
    return <LoadingSpinner fullScreen message="Loading registration form..." />;
  }

  if (eventError || !event) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="w-14 h-14 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-7 h-7" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 mb-2">Registration Unavailable</h2>
        <p className="text-sm text-slate-600 mb-6">{eventError || 'This event is not accepting registrations.'}</p>
        <Link to="/events" className="btn-primary">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Browse Other Events
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Back Link */}
      <div>
        <Link
          to={`/events/${event.slug || event._id}`}
          className="inline-flex items-center text-xs font-semibold text-slate-600 hover:text-ieee-navy transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Event Details
        </Link>
      </div>

      {/* Header Card */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-6 shadow-subtle">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-ieee-navy border border-blue-200">
            {event.eventType}
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            Registration Open
          </span>
        </div>

        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
          Register for {event.title}
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 pt-4 border-t border-slate-100 text-xs text-slate-600">
          <div className="flex items-center space-x-2">
            <Calendar className="w-3.5 h-3.5 text-ieee-navy flex-shrink-0" />
            <span>{new Date(event.date).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="w-3.5 h-3.5 text-ieee-navy flex-shrink-0" />
            <span>{event.startTime}</span>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="w-3.5 h-3.5 text-ieee-navy flex-shrink-0" />
            <span className="truncate">{event.venue}</span>
          </div>
        </div>
      </div>

      {/* Server Error Alert */}
      {serverError && (
        <div className="p-4 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold">Unable to complete registration:</span>
            <p className="mt-0.5">{serverError}</p>
          </div>
        </div>
      )}

      {/* Main Registration Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-white rounded-xl border border-slate-200/80 p-6 sm:p-8 shadow-card space-y-6"
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="text-base font-bold text-slate-900">Participant Details</h2>
          <span className="text-xs text-slate-400 font-medium">* Required fields</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Full Name */}
          <div className="sm:col-span-2">
            <label htmlFor="fullName" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Full Name *
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              placeholder="e.g. Alex Morgan"
              value={formData.fullName}
              onChange={handleChange}
              disabled={submitting}
              className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-lg text-sm transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                formErrors.fullName
                  ? 'border-rose-400 focus:ring-rose-200'
                  : 'border-slate-300 focus:ring-ieee-blue/20 focus:border-ieee-blue'
              }`}
            />
            {formErrors.fullName && (
              <p className="mt-1 text-xs text-rose-600">{formErrors.fullName}</p>
            )}
          </div>

          {/* Email Address */}
          <div>
            <label htmlFor="email" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="alex@university.edu"
              value={formData.email}
              onChange={handleChange}
              disabled={submitting}
              className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-lg text-sm transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                formErrors.email
                  ? 'border-rose-400 focus:ring-rose-200'
                  : 'border-slate-300 focus:ring-ieee-blue/20 focus:border-ieee-blue'
              }`}
            />
            <p className="text-[11px] text-slate-400 mt-1">Confirmation pass will be sent here.</p>
            {formErrors.email && (
              <p className="mt-1 text-xs text-rose-600">{formErrors.email}</p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label htmlFor="phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Phone Number *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="+1 (555) 000-0000"
              value={formData.phone}
              onChange={handleChange}
              disabled={submitting}
              className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-lg text-sm transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                formErrors.phone
                  ? 'border-rose-400 focus:ring-rose-200'
                  : 'border-slate-300 focus:ring-ieee-blue/20 focus:border-ieee-blue'
              }`}
            />
            {formErrors.phone && (
              <p className="mt-1 text-xs text-rose-600">{formErrors.phone}</p>
            )}
          </div>

          {/* College / Institution */}
          <div className="sm:col-span-2">
            <label htmlFor="college" className="block text-xs font-semibold text-slate-700 mb-1.5">
              College / Institution *
            </label>
            <input
              type="text"
              id="college"
              name="college"
              placeholder="e.g. National Institute of Technology"
              value={formData.college}
              onChange={handleChange}
              disabled={submitting}
              className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-lg text-sm transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                formErrors.college
                  ? 'border-rose-400 focus:ring-rose-200'
                  : 'border-slate-300 focus:ring-ieee-blue/20 focus:border-ieee-blue'
              }`}
            />
            {formErrors.college && (
              <p className="mt-1 text-xs text-rose-600">{formErrors.college}</p>
            )}
          </div>

          {/* Department / Stream */}
          <div>
            <label htmlFor="department" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Department / Major *
            </label>
            <input
              type="text"
              id="department"
              name="department"
              placeholder="e.g. Computer Science & Engg."
              value={formData.department}
              onChange={handleChange}
              disabled={submitting}
              className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-lg text-sm transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                formErrors.department
                  ? 'border-rose-400 focus:ring-rose-200'
                  : 'border-slate-300 focus:ring-ieee-blue/20 focus:border-ieee-blue'
              }`}
            />
            {formErrors.department && (
              <p className="mt-1 text-xs text-rose-600">{formErrors.department}</p>
            )}
          </div>

          {/* Year of Study */}
          <div>
            <label htmlFor="year" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Year of Study *
            </label>
            <select
              id="year"
              name="year"
              value={formData.year}
              onChange={handleChange}
              disabled={submitting}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-ieee-blue/20 focus:border-ieee-blue transition-all"
            >
              {YEAR_OPTIONS.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* IEEE Membership Section */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-4">
          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              id="ieeeMember"
              name="ieeeMember"
              checked={formData.ieeeMember}
              onChange={handleChange}
              disabled={submitting}
              className="w-4 h-4 rounded text-ieee-navy focus:ring-ieee-blue border-slate-300"
            />
            <label htmlFor="ieeeMember" className="text-xs font-semibold text-slate-800 cursor-pointer">
              Are you an active IEEE / IEEE Computer Society Member?
            </label>
          </div>

          {/* Dynamic Membership ID Field */}
          {formData.ieeeMember && (
            <div className="pt-2 animate-in fade-in duration-200">
              <label
                htmlFor="ieeeMembershipId"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                IEEE 8-Digit Membership ID *
              </label>
              <input
                type="text"
                id="ieeeMembershipId"
                name="ieeeMembershipId"
                placeholder="e.g. 98472891"
                value={formData.ieeeMembershipId}
                onChange={handleChange}
                disabled={submitting}
                className={`w-full max-w-sm px-3.5 py-2 bg-white border rounded-lg text-sm transition-all focus:outline-none focus:ring-2 ${
                  formErrors.ieeeMembershipId
                    ? 'border-rose-400 focus:ring-rose-200'
                    : 'border-slate-300 focus:ring-ieee-blue/20 focus:border-ieee-blue'
                }`}
              />
              {formErrors.ieeeMembershipId && (
                <p className="mt-1 text-xs text-rose-600">{formErrors.ieeeMembershipId}</p>
              )}
            </div>
          )}
        </div>

        {/* Form Submission Button */}
        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-slate-400 flex items-center">
            <Lock className="w-3 h-3 mr-1 text-slate-400" />
            Your information is stored securely in the IEEE CS event database.
          </p>

          <button
            type="submit"
            disabled={submitting}
            className="w-full sm:w-auto btn-primary px-8 py-3 bg-ieee-navy hover:bg-ieee-dark text-sm font-semibold flex items-center justify-center min-w-[200px]"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Registering...
              </>
            ) : (
              'Register for Event'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Register;

