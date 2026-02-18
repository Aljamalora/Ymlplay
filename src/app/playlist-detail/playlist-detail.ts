import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormControl, Validators } from '@angular/forms';
import { PlaylistsService } from '../data/playlists.service';
import { AuthService } from '../data/auth.service';
import { CommentsService } from '../data/comments.service';

@Component({
  selector: 'app-playlist-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './playlist-detail.html',
  styleUrl: './playlist-detail.css',
})
export class PlaylistDetail {
  private route = inject(ActivatedRoute);
  private playlists = inject(PlaylistsService);
  private auth = inject(AuthService);
  private comments = inject(CommentsService);

  playlistId = Number(this.route.snapshot.paramMap.get('id'));
  playlist = this.playlists.getById(this.playlistId);

  view = signal<'songs' | 'comments'>('songs');

  user = this.auth.user;
  list = computed(() => this.comments.forPlaylist(this.playlistId));
  mine = computed(() => this.comments.mine(this.playlistId, this.user()?.username));

  commentCtrl = new FormControl('', { nonNullable: true, validators: [Validators.required] });

  createComment() {
    const u = this.user();
    if (!u) return;
    this.comments.createOne(this.playlistId, u.username, this.commentCtrl.value);
    this.commentCtrl.setValue('');
  }

  deleteMyComment() {
    const u = this.user();
    if (!u) return;
    this.comments.deleteMine(this.playlistId, u.username);
  }
}
