import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FilterType } from '../../models/todo.interface';

@Component({
  selector: 'app-todo-filters',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="filters">
      <button 
        (click)="onFilterChange('all')"
        [class.active]="currentFilter === 'all'"
        class="filter-btn"
      >
        Todas
      </button>
      <button 
        (click)="onFilterChange('pending')"
        [class.active]="currentFilter === 'pending'"
        class="filter-btn"
      >
        Pendientes
      </button>
      <button 
        (click)="onFilterChange('completed')"
        [class.active]="currentFilter === 'completed'"
        class="filter-btn"
      >
        Completadas
      </button>
    </div>
  `,
  styles: [`
    .filters {
      display: flex;
      justify-content: center;
      gap: 10px;
      margin-bottom: 20px;
    }

    .filter-btn {
      padding: 8px 16px;
      border: 2px solid #e0e0e0;
      background: white;
      border-radius: 20px;
      cursor: pointer;
      transition: all 0.3s;
    }

    .filter-btn.active {
      background: #3498db;
      color: white;
      border-color: #3498db;
    }

    .filter-btn:hover:not(.active) {
      border-color: #3498db;
    }

    @media (max-width: 600px) {
      .filters {
        flex-wrap: wrap;
      }
    }
  `]
})
export class TodoFiltersComponent {
  @Input() currentFilter: FilterType = 'all';
  @Output() filterChange = new EventEmitter<FilterType>();

  onFilterChange(filter: FilterType): void {
    this.filterChange.emit(filter);
  }
}