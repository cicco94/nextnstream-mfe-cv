import { TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { CvComponent } from './cv.component';
import { CV } from './cv';

describe('CvComponent', () => {
  async function render() {
    await TestBed.configureTestingModule({
      imports: [CvComponent],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();
    const fixture = TestBed.createComponent(CvComponent);
    await fixture.whenStable();
    return fixture;
  }

  it('shows name, title and contacts from cv.ts', async () => {
    const el: HTMLElement = (await render()).nativeElement;

    expect(el.querySelector('h1')?.textContent).toContain(CV.nome);
    expect(el.querySelector('.cv-titolo')?.textContent).toContain(CV.titolo);
    expect(el.querySelectorAll('.cv-contatti li').length).toBe(CV.contatti.length + 1); // + the place
  });

  it('renders one block per entry, so adding an entry to the arrays adds it to the page', async () => {
    const el: HTMLElement = (await render()).nativeElement;
    const blocchi = CV.esperienze.length + CV.certificazioni.length + CV.progetti.length + CV.riconoscimenti.length;

    expect(el.querySelectorAll('.cv-voce').length).toBe(blocchi);
    expect(el.querySelector('.cv-voce h3')?.textContent).toContain(CV.esperienze[0].ruolo);
  });

  it('shows the flags: Gibraltar and Spain for BVGroup, one per language', async () => {
    const el: HTMLElement = (await render()).nativeElement;
    const bvgroup = el.querySelectorAll('.cv-voce')[0];
    const bandiere = [...bvgroup.querySelectorAll('cv-flag')].map((f) => f.getAttribute('aria-label'));

    expect(bandiere).toEqual(['Gibraltar', 'Spain']);
    expect(el.querySelectorAll('cv-flag svg').length).toBeGreaterThanOrEqual(10);
  });

  it('the button prints the CV, without the button itself, as CV_Ciccotta_Andrea', async () => {
    const fixture = await render();
    let titolo = '';
    let html = '';
    const append = document.body.append.bind(document.body);
    vi.spyOn(document.body, 'append').mockImplementation((...nodi) => {
      append(...nodi);
      const win = (nodi[0] as HTMLIFrameElement).contentWindow!;
      win.focus = () => undefined;
      win.print = () => {
        titolo = document.title;
        html = win.document.body.innerHTML;
        win.dispatchEvent(new Event('afterprint'));
      };
    });

    vi.useFakeTimers();
    (fixture.nativeElement.querySelector('.cv-azioni button') as HTMLButtonElement).click();
    await vi.advanceTimersByTimeAsync(3000); // the photo never loads in jsdom: the export waits 3 s at most
    vi.useRealTimers();

    expect(titolo).toBe('CV_Ciccotta_Andrea');
    expect(html).toContain(CV.nome);
    expect(html).not.toContain('Download PDF');
  });
});
