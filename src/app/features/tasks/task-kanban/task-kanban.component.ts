
import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task, TaskStatus } from '../../../shared/models/task.model';
import { User } from '../../../shared/models/user.model';
import { Project } from '../../../shared/models/project.model';
import { EnrichedTask } from '../task-board/task-board.component';

@Component({
  selector: 'app-task-kanban',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-kanban.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskKanbanComponent {
  enrichedTasks = input.required<EnrichedTask[]>();
  taskStatusUpdated = output<{ taskId: string; newStatus: TaskStatus }>();

  draggedOverColumn = signal<TaskStatus | null>(null);

  columns: { status: TaskStatus; title: string }[] = [
    { status: 'TODO', title: 'To Do' },
    { status: 'IN_PROGRESS', title: 'In Progress' },
    { status: 'DONE', title: 'Done' },
  ];

  tasksByStatus = computed(() => {
    const grouped: { [key in TaskStatus]: EnrichedTask[] } = {
      TODO: [],
      IN_PROGRESS: [],
      DONE: [],
    };
    for (const task of this.enrichedTasks()) {
      grouped[task.status].push(task);
    }
    return grouped;
  });

  onDragStart(event: DragEvent, taskId: string) {
    event.dataTransfer?.setData('text/plain', taskId);
  }

  onDragOver(event: DragEvent, status: TaskStatus) {
    event.preventDefault(); // Necessary to allow dropping
    this.draggedOverColumn.set(status);
  }
  
  onDragLeave() {
    this.draggedOverColumn.set(null);
  }

  onDrop(event: DragEvent, newStatus: TaskStatus) {
    event.preventDefault();
    const taskId = event.dataTransfer?.getData('text/plain');
    if (taskId) {
      this.taskStatusUpdated.emit({ taskId, newStatus });
    }
    this.draggedOverColumn.set(null);
  }
}
