import { DetailZakazkyDto, PrehledProRoliDto } from '../../api/zakazkyApi';
import { dispatcher } from '../../dispatcher/dispatcher';
import {
  escapeHtml,
  formatujDatumCas,
  ziskejStitekStavu,
} from '../sdilene/layout';

export function vykresliPozorovatelPrehled(prehled: PrehledProRoliDto): string {
  const { zakazky, zakaznici } = prehled;

  return `
    <div class="page-header">
      <div>
        <h1>Přiřazené zakázky pro on-site pozorování (Pozorovací tým)</h1>
        <p class="muted">Evidence zjištěných procesů z praxe u zákazníka (UC-04 / REQ-F-05).</p>
      </div>
    </div>

    <div class="card">
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Název projektu</th>
              <th>Zákazník</th>
              <th>Stav zakázky</th>
              <th>Termín pozorování</th>
              <th>Stav pozorování</th>
              <th>Akce</th>
            </tr>
          </thead>
          <tbody>
            ${zakazky.length > 0
      ? zakazky
        .map((z) => {
          const klient = zakaznici.find((k) => k.id_zakaznika === z.id_zakaznika);
          return `
                  <tr>
                    <td><strong>${escapeHtml(z.id_zakazky)}</strong></td>
                    <td>${escapeHtml(z.nazev)}</td>
                    <td>${escapeHtml(klient?.nazev_spolecnosti || '')}</td>
                    <td>${ziskejStitekStavu(z.stav)}</td>
                    <td>${formatujDatumCas(z.termin_pozorovani)}</td>
                    <td>${z.pozorovani_dokonceno
              ? '<span class="badge badge-success">Dokončeno ✓</span>'
              : '<span class="badge badge-warning">Probíhá</span>'
            }</td>
                    <td>
                      <button type="button" class="btn btn-primary btn-sm" data-open-zakazka="${escapeHtml(
              z.id_zakazky
            )}">
                        Zapsat pozorování
                      </button>
                    </td>
                  </tr>`;
        })
        .join('')
      : '<tr><td colspan="7" class="muted">Nejste přiřazeni k žádnému pozorovacímu týmu.</td></tr>'
    }
          </tbody>
        </table>
      </div>
    </div>
  `;
}

export function vykresliPozorovatelDetail(detail: DetailZakazkyDto): string {
  const { zakazka, zakaznik, zaznamy_pozorovani } = detail;
  const pripraveno =
    zakazka.schuzka_oddeleni_dokoncena && zakazka.priprava_pozorovani_dokoncena;
  const lzeZmenitTermin = zakazka.stav === 'V realizaci' && !zakazka.pozorovani_dokonceno;

  return `
    <div class="page-header">
      <div>
        <button type="button" class="btn btn-outline btn-sm" data-nav="/prehled">← Zpět na přehled</button>
        <h1 style="margin-top:0.5rem;">On-site pozorování: ${escapeHtml(zakazka.nazev)} (${escapeHtml(
    zakazka.id_zakazky
  )})</h1>
        <p class="muted">Zákazník: <strong>${escapeHtml(
    zakaznik?.nazev_spolecnosti || ''
  )}</strong> | Termín dokončení: <strong>${formatujDatumCas(
    zakazka.termin_pozorovani
  )}</strong></p>
      </div>
      <div>${ziskejStitekStavu(zakazka.stav)}</div>
    </div>

    <div class="card">
      <h3>Termín on-site pozorování</h3>
      <div class="inline-form">
        <input type="datetime-local" id="obs-novy-termin" value="${escapeHtml(
    zakazka.termin_pozorovani.slice(0, 16)
  )}" ${lzeZmenitTermin ? 'required' : 'disabled'} />
        <button type="button" class="btn btn-secondary btn-sm" id="btn-obs-zmenit-termin" ${lzeZmenitTermin ? '' : 'disabled'}>
          Změnit termín pozorování
        </button>
      </div>
      ${lzeZmenitTermin
      ? '<p class="muted" style="margin-top:0.5rem;">Člen pozorovacího týmu může upravit plánovaný termín pozorování.</p>'
      : zakazka.pozorovani_dokonceno
        ? '<p class="muted" style="margin-top:0.5rem;">Termín nelze měnit po dokončení pozorování.</p>'
        : '<p class="muted" style="margin-top:0.5rem;">Termín lze měnit pouze ve stavu zakázky „V realizaci“.</p>'}
    </div>

    <div class="card">
      <h3>Vstupní podmínky pozorování (UC-04)</h3>
      <div class="parallel-box">
        <div>
          Schůzka se zástupci oddělení (UC-03):
          ${zakazka.schuzka_oddeleni_dokoncena
      ? '<span class="badge badge-success">Dokončeno ✓</span>'
      : '<span class="badge badge-danger">Čeká na manažera</span>'
    }
        </div>
        <div>
          Příprava na on-site pozorování:
          ${zakazka.priprava_pozorovani_dokoncena
      ? '<span class="badge badge-success">Dokončeno ✓</span>'
      : zakazka.stav === 'V realizaci'
        ? `<span class="badge badge-warning">Nedokončeno</span>
                 <button type="button" class="btn btn-sm btn-secondary" id="btn-obs-priprava">Odsouhlasit přípravu</button>`
        : `<span class="badge badge-warning">Čeká na úvodní schůzku manažera se zákazníkem</span>
                 <button type="button" class="btn btn-sm btn-secondary" disabled>Odsouhlasit přípravu</button>`
    }
        </div>
      </div>
    </div>

    <div class="two-col">
      <div class="card">
        <h3>Nový záznam z pozorování (REQ-F-05)</h3>
        ${!pripriavenoVarovani(pripraveno, zakazka.pozorovani_dokonceno, zakazka.stav)
      ? `
          <form id="form-zaznam-pozorovani">
            <div class="form-group">
              <label for="obs-popis">Popis zjištěných procesů, potřeb a požadavků z praxe *</label>
              <textarea id="obs-popis" rows="4" required placeholder="Popište pozorovaný proces u zákazníka..."></textarea>
            </div>
            <button type="submit" class="btn btn-primary" style="margin-top:0.75rem;">
              + Uložit záznam z pozorování
            </button>
          </form>`
      : ''
    }

        <hr style="margin: 1.5rem 0; border: 0; border-top: 1px solid #e2e8f0;" />

        <h3>Řízení průběhu pozorování</h3>
        ${!zakazka.pozorovani_dokonceno && zakazka.stav === 'V realizaci'
      ? `
          <div class="sub-box">
            <strong>Informovat manažera o průběhu / riziku skluzu (UC-04 alt 1a):</strong>
            <div class="inline-form">
              <input type="text" id="obs-skluz-zprava" placeholder="Např. Nestihneme pozorování všech směn do termínu..." />
              <button type="button" class="btn btn-warning btn-sm" id="btn-upozornit-manazera">
                Upozornit manažera
              </button>
            </div>
          </div>

          <button type="button" class="btn btn-primary btn-block" id="btn-dokoncit-pozorovani" style="margin-top:1rem;">
            ✓ Označit pozorování za DOKONČENÉ (REQ-F-27)
          </button>`
      : '<p class="badge badge-success">Pozorování bylo uzavřeno a předáno ke kompletaci.</p>'
    }
      </div>

      <div class="card">
        <h3>Evidované záznamy z pozorování (${zaznamy_pozorovani.length})</h3>
        <ul class="clean-list">
          ${zaznamy_pozorovani.length > 0
      ? zaznamy_pozorovani
        .map(
          (z) =>
            `<li><strong>${formatujDatumCas(z.datum_porizeni)}:</strong><br/>${escapeHtml(
              z.popis_zjisteni
            )}</li>`
        )
        .join('')
      : '<li class="muted">Zatím nebyly zaznamenány žádné poznatky.</li>'
    }
        </ul>
      </div>
    </div>
  `;
}

