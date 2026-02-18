import { Injectable, signal } from '@angular/core';

export type User = { username: string };

const LS_USER = 'yml_user_v1';
const LS_USERS = 'yml_users_v1';

function loadUsers(): Record<string, string> {
  try { return JSON.parse(localStorage.getItem(LS_USERS) || '{}'); } catch { return {}; }
}
function saveUsers(users: Record<string, string>) {
  localStorage.setItem(LS_USERS, JSON.stringify(users));
}
function loadCurrentUser(): User | null {
  try { return JSON.parse(localStorage.getItem(LS_USER) || 'null'); } catch { return null; }
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  user = signal<User | null>(loadCurrentUser());

  register(username: string, password: string): { ok: true } | { ok: false; error: string } {
    username = (username || '').trim();
    if (!username || !password) return { ok: false, error: 'Usuario y contraseña son obligatorios.' };

    const users = loadUsers();
    if (users[username]) return { ok: false, error: 'Ese usuario ya existe.' };

    users[username] = password; // demo
    saveUsers(users);

    const u = { username };
    localStorage.setItem(LS_USER, JSON.stringify(u));
    this.user.set(u);
    return { ok: true };
  }

  login(username: string, password: string): { ok: true } | { ok: false; error: string } {
    username = (username || '').trim();
    const users = loadUsers();
    if (!users[username] || users[username] !== password) {
      return { ok: false, error: 'Credenciales inválidas.' };
    }

    const u = { username };
    localStorage.setItem(LS_USER, JSON.stringify(u));
    this.user.set(u);
    return { ok: true };
  }

  logout() {
    localStorage.removeItem(LS_USER);
    this.user.set(null);
  }
}
