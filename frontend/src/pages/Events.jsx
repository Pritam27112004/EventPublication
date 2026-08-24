import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, Calendar, X, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import eventService from '../services/eventService';
import EventGrid from '../components/EventGrid';

const EVENT_TYPES = [
  'All',
  'Workshop',
  'Seminar',
  'Technical Session',
  'Hackathon',
  'Conference',
  'Webinar',
  'Competition',
  'Other',
];

const MODES = ['All', 'Offline', 'Online', 'Hybrid'];

const SORT_OPTIONS = [
  { label: 'Date (Upcoming First)', value: 'date_asc' },
  { label: 'Date (Furthest First)', value: 'date_desc' },
  { label: 'Most Popular', value: 'popular' },
  { label: 'Recently Added', value: 'newest' },
];

const Events = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // State initialized from URL query params
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [eventType, setEventType] = useState(searchParams.get('eventType') || 'All');
  const [mode, setMode] = useState(searchParams.get('mode') || 'All');
  const [timeframe, setTimeframe] = useState(searchParams.get('timeframe') || 'upcoming');
  const [sortBy, setSortBy] = useState(searchParams.get('sortBy') || 'date_asc');
  const [page, setPage] = useState(parseInt(searchParams.get('page'), 10) || 1);

  const [events, setEvents] = useState([]);
  const [totalEvents, setTotalEvents] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch events based on active filters
  const fetchEvents = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const params = {
        page,
        limit: 9,
        sortBy,
      };

      if (search.trim()) params.search = search.trim();
      if (eventType !== 'All') params.eventType = eventType;
      if (mode !== 'All') params.mode = mode;
      if (timeframe !== 'all') params.timeframe = timeframe;

      const res = await eventService.getEvents(params);
      if (res.success) {
        setEvents(res.data || []);
        setTotalEvents(res.total || 0);
        setTotalPages(res.totalPages || 1);
      }
    } catch (err) {
      console.error('Error fetching events:', err);
      setError('Unable to load events at this moment. Please check your connection.');
    } finally {
      setLoading(false);
    }
  }, [search, eventType, mode, timeframe, sortBy, page]);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  // Sync state to URL search parameters
  useEffect(() => {
    const params = {};
    if (search) params.search = search;
    if (eventType !== 'All') params.eventType = eventType;
    if (mode !== 'All') params.mode = mode;
    if (timeframe !== 'upcoming') params.timeframe = timeframe;
    if (sortBy !== 'date_asc') params.sortBy = sortBy;
    if (page > 1) params.page = page.toString();

    setSearchParams(params, { replace: true });
  }, [search, eventType, mode, timeframe, sortBy, page, setSearchParams]);

  const handleResetFilters = () => {
    setSearch('');
    setEventType('All');
    setMode('All');
    setTimeframe('upcoming');
    setSortBy('date_asc');
    setPage(1);
  };

  const hasActiveFilters =
    search.trim() !== '' ||
    eventType !== 'All' ||
    mode !== 'All' ||
    timeframe !== 'upcoming' ||
    sortBy !== 'date_asc';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-8 sm:p-10 shadow-card relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-ieee-blue/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="relative z-10 max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-400">
            IEEE Computer Society Catalogue
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1 mb-3">
            Explore Technical Events & Programs
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Browse our upcoming workshops, hackathons, seminars, and technical sessions.
            Frictionless instant registration for students, developers, and researchers.
          </p>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-subtle space-y-4">
        {/* Row 1: Search Bar & Sort Dropdown */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by event title, topic, speaker, or keyword..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-ieee-blue/30 focus:border-ieee-blue transition-all"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <ArrowUpDown className="w-4 h-4 text-slate-400 flex-shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setPage(1);
              }}
              className="bg-slate-50 border border-slate-300 text-slate-700 text-sm rounded-lg px-3 py-2.5 focus:bg-white focus:outline-none focus:ring-2 focus:ring-ieee-blue/30"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Row 2: Category Filter Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
          <span className="text-xs font-semibold text-slate-500 mr-2 flex items-center">
            <SlidersHorizontal className="w-3.5 h-3.5 mr-1" />
            Category:
          </span>
          {EVENT_TYPES.map((type) => (
            <button
              key={type}
              onClick={() => {
                setEventType(type);
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                eventType === type
                  ? 'bg-ieee-navy text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Row 3: Mode & Timeframe Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100 text-xs">
          <div className="flex flex-wrap items-center gap-4">
            {/* Mode selector */}
            <div className="flex items-center space-x-2">
              <span className="font-semibold text-slate-500">Mode:</span>
              <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50">
                {MODES.map((m) => (
                  <button
                    key={m}
                    onClick={() => {
                      setMode(m);
                      setPage(1);
                    }}
                    className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
                      mode === m
                        ? 'bg-white text-ieee-navy shadow-sm font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Timeframe selector */}
            <div className="flex items-center space-x-2">
              <span className="font-semibold text-slate-500">Timeframe:</span>
              <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50">
                {[
                  { label: 'Upcoming', value: 'upcoming' },
                  { label: 'Concluded', value: 'past' },
                  { label: 'All', value: 'all' },
                ].map((t) => (
                  <button
                    key={t.value}
                    onClick={() => {
                      setTimeframe(t.value);
                      setPage(1);
                    }}
                    className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
                      timeframe === t.value
                        ? 'bg-white text-ieee-navy shadow-sm font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Reset Filters button */}
          {hasActiveFilters && (
            <button
              onClick={handleResetFilters}
              className="text-xs font-semibold text-rose-600 hover:text-rose-700 flex items-center hover:underline"
            >
              <X className="w-3.5 h-3.5 mr-1" />
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Results Header Count */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>
          Showing <strong className="text-slate-800">{events.length}</strong> of{' '}
          <strong className="text-slate-800">{totalEvents}</strong> IEEE CS events
        </span>
      </div>

      {/* Event Grid Display */}
      <EventGrid
        events={events}
        loading={loading}
        emptyTitle="No matching events found"
        emptyDescription="Try adjusting your keywords, category, or timeframe filters."
      />

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center space-x-2 pt-6">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="btn-secondary text-xs px-3 py-1.5"
          >
            Previous
          </button>
          <span className="text-xs font-medium text-slate-600 px-3">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="btn-secondary text-xs px-3 py-1.5"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Events;

