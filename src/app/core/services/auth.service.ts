
import { Injectable, effect, signal, inject } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../../shared/models/user.model';
import { DataService } from './data.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private router = inject(Router);
  private dataService = inject(DataService);
  
  currentUser = signal<User | null>(null);
  isAuthenticated = signal<boolean>(false);

  constructor() {
    this.loadUserFromStorage();
    effect(() => {
      const user = this.currentUser();
      if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        this.isAuthenticated.set(true);
      } else {
        localStorage.removeItem('currentUser');
        this.isAuthenticated.set(false);
      }
    });
  }

  private loadUserFromStorage() {
    const userJson = localStorage.getItem('currentUser');
    if (userJson) {
      this.currentUser.set(JSON.parse(userJson));
    }
  }

  login(email: string): boolean {
    const allUsers = this.dataService.users();
    const user = allUsers.find(u => u.email.toLowerCase() === email.toLowerCase() && u.isActive);
    if (user) {
      this.currentUser.set(user);
      this.router.navigate(['/dashboard']);
      return true;
    }
    return false;
  }

  logout() {
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }
}
