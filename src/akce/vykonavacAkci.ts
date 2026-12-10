import { zakazkyApi } from '../api/zakazkyApi';
import { SessionData } from '../types/domain';
import { AppAkce } from './typyAkci';

export interface VysledekAkce {
  novaRelace?: SessionData | null;
  novaCesta?: string;
  zprava?: string;
}

/**
 * Vrstva `akce` mapuje uživatelské záměry z GUI na konkrétní operace v `api`.
 * Nikdy nekomunikuje přímo s `dbs`.
 */
export function vykonatAkci(akce: AppAkce, relace: SessionData | null): VysledekAkce {
  switch (akce.type) {
    case 'PRIHLASIT': {
      const novaRelace: SessionData = {
        id_subjektu: akce.payload.id_subjektu,
        jmeno: akce.payload.jmeno,
        role: akce.payload.role,
        aktualni_cesta: '/prehled',
      };
      return {
        novaRelace,
        novaCesta: '/prehled',
        zprava: `Přihlášení úspěšné: ${akce.payload.jmeno}.`,
      };
    }

    case 'ODHLASIT': {
      return {
        novaRelace: null,
        novaCesta: '/prihlaseni',
        zprava: 'Byli jste odhlášeni z této záložky.',
      };
    }

    case 'NAVIGOVAT': {
      return {
        novaCesta: akce.payload.cesta,
      };
    }

    case 'ZMEDIT_DATUM_SCHUZKY': {
      zakazkyApi.zmenDatumSchuzky(relace, akce.payload);
      return { zprava: 'Datum a čas schůzky byly upraveny.' };
    }

    case 'ZMENIT_TERMIN_POZOROVANI': {
      zakazkyApi.zmenTerminPozorovani(relace, akce.payload.id_zakazky, akce.payload.novy_termin);
      return { zprava: 'Termín on-site pozorování byl změněn.' };
    }

    case 'PRIDAT_POZNAMKU_PROVEDTELNOSTI': {
      const pocet = zakazkyApi.pridejPoznamkuProveditelnosti(
        relace,
        akce.payload.id_zakazky,
        akce.payload.text
      );
      return { zprava: `Poznámka k proveditelnosti byla uložena (${pocet}/5 pro vaši roli).` };
    }

    case 'UPRAVIT_POZADAVEK': {
      zakazkyApi.upravPozadavek(relace, akce.payload);
      return { zprava: 'Požadavek i jeho odhady byly upraveny.' };
    }

    case 'SCHVALIT_AKCI': {
      const vysledek = zakazkyApi.schvalitAkci(
        relace,
        akce.payload.id_zakazky,
        akce.payload.akce,
        akce.payload.data,
        akce.payload.odhady_roli
      );
      return { zprava: vysledek };
    }

    case 'VYTVORIT_ZAKAZKU': {
      const nova = zakazkyApi.vytvorZakazkuZMandatu(relace, akce.payload);
      return {
        novaCesta: `/zakazka/${nova.id_zakazky}`,
        zprava: `Zakázka ${nova.id_zakazky} byla vytvořena na základě mandátu (REQ-F-01).`,
      };
    }

    case 'VYTVORIT_ZAKAZNIKA': {
      const novy = zakazkyApi.vytvorZakaznika(relace, akce.payload);
      return {
        zprava: `Zákazník ${novy.nazev_spolecnosti} byl vytvořen (${novy.id_zakaznika}).`,
      };
    }

    case 'SJEDNAT_SCHUZKU': {
      zakazkyApi.sjednejSchuzku(relace, akce.payload);
      return { zprava: 'Schůzka byla sjednána ve stavu "plánovaná" (UC-01).' };
    }

    case 'PROVEST_SCHUZKU': {
      zakazkyApi.provedSchuzku(
        relace,
        akce.payload.id_zakazky,
        akce.payload.id_schuzky,
        akce.payload.zapis
      );
      return { zprava: 'Schůzka byla označena jako provedená a zápis uložen (UC-02/UC-03).' };
    }

    case 'DOKONCIT_PRIPRAVU_POZOROVANI': {
      zakazkyApi.dokonciPripravuPozorovani(relace, akce.payload.id_zakazky);
      return { zprava: 'Příprava na on-site pozorování byla odsouhlasena pozorovacím týmem.' };
    }

    case 'PRIDAT_ZAZNAM_POZOROVANI': {
      zakazkyApi.pridejZaznamZPozorovani(
        relace,
        akce.payload.id_zakazky,
        akce.payload.popis_zjisteni
      );
      return { zprava: 'Záznam z on-site pozorování byl uložen do systému (REQ-F-05).' };
    }

    case 'UPOZORNIT_MANAZERA_NA_SKLUZ': {
      zakazkyApi.upozorniManazeraNaSkluz(
        relace,
        akce.payload.id_zakazky,
        akce.payload.zprava
      );
      return { zprava: 'Manažer projektu byl upozorněn na riziko nedodržení termínu (UC-04).' };
    }

    case 'POZADAT_O_PRODLOUZENI_POZOROVANI': {
      zakazkyApi.pozadejOProdlouzeniPozorovani(
        relace,
        akce.payload.id_zakazky,
        akce.payload.novy_termin,
        akce.payload.duvod
      );
      return { zprava: 'Žádost o prodloužení pozorování byla odeslána zákazníkovi e-mailem (REQ-F-06).' };
    }

    case 'ROZHODNOUT_O_PRODLOUZENI': {
      zakazkyApi.rozhodniOProdlouzeniPozorovani(
        relace,
        akce.payload.id_zakazky,
        akce.payload.id_emailu,
        akce.payload.schvaleno,
        akce.payload.novy_termin
      );
      return {
        zprava: akce.payload.schvaleno
          ? 'Prodloužení termínu pozorování bylo potvrzeno (REQ-F-08).'
          : 'Žádost o prodloužení pozorování byla zamítnuta (REQ-F-22).',
      };
    }

    case 'DOKONCIT_POZOROVANI': {
      zakazkyApi.dokonciPozorovani(relace, akce.payload.id_zakazky);
      return {
        zprava: 'Pozorování bylo dokončeno a zákazník byl informován (REQ-F-27 / REQ-F-19).',
      };
    }

    case 'ZHODNOTIT_DODATECNE_UPRAVY': {
      const vysledek = zakazkyApi.schvalitAkci(
        relace,
        akce.payload.id_zakazky,
        'PREDELANI_ZADANI',
        { hodnoceni: akce.payload.hodnoceni }
      );
      return { zprava: vysledek };
    }

    case 'ZKOMPLETUJ_POZADAVKY': {
      zakazkyApi.zkompletujPozadavky(relace, akce.payload.id_zakazky);
      return { zprava: 'Požadavky byly zkompletovány (UC-05).' };
    }

    case 'POSOUDIT_UPLNOST': {
      const vysledek = zakazkyApi.schvalitAkci(
        relace,
        akce.payload.id_zakazky,
        'PROVEDTELNOST',
        { zjistene_problemy: akce.payload.zjistene_problemy }
      );
      return { zprava: vysledek };
    }

    case 'PROVEST_SPOLECNOU_SCHUZKU': {
      zakazkyApi.provedSpolecnouSchuzkuSeZakaznikem(
        relace,
        akce.payload.id_zakazky,
        akce.payload.zapis,
        akce.payload.datum_schuzky
      );
      return { zprava: 'Společná schůzka se zákazníkem byla zaznamenána (UC-07).' };
    }

    case 'DOLADIT_ZADANI': {
      const vysledek = zakazkyApi.schvalitAkci(
        relace,
        akce.payload.id_zakazky,
        'LADENI_ZADANI',
        { specifikace_zadani: akce.payload.specifikace_zadani }
      );
      return { zprava: vysledek };
    }

    case 'PRIDAT_POZADAVEK': {
      zakazkyApi.ulozPozadavekAOdhad(relace, akce.payload.id_zakazky, akce.payload);
      return { zprava: 'Požadavek včetně časového a nákladového odhadu byl uložen (REQ-F-12).' };
    }

    case 'SMAZAT_POZADAVEK': {
      zakazkyApi.smazPozadavek(relace, akce.payload.id_zakazky, akce.payload.id_pozadavku);
      return { zprava: 'Požadavek byl odebrán.' };
    }

    case 'DOKONCIT_ODHADY': {
      const vysledek = zakazkyApi.schvalitAkci(
        relace,
        akce.payload.id_zakazky,
        'ODHADY',
        {
          odhad_dalsi: akce.payload.odhad_dalsi || '',
          odhad_poznamky: akce.payload.odhad_poznamky || '',
        },
        akce.payload.odhady_roli
      );
      return { zprava: vysledek };
    }

    case 'ODESLAT_ZADANI_ZAKAZNIKOVI': {
      zakazkyApi.odesliZadaniZakaznikovi(relace, akce.payload.id_zakazky);
      return { zprava: 'Finální zadání bylo odesláno zákazníkovi e-mailem (REQ-F-15).' };
    }

    case 'ODESLAT_UPOMINKU': {
      zakazkyApi.odesliUpominkuZakaznikovi(relace, akce.payload.id_zakazky);
      return { zprava: 'Upomínka byla odeslána zákazníkovi (REQ-F-20).' };
    }

    case 'REAKCE_ZAKAZNIKA_ZADANI': {
      zakazkyApi.zpracujReakciZakaznikaNaZadani(
        relace,
        akce.payload.id_zakazky,
        akce.payload.id_emailu,
        akce.payload.schvaleno,
        akce.payload.pripominky
      );
      return {
        zprava: akce.payload.schvaleno
          ? 'Finální zadání bylo schváleno zákazníkem (REQ-F-23).'
          : 'Zadání bylo vráceno s připomínkami k dalšímu kolu úprav (REQ-F-13 / REQ-F-24).',
      };
    }

    case 'ZRUSIT_SBER_ZAKAZNIKEM': {
      zakazkyApi.zrusitSberPozadavkuZakaznikem(
        relace,
        akce.payload.id_zakazky,
        akce.payload.duvod
      );
      return {
        zprava: 'Sběr požadavků byl na žádost zákazníka zrušen a dosavadní výsledky byly odeslány (REQ-F-17).',
      };
    }

    case 'POSUNOUT_CAS': {
      const udalosti = zakazkyApi.posunVirtualniCas(akce.payload.hodiny);
      return {
        zprava:
          udalosti.length > 0
            ? `Čas posunut o +${akce.payload.hodiny} h. Spuštěné události: ${udalosti.join(' | ')}`
            : `Virtuální čas posunut o +${akce.payload.hodiny} hodin.`,
      };
    }

    case 'RESETOVAT_DB': {
      zakazkyApi.resetujDemoData();
      return { zprava: 'Databáze byla obnovena do výchozího stavu.' };
    }
  }
}
