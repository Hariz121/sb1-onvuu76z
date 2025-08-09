import React, { useState, useEffect } from 'react';
import { Building, ArrowLeft, Info, Eye, EyeOff, CheckCircle } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import BankSelector from '../components/BankSelector';

interface BankTransferData {
  recipientName: string;
  bankName: string;
  accountNumber: string;
  routingNumber: string;
  city: string;
  state: string;
  transferPurpose: string;
}

interface LocationState {
  amount: string;
  country: string;
  countryCode: string;
  fee: number;
  exchangeRate: number;
}

const transferPurposes = [
  { value: 'family_support', label: 'Family or friend support' },
  { value: 'property_payment', label: 'Property payment' },
  { value: 'sending_to_self', label: 'Sending funds to self' },
  { value: 'purchase_services', label: 'Purchase of services' },
  { value: 'education', label: 'Education expenses' },
  { value: 'medical', label: 'Medical expenses' },
  { value: 'business', label: 'Business payment' },
  { value: 'other', label: 'Other (specify)' }
];

// Sample major banks by country
const majorBanks: Record<string, string[]> = {
  BD: ['Dutch-Bangla Bank', 'BRAC Bank', 'Eastern Bank', 'City Bank', 'Standard Chartered', 'HSBC Bangladesh'],
  IN: ['State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Punjab National Bank', 'Bank of Baroda'],
  PK: ['Habib Bank Limited', 'United Bank Limited', 'MCB Bank', 'Allied Bank', 'Standard Chartered Pakistan'],
  US: ['Chase Bank', 'Bank of America', 'Wells Fargo', 'Citibank', 'US Bank', 'PNC Bank'],
  GB: ['Barclays', 'HSBC', 'Lloyds Bank', 'NatWest', 'Santander UK', 'TSB Bank'],
  CA: ['Royal Bank of Canada', 'TD Canada Trust', 'Bank of Nova Scotia', 'BMO', 'CIBC']
};

// US states for dropdown
const usStates = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware',
  'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky',
  'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi',
  'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico',
  'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania',
  'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont',
  'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'
];

