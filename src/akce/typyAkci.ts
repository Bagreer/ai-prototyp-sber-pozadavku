import { OdhadRole, RoleUzivatele } from '../types/domain';

export type AppAkce =
  | {
    type: 'PRIHLASIT';
    payload: { id_subjektu: string; jmeno: string; role: RoleUzivatele };
  }
  | { type: 'ODHLASIT' }
  | { type: 'NAVIGOVAT'; payload: { cesta: string } }
  | { type: 'VYTVORIT_ZAKAZNIKA'; payload: { nazev_spolecnosti: string; kontaktni_osoba: string; email: string } }
  | { type: 'ZMEDIT_DATUM_SCHUZKY'; payload: { id_zakazky: string; id_schuzky: string; termin: string } }
  | { type: 'ZMENIT_TERMIN_POZOROVANI'; payload: { id_zakazky: string; novy_termin: string } }
  | { type: 'PRIDAT_POZNAMKU_PROVEDTELNOSTI'; payload: { id_zakazky: string; text: string } }
  | { type: 'SCHVALIT_AKCI'; payload: { id_zakazky: string; akce: 'ODHADY' | 'PROVEDTELNOST' | 'LADENI_ZADANI' | 'PREDELANI_ZADANI' | 'SPOLECNA_SCHUZKA' | 'ZKOMPLETOVANI'; data?: Record<string, string>; odhady_roli?: OdhadRole[] } }
  | {
      type: 'UPRAVIT_POZADAVEK';
      payload: {
        id_zakazky: string;
        id_pozadavku: string;
        nazev: string;
        priorita: 'M' | 'S' | 'C';
        je_funkcni: boolean;
        odhad_casu: number;
        odhad_nakladu: number;
      };
    }
  | {
    type: 'VYTVORIT_ZAKAZKU';
    payload: {
      nazev: string;
      id_zakaznika: string;
      id_vyvojare: string;
      id_pozorovatele: string[];
      termin_pozorovani: string;
      popis_mandatu: string;
    };
  }
  | {
    type: 'SJEDNAT_SCHUZKU';
    payload: {
      id_zakazky: string;
      nazev: string;
      popis: string;
      termin: string;
      typ_schuzky: 'UVODNI_ZAKAZNIK' | 'ZASTUPCI_ODDELENI' | 'FINALNI_ZAKAZNIK' | 'OSTATNI';
    };
  }
  | {
    type: 'PROVEST_SCHUZKU';
    payload: { id_zakazky: string; id_schuzky: string; zapis: string };
  }
  | {
    type: 'DOKONCIT_PRIPRAVU_POZOROVANI';
    payload: { id_zakazky: string };
  }
  | {
    type: 'PRIDAT_ZAZNAM_POZOROVANI';
    payload: { id_zakazky: string; popis_zjisteni: string };
  }
  | {
    type: 'UPOZORNIT_MANAZERA_NA_SKLUZ';
    payload: { id_zakazky: string; zprava: string };
  }
  | {
    type: 'POZADAT_O_PRODLOUZENI_POZOROVANI';
    payload: { id_zakazky: string; novy_termin: string; duvod: string };
  }
  | {
    type: 'ROZHODNOUT_O_PRODLOUZENI';
    payload: {
      id_zakazky: string;
      id_emailu: string;
      schvaleno: boolean;
      novy_termin?: string;
    };
  }
  | {
    type: 'DOKONCIT_POZOROVANI';
    payload: { id_zakazky: string };
  }
  | {
    type: 'ZHODNOTIT_DODATECNE_UPRAVY';
    payload: { id_zakazky: string; hodnoceni: string };
  }
  | {
    type: 'ZKOMPLETUJ_POZADAVKY';
    payload: { id_zakazky: string };
  }
  | {
    type: 'POSOUDIT_UPLNOST';
    payload: { id_zakazky: string; zjistene_problemy: string };
  }
  | {
    type: 'PROVEST_SPOLECNOU_SCHUZKU';
    payload: { id_zakazky: string; zapis: string; datum_schuzky: string };
  }
  | {
    type: 'DOLADIT_ZADANI';
    payload: { id_zakazky: string; specifikace_zadani: string };
  }
  | {
    type: 'PRIDAT_POZADAVEK';
    payload: {
      id_zakazky: string;
      nazev: string;
      priorita: 'M' | 'S' | 'C';
      je_funkcni: boolean;
      odhad_casu: number;
      odhad_nakladu: number;
    };
  }
  | {
    type: 'SMAZAT_POZADAVEK';
    payload: { id_zakazky: string; id_pozadavku: string };
  }
  | {
      type: 'DOKONCIT_ODHADY';
      payload: {
        id_zakazky: string;
        odhady_roli: OdhadRole[];
        odhad_dalsi?: string;
        odhad_poznamky?: string;
      };
    }
  | {
    type: 'ODESLAT_ZADANI_ZAKAZNIKOVI';
    payload: { id_zakazky: string };
  }
  | {
    type: 'ODESLAT_UPOMINKU';
    payload: { id_zakazky: string };
  }
  | {
    type: 'REAKCE_ZAKAZNIKA_ZADANI';
    payload: {
      id_zakazky: string;
      id_emailu: string | null;
      schvaleno: boolean;
      pripominky?: string;
    };
  }
  | {
    type: 'ZRUSIT_SBER_ZAKAZNIKEM';
    payload: { id_zakazky: string; duvod: string };
  }
  | {
    type: 'POSUNOUT_CAS';
    payload: { hodiny: number };
  }
  | { type: 'RESETOVAT_DB' }
  | {
    type: 'VYTVORIT_ZAKAZNIKA';
    payload: { nazev_spolecnosti: string; kontaktni_osoba: string; email: string };
  };
