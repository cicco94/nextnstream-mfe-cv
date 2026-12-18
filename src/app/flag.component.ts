import { Component, input } from '@angular/core';
import { Paese } from './cv';

/** Name of each flag: used for accessibility and for the flag menus in edit mode */
export const NOMI_PAESI: Record<Paese, string> = {
  IT: 'Italy',
  IE: 'Ireland',
  ES: 'Spain',
  GB: 'United Kingdom',
  GI: 'Gibraltar',
  FR: 'France',
  DE: 'Germany',
  NL: 'Netherlands',
  BE: 'Belgium',
  AT: 'Austria',
  PL: 'Poland',
  UA: 'Ukraine',
  RU: 'Russia',
  PT: 'Portugal',
  CH: 'Switzerland',
  SE: 'Sweden',
  NO: 'Norway',
  DK: 'Denmark',
  FI: 'Finland',
  GR: 'Greece',
  US: 'United States',
  CA: 'Canada',
  MX: 'Mexico',
  BR: 'Brazil',
  TR: 'Türkiye',
  AE: 'United Arab Emirates',
  IN: 'India',
  CN: 'China',
  JP: 'Japan',
  KR: 'South Korea',
  AU: 'Australia',
};

/**
 * A small flag drawn in SVG: no images to download, sharp at any size, printed in the PDF too,
 * and it works on Windows (where emoji flags show up as two letters). The drawings are simplified
 * (no detailed coats of arms) so they stay readable at 18×12 px.
 * To add a country: its code in `Paese` (cv.ts), its name above, its drawing below (viewBox 30×20).
 */
