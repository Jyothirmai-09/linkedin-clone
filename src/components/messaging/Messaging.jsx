import React, { useState, useEffect, useRef } from 'react';
import { ToastContainer } from '../Toast';
import './Messaging.css';

// Dummy conversation data
const dummyConversations = [
  {
    id: 1,
    name: 'John Smith',
    initials: 'JS',
    lastMessage: 'Hey, are you available for a call tomorrow?',
    timestamp: '2:30 PM',
    unread: 2,
    messages: [
      { id: 1, text: 'Hi! How are you doing?', sender: 'them', time: '2:15 PM' },
      { id: 2, text: "I'm doing great, thanks! What about you?", sender: 'me', time: '2:20 PM' },
      { id: 3, text: "Hey, are you available for a call tomorrow?", sender: 'them', time: '2:30 PM' },
    ],
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    initials: 'SJ',
    lastMessage: 'Thanks for the connection request!',
    timestamp: 'Yesterday',
    unread: 0,
    messages: [
      { id: 1, text: 'Hi Sarah! Great to connect with you.', sender: 'me', time: 'Yesterday' },
      { id: 2, text: 'Thanks for the connection request!', sender: 'them', time: 'Yesterday' },
    ],
  },
  {
    id: 3,
    name: 'Mike Williams',
    initials: 'MW',
    lastMessage: 'Let me know when you are free',
    timestamp: 'Monday',
    unread: 0,
    messages: [
      { id: 1, text: 'Hey Mike, I saw your profile', sender: 'me', time: 'Monday' },
      { id: 2, text: 'Great to connect! What brings you here?', sender: 'them', time: 'Monday' },
      { id: 3, text: 'Let me know when you are free', sender: 'them', time: 'Monday' },
    ],
  },
  {
    id: 4,
    name: 'Emily Davis',
    initials: 'ED',
    lastMessage: 'Looking forward to our meeting!',
    timestamp: 'Last week',
    unread: 0,
    messages: [
      { id: 1, text: 'Hi Emily, are you interested in the position?', sender: 'me', time: 'Last week' },
      { id: 2, text: 'Yes, definitely!', sender: 'them', time: 'Last week' },
      { id: 3, text: 'Looking forward to our meeting!', sender: 'them', time: 'Last week' },
    ],
  },
  {
    id: 5,
    name: 'David Brown',
    initials: 'DB',
    lastMessage: 'Thanks for the referral!',
    timestamp: 'Last week',
    unread: 0,
    messages: [
      { id: 1, text: 'David, I referred you for the role', sender: 'me', time: 'Last week' },
      { id: 2, text: 'Thanks for the referral!', sender: 'them', time: 'Last week' },
    ],
  },
];

const Messaging = () => {
  const [conversations, setConversations] = useState(dummyConversations);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messageInput, setMessageInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [toasts, setToasts] = useState([]);
  const messagesEndRef = useRef(null);

  // Show toast notification
  const showToast = (message) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message }]);
  };

  // Remove toast notification
  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  // Scroll to bottom of messages
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [selectedConversation?.messages]);

  // Handle sending message
  const handleSendMessage = () => {
    if (messageInput.trim() && selectedConversation) {
      const newMessage = {
        id: selectedConversation.messages.length + 1,
        text: messageInput,
        sender: 'me',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      const updatedConversations = conversations.map((conv) => {
        if (conv.id === selectedConversation.id) {
          return {
            ...conv,
            messages: [...conv.messages, newMessage],
            lastMessage: messageInput,
            timestamp: 'Just now',
          };
        }
        return conv;
      });

      setConversations(updatedConversations);
      setSelectedConversation(updatedConversations.find((c) => c.id === selectedConversation.id));
      setMessageInput('');
      showToast("Message sent");
    }
  };

  // Handle pressing Enter to send
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Filter conversations by search query
  const filteredConversations = conversations.filter((conv) =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="messaging-page">
      {/* Toast Container */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      
      <div className="messaging-container">
        {/* Left Panel - Conversations list */}
        <div className="conversations-panel">
          <div className="conversations-header">
            <h2>Messaging</h2>
            <div className="search-container">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                className="search-input"
                placeholder="Search messages"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="conversations-list">
            {filteredConversations.length > 0 ? (
              filteredConversations.map((conversation) => (
                <div
                  key={conversation.id}
                  className={`conversation-item ${
                    selectedConversation?.id === conversation.id ? 'active' : ''
                  }`}
                  onClick={() => setSelectedConversation(conversation)}
                >
                  <div className="conversation-avatar">
                    {conversation.initials}
                  </div>
                  <div className="conversation-info">
                    <div className="conversation-name">{conversation.name}</div>
                    <div className="conversation-preview">{conversation.lastMessage}</div>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-conversations">
                No conversations found
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Chat Window */}
        <div className="chat-panel">
          {selectedConversation ? (
            <>
              {/* Chat Header */}
              <div className="chat-header">
                <div className="chat-header-avatar">
                  {selectedConversation.initials}
                </div>
                <div className="chat-header-info">
                  <h3>{selectedConversation.name}</h3>
                  <p>Active now</p>
                </div>
              </div>

              {/* Messages Area */}
              <div className="chat-messages">
                {selectedConversation.messages.map((message) => (
                  <div
                    key={message.id}
                    className={`message ${
                      message.sender === 'me' ? 'sent' : 'received'
                    }`}
                  >
                    <div className="message-text">{message.text}</div>
                    <div className="message-time">{message.time}</div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <div className="chat-input-area">
                <textarea
                  className="message-input"
                  placeholder="Write a message..."
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  rows={1}
                />
                <button
                  className="send-button"
                  onClick={handleSendMessage}
                >
                  Send
                </button>
              </div>
            </>
          ) : (
            <div className="no-chat-selected">
              Select a conversation to start messaging
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messaging;
