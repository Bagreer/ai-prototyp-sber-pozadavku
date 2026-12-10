# Changelog

## 2026-12-11

- Zákaznický přehled a detail zobrazují aktuální fázi zakázky s vysvětlením všech stavů procesu včetně „Ve finální verzi ladění“.
- Doplněn přehled povinných kroků projektu do detailu manažera, včetně úvodní schůzky, schůzky se zástupci, přípravy a provedení pozorování, společné schůzky, ladění, odhadů a schválení.
- Povinné typy schůzek (úvodní, se zástupci oddělení a finální UC-07) lze pro jednu zakázku sjednat i zaznamenat pouze jednou; doplňující schůzky mohou být více.
- Přidána kontrola pořadí provádění schůzek: schůzka se zástupci oddělení nelze provést před úvodní schůzkou se zákazníkem; UC-07 zůstává dostupná až po splnění stavu „Kompletní po úpravě“.
- Doplňující schůzka nelze sjednat ani provést před úvodní schůzkou ani před schůzkou se zástupci oddělení; stejná pravidla platí na API i v detailu manažera.

## 2026-12-11

- Doplněny popisky všech parametrů požadavku ve formuláři vývojáře, opraven duplicitní výběr funkčnosti a upřesněno, že náklady začínají na 0 Kč bez horního limitu.
- Přiřazený vývojář může přidávat a upravovat požadavky včetně jejich časových a nákladových odhadů až do prvního odeslání finálního zadání zákazníkovi; po odeslání jsou požadavky uzamčeny.
- Při předělávání zadání lze přidat více samostatných připomínek; poznámky se ukládají po kolech a zobrazují společně s historií připomínek zákazníka.

## 2026-12-10

- Na základě schválené výjimky ze specifikace se povolují dvě kola úprav a zakázka se ukončí až při třetím odmítnutí (`pocet_kol_uprav >= 3`); počitadla a informace v UI byly sjednoceny na počet odmítnutí.
- Doplněno dvojí odsouhlasení manažerem a vývojářem pro vyhodnocení proveditelnosti, společné doladění zadání a dokončení odhadů; přechod do dalších stavů proběhne až po souhlasu obou rolí.
- Předělávání zadání nyní vyžaduje souhlas manažera i vývojáře v každém kole; přímá akce je vedena stejným schvalovacím tokem a její souhlasy se po dokončení kola resetují.
- Posouzení proveditelnosti nyní umožňuje manažerovi i vývojáři uložit až pět samostatných, rolí označených poznámek; poznámky se po schválení uzamknou a zůstanou v záznamu zakázky.
- Finální odhady lze rozdělit do dynamických rolí s počtem lidí a časem i náklady na osobu; souhrn, pole Další a poznámky se posílají zákazníkovi, náklady jednotlivých požadavků zůstávají interní.

- Přidán dynamický název záložky prohlížeče podle role přihlášeného uživatele; po odhlášení se zobrazí obecný název aplikace.
- Přidána záložka Správa zákazníků pro manažera; manažer může zobrazit zákazníky a vytvořit nového odběratele se společností, kontaktní osobou a e-mailem.
- Noví zákazníci jsou ukládáni do sdílené databáze a jsou ihned dostupní pro přihlášení i při založení zakázky.
- Přidána podpora více jednotlivých vývojářů a více členů pozorovacího týmu; manažer může při založení zakázky vybrat odpovědného vývojáře a více pozorovatelů, kteří budou přiřazeni k zakázce.
- Odsouhlasení přípravy na on-site pozorování je nyní dostupné pouze přiřazenému členu pozorovacího týmu; manažer může stav pouze sledovat.
- Tlačítko odsouhlasení přípravy on-site pozorování je aktivní pouze ve stavu zakázky „V realizaci“; před úvodní schůzkou manažera se zákazníkem je tlačítko neaktivní a zobrazí se stav čekání.
- Vývojář má na přiřazené zakázce přístup k akci „Společná schůzka se zákazníkem po zkompletování“ (UC-07); provedení akce je omezeno na stav „Kompletní po úpravě“ a přiřazeného vývojáře nebo manažera.
- Odstraněna navigační položka a tlačítko modelu TO-BE z rozhraní vývojáře; přihlašovací popis již tuto položku neuvádí.
- Datum a čas schůzky lze měnit pouze u schůzek ve stavu „plánovaná“; po provedení je termín uložen také do zápisu ze schůzky.
- Schůzka „Společná konzultační schůzka se zákazníkem (UC-07)“ nyní vyžaduje zadání data a času, který se zobrazí ve zápisech i provedených schůzkách.
- Pozorovacímu týmu je v detailu zakázky umožněno nastavit nebo upravit plánovaný termín on-site pozorování; změna je dostupná pouze ve stavu „V realizaci“ a před dokončením pozorování, API navíc kontroluje přiřazení člena týmu k zakázce.
- Upozornění manažera z pozorovacího týmu se nyní propisují jak do přehledu, tak přímo do sekce „2. On-site pozorování a prodloužení“ detailu dané zakázky.

- Přidáno červené vykřičníkové zvýraznění úkolu UC-10 pro manažera u vrácené zakázky.
- Upomínkové e-maily zákazníkovi jsou v inboxu vizuálně zvýrazněny velkým červeným vykřičníkem.

- Opraven překlep názvu vlastnosti dokončení pozorování v pohledu manažera, který bránil sestavení projektu.
- Udržena kompatibilita názvu vlastnosti dokončení pozorování v pohledu manažera, aby build i UC-05 fungovaly bez sestavovací chyby.