@Component({
  selector: 'cv-flag',
  host: { class: 'cv-flag', role: 'img', '[attr.aria-label]': 'nome()', '[attr.title]': 'nome()' },
  template: `
    <svg width="18" height="12" viewBox="0 0 30 20" preserveAspectRatio="none" aria-hidden="true">
      @switch (paese()) {
        @case ('IT') {
          <rect width="10" height="20" fill="#009246" /><rect x="10" width="10" height="20" fill="#fff" /><rect x="20" width="10" height="20" fill="#ce2b37" />
        }
        @case ('IE') {
          <rect width="10" height="20" fill="#169b62" /><rect x="10" width="10" height="20" fill="#fff" /><rect x="20" width="10" height="20" fill="#ff883e" />
        }
        @case ('ES') {
          <rect width="30" height="20" fill="#c60b1e" /><rect y="5" width="30" height="10" fill="#ffc400" /><rect x="7" y="8" width="3" height="4" fill="#ad1519" />
        }
        @case ('GB') {
          <rect width="30" height="20" fill="#012169" /><path d="M0,0 L30,20 M30,0 L0,20" stroke="#fff" stroke-width="4" /><path d="M0,0 L30,20 M30,0 L0,20" stroke="#c8102e" stroke-width="1.5" /><path d="M15,0 V20 M0,10 H30" stroke="#fff" stroke-width="6" /><path d="M15,0 V20 M0,10 H30" stroke="#c8102e" stroke-width="3.5" />
        }
        @case ('GI') {
          <rect width="30" height="20" fill="#fff" stroke="#ddd" stroke-width="0.5" /><rect y="13.5" width="30" height="6.5" fill="#da000c" /><rect x="9" y="9.5" width="12" height="4" fill="#da000c" /><rect x="9" y="7.5" width="3" height="2" fill="#da000c" /><rect x="13.5" y="6.5" width="3" height="3" fill="#da000c" /><rect x="18" y="7.5" width="3" height="2" fill="#da000c" />
        }
        @case ('FR') {
          <rect width="10" height="20" fill="#002395" /><rect x="10" width="10" height="20" fill="#fff" /><rect x="20" width="10" height="20" fill="#ed2939" />
        }
        @case ('DE') {
          <rect width="30" height="7" fill="#000" /><rect y="6.67" width="30" height="6.67" fill="#dd0000" /><rect y="13.33" width="30" height="6.67" fill="#ffce00" />
        }
        @case ('NL') {
          <rect width="30" height="7" fill="#ae1c28" /><rect y="6.67" width="30" height="6.67" fill="#fff" /><rect y="13.33" width="30" height="6.67" fill="#21468b" />
        }
        @case ('BE') {
          <rect width="10" height="20" fill="#000" /><rect x="10" width="10" height="20" fill="#fdda24" /><rect x="20" width="10" height="20" fill="#ef3340" />
        }
        @case ('AT') {
          <rect width="30" height="7" fill="#ed2939" /><rect y="6.67" width="30" height="6.67" fill="#fff" /><rect y="13.33" width="30" height="6.67" fill="#ed2939" />
        }
        @case ('PL') {
          <rect width="30" height="20" fill="#fff" stroke="#ddd" stroke-width="0.5" /><rect y="10" width="30" height="10" fill="#dc143c" />
        }
        @case ('UA') {
          <rect width="30" height="10" fill="#0057b7" /><rect y="10" width="30" height="10" fill="#ffd700" />
        }
        @case ('RU') {
          <rect width="30" height="20" fill="#fff" stroke="#ddd" stroke-width="0.5" /><rect y="6.67" width="30" height="6.67" fill="#0039a6" /><rect y="13.33" width="30" height="6.67" fill="#d52b1e" />
        }
        @case ('PT') {
          <rect width="12" height="20" fill="#046a38" /><rect x="12" width="18" height="20" fill="#da291c" /><circle cx="12" cy="10" r="3.6" fill="#ffcc00" /><rect x="10.6" y="8.2" width="2.8" height="3.4" rx="0.4" fill="#fff" stroke="#da291c" stroke-width="0.5" />
        }
        @case ('CH') {
          <rect width="30" height="20" fill="#da291c" /><rect x="13" y="4" width="4" height="12" fill="#fff" /><rect x="9" y="8" width="12" height="4" fill="#fff" />
        }
        @case ('SE') {
          <rect width="30" height="20" fill="#006aa7" /><rect x="9" width="4" height="20" fill="#fecc00" /><rect y="8" width="30" height="4" fill="#fecc00" />
        }
        @case ('NO') {
          <rect width="30" height="20" fill="#ba0c2f" /><rect x="8" width="6" height="20" fill="#fff" /><rect y="7" width="30" height="6" fill="#fff" /><rect x="9.5" width="3" height="20" fill="#00205b" /><rect y="8.5" width="30" height="3" fill="#00205b" />
        }
        @case ('DK') {
          <rect width="30" height="20" fill="#c8102e" /><rect x="9" width="3" height="20" fill="#fff" /><rect y="8.5" width="30" height="3" fill="#fff" />
        }
        @case ('FI') {
          <rect width="30" height="20" fill="#fff" stroke="#ddd" stroke-width="0.5" /><rect x="8.5" width="5" height="20" fill="#002f6c" /><rect y="7.5" width="30" height="5" fill="#002f6c" />
        }
        @case ('GR') {
          <rect y="0.00" width="30" height="2.27" fill="#0d5eaf" /><rect y="2.22" width="30" height="2.27" fill="#fff" /><rect y="4.44" width="30" height="2.27" fill="#0d5eaf" /><rect y="6.67" width="30" height="2.27" fill="#fff" /><rect y="8.89" width="30" height="2.27" fill="#0d5eaf" /><rect y="11.11" width="30" height="2.27" fill="#fff" /><rect y="13.33" width="30" height="2.27" fill="#0d5eaf" /><rect y="15.56" width="30" height="2.27" fill="#fff" /><rect y="17.78" width="30" height="2.27" fill="#0d5eaf" /><rect width="11.11" height="11.11" fill="#0d5eaf" /><rect x="4.44" width="2.22" height="11.11" fill="#fff" /><rect y="4.44" width="11.11" height="2.22" fill="#fff" />
        }
        @case ('US') {
          <rect y="0.00" width="30" height="1.59" fill="#b22234" /><rect y="1.54" width="30" height="1.59" fill="#fff" /><rect y="3.08" width="30" height="1.59" fill="#b22234" /><rect y="4.62" width="30" height="1.59" fill="#fff" /><rect y="6.15" width="30" height="1.59" fill="#b22234" /><rect y="7.69" width="30" height="1.59" fill="#fff" /><rect y="9.23" width="30" height="1.59" fill="#b22234" /><rect y="10.77" width="30" height="1.59" fill="#fff" /><rect y="12.31" width="30" height="1.59" fill="#b22234" /><rect y="13.85" width="30" height="1.59" fill="#fff" /><rect y="15.38" width="30" height="1.59" fill="#b22234" /><rect y="16.92" width="30" height="1.59" fill="#fff" /><rect y="18.46" width="30" height="1.59" fill="#b22234" /><rect width="12" height="10.77" fill="#3c3b6e" /><circle cx="2" cy="2" r="0.6" fill="#fff" /><circle cx="2" cy="5.4" r="0.6" fill="#fff" /><circle cx="2" cy="8.8" r="0.6" fill="#fff" /><circle cx="4.7" cy="2" r="0.6" fill="#fff" /><circle cx="4.7" cy="5.4" r="0.6" fill="#fff" /><circle cx="4.7" cy="8.8" r="0.6" fill="#fff" /><circle cx="7.3" cy="2" r="0.6" fill="#fff" /><circle cx="7.3" cy="5.4" r="0.6" fill="#fff" /><circle cx="7.3" cy="8.8" r="0.6" fill="#fff" /><circle cx="10" cy="2" r="0.6" fill="#fff" /><circle cx="10" cy="5.4" r="0.6" fill="#fff" /><circle cx="10" cy="8.8" r="0.6" fill="#fff" />
        }
        @case ('CA') {
          <rect width="30" height="20" fill="#fff" /><rect width="7.5" height="20" fill="#d80621" /><rect x="22.5" width="7.5" height="20" fill="#d80621" /><polygon points="15,3.5 16.2,6 17.8,5.2 17.2,8.6 19.6,7.2 19,9 21,9.4 18.6,11.8 19.2,13 15.6,12.4 15.6,16 14.4,16 14.4,12.4 10.8,13 11.4,11.8 9,9.4 11,9 10.4,7.2 12.8,8.6 12.2,5.2 13.8,6" fill="#d80621" />
        }
        @case ('MX') {
          <rect width="10" height="20" fill="#006847" /><rect x="10" width="10" height="20" fill="#fff" /><rect x="20" width="10" height="20" fill="#ce1126" /><circle cx="15" cy="10" r="2" fill="#8c5a2b" /><circle cx="15" cy="10" r="1" fill="#006847" />
        }
        @case ('BR') {
          <rect width="30" height="20" fill="#009b3a" /><polygon points="3,10 15,2.5 27,10 15,17.5" fill="#fedf00" /><circle cx="15" cy="10" r="4.5" fill="#002776" /><path d="M10.6,9.2 Q15,8.2 19.4,10.4" stroke="#fff" stroke-width="0.6" fill="none" />
        }
        @case ('TR') {
          <rect width="30" height="20" fill="#e30a17" /><circle cx="11.5" cy="10" r="5" fill="#fff" /><circle cx="12.8" cy="10" r="4" fill="#e30a17" /><polygon points="15.40,10.00 16.92,9.51 16.92,7.91 17.86,9.20 19.38,8.71 18.44,10.00 19.38,11.29 17.86,10.80 16.92,12.09 16.92,10.49" fill="#fff" />
        }
        @case ('AE') {
          <rect x="8" width="22" height="6.67" fill="#009739" /><rect x="8" y="6.67" width="22" height="6.67" fill="#fff" /><rect x="8" y="13.33" width="22" height="6.67" fill="#000" /><rect width="8" height="20" fill="#ef3340" />
        }
        @case ('IN') {
          <rect width="30" height="7" fill="#ff9933" /><rect y="6.67" width="30" height="6.67" fill="#fff" /><rect y="13.33" width="30" height="6.67" fill="#138808" /><circle cx="15" cy="10" r="2.5" fill="none" stroke="#000080" stroke-width="0.6" /><circle cx="15" cy="10" r="0.6" fill="#000080" />
        }
        @case ('CN') {
          <rect width="30" height="20" fill="#de2910" /><polygon points="5.00,2.00 5.67,4.07 7.85,4.07 6.09,5.35 6.76,7.43 5.00,6.15 3.24,7.43 3.91,5.35 2.15,4.07 4.33,4.07" fill="#ffde00" /><polygon points="10.00,1.00 10.22,1.69 10.95,1.69 10.36,2.12 10.59,2.81 10.00,2.38 9.41,2.81 9.64,2.12 9.05,1.69 9.78,1.69" fill="#ffde00" /><polygon points="12.00,3.00 12.22,3.69 12.95,3.69 12.36,4.12 12.59,4.81 12.00,4.38 11.41,4.81 11.64,4.12 11.05,3.69 11.78,3.69" fill="#ffde00" /><polygon points="12.00,6.00 12.22,6.69 12.95,6.69 12.36,7.12 12.59,7.81 12.00,7.38 11.41,7.81 11.64,7.12 11.05,6.69 11.78,6.69" fill="#ffde00" /><polygon points="10.00,8.00 10.22,8.69 10.95,8.69 10.36,9.12 10.59,9.81 10.00,9.38 9.41,9.81 9.64,9.12 9.05,8.69 9.78,8.69" fill="#ffde00" />
        }
        @case ('JP') {
          <rect width="30" height="20" fill="#fff" stroke="#ddd" stroke-width="0.5" /><circle cx="15" cy="10" r="6" fill="#bc002d" />
        }
        @case ('KR') {
          <rect width="30" height="20" fill="#fff" stroke="#ddd" stroke-width="0.5" /><circle cx="15" cy="10" r="4.5" fill="#0047a0" /><path d="M10.5,10 A4.5,4.5 0 0 1 19.5,10 Z" fill="#cd2e3a" /><rect x="4" y="4" width="3" height="0.6" fill="#000" transform="rotate(-33.7 5.5 4.3)" /><rect x="23" y="4" width="3" height="0.6" fill="#000" transform="rotate(33.7 24.5 4.3)" /><rect x="4" y="15.4" width="3" height="0.6" fill="#000" transform="rotate(33.7 5.5 15.700000000000001)" /><rect x="23" y="15.4" width="3" height="0.6" fill="#000" transform="rotate(-33.7 24.5 15.700000000000001)" />
        }
        @case ('AU') {
          <rect width="30" height="20" fill="#012169" /><svg width="15" height="10" viewBox="0 0 30 20"><rect width="30" height="20" fill="#012169" /><path d="M0,0 L30,20 M30,0 L0,20" stroke="#fff" stroke-width="4" /><path d="M0,0 L30,20 M30,0 L0,20" stroke="#c8102e" stroke-width="1.5" /><path d="M15,0 V20 M0,10 H30" stroke="#fff" stroke-width="6" /><path d="M15,0 V20 M0,10 H30" stroke="#c8102e" stroke-width="3.5" /></svg><polygon points="7.50,12.80 7.86,14.24 9.22,13.63 8.32,14.81 9.64,15.49 8.16,15.52 8.45,16.98 7.50,15.84 6.55,16.98 6.84,15.52 5.36,15.49 6.68,14.81 5.78,13.63 7.14,14.24" fill="#fff" /><polygon points="22.50,2.80 22.70,3.59 23.44,3.25 22.95,3.90 23.67,4.27 22.86,4.29 23.02,5.08 22.50,4.46 21.98,5.08 22.14,4.29 21.33,4.27 22.05,3.90 21.56,3.25 22.30,3.59" fill="#fff" /><polygon points="19.00,8.30 19.20,9.09 19.94,8.75 19.45,9.40 20.17,9.77 19.36,9.79 19.52,10.58 19.00,9.96 18.48,10.58 18.64,9.79 17.83,9.77 18.55,9.40 18.06,8.75 18.80,9.09" fill="#fff" /><polygon points="26.00,6.80 26.20,7.59 26.94,7.25 26.45,7.90 27.17,8.27 26.36,8.29 26.52,9.08 26.00,8.46 25.48,9.08 25.64,8.29 24.83,8.27 25.55,7.90 25.06,7.25 25.80,7.59" fill="#fff" /><polygon points="22.50,14.80 22.70,15.59 23.44,15.25 22.95,15.90 23.67,16.27 22.86,16.29 23.02,17.08 22.50,16.46 21.98,17.08 22.14,16.29 21.33,16.27 22.05,15.90 21.56,15.25 22.30,15.59" fill="#fff" /><polygon points="24.00,11.40 24.13,11.81 24.57,11.81 24.22,12.07 24.35,12.49 24.00,12.23 23.65,12.49 23.78,12.07 23.43,11.81 23.87,11.81" fill="#fff" />
        }
      }
    </svg>
  `,
})
export class FlagComponent {
  readonly paese = input.required<Paese>();
  protected nome(): string {
    return NOMI_PAESI[this.paese()];
  }
}
