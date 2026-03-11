import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { JobListComponent } from './components/job-list/job-list.component';
import { JobDetailComponent } from './components/job-detail/job-detail.component';
import { JobCreateComponent } from './components/job-create/job-create.component';
import { JobEditComponent } from './components/job-edit/job-edit.component';
import { MyPostingsComponent } from './components/my-postings/my-postings.component';
import { MyBidsComponent } from './components/my-bids/my-bids.component';
import { ProfileComponent } from './components/profile/profile.component';
import { authGuard } from './guards/auth.guard';
import { guestGuard } from './guards/guest.guard';

export const routes: Routes = [
  { path: '',          component: HomeComponent },
  { path: 'home',      component: HomeComponent },
  { path: 'login',     component: LoginComponent,    canActivate: [guestGuard] },
  { path: 'register',  component: RegisterComponent, canActivate: [guestGuard] },
  { path: 'jobs',      component: JobListComponent },
  { path: 'jobs/new',  component: JobCreateComponent,  canActivate: [authGuard] },
  { path: 'jobs/my-postings', component: MyPostingsComponent, canActivate: [authGuard] },
  { path: 'jobs/:id',  component: JobDetailComponent,  canActivate: [authGuard] },
  { path: 'jobs/:id/edit', component: JobEditComponent, canActivate: [authGuard] },
  { path: 'my-bids',   component: MyBidsComponent,     canActivate: [authGuard] },
  { path: 'profile/:username', component: ProfileComponent },
  { path: '**', redirectTo: '' }
];