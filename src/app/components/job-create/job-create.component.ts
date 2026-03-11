import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { JobService } from '../../services/job.service';

@Component({
  selector: 'app-job-create',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './job-create.component.html',
  styleUrl: './job-create.component.scss'
})
export class JobCreateComponent {
  errorMessage = '';
  submitting = false;

  form = {
    title: '',
    description: '',
    budget: '',
    category: ''
  };

  categories = [
    'Web Development', 'Mobile Development', 'Design', 'Writing',
    'Marketing', 'Data Science', 'DevOps', 'Video & Animation',
    'Audio', 'Translation', 'Other'
  ];

  constructor(
    private readonly jobService: JobService,
    private readonly router: Router
  ) { }

  submit(): void {
    if (!this.form.title.trim() || !this.form.description.trim() ||
        !this.form.budget || !this.form.category) {
      this.errorMessage = 'Please fill in all the fields.';
      return;
    }
    this.submitting = true;
    this.errorMessage = '';

    this.jobService.createJob(
      this.form.title,
      this.form.description,
      Number(this.form.budget),
      this.form.category
    ).subscribe({
      next: (res: any) => {
        this.submitting = false;
        console.log(res);
        const jobId = res._id || res.id || res.job?._id || res.job?.id;
        if (jobId) {
          this.router.navigate(['/jobs', jobId]);
        } else {
          this.router.navigate(['/jobs/my-postings']);
        }
      },
      error: (err) => {
        this.submitting = false;
        this.errorMessage = err.error?.error || 'Failed to create job.';
      }
    });
  }
}