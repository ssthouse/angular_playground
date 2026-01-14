# Quick Start: Angular for React/Vue Developers

## Step 1: Install Angular CLI

```bash
npm install -g @angular/cli
```

## Step 2: Create Your First App

```bash
ng new my-first-angular-app
# Choose:
# - CSS (or your preferred styling)
# - Yes for Server-Side Rendering (optional)
```

## Step 3: Start Development Server

```bash
cd my-first-angular-app
ng serve
```

Visit `http://localhost:4200`

---

## Quick Exercise: Build a Todo App

Let's build a simple Todo app to practice Angular basics!

### 1. Generate Component

```bash
ng g c components/todo-list --standalone
```

### 2. Update `todo-list.component.ts`

```typescript
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="todo-container">
      <h1>My Todo List</h1>
      
      <!-- Input Form -->
      <div class="input-group">
        <input 
          type="text" 
          [(ngModel)]="newTodoText"
          (keyup.enter)="addTodo()"
          placeholder="Enter a new todo..."
        />
        <button (click)="addTodo()">Add</button>
      </div>
      
      <!-- Filter Buttons -->
      <div class="filters">
        <button 
          (click)="currentFilter = 'all'"
          [class.active]="currentFilter === 'all'"
        >
          All ({{ todos.length }})
        </button>
        <button 
          (click)="currentFilter = 'active'"
          [class.active]="currentFilter === 'active'"
        >
          Active ({{ activeTodos.length }})
        </button>
        <button 
          (click)="currentFilter = 'completed'"
          [class.active]="currentFilter === 'completed'"
        >
          Completed ({{ completedTodos.length }})
        </button>
      </div>
      
      <!-- Todo List -->
      <ul class="todo-list">
        <li 
          *ngFor="let todo of filteredTodos; trackBy: trackByFn"
          [class.completed]="todo.completed"
        >
          <input 
            type="checkbox" 
            [checked]="todo.completed"
            (change)="toggleTodo(todo.id)"
          />
          <span (click)="toggleTodo(todo.id)">{{ todo.text }}</span>
          <button (click)="deleteTodo(todo.id)" class="delete-btn">×</button>
        </li>
      </ul>
      
      <!-- Empty State -->
      <div *ngIf="filteredTodos.length === 0" class="empty-state">
        <p>No todos {{ currentFilter !== 'all' ? currentFilter : '' }} yet!</p>
      </div>
    </div>
  `,
  styles: [`
    .todo-container {
      max-width: 600px;
      margin: 50px auto;
      padding: 20px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    
    h1 {
      color: #333;
      text-align: center;
      margin-bottom: 30px;
    }
    
    .input-group {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
    }
    
    .input-group input {
      flex: 1;
      padding: 12px;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 14px;
    }
    
    .input-group input:focus {
      outline: none;
      border-color: #4CAF50;
    }
    
    .input-group button {
      padding: 12px 24px;
      background-color: #4CAF50;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 600;
    }
    
    .input-group button:hover {
      background-color: #45a049;
    }
    
    .filters {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
      justify-content: center;
    }
    
    .filters button {
      padding: 8px 16px;
      border: 2px solid #e0e0e0;
      background-color: white;
      border-radius: 6px;
      cursor: pointer;
      font-size: 13px;
      transition: all 0.2s;
    }
    
    .filters button.active {
      border-color: #4CAF50;
      background-color: #4CAF50;
      color: white;
    }
    
    .filters button:hover {
      border-color: #4CAF50;
    }
    
    .todo-list {
      list-style: none;
      padding: 0;
    }
    
    .todo-list li {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 15px;
      background-color: white;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      margin-bottom: 10px;
      transition: all 0.2s;
    }
    
    .todo-list li:hover {
      border-color: #4CAF50;
      transform: translateX(4px);
    }
    
    .todo-list li.completed {
      opacity: 0.6;
    }
    
    .todo-list li.completed span {
      text-decoration: line-through;
      color: #999;
    }
    
    .todo-list input[type="checkbox"] {
      width: 20px;
      height: 20px;
      cursor: pointer;
    }
    
    .todo-list span {
      flex: 1;
      cursor: pointer;
      font-size: 16px;
    }
    
    .delete-btn {
      background-color: #f44336;
      color: white;
      border: none;
      border-radius: 50%;
      width: 28px;
      height: 28px;
      font-size: 20px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      line-height: 1;
    }
    
    .delete-btn:hover {
      background-color: #da190b;
    }
    
    .empty-state {
      text-align: center;
      padding: 40px;
      color: #999;
    }
  `]
})
export class TodoListComponent {
  todos: Todo[] = [
    { id: 1, text: 'Learn Angular basics', completed: false },
    { id: 2, text: 'Build a todo app', completed: false },
    { id: 3, text: 'Compare with React/Vue', completed: false }
  ];
  
