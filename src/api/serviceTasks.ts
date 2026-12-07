import { dbs } from '../dbs/database';
import { TypSimulovanehoEmailu } from '../types/domain';
import { stavovyAutomat } from './stavovyAutomat';

const HODINA_MS = 3600 * 1000;
const DEN_MS = 24 * HODINA_MS;

export const serviceTasks = {
  odesliEmail(
    idZakazky: string,
    idZakaznika: string,
    komuEmail: string,
    predmet: string,
    obsah: string,
    typ: TypSimulovanehoEmailu,
    vyrizeno = true,
    navrhovanyTermin?: string
  ): void {
    dbs.pridejEmail({
      id_emailu: `EM-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      id_zakazky: idZakazky,
      id_zakaznika: idZakaznika,
      komu_email: komuEmail,
      predmet,
      obsah,
      typ,
      datum_odeslani: dbs.ziskejVirtualniCas(),
      vyrizeno,
      navrhovany_termin: navrhovanyTermin,
    });
  },

  /**
   * Vyhodnocení časově řízených automatických kroků (REQ-F-21, REQ-F-25, REQ-F-26).
   */
  vyhodnotCasoveTriggery(): string[] {
    const udalosti: string[] = [];
    const aktualniCasMs = new Date(dbs.ziskejVirtualniCas()).getTime();
    const zakazky = dbs.ziskejZakazky();

    for (const zakazka of zakazky) {
      if (stavovyAutomat.jeKonecnyStav(zakazka.stav)) {
        continue;
      }

      const zakaznik = dbs.najdiZakaznika(zakazka.id_zakaznika);

      // 1a. REQ-F-21: Upozornění manažerovi 3 dny před koncem pozorování
      if (
        zakazka.stav === 'V realizaci' &&
        !zakazka.pozorovani_dokonceno &&
        !zakazka.upozorneni_3dny_odeslano
      ) {
        const terminMs = new Date(zakazka.termin_pozorovani).getTime();
        const zbyvaMs = terminMs - aktualniCasMs;
        if (zbyvaMs <= 3 * DEN_MS) {
          zakazka.upozorneni_3dny_odeslano = true;
          dbs.ulozZakazku(zakazka);
          dbs.pridejNotifikaci({
            id_notifikace: `NOT-${Date.now()}-${zakazka.id_zakazky}`,
            id_zakazky: zakazka.id_zakazky,
            pro_roli: 'MANAZER',
            text: `REQ-F-21: U zakázky "${zakazka.nazev}" (${zakazka.id_zakazky}) zbývají nejvýše 3 dny do termínu pozorování a pozorování není dokončeno!`,
            datum: dbs.ziskejVirtualniCas(),
            precteno: false,
          });
          udalosti.push(
            `Automatické upozornění manažerovi (REQ-F-21): Blíží se termín pozorování u ${zakazka.id_zakazky}.`
          );
        }
      }

      // 1b & 1c. REQ-F-25 (24h upomínka) a REQ-F-26 (48h automatické schválení)
      if (zakazka.stav === 'Čeká na schválení') {
        const zmenaMs = new Date(zakazka.datum_zmeny_stavu).getTime();
        const uplynuloMs = aktualniCasMs - zmenaMs;

        // Po 48 hodinách automatické schválení (REQ-F-26)
        if (uplynuloMs >= 48 * HODINA_MS) {
          stavovyAutomat.overPrechod(zakazka.stav, 'Schválená');
          zakazka.stav = 'Schválená';
          zakazka.datum_zmeny_stavu = dbs.ziskejVirtualniCas();
          dbs.ulozZakazku(zakazka);

          if (zakaznik) {
            this.odesliEmail(
              zakazka.id_zakazky,
              zakaznik.id_zakaznika,
              zakaznik.email,
              `Automatické schválení zadání po 48 hodinách (${zakazka.id_zakazky})`,
              `Dobrý den, uplynulo 48 hodin od doručení zadání pro zakázku "${zakazka.nazev}" bez Vaší reakce. Dle smluvních podmínek je zadání automaticky považováno za schválené.`,
              'INFO',
              true
            );
          }
          udalosti.push(
            `Automatické schválení (REQ-F-26): Zakázka ${zakazka.id_zakazky} přešla po 48 h bez reakce do stavu "Schválená".`
          );
        } else if (uplynuloMs >= 24 * HODINA_MS && !zakazka.upominka_24h_odeslana) {
          // Po 24 hodinách automatická upomínka (REQ-F-25)
          zakazka.upominka_24h_odeslana = true;
          dbs.ulozZakazku(zakazka);

          if (zakaznik) {
            this.odesliEmail(
              zakazka.id_zakazky,
              zakaznik.id_zakaznika,
              zakaznik.email,
              `Upomínka: Čekáme na schválení zadání (${zakazka.id_zakazky})`,
              `Dobrý den, připomínáme vypracované zadání k zakázce "${zakazka.nazev}". Pokud neobdržíme reakci do 48 hodin od odeslání, bude zadání automaticky schváleno.`,
              'UPOMINKA',
              true
            );
          }
          udalosti.push(
            `Automatická upomínka (REQ-F-25): Odeslán e-mail zákazníkovi k zakázce ${zakazka.id_zakazky} po 24 h.`
          );
        }
      }
    }

    return udalosti;
  },
};
