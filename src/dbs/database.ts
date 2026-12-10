import {
  DatabaseSchema,
  NotifikaceSystemu,
  Pozadavek,
  PozorovaciTym,
  Schuzka,
  SimulovanyEmail,
  Uzivatel,
  Zakazka,
  Zakaznik,
  ZaznamZPozorovani,
  ZaznamZeSchuzky,
} from '../types/domain';
import { vytvorVychoziData } from './seed';

export const DB_STORAGE_KEY = 'prototyp_sber_pozadavku_db_v1';
export const DB_CHANNEL_NAME = 'prototyp_sber_pozadavku_sync';

const channel =
  typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(DB_CHANNEL_NAME) : null;

/**
 * Simulovaná databáze přežívající mezi záložkami prohlížeče (localStorage + BroadcastChannel).
 * Tuto vrstvu smí volat výhradně modul `api`.
 */
export const dbs = {
  nactiDb(): DatabaseSchema {
    const raw = localStorage.getItem(DB_STORAGE_KEY);
    if (!raw) {
      const vychozi = vytvorVychoziData();
      this.ulozDb(vychozi);
      return vychozi;
    }
    try {
      const db = JSON.parse(raw) as DatabaseSchema;
      const vychozi = vytvorVychoziData();
      let upraveno = false;

      vychozi.uzivatele.forEach((uzivatel) => {
        if (!db.uzivatele.some((u) => u.id_uzivatele === uzivatel.id_uzivatele)) {
          db.uzivatele.push(uzivatel);
          upraveno = true;
        }
      });

      vychozi.pozorovaci_tymy.forEach((tym) => {
        if (!db.pozorovaci_tymy.some((t) => t.id_uzivatele === tym.id_uzivatele && t.id_zakazky === tym.id_zakazky)) {
          db.pozorovaci_tymy.push(tym);
          upraveno = true;
        }
      });

      if (upraveno) this.ulozDb(db);
      return db;
    } catch {
      const vychozi = vytvorVychoziData();
      this.ulozDb(vychozi);
      return vychozi;
    }
  },

  ulozDb(db: DatabaseSchema): void {
    db.posledni_aktualizace = Date.now();
    localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(db));
    if (channel) {
      channel.postMessage({ type: 'DB_UPDATED', timestamp: db.posledni_aktualizace });
    }
  },

  resetujDb(): void {
    const vychozi = vytvorVychoziData();
    this.ulozDb(vychozi);
  },

  ziskejVirtualniCas(): string {
    return this.nactiDb().virtualni_cas;
  },

  nastavVirtualniCas(isoCas: string): void {
    const db = this.nactiDb();
    db.virtualni_cas = isoCas;
    this.ulozDb(db);
  },

  ziskejUzivatele(): Uzivatel[] {
    return this.nactiDb().uzivatele;
  },

  ziskejZakazniky(): Zakaznik[] {
    return this.nactiDb().zakaznici;
  },

  pridejZakaznika(zakaznik: Zakaznik): void {
    const db = this.nactiDb();
    db.zakaznici.push(zakaznik);
    this.ulozDb(db);
  },

  najdiZakaznika(idZakaznika: string): Zakaznik | undefined {
    return this.nactiDb().zakaznici.find((z) => z.id_zakaznika === idZakaznika);
  },

  ulozZakaznika(zakaznik: Zakaznik): void {
    const db = this.nactiDb();
    const index = db.zakaznici.findIndex((z) => z.id_zakaznika === zakaznik.id_zakaznika);
    if (index >= 0) {
      db.zakaznici[index] = zakaznik;
    } else {
      db.zakaznici.push(zakaznik);
    }
    this.ulozDb(db);
  },

  ziskejZakazky(): Zakazka[] {
    return this.nactiDb().zakazky;
  },

  najdiZakazku(idZakazky: string): Zakazka | undefined {
    return this.nactiDb().zakazky.find((z) => z.id_zakazky === idZakazky);
  },

  ulozZakazku(upravena: Zakazka): void {
    const db = this.nactiDb();
    const index = db.zakazky.findIndex((z) => z.id_zakazky === upravena.id_zakazky);
    if (index >= 0) {
      db.zakazky[index] = upravena;
    } else {
      db.zakazky.push(upravena);
    }
    this.ulozDb(db);
  },

  ziskejPozorovaciTymy(): PozorovaciTym[] {
    return this.nactiDb().pozorovaci_tymy;
  },

  priradPozorovatele(zaznam: PozorovaciTym): void {
    const db = this.nactiDb();
    const existuje = db.pozorovaci_tymy.some(
      (p) => p.id_uzivatele === zaznam.id_uzivatele && p.id_zakazky === zaznam.id_zakazky
    );
    if (!existuje) {
      db.pozorovaci_tymy.push(zaznam);
      this.ulozDb(db);
    }
  },

  ziskejPozadavky(idZakazky: string): Pozadavek[] {
    return this.nactiDb().pozadavky.filter((p) => p.id_zakazky === idZakazky);
  },

  ulozPozadavek(pozadavek: Pozadavek): void {
    const db = this.nactiDb();
    const idx = db.pozadavky.findIndex((p) => p.id_pozadavku === pozadavek.id_pozadavku);
    if (idx >= 0) {
      db.pozadavky[idx] = pozadavek;
    } else {
      db.pozadavky.push(pozadavek);
    }
    this.ulozDb(db);
  },

  smazPozadavek(idPozadavku: string): void {
    const db = this.nactiDb();
    db.pozadavky = db.pozadavky.filter((p) => p.id_pozadavku !== idPozadavku);
    this.ulozDb(db);
  },

  ziskejSchuzky(idZakazky: string): Schuzka[] {
    return this.nactiDb().schuzky.filter((s) => s.id_zakazky === idZakazky);
  },

  ulozSchuzku(schuzka: Schuzka): void {
    const db = this.nactiDb();
    const idx = db.schuzky.findIndex((s) => s.id_schuzky === schuzka.id_schuzky);
    if (idx >= 0) {
      db.schuzky[idx] = schuzka;
    } else {
      db.schuzky.push(schuzka);
    }
    this.ulozDb(db);
  },

  ziskejZaznamySchuzek(idSchuzek: string[]): ZaznamZeSchuzky[] {
    return this.nactiDb().zaznamy_ze_schuzek.filter((z) => idSchuzek.includes(z.id_schuzky));
  },

  pridejZaznamSchuzky(zaznam: ZaznamZeSchuzky): void {
    const db = this.nactiDb();
    db.zaznamy_ze_schuzek.push(zaznam);
    this.ulozDb(db);
  },

  ziskejZaznamyPozorovani(idZakazky: string): ZaznamZPozorovani[] {
    return this.nactiDb().zaznamy_z_pozorovani.filter((z) => z.id_zakazky === idZakazky);
  },

  pridejZaznamPozorovani(zaznam: ZaznamZPozorovani): void {
    const db = this.nactiDb();
    db.zaznamy_z_pozorovani.push(zaznam);
    this.ulozDb(db);
  },

  ziskejEmaily(): SimulovanyEmail[] {
    return this.nactiDb().emaily;
  },

  pridejEmail(email: SimulovanyEmail): void {
    const db = this.nactiDb();
    db.emaily.unshift(email);
    this.ulozDb(db);
  },

  oznacEmailVyrizeny(idEmailu: string): void {
    const db = this.nactiDb();
    const em = db.emaily.find((e) => e.id_emailu === idEmailu);
    if (em) {
      em.vyrizeno = true;
      this.ulozDb(db);
    }
  },

  ziskejNotifikace(): NotifikaceSystemu[] {
    return this.nactiDb().notifikace;
  },

  pridejNotifikaci(notifikace: NotifikaceSystemu): void {
    const db = this.nactiDb();
    db.notifikace.unshift(notifikace);
    this.ulozDb(db);
  },
};
