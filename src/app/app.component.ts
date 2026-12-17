import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/** Root component for standalone mode only (the shell never loads this). */
@Component({
  selector: 'cv-root',
  imports: [RouterOutlet],
  template: `
    <div class="dev-banner">cv · standalone dev mode (see README: "See it inside the shell")</div>
    <div class="page"><router-outlet /></div>
  `,
  styles: `
    .dev-banner { padding: 8px 16px; font-size: 12px; background: #fde68a; }
    .page { padding: 24px; }
  `,
})
export class AppComponent {}
