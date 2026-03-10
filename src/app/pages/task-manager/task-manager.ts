import { Component } from '@angular/core';
import { Task } from '../../models/task';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-task-manager',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonToggleModule,
    MatIconModule
  ],
  templateUrl: './task-manager.html',
  styleUrl: './task-manager.css',
  standalone:true
})
export class TaskManager {
   taskForm: FormGroup;

  tasks: Task[] = [];

  filter = 'all';

  constructor(private fb: FormBuilder) {

    this.taskForm = this.fb.group({
      title: ['', Validators.required],
      description: ['']
    });

  }

  addTask() {

    if (this.taskForm.invalid) return;

    const newTask: Task = {
      id: Date.now(),
      title: this.taskForm.value.title,
      description: this.taskForm.value.description,
      completed: false
    };

    this.tasks.push(newTask);

    this.taskForm.reset();
  }

  toggleTask(task: Task) {
    task.completed = !task.completed;
  }

  deleteTask(index: number) {
    this.tasks.splice(index, 1);
  }

  setFilter(type: string) {
    this.filter = type;
  }

  get filteredTasks(): Task[] {

    if (this.filter === 'completed') {
      return this.tasks.filter(t => t.completed);
    }

    if (this.filter === 'pending') {
      return this.tasks.filter(t => !t.completed);
    }

    return this.tasks;
  }
}
