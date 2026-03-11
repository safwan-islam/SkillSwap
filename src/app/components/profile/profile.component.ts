import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { UserService } from '../../services/user.service';
import { JobService, Review } from '../../services/job.service';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  imports: [CommonModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent implements OnInit {
  user: User | null = null;
  reviews: Review[] = [];
  loading = false;
  errorMessage = '';
  isOwnProfile = false;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly userService: UserService,
    private readonly jobService: JobService,
    private readonly authService: AuthService
  ) { }

  ngOnInit(): void {
    const username = this.route.snapshot.paramMap.get('username');
    if (!username) return;

    this.loading = true;
    this.userService.getProfile(username).subscribe({
      next: (res) => {
        this.user = res;
        this.loading = false;
        const me = this.authService.getCurrentUser();
        this.isOwnProfile = me?.username === username;
        this.loadReviews((res as any)._id || res.id);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.error || 'User not found.';
      }
    });
  }

  loadReviews(userId: string): void {
    this.jobService.getUserReviews(userId).subscribe({
      next: (res) => { this.reviews = res; },
      error: () => { }
    });
  }

  getStarArray(rating: number): number[] {
    return Array(Math.round(rating || 0)).fill(0);
  }

  getEmptyStarArray(rating: number): number[] {
    return Array(5 - Math.round(rating || 0)).fill(0);
  }
}