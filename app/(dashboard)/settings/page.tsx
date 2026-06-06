import type { Metadata } from 'next'
import { SettingsForm } from '@/components/dashboard/settings/settings-form'

export const metadata: Metadata = {
  title: 'Settings — ShipOrbit',
}

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-primary">Settings</h1>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Manage your store details and pickup address.
        </p>
      </div>
      <SettingsForm />
    </div>
  )
}
