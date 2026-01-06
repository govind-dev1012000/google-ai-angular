
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../../core/services/data.service';
import { Task, TaskStatus } from '../../../shared/models/task.model';
import { User } from '../../../shared/models/user.model';
import { Project } from '../../../shared/models/project.model';
import { TaskModalComponent } from '../task-modal/task-modal.component';
import { TaskKanbanComponent } from '../task-kanban/task-kanban.component';

export interface EnrichedTask extends Task {
  assignee?: User;
  project?: Project;
}

@Component({
  selector: 'app-task-board',
  templateUrl: './task-board.component.html',
  imports: [CommonModule, TaskModalComponent, TaskKanbanComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskBoardComponent {
  dataService = inject(DataService);

  private tasks = this.dataService.tasks;
  users = this.dataService.users;
  projects = this.dataService.projects;

  // View, Filter, Search, and Pagination State
  viewMode = signal<'table' | 'kanban'>('kanban');
  searchTerm = signal('');
  filterByProject = signal('all');
  filterByAssignee = signal('all');
  currentPage = signal(1);
  itemsPerPage = signal(10);

  isTaskModalOpen = signal(false);
  selectedTask = signal<Task | null>(null);

  private baseEnrichedTasks = computed<EnrichedTask[]>(() => {
    const userMap = new Map(this.users().map(u => [u.id, u]));
    const projectMap = new Map(this.projects().map(p => [p.id, p]));
    return this.tasks().map(task => ({
      ...task,
      assignee: userMap.get(task.assignedTo),
      project: projectMap.get(task.projectId),
    }));
  });
  
  filteredAndEnrichedTasks = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const projectId = this.filterByProject();
    const assigneeId = this.filterByAssignee();

    return this.baseEnrichedTasks().filter(task => {
      const searchMatch = task.title.toLowerCase().includes(term) || task.description.toLowerCase().includes(term);
      const projectMatch = projectId === 'all' || task.projectId === projectId;
      const assigneeMatch = assigneeId === 'all' || task.assignedTo === assigneeId;
      return searchMatch && projectMatch && assigneeMatch;
    });
  });

  paginatedTasks = computed(() => {
    const start = (this.currentPage() - 1) * this.itemsPerPage();
    const end = start + this.itemsPerPage();
    return this.filteredAndEnrichedTasks().slice(start, end);
  });

  totalPages = computed(() => {
    return Math.ceil(this.filteredAndEnrichedTasks().length / this.itemsPerPage());
  });

  onSearch(event: Event) {
    this.searchTerm.set((event.target as HTMLInputElement).value);
    this.currentPage.set(1);
  }

  onProjectFilter(event: Event) {
    this.filterByProject.set((event.target as HTMLSelectElement).value);
    this.currentPage.set(1);
  }

  onAssigneeFilter(event: Event) {
    this.filterByAssignee.set((event.target as HTMLSelectElement).value);
    this.currentPage.set(1);
  }

  changePage(page: number) {
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage.set(page);
    }
  }

  openEditModal(task: Task) {
    this.selectedTask.set(task);
    this.isTaskModalOpen.set(true);
  }

  openCreateModal() {
    this.selectedTask.set(null);
    this.isTaskModalOpen.set(true);
  }

  closeTaskModal() {
    this.isTaskModalOpen.set(false);
    this.selectedTask.set(null);
  }

  handleSaveTask(task: Task) {
    if (this.selectedTask()) {
      this.dataService.updateTask(task);
    } else {
      this.dataService.addTask(task);
    }
    this.closeTaskModal();
  }

  handleDeleteTask(taskId: string) {
    if (confirm('Are you sure you want to delete this task?')) {
      this.dataService.deleteTask(taskId);
    }
  }
  
  handleTaskStatusUpdate({ taskId, newStatus }: { taskId: string; newStatus: TaskStatus }) {
    const taskToUpdate = this.tasks().find(t => t.id === taskId);
    if (taskToUpdate && taskToUpdate.status !== newStatus) {
      this.dataService.updateTask({ ...taskToUpdate, status: newStatus });
    }
  }
}
