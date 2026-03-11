import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { JobService } from '../../services/job.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-job-edit',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './job-edit.component.html',
  styleUrl: './job-edit.component.scss'
})
export class JobEditComponent {
  errorMessage = '';
  successMessage = '';
  submitting = false;
  jobId = '';

  form = {
    title: '',
    description: '',
    budget: '',
    category: '',
    status: 'open'
  };

  categories = [
    'Web Development', 'Mobile Development', 'Design', 'Writing',
    'Marketing', 'Data Science', 'DevOps', 'Video & Animation',
    'Audio', 'Translation', 'Other'
  ];

  statuses = ['open', 'in_progress', 'completed'];

  constructor(
    private readonly jobService: JobService,
    private readonly authService: AuthService,
    private readonly router: Router,
    private readonly route: ActivatedRoute
  ) {
    const id = this.route.snapshot.paramMap.get('id');
    this.jobId = id ?? '';

    if (!id) {
      this.router.navigate(['/jobs']);
      return;
    }

    this.jobService.getJobById(id).subscribe({
      next: (res) => {
        const currentUser = this.authService.getCurrentUser();
        if (res.owner_id !== currentUser?.id && res.owner_id !== (currentUser as any)?._id) {
          this.router.navigate(['/jobs', id]);
          return;
        }
        this.form = {
          title: res.title,
          description: res.description,
          budget: String(res.budget),
          category: res.category,
          status: res.status
        };
      },
      error: () => {
        this.router.navigate(['/jobs']);
      }
    });
  }

  submit(): void {
    if (!this.form.title.trim()) {
      this.errorMessage = 'Please fill in all the fields.';
      return;
    }
    this.submitting = true;
    this.errorMessage = '';

    this.jobService.updateJob(
      this.jobId,
      this.form.title,
      this.form.description,
      Number(this.form.budget),
      this.form.category,
      this.form.status
    ).subscribe({
      next: () => {
        this.submitting = false;
        this.successMessage = '✅ Job updated successfully!';
        setTimeout(() => this.router.navigate(['/jobs', this.jobId]), 1200);
      },
      error: (err) => {
        this.submitting = false;
        this.errorMessage = err.error?.error || 'Failed to update job.';
      }
    });
  }
}