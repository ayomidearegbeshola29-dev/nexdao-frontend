'use client'

import { useQuery } from '@tanstack/react-query'
import { getProposals, getTreasuryBalances, type Proposal, type TreasuryBalance } from '@/lib/api'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge, type BadgeVariant } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Wrench, FileText, Wallet, Users, ArrowRight } from 'lucide-react'
import Link from 'next/link'

function StatCard({ title, value, icon }: { title: string; value: string; icon: React.ReactNode }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
      </CardContent>
    </Card>
  )
}

function ProposalCard({ proposal }: { proposal: Proposal }) {
  const total = Number(proposal.votesFor) + Number(proposal.votesAgainst)
  const forPct = total > 0 ? (Number(proposal.votesFor) / total) * 100 : 0
  const quorumPct = Math.min((total / Number(proposal.quorum)) * 100, 100)

  return (
    <Link href={`/proposals/${proposal.id}`}>
      <Card className="hover:border-primary/50 transition-colors cursor-pointer">
        <CardHeader>
          <div className="flex items-start justify-between">
            <CardTitle className="text-base">{proposal.title}</CardTitle>
            <Badge variant={proposal.status as BadgeVariant}>
              {proposal.status}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2">{proposal.description}</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{Number(proposal.votesFor)} for</span>
              <span>Quorum {quorumPct.toFixed(0)}%</span>
              <span>{Number(proposal.votesAgainst)} against</span>
            </div>
            <Progress value={forPct} className="h-2" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span className="font-mono">{proposal.proposer.slice(0, 6)}...</span>
              <span>Deadline: {new Date(proposal.deadline).toLocaleDateString()}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

export default function DashboardPage() {
  const { data: proposals } = useQuery({
    queryKey: ['proposals'],
    queryFn: getProposals,
  })

  const { data: balances } = useQuery({
    queryKey: ['treasury'],
    queryFn: getTreasuryBalances,
  })

  const activeProposals = proposals?.filter((p) => p.status === 'active') ?? []
  const totalTreasury = balances?.reduce((sum, b) => sum + Number(b.usdValue), 0) ?? 0

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            NexDAO governance overview
          </p>
        </div>
        <Link href="/proposals/create">
          <Button>
            <FileText className="h-4 w-4 mr-2" />
            Create Proposal
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Active Proposals"
          value={String(activeProposals.length)}
          icon={<FileText className="h-4 w-4 text-muted-foreground" />}
        />
        <StatCard
          title="Total Proposals"
          value={String(proposals?.length ?? 0)}
          icon={<Wrench className="h-4 w-4 text-muted-foreground" />}
        />
        <StatCard
          title="Treasury Value"
          value={`$${totalTreasury.toLocaleString()}`}
          icon={<Wallet className="h-4 w-4 text-muted-foreground" />}
        />
        <StatCard
          title="Members"
          value="0"
          icon={<Users className="h-4 w-4 text-muted-foreground" />}
        />
      </div>

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Active Proposals</h2>
        <Link
          href="/proposals"
          className="text-sm text-primary hover:underline flex items-center gap-1"
        >
          View all <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {activeProposals.length > 0 ? (
          activeProposals.map((p) => <ProposalCard key={p.id} proposal={p} />)
        ) : (
          <Card className="col-span-full">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <FileText className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No active proposals</p>
              <Link href="/proposals/create">
                <Button variant="outline" className="mt-4">
                  Create the first proposal
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
