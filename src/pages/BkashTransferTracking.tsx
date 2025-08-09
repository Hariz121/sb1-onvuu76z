import React, { useState } from 'react';
import { ArrowLeft, CheckCircle, Clock, Smartphone, Send, HelpCircle, Copy } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import BkashLogo from '../components/BkashLogo';

interface BkashTransferData {
  id: string;
  amount: number;
  currency: string;
  receivedAmount: number;
  receivedCurrency: string;
  exchangeRate: number;
  fee: number;
  totalPaid: number;
  receiverName: string;
  bkashNumber: string;
  destinationCountry: string;
  destinationFlag: string;
  status: 'created' | 'processing' | 'delivered';
  createdAt: Date;
  processedAt?: Date;
  deliveredAt?: Date;
}

interface TimelineStep {
  id: string;
  title: string;
  description: string;
  status: 'completed' | 'current' | 'pending';
  timestamp?: Date;
}

const BkashTransferTracking: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Mock data - in real app, this would come from API or route params
  const [transferData] = useState<BkashTransferData>({
    id: 'BKS123456789',
    amount: 100.00,
    currency: 'USD',
    receivedAmount: 10950.00,
    receivedCurrency: 'BDT',
    exchangeRate: 109.50,
    fee: 0.00,
    totalPaid: 100.00,
    receiverName: 'Rashida Begum',
    bkashNumber: '+880 1712-345678',
    destinationCountry: 'Bangladesh',
    destinationFlag: '🇧🇩',
    status: 'processing',
    createdAt: new Date('2024-01-15T14:30:00'),
    processedAt: new Date('2024-01-15T14:32:00'),
  });

  const [activeTab, setActiveTab] = useState<'timeline' | 'details'>('timeline');
  const [copySuccess, setCopySuccess] = useState(false);

  const getTimelineSteps = (): TimelineStep[] => {
    return [
      {
        id: 'created',
        title: 'Transfer Created',
        description: 'Your bKash transfer has been initiated',
        status: 'completed',
        timestamp: transferData.createdAt,
      },
      {
        id: 'processing',
        title: 'Processing Payment',
        description: 'Sending money to bKash wallet',
        status: transferData.status === 'created' ? 'pending' : 
               transferData.status === 'delivered' ? 'completed' : 'current',
        timestamp: transferData.processedAt,
      },
      {
        id: 'delivered',
        title: 'Money Delivered',
        description: 'Recipient has received the money in their bKash wallet',
        status: transferData.status === 'delivered' ? 'completed' : 'pending',
        timestamp: transferData.deliveredAt,
      }
    ];
  };

  const timelineSteps = getTimelineSteps();

  const getStatusColor = (status: TimelineStep['status']) => {
    switch (status) {
      case 'completed':
        return 'text-emerald-600 bg-emerald-100';
      case 'current':
        return 'text-white bg-pink-600 animate-pulse';
      default:
        return 'text-gray-400 bg-gray-100';
    }
  };

  const getCurrentStatusText = () => {
    switch (transferData.status) {
      case 'created':
        return 'Transfer Created';
      case 'processing':
        return 'Processing Payment';
      case 'delivered':
        return 'Money Delivered';
      default:
        return 'Unknown Status';
    }
  };

  const getCurrentStatusColor = () => {
    switch (transferData.status) {
      case 'created':
        return 'text-blue-600 bg-blue-100';
      case 'processing':
        return 'text-white bg-pink-600';
      case 'delivered':
        return 'text-emerald-600 bg-emerald-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const maskBkashNumber = (number: string) => {
    // Show country code and first 3 digits, mask middle, show last 3
    const cleaned = number.replace(/\D/g, '');
    if (cleaned.length >= 10) {
      return `+880 ${cleaned.slice(3, 6)}-***-${cleaned.slice(-3)}`;
    }
    return number;
  };

  const handleCopyTransferId = async () => {
    try {
      await navigator.clipboard.writeText(transferData.id);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleSendAgain = () => {
    navigate('/send', {
      state: {
        prefillReceiver: transferData.receiverName,
        prefillAmount: transferData.amount.toString(),
        prefillCountry: 'BD',
        prefillMethod: 'bkash',
        prefillBkashNumber: transferData.bkashNumber
      }
    });
  };

  return (
    <div className="max-w-md mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div className="flex-1">
          <div className="flex items-center space-x-2">
            <h2 className="text-xl font-bold text-gray-900">bKash Transfer</h2>
            <BkashLogo className="w-16 h-6" />
          </div>
          <p className="text-sm text-gray-600">Track your instant transfer</p>
        </div>
      </div>

      {/* Current Status */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <div className="text-center">
          <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${getCurrentStatusColor()}`}>
            <div className="w-2 h-2 rounded-full bg-current mr-2"></div>
            {getCurrentStatusText()}
          </div>
          <div className="mt-4">
            <p className="text-2xl font-bold text-gray-900">
              {transferData.receivedAmount.toLocaleString()} {transferData.receivedCurrency}
            </p>
            <p className="text-gray-600">to {transferData.receiverName}</p>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="flex">
          <button
            onClick={() => setActiveTab('timeline')}
            className={`flex-1 py-4 px-6 font-medium transition-colors ${
              activeTab === 'timeline'
                ? 'bg-pink-600 text-white'
                : 'text-gray-600 hover:text-pink-600 hover:bg-pink-50'
            }`}
          >
            Timeline
          </button>
          <button
            onClick={() => setActiveTab('details')}
            className={`flex-1 py-4 px-6 font-medium transition-colors ${
              activeTab === 'details'
                ? 'bg-pink-600 text-white'
                : 'text-gray-600 hover:text-pink-600 hover:bg-pink-50'
            }`}
          >
            Details
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'timeline' ? (
            /* Timeline View */
            <div className="space-y-6">
              {timelineSteps.map((step, index) => (
                <div key={step.id} className="relative flex items-start space-x-4">
                  {/* Timeline Line */}
                  {index < timelineSteps.length - 1 && (
                    <div className="absolute left-6 top-12 w-px h-8 bg-gray-200"></div>
                  )}
                  
                  {/* Status Icon */}
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getStatusColor(step.status)}`}>
                    {step.status === 'completed' ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : step.status === 'current' ? (
                      <Clock className="w-5 h-5" />
                    ) : (
                      <div className="w-3 h-3 rounded-full bg-current"></div>
                    )}
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className={`font-semibold ${
                        step.status === 'completed' ? 'text-emerald-900' :
                        step.status === 'current' ? 'text-pink-900' :
                        'text-gray-500'
                      }`}>
                        {step.title}
                      </h4>
                      {step.timestamp && (
                        <span className="text-xs text-gray-500">
                          {step.timestamp.toLocaleTimeString([], { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                    
                    {step.status === 'current' && (
                      <div className="mt-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-pink-600 rounded-full animate-bounce"></div>
                          <span className="text-xs text-pink-600 font-medium">In Progress</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Details View */
            <div className="space-y-6">
              {/* Transfer ID */}
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Transfer Number</span>
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-sm font-medium text-gray-900">{transferData.id}</span>
                  <button
                    onClick={handleCopyTransferId}
                    className="p-1 text-gray-400 hover:text-pink-600 transition-colors"
                  >
                    {copySuccess ? (
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
              
              {/* Amount Sent */}
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Amount Sent</span>
                <span className="font-semibold text-gray-900">
                  ${transferData.amount.toFixed(2)} {transferData.currency}
                </span>
              </div>
              
              {/* Exchange Rate */}
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Exchange Rate</span>
                <span className="font-medium text-gray-900">
                  1 {transferData.currency} = {transferData.exchangeRate} {transferData.receivedCurrency}
                </span>
              </div>
              
              {/* Fee */}
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Transfer Fee</span>
                <div className="text-right">
                  <span className="font-medium text-emerald-600">${transferData.fee.toFixed(2)}</span>
                  <p className="text-xs text-emerald-600">Free with bKash!</p>
                </div>
              </div>
              
              {/* Total Paid */}
              <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                <span className="font-semibold text-gray-900">Total Paid</span>
                <span className="font-bold text-gray-900">${transferData.totalPaid.toFixed(2)}</span>
              </div>
              
              {/* Recipient Gets */}
              <div className="flex justify-between items-center bg-pink-50 border border-pink-200 rounded-lg p-3">
                <span className="font-semibold text-pink-900">Recipient Gets</span>
                <span className="font-bold text-pink-900">
                  {transferData.receivedAmount.toLocaleString()} {transferData.receivedCurrency}
                </span>
              </div>

              {/* Receiver Details */}
              <div className="space-y-3 pt-4 border-t border-gray-200">
                <h4 className="font-semibold text-gray-900">Receiver Details</h4>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Name</span>
                  <span className="font-medium text-gray-900">{transferData.receiverName}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">bKash Number</span>
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-gray-900">{maskBkashNumber(transferData.bkashNumber)}</span>
                    <BkashLogo className="w-12 h-4" />
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Country</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">{transferData.destinationFlag}</span>
                    <span className="font-medium text-gray-900">{transferData.destinationCountry}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* bKash Instant Transfer Info */}
      <div className="bg-pink-50 border border-pink-200 rounded-2xl p-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-pink-600 rounded-lg flex items-center justify-center">
            <Smartphone className="w-5 h-5 text-white" />
          </div>
          <div>
            <h4 className="font-semibold text-pink-900">bKash Instant Transfer</h4>
            <p className="text-sm text-pink-700">
              Money is delivered instantly to the recipient's bKash wallet
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <button
          onClick={handleSendAgain}
          className="w-full flex items-center justify-center space-x-2 py-4 bg-gradient-to-r from-pink-600 to-pink-700 text-white font-semibold rounded-xl hover:from-pink-700 hover:to-pink-800 transition-all"
        >
          <Send className="w-5 h-5" />
          <span>Send Again</span>
        </button>
        
        <button
          onClick={() => window.location.href = 'mailto:support@arakanremit.com'}
          className="w-full flex items-center justify-center space-x-2 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
        >
          <HelpCircle className="w-5 h-5" />
          <span>Contact Support</span>
        </button>
      </div>

      {/* Delivery Info */}
      {transferData.status !== 'delivered' && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-center space-x-2">
            <Clock className="w-5 h-5 text-blue-600" />
            <div>
              <p className="font-medium text-blue-900">Instant Delivery</p>
              <p className="text-sm text-blue-700">bKash transfers are usually completed within minutes</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BkashTransferTracking;