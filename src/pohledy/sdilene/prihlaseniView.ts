import { zakazkyApi } from '../../api/zakazkyApi';
import { dispatcher } from '../../dispatcher/dispatcher';
import { RoleUzivatele } from '../../types/domain';
import { escapeHtml, ziskejStitekRole } from './layout';

export function vykresliPrihlaseniView(
  zprava: { typ: 'success' | 'error'; text: string } | null
): string {
  const { uzivatele, zakaznici } = zakazkyApi.ziskejUctyProPrihlaseni();

  const internikarty = uzivatele
    .map(
      (u) => `
      <div class="login-card">
        <div class="login-card-header">
          ${ziskejStitekRole(u.role)}
        </div>
        <h3>${escapeHtml(u.jmeno)}</h3>
        <p class="muted">
          ${
            u.role === 'MANAZER'
              ? 'Plný přístup ke všem zakázkám, zakládání z mandátu, schůzky, komunikace se zákazníkem.'
              : u.role === 'VYVOJAR'
              ? 'Přístup k modelu TO-BE, společné schůzce se zákazníkem po zkompletování (UC-07), společné ladění zadání s manažerem a tvorba časových odhadů.'
              : 'Evidence zjištění z on-site pozorování u zákazníka a hlášení průběhu manažerovi.'
          }
        </p>
        <button
          type="button"
          class="btn btn-primary btn-block"
          data-login-id="${escapeHtml(u.id_uzivatele)}"
          data-login-jmeno="${escapeHtml(u.jmeno)}"
          data-login-role="${u.role}"
        >
          Přihlásit se v této záložce
        </button>
      </div>`
    )
    .join('');

  const zakaznickeKarty = zakaznici
    .map(
      (z) => `
      <div class="login-card">
        <div class="login-card-header">
          ${ziskejStitekRole('ZAKAZNIK')}
        </div>
        <h3>${escapeHtml(z.kontaktni_osoba)}</h3>
        <p class="muted">
          Společnost: <strong>${escapeHtml(z.nazev_spolecnosti)}</strong><br/>
          E-mail: ${escapeHtml(z.email)}<br/>
          Simulace e-mailové schránky a klientského schvalování zadání.
        </p>
        <button
          type="button"
          class="btn btn-primary btn-block"
          data-login-id="${escapeHtml(z.id_zakaznika)}"
          data-login-jmeno="${escapeHtml(z.kontaktni_osoba)} (${escapeHtml(z.nazev_spolecnosti)})"
          data-login-role="ZAKAZNIK"
        >
          Otevřít portál zákazníka
        </button>
      </div>`
    )
    .join('');

  return `
    <div class="login-wrapper">
      <div class="login-hero">
        <h1>Prototyp: Sběr a analýza požadavků (TO-BE)</h1>
        <p>
          Otevřete tuto aplikaci ve <strong>více záložkách prohlížeče současně</strong> a v každé se přihlaste pod jinou rolí.
          Relace (<code>sessionStorage</code>) je pro každou záložku izolovaná, zatímco databáze (<code>localStorage</code>) se po každém úkonu automaticky synchronizuje.
        </p>
      </div>

      ${
        zprava
          ? `<div class="alert ${zprava.typ === 'error' ? 'alert-error' : 'alert-success'}">${escapeHtml(
              zprava.text
            )}</div>`
          : ''
      }

      <h2>Interní role společnosti</h2>
      <div class="login-grid">
        ${internikarty}
      </div>

      <h2 style="margin-top: 2rem;">Externí zákazníci (simulace e-mailu a schvalování)</h2>
      <div class="login-grid">
        ${zakaznickeKarty}
      </div>
    </div>
  `;
}

export function pripojLogikuPrihlaseni(root: HTMLElement): void {
  root.querySelectorAll<HTMLButtonElement>('[data-login-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.loginId!;
      const jmeno = btn.dataset.loginJmeno!;
      const role = btn.dataset.loginRole as RoleUzivatele;
      dispatcher.dispatch({
        type: 'PRIHLASIT',
        payload: { id_subjektu: id, jmeno, role },
      });
    });
  });
}
