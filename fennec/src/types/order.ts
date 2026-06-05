export type OrderStatus = 'pending' | 'paid' | 'provisioning' | 'active' | 'failed' | 'refunded';

export interface Order {
  id: string;
  userId: string;
  planId: string;
  planName: string;
  amount: number;
  currency: string;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  esimId?: string;
  createdAt: string;
  activatedAt?: string;
}

export type PaymentMethod = 'card' | 'flouci' | 'ussd' | 'kash';

export type PaymentStatus =
  | 'idle'
  | 'initiating'
  | 'redirecting'
  | 'waiting'
  | 'confirming'
  | 'success'
  | 'failed'
  | 'cancelled'
  | 'refunded';
