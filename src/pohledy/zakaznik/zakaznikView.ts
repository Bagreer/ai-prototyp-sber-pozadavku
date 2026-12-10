import { DetailZakazkyDto, PrehledProRoliDto } from '../../api/zakazkyApi';
import { spocitejSouhrnOdhaduRoli } from '../../api/odhadyRoli';
import { stavovyAutomat } from '../../api/stavovyAutomat';
import { dispatcher } from '../../dispatcher/dispatcher';
import { SimulovanyEmail, StavZakazky } from '../../types/domain';
import {
  escapeHtml,
  formatujDatumCas,
  ziskejStitekStavu,
} from '../sdilene/layout';
import { vykresliSouhrnOdhaduRoli } from '../sdilene/odhadyRoliView';

const POPIS_FAZE_ZAKAZKY: Record<StavZakazky, string> = {
  Nová: 'Zakázka je založená; probíhají úvodní schůzky.',
  'V realizaci':
    'Probíhá pozorování a tvorba nebo úprava zadání, včetně případných kol úprav.',
  'Zkompletována s možnými nedostatky':
    'Požadavky jsou zkompletovány; následuje společné posouzení úplnosti a proveditelnosti.',
  'Kompletní po úpravě':
    'Bylo dokončeno společné posouzení úplnosti a proveditelnosti.',
  'Ve finální verzi ladění': 'Zakázka čeká na společné doladění zadání a požadavků.',
  'Čeká na vypracování odhadů':
    'Vývojář může začít odhadovat časovou náročnost požadavků.',
  'Čeká na odeslání': 'Zadání je hotové a čeká na odeslání zákazníkovi.',
  'Čeká na schválení': 'Zadání je hotové a odeslané zákazníkovi.',
  Schválená:
    'Konečný stav – zákazník zadání odsouhlasil nebo uplynuly 2 dny bez reakce.',
  'Ukončená (nesplněno)':
    'Konečný stav – vyčerpán limit 2 kol úprav bez schválení.',
};

function vykresliFaziZakazky(stav: StavZakazky): string {
  return `
    ${ziskejStitekStavu(stav)}
    <div class="muted">${escapeHtml(POPIS_FAZE_ZAKAZKY[stav])}</div>
  `;
}

function vykresliKartuEmailu(email: SimulovanyEmail): string {
  let akceHtml = '';
  const jeUpominka = email.typ === 'UPOMINKA';

  if (!email.vyrizeno && email.typ === 'PRODLOUZENI_POZOROVANI') {
    akceHtml = `
      <div class="email-actions">
        <button
          type="button"
          class="btn btn-primary btn-sm"
          data-prodlouzeni-schvalit="${escapeHtml(email.id_zakazky)}"
          data-email-id="${escapeHtml(email.id_emailu)}"
          data-novy-termin="${escapeHtml(email.navrhovany_termin || '')}"
        >
          ✓ Souhlasím s prodloužením termínu (REQ-F-07)
        </button>
        <button
          type="button"
          class="btn btn-danger btn-sm"
          data-prodlouzeni-zamitnout="${escapeHtml(email.id_zakazky)}"
          data-email-id="${escapeHtml(email.id_emailu)}"
        >
          ✕ Zamítnout prodloužení (REQ-F-22)
        </button>
      </div>`;
  }

  if (!email.vyrizeno && email.typ === 'FINALNI_ZADANI') {
    akceHtml = `
      <div class="email-actions">
        <button
          type="button"
          class="btn btn-primary"
          data-zadani-schvalit="${escapeHtml(email.id_zakazky)}"
          data-email-id="${escapeHtml(email.id_emailu)}"
        >
          ✓ Schválit finální zadání (REQ-F-23)
        </button>
        <div class="inline-form" style="margin-top:0.75rem;">
          <input type="text" id="pripominky-${escapeHtml(
      email.id_emailu
    )}" placeholder="Připomínky k doplnění zadání..." />
          <button
            type="button"
            class="btn btn-warning btn-sm"
            data-zadani-vratit="${escapeHtml(email.id_zakazky)}"
            data-email-id="${escapeHtml(email.id_emailu)}"
          >
            ↩ Vrátit zadání k úpravě (REQ-F-13)
          </button>
        </div>
      </div>`;
  }

  return `
    <div class="email-card ${!email.vyrizeno ? 'email-unread' : ''}${jeUpominka ? ' email-reminder' : ''}">
      <div class="email-header">
        <div>
          ${jeUpominka ? '<span class="reminder-exclamation" aria-label="Upomínka">!</span>' : ''}
          ${!email.vyrizeno ? '<span class="badge badge-warning">VYŽADUJE REAKCI</span>' : ''}
          <strong>${escapeHtml(email.predmet)}</strong>
        </div>
        <span class="muted">${formatujDatumCas(email.datum_odeslani)}</span>
      </div>
      <div class="muted" style="font-size:0.85rem; margin-bottom:0.5rem;">
        Komu: ${escapeHtml(email.komu_email)} | Zakázka: ${escapeHtml(email.id_zakazky)}
      </div>
      <pre class="email-body">${escapeHtml(email.obsah)}</pre>
      ${akceHtml}
      ${jeUpominka
      ? `<div class="email-upominka" style="margin-top:0.5rem; color:red; font-weight:bold;">
              ! Pozor, jedná se o upomínku k zakázce ${escapeHtml(email.id_zakazky)}.
            </div>`
      : ''
    }
    </div>
  `;
}

