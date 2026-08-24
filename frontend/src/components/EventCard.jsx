import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, User, Users, Globe, Building2 } from 'lucide-react';
import EventStatusBadge from './EventStatusBadge';

const EventCard = ({ event }) => {
  const {
    _id,
    id,
    title,
    slug,
    description,
    eventType,
    date,
    startTime,
    venue,
    mode,
    speakerName,
    registrationCount = 0,
    maxParticipants = 100,
    status,
    bannerImage,
  } = event;

  const eventIdentifier = slug || _id || id;
  const isRegistrationOpen = status === 'REGISTRATION_OPEN' || status === 'PUBLISHED';
  const isFull = registrationCount >= maxParticipants;
  const fillPercentage = Math.min(100, Math.round((registrationCount / maxParticipants) * 100));

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-subtle hover:shadow-card transition-all duration-200 overflow-hidden flex flex-col group">
      {/* Event Banner */}
      <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
        <img
          src={
            bannerImage ||
            'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80'
          }
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src =
              'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-white/90 backdrop-blur-md text-ieee-navy shadow-sm">
            {eventType}
          </span>
          <EventStatusBadge status={status} />
        </div>

        {/* Bottom Mode Tag */}
        <div className="absolute bottom-3 left-3 flex items-center space-x-2">
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-slate-900/80 text-white backdrop-blur-md">
            {mode === 'Online' && <Globe className="w-3 h-3 mr-1 text-sky-400" />}
            {mode === 'Offline' && <Building2 className="w-3 h-3 mr-1 text-amber-400" />}
            {mode === 'Hybrid' && <Globe className="w-3 h-3 mr-1 text-emerald-400" />}
            {mode}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Title */}
          <Link
            to={`/events/${eventIdentifier}`}
            className="block group-hover:text-ieee-royal transition-colors"
          >
            <h3 className="text-lg font-bold text-slate-900 line-clamp-2 leading-snug mb-2">
              {title}
            </h3>
          </Link>

          {/* Short Description */}
          <p className="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed">
            {description}
          </p>

          {/* Event Metadata */}
          <div className="space-y-2 mb-5 text-xs text-slate-600">
            <div className="flex items-center space-x-2">
              <Calendar className="w-3.5 h-3.5 text-ieee-navy flex-shrink-0" />
              <span className="font-medium text-slate-700">{formattedDate}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-3.5 h-3.5 text-ieee-navy flex-shrink-0" />
              <span>{startTime}</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-3.5 h-3.5 text-ieee-navy flex-shrink-0" />
              <span className="truncate">{venue}</span>
            </div>
            {speakerName && (
              <div className="flex items-center space-x-2">
                <User className="w-3.5 h-3.5 text-ieee-navy flex-shrink-0" />
                <span className="truncate">{speakerName}</span>
              </div>
            )}
          </div>
        </div>

        <div>
          {/* Capacity Progress Bar */}
          <div className="mb-4">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="flex items-center text-slate-500 font-medium">
                <Users className="w-3 h-3 mr-1 text-slate-400" />
                Capacity
              </span>
              <span className="font-semibold text-slate-700">
                {registrationCount} / {maxParticipants} ({fillPercentage}%)
              </span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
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
          </div>

          {/* Action CTAs */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
            <Link
              to={`/events/${eventIdentifier}`}
              className="btn-secondary text-xs py-2 text-center"
            >
              Details
            </Link>

            {isRegistrationOpen && !isFull ? (
              <Link
                to={`/events/${eventIdentifier}/register`}
                className="btn-primary text-xs py-2 text-center bg-ieee-navy hover:bg-ieee-dark"
              >
                Register Now
              </Link>
            ) : isFull ? (
              <button
                disabled
                className="btn-secondary text-xs py-2 text-center text-rose-600 bg-rose-50 border-rose-200 cursor-not-allowed opacity-80"
              >
                Event Full
              </button>
            ) : (
              <button
                disabled
                className="btn-secondary text-xs py-2 text-center text-slate-400 bg-slate-50 cursor-not-allowed opacity-75"
              >
                Closed
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventCard;

