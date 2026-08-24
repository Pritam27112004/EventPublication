import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Calendar,
  PlusCircle,
  UserCheck,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Shield,
  Layers,
  ChevronRight,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Events Management', path: '/admin/events', icon: Calendar },
    { name: 'Launch New Event', path: '/admin/events/create', icon: PlusCircle },
    { name: 'Admin Profile', path: '/admin/profile', icon: UserCheck },
  ];

  // Helper for active breadcrumb title
  const getPageTitle = () => {
    if (location.pathname === '/admin/dashboard') return 'Dashboard Analytics';
    if (location.pathname === '/admin/events') return 'Events Management';
    if (location.pathname === '/admin/events/create') return 'Create New Event';
    if (location.pathname.includes('/edit')) return 'Edit Event';
    if (location.pathname.includes('/participants')) return 'Event Participants & Export';
    if (location.pathname === '/admin/profile') return 'Admin Profile & Security';
    return 'Admin Portal';
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      {/* Mobile Drawer Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/60 md:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white flex flex-col justify-between transition-transform duration-200 ease-in-out md:translate-x-0 md:static md:inset-auto ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Brand Header */}
          <div className="h-16 px-6 bg-slate-950 flex items-center justify-between border-b border-slate-800">
            <Link to="/admin/dashboard" className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-ieee-blue flex items-center justify-center text-white font-bold">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-sm tracking-wide text-white leading-tight">
                  IEEE CS ADMIN
                </span>
                <span className="text-[10px] text-sky-400 font-medium">Officer Portal</span>
              </div>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="md:hidden text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="px-3 py-6 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.path === '/admin/dashboard'}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-ieee-navy text-white shadow-sm font-semibold'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                    }`
                  }
                >
                  <Icon className="w-4 h-4 mr-3 text-sky-400" />
                  {item.name}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom User Profile & Actions */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/60 space-y-3">
          {/* Admin Info Card */}
          <div className="px-2 py-1 flex items-center space-x-3">
            <div className="w-9 h-9 rounded-full bg-ieee-blue/30 text-sky-300 font-bold flex items-center justify-center text-xs ring-1 ring-sky-500/30">
              {admin?.name ? admin.name.charAt(0).toUpperCase() : 'A'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-white truncate">{admin?.name || 'Admin'}</p>
              <p className="text-[11px] text-slate-400 truncate">{admin?.email || 'admin@ieeecs.org'}</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800/80">
            <Link
              to="/"
              target="_blank"
              className="flex items-center justify-center px-2 py-1.5 rounded-md text-[11px] font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <ExternalLink className="w-3 h-3 mr-1" />
              Public Site
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center justify-center px-2 py-1.5 rounded-md text-[11px] font-medium text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 transition-colors"
            >
              <LogOut className="w-3 h-3 mr-1" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Admin Topbar */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30 shadow-subtle">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden p-2 text-slate-600 hover:text-slate-900 rounded-md hover:bg-slate-100 focus:outline-none"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex items-center text-xs font-medium text-slate-500 space-x-1.5">
              <span>Admin</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-semibold text-slate-800 text-sm">{getPageTitle()}</span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-ieee-navy border border-blue-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse"></span>
              {admin?.role || 'ADMIN'}
            </span>
            <Link
              to="/admin/events/create"
              className="btn-primary text-xs py-1.5 px-3 bg-ieee-navy hover:bg-ieee-dark"
            >
              <PlusCircle className="w-3.5 h-3.5 mr-1" />
              <span className="hidden sm:inline">New Event</span>
              <span className="sm:hidden">New</span>
            </Link>
          </div>
        </header>

        {/* Page View Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;

