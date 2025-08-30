import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';

import { TodoService } from './services/todo';
import { Todo, FilterType } from './models/todo.interface';

import { TodoFormComponent } from './components/todo-form/todo-form';
import { TodoStatsComponent } from './components/todo-stats/todo-stats';
import { TodoFiltersComponent } from './components/todo-filters/todo-filters';
import { TodoItemComponent } from './components/todo-item/todo-item';
import { TodoActionsComponent } from './components/todo-actions/todo-actions';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    TodoFormComponent,
    TodoStatsComponent,
    TodoFiltersComponent,
    TodoItemComponent,
    TodoActionsComponent
  ],
  template: `
    <div class="container">
      <header class="header">
        <h1>📝 Mi Lista de Tareas</h1>
        <p class="subtitle">Proyecto Angular Demo - Arquitectura Modular</p>
      </header>

      <app-todo-form 
        (todoAdd)="onAddTodo($event)">
      </app-todo-form>

      <app-todo-stats 
        [stats]="stats">
      </app-todo-stats>

      <app-todo-filters 
        [currentFilter]="currentFilter"
        (filterChange)="onFilterChange($event)">
      </app-todo-filters>

      <div class="todo-list">
        <app-todo-item
          *ngFor="let todo of filteredTodos; trackBy: trackByTodo"
          [todo]="todo"
          (toggle)="onToggleTodo($event)"
          (delete)="onDeleteTodo($event)">
        </app-todo-item>

        <div *ngIf="filteredTodos.length === 0" class="empty-state">
          <p *ngIf="currentFilter === 'all'">¡No hay tareas! Agrega una nueva tarea arriba.</p>
          <p *ngIf="currentFilter === 'pending'">¡Genial! No tienes tareas pendientes.</p>
          <p *ngIf="currentFilter === 'completed'">No hay tareas completadas aún.</p>
        </div>
      </div>

      <app-todo-actions
        [totalTodos]="todos.length"
        [completedCount]="stats.completed"
        (clearCompleted)="onClearCompleted()"
        (clearAll)="onClearAll()">
      </app-todo-actions>
    </div>
  `,
  styles: [`
    .container {
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    .header {
      text-align: center;
      margin-bottom: 30px;
    }

    .header h1 {
      color: #2c3e50;
      margin: 0;
      font-size: 2.5em;
    }

    .subtitle {
      color: #7f8c8d;
      margin: 5px 0 0 0;
      font-style: italic;
    }

    .todo-list {
      min-height: 200px;
    }

    .empty-state {
      text-align: center;
      padding: 40px;
      color: #7f8c8d;
      font-style: italic;
    }

    @media (max-width: 600px) {
      .container {
        padding: 10px;
      }
    }
  `]
})
export class AppComponent implements OnInit, OnDestroy {
  todos: Todo[] = [];
  filteredTodos: Todo[] = [];
  currentFilter: FilterType = 'all';
  stats = { total: 0, completed: 0, pending: 0 };

  private todosSubscription?: Subscription;

  constructor(private todoService: TodoService) {}

  ngOnInit(): void {
    // Suscribirse a los cambios en las tareas
    this.todosSubscription = this.todoService.todos$.subscribe(todos => {
      this.todos = todos;
      this.updateFilteredTodos();
      this.updateStats();
    });
  }

  ngOnDestroy(): void {
    // Limpiar suscripciones para evitar memory leaks
    if (this.todosSubscription) {
      this.todosSubscription.unsubscribe();
    }
  }

  onAddTodo(text: string): void {
    this.todoService.addTodo(text);
  }

  onToggleTodo(id: number): void {
    this.todoService.toggleTodo(id);
  }

  onDeleteTodo(id: number): void {
    this.todoService.deleteTodo(id);
  }

  onFilterChange(filter: FilterType): void {
    this.currentFilter = filter;
    this.updateFilteredTodos();
  }

  onClearCompleted(): void {
    this.todoService.clearCompleted();
  }

  onClearAll(): void {
    this.todoService.clearAll();
  }

  private updateFilteredTodos(): void {
    this.filteredTodos = this.todoService.getFilteredTodos(this.currentFilter);
  }

  private updateStats(): void {
    this.stats = this.todoService.getStats();
  }

  trackByTodo(index: number, todo: Todo): number {
    return todo.id;
  }
}