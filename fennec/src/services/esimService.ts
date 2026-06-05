import QRCode from 'qrcode';
import { supabase } from '../lib/supabase';
import type { ESIM } from '../types/esim';

type EsimRow = Record<string, unknown> & {
  plans?: { name: string; countries: string[] };
};

function mapEsim(row: EsimRow): ESIM {
  return {
    id: row.id as string,
    userId: row.user_id as string,
    orderId: (row.order_id as string) || '',
    planId: row.plan_id as string || '',
    provider: row.provider as ESIM['provider'],
    providerOrderId: (row.provider_order_id as string) || '',
    iccid: (row.iccid as string) || '',
    activationCode: (row.activation_code as string) || '',
    smdpAddress: (row.smdp_address as string) || '',
    qrCodeImageUrl: (row.qr_code_url as string) || '',
    status: row.status as ESIM['status'],
    dataUsed: row.data_used_mb as number,
    dataTotal: row.data_total_mb as number,
    expiresAt: (row.expires_at as string) || '',
    planName: row.plans?.name || (row.plan_name as string) || '',
    countries: row.plans?.countries || [],
    createdAt: row.created_at as string,
    activatedAt: (row.activated_at as string) || undefined,
  };
}

export async function getEsims(): Promise<ESIM[]> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  const { data, error } = await supabase
    .from('esims')
    .select('*, plans:plan_id(name, countries)')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });
  if (error) throw error;

  return (data as unknown as EsimRow[]).map(mapEsim);
}

export async function getEsimById(id: string): Promise<ESIM> {
  const { data, error } = await supabase
    .from('esims')
    .select('*, plans:plan_id(name, countries)')
    .eq('id', id)
    .single();
  if (error) throw error;

  return mapEsim(data as unknown as EsimRow);
}

export async function downloadQrCode(esimId: string): Promise<{ qrSvg: string }> {
  const esim = await getEsimById(esimId);

  const content = esim.qrCodeImageUrl || esim.activationCode || esim.iccid || esim.id;
  const qrSvg = await QRCode.toString(content, {
    type: 'svg',
    margin: 1,
    width: 300,
    color: { dark: '#1a1a2e', light: '#ffffff' },
  });

  return { qrSvg };
}
