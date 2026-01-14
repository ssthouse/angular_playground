# Angular Learning Guide for React/Vue Developers

## Table of Contents
1. [Key Differences Overview](#key-differences-overview)
2. [Getting Started](#getting-started)
3. [Components](#components)
4. [Data Binding](#data-binding)
5. [Directives](#directives)
6. [Services & Dependency Injection](#services--dependency-injection)
7. [Routing](#routing)
8. [Forms](#forms)
9. [State Management](#state-management)
10. [Lifecycle Hooks](#lifecycle-hooks)
11. [Common Patterns](#common-patterns)

---

## Key Differences Overview

### Philosophy Comparison

| Aspect | React | Vue | Angular |
|--------|-------|-----|---------|
| **Type** | Library | Progressive Framework | Full Framework |
| **Language** | JavaScript/JSX | JavaScript/SFC | TypeScript (required) |
| **Architecture** | Component-based | Component-based | Component-based + MVC |
| **Data Flow** | Unidirectional | Reactive | Reactive (RxJS) |
| **Templates** | JSX | Template syntax | Enhanced HTML templates |
| **DI** | Context/Props | Provide/Inject | Built-in DI system |
| **Styling** | CSS-in-JS/Modules | Scoped CSS | Component styles |

### Key Angular Characteristics
- **Opinionated**: Angular provides solutions for routing, HTTP, forms, etc.
- **TypeScript First**: Strong typing throughout
- **Decorators**: Heavy use of decorators (`@Component`, `@Injectable`, etc.)
- **RxJS**: Observables for async operations
- **Two-way Binding**: Built-in with `[(ngModel)]`
- **Dependency Injection**: First-class DI container

---

## Getting Started

### Installation

```bash
# Install Angular CLI globally
npm install -g @angular/cli

# Create a new project
ng new my-angular-app

# Navigate into the project
cd my-angular-app

# Start dev server
ng serve
```

### Project Structure

```
src/
├── app/
│   ├── app.component.ts        # Root component (like App.jsx)
│   ├── app.component.html      # Template
│   ├── app.component.css       # Styles
│   ├── app.component.spec.ts   # Tests
│   ├── app.config.ts           # App configuration
│   └── app.routes.ts           # Routes definition
├── assets/                     # Static files
├── index.html                  # Entry HTML
├── main.ts                     # Bootstrap file
└── styles.css                  # Global styles
```

---

## Components

### React vs Vue vs Angular Components

#### React Component
```jsx
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```

#### Vue Component
```vue
<template>
  <div>
    <p>Count: {{ count }}</p>
    <button @click="count++">Increment</button>
  </div>
</template>

<script setup>
import { ref } from 'vue';
const count = ref(0);
</script>
```

#### Angular Component

```typescript
// counter.component.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `
    <div>
      <p>Count: {{ count }}</p>
      <button (click)="increment()">Increment</button>
    </div>
  `,
  styles: [`
    div { padding: 20px; }
  `]
})
export class CounterComponent {
  count = 0;
  
  increment() {
    this.count++;
  }
}
```

### Standalone Components (Modern Angular)

Angular 14+ introduced standalone components (no NgModule needed):

```typescript
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-counter',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <p>Count: {{ count }}</p>
      <button (click)="increment()">Increment</button>
    </div>
  `
})
export class CounterComponent {
  count = 0;
  
  increment() {
    this.count++;
  }
}
```

### Component Generation

```bash
# Generate a new component
ng generate component components/my-component
# or shorthand
ng g c components/my-component

# Generate standalone component
ng g c components/my-component --standalone
```

---

## Data Binding

Angular has **4 types** of data binding:

### 1. Interpolation (One-way: Component → View)
Like `{value}` in React/Vue

```typescript
@Component({
  template: `
    <h1>{{ title }}</h1>
    <p>{{ 1 + 1 }}</p>
    <p>{{ getUserName() }}</p>
  `
})
export class MyComponent {
  title = 'Hello Angular';
  
  getUserName() {
    return 'John Doe';
  }
}
```

### 2. Property Binding (One-way: Component → View)
Like `v-bind` in Vue or setting props in React

```typescript
@Component({
  template: `
    <img [src]="imageUrl" />
    <button [disabled]="isDisabled">Click me</button>
    <div [class.active]="isActive">Content</div>
    <div [style.color]="textColor">Styled text</div>
  `
})
export class MyComponent {
  imageUrl = 'https://example.com/image.jpg';
  isDisabled = false;
  isActive = true;
  textColor = 'blue';
}
```

### 3. Event Binding (One-way: View → Component)
Like `onClick` in React or `@click` in Vue

```typescript
@Component({
  template: `
    <button (click)="handleClick()">Click me</button>
    <input (input)="onInput($event)" />
    <input (keyup.enter)="onEnter()" />
  `
})
export class MyComponent {
  handleClick() {
    console.log('Button clicked');
  }
  
  onInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    console.log(value);
  }
  
  onEnter() {
    console.log('Enter key pressed');
  }
}
```

### 4. Two-way Binding (Bidirectional)
Like `v-model` in Vue

```typescript
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [FormsModule],
  template: `
    <input [(ngModel)]="username" />
    <p>Hello, {{ username }}!</p>
  `
})
export class MyComponent {
  username = '';
}
```

**Note**: Two-way binding is syntactic sugar:
- `[(ngModel)]="value"` = `[ngModel]="value" (ngModelChange)="value=$event"`

---

## Directives

Directives are like Vue directives or JSX logic in React.

### Built-in Structural Directives

#### *ngIf (Conditional Rendering)

```typescript
// React: {isVisible && <div>Content</div>}
// Vue: <div v-if="isVisible">Content</div>

@Component({
  template: `
    <div *ngIf="isVisible">Content</div>
    
    <!-- With else -->
    <div *ngIf="isLoggedIn; else loginTemplate">
      Welcome back!
    </div>
    <ng-template #loginTemplate>
      <div>Please log in</div>
    </ng-template>
  `
})
export class MyComponent {
  isVisible = true;
  isLoggedIn = false;
}
```

#### *ngFor (List Rendering)

```typescript
// React: items.map(item => <div key={item.id}>{item.name}</div>)
// Vue: <div v-for="item in items" :key="item.id">{{ item.name }}</div>

@Component({
  template: `
    <div *ngFor="let item of items; let i = index; trackBy: trackByFn">
      {{ i }}: {{ item.name }}
    </div>
  `
})
export class MyComponent {
  items = [
    { id: 1, name: 'Item 1' },
    { id: 2, name: 'Item 2' }
  ];
  
  trackByFn(index: number, item: any) {
    return item.id; // Like React's key
  }
}
```

#### *ngSwitch

```typescript
// React: switch statement or multiple ternaries
// Vue: multiple v-if/v-else-if

@Component({
  template: `
    <div [ngSwitch]="status">
      <p *ngSwitchCase="'loading'">Loading...</p>
      <p *ngSwitchCase="'success'">Success!</p>
      <p *ngSwitchCase="'error'">Error occurred</p>
      <p *ngSwitchDefault>Unknown status</p>
    </div>
  `
})
export class MyComponent {
  status = 'loading';
}
```

### Built-in Attribute Directives

```typescript
@Component({
  template: `
    <!-- ngClass (like className in React, :class in Vue) -->
    <div [ngClass]="{ 'active': isActive, 'disabled': isDisabled }">
    <div [ngClass]="['class1', 'class2']">
    
    <!-- ngStyle (like style in React, :style in Vue) -->
    <div [ngStyle]="{ 'color': color, 'font-size': fontSize + 'px' }">
  `
})
export class MyComponent {
  isActive = true;
  isDisabled = false;
  color = 'red';
  fontSize = 16;
}
```

### Custom Directives

```bash
ng g directive directives/highlight
```

```typescript
import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective {
  @Input() appHighlight = 'yellow';
  
  constructor(private el: ElementRef) {}
  
  @HostListener('mouseenter') onMouseEnter() {
    this.el.nativeElement.style.backgroundColor = this.appHighlight;
  }
  
  @HostListener('mouseleave') onMouseLeave() {
    this.el.nativeElement.style.backgroundColor = '';
  }
}

// Usage:
// <p appHighlight="yellow">Hover me!</p>
```

---

## Services & Dependency Injection

This is **very different** from React/Vue! Angular has a built-in DI system.

### Creating a Service

```bash
ng g service services/data
```

```typescript
// data.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root' // Singleton across the app
})
export class DataService {
  private apiUrl = 'https://api.example.com/data';
  
  constructor(private http: HttpClient) {}
  
  getData(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
  
  postData(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }
}
```

### Using a Service in a Component

```typescript
import { Component, OnInit } from '@angular/core';
import { DataService } from './services/data.service';

@Component({
  selector: 'app-my-component',
  template: `
    <div *ngIf="data">{{ data | json }}</div>
  `
})
export class MyComponent implements OnInit {
  data: any;
  
  // Dependency Injection happens here
  constructor(private dataService: DataService) {}
  
  ngOnInit() {
    this.dataService.getData().subscribe(
      result => this.data = result,
      error => console.error(error)
    );
  }
}
```

### Comparison with React/Vue

**React** (Context or custom hooks):
```jsx
const DataContext = createContext();
const data = useContext(DataContext);
```

**Vue** (Composition API):
```javascript
const dataService = inject('dataService');
```

**Angular** (Built-in DI):
```typescript
constructor(private dataService: DataService) {}
```

---

## Routing

### Setting Up Routes

```typescript
// app.routes.ts
import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { UserComponent } from './user/user.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'user/:id', component: UserComponent },
  { path: '**', redirectTo: '' } // 404 redirect
];
```

```typescript
// app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes)]
};
```

### Router Outlet & Links

```typescript
// app.component.ts
@Component({
  selector: 'app-root',
  template: `
    <nav>
      <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
        Home
      </a>
      <a routerLink="/about" routerLinkActive="active">About</a>
    </nav>
    <router-outlet></router-outlet>
  `,
  styles: [`
    .active { font-weight: bold; color: blue; }
  `]
})
export class AppComponent {}
```

### Accessing Route Parameters

```typescript
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user',
  template: `<h1>User ID: {{ userId }}</h1>`
})
export class UserComponent implements OnInit {
  userId: string | null = null;
  
  constructor(private route: ActivatedRoute) {}
  
  ngOnInit() {
    // Get param from URL
    this.userId = this.route.snapshot.paramMap.get('id');
    
    // Or subscribe to changes
    this.route.paramMap.subscribe(params => {
      this.userId = params.get('id');
    });
  }
}
```

### Programmatic Navigation

```typescript
import { Router } from '@angular/router';

@Component({...})
export class MyComponent {
  constructor(private router: Router) {}
  
  navigateToUser(id: number) {
    this.router.navigate(['/user', id]);
  }
  
  navigateWithQuery() {
    this.router.navigate(['/search'], { 
      queryParams: { q: 'angular' } 
    });
  }
}
```

---

## Forms

Angular has **two approaches** to forms:

### 1. Template-driven Forms (Like Vue v-model)

```typescript
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [FormsModule],
  template: `
    <form #form="ngForm" (ngSubmit)="onSubmit(form)">
      <input 
        type="text" 
        name="username" 
        [(ngModel)]="user.username"
        required
        minlength="3"
      />
      
      <input 
        type="email" 
        name="email" 
        [(ngModel)]="user.email"
        required
        email
      />
      
      <button type="submit" [disabled]="!form.valid">
        Submit
      </button>
    </form>
    
    <pre>{{ user | json }}</pre>
  `
})
export class MyFormComponent {
  user = {
    username: '',
    email: ''
  };
  
