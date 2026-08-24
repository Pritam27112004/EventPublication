import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  User,
  Users,
  Image as ImageIcon,
  Save,
  CheckCircle,
  AlertCircle,
  Loader2,
  Sparkles,
} from 'lucide-react';
import adminService from '../../services/adminService';

const EVENT_TYPES = [
  'Workshop',
  'Seminar',
  'Technical Session',
  'Hackathon',
  'Conference',
  'Webinar',
  'Competition',
  'Other',
];

const MODES = ['Offline', 'Online', 'Hybrid'];

const STATUSES = [
  { value: 'REGISTRATION_OPEN', label: 'Registration Open (Live)' },
  { value: 'PUBLISHED', label: 'Published (Upcoming)' },
  { value: 'DRAFT', label: 'Draft (Hidden from Public)' },
  { value: 'REGISTRATION_CLOSED', label: 'Registration Closed' },
  { value: 'COMPLETED', label: 'Completed' },
  { value: 'CANCELLED', label: 'Cancelled' },
];

const BANNER_PRESETS = [
  {
    label: 'AI & Data Science',
    url: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Hackathon & Coding',
    url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Cybersecurity',
    url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Quantum & Physics',
    url: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Cloud & Kubernetes',
    url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Conference & Summit',
    url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
  },
];

