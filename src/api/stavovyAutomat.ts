import { StavZakazky } from '../types/domain';

const POVOLENE_PRECHODY: Record<StavZakazky, StavZakazky[]> = {
  'Nová': ['V realizaci', 'Ukončená (nesplněno)'],
  'V realizaci': ['Zkompletována s možnými nedostatky', 'Ukončená (nesplněno)'],
  'Zkompletována s možnými nedostatky': ['Kompletní po úpravě', 'Ukončená (nesplněno)'],
  'Kompletní po úpravě': ['Ve finální verzi ladění', 'Ukončená (nesplněno)'],
  'Ve finální verzi ladění': ['Čeká na vypracování odhadů', 'Ukončená (nesplněno)'],
  'Čeká na vypracování odhadů': ['Čeká na odeslání', 'Ukončená (nesplněno)'],
  'Čeká na odeslání': ['Čeká na schválení', 'Ukončená (nesplněno)'],
  'Čeká na schválení': ['Schválená', 'V realizaci', 'Ukončená (nesplněno)'],
  'Schválená': [],
  'Ukončená (nesplněno)': [],
};

export const PORADI_STAVU: StavZakazky[] = [
  'Nová',
  'V realizaci',
  'Zkompletována s možnými nedostatky',
  'Kompletní po úpravě',
  'Ve finální verzi ladění',
  'Čeká na vypracování odhadů',
  'Čeká na odeslání',
  'Čeká na schválení',
  'Schválená',
];

export const stavovyAutomat = {
  overPrechod(aktualniStav: StavZakazky, cilovyStav: StavZakazky): void {
    const povolene = POVOLENE_PRECHODY[aktualniStav] || [];
    if (!povolene.includes(cilovyStav)) {
      throw new Error(
        `Stavový automat zakázal přechod ze stavu "${aktualniStav}" do stavu "${cilovyStav}".`
      );
    }
  },

  jeKonecnyStav(stav: StavZakazky): boolean {
    return stav === 'Schválená' || stav === 'Ukončená (nesplněno)';
  },
};
