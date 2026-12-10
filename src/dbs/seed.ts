import { DatabaseSchema } from '../types/domain';

export function vytvorVychoziData(): DatabaseSchema {
  const vychoziCas = '2026-12-07T09:00:00.000Z';
  const terminPozorovaniZak1 = '2026-12-10T16:00:00.000Z'; // Za 3 dny a 7 hodin -> posun o +12h spustí upozornění REQ-F-21
  const terminPozorovaniZak2 = '2026-12-18T16:00:00.000Z';

  return {
    virtualni_cas: vychoziCas,
    posledni_aktualizace: Date.now(),
    uzivatele: [
      {
        id_uzivatele: 'u-manazer-1',
        jmeno: 'Ing. Jan Novák',
        role: 'MANAZER',
      },
      {
        id_uzivatele: 'u-vyvojar-1',
        jmeno: 'Bc. Petr Svoboda',
        role: 'VYVOJAR',
      },
      {
        id_uzivatele: 'u-vyvojar-2',
        jmeno: 'Ing. Eva Novotná',
        role: 'VYVOJAR',
      },
      {
        id_uzivatele: 'u-vyvojar-3',
        jmeno: 'Bc. Martin Černý',
        role: 'VYVOJAR',
      },
      {
        id_uzivatele: 'u-pozorovatel-1',
        jmeno: 'Bc. Lukáš Dvořák',
        role: 'POZOROVATEL',
      },
      {
        id_uzivatele: 'u-pozorovatel-2',
        jmeno: 'Mgr. Jana Horáková',
        role: 'POZOROVATEL',
      },
      {
        id_uzivatele: 'u-pozorovatel-3',
        jmeno: 'Tomáš Král',
        role: 'POZOROVATEL',
      },
    ],
    zakaznici: [
      {
        id_zakaznika: 'z-klient-1',
        nazev_spolecnosti: 'Logistika Bohemia s.r.o.',
        kontaktni_osoba: 'Ing. Marie Králová',
        email: 'kralova@logistika-bohemia.cz',
      },
      {
        id_zakaznika: 'z-klient-2',
        nazev_spolecnosti: 'Gastro Plus a.s.',
        kontaktni_osoba: 'Tomáš Veselý',
        email: 'vesely@gastroplus.cz',
      },
    ],
    zakazky: [
      {
        id_zakazky: 'ZAK-001',
        nazev: 'Digitalizace skladové evidence',
        id_zakaznika: 'z-klient-1',
        id_manazera: 'u-manazer-1',
        id_vyvojare: 'u-vyvojar-1',
        zjistene_problemy: '',
        stav: 'V realizaci',
        pocet_kol_uprav: 0,
        specifikace_zadani:
          'Systém pro mobilní příjem a výdej zboží pomocí čteček čárových kódů s napojením na stávající ERP.',
        casovy_odhad_hodiny: 0,
        odhad_zdroju: '',
        datum_zmeny_stavu: '2026-12-06T14:00:00.000Z',
        termin_pozorovani: terminPozorovaniZak1,
        schuzka_oddeleni_dokoncena: true,
        priprava_pozorovani_dokoncena: true,
        pozorovani_dokonceno: false,
        pozorovani_dokoncena: false,
        upozorneni_3dny_odeslano: false,
        upominka_24h_odeslana: false,
      },
      {
        id_zakazky: 'ZAK-002',
        nazev: 'B2B portál objednávek',
        id_zakaznika: 'z-klient-2',
        id_manazera: 'u-manazer-1',
        id_vyvojare: 'u-vyvojar-2',
        zjistene_problemy: '',
        stav: 'Nová',
        pocet_kol_uprav: 0,
        specifikace_zadani: 'Webový portál pro velkoobchodní odběratele s přehledem faktur.',
        casovy_odhad_hodiny: 0,
        odhad_zdroju: '',
        datum_zmeny_stavu: vychoziCas,
        termin_pozorovani: terminPozorovaniZak2,
        schuzka_oddeleni_dokoncena: false,
        priprava_pozorovani_dokoncena: false,
        pozorovani_dokonceno: false,
        pozorovani_dokoncena: false,
        upozorneni_3dny_odeslano: false,
        upominka_24h_odeslana: false,
      },
    ],
    pozorovaci_tymy: [
      { id_uzivatele: 'u-pozorovatel-1', id_zakazky: 'ZAK-001' },
      { id_uzivatele: 'u-pozorovatel-2', id_zakazky: 'ZAK-001' },
      { id_uzivatele: 'u-pozorovatel-1', id_zakazky: 'ZAK-002' },
      { id_uzivatele: 'u-pozorovatel-3', id_zakazky: 'ZAK-002' },
    ],
    pozadavky: [
      {
        id_pozadavku: 'POZ-101',
        id_zakazky: 'ZAK-001',
        nazev: 'Skenování EAN kódů mobilním terminálem',
        priorita: 'M',
        je_funkcni: true,
        odhad_casu: 16,
        odhad_nakladu: 19200,
      },
      {
        id_pozadavku: 'POZ-102',
        id_zakazky: 'ZAK-001',
        nazev: 'Odezva při uložení příjemky do 1 sekundy',
        priorita: 'S',
        je_funkcni: false,
        odhad_casu: 8,
        odhad_nakladu: 9600,
      },
    ],
    schuzky: [
      {
        id_schuzky: 'SCH-001',
        id_zakazky: 'ZAK-001',
        nazev: 'Úvodní schůzka se zákazníkem',
        popis: 'Upřesnění mandátu, cílů digitalizace a přístupů do skladu.',
        termin: '2026-12-05T10:00:00.000Z',
        stav: 'provedená',
        typ_schuzky: 'UVODNI_ZAKAZNIK',
      },
      {
        id_schuzky: 'SCH-002',
        id_zakazky: 'ZAK-001',
        nazev: 'Schůzka se zástupci oddělení skladu a IT',
        popis: 'Zmapování stávajících skladových rolí a rozhraní ERP.',
        termin: '2026-12-06T13:00:00.000Z',
        stav: 'provedená',
        typ_schuzky: 'ZASTUPCI_ODDELENI',
      },
    ],
    zaznamy_ze_schuzek: [
      {
        id_zaznamu_ze_schuzky: 'ZAP-001',
        id_schuzky: 'SCH-001',
        datum_schuzky: '2026-12-05T11:30:00.000Z',
        popis_prubehu: 'Zákazník potvrdil rozsah 3 skladových hal a požadavek na offline režim.',
      },
      {
        id_zaznamu_ze_schuzky: 'ZAP-002',
        id_schuzky: 'SCH-002',
        datum_schuzky: '2026-12-06T14:00:00.000Z',
        popis_prubehu: 'Vedoucí skladu upozornil na slabé Wi-Fi pokrytí v zadní expediční zóně.',
      },
    ],
    zaznamy_z_pozorovani: [
      {
        id_zaznamu_z_pozorovani: 'POZOR-001',
        id_zakazky: 'ZAK-001',
        datum_porizeni: '2026-12-06T15:20:00.000Z',
        popis_zjisteni:
          'Skladníci při příjmu zboží ručně přepisují papírové dodací listy do tabulky, což zdržuje expedici o cca 40 minut denně.',
        autor_id: 'u-pozorovatel-1',
      },
    ],
    emaily: [
      {
        id_emailu: 'EM-001',
        id_zakazky: 'ZAK-001',
        id_zakaznika: 'z-klient-1',
        komu_email: 'kralova@logistika-bohemia.cz',
        predmet: 'Zahájení analýzy a sběru požadavků (ZAK-001)',
        obsah:
          'Dobrý den, na základě uděleného mandátu jsme zahájili analýzu pro zakázku Digitalizace skladové evidence.',
        typ: 'INFO',
        datum_odeslani: '2026-12-05T12:00:00.000Z',
        vyrizeno: true,
      },
    ],
    notifikace: [],
  };
}
