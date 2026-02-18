import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PlaylistsService } from '../data/playlists.service';
import { ViewModeService } from '../data/view-mode.service';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './main.html',
  styleUrl: './main.css',
  host: {
    '[class.alt-style]': 'altStyle()',
  }
})
export class Main {
  private playlistsService = inject(PlaylistsService);
  playlists = this.playlistsService.getAll();

  private view = inject(ViewModeService);
  altStyle = this.view.altStyle; // signal boolean
}
