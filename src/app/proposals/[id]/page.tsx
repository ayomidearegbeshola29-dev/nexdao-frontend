'use client'

import { useQuery } from '@tanstack/react-query'
import { getProposal } from '@/lib/api'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge, type BadgeVariant } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Loader2, ThumbsUp, ThumbsDown } from 'lucide-react'
import Link from 'next/link'
import { use } from 'react'

export default function ProposalDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  const { data: proposal, isLoading } = useQuery({
    queryKey: ['proposal', id],
    queryFn: () => getProposal(id),
  })

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (!proposal) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground">Proposal not found</p>
            <Link href="/proposals">
              <Button variant="outline" className="mt-4">
                Back to proposals
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  const total = Number(proposal.votesFor) + Number(proposal.votesAgainst)
  const forPct = total > 0 ? (Number(proposal.votesFor) / total) * 100 : 0
  const againstPct = total > 0 ? (Number(proposal.votesAgainst) / total) * 100 : 0
  const quorumPct = Math.min((total / Number(proposal.quorum)) * 100, 100)

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/proposals"
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to proposals
      </Link>

      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <CardTitle className="text-2xl">{proposal.title}</CardTitle>
              <CardDescription>
                Proposed by{' '}
                <span className="font-mono text-foreground">
                  {proposal.proposer.slice(0, 8)}...
                </span>
              </CardDescription>
            </div>
            <Badge variant={proposal.status as BadgeVariant}>
              {proposal.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-sm font-medium mb-2">Description</h3>
            <p className="text-sm text-muted-foreground">{proposal.description}</p>
          </div>

          <div>
            <h3 className="text-sm font-medium mb-3">Voting</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-green-400">{Number(proposal.votesFor)} for ({forPct.toFixed(1)}%)</span>
                <span className="text-red-400">{Number(proposal.votesAgainst)} against ({againstPct.toFixed(1)}%)</span>
              </div>
              <div className="h-3 bg-secondary rounded-full overflow-hidden flex">
                <div className="bg-green-500 h-full transition-all" style={{ width: `${forPct}%` }} />
                <div className="bg-red-500 h-full transition-all" style={{ width: `${againstPct}%` }} />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Quorum: {quorumPct.toFixed(0)}%</span>
                <span>Total votes: {total}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button className="flex-1" onClick={() => alert('Connect your Freighter wallet to vote. Backend integration coming soon.')}>
              <ThumbsUp className="h-4 w-4 mr-2" />
              Vote For
            </Button>
            <Button variant="outline" className="flex-1" onClick={() => alert('Connect your Freighter wallet to vote. Backend integration coming soon.')}>
              <ThumbsDown className="h-4 w-4 mr-2" />
              Vote Against
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Created</span>
              <p>{new Date(proposal.createdAt).toLocaleDateString()}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Deadline</span>
              <p>{new Date(proposal.deadline).toLocaleDateString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
