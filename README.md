# Prototyp aplikace pro sběr a analýzu požadavků (TO-BE)

Interaktivní TypeScript prototyp ověřující procesní model **TO-BE**, stavový automat zakázky, kontrolu oprávnění (RBAC) a automatickou synchronizaci mezi více záložkami prohlížeče.

## Architektura aplikace

- `src/types/` – doménové entity a výčtové typy (`Zakazka`, `Pozadavek`, `Schuzka`, `ZaznamZPozorovani`, `SimulovanyEmail`, `RoleUzivatele`, `StavZakazky`).
- `src/dbs/` – simulovaná perzistentní databáze nad `localStorage` + automatická synchronizace mezi záložkami (`storage` event + `BroadcastChannel`).
- `src/api/` – aplikační vrstva oddělená od databáze:
  - `authGuard.ts` – autentifikace a kontrola oprávnění jednotlivých rolí.
  - `stavovyAutomat.ts` – řízení přechodů mezi 10 stavy zakázky.
  - `serviceTasks.ts` – časově řízené automatické úlohy (upozornění 3 dny před koncem pozorování, upomínka po 24 h, automatické schválení po 48 h, kontrola limitu max. 2 kol úprav, simulace e-mailů).
  - `zakazkyApi.ts` – veřejné rozhraní API pro čtení a zápis dat.
- `src/akce/` – typované uživatelské i systémové akce (`UC-01` až `UC-10`, `REQ-F-01` až `REQ-F-27`).
- `src/dispatcher/` – centrální dispečer, správa izolované relace záložky (`sessionStorage`) a lokální hash navigace.
- `src/pohledy/` – oddělené pohledy (GUI) pro jednotlivé role (`Manažer projektu`, `Vývojář`, `Pozorovací tým`, `Zákazník`).

## Spuštění projektu

```bash
npm install
npm run dev
```

## Jak otestovat spolupráci více rolí najednou

1. Otevřete aplikaci v prohlížeči (`http://localhost:5173`) ve **4 samostatných záložkách**.
2. V každé záložce se přihlaste pod jinou rolí:
   - **Záložka 1**: Manažer projektu (Ing. Jan Novák)
   - **Záložka 2**: Vývojář (Bc. Petr Svoboda)
   - **Záložka 3**: Pozorovací tým (Bc. Lukáš Dvořák)
   - **Záložka 4**: Zákazník (Ing. Marie Králová – Logistika Bohemia s.r.o.)
3. Proveďte libovolný úkon v jedné záložce (např. uložení záznamu z pozorování, odeslání zadání zákazníkovi nebo schválení v e-mailu) – ostatní záložky se automaticky okamžitě aktualizují.
4. Pomocí tlačítek **+12 h / +24 h / +48 h** v horní liště otestujte automatické servisní úlohy (3 dny před koncem pozorování, upomínka 24 h, automatické schválení 48 h).
