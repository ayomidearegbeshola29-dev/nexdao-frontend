const BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001'

export interface Proposal {
  id: string
  title: string
  description: string
  proposer: string
  status: 'active' | 'passed' | 'rejected' | 'executed'
  votesFor: string
  votesAgainst: string
  quorum: string
  deadline: string
  createdAt: string
}

export interface Vote {
  proposalId: string
  voter: string
  support: boolean
  weight: string
  timestamp: string
}

export interface TreasuryBalance {
  asset: string
  balance: string
  usdValue: string
}

export interface Member {
  address: string
  votingPower: string
  proposalsCreated: number
  votesCast: number
  joinedAt: string
}

export async function getProposals(): Promise<Proposal[]> {
  const res = await fetch(`${BASE}/api/proposals`)
  if (!res.ok) throw new Error('Failed to fetch proposals')
  return res.json()
}

export async function getProposal(id: string): Promise<Proposal> {
  const res = await fetch(`${BASE}/api/proposals/${id}`)
  if (!res.ok) throw new Error('Failed to fetch proposal')
  return res.json()
}

export async function castVote(
  proposalId: string,
  support: boolean,
  signedXdr: string,
) {
  const res = await fetch(`${BASE}/api/proposals/${proposalId}/vote`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ support, signedXdr }),
  })
  if (!res.ok) throw new Error('Vote failed')
  return res.json()
}

export async function getTreasuryBalances(): Promise<TreasuryBalance[]> {
  const res = await fetch(`${BASE}/api/treasury/balances`)
  if (!res.ok) throw new Error('Failed to fetch treasury balances')
  return res.json()
}

export async function getMembers(): Promise<Member[]> {
  const res = await fetch(`${BASE}/api/members`)
  if (!res.ok) throw new Error('Failed to fetch members')
  return res.json()
}
