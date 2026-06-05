export interface ESIM {
  id: string;
  userId: string;
  orderId: string;
  planId: string;
  provider: 'airalo' | 'celitech' | 'esimgo';
  providerOrderId: string;
  iccid: string;
  activationCode: string;
  smdpAddress: string;
  qrCodeImageUrl: string;
  status: 'pending' | 'active' | 'expired' | 'depleted' | 'error';
  dataUsed: number;
  dataTotal: number;
  expiresAt: string;
  planName: string;
  countries: string[];
  createdAt: string;
  activatedAt?: string;
}
