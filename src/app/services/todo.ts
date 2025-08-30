import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Todo } from '../models/todo.interface';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todosSubject = new BehaviorSubject<Todo[]>([
    {
      id: 1,
      text: 'Aprender Angular',
      completed: false,
      createdAt: new Date()
    },
    {
      id: 2,
      text: 'Crear mi primer proyecto',
      completed: true,
      createdAt: new Date(Date.now() - 86400000) // Ayer
    }
  ]);

  private nextId = 3;

  // Observable para que los componentes se suscriban
  public todos$ = this.todosSubject.asObservable();

  // Obtener todos actual
  get currentTodos(): Todo[] {
    return this.todosSubject.value;
  }

  // Agregar nueva tarea
  addTodo(text: string): void {
    if (text.trim()) {
      const newTodo: Todo = {
        id: this.nextId++,
        text: text.trim(),
        completed: false,
        createdAt: new Date()
      };
      
      const updatedTodos = [newTodo, ...this.currentTodos];
      this.todosSubject.next(updatedTodos);
    }
  }

  // Alternar estado de completado
  toggleTodo(id: number): void {
    const todos = this.currentTodos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    this.todosSubject.next(todos);
  }

  // Eliminar tarea
  deleteTodo(id: number): void {
    const todos = this.currentTodos.filter(todo => todo.id !== id);
    this.todosSubject.next(todos);
  }

  // Obtener estadísticas
  getStats() {
    const todos = this.currentTodos;
    return {
      total: todos.length,
      completed: todos.filter(t => t.completed).length,
      pending: todos.filter(t => !t.completed).length
    };
  }

  // Limpiar tareas completadas
  clearCompleted(): void {
    const todos = this.currentTodos.filter(todo => !todo.completed);
    this.todosSubject.next(todos);
  }

  // Limpiar todas las tareas
  clearAll(): void {
    this.todosSubject.next([]);
    this.nextId = 1;
  }

  // Filtrar tareas
  getFilteredTodos(filter: 'all' | 'pending' | 'completed'): Todo[] {
    const todos = this.currentTodos;
    switch (filter) {
      case 'pending':
        return todos.filter(t => !t.completed);
      case 'completed':
        return todos.filter(t => t.completed);
      default:
        return todos;
    }
  }
}