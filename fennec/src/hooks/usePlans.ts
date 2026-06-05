import { useQuery } from '@tanstack/react-query';
import { getPlans, getPlanById, getFeaturedPlans } from '../services/planService';
import type { PlanFilter } from '../types/plan';

export function usePlans(filter?: PlanFilter) {
  return useQuery({
    queryKey: ['plans', filter],
    queryFn: () => getPlans(filter),
  });
}

export function usePlan(id: string | undefined) {
  return useQuery({
    queryKey: ['plan', id],
    queryFn: () => getPlanById(id!),
    enabled: !!id,
  });
}

export function useFeaturedPlans() {
  return useQuery({
    queryKey: ['plans', 'featured'],
    queryFn: getFeaturedPlans,
  });
}
