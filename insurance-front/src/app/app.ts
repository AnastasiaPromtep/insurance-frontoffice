import { Component } from '@angular/core';
import { PolicyListComponent } from './features/policy-list/policy-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PolicyListComponent],
  template: `
    <main>
      <header class="app-header">
        <h1>🛡️ Gestion des contrats</h1>
      </header>
      <app-policy-list />
    </main>
  `,
  styles: [`
    .app-header {
      background: #1a237e;
      color: white;
      padding: 1rem 2rem;
    }
    .app-header h1 {
      margin: 0;
      font-size: 1.4rem;
      font-family: sans-serif;
    }
    main {
      min-height: 100vh;
      background: #fafafa;
    }
  `]
})
export class AppComponent {}