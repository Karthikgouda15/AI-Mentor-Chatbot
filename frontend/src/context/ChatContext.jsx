import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const ChatContext = createContext();

export const useChat = () => useContext(ChatContext);

export const ChatProvider = ({ children }) => {
  const [sessions, setSessions] = useState([]);
  const [currentSessionId, setCurrentSessionId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        
        const { data } = await api.get('/chat/sessions');
        setSessions(data);
      } catch (error) {
        console.error('Error fetching sessions:', error);
      }
    };

    fetchSessions();
  }, [currentSessionId]);

  const sendMessage = async (message, attachmentFile = null) => {
    setLoading(true);
    const tempId = Date.now().toString();

    try {
      // Optimistic update for the user message
      const optimisticAttachment = attachmentFile
        ? {
            url: URL.createObjectURL(attachmentFile),
            fileType: attachmentFile.type,
            fileName: attachmentFile.name,
            _isObjectUrl: true,
          }
        : null;

      const optimisticUserMsg = {
        _id: tempId,
        role: 'user',
        message: message || '',
        attachment: optimisticAttachment,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, optimisticUserMsg]);

      // Build FormData to support file attachments
      const formData = new FormData();
      if (message) formData.append('message', message);
      if (currentSessionId) formData.append('sessionId', currentSessionId);
      if (attachmentFile) formData.append('attachment', attachmentFile);

      const { data } = await api.post('/chat', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (!currentSessionId) {
        setCurrentSessionId(data.sessionId);
      }

      // Revoke temporary object URL to free memory
      if (optimisticAttachment?._isObjectUrl) {
        URL.revokeObjectURL(optimisticAttachment.url);
      }

      setMessages((prev) =>
        prev.filter((m) => m._id !== tempId).concat([data.userMessage, data.aiMessage])
      );

      setSessions((prev) => {
        const index = prev.findIndex((s) => s._id === data.sessionId);
        if (index === -1) {
          return [{ _id: data.sessionId, title: data.userMessage.message.substring(0, 30) || 'Attachment' }, ...prev];
        }
        return prev;
      });
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages((prev) => prev.filter((m) => m._id !== tempId));
      alert(error.response?.data?.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const loadSession = async (sessionId) => {
    setLoading(true);
    try {
      const { data } = await api.get(`/chat/history/${sessionId}`);
      setMessages(data);
      setCurrentSessionId(sessionId);
    } catch (error) {
      console.error('Error loading session history:', error);
    } finally {
      setLoading(false);
    }
  };

  const createNewSession = () => {
    setCurrentSessionId(null);
    setMessages([]);
  };

  const deleteSession = async (sessionId) => {
    try {
      await api.delete(`/chat/sessions/${sessionId}`);
      setSessions((prev) => prev.filter((s) => s._id !== sessionId));
      if (currentSessionId === sessionId) {
        createNewSession();
      }
    } catch (error) {
      console.error('Error deleting session:', error);
    }
  };

  return (
    <ChatContext.Provider
      value={{
        sessions,
        currentSessionId,
        messages,
        loading,
        sendMessage,
        loadSession,
        createNewSession,
        deleteSession,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};
