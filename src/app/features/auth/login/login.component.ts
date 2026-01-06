
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  imports: [CommonModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);

  loginForm = this.fb.group({
    email: ['manager@test.com', [Validators.required, Validators.email]],
  });

  errorMessage = signal<string | null>(null);
  isLoading = signal(false);

  onSubmit() {
    this.errorMessage.set(null);
    if (this.loginForm.valid) {
      this.isLoading.set(true);
      const email = this.loginForm.value.email!;

      // Simulate API call
      setTimeout(() => {
        const success = this.authService.login(email);
        if (!success) {
          this.errorMessage.set('Invalid email. Try admin@test.com, manager@test.com, or user@test.com');
        }
        this.isLoading.set(false);
      }, 1000);
    }
  }
}
