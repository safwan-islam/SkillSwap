import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  name = '';
  username = '';
  email = '';
  password = '';
  bio = '';
  skillInput = '';
  skills: string[] = [];
  errorMessage = '';
  suggestedUsername = '';
  submitting = false;

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router
  ) { }

  addSkill(): void {
    const s = this.skillInput.trim();
    if (s && !this.skills.includes(s)) {
      this.skills.push(s);
    }
    this.skillInput = '';
  }

  onSkillKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' || event.key === ',') {
      event.preventDefault();
      this.addSkill();
    }
  }

  removeSkill(skill: string): void {
    this.skills = this.skills.filter(s => s !== skill);
  }

  useSuggested(): void {
    this.username = this.suggestedUsername;
    this.suggestedUsername = '';
    this.errorMessage = '';
  }

  submit(): void {
    if (!this.name || !this.username || !this.email || !this.password || !this.bio) {
      this.errorMessage = 'Veuillez remplir tous les champs obligatoires.';
      return;
    }
    if (this.password.length < 8) {
      this.errorMessage = 'Le mot de passe doit contenir au moins 8 caractères.';
      return;
    }
    if (this.skills.length === 0) {
      this.errorMessage = 'Ajoutez au moins une compétence.';
      return;
    }

    this.submitting = true;
    this.errorMessage = '';
    this.suggestedUsername = '';

    this.authService.register(
      this.name, this.username, this.email, this.password, this.bio, this.skills
    ).subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.submitting = false;
        this.errorMessage = err.error?.error || 'Inscription échouée.';
        if (err.error?.suggested_username) {
          this.suggestedUsername = err.error.suggested_username;
        }
      }
    });
  }
}