import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { getOrders, createOrder } from '../services/orderService';
import { useCartStore } from '../stores/cartStore';

export function useOrders() {
  return useQuery({
    queryKey: ['orders'],
    queryFn: getOrders,
  });
}

export function useCreateOrder() {
  const queryClient = useQueryClient();
  const clearCart = useCartStore((s) => s.clearCart);

  return useMutation({
    mutationFn: createOrder,
    onSuccess: () => {
      clearCart();
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['esims'] });
      toast.success('Order placed! Check your email for eSIM details.');
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Order failed');
    },
  });
}
