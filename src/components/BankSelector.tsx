import React, { useState, useEffect } from 'react';
import { Search, Building, MapPin, ChevronRight, Loader } from 'lucide-react';

interface Bank {
  id: string;
  name: string;
  swiftCode: string;
  country: string;
  countryCode: string;
  branches: Branch[];
  popular?: boolean;
}

interface Branch {
  id: string;
  name: string;
  address: string;
  city: string;
  region?: string;
  phone?: string;
  hours?: string;
  services: string[];
}

interface BankSelectorProps {
  countryCode: string;
  countryName: string;
  onBankSelect: (bank: Bank, branch?: Branch) => void;
  mode: 'bank_transfer' | 'cash_pickup';
  selectedBank?: Bank;
  selectedBranch?: Branch;
}

// Mock bank data - in production, this would come from API
const mockBankData: Record<string, Bank[]> = {
  BD: [
    {
      id: 'dbbl',
      name: 'Dutch-Bangla Bank Limited',
      swiftCode: 'DBBLBDDH',
      country: 'Bangladesh',
      countryCode: 'BD',
      popular: true,
      branches: [
        {
          id: 'dbbl_dhanmondi',
          name: 'Dhanmondi Branch',
          address: '27 Dhanmondi R/A, Dhaka-1205',
          city: 'Dhaka',
          region: 'Dhaka Division',
          phone: '+880-2-9661301',
          hours: '9:00 AM - 4:00 PM',
          services: ['Cash Pickup', 'Account Transfer', 'Mobile Banking']
        },
        {
          id: 'dbbl_gulshan',
          name: 'Gulshan Branch',
          address: 'Plot 67, Gulshan Avenue, Dhaka-1212',
          city: 'Dhaka',
          region: 'Dhaka Division',
          phone: '+880-2-8824180',
          hours: '9:00 AM - 4:00 PM',
          services: ['Cash Pickup', 'Account Transfer']
        },
        {
          id: 'dbbl_chittagong',
          name: 'Chittagong Branch',
          address: 'Agrabad Commercial Area, Chittagong',
          city: 'Chittagong',
          region: 'Chittagong Division',
          phone: '+880-31-710091',
          hours: '9:00 AM - 4:00 PM',
          services: ['Cash Pickup', 'Account Transfer']
        }
      ]
    },
    {
      id: 'brac',
      name: 'BRAC Bank Limited',
      swiftCode: 'BRACBDDH',
      country: 'Bangladesh',
      countryCode: 'BD',
      popular: true,
      branches: [
        {
          id: 'brac_gulshan',
          name: 'Gulshan Branch',
          address: 'Plot 67, Gulshan Avenue, Dhaka',
          city: 'Dhaka',
          region: 'Dhaka Division',
          phone: '+880-2-8824180',
          hours: '9:00 AM - 4:00 PM',
          services: ['Cash Pickup', 'Account Transfer', 'SME Banking']
        },
        {
          id: 'brac_uttara',
          name: 'Uttara Branch',
          address: 'House 2, Road 3, Sector 3, Uttara',
          city: 'Dhaka',
          region: 'Dhaka Division',
          phone: '+880-2-8958019',
          hours: '9:00 AM - 4:00 PM',
          services: ['Cash Pickup', 'Account Transfer']
        }
      ]
    },
    {
      id: 'ebl',
      name: 'Eastern Bank Limited',
      swiftCode: 'EBLDBDDH',
      country: 'Bangladesh',
      countryCode: 'BD',
      branches: [
        {
          id: 'ebl_motijheel',
          name: 'Motijheel Branch',
          address: 'Motijheel Commercial Area, Dhaka',
          city: 'Dhaka',
          region: 'Dhaka Division',
          phone: '+880-2-9563074',
          hours: '9:00 AM - 4:00 PM',
          services: ['Cash Pickup', 'Account Transfer']
        }
      ]
    },
    {
      id: 'city',
      name: 'City Bank Limited',
      swiftCode: 'CIBLBDDH',
      country: 'Bangladesh',
      countryCode: 'BD',
      branches: [
        {
          id: 'city_gulshan',
          name: 'Gulshan Branch',
          address: 'Gulshan Avenue, Dhaka',
          city: 'Dhaka',
          region: 'Dhaka Division',
          phone: '+880-2-8833567',
          hours: '9:00 AM - 4:00 PM',
          services: ['Cash Pickup', 'Account Transfer']
        }
      ]
    },
    {
      id: 'scb',
      name: 'Standard Chartered Bank',
      swiftCode: 'SCBLBDDX',
      country: 'Bangladesh',
      countryCode: 'BD',
      branches: [
        {
          id: 'scb_dhaka',
          name: 'Dhaka Main Branch',
          address: 'Motijheel Commercial Area, Dhaka',
          city: 'Dhaka',
          region: 'Dhaka Division',
          phone: '+880-2-9563074',
          hours: '9:00 AM - 4:00 PM',
          services: ['Account Transfer', 'International Transfer']
        }
      ]
    },
    {
      id: 'hsbc',
      name: 'HSBC Bangladesh',
      swiftCode: 'HBBLBDDH',
      country: 'Bangladesh',
      countryCode: 'BD',
      branches: [
        {
          id: 'hsbc_dhaka',
          name: 'Dhaka Branch',
          address: 'Motijheel Commercial Area, Dhaka',
          city: 'Dhaka',
          region: 'Dhaka Division',
          phone: '+880-2-9563074',
          hours: '9:00 AM - 4:00 PM',
          services: ['Account Transfer', 'International Transfer']
        }
      ]
    }
  ],
  IN: [
    {
      id: 'sbi',
      name: 'State Bank of India',
      swiftCode: 'SBININBB',
      country: 'India',
      countryCode: 'IN',
      popular: true,
      branches: [
        {
          id: 'sbi_cp',
          name: 'Connaught Place Branch',
          address: 'Connaught Place, New Delhi',
          city: 'New Delhi',
          region: 'Delhi',
          phone: '+91-11-23417930',
          hours: '10:00 AM - 4:00 PM',
          services: ['Cash Pickup', 'Account Transfer']
        },
        {
          id: 'sbi_mumbai',
          name: 'Mumbai Main Branch',
          address: 'Fort, Mumbai',
          city: 'Mumbai',
          region: 'Maharashtra',
          phone: '+91-22-22661602',
          hours: '10:00 AM - 4:00 PM',
          services: ['Cash Pickup', 'Account Transfer']
        }
      ]
    },
    {
      id: 'hdfc',
      name: 'HDFC Bank',
      swiftCode: 'HDFCINBB',
      country: 'India',
      countryCode: 'IN',
      popular: true,
      branches: [
        {
          id: 'hdfc_bandra',
          name: 'Bandra Branch',
          address: 'Linking Road, Bandra West, Mumbai',
          city: 'Mumbai',
          region: 'Maharashtra',
          phone: '+91-22-26430101',
          hours: '10:00 AM - 4:00 PM',
          services: ['Cash Pickup', 'Account Transfer']
        }
      ]
    },
    {
      id: 'icici',
      name: 'ICICI Bank',
      swiftCode: 'ICICINBB',
      country: 'India',
      countryCode: 'IN',
      popular: true,
      branches: [
        {
          id: 'icici_delhi',
          name: 'Delhi Main Branch',
          address: 'Connaught Place, New Delhi',
          city: 'New Delhi',
          region: 'Delhi',
          phone: '+91-11-23417930',
          hours: '10:00 AM - 4:00 PM',
          services: ['Cash Pickup', 'Account Transfer']
        }
      ]
    }
  ],
  PK: [
    {
      id: 'hbl',
      name: 'Habib Bank Limited',
      swiftCode: 'HABBPKKA',
      country: 'Pakistan',
      countryCode: 'PK',
      popular: true,
      branches: [
        {
          id: 'hbl_karachi',
          name: 'Karachi Main Branch',
          address: 'I.I. Chundrigar Road, Karachi',
          city: 'Karachi',
          region: 'Sindh',
          phone: '+92-21-32412471',
          hours: '9:00 AM - 5:00 PM',
          services: ['Cash Pickup', 'Account Transfer']
        }
      ]
    },
    {
      id: 'ubl',
      name: 'United Bank Limited',
      swiftCode: 'UNILPKKA',
      country: 'Pakistan',
      countryCode: 'PK',
      branches: [
        {
          id: 'ubl_lahore',
          name: 'Lahore Main Branch',
          address: 'Mall Road, Lahore',
          city: 'Lahore',
          region: 'Punjab',
          phone: '+92-42-36304026',
          hours: '9:00 AM - 5:00 PM',
          services: ['Cash Pickup', 'Account Transfer']
        }
      ]
    }
  ],
  US: [
    {
      id: 'chase',
      name: 'JPMorgan Chase Bank',
      swiftCode: 'CHASUS33',
      country: 'United States',
      countryCode: 'US',
      popular: true,
      branches: [
        {
          id: 'chase_ny',
          name: 'New York Main Branch',
          address: '270 Park Avenue, New York, NY',
          city: 'New York',
          region: 'New York',
          phone: '+1-212-270-6000',
          hours: '9:00 AM - 5:00 PM',
          services: ['Account Transfer', 'Wire Transfer']
        }
      ]
    },
    {
      id: 'boa',
      name: 'Bank of America',
      swiftCode: 'BOFAUS3N',
      country: 'United States',
      countryCode: 'US',
      popular: true,
      branches: [
        {
          id: 'boa_la',
          name: 'Los Angeles Branch',
          address: '333 South Hope Street, Los Angeles, CA',
          city: 'Los Angeles',
          region: 'California',
          phone: '+1-213-228-3000',
          hours: '9:00 AM - 5:00 PM',
          services: ['Account Transfer', 'Wire Transfer']
        }
      ]
    }
  ]
};

