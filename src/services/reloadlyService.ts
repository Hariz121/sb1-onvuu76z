interface ReloadlyAuthResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}

interface ReloadlyOperator {
  id: number;
  name: string;
  country: {
    isoName: string;
    name: string;
  };
  fx: {
    rate: number;
    currencyCode: string;
  };
  logoUrls: string[];
  fixedAmounts: number[];
  fixedAmountsDescriptions: {
    [key: string]: string;
  };
  localFixedAmounts: number[];
  localFixedAmountsDescriptions: {
    [key: string]: string;
  };
  suggestedAmounts: number[];
  suggestedAmountsMap: {
    [key: string]: number;
  };
  minAmount: number;
  maxAmount: number;
  localMinAmount: number;
  localMaxAmount: number;
  mostPopularAmount: number;
  mostPopularLocalAmount: number;
  denominationType: string;
  senderCurrencyCode: string;
  senderCurrencySymbol: string;
  destinationCurrencyCode: string;
  destinationCurrencySymbol: string;
  commission: number;
  internationalDiscount: number;
  localDiscount: number;
  promotions: any[];
}

interface ReloadlyTopupRequest {
  operatorId: number;
  amount: number;
  useLocalAmount: boolean;
  customIdentifier: string;
  recipientEmail?: string;
  recipientPhone: {
    countryCode: string;
    number: string;
  };
  senderPhone: {
    countryCode: string;
    number: string;
  };
}

interface ReloadlyTopupResponse {
  transactionId: number;
  operatorTransactionId: string;
  customIdentifier: string;
  recipientPhone: string;
  recipientEmail: string;
  senderPhone: string;
  countryCode: string;
  operatorId: number;
  operatorName: string;
  discount: number;
  discountCurrencyCode: string;
  requestedAmount: number;
  requestedAmountCurrencyCode: string;
  deliveredAmount: number;
  deliveredAmountCurrencyCode: string;
  transactionDate: string;
  balanceInfo: {
    oldBalance: number;
    newBalance: number;
    currencyCode: string;
    currencyName: string;
    updatedAt: string;
  };
  status: string;
}

class ReloadlyService {
  private baseUrl = 'https://topups.reloadly.com';
  private authUrl = 'https://auth.reloadly.com';
  private accessToken: string | null = null;
  private tokenExpiry: number = 0;

  // Note: In production, these should come from environment variables
  private clientId = import.meta.env.VITE_RELOADLY_CLIENT_ID || 'YOUR_CLIENT_ID';
  private clientSecret = import.meta.env.VITE_RELOADLY_CLIENT_SECRET || 'YOUR_CLIENT_SECRET';

  private async authenticate(): Promise<string> {
    // Check if we have a valid token
    if (this.accessToken && Date.now() < this.tokenExpiry) {
      return this.accessToken;
    }

    try {
      const response = await fetch(`${this.authUrl}/oauth/token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          client_id: this.clientId,
          client_secret: this.clientSecret,
          grant_type: 'client_credentials',
          audience: 'https://topups.reloadly.com'
        })
      });

      if (!response.ok) {
        throw new Error(`Authentication failed: ${response.statusText}`);
      }

      const data: ReloadlyAuthResponse = await response.json();
      this.accessToken = data.access_token;
      this.tokenExpiry = Date.now() + (data.expires_in * 1000) - 60000; // Refresh 1 minute early

      return this.accessToken;
    } catch (error) {
      console.error('Reloadly authentication error:', error);
      throw new Error('Failed to authenticate with Reloadly');
    }
  }

  private async makeAuthenticatedRequest(endpoint: string, options: RequestInit = {}): Promise<Response> {
    const token = await this.authenticate();
    
    return fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
  }

  // Get operators by country
  async getOperatorsByCountry(countryCode: string): Promise<ReloadlyOperator[]> {
    try {
      const response = await this.makeAuthenticatedRequest(
        `/operators/countries/${countryCode}?includeData=true&includePin=true`
      );

      if (!response.ok) {
        throw new Error(`Failed to fetch operators: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching operators:', error);
      throw error;
    }
  }

  // Get operator by ID
  async getOperatorById(operatorId: number): Promise<ReloadlyOperator> {
    try {
      const response = await this.makeAuthenticatedRequest(`/operators/${operatorId}`);

      if (!response.ok) {
        throw new Error(`Failed to fetch operator: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching operator:', error);
      throw error;
    }
  }

  // Auto-detect operator by phone number
  async detectOperator(phoneNumber: string, countryCode: string): Promise<ReloadlyOperator[]> {
    try {
      const response = await this.makeAuthenticatedRequest(
        `/operators/auto-detect/phone/${phoneNumber}/countries/${countryCode}`
      );

      if (!response.ok) {
        throw new Error(`Failed to detect operator: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error detecting operator:', error);
      throw error;
    }
  }

  // Send top-up
  async sendTopup(topupData: ReloadlyTopupRequest): Promise<ReloadlyTopupResponse> {
    try {
      const response = await this.makeAuthenticatedRequest('/topups', {
        method: 'POST',
        body: JSON.stringify(topupData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`Top-up failed: ${errorData.message || response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error sending top-up:', error);
      throw error;
    }
  }

  // Get transaction status
  async getTransactionStatus(transactionId: number): Promise<ReloadlyTopupResponse> {
    try {
      const response = await this.makeAuthenticatedRequest(`/topups/transactions/${transactionId}`);

      if (!response.ok) {
        throw new Error(`Failed to fetch transaction: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching transaction:', error);
      throw error;
    }
  }

  // Get account balance
  async getAccountBalance(): Promise<{ balance: number; currencyCode: string; currencyName: string; updatedAt: string }> {
    try {
      const response = await this.makeAuthenticatedRequest('/accounts/balance');

      if (!response.ok) {
        throw new Error(`Failed to fetch balance: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching balance:', error);
      throw error;
    }
  }

  // Get countries with operators
  async getCountries(): Promise<Array<{ isoName: string; name: string; callingCodes: string[]; flag: string }>> {
    try {
      const response = await this.makeAuthenticatedRequest('/countries');

      if (!response.ok) {
        throw new Error(`Failed to fetch countries: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching countries:', error);
      throw error;
    }
  }

  // Calculate fees and exchange rates
  calculateTopupCost(operator: ReloadlyOperator, amount: number, useLocalAmount: boolean = false): {
    sendAmount: number;
    receiveAmount: number;
    fee: number;
    exchangeRate: number;
    total: number;
  } {
    const exchangeRate = operator.fx.rate;
    const commission = operator.commission || 0;
    
    let sendAmount: number;
    let receiveAmount: number;
    let fee: number;

    if (useLocalAmount) {
      // User specifies local amount, calculate USD
      receiveAmount = amount;
      sendAmount = amount / exchangeRate;
      fee = sendAmount * (commission / 100);
    } else {
      // User specifies USD amount
      sendAmount = amount;
      receiveAmount = amount * exchangeRate;
      fee = amount * (commission / 100);
    }

    return {
      sendAmount: parseFloat(sendAmount.toFixed(2)),
      receiveAmount: parseFloat(receiveAmount.toFixed(2)),
      fee: parseFloat(fee.toFixed(2)),
      exchangeRate: parseFloat(exchangeRate.toFixed(4)),
      total: parseFloat((sendAmount + fee).toFixed(2))
    };
  }
}

export const reloadlyService = new ReloadlyService();
export type { ReloadlyOperator, ReloadlyTopupRequest, ReloadlyTopupResponse };