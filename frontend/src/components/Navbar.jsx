import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Shield, Calendar, Sparkles, ExternalLink } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, admin } = useAuth();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Events', path: '/events' },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-subtle">
      {/* Top Academic Sub-bar */}
      <div className="bg-ieee-dark text-white text-[11px] font-medium py-1.5 px-4 sm:px-6 lg:px-8 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center space-x-3">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>Official IEEE Computer Society Event & Registration Portal</span>
        </div>
        <div className="hidden sm:flex items-center space-x-4 text-slate-300">
          <a
            href="https://www.computer.org"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors inline-flex items-center"
          >
            computer.org
            <ExternalLink className="w-2.5 h-2.5 ml-1 opacity-70" />
          </a>
          <span>•</span>
          <a
            href="https://www.ieee.org"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors inline-flex items-center"
          >
            ieee.org
            <ExternalLink className="w-2.5 h-2.5 ml-1 opacity-70" />
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-lg bg-ieee-navy flex items-center justify-center text-white shadow-sm ring-2 ring-ieee-blue/20 group-hover:scale-105 transition-transform">
              <svg className="w-6 h-6 fill-current text-white" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-base tracking-tight text-ieee-navy leading-tight">
                IEEE COMPUTER SOCIETY
              </span>
              <span className="text-[11px] font-semibold text-ieee-blue tracking-wide uppercase">
                Student Branch Chapter
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-4 py-2 rounded-md text-sm font-semibold transition-colors ${
                  isActive(link.path)
                    ? 'text-ieee-navy bg-slate-100'
                    : 'text-slate-600 hover:text-ieee-navy hover:bg-slate-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <a
              href="/#about"
              className="px-4 py-2 rounded-md text-sm font-semibold text-slate-600 hover:text-ieee-navy hover:bg-slate-50 transition-colors"
            >
              About IEEE CS
            </a>
            <a
              href="/#contact"
              className="px-4 py-2 rounded-md text-sm font-semibold text-slate-600 hover:text-ieee-navy hover:bg-slate-50 transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* Right Action: Admin Portal CTA */}
          <div className="hidden md:flex items-center space-x-3">
            {isAuthenticated ? (
              <Link
                to="/admin/dashboard"
                className="inline-flex items-center px-4 py-2 text-xs font-bold text-white bg-ieee-navy hover:bg-ieee-dark rounded-md shadow-sm transition-all"
              >
                <Shield className="w-3.5 h-3.5 mr-1.5 text-sky-400" />
                Admin Dashboard
              </Link>
            ) : (
              <Link
                to="/admin/login"
                className="inline-flex items-center px-3.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-ieee-navy hover:bg-slate-100 rounded-md border border-slate-200 transition-colors"
              >
                <Shield className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
                Admin Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-5 space-y-2 shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2.5 rounded-md text-sm font-semibold ${
                isActive(link.path)
                  ? 'text-ieee-navy bg-slate-100'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <a
            href="/#about"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-md text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            About IEEE CS
          </a>
          <a
            href="/#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-md text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Contact
          </a>

          <div className="pt-3 border-t border-slate-100">
            {isAuthenticated ? (
              <Link
                to="/admin/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center px-4 py-2.5 text-sm font-bold text-white bg-ieee-navy rounded-md"
              >
                <Shield className="w-4 h-4 mr-2 text-sky-400" />
                Go to Admin Dashboard
              </Link>
            ) : (
              <Link
                to="/admin/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md"
              >
                <Shield className="w-4 h-4 mr-2 text-slate-500" />
                Admin Portal Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;

