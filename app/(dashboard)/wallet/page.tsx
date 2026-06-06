import type { Metadata } from 'next'
import { getWallet } from '@/lib/api/wallet'
import { ArrowDownLeft, ArrowUpRight, Wallet } from 'lucide-react'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Wallet — ShipOrbit',
}

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function fmtTime(iso: string) {
  return new Date(iso).toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
}

export default async function WalletPage() {
  const wallet = await getWallet()

  const credits = wallet.transactions.filter((t) => t.type === 'credit')
  const debits = wallet.transactions.filter((t) => t.type === 'debit')
  const totalCredited = credits.reduce((s, t) => s + t.amount, 0)
  const totalDebited = debits.reduce((s, t) => s + t.amount, 0)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-primary">Wallet</h1>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Your prepaid balance and transaction history.
        </p>
      </div>

      {/* Balance + summary cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        {/* Main balance */}
        <div className="col-span-full rounded-xl border bg-primary p-6 sm:col-span-1">
          <div className="flex items-center gap-2 text-primary-foreground/70">
            <Wallet size={16} />
            <span className="text-sm font-medium">Available balance</span>
          </div>
          <p className="mt-3 font-display text-4xl font-bold text-primary-foreground">
            ₹{wallet.balance.toLocaleString('en-IN')}
          </p>
          <p className="mt-1 text-xs text-primary-foreground/60">{wallet.currency}</p>
        </div>

        {/* Total credited */}
        <div className="rounded-xl border bg-card p-5">
          <div className="flex items-center gap-2 text-status-delivered">
            <ArrowDownLeft size={16} />
            <span className="text-sm font-medium text-muted-foreground">Total credited</span>
          </div>
          <p className="mt-3 font-display text-2xl font-bold text-primary">
            ₹{totalCredited.toLocaleString('en-IN')}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {credits.length} transaction{credits.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Total debited */}
        <div className="rounded-xl border bg-card p-5">
          <div className="flex items-center gap-2 text-status-rto">
            <ArrowUpRight size={16} />
            <span className="text-sm font-medium text-muted-foreground">Total debited</span>
          </div>
          <p className="mt-3 font-display text-2xl font-bold text-primary">
            ₹{totalDebited.toLocaleString('en-IN')}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {debits.length} transaction{debits.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {/* Transaction history */}
      <div>
        <h2 className="mb-4 font-display text-lg font-semibold text-primary">
          Transaction history
        </h2>

        {wallet.transactions.length === 0 ? (
          <div className="rounded-xl border bg-card p-10 text-center text-sm text-muted-foreground">
            No transactions yet.
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border bg-card">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/40">
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">Date</th>
                    <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                      Description
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                      Amount
                    </th>
                    <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                      Balance
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {[...wallet.transactions].reverse().map((tx) => (
                    <tr key={tx.id} className="hover:bg-muted/20">
                      <td className="px-4 py-3">
                        <p className="text-sm">{fmtDate(tx.createdAt)}</p>
                        <p className="text-xs text-muted-foreground">{fmtTime(tx.createdAt)}</p>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">{tx.description}</td>
                      <td className="px-4 py-3 text-right">
                        <span
                          className={`font-medium ${
                            tx.type === 'credit' ? 'text-status-delivered' : 'text-status-rto'
                          }`}
                        >
                          {tx.type === 'credit' ? '+' : '−'}₹{tx.amount.toLocaleString('en-IN')}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right text-muted-foreground">
                        ₹{tx.balance.toLocaleString('en-IN')}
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
