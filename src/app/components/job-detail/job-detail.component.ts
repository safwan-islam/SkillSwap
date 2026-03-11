import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { JobService, Job, Proposal, Review } from '../../services/job.service';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-job-detail',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './job-detail.component.html',
  styleUrl: './job-detail.component.scss'
})
export class JobDetailComponent {
  job: Job | null = null;
  proposals: Proposal[] = [];
  reviews: Review[] = [];
  currentUser: User | null = null;
  loading = false;
  actionLoading = false;
  actionError = '';

  /* Proposal form */
  propPrice = '';
  propCoverLetter = '';
  propError = '';
  propSuccess = false;
  propLoading = false;

  /* Review form — target_id is auto-computed */
  revRating = 0;
  revComment = '';
  revError = '';
  revSuccess = false;
  revLoading = false;

  get isOwner(): boolean {
    return !!this.currentUser && !!this.job && this.job.owner_id === this.currentUser.id;
  }

  get isFreelancer(): boolean {
    return !!this.currentUser && !!this.job && this.job.freelancer_id === this.currentUser.id;
  }

  /* Auto-compute the review target: if I'm the owner → target is freelancer, and vice versa */
  get reviewTargetId(): string {
    if (!this.job || !this.currentUser) return '';
    if (this.isOwner) return this.job.freelancer_id ?? '';
    if (this.isFreelancer) return this.job.owner_id;
    return '';
  }

  get reviewTargetName(): string {
    if (!this.job) return '';
    if (this.isOwner) return this.job.freelancer?.name ?? 'le freelance';
    if (this.isFreelancer) return this.job.owner?.name ?? 'le client';
    return '';
  }

  get canSubmitProposal(): boolean {
    return !this.isOwner && this.job?.status === 'open' && !!this.currentUser;
  }

  get canComplete(): boolean {
    return (this.isOwner || this.isFreelancer) && this.job?.status === 'in_progress';
  }

  get canReview(): boolean {
    return (this.isOwner || this.isFreelancer) &&
           this.job?.status === 'completed' &&
           !!this.reviewTargetId;
  }

  constructor(
    private readonly jobService: JobService,
    private readonly authService: AuthService,
    private readonly router: Router,
    private readonly route: ActivatedRoute
  ) {
    this.currentUser = this.authService.getCurrentUser();
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.router.navigate(['/jobs']);
      return;
    }

    this.loading = true;
    this.jobService.getJobById(id).subscribe({
      next: (res) => {
        this.job = res;
        this.loading = false;

        /* Load proposals when owner AND job is open OR in_progress */
        if (this.isOwner && (res.status === 'open' || res.status === 'in_progress')) {
          this.loadProposals(id);
        }
        if (res.status === 'completed') {
          this.loadReviews();
        }
      },
      error: (err) => {
        this.loading = false;
        if (err.status === 404) {
          this.router.navigate(['/jobs']);
        }
      }
    });
  }

  loadProposals(jobId: string): void {
    this.jobService.getJobProposals(jobId).subscribe({
      next: (res) => { this.proposals = res; },
      error: () => { }
    });
  }

  loadReviews(): void {
    if (!this.job) return;

    const ownerId = this.job.owner_id;
    const freelancerId = this.job.freelancer_id;

    this.jobService.getUserReviews(ownerId).subscribe({
      next: (res) => {
        const ownerReviews = res.filter(r => r.job_id === ((this.job as any)!._id || this.job!.id));
        this.reviews = [...ownerReviews];

        if (freelancerId) {
          this.jobService.getUserReviews(freelancerId).subscribe({
            next: (res2) => {
              const freelancerReviews = res2.filter(r => r.job_id === ((this.job as any)!._id || this.job!.id));
              const existingIds = new Set(this.reviews.map(r => (r as any)._id || r.id));
              freelancerReviews.forEach(r => {
                if (!existingIds.has((r as any)._id || r.id)) this.reviews.push(r);
              });
            },
            error: () => {}
          });
        }
      },
      error: () => {}
    });
  }

  setRating(n: number): void {
    this.revRating = n;
  }

  submitProposal(): void {
    if (!this.propPrice || !this.propCoverLetter.trim()) {
      this.propError = 'Veuillez remplir tous les champs.';
      return;
    }
    this.propLoading = true;
    this.propError = '';

    this.jobService.submitProposal((this.job as any)!._id || this.job!.id, Number(this.propPrice), this.propCoverLetter).subscribe({
      next: () => {
        this.propLoading = false;
        this.propSuccess = true;
      },
      error: (err) => {
        this.propLoading = false;
        this.propError = err.error?.error || 'Échec de la soumission.';
      }
    });
  }

  acceptProposal(proposalId: string): void {
    this.actionLoading = true;
    this.actionError = '';

    this.jobService.acceptProposal(proposalId).subscribe({
      next: () => {
        this.actionLoading = false;
        /* Reload job to get updated status + freelancer info */
        this.jobService.getJobById((this.job as any)!._id || this.job!.id).subscribe(j => {
          this.job = j;
          this.proposals = [];
          /* Load proposals again (now showing accepted one) */
          this.loadProposals((j as any)._id || j.id);
        });
      },
      error: (err) => {
        this.actionLoading = false;
        this.actionError = err.error?.error || 'Impossible d\'accepter.';
      }
    });
  }

  completeJob(): void {
    this.actionLoading = true;
    this.actionError = '';

    this.jobService.completeJob((this.job as any)!._id || this.job!.id).subscribe({
      next: (res) => {
        this.job = res;
        this.actionLoading = false;
        this.loadReviews();
      },
      error: (err) => {
        this.actionLoading = false;
        this.actionError = err.error?.error || 'Impossible de terminer.';
      }
    });
  }

  submitReview(): void {
    if (this.revRating === 0) {
      this.revError = 'Veuillez sélectionner une note.';
      return;
    }
    if (!this.reviewTargetId) {
      this.revError = 'Cible de l\'avis introuvable.';
      return;
    }
    this.revLoading = true;
    this.revError = '';

    this.jobService.submitReview(
      (this.job as any)!._id || this.job!.id,
      this.reviewTargetId,
      this.revRating,
      this.revComment
    ).subscribe({
      next: () => {
        this.revLoading = false;
        this.revSuccess = true;
        this.loadReviews();
      },
      error: (err) => {
        this.revLoading = false;
        this.revError = err.error?.error || 'Échec de la soumission.';
      }
    });
  }

  getStars(n: number): number[] {
    return Array(Math.round(n)).fill(0);
  }
}