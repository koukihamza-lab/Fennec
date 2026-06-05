export interface Plan {
  id: string;
  name: string;
  region: string;
  countries: string[];
  countryCount: number;
  dataAmount: number;
  dataUnit: 'GB' | 'MB';
  duration: number;
  durationUnit: 'days' | 'months';
  speed: '4G' | '5G';
  type: 'data' | 'data+calls' | 'data+calls+sms';
  priceTND: number;
  priceUSD: number;
  priceEUR: number;
  currency: 'TND' | 'USD' | 'EUR';
  badge?: 'hot' | 'popular' | 'new';
  featured: boolean;
  sortOrder: number;
  description: string;
  status: 'active' | 'inactive';
}

export interface PlanFilter {
  region?: string;
  minData?: number;
  maxData?: number;
  minDuration?: number;
  maxDuration?: number;
  type?: string;
  speed?: string;
  minPrice?: number;
  maxPrice?: number;
}
