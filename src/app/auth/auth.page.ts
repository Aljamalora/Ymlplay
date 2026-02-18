import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../data/auth.service';

@Component({
  selector: 'app-auth-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './auth.page.html',
  styleUrl: './auth.page.css',
})
export class AuthPage {
  private auth = inject(AuthService);
  private router = inject(Router);

  user = this.auth.user; // signal<User|null>

  mode = signal<'login' | 'register'>('login');
  error = signal<string | null>(null);

  form = new FormGroup({
    username: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  setMode(m: 'login' | 'register') {
    this.mode.set(m);
    this.error.set(null);
  }

  private resetUi() {
    this.error.set(null);
    this.form.reset({ username: '', password: '' });
    this.form.markAsPristine();
    this.form.markAsUntouched();
  }

  submit() {
    this.error.set(null);
    if (this.form.invalid) return;

    const { username, password } = this.form.getRawValue();
    const res = this.mode() === 'login'
      ? this.auth.login(username, password)
      : this.auth.register(username, password);

    if (!res.ok) {
      this.error.set(res.error);
      return;
    }

    this.resetUi();
    this.router.navigateByUrl('/');
  }

  logout() {
    this.auth.logout();
    this.resetUi();
  }
}