const BankTransferDetails: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as LocationState;

  const [formData, setFormData] = useState<BankTransferData>({
    recipientName: '',
    bankName: state?.selectedBank?.name || '',
    accountNumber: '',
    routingNumber: '',
    city: '',
    state: '',
    transferPurpose: ''
  });

  const [showAccountNumber, setShowAccountNumber] = useState(false);
  const [errors, setErrors] = useState<Partial<BankTransferData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [otherPurpose, setOtherPurpose] = useState('');
  const [showBankSelector, setShowBankSelector] = useState(!state?.selectedBank);
  const [selectedBank, setSelectedBank] = useState(state?.selectedBank || null);

  // Redirect if no transfer data
  useEffect(() => {
    if (!state) {
      navigate('/send');
    }
  }, [state, navigate]);

  if (!state) return null;

  const handleBankSelect = (bank: any) => {
    setSelectedBank(bank);
    setFormData(prev => ({ ...prev, bankName: bank.name }));
    setShowBankSelector(false);
  };

  if (showBankSelector) {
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
            <h2 className="text-xl font-bold text-gray-900">Select Bank</h2>
            <p className="text-sm text-gray-600">Choose recipient's bank in {state.country}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <BankSelector
            countryCode={state.countryCode}
            countryName={state.country}
            onBankSelect={handleBankSelect}
            mode="bank_transfer"
          />
        </div>
      </div>
    );
  }

  const countryCode = state.countryCode;
  const requiresRoutingNumber = ['US', 'CA'].includes(countryCode);
  const requiresState = ['US'].includes(countryCode);
  const availableBanks = majorBanks[countryCode] || [];

  const maskAccountNumber = (value: string) => {
    if (value.length <= 4) return value;
    return '*'.repeat(value.length - 4) + value.slice(-4);
  };

  const handleInputChange = (field: keyof BankTransferData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<BankTransferData> = {};

    if (!formData.recipientName.trim()) {
      newErrors.recipientName = 'Recipient name is required';
    }

    if (!formData.bankName.trim()) {
      newErrors.bankName = 'Bank name is required';
    }

    if (!formData.accountNumber.trim()) {
      newErrors.accountNumber = 'Account number is required';
    } else if (formData.accountNumber.length < 8) {
      newErrors.accountNumber = 'Account number must be at least 8 digits';
    }

    if (requiresRoutingNumber && !formData.routingNumber.trim()) {
      newErrors.routingNumber = 'Routing number is required';
    } else if (requiresRoutingNumber && formData.routingNumber.length !== 9) {
      newErrors.routingNumber = 'Routing number must be 9 digits';
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }

    if (requiresState && !formData.state) {
      newErrors.state = 'State is required';
    }

    if (!formData.transferPurpose) {
      newErrors.transferPurpose = 'Purpose of transfer is required';
    }

    if (formData.transferPurpose === 'other' && !otherPurpose.trim()) {
      newErrors.transferPurpose = 'Please specify the purpose';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Navigate to confirmation screen with all data
      navigate('/transfer-confirmation', {
        state: {
          ...state,
          bankDetails: {
            ...formData,
            transferPurpose: formData.transferPurpose === 'other' ? otherPurpose : formData.transferPurpose
          }
        }
      });
    } catch (error) {
      console.error('Transfer submission failed:', error);
    } finally {
      setIsSubmitting(false);
    }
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
          <h2 className="text-xl font-bold text-gray-900">Bank Transfer Details</h2>
          <p className="text-sm text-gray-600">Sending ${state.amount} to {state.country}</p>
        </div>
      </div>

      {/* Transfer Summary */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-center space-x-2 mb-2">
          <Building className="w-5 h-5 text-blue-600" />
          <span className="font-medium text-blue-900">Bank Transfer</span>
        </div>
        <div className="space-y-1 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Amount:</span>
            <span className="font-medium">${state.amount}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Fee:</span>
            <span className="font-medium">${state.fee.toFixed(2)}</span>
          </div>
          <div className="flex justify-between border-t border-blue-200 pt-1">
            <span className="text-blue-900 font-medium">Total:</span>
            <span className="text-blue-900 font-bold">${(parseFloat(state.amount) + state.fee).toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Recipient Name */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Recipient Full Name *
          </label>
          <input
            type="text"
            value={formData.recipientName}
            onChange={(e) => handleInputChange('recipientName', e.target.value)}
            placeholder="Enter recipient's full legal name"
            className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.recipientName ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.recipientName && (
            <p className="text-red-600 text-sm mt-1">{errors.recipientName}</p>
          )}
        </div>

        {/* Bank Details */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 space-y-4">
          <h3 className="font-semibold text-gray-900">Bank Information</h3>
          
          {/* Bank Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Selected Bank *
            </label>
            <div className="flex items-center justify-between p-4 border border-gray-300 rounded-xl bg-gray-50">
              <div className="flex items-center space-x-3">
                <Building className="w-5 h-5 text-gray-600" />
                <div>
                  <p className="font-medium text-gray-900">{selectedBank?.name || formData.bankName}</p>
                  {selectedBank?.swiftCode && (
                    <p className="text-sm text-gray-600">SWIFT: {selectedBank.swiftCode}</p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowBankSelector(true)}
                className="text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                Change
              </button>
            </div>
            {errors.bankName && (
              <p className="text-red-600 text-sm mt-1">{errors.bankName}</p>
            )}
          </div>

          {/* Account Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Account Number *
            </label>
            <div className="relative">
              <input
                type={showAccountNumber ? 'text' : 'password'}
                value={formData.accountNumber}
                onChange={(e) => handleInputChange('accountNumber', e.target.value.replace(/\D/g, ''))}
                placeholder="Enter account number"
                className={`w-full px-4 py-3 pr-12 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.accountNumber ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowAccountNumber(!showAccountNumber)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showAccountNumber ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
            {errors.accountNumber && (
              <p className="text-red-600 text-sm mt-1">{errors.accountNumber}</p>
            )}
            {formData.accountNumber && !showAccountNumber && (
              <p className="text-xs text-gray-500 mt-1">
                Masked: {maskAccountNumber(formData.accountNumber)}
              </p>
            )}
          </div>

          {/* Routing Number */}
          {requiresRoutingNumber && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {countryCode === 'US' ? 'Routing Number (ABA)' : 'Transit Number'} *
              </label>
              <input
                type="text"
                value={formData.routingNumber}
                onChange={(e) => handleInputChange('routingNumber', e.target.value.replace(/\D/g, '').slice(0, 9))}
                placeholder={countryCode === 'US' ? '9-digit routing number' : 'Transit number'}
                className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.routingNumber ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.routingNumber && (
                <p className="text-red-600 text-sm mt-1">{errors.routingNumber}</p>
              )}
            </div>
          )}
        </div>

        {/* Address Information */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 space-y-4">
          <h3 className="font-semibold text-gray-900">Address Information</h3>
          
          {/* City */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              City *
            </label>
            <input
              type="text"
              value={formData.city}
              onChange={(e) => handleInputChange('city', e.target.value)}
              placeholder="Enter city"
              className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.city ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.city && (
              <p className="text-red-600 text-sm mt-1">{errors.city}</p>
            )}
          </div>

          {/* State/Region */}
          {requiresState ? (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                State *
              </label>
              <select
                value={formData.state}
                onChange={(e) => handleInputChange('state', e.target.value)}
                className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.state ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Select state</option>
                {usStates.map((state) => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
              {errors.state && (
                <p className="text-red-600 text-sm mt-1">{errors.state}</p>
              )}
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                State/Region
              </label>
              <input
                type="text"
                value={formData.state}
                onChange={(e) => handleInputChange('state', e.target.value)}
                placeholder="Enter state or region (optional)"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          )}
        </div>

        {/* Purpose of Transfer */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-2 mb-3">
            <label className="block text-sm font-medium text-gray-700">
              Purpose of Transfer *
            </label>
            <div className="group relative">
              <Info className="w-4 h-4 text-gray-400 cursor-help" />
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                Required for compliance and regulatory purposes
              </div>
            </div>
          </div>
          <select
            value={formData.transferPurpose}
            onChange={(e) => handleInputChange('transferPurpose', e.target.value)}
            className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.transferPurpose ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value="">Select purpose</option>
            {transferPurposes.map((purpose) => (
              <option key={purpose.value} value={purpose.value}>
                {purpose.label}
              </option>
            ))}
          </select>
          
          {formData.transferPurpose === 'other' && (
            <input
              type="text"
              value={otherPurpose}
              onChange={(e) => setOtherPurpose(e.target.value)}
              placeholder="Please specify the purpose"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent mt-3"
            />
          )}
          
          {errors.transferPurpose && (
            <p className="text-red-600 text-sm mt-1">{errors.transferPurpose}</p>
          )}
          
          <p className="text-xs text-gray-500 mt-2">
            This information is required for compliance with international money transfer regulations.
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Processing...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Review Transfer</span>
            </div>
          )}
        </button>
      </form>

      {/* Security Notice */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
        <div className="flex items-start space-x-2">
          <Info className="w-4 h-4 text-gray-600 mt-0.5 flex-shrink-0" />
          <div className="text-xs text-gray-600">
            <p className="font-medium mb-1">Your information is secure</p>
            <p>All sensitive data is encrypted and stored securely. We never share your banking information with third parties.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BankTransferDetails;