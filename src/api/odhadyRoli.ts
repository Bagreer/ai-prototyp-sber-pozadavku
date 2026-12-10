import { OdhadRole } from '../types/domain';

export interface SouhrnOdhaduRoli {
  cas_hodiny: number;
  naklady_kc: number;
}

export function validujOdhadyRoli(odhady: OdhadRole[] | undefined): OdhadRole[] {
  if (!Array.isArray(odhady) || odhady.length === 0) {
    throw new Error('Zadejte alespoň jednu roli potřebnou pro zakázku.');
  }

  const validniOdhady = odhady.map((odhad) => {
    if (!odhad || typeof odhad !== 'object') {
      throw new Error('Údaje o roli jsou neplatné.');
    }
    const nazevRole = typeof odhad.nazev_role === 'string' ? odhad.nazev_role.trim() : '';
    if (!nazevRole) throw new Error('Každá role musí mít vyplněný název.');
    if (!Number.isInteger(odhad.pocet_lidi) || odhad.pocet_lidi < 1) {
      throw new Error('Počet lidí u každé role musí být celé číslo alespoň 1.');
    }
    if (!Number.isFinite(odhad.cas_hodin_na_osobu) || odhad.cas_hodin_na_osobu < 0) {
      throw new Error('Časový odhad na osobu musí být nezáporné číslo.');
    }
    if (!Number.isFinite(odhad.naklady_kc_na_osobu) || odhad.naklady_kc_na_osobu < 0) {
      throw new Error('Nákladový odhad na osobu musí být nezáporné číslo v Kč.');
    }

    return { ...odhad, nazev_role: nazevRole };
  });

  const souhrn = spocitejSouhrnOdhaduRoli(validniOdhady);
  if (!Number.isFinite(souhrn.cas_hodiny) || !Number.isFinite(souhrn.naklady_kc)) {
    throw new Error('Součet odhadů je příliš vysoký.');
  }
  return validniOdhady;
}

export function spocitejSouhrnOdhaduRoli(odhady: OdhadRole[]): SouhrnOdhaduRoli {
  return odhady.reduce(
    (souhrn, odhad) => ({
      cas_hodiny: souhrn.cas_hodiny + odhad.pocet_lidi * odhad.cas_hodin_na_osobu,
      naklady_kc: souhrn.naklady_kc + odhad.pocet_lidi * odhad.naklady_kc_na_osobu,
    }),
    { cas_hodiny: 0, naklady_kc: 0 }
  );
}
