import { dispatcher } from '../../dispatcher/dispatcher';
import { RoleUzivatele, SessionData, StavZakazky } from '../../types/domain';

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function formatujDatumCas(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('cs-CZ', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function ziskejNazevRole(role: RoleUzivatele): string {
  switch (role) {
    case 'MANAZER':
      return 'Manažer projektu';
    case 'VYVOJAR':
      return 'Vývojář';
    case 'POZOROVATEL':
      return 'Pozorovací tým';
    case 'ZAKAZNIK':
      return 'Zákazník';
  }
}

export function ziskejStitekRole(role: RoleUzivatele): string {
  const nazevRole = ziskejNazevRole(role);
  switch (role) {
    case 'MANAZER':
      return `<span class="badge badge-manazer">${nazevRole}</span>`;
    case 'VYVOJAR':
      return `<span class="badge badge-vyvojar">${nazevRole}</span>`;
    case 'POZOROVATEL':
      return `<span class="badge badge-pozorovatel">${nazevRole}</span>`;
    case 'ZAKAZNIK':
      return `<span class="badge badge-zakaznik">${nazevRole}</span>`;
  }
}

export function ziskejStitekStavu(stav: StavZakazky): string {
  if (stav === 'Schválená') {
    return `<span class="status-pill status-success">${escapeHtml(stav)}</span>`;
  }
  if (stav === 'Ukončená (nesplněno)') {
    return `<span class="status-pill status-danger">${escapeHtml(stav)}</span>`;
  }
  if (stav === 'Čeká na schválení') {
    return `<span class="status-pill status-warning">${escapeHtml(stav)}</span>`;
  }
  return `<span class="status-pill status-active">${escapeHtml(stav)}</span>`;
}

export function vykresliLayout(params: {
  relace: SessionData;
  virtualniCas: string;
  aktivniCesta: string;
  zprava: { typ: 'success' | 'error'; text: string } | null;
  obsahHtml: string;
}): string {
  const { relace, virtualniCas, aktivniCesta, zprava, obsahHtml } = params;

  const navPolozky: Array<{ cesta: string; label: string }> = [
    { cesta: '/prehled', label: 'Přehled zakázek' },
  ];

  if (relace.role === 'VYVOJAR') {
    navPolozky.push({ cesta: '/to-be', label: 'Model TO-BE (BPMN)' });
  }

  if (relace.role === 'ZAKAZNIK' || relace.role === 'MANAZER') {
    navPolozky.push({
      cesta: '/emaily',
      label: relace.role === 'ZAKAZNIK' ? 'E-mailová schránka' : 'Odeslané e-maily',
    });
  }

  if (relace.role === 'MANAZER') {
    navPolozky.push({ cesta: '/zakaznici', label: 'Správa zákazníků' });
  }

  const navHtml = navPolozky
    .map(
      (item) => `
      <button
        type="button"
        class="nav-btn ${aktivniCesta === item.cesta ? 'active' : ''}"
        data-nav="${item.cesta}"
      >
        ${escapeHtml(item.label)}
      </button>`
    )
    .join('');

  const bannerHtml = zprava
    ? `
    <div class="alert ${zprava.typ === 'error' ? 'alert-error' : 'alert-success'}">
      <span>${escapeHtml(zprava.text)}</span>
      <button type="button" class="btn-close-alert" id="btn-zavrit-zpravu">✕</button>
    </div>`
    : '';

  return `
    <header class="topbar">
      <div class="topbar-left">
        <div class="brand">
          <strong>Analýza &amp; sběr požadavků</strong>
          <span class="brand-sub">${escapeHtml(
            relace.role === 'MANAZER'
              ? 'Manažer projektu'
              : relace.role === 'VYVOJAR'
              ? 'Vývojář'
              : relace.role === 'POZOROVATEL'
              ? 'Pozorovací tým'
              : 'Zákazník'
          )}</span>
        </div>
        <nav class="main-nav">${navHtml}</nav>
      </div>
      <div class="topbar-right">
        <div class="sim-clock" title="Virtuální čas systému pro testování lhůt (3 dny, 24 h, 48 h)">
          <span class="clock-label">Virtuální čas:</span>
          <strong>${formatujDatumCas(virtualniCas)}</strong>
          <div class="sim-controls">
            <button type="button" class="btn-xs" data-time="12">+12 h</button>
            <button type="button" class="btn-xs" data-time="24">+24 h</button>
            <button type="button" class="btn-xs" data-time="48">+48 h</button>
            <button type="button" class="btn-xs btn-xs-danger" id="btn-reset-db" title="Obnovit výchozí testovací data">Reset DB</button>
          </div>
        </div>
        <div class="user-box">
          <div class="user-info">
            <span class="user-name">${escapeHtml(relace.jmeno)}</span>
            ${ziskejStitekRole(relace.role)}
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="btn-odhlasit">Odhlásit</button>
        </div>
      </div>
    </header>
    <main class="container">
      ${bannerHtml}
      ${obsahHtml}
    </main>
  `;
}

export function pripojSdilenouLogikuLayoutu(root: HTMLElement): void {
  root.querySelectorAll<HTMLButtonElement>('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cesta = btn.dataset.nav;
      if (cesta) {
        dispatcher.dispatch({ type: 'NAVIGOVAT', payload: { cesta } });
      }
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-time]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const hodiny = Number(btn.dataset.time || '0');
      if (hodiny > 0) {
        dispatcher.dispatch({ type: 'POSUNOUT_CAS', payload: { hodiny } });
      }
    });
  });

  const btnOdhlasit = root.querySelector<HTMLButtonElement>('#btn-odhlasit');
  btnOdhlasit?.addEventListener('click', () => {
    dispatcher.dispatch({ type: 'ODHLASIT' });
  });

  const btnResetDb = root.querySelector<HTMLButtonElement>('#btn-reset-db');
  btnResetDb?.addEventListener('click', () => {
    dispatcher.dispatch({ type: 'RESETOVAT_DB' });
  });

  const btnZavritZpravu = root.querySelector<HTMLButtonElement>('#btn-zavrit-zpravu');
  btnZavritZpravu?.addEventListener('click', () => {
    dispatcher.vymazZpravu();
  });
}
