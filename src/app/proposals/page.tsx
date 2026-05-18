'use client'

import { useQuery } from '@tanstack/react-query'
import { getProposals, type Proposal } from '@/lib/api'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge, type BadgeVariant } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { FileText, Loader2 } from 'lucide-react'
import Link from 'next/link'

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
          <p className="text-sm text-muted-foreground line-clamp-2">
            {proposal.description}
          </p>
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

export default function ProposalsPage() {
  const { data: proposals, isLoading } = useQuery({
    queryKey: ['proposals'],
    queryFn: getProposals,
  })

  const active = proposals?.filter((p) => p.status === 'active') ?? []
  const passed = proposals?.filter((p) => p.status === 'passed') ?? []
  const rejected = proposals?.filter((p) => p.status === 'rejected') ?? []

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Proposals</h1>
          <p className="text-muted-foreground mt-1">
            Browse and vote on DAO proposals
          </p>
        </div>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList>
          <TabsTrigger value="all">All ({proposals?.length ?? 0})</TabsTrigger>
          <TabsTrigger value="active">Active ({active.length})</TabsTrigger>
          <TabsTrigger value="passed">Passed ({passed.length})</TabsTrigger>
          <TabsTrigger value="rejected">Rejected ({rejected.length})</TabsTrigger>
        </TabsList>
        {['all', 'active', 'passed', 'rejected'].map((tab) => (
          <TabsContent key={tab} value={tab} className="space-y-4 mt-4">
            {proposals && proposals.length > 0 ? (
              (tab === 'all'
                ? proposals
                : proposals.filter((p) => p.status === tab)
              ).map((p) => <ProposalCard key={p.id} proposal={p} />)
            ) : (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <FileText className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No proposals found</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
