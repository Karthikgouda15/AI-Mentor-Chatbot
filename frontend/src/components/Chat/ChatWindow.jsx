import React, { useEffect, useRef } from 'react';
import { Menu, Info, Sparkles, Sidebar as SidebarIcon } from 'lucide-react';
import { useChat } from '../../context/ChatContext';
import { useAuth } from '../../context/AuthContext';
import ChatBubble from './ChatBubble';
import MessageInput from './MessageInput';
import BotTyping from './BotTyping';

const ChatWindow = ({ onToggleSidebar, isSidebarOpen }) => {
  const { messages, loading, sendMessage, currentSessionId } = useChat();
  const { user } = useAuth();
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  return (
    <div className="flex-1 flex flex-col h-full bg-dark-bg relative">
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-4 sm:px-8 border-b border-slate-800/60 bg-dark-bg/40 backdrop-blur-md sticky top-0 z-10 w-full">
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={onToggleSidebar}
            className="p-2 -ml-2 text-slate-400 hover:text-slate-200 transition-colors rounded-lg hover:bg-slate-800"
          >
            <SidebarIcon size={20} />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
            <h2 className="text-sm sm:text-base font-semibold text-slate-200">AI Mentor <span className="text-primary-500 text-xs hidden sm:inline ml-1 font-normal opacity-80">(GPT-4o)</span></h2>
          </div>
        </div>
        
        <div className="flex items-center gap-2 sm:gap-4">
          <button className="hidden sm:flex items-center gap-2 text-xs font-medium text-primary-400 bg-primary-400/5 px-3 py-1.5 rounded-full border border-primary-500/20 hover:bg-primary-400/10 transition-all">
            <Sparkles size={14} />
            <span>Premium Plan</span>
          </button>
          <button className="p-2 text-slate-400 hover:text-slate-200 transition-colors rounded-lg hover:bg-slate-800">
            <Info size={20} />
          </button>
        </div>
      </header>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 sm:py-8 space-y-2">
        <div className="max-w-4xl mx-auto w-full">
          {messages.length === 0 ? (
            <div className="h-[60vh] flex flex-col items-center justify-center text-center space-y-6">
              <div className="w-20 h-20 bg-primary-500/10 rounded-3xl flex items-center justify-center text-primary-500 border border-primary-500/20 shadow-2xl shadow-primary-500/5 animate-bounce-slow">
                <Sparkles size={40} />
              </div>
              <div className="space-y-2 max-w-sm">
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-100">Welcome, {user?.name?.split(' ')[0] || 'User'}!</h1>
                <p className="text-slate-400 text-sm sm:text-base">
                  I'm your AI Mentorship partner. Ready to build a roadmap, review code, or plan your next career move?
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg mt-4">
                {[
                  "Help me learn React & Node.js",
                  "Review my portfolio project",
                  "Prep me for a Senior Role interview",
                  "Explain Docker like I'm five"
                ].map((suggestion, idx) => (
                  <button
                    key={idx}
                    onClick={() => sendMessage(suggestion)}
                    className="p-3 text-left text-sm font-medium border border-slate-700/60 rounded-xl hover:bg-slate-800/60 hover:border-primary-500/40 transition-all text-slate-300"
                  >
                    "{suggestion}"
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messages.map((msg) => (
                <ChatBubble
                  key={msg._id}
                  message={msg.message}
                  role={msg.role}
                  timestamp={msg.createdAt}
                  attachment={msg.attachment}
                  user={user}
                />
              ))}
              {loading && <BotTyping />}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>
      </div>

      {/* Input Section */}
      <MessageInput onSend={sendMessage} loading={loading} />
    </div>
  );
};

export default ChatWindow;
