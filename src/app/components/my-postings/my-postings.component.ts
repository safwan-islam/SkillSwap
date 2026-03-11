import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { JobService, Job } from '../../services/job.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-my-postings',
  imports: [CommonModule, RouterLink],
  templateUrl: './my-postings.component.html',
  styleUrl: './my-postings.component.scss'
})
export class MyPostingsComponent implements OnInit {
  jobs: Job[] = [];
  loading = false;

  constructor(
    private readonly jobService: JobService,
    private readonly authService: AuthService,
    private readonly router: Router
  ) { }

  ngOnInit(): void {
    this.loading = true;
    this.jobService.getMyPostings().subscribe({
      next: (res) => {
        this.jobs = res;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        if (err.status === 401) {
          this.authService.clearToken();
          this.router.navigate(['/login']);
        }
      }
    });
  }
}
