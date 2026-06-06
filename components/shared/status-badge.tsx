import type { ShipmentStatus } from '@/types'

const config: Record<ShipmentStatus, { label: string; className: string }> = {
  booked: {
    label: 'Booked',
    className: 'bg-status-booked/10 text-status-booked',
  },
  in_transit: {
    label: 'In Transit',
    className: 'bg-status-transit/10 text-status-transit',
  },
  delivered: {
    label: 'Delivered',
    className: 'bg-status-delivered/10 text-status-delivered',
  },
  rto: {
    label: 'RTO',
    className: 'bg-status-rto/10 text-status-rto',
  },
  cancelled: {
    label: 'Cancelled',
    className: 'bg-status-cancelled/10 text-status-cancelled',
  },
}

export function StatusBadge({ status }: { status: ShipmentStatus }) {
  const { label, className } = config[status]
  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${className}`}>
      {label}
    </span>
  )
}
