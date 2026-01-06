
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../../shared/models/user.model';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LayoutComponent {
  authService = inject(AuthService);
  currentUser = this.authService.currentUser;
  
  isUsersLinkVisible = computed(() => this.currentUser()?.role === UserRole.ADMIN);
  
  sidebarOpen = signal(true);

  toggleSidebar() {
    this.sidebarOpen.update(open => !open);
  }

  logout() {
    this.authService.logout();
  }
}
