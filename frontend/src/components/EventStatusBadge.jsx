import React from 'react';

const EventStatusBadge = ({ status, className = '' }) => {
  let badgeStyle = 'bg-slate-100 text-slate-700 border-slate-200';
  let label = status;

  switch (status) {
    case 'REGISTRATION_OPEN':
      badgeStyle = 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-1 ring-emerald-500/20';
      label = 'Registration Open';
      break;
    case 'PUBLISHED':
      badgeStyle = 'bg-blue-50 text-blue-700 border-blue-200 ring-1 ring-blue-500/20';
      label = 'Upcoming';
      break;
    case 'REGISTRATION_CLOSED':
      badgeStyle = 'bg-amber-50 text-amber-700 border-amber-200 ring-1 ring-amber-500/20';
      label = 'Registration Closed';
      break;
    case 'COMPLETED':
      badgeStyle = 'bg-slate-100 text-slate-600 border-slate-200';
      label = 'Completed';
      break;
    case 'CANCELLED':
      badgeStyle = 'bg-rose-50 text-rose-700 border-rose-200 ring-1 ring-rose-500/20';
      label = 'Cancelled';
      break;
    case 'DRAFT':
      badgeStyle = 'bg-purple-50 text-purple-700 border-purple-200 border-dashed';
      label = 'Draft';
      break;
    default:
      badgeStyle = 'bg-slate-100 text-slate-700 border-slate-200';
      label = status || 'Unknown';
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider border ${badgeStyle} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full mr-1.5 bg-current opacity-75"></span>
      {label}
    </span>
  );
};

export default EventStatusBadge;

