import { PozorovaciTym, RoleUzivatele, SessionData, Zakazka } from '../types/domain';

const NAZVY_ROLI: Record<RoleUzivatele, string> = {
  MANAZER: 'Manažer projektu',
  VYVOJAR: 'Vývojář',
  POZOROVATEL: 'Pozorovací tým',
  ZAKAZNIK: 'Zákazník',
};

export const authGuard = {
  vyzadujPrihlaseni(relace: SessionData | null): SessionData {
    if (!relace || !relace.id_subjektu || !relace.role) {
      throw new Error('Přístup odepřen: Nejste přihlášeni v této záložce prohlížeče.');
    }
    return relace;
  },

  vyzadujRole(relace: SessionData | null, povoleneRole: RoleUzivatele[]): SessionData {
    const platnaRelace = this.vyzadujPrihlaseni(relace);
    if (!povoleneRole.includes(platnaRelace.role)) {
      const pozadovane = povoleneRole.map((r) => NAZVY_ROLI[r]).join(', ');
      throw new Error(
        `Nedostatečná oprávnění (RBAC): Vaše role "${NAZVY_ROLI[platnaRelace.role]}" nemá oprávnění k této operaci. Vyžadováno: ${pozadovane}.`
      );
    }
    return platnaRelace;
  },

  overPristupKZakazce(
    relace: SessionData,
    zakazka: Zakazka,
    pozorovaciTymy: PozorovaciTym[]
  ): void {
    if (relace.role === 'MANAZER') {
      return; // Manažer má přístup ke všem zakázkám
    }
    if (relace.role === 'VYVOJAR') {
      if (zakazka.id_vyvojare !== relace.id_subjektu) {
        throw new Error('Přístup odepřen: Nejste přiřazeným vývojářem této zakázky.');
      }
      return;
    }
    if (relace.role === 'POZOROVATEL') {
      const jeClen = pozorovaciTymy.some(
        (p) => p.id_zakazky === zakazka.id_zakazky && p.id_uzivatele === relace.id_subjektu
      );
      if (!jeClen) {
        throw new Error('Přístup odepřen: Nejste členem pozorovacího týmu pro tuto zakázku.');
      }
      return;
    }
    if (relace.role === 'ZAKAZNIK') {
      if (zakazka.id_zakaznika !== relace.id_subjektu) {
        throw new Error('Přístup odepřen: Tato zakázka patří jinému zákazníkovi.');
      }
      return;
    }
  },
};
