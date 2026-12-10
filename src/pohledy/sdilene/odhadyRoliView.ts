import { OdhadRole } from '../../types/domain';
import { spocitejSouhrnOdhaduRoli } from '../../api/odhadyRoli';
import { escapeHtml } from './layout';

export interface OdhadyRoliFormData {
  odhady_roli: OdhadRole[];
  odhad_dalsi: string;
  odhad_poznamky: string;
}

function nactiCiselnyVstup(row: HTMLElement, selector: string): number {
  const value = row.querySelector<HTMLInputElement>(selector)?.value.trim();
  return value ? Number(value) : Number.NaN;
}

function vykresliRadekOdhaduRole(prefix: string, odhad?: OdhadRole): string {
  return `
    <div class="inline-form" data-odhady-role-row>
      <input type="text" data-role-name value="${escapeHtml(odhad?.nazev_role || '')}" placeholder="Role (např. Backend)" aria-label="Název role" />
      <input type="number" data-role-count min="1" step="1" value="${odhad?.pocet_lidi || 1}" placeholder="Počet lidí" aria-label="Počet lidí" />
      <input type="number" data-role-hours min="0" step="any" value="${odhad?.cas_hodin_na_osobu ?? 0}" placeholder="Hodiny na osobu" aria-label="Hodiny na osobu" />
      <input type="number" data-role-cost min="0" step="any" value="${odhad?.naklady_kc_na_osobu ?? 0}" placeholder="Kč na osobu" aria-label="Náklady v Kč na osobu" />
      <button type="button" class="btn btn-outline btn-sm" data-remove-role="${escapeHtml(prefix)}">Odebrat</button>
    </div>`;
}

export function vykresliFormularOdhaduRoli(
  prefix: string,
  odhady: OdhadRole[] = [],
  dalsi = '',
  poznamky = ''
): string {
  const radky = odhady.length ? odhady : [undefined];
  return `
    <div id="${prefix}-role-rows">
      ${radky.map((odhad) => vykresliRadekOdhaduRole(prefix, odhad)).join('')}
    </div>
    <button type="button" class="btn btn-outline btn-sm" id="${prefix}-add-role">Přidat roli</button>
    <div class="inline-form">
      <label for="${prefix}-dalsi">Další:</label>
      <input type="text" id="${prefix}-dalsi" value="${escapeHtml(dalsi)}" placeholder="Další zdroje nebo informace..." />
    </div>
    <label for="${prefix}-poznamky">Poznámky:</label>
    <textarea id="${prefix}-poznamky" rows="2" placeholder="Poznámky k odhadům...">${escapeHtml(poznamky)}</textarea>`;
}

export function vykresliSouhrnOdhaduRoli(
  odhady: OdhadRole[],
  dalsi = '',
  poznamky = ''
): string {
  if (odhady.length === 0) {
    return '<p class="muted">Odhady podle rolí zatím nejsou vyplněny.</p>';
  }
  const souhrn = spocitejSouhrnOdhaduRoli(odhady);
  return `
    <div class="table-responsive">
      <table class="data-table">
        <thead>
          <tr>
            <th>Role</th>
            <th>Počet lidí</th>
            <th>Hodiny na osobu</th>
            <th>Hodiny celkem</th>
            <th>Náklady na osobu</th>
            <th>Náklady celkem</th>
          </tr>
        </thead>
        <tbody>
          ${odhady
            .map(
              (odhad) => `
            <tr>
              <td>${escapeHtml(odhad.nazev_role)}</td>
              <td>${odhad.pocet_lidi}</td>
              <td>${odhad.cas_hodin_na_osobu.toLocaleString('cs-CZ')} hod</td>
              <td>${(odhad.pocet_lidi * odhad.cas_hodin_na_osobu).toLocaleString('cs-CZ')} hod</td>
              <td>${odhad.naklady_kc_na_osobu.toLocaleString('cs-CZ')} Kč</td>
              <td>${(odhad.pocet_lidi * odhad.naklady_kc_na_osobu).toLocaleString('cs-CZ')} Kč</td>
            </tr>`
            )
            .join('')}
        </tbody>
      </table>
    </div>
    <p><strong>Celkem podle rolí:</strong> ${souhrn.cas_hodiny.toLocaleString('cs-CZ')} hod | ${souhrn.naklady_kc.toLocaleString('cs-CZ')} Kč</p>
    ${dalsi ? `<p><strong>Další:</strong> ${escapeHtml(dalsi)}</p>` : ''}
    ${poznamky ? `<p><strong>Poznámky:</strong> ${escapeHtml(poznamky)}</p>` : ''}`;
}

export function pripojLogikuFormulareOdhaduRoli(
  root: HTMLElement,
  prefix: string,
  schvalit: (data?: OdhadyRoliFormData) => void
): void {
  const roleRows = root.querySelector<HTMLElement>(`#${prefix}-role-rows`);
  root.querySelector<HTMLButtonElement>(`#${prefix}-add-role`)?.addEventListener('click', () => {
    roleRows?.insertAdjacentHTML('beforeend', vykresliRadekOdhaduRole(prefix));
  });

  roleRows?.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const removeButton = event.target.closest<HTMLButtonElement>('[data-remove-role]');
    if (!removeButton) return;
    const row = removeButton.closest<HTMLElement>('[data-odhady-role-row]');
    if (!row) return;

    if (roleRows.querySelectorAll('[data-odhady-role-row]').length === 1) {
      const inputs = row.querySelectorAll<HTMLInputElement>('input');
      inputs[0].value = '';
      inputs[1].value = '1';
      inputs[2].value = '0';
      inputs[3].value = '0';
      return;
    }
    row.remove();
  });

  root.querySelector<HTMLButtonElement>(`#${prefix}-approve`)?.addEventListener('click', () => {
    if (!roleRows) {
      schvalit();
      return;
    }
    const odhady_roli = Array.from(roleRows.querySelectorAll<HTMLElement>('[data-odhady-role-row]'))
      .map((row) => ({
        nazev_role: row.querySelector<HTMLInputElement>('[data-role-name]')?.value || '',
        pocet_lidi: nactiCiselnyVstup(row, '[data-role-count]'),
        cas_hodin_na_osobu: nactiCiselnyVstup(row, '[data-role-hours]'),
        naklady_kc_na_osobu: nactiCiselnyVstup(row, '[data-role-cost]'),
      }));
    schvalit({
      odhady_roli,
      odhad_dalsi: root.querySelector<HTMLInputElement>(`#${prefix}-dalsi`)?.value || '',
      odhad_poznamky: root.querySelector<HTMLTextAreaElement>(`#${prefix}-poznamky`)?.value || '',
    });
  });
}
