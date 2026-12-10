import { dbs } from '../dbs/database';
import {
  OdhadRole,
  Pozadavek,
  SessionData,
  SimulovanyEmail,
  Uzivatel,
  Zakazka,
  Zakaznik,
} from '../types/domain';
import { authGuard } from './authGuard';
import { spocitejSouhrnOdhaduRoli, validujOdhadyRoli } from './odhadyRoli';
import { serviceTasks } from './serviceTasks';
import { stavovyAutomat } from './stavovyAutomat';

export interface PrehledProRoliDto {
  virtualni_cas: string;
  zakazky: Zakazka[];
  zakaznici: Zakaznik[];
  uzivatele: Uzivatel[];
  emaily: SimulovanyEmail[];
  notifikace: ReturnType<typeof dbs.ziskejNotifikace>;
}

export interface DetailZakazkyDto {
  zakazka: Zakazka;
  zakaznik: Zakaznik | undefined;
  manazer: Uzivatel | undefined;
  vyvojar: Uzivatel | undefined;
  pozorovatele: Uzivatel[];
  pozadavky: Pozadavek[];
  lzeUpravitPozadavky: boolean;
  schuzky: ReturnType<typeof dbs.ziskejSchuzky>;
  zaznamy_schuzek: ReturnType<typeof dbs.ziskejZaznamySchuzek>;
  zaznamy_pozorovani: ReturnType<typeof dbs.ziskejZaznamyPozorovani>;
  emaily: SimulovanyEmail[];
  notifikace: ReturnType<typeof dbs.ziskejNotifikace>;
}

function zakazkaMaOdeslaneFinalniZadani(idZakazky: string): boolean {
  return dbs
    .ziskejEmaily()
    .some((email) => email.id_zakazky === idZakazky && email.typ === 'FINALNI_ZADANI');
}

function overLzeUpravitPozadavky(idZakazky: string): void {
  if (zakazkaMaOdeslaneFinalniZadani(idZakazky)) {
    throw new Error('Po odeslání finálního zadání zákazníkovi již požadavky nelze upravovat.');
  }
}

function nactiPripominkyUprav(hodnoceni: string): string[] {
  return hodnoceni
    .split(/\r?\n/)
    .map((pripominka) => pripominka.trim())
    .filter(Boolean);
}

/**
 * Veřejná API vrstva. Odděluje pohledy a akce od přímého přístupu do `dbs`
 * a vynucuje kontrolu oprávnění (RBAC), stavový automat a servisní úlohy.
 */
