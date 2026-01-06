
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../../core/services/data.service';
import { User, UserRole } from '../../../shared/models/user.model';

@Component({
  selector: 'app-user-management',
  templateUrl: './user-management.component.html',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserManagementComponent {
  dataService = inject(DataService);
  users = this.dataService.users;
  userRoles = Object.values(UserRole);

  onRoleChange(user: User, event: Event) {
    const newRole = (event.target as HTMLSelectElement).value as UserRole;
    this.dataService.updateUser({ ...user, role: newRole });
  }

  onStatusChange(user: User, event: Event) {
    const newStatus = (event.target as HTMLInputElement).checked;
    this.dataService.updateUser({ ...user, isActive: newStatus });
  }
}
