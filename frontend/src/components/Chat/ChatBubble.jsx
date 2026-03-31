import React from 'react';
import { motion } from 'framer-motion';
import { User, Cpu, Download, FileText } from 'lucide-react';
import { format } from 'date-fns';
import { clsx } from 'clsx';
import ReactMarkdown from 'react-markdown';

const BACKEND_URL = 'http://localhost:5001';

const AttachmentRenderer = ({ attachment, isUser }) => {
  if (!attachment?.url) return null;

  const isImage = attachment.fileType?.startsWith('image/');
  const src = attachment.url.startsWith('blob:')
    ? attachment.url
    : `${BACKEND_URL}${attachment.url}`;

  if (isImage) {
    return (
      <a href={src} target="_blank" rel="noopener noreferrer" className="block mt-2">
        <img
          src={src}
          alt={attachment.fileName || 'attachment'}
          className="max-w-xs max-h-60 rounded-xl object-cover border border-slate-700/50 hover:opacity-90 transition-opacity"
        />
      </a>
    );
  }

  return (
    <a
      href={src}
      download={attachment.fileName}
      target="_blank"
      rel="noopener noreferrer"
      className={clsx(
        'mt-2 flex items-center gap-2 px-3 py-2 rounded-xl border text-sm transition-colors w-fit',
        isUser
          ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
          : 'border-slate-600 bg-slate-700/40 text-slate-300 hover:bg-slate-700/60'
      )}
    >
      <FileText size={16} />
      <span className="max-w-[180px] truncate">{attachment.fileName || 'Download file'}</span>
      <Download size={14} className="shrink-0" />
    </a>
  );
};

const ChatBubble = ({ message, role, timestamp, attachment, user }) => {
  const isUser = role === 'user';

  const avatarContent = isUser
    ? user?.profilePic
      ? <img src={`${BACKEND_URL}${user.profilePic}`} alt="avatar" className="w-full h-full object-cover rounded-full" />
      : <span className="font-bold text-xs">{user?.name?.[0]?.toUpperCase() || <User size={16} />}</span>
    : <Cpu size={16} />;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={clsx('flex w-full mb-6 gap-3 sm:gap-4', isUser ? 'flex-row-reverse' : 'flex-row')}
    >
      {/* Avatar */}
      <div
        className={clsx(
          'flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border overflow-hidden',
          isUser
            ? 'bg-slate-800 border-slate-700 text-slate-300'
            : 'bg-primary-500/10 border-primary-500/20 text-primary-400'
        )}
      >
        {avatarContent}
      </div>

      {/* Message Content */}
      <div
        className={clsx(
          'max-w-[85%] sm:max-w-2xl px-4 py-3 rounded-2xl shadow-sm',
          isUser
            ? 'bg-primary-600 text-white rounded-tr-none'
            : 'bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700/50'
        )}
      >
        {/* Attachment */}
        <AttachmentRenderer attachment={attachment} isUser={isUser} />

        {/* Text */}
        {message && (
          <div className={clsx('text-sm sm:text-base leading-relaxed font-sans', isUser ? '' : 'prose prose-invert prose-sm max-w-none')}>
            {isUser ? (
              <p className="whitespace-pre-wrap">{message}</p>
            ) : (
              <ReactMarkdown>{message}</ReactMarkdown>
            )}
          </div>
        )}

        {/* Timestamp */}
        <div className={clsx('mt-2 text-[10px] sm:text-xs opacity-50 font-medium', isUser ? 'text-right' : 'text-left')}>
          {timestamp ? format(new Date(timestamp), 'h:mm aa') : 'Just now'}
        </div>
      </div>
    </motion.div>
  );
};

export default ChatBubble;