export function vykresliZakaznikPrehled(prehled: PrehledProRoliDto): string {
  const { zakazky, emaily } = prehled;
  const nevyrizene = emaily.filter((e) => !e.vyrizeno);

  return `
    <div class="page-header">
      <div>
        <h1>Klientský portál &amp; Simulace e-mailové schránky</h1>
        <p class="muted">Omezený pohled zákazníka – přehled vlastních zakázek, doručených dokumentů a schvalování.</p>
      </div>
      <button type="button" class="btn btn-secondary" data-nav="/emaily">
        E-mailová schránka (${nevyrizene.length} nevyřízených)
      </button>
    </div>

    <div class="card">
      <h3>Vaše zakázky (${zakazky.length})</h3>
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Název zakázky</th>
              <th>Aktuální fáze zakázky</th>
              <th>Odmítnutí zadání</th>
              <th>Odhad pracnosti</th>
              <th>Akce</th>
            </tr>
          </thead>
          <tbody>
            ${zakazky
      .map(
        (z) => `
              <tr>
                <td><strong>${escapeHtml(z.id_zakazky)}</strong></td>
                <td>${escapeHtml(z.nazev)}</td>
                <td>${vykresliFaziZakazky(z.stav)}</td>
                <td>${z.pocet_kol_uprav} / 3</td>
                <td>${z.casovy_odhad_hodiny > 0 ? `${z.casovy_odhad_hodiny} hod` : 'Zpracovává se'}</td>
                <td>
                  <button type="button" class="btn btn-primary btn-sm" data-open-zakazka="${escapeHtml(
          z.id_zakazky
        )}">
                    Detail zakázky
                  </button>
                </td>
              </tr>`
      )
      .join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <h3>Doručené e-maily ze systému (${emaily.length})</h3>
      ${emaily.length > 0
      ? emaily.map((e) => vykresliKartuEmailu(e)).join('')
      : '<p class="muted">Zatím nebyly doručeny žádné e-maily.</p>'
    }
    </div>
  `;
}

export function vykresliEmailyView(prehled: PrehledProRoliDto, jeZakaznik: boolean): string {
  const { emaily } = prehled;
  return `
    <div class="page-header">
      <div>
        <h1>${jeZakaznik
      ? 'Simulovaná e-mailová schránka zákazníka'
      : 'Historie odeslaných systémových e-mailů'
    }</h1>
        <p class="muted">Jednosměrné rozhraní pro automatické doručování zadání, upomínek a notifikací.</p>
      </div>
      <button type="button" class="btn btn-outline btn-sm" data-nav="/prehled">← Zpět na přehled</button>
    </div>

    <div class="card">
      ${emaily.length > 0
      ? emaily.map((e) => vykresliKartuEmailu(e)).join('')
      : '<p class="muted">Žádné e-maily k zobrazení.</p>'
    }
    </div>
  `;
}