  onSubmit(form: any) {
    if (form.valid) {
      console.log('Form submitted:', this.user);
    }
  }
}
```

### 2. Reactive Forms (More powerful, like Formik/React Hook Form)

```typescript
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="userForm" (ngSubmit)="onSubmit()">
      <input formControlName="username" />
      <div *ngIf="userForm.get('username')?.invalid && userForm.get('username')?.touched">
        Username is required (min 3 characters)
      </div>
      
      <input formControlName="email" type="email" />
      <div *ngIf="userForm.get('email')?.invalid && userForm.get('email')?.touched">
        Valid email required
      </div>
      
      <button type="submit" [disabled]="!userForm.valid">
        Submit
      </button>
    </form>
  `
})
export class MyFormComponent implements OnInit {
  userForm!: FormGroup;
  
  constructor(private fb: FormBuilder) {}
  
  ngOnInit() {
    this.userForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]]
    });
  }
  
  onSubmit() {
    if (this.userForm.valid) {
      console.log('Form submitted:', this.userForm.value);
    }
  }
}
```

---

## State Management

### 1. Component State (Like React useState)

```typescript
@Component({...})
export class MyComponent {
  count = 0; // Simple state
  user = { name: 'John', age: 30 }; // Object state
}
```

### 2. Service State (Like React Context)

