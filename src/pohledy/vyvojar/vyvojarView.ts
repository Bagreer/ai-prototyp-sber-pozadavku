import { DetailZakazkyDto, PrehledProRoliDto } from '../../api/zakazkyApi';
import { dispatcher } from '../../dispatcher/dispatcher';
import {
  escapeHtml,
  formatujDatumCas,
  ziskejStitekStavu,
} from '../sdilene/layout';
import {
  pripojLogikuFormulareOdhaduRoli,
  vykresliFormularOdhaduRoli,
  vykresliSouhrnOdhaduRoli,
} from '../sdilene/odhadyRoliView';

export function vykresliToBeModelView(): string {
  return `
    <div class="page-header">
      <div>
        <h1>Procesní model TO-BE a pravidla systému</h1>
        <p class="muted">Referenční model sběru a analýzy požadavků přístupný pro vývojáře a manažera projektu.</p>
      </div>
      <button type="button" class="btn btn-outline btn-sm" data-nav="/prehled">← Zpět na zakázky</button>
    </div>

    <div class="card">
      <h3>BPMN Tok procesu (Pool: Dodavatel ↔ Pool: Zákazník)</h3>
      <pre class="bpmn-diagram">
[Zákazník: Mandát (REQ-F-01)]
       │
       ▼
(Manažer) UC-01 Sjednání schůzky ──► UC-02 Provedení úvodní schůzky
                                            │
                       ┌────────────────────┴────────────────────┐
                       ▼ (Paralelní větev 1)                     ▼ (Paralelní větev 2)
      (Manažer) UC-03 Schůzka s odděleními         (Tým/Manažer) Příprava pozorování
                       └────────────────────┬────────────────────┘
                                            ▼
                       (Pozorovací tým) UC-04 On-site pozorování (REQ-F-05)
                          ├── Timer &lt;= 3 dny (REQ-F-21) ──► Žádost o prodloužení (REQ-F-06..08)
                          └── Dokončení pozorování (REQ-F-27)
                                            │
                                            ▼
             (Manažer + Vývojář) UC-05 Společné zkompletování požadavků (REQ-F-11)
                                            │
                                            ▼
             (Manažer + Vývojář) UC-06 Posouzení úplnosti a proveditelnosti (REQ-F-10)
                                            │
                                            ▼
             (Manažer + Vývojář) UC-07 Společná schůzka se zákazníkem
                                            │
                                            ▼
             (Manažer + Vývojář) UC-08 Společné doladění zadání a požadavků (REQ-F-09)
                                            │
                                            ▼
             (Vývojář) UC-09 Vypracování časových odhadů a zdrojů (REQ-F-12)
                                            │
                                            ▼
             (Manažer) Odeslání zadání zákazníkovi e-mailem (REQ-F-15)
                                            │
                        ┌───────────────────┼───────────────────┐
                        ▼                   ▼                   ▼
              [+24h: Upomínka]    [Zákazník schválí]   [Zákazník vrátí (REQ-F-13)]
                 (REQ-F-25)         nebo +48h auto              │
                                      (REQ-F-26)      ┌─────────┴─────────┐
                                          │      (kola &lt; 2)          (kola &gt;= 2)
                                          ▼           │                   ▼
                                    [SCHVÁLENÁ]  (UC-10 Zpět)    [UKONČENÁ - NESPLNĚNO]
      </pre>
    </div>

    <div class="card">
      <h3>Klíčové vazby na databázové entity a servisní úlohy</h3>
      <ul class="clean-list">
        <li><strong>Stavový automat zakázky:</strong> Řídí přechody mezi 10 definovanými stavy od <code>Nová</code> po <code>Schválená</code> / <code>Ukončená (nesplněno)</code>.</li>
        <li><strong>Limit kol úprav (REQ-F-24):</strong> Zákazník může zadání odmítnout dvakrát a po každém odmítnutí následuje kolo úprav. Po třetím odmítnutí (<code>pocet_kol_uprav &gt;= 3</code>) se zakázka automaticky ukončí.</li>
        <li><strong>Časové lhůty (REQ-F-21, F-25, F-26):</strong> 3 dny před koncem pozorování varování manažerovi; 24 h bez reakce zákazníka upomínka; 48 h bez reakce automatické schválení.</li>
      </ul>
    </div>
  `;
}