export function vykresliZakaznikDetail(detail: DetailZakazkyDto): string {
  const { zakazka, pozadavky, emaily } = detail;
  const ukoncena = stavovyAutomat.jeKonecnyStav(zakazka.stav);
  const odhadyRoli = zakazka.odhady_roli || [];
  const souhrnOdhaduRoli = spocitejSouhrnOdhaduRoli(odhadyRoli);

  return `
    <div class="page-header">
      <div>
        <button type="button" class="btn btn-outline btn-sm" data-nav="/prehled">← Zpět na přehled</button>
        <h1 style="margin-top:0.5rem;">${escapeHtml(zakazka.nazev)} (${escapeHtml(
    zakazka.id_zakazky
  )})</h1>
      </div>
      <div>
        <span class="muted">Aktuální fáze zakázky:</span><br />
        ${vykresliFaziZakazky(zakazka.stav)}
      </div>
    </div>

    <div class="card">
      <h3>Souhrn zadání pro zákazníka</h3>
      <p><strong>Specifikace zadání:</strong><br/>${escapeHtml(zakazka.specifikace_zadani)}</p>
      <p>
        <strong>${odhadyRoli.length ? 'Celkový časový odhad podle rolí:' : 'Celkový časový odhad:'}</strong> ${zakazka.casovy_odhad_hodiny > 0 ? `${zakazka.casovy_odhad_hodiny} hod` : 'Zatím nestanoven'
    } |
        <strong>Odhad nákladů podle rolí:</strong> ${odhadyRoli.length
      ? `${souhrnOdhaduRoli.naklady_kc.toLocaleString('cs-CZ')} Kč`
      : 'Zatím nestanoven'
    } |
        <strong>Odmítnutí zadání:</strong> ${zakazka.pocet_kol_uprav} / 3
      </p>
      ${odhadyRoli.length
      ? vykresliSouhrnOdhaduRoli(
        odhadyRoli,
        zakazka.odhad_dalsi,
        zakazka.odhad_poznamky
      )
      : `<p><strong>Odhad zdrojů:</strong> ${escapeHtml(
        zakazka.odhad_zdroju || 'Zatím nestanoven'
      )}</p>`
    }

      <h4>Specifikované požadavky (${pozadavky.length})</h4>
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>Požadavek</th>
              <th>Typ</th>
              <th>Priorita</th>
              <th>Odhad času</th>
            </tr>
          </thead>
          <tbody>
            ${pozadavky.length > 0
      ? pozadavky
        .map(
          (p) => `
                <tr>
                  <td>${escapeHtml(p.nazev)}</td>
                  <td>${p.je_funkcni ? 'Funkční' : 'Nefunkční'}</td>
                  <td>${p.priorita}</td>
                  <td>${p.odhad_casu} hod</td>
                </tr>`
        )
        .join('')
      : '<tr><td colspan="4" class="muted">Požadavky jsou právě zpracovávány.</td></tr>'
    }
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <h3>E-mailová komunikace k zakázce</h3>
      ${emaily.map((e) => vykresliKartuEmailu(e)).join('')}
    </div>

    ${!ukoncena
      ? `
      <div class="card card-danger">
        <h3>Zrušení sběru požadavků (REQ-F-17)</h3>
        <p class="muted">Máte právo kdykoliv během rozpracování zrušit sběr požadavků. Systém Vám automaticky předá dosavadní výsledky e-mailem.</p>
        <div class="inline-form">
          <input type="text" id="inp-duvod-zruseni" placeholder="Důvod zrušení sběru požadavků..." />
          <button type="button" class="btn btn-danger btn-sm" id="btn-zrusit-sber">
            Požádat o zrušení sběru požadavků
          </button>
        </div>
      </div>`
      : ''
    }
  `;
}

export function pripojLogikuZakaznika(root: HTMLElement, idZakazky?: string): void {
  root.querySelectorAll<HTMLButtonElement>('[data-open-zakazka]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.openZakazka!;
      dispatcher.dispatch({ type: 'NAVIGOVAT', payload: { cesta: `/zakazka/${id}` } });
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-prodlouzeni-schvalit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      dispatcher.dispatch({
        type: 'ROZHODNOUT_O_PRODLOUZENI',
        payload: {
          id_zakazky: btn.dataset.prodlouzeniSchvalit!,
          id_emailu: btn.dataset.emailId!,
          schvaleno: true,
          novy_termin: btn.dataset.novyTermin!,
        },
      });
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-prodlouzeni-zamitnout]').forEach((btn) => {
    btn.addEventListener('click', () => {
      dispatcher.dispatch({
        type: 'ROZHODNOUT_O_PRODLOUZENI',
        payload: {
          id_zakazky: btn.dataset.prodlouzeniZamitnout!,
          id_emailu: btn.dataset.emailId!,
          schvaleno: false,
        },
      });
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-zadani-schvalit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      dispatcher.dispatch({
        type: 'REAKCE_ZAKAZNIKA_ZADANI',
        payload: {
          id_zakazky: btn.dataset.zadaniSchvalit!,
          id_emailu: btn.dataset.emailId!,
          schvaleno: true,
        },
      });
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-zadani-vratit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idEmailu = btn.dataset.emailId!;
      const pripominky =
        root.querySelector<HTMLInputElement>(`#pripominky-${idEmailu}`)?.value || '';
      dispatcher.dispatch({
        type: 'REAKCE_ZAKAZNIKA_ZADANI',
        payload: {
          id_zakazky: btn.dataset.zadaniVratit!,
          id_emailu: idEmailu,
          schvaleno: false,
          pripominky,
        },
      });
    });
  });

  if (idZakazky) {
    root.querySelector<HTMLButtonElement>('#btn-zrusit-sber')?.addEventListener('click', () => {
      const duvod = root.querySelector<HTMLInputElement>('#inp-duvod-zruseni')?.value || '';
      dispatcher.dispatch({
        type: 'ZRUSIT_SBER_ZAKAZNIKEM',
        payload: { id_zakazky: idZakazky, duvod },
      });
    });
  }
}
