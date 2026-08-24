import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Globe, MapPin, ShieldCheck, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-14 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Column 1: IEEE CS About */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-ieee-blue flex items-center justify-center text-white font-bold">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <span className="font-extrabold text-sm tracking-wider text-white">
                IEEE COMPUTER SOCIETY
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              The premier source for information, inspiration, and collaboration in computer science
              and engineering. Connecting developers, researchers, and tech pioneers worldwide.
            </p>
            <div className="flex items-center space-x-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Official Chapter Event Management Portal</span>
            </div>
          </div>

          {/* Column 2: Event Tracks */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Focus Tracks
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link to="/events?eventType=Workshop" className="hover:text-white transition-colors">
                  Hands-on Technical Workshops
                </Link>
              </li>
              <li>
                <Link to="/events?eventType=Hackathon" className="hover:text-white transition-colors">
                  Hackathons & Competitions
                </Link>
              </li>
              <li>
                <Link to="/events?eventType=Technical%20Session" className="hover:text-white transition-colors">
                  AI & Quantum Tech Sessions
                </Link>
              </li>
              <li>
                <Link to="/events?eventType=Webinar" className="hover:text-white transition-colors">
                  Webinars & Research Talks
                </Link>
              </li>
              <li>
                <Link to="/events?eventType=Conference" className="hover:text-white transition-colors">
                  Annual Conferences & Summits
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Useful Links */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Resources & Chapters
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <a
                  href="https://www.computer.org/membership"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors inline-flex items-center"
                >
                  Join IEEE Computer Society
                </a>
              </li>
              <li>
                <a
                  href="https://www.computer.org/publications/tech-news"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Computing Now & Tech News
                </a>
              </li>
              <li>
                <a
                  href="https://ieeexplore.ieee.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  IEEE Xplore Digital Library
                </a>
              </li>
              <li>
                <Link to="/admin/login" className="hover:text-white transition-colors text-slate-400 font-medium">
                  Chapter Officer Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Chapter Location */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Get In Touch
            </h4>
            <p className="text-xs text-slate-400 flex items-start space-x-2">
              <MapPin className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
              <span>IEEE Student Branch Chapter, Department of Computer Science & Engineering</span>
            </p>
            <p className="text-xs text-slate-400 flex items-center space-x-2">
              <Mail className="w-4 h-4 text-slate-500 flex-shrink-0" />
              <span>events@ieeecs.org</span>
            </p>
            <p className="text-xs text-slate-400 flex items-center space-x-2">
              <Globe className="w-4 h-4 text-slate-500 flex-shrink-0" />
              <span>www.computer.org</span>
            </p>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} IEEE Computer Society. Advancing Technology for Humanity.</p>
          <p className="mt-2 sm:mt-0 flex items-center">
            Built with dedication for IEEE CS Student Community
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

