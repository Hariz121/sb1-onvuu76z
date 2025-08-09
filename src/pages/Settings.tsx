import React, { useState } from 'react';
import { 
  User, 
  ArrowLeft, 
  ChevronDown, 
  ChevronRight,
  Edit,
  Lock,
  CreditCard,
  Smartphone,
  Fingerprint,
  Bell,
  TrendingUp,
  HelpCircle,
  Bug,
  Lightbulb,
  Star,
  Globe,
  Shield,
  FileText,
  UserX,
  LogOut,
  Settings as SettingsIcon,
  Mail,
  Phone
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage, Language } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';

const languages: { code: Language; name: string; flag: string }[] = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'bn', name: 'বাংলা', flag: '🇧🇩' },
  { code: 'ms', name: 'Bahasa Melayu', flag: '🇲🇾' },
  { code: 'my', name: 'မြန်မာ', flag: '🇲🇲' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'sw', name: 'Kiswahili', flag: '🇹🇿' }
];

interface SettingsItem {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  action: 'navigate' | 'modal' | 'toggle' | 'confirm' | 'language';
  path?: string;
  dangerous?: boolean;
}

interface SettingsSection {
  id: string;
  title: string;
  items: SettingsItem[];
}

const Settings: React.FC = () => {
  const navigate = useNavigate();
  const { language, setLanguage, t } = useLanguage();
  const { user, logout } = useAuth();
  
  const [expandedSections, setExpandedSections] = useState<string[]>(['general']);
  const [showConfirmDialog, setShowConfirmDialog] = useState<string | null>(null);
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [exchangeAlerts, setExchangeAlerts] = useState(false);
  const [faceIdEnabled, setFaceIdEnabled] = useState(false);

  const settingsSections: SettingsSection[] = [
    {
      id: 'general',
      title: 'GENERAL',
      items: [
        { id: 'details', title: 'My details', icon: User, action: 'navigate', path: '/profile/details' },
        { id: 'password', title: 'Update password', icon: Lock, action: 'navigate', path: '/profile/password' },
        { id: 'cards', title: 'Manage cards', icon: CreditCard, action: 'navigate', path: '/profile/cards' },
        { id: 'devices', title: 'My Devices', icon: Smartphone, action: 'navigate', path: '/profile/devices' },
        { id: 'faceid', title: 'Face ID login', icon: Fingerprint, action: 'toggle' }
      ]
    },
    {
      id: 'notifications',
      title: 'NOTIFICATIONS & ALERTS',
      items: [
        { id: 'push', title: 'Push notifications', icon: Bell, action: 'toggle' },
        { id: 'exchange', title: 'Exchange rate alerts', icon: TrendingUp, action: 'toggle' }
      ]
    },
    {
      id: 'help',
      title: 'HELP & FEEDBACK',
      items: [
        { id: 'help', title: 'Help', icon: HelpCircle, action: 'navigate', path: '/help' },
        { id: 'bug', title: 'Report a Bug', icon: Bug, action: 'navigate', path: '/feedback/bug' },
        { id: 'feature', title: 'Request a Feature', icon: Lightbulb, action: 'navigate', path: '/feedback/feature' },
        { id: 'rate', title: 'Rate Arakan', icon: Star, action: 'modal' }
      ]
    },
    {
      id: 'language',
      title: 'LANGUAGE',
      items: [
        { id: 'language', title: 'Language', icon: Globe, action: 'language' }
      ]
    },
    {
      id: 'legal',
      title: 'LEGAL',
      items: [
        { id: 'privacy', title: 'Privacy settings', icon: Shield, action: 'navigate', path: '/legal/privacy' },
        { id: 'terms', title: 'Terms of Service', icon: FileText, action: 'navigate', path: '/legal/terms' },
        { id: 'close', title: 'Close Account', icon: UserX, action: 'confirm', dangerous: true },
        { id: 'logout', title: 'Log Out', icon: LogOut, action: 'confirm', dangerous: true }
      ]
    }
  ];

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => 
      prev.includes(sectionId) 
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const handleItemClick = (item: SettingsItem) => {
    switch (item.action) {
      case 'navigate':
        if (item.path) {
          navigate(item.path);
        }
        break;
      case 'modal':
        if (item.id === 'rate') {
          // Open app store rating
          window.open('https://apps.apple.com/app/arakan', '_blank');
        }
        break;
      case 'toggle':
        handleToggle(item.id);
        break;
      case 'confirm':
        setShowConfirmDialog(item.id);
        break;
      case 'language':
        setShowLanguageModal(true);
        break;
    }
  };

  const handleToggle = (itemId: string) => {
    switch (itemId) {
      case 'push':
        setPushNotifications(!pushNotifications);
        break;
      case 'exchange':
        setExchangeAlerts(!exchangeAlerts);
        break;
      case 'faceid':
        setFaceIdEnabled(!faceIdEnabled);
        break;
    }
  };

  const getToggleValue = (itemId: string): boolean => {
    switch (itemId) {
      case 'push':
        return pushNotifications;
      case 'exchange':
        return exchangeAlerts;
      case 'faceid':
        return faceIdEnabled;
      default:
        return false;
    }
  };

  const handleConfirmAction = (action: string) => {
    switch (action) {
      case 'logout':
        logout();
        navigate('/');
        break;
      case 'close':
        // Handle account closure
        console.log('Account closure requested');
        break;
    }
    setShowConfirmDialog(null);
  };

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);
    setShowLanguageModal(false);
  };

  const currentLanguage = languages.find(lang => lang.code === language) || languages[0];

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
          <h2 className="text-xl font-bold text-gray-900">Settings</h2>
          <p className="text-sm text-gray-600">Manage your account preferences</p>
        </div>
      </div>

      {/* User Profile Card */}
      {user && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900">{user.name}</h3>
              <p className="text-sm text-gray-600">{user.email}</p>
              <div className="flex items-center space-x-2 mt-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <span className="text-xs text-emerald-600 font-medium">Verified Account</span>
              </div>
            </div>
            <button
              onClick={() => navigate('/profile/details')}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Edit className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Settings Sections */}
      <div className="space-y-4">
        {settingsSections.map((section) => (
          <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
            >
              <span className="text-sm font-semibold text-gray-700 tracking-wide">
                {section.title}
              </span>
              {expandedSections.includes(section.id) ? (
                <ChevronDown className="w-4 h-4 text-gray-400" />
              ) : (
                <ChevronRight className="w-4 h-4 text-gray-400" />
              )}
            </button>
            
            {expandedSections.includes(section.id) && (
              <div className="border-t border-gray-200">
                {section.items.map((item) => {
                  const IconComponent = item.icon;
                  const isToggle = item.action === 'toggle';
                  const isLanguage = item.action === 'language';
                  
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleItemClick(item)}
                      className={`w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors ${
                        item.dangerous ? 'hover:bg-red-50' : ''
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <IconComponent className={`w-5 h-5 ${
                          item.dangerous ? 'text-red-600' : 'text-gray-600'
                        }`} />
                        <span className={`font-medium ${
                          item.dangerous ? 'text-red-600' : 'text-gray-900'
                        }`}>
                          {item.title}
                        </span>
                      </div>
                      
                      {isToggle && (
                        <div className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          getToggleValue(item.id) ? 'bg-blue-600' : 'bg-gray-200'
                        }`}>
                          <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            getToggleValue(item.id) ? 'translate-x-6' : 'translate-x-1'
                          }`} />
                        </div>
                      )}
                      
                      {isLanguage && (
                        <div className="flex items-center space-x-2">
                          <span className="text-lg">{currentLanguage.flag}</span>
                          <span className="text-sm text-gray-600">{currentLanguage.name}</span>
                          <ChevronRight className="w-4 h-4 text-gray-400" />
                        </div>
                      )}
                      
                      {!isToggle && !isLanguage && (
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Language Selection Modal */}
      {showLanguageModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-sm w-full max-h-96 overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-900">Select Language</h3>
            </div>
            <div className="overflow-y-auto max-h-80">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleLanguageChange(lang.code)}
                  className={`w-full flex items-center space-x-3 p-4 hover:bg-gray-50 transition-colors ${
                    language === lang.code ? 'bg-blue-50 border-r-4 border-blue-600' : ''
                  }`}
                >
                  <span className="text-xl">{lang.flag}</span>
                  <span className={`font-medium ${
                    language === lang.code ? 'text-blue-600' : 'text-gray-900'
                  }`}>
                    {lang.name}
                  </span>
                  {language === lang.code && (
                    <div className="ml-auto w-2 h-2 bg-blue-600 rounded-full"></div>
                  )}
                </button>
              ))}
            </div>
            <div className="p-4 border-t border-gray-200">
              <button
                onClick={() => setShowLanguageModal(false)}
                className="w-full py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Dialog */}
      {showConfirmDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6">
            <div className="text-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 ${
                showConfirmDialog === 'close' ? 'bg-red-100' : 'bg-orange-100'
              }`}>
                {showConfirmDialog === 'close' ? (
                  <UserX className="w-6 h-6 text-red-600" />
                ) : (
                  <LogOut className="w-6 h-6 text-orange-600" />
                )}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {showConfirmDialog === 'close' ? 'Close Account' : 'Log Out'}
              </h3>
              <p className="text-gray-600 mb-6">
                {showConfirmDialog === 'close' 
                  ? 'Are you sure you want to permanently close your account? This action cannot be undone.'
                  : 'Are you sure you want to log out of your account?'
                }
              </p>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowConfirmDialog(null)}
                  className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleConfirmAction(showConfirmDialog)}
                  className={`flex-1 py-3 text-white rounded-xl transition-colors ${
                    showConfirmDialog === 'close' 
                      ? 'bg-red-600 hover:bg-red-700' 
                      : 'bg-orange-600 hover:bg-orange-700'
                  }`}
                >
                  {showConfirmDialog === 'close' ? 'Close Account' : 'Log Out'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* App Version */}
      <div className="text-center py-4">
        <p className="text-xs text-gray-500">Arakan v1.0.0</p>
        <p className="text-xs text-gray-400 mt-1">© 2024 Arakan Money Transfer</p>
      </div>
    </div>
  );
};

export default Settings;