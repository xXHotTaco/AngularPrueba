import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-todo-actions',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="actions" *ngIf="totalTodos > 0">
      <button 
        (click)="onClearCompleted()"
        [disabled]="completedCount === 0"
        class="clear-btn"
      >
        Limpiar completadas ({{completedCount}})
      </button>
      <button 
        (click)="onClearAll()"
        class="clear-all-btn"
      >
        Limpiar todas
      </button>
    </div>
  `,
  styles: [`
    .actions {
      display: flex;
      justify-content: center;
      gap: 10px;
      margin-top: 30px;
      padding-top: 20px;
      border-top: 1px solid #e0e0e0;
    }

    .clear-btn, .clear-all-btn {
      padding: 10px 20px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      transition: background-color 0.3s;
    }

    .clear-btn {
      background: #27ae60;
      color: white;
    }

    .clear-btn:hover:not(:disabled) {
      background: #229954;
    }

    .clear-btn:disabled {
      background: #bdc3c7;
      cursor: not-allowed;
    }

    .clear-all-btn {
      background: #e74c3c;
      color: white;
    }

    .clear-all-btn:hover {
      background: #c0392b;
    }

    @media (max-width: 600px) {
      .actions {
        flex-direction: column;
      }
    }
  `]
})
export class TodoActionsComponent {
  @Input() totalTodos: number = 0;
  @Input() completedCount: number = 0;
  
  @Output() clearCompleted = new EventEmitter<void>();
  @Output() clearAll = new EventEmitter<void>();

  onClearCompleted(): void {
    this.clearCompleted.emit();
  }

  onClearAll(): void {
    if (confirm('¿Estás seguro de que quieres eliminar todas las tareas?')) {
      this.clearAll.emit();
    }
  }
}