
import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Project } from '../../../shared/models/project.model';
import { User } from '../../../shared/models/user.model';

@Component({
  selector: 'app-project-modal',
  templateUrl: './edit-project-modal.component.html',
  imports: [CommonModule, ReactiveFormsModule],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectModalComponent implements OnInit {
  @Input() project: Project | null = null;
  @Input({ required: true }) users: User[] = [];

  @Output() save = new EventEmitter<Project>();
  @Output() close = new EventEmitter<void>();

  private fb = inject(FormBuilder);
  projectForm!: FormGroup;

  ngOnInit() {
    this.projectForm = this.fb.group({
      name: [this.project?.name || '', Validators.required],
      description: [this.project?.description || '', Validators.required],
      startDate: [this.project?.startDate || '', Validators.required],
      endDate: [this.project?.endDate || '', Validators.required],
      team: [this.project?.team || [], Validators.required],
    });
  }

  onSubmit() {
    if (this.projectForm.valid) {
      const formValue = this.projectForm.value;
      const projectToSave: Project = {
        id: this.project?.id || '',
        progress: this.project?.progress || 0,
        name: formValue.name,
        description: formValue.description,
        startDate: formValue.startDate,
        endDate: formValue.endDate,
        team: formValue.team,
      };
      this.save.emit(projectToSave);
    }
  }

  onClose() {
    this.close.emit();
  }
}
