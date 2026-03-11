import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { JobService, Job } from '../../services/job.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-job-list',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './job-list.component.html',
  styleUrl: './job-list.component.scss'
})
export class JobListComponent implements OnInit {
  allJobs: Job[] = [];
  jobs: Job[] = [];
  loading = false;
  isLoggedIn = false;

  filterStatus = '';
  filterCategory = '';
  filterMinBudget = '';
  filterSearch = '';

  /* Populated dynamically from actual API data */
  availableCategories: string[] = [];

  constructor(
    private readonly jobService: JobService,
    private readonly authService: AuthService,
    private readonly router: Router
  ) { }

  ngOnInit(): void {
    this.isLoggedIn = !!this.authService.getToken();
    this.loadAllJobs();
  }

  loadAllJobs(): void {
    this.loading = true;
    /* Load all jobs first — no filters — to extract real categories */
    this.jobService.searchJobs({}).subscribe({
      next: (res) => {
        this.allJobs = res;
        this.extractCategories(res);
        this.applyClientFilters();
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  extractCategories(jobs: Job[]): void {
    const seen = new Set<string>();
    jobs.forEach(j => {
      if (j.category && j.category.trim()) {
        seen.add(j.category.trim());
      }
    });
    this.availableCategories = Array.from(seen).sort();
  }

  applyClientFilters(): void {
    let filtered = [...this.allJobs];

    if (this.filterStatus) {
      filtered = filtered.filter(j => j.status === this.filterStatus);
    }
    if (this.filterCategory) {
      filtered = filtered.filter(j =>
        j.category?.toLowerCase() === this.filterCategory.toLowerCase()
      );
    }
    if (this.filterMinBudget) {
      filtered = filtered.filter(j => j.budget >= Number(this.filterMinBudget));
    }
    if (this.filterSearch.trim()) {
      const q = this.filterSearch.toLowerCase();
      filtered = filtered.filter(j =>
        j.title.toLowerCase().includes(q) ||
        j.description.toLowerCase().includes(q)
      );
    }

    this.jobs = filtered;
  }

  onFilterChange(): void {
    this.applyClientFilters();
  }

  selectCategory(cat: string): void {
    this.filterCategory = this.filterCategory === cat ? '' : cat;
    this.applyClientFilters();
  }

  resetFilters(): void {
    this.filterStatus = '';
    this.filterCategory = '';
    this.filterMinBudget = '';
    this.filterSearch = '';
    this.applyClientFilters();
  }

  get hasActiveFilters(): boolean {
    return !!(this.filterStatus || this.filterCategory || this.filterMinBudget || this.filterSearch.trim());
  }

  viewJob(id: string): void {
    this.router.navigate(['/jobs', id]);
  }
}
