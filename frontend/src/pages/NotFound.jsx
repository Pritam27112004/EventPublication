import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-6">
      <div className="w-16 h-16 bg-blue-50 text-ieee-navy rounded-full flex items-center justify-center mx-auto ring-8 ring-blue-50/50">
        <Compass className="w-8 h-8" />
      </div>
      <div>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">404</h1>
        <h2 className="text-xl font-bold text-slate-800 mt-2">Page Not Found</h2>
        <p className="text-sm text-slate-500 mt-2">
          The IEEE Computer Society event page or resource you requested could not be located.
        </p>
      </div>
      <div>
        <Link to="/" className="btn-primary">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Return to Home Page
        </Link>
      </div>
    </div>
  );
};

export default NotFound;

