import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Send, Users, Smartphone, HelpCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const BottomNavigation: React.FC = () => {
  const { t } = useLanguage();

  // Mock notification badges
  const hasNewHelp = false;
  const hasNewTopUp = true;

  const navItems = [
    { 
      path: '/', 
      icon: Home, 
      label: t('home'),
      badge: false
    },
    { 
      path: '/send', 
      icon: Send, 
      label: t('sendMoney'),
      badge: false
    },
    { 
      path: '/receivers', 
      icon: Users, 
      label: t('receivers'),
      badge: false
    },
    { 
      path: '/top-up', 
      icon: Smartphone, 
      label: 'Top-Up',
      badge: hasNewTopUp
    },
    { 
      path: '/help', 
      icon: HelpCircle, 
      label: t('help'),
      badge: hasNewHelp
    }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40 safe-area-pb">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-around py-2">
          {navItems.map(({ path, icon: Icon, label, badge }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `flex flex-col items-center py-2 px-3 rounded-lg transition-all duration-200 relative min-w-0 ${
                  isActive
                    ? 'text-blue-600 bg-blue-50 scale-105'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className="relative">
                    <Icon 
                      className={`w-5 h-5 mb-1 transition-transform ${
                        isActive ? 'scale-110' : ''
                      }`} 
                    />
                    {badge && (
                      <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></div>
                    )}
                  </div>
                  <span className={`text-xs font-medium truncate max-w-full ${
                    isActive ? 'font-semibold' : ''
                  }`}>
                    {label}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default BottomNavigation;