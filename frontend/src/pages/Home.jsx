import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Sparkles,
  Award,
  Users,
  Terminal,
  Cpu,
  ShieldAlert,
  Cloud,
  CheckCircle,
  ExternalLink,
} from 'lucide-react';
import eventService from '../services/eventService';
import EventGrid from '../components/EventGrid';
import LoadingSpinner from '../components/LoadingSpinner';

const Home = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUpcomingEvents = async () => {
      try {
        setLoading(true);
        const res = await eventService.getEvents({
          timeframe: 'upcoming',
          limit: 6,
          sortBy: 'date_asc',
        });
        if (res.success) {
          setEvents(res.data || []);
        }
      } catch (err) {
        console.error('Failed to load events:', err);
        setError('Unable to load upcoming events right now.');
      } finally {
        setLoading(false);
      }
    };

    fetchUpcomingEvents();
  }, []);

  const domains = [
    {
      title: 'Artificial Intelligence & AGI',
      description: 'Deep neural networks, generative AI, LLMs, computer vision, and cognitive architectures.',
      icon: Cpu,
      tag: 'AI / ML',
      color: 'from-blue-600 to-indigo-700',
    },
    {
      title: 'Cybersecurity & Defense',
      description: 'Network forensics, zero-trust protocols, offensive penetration testing, and SSDLC.',
      icon: ShieldAlert,
      tag: 'Security',
      color: 'from-slate-800 to-slate-900',
    },
    {
      title: 'Quantum Computing',
      description: 'Qubits, quantum algorithms, superposition, and hands-on circuit design with Qiskit.',
      icon: Sparkles,
      tag: 'Quantum',
      color: 'from-sky-600 to-cyan-700',
    },
    {
      title: 'Cloud & Distributed Systems',
      description: 'Kubernetes orchestration, serverless patterns, microservice observability, and edge computing.',
      icon: Cloud,
      tag: 'Cloud & DevOps',
      color: 'from-teal-600 to-emerald-700',
    },
  ];

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      {/* 1. Hero Section */}
      <section className="relative bg-gradient-to-b from-slate-900 via-ieee-navy to-slate-900 text-white overflow-hidden py-20 sm:py-28">
        {/* Subtle grid backdrop */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* IEEE Chapter Eyebrow Badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold tracking-wider uppercase text-sky-300 mb-6">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping"></span>
            <span>IEEE Computer Society Chapter</span>
          </div>

          {/* Main Hero Typography */}
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight mb-6">
            Technology <span className="text-sky-400">•</span> Innovation{' '}
            <span className="text-sky-400">•</span> Community
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal mb-10">
            Discover upcoming IEEE Computer Society technical sessions, hands-on workshops,
            hackathons, and conferences. Zero account required for participants.
          </p>

          {/* Hero CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/events"
              className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 bg-ieee-blue hover:bg-sky-600 text-white font-semibold text-sm rounded-lg shadow-lg shadow-sky-900/30 transition-all group"
            >
              Explore Events
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="#about"
              className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 bg-white/10 hover:bg-white/15 text-white font-semibold text-sm rounded-lg border border-white/20 backdrop-blur-sm transition-colors"
            >
              About IEEE CS
            </a>
          </div>

          {/* Quick Stat Pill Highlights */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-10 border-t border-white/10">
            <div className="p-3 bg-white/5 rounded-lg border border-white/10">
              <div className="text-2xl sm:text-3xl font-extrabold text-white">100%</div>
              <div className="text-xs text-slate-300 mt-1">Frictionless Registration</div>
            </div>
            <div className="p-3 bg-white/5 rounded-lg border border-white/10">
              <div className="text-2xl sm:text-3xl font-extrabold text-sky-400">300+</div>
              <div className="text-xs text-slate-300 mt-1">Per-Event Capacity</div>
            </div>
            <div className="p-3 bg-white/5 rounded-lg border border-white/10">
              <div className="text-2xl sm:text-3xl font-extrabold text-white">Instant</div>
              <div className="text-xs text-slate-300 mt-1">Pass & Email Confirmation</div>
            </div>
            <div className="p-3 bg-white/5 rounded-lg border border-white/10">
              <div className="text-2xl sm:text-3xl font-extrabold text-sky-400">Official</div>
              <div className="text-xs text-slate-300 mt-1">IEEE CS Certificates</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Upcoming Events Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-slate-200">
          <div>
            <div className="flex items-center space-x-2 text-ieee-navy text-xs font-bold uppercase tracking-wider mb-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>Calendar</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Upcoming IEEE CS Events
            </h2>
          </div>
          <Link
            to="/events"
            className="mt-4 md:mt-0 inline-flex items-center text-sm font-semibold text-ieee-blue hover:text-ieee-navy transition-colors group"
          >
            View all events
            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner message="Fetching upcoming events..." />
        ) : error ? (
          <div className="p-6 bg-rose-50 text-rose-700 rounded-xl text-center border border-rose-200">
            {error}
          </div>
        ) : (
          <EventGrid
            events={events}
            emptyTitle="No upcoming events currently scheduled"
            emptyDescription="Please check back soon or explore past archives."
          />
        )}
      </section>

      {/* 3. Technical Focus Domains */}
      <section className="bg-slate-100 py-16 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-xs font-bold text-ieee-blue uppercase tracking-widest mb-2">
              Technology Tracks
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Explore Our Core Engineering Domains
            </p>
            <p className="text-sm text-slate-600 mt-2">
              Hands-on sessions curated by experienced industry leaders, researchers, and IEEE Fellows.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {domains.map((d) => {
              const Icon = d.icon;
              return (
                <div
                  key={d.title}
                  className="bg-white rounded-xl p-6 border border-slate-200/80 shadow-subtle hover:shadow-card transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-ieee-navy text-white flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-ieee-blue">
                      {d.tag}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 mt-1 mb-2">{d.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{d.description}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <Link
                      to={`/events?search=${encodeURIComponent(d.tag)}`}
                      className="text-xs font-semibold text-ieee-navy hover:text-ieee-blue inline-flex items-center"
                    >
                      Browse sessions
                      <ArrowRight className="w-3 h-3 ml-1" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Why Attend IEEE CS Events */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-bold text-ieee-navy uppercase tracking-widest">
              Advancing Technology for Humanity
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-2 mb-4">
              About the IEEE Computer Society
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              The IEEE Computer Society is the world’s premier organization of computing
              professionals. With over 375,000 members worldwide, our student branch chapter brings
              industry-grade technical workshops, competitive hackathons, and research mentorship
              directly to students and young professionals.
            </p>

            <div className="space-y-3.5">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Hands-on Practical Exposure</h4>
                  <p className="text-xs text-slate-600">
                    Direct code labs and real-world architectures rather than passive slide lectures.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Recognized Participation Credentials</h4>
                  <p className="text-xs text-slate-600">
                    Verified digital certificates of participation issued for all completed events.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Frictionless Public Access</h4>
                  <p className="text-xs text-slate-600">
                    No login or complex onboarding. Choose an event, fill the form, and get your registration ID.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Academic Banner Box */}
          <div className="bg-slate-900 text-white rounded-2xl p-8 sm:p-10 shadow-elevated border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-ieee-blue/20 rounded-full blur-3xl"></div>
            <h3 className="text-xl font-bold mb-3">Join the IEEE CS Student Chapter</h3>
            <p className="text-xs text-slate-300 leading-relaxed mb-6">
              Become a formal IEEE Computer Society member to receive exclusive conference discounts,
              access to the IEEE Xplore digital research repository, and leadership opportunities.
            </p>
            <div className="space-y-3">
              <a
                href="https://www.computer.org/membership"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center px-4 py-3 bg-white text-ieee-navy font-bold text-xs rounded-lg hover:bg-slate-100 transition-colors shadow-sm"
              >
                Become an IEEE Member
                <ExternalLink className="w-3.5 h-3.5 ml-2" />
              </a>
              <Link
                to="/events"
                className="w-full inline-flex items-center justify-center px-4 py-3 bg-slate-800 text-slate-200 font-semibold text-xs rounded-lg hover:bg-slate-700 transition-colors border border-slate-700"
              >
                Browse Current Event Catalogue
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Contact Section */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="bg-gradient-to-r from-ieee-navy to-ieee-blue text-white rounded-2xl p-8 sm:p-12 shadow-card">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-2">
              Have Questions or Proposal for a Technical Session?
            </h2>
            <p className="text-sm text-sky-100 mb-6">
              We welcome speaker suggestions, student inquiries, and chapter collaborations. Reach out to our organizing team.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="mailto:events@ieeecs.org"
                className="btn-secondary text-slate-900 font-semibold text-xs px-5 py-2.5 bg-white hover:bg-slate-100"
              >
                Email: events@ieeecs.org
              </a>
              <Link
                to="/events"
                className="inline-flex items-center px-5 py-2.5 rounded-md text-xs font-semibold text-white bg-white/20 hover:bg-white/30 transition-colors"
              >
                View Event Schedule
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

