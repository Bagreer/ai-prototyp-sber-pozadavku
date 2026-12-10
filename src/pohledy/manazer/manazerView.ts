import { DetailZakazkyDto, PrehledProRoliDto } from '../../api/zakazkyApi';
import { PORADI_STAVU } from '../../api/stavovyAutomat';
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
import {
  pripojLogikuPoznamekUprav,
  vykresliFormularPoznamekUprav,
  vykresliHistoriiPoznamekUprav,
} from '../sdilene/poznamkyUpravView';
import { Zakaznik } from '../../types/domain';

export function vykresliManazerPrehled(prehled: PrehledProRoliDto): string {
  const { zakazky, zakaznici, uzivatele, notifikace } = prehled;

  const notifikaceHtml =
    notifikace.length > 0
      ? `
      <div class="card card-warning">
        <h3>Systémová upozornění a hlášení pro manažera (${notifikace.length})</h3>
        <ul class="clean-list">
          ${notifikace
        .slice(0, 5)
        .map(
          (n) =>
            `<li><strong>${formatujDatumCas(n.datum)}:</strong> ${escapeHtml(n.text)}</li>`
        )
        .join('')}
        </ul>
      </div>`
      : '';

  const radky = zakazky
    .map((z) => {
      const klient = zakaznici.find((k) => k.id_zakaznika === z.id_zakaznika);
      return `
        <tr>
          <td><strong>${escapeHtml(z.id_zakazky)}</strong></td>
          <td>${escapeHtml(z.nazev)}</td>
          <td>${escapeHtml(klient?.nazev_spolecnosti || z.id_zakaznika)}</td>
          <td>${ziskejStitekStavu(z.stav)}</td>
          <td>${z.pocet_kol_uprav} / 3 odmítnutí</td>
          <td>${formatujDatumCas(z.termin_pozorovani)}</td>
          <td>
            <button type="button" class="btn btn-primary btn-sm" data-open-zakazka="${escapeHtml(
        z.id_zakazky
      )}">
              Řídit zakázku
            </button>
          </td>
        </tr>`;
    })
    .join('');

  const vyvojariOptions = uzivatele
    .filter((u) => u.role === 'VYVOJAR')
    .map((u) => `<option value="${escapeHtml(u.id_uzivatele)}">${escapeHtml(u.jmeno)}</option>`)
    .join('');

  const pozorovateleOptions = uzivatele
    .filter((u) => u.role === 'POZOROVATEL')
    .map((u) => `<option value="${escapeHtml(u.id_uzivatele)}">${escapeHtml(u.jmeno)}</option>`)
    .join('');

  const zakazniciOptions = zakaznici
    .map(
      (k) =>
        `<option value="${escapeHtml(k.id_zakaznika)}">${escapeHtml(
          k.nazev_spolecnosti
        )} (${escapeHtml(k.kontaktni_osoba)})</option>`
    )
    .join('');

  return `
    <div class="page-header">
      <div>
        <h1>Přehled všech zakázek (Manažer projektu)</h1>
        <p class="muted">Kompletní správa životního cyklu sběru požadavků od mandátu po schválení.</p>
      </div>
    </div>

    ${notifikaceHtml}

    <div class="card">
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Název projektu</th>
              <th>Zákazník</th>
              <th>Aktuální stav</th>
              <th>Odmítnutí zadání</th>
              <th>Termín pozorování</th>
              <th>Akce</th>
            </tr>
          </thead>
          <tbody>
            ${radky}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <h2>Zahájit novou zakázku na základě mandátu (REQ-F-01)</h2>
      <form id="form-nova-zakazka" class="form-grid">
        <div class="form-group">
          <label for="nz-nazev">Název projektu / zakázky *</label>
          <input id="nz-nazev" type="text" required placeholder="Např. Automatizace fakturace" />
        </div>
        <div class="form-group">
          <label for="nz-zakaznik">Zákazník *</label>
          <select id="nz-zakaznik">${zakazniciOptions}</select>
        </div>
        <div class="form-group">
          <label for="nz-vyvojar">Odpovědný vývojář *</label>
          <select id="nz-vyvojar">${vyvojariOptions}</select>
        </div>
        <div class="form-group">
          <label for="nz-pozorovatel">Členové pozorovacího týmu *</label>
          <select id="nz-pozorovatel" multiple size="3">${pozorovateleOptions}</select>
        </div>
        <div class="form-group">
          <label for="nz-termin">Plánovaný termín pozorování *</label>
          <input id="nz-termin" type="datetime-local" value="2026-12-15T16:00" required />
        </div>
        <div class="form-group">
          <label for="nz-popis">Výchozí popis mandátu</label>
          <input id="nz-popis" type="text" placeholder="Stručné zadání z mandátu..." />
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary">+ Založit zakázku z mandátu</button>
        </div>
      </form>
    </div>

    <div class="card">
      <h2>Správa odběratelů / zákazníků</h2>
      <form id="form-novy-zakaznik" class="form-grid">
        <div class="form-group">
          <label for="nz-spolecnost">Název společnosti *</label>
          <input id="nz-spolecnost" type="text" required />
        </div>
        <div class="form-group">
          <label for="nz-osoba">Kontaktní osoba *</label>
          <input id="nz-osoba" type="text" required />
        </div>
        <div class="form-group">
          <label for="nz-email">E-mail *</label>
          <input id="nz-email" type="email" required />
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-secondary">+ Přidat odběratele</button>
        </div>
      </form>
    </div>
  `;
}

