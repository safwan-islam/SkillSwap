import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Job {
  id: string;
  _id?: string;
  title: string;
  description: string;
  budget: number;
  category: string;
  status: 'open' | 'in_progress' | 'completed';
  owner_id: string;
  freelancer_id?: string;
  owner?: UserSummary;
  freelancer?: UserSummary;
  created_at?: string;
}

export interface UserSummary {
  id: string;
  _id?: string;
  name: string;
  username: string;
  rating_avg: number;
}

export interface Proposal {
  id: string;
  _id?: string;
  job_id: string;
  freelancer_id: string;
  price: number;
  cover_letter: string;
  status: 'pending' | 'accepted' | 'rejected';
  created_at?: string;
  freelancer?: UserSummary;
  job?: Job;
}

export interface Review {
  id: string;
  _id?: string;
  job_id: string;
  reviewer_id: string;
  target_id: string;
  rating: number;
  comment?: string;
  created_at?: string;
  reviewer?: UserSummary;
}

export interface PlatformStats {
  total_users: number;
  active_jobs: number;
  total_value_moved: number;
}

@Injectable({
  providedIn: 'root'
})
export class JobService {

  API_URL = 'https://stingray-app-wxhhn.ondigitalocean.app';

  constructor(private readonly http: HttpClient) { }

  /* ── Jobs ── */
  searchJobs(filters: { status?: string; category?: string; min_budget?: number } = {}): Observable<Job[]> {
    return this.http.post<Job[]>(`${this.API_URL}/jobs/search`, filters);
  }

  createJob(title: string, description: string, budget: number, category: string): Observable<Job> {
    return this.http.post<Job>(`${this.API_URL}/jobs`, { title, description, budget, category });
  }

  getJobById(id: string): Observable<Job> {
    return this.http.get<Job>(`${this.API_URL}/jobs/${id}`);
  }

  updateJob(id: string, title: string, description: string, budget: number, category: string, status: string): Observable<Job> {
    return this.http.patch<Job>(`${this.API_URL}/jobs/${id}`, { title, description, budget, category, status });
  }

  completeJob(id: string): Observable<Job> {
    return this.http.patch<Job>(`${this.API_URL}/jobs/${id}/complete`, {});
  }

  getMyPostings(): Observable<Job[]> {
    return this.http.get<Job[]>(`${this.API_URL}/jobs/my-postings`);
  }

  /* ── Proposals ── */
  submitProposal(jobId: string, price: number, cover_letter: string): Observable<Proposal> {
    return this.http.post<Proposal>(`${this.API_URL}/jobs/${jobId}/proposals`, { price, cover_letter });
  }

  getJobProposals(jobId: string): Observable<Proposal[]> {
    return this.http.get<Proposal[]>(`${this.API_URL}/jobs/${jobId}/proposals`);
  }

  acceptProposal(proposalId: string): Observable<Proposal> {
    return this.http.patch<Proposal>(`${this.API_URL}/proposals/${proposalId}/accept`, {});
  }

  getMyBids(): Observable<Proposal[]> {
    return this.http.get<Proposal[]>(`${this.API_URL}/proposals/my-bids`);
  }

  deleteProposal(proposalId: string): Observable<unknown> {
    return this.http.delete(`${this.API_URL}/proposals/${proposalId}`);
  }

  /* ── Reviews ── */
  submitReview(jobId: string, target_id: string, rating: number, comment: string): Observable<Review> {
    return this.http.post<Review>(`${this.API_URL}/jobs/${jobId}/reviews`, { target_id, rating, comment });
  }

  getUserReviews(userId: string): Observable<Review[]> {
    return this.http.get<Review[]>(`${this.API_URL}/reviews/user/${userId}`);
  }

  /* ── Platform ── */
  getPlatformStats(): Observable<PlatformStats> {
    return this.http.get<PlatformStats>(`${this.API_URL}/platform/stats`);
  }
}