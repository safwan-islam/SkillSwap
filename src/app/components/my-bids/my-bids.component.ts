import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { JobService, Proposal } from '../../services/job.service';

@Component({
  selector: 'app-my-bids',
  imports: [CommonModule, RouterLink],
  templateUrl: './my-bids.component.html',
  styleUrl: './my-bids.component.scss'
})
export class MyBidsComponent implements OnInit {
  proposals: Proposal[] = [];
  loading = false;
  errorMessage = '';
  withdrawingId = '';

  constructor(private readonly jobService: JobService) { }

  ngOnInit(): void {
    this.loading = true;
    this.jobService.getMyBids().subscribe({
      next: (res) => {
        this.proposals = res;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.error || 'Failed to load bids.';
      }
    });
  }

  withdrawBid(id: string): void {
    if (!confirm('Withdraw this proposal?')) return;
    this.withdrawingId = id;

    this.jobService.deleteProposal(id).subscribe({
      next: () => {
        this.proposals = this.proposals.filter(p => ((p as any)._id || p.id) !== id);
        this.withdrawingId = '';
      },
      error: (err) => {
        this.withdrawingId = '';
        alert(err.error?.error || 'Failed to withdraw bid.');
      }
    });
  }
}