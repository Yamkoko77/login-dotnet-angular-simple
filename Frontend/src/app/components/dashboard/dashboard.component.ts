import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  username: string = '';
  isLoading: boolean = true;
  error: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit() {
    // Check if user is authenticated
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login']);
      return;
    }

    // Get user info from /me endpoint
    this.authService.getMe().subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response.success && response.username) {
          this.username = response.username;
        } else {
          this.error = response.message || 'Failed to load user information';
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.error = error.error?.message || 'Failed to load user information';
        // If token is invalid, redirect to login
        if (error.status === 401) {
          this.authService.removeToken();
          this.router.navigate(['/login']);
        }
      }
    });
  }

  logout() {
    this.authService.removeToken();
    this.router.navigate(['/login']);
  }
}

