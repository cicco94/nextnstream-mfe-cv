import { Directive, InjectionToken, WritableSignal, inject } from '@angular/core';

/** "Edit mode" of the CV page: provided by CvComponent, read by every editable text. */
export const CV_MODIFICA = new InjectionToken<WritableSignal<boolean>>('CV_MODIFICA');

/**
 * Makes a text editable in place while edit mode is on (<h1 cvEdit>...</h1>).
 * Changes stay in the page, so the PDF export (a copy of the page) includes them;
 * nothing is saved: a reload, or "Reset changes", brings back the texts of cv.ts.
 * 'plaintext-only' keeps out pasted formatting (bold, colors, fonts from other pages).
 */
@Directive({
  selector: '[cvEdit]',
  host: {
    '[attr.contenteditable]': "modifica() ? 'plaintext-only' : null",
    '[attr.spellcheck]': "modifica() ? 'true' : null",
  },
})
export class EditableDirective {
  protected readonly modifica = inject(CV_MODIFICA);
}
