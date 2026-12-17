import { TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { CvComponent } from './cv.component';
import { CV } from './cv';
import { nomeFilePdf } from './cv-date';

describe('CvComponent', () => {
  afterEach(() => vi.restoreAllMocks());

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
    const righe = [...el.querySelectorAll('.cv-titolo .cv-riga')].map((r) => r.textContent?.trim());
    expect(righe).toEqual(CV.titolo);
    expect(el.querySelectorAll('.cv-contatti li').length).toBe(CV.contatti.length + 1); // + the place
  });

  it('renders one block per entry, so adding an entry to the arrays adds it to the page', async () => {
    const el: HTMLElement = (await render()).nativeElement;
    expect(el.querySelectorAll('.cv-voce').length).toBe(CV.esperienze.length);
    expect(el.querySelector('.cv-voce h3')?.textContent).toContain(CV.esperienze[0].ruolo);
  });

  it('shows flag and city symbol before each education entry', async () => {
    const el: HTMLElement = (await render()).nativeElement;
    const righe = [...el.querySelectorAll('section')].find((s) => s.querySelector('h2')?.textContent === 'Education')!
      .querySelectorAll('tr');

    expect(righe.length).toBe(CV.formazione.length);
    CV.formazione.forEach((f, i) => {
      expect(righe[i].querySelector('cv-flag')?.getAttribute('aria-label')).toBe(f.paese === 'IT' ? 'Italy' : 'Ireland');
      expect(righe[i].querySelector('.cv-simbolo')?.textContent).toBe(f.simbolo.emoji);
    });
  });

  it('shows the flags: Gibraltar and Spain for BVGroup, one per language', async () => {
    const el: HTMLElement = (await render()).nativeElement;
    const bvgroup = el.querySelectorAll('.cv-voce')[0];
    const bandiere = [...bvgroup.querySelectorAll('cv-flag')].map((f) => f.getAttribute('aria-label'));

    expect(bandiere).toEqual(['Gibraltar', 'Spain']);
    expect(el.querySelectorAll('cv-flag svg').length).toBeGreaterThanOrEqual(10);
  });

  it('the button prints the CV, without the button itself, as Name_CV_year_month', async () => {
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
    [...(fixture.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>('.cv-azioni button')]
      .find((b) => b.textContent?.includes('Download PDF'))!
      .click();
    await vi.advanceTimersByTimeAsync(3000); // the photo never loads in jsdom: the export waits 3 s at most
    vi.useRealTimers();

    expect(titolo).toBe(nomeFilePdf(CV.nome));
    expect(titolo).toMatch(/^Ciccotta_Andrea_CV_\d{4}_[A-Z][a-z]+$/);
    expect(html).toContain(CV.nome);
    expect(html).not.toContain('Download PDF');
  });

  it('"Edit" makes the texts editable, the PDF uses the edited text, "Reset changes" brings back cv.ts', async () => {
    const fixture = await render();
    const el: HTMLElement = fixture.nativeElement;
    const bottone = (testo: string) =>
      [...el.querySelectorAll<HTMLButtonElement>('.cv-azioni button')].find((b) => b.textContent?.includes(testo))!;

    expect(el.querySelector('[contenteditable]')).toBeNull();

    bottone('Edit').click();
    await fixture.whenStable();
    const titolo = el.querySelector<HTMLElement>('h1')!;
    expect(titolo.getAttribute('contenteditable')).toBe('plaintext-only');
    expect(el.querySelector('cv-flag[contenteditable]')).toBeNull(); // flags are not editable

    titolo.textContent = 'Andrea C.';
    titolo.dispatchEvent(new Event('input', { bubbles: true }));
    await fixture.whenStable();

    let html = '';
    const append = document.body.append.bind(document.body);
    vi.spyOn(document.body, 'append').mockImplementation((...nodi) => {
      append(...nodi);
      const win = (nodi[0] as HTMLIFrameElement).contentWindow!;
      win.focus = () => undefined;
      win.print = () => {
        html = win.document.body.innerHTML;
        win.dispatchEvent(new Event('afterprint'));
      };
    });
    vi.useFakeTimers();
    bottone('Download PDF').click();
    await vi.advanceTimersByTimeAsync(3000);
    vi.useRealTimers();
    expect(html).toContain('Andrea C.');
    expect(html).not.toContain('contenteditable');

    bottone('Reset changes').click();
    await fixture.whenStable();
    expect(el.querySelector('h1')?.textContent).toBe(CV.nome);
  });

  it('in edit mode technologies and contacts can be removed and added, "Reset changes" restores them', async () => {
    const fixture = await render();
    const el: HTMLElement = fixture.nativeElement;
    const bottone = (testo: string) =>
      [...el.querySelectorAll<HTMLButtonElement>('button')].find((b) => b.textContent?.includes(testo))!;
    const tag = () => el.querySelectorAll('.cv-voce')[0].querySelectorAll('.cv-tag li[data-id]');
    const contatti = () => el.querySelectorAll('.cv-contatti li[data-id]');
    const tagIniziali = CV.esperienze[0].tecnologie!.length;

    expect(el.querySelector('.cv-rimuovi, .cv-aggiungi')).toBeNull(); // only in edit mode

    bottone('Edit').click();
    await fixture.whenStable();

    (tag()[0].querySelector('.cv-rimuovi') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(tag().length).toBe(tagIniziali - 1);

    (el.querySelectorAll('.cv-voce')[0].querySelector('.cv-aggiungi') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(tag().length).toBe(tagIniziali);
    expect(tag()[tagIniziali - 1].textContent).toContain('New technology');

    (contatti()[0].querySelector('.cv-rimuovi') as HTMLButtonElement).click();
    bottone('Add contact').click();
    await fixture.whenStable();
    expect(contatti().length).toBe(CV.contatti.length);
    expect(contatti()[CV.contatti.length - 1].textContent).toContain('Label');

    bottone('Reset changes').click();
    await fixture.whenStable();
    expect(tag().length).toBe(tagIniziali);
    expect(contatti()[0].textContent).toContain(CV.contatti[0].etichetta);
    expect(el.querySelectorAll('.cv-contatti li[data-id]').length).toBe(CV.contatti.length);
  });
});
