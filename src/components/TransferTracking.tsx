import React from 'react';
import { CheckCircle, Clock, Smartphone, ArrowRight } from 'lucide-react';
import BkashLogo from './BkashLogo';

interface TransferStep {
  id: string;
  title: string;
  description: string;
  status: 'completed' | 'current' | 'pending';
  timestamp?: string;
}

interface TransferTrackingProps {
  transferId: string;
  method: string;
  steps: TransferStep[];
  isBkash?: boolean;
}

const TransferTracking: React.FC<TransferTrackingProps> = ({ 
  transferId, 
  method, 
  steps, 
  isBkash = false 
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Transfer Status</h3>
          <p className="text-sm text-gray-600">ID: {transferId}</p>
        </div>
        {isBkash && <BkashLogo className="w-16 h-6" />}
      </div>

      <div className="space-y-4">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              {step.status === 'completed' ? (
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  isBkash ? 'bg-pink-600' : 'bg-emerald-600'
                }`}>
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
              ) : step.status === 'current' ? (
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  isBkash ? 'bg-pink-100 border-2 border-pink-600' : 'bg-blue-100 border-2 border-blue-600'
                }`}>
                  <Clock className={`w-4 h-4 ${isBkash ? 'text-pink-600' : 'text-blue-600'}`} />
                </div>
              ) : (
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                </div>
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className={`font-medium ${
                  step.status === 'completed' 
                    ? isBkash ? 'text-pink-900' : 'text-emerald-900'
                    : step.status === 'current'
                    ? isBkash ? 'text-pink-700' : 'text-blue-700'
                    : 'text-gray-500'
                }`}>
                  {step.title}
                </p>
                {step.timestamp && (
                  <span className="text-xs text-gray-500">{step.timestamp}</span>
                )}
              </div>
              <p className="text-sm text-gray-600 mt-1">{step.description}</p>
            </div>
            
            {index < steps.length - 1 && (
              <div className="absolute left-4 mt-8 w-px h-6 bg-gray-200"></div>
            )}
          </div>
        ))}
      </div>

      {isBkash && (
        <div className="mt-6 p-4 bg-pink-50 border border-pink-200 rounded-xl">
          <div className="flex items-center space-x-2">
            <Smartphone className="w-5 h-5 text-pink-600" />
            <div>
              <p className="font-medium text-pink-900">bKash Instant Transfer</p>
              <p className="text-sm text-pink-700">
                Recipient will receive SMS notification when money is available
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransferTracking;