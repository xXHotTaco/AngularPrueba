import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-form',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="add-todo">
      <input 
        type="text" 
        [(ngModel)]="newTodoText" 
        (keyup.enter)="addTodo()"
        placeholder="Escribe una nueva tarea..."
        class="todo-input"
      >
      <button 
        (click)="addTodo()" 
        [disabled]="!newTodoText.trim()"
        class="add-btn"
      >
        Agregar
      </button>
    </div>
  `,
  styles: [`
    .add-todo {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
    }

    .todo-input {
      flex: 1;
      padding: 12px 16px;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 16px;
      transition: border-color 0.3s;
    }

    .todo-input:focus {
      outline: none;
      border-color: #3498db;
    }

    .add-btn {
      padding: 12px 24px;
      background: #3498db;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-size: 16px;
      transition: background-color 0.3s;
    }

    .add-btn:hover:not(:disabled) {
      background: #2980b9;
    }

    .add-btn:disabled {
      background: #bdc3c7;
      cursor: not-allowed;
    }
  `]
})
export class TodoFormComponent {
  @Output() todoAdd = new EventEmitter<string>();
  
  newTodoText: string = '';

  addTodo(): void {
    if (this.newTodoText.trim()) {
      this.todoAdd.emit(this.newTodoText.trim());
      this.newTodoText = '';
    }
  }
}