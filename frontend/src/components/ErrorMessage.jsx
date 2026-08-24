import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

const ErrorMessage = ({
  message = 'An unexpected error occurred. Please try again.',
  onRetry,
  className = '',
}) => {
  return (
    <div
      className={`p-5 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 flex items-start space-x-3 shadow-subtle ${className}`}
    >
      <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
      <div className="flex-1">
        <h4 className="text-sm font-semibold text-rose-900 mb-1">Error Occurred</h4>
        <p className="text-sm text-rose-700 leading-relaxed">{message}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="mt-3 inline-flex items-center text-xs font-semibold text-rose-900 bg-rose-100 hover:bg-rose-200 px-3 py-1.5 rounded transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
            Try Again
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorMessage;

