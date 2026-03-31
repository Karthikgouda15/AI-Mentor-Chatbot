import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Sidebar from '../components/Layout/Sidebar';
import ChatWindow from '../components/Chat/ChatWindow';

const ChatPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen overflow-hidden bg-dark-bg">
      <Helmet>
        <title>AI Mentor Chat - Career & Coding Assistance</title>
        <meta name="description" content="Engage with your AI Career Mentor for code reviews, roadmaps, and career growth tips." />
      </Helmet>
      
      {/* Sidebar for Sessions */}
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      
      {/* Main Chat Interface */}
      <main className={`flex-1 flex flex-col h-full transition-all duration-300`}>
        <ChatWindow onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} isSidebarOpen={sidebarOpen} />
      </main>
    </div>
  );
};

export default ChatPage;
