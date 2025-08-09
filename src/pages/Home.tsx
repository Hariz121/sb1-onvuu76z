import React from 'react';
import { TrendingUp, Clock, RefreshCw, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import BkashLogo from '../components/BkashLogo';

const exchangeRates = [
  { from: 'USD', to: 'EUR', rate: 0.85, change: '+0.02', flag: '🇪🇺' },
  { from: 'USD', to: 'GBP', rate: 0.73, change: '-0.01', flag: '🇬🇧' },
  { from: 'USD', to: 'JPY', rate: 149.50, change: '+1.25', flag: '🇯🇵' },
  { from: 'USD', to: 'CAD', rate: 1.35, change: '+0.03', flag: '🇨🇦' },
  { from: 'USD', to: 'AUD', rate: 1.52, change: '-0.02', flag: '🇦🇺' },
  { from: 'USD', to: 'BDT', rate: 109.50, change: '+0.25', flag: '🇧🇩' }
];

const bkashRate = exchangeRates.find(rate => rate.to === 'BDT');

const Home: React.FC = () => {
  const { t } = useLanguage();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="max-w-md mx-auto px-4 py-6 space-y-6">
      {/* Welcome Section */}
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <TrendingUp className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('welcome')}</h2>
        <p className="text-gray-600">Fast, secure, and affordable money transfers worldwide</p>
      </div>

      {/* Exchange Rates */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">{t('exchangeRates')}</h3>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <RefreshCw className="w-4 h-4 text-gray-600" />
          </button>
        </div>
        
        {/* Featured bKash Rate */}
        {bkashRate && (
          <div className="mb-4 p-4 bg-gradient-to-r from-pink-50 to-pink-100 border border-pink-200 rounded-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-lg">🇧🇩</span>
                <div>
                  <div className="flex items-center space-x-2">
                    <p className="font-medium text-gray-900">1 USD = {bkashRate.rate} BDT</p>
                    <BkashLogo className="w-12 h-4" />
                  </div>
                  <p className="text-xs text-pink-600 font-medium">Instant via bKash</p>
                  <p className={`text-xs ${bkashRate.change.startsWith('+') ? 'text-emerald-600' : 'text-red-600'}`}>
                    {bkashRate.change} (24h)
                  </p>
                </div>
              </div>
              <button
                onClick={() => navigate('/send')}
                className="px-3 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors text-sm font-medium"
              >
                Send Now
              </button>
            </div>
          </div>
        )}
        
        <div className="space-y-3">
          {exchangeRates.filter(rate => rate.to !== 'BDT').map((rate, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-lg">{rate.flag}</span>
                <div>
                  <p className="font-medium text-gray-900">1 {rate.from} = {rate.rate} {rate.to}</p>
                  <p className={`text-xs ${rate.change.startsWith('+') ? 'text-emerald-600' : 'text-red-600'}`}>
                    {rate.change} (24h)
                  </p>
                </div>
              </div>
              <button
                onClick={() => navigate('/send')}
                className="text-blue-600 hover:text-blue-700 transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Transfers */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Clock className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">{t('recentTransfers')}</h3>
        </div>
        {isAuthenticated ? (
          <div className="text-center py-8">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Clock className="w-6 h-6 text-gray-400" />
            </div>
            <p className="text-gray-500 mb-4">{t('noRecentTransfers')}</p>
            <button
              onClick={() => navigate('/send')}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {t('sendMoney')}
            </button>
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Clock className="w-6 h-6 text-gray-400" />
            </div>
            <p className="text-gray-500 mb-4">{t('loginToViewHistory')}</p>
            <button
              onClick={() => navigate('/login')}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {t('login')}
            </button>
          </div>
        )}
      </div>

      {/* Send Again */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-2 mb-4">
          <RefreshCw className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">{t('sendAgain')}</h3>
        </div>
        {isAuthenticated ? (
          <div className="text-center py-8">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <RefreshCw className="w-6 h-6 text-gray-400" />
            </div>
            <p className="text-gray-500 mb-4">{t('noRecentTransfers')}</p>
            <button
              onClick={() => navigate('/send')}
              className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
            >
              {t('sendMoney')}
            </button>
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <RefreshCw className="w-6 h-6 text-gray-400" />
            </div>
            <p className="text-gray-500 mb-4">{t('loginToViewHistory')}</p>
            <button
              onClick={() => navigate('/login')}
              className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
            >
              {t('login')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;