import React, { useRef } from 'react';
import { useLocation, Link, useParams } from 'react-router-dom';
import {
  CheckCircle,
  Copy,
  Check,
  Calendar,
  Clock,
  MapPin,
  Mail,
  Printer,
  ArrowLeft,
  Sparkles,
  QrCode,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';

const RegistrationSuccess = () => {
  const { id } = useParams();
  const location = useLocation();
  const [copied, setCopied] = useState(false);

  // Retrieve state passed from Register.jsx
  const registrationData = location.state?.registration;
  const eventData = location.state?.event;

  const registrationId = registrationData?.registrationId || 'IEEECS-2026-CONFIRMED';
  const participantName = registrationData?.fullName || 'Participant';
  const participantEmail = registrationData?.email || 'your email';
  const eventTitle = eventData?.title || 'IEEE Computer Society Event';
  const eventDate = eventData?.date
    ? new Date(eventData.date).toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Confirmed Date';
  const eventTime = eventData?.startTime || 'Scheduled Time';
  const eventVenue = eventData?.venue || 'Campus Venue';
  const eventMode = eventData?.mode || 'Offline';

  const handleCopyId = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(registrationId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Top Success Header */}
      <div className="text-center space-y-3">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-subtle ring-8 ring-emerald-50">
          <CheckCircle className="w-8 h-8" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Registration Confirmed!
        </h1>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Thank you, <strong className="text-slate-800">{participantName}</strong>! Your seat has
          been reserved for the IEEE Computer Society technical session.
        </p>
      </div>

      {/* Official Registration Pass / Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-elevated overflow-hidden print:border print:shadow-none">
        {/* Pass Header */}
        <div className="bg-ieee-navy text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-ieee-dark">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-sky-400">
              IEEE Computer Society
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">{eventTitle}</h2>
          </div>
          <div className="bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-white/20 text-xs font-semibold text-sky-200 self-start sm:self-center">
            {eventMode} Session Pass
          </div>
        </div>

        {/* Pass Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Highlighted Registration ID Box */}
          <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Official Registration ID
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-ieee-navy tracking-wider mt-0.5">
                {registrationId}
              </div>
            </div>

            <button
              onClick={handleCopyId}
              className="btn-secondary text-xs px-3.5 py-2 flex items-center space-x-1.5"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-500" />
                  <span>Copy ID</span>
                </>
              )}
            </button>
          </div>

          {/* Key Event Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm pt-2">
            <div className="flex items-start space-x-3 p-3 bg-slate-50/50 rounded-lg">
              <Calendar className="w-5 h-5 text-ieee-navy flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs text-slate-500 font-medium">Event Date</div>
                <div className="font-semibold text-slate-800">{eventDate}</div>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 bg-slate-50/50 rounded-lg">
              <Clock className="w-5 h-5 text-ieee-navy flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs text-slate-500 font-medium">Session Timing</div>
                <div className="font-semibold text-slate-800">{eventTime}</div>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 bg-slate-50/50 rounded-lg">
              <MapPin className="w-5 h-5 text-ieee-navy flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs text-slate-500 font-medium">Venue / Platform</div>
                <div className="font-semibold text-slate-800">{eventVenue}</div>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 bg-slate-50/50 rounded-lg">
              <Mail className="w-5 h-5 text-ieee-navy flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs text-slate-500 font-medium">Registered Participant</div>
                <div className="font-semibold text-slate-800 truncate">{participantName}</div>
                <div className="text-xs text-slate-500 truncate">{participantEmail}</div>
              </div>
            </div>
          </div>

          {/* Email Notice Box */}
          <div className="p-4 rounded-xl bg-blue-50/80 border border-blue-200 text-xs text-blue-900 flex items-start space-x-3">
            <Mail className="w-5 h-5 text-ieee-blue flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold">Confirmation Email Dispatched:</span>
              <p className="text-blue-800">
                A confirmation with your session details and attendance instructions has been sent to{' '}
                <strong>{participantEmail}</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* Pass Footer & Print Actions */}
        <div className="bg-slate-50 p-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 print:hidden">
          <button
            onClick={handlePrint}
            className="w-full sm:w-auto btn-secondary text-xs flex items-center justify-center space-x-2"
          >
            <Printer className="w-4 h-4 text-slate-600" />
            <span>Print or Save Pass (PDF)</span>
          </button>

          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <Link
              to={id ? `/events/${id}` : '/events'}
              className="w-1/2 sm:w-auto btn-secondary text-xs text-center"
            >
              View Event
            </Link>
            <Link
              to="/events"
              className="w-1/2 sm:w-auto btn-primary text-xs text-center bg-ieee-navy hover:bg-ieee-dark"
            >
              Explore More Events
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationSuccess;

