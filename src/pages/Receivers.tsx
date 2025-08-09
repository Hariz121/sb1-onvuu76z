import React, { useState } from 'react';
import { Users, Plus, Edit, Trash2, Search } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import BkashLogo from '../components/BkashLogo';

// Mock receivers data - grouped by region
const mockReceivers = [
  {
    id: '1',
    name: 'Ahmed Rahman',
    country: 'Bangladesh',
    countryCode: 'BD',
    flag: '🇧🇩',
    region: 'Asia',
    accountNumber: '****1234',
    method: 'Bank Transfer',
    phoneNumber: null
  },
  {
    id: '2',
    name: 'Priya Sharma',
    country: 'India',
    countryCode: 'IN',
    flag: '🇮🇳',
    region: 'Asia',
    accountNumber: '****5678',
    method: 'Mobile Money',
    phoneNumber: null
  },
  {
    id: '2b',
    name: 'Rashida Begum',
    country: 'Bangladesh',
    countryCode: 'BD',
    flag: '🇧🇩',
    region: 'Asia',
    accountNumber: null,
    method: 'bKash',
    phoneNumber: '+880 1712-345678'
  },
  {
    id: '3',
    name: 'John Doe',
    country: 'Kenya',
    countryCode: 'KE',
    flag: '🇰🇪',
    region: 'Africa',
    accountNumber: '****9012',
    method: 'Cash Pickup',
    phoneNumber: null
  },
  {
    id: '4',
    name: 'Maria Garcia',
    country: 'Mexico',
    countryCode: 'MX',
    flag: '🇲🇽',
    region: 'Americas',
    accountNumber: '****3456',
    method: 'Bank Transfer',
    phoneNumber: null
  }
];

const Receivers: React.FC = () => {
  const { t } = useLanguage();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Users className="w-8 h-8 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('receivers')}</h2>
          <p className="text-gray-500 mb-6">{t('loginToManageReceivers')}</p>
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

  const filteredReceivers = mockReceivers.filter(receiver =>
    receiver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    receiver.country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const groupedReceivers = filteredReceivers.reduce((acc, receiver) => {
    if (!acc[receiver.region]) {
      acc[receiver.region] = [];
    }
    acc[receiver.region].push(receiver);
    return acc;
  }, {} as Record<string, typeof mockReceivers>);

  return (
    <div className="max-w-md mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-3">
          <Users className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900">{t('receivers')}</h2>
        <p className="text-gray-600 mt-1">Manage your money transfer recipients</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search receivers..."
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Add Receiver Button */}
      <button
        onClick={() => setShowAddForm(true)}
        className="w-full flex items-center justify-center space-x-2 py-4 border-2 border-dashed border-blue-300 rounded-xl text-blue-600 hover:border-blue-500 hover:bg-blue-50 transition-colors"
      >
        <Plus className="w-5 h-5" />
        <span className="font-medium">{t('addReceiver')}</span>
      </button>

      {/* Receivers List */}
      {Object.keys(groupedReceivers).length > 0 ? (
        <div className="space-y-6">
          {Object.entries(groupedReceivers).map(([region, receivers]) => (
            <div key={region} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
                <h3 className="font-semibold text-gray-900">{region}</h3>
              </div>
              <div className="divide-y divide-gray-200">
                {receivers.map((receiver) => (
                  <div key={receiver.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{receiver.flag}</span>
                        <div>
                          <p className="font-semibold text-gray-900">{receiver.name}</p>
                          <p className="text-sm text-gray-600">{receiver.country}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            {receiver.method === 'bKash' && <BkashLogo className="w-10 h-4" />}
                            <p className="text-xs text-gray-500">
                              {receiver.method} • {receiver.phoneNumber || receiver.accountNumber}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Users className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-gray-500 mb-4">{t('noReceivers')}</p>
          <button
            onClick={() => setShowAddForm(true)}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
          >
            {t('addReceiver')}
          </button>
        </div>
      )}

      {/* Add Receiver Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">{t('addReceiver')}</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter receiver's full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="">{t('selectCountry')}</option>
                  <option value="BD">🇧🇩 Bangladesh</option>
                  <option value="IN">🇮🇳 India</option>
                  <option value="KE">🇰🇪 Kenya</option>
                  <option value="MX">🇲🇽 Mexico</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="bank">Bank Transfer</option>
                  <option value="mobile">Mobile Money</option>
                  <option value="cash">Cash Pickup</option>
                </select>
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button className="flex-1 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
                  Add Receiver
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Receivers;