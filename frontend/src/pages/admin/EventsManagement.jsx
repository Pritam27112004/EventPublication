import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Search,
  PlusCircle,
  Edit,
  Users,
  FileSpreadsheet,
  Trash2,
  ExternalLink,
  SlidersHorizontal,
  Eye,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import adminService from '../../services/adminService';
import EventStatusBadge from '../../components/EventStatusBadge';
import LoadingSpinner from '../../components/LoadingSpinner';
import ConfirmModal from '../../components/ConfirmModal';

const STATUS_FILTERS = [
  'All',
  'REGISTRATION_OPEN',
  'PUBLISHED',
  'REGISTRATION_CLOSED',
  'COMPLETED',
  'DRAFT',
  'CANCELLED',
];

const EventsManagement = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  // Delete modal state
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [eventToDelete, setEventToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [notification, setNotification] = useState(null);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError(null);
      const params = {
        page,
        limit: 15,
        sortBy: 'date_desc',
      };
      if (search.trim()) params.search = search.trim();
      if (statusFilter !== 'All') params.status = statusFilter;

      const res = await adminService.getEvents(params);
      if (res.success) {
        setEvents(res.data || []);
        setTotalPages(res.totalPages || 1);
        setTotalCount(res.total || 0);
      }
    } catch (err) {
      console.error('Failed to load events:', err);
      setError('Unable to load events.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [search, statusFilter, page]);

  const handleDeletePrompt = (event) => {
    setEventToDelete(event);
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!eventToDelete) return;
    try {
      setIsDeleting(true);
      const res = await adminService.deleteEvent(eventToDelete._id);
      if (res.success) {
        setNotification({
          type: 'success',
          message: res.message || 'Event and participant records deleted successfully.',
        });
        setDeleteModalOpen(false);
        setEventToDelete(null);
        fetchEvents();
      }
    } catch (err) {
      console.error('Failed to delete event:', err);
      setNotification({
        type: 'error',
        message: err.response?.data?.message || 'Failed to delete event.',
      });
    } finally {
      setIsDeleting(false);
    }
  };

  const handleExportExcel = async (event) => {
    try {
      await adminService.exportParticipants(event._id, event.title);
      setNotification({
        type: 'success',
        message: `Exported participants for "${event.title}" to Excel (.xlsx)`,
      });
    } catch (err) {
      console.error('Export failed:', err);
      setNotification({
        type: 'error',
        message: 'Failed to generate Excel export file.',
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-subtle">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Events Management</h1>
          <p className="text-xs text-slate-500 mt-1">
            Launch, publish, edit, monitor capacity, and manage participant rosters.
          </p>
        </div>
        <Link
          to="/admin/events/create"
          className="btn-primary py-2.5 px-4 bg-ieee-navy hover:bg-ieee-dark text-xs flex items-center shadow-sm self-start sm:self-center"
        >
          <PlusCircle className="w-4 h-4 mr-1.5" />
          Launch New Event
        </Link>
      </div>

      {/* Notification Banner */}
      {notification && (
        <div
          className={`p-4 rounded-lg flex items-center justify-between text-xs font-semibold ${
            notification.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-rose-50 text-rose-800 border border-rose-200'
          }`}
        >
          <div className="flex items-center space-x-2">
            {notification.type === 'success' ? (
              <CheckCircle className="w-4 h-4 text-emerald-600" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600" />
            )}
            <span>{notification.message}</span>
          </div>
          <button onClick={() => setNotification(null)} className="text-slate-400 hover:text-slate-600">
            Dismiss
          </button>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-subtle flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search events by title, venue, or speaker..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-ieee-blue/20"
          />
        </div>

        {/* Status Pills */}
        <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto">
          {STATUS_FILTERS.map((s) => (
            <button
              key={s}
              onClick={() => {
                setStatusFilter(s);
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                statusFilter === s
                  ? 'bg-ieee-navy text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {s.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Events Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-subtle overflow-hidden">
        {loading ? (
          <div className="py-16">
            <LoadingSpinner message="Fetching event records..." />
          </div>
        ) : events.length === 0 ? (
          <div className="py-16 text-center text-slate-500 text-sm">
            No events found matching your criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 text-slate-600 font-bold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-3.5 px-4">Event Details</th>
                  <th className="py-3.5 px-4">Date & Time</th>
                  <th className="py-3.5 px-4">Venue & Mode</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Registrations</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {events.map((ev) => {
                  const fillPct = Math.min(
                    100,
                    Math.round((ev.registrationCount / ev.maxParticipants) * 100)
                  );
                  return (
                    <tr key={ev._id} className="hover:bg-slate-50/80 transition-colors">
                      {/* Title & Type */}
                      <td className="py-4 px-4 max-w-[260px]">
                        <div className="font-bold text-slate-900 line-clamp-1">{ev.title}</div>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-[11px] font-semibold text-ieee-blue">
                            {ev.eventType}
                          </span>
                          {ev.speakerName && (
                            <span className="text-[11px] text-slate-400 truncate">
                              • {ev.speakerName}
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Date & Time */}
                      <td className="py-4 px-4 whitespace-nowrap">
                        <div className="font-semibold text-slate-800">
                          {new Date(ev.date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </div>
                        <div className="text-[11px] text-slate-400">{ev.startTime}</div>
                      </td>

                      {/* Venue & Mode */}
                      <td className="py-4 px-4 max-w-[160px]">
                        <div className="font-medium text-slate-700 truncate">{ev.venue}</div>
                        <div className="text-[11px] text-slate-400">{ev.mode}</div>
                      </td>

                      {/* Status Badge */}
                      <td className="py-4 px-4 whitespace-nowrap">
                        <EventStatusBadge status={ev.status} />
                      </td>

                      {/* Registrations & Progress Bar */}
                      <td className="py-4 px-4 min-w-[150px]">
                        <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700 mb-1">
                          <span>
                            {ev.registrationCount} / {ev.maxParticipants}
                          </span>
                          <span>{fillPct}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              fillPct >= 90
                                ? 'bg-rose-500'
                                : fillPct >= 70
                                ? 'bg-amber-500'
                                : 'bg-ieee-blue'
                            }`}
                            style={{ width: `${fillPct}%` }}
                          ></div>
                        </div>
                      </td>

                      {/* Action Buttons */}
                      <td className="py-4 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center space-x-1.5">
                          {/* Public View */}
                          <Link
                            to={`/events/${ev.slug || ev._id}`}
                            target="_blank"
                            title="View Public Page"
                            className="p-1.5 rounded-md text-slate-500 hover:text-ieee-navy hover:bg-slate-100"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>

                          {/* Edit Event */}
                          <Link
                            to={`/admin/events/${ev._id}/edit`}
                            title="Edit Event"
                            className="p-1.5 rounded-md text-slate-500 hover:text-ieee-navy hover:bg-slate-100"
                          >
                            <Edit className="w-4 h-4" />
                          </Link>

                          {/* View Participants */}
                          <Link
                            to={`/admin/events/${ev._id}/participants`}
                            title="View Participants Roster"
                            className="p-1.5 rounded-md text-slate-500 hover:text-sky-600 hover:bg-sky-50"
                          >
                            <Users className="w-4 h-4 text-sky-600" />
                          </Link>

                          {/* Download Excel */}
                          <button
                            onClick={() => handleExportExcel(ev)}
                            title="Download Participants Excel (.xlsx)"
                            className="p-1.5 rounded-md text-slate-500 hover:text-emerald-600 hover:bg-emerald-50"
                          >
                            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                          </button>

                          {/* Delete Event */}
                          <button
                            onClick={() => handleDeletePrompt(ev)}
                            title="Delete Event"
                            className="p-1.5 rounded-md text-slate-500 hover:text-rose-600 hover:bg-rose-50"
                          >
                            <Trash2 className="w-4 h-4 text-rose-500" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination footer */}
        {totalPages > 1 && (
          <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
            <span>
              Total <strong>{totalCount}</strong> Events
            </span>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="btn-secondary text-xs px-2.5 py-1"
              >
                Previous
              </button>
              <span>
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="btn-secondary text-xs px-2.5 py-1"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={deleteModalOpen}
        title="Delete Event & Participant Data"
        message={`Are you sure you want to permanently delete "${eventToDelete?.title}"? All associated participant registrations will also be removed. This action cannot be undone.`}
        confirmText="Delete Event"
        confirmVariant="danger"
        isLoading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setDeleteModalOpen(false);
          setEventToDelete(null);
        }}
      />
    </div>
  );
};

export default EventsManagement;

