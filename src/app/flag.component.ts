import { Component, input } from '@angular/core';
import { Paese } from './cv';

const NOMI: Record<Paese, string> = {
  IT: 'Italy',
  ES: 'Spain',
  GB: 'United Kingdom',
  IE: 'Ireland',
  GI: 'Gibraltar',
};

/**
 * A small flag drawn in SVG: no images to download, sharp at any size, printed in the PDF too,
 * and it works on Windows (where emoji flags show up as two letters).
 */
@Component({
  selector: 'cv-flag',
  host: { class: 'cv-flag', role: 'img', '[attr.aria-label]': 'nome()', '[attr.title]': 'nome()' },
  template: `
    <svg width="18" height="12" viewBox="0 0 30 20" preserveAspectRatio="none" aria-hidden="true">
      @switch (paese()) {
        @case ('IT') {
          <rect width="10" height="20" fill="#009246" /><rect x="10" width="10" height="20" fill="#fff" />
          <rect x="20" width="10" height="20" fill="#ce2b37" />
        }
        @case ('IE') {
          <rect width="10" height="20" fill="#169b62" /><rect x="10" width="10" height="20" fill="#fff" />
          <rect x="20" width="10" height="20" fill="#ff883e" />
        }
        @case ('ES') {
          <rect width="30" height="20" fill="#c60b1e" /><rect y="5" width="30" height="10" fill="#ffc400" />
          <rect x="7" y="8" width="3" height="4" fill="#ad1519" />
        }
        @case ('GB') {
          <rect width="30" height="20" fill="#012169" />
          <path d="M0,0 L30,20 M30,0 L0,20" stroke="#fff" stroke-width="4" />
          <path d="M0,0 L30,20 M30,0 L0,20" stroke="#c8102e" stroke-width="1.5" />
          <path d="M15,0 V20 M0,10 H30" stroke="#fff" stroke-width="6" />
          <path d="M15,0 V20 M0,10 H30" stroke="#c8102e" stroke-width="3.5" />
        }
        @case ('GI') {
          <rect width="30" height="20" fill="#fff" stroke="#ddd" stroke-width="0.5" />
          <rect y="13.5" width="30" height="6.5" fill="#da000c" />
          <rect x="9" y="9.5" width="12" height="4" fill="#da000c" />
          <rect x="9" y="7.5" width="3" height="2" fill="#da000c" />
          <rect x="13.5" y="6.5" width="3" height="3" fill="#da000c" />
          <rect x="18" y="7.5" width="3" height="2" fill="#da000c" />
        }
      }
    </svg>
  `,
})
export class FlagComponent {
  readonly paese = input.required<Paese>();
  protected nome(): string {
    return NOMI[this.paese()];
  }
}
