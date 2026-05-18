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

export interface DaoStats {
  totalProposals: number
  activeProposals: number
  totalMembers: number
  totalTreasuryValue: string
  quorumPercentage: number
}
