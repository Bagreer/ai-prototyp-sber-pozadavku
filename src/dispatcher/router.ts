import { AppAkce } from "../akce/typyAkci";

export interface RozparsovanaCesta {
  stranka: 'prihlaseni' | 'prehled' | 'zakazka' | 'to-be' | 'emaily' | 'zakaznici';
  paramId?: string;
}

export const router = {
  ziskejAktualniCestu(): string {
    const hash = window.location.hash.replace(/^#/, '');
    return hash || '/prehled';
  },

  nastavCestu(cesta: string): void {
    const normalizovana = cesta.startsWith('/') ? cesta : `/${cesta}`;
    if (window.location.hash !== `#${normalizovana}`) {
      window.location.hash = normalizovana;
    }
  },

  rozparsujCestu(cesta: string): RozparsovanaCesta {
    const casti = cesta.split('#');
    const cista = casti[casti.length - 1];
    if (cista === '/prihlaseni') {
      return { stranka: 'prihlaseni' };
    }
    if (cista === '/to-be') {
      return { stranka: 'to-be' };
    }
    if (cista === '/emaily') {
      return { stranka: 'emaily' };
    }
    if (cista.startsWith('/zakazka/')) {
      const id = cista.replace('/zakazka/', '').trim();
      return { stranka: 'zakazka', paramId: id };
    }
    if (cista === '/zakaznici') {
      return { stranka: 'zakaznici' };
    }
    return { stranka: 'prehled' };
  },
  prevedCestuNaAkci(cesta: string): AppAkce {
    return { type: 'NAVIGOVAT', payload: { cesta } };
  }
};


