import { Injectable, signal } from '@angular/core';

export interface PlaylistComment {
  playlistId: number;
  username: string;
  text: string;
  createdAt: string; // string (lo puedes cambiar)
}

const LS_COMMENTS = 'yml_comments_v1';

function load(): PlaylistComment[] {
  try { return JSON.parse(localStorage.getItem(LS_COMMENTS) || '[]'); } catch { return []; }
}
function persist(comments: PlaylistComment[]) {
  localStorage.setItem(LS_COMMENTS, JSON.stringify(comments));
}

@Injectable({ providedIn: 'root' })
export class CommentsService {
  private all = signal<PlaylistComment[]>(load());

  forPlaylist(playlistId: number): PlaylistComment[] {
    return this.all().filter(c => c.playlistId === playlistId);
  }

  mine(playlistId: number, username: string | null | undefined): PlaylistComment | undefined {
    if (!username) return undefined;
    return this.all().find(c => c.playlistId === playlistId && c.username === username);
  }

  createOne(playlistId: number, username: string, text: string) {
    const t = (text || '').trim();
    if (!t) return;

    // 1 comentario por usuario y playlist: si existe, NO crea otro
    const existing = this.mine(playlistId, username);
    if (existing) return;

    const next: PlaylistComment = {
      playlistId,
      username,
      text: t,
      createdAt: new Date().toISOString(),
    };
    const updated = [next, ...this.all()];
    this.all.set(updated);
    persist(updated);
  }

  deleteMine(playlistId: number, username: string) {
    const updated = this.all().filter(c => !(c.playlistId === playlistId && c.username === username));
    this.all.set(updated);
    persist(updated);
  }
}
