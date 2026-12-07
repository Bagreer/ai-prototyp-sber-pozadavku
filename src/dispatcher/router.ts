export interface RozparsovanaCesta {
  stranka: 'prihlaseni' | 'prehled' | 'zakazka' | 'to-be' | 'emaily';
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
    const cista = cesta.replace(/^#/, '').split('?')[0];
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
    return { stranka: 'prehled' };
  },
};
