import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HelpCircle, Phone, Mail, MessageCircle, ChevronRight, Search, BookOpen, Shield, CreditCard } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Help: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const supportOptions = [
    {
      id: 'live-chat',
      title: 'Live Chat',
      description: 'Chat with our support team',
      icon: MessageCircle,
      available: '24/7 Support',
      color: 'bg-blue-600'
    },
    {
      id: 'phone',
      title: 'Phone Support',
      description: 'Call us directly',
      icon: Phone,
      available: 'Mon-Fri 9AM-6PM',
      color: 'bg-emerald-600'
    },
    {
      id: 'email',
      title: 'Email Support',
      description: 'Send us a message',
      icon: Mail,
      available: 'Response within 24h',
      color: 'bg-orange-600'
    }
  ];

  const helpCategories = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      description: 'Learn the basics',
      icon: BookOpen,
      color: 'bg-purple-600'
    },
    {
      id: 'security',
      title: 'Security & Privacy',
      description: 'Keep your account safe',
      icon: Shield,
      color: 'bg-red-600'
    },
    {
      id: 'payments',
      title: 'Payments & Fees',
      description: 'Understand costs',
      icon: CreditCard,
      color: 'bg-indigo-600'
    }
  ];

  const faqs = [
    {
      question: 'How long does a money transfer take?',
      answer: 'Transfer times vary by destination and payment method. Bank transfers typically take 1-3 business days, while mobile money transfers can be completed within minutes.'
    },
    {
      question: 'What are the transfer fees?',
      answer: 'Our fees start from $2.99 and vary based on the destination country, transfer amount, and payment method. You can see the exact fee before confirming your transfer.'
    },
    {
      question: 'Is my money safe with Arakan?',
      answer: 'Yes, we use bank-level security encryption and are regulated by financial authorities. Your funds are protected and segregated in secure accounts.'
    },
    {
      question: 'What documents do I need to send money?',
      answer: 'You need a valid government-issued ID and may need to provide proof of address for larger amounts. Some destinations may require additional documentation.'
    },
    {
      question: 'Can I cancel a transfer?',
      answer: 'Yes, you can cancel a transfer before the money is picked up or deposited. Cancellation fees may apply depending on the transfer status.'
    },
    {
      question: 'How do I track my transfer?',
      answer: 'You can track your transfer using the reference number provided after sending. You will also receive SMS and email updates on the transfer status.'
    }
  ];

  const filteredFaqs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-md mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-3">
          <HelpCircle className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900">{t('help')}</h2>
        <p className="text-gray-600 mt-1">Get support when you need it</p>
      </div>

      {/* Contact Support */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Support</h3>
        <div className="space-y-3">
          {supportOptions.map((option) => {
            const IconComponent = option.icon;
            return (
              <button
                key={option.id}
                className="w-full flex items-center space-x-4 p-4 border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all"
               onClick={() => {
                 if (option.id === 'live-chat') {
                   navigate('/live-chat');
                 }
               }}
              >
                <div className={`w-10 h-10 ${option.color} rounded-lg flex items-center justify-center`}>
                  <IconComponent className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-gray-900">{option.title}</p>
                  <p className="text-sm text-gray-600">{option.description}</p>
                  <p className="text-xs text-gray-500 mt-1">{option.available}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Help Categories */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Help Topics</h3>
        <div className="grid grid-cols-1 gap-3">
          {helpCategories.map((category) => {
            const IconComponent = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => navigate(`/help/${category.id}`)}
                className="flex items-center space-x-4 p-4 border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all"
              >
                <div className={`w-10 h-10 ${category.color} rounded-lg flex items-center justify-center`}>
                  <IconComponent className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-gray-900">{category.title}</p>
                  <p className="text-sm text-gray-600">{category.description}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>
            );
          })}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Frequently Asked Questions</h3>
        
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search FAQs..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div className="space-y-3">
          {filteredFaqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-xl overflow-hidden">
              <button
                onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-medium text-gray-900">{faq.question}</span>
                <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform ${
                  expandedFaq === index ? 'rotate-90' : ''
                }`} />
              </button>
              {expandedFaq === index && (
                <div className="px-4 pb-4 border-t border-gray-200 bg-gray-50">
                  <p className="text-sm text-gray-600 pt-3">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredFaqs.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">No FAQs found matching your search</p>
          </div>
        )}
      </div>

      {/* Emergency Contact */}
      <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
        <div className="flex items-center space-x-2 mb-3">
          <Phone className="w-5 h-5 text-red-600" />
          <h3 className="text-lg font-semibold text-red-900">Emergency Support</h3>
        </div>
        <p className="text-red-700 text-sm mb-4">
          If you have an urgent issue with your transfer, call our emergency hotline.
        </p>
        <button className="w-full py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors">
          Call Emergency Line
        </button>
      </div>
    </div>
  );
};

export default Help;