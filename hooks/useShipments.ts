import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getShipments, getShipment, getShipmentByAwb, cancelShipment } from '@/lib/api/shipping'

export const shipmentKeys = {
  all: ['shipments'] as const,
  detail: (id: string) => ['shipments', id] as const,
}

export function useShipments() {
  return useQuery({
    queryKey: shipmentKeys.all,
    queryFn: getShipments,
  })
}

export function useShipment(id: string) {
  return useQuery({
    queryKey: shipmentKeys.detail(id),
    queryFn: () => getShipment(id),
  })
}

export function useShipmentByAwb(awb: string) {
  return useQuery({
    queryKey: ['shipments', 'awb', awb],
    queryFn: () => getShipmentByAwb(awb),
    enabled: awb.length > 0,
  })
}

export function useCancelShipment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => cancelShipment(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: shipmentKeys.all })
    },
  })
}
