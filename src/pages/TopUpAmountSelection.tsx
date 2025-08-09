import React, { useState } from 'react';
import { Smartphone, Zap, CreditCard, ArrowRight, Search, ArrowLeft, CheckCircle, Globe, Phone } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

// Supported countries with their mobile providers
const supportedCountries = [
  // North America
  { code: 'US', name: 'United States', flag: '🇺🇸', region: 'North America', currency: 'USD' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦', region: 'North America', currency: 'CAD' },
  { code: 'MX', name: 'Mexico', flag: '🇲🇽', region: 'North America', currency: 'MXN' },

  // South America
  { code: 'BR', name: 'Brazil', flag: '🇧🇷', region: 'South America', currency: 'BRL' },
  { code: 'AR', name: 'Argentina', flag: '🇦🇷', region: 'South America', currency: 'ARS' },
  { code: 'CO', name: 'Colombia', flag: '🇨🇴', region: 'South America', currency: 'COP' },
  { code: 'PE', name: 'Peru', flag: '🇵🇪', region: 'South America', currency: 'PEN' },

  // South Asia & Southeast Asia
  { code: 'BD', name: 'Bangladesh', flag: '🇧🇩', region: 'South Asia', currency: 'BDT' },
  { code: 'IN', name: 'India', flag: '🇮🇳', region: 'South Asia', currency: 'INR' },
  { code: 'PK', name: 'Pakistan', flag: '🇵🇰', region: 'South Asia', currency: 'PKR' },
  { code: 'LK', name: 'Sri Lanka', flag: '🇱🇰', region: 'South Asia', currency: 'LKR' },
  { code: 'MY', name: 'Malaysia', flag: '🇲🇾', region: 'Southeast Asia', currency: 'MYR' },
  { code: 'SG', name: 'Singapore', flag: '🇸🇬', region: 'Southeast Asia', currency: 'SGD' },
  { code: 'TH', name: 'Thailand', flag: '🇹🇭', region: 'Southeast Asia', currency: 'THB' },
  { code: 'VN', name: 'Vietnam', flag: '🇻🇳', region: 'Southeast Asia', currency: 'VND' },
  { code: 'PH', name: 'Philippines', flag: '🇵🇭', region: 'Southeast Asia', currency: 'PHP' },
  { code: 'ID', name: 'Indonesia', flag: '🇮🇩', region: 'Southeast Asia', currency: 'IDR' },

  // Africa
  { code: 'NG', name: 'Nigeria', flag: '🇳🇬', region: 'Africa', currency: 'NGN' },
  { code: 'KE', name: 'Kenya', flag: '🇰🇪', region: 'Africa', currency: 'KES' },
  { code: 'GH', name: 'Ghana', flag: '🇬🇭', region: 'Africa', currency: 'GHS' },
  { code: 'ZA', name: 'South Africa', flag: '🇿🇦', region: 'Africa', currency: 'ZAR' },
  { code: 'EG', name: 'Egypt', flag: '🇪🇬', region: 'Africa', currency: 'EGP' },
  { code: 'MA', name: 'Morocco', flag: '🇲🇦', region: 'Africa', currency: 'MAD' },

  // Middle East
  { code: 'AE', name: 'UAE', flag: '🇦🇪', region: 'Middle East', currency: 'AED' },
  { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦', region: 'Middle East', currency: 'SAR' },
  { code: 'QA', name: 'Qatar', flag: '🇶🇦', region: 'Middle East', currency: 'QAR' },
  { code: 'KW', name: 'Kuwait', flag: '🇰🇼', region: 'Middle East', currency: 'KWD' },
  { code: 'JO', name: 'Jordan', flag: '🇯🇴', region: 'Middle East', currency: 'JOD' },
  { code: 'LB', name: 'Lebanon', flag: '🇱🇧', region: 'Middle East', currency: 'LBP' }
];

// Mobile providers by country
const mobileProviders: Record<string, Array<{name: string; logo: string; popular?: boolean}>> = {
  US: [
    { name: 'T-Mobile', logo: '📱', popular: true },
    { name: 'Verizon', logo: '📞', popular: true },
    { name: 'AT&T', logo: '📲', popular: true },
    { name: 'MetroPCS', logo: '📱' },
    { name: 'Cricket', logo: '📞' },
    { name: 'Boost Mobile', logo: '📲' }
  ],
  BD: [
    { name: 'Grameenphone', logo: '📱', popular: true },
    { name: 'Robi', logo: '📞', popular: true },
    { name: 'Banglalink', logo: '📲', popular: true },
    { name: 'Airtel', logo: '📱' }
  ],
  IN: [
    { name: 'Jio', logo: '📱', popular: true },
    { name: 'Airtel', logo: '📞', popular: true },
    { name: 'Vi (Vodafone Idea)', logo: '📲', popular: true },
    { name: 'BSNL', logo: '📱' }
  ],
  MY: [
    { name: 'Maxis', logo: '📱', popular: true },
    { name: 'Digi', logo: '📞', popular: true },
    { name: 'U Mobile', logo: '📲', popular: true },
    { name: 'Celcom', logo: '📱' }
  ],
  NG: [
    { name: 'MTN', logo: '📱', popular: true },
    { name: 'Airtel', logo: '📞', popular: true },
    { name: 'Glo', logo: '📲', popular: true },
    { name: '9mobile', logo: '📱' }
  ],
  AE: [
    { name: 'Etisalat', logo: '📱', popular: true },
    { name: 'du', logo: '📞', popular: true },
    { name: 'Virgin Mobile', logo: '📲' }
  ]
};

// Country calling codes
const countryCodes: Record<string, string> = {
  US: '+1', CA: '+1', MX: '+52', BR: '+55', AR: '+54', CO: '+57', PE: '+51',
  BD: '+880', IN: '+91', PK: '+92', LK: '+94', MY: '+60', SG: '+65', TH: '+66',
  VN: '+84', PH: '+63', ID: '+62', NG: '+234', KE: '+254', GH: '+233', ZA: '+27',
  EG: '+20', MA: '+212', AE: '+971', SA: '+966', QA: '+974', KW: '+965', JO: '+962', LB: '+961'
};

// Predefined amounts by region
const predefinedAmounts: Record<string, number[]> = {
  'North America': [5, 10, 20, 50, 100],
  'South America': [2, 5, 10, 25, 50],
  'South Asia': [1, 2, 5, 10, 20],
  'Southeast Asia': [2, 5, 10, 20, 50],
  'Africa': [1, 2, 5, 10, 25],
  'Middle East': [5, 10, 20, 50, 100]
};

type FlowStep = 'landing' | 'phone' | 'provider' | 'amount' | 'payment' | 'success';

interface TopUpData {
  country?: typeof supportedCountries[0];
  phoneNumber: string;
  provider?: typeof mobileProviders['US'][0];
  amount: string;
  customAmount: string;
}

const TopUp: React.FC = () => {
  const { t } = useLanguage();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  
  const [currentStep, setCurrentStep] = useState<FlowStep>('landing');
  const [searchTerm, setSearchTerm] = useState('');
  const [topUpData, setTopUpData] = useState<TopUpData>({
    phoneNumber: '',
    amount: '',
    customAmount: ''
  });

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Smartphone className="w-8 h-8 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Top-Up Services</h2>
          <p className="text-gray-500 mb-6">Login to send mobile top-ups worldwide</p>
          <button
            onClick={() => navigate('/login')}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
          >
            {t('login')}
          </button>
        </div>
      </div>
    );
  }

  const filteredCountries = supportedCountries.filter(country =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    country.region.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const groupedCountries = filteredCountries.reduce((acc, country) => {
    if (!acc[country.region]) {
      acc[country.region] = [];
    }
    acc[country.region].push(country);
    return acc;
  }, {} as Record<string, typeof supportedCountries>);

  const handleCountrySelect = (country: typeof supportedCountries[0]) => {
    setTopUpData(prev => ({ ...prev, country }));
    setCurrentStep('phone');
  };

  const handlePhoneSubmit = () => {
    if (topUpData.phoneNumber.length >= 7) {
      setCurrentStep('provider');
    }
  };

  const handleProviderSelect = (provider: typeof mobileProviders['US'][0]) => {
    setTopUpData(prev => ({ ...prev, provider }));
    setCurrentStep('amount');
  };

  const handleAmountSelect = (amount: string) => {
    setTopUpData(prev => ({ ...prev, amount, customAmount: '' }));
  };

  const handleCustomAmountChange = (value: string) => {
    setTopUpData(prev => ({ ...prev, customAmount: value, amount: '' }));
  };

  const handleAmountSubmit = () => {
    const finalAmount = topUpData.amount || topUpData.customAmount;
    if (finalAmount && parseFloat(finalAmount) > 0) {
      setCurrentStep('payment');
    }
  };

  const handlePaymentSubmit = () => {
    // Simulate payment processing
    setTimeout(() => {
      setCurrentStep('success');
    }, 2000);
  };

  const getFinalAmount = () => {
    return topUpData.amount || topUpData.customAmount || '0';
  };

  const getFee = () => {
    const amount = parseFloat(getFinalAmount());
    return amount * 0.04; // 4% fee
  };

  const getTotal = () => {
    return parseFloat(getFinalAmount()) + getFee();
  };

  const renderStepIndicator = () => {
    const steps = ['landing', 'phone', 'provider', 'amount', 'payment', 'success'];
    const currentIndex = steps.indexOf(currentStep);
    
    return (
      <div className="flex items-center justify-center space-x-2 mb-6">
        {steps.slice(0, -1).map((step, index) => (
          <div
            key={step}
            className={`w-2 h-2 rounded-full transition-colors ${
              index <= currentIndex ? 'bg-blue-600' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  const renderBackButton = () => {
    if (currentStep === 'landing') return null;
    
    const handleBack = () => {
      switch (currentStep) {
        case 'phone':
          setCurrentStep('landing');
          break;
        case 'provider':
          setCurrentStep('phone');
          break;
        case 'amount':
          setCurrentStep('provider');
          break;
        case 'payment':
          setCurrentStep('amount');
          break;
        default:
          break;
      }
    };

    return (
      <button
        onClick={handleBack}
        className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors mb-4"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back</span>
      </button>
    );
  };

  // Step 1: Landing Screen
  if (currentStep === 'landing') {
    return (
      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {renderStepIndicator()}
        
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Globe className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Top Up Any Mobile, Anywhere</h2>
          <p className="text-gray-600 mt-2">Send mobile credit to friends and family worldwide</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Destination Country</h3>
          
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search countries..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="space-y-4 max-h-96 overflow-y-auto">
            {Object.entries(groupedCountries).map(([region, countries]) => (
              <div key={region}>
                <h4 className="text-sm font-medium text-gray-700 mb-2 px-2">{region}</h4>
                <div className="space-y-2">
                  {countries.map((country) => (
                    <button
                      key={country.code}
                      onClick={() => handleCountrySelect(country)}
                      className="w-full flex items-center space-x-3 p-3 border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-colors"
                    >
                      <span className="text-2xl">{country.flag}</span>
                      <div className="flex-1 text-left">
                        <p className="font-medium text-gray-900">{country.name}</p>
                        <p className="text-sm text-gray-500">{country.currency}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-400" />
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Step 2: Enter Phone Number
  if (currentStep === 'phone') {
    return (
      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {renderStepIndicator()}
        {renderBackButton()}
        
        <div className="text-center">
          <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-3">
            <Phone className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">Enter Phone Number</h2>
          <p className="text-gray-600 mt-1">
            Sending top-up to {topUpData.country?.flag} {topUpData.country?.name}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Mobile Phone Number
          </label>
          
          <div className="flex space-x-3">
            <div className="flex items-center px-3 py-3 bg-gray-50 border border-gray-300 rounded-xl">
              <span className="text-lg mr-2">{topUpData.country?.flag}</span>
              <span className="font-medium text-gray-900">
                {countryCodes[topUpData.country?.code || '']}
              </span>
            </div>
            <input
              type="tel"
              value={topUpData.phoneNumber}
              onChange={(e) => setTopUpData(prev => ({ ...prev, phoneNumber: e.target.value }))}
              placeholder="Enter phone number"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <p className="text-xs text-gray-500 mt-2">
            Enter the mobile number without the country code
          </p>
        </div>

        <button
          onClick={handlePhoneSubmit}
          disabled={topUpData.phoneNumber.length < 7}
          className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue
        </button>
      </div>
    );
  }

  // Step 3: Provider Selection
  if (currentStep === 'provider') {
    const providers = mobileProviders[topUpData.country?.code || ''] || [];
    
    return (
      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {renderStepIndicator()}
        {renderBackButton()}
        
        <div className="text-center">
          <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center mx-auto mb-3">
            <Smartphone className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">Select Mobile Provider</h2>
          <p className="text-gray-600 mt-1">
            {countryCodes[topUpData.country?.code || '']} {topUpData.phoneNumber}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Available Providers</h3>
          
          <div className="space-y-3">
            {providers.map((provider) => (
              <button
                key={provider.name}
                onClick={() => handleProviderSelect(provider)}
                className="w-full flex items-center space-x-4 p-4 border border-gray-200 rounded-xl hover:border-purple-300 hover:bg-purple-50 transition-colors"
              >
                <span className="text-2xl">{provider.logo}</span>
                <div className="flex-1 text-left">
                  <div className="flex items-center space-x-2">
                    <p className="font-semibold text-gray-900">{provider.name}</p>
                    {provider.popular && (
                      <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs font-medium rounded-full">
                        Popular
                      </span>
                    )}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400" />
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Step 4: Select Amount
  if (currentStep === 'amount') {
    const amounts = predefinedAmounts[topUpData.country?.region || 'North America'];
    
    return (
      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {renderStepIndicator()}
        {renderBackButton()}
        
        <div className="text-center">
          <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-3">
            <CreditCard className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">Select Top-Up Amount</h2>
          <p className="text-gray-600 mt-1">
            {topUpData.provider?.name} • {countryCodes[topUpData.country?.code || '']} {topUpData.phoneNumber}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Amounts (USD)</h3>
          
          <div className="grid grid-cols-3 gap-3 mb-6">
            {amounts.map((amount) => (
              <button
                key={amount}
                onClick={() => handleAmountSelect(amount.toString())}
                className={`py-3 px-4 rounded-xl border-2 font-semibold transition-colors ${
                  topUpData.amount === amount.toString()
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-600'
                    : 'border-gray-200 hover:border-emerald-300 text-gray-700'
                }`}
              >
                ${amount}
              </button>
            ))}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {topUpData.country?.code === 'MM' ? 'Or enter custom amount (MMK)' : 'Or enter custom amount'}
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                {topUpData.country?.code === 'MM' ? 'MMK' : '$'}
              </span>
              <input
                type="number"
                value={topUpData.customAmount}
                onChange={(e) => handleCustomAmountChange(e.target.value)}
                placeholder={topUpData.country?.code === 'MM' ? '0' : '0.00'}
                className={`w-full pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent ${
                  topUpData.country?.code === 'MM' ? 'pl-12' : 'pl-8'
                }`}
              />
            </div>
          </div>

          {(topUpData.amount || topUpData.customAmount) && (
            <div className="mt-4 p-3 bg-gray-50 rounded-lg space-y-2">
              {topUpData.country?.code === 'MM' ? (
                <>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Top-up amount:</span>
                    <span className="font-medium">{formatMyanmarCurrency(parseFloat(getFinalAmount()))} MMK</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">USD equivalent:</span>
                    <span className="font-medium">${(parseFloat(getFinalAmount()) / MMK_TO_USD_RATE).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Service fee:</span>
                    <span className="font-medium">${getFee().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-semibold border-t border-gray-200 pt-2">
                    <span>Total cost (USD):</span>
                    <span>${getTotal().toFixed(2)}</span>
                  </div>
                  <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-2 mt-2">
                    <p className="text-sm text-emerald-800 font-medium text-center">
                      Recipient gets: {formatMyanmarCurrency(parseFloat(getFinalAmount()))} MMK
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Top-up amount:</span>
                    <span className="font-medium">${getFinalAmount()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Service fee:</span>
                    <span className="font-medium">${getFee().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-semibold border-t border-gray-200 pt-2">
                    <span>Total cost:</span>
                    <span>${getTotal().toFixed(2)}</span>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        <button
          onClick={handleAmountSubmit}
          disabled={!topUpData.amount && !topUpData.customAmount}
          className="w-full py-4 bg-gradient-to-r from-emerald-600 to-blue-600 text-white font-semibold rounded-xl hover:from-emerald-700 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue to Payment
        </button>
      </div>
    );
  }

  // Step 5: Payment & Confirmation
  if (currentStep === 'payment') {
    return (
      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {renderStepIndicator()}
        {renderBackButton()}
        
        <div className="text-center">
          <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center mx-auto mb-3">
            <CreditCard className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">Confirm & Pay</h2>
          <p className="text-gray-600 mt-1">Review your top-up details</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top-Up Summary</h3>
          
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-600">Recipient:</span>
              <span className="font-medium text-right">
                {countryCodes[topUpData.country?.code || '']} {topUpData.phoneNumber}
              </span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Network:</span>
              <div className="flex items-center space-x-2">
                <span className="text-lg">{topUpData.provider?.logo}</span>
                <span className="font-medium">{topUpData.provider?.name}</span>
              </div>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Country:</span>
              <div className="flex items-center space-x-2">
                <span className="text-lg">{topUpData.country?.flag}</span>
                <span className="font-medium">{topUpData.country?.name}</span>
              </div>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Top-up Amount:</span>
              <span className="font-medium">
                {topUpData.country?.code === 'MM' 
                  ? `${formatMyanmarCurrency(parseFloat(getFinalAmount()))} MMK`
                  : `$${getFinalAmount()}`
                }
              </span>
            </div>
            
            {topUpData.country?.code === 'MM' && (
              <div className="flex justify-between">
                <span className="text-gray-600">USD Equivalent:</span>
                <span className="font-medium">${(parseFloat(getFinalAmount()) / 2100).toFixed(2)}</span>
              </div>
            )}
            
            <div className="flex justify-between">
              <span className="text-gray-600">Service Fee:</span>
              <span className="font-medium">${getFee().toFixed(2)}</span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Delivery:</span>
              <span className="font-medium text-emerald-600">Instant</span>
            </div>
            
            <div className="flex justify-between font-bold text-lg border-t border-gray-200 pt-4">
              <span>Total Cost:</span>
              <span>${getTotal().toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-center space-x-2">
            <Zap className="w-5 h-5 text-blue-600" />
            <div>
              <p className="font-medium text-blue-900">Instant Delivery</p>
              <p className="text-sm text-blue-700">Top-up will be delivered within minutes</p>
            </div>
          </div>
        </div>

        <button
          onClick={handlePaymentSubmit}
          className="w-full py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white font-semibold rounded-xl hover:from-orange-700 hover:to-red-700 transition-all"
        >
          <div className="flex items-center justify-center space-x-2">
            <CreditCard className="w-5 h-5" />
            <span>
              Pay ${topUpData.country?.code === 'MM' 
                ? ((parseFloat(getFinalAmount()) / 2100) + getFee()).toFixed(2)
                : getTotal().toFixed(2)
              }
            </span>
          </div>
        </button>
      </div>
    );
  }

  // Step 6: Success
  if (currentStep === 'success') {
    return (
      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">✅ Top-Up Successful!</h2>
          <p className="text-gray-600">Your mobile top-up has been sent</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Transaction Details</h3>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Reference:</span>
              <span className="font-mono text-sm font-medium">TOP{Date.now().toString().slice(-8)}</span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Recipient:</span>
              <span className="font-medium">
                {countryCodes[topUpData.country?.code || '']} {topUpData.phoneNumber}
              </span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Network:</span>
              <span className="font-medium">{topUpData.provider?.name}</span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Amount:</span>
              <span className="font-medium">
                {topUpData.country?.code === 'MM' 
                  ? `${formatMyanmarCurrency(parseFloat(getFinalAmount()))} MMK`
                  : `$${getFinalAmount()}`
                }
              </span>
            </div>
            
            {topUpData.country?.code === 'MM' && (
              <div className="flex justify-between">
                <span className="text-gray-600">USD Equivalent:</span>
                <span className="font-medium">${(parseFloat(getFinalAmount()) / 2100).toFixed(2)}</span>
              </div>
            )}
            
            <div className="flex justify-between">
              <span className="text-gray-600">Status:</span>
              <span className="font-medium text-emerald-600">Delivered</span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => {
              // Reset form and go back to landing
              setTopUpData({ phoneNumber: '', amount: '', customAmount: '' });
              setCurrentStep('landing');
            }}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all"
          >
            Send Another Top-Up
          </button>
          
          <button
            onClick={() => navigate('/')}
            className="w-full py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return null;
};

export default TopUp;