export function vykresliVyvojarPrehled(prehled: PrehledProRoliDto): string {
  const { zakazky, zakaznici } = prehled;

  return `
    <div class="page-header">
      <div>
        <h1>Přiřazené zakázky (Vývojář)</h1>
        <p class="muted">Spolupráce s manažerem na specifikaci požadavků a tvorba odhadů časů a zdrojů (UC-05 až UC-10).</p>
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
              <th>Odhad hodin</th>
              <th>Akce</th>
            </tr>
          </thead>
          <tbody>
            ${
              zakazky.length > 0
                ? zakazky
                    .map((z) => {
                      const klient = zakaznici.find((k) => k.id_zakaznika === z.id_zakaznika);
                      return `
                  <tr>
                    <td><strong>${escapeHtml(z.id_zakazky)}</strong></td>
                    <td>${escapeHtml(z.nazev)}</td>
                    <td>${escapeHtml(klient?.nazev_spolecnosti || '')}</td>
                    <td>${ziskejStitekStavu(z.stav)}</td>
                    <td>${z.casovy_odhad_hodiny} hod</td>
                    <td>
                      <button type="button" class="btn btn-primary btn-sm" data-open-zakazka="${escapeHtml(
                        z.id_zakazky
                      )}">
                        Otevřít zadání a odhady
                      </button>
                    </td>
                  </tr>`;
                    })
                    .join('')
                : '<tr><td colspan="6" class="muted">Nemáte přiřazeny žádné zakázky.</td></tr>'
            }
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <h3>Klíčové vazby na databázové entity a servisní úlohy</h3>
      <ul class="clean-list">
        <li><strong>Stavový automat zakázky:</strong> Řídí přechody mezi 10 definovanými stavy od <code>Nová</code> po <code>Schválená</code> / <code>Ukončená (nesplněno)</code>.</li>
        <li><strong>Limit kol úprav (REQ-F-24):</strong> Zákazník může zadání odmítnout dvakrát a po každém odmítnutí následuje kolo úprav. Po třetím odmítnutí (<code>pocet_kol_uprav &gt;= 3</code>) se zakázka automaticky ukončí.</li>
        <li><strong>Časové lhůty (REQ-F-21, F-25, F-26):</strong> 3 dny před koncem pozorování varování manažerovi; 24 h bez reakce zákazníka upomínka; 48 h bez reakce automatické schválení.</li>
      </ul>
    </div>
  `;
}

