import { ComponentFixture, TestBed } from '@angular/core/testing';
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

  it('shows the personal interests right after the experience: agentic AI and micro-frontends', async () => {
    const el: HTMLElement = (await render()).nativeElement;
    const titoli = [...el.querySelectorAll('section h2')].map((h) => h.textContent);
    expect(titoli.slice(0, 4)).toEqual(['Professional profile', 'Professional experience', 'Personal interests', 'Education']);

    const interessi = el.querySelectorAll('.cv-interesse');
    expect(interessi.length).toBe(1);
    expect(interessi[0].querySelector('h3')?.textContent).toBe(CV.interessi[0].ruolo);
    expect(interessi[0].textContent).toContain('score-agent');
    expect(interessi[0].textContent).toContain('micro-frontend');
  });

  it('shows flag and city symbol before each education entry', async () => {
    const el: HTMLElement = (await render()).nativeElement;
    const righe = [...el.querySelectorAll('section')].find((s) => s.querySelector('h2')?.textContent === 'Education')!
      .querySelectorAll('tr');

    expect(righe.length).toBe(CV.formazione.length);
    CV.formazione.forEach((f, i) => {
      expect([...righe[i].querySelectorAll('cv-flag')].map((b) => b.getAttribute('aria-label')))
        .toEqual(f.paesi.map((p) => (p === 'IT' ? 'Italy' : 'Ireland')));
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

  /** Clicks "Download PDF" and returns the file name (document.title) and the printed HTML */
  async function esportaECattura(fixture: ComponentFixture<CvComponent>): Promise<{ titolo: string; html: string }> {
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
    return { titolo, html };
  }

  it('the button prints the CV, without the button itself, as Name_CV_year_month', async () => {
    const { titolo, html } = await esportaECattura(await render());

    expect(titolo).toBe(nomeFilePdf(CV.nome));
    expect(titolo).toMatch(/^Ciccotta_Andrea_CV_\d{4}_[A-Z][a-z]+$/);
    expect(html).toContain(CV.nome);
    expect(html).not.toContain('Download PDF');
  });

  it('the file name follows the name changed in edit mode', async () => {
    const fixture = await render();
    (fixture.nativeElement as HTMLElement).querySelector('h1')!.textContent = 'Rossi Mario';

    const { titolo } = await esportaECattura(fixture);
    expect(titolo).toBe(nomeFilePdf('Rossi Mario'));
    expect(titolo).toMatch(/^Rossi_Mario_CV_/);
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

  describe('edit mode: rows of the sections', () => {
    async function inModifica() {
      const fixture = await render();
      const el: HTMLElement = fixture.nativeElement;
      const bottone = (testo: string) =>
        [...el.querySelectorAll<HTMLButtonElement>('button')].find((b) => b.textContent?.includes(testo))!;
      bottone('Edit').click();
      await fixture.whenStable();
      const sezione = (titolo: string) =>
        [...el.querySelectorAll('section')].find((s) => s.querySelector('h2')?.textContent === titolo)!;
      return { fixture, el, bottone, sezione };
    }

    it('adds a new experience on top, moves it down and removes it', async () => {
      const { fixture, el, bottone } = await inModifica();
      const ruoli = () => [...el.querySelectorAll('.cv-voce h3')].map((h) => h.textContent?.trim());

      bottone('Add experience').click();
      await fixture.whenStable();
      expect(ruoli().length).toBe(CV.esperienze.length + 1);
      expect(ruoli()[0]).toContain('Role at Company');

      (el.querySelectorAll('.cv-voce')[0].querySelector('[aria-label="Move experience down"]') as HTMLButtonElement).click();
      await fixture.whenStable();
      expect(ruoli()[0]).toBe(CV.esperienze[0].ruolo);
      expect(ruoli()[1]).toContain('Role at Company');

      (el.querySelectorAll('.cv-voce')[1].querySelector('[aria-label="Remove experience"]') as HTMLButtonElement).click();
      await fixture.whenStable();
      expect(ruoli()).toEqual(CV.esperienze.map((e) => e.ruolo));
    });

    it('the first row cannot go up and the last cannot go down', async () => {
      const { el, sezione } = await inModifica();
      const righe = sezione('Languages').querySelectorAll('tr');

      expect((righe[0].querySelector('[aria-label="Move language up"]') as HTMLButtonElement).disabled).toBe(true);
      expect((righe[righe.length - 1].querySelector('[aria-label="Move language down"]') as HTMLButtonElement).disabled).toBe(true);
      expect(el).toBeTruthy();
    });

    it('adds education, languages and hobbies on top and removes any row', async () => {
      const { fixture, bottone, sezione } = await inModifica();

      bottone('Add education').click();
      bottone('Add language').click();
      bottone('Add hobby').click();
      await fixture.whenStable();

      expect(sezione('Education').querySelectorAll('tr').length).toBe(CV.formazione.length + 1);
      expect(sezione('Education').querySelector('tr')?.textContent).toContain('Institution');
      expect(sezione('Languages').querySelector('tr')?.textContent).toContain('Language');
      expect(sezione('Hobbies & interests').querySelector('tr')?.textContent).toContain('Category');

      (sezione('Hobbies & interests').querySelectorAll('tr')[1].querySelector('[aria-label="Remove hobby"]') as HTMLButtonElement).click();
      await fixture.whenStable();
      expect(sezione('Hobbies & interests').querySelectorAll('tr').length).toBe(CV.hobby.length);
    });

    it('changes flag and emoji from the menus', async () => {
      const { fixture, sezione } = await inModifica();
      const riga = () => sezione('Education').querySelector('tr')!;
      const bandiere = () => [...riga().querySelectorAll('cv-flag')].map((b) => b.getAttribute('aria-label'));
      const menuBandiera = riga().querySelector<HTMLSelectElement>('[aria-label="Add a flag"]')!;
      const menuEmoji = riga().querySelector<HTMLSelectElement>('[aria-label="Symbol"]')!;

      menuBandiera.value = 'GB';
      menuBandiera.dispatchEvent(new Event('change'));
      menuEmoji.value = '💂';
      menuEmoji.dispatchEvent(new Event('change'));
      await fixture.whenStable();
      expect(bandiere()).toEqual(['Italy', 'United Kingdom']);
      expect(riga().querySelector('.cv-simbolo')?.textContent).toBe('💂');

      riga().querySelector<HTMLButtonElement>('[aria-label="Remove flag"]')!.click();
      await fixture.whenStable();
      expect(bandiere()).toEqual(['United Kingdom']);
    });

    it('hobbies start with their icons and can get flags', async () => {
      const { fixture, sezione } = await inModifica();
      const riga = () => sezione('Hobbies & interests').querySelector('tr')!;
      expect([...sezione('Hobbies & interests').querySelectorAll('.cv-simbolo')].map((s) => s.textContent)).toEqual(['🥋', '🎮']);
      expect(riga().querySelector('cv-flag')).toBeNull();

      const menuBandiera = riga().querySelector<HTMLSelectElement>('[aria-label="Add a flag"]')!;
      menuBandiera.value = 'IT';
      menuBandiera.dispatchEvent(new Event('change'));
      await fixture.whenStable();
      expect(riga().querySelector('cv-flag')?.getAttribute('aria-label')).toBe('Italy');
      expect(menuBandiera.value).toBe('');
    });

    it('changes the photo with an image chosen from the computer', async () => {
      const { fixture, el } = await inModifica();
      const input = el.querySelector<HTMLInputElement>('input[type=file]')!;
      const file = new File([new Uint8Array([137, 80, 78, 71])], 'me.png', { type: 'image/png' });
      Object.defineProperty(input, 'files', { value: [file] });

      input.dispatchEvent(new Event('change'));
      await new Promise((r) => setTimeout(r, 50)); // FileReader is asynchronous
      await fixture.whenStable();

      expect(el.querySelector<HTMLImageElement>('.cv-foto')?.src).toMatch(/^data:image\/png/);
    });

    it('rejects a file that is not an image', async () => {
      const { fixture, el } = await inModifica();
      const input = el.querySelector<HTMLInputElement>('input[type=file]')!;
      Object.defineProperty(input, 'files', { value: [new File(['x'], 'cv.txt', { type: 'text/plain' })] });

      input.dispatchEvent(new Event('change'));
      await fixture.whenStable();

      expect(el.querySelector('.cv-errore')?.textContent).toContain('Choose an image');
    });
  });

  it('in edit mode the quote can be removed and added back', async () => {
    const fixture = await render();
    const el: HTMLElement = fixture.nativeElement;
    const bottone = (testo: string) =>
      [...el.querySelectorAll<HTMLButtonElement>('button')].find((b) => b.textContent?.includes(testo));

    bottone('Edit')!.click();
    await fixture.whenStable();
    el.querySelector<HTMLButtonElement>('[aria-label="Remove quote"]')!.click();
    await fixture.whenStable();
    expect(el.querySelector('.cv-citazione')).toBeNull();

    bottone('Add quote')!.click();
    await fixture.whenStable();
    expect(el.querySelector('.cv-citazione')?.textContent).toContain(CV.citazione);
  });
});
