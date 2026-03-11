import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface AuthResponse {
  token: string;
  access_token: string;
  user: User;
}

export interface User {
  id: string;
  _id?: string;
  name: string;
  username: string;
  email: string;
  bio: string;
  skills: string[];
  rating_avg: number;
  completed_jobs: number;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  API_URL = 'https://stingray-app-wxhhn.ondigitalocean.app';

  private currentUser: User | null = null;

  constructor(private readonly http: HttpClient) { }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_URL}/auth/login`, { email, password });
  }

  register(name: string, username: string, email: string, password: string, bio: string, skills: string[]): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_URL}/auth/register`, { name, username, email, password, bio, skills });
  }

  /* GET /users/me — refresh current user profile from API */
  getMe(): Observable<User> {
    return this.http.get<User>(`${this.API_URL}/users/me`).pipe(
      tap((user) => {
        this.currentUser = user;
        localStorage.setItem('skillswap_user', JSON.stringify(user));
      })
    );
  }

  setToken(token: string): void {
    localStorage.setItem('skillswap_token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('skillswap_token');
  }

  setCurrentUser(user: User): void {
    this.currentUser = user;
    localStorage.setItem('skillswap_user', JSON.stringify(user));
  }

  getCurrentUser(): User | null {
    if (this.currentUser) return this.currentUser;
    const stored = localStorage.getItem('skillswap_user');
    if (stored) {
      this.currentUser = JSON.parse(stored);
      return this.currentUser;
    }
    return null;
  }

  clearToken(): void {
    localStorage.removeItem('skillswap_token');
    localStorage.removeItem('skillswap_user');
    this.currentUser = null;
  }
}