  newTodoText = '';
  currentFilter: 'all' | 'active' | 'completed' = 'all';
  
  get activeTodos() {
    return this.todos.filter(todo => !todo.completed);
  }
  
  get completedTodos() {
    return this.todos.filter(todo => todo.completed);
  }
  
  get filteredTodos() {
    switch (this.currentFilter) {
      case 'active':
        return this.activeTodos;
      case 'completed':
        return this.completedTodos;
      default:
        return this.todos;
    }
  }
  
  addTodo() {
    if (this.newTodoText.trim()) {
      const newTodo: Todo = {
        id: Date.now(),
        text: this.newTodoText.trim(),
        completed: false
      };
      this.todos.push(newTodo);
      this.newTodoText = '';
    }
  }
  
  toggleTodo(id: number) {
    const todo = this.todos.find(t => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
    }
  }
  
  deleteTodo(id: number) {
    this.todos = this.todos.filter(t => t.id !== id);
  }
  
  trackByFn(index: number, todo: Todo) {
    return todo.id;
  }
}
```

### 3. Use the Component

Update `app.component.ts`:

```typescript
import { Component } from '@angular/core';
import { TodoListComponent } from './components/todo-list/todo-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TodoListComponent],
  template: `
    <app-todo-list></app-todo-list>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
  `]
})
export class AppComponent {}
```

---

## Key Concepts Demonstrated

1. ✅ **Component Creation**: Standalone component with TypeScript
2. ✅ **Data Binding**: 
   - Interpolation: `{{ todo.text }}`
   - Property binding: `[checked]="todo.completed"`
   - Event binding: `(click)="deleteTodo(todo.id)"`
   - Two-way binding: `[(ngModel)]="newTodoText"`
3. ✅ **Directives**:
   - `*ngFor`: List rendering
   - `*ngIf`: Conditional rendering
   - `[class.completed]`: Dynamic class binding
4. ✅ **Component Logic**: State management, computed properties
5. ✅ **TypeScript**: Interfaces, type safety

---

## Compare with React/Vue

### React Version (Hooks)
```jsx
const [todos, setTodos] = useState([]);
const [newTodo, setNewTodo] = useState('');

const addTodo = () => {
  setTodos([...todos, { id: Date.now(), text: newTodo }]);
};

return (
  <div>
    <input value={newTodo} onChange={e => setNewTodo(e.target.value)} />
    {todos.map(todo => <div key={todo.id}>{todo.text}</div>)}
  </div>
);
```

### Vue Version (Composition API)
```vue
<script setup>
const todos = ref([]);
const newTodo = ref('');

const addTodo = () => {
  todos.value.push({ id: Date.now(), text: newTodo.value });
};
</script>

<template>
  <div>
    <input v-model="newTodo" />
    <div v-for="todo in todos" :key="todo.id">{{ todo.text }}</div>
  </div>
</template>
```

### Angular Version
```typescript
todos: Todo[] = [];
newTodo = '';

addTodo() {
  this.todos.push({ id: Date.now(), text: this.newTodo });
}

// Template
<input [(ngModel)]="newTodo" />
<div *ngFor="let todo of todos; trackBy: trackByFn">{{ todo.text }}</div>
```

---

## Next Challenge: Add Features

Try adding these features on your own:

1. **Edit todo** - Click to edit todo text
2. **Persist data** - Use localStorage to save todos
3. **Drag and drop** - Reorder todos
4. **Categories** - Add categories/tags to todos
5. **Due dates** - Add date picker for deadlines

---

## Useful Commands

```bash
# Generate component
ng g c components/my-component --standalone

# Generate service
ng g s services/my-service

# Generate directive
ng g d directives/my-directive

# Generate pipe
ng g pipe pipes/my-pipe

# Build for production
ng build

# Run tests
ng test

# Run linter
ng lint
```

---

Enjoy coding with Angular! 🎉
