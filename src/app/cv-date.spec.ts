import { calcolaEta, nomeFilePdf } from './cv-date';

describe('cv-date', () => {
  const nascita = new Date(1994, 0, 17); // 17 January 1994

  it('computes the age, counting the birthday only once it has passed', () => {
    expect(calcolaEta(nascita, new Date(2026, 0, 16))).toBe(31);
    expect(calcolaEta(nascita, new Date(2026, 0, 17))).toBe(32);
    expect(calcolaEta(nascita, new Date(2026, 11, 17))).toBe(32);
  });

  it('builds the PDF file name from the name, the year and the month', () => {
    expect(nomeFilePdf('Ciccotta Andrea', new Date(2026, 11, 17))).toBe('Ciccotta_Andrea_CV_2026_December');
    expect(nomeFilePdf('Ciccotta Andrea', new Date(2027, 2, 1))).toBe('Ciccotta_Andrea_CV_2027_March');
  });

  it('cleans a name typed in edit mode', () => {
    const dicembre = new Date(2026, 11, 17);
    expect(nomeFilePdf('  Mario   Rossi\n', dicembre)).toBe('Mario_Rossi_CV_2026_December');
    expect(nomeFilePdf('A/B: "C"?', dicembre)).toBe('A_B_C_CV_2026_December');
    expect(nomeFilePdf('   ', dicembre)).toBe('CV_2026_December');
  });
});
