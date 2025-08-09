import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send, Bot, User, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot' | 'agent';
  timestamp: Date;
  status?: 'sending' | 'sent' | 'delivered' | 'read';
}

interface ChatSession {
  id: string;
  isEscalated: boolean;
  agentName?: string;
  startTime: Date;
}

const LiveChat: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [session, setSession] = useState<ChatSession>({
    id: `chat_${Date.now()}`,
    isEscalated: false,
    startTime: new Date()
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Initial welcome message
  useEffect(() => {
    const welcomeMessage: Message = {
      id: 'welcome',
      content: `Hi ${user?.name || 'there'}! 👋 I'm your Arakan support assistant. I'm here to help you with any questions about money transfers, account issues, or general support. How can I assist you today?`,
      sender: 'bot',
      timestamp: new Date(),
      status: 'delivered'
    };
    setMessages([welcomeMessage]);
  }, [user]);

  // Simulate GPT-4 response
  const generateBotResponse = async (userMessage: string): Promise<string> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    const lowerMessage = userMessage.toLowerCase();

    // Check for escalation requests
    if (lowerMessage.includes('human') || lowerMessage.includes('agent') || lowerMessage.includes('speak to someone')) {
      return "I understand you'd like to speak with a human agent. Let me connect you with one of our support specialists right away. Please hold on...";
    }

    // Transfer-related responses
    if (lowerMessage.includes('transfer') || lowerMessage.includes('send money')) {
      return "I can help you with money transfers! Here are some common topics:\n\n• Transfer times: Bank transfers take 1-3 business days, mobile money is usually instant\n• Fees: Starting from $2.99, varies by destination and amount\n• Tracking: You'll receive SMS and email updates\n\nWhat specific question do you have about transfers?";
    }

    // Account-related responses
    if (lowerMessage.includes('account') || lowerMessage.includes('login') || lowerMessage.includes('password')) {
      return "For account-related issues:\n\n• Forgot password: Use the 'Forgot Password' link on the login screen\n• Account verification: Check your email for verification links\n• Security: Enable Face ID in Settings for faster login\n\nIs there a specific account issue I can help with?";
    }

    // Fees and rates
    if (lowerMessage.includes('fee') || lowerMessage.includes('cost') || lowerMessage.includes('rate')) {
      return "Our fees are transparent and competitive:\n\n• Under $100: Special rate of $1.00\n• $100+: $2.99 + 0.5% of amount over $100\n• Exchange rates: Live rates updated every minute\n• No hidden charges\n\nWould you like to know fees for a specific amount or destination?";
    }

    // bKash specific
    if (lowerMessage.includes('bkash') || lowerMessage.includes('bangladesh')) {
      return "Great choice! bKash transfers to Bangladesh are:\n\n• Instant delivery (usually within minutes)\n• Competitive exchange rates\n• Recipient gets SMS notification\n• Available 24/7\n\nDo you need help setting up a bKash transfer?";
    }

    // General help
    if (lowerMessage.includes('help') || lowerMessage.includes('how')) {
      return "I'm here to help! I can assist with:\n\n• Money transfers and tracking\n• Account and security questions\n• Fees and exchange rates\n• Technical issues\n• Country-specific information\n\nWhat would you like to know more about?";
    }

    // Default response
    return "Thanks for your message! I'm here to help with any questions about Arakan money transfers. Could you provide a bit more detail about what you need assistance with? I can help with transfers, account issues, fees, or any other concerns you might have.";
  };

  const handleEscalation = () => {
    const escalationMessage: Message = {
      id: `escalation_${Date.now()}`,
      content: "Perfect! I'm connecting you with Sarah from our support team. She'll be with you shortly and can access your account details to provide personalized assistance.",
      sender: 'bot',
      timestamp: new Date(),
      status: 'delivered'
    };

    const agentJoinMessage: Message = {
      id: `agent_join_${Date.now()}`,
      content: `Hi ${user?.name || 'there'}! This is Sarah from Arakan support. I can see you were chatting with our AI assistant. I'm here to help with any questions or issues you have. How can I assist you today?`,
      sender: 'agent',
      timestamp: new Date(),
      status: 'delivered'
    };

    setMessages(prev => [...prev, escalationMessage]);
    
    setTimeout(() => {
      setMessages(prev => [...prev, agentJoinMessage]);
      setSession(prev => ({
        ...prev,
        isEscalated: true,
        agentName: 'Sarah'
      }));
    }, 3000);
  };

  const sendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: `user_${Date.now()}`,
      content: inputText.trim(),
      sender: 'user',
      timestamp: new Date(),
      status: 'sending'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Update message status to sent
    setTimeout(() => {
      setMessages(prev => prev.map(msg => 
        msg.id === userMessage.id ? { ...msg, status: 'sent' } : msg
      ));
    }, 500);

    try {
      // Check if this should trigger escalation
      const shouldEscalate = userMessage.content.toLowerCase().includes('human') || 
                           userMessage.content.toLowerCase().includes('agent') || 
                           userMessage.content.toLowerCase().includes('speak to someone');

      if (shouldEscalate && !session.isEscalated) {
        const response = await generateBotResponse(userMessage.content);
        const botMessage: Message = {
          id: `bot_${Date.now()}`,
          content: response,
          sender: 'bot',
          timestamp: new Date(),
          status: 'delivered'
        };
        
        setMessages(prev => [...prev, botMessage]);
        setIsTyping(false);
        
        // Trigger escalation after bot response
        setTimeout(() => {
          handleEscalation();
        }, 2000);
        return;
      }

      // Generate appropriate response
      const response = session.isEscalated 
        ? `Thanks for your message! As a human agent, I can provide personalized help. Let me look into that for you right away.`
        : await generateBotResponse(userMessage.content);

      const responseMessage: Message = {
        id: `${session.isEscalated ? 'agent' : 'bot'}_${Date.now()}`,
        content: response,
        sender: session.isEscalated ? 'agent' : 'bot',
        timestamp: new Date(),
        status: 'delivered'
      };

      setMessages(prev => [...prev, responseMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: `error_${Date.now()}`,
        content: "I'm sorry, I'm having trouble responding right now. Please try again in a moment, or I can connect you with a human agent if you prefer.",
        sender: 'bot',
        timestamp: new Date(),
        status: 'delivered'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const getMessageIcon = (sender: Message['sender']) => {
    switch (sender) {
      case 'bot':
        return <Bot className="w-4 h-4 text-blue-600" />;
      case 'agent':
        return <User className="w-4 h-4 text-emerald-600" />;
      default:
        return null;
    }
  };

  const getStatusIcon = (status?: Message['status']) => {
    switch (status) {
      case 'sending':
        return <Clock className="w-3 h-3 text-gray-400" />;
      case 'sent':
        return <CheckCircle className="w-3 h-3 text-gray-400" />;
      case 'delivered':
        return <CheckCircle className="w-3 h-3 text-blue-500" />;
      case 'read':
        return <CheckCircle className="w-3 h-3 text-emerald-500" />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-md mx-auto h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center space-x-4">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div className="flex-1">
          <h2 className="text-lg font-semibold text-gray-900">
            {session.isEscalated ? `Chat with ${session.agentName}` : 'Live Chat Support'}
          </h2>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
            <span className="text-sm text-emerald-600">
              {session.isEscalated ? 'Connected to agent' : 'AI Assistant • 24/7 Available'}
            </span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-xs lg:max-w-md ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
              {message.sender !== 'user' && (
                <div className="flex items-center space-x-2 mb-1">
                  {getMessageIcon(message.sender)}
                  <span className="text-xs font-medium text-gray-600">
                    {message.sender === 'bot' ? 'AI Assistant' : session.agentName || 'Support Agent'}
                  </span>
                </div>
              )}
              <div
                className={`px-4 py-2 rounded-2xl ${
                  message.sender === 'user'
                    ? 'bg-blue-600 text-white'
                    : message.sender === 'agent'
                    ? 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                    : 'bg-white text-gray-900 border border-gray-200'
                }`}
              >
                <p className="text-sm whitespace-pre-line">{message.content}</p>
              </div>
              <div className={`flex items-center space-x-1 mt-1 ${
                message.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}>
                <span className="text-xs text-gray-500">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                {message.sender === 'user' && getStatusIcon(message.status)}
              </div>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="max-w-xs lg:max-w-md">
              <div className="flex items-center space-x-2 mb-1">
                {getMessageIcon(session.isEscalated ? 'agent' : 'bot')}
                <span className="text-xs font-medium text-gray-600">
                  {session.isEscalated ? session.agentName || 'Support Agent' : 'AI Assistant'}
                </span>
              </div>
              <div className="bg-white border border-gray-200 rounded-2xl px-4 py-2">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-200 px-4 py-3">
        <div className="flex items-center space-x-3">
          <input
            ref={inputRef}
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={sendMessage}
            disabled={!inputText.trim() || isTyping}
            className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        
        {!session.isEscalated && (
          <div className="mt-2 text-center">
            <button
              onClick={handleEscalation}
              className="text-xs text-blue-600 hover:text-blue-700 underline"
            >
              Need to speak with a human agent?
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveChat;