import { Component, ElementRef, Injector, ViewEncapsulation, WritableSignal, afterNextRender, inject, signal, viewChild } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { CV, Contatto, Cv, Paese, Simbolo, Voce } from './cv';
import { esportaPdf } from './cv-export';
import { nomeFilePdf } from './cv-date';
import { CV_STYLES } from './cv.styles';
import { FlagComponent, NOMI_PAESI } from './flag.component';
import { CV_MODIFICA, EditableDirective } from './editable.directive';
import { EMOJI } from './emoji';

/** A list item with a stable id: moving or removing one item doesn't rebuild (and lose the edited text of) the others */
type ConId<T> = T & { id: number };
type Testo = ConId<{ testo: string }>;

/** Working copies of cv.ts: what edit mode adds, removes and reorders. Esperienza = an experience or an interest */
export interface Esperienza {
  id: number;
  ruolo: string;
  periodo?: string;
  luogo?: { testo: string; paesi: Paese[] };
  link?: { testo: string; href: string };
  descrizione?: string;
  punti: Testo[];
  tecnologie: Testo[];
}
export type Formazione = ConId<Cv['formazione'][number]>;
export type Lingua = ConId<Cv['lingue'][number]>;
export interface Hobby {
  id: number;
  categoria: string;
  simbolo: Simbolo;
  paesi: Paese[];
  voci: Testo[];
}
/** Rows with a list of flags and an emoji: education and hobbies */
type ConBandiere = { id: number; paesi: Paese[] };
type ConSimbolo = { id: number; simbolo: Simbolo };

/** The biggest photo accepted by "Change photo" */
const FOTO_MAX_BYTE = 5 * 1024 * 1024;

/** The CV page: all the content comes from cv.ts; in edit mode it can be changed before downloading the PDF. */
@Component({
  selector: 'cv-page',
  imports: [FlagComponent, NgTemplateOutlet, EditableDirective],
  // one "edit mode" signal for the page, shared with every [cvEdit] text
  providers: [{ provide: CV_MODIFICA, useFactory: () => signal(false) }],
  templateUrl: './cv.component.html',
  styles: [CV_STYLES],
  // The same CSS is reused by the PDF export, so it must not depend on Angular's scoping attributes.
  // Every rule starts with .cv-page, so it doesn't leak into the shell.
  encapsulation: ViewEncapsulation.None,
})
export class CvComponent {
  protected readonly cv = CV;
  protected readonly paesi = Object.entries(NOMI_PAESI)
    .map(([codice, nome]) => ({ codice: codice as Paese, nome }))
    .sort((a, b) => a.nome.localeCompare(b.nome, 'en'));
  protected readonly emoji = EMOJI;
  private readonly injector = inject(Injector);
  private prossimoId = 0;

  /**
   * Absolute URL of the photo, next to this micro-frontend's own files: inside the shell a relative
   * "photo.jpg" would point to nextnstream.web.app, where the file doesn't exist.
   */
  private readonly fotoOriginale = new URL(CV.foto, import.meta.url).href;

  private readonly pagina = viewChild.required<ElementRef<HTMLElement>>('pagina');

  /** Edit mode: texts can be changed in place before downloading the PDF */
  protected readonly modifica = inject(CV_MODIFICA);
  /** True after the first change, to show "Reset changes" */
  protected readonly modificato = signal(false);
  /** Changing it rebuilds the content from cv.ts (see the @for in the template) */
  protected readonly versione = signal(0);

  protected readonly foto = signal(this.fotoOriginale);
  protected readonly erroreFoto = signal('');
  protected readonly contatti = signal(this.copiaContatti());
  protected readonly interessi = signal(this.copiaVoci(CV.interessi));
  protected readonly esperienze = signal(this.copiaVoci(CV.esperienze));
  protected readonly formazione = signal(this.copiaFormazione());
  protected readonly lingue = signal(this.copiaLingue());
  protected readonly hobby = signal(this.copiaHobby());
  /** The quote can be removed for an application, and brought back */
  protected readonly conCitazione = signal(true);

  ripristina(): void {
    this.foto.set(this.fotoOriginale);
    this.erroreFoto.set('');
    this.contatti.set(this.copiaContatti());
    this.interessi.set(this.copiaVoci(CV.interessi));
    this.esperienze.set(this.copiaVoci(CV.esperienze));
    this.formazione.set(this.copiaFormazione());
    this.lingue.set(this.copiaLingue());
    this.hobby.set(this.copiaHobby());
    this.conCitazione.set(true);
    this.versione.update((v) => v + 1);
    this.modificato.set(false);
  }

