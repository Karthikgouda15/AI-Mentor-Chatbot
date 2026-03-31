import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Camera, User, Save, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const BACKEND_URL = 'http://localhost:5001';

const ProfileModal = ({ onClose }) => {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [previewUrl, setPreviewUrl] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef(null);

  const currentAvatar = previewUrl
    ? previewUrl
    : user?.profilePic
    ? `${BACKEND_URL}${user.profilePic}`
    : null;

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append('name', name);
      if (selectedFile) formData.append('profilePic', selectedFile);
      await updateProfile(formData);
      setSuccess(true);
      setTimeout(() => onClose(), 1200);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="bg-slate-900 border border-slate-700/60 rounded-2xl p-6 w-full max-w-sm shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-100">Edit Profile</h2>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Avatar Upload */}
          <div className="flex flex-col items-center mb-6">
            <div
              className="relative w-24 h-24 rounded-full cursor-pointer group"
              onClick={() => fileInputRef.current?.click()}
            >
              {currentAvatar ? (
                <img
                  src={currentAvatar}
                  alt="avatar"
                  className="w-24 h-24 rounded-full object-cover border-2 border-primary-500/30"
                />
              ) : (
                <div className="w-24 h-24 rounded-full bg-primary-500/10 border-2 border-primary-500/30 flex items-center justify-center text-primary-400 text-3xl font-bold">
                  {user?.name?.[0]?.toUpperCase() || <User size={32} />}
                </div>
              )}
              {/* Hover overlay */}
              <div className="absolute inset-0 rounded-full bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <Camera size={24} className="text-white" />
              </div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
            <p className="text-xs text-slate-500 mt-2">Click avatar to change photo</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="text-xs font-medium text-slate-400 ml-1 mb-1 block">Display Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-800/40 border border-slate-700/50 rounded-xl py-2.5 px-4 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 transition-all text-slate-200 text-sm"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-400 ml-1 mb-1 block">Email</label>
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="w-full bg-slate-800/20 border border-slate-700/30 rounded-xl py-2.5 px-4 text-slate-500 text-sm cursor-not-allowed"
              />
            </div>

            <button
              type="submit"
              disabled={saving || success}
              className="w-full flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-500 disabled:bg-primary-600/50 text-white font-semibold py-3 rounded-xl transition-all shadow-lg mt-2"
            >
              {saving ? (
                <><Loader2 size={18} className="animate-spin" /><span>Saving...</span></>
              ) : success ? (
                <span>✓ Saved!</span>
              ) : (
                <><Save size={18} /><span>Save Changes</span></>
              )}
            </button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProfileModal;
