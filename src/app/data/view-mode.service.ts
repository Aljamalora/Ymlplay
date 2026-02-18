import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ViewModeService {
  altStyle = signal(false);

  toggle() {
    this.altStyle.update(v => !v);
  }

  set(value: boolean) {
    this.altStyle.set(value);
  }
}
