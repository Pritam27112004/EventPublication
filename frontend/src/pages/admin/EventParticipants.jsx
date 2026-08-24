import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Search,
  FileSpreadsheet,
  Users,
  Calendar,
  Mail,
  Phone,
  Building,
  GraduationCap,
  Award,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  X,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import adminService from '../../services/adminService';
import LoadingSpinner from '../../components/LoadingSpinner';

const YEAR_FILTERS = [
  'All',
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
  'Postgraduate (M.Tech/MCA/MS)',
  'PhD Scholar',
  'Faculty / Professional',
];

const EventParticipants = () => {
  const { id } = useParams();

  const [eventData, setEventData] = useState(null);
  const [participants, setParticipants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState(null);
  const [notification, setNotification] = useState(null);

  // Filters
  const [search, setSearch] = useState('');
  const [ieeeMemberFilter, setIeeeMemberFilter] = useState('all');
  const [yearFilter, setYearFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  // Participant Detail Modal State
  const [selectedParticipant, setSelectedParticipant] = useState(null);

  const fetchParticipants = async () => {
    try {
      setLoading(true);
      setError(null);

      const params = {
        page,
        limit: 15,
        sortBy: 'newest',
      };

      if (search.trim()) params.search = search.trim();
      if (ieeeMemberFilter !== 'all') params.ieeeMember = ieeeMemberFilter;
      if (yearFilter !== 'All') params.year = yearFilter;

      const res = await adminService.getEventParticipants(id, params);
      if (res.success) {
        setEventData(res.event);
        setParticipants(res.data || []);
        setTotalPages(res.totalPages || 1);
        setTotalCount(res.total || 0);
      }
    } catch (err) {
      console.error('Failed to load participants:', err);
      setError('Unable to load participant roster.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchParticipants();
  }, [id, search, ieeeMemberFilter, yearFilter, page]);

  const handleExportExcel = async () => {
    try {
      setExporting(true);
      await adminService.exportParticipants(id, eventData?.title || 'event');
      setNotification({
        type: 'success',
        message: 'Participant roster exported to Excel (.xlsx) successfully.',
      });
    } catch (err) {
      console.error('Export failed:', err);
      setNotification({
        type: 'error',
        message: 'Failed to download participants spreadsheet.',
      });
    } finally {
      setExporting(false);
    }
  };

  if (loading && !eventData) {
    return <LoadingSpinner fullScreen message="Loading participant roster..." />;
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Back Link */}
      <div>
        <Link
          to="/admin/events"
          className="inline-flex items-center text-xs font-semibold text-slate-500 hover:text-ieee-navy"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Events Management
        </Link>
      </div>

      {/* Event Header Banner */}
      {eventData && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-subtle space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <div className="flex items-center space-x-2 text-xs font-bold text-ieee-blue uppercase tracking-widest mb-1">
                <span>IEEE CS Participant Management</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                {eventData.title}
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Date: {new Date(eventData.date).toLocaleDateString()} • Venue: {eventData.venue} (
                {eventData.mode})
              </p>
            </div>

            {/* Export Excel Button */}
            <button
              onClick={handleExportExcel}
              disabled={exporting || totalCount === 0}
              className="btn-primary bg-emerald-700 hover:bg-emerald-800 text-xs px-4 py-2.5 flex items-center shadow-sm self-start sm:self-center disabled:opacity-50"
            >
              {exporting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating Excel...
                </>
              ) : (
                <>
                  <FileSpreadsheet className="w-4 h-4 mr-2" />
                  Download Excel (.xlsx)
                </>
              )}
            </button>
          </div>

          {/* Registration Progress & Statistics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-1">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80">
              <div className="text-xs text-slate-500 font-medium">Total Registered</div>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">
                {eventData.registrationCount}
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80">
              <div className="text-xs text-slate-500 font-medium">Capacity Limit</div>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">
                {eventData.maxParticipants}
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80">
              <div className="text-xs text-slate-500 font-medium">Capacity Filled</div>
              <div className="text-2xl font-extrabold text-ieee-blue mt-1">
                {eventData.percentageFilled}%
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80">
              <div className="text-xs text-slate-500 font-medium">IEEE Members</div>
              <div className="text-2xl font-extrabold text-emerald-700 mt-1">
                {eventData.ieeeMemberCount || 0}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Notification */}
      {notification && (
        <div
          className={`p-4 rounded-lg flex items-center justify-between text-xs font-semibold ${
            notification.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-rose-50 text-rose-800 border border-rose-200'
          }`}
        >
          <span>{notification.message}</span>
          <button onClick={() => setNotification(null)} className="text-slate-400 hover:text-slate-600">
            Dismiss
          </button>
        </div>
      )}

      {/* Filter and Search Section */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-subtle flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by participant name, email, ID, or college..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-ieee-blue/20"
          />
        </div>

        {/* Membership & Year Filters */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          {/* Membership Filter */}
          <div className="flex items-center space-x-1.5">
            <span className="font-semibold text-slate-500">IEEE Member:</span>
            <select
              value={ieeeMemberFilter}
              onChange={(e) => {
                setIeeeMemberFilter(e.target.value);
                setPage(1);
              }}
              className="bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs font-medium focus:bg-white focus:outline-none"
            >
              <option value="all">All Attendees</option>
              <option value="true">IEEE Members Only</option>
              <option value="false">Non-Members</option>
            </select>
          </div>

          {/* Year Filter */}
          <div className="flex items-center space-x-1.5">
            <span className="font-semibold text-slate-500">Year:</span>
            <select
              value={yearFilter}
              onChange={(e) => {
                setYearFilter(e.target.value);
                setPage(1);
              }}
              className="bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs font-medium focus:bg-white focus:outline-none"
            >
              {YEAR_FILTERS.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Participants Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-subtle overflow-hidden">
        {loading ? (
          <div className="py-16">
            <LoadingSpinner message="Refreshing participant roster..." />
          </div>
        ) : participants.length === 0 ? (
          <div className="py-16 text-center text-slate-500 text-sm">
            No participant registrations matching your search or filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 text-slate-600 font-bold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-3.5 px-4">Registration ID</th>
                  <th className="py-3.5 px-4">Participant Name</th>
                  <th className="py-3.5 px-4">Email & Phone</th>
                  <th className="py-3.5 px-4">Institution & Dept</th>
                  <th className="py-3.5 px-4">Year</th>
                  <th className="py-3.5 px-4">IEEE Status</th>
                  <th className="py-3.5 px-4">Registered Date</th>
                  <th className="py-3.5 px-4 text-right">View</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {participants.map((p) => (
                  <tr key={p._id} className="hover:bg-slate-50/80 transition-colors">
                    {/* Registration ID */}
                    <td className="py-3.5 px-4 font-mono font-bold text-ieee-navy whitespace-nowrap">
                      {p.registrationId}
                    </td>

                    {/* Name */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="font-bold text-slate-900">{p.fullName}</div>
                    </td>

                    {/* Contact */}
                    <td className="py-3.5 px-4">
                      <div className="text-slate-700">{p.email}</div>
                      <div className="text-[11px] text-slate-400">{p.phone}</div>
                    </td>

                    {/* Institution */}
                    <td className="py-3.5 px-4 max-w-[200px]">
                      <div className="font-medium text-slate-800 truncate">{p.college}</div>
                      <div className="text-[11px] text-slate-400 truncate">{p.department}</div>
                    </td>

                    {/* Year */}
                    <td className="py-3.5 px-4 whitespace-nowrap text-slate-700 font-medium">
                      {p.year}
                    </td>

                    {/* IEEE Member */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {p.ieeeMember ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-ieee-navy border border-blue-200">
                          <Award className="w-3 h-3 mr-1 text-sky-600" />
                          Member ({p.ieeeMembershipId || 'ID Verified'})
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-500">
                          Non-Member
                        </span>
                      )}
                    </td>

                    {/* Registered Date */}
                    <td className="py-3.5 px-4 whitespace-nowrap text-[11px] text-slate-500">
                      {new Date(p.registeredAt).toLocaleString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>

                    {/* View Modal Action */}
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <button
                        onClick={() => setSelectedParticipant(p)}
                        className="p-1.5 rounded-md text-slate-400 hover:text-ieee-navy hover:bg-slate-100"
                        title="View Full Attendee Record"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
            <span>
              Showing {participants.length} of <strong>{totalCount}</strong> participants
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

      {/* Participant Detail Modal */}
      {selectedParticipant && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6 relative animate-in fade-in zoom-in-95 duration-150">
            <button
              onClick={() => setSelectedParticipant(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-600">
                Participant Record
              </span>
              <h3 className="text-xl font-bold text-slate-900 mt-0.5">
                {selectedParticipant.fullName}
              </h3>
              <div className="font-mono text-sm font-bold text-ieee-navy mt-1">
                {selectedParticipant.registrationId}
              </div>
            </div>

            <div className="space-y-3 text-xs divide-y divide-slate-100">
              <div className="pt-2 flex justify-between">
                <span className="text-slate-500 font-medium">Email Address:</span>
                <span className="font-semibold text-slate-900">{selectedParticipant.email}</span>
              </div>
              <div className="pt-2 flex justify-between">
                <span className="text-slate-500 font-medium">Phone Number:</span>
                <span className="font-semibold text-slate-900">{selectedParticipant.phone}</span>
              </div>
              <div className="pt-2 flex justify-between">
                <span className="text-slate-500 font-medium">College / Institution:</span>
                <span className="font-semibold text-slate-900 text-right max-w-xs">
                  {selectedParticipant.college}
                </span>
              </div>
              <div className="pt-2 flex justify-between">
                <span className="text-slate-500 font-medium">Department / Stream:</span>
                <span className="font-semibold text-slate-900">
                  {selectedParticipant.department}
                </span>
              </div>
              <div className="pt-2 flex justify-between">
                <span className="text-slate-500 font-medium">Year of Study:</span>
                <span className="font-semibold text-slate-900">{selectedParticipant.year}</span>
              </div>
              <div className="pt-2 flex justify-between">
                <span className="text-slate-500 font-medium">IEEE Member:</span>
                <span className="font-semibold text-slate-900">
                  {selectedParticipant.ieeeMember ? 'Yes' : 'No'}
                </span>
              </div>
              {selectedParticipant.ieeeMember && (
                <div className="pt-2 flex justify-between">
                  <span className="text-slate-500 font-medium">IEEE Membership ID:</span>
                  <span className="font-mono font-bold text-sky-700">
                    {selectedParticipant.ieeeMembershipId || 'N/A'}
                  </span>
                </div>
              )}
              <div className="pt-2 flex justify-between">
                <span className="text-slate-500 font-medium">Registration Timestamp:</span>
                <span className="font-semibold text-slate-900">
                  {new Date(selectedParticipant.registeredAt).toLocaleString()}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedParticipant(null)}
                className="btn-secondary text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventParticipants;