```typescript
@Injectable({ providedIn: 'root' })
export class StateService {
  private countSubject = new BehaviorSubject<number>(0);
  count$ = this.countSubject.asObservable();
  
  increment() {
    this.countSubject.next(this.countSubject.value + 1);
  }
}

// In component:
@Component({
  template: `<div>Count: {{ count$ | async }}</div>`
})
export class MyComponent {
  count$ = this.stateService.count$;
  
  constructor(private stateService: StateService) {}
}
```

### 3. NgRx (Like Redux)

```bash
ng add @ngrx/store
```

```typescript
// State
export interface AppState {
  count: number;
}

// Actions
import { createAction } from '@ngrx/store';
export const increment = createAction('[Counter] Increment');
export const decrement = createAction('[Counter] Decrement');

// Reducer
import { createReducer, on } from '@ngrx/store';
const initialState = 0;

export const counterReducer = createReducer(
  initialState,
  on(increment, state => state + 1),
  on(decrement, state => state - 1)
);

// Component
import { Store } from '@ngrx/store';

@Component({
  template: `
    <div>Count: {{ count$ | async }}</div>
    <button (click)="increment()">+</button>
  `
})
export class CounterComponent {
  count$ = this.store.select('count');
  
  constructor(private store: Store<{ count: number }>) {}
  
  increment() {
    this.store.dispatch(increment());
  }
}
```