const CreateEvent = () => {
  const navigate = useNavigate();

  const defaultDate = new Date();
  defaultDate.setDate(defaultDate.getDate() + 14);
  const defaultDeadline = new Date(defaultDate.getTime() - 24 * 60 * 60 * 1000);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    eventType: 'Workshop',
    date: defaultDate.toISOString().split('T')[0],
    startTime: '10:00 AM',
    endTime: '01:00 PM',
    venue: 'Seminar Hall 1',
    mode: 'Offline',
    speakerName: '',
    speakerDesignation: '',
    registrationDeadline: defaultDeadline.toISOString().split('T')[0],
    maxParticipants: 150,
    bannerImage: BANNER_PRESETS[0].url,
    status: 'REGISTRATION_OPEN',
    prerequisites: 'Basic programming knowledge.',
    contactEmail: 'events@ieeecs.org',
    tags: 'IEEE CS, Technology, Computing',
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState(null);

  const validate = () => {
    const errs = {};
    if (!formData.title.trim()) errs.title = 'Event title is required';
    if (!formData.description.trim()) errs.description = 'Description is required';
    if (!formData.date) errs.date = 'Event date is required';
    if (!formData.startTime.trim()) errs.startTime = 'Start time is required';
    if (!formData.venue.trim()) errs.venue = 'Venue or meeting link is required';
    if (!formData.registrationDeadline) errs.registrationDeadline = 'Deadline is required';
    if (!formData.maxParticipants || formData.maxParticipants < 1) {
      errs.maxParticipants = 'Maximum participants must be at least 1';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setSubmitting(true);
      setServerError(null);

      const payload = {
        ...formData,
        maxParticipants: parseInt(formData.maxParticipants, 10),
      };

      const res = await adminService.createEvent(payload);
      if (res.success) {
        navigate('/admin/events');
      } else {
        setServerError(res.message || 'Failed to create event');
      }
    } catch (err) {
      console.error('Failed to create event:', err);
      setServerError(err.response?.data?.message || 'Server error creating event');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link
            to="/admin/events"
            className="inline-flex items-center text-xs font-semibold text-slate-500 hover:text-ieee-navy mb-2"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Events
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">Launch New IEEE CS Event</h1>
          <p className="text-xs text-slate-500">
            Publish a technical workshop, seminar, conference, or hackathon.
          </p>
        </div>
      </div>

      {serverError && (
        <div className="p-4 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Main Creation Form */}
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Section 1: Basic Information */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-subtle space-y-4">
          <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
            1. Core Event Information
          </h2>

          <div className="space-y-4">
            {/* Title */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Event Title *
              </label>
              <input
                type="text"
                name="title"
                placeholder="e.g. AI & The Future of Computing Masterclass"
                value={formData.title}
                onChange={handleChange}
                className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-lg text-sm focus:bg-white focus:outline-none focus:ring-2 ${
                  errors.title ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-300 focus:ring-ieee-blue/20'
                }`}
              />
              {errors.title && <p className="mt-1 text-xs text-rose-600">{errors.title}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Event Type */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Event Category *
                </label>
                <select
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:bg-white focus:outline-none"
                >
                  {EVENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Delivery Mode */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Mode *</label>
                <select
                  name="mode"
                  value={formData.mode}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:bg-white focus:outline-none"
                >
                  {MODES.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              {/* Event Status */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Lifecycle Status *
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm font-medium focus:bg-white focus:outline-none"
                >
                  {STATUSES.map((st) => (
                    <option key={st.value} value={st.value}>
                      {st.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Full Description & Agenda *
              </label>
              <textarea
                name="description"
                rows={4}
                placeholder="Describe key takeaways, agenda, schedule breakdown, and prerequisites..."
                value={formData.description}
                onChange={handleChange}
                className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-lg text-sm focus:bg-white focus:outline-none focus:ring-2 ${
                  errors.description ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-300 focus:ring-ieee-blue/20'
                }`}
              />
              {errors.description && (
                <p className="mt-1 text-xs text-rose-600">{errors.description}</p>
              )}
            </div>
          </div>
        </div>

        {/* Section 2: Schedule, Venue & Capacity */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-subtle space-y-4">
          <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
            2. Schedule, Venue & Capacity Protection
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Date */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Event Date *
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:bg-white focus:outline-none"
              />
              {errors.date && <p className="mt-1 text-xs text-rose-600">{errors.date}</p>}
            </div>

            {/* Start Time */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Start Time *
              </label>
              <input
                type="text"
                name="startTime"
                placeholder="10:00 AM"
                value={formData.startTime}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:bg-white focus:outline-none"
              />
              {errors.startTime && (
                <p className="mt-1 text-xs text-rose-600">{errors.startTime}</p>
              )}
            </div>

            {/* End Time */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">End Time</label>
              <input
                type="text"
                name="endTime"
                placeholder="01:30 PM"
                value={formData.endTime}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:bg-white focus:outline-none"
              />
            </div>

            {/* Venue */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Venue / Meeting Platform *
              </label>
              <input
                type="text"
                name="venue"
                placeholder="Auditorium Hall B / Zoom Link"
                value={formData.venue}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:bg-white focus:outline-none"
              />
              {errors.venue && <p className="mt-1 text-xs text-rose-600">{errors.venue}</p>}
            </div>

            {/* Max Participants */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Max Participant Capacity *
              </label>
              <input
                type="number"
                name="maxParticipants"
                min="1"
                value={formData.maxParticipants}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:bg-white focus:outline-none"
              />
              {errors.maxParticipants && (
                <p className="mt-1 text-xs text-rose-600">{errors.maxParticipants}</p>
              )}
            </div>

            {/* Registration Deadline */}
            <div className="sm:col-span-3">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Registration Deadline *
              </label>
              <input
                type="date"
                name="registrationDeadline"
                value={formData.registrationDeadline}
                onChange={handleChange}
                className="w-full max-w-xs px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:bg-white focus:outline-none"
              />
              <p className="text-[11px] text-slate-400 mt-1">
                Registrations will automatically close after this date.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: Speaker & Additional Metadata */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-subtle space-y-4">
          <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
            3. Speaker & Additional Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Speaker Full Name
              </label>
              <input
                type="text"
                name="speakerName"
                placeholder="Dr. Aris Thorne"
                value={formData.speakerName}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Speaker Designation / Organization
              </label>
              <input
                type="text"
                name="speakerDesignation"
                placeholder="Principal AI Scientist & IEEE Senior Member"
                value={formData.speakerDesignation}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Organizer Contact Email
              </label>
              <input
                type="email"
                name="contactEmail"
                placeholder="events@ieeecs.org"
                value={formData.contactEmail}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tags (Comma Separated)
              </label>
              <input
                type="text"
                name="tags"
                placeholder="AI, Deep Learning, IEEE CS, Python"
                value={formData.tags}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:bg-white focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Prerequisites & Requirements
              </label>
              <input
                type="text"
                name="prerequisites"
                placeholder="e.g. Laptop with Python 3.10+ installed"
                value={formData.prerequisites}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Section 4: Banner Image Presets */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-subtle space-y-4">
          <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2 flex items-center justify-between">
            <span>4. Event Banner Artwork</span>
            <span className="text-[11px] font-normal text-slate-500">Pick preset or paste URL</span>
          </h2>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Banner Image URL
            </label>
            <input
              type="url"
              name="bannerImage"
              value={formData.bannerImage}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <div className="text-xs font-semibold text-slate-600 mb-2">Quick Theme Presets:</div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {BANNER_PRESETS.map((b) => (
                <button
                  type="button"
                  key={b.label}
                  onClick={() => setFormData((prev) => ({ ...prev, bannerImage: b.url }))}
                  className={`p-2 rounded-lg border text-left flex items-center space-x-2 transition-all ${
                    formData.bannerImage === b.url
                      ? 'border-ieee-blue bg-blue-50/50 ring-1 ring-ieee-blue text-ieee-navy font-bold'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <img src={b.url} alt={b.label} className="w-8 h-8 rounded object-cover" />
                  <span className="text-xs truncate">{b.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-3 pt-4">
          <Link to="/admin/events" className="btn-secondary text-xs px-5 py-2.5">
            Cancel
          </Link>

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary text-xs px-6 py-2.5 bg-ieee-navy hover:bg-ieee-dark flex items-center"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Saving Event...
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Publish / Save Event
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateEvent;

