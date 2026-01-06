
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../../core/services/data.service';
import { User } from '../../../shared/models/user.model';
import { Project } from '../../../shared/models/project.model';
import { ProjectModalComponent } from '../edit-project-modal/edit-project-modal.component';

@Component({
  selector: 'app-project-list',
  templateUrl: './project-list.component.html',
  imports: [CommonModule, ProjectModalComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectListComponent {
  private dataService = inject(DataService);
  
  projects = this.dataService.projects;
  users = this.dataService.users;

  // View, Search, and Pagination State
  viewMode = signal<'table' | 'card'>('card');
  searchTerm = signal('');
  currentPage = signal(1);
  itemsPerPage = computed(() => this.viewMode() === 'card' ? 6 : 10);

  isProjectModalOpen = signal(false);
  selectedProject = signal<Project | null>(null);

  projectsWithTeam = computed(() => {
    const userMap = new Map<string, User>(this.users().map(u => [u.id, u]));
    return this.projects().map(project => ({
      ...project,
      teamMembers: project.team.map(userId => userMap.get(userId)).filter((u): u is User => !!u)
    }));
  });

  filteredProjects = computed(() => {
    const term = this.searchTerm().toLowerCase();
    if (!term) return this.projectsWithTeam();
    return this.projectsWithTeam().filter(p => 
      p.name.toLowerCase().includes(term) || 
      p.description.toLowerCase().includes(term)
    );
  });

  paginatedProjects = computed(() => {
    const start = (this.currentPage() - 1) * this.itemsPerPage();
    const end = start + this.itemsPerPage();
    return this.filteredProjects().slice(start, end);
  });

  totalPages = computed(() => {
    return Math.ceil(this.filteredProjects().length / this.itemsPerPage());
  });

  onSearch(event: Event) {
    this.searchTerm.set((event.target as HTMLInputElement).value);
    this.currentPage.set(1); // Reset to first page on search
  }

  changePage(page: number) {
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage.set(page);
    }
  }
  
  openEditModal(project: Project) {
    this.selectedProject.set(project);
    this.isProjectModalOpen.set(true);
  }

  openCreateModal() {
    this.selectedProject.set(null);
    this.isProjectModalOpen.set(true);
  }

  closeProjectModal() {
    this.isProjectModalOpen.set(false);
    this.selectedProject.set(null);
  }

  handleSaveProject(project: Project) {
    if (this.selectedProject()) {
      this.dataService.updateProject(project);
    } else {
      this.dataService.addProject(project);
    }
    this.closeProjectModal();
  }

  handleDeleteProject(projectId: string) {
    if (confirm('Are you sure you want to delete this project and all its tasks?')) {
      this.dataService.deleteProject(projectId);
    }
  }
}