### 4. Signals (Angular 16+, like Vue ref/reactive)

```typescript
import { Component, signal, computed } from '@angular/core';

@Component({
  template: `
    <p>Count: {{ count() }}</p>
    <p>Double: {{ double() }}</p>
    <button (click)="increment()">Increment</button>
  `
})
export class CounterComponent {
  count = signal(0);
  double = computed(() => this.count() * 2);
  
  increment() {
    this.count.update(value => value + 1);
    // or this.count.set(10);
  }
}
```

---

## Lifecycle Hooks

### Comparison

| React | Vue | Angular |
|-------|-----|---------|
| - | - | `ngOnChanges()` |
| - | `beforeMount` | `ngOnInit()` |
| `useEffect([])` | `onMounted` | `ngAfterViewInit()` |
| `useEffect()` | `onUpdated` | `ngDoCheck()` |
| `useEffect(() => () => {})` | `onUnmounted` | `ngOnDestroy()` |

### Angular Lifecycle Hooks

```typescript
import { 
  Component, 
  OnInit, 
  OnDestroy, 
  OnChanges,
  AfterViewInit,
  SimpleChanges 
} from '@angular/core';

@Component({...})
export class MyComponent implements OnInit, OnDestroy, OnChanges, AfterViewInit {
  // Called when input properties change
  ngOnChanges(changes: SimpleChanges) {
    console.log('Input changed:', changes);
  }
  
  // Called once after first ngOnChanges (like useEffect([]))
  ngOnInit() {
    console.log('Component initialized');
    // Fetch data, set up subscriptions
  }
  
  // Called after component's view initialized
  ngAfterViewInit() {
    console.log('View initialized');
    // Access DOM, child components
  }
  
  // Called before component is destroyed (cleanup)
  ngOnDestroy() {
    console.log('Component destroyed');
    // Unsubscribe, cleanup timers
  }
}
```

---

## Common Patterns

### 1. Parent-Child Communication

**Child Component (Props In, Events Out)**

```typescript
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-child',
  template: `
    <div>
      <p>Message: {{ message }}</p>
      <button (click)="sendMessage()">Send to Parent</button>
    </div>
  `
})
export class ChildComponent {
  @Input() message = ''; // Props in (like React props)
  @Output() messageEvent = new EventEmitter<string>(); // Events out
  
  sendMessage() {
    this.messageEvent.emit('Hello from child!');
  }
}
```

**Parent Component**

```typescript
@Component({
  selector: 'app-parent',
  template: `
    <app-child 
      [message]="parentMessage"
      (messageEvent)="handleMessage($event)"
    ></app-child>
    <p>From child: {{ childMessage }}</p>
  `
})
export class ParentComponent {
  parentMessage = 'Hello child!';
  childMessage = '';
  
  handleMessage(msg: string) {
    this.childMessage = msg;
  }
}
```

### 2. HTTP Requests

