import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ViewModeService } from '../data/view-mode.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private view = inject(ViewModeService);

  toggleStyle() {
    this.view.toggle();
  }
}