const BankSelector: React.FC<BankSelectorProps> = ({
  countryCode,
  countryName,
  onBankSelect,
  mode,
  selectedBank,
  selectedBranch
}) => {
  const [banks, setBanks] = useState<Bank[]>([]);
  const [filteredBanks, setFilteredBanks] = useState<Bank[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [showBranches, setShowBranches] = useState(false);
  const [selectedBankForBranches, setSelectedBankForBranches] = useState<Bank | null>(null);
  const [branchSearchTerm, setBranchSearchTerm] = useState('');

  // Fetch banks for the selected country
  useEffect(() => {
    const fetchBanks = async () => {
      setIsLoading(true);
      try {
        // In production, this would be an API call
        // const response = await fetch(`/api/banks?country=${countryCode}`);
        // const data = await response.json();
        
        // Using mock data for now
        const countryBanks = mockBankData[countryCode] || [];
        setBanks(countryBanks);
        setFilteredBanks(countryBanks);
      } catch (error) {
        console.error('Error fetching banks:', error);
        setBanks([]);
        setFilteredBanks([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBanks();
  }, [countryCode]);

  // Filter banks based on search term
  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredBanks(banks);
    } else {
      const filtered = banks.filter(bank =>
        bank.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bank.swiftCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bank.branches.some(branch => 
          branch.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
          branch.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
      setFilteredBanks(filtered);
    }
  }, [searchTerm, banks]);

  const handleBankSelect = (bank: Bank) => {
    if (mode === 'cash_pickup') {
      setSelectedBankForBranches(bank);
      setShowBranches(true);
    } else {
      onBankSelect(bank);
    }
  };

  const handleBranchSelect = (branch: Branch) => {
    if (selectedBankForBranches) {
      onBankSelect(selectedBankForBranches, branch);
    }
  };

  const getFilteredBranches = () => {
    if (!selectedBankForBranches) return [];
    
    if (!branchSearchTerm.trim()) {
      return selectedBankForBranches.branches;
    }
    
    return selectedBankForBranches.branches.filter(branch =>
      branch.name.toLowerCase().includes(branchSearchTerm.toLowerCase()) ||
      branch.city.toLowerCase().includes(branchSearchTerm.toLowerCase()) ||
      branch.address.toLowerCase().includes(branchSearchTerm.toLowerCase())
    );
  };

  if (showBranches && selectedBankForBranches) {
    const filteredBranches = getFilteredBranches();
    
    return (
      <div className="space-y-4">
        {/* Branch Selection Header */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowBranches(false)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-gray-600 rotate-180" />
          </button>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Select Branch</h3>
            <p className="text-sm text-gray-600">{selectedBankForBranches.name}</p>
          </div>
        </div>

        {/* Branch Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            value={branchSearchTerm}
            onChange={(e) => setBranchSearchTerm(e.target.value)}
            placeholder="Search branches by city or location..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Branches List */}
        <div className="space-y-3">
          {filteredBranches.length === 0 ? (
            <div className="text-center py-8">
              <Building className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No branches found</p>
              <p className="text-sm text-gray-400 mt-1">Try adjusting your search terms</p>
            </div>
          ) : (
            filteredBranches.map((branch) => (
              <button
                key={branch.id}
                onClick={() => handleBranchSelect(branch)}
                className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                  selectedBranch?.id === branch.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300 bg-white'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">{branch.name}</h4>
                    
                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span>{branch.address}</span>
                      </div>
                      
                      {branch.phone && (
                        <div className="flex items-center space-x-2">
                          <Building className="w-4 h-4 text-gray-400" />
                          <span>{branch.phone}</span>
                        </div>
                      )}
                      
                      {branch.hours && (
                        <div className="flex items-center space-x-2">
                          <span className="w-4 h-4 text-center text-gray-400">🕒</span>
                          <span>{branch.hours}</span>
                        </div>
                      )}
                      
                      <div className="flex flex-wrap gap-1 mt-2">
                        {branch.services.map((service, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                          >
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400 mt-1" />
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900">
          Select Bank in {countryName}
        </h3>
        <p className="text-sm text-gray-600">
          {mode === 'cash_pickup' ? 'Choose a bank for cash pickup' : 'Choose recipient bank'}
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search banks by name, SWIFT code, or city..."
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="text-center py-8">
          <Loader className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading banks...</p>
        </div>
      )}

      {/* Banks List */}
      {!isLoading && (
        <div className="space-y-3">
          {filteredBanks.length === 0 ? (
            <div className="text-center py-8">
              <Building className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No banks found</p>
              <p className="text-sm text-gray-400 mt-1">Try adjusting your search terms</p>
            </div>
          ) : (
            <>
              {/* Popular Banks */}
              {filteredBanks.some(bank => bank.popular) && (
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2 px-2">Popular Banks</h4>
                  <div className="space-y-2">
                    {filteredBanks
                      .filter(bank => bank.popular)
                      .map((bank) => (
                        <button
                          key={bank.id}
                          onClick={() => handleBankSelect(bank)}
                          className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                            selectedBank?.id === bank.id
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-blue-300 bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                <Building className="w-5 h-5 text-blue-600" />
                              </div>
                              <div>
                                <div className="flex items-center space-x-2">
                                  <h4 className="font-semibold text-gray-900">{bank.name}</h4>
                                  <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs font-medium rounded-full">
                                    Popular
                                  </span>
                                </div>
                                <p className="text-sm text-gray-600">SWIFT: {bank.swiftCode}</p>
                                <p className="text-xs text-gray-500">{bank.branches.length} branches</p>
                              </div>
                            </div>
                            <ChevronRight className="w-4 h-4 text-gray-400" />
                          </div>
                        </button>
                      ))}
                  </div>
                </div>
              )}

              {/* All Banks */}
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2 px-2">All Banks</h4>
                <div className="space-y-2">
                  {filteredBanks
                    .filter(bank => !bank.popular)
                    .map((bank) => (
                      <button
                        key={bank.id}
                        onClick={() => handleBankSelect(bank)}
                        className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                          selectedBank?.id === bank.id
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-blue-300 bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                              <Building className="w-5 h-5 text-gray-600" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900">{bank.name}</h4>
                              <p className="text-sm text-gray-600">SWIFT: {bank.swiftCode}</p>
                              <p className="text-xs text-gray-500">{bank.branches.length} branches</p>
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-gray-400" />
                        </div>
                      </button>
                    ))}
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default BankSelector;