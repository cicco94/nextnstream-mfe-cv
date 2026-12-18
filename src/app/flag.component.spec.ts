import { Component, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FlagComponent, NOMI_PAESI } from './flag.component';
import { Paese } from './cv';

@Component({
  imports: [FlagComponent],
  template: `@for (p of paesi; track p) { <cv-flag [paese]="p" /> }`,
})
class TutteLeBandiere {
  readonly paesi = Object.keys(NOMI_PAESI) as Paese[];
}

describe('FlagComponent', () => {
  it('draws every country of the list, with its name for screen readers', async () => {
    await TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] }).compileComponents();
    const fixture = TestBed.createComponent(TutteLeBandiere);
    await fixture.whenStable();
    const bandiere = [...(fixture.nativeElement as HTMLElement).querySelectorAll('cv-flag')];

    expect(bandiere.length).toBe(Object.keys(NOMI_PAESI).length);
    for (const b of bandiere) {
      expect(b.querySelector('svg')!.children.length).toBeGreaterThan(0); // a drawing for every code
      expect(b.getAttribute('aria-label')).toBeTruthy();
    }
  });
});
