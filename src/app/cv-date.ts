/** Date helpers of the CV: everything is computed from "today", so nothing has to be updated by hand. */

/** Full years between the birth date and today (the birthday counts only once it has passed). */
export function calcolaEta(nascita: Date, oggi: Date = new Date()): number {
  const eta = oggi.getFullYear() - nascita.getFullYear();
  const compleannoPassato =
    oggi.getMonth() > nascita.getMonth() || (oggi.getMonth() === nascita.getMonth() && oggi.getDate() >= nascita.getDate());
  return compleannoPassato ? eta : eta - 1;
}

/**
 * 'Ciccotta Andrea' → 'Ciccotta_Andrea_CV_2026_December' (year and month of today, month in English).
 * The name can come from edit mode, so characters not allowed in file names are dropped;
 * with no name left the file is just 'CV_2026_December'.
 */
export function nomeFilePdf(nome: string, oggi: Date = new Date()): string {
  const mese = oggi.toLocaleString('en-US', { month: 'long' });
  const pulito = nome
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, ' ')
    .trim()
    .replace(/\s+/g, '_');
  return [pulito, 'CV', oggi.getFullYear(), mese].filter(Boolean).join('_');
}
