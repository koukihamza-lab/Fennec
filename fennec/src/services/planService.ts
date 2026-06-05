import { supabase } from '../lib/supabase';
import type { Plan, PlanFilter } from '../types/plan';
import type { PaginatedResponse } from '../types/api';

function mapPlan(row: Record<string, unknown>): Plan {
  return {
    id: row.id as string,
    name: row.name as string,
    region: row.region as string,
    countries: row.countries as string[],
    countryCount: row.country_count as number,
    dataAmount: row.data_amount as number,
    dataUnit: row.data_unit as Plan['dataUnit'],
    duration: row.duration as number,
    durationUnit: row.duration_unit as Plan['durationUnit'],
    speed: row.speed as Plan['speed'],
    type: row.type as Plan['type'],
    priceTND: row.price_tnd as number,
    priceUSD: row.price_usd as number,
    priceEUR: row.price_eur as number,
    currency: row.currency as Plan['currency'],
    badge: row.badge as Plan['badge'],
    featured: row.featured as boolean,
    sortOrder: row.sort_order as number,
    description: row.description as string,
    status: row.status as Plan['status'],
  };
}

function mapPlans(rows: Record<string, unknown>[]): Plan[] {
  return rows.map(mapPlan);
}

export async function getPlans(filter?: PlanFilter): Promise<PaginatedResponse<Plan>> {
  let query = supabase.from('plans').select('*', { count: 'exact' });

  if (filter?.region) {
    query = query.eq('region', filter.region);
  }
  if (filter?.type) {
    query = query.eq('type', filter.type);
  }
  if (filter?.speed) {
    query = query.eq('speed', filter.speed);
  }
  if (filter?.minData !== undefined) {
    query = query.gte('data_amount', filter.minData);
  }
  if (filter?.maxData !== undefined) {
    query = query.lte('data_amount', filter.maxData);
  }
  if (filter?.minPrice !== undefined) {
    query = query.gte('price_tnd', filter.minPrice);
  }
  if (filter?.maxPrice !== undefined) {
    query = query.lte('price_tnd', filter.maxPrice);
  }

  query = query.order('sort_order', { ascending: true });

  const { data, error, count } = await query;
  if (error) throw error;

  const plans = mapPlans(data as unknown as Record<string, unknown>[]);

  return {
    data: plans,
    total: count ?? plans.length,
    page: 1,
    limit: plans.length,
    totalPages: 1,
  };
}

export async function getPlanById(id: string): Promise<{ data: Plan }> {
  const { data, error } = await supabase
    .from('plans')
    .select('*')
    .eq('id', id)
    .single();
  if (error) throw error;
  return { data: mapPlan(data as unknown as Record<string, unknown>) };
}

export async function getFeaturedPlans(): Promise<{ data: Plan[] }> {
  const { data, error } = await supabase
    .from('plans')
    .select('*')
    .eq('featured', true)
    .eq('status', 'active')
    .order('sort_order', { ascending: true });
  if (error) throw error;

  return { data: mapPlans(data as unknown as Record<string, unknown>[]) };
}
