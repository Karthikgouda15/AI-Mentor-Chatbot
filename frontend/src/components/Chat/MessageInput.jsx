import React, { useState, useRef, useEffect } from 'react';
import { Send, Image, Paperclip, X, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MessageInput = ({ onSend, loading }) => {
  const [input, setInput] = useState('');
  const [attachedFile, setAttachedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const textareaRef = useRef(null);
  const imageInputRef = useRef(null);
  const fileInputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if ((!input.trim() && !attachedFile) || loading) return;
    onSend(input, attachedFile);
    setInput('');
    setAttachedFile(null);
    setPreview(null);
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleFileSelect = (e, isImage = false) => {
    const file = e.target.files[0];
    if (!file) return;
    setAttachedFile(file);
    if (isImage && file.type.startsWith('image/')) {
      setPreview(URL.createObjectURL(file));
    } else {
      setPreview(null);
    }
    // Reset the input value so the same file can be re-selected
    e.target.value = '';
  };

  const clearAttachment = () => {
    if (preview) URL.revokeObjectURL(preview);
    setAttachedFile(null);
    setPreview(null);
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [input]);

  const canSend = (input.trim() || attachedFile) && !loading;

  return (
    <div className="p-4 sm:p-6 bg-dark-bg/60 border-t border-slate-800/60 backdrop-blur-xl">
      {/* Hidden file inputs */}
      <input
        ref={imageInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFileSelect(e, true)}
      />
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        onChange={(e) => handleFileSelect(e, false)}
      />

      {/* Attachment Preview Chip */}
      <AnimatePresence>
        {attachedFile && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="max-w-4xl mx-auto mb-3 flex items-center gap-3"
          >
            {preview ? (
              <div className="relative inline-flex">
                <img
                  src={preview}
                  alt="preview"
                  className="h-16 w-20 object-cover rounded-xl border border-slate-700"
                />
                <button
                  type="button"
                  onClick={clearAttachment}
                  className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-red-500 text-white flex items-center justify-center shadow"
                >
                  <X size={10} />
                </button>
              </div>
            ) : (
              <div className="relative inline-flex items-center gap-2 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-300">
                <FileText size={16} className="text-primary-400 shrink-0" />
                <span className="max-w-[180px] truncate">{attachedFile.name}</span>
                <button
                  type="button"
                  onClick={clearAttachment}
                  className="ml-1 text-slate-500 hover:text-red-400"
                >
                  <X size={14} />
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit} className="relative max-w-4xl mx-auto flex items-end gap-2 sm:gap-4">
        {/* Attachment Buttons */}
        <div className="hidden sm:flex items-center gap-1 mb-2">
          <button
            type="button"
            title="Attach file"
            onClick={() => fileInputRef.current?.click()}
            className="p-2 text-slate-500 hover:text-slate-300 transition-colors rounded-lg hover:bg-slate-800"
          >
            <Paperclip size={18} />
          </button>
          <button
            type="button"
            title="Attach image"
            onClick={() => imageInputRef.current?.click()}
            className="p-2 text-slate-500 hover:text-slate-300 transition-colors rounded-lg hover:bg-slate-800"
          >
            <Image size={18} />
          </button>
        </div>

        {/* Textarea */}
        <div className="flex-1 relative bg-slate-900/80 border border-slate-700/50 rounded-2xl overflow-hidden focus-within:border-primary-500/50 focus-within:ring-1 focus-within:ring-primary-500/20 transition-all">
          <textarea
            ref={textareaRef}
            placeholder={attachedFile ? 'Add a message with your attachment (optional)...' : 'Ask your mentor anything...'}
            className="w-full bg-transparent border-none text-slate-100 py-3 px-4 sm:py-4 sm:px-6 outline-none resize-none max-h-48 min-h-[56px] text-sm sm:text-base"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
        </div>

        {/* Send Button */}
        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={!canSend}
          className={`h-[56px] w-[56px] flex items-center justify-center rounded-2xl transition-all shadow-lg ${
            canSend
              ? 'bg-primary-600 text-white'
              : 'bg-slate-800 text-slate-600 cursor-not-allowed'
          }`}
        >
          <Send size={20} className={loading ? 'animate-pulse' : ''} />
        </motion.button>
      </form>

      <p className="text-center text-[10px] text-slate-600 mt-3 sm:mt-4">
        AI Mentor may provide info that should be verified. Career growth requires consistent effort.
      </p>
    </div>
  );
};

export default MessageInput;
