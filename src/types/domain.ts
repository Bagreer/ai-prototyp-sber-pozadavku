export type RoleUzivatele = 'MANAZER' | 'VYVOJAR' | 'POZOROVATEL' | 'ZAKAZNIK';

export type StavZakazky =
  | 'Nová'
  | 'V realizaci'
  | 'Zkompletována s možnými nedostatky'
  | 'Kompletní po úpravě'
  | 'Ve finální verzi ladění'
  | 'Čeká na vypracování odhadů'
  | 'Čeká na odeslání'
  | 'Čeká na schválení'
  | 'Schválená'
  | 'Ukončená (nesplněno)';

export interface Zakazka {
  id_zakazky: string;
  nazev: string;
  id_zakaznika: string;
  id_manazera: string;
  id_vyvojare: string;
  zjistene_problemy: string;
  stav: StavZakazky;
  pocet_kol_uprav: number;
  specifikace_zadani: string;
  casovy_odhad_hodiny: number;
  odhad_zdroju: string;
  datum_zmeny_stavu: string;
  termin_pozorovani: string;
  // Řízení paralelních větví po úvodní schůzce (UC-02, UC-03, UC-04)
  schuzka_oddeleni_dokoncena: boolean;
  priprava_pozorovani_dokoncena: boolean;
  pozorovani_dokonceno: boolean;
  pozorovani_dokoncena?: boolean;
  // Příznaky jednorázových časových notifikací
  upozorneni_3dny_odeslano: boolean;
  upominka_24h_odeslana: boolean;
  souhlasy_akci?: Record<string, RoleUzivatele[]>;
  pripominky_zadani?: string[];
  historie_poznamek_uprav?: PoznamkaUpravyZadani[];
  odhad_tymovy?: string;
  odhad_dalsi?: string;
  odhad_poznamky?: string;
  odhady_roli?: OdhadRole[];
  poznamky_proveditelnosti?: PoznamkaProveditelnosti[];
}

export interface OdhadRole {
  nazev_role: string;
  pocet_lidi: number;
  cas_hodin_na_osobu: number;
  naklady_kc_na_osobu: number;
}

export interface PoznamkaProveditelnosti {
  autor_role: Extract<RoleUzivatele, 'MANAZER' | 'VYVOJAR'>;
  text: string;
}

export interface PoznamkaUpravyZadani {
  kolo: number;
  text: string;
}

export interface PozorovaciTym {
  id_uzivatele: string;
  id_zakazky: string;
}

export interface Pozadavek {
  id_pozadavku: string;
  id_zakazky: string;
  nazev: string;
  priorita: 'M' | 'S' | 'C';
  je_funkcni: boolean;
  odhad_casu: number;
  odhad_nakladu: number;
}

export interface Schuzka {
  id_schuzky: string;
  id_zakazky: string;
  nazev: string;
  popis: string;
  termin: string;
  stav: 'plánovaná' | 'provedená' | 'neprovedená';
  typ_schuzky: 'UVODNI_ZAKAZNIK' | 'ZASTUPCI_ODDELENI' | 'FINALNI_ZAKAZNIK' | 'OSTATNI';
}

export interface ZaznamZeSchuzky {
  id_zaznamu_ze_schuzky: string;
  id_schuzky: string;
  datum_schuzky: string;
  popis_prubehu: string;
}

export interface ZaznamZPozorovani {
  id_zaznamu_z_pozorovani: string;
  id_zakazky: string;
  datum_porizeni: string;
  popis_zjisteni: string;
  autor_id: string;
}

export interface Zakaznik {
  id_zakaznika: string;
  nazev_spolecnosti: string;
  kontaktni_osoba: string;
  email: string;
}

export interface Uzivatel {
  id_uzivatele: string;
  jmeno: string;
  role: RoleUzivatele;
}

export type TypSimulovanehoEmailu =
  | 'PRODLOUZENI_POZOROVANI'
  | 'FINALNI_ZADANI'
  | 'UPOMINKA'
  | 'UKONCENI'
  | 'ZRUSENI_SBERU'
  | 'INFO';

export interface SimulovanyEmail {
  id_emailu: string;
  id_zakazky: string;
  id_zakaznika: string;
  komu_email: string;
  predmet: string;
  obsah: string;
  typ: TypSimulovanehoEmailu;
  datum_odeslani: string;
  vyrizeno: boolean;
  navrhovany_termin?: string;
}

export interface NotifikaceSystemu {
  id_notifikace: string;
  id_zakazky: string;
  pro_roli: RoleUzivatele;
  text: string;
  datum: string;
  precteno: boolean;
}

export interface DatabaseSchema {
  virtualni_cas: string;
  posledni_aktualizace: number;
  uzivatele: Uzivatel[];
  zakaznici: Zakaznik[];
  zakazky: Zakazka[];
  pozorovaci_tymy: PozorovaciTym[];
  pozadavky: Pozadavek[];
  schuzky: Schuzka[];
  zaznamy_ze_schuzek: ZaznamZeSchuzky[];
  zaznamy_z_pozorovani: ZaznamZPozorovani[];
  emaily: SimulovanyEmail[];
  notifikace: NotifikaceSystemu[];
}

export interface SessionData {
  id_subjektu: string; // id_uzivatele nebo id_zakaznika
  jmeno: string;
  role: RoleUzivatele;
  aktualni_cesta: string;
}
