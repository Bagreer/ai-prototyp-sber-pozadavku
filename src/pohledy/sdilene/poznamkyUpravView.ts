import { PoznamkaUpravyZadani } from '../../types/domain';
import { escapeHtml } from './layout';

function vykresliRadekPoznamky(placeholder: string): string {
  return `
    <div class="inline-form" data-rework-note-row>
      <input type="text" data-rework-note aria-label="Připomínka k předělávání zadání" placeholder="${escapeHtml(
        placeholder
      )}" />
      <button type="button" class="btn btn-outline btn-sm" data-remove-rework-note>Odebrat</button>
    </div>`;
}

export function vykresliFormularPoznamekUprav(
  prefix: string,
  approveButtonId: string,
  approveLabel: string,
  placeholder: string
): string {
  return `
    <div id="${prefix}-rework-note-rows">
      ${vykresliRadekPoznamky(placeholder)}
    </div>
    <button type="button" class="btn btn-outline btn-sm" id="${prefix}-add-rework-note">
      Přidat další připomínku
    </button>
    <button type="button" class="btn btn-primary btn-sm" id="${approveButtonId}">${escapeHtml(
      approveLabel
    )}</button>`;
}

export function pripojLogikuPoznamekUprav(
  root: HTMLElement,
  prefix: string,
  approveButtonId: string,
  schvalit: (pripominky: string[]) => void
): void {
  const rows = root.querySelector<HTMLElement>(`#${prefix}-rework-note-rows`);

  root
    .querySelector<HTMLButtonElement>(`#${prefix}-add-rework-note`)
    ?.addEventListener('click', () => {
      rows?.insertAdjacentHTML('beforeend', vykresliRadekPoznamky('Další připomínka...'));
    });

  rows?.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const removeButton = event.target.closest<HTMLButtonElement>('[data-remove-rework-note]');
    if (!removeButton) return;
    const row = removeButton.closest<HTMLElement>('[data-rework-note-row]');
    if (!row) return;

    if (rows.querySelectorAll('[data-rework-note-row]').length === 1) {
      const input = row.querySelector<HTMLInputElement>('[data-rework-note]');
      if (input) input.value = '';
      return;
    }
    row.remove();
  });

  root.querySelector<HTMLButtonElement>(`#${approveButtonId}`)?.addEventListener('click', () => {
    const pripominky = Array.from(
      rows?.querySelectorAll<HTMLInputElement>('[data-rework-note]') || []
    )
      .map((input) => input.value.trim())
      .filter(Boolean);
    schvalit(pripominky);
  });
}

export function vykresliHistoriiPoznamekUprav(
  pripominkyZakaznika: string[] = [],
  historiePoznamekUprav: PoznamkaUpravyZadani[] = []
): string {
  if (pripominkyZakaznika.length === 0 && historiePoznamekUprav.length === 0) return '';

  const kola = new Map<number, string[]>();
  for (const poznamka of historiePoznamekUprav) {
    const poznamkyVKole = kola.get(poznamka.kolo) || [];
    poznamkyVKole.push(poznamka.text);
    kola.set(poznamka.kolo, poznamkyVKole);
  }

  return `
    <div class="sub-box">
      ${
        pripominkyZakaznika.length
          ? `<strong>Připomínky zákazníka:</strong>
             <ol class="clean-list">
               ${pripominkyZakaznika
                 .map(
                   (pripominka, index) =>
                     `<li><strong>Odmítnutí #${index + 1}:</strong> ${escapeHtml(pripominka)}</li>`
                 )
                 .join('')}
             </ol>`
          : ''
      }
      ${
        kola.size
          ? `<strong>Připomínky k předělávání:</strong>
             ${Array.from(kola.entries())
               .map(
                 ([kolo, pripominky]) => `
                   <p><strong>Kolo úprav #${kolo}</strong></p>
                   <ul class="clean-list">
                     ${pripominky.map((pripominka) => `<li>${escapeHtml(pripominka)}</li>`).join('')}
                   </ul>`
               )
               .join('')}`
          : ''
      }
    </div>`;
}
