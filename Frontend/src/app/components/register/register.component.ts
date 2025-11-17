import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  username: string = '';
  password: string = '';
  confirmPassword: string = '';
  message: string = '';
  isLoading: boolean = false;

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    if (!this.username || !this.password || !this.confirmPassword) {
      this.message = 'Please fill in all fields';
      return;
    }

    if (this.password.length < 6) {
      this.message = 'Password must be at least 6 characters';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.message = 'Passwords do not match';
      return;
    }

    this.isLoading = true;
    this.message = '';

    this.authService
      .register({
        username: this.username,
        password: this.password,
      })
      .subscribe({
        next: (response) => {
          this.isLoading = false;
          if (response.success) {
            this.message = 'Registration successful! Redirecting to login...';
            setTimeout(() => {
              this.router.navigate(['/login']);
            }, 1500);
          } else {
            this.message = response.message;
          }
        },
        error: (error) => {
          this.isLoading = false;
          this.message = error.error?.message || 'Registration failed. Please try again.';
        },
      });
  }
}
