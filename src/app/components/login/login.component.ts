import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = '';
  submitting = false;

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router
  ) { }

  submit(): void {
    if (!this.email || !this.password) {
      this.errorMessage = 'Veuillez remplir tous les champs.';
      return;
    }
    this.submitting = true;
    this.errorMessage = '';

    this.authService.login(this.email, this.password).subscribe({
      next: (res) => {
        console.log(res);
        const token = res.token || res.access_token;
        this.authService.setToken(token);
        this.authService.setCurrentUser(res.user);
        this.authService.getMe().subscribe({
          next: () => this.router.navigate(['/jobs']),
          error: () => this.router.navigate(['/jobs'])
        });
      },
      error: (err) => {
        this.submitting = false;
        this.errorMessage = err.error?.error || 'Identifiants invalides.';
      }
    });
  }
}