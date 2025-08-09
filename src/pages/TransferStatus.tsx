import React, { useState } from 'react';
import { ArrowLeft, CheckCircle, Clock, AlertCircle, Send, HelpCircle, Edit3, Save, X } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

interface TransferStatusData {
  id: string;
  amount: number;
  currency: string;
  receivedAmount: number;
  receivedCurrency: string;
  exchangeRate: number;
  fee: number;
  totalPaid: number;
  receiverName: string;
  receiverBank: string;
  receiverAccount: string;
  destinationCountry: string;
  destinationFlag: string;
  status: 'created' | 'processing' | 'successful' | 'failed';
  createdAt: Date;
  processedAt?: Date;
  completedAt?: Date;
  note?: string;
}

interface TimelineStep {
  id: string;
  title: string;
  description: string;
  status: 'completed' | 'current' | 'pending' | 'failed';
  timestamp?: Date;
  icon: React.ComponentType<{ className?: string }>;
}

const TransferStatus: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { transferId } = useParams<{ transferId: string }>();
  
  // Mock data - in real app, this would come from API
  const [transferData] = useState<TransferStatusData>({
    id: transferId || 'TXN123456789',
    amount: 250.00,
    currency: 'USD',
    receivedAmount: 27375.00,
    receivedCurrency: 'BDT',
    exchangeRate: 109.50,
    fee: 3.99,
    totalPaid: 253.99,
    receiverName: 'Ahmed Rahman',
    receiverBank: 'Dutch-Bangla Bank',
    receiverAccount: '****1234',
    destinationCountry: 'Bangladesh',
    destinationFlag: '🇧🇩',
    status: 'processing',
    createdAt: new Date('2024-01-15T10:30:00'),
    processedAt: new Date('2024-01-15T10:35:00'),
    note: ''
  });

  const [isEditingNote, setIsEditingNote] = useState(false);
  const [noteText, setNoteText] = useState(transferData.note || '');

  const getTimelineSteps = (): TimelineStep[] => {
    const steps: TimelineStep[] = [
      {
        id: 'created',
        title: 'Transfer Created',
        description: 'Your transfer has been initiated',
        status: 'completed',
        timestamp: transferData.createdAt,
        icon: CheckCircle
      },
      {
        id: 'processing',
        title: 'Processing Payment',
        description: 'We are processing your payment',
        status: transferData.status === 'created' ? 'pending' : 
               transferData.status === 'failed' ? 'failed' : 'current',
        timestamp: transferData.processedAt,
        icon: transferData.status === 'failed' ? AlertCircle : Clock
      },
      {
        id: 'successful',
        title: 'Transfer Complete',
        description: 'Money delivered to recipient',
        status: transferData.status === 'successful' ? 'completed' : 'pending',
        timestamp: transferData.completedAt,
        icon: CheckCircle
      }
    ];

    return steps;
  };

  const timelineSteps = getTimelineSteps();

  const getStatusColor = (status: TimelineStep['status']) => {
    switch (status) {
      case 'completed':
        return 'text-emerald-600 bg-emerald-100';
      case 'current':
        return 'text-blue-600 bg-blue-100 animate-pulse';
      case 'failed':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-400 bg-gray-100';
    }
  };

  const getStatusIcon = (step: TimelineStep) => {
    const IconComponent = step.icon;
    return <IconComponent className="w-5 h-5" />;
  };

  const maskName = (name: string) => {
    const parts = name.split(' ');
    if (parts.length === 1) {
      return name.charAt(0) + '*'.repeat(name.length - 2) + name.charAt(name.length - 1);
    }
    return parts[0] + ' ' + parts[1].charAt(0) + '*'.repeat(parts[1].length - 1);
  };

  const handleSaveNote = () => {
    // In real app, save to backend
    setIsEditingNote(false);
    console.log('Note saved:', noteText);
  };

  const handleSendAgain = () => {
    navigate('/send', {
      state: {
        prefillReceiver: transferData.receiverName,
        prefillAmount: transferData.amount.toString(),
        prefillCountry: transferData.destinationCountry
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
        <div>
          <h2 className="text-xl font-bold text-gray-900">Transfer Status</h2>
          <p className="text-sm text-gray-600">Track your money transfer</p>
        </div>
      </div>

      {/* Status Timeline */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Transfer Progress</h3>
        
        <div className="space-y-6">
          {timelineSteps.map((step, index) => (
            <div key={step.id} className="relative flex items-start space-x-4">
              {/* Timeline Line */}
              {index < timelineSteps.length - 1 && (
                <div className="absolute left-6 top-12 w-px h-8 bg-gray-200"></div>
              )}
              
              {/* Status Icon */}
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getStatusColor(step.status)}`}>
                {getStatusIcon(step)}
              </div>
              
              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className={`font-semibold ${
                    step.status === 'completed' ? 'text-emerald-900' :
                    step.status === 'current' ? 'text-blue-900' :
                    step.status === 'failed' ? 'text-red-900' :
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
                      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
                      <span className="text-xs text-blue-600 font-medium">In Progress</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Transfer Details */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Transfer Details</h3>
        
        <div className="space-y-4">
          {/* Transfer ID */}
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Transfer ID</span>
            <span className="font-mono text-sm font-medium text-gray-900">{transferData.id}</span>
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
            <span className="font-medium text-gray-900">${transferData.fee.toFixed(2)}</span>
          </div>
          
          {/* Total Paid */}
          <div className="flex justify-between items-center pt-2 border-t border-gray-200">
            <span className="font-semibold text-gray-900">Total Paid</span>
            <span className="font-bold text-gray-900">${transferData.totalPaid.toFixed(2)}</span>
          </div>
          
          {/* Recipient Gets */}
          <div className="flex justify-between items-center bg-emerald-50 border border-emerald-200 rounded-lg p-3">
            <span className="font-semibold text-emerald-900">Recipient Gets</span>
            <span className="font-bold text-emerald-900">
              {transferData.receivedAmount.toLocaleString()} {transferData.receivedCurrency}
            </span>
          </div>
        </div>
      </div>

      {/* Recipient Details */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recipient Details</h3>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Name</span>
            <span className="font-medium text-gray-900">{maskName(transferData.receiverName)}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Bank</span>
            <span className="font-medium text-gray-900">{transferData.receiverBank}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Account</span>
            <span className="font-medium text-gray-900">{transferData.receiverAccount}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Destination</span>
            <div className="flex items-center space-x-2">
              <span className="text-lg">{transferData.destinationFlag}</span>
              <span className="font-medium text-gray-900">{transferData.destinationCountry}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Personal Note */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Personal Note</h3>
          {!isEditingNote && (
            <button
              onClick={() => setIsEditingNote(true)}
              className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            >
              <Edit3 className="w-4 h-4" />
            </button>
          )}
        </div>
        
        {isEditingNote ? (
          <div className="space-y-3">
            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Add a note to help you remember this transfer..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              rows={3}
            />
            <div className="flex space-x-2">
              <button
                onClick={handleSaveNote}
                className="flex items-center space-x-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>Save</span>
              </button>
              <button
                onClick={() => {
                  setIsEditingNote(false);
                  setNoteText(transferData.note || '');
                }}
                className="flex items-center space-x-1 px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <X className="w-4 h-4" />
                <span>Cancel</span>
              </button>
            </div>
          </div>
        ) : (
          <div>
            {noteText ? (
              <p className="text-gray-700 bg-gray-50 rounded-lg p-3">{noteText}</p>
            ) : (
              <p className="text-gray-500 italic">No note added</p>
            )}
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <button
          onClick={handleSendAgain}
          className="w-full flex items-center justify-center space-x-2 py-4 bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-emerald-700 transition-all"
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

      {/* Estimated Delivery */}
      {transferData.status !== 'successful' && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-center space-x-2">
            <Clock className="w-5 h-5 text-blue-600" />
            <div>
              <p className="font-medium text-blue-900">Estimated Delivery</p>
              <p className="text-sm text-blue-700">1-3 business days</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransferStatus;