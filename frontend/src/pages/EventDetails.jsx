import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Calendar,
  Clock,
  MapPin,
  User,
  Users,
  AlertCircle,
  CheckCircle,
  Share2,
  ArrowLeft,
  Mail,
  BookOpen,
  Globe,
  Building2,
  ShieldCheck,
} from 'lucide-react';
import eventService from '../services/eventService';
import EventStatusBadge from '../components/EventStatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchEventDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await eventService.getEventById(id);
        if (res.success && res.data) {
          setEvent(res.data);
        } else {
          setError('Event not found.');
        }
      } catch (err) {
        console.error('Failed to load event details:', err);
        setError('Unable to load event details. The event might not exist or has been removed.');
      } finally {
        setLoading(false);
      }
    };

    fetchEventDetails();
  }, [id]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  if (loading) {
    return <LoadingSpinner fullScreen message="Loading event details..." />;
  }

  if (error || !event) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Event Not Found</h2>
        <p className="text-slate-600 mb-6">{error || 'This event does not exist.'}</p>
        <Link to="/events" className="btn-primary">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Events Catalogue
        </Link>
      </div>
    );
  }

  const {
    _id,
    title,
    description,
    eventType,
    date,
    startTime,
    endTime,
    venue,
    mode,
    speakerName,
    speakerDesignation,
    registrationDeadline,
    maxParticipants = 100,
    registrationCount = 0,
    bannerImage,
    status,
    tags = [],
    prerequisites,
    contactEmail,
  } = event;

  const now = new Date();
  const deadlineDate = registrationDeadline ? new Date(registrationDeadline) : null;
  const isDeadlinePassed = deadlineDate && deadlineDate < now;
  const isFull = registrationCount >= maxParticipants;
  const isRegistrationOpen =
    (status === 'REGISTRATION_OPEN' || status === 'PUBLISHED') &&
    !isDeadlinePassed &&
    !isFull;

  const fillPercentage = Math.min(100, Math.round((registrationCount / maxParticipants) * 100));

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const formattedDeadline = deadlineDate
    ? deadlineDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : 'Not Specified';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Back link */}
      <div>
        <Link
          to="/events"
          className="inline-flex items-center text-xs font-semibold text-slate-600 hover:text-ieee-navy transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to All Events
        </Link>
      </div>

      {/* Main Banner Hero */}
      <div className="relative rounded-2xl overflow-hidden shadow-card border border-slate-200/80 bg-slate-900 text-white">
        <div className="h-64 sm:h-80 w-full relative">
          <img
            src={bannerImage}
            alt={title}
            className="w-full h-full object-cover opacity-60"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src =
                'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>
        </div>

        {/* Hero Overlay Content */}
        <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-md text-xs font-bold bg-white text-ieee-navy shadow-sm">
              {eventType}
            </span>
            <EventStatusBadge status={status} />
            <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-800/90 text-slate-200 border border-slate-700 backdrop-blur-md">
              {mode} Mode
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
            {title}
          </h1>
        </div>
      </div>

      {/* Grid Layout: Main Details & Sidebar CTA Box */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Description & Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Key Information Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 bg-white rounded-xl border border-slate-200/80 shadow-subtle text-sm">
            <div className="flex items-start space-x-3">
              <Calendar className="w-5 h-5 text-ieee-navy flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs text-slate-500 font-medium">Date</div>
                <div className="font-semibold text-slate-900">{formattedDate}</div>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Clock className="w-5 h-5 text-ieee-navy flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs text-slate-500 font-medium">Time</div>
                <div className="font-semibold text-slate-900">
                  {startTime} {endTime ? `– ${endTime}` : ''}
                </div>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-ieee-navy flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs text-slate-500 font-medium">Venue / Platform</div>
                <div className="font-semibold text-slate-900">{venue}</div>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Globe className="w-5 h-5 text-ieee-navy flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs text-slate-500 font-medium">Delivery Mode</div>
                <div className="font-semibold text-slate-900">{mode} Session</div>
              </div>
            </div>
          </div>

          {/* Description Section */}
          <div className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200/80 shadow-subtle space-y-4">
            <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
              Event Overview & Agenda
            </h2>
            <div className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">
              {description}
            </div>

            {tags && tags.length > 0 && (
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-slate-400 font-semibold mr-1">Tags:</span>
                {tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded bg-slate-100 text-slate-600 text-xs font-medium"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Speaker Details */}
          {speakerName && (
            <div className="bg-white rounded-xl p-6 border border-slate-200/80 shadow-subtle">
              <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4">
                Featured Key Speaker
              </h2>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-ieee-navy text-white flex items-center justify-center font-bold text-base flex-shrink-0">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">{speakerName}</h3>
                  {speakerDesignation && (
                    <p className="text-xs text-ieee-blue font-medium mt-0.5">
                      {speakerDesignation}
                    </p>
                  )}
                  <p className="text-xs text-slate-500 mt-2">
                    Industry specialist delivering technical insights and hands-on guidance for this
                    IEEE Computer Society session.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Prerequisites */}
          {prerequisites && (
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 text-xs space-y-2">
              <div className="flex items-center space-x-2 font-bold text-slate-800">
                <BookOpen className="w-4 h-4 text-ieee-navy" />
                <span>Prerequisites & Requirements</span>
              </div>
              <p className="text-slate-600 leading-relaxed">{prerequisites}</p>
            </div>
          )}
        </div>

        {/* Right Sidebar: Registration Action Card */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 border border-slate-200/80 shadow-card sticky top-24 space-y-6">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
              Registration Status
            </h3>

            {/* Capacity Meter */}
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-slate-600 font-medium flex items-center">
                  <Users className="w-3.5 h-3.5 mr-1 text-slate-400" />
                  Reserved Seats
                </span>
                <span className="font-bold text-slate-900">
                  {registrationCount} / {maxParticipants}
                </span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    fillPercentage >= 90
                      ? 'bg-rose-500'
                      : fillPercentage >= 70
                      ? 'bg-amber-500'
                      : 'bg-ieee-blue'
                  }`}
                  style={{ width: `${fillPercentage}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-[11px] text-slate-500 mt-1.5">
                <span>{fillPercentage}% Allocated</span>
                <span>{Math.max(0, maxParticipants - registrationCount)} Seats Remaining</span>
              </div>
            </div>

            {/* Registration Deadline Alert */}
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs space-y-1">
              <div className="font-semibold text-slate-700">Registration Deadline:</div>
              <div className="text-slate-600">{formattedDeadline}</div>
              {isDeadlinePassed && (
                <div className="text-rose-600 font-medium pt-1">
                  • Deadline has passed for this session.
                </div>
              )}
            </div>

            {/* Action CTA */}
            <div>
              {isRegistrationOpen ? (
                <Link
                  to={`/events/${_id}/register`}
                  className="w-full btn-primary text-center py-3 text-sm bg-ieee-navy hover:bg-ieee-dark"
                >
                  Register for Event
                </Link>
              ) : isFull ? (
                <button
                  disabled
                  className="w-full btn-secondary py-3 text-sm text-rose-600 bg-rose-50 border-rose-200 cursor-not-allowed font-medium"
                >
                  Event Full (Max Capacity)
                </button>
              ) : isDeadlinePassed ? (
                <button
                  disabled
                  className="w-full btn-secondary py-3 text-sm text-slate-400 bg-slate-50 cursor-not-allowed font-medium"
                >
                  Registration Closed
                </button>
              ) : (
                <button
                  disabled
                  className="w-full btn-secondary py-3 text-sm text-slate-400 bg-slate-50 cursor-not-allowed font-medium"
                >
                  Registration Unavailable
                </button>
              )}
            </div>

            {/* Security Guarantee Note */}
            <div className="space-y-2 pt-2 border-t border-slate-100 text-[11px] text-slate-500">
              <div className="flex items-center space-x-1.5 text-emerald-700 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Zero Account Requirement</span>
              </div>
              <p>Instant unique Registration ID and email confirmation delivered immediately.</p>
            </div>

            {/* Share Button */}
            <button
              onClick={handleShare}
              className="w-full flex items-center justify-center px-4 py-2 border border-slate-200 rounded-md text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <Share2 className="w-3.5 h-3.5 mr-2 text-slate-500" />
              {copied ? 'Link Copied to Clipboard!' : 'Share Event Link'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;

