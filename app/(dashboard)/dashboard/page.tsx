import type { Metadata } from 'next'
import Link from 'next/link'
import { PackagePlus, Wallet, Package, TrendingUp } from 'lucide-react'
import { getShipments } from '@/lib/api/shipping'
import { getWallet } from '@/lib/api/wallet'
import { mockUser } from '@/lib/mock-data'
import { StatusBadge } from '@/components/shared/status-badge'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Dashboard — ShipOrbit',
}

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function fmtCurrency(n: number) {
  return `₹${n.toLocaleString('en-IN')}`
}

export default async function DashboardPage() {
  const [shipments, wallet] = await Promise.all([getShipments(), getWallet()])

  const delivered = shipments.filter((s) => s.status === 'delivered').length
  const inTransit = shipments.filter((s) => s.status === 'in_transit').length
  const recent = shipments.slice(0, 5)

  const stats = [
    {
      label: 'Total shipments',
      value: shipments.length,
      icon: Package,
      iconClass: 'bg-status-booked/10 text-status-booked',
    },
    {
      label: 'Delivered',
      value: delivered,
      icon: TrendingUp,
      iconClass: 'bg-status-delivered/10 text-status-delivered',
    },
    {
      label: 'In transit',
      value: inTransit,
      icon: PackagePlus,
      iconClass: 'bg-status-transit/10 text-status-transit',
    },
    {
      label: 'Wallet balance',
      value: fmtCurrency(wallet.balance),
      icon: Wallet,
      iconClass: 'bg-primary/10 text-primary',
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-primary">
            {greeting()}, {mockUser.name.split(' ')[0]}
          </h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {new Date().toLocaleDateString('en-IN', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </p>
        </div>
        <Link
          href="/ship"
          className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <PackagePlus size={16} />
          Book a shipment
        </Link>
      </div>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, iconClass }) => (
          <div key={label} className="rounded-xl border bg-card p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">{label}</p>
              <div className={`rounded-lg p-2 ${iconClass}`}>
                <Icon size={16} />
              </div>
            </div>
            <p className="mt-3 font-display text-2xl font-bold text-primary">{value}</p>
          </div>
        ))}
      </div>

      {/* Recent shipments */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-primary">Recent shipments</h2>
          <Link href="/shipments" className="text-sm text-accent hover:underline">
            View all
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="rounded-xl border bg-card p-10 text-center text-sm text-muted-foreground">
            No shipments yet.{' '}
            <Link href="/ship" className="text-accent hover:underline">
              Book your first one.
            </Link>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border bg-card">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/40">
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">AWB</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                      Courier
                    </th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                      Destination
                    </th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                      Status
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                      Charge
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-muted-foreground">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {recent.map((s) => (
                    <tr key={s.id} className="hover:bg-muted/20">
                      <td className="px-4 py-3 font-mono text-xs">{s.awb}</td>
                      <td className="px-4 py-3">{s.courier.name}</td>
                      <td className="px-4 py-3">{s.destination.city}</td>
                      <td className="px-4 py-3">
                        <StatusBadge status={s.status} />
                      </td>
                      <td className="px-4 py-3 text-right">{fmtCurrency(s.charge)}</td>
                      <td className="px-4 py-3 text-right text-muted-foreground">
                        {fmtDate(s.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
