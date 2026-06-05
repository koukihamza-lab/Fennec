import { useMutation, useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import { getEsims, getEsimById, downloadQrCode } from '../services/esimService';

export function useEsims() {
  return useQuery({
    queryKey: ['esims'],
    queryFn: getEsims,
  });
}

export function useEsim(id: string | undefined) {
  return useQuery({
    queryKey: ['esim', id],
    queryFn: () => getEsimById(id!),
    enabled: !!id,
  });
}

export function useDownloadQr() {
  return useMutation({
    mutationFn: downloadQrCode,
    onSuccess: () => {
      toast.success('QR code ready');
    },
    onError: () => {
      toast.error('Failed to generate QR code');
    },
  });
}
