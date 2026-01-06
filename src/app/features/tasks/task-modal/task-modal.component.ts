
import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Task, TaskStatus } from '../../../shared/models/task.model';
import { User } from '../../../shared/models/user.model';
import { Project } from '../../../shared/models/project.model';

@Component({
  selector: 'app-task-modal',
  templateUrl: './task-modal.component.html',
  imports: [CommonModule, ReactiveFormsModule],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskModalComponent implements OnInit {
  @Input() task: Task | null = null;
  @Input({ required: true }) users: User[] = [];
  @Input({ required: true }) projects: Project[] = [];

  @Output() save = new EventEmitter<Task>();
  @Output() close = new EventEmitter<void>();

  private fb = inject(FormBuilder);
  taskForm!: FormGroup;
  taskStatuses: TaskStatus[] = ['TODO', 'IN_PROGRESS', 'DONE'];

  ngOnInit() {
    this.taskForm = this.fb.group({
      title: [this.task?.title || '', Validators.required],
      description: [this.task?.description || '', Validators.required],
      projectId: [this.task?.projectId || '', Validators.required],
      assignedTo: [this.task?.assignedTo || '', Validators.required],
      status: [this.task?.status || 'TODO', Validators.required],
    });
  }

  onSubmit() {
    if (this.taskForm.valid) {
      const formValue = this.taskForm.value;
      const taskToSave: Task = {
        id: this.task?.id || '',
        ...formValue,
      };
      this.save.emit(taskToSave);
    }
  }

  onClose() {
    this.close.emit();
  }
}
