import { Routes } from '@angular/router';
import { Main } from './main/main';
import { PlaylistDetail } from './playlist-detail/playlist-detail';
import { AuthPage } from './auth/auth.page';

export const routes: Routes = [
  { path: '', component: Main },
  { path: 'playlist/:id', component: PlaylistDetail },
  { path: 'auth', component: AuthPage },
];
