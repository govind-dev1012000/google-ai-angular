
import { Injectable, signal } from '@angular/core';
import { Project } from '../../shared/models/project.model';
import { Task, TaskStatus } from '../../shared/models/task.model';
import { User, UserRole } from '../../shared/models/user.model';

@Injectable({ providedIn: 'root' })
export class DataService {
  users = signal<User[]>([
    { id: '1', name: 'Admin User', email: 'admin@test.com', role: UserRole.ADMIN, isActive: true, avatarUrl: 'https://i.pravatar.cc/150?u=1' },
    { id: '2', name: 'Manager User', email: 'manager@test.com', role: UserRole.MANAGER, isActive: true, avatarUrl: 'https://i.pravatar.cc/150?u=2' },
    { id: '3', name: 'Team Member', email: 'user@test.com', role: UserRole.USER, isActive: true, avatarUrl: 'https://i.pravatar.cc/150?u=3' },
    { id: '4', name: 'Jane Smith', email: 'jane@test.com', role: UserRole.USER, isActive: true, avatarUrl: 'https://i.pravatar.cc/150?u=4' },
    { id: '5', name: 'Inactive User', email: 'inactive@test.com', role: UserRole.USER, isActive: false, avatarUrl: 'https://i.pravatar.cc/150?u=5' }
  ]);
  
  projects = signal<Project[]>([
    { id: 'p1', name: 'Website Redesign', description: 'Complete redesign of the corporate website.', startDate: '2024-08-01', endDate: '2024-12-31', progress: 65, team: ['2', '3', '4'] },
    { id: 'p2', name: 'Mobile App Development', description: 'Develop a new mobile app for iOS and Android.', startDate: '2024-09-15', endDate: '2025-03-31', progress: 30, team: ['2', '4'] },
    { id: 'p3', name: 'Marketing Campaign', description: 'Q4 marketing campaign for new product launch.', startDate: '2024-10-01', endDate: '2024-12-15', progress: 90, team: ['2', '3'] },
  ]);
  
  tasks = signal<Task[]>([
    { id: 't1', projectId: 'p1', title: 'Design new homepage mockups', description: 'Create high-fidelity mockups in Figma.', assignedTo: '3', status: 'DONE' },
    { id: 't2', projectId: 'p1', title: 'Develop front-end components', description: 'Build reusable Angular components.', assignedTo: '4', status: 'IN_PROGRESS' },
    { id: 't3', projectId: 'p1', title: 'Setup CI/CD pipeline', description: 'Configure GitHub Actions for deployment.', assignedTo: '3', status: 'TODO' },
    { id: 't4', projectId: 'p2', title: 'Define API endpoints', description: 'Document all required API endpoints for the mobile app.', assignedTo: '4', status: 'IN_PROGRESS' },
    { id: 't5', projectId: 'p2', title: 'User authentication flow', description: 'Implement login and registration.', assignedTo: '4', status: 'TODO' },
    { id: 't6', projectId: 'p3', title: 'Create social media assets', description: 'Design graphics for social media posts.', assignedTo: '3', status: 'DONE' },
    { id: 't7', projectId: 'p3', title: 'Write blog post announcement', description: 'Draft a blog post for the new product launch.', assignedTo: '3', status: 'IN_PROGRESS' },
  ]);

  updateUser(updatedUser: User) {
    this.users.update(users => 
      users.map(user => 
        user.id === updatedUser.id ? updatedUser : user
      )
    );
  }

  addProject(projectData: Omit<Project, 'id' | 'progress'>) {
    const newProject: Project = {
      ...projectData,
      id: `p${new Date().getTime()}`,
      progress: 0,
    };
    this.projects.update(projects => [newProject, ...projects]);
  }

  updateProject(updatedProject: Project) {
    this.projects.update(projects =>
      projects.map(project =>
        project.id === updatedProject.id ? updatedProject : project
      )
    );
  }

  deleteProject(projectId: string) {
    this.projects.update(projects => projects.filter(p => p.id !== projectId));
    this.tasks.update(tasks => tasks.filter(t => t.projectId !== projectId));
  }

  addTask(taskData: Omit<Task, 'id'>) {
    const newTask: Task = {
      ...taskData,
      id: `t${new Date().getTime()}`,
    };
    this.tasks.update(tasks => [newTask, ...tasks]);
  }

  updateTask(updatedTask: Task) {
    this.tasks.update(tasks => 
      tasks.map(task => 
        task.id === updatedTask.id ? updatedTask : task
      )
    );
  }

  deleteTask(taskId: string) {
    this.tasks.update(tasks => tasks.filter(t => t.id !== taskId));
  }
}
