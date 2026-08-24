import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Users,
  TrendingUp,
  PlusCircle,
  Clock,
  ArrowRight,
  Shield,
  FileSpreadsheet,
  Layers,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from 'recharts';
import adminService from '../../services/adminService';
import LoadingSpinner from '../../components/LoadingSpinner';
import EventStatusBadge from '../../components/EventStatusBadge';

const PIE_COLORS = ['#00629B', '#002855', '#0284C7', '#0F766E', '#F59E0B', '#8B5CF6', '#EC4899'];

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        const res = await adminService.getDashboard();
        if (res.success && res.data) {
          setData(res.data);
        }
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
        setError('Unable to load dashboard statistics.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return <LoadingSpinner fullScreen message="Compiling analytics and registration statistics..." />;
  }

  if (error || !data) {
    return (
      <div className="p-8 text-center bg-white rounded-xl border border-slate-200">
        <p className="text-rose-600 font-semibold mb-4">{error || 'Dashboard unavailable'}</p>
        <button onClick={() => window.location.reload()} className="btn-primary">
          Retry
        </button>
      </div>
    );
  }

  const { summary, recentRegistrations = [], popularEvents = [], eventsByType = [], registrationTrend = [] } = data;

  return (
    <div className="space-y-8">
      {/* Top Banner / Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-ieee-navy to-ieee-blue rounded-2xl p-6 sm:p-8 text-white shadow-card">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-sky-300">
            Chapter Control Center
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">
            IEEE Computer Society Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-sky-100 mt-1 max-w-xl">
            Real-time event tracking, participant registrations, capacity monitors, and official Excel exports.
          </p>
        </div>

        <div className="flex items-center space-x-3 self-start sm:self-center">
          <Link
            to="/admin/events/create"
            className="btn-primary bg-white text-ieee-navy hover:bg-slate-100 font-bold text-xs py-2.5 px-4 shadow-sm"
          >
            <PlusCircle className="w-4 h-4 mr-1.5" />
            Launch New Event
          </Link>
        </div>
      </div>

      {/* 1. Core Summary Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Total Events */}
        <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-subtle flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-ieee-navy flex items-center justify-center font-bold">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-medium text-slate-500">Total Events</div>
            <div className="text-2xl font-extrabold text-slate-900">{summary.totalEvents}</div>
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-subtle flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-medium text-slate-500">Upcoming Active</div>
            <div className="text-2xl font-extrabold text-emerald-700">{summary.upcomingEvents}</div>
          </div>
        </div>

        {/* Total Registrations */}
        <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-subtle flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-sky-50 text-ieee-blue flex items-center justify-center font-bold">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-medium text-slate-500">Total Registrations</div>
            <div className="text-2xl font-extrabold text-slate-900">{summary.totalRegistrations}</div>
          </div>
        </div>

        {/* Registrations Today */}
        <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-subtle flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-medium text-slate-500">Registrations Today</div>
            <div className="text-2xl font-extrabold text-amber-600">{summary.registrationsToday}</div>
          </div>
        </div>
      </div>

      {/* 2. Visual Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 7-Day Registration Velocity Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-slate-200/80 shadow-subtle space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900">7-Day Registration Velocity</h3>
              <p className="text-xs text-slate-500">Daily incoming participant volume</p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 rounded text-slate-600">
              Live Aggregate
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={registrationTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="regGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00629B" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#00629B" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} allowDecimals={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="registrations"
                  name="Registrations"
                  stroke="#00629B"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#regGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Event Distribution by Type */}
        <div className="bg-white rounded-xl p-6 border border-slate-200/80 shadow-subtle space-y-4 flex flex-col justify-between">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-900">Events by Category</h3>
            <p className="text-xs text-slate-500">Workshops, Hackathons, Sessions</p>
          </div>

          <div className="h-52 w-full flex items-center justify-center">
            {eventsByType.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={eventsByType}
                    dataKey="count"
                    nameKey="type"
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={75}
                    paddingAngle={3}
                  >
                    {eventsByType.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      border: 'none',
                      borderRadius: '8px',
                      color: '#fff',
                      fontSize: '12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-xs text-slate-400">No events categorized yet</p>
            )}
          </div>

          <div className="space-y-1 text-xs max-h-24 overflow-y-auto">
            {eventsByType.map((t, idx) => (
              <div key={t.type} className="flex items-center justify-between text-slate-600">
                <span className="flex items-center">
                  <span
                    className="w-2.5 h-2.5 rounded-full mr-2"
                    style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}
                  ></span>
                  {t.type}
                </span>
                <span className="font-semibold text-slate-800">{t.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Top Events & Recent Registrations Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Popular Events */}
        <div className="bg-white rounded-xl p-6 border border-slate-200/80 shadow-subtle space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Most Popular Events</h3>
              <p className="text-xs text-slate-500">Highest registration uptake</p>
            </div>
            <Link
              to="/admin/events"
              className="text-xs font-semibold text-ieee-blue hover:text-ieee-navy inline-flex items-center"
            >
              All Events
              <ArrowRight className="w-3 h-3 ml-1" />
            </Link>
          </div>

          <div className="space-y-3">
            {popularEvents.map((ev) => {
              const fillPct = Math.min(
                100,
                Math.round((ev.registrationCount / ev.maxParticipants) * 100)
              );
              return (
                <div
                  key={ev._id}
                  className="p-3.5 rounded-lg bg-slate-50 hover:bg-slate-100/80 transition-colors border border-slate-200/60"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <Link
                      to={`/admin/events/${ev._id}/participants`}
                      className="text-xs font-bold text-slate-900 hover:text-ieee-blue truncate max-w-[240px]"
                    >
                      {ev.title}
                    </Link>
                    <EventStatusBadge status={ev.status} />
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                    <span>
                      {ev.registrationCount} / {ev.maxParticipants} seats filled
                    </span>
                    <span className="font-bold text-slate-700">{fillPct}%</span>
                  </div>

                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-ieee-blue rounded-full"
                      style={{ width: `${fillPct}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Registrations Table */}
        <div className="bg-white rounded-xl p-6 border border-slate-200/80 shadow-subtle space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Recent Registrations</h3>
              <p className="text-xs text-slate-500">Latest incoming attendee passes</p>
            </div>
            <span className="text-xs text-slate-400">Live stream</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3">Registration ID</th>
                  <th className="py-2.5 px-3">Participant</th>
                  <th className="py-2.5 px-3">Event</th>
                  <th className="py-2.5 px-3">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentRegistrations.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="py-6 text-center text-slate-400">
                      No registrations recorded yet.
                    </td>
                  </tr>
                ) : (
                  recentRegistrations.map((reg) => (
                    <tr key={reg._id} className="hover:bg-slate-50/80">
                      <td className="py-2.5 px-3 font-mono font-bold text-ieee-navy">
                        {reg.registrationId}
                      </td>
                      <td className="py-2.5 px-3">
                        <div className="font-semibold text-slate-800">{reg.fullName}</div>
                        <div className="text-[11px] text-slate-400 truncate max-w-[120px]">
                          {reg.email}
                        </div>
                      </td>
                      <td className="py-2.5 px-3 font-medium text-slate-700 truncate max-w-[140px]">
                        {reg.eventId?.title || 'Event'}
                      </td>
                      <td className="py-2.5 px-3 text-[11px] text-slate-400 whitespace-nowrap">
                        {new Date(reg.registeredAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

