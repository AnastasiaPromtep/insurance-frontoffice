import { Injectable, signal } from '@angular/core';
import { Policy } from '../models/policy';

@Injectable({ providedIn: 'root' })
export class PolicyService {
  private readonly _policies = signal<Policy[]>([
    {
      id: '1',
      policyNumber: 'POL-2024-001',
      holderName: 'Alice Martin',
      type: 'Auto',
      status: 'active',
      startDate: '2024-01-15',
      endDate: '2025-01-15',
      premium: 620,
    },
    {
      id: '2',
      policyNumber: 'POL-2024-002',
      holderName: 'Bruno Lefèvre',
      type: 'Habitation',
      status: 'pending',
      startDate: '2024-03-01',
      endDate: '2025-03-01',
      premium: 380,
    },
    {
      id: '3',
      policyNumber: 'POL-2023-047',
      holderName: 'Claire Dupont',
      type: 'Santé',
      status: 'expired',
      startDate: '2023-06-01',
      endDate: '2024-06-01',
      premium: 1200,
    },
    {
      id: '4',
      policyNumber: 'POL-2024-003',
      holderName: 'David Chen',
      type: 'Vie',
      status: 'cancelled',
      startDate: '2024-02-10',
      endDate: '2034-02-10',
      premium: 850,
    },
  ]);

  readonly policies = this._policies.asReadonly();
}