import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-todolist',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h1>Todo List</h1>

    <label for="newTodoText">New Todo</label>
    <input id="newTodoText" type="text" [(ngModel)]="newTodoText" />
    <button (click)="addTodo()">Add</button>

    <ul>
      <li *ngFor="let todo of todos">
        <input type="checkbox" [checked]="todo.completed" (change)="toggleTodo(todo.id)" />
        <span>{{ todo.text }}</span>
        <button (click)="deleteTodo(todo.id)">Delete</button>
      </li>
    </ul>
  `
})
export class TodolistComponent {

  newTodoText = '';
  todos: Todo[] = [
    { id: 1, text: 'Learn Angular basics', completed: false },
    { id: 2, text: 'Build a todo app', completed: false },
    { id: 3, text: 'Compare with React/Vue', completed: false }
  ];

  addTodo() {
    this.todos.push({ id: Date.now(), text: this.newTodoText, completed: false });
    this.newTodoText = '';
  }

  toggleTodo(id: number) {
    this.todos = this.todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo);
  }

  deleteTodo(id: number) {
    this.todos = this.todos.filter(todo => todo.id !== id);
  }
}