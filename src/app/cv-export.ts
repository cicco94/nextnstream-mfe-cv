import { CV_PRINT_STYLES, CV_STYLES } from './cv.styles';

/**
 * Exports the CV as PDF with the browser's own print engine: no libraries, same fonts, flags and colors
 * as the page. It prints a copy of the page in a hidden iframe (so the shell's menu and bars are not
 * included) and the browser offers "Save as PDF", with the file name taken from the title.
 */
export function esportaPdf(pagina: HTMLElement, nomeFile: string): void {
  const copia = pagina.cloneNode(true) as HTMLElement;
  copia.querySelectorAll('.cv-no-export').forEach((el) => el.remove());
  // the PDF shows the edited texts, but not the edit-mode outlines
  copia.classList.remove('cv-modifica');
  copia.querySelectorAll('[contenteditable]').forEach((el) => el.removeAttribute('contenteditable'));
  copia.querySelectorAll('[spellcheck]').forEach((el) => el.removeAttribute('spellcheck'));

  const iframe = document.createElement('iframe');
  iframe.setAttribute('aria-hidden', 'true');
  iframe.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden';
  document.body.append(iframe);

  const doc = iframe.contentDocument;
  const win = iframe.contentWindow;
  if (!doc || !win) {
    iframe.remove();
    return;
  }
  doc.open();
  doc.write(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${nomeFile}</title>` +
      `<style>${CV_STYLES}${CV_PRINT_STYLES}</style></head><body>${copia.outerHTML}</body></html>`,
  );
  doc.close();

  const titoloOriginale = document.title;
  let pulito = false;
  const pulisci = () => {
    if (pulito) return;
    pulito = true;
    document.title = titoloOriginale;
    iframe.remove();
  };

  // Print once the photo is loaded (otherwise it would be missing from the PDF), waiting 3 seconds at most
  const immagini = Array.from(doc.images).map((img) =>
    img.complete ? Promise.resolve() : new Promise<void>((ok) => (img.onload = img.onerror = () => ok())),
  );
  const massimo = new Promise<void>((ok) => setTimeout(ok, 3000));
  void Promise.race([Promise.all(immagini), massimo]).then(() => {
    document.title = nomeFile; // Chrome and Edge use the page title as the PDF file name
    win.addEventListener('afterprint', pulisci, { once: true });
    win.focus();
    win.print();
    setTimeout(pulisci, 60_000); // safety net for browsers that don't fire afterprint
  });
}
