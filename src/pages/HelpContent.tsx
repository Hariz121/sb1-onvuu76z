import React from 'react';
import { ArrowLeft, CheckCircle, Shield, Lock, CreditCard, Eye, Users, Mail, MessageCircle } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

const HelpContent: React.FC = () => {
  const navigate = useNavigate();
  const { section } = useParams<{ section: string }>();

  const getContent = () => {
    switch (section) {
      case 'getting-started':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Getting Started</h2>
              <p className="text-gray-600 mt-1">Learn the basics</p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Welcome to Arakan!</h3>
              <p className="text-gray-600 mb-6">Sending money is simple and fast. Just follow these easy steps:</p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Create Your Account</h4>
                    <p className="text-gray-600 text-sm">Enter your name, phone number, and email.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Verify Your Identity</h4>
                    <p className="text-gray-600 text-sm">For your security and to comply with international regulations.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Add a Recipient</h4>
                    <p className="text-gray-600 text-sm">Enter their bank details or, for Bangladesh, their bKash number.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 font-bold text-sm">4</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Enter Amount & Review</h4>
                    <p className="text-gray-600 text-sm">Select amount, view live exchange rates, and see transaction fees up front.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 font-bold text-sm">5</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Pay Securely</h4>
                    <p className="text-gray-600 text-sm">Use your debit/credit card or bank account (all major options supported).</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
              <div className="flex items-center space-x-2 mb-3">
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">💡</span>
                </div>
                <h4 className="font-semibold text-blue-900">Track your transfer in real time!</h4>
              </div>
              <p className="text-blue-800 text-sm">
                We'll send status updates and notify the recipient once delivery is complete.
              </p>
            </div>
          </div>
        );

      case 'security':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Security & Privacy</h2>
              <p className="text-gray-600 mt-1">Keep your account safe</p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Your trust and safety are our highest priority.</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Lock className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Bank-grade Encryption</h4>
                    <p className="text-gray-600 text-sm">All data and transactions are fully encrypted.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Eye className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Private by Design</h4>
                    <p className="text-gray-600 text-sm">Only you can access your info. Arakan and partners never view your private data without consent.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">No Third-Party Sharing</h4>
                    <p className="text-gray-600 text-sm">We never share your financial or personal details without your permission.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Shield className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Two-Factor Authentication</h4>
                    <p className="text-gray-600 text-sm">Turn this on in settings for extra protection.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Instant Support</h4>
                    <p className="text-gray-600 text-sm">See anything unusual? Contact our 24/7 live chat or email us anytime at support@arakanapp.com.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'payments':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                <CreditCard className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Payments & Fees</h2>
              <p className="text-gray-600 mt-1">Simple & Transparent</p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Understanding our costs</h3>
              
              <div className="space-y-6">
                <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
                  <h4 className="font-semibold text-green-900 mb-2">Low Transfer Fee</h4>
                  <p className="text-green-800 text-sm">Flat fee per transfer (e.g., $2.99) — no hidden costs.</p>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
                  <h4 className="font-semibold text-blue-900 mb-2">Clear Exchange Rates</h4>
                  <p className="text-blue-800 text-sm">You see the actual rate, with a small margin (e.g., $0.05 per dollar) clearly displayed.</p>
                </div>

                <div className="p-4 bg-purple-50 border border-purple-200 rounded-xl">
                  <h4 className="font-semibold text-purple-900 mb-2">Total Costs Shown Up Front</h4>
                  <p className="text-purple-800 text-sm">You always confirm the full cost before payment.</p>
                </div>

                <div className="p-4 bg-orange-50 border border-orange-200 rounded-xl">
                  <h4 className="font-semibold text-orange-900 mb-2">Direct Payments</h4>
                  <p className="text-orange-800 text-sm">Receiver gets funds straight to their bank or bKash wallet.</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6">
              <h4 className="font-semibold text-gray-900 mb-4">Need help?</h4>
              <div className="space-y-3">
                <button
                  onClick={() => navigate('/live-chat')}
                  className="w-full flex items-center space-x-3 p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Use Live Chat in the app (available 24/7)</span>
                </button>
                
                <div className="flex items-center space-x-3 p-3 bg-white border border-gray-200 rounded-xl">
                  <Mail className="w-5 h-5 text-gray-600" />
                  <div>
                    <p className="font-medium text-gray-900">Email Support</p>
                    <p className="text-sm text-gray-600">support@arakanremit.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center py-8">
            <p className="text-gray-500">Content not found</p>
          </div>
        );
    }
  };

  const getTitle = () => {
    switch (section) {
      case 'getting-started':
        return 'Getting Started';
      case 'security':
        return 'Security & Privacy';
      case 'payments':
        return 'Payments & Fees';
      default:
        return 'Help';
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate('/help')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h2 className="text-xl font-bold text-gray-900">{getTitle()}</h2>
          <p className="text-sm text-gray-600">Help & Support</p>
        </div>
      </div>

      {/* Content */}
      {getContent()}
    </div>
  );
};

export default HelpContent;