export function vykresliVyvojarDetail(detail: DetailZakazkyDto): string {
  const {
    zakazka,
    zakaznik,
    pozadavky,
    lzeUpravitPozadavky,
    zaznamy_pozorovani,
    zaznamy_schuzek,
  } = detail;
  const celkemHodin = pozadavky.reduce((acc, p) => acc + p.odhad_casu, 0);
  const celkemNakladu = pozadavky.reduce((acc, p) => acc + p.odhad_nakladu, 0);
  const souhlasyOdhadu = zakazka.souhlasy_akci?.ODHADY || [];
  const navrhOdhaduExistuje = Boolean(zakazka.odhady_roli?.length);
  const poznamkyProveditelnosti = zakazka.poznamky_proveditelnosti || [];
  const souhlasyProveditelnosti = zakazka.souhlasy_akci?.PROVEDTELNOST || [];
  const pocetPoznamekManazera = poznamkyProveditelnosti.filter(
    (poznamka) => poznamka.autor_role === 'MANAZER'
  ).length;
  const pocetPoznamekVyvojare = poznamkyProveditelnosti.filter(
    (poznamka) => poznamka.autor_role === 'VYVOJAR'
  ).length;

  return `
    <div class="page-header">
      <div>
        <button type="button" class="btn btn-outline btn-sm" data-nav="/prehled">← Zpět na přehled</button>
        <h1 style="margin-top:0.5rem;">${escapeHtml(zakazka.id_zakazky)}: ${escapeHtml(
    zakazka.nazev
  )}</h1>
        <p class="muted">Zákazník: ${escapeHtml(zakaznik?.nazev_spolecnosti || '')}</p>
      </div>
      <div>${ziskejStitekStavu(zakazka.stav)}</div>
    </div>

    <div class="two-col">
      <div class="card">
        <h3>Podklady z pozorování a schůzek (Read-only)</h3>
        <p><strong>Aktuální specifikace zadání:</strong><br/>${escapeHtml(
          zakazka.specifikace_zadani
        )}</p>
        ${
          zakazka.zjistene_problemy
            ? `<div class="sub-box"><strong>Zjištěné problémy / připomínky:</strong> ${escapeHtml(
                zakazka.zjistene_problemy
              )}</div>`
            : ''
        }

        <h4>Záznamy z on-site pozorování (${zaznamy_pozorovani.length})</h4>
        <ul class="clean-list">
          ${
            zaznamy_pozorovani.length > 0
              ? zaznamy_pozorovani
                  .map(
                    (z) =>
                      `<li><strong>${formatujDatumCas(z.datum_porizeni)}:</strong> ${escapeHtml(
                        z.popis_zjisteni
                      )}</li>`
                  )
                  .join('')
              : '<li class="muted">Žádné záznamy z pozorování.</li>'
          }
        </ul>

        <h4>Zápisy ze schůzek (${zaznamy_schuzek.length})</h4>
        <ul class="clean-list">
          ${
            zaznamy_schuzek.length > 0
              ? zaznamy_schuzek
                  .map(
                    (z) =>
                      `<li><strong>${formatujDatumCas(z.datum_schuzky)}:</strong> ${escapeHtml(
                        z.popis_prubehu
                      )}</li>`
                  )
                  .join('')
              : '<li class="muted">Žádné zápisy ze schůzek.</li>'
          }
        </ul>
      </div>

      <div class="card">
        <h3>Společné kroky s manažerem &amp; Odhady (UC-05 až UC-10)</h3>

        ${
          zakazka.stav === 'V realizaci' && zakazka.pocet_kol_uprav > 0
            ? `
          <div class="sub-box">
            <strong>UC-10: Zhodnocení rozsahu dodatečných úprav</strong>
            <div class="inline-form">
              <input type="text" id="dev-hodnoceni" placeholder="Technický dopad úprav..." />
              <button type="button" class="btn btn-primary btn-sm" id="btn-dev-uc10">Odsouhlasit hodnocení úprav (UC-10)</button>
            </div>
          </div>`
            : ''
        }

        ${
          zakazka.stav === 'V realizaci' && zakazka.pozorovani_dokonceno
            ? `<button type="button" class="btn btn-primary" id="btn-dev-uc05">Společně zkompletovat požadavky (UC-05)</button>`
            : ''
        }

        ${
          zakazka.stav === 'Zkompletována s možnými nedostatky'
            ? `
          <div class="sub-box">
            <strong>UC-06: Posouzení úplnosti a proveditelnosti</strong>
            <ul class="clean-list">
              ${
                poznamkyProveditelnosti.length
                  ? poznamkyProveditelnosti
                      .map((poznamka) => `<li><strong>${poznamka.autor_role === 'MANAZER' ? 'Manažer' : 'Vývojář'}:</strong> ${escapeHtml(poznamka.text)}</li>`)
                      .join('')
                  : '<li class="muted">Zatím nebyly vloženy žádné poznámky.</li>'
              }
            </ul>
            <p class="muted">Poznámky: manažer ${pocetPoznamekManazera}/5, vývojář ${pocetPoznamekVyvojare}/5.</p>
            ${
              !souhlasyProveditelnosti.includes('VYVOJAR')
                ? `<div class="inline-form">
                <input type="text" id="dev-proveditelnost-note" placeholder="Přidat technickou poznámku..." />
                <button type="button" class="btn btn-outline btn-sm" id="btn-dev-uc06-add-note">Přidat poznámku</button>
              </div>
              <button type="button" class="btn btn-primary btn-sm" id="btn-dev-uc06-approve">Potvrdit (UC-06)</button>`
                : '<p class="muted">Vývojář již posouzení odsouhlasil.</p>'
            }
            ${
              souhlasyProveditelnosti.includes('MANAZER')
                ? '<p class="muted">Manažer již posouzení odsouhlasil.</p>'
                : '<p class="muted">Čeká se na souhlas manažera.</p>'
            }
          </div>`
            : ''
        }

        ${
          zakazka.stav === 'Kompletní po úpravě'
            ? `
          <div class="sub-box">
            <strong>UC-07: Společná schůzka se zákazníkem po zkompletování</strong>
            <input type="datetime-local" id="termin-dev-uc07" required />
            <input type="text" id="dev-zapis-uc07" placeholder="Zápis ze společné schůzky..." />
            <button type="button" class="btn btn-primary btn-sm" id="btn-dev-uc07" style="margin-top:0.5rem;">
              Zaznamenat společnou schůzku
            </button>
          </div>`
            : ''
        }

        ${
          zakazka.stav === 'Ve finální verzi ladění'
            ? `
          <div class="sub-box">
            <strong>UC-08: Společné doladění zadání</strong>
            <textarea id="dev-specifikace" rows="3">${escapeHtml(
              zakazka.specifikace_zadani
            )}</textarea>
            <button type="button" class="btn btn-primary btn-sm" id="btn-dev-uc08" style="margin-top:0.5rem;">
              Dokončit ladění a otevřít odhady (UC-08)
            </button>
          </div>`
            : ''
        }

        <h4>Seznam požadavků a odhadů (REQ-F-12)</h4>
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>Název požadavku</th>
                <th>Funkčnost</th>
                <th>Priorita</th>
                <th>Čas</th>
                <th>Náklady</th>
                <th>Akce</th>
              </tr>
            </thead>
            <tbody>
              ${
                pozadavky.length > 0
                  ? pozadavky
                      .map(
                        (p) => `
                  <tr>
                    <td>${escapeHtml(p.nazev)}</td>
                    <td>${p.je_funkcni ? 'Funkční' : 'Nefunkční'}</td>
                    <td>${p.priorita}</td>
                    <td>${p.odhad_casu} h</td>
                    <td>${p.odhad_nakladu.toLocaleString('cs-CZ')} Kč</td>
                    <td>
                      ${
                        lzeUpravitPozadavky
                          ? `<button type="button" class="btn btn-outline btn-sm" data-edit-poz="${escapeHtml(
                              p.id_pozadavku
                            )}">Upravit</button>
                      <button type="button" class="btn-xs btn-xs-danger" data-del-poz="${escapeHtml(
                        p.id_pozadavku
                      )}">✕</button>`
                          : ''
                      }
                    </td>
                  </tr>
                  ${
                    lzeUpravitPozadavky
                      ? `
                  <tr data-edit-row="${escapeHtml(p.id_pozadavku)}" hidden>
                    <td colspan="6">
                      <form data-edit-form="${escapeHtml(p.id_pozadavku)}" class="form-grid">
                        <div class="form-group">
                          <label for="edit-nazev-${escapeHtml(p.id_pozadavku)}">Název požadavku</label>
                          <input id="edit-nazev-${escapeHtml(p.id_pozadavku)}" name="nazev" value="${escapeHtml(p.nazev)}" required />
                        </div>
                        <div class="form-group">
                          <label for="edit-funkcnost-${escapeHtml(p.id_pozadavku)}">Funkčnost požadavku</label>
                          <select id="edit-funkcnost-${escapeHtml(p.id_pozadavku)}" name="je_funkcni">
                            <option value="true" ${p.je_funkcni ? 'selected' : ''}>Funkční (F)</option>
                            <option value="false" ${!p.je_funkcni ? 'selected' : ''}>Nefunkční (NF)</option>
                          </select>
                        </div>
                        <div class="form-group">
                          <label for="edit-priorita-${escapeHtml(p.id_pozadavku)}">Priorita</label>
                          <select id="edit-priorita-${escapeHtml(p.id_pozadavku)}" name="priorita">
                            <option value="M" ${p.priorita === 'M' ? 'selected' : ''}>M (Must have)</option>
                            <option value="S" ${p.priorita === 'S' ? 'selected' : ''}>S (Should have)</option>
                            <option value="C" ${p.priorita === 'C' ? 'selected' : ''}>C (Could have)</option>
                          </select>
                        </div>
                        <div class="form-group">
                          <label for="edit-cas-${escapeHtml(p.id_pozadavku)}">Odhadovaný čas (hodiny)</label>
                          <input id="edit-cas-${escapeHtml(p.id_pozadavku)}" type="number" name="odhad_casu" min="0" value="${p.odhad_casu}" required />
                        </div>
                        <div class="form-group">
                          <label for="edit-naklady-${escapeHtml(p.id_pozadavku)}">Odhad nákladů (Kč)</label>
                          <input id="edit-naklady-${escapeHtml(p.id_pozadavku)}" type="number" name="odhad_nakladu" min="0" step="1" value="${p.odhad_nakladu}" required />
                        </div>
                        <div>
                          <button type="submit" class="btn btn-primary btn-sm">Uložit změny</button>
                          <button type="button" class="btn btn-outline btn-sm" data-cancel-edit-poz>Zrušit</button>
                        </div>
                      </form>
                    </td>
                  </tr>`
                      : ''
                  }`
                      )
                      .join('')
                  : '<tr><td colspan="6" class="muted">Zatím nebyly přidány žádné požadavky.</td></tr>'
              }
            </tbody>
          </table>
        </div>

        ${
          lzeUpravitPozadavky
            ? `<form id="form-novy-pozadavek" class="sub-box" style="margin-top:1rem;">
          <strong>+ Přidat požadavek a odhad pracnosti</strong>
          <div class="form-grid" style="margin-top:0.5rem;">
            <div class="form-group">
              <label for="poz-nazev">Název požadavku</label>
              <input type="text" id="poz-nazev" placeholder="Zadejte název požadavku" required />
            </div>
            <div class="form-group">
              <label for="poz-typ">Funkčnost požadavku</label>
              <select id="poz-typ">
                <option value="true">Funkční (F)</option>
                <option value="false">Nefunkční (NF)</option>
              </select>
            </div>
            <div class="form-group">
              <label for="poz-priorita">Priorita</label>
              <select id="poz-priorita">
                <option value="M">M (Must have)</option>
                <option value="S">S (Should have)</option>
                <option value="C">C (Could have)</option>
              </select>
            </div>
            <div class="form-group">
              <label for="poz-cas">Odhadovaný čas (hodiny)</label>
              <input type="number" id="poz-cas" min="0" value="0" required />
            </div>
            <div class="form-group">
              <label for="poz-naklady">Odhad nákladů (Kč)</label>
              <input type="number" id="poz-naklady" min="0" step="1" value="0" required />
              <small class="muted">Od 0 Kč, bez horního limitu.</small>
            </div>
            <button type="submit" class="btn btn-secondary btn-sm">Uložit požadavek</button>
          </div>
        </form>`
            : '<p class="muted">Po odeslání finálního zadání zákazníkovi již požadavky nelze upravovat.</p>'
        }

        <div class="sub-box" style="margin-top:1rem;">
          <p>
            <strong>Odhady jednotlivých požadavků (interní):</strong> ${celkemHodin} hod | ${celkemNakladu.toLocaleString(
    'cs-CZ'
  )} Kč
          </p>
          ${
            zakazka.stav === 'Čeká na vypracování odhadů'
              ? `
            <strong>Odhady podle rolí</strong>
            ${
              navrhOdhaduExistuje
                ? vykresliSouhrnOdhaduRoli(
                    zakazka.odhady_roli || [],
                    zakazka.odhad_dalsi,
                    zakazka.odhad_poznamky
                  )
                : vykresliFormularOdhaduRoli(
                    'dev-odhady',
                    zakazka.odhady_roli,
                    zakazka.odhad_dalsi,
                    zakazka.odhad_poznamky
                  )
            }
            ${
              !souhlasyOdhadu.includes('VYVOJAR')
                ? `<button type="button" class="btn btn-primary" id="dev-odhady-approve">
                    Odsouhlasit odhady a odeslat ke společnému schválení (UC-09)
                  </button>`
                : '<p class="muted">Vývojář již odhady odsouhlasil.</p>'
            }
            ${
              souhlasyOdhadu.includes('MANAZER')
                ? '<p class="muted">Manažer již odhady odsouhlasil.</p>'
                : '<p class="muted">Čeká se na souhlas manažera.</p>'
            }`
              : zakazka.odhady_roli?.length
                ? `<strong>Finální souhrn odhadů podle rolí:</strong>
                  ${vykresliSouhrnOdhaduRoli(
                    zakazka.odhady_roli,
                    zakazka.odhad_dalsi,
                    zakazka.odhad_poznamky
                  )}`
                : `<p class="muted">Odhady podle rolí zatím nejsou vyplněny.</p>`
          }
        </div>
      </div>
    </div>
  `;
}