  esporta(): void {
    // computed at click time from the name on the page (it may have been changed in edit mode)
    // and today's date: e.g. Ciccotta_Andrea_CV_2026_December
    const pagina = this.pagina().nativeElement;
    const nome = pagina.querySelector('h1')?.textContent ?? this.cv.nome;
    esportaPdf(pagina, nomeFilePdf(nome));
  }

  // ---------- generic list operations, used by every section ----------

  protected rimuovi<T extends { id: number }>(lista: WritableSignal<T[]>, id: number): void {
    lista.update((l) => l.filter((x) => x.id !== id));
    this.modificato.set(true);
  }

  /** delta -1 = up, +1 = down */
  protected sposta<T extends { id: number }>(lista: WritableSignal<T[]>, id: number, delta: -1 | 1): void {
    lista.update((l) => {
      const da = l.findIndex((x) => x.id === id);
      const a = da + delta;
      if (da < 0 || a < 0 || a >= l.length) return l;
      const copia = [...l];
      [copia[da], copia[a]] = [copia[a], copia[da]];
      return copia;
    });
    this.modificato.set(true);
  }

  private aggiorna<T extends { id: number }>(lista: WritableSignal<T[]>, id: number, cambia: (x: T) => T): void {
    lista.update((l) => l.map((x) => (x.id === id ? cambia(x) : x)));
    this.modificato.set(true);
  }

  /** New items of a section go on top (the latest experience first); contacts and tags go at the end */
  private aggiungi<T extends { id: number }>(lista: WritableSignal<T[]>, nuovo: T, inCima: boolean): void {
    lista.update((l) => (inCima ? [nuovo, ...l] : [...l, nuovo]));
    this.modificato.set(true);
    this.scriviIn(nuovo.id);
  }

  // ---------- sections ----------

  mostraCitazione(visibile: boolean): void {
    this.conCitazione.set(visibile);
    this.modificato.set(true);
  }

  aggiungiContatto(): void {
    this.aggiungi(this.contatti, this.conId<Contatto>({ etichetta: 'Label', valore: 'Value' }), false);
  }

  aggiungiEsperienza(): void {
    this.aggiungi(
      this.esperienze,
      {
        id: this.nuovoId(),
        ruolo: 'Role at Company - Product or sector',
        periodo: `${new Date().getFullYear()} – present`,
        luogo: { testo: 'City, Country', paesi: ['IT'] },
        descrizione: 'What you built, the decisions you made and the results.',
        punti: [],
        tecnologie: [this.testo('Technology')],
      },
      true,
    );
  }

  aggiungiInteresse(): void {
    this.aggiungi(
      this.interessi,
      {
        id: this.nuovoId(),
        ruolo: 'Interest - Project or topic',
        descrizione: 'What you explore and what you built with it.',
        punti: [],
        tecnologie: [this.testo('Technology')],
      },
      true,
    );
  }

  aggiungiFormazione(): void {
    this.aggiungi(
      this.formazione,
      this.conId<Cv['formazione'][number]>({
        ente: 'Institution', titolo: 'Degree or certification', periodo: `${new Date().getFullYear()}`,
        paesi: ['IT'], simbolo: this.simbolo('🎓'),
      }),
      true,
    );
  }

  aggiungiLingua(): void {
    this.aggiungi(this.lingue, this.conId<Cv['lingue'][number]>({ lingua: 'Language', livello: 'Level', paese: 'GB' }), true);
  }

  aggiungiHobby(): void {
    this.aggiungi(
      this.hobby,
      { id: this.nuovoId(), categoria: 'Category', simbolo: this.simbolo('⭐'), paesi: [], voci: [this.testo('Hobby or interest')] },
      true,
    );
  }

  /** Technologies, bullet points and hobby lines: lists inside a row */
  protected rimuoviDa<T extends { id: number }>(lista: WritableSignal<T[]>, riga: number, campo: 'tecnologie' | 'punti' | 'voci', id: number): void {
    this.aggiorna(lista, riga, (x) => ({ ...x, [campo]: (x as unknown as Record<string, Testo[]>)[campo].filter((t) => t.id !== id) }));
  }

  protected aggiungiIn<T extends { id: number }>(lista: WritableSignal<T[]>, riga: number, campo: 'tecnologie' | 'punti' | 'voci', segnaposto: string): void {
    const nuovo = this.testo(segnaposto);
    this.aggiorna(lista, riga, (x) => ({ ...x, [campo]: [...(x as unknown as Record<string, Testo[]>)[campo], nuovo] }));
    this.scriviIn(nuovo.id);
  }

  // ---------- flags and emoji (menus in edit mode) ----------

  protected cambiaPaese<T extends { id: number; paese: Paese }>(lista: WritableSignal<T[]>, id: number, evento: Event): void {
    const paese = (evento.target as HTMLSelectElement).value as Paese;
    this.aggiorna(lista, id, (x) => ({ ...x, paese }));
  }

