import { Component, signal } from '@angular/core';
import { TaskManager } from './pages/task-manager/task-manager';

@Component({
  selector: 'app-root',
  imports: [TaskManager],
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: true,

})
export class App {
  protected readonly title = signal('task-manager');
}
