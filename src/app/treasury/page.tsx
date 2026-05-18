'use client'

import { useQuery } from '@tanstack/react-query'
import { getTreasuryBalances } from '@/lib/api'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Loader2, Wallet, Plus } from 'lucide-react'

export default function TreasuryPage() {
  const { data: balances, isLoading } = useQuery({
    queryKey: ['treasury'],
    queryFn: getTreasuryBalances,
  })

  const totalValue = balances?.reduce((sum, b) => sum + Number(b.usdValue), 0) ?? 0

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Treasury</h1>
          <p className="text-muted-foreground mt-1">
            DAO treasury balances and management
          </p>
        </div>
        <Link href="/proposals/create">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Spend Proposal
          </Button>
        </Link>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Total Treasury Value
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">
            ${totalValue.toLocaleString()}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {balances && balances.length > 0 ? (
          balances.map((b) => (
            <Card key={b.asset}>
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">
                  {b.asset}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xl font-mono">{b.balance}</div>
                <div className="text-xs text-muted-foreground mt-1">
                  ≈ ${Number(b.usdValue).toLocaleString()}
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card className="col-span-full">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Wallet className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No assets found</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
