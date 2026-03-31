import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquarePlus, 
  Trash2, 
  ChevronLeft, 
  ChevronRight, 
  LogOut, 
  User,
  LayoutDashboard,
  Settings
} from 'lucide-react';
import { useChat } from '../../context/ChatContext';
import { useAuth } from '../../context/AuthContext';
import ProfileModal from '../Profile/ProfileModal';

const BACKEND_URL = 'http://localhost:5001';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const { sessions, currentSessionId, loadSession, createNewSession, deleteSession } = useChat();
  const { user, logout } = useAuth();
  const [showProfileModal, setShowProfileModal] = useState(false);

  return (
    <>
      <motion.aside
        initial={false}
        animate={{ width: isOpen ? '280px' : '0px' }}
        className="h-full bg-slate-900 border-r border-slate-800 flex flex-col relative z-20 overflow-hidden"
      >
        {/* New Chat Button */}
        <div className="p-4">
          <button
            onClick={createNewSession}
            className="w-full flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-500 text-white font-medium py-3 px-4 rounded-xl transition-all shadow-lg active:scale-[0.98]"
          >
            <MessageSquarePlus size={18} />
            <span>New Session</span>
          </button>
        </div>

        {/* Session List */}
        <div className="flex-1 overflow-y-auto px-2 space-y-1">
          <h3 className="px-4 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Previous Mentorships
          </h3>
          {sessions.length === 0 && (
            <p className="px-4 py-3 text-xs text-slate-600 italic">No sessions yet. Start chatting!</p>
          )}
          {sessions.map((session) => (
            <div
              key={session._id}
              className={`group relative flex items-center px-4 py-3 rounded-xl cursor-pointer transition-all ${
                currentSessionId === session._id 
                ? 'bg-slate-800 text-primary-400' 
                : 'hover:bg-slate-800/50 text-slate-400'
              }`}
              onClick={() => loadSession(session._id)}
            >
              <LayoutDashboard size={16} className="shrink-0 mr-3" />
              <span className="truncate text-sm font-medium pr-8">{session.title}</span>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteSession(session._id);
                }}
                className="absolute right-2 opacity-0 group-hover:opacity-100 p-1.5 hover:text-red-400 transition-opacity"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>

        {/* User Mini Profile */}
        <div className="p-4 border-t border-slate-800">
          {/* Clickable profile area → opens modal */}
          <button
            onClick={() => setShowProfileModal(true)}
            className="w-full flex items-center gap-3 mb-3 px-2 py-2 rounded-xl hover:bg-slate-800/60 transition-colors group"
          >
            <div className="w-9 h-9 rounded-full bg-primary-500/20 border border-primary-500/30 flex items-center justify-center text-primary-400 font-bold overflow-hidden flex-shrink-0">
              {user?.profilePic ? (
                <img
                  src={`${BACKEND_URL}${user.profilePic}`}
                  alt="avatar"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-sm font-bold">
                  {user?.name?.[0]?.toUpperCase() || <User size={16} />}
                </span>
              )}
            </div>
            <div className="flex-1 min-w-0 text-left">
              <p className="text-sm font-medium text-slate-200 truncate">{user?.name}</p>
              <p className="text-xs text-slate-500 truncate">{user?.email}</p>
            </div>
            <Settings size={15} className="text-slate-600 group-hover:text-slate-400 transition-colors flex-shrink-0" />
          </button>

          <button
            onClick={logout}
            className="w-full flex items-center gap-2 text-slate-400 hover:text-red-400 hover:bg-red-400/5 py-2 px-3 rounded-lg transition-colors text-sm"
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Collapse Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="absolute top-1/2 -right-3 h-10 w-6 bg-slate-900 border border-slate-800 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-200 transition-colors z-30"
        >
          {isOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </button>
      </motion.aside>

      {/* Profile Modal (rendered outside aside to avoid clipping) */}
      <AnimatePresence>
        {showProfileModal && (
          <ProfileModal onClose={() => setShowProfileModal(false)} />
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