export const zakazkyApi = {
  ziskejUctyProPrihlaseni(): { uzivatele: Uzivatel[]; zakaznici: Zakaznik[] } {
    return {
      uzivatele: dbs.ziskejUzivatele(),
      zakaznici: dbs.ziskejZakazniky(),
    };
  },

  ziskejPrehledProRoli(relace: SessionData | null): PrehledProRoliDto {
    const platnaRelace = authGuard.vyzadujPrihlaseni(relace);
    const vsechnyZakazky = dbs.ziskejZakazky();
    const tymy = dbs.ziskejPozorovaciTymy();

    const viditelneZakazky = vsechnyZakazky.filter((z) => {
      if (platnaRelace.role === 'MANAZER') return true;
      if (platnaRelace.role === 'VYVOJAR') return z.id_vyvojare === platnaRelace.id_subjektu;
      if (platnaRelace.role === 'POZOROVATEL') {
        return tymy.some(
          (t) => t.id_zakazky === z.id_zakazky && t.id_uzivatele === platnaRelace.id_subjektu
        );
      }
      if (platnaRelace.role === 'ZAKAZNIK') return z.id_zakaznika === platnaRelace.id_subjektu;
      return false;
    });

    const viditelneEmaily =
      platnaRelace.role === 'ZAKAZNIK'
        ? dbs.ziskejEmaily().filter((e) => e.id_zakaznika === platnaRelace.id_subjektu)
        : platnaRelace.role === 'MANAZER'
          ? dbs.ziskejEmaily()
          : [];

    const notifikace = dbs
      .ziskejNotifikace()
      .filter((n) => n.pro_roli === platnaRelace.role);

    return {
      virtualni_cas: dbs.ziskejVirtualniCas(),
      zakazky: viditelneZakazky,
      zakaznici: dbs.ziskejZakazniky(),
      uzivatele: dbs.ziskejUzivatele(),
      emaily: viditelneEmaily,
      notifikace,
    };
  },

  ziskejDetailZakazky(relace: SessionData | null, idZakazky: string): DetailZakazkyDto {
    const platnaRelace = authGuard.vyzadujPrihlaseni(relace);
    const zakazka = dbs.najdiZakazku(idZakazky);
    if (!zakazka) {
      throw new Error(`Zakázka "${idZakazky}" nebyla nalezena.`);
    }

    const tymy = dbs.ziskejPozorovaciTymy();
    authGuard.overPristupKZakazce(platnaRelace, zakazka, tymy);

    const uzivatele = dbs.ziskejUzivatele();
    const idPozorovatelu = tymy
      .filter((t) => t.id_zakazky === idZakazky)
      .map((t) => t.id_uzivatele);

    // Oddělení dat podle role: Zákazník nevidí interní schůzky oddělení ani interní poznámky pozorovatelů
    const jeZakaznik = platnaRelace.role === 'ZAKAZNIK';
    const jePozorovatel = platnaRelace.role === 'POZOROVATEL';

    const schuzky = jeZakaznik ? [] : dbs.ziskejSchuzky(idZakazky);
    const zaznamySchuzek = jeZakaznik
      ? []
      : dbs.ziskejZaznamySchuzek(schuzky.map((s) => s.id_schuzky));

    const zaznamyPozorovani = jeZakaznik ? [] : dbs.ziskejZaznamyPozorovani(idZakazky);

    // Pozorovatel nevidí finanční a časové odhady
    const pozadavky = jePozorovatel ? [] : dbs.ziskejPozadavky(idZakazky);

    const emaily =
      platnaRelace.role === 'ZAKAZNIK' || platnaRelace.role === 'MANAZER'
        ? dbs.ziskejEmaily().filter((e) => e.id_zakazky === idZakazky)
        : [];

    const notifikace = dbs
      .ziskejNotifikace()
      .filter((n) => n.id_zakazky === idZakazky && n.pro_roli === platnaRelace.role);

    return {
      zakazka,
      zakaznik: dbs.najdiZakaznika(zakazka.id_zakaznika),
      manazer: uzivatele.find((u) => u.id_uzivatele === zakazka.id_manazera),
      vyvojar: uzivatele.find((u) => u.id_uzivatele === zakazka.id_vyvojare),
      pozorovatele: uzivatele.filter((u) => idPozorovatelu.includes(u.id_uzivatele)),
      pozadavky,
      lzeUpravitPozadavky: !zakazkaMaOdeslaneFinalniZadani(idZakazky),
      schuzky,
      zaznamy_schuzek: zaznamySchuzek,
      zaznamy_pozorovani: zaznamyPozorovani,
      emaily,
      notifikace,
    };
  },

  overPristupKToBeModelu(relace: SessionData | null): void {
    authGuard.vyzadujRole(relace, ['VYVOJAR']);
  },

  // --- REQ-F-01: Zahájení procesu na základě mandátu ---
  vytvorZakazkuZMandatu(
    relace: SessionData | null,
    vstup: {
      nazev: string;
      id_zakaznika: string;
      id_vyvojare: string;
      id_pozorovatele: string[];
      termin_pozorovani: string;
      popis_mandatu: string;
    }
  ): Zakazka {
    const manazer = authGuard.vyzadujRole(relace, ['MANAZER']);
    if (!vstup.nazev.trim()) {
      throw new Error('Název zakázky je povinný.');
    }
    const zakaznik = dbs.najdiZakaznika(vstup.id_zakaznika);
    if (!zakaznik) {
      throw new Error('Vybraný zákazník neexistuje.');
    }

    const uzivatele = dbs.ziskejUzivatele();
    const vyvojar = uzivatele.find(
      (u) => u.id_uzivatele === vstup.id_vyvojare && u.role === 'VYVOJAR'
    );
    if (!vyvojar) {
      throw new Error('Vybraný vývojář neexistuje.');
    }

    const idPozorovatelu = [...new Set(vstup.id_pozorovatele)].filter((id) =>
      uzivatele.some((u) => u.id_uzivatele === id && u.role === 'POZOROVATEL')
    );
    if (idPozorovatelu.length === 0) {
      throw new Error('Musí být vybrán alespoň jeden člen pozorovacího týmu.');
    }

    const cislo = String(dbs.ziskejZakazky().length + 1).padStart(3, '0');
    const novaZakazka: Zakazka = {
      id_zakazky: `ZAK-${cislo}`,
      nazev: vstup.nazev.trim(),
      id_zakaznika: vstup.id_zakaznika,
      id_manazera: manazer.id_subjektu,
      id_vyvojare: vyvojar.id_uzivatele,
      zjistene_problemy: '',
      stav: 'Nová',
      pocet_kol_uprav: 0,
      specifikace_zadani: vstup.popis_mandatu.trim() || 'Mandát k analýze a sběru požadavků.',
      casovy_odhad_hodiny: 0,
      odhad_zdroju: '',
      datum_zmeny_stavu: dbs.ziskejVirtualniCas(),
      termin_pozorovani: vstup.termin_pozorovani,
      schuzka_oddeleni_dokoncena: false,
      priprava_pozorovani_dokoncena: false,
      pozorovani_dokonceno: false,
      pozorovani_dokoncena: false,
      upozorneni_3dny_odeslano: false,
      upominka_24h_odeslana: false,
    };

    dbs.ulozZakazku(novaZakazka);
    idPozorovatelu.forEach((idPozorovatele) => {
      dbs.priradPozorovatele({
        id_uzivatele: idPozorovatele,
        id_zakazky: novaZakazka.id_zakazky,
      });
    });

    serviceTasks.odesliEmail(
      novaZakazka.id_zakazky,
      zakaznik.id_zakaznika,
      zakaznik.email,
      `Zahájení sběru požadavků (${novaZakazka.id_zakazky})`,
      `Dobrý den, založili jsme zakázku "${novaZakazka.nazev}" na základě obdrženého mandátu.`,
      'INFO',
      true
    );

    return novaZakazka;
  },

  // --- REQ-F-02 / UC-01: Sjednání schůzky ---
  sjednejSchuzku(
    relace: SessionData | null,
    vstup: {
      id_zakazky: string;
      nazev: string;
      popis: string;
      termin: string;
      typ_schuzky: 'UVODNI_ZAKAZNIK' | 'ZASTUPCI_ODDELENI' | 'FINALNI_ZAKAZNIK' | 'OSTATNI';
    }
  ): void {
    authGuard.vyzadujRole(relace, ['MANAZER']);
    const zakazka = dbs.najdiZakazku(vstup.id_zakazky);
    if (!zakazka) throw new Error('Zakázka nenalezena.');
    if (!vstup.nazev.trim()) throw new Error('Název schůzky je povinný.');
    if (!vstup.termin) throw new Error('Datum a čas schůzky jsou povinné.');

    const existujiciSchuzky = dbs.ziskejSchuzky(vstup.id_zakazky);
    const uvodniProvedena = existujiciSchuzky.some(
      (s) => s.typ_schuzky === 'UVODNI_ZAKAZNIK' && s.stav === 'provedená'
    );
    const schuzkaOddeleniProvedena = existujiciSchuzky.some(
      (s) => s.typ_schuzky === 'ZASTUPCI_ODDELENI' && s.stav === 'provedená'
    );

    if (vstup.typ_schuzky === 'UVODNI_ZAKAZNIK' && zakazka.stav !== 'Nová') {
      throw new Error('Úvodní schůzka se zákazníkem musí být sjednána jako první, ve stavu zakázky „Nová“.');
    }
    if (vstup.typ_schuzky === 'ZASTUPCI_ODDELENI') {
      if (!uvodniProvedena) {
        throw new Error('Schůzka se zástupci oddělení nelze sjednat před provedením úvodní schůzky se zákazníkem.');
      }
      if (zakazka.stav !== 'V realizaci') {
        throw new Error('Schůzka se zástupci oddělení musí být sjednána ve stavu zakázky „V realizaci“.');
      }
    }
    if (vstup.typ_schuzky === 'OSTATNI') {
      if (!uvodniProvedena) {
        throw new Error('Doplňující schůzka nesmí proběhnout před úvodní schůzkou se zákazníkem.');
      }
      if (!schuzkaOddeleniProvedena) {
        throw new Error('Doplňující schůzka nesmí proběhnout před schůzkou se zástupci oddělení.');
      }
    }

    if (vstup.typ_schuzky !== 'OSTATNI') {
      const uzJeSjednana = dbs
        .ziskejSchuzky(vstup.id_zakazky)
        .some((s) => s.typ_schuzky === vstup.typ_schuzky);
      if (uzJeSjednana) {
        throw new Error('Tento povinný typ schůzky už byl pro zakázku sjednán a může být zapsán pouze jednou.');
      }
    }

    dbs.ulozSchuzku({
      id_schuzky: `SCH-${Date.now()}`,
      id_zakazky: vstup.id_zakazky,
      nazev: vstup.nazev.trim(),
      popis: vstup.popis.trim(),
      termin: vstup.termin,
      stav: 'plánovaná',
      typ_schuzky: vstup.typ_schuzky,
    });
  },

  zmenDatumSchuzky(
    relace: SessionData | null,
    vstup: { id_zakazky: string; id_schuzky: string; termin: string }
  ): void {
    authGuard.vyzadujRole(relace, ['MANAZER']);
    if (!vstup.termin) throw new Error('Nový datum a čas schůzky jsou povinné.');
    const schuzka = dbs.ziskejSchuzky(vstup.id_zakazky).find((s) => s.id_schuzky === vstup.id_schuzky);
    if (!schuzka) throw new Error('Schůzka nenalezena.');
    if (schuzka.stav !== 'plánovaná') {
      throw new Error('Datum a čas lze měnit pouze u plánované schůzky.');
    }
    schuzka.termin = vstup.termin;
    dbs.ulozSchuzku(schuzka);
  },

  zmenTerminPozorovani(
    relace: SessionData | null,
    idZakazky: string,
    novyTermin: string
  ): void {
    const platnaRelace = authGuard.vyzadujRole(relace, ['MANAZER', 'POZOROVATEL']);
    const zakazka = dbs.najdiZakazku(idZakazky);
    if (!zakazka) throw new Error('Zakázka nenalezena.');

    authGuard.overPristupKZakazce(platnaRelace, zakazka, dbs.ziskejPozorovaciTymy());

    if (!novyTermin) throw new Error('Nový termín pozorování je povinný.');
    if (Number.isNaN(new Date(novyTermin).getTime())) {
      throw new Error('Nový termín pozorování není platný datum a čas.');
    }
    if (zakazka.stav !== 'V realizaci') {
      throw new Error('Termín pozorování lze měnit pouze ve stavu zakázky "V realizaci".');
    }
    if (zakazka.pozorovani_dokonceno) {
      throw new Error('Termín nelze měnit po dokončení pozorování.');
    }

    zakazka.termin_pozorovani = novyTermin;
    dbs.ulozZakazku(zakazka);
  },

  // --- REQ-F-03 / UC-02 & REQ-F-04 / UC-03: Provedení schůzky ---
  provedSchuzku(
    relace: SessionData | null,
    idZakazky: string,
    idSchuzky: string,
    zapisPrubehu: string
  ): void {
    authGuard.vyzadujRole(relace, ['MANAZER']);
    const zakazka = dbs.najdiZakazku(idZakazky);
    if (!zakazka) throw new Error('Zakázka nenalezena.');

    const schuzka = dbs.ziskejSchuzky(idZakazky).find((s) => s.id_schuzky === idSchuzky);
    if (!schuzka) throw new Error('Schůzka nenalezena.');
    if (schuzka.stav !== 'plánovaná') {
      throw new Error('Schůzka už byla provedena nebo byla označena jako neprovedená a nelze ji provést podruhé.');
    }
    if (!zapisPrubehu.trim()) {
      throw new Error('Zápis z průběhu schůzky je povinný (akceptační kritérium UC-02/UC-03).');
    }

    const vsechnySchuzky = dbs.ziskejSchuzky(idZakazky);
    if (schuzka.typ_schuzky === 'UVODNI_ZAKAZNIK' && zakazka.stav !== 'Nová') {
      throw new Error('Úvodní schůzka se zákazníkem musí být provedena jako první, ve stavu zakázky „Nová“.');
    }
    if (schuzka.typ_schuzky === 'ZASTUPCI_ODDELENI') {
      const uvodniProvedena = vsechnySchuzky.some(
        (s) => s.typ_schuzky === 'UVODNI_ZAKAZNIK' && s.stav === 'provedená'
      );
      if (!uvodniProvedena) {
        throw new Error('Schůzka se zástupci oddělení nelze provést před provedením úvodní schůzky se zákazníkem.');
      }
      if (zakazka.stav !== 'V realizaci') {
        throw new Error('Schůzka se zástupci oddělení musí být provedena až po úvodní schůzce, ve stavu „V realizaci“.');
      }
    }
    if (schuzka.typ_schuzky === 'OSTATNI') {
      const uvodniProvedena = vsechnySchuzky.some(
        (s) => s.typ_schuzky === 'UVODNI_ZAKAZNIK' && s.stav === 'provedená'
      );
      const oddeleniProvedena = vsechnySchuzky.some(
        (s) => s.typ_schuzky === 'ZASTUPCI_ODDELENI' && s.stav === 'provedená'
      );
      if (!uvodniProvedena) {
        throw new Error('Doplňující schůzka nesmí proběhnout před úvodní schůzkou se zákazníkem.');
      }
      if (!oddeleniProvedena) {
        throw new Error('Doplňující schůzka nesmí proběhnout před schůzkou se zástupci oddělení.');
      }
    }

    schuzka.stav = 'provedená';
    dbs.ulozSchuzku(schuzka);

    dbs.pridejZaznamSchuzky({
      id_zaznamu_ze_schuzky: `ZAP-${Date.now()}`,
      id_schuzky: schuzka.id_schuzky,
      datum_schuzky: schuzka.termin,
      popis_prubehu: zapisPrubehu.trim(),
    });

    // UC-02: Po dokončení úvodní schůzky se zakázka přepne do stavu "V realizaci" (2 paralelní větve)
    if (schuzka.typ_schuzky === 'UVODNI_ZAKAZNIK' && zakazka.stav === 'Nová') {
      stavovyAutomat.overPrechod(zakazka.stav, 'V realizaci');
      zakazka.stav = 'V realizaci';
      zakazka.datum_zmeny_stavu = dbs.ziskejVirtualniCas();
    }

    // UC-03: Dokončení první paralelní větve (schůzka se zástupci oddělení)
    if (schuzka.typ_schuzky === 'ZASTUPCI_ODDELENI') {
      zakazka.schuzka_oddeleni_dokoncena = true;
    }

    dbs.ulozZakazku(zakazka);
  },

  // --- Paralelní větev 2 po UC-02: Příprava na on-site pozorování ---
  dokonciPripravuPozorovani(relace: SessionData | null, idZakazky: string): void {
    const pozorovatel = authGuard.vyzadujRole(relace, ['POZOROVATEL']);
    const zakazka = dbs.najdiZakazku(idZakazky);
    if (!zakazka) throw new Error('Zakázka nenalezena.');
    authGuard.overPristupKZakazce(pozorovatel, zakazka, dbs.ziskejPozorovaciTymy());
    if (zakazka.stav !== 'V realizaci') {
      throw new Error('Přípravu pozorování lze odsouhlasit pouze u zakázky ve stavu "V realizaci".');
    }
    zakazka.priprava_pozorovani_dokoncena = true;
    dbs.ulozZakazku(zakazka);
  },

  // --- REQ-F-05 / UC-04: Evidence výsledků on-site pozorování ---
  pridejZaznamZPozorovani(
    relace: SessionData | null,
    idZakazky: string,
    popisZjisteni: string
  ): void {
    const pozorovatel = authGuard.vyzadujRole(relace, ['POZOROVATEL']);
    const zakazka = dbs.najdiZakazku(idZakazky);
    if (!zakazka) throw new Error('Zakázka nenalezena.');
    authGuard.overPristupKZakazce(pozorovatel, zakazka, dbs.ziskejPozorovaciTymy());

    if (zakazka.stav !== 'V realizaci') {
      throw new Error('Záznamy z pozorování lze přidávat pouze ve stavu "V realizaci".');
    }
    if (!zakazka.schuzka_oddeleni_dokoncena || !zakazka.priprava_pozorovani_dokoncena) {
      throw new Error(
        'Vstupní podmínka UC-04 není splněna: Musí být dokončena schůzka se zástupci oddělení i příprava na pozorování.'
      );
    }
    if (!popisZjisteni.trim()) {
      throw new Error('Popis zjištění z pozorování nesmí být prázdný.');
    }

    dbs.pridejZaznamPozorovani({
      id_zaznamu_z_pozorovani: `POZOR-${Date.now()}`,
      id_zakazky: idZakazky,
      datum_porizeni: dbs.ziskejVirtualniCas(),
      popis_zjisteni: popisZjisteni.trim(),
      autor_id: pozorovatel.id_subjektu,
    });
  },

  // --- UC-04 alt 1a / REQ-F-21: Informování manažera o průběhu / skluzu pozorování ---
  upozorniManazeraNaSkluz(
    relace: SessionData | null,
    idZakazky: string,
    zprava: string
  ): void {
    const pozorovatel = authGuard.vyzadujRole(relace, ['POZOROVATEL']);
    const zakazka = dbs.najdiZakazku(idZakazky);
    if (!zakazka) throw new Error('Zakázka nenalezena.');
    authGuard.overPristupKZakazce(pozorovatel, zakazka, dbs.ziskejPozorovaciTymy());

    dbs.pridejNotifikaci({
      id_notifikace: `NOT-${Date.now()}`,
      id_zakazky: idZakazky,
      pro_roli: 'MANAZER',
      text: `Hlášení pozorovacího týmu (${pozorovatel.jmeno}) u ${idZakazky}: ${zprava.trim() || 'Pozorování se nestihne dle plánu, doporučujeme požádat zákazníka o prodloužení.'
        }`,
      datum: dbs.ziskejVirtualniCas(),
      precteno: false,
    });
  },

  // --- REQ-F-06: Požádání zákazníka o více času na pozorování ---
  pozadejOProdlouzeniPozorovani(
    relace: SessionData | null,
    idZakazky: string,
    novyTermin: string,
    duvod: string
  ): void {
    authGuard.vyzadujRole(relace, ['MANAZER']);
    const zakazka = dbs.najdiZakazku(idZakazky);
    if (!zakazka) throw new Error('Zakázka nenalezena.');
    const zakaznik = dbs.najdiZakaznika(zakazka.id_zakaznika);
    if (!zakaznik) throw new Error('Zákazník nenalezena.');

    serviceTasks.odesliEmail(
      idZakazky,
      zakaznik.id_zakaznika,
      zakaznik.email,
      `Žádost o prodloužení termínu pozorování (${idZakazky})`,
      `Dobrý den, žádáme o prodloužení termínu on-site pozorování pro zakázku "${zakazka.nazev}" do ${novyTermin}. Důvod: ${duvod}`,
      'PRODLOUZENI_POZOROVANI',
      false,
      novyTermin
    );
  },

  // --- REQ-F-07, REQ-F-08, REQ-F-22: Rozhodnutí zákazníka o prodloužení pozorování ---
  rozhodniOProdlouzeniPozorovani(
    relace: SessionData | null,
    idZakazky: string,
    idEmailu: string,
    schvaleno: boolean,
    novyTermin?: string
  ): void {
    const klient = authGuard.vyzadujRole(relace, ['ZAKAZNIK']);
    const zakazka = dbs.najdiZakazku(idZakazky);
    if (!zakazka) throw new Error('Zakázka nenalezena.');
    authGuard.overPristupKZakazce(klient, zakazka, []);

    dbs.oznacEmailVyrizeny(idEmailu);

    if (schvaleno && novyTermin) {
      zakazka.termin_pozorovani = novyTermin;
      zakazka.upozorneni_3dny_odeslano = false;
      dbs.ulozZakazku(zakazka);
    }

    dbs.pridejNotifikaci({
      id_notifikace: `NOT-${Date.now()}`,
      id_zakazky: idZakazky,
      pro_roli: 'MANAZER',
      text: schvaleno
        ? `Zákazník SCHVÁLIL prodloužení pozorování u ${idZakazky} do ${novyTermin} (REQ-F-08).`
        : `Zákazník ZAMÍTL prodloužení pozorování u ${idZakazky} (REQ-F-22).`,
      datum: dbs.ziskejVirtualniCas(),
      precteno: false,
    });
  },

  // --- REQ-F-27 / UC-04: Dokončení on-site pozorování ---
  dokonciPozorovani(relace: SessionData | null, idZakazky: string): void {
    const pozorovatel = authGuard.vyzadujRole(relace, ['POZOROVATEL']);
    const zakazka = dbs.najdiZakazku(idZakazky);
    if (!zakazka) throw new Error('Zakázka nenalezena.');
    authGuard.overPristupKZakazce(pozorovatel, zakazka, dbs.ziskejPozorovaciTymy());

    if (dbs.ziskejZaznamyPozorovani(idZakazky).length === 0) {
      throw new Error('Před dokončením pozorování musí být evidován alespoň jeden záznam.');
    }

    zakazka.pozorovani_dokonceno = true;
    zakazka.pozorovani_dokoncena = true;
    dbs.ulozZakazku(zakazka);

    // REQ-F-19: Informování zákazníka o dokončení pozorování
    const zakaznik = dbs.najdiZakaznika(zakazka.id_zakaznika);
    if (zakaznik) {
      serviceTasks.odesliEmail(
        idZakazky,
        zakaznik.id_zakaznika,
        zakaznik.email,
        `On-site pozorování bylo dokončeno (${idZakazky})`,
        `Dobrý den, pozorovací tým úspěšně dokončil on-site pozorování provozu pro zakázku "${zakazka.nazev}". Nyní přistupujeme ke kompletaci požadavků.`,
        'INFO',
        true
      );
    }
  },

  // --- REQ-F-14 / UC-10: Zhodnocení rozsahu dodatečných úprav (v kole úprav) ---
  zhodnotRozsahDodatecnychUprav(
    relace: SessionData | null,
    idZakazky: string,
    hodnoceniUprav: string
  ): void {
    authGuard.vyzadujRole(relace, ['MANAZER', 'VYVOJAR']);
    const zakazka = dbs.najdiZakazku(idZakazky);
    if (!zakazka) throw new Error('Zakázka nenalezena.');
    if (zakazka.stav !== 'V realizaci' || zakazka.pocet_kol_uprav === 0) {
      throw new Error('Hodnocení dodatečných úprav se provádí po vrácení zadání zákazníkem.');
    }
    const souhlasy = zakazka.souhlasy_akci?.PREDELANI_ZADANI || [];
    if (!souhlasy.includes('MANAZER') || !souhlasy.includes('VYVOJAR')) {
      throw new Error('Předělávání zadání musí odsouhlasit manažer i vývojář.');
    }
    const pripominky = nactiPripominkyUprav(hodnoceniUprav);
    if (pripominky.length === 0) {
      throw new Error('Hodnocení rozsahu dodatečných úprav je povinné.');
    }
    zakazka.historie_poznamek_uprav = [
      ...(zakazka.historie_poznamek_uprav || []),
      ...pripominky.map((text) => ({ kolo: zakazka.pocet_kol_uprav, text })),
    ];
    zakazka.zjistene_problemy = `Kolo úprav #${zakazka.pocet_kol_uprav}: ${pripominky.join('\n')}`;
    dbs.ulozZakazku(zakazka);
  },

  // --- REQ-F-11 / UC-05: Společné zkompletování požadavků ---
  zkompletujPozadavky(relace: SessionData | null, idZakazky: string): void {
    authGuard.vyzadujRole(relace, ['MANAZER', 'VYVOJAR']);
    const zakazka = dbs.najdiZakazku(idZakazky);
    if (!zakazka) throw new Error('Zakázka nenalezena.');
    if (!zakazka.pozorovani_dokonceno) {
      throw new Error('Nelze kompletovat požadavky před dokončením on-site pozorování.');
    }

    stavovyAutomat.overPrechod(zakazka.stav, 'Zkompletována s možnými nedostatky');
    zakazka.stav = 'Zkompletována s možnými nedostatky';
    zakazka.datum_zmeny_stavu = dbs.ziskejVirtualniCas();
    dbs.ulozZakazku(zakazka);
  },

  // --- REQ-F-10 / UC-06: Společné posouzení úplnosti a proveditelnosti ---
  pridejPoznamkuProveditelnosti(
    relace: SessionData | null,
    idZakazky: string,
    text: string
  ): number {
    const prihlaseny = authGuard.vyzadujRole(relace, ['MANAZER', 'VYVOJAR']);
    const zakazka = dbs.najdiZakazku(idZakazky);
    if (!zakazka) throw new Error('Zakázka nenalezena.');
    authGuard.overPristupKZakazce(prihlaseny, zakazka, dbs.ziskejPozorovaciTymy());
    if (zakazka.stav !== 'Zkompletována s možnými nedostatky') {
      throw new Error('Poznámky k proveditelnosti lze přidávat pouze při posouzení UC-06.');
    }

    const role = prihlaseny.role;
    if (role !== 'MANAZER' && role !== 'VYVOJAR') {
      throw new Error('Poznámky k proveditelnosti může přidávat pouze manažer nebo vývojář.');
    }
    const souhlasy = zakazka.souhlasy_akci?.PROVEDTELNOST || [];
    if (souhlasy.includes(role)) {
      throw new Error('Po odsouhlasení proveditelnosti již nelze poznámky této role měnit.');
    }

    const textPoznamky = text.trim();
    if (!textPoznamky) throw new Error('Text poznámky k proveditelnosti nesmí být prázdný.');

    const poznamky = zakazka.poznamky_proveditelnosti || [];
    const pocetPoznamekRole = poznamky.filter((poznamka) => poznamka.autor_role === role).length;
    if (pocetPoznamekRole >= 5) {
      throw new Error('Každá role může k proveditelnosti přidat nejvýše pět poznámek.');
    }

    zakazka.poznamky_proveditelnosti = [
      ...poznamky,
      { autor_role: role, text: textPoznamky },
    ];
    dbs.ulozZakazku(zakazka);
    return pocetPoznamekRole + 1;
  },

  posouditUplnostAProveditelnost(
    relace: SessionData | null,
    idZakazky: string,
    zjisteneProblemy: string
  ): void {
    authGuard.vyzadujRole(relace, ['MANAZER', 'VYVOJAR']);
    const zakazka = dbs.najdiZakazku(idZakazky);
    if (!zakazka) throw new Error('Zakázka nenalezena.');
    const souhlasy = zakazka.souhlasy_akci?.PROVEDTELNOST || [];
    if (!souhlasy.includes('MANAZER') || !souhlasy.includes('VYVOJAR')) {
      throw new Error('Vyhodnocení proveditelnosti musí odsouhlasit manažer i vývojář.');
    }

    stavovyAutomat.overPrechod(zakazka.stav, 'Kompletní po úpravě');
    zakazka.stav = 'Kompletní po úpravě';
    zakazka.zjistene_problemy = zjisteneProblemy.trim() || 'Bez kritických rozporů.';
    zakazka.datum_zmeny_stavu = dbs.ziskejVirtualniCas();
    dbs.ulozZakazku(zakazka);
  },

  // --- UC-07: Společná schůzka se zákazníkem po zkompletování ---
  provedSpolecnouSchuzkuSeZakaznikem(
    relace: SessionData | null,
    idZakazky: string,
    zapis: string,
    termin: string
  ): void {
    authGuard.vyzadujRole(relace, ['MANAZER', 'VYVOJAR']);
    const platnaRelace = authGuard.vyzadujRole(relace, ['MANAZER', 'VYVOJAR']);
    const zakazka = dbs.najdiZakazku(idZakazky);
    if (!zakazka) throw new Error('Zakázka nenalezena.');
    authGuard.overPristupKZakazce(platnaRelace, zakazka, dbs.ziskejPozorovaciTymy());
    if (zakazka.stav !== 'Kompletní po úpravě') {
      throw new Error('UC-07 lze provést pouze ve stavu „Kompletní po úpravě“.');
    }
    if (!termin) throw new Error('Datum a čas společné schůzky jsou povinné.');

    const uzJeSjednana = dbs
      .ziskejSchuzky(idZakazky)
      .some((s) => s.typ_schuzky === 'FINALNI_ZAKAZNIK');
    if (uzJeSjednana) {
      throw new Error('Společná schůzka se zákazníkem po zkompletování už byla zaznamenána a může proběhnout pouze jednou.');
    }

    stavovyAutomat.overPrechod(zakazka.stav, 'Ve finální verzi ladění');
    const idSchuzky = `SCH-${Date.now()}`;
    dbs.ulozSchuzku({
      id_schuzky: idSchuzky,
      id_zakazky: idZakazky,
      nazev: 'Společná konzultační schůzka se zákazníkem (UC-07)',
      popis: 'Konzultace zkompletovaných požadavků před finálním laděním.',
      termin: termin,
      stav: 'provedená',
      typ_schuzky: 'FINALNI_ZAKAZNIK',
    });
    dbs.pridejZaznamSchuzky({
      id_zaznamu_ze_schuzky: `ZAP-${Date.now()}`,
      id_schuzky: idSchuzky,
      datum_schuzky: termin,
      popis_prubehu: zapis.trim() || 'Požadavky odsouhlaseny k finálnímu doladění.',
    });

    zakazka.stav = 'Ve finální verzi ladění';
    zakazka.datum_zmeny_stavu = dbs.ziskejVirtualniCas();
    dbs.ulozZakazku(zakazka);
  },

  // --- REQ-F-09 / UC-08: Společné doladění zadání a požadavků ---
  doladZadaniAPozadavky(
    relace: SessionData | null,
    idZakazky: string,
    specifikaceZadani: string
  ): void {
    authGuard.vyzadujRole(relace, ['MANAZER', 'VYVOJAR']);
    const zakazka = dbs.najdiZakazku(idZakazky);
    if (!zakazka) throw new Error('Zakázka nenalezena.');
    const souhlasy = zakazka.souhlasy_akci?.LADENI_ZADANI || [];
    if (!souhlasy.includes('MANAZER') || !souhlasy.includes('VYVOJAR')) {
      throw new Error('Společné doladění zadání musí odsouhlasit manažer i vývojář.');
    }

    stavovyAutomat.overPrechod(zakazka.stav, 'Čeká na vypracování odhadů');
    zakazka.specifikace_zadani = specifikaceZadani.trim() || zakazka.specifikace_zadani;
    zakazka.stav = 'Čeká na vypracování odhadů';
    zakazka.datum_zmeny_stavu = dbs.ziskejVirtualniCas();
    dbs.ulozZakazku(zakazka);
  },

  // --- REQ-F-12 / UC-09: Správa požadavků a odhadů vývojářem ---
  ulozPozadavekAOdhad(
    relace: SessionData | null,
    idZakazky: string,
    vstup: {
      nazev: string;
      priorita: 'M' | 'S' | 'C';
      je_funkcni: boolean;
      odhad_casu: number;
      odhad_nakladu: number;
    }
  ): void {
    const prihlaseny = authGuard.vyzadujRole(relace, ['VYVOJAR']);
    const zakazka = dbs.najdiZakazku(idZakazky);
    if (!zakazka) throw new Error('Zakázka nenalezena.');
    authGuard.overPristupKZakazce(prihlaseny, zakazka, dbs.ziskejPozorovaciTymy());
    overLzeUpravitPozadavky(idZakazky);
    if (!vstup.nazev.trim()) {
      throw new Error('Název požadavku nesmí být prázdný.');
    }

    dbs.ulozPozadavek({
      id_pozadavku: `POZ-${Date.now()}`,
      id_zakazky: idZakazky,
      nazev: vstup.nazev.trim(),
      priorita: vstup.priorita,
      je_funkcni: vstup.je_funkcni,
      odhad_casu: Math.max(0, Number(vstup.odhad_casu) || 0),
      odhad_nakladu: Math.max(0, Number(vstup.odhad_nakladu) || 0),
    });
  },

  upravPozadavek(
    relace: SessionData | null,
    vstup: {
      id_zakazky: string;
      id_pozadavku: string;
      nazev: string;
      priorita: 'M' | 'S' | 'C';
      je_funkcni: boolean;
      odhad_casu: number;
      odhad_nakladu: number;
    }
  ): void {
    const prihlaseny = authGuard.vyzadujRole(relace, ['VYVOJAR']);
    const zakazka = dbs.najdiZakazku(vstup.id_zakazky);
    if (!zakazka) throw new Error('Zakázka nenalezena.');
    authGuard.overPristupKZakazce(prihlaseny, zakazka, dbs.ziskejPozorovaciTymy());
    overLzeUpravitPozadavky(vstup.id_zakazky);
    if (!vstup.nazev.trim()) throw new Error('Název požadavku nesmí být prázdný.');
    const pozadavek = dbs.ziskejPozadavky(vstup.id_zakazky).find(
      (p) => p.id_pozadavku === vstup.id_pozadavku
    );
    if (!pozadavek) throw new Error('Požadavek nenalezen.');
    dbs.ulozPozadavek({
      ...pozadavek,
      nazev: vstup.nazev.trim(),
      priorita: vstup.priorita,
      je_funkcni: vstup.je_funkcni,
      odhad_casu: Math.max(0, Number(vstup.odhad_casu) || 0),
      odhad_nakladu: Math.max(0, Number(vstup.odhad_nakladu) || 0),
    });
  },

  schvalitAkci(
    relace: SessionData | null,
    idZakazky: string,
    akce: 'ODHADY' | 'PROVEDTELNOST' | 'LADENI_ZADANI' | 'PREDELANI_ZADANI' | 'SPOLECNA_SCHUZKA' | 'ZKOMPLETOVANI',
    data: Record<string, string> = {},
    odhadyRole?: OdhadRole[]
  ): string {
    const prihlaseny = authGuard.vyzadujRole(relace, ['MANAZER', 'VYVOJAR']);
    const zakazka = dbs.najdiZakazku(idZakazky);
    if (!zakazka) throw new Error('Zakázka nenalezena.');
    authGuard.overPristupKZakazce(prihlaseny, zakazka, dbs.ziskejPozorovaciTymy());

    const souhlasy = { ...(zakazka.souhlasy_akci || {}) };
    const role = prihlaseny.role;
    if (role !== 'MANAZER' && role !== 'VYVOJAR') {
      throw new Error('Akci může odsouhlasit pouze manažer nebo vývojář.');
    }
    const roleList = souhlasy[akce] || [];
    const prvniSouhlas = roleList.length === 0;
    const maNavrhOdhaduRoli = Boolean(zakazka.odhady_roli?.length);
    const navrhOdhatuRoli =
      akce === 'ODHADY' && !maNavrhOdhaduRoli ? validujOdhadyRoli(odhadyRole) : undefined;
    if (
      akce === 'PREDELANI_ZADANI' &&
      prvniSouhlas &&
      nactiPripominkyUprav(data.hodnoceni || '').length === 0
    ) {
      throw new Error('Před schválením předělávání zadejte hodnocení rozsahu úprav.');
    }
    if (!roleList.includes(role)) roleList.push(role);
    souhlasy[akce] = roleList;
    zakazka.souhlasy_akci = souhlasy;

    if (navrhOdhatuRoli) {
      zakazka.odhady_roli = navrhOdhatuRoli;
      zakazka.odhad_dalsi = data.odhad_dalsi?.trim() || '';
      zakazka.odhad_poznamky = data.odhad_poznamky?.trim() || '';
      zakazka.odhad_zdroju = navrhOdhatuRoli
        .map((odhad) => `${odhad.pocet_lidi}x ${odhad.nazev_role}`)
        .join(', ');
    }

    if (prvniSouhlas) {
      if (akce === 'LADENI_ZADANI') {
        zakazka.specifikace_zadani =
          data.specifikace_zadani?.trim() || zakazka.specifikace_zadani;
      } else if (akce === 'PREDELANI_ZADANI') {
        zakazka.zjistene_problemy = nactiPripominkyUprav(data.hodnoceni).join('\n');
      }
    }

    dbs.ulozZakazku(zakazka);

    if (!roleList.includes('MANAZER') || !roleList.includes('VYVOJAR')) {
      return `Souhlas role ${role === 'MANAZER' ? 'Manažer projektu' : 'Vývojář'} byl uložen. Čeká se na souhlas druhé role.`;
    }

    if (akce === 'PROVEDTELNOST') {
      const shrnutiPoznamek = (zakazka.poznamky_proveditelnosti || [])
        .map((poznamka) => {
          const autor = poznamka.autor_role === 'MANAZER' ? 'Manažer' : 'Vývojář';
          return `${autor}: ${poznamka.text}`;
        })
        .join('\n');
      this.posouditUplnostAProveditelnost(
        relace,
        idZakazky,
        shrnutiPoznamek || 'Bez kritických rozporů.'
      );
    } else if (akce === 'LADENI_ZADANI') {
      this.doladZadaniAPozadavky(relace, idZakazky, zakazka.specifikace_zadani);
    } else if (akce === 'SPOLECNA_SCHUZKA') {
      this.provedSpolecnouSchuzkuSeZakaznikem(
        relace,
        idZakazky,
        data.zapis || '',
        data.datum_schuzky || ''
      );
    } else if (akce === 'PREDELANI_ZADANI') {
      this.zhodnotRozsahDodatecnychUprav(relace, idZakazky, zakazka.zjistene_problemy);
      delete souhlasy.PREDELANI_ZADANI;
      zakazka.souhlasy_akci = souhlasy;
      dbs.ulozZakazku(zakazka);
    } else if (akce === 'ODHADY') {
      this.dokonciVypracovaniOdhadu(relace, idZakazky);
    } else if (akce === 'ZKOMPLETOVANI') {
      this.zkompletujPozadavky(relace, idZakazky);
    }

    return 'Akce byla odsouhlasena manažerem i vývojářem a systém ji provedl.';
  },

  smazPozadavek(relace: SessionData | null, idZakazky: string, idPozadavku: string): void {
    const prihlaseny = authGuard.vyzadujRole(relace, ['VYVOJAR']);
    const zakazka = dbs.najdiZakazku(idZakazky);
    if (!zakazka) throw new Error('Zakázka nenalezena.');
    authGuard.overPristupKZakazce(prihlaseny, zakazka, dbs.ziskejPozorovaciTymy());
    overLzeUpravitPozadavky(idZakazky);
    dbs.smazPozadavek(idPozadavku);
  },

  dokonciVypracovaniOdhadu(
    relace: SessionData | null,
    idZakazky: string
  ): void {
    const schvalujici = authGuard.vyzadujRole(relace, ['VYVOJAR', 'MANAZER']);
    const zakazka = dbs.najdiZakazku(idZakazky);
    if (!zakazka) throw new Error('Zakázka nenalezena.');
    authGuard.overPristupKZakazce(schvalujici, zakazka, []);
    const souhlasy = zakazka.souhlasy_akci?.ODHADY || [];
    if (!souhlasy.includes('MANAZER') || !souhlasy.includes('VYVOJAR')) {
      throw new Error('Odhady musí odsouhlasit manažer i vývojář.');
    }

    const pozadavky = dbs.ziskejPozadavky(idZakazky);
    if (pozadavky.length === 0) {
      throw new Error('Před dokončením odhadů musí zakázka obsahovat alespoň jeden požadavek.');
    }

    const odhadyRoli = validujOdhadyRoli(zakazka.odhady_roli);
    const souhrnOdhadu = spocitejSouhrnOdhaduRoli(odhadyRoli);
    stavovyAutomat.overPrechod(zakazka.stav, 'Čeká na odeslání');
    zakazka.casovy_odhad_hodiny = souhrnOdhadu.cas_hodiny;
    zakazka.stav = 'Čeká na odeslání';
    zakazka.datum_zmeny_stavu = dbs.ziskejVirtualniCas();
    dbs.ulozZakazku(zakazka);
  },

  // --- REQ-F-15: Informování zákazníka o vypracovaném zadání ---
  odesliZadaniZakaznikovi(relace: SessionData | null, idZakazky: string): void {
    authGuard.vyzadujRole(relace, ['MANAZER']);
    const zakazka = dbs.najdiZakazku(idZakazky);
    if (!zakazka) throw new Error('Zakázka nenalezena.');
    const zakaznik = dbs.najdiZakaznika(zakazka.id_zakaznika);
    if (!zakaznik) throw new Error('Zákazník nenalezena.');

    stavovyAutomat.overPrechod(zakazka.stav, 'Čeká na schválení');
    zakazka.stav = 'Čeká na schválení';
    zakazka.datum_zmeny_stavu = dbs.ziskejVirtualniCas();
    zakazka.upominka_24h_odeslana = false;
    dbs.ulozZakazku(zakazka);

    const pozadavky = dbs.ziskejPozadavky(idZakazky);
    const odhadyRoli = zakazka.odhady_roli || [];
    const souhrnOdhadu = spocitejSouhrnOdhaduRoli(odhadyRoli);
    const seznamText = pozadavky
      .map(
        (p, i) =>
          `${i + 1}. [${p.je_funkcni ? 'F' : 'NF'} | Priorita ${p.priorita}] ${p.nazev} (${p.odhad_casu} hod)`
      )
      .join('\n');
    const odhadyRoliText = odhadyRoli
      .map((odhad) => {
        const celkemHodin = odhad.pocet_lidi * odhad.cas_hodin_na_osobu;
        const celkemNakladu = odhad.pocet_lidi * odhad.naklady_kc_na_osobu;
        return `- ${odhad.nazev_role}: počet osob ${odhad.pocet_lidi}, ${odhad.cas_hodin_na_osobu} hod/osoba (${celkemHodin} hod celkem), ${odhad.naklady_kc_na_osobu.toLocaleString('cs-CZ')} Kč/osoba (${celkemNakladu.toLocaleString('cs-CZ')} Kč celkem)`;
      })
      .join('\n');
    const dalsiText = zakazka.odhad_dalsi ? `\nDalší: ${zakazka.odhad_dalsi}` : '';
    const poznamkyText = zakazka.odhad_poznamky ? `\nPoznámky: ${zakazka.odhad_poznamky}` : '';

    serviceTasks.odesliEmail(
      idZakazky,
      zakaznik.id_zakaznika,
      zakaznik.email,
      `Finální zadání ke schválení – ${zakazka.nazev} (${idZakazky})`,
      `Specifikace zadání:\n${zakazka.specifikace_zadani}\n\nSpecifikované požadavky:\n${seznamText}\n\nOdhady podle rolí:\n${odhadyRoliText}${dalsiText}${poznamkyText}\n\nCelkový časový odhad: ${souhrnOdhadu.cas_hodiny} hod | Odhad nákladů: ${souhrnOdhadu.naklady_kc.toLocaleString('cs-CZ')} Kč`,
      'FINALNI_ZADANI',
      false
    );
  },

  // --- REQ-F-20: Manuální odeslání upomínky manažerem ---
  odesliUpominkuZakaznikovi(relace: SessionData | null, idZakazky: string): void {
    authGuard.vyzadujRole(relace, ['MANAZER']);
    const zakazka = dbs.najdiZakazku(idZakazky);
    if (!zakazka || zakazka.stav !== 'Čeká na schválení') {
      throw new Error('Upomínku lze odeslat pouze u zakázky ve stavu "Čeká na schválení".');
    }
    const zakaznik = dbs.najdiZakaznika(zakazka.id_zakaznika);
    if (!zakaznik) throw new Error('Zákazník nenalezena.');

    serviceTasks.odesliEmail(
      idZakazky,
      zakaznik.id_zakaznika,
      zakaznik.email,
      `Upomínka k vypracovanému zadání (${idZakazky})`,
      `Dobrý den, dovolujeme si připomenout zadání zakázky "${zakazka.nazev}", které čeká na Vaše schválení.`,
      'UPOMINKA',
      true
    );
  },

  // --- REQ-F-13, REQ-F-16, REQ-F-18, REQ-F-23, REQ-F-24: Reakce zákazníka na zadání ---
  zpracujReakciZakaznikaNaZadani(
    relace: SessionData | null,
    idZakazky: string,
    idEmailu: string | null,
    schvaleno: boolean,
    pripominky?: string
  ): void {
    const klient = authGuard.vyzadujRole(relace, ['ZAKAZNIK']);
    const zakazka = dbs.najdiZakazku(idZakazky);
    if (!zakazka) throw new Error('Zakázka nenalezena.');
    authGuard.overPristupKZakazce(klient, zakazka, []);

    if (zakazka.stav !== 'Čeká na schválení') {
      throw new Error('Zakázka aktuálně nečeká na schválení zákazníkem.');
    }

    if (idEmailu) {
      dbs.oznacEmailVyrizeny(idEmailu);
    }

    if (schvaleno) {
      stavovyAutomat.overPrechod(zakazka.stav, 'Schválená');
      zakazka.stav = 'Schválená';
      zakazka.datum_zmeny_stavu = dbs.ziskejVirtualniCas();
      dbs.ulozZakazku(zakazka);
    } else {
      // Po dvou kolech úprav zákazník může odmítnout ještě jednou; třetí odmítnutí zakázku ukončí.
      zakazka.pocet_kol_uprav += 1;
      const novaPripominka = pripominky?.trim() || 'Zákazník požaduje doplnění zadání.';
      zakazka.zjistene_problemy = novaPripominka;
      zakazka.pripominky_zadani = [...(zakazka.pripominky_zadani || []), novaPripominka];
      zakazka.datum_zmeny_stavu = dbs.ziskejVirtualniCas();

      if (zakazka.pocet_kol_uprav >= 3) {
        stavovyAutomat.overPrechod(zakazka.stav, 'Ukončená (nesplněno)');
        zakazka.stav = 'Ukončená (nesplněno)';
        dbs.ulozZakazku(zakazka);

        const zakaznik = dbs.najdiZakaznika(zakazka.id_zakaznika);
        if (zakaznik) {
          serviceTasks.odesliEmail(
            idZakazky,
            zakaznik.id_zakaznika,
            zakaznik.email,
            `Ukončení sběru požadavků – nesplnění limitu úprav (${idZakazky})`,
            `Dobrý den, zadání zakázky "${zakazka.nazev}" nebylo schváleno ani po vyčerpání maximálního limitu 2 kol úprav. Po třetím odmítnutí byl sběr požadavků ukončen jako nesplněný (REQ-F-18 / REQ-F-24).`,
            'UKONCENI',
            true
          );
        }
      } else {
        stavovyAutomat.overPrechod(zakazka.stav, 'V realizaci');
        zakazka.stav = 'V realizaci';
        dbs.ulozZakazku(zakazka);
      }
    }
  },

  // --- REQ-F-17: Žádost zákazníka o zrušení sběru požadavků ---
  zrusitSberPozadavkuZakaznikem(
    relace: SessionData | null,
    idZakazky: string,
    duvod: string
  ): void {
    const klient = authGuard.vyzadujRole(relace, ['ZAKAZNIK']);
    const zakazka = dbs.najdiZakazku(idZakazky);
    if (!zakazka) throw new Error('Zakázka nenalezena.');
    authGuard.overPristupKZakazce(klient, zakazka, []);

    if (stavovyAutomat.jeKonecnyStav(zakazka.stav)) {
      throw new Error('Zakázka je již v konečném stavu.');
    }

    stavovyAutomat.overPrechod(zakazka.stav, 'Ukončená (nesplněno)');
    zakazka.stav = 'Ukončená (nesplněno)';
    zakazka.datum_zmeny_stavu = dbs.ziskejVirtualniCas();
    dbs.ulozZakazku(zakazka);

    const zakaznik = dbs.najdiZakaznika(zakazka.id_zakaznika);
    const pozadavky = dbs.ziskejPozadavky(idZakazky);
    if (zakaznik) {
      serviceTasks.odesliEmail(
        idZakazky,
        zakaznik.id_zakaznika,
        zakaznik.email,
        `Potvrzení zrušení sběru a předání dosavadních výsledků (${idZakazky})`,
        `Dobrý den, na základě Vaší žádosti (${duvod || 'bez udání důvodu'}) byl sběr požadavků zrušen. Zasíláme dosavadní výsledky (${pozadavky.length} rozpracovaných požadavků, stav specifikace: ${zakazka.specifikace_zadani}).`,
        'ZRUSENI_SBERU',
        true
      );
    }
  },

  // --- Simulační nástroje prototypu ---
  posunVirtualniCas(hodiny: number): string[] {
    const aktualni = new Date(dbs.ziskejVirtualniCas()).getTime();
    const novy = new Date(aktualni + hodiny * 3600 * 1000).toISOString();
    dbs.nastavVirtualniCas(novy);
    return serviceTasks.vyhodnotCasoveTriggery();
  },

  resetujDemoData(): void {
    dbs.resetujDb();
  },

  // --- REQ-F-25: Vytvoření nového zákazníka ---
  vytvorZakaznika(
    relace: SessionData | null,
    vstup: { nazev_spolecnosti: string; kontaktni_osoba: string; email: string }
  ): Zakaznik {
    authGuard.vyzadujRole(relace, ['MANAZER']);

    const nazevSpolecnosti = vstup.nazev_spolecnosti.trim();
    const kontaktniOsoba = vstup.kontaktni_osoba.trim();
    const email = vstup.email.trim().toLowerCase();

    if (!nazevSpolecnosti) throw new Error('Název společnosti je povinný.');
    if (!kontaktniOsoba) throw new Error('Kontaktní osoba je povinná.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error('Zadejte platnou e-mailovou adresu.');
    }

    const stavajici = dbs.ziskejZakazniky();
    if (stavajici.some((z) => z.email.toLowerCase() === email)) {
      throw new Error('Zákazník s touto e-mailovou adresou již existuje.');
    }

    const pouzitaCisla = stavajici
      .map((z) => Number(z.id_zakaznika.match(/z-klient-(\d+)$/)?.[1] || 0))
      .filter((cislo) => cislo > 0);
    const noveCislo = (Math.max(0, ...pouzitaCisla) + 1).toString().padStart(3, '0');

    const novy: Zakaznik = {
      id_zakaznika: `z-klient-${noveCislo}`,
      nazev_spolecnosti: nazevSpolecnosti,
      kontaktni_osoba: kontaktniOsoba,
      email,
    };

    dbs.ulozZakaznika(novy);
    return novy;
  },
};