```typescript
import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({...})
export class MyComponent implements OnInit {
  data: any[] = [];
  loading = false;
  error = '';
  
  constructor(private http: HttpClient) {}
  
  ngOnInit() {
    this.fetchData();
  }
  
  fetchData() {
    this.loading = true;
    this.http.get<any[]>('https://api.example.com/data')
      .subscribe({
        next: (result) => {
          this.data = result;
          this.loading = false;
        },
        error: (err) => {
          this.error = err.message;
          this.loading = false;
        }
      });
  }
}
```

### 3. Async Pipe (Automatic Subscription)

```typescript
import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Component({
  template: `
    <div *ngIf="data$ | async as data; else loading">
      <div *ngFor="let item of data">{{ item.name }}</div>
    </div>
    <ng-template #loading>Loading...</ng-template>
  `
})
export class MyComponent {
  data$: Observable<any[]>;
  
  constructor(private http: HttpClient) {
    this.data$ = this.http.get<any[]>('https://api.example.com/data');
  }
  
  // No need to subscribe/unsubscribe! async pipe handles it
}
```

### 4. ViewChild (Access Child Component/Element)

```typescript
import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';

@Component({
  template: `
    <input #myInput type="text" />
    <app-child #childComponent></app-child>
  `
})
export class ParentComponent implements AfterViewInit {
  @ViewChild('myInput') inputRef!: ElementRef;
  @ViewChild('childComponent') child!: ChildComponent;
  
  ngAfterViewInit() {
    // Access native element (like React ref)
    this.inputRef.nativeElement.focus();
    
    // Access child component
    console.log(this.child.someProperty);
  }
}
```

---

## Quick Reference: React/Vue → Angular

### Components

- **React**: `function Component() {}` or `class Component`
- **Vue**: `<script setup>` or `export default {}`
- **Angular**: `@Component` decorator class

### Props

- **React**: `function Child({ name }) {}`
- **Vue**: `defineProps(['name'])`
- **Angular**: `@Input() name: string;`

### Events

- **React**: `<Child onUpdate={handleUpdate} />`
- **Vue**: `<Child @update="handleUpdate" />`
- **Angular**: `<app-child (update)="handleUpdate($event)"></app-child>`

### State

- **React**: `const [state, setState] = useState(0)`
- **Vue**: `const state = ref(0)`
- **Angular**: `state = 0` or `state = signal(0)`

### Computed Values

- **React**: `const double = state * 2` (recalculated on render)
- **Vue**: `const double = computed(() => state.value * 2)`
- **Angular**: `double = computed(() => this.state() * 2)`

### Side Effects

- **React**: `useEffect(() => {}, [])`
- **Vue**: `onMounted(() => {})`
- **Angular**: `ngOnInit() {}`

### Conditional Rendering

- **React**: `{condition && <div>...</div>}`
- **Vue**: `<div v-if="condition">...</div>`
- **Angular**: `<div *ngIf="condition">...</div>`

### List Rendering

- **React**: `{items.map(item => <div key={item.id}>)}`
- **Vue**: `<div v-for="item in items" :key="item.id">`
- **Angular**: `<div *ngFor="let item of items; trackBy: trackByFn">`

---

## Next Steps

1. **Set up your first Angular project**
   ```bash
   ng new my-first-app
   cd my-first-app
   ng serve
   ```

2. **Try building these projects** (in order of difficulty):
   - ✅ Counter app (state management)
   - ✅ Todo list (forms, lists, events)
   - ✅ Weather app (HTTP, services, async)
   - ✅ Blog with routing (routing, route params)
   - ✅ E-commerce site (complex state, NgRx)

3. **Official Resources**:
   - [Angular Docs](https://angular.io/docs)
   - [Angular CLI](https://angular.io/cli)
   - [RxJS Documentation](https://rxjs.dev/)
   - [Angular University](https://angular-university.io/)

4. **Key concepts to master**:
   - TypeScript fundamentals
   - RxJS Observables
   - Dependency Injection
   - Change Detection
   - Standalone components (modern Angular)

---

## Common Pitfalls for React/Vue Devs

1. **Forgetting to unsubscribe**: Use `async` pipe or unsubscribe in `ngOnDestroy`
2. **Not using trackBy**: Can cause performance issues with *ngFor
3. **Mutating state directly**: Angular's change detection might not pick it up
4. **Overusing NgModules**: Modern Angular prefers standalone components
5. **Not leveraging TypeScript**: Use strong typing for better DX
6. **Ignoring RxJS**: It's powerful, learn it!

---

Happy learning! 🚀
