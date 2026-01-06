
import { inject } from '@angular/core';
import { CanActivateFn, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../../shared/models/user.model';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const authService = inject(AuthService);
  const currentUser = authService.currentUser();
  const requiredRoles = route.data['roles'] as UserRole[];

  if (!currentUser || !requiredRoles || requiredRoles.length === 0) {
    return false;
  }

  return requiredRoles.some(role => currentUser.role === role);
};
