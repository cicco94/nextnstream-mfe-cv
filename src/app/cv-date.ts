/** Date helpers of the CV: everything is computed from "today", so nothing has to be updated by hand. */

/** Full years between the birth date and today (the birthday counts only once it has passed). */
export function calcolaEta(nascita: Date, oggi: Date = new Date()): number {
  const eta = oggi.getFullYear() - nascita.getFullYear();
  const compleannoPassato =
    oggi.getMonth() > nascita.getMonth() || (oggi.getMonth() === nascita.getMonth() && oggi.getDate() >= nascita.getDate());
  return compleannoPassato ? eta : eta - 1;
}

/** 'Ciccotta Andrea' → 'Ciccotta_Andrea_CV_2026_December' (year and month of today, month in English). */
export function nomeFilePdf(nome: string, oggi: Date = new Date()): string {
  const mese = oggi.toLocaleString('en-US', { month: 'long' });
  return `${nome.trim().replace(/\s+/g, '_')}_CV_${oggi.getFullYear()}_${mese}`;
}
