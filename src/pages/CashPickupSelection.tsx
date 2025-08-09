import React, { useState, useEffect } from 'react';
import { ArrowLeft, MapPin, Search, Building, Clock, Phone } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import BankSelector from '../components/BankSelector';

interface CollectionPoint {
  id: string;
  bankName: string;
  bankCode: string;
  branchName: string;
  address: string;
  city: string;
  state?: string;
  phone?: string;
  hours: string;
  distance?: string;
  popular?: boolean;
}

interface LocationState {
  amount: string;
  country: string;
  countryCode: string;
  fee: number;
  exchangeRate: number;
  receiverName: string;
}

const CashPickupSelection: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as LocationState;

  const [collectionPoints, setCollectionPoints] = useState<CollectionPoint[]>([]);
  const [filteredPoints, setFilteredPoints] = useState<CollectionPoint[]>([]);
  const [selectedPoint, setSelectedPoint] = useState<CollectionPoint | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showBankSelector, setShowBankSelector] = useState(true);
  const [selectedBank, setSelectedBank] = useState<any>(null);
  const [selectedBranch, setSelectedBranch] = useState<any>(null);

  useEffect(() => {
    if (!state) {
      navigate('/send');
      return;
    }
    fetchCollectionPoints();
  }, [state, navigate]);

  useEffect(() => {
    // Filter collection points based on search term
    const filtered = collectionPoints.filter(point =>
      point.bankName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      point.branchName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      point.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      point.address.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredPoints(filtered);
  }, [searchTerm, collectionPoints]);

  const fetchCollectionPoints = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Mock API call - replace with actual endpoint
      const response = await fetch(`/api/collection-points?country=${state.countryCode}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch collection points');
      }
      
      const data = await response.json();
      setCollectionPoints(data);
    } catch (err) {
      console.error('Error fetching collection points:', err);
      // Fallback to mock data
      const mockData = getMockCollectionPoints(state.countryCode);
      setCollectionPoints(mockData);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBankSelect = (bank: any, branch?: any) => {
    setSelectedBank(bank);
    if (branch) {
      setSelectedBranch(branch);
      setShowBankSelector(false);
      
      // Convert branch to collection point format
      const collectionPoint: CollectionPoint = {
        id: branch.id,
        bankName: bank.name,
        bankCode: bank.swiftCode,
        branchName: branch.name,
        address: branch.address,
        city: branch.city,
        state: branch.region,
        phone: branch.phone,
        hours: branch.hours || '9:00 AM - 4:00 PM',
        popular: bank.popular
      };
      
      setSelectedPoint(collectionPoint);
    }
  };

  const getMockCollectionPoints = (countryCode: string): CollectionPoint[] => {
    const mockPoints: Record<string, CollectionPoint[]> = {
      BD: [
        {
          id: '1',
          bankName: 'Dutch-Bangla Bank',
          bankCode: 'DBBL',
          branchName: 'Dhanmondi Branch',
          address: '27 Dhanmondi R/A, Dhaka',
          city: 'Dhaka',
          phone: '+880-2-9661301',
          hours: '9:00 AM - 4:00 PM',
          distance: '2.3 km',
          popular: true
        },
        {
          id: '2',
          bankName: 'BRAC Bank',
          bankCode: 'BRAC',
          branchName: 'Gulshan Branch',
          address: 'Plot 67, Gulshan Avenue, Dhaka',
          city: 'Dhaka',
          phone: '+880-2-8824180',
          hours: '9:00 AM - 4:00 PM',
          distance: '3.1 km',
          popular: true
        },
        {
          id: '3',
          bankName: 'Eastern Bank',
          bankCode: 'EBL',
          branchName: 'Uttara Branch',
          address: 'House 2, Road 3, Sector 3, Uttara',
          city: 'Dhaka',
          phone: '+880-2-8958019',
          hours: '9:00 AM - 4:00 PM',
          distance: '5.7 km'
        },
        {
          id: '4',
          bankName: 'City Bank',
          bankCode: 'CITY',
          branchName: 'Chittagong Branch',
          address: 'Agrabad Commercial Area, Chittagong',
          city: 'Chittagong',
          phone: '+880-31-710091',
          hours: '9:00 AM - 4:00 PM',
          distance: '1.2 km'
        }
      ],
      IN: [
        {
          id: '5',
          bankName: 'State Bank of India',
          bankCode: 'SBI',
          branchName: 'Connaught Place Branch',
          address: 'Connaught Place, New Delhi',
          city: 'New Delhi',
          phone: '+91-11-23417930',
          hours: '10:00 AM - 4:00 PM',
          popular: true
        },
        {
          id: '6',
          bankName: 'HDFC Bank',
          bankCode: 'HDFC',
          branchName: 'Bandra Branch',
          address: 'Linking Road, Bandra West, Mumbai',
          city: 'Mumbai',
          phone: '+91-22-26430101',
          hours: '10:00 AM - 4:00 PM',
          popular: true
        }
      ],
      PK: [
        {
          id: '7',
          bankName: 'Habib Bank Limited',
          bankCode: 'HBL',
          branchName: 'Karachi Main Branch',
          address: 'I.I. Chundrigar Road, Karachi',
          city: 'Karachi',
          phone: '+92-21-32412471',
          hours: '9:00 AM - 5:00 PM',
          popular: true
        }
      ]
    };

    return mockPoints[countryCode] || [];
  };

  const handlePointSelect = (point: CollectionPoint) => {
    setSelectedPoint(point);
  };

  const handleContinue = () => {
    if (selectedPoint) {
      navigate('/transfer-confirmation', {
        state: {
          ...state,
          collectionPoint: selectedPoint,
          paymentMethod: 'cash_pickup'
        }
      });
    }
  };

  if (!state) return null;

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
            <h2 className="text-xl font-bold text-gray-900">Choose Collection Bank</h2>
            <p className="text-sm text-gray-600">Select where {state.receiverName} will collect cash</p>
          </div>
        </div>

        {/* Transfer Summary */}
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Building className="w-5 h-5 text-orange-600" />
            <span className="font-medium text-orange-900">Cash Pickup in {state.country}</span>
          </div>
          <div className="text-sm text-orange-800">
            <p>Amount: <span className="font-semibold">${state.amount}</span></p>
            <p>Recipient: <span className="font-semibold">{state.receiverName}</span></p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <BankSelector
            countryCode={state.countryCode}
            countryName={state.country}
            onBankSelect={handleBankSelect}
            mode="cash_pickup"
            selectedBank={selectedBank}
            selectedBranch={selectedBranch}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => setShowBankSelector(true)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Collection Point Selected</h2>
          <p className="text-sm text-gray-600">{selectedBank?.name} - {selectedBranch?.name}</p>
        </div>
      </div>

      {/* Transfer Summary */}
      <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
        <div className="flex items-center space-x-2 mb-2">
          <Building className="w-5 h-5 text-orange-600" />
          <span className="font-medium text-orange-900">Cash Pickup in {state.country}</span>
        </div>
        <div className="text-sm text-orange-800">
          <p>Amount: <span className="font-semibold">${state.amount}</span></p>
          <p>Recipient: <span className="font-semibold">{state.receiverName}</span></p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search banks or locations..."
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
        />
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading collection points...</p>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <p className="text-red-800 text-sm">{error}</p>
          <button
            onClick={fetchCollectionPoints}
            className="mt-2 text-red-600 hover:text-red-700 text-sm font-medium"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Collection Points List */}
      {!isLoading && !error && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Available Collection Points ({filteredPoints.length})
          </h3>
          
          {filteredPoints.length === 0 ? (
            <div className="text-center py-8">
              <Building className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No collection points found</p>
              <p className="text-sm text-gray-400 mt-1">Try adjusting your search terms</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredPoints.map((point) => (
                <button
                  key={point.id}
                  onClick={() => handlePointSelect(point)}
                  className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                    selectedPoint?.id === point.id
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-200 hover:border-orange-300 bg-white'
                  } ${point.popular ? 'ring-2 ring-blue-200' : ''}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-semibold text-gray-900">{point.bankName}</h4>
                        {point.popular && (
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                            Popular
                          </span>
                        )}
                      </div>
                      
                      <p className="font-medium text-gray-700 mb-2">{point.branchName}</p>
                      
                      <div className="space-y-1 text-sm text-gray-600">
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span>{point.address}</span>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4 text-gray-400" />
                          <span>{point.hours}</span>
                        </div>
                        
                        {point.phone && (
                          <div className="flex items-center space-x-2">
                            <Phone className="w-4 h-4 text-gray-400" />
                            <span>{point.phone}</span>
                          </div>
                        )}
                        
                        {point.distance && (
                          <div className="flex items-center space-x-2">
                            <MapPin className="w-4 h-4 text-emerald-500" />
                            <span className="text-emerald-600 font-medium">{point.distance} away</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Selected Point Summary */}
      {selectedPoint && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Selected Collection Point</h3>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Bank</span>
              <span className="font-medium text-gray-900">{selectedPoint.bankName}</span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Branch</span>
              <span className="font-medium text-gray-900">{selectedPoint.branchName}</span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Location</span>
              <span className="font-medium text-gray-900 text-right">{selectedPoint.city}</span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Hours</span>
              <span className="font-medium text-gray-900">{selectedPoint.hours}</span>
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
            <p className="text-sm text-orange-800">
              <strong>Important:</strong> Recipient must bring valid ID and the transaction reference number to collect cash.
            </p>
          </div>
        </div>
      )}

      {/* Continue Button */}
      <button
        onClick={handleContinue}
        disabled={!selectedPoint}
        className="w-full py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white font-semibold rounded-xl hover:from-orange-700 hover:to-red-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {selectedPoint ? (
          <div className="flex items-center justify-center space-x-2">
            <Building className="w-5 h-5" />
            <span>Continue with {selectedPoint.bankName}</span>
          </div>
        ) : (
          'Select a collection point to continue'
        )}
      </button>

      {/* Support */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-center">
        <p className="text-sm text-gray-600 mb-2">Need help finding a location?</p>
        <a
          href="mailto:support@arakanremit.com"
          className="text-orange-600 hover:text-orange-700 font-medium text-sm"
        >
          Contact Support
        </a>
      </div>
    </div>
  );
};

export default CashPickupSelection;