import { Component, ElementRef, Injector, ViewEncapsulation, afterNextRender, inject, signal, viewChild } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { CV, Contatto } from './cv';
import { esportaPdf } from './cv-export';
import { nomeFilePdf } from './cv-date';
import { CV_STYLES } from './cv.styles';
import { FlagComponent } from './flag.component';
import { CV_MODIFICA, EditableDirective } from './editable.directive';

/** A list item with a stable id: removing one item doesn't rebuild (and lose the edited text of) the others */
type ConId<T> = T & { id: number };

/** The CV page: all the content comes from cv.ts. */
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
  private readonly injector = inject(Injector);
  private prossimoId = 0;
  /**
   * Absolute URL of the photo, next to this micro-frontend's own files: inside the shell a relative
   * "photo.jpg" would point to nextnstream.web.app, where the file doesn't exist.
   */
  protected readonly fotoUrl = new URL(CV.foto, import.meta.url).href;

  private readonly pagina = viewChild.required<ElementRef<HTMLElement>>('pagina');

  /** Edit mode: texts can be changed in place before downloading the PDF */
  protected readonly modifica = inject(CV_MODIFICA);
  /** True after the first change, to show "Reset changes" */
  protected readonly modificato = signal(false);
  /** Changing it rebuilds the content from cv.ts (see the @for in the template) */
  protected readonly versione = signal(0);

  /** Contacts and technologies can also be added and removed in edit mode: working copies of cv.ts */
  protected readonly contatti = signal(this.copiaContatti());
  /** One list of technologies per experience, in the same order as cv.esperienze */
  protected readonly tecnologie = signal(this.copiaTecnologie());

  ripristina(): void {
    this.contatti.set(this.copiaContatti());
    this.tecnologie.set(this.copiaTecnologie());
    this.versione.update((v) => v + 1);
    this.modificato.set(false);
  }

  rimuoviContatto(id: number): void {
    this.contatti.update((lista) => lista.filter((c) => c.id !== id));
    this.modificato.set(true);
  }

  aggiungiContatto(): void {
    const nuovo = this.conId<Contatto>({ etichetta: 'Label', valore: 'Value' });
    this.contatti.update((lista) => [...lista, nuovo]);
    this.modificato.set(true);
    this.scriviIn(nuovo.id);
  }

  rimuoviTecnologia(esperienza: number, id: number): void {
    this.tecnologie.update((liste) => liste.map((l, i) => (i === esperienza ? l.filter((t) => t.id !== id) : l)));
    this.modificato.set(true);
  }

  aggiungiTecnologia(esperienza: number): void {
    const nuova = this.conId({ testo: 'New technology' });
    this.tecnologie.update((liste) => liste.map((l, i) => (i === esperienza ? [...l, nuova] : l)));
    this.modificato.set(true);
    this.scriviIn(nuova.id);
  }

  private conId<T extends object>(valore: T): ConId<T> {
    return { ...valore, id: this.prossimoId++ };
  }

  private copiaContatti(): ConId<Contatto>[] {
    return CV.contatti.map((c) => this.conId(c));
  }

  private copiaTecnologie(): ConId<{ testo: string }>[][] {
    return CV.esperienze.map((e) => (e.tecnologie ?? []).map((testo) => this.conId({ testo })));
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

  esporta(): void {
    // computed at click time: e.g. Ciccotta_Andrea_CV_2026_December
    esportaPdf(this.pagina().nativeElement, nomeFilePdf(this.cv.nome));
  }
}