  protected cambiaSimbolo<T extends ConSimbolo>(lista: WritableSignal<T[]>, id: number, evento: Event): void {
    const scelto = EMOJI.find((e) => e.emoji === (evento.target as HTMLSelectElement).value);
    if (scelto) this.aggiorna(lista, id, (x) => ({ ...x, simbolo: scelto }));
  }

  /** Flags of an education or hobby row */
  protected rimuoviPaese<T extends ConBandiere>(lista: WritableSignal<T[]>, id: number, indice: number): void {
    this.aggiorna(lista, id, (x) => ({ ...x, paesi: x.paesi.filter((_, i) => i !== indice) }));
  }

  protected aggiungiPaese<T extends ConBandiere>(lista: WritableSignal<T[]>, id: number, evento: Event): void {
    const select = evento.target as HTMLSelectElement;
    const paese = select.value as Paese;
    select.value = ''; // back to "+ flag", ready for another one
    if (paese) this.aggiorna(lista, id, (x) => ({ ...x, paesi: [...x.paesi, paese] }));
  }

  /** Flags of an experience or interest place */
  protected rimuoviBandiera(lista: WritableSignal<Esperienza[]>, esperienza: number, indice: number): void {
    this.aggiorna(lista, esperienza, (e) =>
      e.luogo ? { ...e, luogo: { ...e.luogo, paesi: e.luogo.paesi.filter((_, i) => i !== indice) } } : e,
    );
  }

  protected aggiungiBandiera(lista: WritableSignal<Esperienza[]>, esperienza: number, evento: Event): void {
    const select = evento.target as HTMLSelectElement;
    const paese = select.value as Paese;
    select.value = '';
    if (!paese) return;
    this.aggiorna(lista, esperienza, (e) => ({
      ...e,
      luogo: { testo: e.luogo?.testo ?? '', paesi: [...(e.luogo?.paesi ?? []), paese] },
    }));
  }

  // ---------- photo ----------

  protected cambiaFoto(evento: Event): void {
    const input = evento.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = ''; // the same file can be chosen again later
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      this.erroreFoto.set('Choose an image (JPG, PNG, WebP).');
      return;
    }
    if (file.size > FOTO_MAX_BYTE) {
      this.erroreFoto.set('The image is too big: 5 MB at most.');
      return;
    }
    const lettore = new FileReader();
    lettore.onload = () => {
      this.foto.set(lettore.result as string); // data: URL, stays in the browser and goes into the PDF
      this.erroreFoto.set('');
      this.modificato.set(true);
    };
    lettore.readAsDataURL(file);
  }

  // ---------- copies of cv.ts ----------

  private nuovoId(): number {
    return this.prossimoId++;
  }

  private conId<T extends object>(valore: T): ConId<T> {
    return { ...valore, id: this.nuovoId() };
  }

  private testo(testo: string): Testo {
    return this.conId({ testo });
  }

  private copiaContatti(): ConId<Contatto>[] {
    return CV.contatti.map((c) => this.conId(c));
  }

  /** Experiences and interests: same shape */
  private copiaVoci(voci: Voce[]): Esperienza[] {
    return voci.map((e) => ({
      id: this.nuovoId(),
      ruolo: e.ruolo,
      periodo: e.periodo,
      luogo: e.luogo ? { testo: e.luogo.testo, paesi: [...e.luogo.paesi] } : undefined,
      link: e.link,
      descrizione: e.descrizione,
      punti: (e.punti ?? []).map((p) => this.testo(p)),
      tecnologie: (e.tecnologie ?? []).map((t) => this.testo(t)),
    }));
  }

  private copiaFormazione(): Formazione[] {
    return CV.formazione.map((f) => this.conId({ ...f, paesi: [...f.paesi] }));
  }

  private copiaLingue(): Lingua[] {
    return CV.lingue.map((l) => this.conId(l));
  }

  private copiaHobby(): Hobby[] {
    return CV.hobby.map((h) => ({ ...h, id: this.nuovoId(), paesi: [...h.paesi], voci: h.voci.map((v) => this.testo(v)) }));
  }

  private simbolo(emoji: string): Simbolo {
    return EMOJI.find((e) => e.emoji === emoji) ?? EMOJI[0];
  }

  /** After adding an item: puts the cursor in its first text, with the placeholder selected, ready to type */
  private scriviIn(id: number): void {
    afterNextRender(
      () => {
        const testo = this.pagina().nativeElement.querySelector<HTMLElement>(`[data-id="${id}"] [contenteditable]`);
        if (!testo) return;
        testo.focus();
        const selezione = window.getSelection();
        const intervallo = document.createRange();
        intervallo.selectNodeContents(testo);
        selezione?.removeAllRanges();
        selezione?.addRange(intervallo);
      },
      { injector: this.injector },
    );
  }
}
