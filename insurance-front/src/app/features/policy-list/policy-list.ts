import { Component, inject, computed } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { PolicyService } from '../../services/policy-service';
import { PolicyStatus } from '../../models/policy';

@Component({
  selector: 'app-policy-list',
  standalone: true,
  imports: [CurrencyPipe, DatePipe],
  template: `
    <section class="policy-list">
      <h2>Contrats d'assurance</h2>
      <p class="policy-count">{{ policies().length }} contrat(s) trouvé(s)</p>

      <table>
        <thead>
          <tr>
            <th>N° Contrat</th>
            <th>Assuré</th>
            <th>Type</th>
            <th>Statut</th>
            <th>Début</th>
            <th>Fin</th>
            <th>Prime annuelle</th>
          </tr>
        </thead>
        <tbody>
          @for (policy of policies(); track policy.id) {
            <tr>
              <td>{{ policy.policyNumber }}</td>
              <td>{{ policy.holderName }}</td>
              <td>{{ policy.type }}</td>
              <td>
                <span [class]="'badge badge--' + policy.status">
                  {{ statusLabel(policy.status) }}
                </span>
              </td>
              <td>{{ policy.startDate | date:'dd/MM/yyyy' }}</td>
              <td>{{ policy.endDate | date:'dd/MM/yyyy' }}</td>
              <td>{{ policy.premium | currency:'EUR':'symbol':'1.0-0' }}</td>
            </tr>
          }
        </tbody>
      </table>
    </section>
  `,
  styles: [`
    .policy-list { font-family: sans-serif; padding: 1rem; }
    .policy-count { color: #666; margin-bottom: 1rem; }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 0.75rem 1rem; text-align: left; border-bottom: 1px solid #e0e0e0; }
    th { background: #f5f5f5; font-weight: 600; }
    tr:hover { background: #fafafa; }

    .badge { padding: 0.25rem 0.6rem; border-radius: 12px; font-size: 0.8rem; font-weight: 500; }
    .badge--active    { background: #e6f4ea; color: #2e7d32; }
    .badge--pending   { background: #fff8e1; color: #f57f17; }
    .badge--expired   { background: #f3f3f3; color: #757575; }
    .badge--cancelled { background: #fce4ec; color: #c62828; }
  `],
})
export class PolicyListComponent {
  private readonly policyService = inject(PolicyService);

  readonly policies = this.policyService.policies;

  statusLabel(status: PolicyStatus): string {
    const labels: Record<PolicyStatus, string> = {
      active: 'Actif',
      pending: 'En attente',
      expired: 'Expiré',
      cancelled: 'Résilié',
    };
    return labels[status];
  }
}