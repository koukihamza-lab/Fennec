import { supabase } from '../lib/supabase';
import type { Order, PaymentMethod, PaymentStatus } from '../types/order';

function mapOrder(row: Record<string, unknown>): Order {
  return {
    id: row.id as string,
    userId: row.user_id as string,
    planId: row.plan_id as string,
    planName: row.plan_name as string,
    amount: row.amount as number,
    currency: row.currency as string,
    paymentMethod: row.payment_method as PaymentMethod,
    status: (row.order_status as Order['status']) || 'pending',
    esimId: (row.esim_id as string) || undefined,
    createdAt: row.created_at as string,
    activatedAt: (row.activated_at as string) || undefined,
  };
}

export async function getOrders(): Promise<Order[]> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });
  if (error) throw error;

  return (data as unknown as Record<string, unknown>[]).map(mapOrder);
}

export async function createOrder(params: {
  planId: string;
  planName: string;
  amount: number;
  currency: string;
  paymentMethod: PaymentMethod;
  email: string;
  firstName: string;
  lastName: string;
}): Promise<Order> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  const { data, error } = await supabase
    .from('orders')
    .insert({
      user_id: user.id,
      plan_id: params.planId,
      plan_name: params.planName,
      amount: params.amount,
      currency: params.currency,
      payment_method: params.paymentMethod,
      order_status: 'pending',
    })
    .select()
    .single();
  if (error) throw error;

  return mapOrder(data as unknown as Record<string, unknown>);
}

export async function simulatePayment(
  _method: PaymentMethod,
): Promise<{ status: PaymentStatus; redirectUrl?: string }> {
  if (_method === 'flouci') {
    return { status: 'redirecting', redirectUrl: 'https://flouci.tn/pay/fennec' };
  }
  if (_method === 'ussd') {
    return { status: 'waiting' };
  }
  return { status: 'success' };
}
