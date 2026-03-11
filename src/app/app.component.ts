import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'skillswap';

  constructor(private readonly authService: AuthService) { }

  ngOnInit(): void {
    /* On app startup, if token exists, refresh user profile from /users/me
       This ensures data is fresh and token is still valid */
    if (this.authService.getToken()) {
      this.authService.getMe().subscribe({
        error: () => {
          /* Token expired or invalid — clearToken() is called by interceptor */
        }
      });
    }
  }
}
