import React, { useState } from 'react';
import { Gift, Copy, Share2, CheckCircle, Users, Percent } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Promotions: React.FC = () => {
  const { t } = useLanguage();
  const [promoCode, setPromoCode] = useState('');
  const [appliedCode, setAppliedCode] = useState('');
  const [copySuccess, setCopySuccess] = useState(false);

  const referralCode = 'ARAKAN2024';
  const availablePromosAmount = 25.50;

  const promoOffers = [
    {
      id: '1',
      title: 'First Transfer Bonus',
      description: 'Get $5 bonus on your first transfer of $50 or more',
      discount: '$5 Bonus',
      code: 'FIRST5',
      expires: '2024-12-31',
      isActive: true
    },
    {
      id: '2',
      title: 'Weekend Special',
      description: 'Save 50% on transfer fees every weekend',
      discount: '50% Off Fees',
      code: 'WEEKEND50',
      expires: '2024-12-31',
      isActive: true
    },
    {
      id: '3',
      title: 'Refer a Friend',
      description: 'Both you and your friend get $10 when they send $100+',
      discount: '$10 Each',
      code: 'REFER10',
      expires: '2024-12-31',
      isActive: true
    }
  ];

  const handleApplyPromo = () => {
    if (promoCode.trim()) {
      setAppliedCode(promoCode);
      setPromoCode('');
    }
  };

  const handleCopyReferral = async () => {
    try {
      await navigator.clipboard.writeText(referralCode);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Join Arakan Money Transfer',
          text: `Use my referral code ${referralCode} and we both get $10 bonus!`,
          url: `https://arakan.com/ref/${referralCode}`
        });
      } catch (err) {
        console.error('Share failed:', err);
      }
    } else {
      // Fallback for browsers that don't support Web Share API
      handleCopyReferral();
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-pink-600 rounded-xl flex items-center justify-center mx-auto mb-3">
          <Gift className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900">{t('promotions')}</h2>
        <p className="text-gray-600 mt-1">Save money with exclusive offers</p>
      </div>

      {/* Available Credits */}
      <div className="bg-gradient-to-r from-emerald-500 to-blue-600 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-emerald-100">Available Credits</p>
            <p className="text-3xl font-bold">${availablePromosAmount}</p>
          </div>
          <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
            <Gift className="w-6 h-6" />
          </div>
        </div>
        <p className="text-emerald-100 text-sm mt-2">Use these credits on your next transfer</p>
      </div>

      {/* Promo Code Input */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('promoCode')}</h3>
        <div className="flex space-x-3">
          <input
            type="text"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
            placeholder={t('enterPromoCode')}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={handleApplyPromo}
            disabled={!promoCode.trim()}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t('applyCode')}
          </button>
        </div>
        {appliedCode && (
          <div className="mt-3 flex items-center space-x-2 text-emerald-600">
            <CheckCircle className="w-4 h-4" />
            <span className="text-sm">Code "{appliedCode}" applied successfully!</span>
          </div>
        )}
      </div>

      {/* Referral Code */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Users className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">{t('referralCode')}</h3>
        </div>
        <p className="text-gray-600 text-sm mb-4">{t('shareAndEarn')}</p>
        
        <div className="bg-gray-50 rounded-xl p-4 mb-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-lg font-bold text-gray-900">{referralCode}</span>
            <button
              onClick={handleCopyReferral}
              className="flex items-center space-x-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {copySuccess ? (
                <>
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-sm">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span className="text-sm">Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
        
        <button
          onClick={handleShare}
          className="w-full flex items-center justify-center space-x-2 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors"
        >
          <Share2 className="w-4 h-4" />
          <span>Share Referral Code</span>
        </button>
      </div>

      {/* Available Promotions */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Percent className="w-5 h-5 text-orange-600" />
          <h3 className="text-lg font-semibold text-gray-900">Available Offers</h3>
        </div>
        <div className="space-y-4">
          {promoOffers.map((offer) => (
            <div key={offer.id} className="border border-gray-200 rounded-xl p-4 hover:border-blue-300 transition-colors">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{offer.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">{offer.description}</p>
                </div>
                <div className="text-right">
                  <span className="inline-block px-2 py-1 bg-orange-100 text-orange-800 text-xs font-medium rounded-full">
                    {offer.discount}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="font-mono text-sm font-medium text-blue-600">{offer.code}</span>
                  <span className="text-xs text-gray-500">Expires {offer.expires}</span>
                </div>
                <button
                  onClick={() => setPromoCode(offer.code)}
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  Use Code
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Promotions;