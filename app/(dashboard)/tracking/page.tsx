import type { Metadata } from 'next'
import { TrackingView } from '@/components/dashboard/tracking/tracking-view'

export const metadata: Metadata = {
  title: 'Tracking — ShipOrbit',
}

interface Props {
  searchParams: Promise<{ awb?: string }>
}

export default async function TrackingPage({ searchParams }: Props) {
  const { awb = '' } = await searchParams
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-primary">Track shipment</h1>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Enter an AWB number to see live status and events.
        </p>
      </div>
      <TrackingView initialAwb={decodeURIComponent(awb)} />
    </div>
  )
}
