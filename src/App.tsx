import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';
import SplashScreen from './pages/SplashScreen';
import TopNavigation from './components/TopNavigation';
import BottomNavigation from './components/BottomNavigation';
import Home from './pages/Home';
import SendMoney from './pages/SendMoney';
import Receivers from './pages/Receivers';
import Promotions from './pages/Promotions';
import Help from './pages/Help';
import Login from './pages/Login';
import TopUp from './pages/TopUp';
import BankTransferDetails from './pages/BankTransferDetails';
import TransferConfirmation from './pages/TransferConfirmation';
import TransferSuccess from './pages/TransferSuccess';
import Settings from './pages/Settings';
import LiveChat from './pages/LiveChat';
import HelpContent from './pages/HelpContent';
import TransferStatus from './pages/TransferStatus';
import BkashTransferTracking from './pages/BkashTransferTracking';
import TopUpAmountSelection from './pages/TopUpAmountSelection';
import TopUpSuccess from './pages/TopUpSuccess';
import CashPickupSelection from './pages/CashPickupSelection';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  // Hide splash screen after it completes
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return <SplashScreen />;
  }

  return (
    <AuthProvider>
      <LanguageProvider>
        <Router>
          {showSplash ? (
            <SplashScreen />
          ) : (
            <div className="min-h-screen bg-gray-50">
              <TopNavigation />
              <main className="pb-20">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/send" element={<SendMoney />} />
                  <Route path="/receivers" element={<Receivers />} />
                  <Route path="/promotions" element={<Promotions />} />
                  <Route path="/help" element={<Help />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/top-up" element={<TopUp />} />
                  <Route path="/bank-transfer-details" element={<BankTransferDetails />} />
                  <Route path="/transfer-confirmation" element={<TransferConfirmation />} />
                  <Route path="/transfer-success" element={<TransferSuccess />} />
                  <Route path="/settings" element={<Settings />} />
                 <Route path="/live-chat" element={<LiveChat />} />
                  <Route path="/help/:section" element={<HelpContent />} />
                  <Route path="/transfer-status/:transferId" element={<TransferStatus />} />
                  <Route path="/bkash-transfer-tracking/:transferId" element={<BkashTransferTracking />} />
                  <Route path="/top-up-amount-selection" element={<TopUpAmountSelection />} />
                  <Route path="/top-up-success" element={<TopUpSuccess />} />
                  <Route path="/cash-pickup-selection" element={<CashPickupSelection />} />
                </Routes>
              </main>
              <BottomNavigation />
            </div>
          )}
        </Router>
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;