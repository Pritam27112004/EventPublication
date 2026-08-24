import React, { useState } from 'react';
import {
  User,
  Lock,
  Shield,
  CheckCircle,
  AlertCircle,
  Save,
  Loader2,
  Server,
  Database,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AdminProfile = () => {
  const { admin, updateProfile } = useAuth();

  const [name, setName] = useState(admin?.name || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg(null);
    setErrorMsg(null);

    if (newPassword && newPassword !== confirmPassword) {
      setErrorMsg('New password and confirmation do not match');
      return;
    }

    if (newPassword && newPassword.length < 6) {
      setErrorMsg('New password must be at least 6 characters long');
      return;
    }

    try {
      setSubmitting(true);
      const payload = {};
      if (name.trim() && name !== admin.name) payload.name = name.trim();
      if (newPassword) {
        payload.currentPassword = currentPassword;
        payload.newPassword = newPassword;
      }

      if (Object.keys(payload).length === 0) {
        setErrorMsg('No changes were made.');
        setSubmitting(false);
        return;
      }

      await updateProfile(payload);
      setSuccessMsg('Profile and security credentials updated successfully.');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      console.error('Update profile error:', err);
      setErrorMsg(
        err.response?.data?.message || err.message || 'Failed to update admin profile.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Admin Profile & Security</h1>
        <p className="text-xs text-slate-500">
          Manage your IEEE Computer Society chapter administrator credentials.
        </p>
      </div>

      {/* Alerts */}
      {successMsg && (
        <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center space-x-2">
          <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Account Info Card */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-subtle space-y-4">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-full bg-ieee-navy text-white font-extrabold text-lg flex items-center justify-center ring-4 ring-blue-50">
            {admin?.name ? admin.name.charAt(0).toUpperCase() : 'A'}
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">{admin?.name || 'Administrator'}</h2>
            <p className="text-xs text-slate-500">{admin?.email}</p>
            <div className="mt-1">
              <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold bg-blue-50 text-ieee-navy border border-blue-200">
                <Shield className="w-3 h-3 mr-1 text-sky-600" />
                {admin?.role || 'ADMIN'} Privileges
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Profile & Password Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200 shadow-subtle space-y-6"
      >
        <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
          Account Settings
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Administrator Display Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Admin Email Address (Read-only)
            </label>
            <input
              type="email"
              disabled
              value={admin?.email || ''}
              className="w-full px-3.5 py-2.5 bg-slate-100 border border-slate-200 rounded-lg text-sm text-slate-500 cursor-not-allowed"
            />
          </div>
        </div>

        <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2 pt-4">
          Change Secret Password
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Current Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                New Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Confirm New Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="btn-primary text-xs px-6 py-2.5 bg-ieee-navy hover:bg-ieee-dark flex items-center"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Updating Credentials...
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save Profile Changes
              </>
            )}
          </button>
        </div>
      </form>

      {/* System Status Details */}
      <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 text-xs text-slate-600 space-y-3">
        <h4 className="font-bold text-slate-800 flex items-center">
          <Server className="w-4 h-4 mr-1.5 text-ieee-navy" />
          Environment & System Telemetry
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
          <div>
            • <strong>Backend API:</strong> Node.js / Express.js
          </div>
          <div>
            • <strong>Database Engine:</strong> MongoDB (Atlas Mongoose Driver)
          </div>
          <div>
            • <strong>Auth Engine:</strong> JSON Web Tokens (JWT) + bcrypt
          </div>
          <div>
            • <strong>Export Engine:</strong> ExcelJS Workbook Streamer
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;