export function vykresliManazerDetail(detail: DetailZakazkyDto): string {
  const {
    zakazka,
    zakaznik,
    vyvojar,
    pozorovatele,
    pozadavky,
    schuzky,
    zaznamy_schuzek,
    zaznamy_pozorovani,
    notifikace,
  } = detail;

  const stepperHtml = PORADI_STAVU.map((s) => {
    const aktivni = s === zakazka.stav;
    return `<span class="step-chip ${aktivni ? 'step-active' : ''}">${escapeHtml(s)}</span>`;
  }).join(' → ');

  const planovaneSchuzky = schuzky.filter((s) => s.stav === 'plánovaná');
  const provedeneSchuzky = schuzky.filter((s) => s.stav === 'provedená');
  const souhlasyOdhadu = zakazka.souhlasy_akci?.ODHADY || [];
  const navrhOdhaduExistuje = Boolean(zakazka.odhady_roli?.length);
  const uvodniSchuzka = schuzky.find((s) => s.typ_schuzky === 'UVODNI_ZAKAZNIK');
  const schuzkaOddeleni = schuzky.find((s) => s.typ_schuzky === 'ZASTUPCI_ODDELENI');
  const finalniSchuzka = schuzky.find((s) => s.typ_schuzky === 'FINALNI_ZAKAZNIK');
  const doplnujiciDostupna =
    uvodniSchuzka?.stav === 'provedená' &&
    schuzkaOddeleni?.stav === 'provedená';

  const stavIndex = PORADI_STAVU.indexOf(zakazka.stav);
  const povinneKroky = [
    {
      nazev: 'UC-01/02 – Úvodní schůzka se zákazníkem',
      stav: uvodniSchuzka?.stav === 'provedená',
      detail: uvodniSchuzka
        ? `${uvodniSchuzka.stav === 'provedená' ? 'Provedena' : 'Sjednána, čeká na provedení'} – ${formatujDatumCas(uvodniSchuzka.termin)}`
        : 'Ještě nebyla sjednána',
    },
    {
      nazev: 'UC-03 – Schůzka se zástupci oddělení',
      stav: zakazka.schuzka_oddeleni_dokoncena,
      detail: schuzkaOddeleni
        ? `${schuzkaOddeleni.stav === 'provedená' ? 'Provedena' : 'Sjednána, čeká na provedení'} – ${formatujDatumCas(schuzkaOddeleni.termin)}`
        : 'Ještě nebyla sjednána',
    },
    {
      nazev: 'UC-04 – Příprava na on-site pozorování',
      stav: zakazka.priprava_pozorovani_dokoncena,
      detail: zakazka.priprava_pozorovani_dokoncena ? 'Odsouhlaseno pozorovacím týmem' : 'Čeká na odsouhlasení pozorovacím týmem',
    },
    {
      nazev: 'UC-05 – On-site pozorování a zkompletování požadavků',
      stav: zakazka.pozorovani_dokonceno,
      detail: zakazka.pozorovani_dokonceno ? 'Pozorování dokončeno' : 'Čeká na provedení a zkompletování',
    },
    {
      nazev: 'UC-06 – Společné posouzení úplnosti a proveditelnosti',
      stav: stavIndex >= PORADI_STAVU.indexOf('Kompletní po úpravě'),
      detail: stavIndex >= PORADI_STAVU.indexOf('Kompletní po úpravě') ? 'Dokončeno manažerem i vývojářem' : 'Čeká na společné posouzení',
    },
    {
      nazev: 'UC-07 – Společná schůzka se zákazníkem po zkompletování',
      stav: finalniSchuzka?.stav === 'provedená',
      detail: finalniSchuzka
        ? `Provedena – ${formatujDatumCas(finalniSchuzka.termin)}`
        : 'Ještě nebyla provedena',
    },
    {
      nazev: 'UC-08 až UC-09 – Ladění zadání a odsouhlasení odhadů',
      stav: stavIndex >= PORADI_STAVU.indexOf('Čeká na odeslání'),
      detail: stavIndex >= PORADI_STAVU.indexOf('Čeká na odeslání') ? 'Dokončeno' : 'Čeká na společné ladění a odhady',
    },
    {
      nazev: 'REQ-F-15 až UC-11 – Odeslání zadání a schválení zákazníkem',
      stav: zakazka.stav === 'Schválená',
      detail: zakazka.stav === 'Schválená' ? 'Schváleno' : 'Čeká na odeslání a zákaznické schválení',
    },
  ];

  const povinneKrokyHtml = povinneKroky.map((krok) => `
    <li>
      <span class="badge ${krok.stav ? 'badge-success' : 'badge-warning'}">${krok.stav ? 'Dokončeno ✓' : 'Povinný krok'}</span>
      <strong>${escapeHtml(krok.nazev)}</strong>
      <span class="muted"> – ${escapeHtml(krok.detail)}</span>
    </li>
  `).join('');

  const schuzkyHtml = `
    <div class="card">
      <h3>1. Schůzky a paralelní větve procesu (UC-01 až UC-03)</h3>
      <div class="parallel-box">
        <div>
          <strong>Větev A – Schůzka se zástupci oddělení (UC-03):</strong>
          ${zakazka.schuzka_oddeleni_dokoncena
      ? '<span class="badge badge-success">Dokončeno ✓</span>'
      : '<span class="badge badge-warning">Čeká na odsouhlasení pozorovacího týmu</span>'
    }
        </div>
        <div>
          <strong>Větev B – Příprava na on-site pozorování:</strong>
          ${zakazka.priprava_pozorovani_dokoncena
      ? '<span class="badge badge-success">Dokončeno ✓</span>'
      : '<span class="badge badge-warning">Čeká na odsouhlasení pozorovacím týmem</span>'
    }
        </div>
      </div>

      ${planovaneSchuzky.length > 0
      ? `
        <h4>Plánované schůzky k provedení:</h4>
        ${planovaneSchuzky
        .map(
          (s) => {
            const lzeProvest =
              s.typ_schuzky === 'UVODNI_ZAKAZNIK'
                ? zakazka.stav === 'Nová'
                : s.typ_schuzky === 'ZASTUPCI_ODDELENI'
                  ? uvodniSchuzka?.stav === 'provedená'
                  : s.typ_schuzky === 'OSTATNI'
                    ? doplnujiciDostupna
                    : true;
            return `
          <div class="sub-box">
            <div><strong>${escapeHtml(s.nazev)}</strong> (${formatujDatumCas(s.termin)}) – ${escapeHtml(
              s.popis
            )}</div>
            <div class="inline-form">
              <input type="datetime-local" id="termin-${escapeHtml(s.id_schuzky)}" value="${escapeHtml(
              s.termin.slice(0, 16)
            )}" />
              <button type="button" class="btn btn-xs" data-zmenit-termin-schuzky="${escapeHtml(
              s.id_schuzky
            )}">Změnit datum a čas</button>
              <input type="text" id="zapis-${escapeHtml(
              s.id_schuzky
            )}" placeholder="Zápis z průběhu schůzky (povinné)..." />
              <button type="button" class="btn btn-sm btn-primary" data-provest-schuzku="${escapeHtml(
              s.id_schuzky
            )}" ${lzeProvest ? '' : 'disabled'}>
                Zaznamenat provedení schůzky
              </button>
            </div>
          </div>`;
          }
        )
        .join('')}`
      : ''
    }

      <h4>Sjednat novou schůzku (REQ-F-02 / UC-01)</h4>
      <form id="form-sjednat-schuzku" class="inline-form">
        <select id="sch-typ">
          <option value="UVODNI_ZAKAZNIK" ${uvodniSchuzka || zakazka.stav !== 'Nová' ? 'disabled' : ''}>Úvodní schůzka se zákazníkem (UC-02)${uvodniSchuzka ? ' – už sjednána' : zakazka.stav !== 'Nová' ? ' – krok už nelze sjednat' : ''}</option>
          <option value="ZASTUPCI_ODDELENI" ${schuzkaOddeleni || uvodniSchuzka?.stav !== 'provedená' ? 'disabled' : ''}>Schůzka se zástupci oddělení (UC-03)${schuzkaOddeleni ? ' – už sjednána' : uvodniSchuzka?.stav !== 'provedená' ? ' – nejdříve úvodní schůzka' : ''}</option>
          <option value="OSTATNI" ${doplnujiciDostupna ? '' : 'disabled'}>Doplňující schůzka${doplnujiciDostupna ? '' : ' – nejdříve úvodní schůzka a schůzka se zástupci'}</option>
        </select>
        <input type="text" id="sch-nazev" placeholder="Název schůzky..." required />
        <input type="datetime-local" id="sch-termin" value="2026-12-08T10:00" required />
        <button type="submit" class="btn btn-secondary btn-sm">+ Sjednat schůzku</button>
      </form>

      ${provedeneSchuzky.length > 0
      ? `
        <h4>Zápisy z provedených schůzek (${provedeneSchuzky.length}):</h4>
        <ul class="clean-list">
          ${provedeneSchuzky
        .map((s) => {
          const zap = zaznamy_schuzek.find((z) => z.id_schuzky === s.id_schuzky);
          return `<li><strong>${escapeHtml(s.nazev)}</strong>${zap
            ? ` (${formatujDatumCas(zap.datum_schuzky)})`
            : ''}: ${escapeHtml(zap?.popis_prubehu || 'Bez zápisu')}</li>`;
        })
        .join('')}
        </ul>`
      : ''
    }
    </div>
  `;

  const pozorovaniHtml = `
    <div class="card">
      <h3>2. On-site pozorování a prodloužení termínu (REQ-F-06 až REQ-F-08)</h3>
      <p>
        <strong>Pozorovací tým:</strong> ${pozorovatele.map((p) => escapeHtml(p.jmeno)).join(', ') || 'Nepřiřazeno'
    } |
        <strong>Termín pozorování:</strong> ${formatujDatumCas(zakazka.termin_pozorovani)} |
        <strong>Stav:</strong> ${zakazka.pozorovani_dokonceno
      ? '<span class="badge badge-success">Dokončeno ✓</span>'
      : '<span class="badge badge-warning">Probíhá</span>'
    }
      </p>

      ${zakazka.upozorneni_3dny_odeslano && !zakazka.pozorovani_dokonceno
      ? `<div class="alert alert-error">Upozornění (REQ-F-21): Do termínu pozorování zbývají nejvýše 3 dny a pozorování ještě není dokončeno!</div>`
      : ''
    }

      ${notifikace.length > 0
      ? `<div class="sub-box">
          <strong>Upozornění a hlášení k této zakázce:</strong>
          <ul class="clean-list">
            ${notifikace
        .map((n) => `<li><strong>${formatujDatumCas(n.datum)}:</strong> ${escapeHtml(n.text)}</li>`)
        .join('')}
          </ul>
        </div>`
      : ''
    }

      ${!zakazka.pozorovani_dokonceno && zakazka.stav === 'V realizaci'
      ? `
        <form id="form-prodlouzeni" class="inline-form">
          <input type="datetime-local" id="prod-termin" value="2026-12-16T16:00" required />
          <input type="text" id="prod-duvod" placeholder="Důvod žádosti o prodloužení času..." required />
          <button type="submit" class="btn btn-warning btn-sm">Požádat zákazníka o prodloužení (REQ-F-06)</button>
        </form>`
      : ''
    }

      <h4>Záznamy z pozorování (${zaznamy_pozorovani.length}):</h4>
      <ul class="clean-list">
        ${zaznamy_pozorovani.length > 0
      ? zaznamy_pozorovani
        .map(
          (zp) =>
            `<li><strong>${formatujDatumCas(zp.datum_porizeni)}:</strong> ${escapeHtml(
              zp.popis_zjisteni
            )}</li>`
        )
        .join('')
      : '<li class="muted">Zatím nebyly vloženy žádné záznamy z pozorování.</li>'
    }
      </ul>
    </div>
  `;

  const poznamkyProveditelnosti = zakazka.poznamky_proveditelnosti || [];
  const souhlasyProveditelnosti = zakazka.souhlasy_akci?.PROVEDTELNOST || [];
  const pocetPoznamekManazera = poznamkyProveditelnosti.filter(
    (poznamka) => poznamka.autor_role === 'MANAZER'
  ).length;
  const pocetPoznamekVyvojare = poznamkyProveditelnosti.filter(
    (poznamka) => poznamka.autor_role === 'VYVOJAR'
  ).length;

  const workflowKrokyHtml = `
    <div class="card">
      <h3>3. Společná práce s vývojářem a komunikace se zákazníkem (UC-05 až UC-10)</h3>
      <p class="muted">
        Odpovědný vývojář: <strong>${escapeHtml(vyvojar?.jmeno || 'Nepřiřazen')}</strong> |
        Počet odmítnutí zadání: <strong>${zakazka.pocet_kol_uprav} / 3</strong> |
        Odhad pracnosti: <strong>${zakazka.casovy_odhad_hodiny} hod</strong>
      </p>

      ${zakazka.zjistene_problemy
      ? `<div class="sub-box"><strong>Zjištěné problémy / připomínky:</strong> ${escapeHtml(
        zakazka.zjistene_problemy
      ).replace(/\r?\n/g, '<br>')}</div>`
      : ''
    }

      ${vykresliHistoriiPoznamekUprav(
      zakazka.pripominky_zadani || [],
      zakazka.historie_poznamek_uprav || []
    )}

      <div class="workflow-actions">
        ${zakazka.stav === 'V realizaci' && zakazka.pocet_kol_uprav > 0
      ? `
          <div class="sub-box action-required">
            <span class="action-exclamation" aria-label="Vyžaduje akci">!</span>
            <strong>Krok UC-10: Zhodnocení rozsahu dodatečných úprav</strong>
            ${vykresliFormularPoznamekUprav(
        'manazer',
        'btn-uc10',
        'Odsouhlasit hodnocení úprav (UC-10)',
        'Zhodnocení dopadu připomínek zákazníka...'
      )}
          </div>`
      : ''
    }

        ${zakazka.stav === 'V realizaci' && zakazka.pozorovani_dokoncena
      ? `<button type="button" class="btn btn-primary" id="btn-uc05">
                Společně zkompletovat požadavky (UC-05)
              </button>`
      : ''
    }

        ${zakazka.stav === 'Zkompletována s možnými nedostatky'
      ? `
          <div class="sub-box">
            <strong>Krok UC-06: Společné posouzení úplnosti a proveditelnosti</strong>
            <ul class="clean-list">
              ${poznamkyProveditelnosti.length
        ? poznamkyProveditelnosti
          .map((poznamka) => `<li><strong>${poznamka.autor_role === 'MANAZER' ? 'Manažer' : 'Vývojář'}:</strong> ${escapeHtml(poznamka.text)}</li>`)
          .join('')
        : '<li class="muted">Zatím nebyly vloženy žádné poznámky.</li>'
      }
            </ul>
            <p class="muted">Poznámky: manažer ${pocetPoznamekManazera}/5, vývojář ${pocetPoznamekVyvojare}/5.</p>
            ${!souhlasyProveditelnosti.includes('MANAZER')
        ? `<div class="inline-form">
                <input type="text" id="inp-proveditelnost-note" placeholder="Přidat poznámku k proveditelnosti..." />
                <button type="button" class="btn btn-outline btn-sm" id="btn-uc06-add-note">Přidat poznámku</button>
              </div>
              <button type="button" class="btn btn-primary" id="btn-uc06-approve">Potvrdit úplnost a proveditelnost (UC-06)</button>`
        : '<p class="muted">Manažer již posouzení odsouhlasil.</p>'
      }
            ${souhlasyProveditelnosti.includes('VYVOJAR')
        ? '<p class="muted">Vývojář již posouzení odsouhlasil.</p>'
        : '<p class="muted">Čeká se na souhlas vývojáře.</p>'
      }
          </div>`
      : ''
    }

        ${zakazka.stav === 'Kompletní po úpravě' && !finalniSchuzka
      ? `
          <div class="sub-box">
            <strong>Krok UC-07: Společná schůzka se zákazníkem po zkompletování</strong>
            <div class="inline-form">
              <input type="datetime-local" id="termin-uc07" required />
              <input type="text" id="inp-zapis-uc07" placeholder="Zápis ze společné schůzky se zákazníkem..." />
              <button type="button" class="btn btn-primary" id="btn-uc07">Zaznamenat společnou schůzku (UC-07)</button>
            </div>
          </div>`
      : ''
    }

        ${zakazka.stav === 'Ve finální verzi ladění'
      ? `
          <div class="sub-box">
            <strong>Krok UC-08: Společné doladění zadání a požadavků</strong>
            <textarea id="inp-specifikace" rows="3">${escapeHtml(
        zakazka.specifikace_zadani
      )}</textarea>
            <button type="button" class="btn btn-primary" id="btn-uc08" style="margin-top:0.5rem;">
              Dokončit ladění a předat k odhadům vývojáři (UC-08)
            </button>
          </div>`
      : ''
    }

        ${zakazka.stav === 'Čeká na vypracování odhadů'
      ? `
          <div class="sub-box">
            <p>Odhady podle rolí musí odsouhlasit manažer i vývojář (UC-09).</p>
            ${navrhOdhaduExistuje
        ? vykresliSouhrnOdhaduRoli(
          zakazka.odhady_roli || [],
          zakazka.odhad_dalsi,
          zakazka.odhad_poznamky
        )
        : vykresliFormularOdhaduRoli(
          'man-odhady',
          zakazka.odhady_roli,
          zakazka.odhad_dalsi,
          zakazka.odhad_poznamky
        )
      }
            ${!souhlasyOdhadu.includes('MANAZER')
        ? `<button type="button" class="btn btn-primary btn-sm" id="man-odhady-approve">
                    Odsouhlasit odhady manažerem
                  </button>`
        : '<p class="muted">Manažer již odhady odsouhlasil.</p>'
      }
            ${souhlasyOdhadu.includes('VYVOJAR')
        ? '<p class="muted">Vývojář již odhady odsouhlasil.</p>'
        : '<p class="muted">Čeká se na souhlas vývojáře.</p>'
      }
          </div>`
      : ''
    }

        ${zakazka.stav !== 'Čeká na vypracování odhadů' && zakazka.odhady_roli?.length
      ? `<div class="sub-box">
                <strong>Finální souhrn odhadů:</strong>
                ${vykresliSouhrnOdhaduRoli(
        zakazka.odhady_roli,
        zakazka.odhad_dalsi,
        zakazka.odhad_poznamky
      )}
              </div>`
      : ''
    }

        ${zakazka.stav === 'Čeká na odeslání'
      ? `<button type="button" class="btn btn-primary" id="btn-odeslat-zadani">
                Odeslat finální zadání zákazníkovi e-mailem (REQ-F-15)
              </button>`
      : ''
    }

        ${zakazka.stav === 'Čeká na schválení'
      ? `
          <div class="sub-box">
            <p>Zadání bylo odesláno zákazníkovi (${escapeHtml(
        zakaznik?.email || ''
      )}). Čeká se na jeho reakci (nebo automatické schválení po 48 h).</p>
            <button type="button" class="btn btn-warning btn-sm" id="btn-upominka">
              Odeslat upomínku zákazníkovi (REQ-F-20)
            </button>
          </div>`
      : ''
    }
      </div>

      <h4>Specifikované požadavky (${pozadavky.length})</h4>
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>Požadavek</th>
              <th>Typ</th>
              <th>Priorita</th>
              <th>Odhad času</th>
              <th>Odhad nákladů</th>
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
                  <td>${p.odhad_nakladu.toLocaleString('cs-CZ')} Kč</td>
                </tr>`
        )
        .join('')
      : '<tr><td colspan="5" class="muted">Zatím nejsou zadány žádné požadavky.</td></tr>'
    }
          </tbody>
        </table>
      </div>
    </div>
  `;

  return `
    <div class="page-header">
      <div>
        <button type="button" class="btn btn-outline btn-sm" data-nav="/prehled">← Zpět na přehled</button>
        <h1 style="margin-top:0.5rem;">${escapeHtml(zakazka.id_zakazky)}: ${escapeHtml(
    zakazka.nazev
  )}</h1>
        <p class="muted">Zákazník: <strong>${escapeHtml(
    zakaznik?.nazev_spolecnosti || ''
  )}</strong> (${escapeHtml(zakaznik?.email || '')})</p>
      </div>
      <div>${ziskejStitekStavu(zakazka.stav)}</div>
    </div>

    <div class="card stepper-card">
      <div class="stepper">${stepperHtml}</div>
    </div>

    <div class="card">
      <h3>Povinné kroky procesu</h3>
      <ul class="clean-list">
        ${povinneKrokyHtml}
      </ul>
    </div>

    ${schuzkyHtml}
    ${pozorovaniHtml}
    ${workflowKrokyHtml}
  `;
}

export function pripojLogikuManazera(root: HTMLElement, idZakazky?: string): void {
  root.querySelectorAll<HTMLButtonElement>('[data-open-zakazka]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.openZakazka!;
      dispatcher.dispatch({ type: 'NAVIGOVAT', payload: { cesta: `/zakazka/${id}` } });
    });
  });

  const formNova = root.querySelector<HTMLFormElement>('#form-nova-zakazka');
  formNova?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nazev = (root.querySelector<HTMLInputElement>('#nz-nazev')?.value || '').trim();
    const id_zakaznika = root.querySelector<HTMLSelectElement>('#nz-zakaznik')?.value || '';
    const id_vyvojar = root.querySelector<HTMLSelectElement>('#nz-vyvojar')?.value || '';
    const selectPozorovatele = root.querySelector<HTMLSelectElement>('#nz-pozorovatel');
    const id_pozorovatele = selectPozorovatele
      ? Array.from(selectPozorovatele.selectedOptions).map((option) => option.value)
      : [];
    const terminRaw = root.querySelector<HTMLInputElement>('#nz-termin')?.value || '';
    const popis_mandatu = root.querySelector<HTMLInputElement>('#nz-popis')?.value || '';

    dispatcher.dispatch({
      type: 'VYTVORIT_ZAKAZKU',
      payload: {
        nazev,
        id_zakaznika,
        id_vyvojare: id_vyvojar,
        id_pozorovatele,
        termin_pozorovani: new Date(terminRaw).toISOString(),
        popis_mandatu,
      },
    });

  });

  const formNovyZakaznik = root.querySelector<HTMLFormElement>('#form-novy-zakaznik');
  formNovyZakaznik?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nazev_spolecnosti =
      root.querySelector<HTMLInputElement>('#nz-spolecnost, #z-nazev')?.value || '';
    const kontaktni_osoba =
      root.querySelector<HTMLInputElement>('#nz-osoba, #z-kontakt')?.value || '';
    const email = root.querySelector<HTMLInputElement>('#nz-email, #z-email')?.value || '';

    dispatcher.dispatch({
      type: 'VYTVORIT_ZAKAZNIKA',
      payload: { nazev_spolecnosti, kontaktni_osoba, email },
    });
  });

  if (!idZakazky) return;

  root.querySelectorAll<HTMLButtonElement>('[data-zmenit-termin-schuzky]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idSchuzky = btn.dataset.zmenitTerminSchuzky!;
      const termin = root.querySelector<HTMLInputElement>(`#termin-${idSchuzky}`)?.value || '';
      dispatcher.dispatch({
        type: 'ZMEDIT_DATUM_SCHUZKY',
        payload: {
          id_zakazky: idZakazky,
          id_schuzky: idSchuzky,
          termin: new Date(termin).toISOString(),
        },
      });
    });
  });

  root.querySelector<HTMLFormElement>('#form-sjednat-schuzku')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const typ_schuzky = root.querySelector<HTMLSelectElement>('#sch-typ')?.value as
      | 'UVODNI_ZAKAZNIK'
      | 'ZASTUPCI_ODDELENI'
      | 'FINALNI_ZAKAZNIK'
      | 'OSTATNI';
    const nazev = root.querySelector<HTMLInputElement>('#sch-nazev')?.value || '';
    const terminRaw = root.querySelector<HTMLInputElement>('#sch-termin')?.value || '';
    dispatcher.dispatch({
      type: 'SJEDNAT_SCHUZKU',
      payload: {
        id_zakazky: idZakazky,
        nazev,
        popis: 'Sjednáno manažerem projektu',
        termin: new Date(terminRaw).toISOString(),
        typ_schuzky,
      },
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-provest-schuzku]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idSchuzky = btn.dataset.provestSchuzku!;
      const zapis =
        root.querySelector<HTMLInputElement>(`#zapis-${idSchuzky}`)?.value || '';
      dispatcher.dispatch({
        type: 'PROVEST_SCHUZKU',
        payload: { id_zakazky: idZakazky, id_schuzky: idSchuzky, zapis },
      });
    });
  });

  root.querySelector<HTMLFormElement>('#form-prodlouzeni')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const terminRaw = root.querySelector<HTMLInputElement>('#prod-termin')?.value || '';
    const duvod = root.querySelector<HTMLInputElement>('#prod-duvod')?.value || '';
    dispatcher.dispatch({
      type: 'POZADAT_O_PRODLOUZENI_POZOROVANI',
      payload: {
        id_zakazky: idZakazky,
        novy_termin: new Date(terminRaw).toISOString(),
        duvod,
      },
    });
  });

  pripojLogikuPoznamekUprav(root, 'manazer', 'btn-uc10', (pripominky) => {
    dispatcher.dispatch({
      type: 'SCHVALIT_AKCI',
      payload: {
        id_zakazky: idZakazky,
        akce: 'PREDELANI_ZADANI',
        data: { hodnoceni: pripominky.join('\n') },
      },
    });
  });

  root.querySelector<HTMLButtonElement>('#btn-uc05')?.addEventListener('click', () => {
    dispatcher.dispatch({
      type: 'SCHVALIT_AKCI',
      payload: { id_zakazky: idZakazky, akce: 'ZKOMPLETOVANI' },
    });
  });

  root.querySelector<HTMLButtonElement>('#btn-uc06-add-note')?.addEventListener('click', () => {
    const text = root.querySelector<HTMLInputElement>('#inp-proveditelnost-note')?.value || '';
    dispatcher.dispatch({
      type: 'PRIDAT_POZNAMKU_PROVEDTELNOSTI',
      payload: { id_zakazky: idZakazky, text },
    });
  });

  root.querySelector<HTMLButtonElement>('#btn-uc06-approve')?.addEventListener('click', () => {
    dispatcher.dispatch({
      type: 'SCHVALIT_AKCI',
      payload: { id_zakazky: idZakazky, akce: 'PROVEDTELNOST' },
    });
  });

  root.querySelector<HTMLButtonElement>('#btn-uc07')?.addEventListener('click', () => {
    const zapis = root.querySelector<HTMLInputElement>('#inp-zapis-uc07')?.value || '';
    const terminLocal = root.querySelector<HTMLInputElement>('#termin-uc07')?.value || '';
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

  root.querySelector<HTMLButtonElement>('#btn-uc08')?.addEventListener('click', () => {
    const specifikace_zadani =
      root.querySelector<HTMLTextAreaElement>('#inp-specifikace')?.value || '';
    dispatcher.dispatch({
      type: 'SCHVALIT_AKCI',
      payload: { id_zakazky: idZakazky, akce: 'LADENI_ZADANI', data: { specifikace_zadani } },
    });
  });

  pripojLogikuFormulareOdhaduRoli(root, 'man-odhady', (formData) => {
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

  root.querySelector<HTMLButtonElement>('#btn-odeslat-zadani')?.addEventListener('click', () => {
    dispatcher.dispatch({
      type: 'ODESLAT_ZADANI_ZAKAZNIKOVI',
      payload: { id_zakazky: idZakazky },
    });
  });

  root.querySelector<HTMLButtonElement>('#btn-upominka')?.addEventListener('click', () => {
    dispatcher.dispatch({
      type: 'ODESLAT_UPOMINKU',
      payload: { id_zakazky: idZakazky },
    });
  });
}

export function vykresliSpravuZakazniku(zakaznici: Zakaznik[]): string {
  const radky = zakaznici
    .map(
      (z) => `
        <tr>
          <td><strong>${escapeHtml(z.id_zakaznika)}</strong></td>
          <td>${escapeHtml(z.nazev_spolecnosti)}</td>
          <td>${escapeHtml(z.kontaktni_osoba)}</td>
          <td>${escapeHtml(z.email)}</td>
        </tr>`
    )
    .join('');

  return `
    <div class="page-header">
      <div>
        <h1>Správa zákazníků</h1>
        <p class="muted">Evidence odběratelů dostupných při založení zakázky.</p>
      </div>
    </div>

    <div class="card">
      <h2>Přehled zákazníků (${zakaznici.length})</h2>
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Společnost</th>
              <th>Kontaktní osoba</th>
              <th>E-mail</th>
            </tr>
          </thead>
          <tbody>${radky}</tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <h2>Vytvořit nového zákazníka</h2>
      <form id="form-novy-zakaznik" class="form-grid">
        <div class="form-group">
          <label for="z-nazev">Název společnosti *</label>
          <input id="z-nazev" type="text" required placeholder="Např. Nová firma s.r.o." />
        </div>
        <div class="form-group">
          <label for="z-kontakt">Kontaktní osoba *</label>
          <input id="z-kontakt" type="text" required placeholder="Jméno a příjmení" />
        </div>
        <div class="form-group">
          <label for="z-email">E-mail *</label>
          <input id="z-email" type="email" required placeholder="kontakt@firma.cz" />
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary">+ Vytvořit zákazníka</button>
        </div>
      </form>
    </div>
  `;
}
