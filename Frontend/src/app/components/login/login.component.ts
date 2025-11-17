import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  message: string = '';
  isLoading: boolean = false;

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    if (!this.username || !this.password) {
      this.message = 'Please fill in all fields';
      return;
    }

    this.isLoading = true;
    this.message = '';

    this.authService
      .login({
        username: this.username,
        password: this.password,
      })
      .subscribe({
        next: (response) => {
          this.isLoading = false;
          if (response.success) {
            // Store token
            if (response.token) {
              this.authService.setToken(response.token);
            }
            // Store username
            if (response.username) {
              localStorage.setItem('username', response.username);
            }
            this.message = 'Login successful! Redirecting...';
            // Redirect to dashboard
            setTimeout(() => {
              this.router.navigate(['/dashboard']);
            }, 1000);
          } else {
            this.message = response.message;
          }
        },
        error: (error) => {
          this.isLoading = false;
          this.message = error.error?.message || 'Login failed. Please try again.';
        },
      });
  }
}
