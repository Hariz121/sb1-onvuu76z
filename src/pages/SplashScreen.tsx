import React, { useEffect, useState } from 'react';

const SplashScreen: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Start animations after component mounts
    setIsLoaded(true);
  }, []);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-800 flex items-center justify-center overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center space-y-8">
        {/* Logo Container */}
        <div className={`transform transition-all duration-1000 ease-out ${
          isLoaded ? 'scale-100 opacity-100 translate-y-0' : 'scale-75 opacity-0 translate-y-8'
        }`}>
          {/* Globe Animation */}
          <div className="relative mb-6">
            <img 
              src="/src/assets/Globe_rotation_slow_202508052322.gif" 
              alt="Rotating Globe"
              className="w-24 h-24 mx-auto animate-spin-slow"
              style={{ animationDuration: '8s' }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-yellow-500 rounded-full opacity-20 blur-lg animate-pulse"></div>
          </div>

          {/* ARAKANREMIT Logo */}
          <div className="flex items-center justify-center space-x-2">
            <img 
              src="/src/assets/Screenshot_2025-08-04_201345-removebg-preview.png" 
              alt="ARAKANREMIT Logo"
              className="h-16 w-auto object-contain"
            />
          </div>
        </div>

        {/* Tagline */}
        <div className={`transform transition-all duration-1000 delay-500 ease-out ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <p className="text-gray-300 text-lg font-light tracking-wide text-center">
            Send Money Worldwide
          </p>
          <p className="text-gray-400 text-sm text-center mt-1">
            Fast • Secure • Reliable
          </p>
        </div>

        {/* Loading Animation */}
        <div className={`transform transition-all duration-1000 delay-1000 ease-out ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <div className="flex space-x-2">
            <div className="w-2 h-2 bg-gradient-to-r from-orange-400 to-yellow-500 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-gradient-to-r from-orange-400 to-yellow-500 rounded-full animate-bounce delay-100"></div>
            <div className="w-2 h-2 bg-gradient-to-r from-orange-400 to-yellow-500 rounded-full animate-bounce delay-200"></div>
          </div>
        </div>
      </div>

      {/* Bottom Branding */}
      <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 delay-1500 ease-out ${
        isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}>
        <p className="text-gray-500 text-xs text-center">
          © 2024 Arakan Money Transfer
        </p>
        <p className="text-gray-600 text-xs text-center mt-1">
          Powered by Innovation
        </p>
      </div>

      {/* Subtle Particles Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-20 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default SplashScreen;