export function pripojLogikuVyvojare(root: HTMLElement, idZakazky?: string): void {
  root.querySelectorAll<HTMLButtonElement>('[data-open-zakazka]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.openZakazka!;
      dispatcher.dispatch({ type: 'NAVIGOVAT', payload: { cesta: `/zakazka/${id}` } });
    });
  });

  if (!idZakazky) return;

  root.querySelector<HTMLButtonElement>('#btn-dev-uc10')?.addEventListener('click', () => {
    const hodnoceni = root.querySelector<HTMLInputElement>('#dev-hodnoceni')?.value || '';
    dispatcher.dispatch({
      type: 'SCHVALIT_AKCI',
      payload: { id_zakazky: idZakazky, akce: 'PREDELANI_ZADANI', data: { hodnoceni } },
    });
  });

  root.querySelector<HTMLButtonElement>('#btn-dev-uc05')?.addEventListener('click', () => {
    dispatcher.dispatch({
      type: 'SCHVALIT_AKCI',
      payload: { id_zakazky: idZakazky, akce: 'ZKOMPLETOVANI' },
    });
  });

  root.querySelector<HTMLButtonElement>('#btn-dev-uc06-add-note')?.addEventListener('click', () => {
    const text = root.querySelector<HTMLInputElement>('#dev-proveditelnost-note')?.value || '';
    dispatcher.dispatch({
      type: 'PRIDAT_POZNAMKU_PROVEDTELNOSTI',
      payload: { id_zakazky: idZakazky, text },
    });
  });

  root.querySelector<HTMLButtonElement>('#btn-dev-uc06-approve')?.addEventListener('click', () => {
    dispatcher.dispatch({
      type: 'SCHVALIT_AKCI',
      payload: { id_zakazky: idZakazky, akce: 'PROVEDTELNOST' },
    });
  });

  root.querySelector<HTMLButtonElement>('#btn-dev-uc08')?.addEventListener('click', () => {
    const specifikace_zadani =
      root.querySelector<HTMLTextAreaElement>('#dev-specifikace')?.value || '';
    dispatcher.dispatch({
      type: 'SCHVALIT_AKCI',
      payload: { id_zakazky: idZakazky, akce: 'LADENI_ZADANI', data: { specifikace_zadani } },
    });
  });

  root.querySelector<HTMLButtonElement>('#btn-dev-uc07')?.addEventListener('click', () => {
    const zapis = root.querySelector<HTMLInputElement>('#dev-zapis-uc07')?.value || '';
    const terminLocal = root.querySelector<HTMLInputElement>('#termin-dev-uc07')?.value || '';
    if (!terminLocal) {
      window.alert('Datum a čas společné schůzky jsou povinné.');
      return;
    }
    dispatcher.dispatch({
      type: 'SCHVALIT_AKCI',
      payload: {
        id_zakazky: idZakazky,
        akce: 'SPOLECNA_SCHUZKA',
        data: { zapis, datum_schuzky: new Date(terminLocal).toISOString() },
      },
    });
  });

  root.querySelector<HTMLFormElement>('#form-novy-pozadavek')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nazev = root.querySelector<HTMLInputElement>('#poz-nazev')?.value || '';
    const je_funkcni = root.querySelector<HTMLSelectElement>('#poz-typ')?.value === 'true';
    const priorita = (root.querySelector<HTMLSelectElement>('#poz-priorita')?.value || 'M') as
      | 'M'
      | 'S'
      | 'C';
    const odhad_casu = Number(root.querySelector<HTMLInputElement>('#poz-cas')?.value || '0');
    const odhad_nakladu = Number(
      root.querySelector<HTMLInputElement>('#poz-naklady')?.value || '0'
    );

    dispatcher.dispatch({
      type: 'PRIDAT_POZADAVEK',
      payload: {
        id_zakazky: idZakazky,
        nazev,
        priorita,
        je_funkcni,
        odhad_casu,
        odhad_nakladu,
      },
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-edit-poz]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const radek = btn.closest('tr');
      const radekUpravy = radek?.nextElementSibling;
      if (radek instanceof HTMLTableRowElement && radekUpravy instanceof HTMLTableRowElement) {
        radek.hidden = true;
        radekUpravy.hidden = false;
      }
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-cancel-edit-poz]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const radekUpravy = btn.closest('tr');
      const radek = radekUpravy?.previousElementSibling;
      if (radekUpravy instanceof HTMLTableRowElement && radek instanceof HTMLTableRowElement) {
        radekUpravy.hidden = true;
        radek.hidden = false;
      }
    });
  });

  root.querySelectorAll<HTMLFormElement>('[data-edit-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nazev = form.querySelector<HTMLInputElement>('[name="nazev"]')?.value || '';
      const je_funkcni = form.querySelector<HTMLSelectElement>('[name="je_funkcni"]')?.value === 'true';
      const priorita = (form.querySelector<HTMLSelectElement>('[name="priorita"]')?.value || 'M') as
        | 'M'
        | 'S'
        | 'C';
      const odhad_casu = Number(form.querySelector<HTMLInputElement>('[name="odhad_casu"]')?.value || '0');
      const odhad_nakladu = Number(
        form.querySelector<HTMLInputElement>('[name="odhad_nakladu"]')?.value || '0'
      );

      dispatcher.dispatch({
        type: 'UPRAVIT_POZADAVEK',
        payload: {
          id_zakazky: idZakazky,
          id_pozadavku: form.dataset.editForm!,
          nazev,
          priorita,
          je_funkcni,
          odhad_casu,
          odhad_nakladu,
        },
      });
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-del-poz]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idPoz = btn.dataset.delPoz!;
      dispatcher.dispatch({
        type: 'SMAZAT_POZADAVEK',
        payload: { id_zakazky: idZakazky, id_pozadavku: idPoz },
      });
    });
  });

  pripojLogikuFormulareOdhaduRoli(root, 'dev-odhady', (formData) => {
    dispatcher.dispatch({
      type: 'SCHVALIT_AKCI',
      payload: {
        id_zakazky: idZakazky,
        akce: 'ODHADY',
        data: formData
          ? {
              odhad_dalsi: formData.odhad_dalsi,
              odhad_poznamky: formData.odhad_poznamky,
            }
          : undefined,
        odhady_roli: formData?.odhady_roli,
      },
    });
  });
}
