import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { JobService, PlatformStats } from '../../services/job.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  stats: PlatformStats | null = null;
  isLoggedIn = false;

  constructor(
    private readonly jobService: JobService,
    private readonly authService: AuthService
  ) { }

  ngOnInit(): void {
    this.isLoggedIn = !!this.authService.getToken();
    this.jobService.getPlatformStats().subscribe({
      next: (res) => { this.stats = res; },
      error: () => { }
    });
  }
}