function pripriavenoVarovani(
  pripraveno: boolean,
  dokonceno: boolean,
  stav: string
): string {
  if (dokonceno || stav !== 'V realizaci') {
    return '<div class="alert alert-success">Pozorování je již dokončeno nebo zakázka postoupila do další fáze.</div>';
  }
  if (!pripraveno) {
    return '<div class="alert alert-error">Vstupní podmínka UC-04: Před zahájením pozorování musí být dokončena schůzka se zástupci oddělení i příprava na pozorování.</div>';
  }
  return '';
}

export function pripojLogikuPozorovatele(root: HTMLElement, idZakazky?: string): void {
  root.querySelectorAll<HTMLButtonElement>('[data-open-zakazka]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.openZakazka!;
      dispatcher.dispatch({ type: 'NAVIGOVAT', payload: { cesta: `/zakazka/${id}` } });
    });
  });

  if (!idZakazky) return;

  root.querySelector<HTMLButtonElement>('#btn-obs-priprava')?.addEventListener('click', () => {
    dispatcher.dispatch({
      type: 'DOKONCIT_PRIPRAVU_POZOROVANI',
      payload: { id_zakazky: idZakazky },
    });
  });

  root.querySelector<HTMLFormElement>('#form-zaznam-pozorovani')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const popis_zjisteni = root.querySelector<HTMLTextAreaElement>('#obs-popis')?.value || '';
    dispatcher.dispatch({
      type: 'PRIDAT_ZAZNAM_POZOROVANI',
      payload: { id_zakazky: idZakazky, popis_zjisteni },
    });
  });

  root.querySelector<HTMLButtonElement>('#btn-upozornit-manazera')?.addEventListener('click', () => {
    const zprava = root.querySelector<HTMLInputElement>('#obs-skluz-zprava')?.value || '';
    dispatcher.dispatch({
      type: 'UPOZORNIT_MANAZERA_NA_SKLUZ',
      payload: { id_zakazky: idZakazky, zprava },
    });
  });

  root.querySelector<HTMLButtonElement>('#btn-dokoncit-pozorovani')?.addEventListener('click', () => {
    dispatcher.dispatch({
      type: 'DOKONCIT_POZOROVANI',
      payload: { id_zakazky: idZakazky },
    });
  });

  root.querySelector<HTMLButtonElement>('#btn-obs-zmenit-termin')?.addEventListener('click', () => {
    const terminRaw = root.querySelector<HTMLInputElement>('#obs-novy-termin')?.value || '';
    if (!terminRaw) return;
    const termin = new Date(terminRaw);
    if (Number.isNaN(termin.getTime())) return;
    dispatcher.dispatch({
      type: 'ZMENIT_TERMIN_POZOROVANI',
      payload: { id_zakazky: idZakazky, novy_termin: termin.toISOString() },
    });
  });
}
