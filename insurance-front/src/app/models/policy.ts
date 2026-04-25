export type PolicyStatus = 'active' | 'expired' | 'pending' | 'cancelled';

export interface Policy {
  id: string;
  policyNumber: string;
  holderName: string;
  type: string;
  status: PolicyStatus;
  startDate: string;
  endDate: string;
  premium: number;
}
