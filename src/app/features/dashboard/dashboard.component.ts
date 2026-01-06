
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../core/services/data.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent {
  private dataService = inject(DataService);
  private authService = inject(AuthService);

  currentUser = this.authService.currentUser;
  projects = this.dataService.projects;
  tasks = this.dataService.tasks;

  totalProjects = computed(() => this.projects().length);
  totalTasks = computed(() => this.tasks().length);

  tasksTodo = computed(() => this.tasks().filter(t => t.status === 'TODO').length);
  tasksInProgress = computed(() => this.tasks().filter(t => t.status === 'IN_PROGRESS').length);
  tasksDone = computed(() => this.tasks().filter(t => t.status === 'DONE').length);

  myOpenTasks = computed(() => {
    const userId = this.currentUser()?.id;
    if (!userId) {
      return [];
    }
    const projectMap = new Map(this.projects().map(p => [p.id, p.name]));
    return this.tasks()
      .filter(task => task.assignedTo === userId && task.status !== 'DONE')
      .map(task => ({
        ...task,
        projectName: projectMap.get(task.projectId) ?? 'Unknown Project',
      }));
  });

  recentActivities = computed(() => {
    return [...this.tasks()]
      .sort((a, b) => b.id.localeCompare(a.id)) // Mock recent by ID
      .slice(0, 5)
      .map(task => {
        const project = this.projects().find(p => p.id === task.projectId);
        const user = this.dataService.users().find(u => u.id === task.assignedTo);
        return {
          taskTitle: task.title,
          projectName: project?.name,
          userName: user?.name,
          status: task.status,
          userAvatar: user?.avatarUrl,
        };
      });
  });
}
