import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-todo-stats',
  standalone: true,
  template: `
    <div class="stats">
      <span class="stat">Total: {{stats.total}}</span>
      <span class="stat">Completadas: {{stats.completed}}</span>
      <span class="stat">Pendientes: {{stats.pending}}</span>
    </div>
  `,
  styles: [`
    .stats {
      display: flex;
      justify-content: center;
      gap: 20px;
      margin-bottom: 20px;
      padding: 15px;
      background: #f8f9fa;
      border-radius: 8px;
    }

    .stat {
      font-weight: bold;
      color: #2c3e50;
    }

    @media (max-width: 600px) {
      .stats {
        flex-direction: column;
        gap: 10px;
        text-align: center;
      }
    }
  `]
})
export class TodoStatsComponent {
  @Input() stats = { total: 0, completed: 0, pending: 0 };
}