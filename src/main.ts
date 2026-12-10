import { zakazkyApi } from './api/zakazkyApi';
import { dispatcher, StavAplikace } from './dispatcher/dispatcher';
import { router } from './dispatcher/router';
import {
  pripojLogikuManazera,
  vykresliManazerDetail,
  vykresliManazerPrehled,
  vykresliSpravuZakazniku,
} from './pohledy/manazer/manazerView';
import {
  pripojLogikuPozorovatele,
  vykresliPozorovatelDetail,
  vykresliPozorovatelPrehled,
} from './pohledy/pozorovatel/pozorovatelView';
import {
  pripojSdilenouLogikuLayoutu,
  vykresliLayout,
  ziskejNazevRole,
} from './pohledy/sdilene/layout';
import {
  pripojLogikuPrihlaseni,
  vykresliPrihlaseniView,
} from './pohledy/sdilene/prihlaseniView';
import {
  pripojLogikuVyvojare,
  vykresliToBeModelView,
  vykresliVyvojarDetail,
  vykresliVyvojarPrehled,
} from './pohledy/vyvojar/vyvojarView';
import {
  pripojLogikuZakaznika,
  vykresliEmailyView,
  vykresliZakaznikDetail,
  vykresliZakaznikPrehled,
} from './pohledy/zakaznik/zakaznikView';

const appRoot = document.getElementById('app')!;

function vykresliAplikaci(stav: StavAplikace): void {
  const { relace, cesta, zprava } = stav;

  document.title = relace
    ? ziskejNazevRole(relace.role)
    : 'Sběr a analýza požadavků - Prototyp TO-BE';

  // Pokud není uživatel v této záložce přihlášen, zobrazí se přihlášení pro danou záložku
  if (!relace || cesta === '/prihlaseni') {
    if (!relace) {
      document.title = 'Přihlášení | Sběr požadavků';
    }
    appRoot.innerHTML = vykresliPrihlaseniView(zprava);
    pripojLogikuPrihlaseni(appRoot);
    return;
  }

  document.title =
    relace.role === 'MANAZER'
      ? 'Manažer projektu | Sběr požadavků'
      : relace.role === 'VYVOJAR'
      ? 'Vývojář | Sběr požadavků'
      : relace.role === 'POZOROVATEL'
      ? 'Pozorovací tým | Sběr požadavků'
      : 'Zákazník | Sběr požadavků';

  const rozparsovano = router.rozparsujCestu(cesta);
  let obsahHtml = '';
  let aktivniIdZakazky: string | undefined;

  try {
    const prehled = zakazkyApi.ziskejPrehledProRoli(relace);

    if (rozparsovano.stranka === 'to-be') {
      zakazkyApi.overPristupKToBeModelu(relace);
      obsahHtml = vykresliToBeModelView();
    } else if (rozparsovano.stranka === 'emaily') {
      if (relace.role !== 'ZAKAZNIK' && relace.role !== 'MANAZER') {
        throw new Error(
          'Přístup odepřen (RBAC): Vaše role nemá přístup k e-mailové komunikaci se zákazníkem.'
        );
      }
      obsahHtml = vykresliEmailyView(prehled, relace.role === 'ZAKAZNIK');
    } else if (rozparsovano.stranka === 'zakazka' && rozparsovano.paramId) {
      aktivniIdZakazky = rozparsovano.paramId;
      const detail = zakazkyApi.ziskejDetailZakazky(relace, rozparsovano.paramId);

      if (relace.role === 'MANAZER') {
        obsahHtml = vykresliManazerDetail(detail);
      } else if (relace.role === 'VYVOJAR') {
        obsahHtml = vykresliVyvojarDetail(detail);
      } else if (relace.role === 'POZOROVATEL') {
        obsahHtml = vykresliPozorovatelDetail(detail);
      } else {
        obsahHtml = vykresliZakaznikDetail(detail);
      }
    } else if (rozparsovano.stranka === 'zakaznici') {
      if (relace.role !== 'MANAZER') {
        throw new Error('Přístup odepřen (RBAC): Správu zákazníků smí používat pouze manažer projektu.');
      }
      obsahHtml = vykresliSpravuZakazniku(prehled.zakaznici);
    } else {
      // Výchozí přehled podle přihlášené role
      if (relace.role === 'MANAZER') {
        obsahHtml = vykresliManazerPrehled(prehled);
      } else if (relace.role === 'VYVOJAR') {
        obsahHtml = vykresliVyvojarPrehled(prehled);
      } else if (relace.role === 'POZOROVATEL') {
        obsahHtml = vykresliPozorovatelPrehled(prehled);
      } else {
        obsahHtml = vykresliZakaznikPrehled(prehled);
      }
    }

    appRoot.innerHTML = vykresliLayout({
      relace,
      virtualniCas: prehled.virtualni_cas,
      aktivniCesta: cesta,
      zprava,
      obsahHtml,
    });
  } catch (err: unknown) {
    const chybaText =
      err instanceof Error ? err.message : 'Chyba oprávnění nebo neplatný požadavek.';
    const prehled = zakazkyApi.ziskejPrehledProRoli(relace);
    appRoot.innerHTML = vykresliLayout({
      relace,
      virtualniCas: prehled.virtualni_cas,
      aktivniCesta: cesta,
      zprava: { typ: 'error', text: chybaText },
      obsahHtml: `
        <div class="card">
          <h2>Přístup k zobrazení byl zablokován kontrolou oprávnění</h2>
          <p>${chybaText}</p>
          <button type="button" class="btn btn-primary" data-nav="/prehled">Návrat na povolený přehled</button>
        </div>
      `,
    });
  }

  pripojSdilenouLogikuLayoutu(appRoot);

  if (relace.role === 'MANAZER') {
    pripojLogikuManazera(appRoot, aktivniIdZakazky);
  } else if (relace.role === 'VYVOJAR') {
    pripojLogikuVyvojare(appRoot, aktivniIdZakazky);
  } else if (relace.role === 'POZOROVATEL') {
    pripojLogikuPozorovatele(appRoot, aktivniIdZakazky);
  } else if (relace.role === 'ZAKAZNIK') {
    pripojLogikuZakaznika(appRoot, aktivniIdZakazky);
  }
}

dispatcher.prihlasSe(vykresliAplikaci);
vykresliAplikaci(dispatcher.ziskejStav());
