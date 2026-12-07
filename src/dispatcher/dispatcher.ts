import { AppAkce } from '../akce/typyAkci';
import { vykonatAkci } from '../akce/vykonavacAkci';
import { DB_CHANNEL_NAME, DB_STORAGE_KEY } from '../dbs/database';
import { SessionData } from '../types/domain';
import { router } from './router';

const SESSION_KEY = 'prototyp_sber_pozadavku_session_v1';

export interface StavAplikace {
  relace: SessionData | null;
  cesta: string;
  zprava: { typ: 'success' | 'error'; text: string } | null;
}

type Listener = (stav: StavAplikace) => void;

/**
 * Centrální dispatcher.
 * - Udržuje izolovanou relaci záložky v `sessionStorage`.
 * - Poslouchá změny sdílené databáze (`storage` event + `BroadcastChannel`) a automaticky překresluje pohledy.
 * - Zpracovává všechny uživatelské akce a řídí lokální navigaci.
 */
class AppDispatcher {
  private listeners: Listener[] = [];
  private aktualniZprava: { typ: 'success' | 'error'; text: string } | null = null;

  constructor() {
    // Automatická synchronizace při změně v jiné záložce prohlížeče
    window.addEventListener('storage', (event: StorageEvent) => {
      if (event.key === DB_STORAGE_KEY) {
        this.notifikuj();
      }
    });

    if (typeof BroadcastChannel !== 'undefined') {
      const channel = new BroadcastChannel(DB_CHANNEL_NAME);
      channel.onmessage = () => {
        this.notifikuj();
      };
    }

    // Lokální navigace přes hash URL
    window.addEventListener('hashchange', () => {
      const relace = this.ziskejRelaci();
      if (relace) {
        relace.aktualni_cesta = router.ziskejAktualniCestu();
        this.ulozRelaci(relace);
      }
      this.notifikuj();
    });
  }

  public prihlasSe(listener: Listener): void {
    this.listeners.push(listener);
  }

  public ziskejRelaci(): SessionData | null {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as SessionData;
    } catch {
      return null;
    }
  }

  private ulozRelaci(relace: SessionData | null): void {
    if (!relace) {
      sessionStorage.removeItem(SESSION_KEY);
    } else {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(relace));
    }
  }

  public ziskejStav(): StavAplikace {
    const relace = this.ziskejRelaci();
    const cesta = relace ? router.ziskejAktualniCestu() : '/prihlaseni';
    return {
      relace,
      cesta,
      zprava: this.aktualniZprava,
    };
  }

  public vymazZpravu(): void {
    this.aktualniZprava = null;
    this.notifikuj();
  }

  public dispatch(akce: AppAkce): void {
    const aktualniRelace = this.ziskejRelaci();
    try {
      const vysledek = vykonatAkci(akce, aktualniRelace);

      if (vysledek.novaRelace !== undefined) {
        this.ulozRelaci(vysledek.novaRelace);
      }

      if (vysledek.novaCesta) {
        const cil = vysledek.novaCesta;
        const rel = this.ziskejRelaci();
        if (rel) {
          rel.aktualni_cesta = cil;
          this.ulozRelaci(rel);
        }
        router.nastavCestu(cil);
      }

      this.aktualniZprava = vysledek.zprava
        ? { typ: 'success', text: vysledek.zprava }
        : null;
    } catch (err: unknown) {
      const text = err instanceof Error ? err.message : 'Neočekávaná chyba při provádění akce.';
      this.aktualniZprava = { typ: 'error', text };
    }

    this.notifikuj();
  }

  public notifikuj(): void {
    const stav = this.ziskejStav();
    for (const listener of this.listeners) {
      listener(stav);
    }
  }
}

export const dispatcher = new AppDispatcher();
