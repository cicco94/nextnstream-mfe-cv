import { Component, ElementRef, ViewEncapsulation, viewChild } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { CV } from './cv';
import { esportaPdf } from './cv-export';
import { CV_STYLES } from './cv.styles';
import { FlagComponent } from './flag.component';

/** The CV page: all the content comes from cv.ts. */
@Component({
  selector: 'cv-page',
  imports: [FlagComponent, NgTemplateOutlet],
  templateUrl: './cv.component.html',
  styles: [CV_STYLES],
  // The same CSS is reused by the PDF export, so it must not depend on Angular's scoping attributes.
  // Every rule starts with .cv-page, so it doesn't leak into the shell.
  encapsulation: ViewEncapsulation.None,
})
export class CvComponent {
  protected readonly cv = CV;
  /**
   * Absolute URL of the photo, next to this micro-frontend's own files: inside the shell a relative
   * "photo.jpg" would point to nextnstream.web.app, where the file doesn't exist.
   */
  protected readonly fotoUrl = new URL(CV.foto, import.meta.url).href;
  protected readonly nomeFile = `CV_${CV.nome.split(' ').reverse().join('_')}`;

  private readonly pagina = viewChild.required<ElementRef<HTMLElement>>('pagina');

  esporta(): void {
    esportaPdf(this.pagina().nativeElement, this.nomeFile);
  }
}
