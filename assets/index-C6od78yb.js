var Aa=Object.defineProperty;var ja=(e,a,n)=>a in e?Aa(e,a,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[a]=n;var x=(e,a,n)=>ja(e,typeof a!="symbol"?a+"":a,n);(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))o(t);new MutationObserver(t=>{for(const i of t)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function n(t){const i={};return t.integrity&&(i.integrity=t.integrity),t.referrerPolicy&&(i.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?i.credentials="include":t.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function o(t){if(t.ep)return;t.ep=!0;const i=n(t);fetch(t.href,i)}})();function M(){const e="2026-12-07T09:00:00.000Z";return{virtualni_cas:e,posledni_aktualizace:Date.now(),uzivatele:[{id_uzivatele:"u-manazer-1",jmeno:"Ing. Jan Novák",role:"MANAZER"},{id_uzivatele:"u-vyvojar-1",jmeno:"Bc. Petr Svoboda",role:"VYVOJAR"},{id_uzivatele:"u-vyvojar-2",jmeno:"Ing. Eva Novotná",role:"VYVOJAR"},{id_uzivatele:"u-vyvojar-3",jmeno:"Bc. Martin Černý",role:"VYVOJAR"},{id_uzivatele:"u-pozorovatel-1",jmeno:"Bc. Lukáš Dvořák",role:"POZOROVATEL"},{id_uzivatele:"u-pozorovatel-2",jmeno:"Mgr. Jana Horáková",role:"POZOROVATEL"},{id_uzivatele:"u-pozorovatel-3",jmeno:"Tomáš Král",role:"POZOROVATEL"}],zakaznici:[{id_zakaznika:"z-klient-1",nazev_spolecnosti:"Logistika Bohemia s.r.o.",kontaktni_osoba:"Ing. Marie Králová",email:"kralova@logistika-bohemia.cz"},{id_zakaznika:"z-klient-2",nazev_spolecnosti:"Gastro Plus a.s.",kontaktni_osoba:"Tomáš Veselý",email:"vesely@gastroplus.cz"}],zakazky:[{id_zakazky:"ZAK-001",nazev:"Digitalizace skladové evidence",id_zakaznika:"z-klient-1",id_manazera:"u-manazer-1",id_vyvojare:"u-vyvojar-1",zjistene_problemy:"",stav:"V realizaci",pocet_kol_uprav:0,specifikace_zadani:"Systém pro mobilní příjem a výdej zboží pomocí čteček čárových kódů s napojením na stávající ERP.",casovy_odhad_hodiny:0,odhad_zdroju:"",datum_zmeny_stavu:"2026-12-06T14:00:00.000Z",termin_pozorovani:"2026-12-10T16:00:00.000Z",schuzka_oddeleni_dokoncena:!0,priprava_pozorovani_dokoncena:!0,pozorovani_dokonceno:!1,pozorovani_dokoncena:!1,upozorneni_3dny_odeslano:!1,upominka_24h_odeslana:!1},{id_zakazky:"ZAK-002",nazev:"B2B portál objednávek",id_zakaznika:"z-klient-2",id_manazera:"u-manazer-1",id_vyvojare:"u-vyvojar-2",zjistene_problemy:"",stav:"Nová",pocet_kol_uprav:0,specifikace_zadani:"Webový portál pro velkoobchodní odběratele s přehledem faktur.",casovy_odhad_hodiny:0,odhad_zdroju:"",datum_zmeny_stavu:e,termin_pozorovani:"2026-12-18T16:00:00.000Z",schuzka_oddeleni_dokoncena:!1,priprava_pozorovani_dokoncena:!1,pozorovani_dokonceno:!1,pozorovani_dokoncena:!1,upozorneni_3dny_odeslano:!1,upominka_24h_odeslana:!1}],pozorovaci_tymy:[{id_uzivatele:"u-pozorovatel-1",id_zakazky:"ZAK-001"},{id_uzivatele:"u-pozorovatel-2",id_zakazky:"ZAK-001"},{id_uzivatele:"u-pozorovatel-1",id_zakazky:"ZAK-002"},{id_uzivatele:"u-pozorovatel-3",id_zakazky:"ZAK-002"}],pozadavky:[{id_pozadavku:"POZ-101",id_zakazky:"ZAK-001",nazev:"Skenování EAN kódů mobilním terminálem",priorita:"M",je_funkcni:!0,odhad_casu:16,odhad_nakladu:19200},{id_pozadavku:"POZ-102",id_zakazky:"ZAK-001",nazev:"Odezva při uložení příjemky do 1 sekundy",priorita:"S",je_funkcni:!1,odhad_casu:8,odhad_nakladu:9600}],schuzky:[{id_schuzky:"SCH-001",id_zakazky:"ZAK-001",nazev:"Úvodní schůzka se zákazníkem",popis:"Upřesnění mandátu, cílů digitalizace a přístupů do skladu.",termin:"2026-12-05T10:00:00.000Z",stav:"provedená",typ_schuzky:"UVODNI_ZAKAZNIK"},{id_schuzky:"SCH-002",id_zakazky:"ZAK-001",nazev:"Schůzka se zástupci oddělení skladu a IT",popis:"Zmapování stávajících skladových rolí a rozhraní ERP.",termin:"2026-12-06T13:00:00.000Z",stav:"provedená",typ_schuzky:"ZASTUPCI_ODDELENI"}],zaznamy_ze_schuzek:[{id_zaznamu_ze_schuzky:"ZAP-001",id_schuzky:"SCH-001",datum_schuzky:"2026-12-05T11:30:00.000Z",popis_prubehu:"Zákazník potvrdil rozsah 3 skladových hal a požadavek na offline režim."},{id_zaznamu_ze_schuzky:"ZAP-002",id_schuzky:"SCH-002",datum_schuzky:"2026-12-06T14:00:00.000Z",popis_prubehu:"Vedoucí skladu upozornil na slabé Wi-Fi pokrytí v zadní expediční zóně."}],zaznamy_z_pozorovani:[{id_zaznamu_z_pozorovani:"POZOR-001",id_zakazky:"ZAK-001",datum_porizeni:"2026-12-06T15:20:00.000Z",popis_zjisteni:"Skladníci při příjmu zboží ručně přepisují papírové dodací listy do tabulky, což zdržuje expedici o cca 40 minut denně.",autor_id:"u-pozorovatel-1"}],emaily:[{id_emailu:"EM-001",id_zakazky:"ZAK-001",id_zakaznika:"z-klient-1",komu_email:"kralova@logistika-bohemia.cz",predmet:"Zahájení analýzy a sběru požadavků (ZAK-001)",obsah:"Dobrý den, na základě uděleného mandátu jsme zahájili analýzu pro zakázku Digitalizace skladové evidence.",typ:"INFO",datum_odeslani:"2026-12-05T12:00:00.000Z",vyrizeno:!0}],notifikace:[]}}const Q="prototyp_sber_pozadavku_db_v1",ra="prototyp_sber_pozadavku_sync",na=typeof BroadcastChannel<"u"?new BroadcastChannel(ra):null,s={nactiDb(){const e=localStorage.getItem(Q);if(!e){const a=M();return this.ulozDb(a),a}try{const a=JSON.parse(e),n=M();let o=!1;return n.uzivatele.forEach(t=>{a.uzivatele.some(i=>i.id_uzivatele===t.id_uzivatele)||(a.uzivatele.push(t),o=!0)}),n.pozorovaci_tymy.forEach(t=>{a.pozorovaci_tymy.some(i=>i.id_uzivatele===t.id_uzivatele&&i.id_zakazky===t.id_zakazky)||(a.pozorovaci_tymy.push(t),o=!0)}),o&&this.ulozDb(a),a}catch{const a=M();return this.ulozDb(a),a}},ulozDb(e){e.posledni_aktualizace=Date.now(),localStorage.setItem(Q,JSON.stringify(e)),na&&na.postMessage({type:"DB_UPDATED",timestamp:e.posledni_aktualizace})},resetujDb(){const e=M();this.ulozDb(e)},ziskejVirtualniCas(){return this.nactiDb().virtualni_cas},nastavVirtualniCas(e){const a=this.nactiDb();a.virtualni_cas=e,this.ulozDb(a)},ziskejUzivatele(){return this.nactiDb().uzivatele},ziskejZakazniky(){return this.nactiDb().zakaznici},pridejZakaznika(e){const a=this.nactiDb();a.zakaznici.push(e),this.ulozDb(a)},najdiZakaznika(e){return this.nactiDb().zakaznici.find(a=>a.id_zakaznika===e)},ulozZakaznika(e){const a=this.nactiDb(),n=a.zakaznici.findIndex(o=>o.id_zakaznika===e.id_zakaznika);n>=0?a.zakaznici[n]=e:a.zakaznici.push(e),this.ulozDb(a)},ziskejZakazky(){return this.nactiDb().zakazky},najdiZakazku(e){return this.nactiDb().zakazky.find(a=>a.id_zakazky===e)},ulozZakazku(e){const a=this.nactiDb(),n=a.zakazky.findIndex(o=>o.id_zakazky===e.id_zakazky);n>=0?a.zakazky[n]=e:a.zakazky.push(e),this.ulozDb(a)},ziskejPozorovaciTymy(){return this.nactiDb().pozorovaci_tymy},priradPozorovatele(e){const a=this.nactiDb();a.pozorovaci_tymy.some(o=>o.id_uzivatele===e.id_uzivatele&&o.id_zakazky===e.id_zakazky)||(a.pozorovaci_tymy.push(e),this.ulozDb(a))},ziskejPozadavky(e){return this.nactiDb().pozadavky.filter(a=>a.id_zakazky===e)},ulozPozadavek(e){const a=this.nactiDb(),n=a.pozadavky.findIndex(o=>o.id_pozadavku===e.id_pozadavku);n>=0?a.pozadavky[n]=e:a.pozadavky.push(e),this.ulozDb(a)},smazPozadavek(e){const a=this.nactiDb();a.pozadavky=a.pozadavky.filter(n=>n.id_pozadavku!==e),this.ulozDb(a)},ziskejSchuzky(e){return this.nactiDb().schuzky.filter(a=>a.id_zakazky===e)},ulozSchuzku(e){const a=this.nactiDb(),n=a.schuzky.findIndex(o=>o.id_schuzky===e.id_schuzky);n>=0?a.schuzky[n]=e:a.schuzky.push(e),this.ulozDb(a)},ziskejZaznamySchuzek(e){return this.nactiDb().zaznamy_ze_schuzek.filter(a=>e.includes(a.id_schuzky))},pridejZaznamSchuzky(e){const a=this.nactiDb();a.zaznamy_ze_schuzek.push(e),this.ulozDb(a)},ziskejZaznamyPozorovani(e){return this.nactiDb().zaznamy_z_pozorovani.filter(a=>a.id_zakazky===e)},pridejZaznamPozorovani(e){const a=this.nactiDb();a.zaznamy_z_pozorovani.push(e),this.ulozDb(a)},ziskejEmaily(){return this.nactiDb().emaily},pridejEmail(e){const a=this.nactiDb();a.emaily.unshift(e),this.ulozDb(a)},oznacEmailVyrizeny(e){const a=this.nactiDb(),n=a.emaily.find(o=>o.id_emailu===e);n&&(n.vyrizeno=!0,this.ulozDb(a))},ziskejNotifikace(){return this.nactiDb().notifikace},pridejNotifikaci(e){const a=this.nactiDb();a.notifikace.unshift(e),this.ulozDb(a)}},ta={MANAZER:"Manažer projektu",VYVOJAR:"Vývojář",POZOROVATEL:"Pozorovací tým",ZAKAZNIK:"Zákazník"},h={vyzadujPrihlaseni(e){if(!e||!e.id_subjektu||!e.role)throw new Error("Přístup odepřen: Nejste přihlášeni v této záložce prohlížeče.");return e},vyzadujRole(e,a){const n=this.vyzadujPrihlaseni(e);if(!a.includes(n.role)){const o=a.map(t=>ta[t]).join(", ");throw new Error(`Nedostatečná oprávnění (RBAC): Vaše role "${ta[n.role]}" nemá oprávnění k této operaci. Vyžadováno: ${o}.`)}return n},overPristupKZakazce(e,a,n){if(e.role!=="MANAZER"){if(e.role==="VYVOJAR"){if(a.id_vyvojare!==e.id_subjektu)throw new Error("Přístup odepřen: Nejste přiřazeným vývojářem této zakázky.");return}if(e.role==="POZOROVATEL"){if(!n.some(t=>t.id_zakazky===a.id_zakazky&&t.id_uzivatele===e.id_subjektu))throw new Error("Přístup odepřen: Nejste členem pozorovacího týmu pro tuto zakázku.");return}if(e.role==="ZAKAZNIK"){if(a.id_zakaznika!==e.id_subjektu)throw new Error("Přístup odepřen: Tato zakázka patří jinému zákazníkovi.");return}}}};function ia(e){if(!Array.isArray(e)||e.length===0)throw new Error("Zadejte alespoň jednu roli potřebnou pro zakázku.");const a=e.map(o=>{if(!o||typeof o!="object")throw new Error("Údaje o roli jsou neplatné.");const t=typeof o.nazev_role=="string"?o.nazev_role.trim():"";if(!t)throw new Error("Každá role musí mít vyplněný název.");if(!Number.isInteger(o.pocet_lidi)||o.pocet_lidi<1)throw new Error("Počet lidí u každé role musí být celé číslo alespoň 1.");if(!Number.isFinite(o.cas_hodin_na_osobu)||o.cas_hodin_na_osobu<0)throw new Error("Časový odhad na osobu musí být nezáporné číslo.");if(!Number.isFinite(o.naklady_kc_na_osobu)||o.naklady_kc_na_osobu<0)throw new Error("Nákladový odhad na osobu musí být nezáporné číslo v Kč.");return{...o,nazev_role:t}}),n=T(a);if(!Number.isFinite(n.cas_hodiny)||!Number.isFinite(n.naklady_kc))throw new Error("Součet odhadů je příliš vysoký.");return a}function T(e){return e.reduce((a,n)=>({cas_hodiny:a.cas_hodiny+n.pocet_lidi*n.cas_hodin_na_osobu,naklady_kc:a.naklady_kc+n.pocet_lidi*n.naklady_kc_na_osobu}),{cas_hodiny:0,naklady_kc:0})}const Za={Nová:["V realizaci","Ukončená (nesplněno)"],"V realizaci":["Zkompletována s možnými nedostatky","Ukončená (nesplněno)"],"Zkompletována s možnými nedostatky":["Kompletní po úpravě","Ukončená (nesplněno)"],"Kompletní po úpravě":["Ve finální verzi ladění","Ukončená (nesplněno)"],"Ve finální verzi ladění":["Čeká na vypracování odhadů","Ukončená (nesplněno)"],"Čeká na vypracování odhadů":["Čeká na odeslání","Ukončená (nesplněno)"],"Čeká na odeslání":["Čeká na schválení","Ukončená (nesplněno)"],"Čeká na schválení":["Schválená","V realizaci","Ukončená (nesplněno)"],Schválená:[],"Ukončená (nesplněno)":[]},w=["Nová","V realizaci","Zkompletována s možnými nedostatky","Kompletní po úpravě","Ve finální verzi ladění","Čeká na vypracování odhadů","Čeká na odeslání","Čeká na schválení","Schválená"],g={overPrechod(e,a){if(!(Za[e]||[]).includes(a))throw new Error(`Stavový automat zakázal přechod ze stavu "${e}" do stavu "${a}".`)},jeKonecnyStav(e){return e==="Schválená"||e==="Ukončená (nesplněno)"}},B=3600*1e3,Ea=24*B,S={odesliEmail(e,a,n,o,t,i,r=!0,u){s.pridejEmail({id_emailu:`EM-${Date.now()}-${Math.floor(Math.random()*1e3)}`,id_zakazky:e,id_zakaznika:a,komu_email:n,predmet:o,obsah:t,typ:i,datum_odeslani:s.ziskejVirtualniCas(),vyrizeno:r,navrhovany_termin:u})},vyhodnotCasoveTriggery(){const e=[],a=new Date(s.ziskejVirtualniCas()).getTime(),n=s.ziskejZakazky();for(const o of n){if(g.jeKonecnyStav(o.stav))continue;const t=s.najdiZakaznika(o.id_zakaznika);if(o.stav==="V realizaci"&&!o.pozorovani_dokonceno&&!o.upozorneni_3dny_odeslano&&new Date(o.termin_pozorovani).getTime()-a<=3*Ea&&(o.upozorneni_3dny_odeslano=!0,s.ulozZakazku(o),s.pridejNotifikaci({id_notifikace:`NOT-${Date.now()}-${o.id_zakazky}`,id_zakazky:o.id_zakazky,pro_roli:"MANAZER",text:`REQ-F-21: U zakázky "${o.nazev}" (${o.id_zakazky}) zbývají nejvýše 3 dny do termínu pozorování a pozorování není dokončeno!`,datum:s.ziskejVirtualniCas(),precteno:!1}),e.push(`Automatické upozornění manažerovi (REQ-F-21): Blíží se termín pozorování u ${o.id_zakazky}.`)),o.stav==="Čeká na schválení"){const i=new Date(o.datum_zmeny_stavu).getTime(),r=a-i;r>=48*B?(g.overPrechod(o.stav,"Schválená"),o.stav="Schválená",o.datum_zmeny_stavu=s.ziskejVirtualniCas(),s.ulozZakazku(o),t&&this.odesliEmail(o.id_zakazky,t.id_zakaznika,t.email,`Automatické schválení zadání po 48 hodinách (${o.id_zakazky})`,`Dobrý den, uplynulo 48 hodin od doručení zadání pro zakázku "${o.nazev}" bez Vaší reakce. Dle smluvních podmínek je zadání automaticky považováno za schválené.`,"INFO",!0),e.push(`Automatické schválení (REQ-F-26): Zakázka ${o.id_zakazky} přešla po 48 h bez reakce do stavu "Schválená".`)):r>=24*B&&!o.upominka_24h_odeslana&&(o.upominka_24h_odeslana=!0,s.ulozZakazku(o),t&&this.odesliEmail(o.id_zakazky,t.id_zakaznika,t.email,`Upomínka: Čekáme na schválení zadání (${o.id_zakazky})`,`Dobrý den, připomínáme vypracované zadání k zakázce "${o.nazev}". Pokud neobdržíme reakci do 48 hodin od odeslání, bude zadání automaticky schváleno.`,"UPOMINKA",!0),e.push(`Automatická upomínka (REQ-F-25): Odeslán e-mail zákazníkovi k zakázce ${o.id_zakazky} po 24 h.`))}}return e}};function da(e){return s.ziskejEmaily().some(a=>a.id_zakazky===e&&a.typ==="FINALNI_ZADANI")}function F(e){if(da(e))throw new Error("Po odeslání finálního zadání zákazníkovi již požadavky nelze upravovat.")}function H(e){return e.split(/\r?\n/).map(a=>a.trim()).filter(Boolean)}const A={ziskejUctyProPrihlaseni(){return{uzivatele:s.ziskejUzivatele(),zakaznici:s.ziskejZakazniky()}},ziskejPrehledProRoli(e){const a=h.vyzadujPrihlaseni(e),n=s.ziskejZakazky(),o=s.ziskejPozorovaciTymy(),t=n.filter(u=>a.role==="MANAZER"?!0:a.role==="VYVOJAR"?u.id_vyvojare===a.id_subjektu:a.role==="POZOROVATEL"?o.some(l=>l.id_zakazky===u.id_zakazky&&l.id_uzivatele===a.id_subjektu):a.role==="ZAKAZNIK"?u.id_zakaznika===a.id_subjektu:!1),i=a.role==="ZAKAZNIK"?s.ziskejEmaily().filter(u=>u.id_zakaznika===a.id_subjektu):a.role==="MANAZER"?s.ziskejEmaily():[],r=s.ziskejNotifikace().filter(u=>u.pro_roli===a.role);return{virtualni_cas:s.ziskejVirtualniCas(),zakazky:t,zakaznici:s.ziskejZakazniky(),uzivatele:s.ziskejUzivatele(),emaily:i,notifikace:r}},ziskejDetailZakazky(e,a){const n=h.vyzadujPrihlaseni(e),o=s.najdiZakazku(a);if(!o)throw new Error(`Zakázka "${a}" nebyla nalezena.`);const t=s.ziskejPozorovaciTymy();h.overPristupKZakazce(n,o,t);const i=s.ziskejUzivatele(),r=t.filter(p=>p.id_zakazky===a).map(p=>p.id_uzivatele),u=n.role==="ZAKAZNIK",l=n.role==="POZOROVATEL",z=u?[]:s.ziskejSchuzky(a),c=u?[]:s.ziskejZaznamySchuzek(z.map(p=>p.id_schuzky)),_=u?[]:s.ziskejZaznamyPozorovani(a),Z=l?[]:s.ziskejPozadavky(a),y=n.role==="ZAKAZNIK"||n.role==="MANAZER"?s.ziskejEmaily().filter(p=>p.id_zakazky===a):[],b=s.ziskejNotifikace().filter(p=>p.id_zakazky===a&&p.pro_roli===n.role);return{zakazka:o,zakaznik:s.najdiZakaznika(o.id_zakaznika),manazer:i.find(p=>p.id_uzivatele===o.id_manazera),vyvojar:i.find(p=>p.id_uzivatele===o.id_vyvojare),pozorovatele:i.filter(p=>r.includes(p.id_uzivatele)),pozadavky:Z,lzeUpravitPozadavky:!da(a),schuzky:z,zaznamy_schuzek:c,zaznamy_pozorovani:_,emaily:y,notifikace:b}},overPristupKToBeModelu(e){h.vyzadujRole(e,["VYVOJAR"])},vytvorZakazkuZMandatu(e,a){const n=h.vyzadujRole(e,["MANAZER"]);if(!a.nazev.trim())throw new Error("Název zakázky je povinný.");const o=s.najdiZakaznika(a.id_zakaznika);if(!o)throw new Error("Vybraný zákazník neexistuje.");const t=s.ziskejUzivatele(),i=t.find(z=>z.id_uzivatele===a.id_vyvojare&&z.role==="VYVOJAR");if(!i)throw new Error("Vybraný vývojář neexistuje.");const r=[...new Set(a.id_pozorovatele)].filter(z=>t.some(c=>c.id_uzivatele===z&&c.role==="POZOROVATEL"));if(r.length===0)throw new Error("Musí být vybrán alespoň jeden člen pozorovacího týmu.");const l={id_zakazky:`ZAK-${String(s.ziskejZakazky().length+1).padStart(3,"0")}`,nazev:a.nazev.trim(),id_zakaznika:a.id_zakaznika,id_manazera:n.id_subjektu,id_vyvojare:i.id_uzivatele,zjistene_problemy:"",stav:"Nová",pocet_kol_uprav:0,specifikace_zadani:a.popis_mandatu.trim()||"Mandát k analýze a sběru požadavků.",casovy_odhad_hodiny:0,odhad_zdroju:"",datum_zmeny_stavu:s.ziskejVirtualniCas(),termin_pozorovani:a.termin_pozorovani,schuzka_oddeleni_dokoncena:!1,priprava_pozorovani_dokoncena:!1,pozorovani_dokonceno:!1,pozorovani_dokoncena:!1,upozorneni_3dny_odeslano:!1,upominka_24h_odeslana:!1};return s.ulozZakazku(l),r.forEach(z=>{s.priradPozorovatele({id_uzivatele:z,id_zakazky:l.id_zakazky})}),S.odesliEmail(l.id_zakazky,o.id_zakaznika,o.email,`Zahájení sběru požadavků (${l.id_zakazky})`,`Dobrý den, založili jsme zakázku "${l.nazev}" na základě obdrženého mandátu.`,"INFO",!0),l},sjednejSchuzku(e,a){h.vyzadujRole(e,["MANAZER"]);const n=s.najdiZakazku(a.id_zakazky);if(!n)throw new Error("Zakázka nenalezena.");if(!a.nazev.trim())throw new Error("Název schůzky je povinný.");if(!a.termin)throw new Error("Datum a čas schůzky jsou povinné.");const o=s.ziskejSchuzky(a.id_zakazky),t=o.some(r=>r.typ_schuzky==="UVODNI_ZAKAZNIK"&&r.stav==="provedená"),i=o.some(r=>r.typ_schuzky==="ZASTUPCI_ODDELENI"&&r.stav==="provedená");if(a.typ_schuzky==="UVODNI_ZAKAZNIK"&&n.stav!=="Nová")throw new Error("Úvodní schůzka se zákazníkem musí být sjednána jako první, ve stavu zakázky „Nová“.");if(a.typ_schuzky==="ZASTUPCI_ODDELENI"){if(!t)throw new Error("Schůzka se zástupci oddělení nelze sjednat před provedením úvodní schůzky se zákazníkem.");if(n.stav!=="V realizaci")throw new Error("Schůzka se zástupci oddělení musí být sjednána ve stavu zakázky „V realizaci“.")}if(a.typ_schuzky==="OSTATNI"){if(!t)throw new Error("Doplňující schůzka nesmí proběhnout před úvodní schůzkou se zákazníkem.");if(!i)throw new Error("Doplňující schůzka nesmí proběhnout před schůzkou se zástupci oddělení.")}if(a.typ_schuzky!=="OSTATNI"&&s.ziskejSchuzky(a.id_zakazky).some(u=>u.typ_schuzky===a.typ_schuzky))throw new Error("Tento povinný typ schůzky už byl pro zakázku sjednán a může být zapsán pouze jednou.");s.ulozSchuzku({id_schuzky:`SCH-${Date.now()}`,id_zakazky:a.id_zakazky,nazev:a.nazev.trim(),popis:a.popis.trim(),termin:a.termin,stav:"plánovaná",typ_schuzky:a.typ_schuzky})},zmenDatumSchuzky(e,a){if(h.vyzadujRole(e,["MANAZER"]),!a.termin)throw new Error("Nový datum a čas schůzky jsou povinné.");const n=s.ziskejSchuzky(a.id_zakazky).find(o=>o.id_schuzky===a.id_schuzky);if(!n)throw new Error("Schůzka nenalezena.");if(n.stav!=="plánovaná")throw new Error("Datum a čas lze měnit pouze u plánované schůzky.");n.termin=a.termin,s.ulozSchuzku(n)},zmenTerminPozorovani(e,a,n){const o=h.vyzadujRole(e,["MANAZER","POZOROVATEL"]),t=s.najdiZakazku(a);if(!t)throw new Error("Zakázka nenalezena.");if(h.overPristupKZakazce(o,t,s.ziskejPozorovaciTymy()),!n)throw new Error("Nový termín pozorování je povinný.");if(Number.isNaN(new Date(n).getTime()))throw new Error("Nový termín pozorování není platný datum a čas.");if(t.stav!=="V realizaci")throw new Error('Termín pozorování lze měnit pouze ve stavu zakázky "V realizaci".');if(t.pozorovani_dokonceno)throw new Error("Termín nelze měnit po dokončení pozorování.");t.termin_pozorovani=n,s.ulozZakazku(t)},provedSchuzku(e,a,n,o){h.vyzadujRole(e,["MANAZER"]);const t=s.najdiZakazku(a);if(!t)throw new Error("Zakázka nenalezena.");const i=s.ziskejSchuzky(a).find(u=>u.id_schuzky===n);if(!i)throw new Error("Schůzka nenalezena.");if(i.stav!=="plánovaná")throw new Error("Schůzka už byla provedena nebo byla označena jako neprovedená a nelze ji provést podruhé.");if(!o.trim())throw new Error("Zápis z průběhu schůzky je povinný (akceptační kritérium UC-02/UC-03).");const r=s.ziskejSchuzky(a);if(i.typ_schuzky==="UVODNI_ZAKAZNIK"&&t.stav!=="Nová")throw new Error("Úvodní schůzka se zákazníkem musí být provedena jako první, ve stavu zakázky „Nová“.");if(i.typ_schuzky==="ZASTUPCI_ODDELENI"){if(!r.some(l=>l.typ_schuzky==="UVODNI_ZAKAZNIK"&&l.stav==="provedená"))throw new Error("Schůzka se zástupci oddělení nelze provést před provedením úvodní schůzky se zákazníkem.");if(t.stav!=="V realizaci")throw new Error("Schůzka se zástupci oddělení musí být provedena až po úvodní schůzce, ve stavu „V realizaci“.")}if(i.typ_schuzky==="OSTATNI"){const u=r.some(z=>z.typ_schuzky==="UVODNI_ZAKAZNIK"&&z.stav==="provedená"),l=r.some(z=>z.typ_schuzky==="ZASTUPCI_ODDELENI"&&z.stav==="provedená");if(!u)throw new Error("Doplňující schůzka nesmí proběhnout před úvodní schůzkou se zákazníkem.");if(!l)throw new Error("Doplňující schůzka nesmí proběhnout před schůzkou se zástupci oddělení.")}i.stav="provedená",s.ulozSchuzku(i),s.pridejZaznamSchuzky({id_zaznamu_ze_schuzky:`ZAP-${Date.now()}`,id_schuzky:i.id_schuzky,datum_schuzky:i.termin,popis_prubehu:o.trim()}),i.typ_schuzky==="UVODNI_ZAKAZNIK"&&t.stav==="Nová"&&(g.overPrechod(t.stav,"V realizaci"),t.stav="V realizaci",t.datum_zmeny_stavu=s.ziskejVirtualniCas()),i.typ_schuzky==="ZASTUPCI_ODDELENI"&&(t.schuzka_oddeleni_dokoncena=!0),s.ulozZakazku(t)},dokonciPripravuPozorovani(e,a){const n=h.vyzadujRole(e,["POZOROVATEL"]),o=s.najdiZakazku(a);if(!o)throw new Error("Zakázka nenalezena.");if(h.overPristupKZakazce(n,o,s.ziskejPozorovaciTymy()),o.stav!=="V realizaci")throw new Error('Přípravu pozorování lze odsouhlasit pouze u zakázky ve stavu "V realizaci".');o.priprava_pozorovani_dokoncena=!0,s.ulozZakazku(o)},pridejZaznamZPozorovani(e,a,n){const o=h.vyzadujRole(e,["POZOROVATEL"]),t=s.najdiZakazku(a);if(!t)throw new Error("Zakázka nenalezena.");if(h.overPristupKZakazce(o,t,s.ziskejPozorovaciTymy()),t.stav!=="V realizaci")throw new Error('Záznamy z pozorování lze přidávat pouze ve stavu "V realizaci".');if(!t.schuzka_oddeleni_dokoncena||!t.priprava_pozorovani_dokoncena)throw new Error("Vstupní podmínka UC-04 není splněna: Musí být dokončena schůzka se zástupci oddělení i příprava na pozorování.");if(!n.trim())throw new Error("Popis zjištění z pozorování nesmí být prázdný.");s.pridejZaznamPozorovani({id_zaznamu_z_pozorovani:`POZOR-${Date.now()}`,id_zakazky:a,datum_porizeni:s.ziskejVirtualniCas(),popis_zjisteni:n.trim(),autor_id:o.id_subjektu})},upozorniManazeraNaSkluz(e,a,n){const o=h.vyzadujRole(e,["POZOROVATEL"]),t=s.najdiZakazku(a);if(!t)throw new Error("Zakázka nenalezena.");h.overPristupKZakazce(o,t,s.ziskejPozorovaciTymy()),s.pridejNotifikaci({id_notifikace:`NOT-${Date.now()}`,id_zakazky:a,pro_roli:"MANAZER",text:`Hlášení pozorovacího týmu (${o.jmeno}) u ${a}: ${n.trim()||"Pozorování se nestihne dle plánu, doporučujeme požádat zákazníka o prodloužení."}`,datum:s.ziskejVirtualniCas(),precteno:!1})},pozadejOProdlouzeniPozorovani(e,a,n,o){h.vyzadujRole(e,["MANAZER"]);const t=s.najdiZakazku(a);if(!t)throw new Error("Zakázka nenalezena.");const i=s.najdiZakaznika(t.id_zakaznika);if(!i)throw new Error("Zákazník nenalezena.");S.odesliEmail(a,i.id_zakaznika,i.email,`Žádost o prodloužení termínu pozorování (${a})`,`Dobrý den, žádáme o prodloužení termínu on-site pozorování pro zakázku "${t.nazev}" do ${n}. Důvod: ${o}`,"PRODLOUZENI_POZOROVANI",!1,n)},rozhodniOProdlouzeniPozorovani(e,a,n,o,t){const i=h.vyzadujRole(e,["ZAKAZNIK"]),r=s.najdiZakazku(a);if(!r)throw new Error("Zakázka nenalezena.");h.overPristupKZakazce(i,r,[]),s.oznacEmailVyrizeny(n),o&&t&&(r.termin_pozorovani=t,r.upozorneni_3dny_odeslano=!1,s.ulozZakazku(r)),s.pridejNotifikaci({id_notifikace:`NOT-${Date.now()}`,id_zakazky:a,pro_roli:"MANAZER",text:o?`Zákazník SCHVÁLIL prodloužení pozorování u ${a} do ${t} (REQ-F-08).`:`Zákazník ZAMÍTL prodloužení pozorování u ${a} (REQ-F-22).`,datum:s.ziskejVirtualniCas(),precteno:!1})},dokonciPozorovani(e,a){const n=h.vyzadujRole(e,["POZOROVATEL"]),o=s.najdiZakazku(a);if(!o)throw new Error("Zakázka nenalezena.");if(h.overPristupKZakazce(n,o,s.ziskejPozorovaciTymy()),s.ziskejZaznamyPozorovani(a).length===0)throw new Error("Před dokončením pozorování musí být evidován alespoň jeden záznam.");o.pozorovani_dokonceno=!0,o.pozorovani_dokoncena=!0,s.ulozZakazku(o);const t=s.najdiZakaznika(o.id_zakaznika);t&&S.odesliEmail(a,t.id_zakaznika,t.email,`On-site pozorování bylo dokončeno (${a})`,`Dobrý den, pozorovací tým úspěšně dokončil on-site pozorování provozu pro zakázku "${o.nazev}". Nyní přistupujeme ke kompletaci požadavků.`,"INFO",!0)},zhodnotRozsahDodatecnychUprav(e,a,n){var r;h.vyzadujRole(e,["MANAZER","VYVOJAR"]);const o=s.najdiZakazku(a);if(!o)throw new Error("Zakázka nenalezena.");if(o.stav!=="V realizaci"||o.pocet_kol_uprav===0)throw new Error("Hodnocení dodatečných úprav se provádí po vrácení zadání zákazníkem.");const t=((r=o.souhlasy_akci)==null?void 0:r.PREDELANI_ZADANI)||[];if(!t.includes("MANAZER")||!t.includes("VYVOJAR"))throw new Error("Předělávání zadání musí odsouhlasit manažer i vývojář.");const i=H(n);if(i.length===0)throw new Error("Hodnocení rozsahu dodatečných úprav je povinné.");o.historie_poznamek_uprav=[...o.historie_poznamek_uprav||[],...i.map(u=>({kolo:o.pocet_kol_uprav,text:u}))],o.zjistene_problemy=`Kolo úprav #${o.pocet_kol_uprav}: ${i.join(`
`)}`,s.ulozZakazku(o)},zkompletujPozadavky(e,a){h.vyzadujRole(e,["MANAZER","VYVOJAR"]);const n=s.najdiZakazku(a);if(!n)throw new Error("Zakázka nenalezena.");if(!n.pozorovani_dokonceno)throw new Error("Nelze kompletovat požadavky před dokončením on-site pozorování.");g.overPrechod(n.stav,"Zkompletována s možnými nedostatky"),n.stav="Zkompletována s možnými nedostatky",n.datum_zmeny_stavu=s.ziskejVirtualniCas(),s.ulozZakazku(n)},pridejPoznamkuProveditelnosti(e,a,n){var c;const o=h.vyzadujRole(e,["MANAZER","VYVOJAR"]),t=s.najdiZakazku(a);if(!t)throw new Error("Zakázka nenalezena.");if(h.overPristupKZakazce(o,t,s.ziskejPozorovaciTymy()),t.stav!=="Zkompletována s možnými nedostatky")throw new Error("Poznámky k proveditelnosti lze přidávat pouze při posouzení UC-06.");const i=o.role;if(i!=="MANAZER"&&i!=="VYVOJAR")throw new Error("Poznámky k proveditelnosti může přidávat pouze manažer nebo vývojář.");if((((c=t.souhlasy_akci)==null?void 0:c.PROVEDTELNOST)||[]).includes(i))throw new Error("Po odsouhlasení proveditelnosti již nelze poznámky této role měnit.");const u=n.trim();if(!u)throw new Error("Text poznámky k proveditelnosti nesmí být prázdný.");const l=t.poznamky_proveditelnosti||[],z=l.filter(_=>_.autor_role===i).length;if(z>=5)throw new Error("Každá role může k proveditelnosti přidat nejvýše pět poznámek.");return t.poznamky_proveditelnosti=[...l,{autor_role:i,text:u}],s.ulozZakazku(t),z+1},posouditUplnostAProveditelnost(e,a,n){var i;h.vyzadujRole(e,["MANAZER","VYVOJAR"]);const o=s.najdiZakazku(a);if(!o)throw new Error("Zakázka nenalezena.");const t=((i=o.souhlasy_akci)==null?void 0:i.PROVEDTELNOST)||[];if(!t.includes("MANAZER")||!t.includes("VYVOJAR"))throw new Error("Vyhodnocení proveditelnosti musí odsouhlasit manažer i vývojář.");g.overPrechod(o.stav,"Kompletní po úpravě"),o.stav="Kompletní po úpravě",o.zjistene_problemy=n.trim()||"Bez kritických rozporů.",o.datum_zmeny_stavu=s.ziskejVirtualniCas(),s.ulozZakazku(o)},provedSpolecnouSchuzkuSeZakaznikem(e,a,n,o){h.vyzadujRole(e,["MANAZER","VYVOJAR"]);const t=h.vyzadujRole(e,["MANAZER","VYVOJAR"]),i=s.najdiZakazku(a);if(!i)throw new Error("Zakázka nenalezena.");if(h.overPristupKZakazce(t,i,s.ziskejPozorovaciTymy()),i.stav!=="Kompletní po úpravě")throw new Error("UC-07 lze provést pouze ve stavu „Kompletní po úpravě“.");if(!o)throw new Error("Datum a čas společné schůzky jsou povinné.");if(s.ziskejSchuzky(a).some(l=>l.typ_schuzky==="FINALNI_ZAKAZNIK"))throw new Error("Společná schůzka se zákazníkem po zkompletování už byla zaznamenána a může proběhnout pouze jednou.");g.overPrechod(i.stav,"Ve finální verzi ladění");const u=`SCH-${Date.now()}`;s.ulozSchuzku({id_schuzky:u,id_zakazky:a,nazev:"Společná konzultační schůzka se zákazníkem (UC-07)",popis:"Konzultace zkompletovaných požadavků před finálním laděním.",termin:o,stav:"provedená",typ_schuzky:"FINALNI_ZAKAZNIK"}),s.pridejZaznamSchuzky({id_zaznamu_ze_schuzky:`ZAP-${Date.now()}`,id_schuzky:u,datum_schuzky:o,popis_prubehu:n.trim()||"Požadavky odsouhlaseny k finálnímu doladění."}),i.stav="Ve finální verzi ladění",i.datum_zmeny_stavu=s.ziskejVirtualniCas(),s.ulozZakazku(i)},doladZadaniAPozadavky(e,a,n){var i;h.vyzadujRole(e,["MANAZER","VYVOJAR"]);const o=s.najdiZakazku(a);if(!o)throw new Error("Zakázka nenalezena.");const t=((i=o.souhlasy_akci)==null?void 0:i.LADENI_ZADANI)||[];if(!t.includes("MANAZER")||!t.includes("VYVOJAR"))throw new Error("Společné doladění zadání musí odsouhlasit manažer i vývojář.");g.overPrechod(o.stav,"Čeká na vypracování odhadů"),o.specifikace_zadani=n.trim()||o.specifikace_zadani,o.stav="Čeká na vypracování odhadů",o.datum_zmeny_stavu=s.ziskejVirtualniCas(),s.ulozZakazku(o)},ulozPozadavekAOdhad(e,a,n){const o=h.vyzadujRole(e,["VYVOJAR"]),t=s.najdiZakazku(a);if(!t)throw new Error("Zakázka nenalezena.");if(h.overPristupKZakazce(o,t,s.ziskejPozorovaciTymy()),F(a),!n.nazev.trim())throw new Error("Název požadavku nesmí být prázdný.");s.ulozPozadavek({id_pozadavku:`POZ-${Date.now()}`,id_zakazky:a,nazev:n.nazev.trim(),priorita:n.priorita,je_funkcni:n.je_funkcni,odhad_casu:Math.max(0,Number(n.odhad_casu)||0),odhad_nakladu:Math.max(0,Number(n.odhad_nakladu)||0)})},upravPozadavek(e,a){const n=h.vyzadujRole(e,["VYVOJAR"]),o=s.najdiZakazku(a.id_zakazky);if(!o)throw new Error("Zakázka nenalezena.");if(h.overPristupKZakazce(n,o,s.ziskejPozorovaciTymy()),F(a.id_zakazky),!a.nazev.trim())throw new Error("Název požadavku nesmí být prázdný.");const t=s.ziskejPozadavky(a.id_zakazky).find(i=>i.id_pozadavku===a.id_pozadavku);if(!t)throw new Error("Požadavek nenalezen.");s.ulozPozadavek({...t,nazev:a.nazev.trim(),priorita:a.priorita,je_funkcni:a.je_funkcni,odhad_casu:Math.max(0,Number(a.odhad_casu)||0),odhad_nakladu:Math.max(0,Number(a.odhad_nakladu)||0)})},schvalitAkci(e,a,n,o={},t){var y,b,p,f;const i=h.vyzadujRole(e,["MANAZER","VYVOJAR"]),r=s.najdiZakazku(a);if(!r)throw new Error("Zakázka nenalezena.");h.overPristupKZakazce(i,r,s.ziskejPozorovaciTymy());const u={...r.souhlasy_akci||{}},l=i.role;if(l!=="MANAZER"&&l!=="VYVOJAR")throw new Error("Akci může odsouhlasit pouze manažer nebo vývojář.");const z=u[n]||[],c=z.length===0,_=!!((y=r.odhady_roli)!=null&&y.length),Z=n==="ODHADY"&&!_?ia(t):void 0;if(n==="PREDELANI_ZADANI"&&c&&H(o.hodnoceni||"").length===0)throw new Error("Před schválením předělávání zadejte hodnocení rozsahu úprav.");if(z.includes(l)||z.push(l),u[n]=z,r.souhlasy_akci=u,Z&&(r.odhady_roli=Z,r.odhad_dalsi=((b=o.odhad_dalsi)==null?void 0:b.trim())||"",r.odhad_poznamky=((p=o.odhad_poznamky)==null?void 0:p.trim())||"",r.odhad_zdroju=Z.map(j=>`${j.pocet_lidi}x ${j.nazev_role}`).join(", ")),c&&(n==="LADENI_ZADANI"?r.specifikace_zadani=((f=o.specifikace_zadani)==null?void 0:f.trim())||r.specifikace_zadani:n==="PREDELANI_ZADANI"&&(r.zjistene_problemy=H(o.hodnoceni).join(`
`))),s.ulozZakazku(r),!z.includes("MANAZER")||!z.includes("VYVOJAR"))return`Souhlas role ${l==="MANAZER"?"Manažer projektu":"Vývojář"} byl uložen. Čeká se na souhlas druhé role.`;if(n==="PROVEDTELNOST"){const j=(r.poznamky_proveditelnosti||[]).map(E=>`${E.autor_role==="MANAZER"?"Manažer":"Vývojář"}: ${E.text}`).join(`
`);this.posouditUplnostAProveditelnost(e,a,j||"Bez kritických rozporů.")}else n==="LADENI_ZADANI"?this.doladZadaniAPozadavky(e,a,r.specifikace_zadani):n==="SPOLECNA_SCHUZKA"?this.provedSpolecnouSchuzkuSeZakaznikem(e,a,o.zapis||"",o.datum_schuzky||""):n==="PREDELANI_ZADANI"?(this.zhodnotRozsahDodatecnychUprav(e,a,r.zjistene_problemy),delete u.PREDELANI_ZADANI,r.souhlasy_akci=u,s.ulozZakazku(r)):n==="ODHADY"?this.dokonciVypracovaniOdhadu(e,a):n==="ZKOMPLETOVANI"&&this.zkompletujPozadavky(e,a);return"Akce byla odsouhlasena manažerem i vývojářem a systém ji provedl."},smazPozadavek(e,a,n){const o=h.vyzadujRole(e,["VYVOJAR"]),t=s.najdiZakazku(a);if(!t)throw new Error("Zakázka nenalezena.");h.overPristupKZakazce(o,t,s.ziskejPozorovaciTymy()),F(a),s.smazPozadavek(n)},dokonciVypracovaniOdhadu(e,a){var l;const n=h.vyzadujRole(e,["VYVOJAR","MANAZER"]),o=s.najdiZakazku(a);if(!o)throw new Error("Zakázka nenalezena.");h.overPristupKZakazce(n,o,[]);const t=((l=o.souhlasy_akci)==null?void 0:l.ODHADY)||[];if(!t.includes("MANAZER")||!t.includes("VYVOJAR"))throw new Error("Odhady musí odsouhlasit manažer i vývojář.");if(s.ziskejPozadavky(a).length===0)throw new Error("Před dokončením odhadů musí zakázka obsahovat alespoň jeden požadavek.");const r=ia(o.odhady_roli),u=T(r);g.overPrechod(o.stav,"Čeká na odeslání"),o.casovy_odhad_hodiny=u.cas_hodiny,o.stav="Čeká na odeslání",o.datum_zmeny_stavu=s.ziskejVirtualniCas(),s.ulozZakazku(o)},odesliZadaniZakaznikovi(e,a){h.vyzadujRole(e,["MANAZER"]);const n=s.najdiZakazku(a);if(!n)throw new Error("Zakázka nenalezena.");const o=s.najdiZakaznika(n.id_zakaznika);if(!o)throw new Error("Zákazník nenalezena.");g.overPrechod(n.stav,"Čeká na schválení"),n.stav="Čeká na schválení",n.datum_zmeny_stavu=s.ziskejVirtualniCas(),n.upominka_24h_odeslana=!1,s.ulozZakazku(n);const t=s.ziskejPozadavky(a),i=n.odhady_roli||[],r=T(i),u=t.map((_,Z)=>`${Z+1}. [${_.je_funkcni?"F":"NF"} | Priorita ${_.priorita}] ${_.nazev} (${_.odhad_casu} hod)`).join(`
`),l=i.map(_=>{const Z=_.pocet_lidi*_.cas_hodin_na_osobu,y=_.pocet_lidi*_.naklady_kc_na_osobu;return`- ${_.nazev_role}: počet osob ${_.pocet_lidi}, ${_.cas_hodin_na_osobu} hod/osoba (${Z} hod celkem), ${_.naklady_kc_na_osobu.toLocaleString("cs-CZ")} Kč/osoba (${y.toLocaleString("cs-CZ")} Kč celkem)`}).join(`
`),z=n.odhad_dalsi?`
Další: ${n.odhad_dalsi}`:"",c=n.odhad_poznamky?`
Poznámky: ${n.odhad_poznamky}`:"";S.odesliEmail(a,o.id_zakaznika,o.email,`Finální zadání ke schválení – ${n.nazev} (${a})`,`Specifikace zadání:
${n.specifikace_zadani}

Specifikované požadavky:
${u}

Odhady podle rolí:
${l}${z}${c}

Celkový časový odhad: ${r.cas_hodiny} hod | Odhad nákladů: ${r.naklady_kc.toLocaleString("cs-CZ")} Kč`,"FINALNI_ZADANI",!1)},odesliUpominkuZakaznikovi(e,a){h.vyzadujRole(e,["MANAZER"]);const n=s.najdiZakazku(a);if(!n||n.stav!=="Čeká na schválení")throw new Error('Upomínku lze odeslat pouze u zakázky ve stavu "Čeká na schválení".');const o=s.najdiZakaznika(n.id_zakaznika);if(!o)throw new Error("Zákazník nenalezena.");S.odesliEmail(a,o.id_zakaznika,o.email,`Upomínka k vypracovanému zadání (${a})`,`Dobrý den, dovolujeme si připomenout zadání zakázky "${n.nazev}", které čeká na Vaše schválení.`,"UPOMINKA",!0)},zpracujReakciZakaznikaNaZadani(e,a,n,o,t){const i=h.vyzadujRole(e,["ZAKAZNIK"]),r=s.najdiZakazku(a);if(!r)throw new Error("Zakázka nenalezena.");if(h.overPristupKZakazce(i,r,[]),r.stav!=="Čeká na schválení")throw new Error("Zakázka aktuálně nečeká na schválení zákazníkem.");if(n&&s.oznacEmailVyrizeny(n),o)g.overPrechod(r.stav,"Schválená"),r.stav="Schválená",r.datum_zmeny_stavu=s.ziskejVirtualniCas(),s.ulozZakazku(r);else{r.pocet_kol_uprav+=1;const u=(t==null?void 0:t.trim())||"Zákazník požaduje doplnění zadání.";if(r.zjistene_problemy=u,r.pripominky_zadani=[...r.pripominky_zadani||[],u],r.datum_zmeny_stavu=s.ziskejVirtualniCas(),r.pocet_kol_uprav>=3){g.overPrechod(r.stav,"Ukončená (nesplněno)"),r.stav="Ukončená (nesplněno)",s.ulozZakazku(r);const l=s.najdiZakaznika(r.id_zakaznika);l&&S.odesliEmail(a,l.id_zakaznika,l.email,`Ukončení sběru požadavků – nesplnění limitu úprav (${a})`,`Dobrý den, zadání zakázky "${r.nazev}" nebylo schváleno ani po vyčerpání maximálního limitu 2 kol úprav. Po třetím odmítnutí byl sběr požadavků ukončen jako nesplněný (REQ-F-18 / REQ-F-24).`,"UKONCENI",!0)}else g.overPrechod(r.stav,"V realizaci"),r.stav="V realizaci",s.ulozZakazku(r)}},zrusitSberPozadavkuZakaznikem(e,a,n){const o=h.vyzadujRole(e,["ZAKAZNIK"]),t=s.najdiZakazku(a);if(!t)throw new Error("Zakázka nenalezena.");if(h.overPristupKZakazce(o,t,[]),g.jeKonecnyStav(t.stav))throw new Error("Zakázka je již v konečném stavu.");g.overPrechod(t.stav,"Ukončená (nesplněno)"),t.stav="Ukončená (nesplněno)",t.datum_zmeny_stavu=s.ziskejVirtualniCas(),s.ulozZakazku(t);const i=s.najdiZakaznika(t.id_zakaznika),r=s.ziskejPozadavky(a);i&&S.odesliEmail(a,i.id_zakaznika,i.email,`Potvrzení zrušení sběru a předání dosavadních výsledků (${a})`,`Dobrý den, na základě Vaší žádosti (${n||"bez udání důvodu"}) byl sběr požadavků zrušen. Zasíláme dosavadní výsledky (${r.length} rozpracovaných požadavků, stav specifikace: ${t.specifikace_zadani}).`,"ZRUSENI_SBERU",!0)},posunVirtualniCas(e){const a=new Date(s.ziskejVirtualniCas()).getTime(),n=new Date(a+e*3600*1e3).toISOString();return s.nastavVirtualniCas(n),S.vyhodnotCasoveTriggery()},resetujDemoData(){s.resetujDb()},vytvorZakaznika(e,a){h.vyzadujRole(e,["MANAZER"]);const n=a.nazev_spolecnosti.trim(),o=a.kontaktni_osoba.trim(),t=a.email.trim().toLowerCase();if(!n)throw new Error("Název společnosti je povinný.");if(!o)throw new Error("Kontaktní osoba je povinná.");if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t))throw new Error("Zadejte platnou e-mailovou adresu.");const i=s.ziskejZakazniky();if(i.some(z=>z.email.toLowerCase()===t))throw new Error("Zákazník s touto e-mailovou adresou již existuje.");const r=i.map(z=>{var c;return Number(((c=z.id_zakaznika.match(/z-klient-(\d+)$/))==null?void 0:c[1])||0)}).filter(z=>z>0),l={id_zakaznika:`z-klient-${(Math.max(0,...r)+1).toString().padStart(3,"0")}`,nazev_spolecnosti:n,kontaktni_osoba:o,email:t};return s.ulozZakaznika(l),l}};function $a(e,a){switch(e.type){case"PRIHLASIT":return{novaRelace:{id_subjektu:e.payload.id_subjektu,jmeno:e.payload.jmeno,role:e.payload.role,aktualni_cesta:"/prehled"},novaCesta:"/prehled",zprava:`Přihlášení úspěšné: ${e.payload.jmeno}.`};case"ODHLASIT":return{novaRelace:null,novaCesta:"/prihlaseni",zprava:"Byli jste odhlášeni z této záložky."};case"NAVIGOVAT":return{novaCesta:e.payload.cesta};case"ZMEDIT_DATUM_SCHUZKY":return A.zmenDatumSchuzky(a,e.payload),{zprava:"Datum a čas schůzky byly upraveny."};case"ZMENIT_TERMIN_POZOROVANI":return A.zmenTerminPozorovani(a,e.payload.id_zakazky,e.payload.novy_termin),{zprava:"Termín on-site pozorování byl změněn."};case"PRIDAT_POZNAMKU_PROVEDTELNOSTI":return{zprava:`Poznámka k proveditelnosti byla uložena (${A.pridejPoznamkuProveditelnosti(a,e.payload.id_zakazky,e.payload.text)}/5 pro vaši roli).`};case"UPRAVIT_POZADAVEK":return A.upravPozadavek(a,e.payload),{zprava:"Požadavek i jeho odhady byly upraveny."};case"SCHVALIT_AKCI":return{zprava:A.schvalitAkci(a,e.payload.id_zakazky,e.payload.akce,e.payload.data,e.payload.odhady_roli)};case"VYTVORIT_ZAKAZKU":{const n=A.vytvorZakazkuZMandatu(a,e.payload);return{novaCesta:`/zakazka/${n.id_zakazky}`,zprava:`Zakázka ${n.id_zakazky} byla vytvořena na základě mandátu (REQ-F-01).`}}case"VYTVORIT_ZAKAZNIKA":{const n=A.vytvorZakaznika(a,e.payload);return{zprava:`Zákazník ${n.nazev_spolecnosti} byl vytvořen (${n.id_zakaznika}).`}}case"SJEDNAT_SCHUZKU":return A.sjednejSchuzku(a,e.payload),{zprava:'Schůzka byla sjednána ve stavu "plánovaná" (UC-01).'};case"PROVEST_SCHUZKU":return A.provedSchuzku(a,e.payload.id_zakazky,e.payload.id_schuzky,e.payload.zapis),{zprava:"Schůzka byla označena jako provedená a zápis uložen (UC-02/UC-03)."};case"DOKONCIT_PRIPRAVU_POZOROVANI":return A.dokonciPripravuPozorovani(a,e.payload.id_zakazky),{zprava:"Příprava na on-site pozorování byla odsouhlasena pozorovacím týmem."};case"PRIDAT_ZAZNAM_POZOROVANI":return A.pridejZaznamZPozorovani(a,e.payload.id_zakazky,e.payload.popis_zjisteni),{zprava:"Záznam z on-site pozorování byl uložen do systému (REQ-F-05)."};case"UPOZORNIT_MANAZERA_NA_SKLUZ":return A.upozorniManazeraNaSkluz(a,e.payload.id_zakazky,e.payload.zprava),{zprava:"Manažer projektu byl upozorněn na riziko nedodržení termínu (UC-04)."};case"POZADAT_O_PRODLOUZENI_POZOROVANI":return A.pozadejOProdlouzeniPozorovani(a,e.payload.id_zakazky,e.payload.novy_termin,e.payload.duvod),{zprava:"Žádost o prodloužení pozorování byla odeslána zákazníkovi e-mailem (REQ-F-06)."};case"ROZHODNOUT_O_PRODLOUZENI":return A.rozhodniOProdlouzeniPozorovani(a,e.payload.id_zakazky,e.payload.id_emailu,e.payload.schvaleno,e.payload.novy_termin),{zprava:e.payload.schvaleno?"Prodloužení termínu pozorování bylo potvrzeno (REQ-F-08).":"Žádost o prodloužení pozorování byla zamítnuta (REQ-F-22)."};case"DOKONCIT_POZOROVANI":return A.dokonciPozorovani(a,e.payload.id_zakazky),{zprava:"Pozorování bylo dokončeno a zákazník byl informován (REQ-F-27 / REQ-F-19)."};case"ZHODNOTIT_DODATECNE_UPRAVY":return{zprava:A.schvalitAkci(a,e.payload.id_zakazky,"PREDELANI_ZADANI",{hodnoceni:e.payload.hodnoceni})};case"ZKOMPLETUJ_POZADAVKY":return A.zkompletujPozadavky(a,e.payload.id_zakazky),{zprava:"Požadavky byly zkompletovány (UC-05)."};case"POSOUDIT_UPLNOST":return{zprava:A.schvalitAkci(a,e.payload.id_zakazky,"PROVEDTELNOST",{zjistene_problemy:e.payload.zjistene_problemy})};case"PROVEST_SPOLECNOU_SCHUZKU":return A.provedSpolecnouSchuzkuSeZakaznikem(a,e.payload.id_zakazky,e.payload.zapis,e.payload.datum_schuzky),{zprava:"Společná schůzka se zákazníkem byla zaznamenána (UC-07)."};case"DOLADIT_ZADANI":return{zprava:A.schvalitAkci(a,e.payload.id_zakazky,"LADENI_ZADANI",{specifikace_zadani:e.payload.specifikace_zadani})};case"PRIDAT_POZADAVEK":return A.ulozPozadavekAOdhad(a,e.payload.id_zakazky,e.payload),{zprava:"Požadavek včetně časového a nákladového odhadu byl uložen (REQ-F-12)."};case"SMAZAT_POZADAVEK":return A.smazPozadavek(a,e.payload.id_zakazky,e.payload.id_pozadavku),{zprava:"Požadavek byl odebrán."};case"DOKONCIT_ODHADY":return{zprava:A.schvalitAkci(a,e.payload.id_zakazky,"ODHADY",{odhad_dalsi:e.payload.odhad_dalsi||"",odhad_poznamky:e.payload.odhad_poznamky||""},e.payload.odhady_roli)};case"ODESLAT_ZADANI_ZAKAZNIKOVI":return A.odesliZadaniZakaznikovi(a,e.payload.id_zakazky),{zprava:"Finální zadání bylo odesláno zákazníkovi e-mailem (REQ-F-15)."};case"ODESLAT_UPOMINKU":return A.odesliUpominkuZakaznikovi(a,e.payload.id_zakazky),{zprava:"Upomínka byla odeslána zákazníkovi (REQ-F-20)."};case"REAKCE_ZAKAZNIKA_ZADANI":return A.zpracujReakciZakaznikaNaZadani(a,e.payload.id_zakazky,e.payload.id_emailu,e.payload.schvaleno,e.payload.pripominky),{zprava:e.payload.schvaleno?"Finální zadání bylo schváleno zákazníkem (REQ-F-23).":"Zadání bylo vráceno s připomínkami k dalšímu kolu úprav (REQ-F-13 / REQ-F-24)."};case"ZRUSIT_SBER_ZAKAZNIKEM":return A.zrusitSberPozadavkuZakaznikem(a,e.payload.id_zakazky,e.payload.duvod),{zprava:"Sběr požadavků byl na žádost zákazníka zrušen a dosavadní výsledky byly odeslány (REQ-F-17)."};case"POSUNOUT_CAS":{const n=A.posunVirtualniCas(e.payload.hodiny);return{zprava:n.length>0?`Čas posunut o +${e.payload.hodiny} h. Spuštěné události: ${n.join(" | ")}`:`Virtuální čas posunut o +${e.payload.hodiny} hodin.`}}case"RESETOVAT_DB":return A.resetujDemoData(),{zprava:"Databáze byla obnovena do výchozího stavu."}}}const I={ziskejAktualniCestu(){return window.location.hash.replace(/^#/,"")||"/prehled"},nastavCestu(e){const a=e.startsWith("/")?e:`/${e}`;window.location.hash!==`#${a}`&&(window.location.hash=a)},rozparsujCestu(e){const a=e.split("#"),n=a[a.length-1];return n==="/prihlaseni"?{stranka:"prihlaseni"}:n==="/to-be"?{stranka:"to-be"}:n==="/emaily"?{stranka:"emaily"}:n.startsWith("/zakazka/")?{stranka:"zakazka",paramId:n.replace("/zakazka/","").trim()}:n==="/zakaznici"?{stranka:"zakaznici"}:{stranka:"prehled"}},prevedCestuNaAkci(e){return{type:"NAVIGOVAT",payload:{cesta:e}}}},Y="prototyp_sber_pozadavku_session_v1";class ga{constructor(){x(this,"listeners",[]);x(this,"aktualniZprava",null);if(window.addEventListener("storage",n=>{n.key===Q&&this.notifikuj()}),typeof BroadcastChannel<"u"){const n=new BroadcastChannel(ra);n.onmessage=()=>{this.notifikuj()}}const a=()=>{this.dispatch(I.prevedCestuNaAkci(I.ziskejAktualniCestu()))};window.addEventListener("popstate",a)}prihlasSe(a){this.listeners.push(a)}ziskejRelaci(){const a=sessionStorage.getItem(Y);if(!a)return null;try{return JSON.parse(a)}catch{return null}}ulozRelaci(a){a?sessionStorage.setItem(Y,JSON.stringify(a)):sessionStorage.removeItem(Y)}ziskejStav(){const a=this.ziskejRelaci(),n=a?I.ziskejAktualniCestu():"/prihlaseni";return{relace:a,cesta:n,zprava:this.aktualniZprava}}vymazZpravu(){this.aktualniZprava=null,this.notifikuj()}dispatch(a){const n=this.ziskejRelaci();try{const o=$a(a,n);if(o.novaRelace!==void 0&&this.ulozRelaci(o.novaRelace),o.novaCesta){const t=o.novaCesta,i=this.ziskejRelaci();i&&(i.aktualni_cesta=t,this.ulozRelaci(i)),I.nastavCestu(t)}this.aktualniZprava=o.zprava?{typ:"success",text:o.zprava}:null}catch(o){const t=o instanceof Error?o.message:"Neočekávaná chyba při provádění akce.";this.aktualniZprava={typ:"error",text:t}}this.notifikuj()}notifikuj(){const a=this.ziskejStav();for(const n of this.listeners)n(a)}}const m=new ga;function d(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;")}function $(e){const a=new Date(e);return Number.isNaN(a.getTime())?e:a.toLocaleString("cs-CZ",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"})}function la(e){switch(e){case"MANAZER":return"Manažer projektu";case"VYVOJAR":return"Vývojář";case"POZOROVATEL":return"Pozorovací tým";case"ZAKAZNIK":return"Zákazník"}}function G(e){const a=la(e);switch(e){case"MANAZER":return`<span class="badge badge-manazer">${a}</span>`;case"VYVOJAR":return`<span class="badge badge-vyvojar">${a}</span>`;case"POZOROVATEL":return`<span class="badge badge-pozorovatel">${a}</span>`;case"ZAKAZNIK":return`<span class="badge badge-zakaznik">${a}</span>`}}function R(e){return e==="Schválená"?`<span class="status-pill status-success">${d(e)}</span>`:e==="Ukončená (nesplněno)"?`<span class="status-pill status-danger">${d(e)}</span>`:e==="Čeká na schválení"?`<span class="status-pill status-warning">${d(e)}</span>`:`<span class="status-pill status-active">${d(e)}</span>`}function sa(e){const{relace:a,virtualniCas:n,aktivniCesta:o,zprava:t,obsahHtml:i}=e,r=[{cesta:"/prehled",label:"Přehled zakázek"}];(a.role==="ZAKAZNIK"||a.role==="MANAZER")&&r.push({cesta:"/emaily",label:a.role==="ZAKAZNIK"?"E-mailová schránka":"Odeslané e-maily"}),a.role==="MANAZER"&&r.push({cesta:"/zakaznici",label:"Správa zákazníků"});const u=r.map(z=>`
      <button
        type="button"
        class="nav-btn ${o===z.cesta?"active":""}"
        data-nav="${z.cesta}"
      >
        ${d(z.label)}
      </button>`).join(""),l=t?`
    <div class="alert ${t.typ==="error"?"alert-error":"alert-success"}">
      <span>${d(t.text)}</span>
      <button type="button" class="btn-close-alert" id="btn-zavrit-zpravu">✕</button>
    </div>`:"";return`
    <header class="topbar">
      <div class="topbar-left">
        <div class="brand">
          <strong>Analýza &amp; sběr požadavků</strong>
          <span class="brand-sub">${d(a.role==="MANAZER"?"Manažer projektu":a.role==="VYVOJAR"?"Vývojář":a.role==="POZOROVATEL"?"Pozorovací tým":"Zákazník")}</span>
        </div>
        <nav class="main-nav">${u}</nav>
      </div>
      <div class="topbar-right">
        <div class="sim-clock" title="Virtuální čas systému pro testování lhůt (3 dny, 24 h, 48 h)">
          <span class="clock-label">Virtuální čas:</span>
          <strong>${$(n)}</strong>
          <div class="sim-controls">
            <button type="button" class="btn-xs" data-time="12">+12 h</button>
            <button type="button" class="btn-xs" data-time="24">+24 h</button>
            <button type="button" class="btn-xs" data-time="48">+48 h</button>
            <button type="button" class="btn-xs btn-xs-danger" id="btn-reset-db" title="Obnovit výchozí testovací data">Reset DB</button>
          </div>
        </div>
        <div class="user-box">
          <div class="user-info">
            <span class="user-name">${d(a.jmeno)}</span>
            ${G(a.role)}
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="btn-odhlasit">Odhlásit</button>
        </div>
      </div>
    </header>
    <main class="container">
      ${l}
      ${i}
    </main>
  `}function Oa(e){e.querySelectorAll("[data-nav]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.nav;i&&m.dispatch({type:"NAVIGOVAT",payload:{cesta:i}})})}),e.querySelectorAll("[data-time]").forEach(t=>{t.addEventListener("click",()=>{const i=Number(t.dataset.time||"0");i>0&&m.dispatch({type:"POSUNOUT_CAS",payload:{hodiny:i}})})});const a=e.querySelector("#btn-odhlasit");a==null||a.addEventListener("click",()=>{m.dispatch({type:"ODHLASIT"})});const n=e.querySelector("#btn-reset-db");n==null||n.addEventListener("click",()=>{m.dispatch({type:"RESETOVAT_DB"})});const o=e.querySelector("#btn-zavrit-zpravu");o==null||o.addEventListener("click",()=>{m.vymazZpravu()})}function J(e,a){var o;const n=(o=e.querySelector(a))==null?void 0:o.value.trim();return n?Number(n):Number.NaN}function za(e,a){return`
    <div class="inline-form" data-odhady-role-row>
      <input type="text" data-role-name value="${d((a==null?void 0:a.nazev_role)||"")}" placeholder="Role (např. Backend)" aria-label="Název role" />
      <input type="number" data-role-count min="1" step="1" value="${(a==null?void 0:a.pocet_lidi)||1}" placeholder="Počet lidí" aria-label="Počet lidí" />
      <input type="number" data-role-hours min="0" step="any" value="${(a==null?void 0:a.cas_hodin_na_osobu)??0}" placeholder="Hodiny na osobu" aria-label="Hodiny na osobu" />
      <input type="number" data-role-cost min="0" step="any" value="${(a==null?void 0:a.naklady_kc_na_osobu)??0}" placeholder="Kč na osobu" aria-label="Náklady v Kč na osobu" />
      <button type="button" class="btn btn-outline btn-sm" data-remove-role="${d(e)}">Odebrat</button>
    </div>`}function ua(e,a=[],n="",o=""){const t=a.length?a:[void 0];return`
    <div id="${e}-role-rows">
      ${t.map(i=>za(e,i)).join("")}
    </div>
    <button type="button" class="btn btn-outline btn-sm" id="${e}-add-role">Přidat roli</button>
    <div class="inline-form">
      <label for="${e}-dalsi">Další:</label>
      <input type="text" id="${e}-dalsi" value="${d(n)}" placeholder="Další zdroje nebo informace..." />
    </div>
    <label for="${e}-poznamky">Poznámky:</label>
    <textarea id="${e}-poznamky" rows="2" placeholder="Poznámky k odhadům...">${d(o)}</textarea>`}function K(e,a="",n=""){if(e.length===0)return'<p class="muted">Odhady podle rolí zatím nejsou vyplněny.</p>';const o=T(e);return`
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
          ${e.map(t=>`
            <tr>
              <td>${d(t.nazev_role)}</td>
              <td>${t.pocet_lidi}</td>
              <td>${t.cas_hodin_na_osobu.toLocaleString("cs-CZ")} hod</td>
              <td>${(t.pocet_lidi*t.cas_hodin_na_osobu).toLocaleString("cs-CZ")} hod</td>
              <td>${t.naklady_kc_na_osobu.toLocaleString("cs-CZ")} Kč</td>
              <td>${(t.pocet_lidi*t.naklady_kc_na_osobu).toLocaleString("cs-CZ")} Kč</td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>
    <p><strong>Celkem podle rolí:</strong> ${o.cas_hodiny.toLocaleString("cs-CZ")} hod | ${o.naklady_kc.toLocaleString("cs-CZ")} Kč</p>
    ${a?`<p><strong>Další:</strong> ${d(a)}</p>`:""}
    ${n?`<p><strong>Poznámky:</strong> ${d(n)}</p>`:""}`}function ca(e,a,n){var t,i;const o=e.querySelector(`#${a}-role-rows`);(t=e.querySelector(`#${a}-add-role`))==null||t.addEventListener("click",()=>{o==null||o.insertAdjacentHTML("beforeend",za(a))}),o==null||o.addEventListener("click",r=>{if(!(r.target instanceof Element))return;const u=r.target.closest("[data-remove-role]");if(!u)return;const l=u.closest("[data-odhady-role-row]");if(l){if(o.querySelectorAll("[data-odhady-role-row]").length===1){const z=l.querySelectorAll("input");z[0].value="",z[1].value="1",z[2].value="0",z[3].value="0";return}l.remove()}}),(i=e.querySelector(`#${a}-approve`))==null||i.addEventListener("click",()=>{var u,l;if(!o){n();return}const r=Array.from(o.querySelectorAll("[data-odhady-role-row]")).map(z=>{var c;return{nazev_role:((c=z.querySelector("[data-role-name]"))==null?void 0:c.value)||"",pocet_lidi:J(z,"[data-role-count]"),cas_hodin_na_osobu:J(z,"[data-role-hours]"),naklady_kc_na_osobu:J(z,"[data-role-cost]")}});n({odhady_roli:r,odhad_dalsi:((u=e.querySelector(`#${a}-dalsi`))==null?void 0:u.value)||"",odhad_poznamky:((l=e.querySelector(`#${a}-poznamky`))==null?void 0:l.value)||""})})}function pa(e){return`
    <div class="inline-form" data-rework-note-row>
      <input type="text" data-rework-note aria-label="Připomínka k předělávání zadání" placeholder="${d(e)}" />
      <button type="button" class="btn btn-outline btn-sm" data-remove-rework-note>Odebrat</button>
    </div>`}function ka(e,a,n,o){return`
    <div id="${e}-rework-note-rows">
      ${pa(o)}
    </div>
    <button type="button" class="btn btn-outline btn-sm" id="${e}-add-rework-note">
      Přidat další připomínku
    </button>
    <button type="button" class="btn btn-primary btn-sm" id="${a}">${d(n)}</button>`}function va(e,a,n,o){var i,r;const t=e.querySelector(`#${a}-rework-note-rows`);(i=e.querySelector(`#${a}-add-rework-note`))==null||i.addEventListener("click",()=>{t==null||t.insertAdjacentHTML("beforeend",pa("Další připomínka..."))}),t==null||t.addEventListener("click",u=>{if(!(u.target instanceof Element))return;const l=u.target.closest("[data-remove-rework-note]");if(!l)return;const z=l.closest("[data-rework-note-row]");if(z){if(t.querySelectorAll("[data-rework-note-row]").length===1){const c=z.querySelector("[data-rework-note]");c&&(c.value="");return}z.remove()}}),(r=e.querySelector(`#${n}`))==null||r.addEventListener("click",()=>{const u=Array.from((t==null?void 0:t.querySelectorAll("[data-rework-note]"))||[]).map(l=>l.value.trim()).filter(Boolean);o(u)})}function ya(e=[],a=[]){if(e.length===0&&a.length===0)return"";const n=new Map;for(const o of a){const t=n.get(o.kolo)||[];t.push(o.text),n.set(o.kolo,t)}return`
    <div class="sub-box">
      ${e.length?`<strong>Připomínky zákazníka:</strong>
             <ol class="clean-list">
               ${e.map((o,t)=>`<li><strong>Odmítnutí #${t+1}:</strong> ${d(o)}</li>`).join("")}
             </ol>`:""}
      ${n.size?`<strong>Připomínky k předělávání:</strong>
             ${Array.from(n.entries()).map(([o,t])=>`
                   <p><strong>Kolo úprav #${o}</strong></p>
                   <ul class="clean-list">
                     ${t.map(i=>`<li>${d(i)}</li>`).join("")}
                   </ul>`).join("")}`:""}
    </div>`}function Pa(e){const{zakazky:a,zakaznici:n,uzivatele:o,notifikace:t}=e,i=t.length>0?`
      <div class="card card-warning">
        <h3>Systémová upozornění a hlášení pro manažera (${t.length})</h3>
        <ul class="clean-list">
          ${t.slice(0,5).map(c=>`<li><strong>${$(c.datum)}:</strong> ${d(c.text)}</li>`).join("")}
        </ul>
      </div>`:"",r=a.map(c=>{const _=n.find(Z=>Z.id_zakaznika===c.id_zakaznika);return`
        <tr>
          <td><strong>${d(c.id_zakazky)}</strong></td>
          <td>${d(c.nazev)}</td>
          <td>${d((_==null?void 0:_.nazev_spolecnosti)||c.id_zakaznika)}</td>
          <td>${R(c.stav)}</td>
          <td>${c.pocet_kol_uprav} / 3 odmítnutí</td>
          <td>${$(c.termin_pozorovani)}</td>
          <td>
            <button type="button" class="btn btn-primary btn-sm" data-open-zakazka="${d(c.id_zakazky)}">
              Řídit zakázku
            </button>
          </td>
        </tr>`}).join(""),u=o.filter(c=>c.role==="VYVOJAR").map(c=>`<option value="${d(c.id_uzivatele)}">${d(c.jmeno)}</option>`).join(""),l=o.filter(c=>c.role==="POZOROVATEL").map(c=>`<option value="${d(c.id_uzivatele)}">${d(c.jmeno)}</option>`).join(""),z=n.map(c=>`<option value="${d(c.id_zakaznika)}">${d(c.nazev_spolecnosti)} (${d(c.kontaktni_osoba)})</option>`).join("");return`
    <div class="page-header">
      <div>
        <h1>Přehled všech zakázek (Manažer projektu)</h1>
        <p class="muted">Kompletní správa životního cyklu sběru požadavků od mandátu po schválení.</p>
      </div>
    </div>

    ${i}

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
            ${r}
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
          <select id="nz-zakaznik">${z}</select>
        </div>
        <div class="form-group">
          <label for="nz-vyvojar">Odpovědný vývojář *</label>
          <select id="nz-vyvojar">${u}</select>
        </div>
        <div class="form-group">
          <label for="nz-pozorovatel">Členové pozorovacího týmu *</label>
          <select id="nz-pozorovatel" multiple size="3">${l}</select>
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
  `}function Sa(e){var X,aa,ea,oa;const{zakazka:a,zakaznik:n,vyvojar:o,pozorovatele:t,pozadavky:i,schuzky:r,zaznamy_schuzek:u,zaznamy_pozorovani:l,notifikace:z}=e,c=w.map(v=>`<span class="step-chip ${v===a.stav?"step-active":""}">${d(v)}</span>`).join(" → "),_=r.filter(v=>v.stav==="plánovaná"),Z=r.filter(v=>v.stav==="provedená"),y=((X=a.souhlasy_akci)==null?void 0:X.ODHADY)||[],b=!!((aa=a.odhady_roli)!=null&&aa.length),p=r.find(v=>v.typ_schuzky==="UVODNI_ZAKAZNIK"),f=r.find(v=>v.typ_schuzky==="ZASTUPCI_ODDELENI"),j=r.find(v=>v.typ_schuzky==="FINALNI_ZAKAZNIK"),E=(p==null?void 0:p.stav)==="provedená"&&(f==null?void 0:f.stav)==="provedená",k=w.indexOf(a.stav),C=[{nazev:"UC-01/02 – Úvodní schůzka se zákazníkem",stav:(p==null?void 0:p.stav)==="provedená",detail:p?`${p.stav==="provedená"?"Provedena":"Sjednána, čeká na provedení"} – ${$(p.termin)}`:"Ještě nebyla sjednána"},{nazev:"UC-03 – Schůzka se zástupci oddělení",stav:a.schuzka_oddeleni_dokoncena,detail:f?`${f.stav==="provedená"?"Provedena":"Sjednána, čeká na provedení"} – ${$(f.termin)}`:"Ještě nebyla sjednána"},{nazev:"UC-04 – Příprava na on-site pozorování",stav:a.priprava_pozorovani_dokoncena,detail:a.priprava_pozorovani_dokoncena?"Odsouhlaseno pozorovacím týmem":"Čeká na odsouhlasení pozorovacím týmem"},{nazev:"UC-05 – On-site pozorování a zkompletování požadavků",stav:a.pozorovani_dokonceno,detail:a.pozorovani_dokonceno?"Pozorování dokončeno":"Čeká na provedení a zkompletování"},{nazev:"UC-06 – Společné posouzení úplnosti a proveditelnosti",stav:k>=w.indexOf("Kompletní po úpravě"),detail:k>=w.indexOf("Kompletní po úpravě")?"Dokončeno manažerem i vývojářem":"Čeká na společné posouzení"},{nazev:"UC-07 – Společná schůzka se zákazníkem po zkompletování",stav:(j==null?void 0:j.stav)==="provedená",detail:j?`Provedena – ${$(j.termin)}`:"Ještě nebyla provedena"},{nazev:"UC-08 až UC-09 – Ladění zadání a odsouhlasení odhadů",stav:k>=w.indexOf("Čeká na odeslání"),detail:k>=w.indexOf("Čeká na odeslání")?"Dokončeno":"Čeká na společné ladění a odhady"},{nazev:"REQ-F-15 až UC-11 – Odeslání zadání a schválení zákazníkem",stav:a.stav==="Schválená",detail:a.stav==="Schválená"?"Schváleno":"Čeká na odeslání a zákaznické schválení"}].map(v=>`
    <li>
      <span class="badge ${v.stav?"badge-success":"badge-warning"}">${v.stav?"Dokončeno ✓":"Povinný krok"}</span>
      <strong>${d(v.nazev)}</strong>
      <span class="muted"> – ${d(v.detail)}</span>
    </li>
  `).join(""),L=`
    <div class="card">
      <h3>1. Schůzky a paralelní větve procesu (UC-01 až UC-03)</h3>
      <div class="parallel-box">
        <div>
          <strong>Větev A – Schůzka se zástupci oddělení (UC-03):</strong>
          ${a.schuzka_oddeleni_dokoncena?'<span class="badge badge-success">Dokončeno ✓</span>':'<span class="badge badge-warning">Čeká na odsouhlasení pozorovacího týmu</span>'}
        </div>
        <div>
          <strong>Větev B – Příprava na on-site pozorování:</strong>
          ${a.priprava_pozorovani_dokoncena?'<span class="badge badge-success">Dokončeno ✓</span>':'<span class="badge badge-warning">Čeká na odsouhlasení pozorovacím týmem</span>'}
        </div>
      </div>

      ${_.length>0?`
        <h4>Plánované schůzky k provedení:</h4>
        ${_.map(v=>{const P=v.typ_schuzky==="UVODNI_ZAKAZNIK"?a.stav==="Nová":v.typ_schuzky==="ZASTUPCI_ODDELENI"?(p==null?void 0:p.stav)==="provedená":v.typ_schuzky==="OSTATNI"?E:!0;return`
          <div class="sub-box">
            <div><strong>${d(v.nazev)}</strong> (${$(v.termin)}) – ${d(v.popis)}</div>
            <div class="inline-form">
              <input type="datetime-local" id="termin-${d(v.id_schuzky)}" value="${d(v.termin.slice(0,16))}" />
              <button type="button" class="btn btn-xs" data-zmenit-termin-schuzky="${d(v.id_schuzky)}">Změnit datum a čas</button>
              <input type="text" id="zapis-${d(v.id_schuzky)}" placeholder="Zápis z průběhu schůzky (povinné)..." />
              <button type="button" class="btn btn-sm btn-primary" data-provest-schuzku="${d(v.id_schuzky)}" ${P?"":"disabled"}>
                Zaznamenat provedení schůzky
              </button>
            </div>
          </div>`}).join("")}`:""}

      <h4>Sjednat novou schůzku (REQ-F-02 / UC-01)</h4>
      <form id="form-sjednat-schuzku" class="inline-form">
        <select id="sch-typ">
          <option value="UVODNI_ZAKAZNIK" ${p||a.stav!=="Nová"?"disabled":""}>Úvodní schůzka se zákazníkem (UC-02)${p?" – už sjednána":a.stav!=="Nová"?" – krok už nelze sjednat":""}</option>
          <option value="ZASTUPCI_ODDELENI" ${f||(p==null?void 0:p.stav)!=="provedená"?"disabled":""}>Schůzka se zástupci oddělení (UC-03)${f?" – už sjednána":(p==null?void 0:p.stav)!=="provedená"?" – nejdříve úvodní schůzka":""}</option>
          <option value="OSTATNI" ${E?"":"disabled"}>Doplňující schůzka${E?"":" – nejdříve úvodní schůzka a schůzka se zástupci"}</option>
        </select>
        <input type="text" id="sch-nazev" placeholder="Název schůzky..." required />
        <input type="datetime-local" id="sch-termin" value="2026-12-08T10:00" required />
        <button type="submit" class="btn btn-secondary btn-sm">+ Sjednat schůzku</button>
      </form>

      ${Z.length>0?`
        <h4>Zápisy z provedených schůzek (${Z.length}):</h4>
        <ul class="clean-list">
          ${Z.map(v=>{const P=u.find(fa=>fa.id_schuzky===v.id_schuzky);return`<li><strong>${d(v.nazev)}</strong>${P?` (${$(P.datum_schuzky)})`:""}: ${d((P==null?void 0:P.popis_prubehu)||"Bez zápisu")}</li>`}).join("")}
        </ul>`:""}
    </div>
  `,U=`
    <div class="card">
      <h3>2. On-site pozorování a prodloužení termínu (REQ-F-06 až REQ-F-08)</h3>
      <p>
        <strong>Pozorovací tým:</strong> ${t.map(v=>d(v.jmeno)).join(", ")||"Nepřiřazeno"} |
        <strong>Termín pozorování:</strong> ${$(a.termin_pozorovani)} |
        <strong>Stav:</strong> ${a.pozorovani_dokonceno?'<span class="badge badge-success">Dokončeno ✓</span>':'<span class="badge badge-warning">Probíhá</span>'}
      </p>

      ${a.upozorneni_3dny_odeslano&&!a.pozorovani_dokonceno?'<div class="alert alert-error">Upozornění (REQ-F-21): Do termínu pozorování zbývají nejvýše 3 dny a pozorování ještě není dokončeno!</div>':""}

      ${z.length>0?`<div class="sub-box">
          <strong>Upozornění a hlášení k této zakázce:</strong>
          <ul class="clean-list">
            ${z.map(v=>`<li><strong>${$(v.datum)}:</strong> ${d(v.text)}</li>`).join("")}
          </ul>
        </div>`:""}

      ${!a.pozorovani_dokonceno&&a.stav==="V realizaci"?`
        <form id="form-prodlouzeni" class="inline-form">
          <input type="datetime-local" id="prod-termin" value="2026-12-16T16:00" required />
          <input type="text" id="prod-duvod" placeholder="Důvod žádosti o prodloužení času..." required />
          <button type="submit" class="btn btn-warning btn-sm">Požádat zákazníka o prodloužení (REQ-F-06)</button>
        </form>`:""}

      <h4>Záznamy z pozorování (${l.length}):</h4>
      <ul class="clean-list">
        ${l.length>0?l.map(v=>`<li><strong>${$(v.datum_porizeni)}:</strong> ${d(v.popis_zjisteni)}</li>`).join(""):'<li class="muted">Zatím nebyly vloženy žádné záznamy z pozorování.</li>'}
      </ul>
    </div>
  `,N=a.poznamky_proveditelnosti||[],D=((ea=a.souhlasy_akci)==null?void 0:ea.PROVEDTELNOST)||[],q=N.filter(v=>v.autor_role==="MANAZER").length,_a=N.filter(v=>v.autor_role==="VYVOJAR").length,ba=`
    <div class="card">
      <h3>3. Společná práce s vývojářem a komunikace se zákazníkem (UC-05 až UC-10)</h3>
      <p class="muted">
        Odpovědný vývojář: <strong>${d((o==null?void 0:o.jmeno)||"Nepřiřazen")}</strong> |
        Počet odmítnutí zadání: <strong>${a.pocet_kol_uprav} / 3</strong> |
        Odhad pracnosti: <strong>${a.casovy_odhad_hodiny} hod</strong>
      </p>

      ${a.zjistene_problemy?`<div class="sub-box"><strong>Zjištěné problémy / připomínky:</strong> ${d(a.zjistene_problemy).replace(/\r?\n/g,"<br>")}</div>`:""}

      ${ya(a.pripominky_zadani||[],a.historie_poznamek_uprav||[])}

      <div class="workflow-actions">
        ${a.stav==="V realizaci"&&a.pocet_kol_uprav>0?`
          <div class="sub-box action-required">
            <span class="action-exclamation" aria-label="Vyžaduje akci">!</span>
            <strong>Krok UC-10: Zhodnocení rozsahu dodatečných úprav</strong>
            ${ka("manazer","btn-uc10","Odsouhlasit hodnocení úprav (UC-10)","Zhodnocení dopadu připomínek zákazníka...")}
          </div>`:""}

        ${a.stav==="V realizaci"&&a.pozorovani_dokoncena?`<button type="button" class="btn btn-primary" id="btn-uc05">
                Společně zkompletovat požadavky (UC-05)
              </button>`:""}

        ${a.stav==="Zkompletována s možnými nedostatky"?`
          <div class="sub-box">
            <strong>Krok UC-06: Společné posouzení úplnosti a proveditelnosti</strong>
            <ul class="clean-list">
              ${N.length?N.map(v=>`<li><strong>${v.autor_role==="MANAZER"?"Manažer":"Vývojář"}:</strong> ${d(v.text)}</li>`).join(""):'<li class="muted">Zatím nebyly vloženy žádné poznámky.</li>'}
            </ul>
            <p class="muted">Poznámky: manažer ${q}/5, vývojář ${_a}/5.</p>
            ${D.includes("MANAZER")?'<p class="muted">Manažer již posouzení odsouhlasil.</p>':`<div class="inline-form">
                <input type="text" id="inp-proveditelnost-note" placeholder="Přidat poznámku k proveditelnosti..." />
                <button type="button" class="btn btn-outline btn-sm" id="btn-uc06-add-note">Přidat poznámku</button>
              </div>
              <button type="button" class="btn btn-primary" id="btn-uc06-approve">Potvrdit úplnost a proveditelnost (UC-06)</button>`}
            ${D.includes("VYVOJAR")?'<p class="muted">Vývojář již posouzení odsouhlasil.</p>':'<p class="muted">Čeká se na souhlas vývojáře.</p>'}
          </div>`:""}

        ${a.stav==="Kompletní po úpravě"&&!j?`
          <div class="sub-box">
            <strong>Krok UC-07: Společná schůzka se zákazníkem po zkompletování</strong>
            <div class="inline-form">
              <input type="datetime-local" id="termin-uc07" required />
              <input type="text" id="inp-zapis-uc07" placeholder="Zápis ze společné schůzky se zákazníkem..." />
              <button type="button" class="btn btn-primary" id="btn-uc07">Zaznamenat společnou schůzku (UC-07)</button>
            </div>
          </div>`:""}

        ${a.stav==="Ve finální verzi ladění"?`
          <div class="sub-box">
            <strong>Krok UC-08: Společné doladění zadání a požadavků</strong>
            <textarea id="inp-specifikace" rows="3">${d(a.specifikace_zadani)}</textarea>
            <button type="button" class="btn btn-primary" id="btn-uc08" style="margin-top:0.5rem;">
              Dokončit ladění a předat k odhadům vývojáři (UC-08)
            </button>
          </div>`:""}

        ${a.stav==="Čeká na vypracování odhadů"?`
          <div class="sub-box">
            <p>Odhady podle rolí musí odsouhlasit manažer i vývojář (UC-09).</p>
            ${b?K(a.odhady_roli||[],a.odhad_dalsi,a.odhad_poznamky):ua("man-odhady",a.odhady_roli,a.odhad_dalsi,a.odhad_poznamky)}
            ${y.includes("MANAZER")?'<p class="muted">Manažer již odhady odsouhlasil.</p>':`<button type="button" class="btn btn-primary btn-sm" id="man-odhady-approve">
                    Odsouhlasit odhady manažerem
                  </button>`}
            ${y.includes("VYVOJAR")?'<p class="muted">Vývojář již odhady odsouhlasil.</p>':'<p class="muted">Čeká se na souhlas vývojáře.</p>'}
          </div>`:""}

        ${a.stav!=="Čeká na vypracování odhadů"&&((oa=a.odhady_roli)!=null&&oa.length)?`<div class="sub-box">
                <strong>Finální souhrn odhadů:</strong>
                ${K(a.odhady_roli,a.odhad_dalsi,a.odhad_poznamky)}
              </div>`:""}

        ${a.stav==="Čeká na odeslání"?`<button type="button" class="btn btn-primary" id="btn-odeslat-zadani">
                Odeslat finální zadání zákazníkovi e-mailem (REQ-F-15)
              </button>`:""}

        ${a.stav==="Čeká na schválení"?`
          <div class="sub-box">
            <p>Zadání bylo odesláno zákazníkovi (${d((n==null?void 0:n.email)||"")}). Čeká se na jeho reakci (nebo automatické schválení po 48 h).</p>
            <button type="button" class="btn btn-warning btn-sm" id="btn-upominka">
              Odeslat upomínku zákazníkovi (REQ-F-20)
            </button>
          </div>`:""}
      </div>

      <h4>Specifikované požadavky (${i.length})</h4>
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
            ${i.length>0?i.map(v=>`
                <tr>
                  <td>${d(v.nazev)}</td>
                  <td>${v.je_funkcni?"Funkční":"Nefunkční"}</td>
                  <td>${v.priorita}</td>
                  <td>${v.odhad_casu} hod</td>
                  <td>${v.odhad_nakladu.toLocaleString("cs-CZ")} Kč</td>
                </tr>`).join(""):'<tr><td colspan="5" class="muted">Zatím nejsou zadány žádné požadavky.</td></tr>'}
          </tbody>
        </table>
      </div>
    </div>
  `;return`
    <div class="page-header">
      <div>
        <button type="button" class="btn btn-outline btn-sm" data-nav="/prehled">← Zpět na přehled</button>
        <h1 style="margin-top:0.5rem;">${d(a.id_zakazky)}: ${d(a.nazev)}</h1>
        <p class="muted">Zákazník: <strong>${d((n==null?void 0:n.nazev_spolecnosti)||"")}</strong> (${d((n==null?void 0:n.email)||"")})</p>
      </div>
      <div>${R(a.stav)}</div>
    </div>

    <div class="card stepper-card">
      <div class="stepper">${c}</div>
    </div>

    <div class="card">
      <h3>Povinné kroky procesu</h3>
      <ul class="clean-list">
        ${C}
      </ul>
    </div>

    ${L}
    ${U}
    ${ba}
  `}function Na(e,a){var t,i,r,u,l,z,c,_,Z;e.querySelectorAll("[data-open-zakazka]").forEach(y=>{y.addEventListener("click",()=>{const b=y.dataset.openZakazka;m.dispatch({type:"NAVIGOVAT",payload:{cesta:`/zakazka/${b}`}})})});const n=e.querySelector("#form-nova-zakazka");n==null||n.addEventListener("submit",y=>{var C,L,U,N,D;y.preventDefault();const b=(((C=e.querySelector("#nz-nazev"))==null?void 0:C.value)||"").trim(),p=((L=e.querySelector("#nz-zakaznik"))==null?void 0:L.value)||"",f=((U=e.querySelector("#nz-vyvojar"))==null?void 0:U.value)||"",j=e.querySelector("#nz-pozorovatel"),E=j?Array.from(j.selectedOptions).map(q=>q.value):[],k=((N=e.querySelector("#nz-termin"))==null?void 0:N.value)||"",V=((D=e.querySelector("#nz-popis"))==null?void 0:D.value)||"";m.dispatch({type:"VYTVORIT_ZAKAZKU",payload:{nazev:b,id_zakaznika:p,id_vyvojare:f,id_pozorovatele:E,termin_pozorovani:new Date(k).toISOString(),popis_mandatu:V}})});const o=e.querySelector("#form-novy-zakaznik");o==null||o.addEventListener("submit",y=>{var j,E,k;y.preventDefault();const b=((j=e.querySelector("#nz-spolecnost, #z-nazev"))==null?void 0:j.value)||"",p=((E=e.querySelector("#nz-osoba, #z-kontakt"))==null?void 0:E.value)||"",f=((k=e.querySelector("#nz-email, #z-email"))==null?void 0:k.value)||"";m.dispatch({type:"VYTVORIT_ZAKAZNIKA",payload:{nazev_spolecnosti:b,kontaktni_osoba:p,email:f}})}),a&&(e.querySelectorAll("[data-zmenit-termin-schuzky]").forEach(y=>{y.addEventListener("click",()=>{var f;const b=y.dataset.zmenitTerminSchuzky,p=((f=e.querySelector(`#termin-${b}`))==null?void 0:f.value)||"";m.dispatch({type:"ZMEDIT_DATUM_SCHUZKY",payload:{id_zakazky:a,id_schuzky:b,termin:new Date(p).toISOString()}})})}),(t=e.querySelector("#form-sjednat-schuzku"))==null||t.addEventListener("submit",y=>{var j,E,k;y.preventDefault();const b=(j=e.querySelector("#sch-typ"))==null?void 0:j.value,p=((E=e.querySelector("#sch-nazev"))==null?void 0:E.value)||"",f=((k=e.querySelector("#sch-termin"))==null?void 0:k.value)||"";m.dispatch({type:"SJEDNAT_SCHUZKU",payload:{id_zakazky:a,nazev:p,popis:"Sjednáno manažerem projektu",termin:new Date(f).toISOString(),typ_schuzky:b}})}),e.querySelectorAll("[data-provest-schuzku]").forEach(y=>{y.addEventListener("click",()=>{var f;const b=y.dataset.provestSchuzku,p=((f=e.querySelector(`#zapis-${b}`))==null?void 0:f.value)||"";m.dispatch({type:"PROVEST_SCHUZKU",payload:{id_zakazky:a,id_schuzky:b,zapis:p}})})}),(i=e.querySelector("#form-prodlouzeni"))==null||i.addEventListener("submit",y=>{var f,j;y.preventDefault();const b=((f=e.querySelector("#prod-termin"))==null?void 0:f.value)||"",p=((j=e.querySelector("#prod-duvod"))==null?void 0:j.value)||"";m.dispatch({type:"POZADAT_O_PRODLOUZENI_POZOROVANI",payload:{id_zakazky:a,novy_termin:new Date(b).toISOString(),duvod:p}})}),va(e,"manazer","btn-uc10",y=>{m.dispatch({type:"SCHVALIT_AKCI",payload:{id_zakazky:a,akce:"PREDELANI_ZADANI",data:{hodnoceni:y.join(`
`)}}})}),(r=e.querySelector("#btn-uc05"))==null||r.addEventListener("click",()=>{m.dispatch({type:"SCHVALIT_AKCI",payload:{id_zakazky:a,akce:"ZKOMPLETOVANI"}})}),(u=e.querySelector("#btn-uc06-add-note"))==null||u.addEventListener("click",()=>{var b;const y=((b=e.querySelector("#inp-proveditelnost-note"))==null?void 0:b.value)||"";m.dispatch({type:"PRIDAT_POZNAMKU_PROVEDTELNOSTI",payload:{id_zakazky:a,text:y}})}),(l=e.querySelector("#btn-uc06-approve"))==null||l.addEventListener("click",()=>{m.dispatch({type:"SCHVALIT_AKCI",payload:{id_zakazky:a,akce:"PROVEDTELNOST"}})}),(z=e.querySelector("#btn-uc07"))==null||z.addEventListener("click",()=>{var p,f;const y=((p=e.querySelector("#inp-zapis-uc07"))==null?void 0:p.value)||"",b=((f=e.querySelector("#termin-uc07"))==null?void 0:f.value)||"";if(!b){window.alert("Datum a čas společné schůzky jsou povinné.");return}m.dispatch({type:"SCHVALIT_AKCI",payload:{id_zakazky:a,akce:"SPOLECNA_SCHUZKA",data:{zapis:y,datum_schuzky:new Date(b).toISOString()}}})}),(c=e.querySelector("#btn-uc08"))==null||c.addEventListener("click",()=>{var b;const y=((b=e.querySelector("#inp-specifikace"))==null?void 0:b.value)||"";m.dispatch({type:"SCHVALIT_AKCI",payload:{id_zakazky:a,akce:"LADENI_ZADANI",data:{specifikace_zadani:y}}})}),ca(e,"man-odhady",y=>{m.dispatch({type:"SCHVALIT_AKCI",payload:{id_zakazky:a,akce:"ODHADY",data:y?{odhad_dalsi:y.odhad_dalsi,odhad_poznamky:y.odhad_poznamky}:void 0,odhady_roli:y==null?void 0:y.odhady_roli}})}),(_=e.querySelector("#btn-odeslat-zadani"))==null||_.addEventListener("click",()=>{m.dispatch({type:"ODESLAT_ZADANI_ZAKAZNIKOVI",payload:{id_zakazky:a}})}),(Z=e.querySelector("#btn-upominka"))==null||Z.addEventListener("click",()=>{m.dispatch({type:"ODESLAT_UPOMINKU",payload:{id_zakazky:a}})}))}function Ra(e){const a=e.map(n=>`
        <tr>
          <td><strong>${d(n.id_zakaznika)}</strong></td>
          <td>${d(n.nazev_spolecnosti)}</td>
          <td>${d(n.kontaktni_osoba)}</td>
          <td>${d(n.email)}</td>
        </tr>`).join("");return`
    <div class="page-header">
      <div>
        <h1>Správa zákazníků</h1>
        <p class="muted">Evidence odběratelů dostupných při založení zakázky.</p>
      </div>
    </div>

    <div class="card">
      <h2>Přehled zákazníků (${e.length})</h2>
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
          <tbody>${a}</tbody>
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
  `}function Va(e){const{zakazky:a,zakaznici:n}=e;return`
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
            ${a.length>0?a.map(o=>{const t=n.find(i=>i.id_zakaznika===o.id_zakaznika);return`
                  <tr>
                    <td><strong>${d(o.id_zakazky)}</strong></td>
                    <td>${d(o.nazev)}</td>
                    <td>${d((t==null?void 0:t.nazev_spolecnosti)||"")}</td>
                    <td>${R(o.stav)}</td>
                    <td>${$(o.termin_pozorovani)}</td>
                    <td>${o.pozorovani_dokonceno?'<span class="badge badge-success">Dokončeno ✓</span>':'<span class="badge badge-warning">Probíhá</span>'}</td>
                    <td>
                      <button type="button" class="btn btn-primary btn-sm" data-open-zakazka="${d(o.id_zakazky)}">
                        Zapsat pozorování
                      </button>
                    </td>
                  </tr>`}).join(""):'<tr><td colspan="7" class="muted">Nejste přiřazeni k žádnému pozorovacímu týmu.</td></tr>'}
          </tbody>
        </table>
      </div>
    </div>
  `}function wa(e){const{zakazka:a,zakaznik:n,zaznamy_pozorovani:o}=e,t=a.schuzka_oddeleni_dokoncena&&a.priprava_pozorovani_dokoncena,i=a.stav==="V realizaci"&&!a.pozorovani_dokonceno;return`
    <div class="page-header">
      <div>
        <button type="button" class="btn btn-outline btn-sm" data-nav="/prehled">← Zpět na přehled</button>
        <h1 style="margin-top:0.5rem;">On-site pozorování: ${d(a.nazev)} (${d(a.id_zakazky)})</h1>
        <p class="muted">Zákazník: <strong>${d((n==null?void 0:n.nazev_spolecnosti)||"")}</strong> | Termín dokončení: <strong>${$(a.termin_pozorovani)}</strong></p>
      </div>
      <div>${R(a.stav)}</div>
    </div>

    <div class="card">
      <h3>Termín on-site pozorování</h3>
      <div class="inline-form">
        <input type="datetime-local" id="obs-novy-termin" value="${d(a.termin_pozorovani.slice(0,16))}" ${i?"required":"disabled"} />
        <button type="button" class="btn btn-secondary btn-sm" id="btn-obs-zmenit-termin" ${i?"":"disabled"}>
          Změnit termín pozorování
        </button>
      </div>
      ${i?'<p class="muted" style="margin-top:0.5rem;">Člen pozorovacího týmu může upravit plánovaný termín pozorování.</p>':a.pozorovani_dokonceno?'<p class="muted" style="margin-top:0.5rem;">Termín nelze měnit po dokončení pozorování.</p>':'<p class="muted" style="margin-top:0.5rem;">Termín lze měnit pouze ve stavu zakázky „V realizaci“.</p>'}
    </div>

    <div class="card">
      <h3>Vstupní podmínky pozorování (UC-04)</h3>
      <div class="parallel-box">
        <div>
          Schůzka se zástupci oddělení (UC-03):
          ${a.schuzka_oddeleni_dokoncena?'<span class="badge badge-success">Dokončeno ✓</span>':'<span class="badge badge-danger">Čeká na manažera</span>'}
        </div>
        <div>
          Příprava na on-site pozorování:
          ${a.priprava_pozorovani_dokoncena?'<span class="badge badge-success">Dokončeno ✓</span>':a.stav==="V realizaci"?`<span class="badge badge-warning">Nedokončeno</span>
                 <button type="button" class="btn btn-sm btn-secondary" id="btn-obs-priprava">Odsouhlasit přípravu</button>`:`<span class="badge badge-warning">Čeká na úvodní schůzku manažera se zákazníkem</span>
                 <button type="button" class="btn btn-sm btn-secondary" disabled>Odsouhlasit přípravu</button>`}
        </div>
      </div>
    </div>

    <div class="two-col">
      <div class="card">
        <h3>Nový záznam z pozorování (REQ-F-05)</h3>
        ${Da(t,a.pozorovani_dokonceno,a.stav)?"":`
          <form id="form-zaznam-pozorovani">
            <div class="form-group">
              <label for="obs-popis">Popis zjištěných procesů, potřeb a požadavků z praxe *</label>
              <textarea id="obs-popis" rows="4" required placeholder="Popište pozorovaný proces u zákazníka..."></textarea>
            </div>
            <button type="submit" class="btn btn-primary" style="margin-top:0.75rem;">
              + Uložit záznam z pozorování
            </button>
          </form>`}

        <hr style="margin: 1.5rem 0; border: 0; border-top: 1px solid #e2e8f0;" />

        <h3>Řízení průběhu pozorování</h3>
        ${!a.pozorovani_dokonceno&&a.stav==="V realizaci"?`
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
          </button>`:'<p class="badge badge-success">Pozorování bylo uzavřeno a předáno ke kompletaci.</p>'}
      </div>

      <div class="card">
        <h3>Evidované záznamy z pozorování (${o.length})</h3>
        <ul class="clean-list">
          ${o.length>0?o.map(r=>`<li><strong>${$(r.datum_porizeni)}:</strong><br/>${d(r.popis_zjisteni)}</li>`).join(""):'<li class="muted">Zatím nebyly zaznamenány žádné poznatky.</li>'}
        </ul>
      </div>
    </div>
  `}function Da(e,a,n){return a||n!=="V realizaci"?'<div class="alert alert-success">Pozorování je již dokončeno nebo zakázka postoupila do další fáze.</div>':e?"":'<div class="alert alert-error">Vstupní podmínka UC-04: Před zahájením pozorování musí být dokončena schůzka se zástupci oddělení i příprava na pozorování.</div>'}function Ia(e,a){var n,o,t,i,r;e.querySelectorAll("[data-open-zakazka]").forEach(u=>{u.addEventListener("click",()=>{const l=u.dataset.openZakazka;m.dispatch({type:"NAVIGOVAT",payload:{cesta:`/zakazka/${l}`}})})}),a&&((n=e.querySelector("#btn-obs-priprava"))==null||n.addEventListener("click",()=>{m.dispatch({type:"DOKONCIT_PRIPRAVU_POZOROVANI",payload:{id_zakazky:a}})}),(o=e.querySelector("#form-zaznam-pozorovani"))==null||o.addEventListener("submit",u=>{var z;u.preventDefault();const l=((z=e.querySelector("#obs-popis"))==null?void 0:z.value)||"";m.dispatch({type:"PRIDAT_ZAZNAM_POZOROVANI",payload:{id_zakazky:a,popis_zjisteni:l}})}),(t=e.querySelector("#btn-upozornit-manazera"))==null||t.addEventListener("click",()=>{var l;const u=((l=e.querySelector("#obs-skluz-zprava"))==null?void 0:l.value)||"";m.dispatch({type:"UPOZORNIT_MANAZERA_NA_SKLUZ",payload:{id_zakazky:a,zprava:u}})}),(i=e.querySelector("#btn-dokoncit-pozorovani"))==null||i.addEventListener("click",()=>{m.dispatch({type:"DOKONCIT_POZOROVANI",payload:{id_zakazky:a}})}),(r=e.querySelector("#btn-obs-zmenit-termin"))==null||r.addEventListener("click",()=>{var z;const u=((z=e.querySelector("#obs-novy-termin"))==null?void 0:z.value)||"";if(!u)return;const l=new Date(u);Number.isNaN(l.getTime())||m.dispatch({type:"ZMENIT_TERMIN_POZOROVANI",payload:{id_zakazky:a,novy_termin:l.toISOString()}})}))}function Ta(e){const{uzivatele:a,zakaznici:n}=A.ziskejUctyProPrihlaseni(),o=a.map(i=>`
      <div class="login-card">
        <div class="login-card-header">
          ${G(i.role)}
        </div>
        <h3>${d(i.jmeno)}</h3>
        <p class="muted">
          ${i.role==="MANAZER"?"Plný přístup ke všem zakázkám, zakládání z mandátu, schůzky, komunikace se zákazníkem.":i.role==="VYVOJAR"?"Společná schůzka se zákazníkem po zkompletování (UC-07), společné ladění zadání s manažerem a tvorba časových odhadů.":"Evidence zjištění z on-site pozorování u zákazníka a hlášení průběhu manažerovi."}
        </p>
        <button
          type="button"
          class="btn btn-primary btn-block"
          data-login-id="${d(i.id_uzivatele)}"
          data-login-jmeno="${d(i.jmeno)}"
          data-login-role="${i.role}"
        >
          Přihlásit se v této záložce
        </button>
      </div>`).join(""),t=n.map(i=>`
      <div class="login-card">
        <div class="login-card-header">
          ${G("ZAKAZNIK")}
        </div>
        <h3>${d(i.kontaktni_osoba)}</h3>
        <p class="muted">
          Společnost: <strong>${d(i.nazev_spolecnosti)}</strong><br/>
          E-mail: ${d(i.email)}<br/>
          Simulace e-mailové schránky a klientského schvalování zadání.
        </p>
        <button
          type="button"
          class="btn btn-primary btn-block"
          data-login-id="${d(i.id_zakaznika)}"
          data-login-jmeno="${d(i.kontaktni_osoba)} (${d(i.nazev_spolecnosti)})"
          data-login-role="ZAKAZNIK"
        >
          Otevřít portál zákazníka
        </button>
      </div>`).join("");return`
    <div class="login-wrapper">
      <div class="login-hero">
        <h1>Prototyp: Sběr a analýza požadavků (TO-BE)</h1>
        <p>
          Otevřete tuto aplikaci ve <strong>více záložkách prohlížeče současně</strong> a v každé se přihlaste pod jinou rolí.
          Relace (<code>sessionStorage</code>) je pro každou záložku izolovaná, zatímco databáze (<code>localStorage</code>) se po každém úkonu automaticky synchronizuje.
        </p>
      </div>

      ${e?`<div class="alert ${e.typ==="error"?"alert-error":"alert-success"}">${d(e.text)}</div>`:""}

      <h2>Interní role společnosti</h2>
      <div class="login-grid">
        ${o}
      </div>

      <h2 style="margin-top: 2rem;">Externí zákazníci (simulace e-mailu a schvalování)</h2>
      <div class="login-grid">
        ${t}
      </div>
    </div>
  `}function Ka(e){e.querySelectorAll("[data-login-id]").forEach(a=>{a.addEventListener("click",()=>{const n=a.dataset.loginId,o=a.dataset.loginJmeno,t=a.dataset.loginRole;m.dispatch({type:"PRIHLASIT",payload:{id_subjektu:n,jmeno:o,role:t}})})})}function Ca(){return`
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
  `}function La(e){const{zakazky:a,zakaznici:n}=e;return`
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
            ${a.length>0?a.map(o=>{const t=n.find(i=>i.id_zakaznika===o.id_zakaznika);return`
                  <tr>
                    <td><strong>${d(o.id_zakazky)}</strong></td>
                    <td>${d(o.nazev)}</td>
                    <td>${d((t==null?void 0:t.nazev_spolecnosti)||"")}</td>
                    <td>${R(o.stav)}</td>
                    <td>${o.casovy_odhad_hodiny} hod</td>
                    <td>
                      <button type="button" class="btn btn-primary btn-sm" data-open-zakazka="${d(o.id_zakazky)}">
                        Otevřít zadání a odhady
                      </button>
                    </td>
                  </tr>`}).join(""):'<tr><td colspan="6" class="muted">Nemáte přiřazeny žádné zakázky.</td></tr>'}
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
  `}function Ua(e){var p,f,j,E;const{zakazka:a,zakaznik:n,pozadavky:o,lzeUpravitPozadavky:t,zaznamy_pozorovani:i,zaznamy_schuzek:r}=e,u=o.reduce((k,V)=>k+V.odhad_casu,0),l=o.reduce((k,V)=>k+V.odhad_nakladu,0),z=((p=a.souhlasy_akci)==null?void 0:p.ODHADY)||[],c=!!((f=a.odhady_roli)!=null&&f.length),_=a.poznamky_proveditelnosti||[],Z=((j=a.souhlasy_akci)==null?void 0:j.PROVEDTELNOST)||[],y=_.filter(k=>k.autor_role==="MANAZER").length,b=_.filter(k=>k.autor_role==="VYVOJAR").length;return`
    <div class="page-header">
      <div>
        <button type="button" class="btn btn-outline btn-sm" data-nav="/prehled">← Zpět na přehled</button>
        <h1 style="margin-top:0.5rem;">${d(a.id_zakazky)}: ${d(a.nazev)}</h1>
        <p class="muted">Zákazník: ${d((n==null?void 0:n.nazev_spolecnosti)||"")}</p>
      </div>
      <div>${R(a.stav)}</div>
    </div>

    <div class="two-col">
      <div class="card">
        <h3>Podklady z pozorování a schůzek (Read-only)</h3>
        <p><strong>Aktuální specifikace zadání:</strong><br/>${d(a.specifikace_zadani)}</p>
        ${a.zjistene_problemy?`<div class="sub-box"><strong>Zjištěné problémy / připomínky:</strong> ${d(a.zjistene_problemy).replace(/\r?\n/g,"<br>")}</div>`:""}
        ${ya(a.pripominky_zadani||[],a.historie_poznamek_uprav||[])}

        <h4>Záznamy z on-site pozorování (${i.length})</h4>
        <ul class="clean-list">
          ${i.length>0?i.map(k=>`<li><strong>${$(k.datum_porizeni)}:</strong> ${d(k.popis_zjisteni)}</li>`).join(""):'<li class="muted">Žádné záznamy z pozorování.</li>'}
        </ul>

        <h4>Zápisy ze schůzek (${r.length})</h4>
        <ul class="clean-list">
          ${r.length>0?r.map(k=>`<li><strong>${$(k.datum_schuzky)}:</strong> ${d(k.popis_prubehu)}</li>`).join(""):'<li class="muted">Žádné zápisy ze schůzek.</li>'}
        </ul>
      </div>

      <div class="card">
        <h3>Společné kroky s manažerem &amp; Odhady (UC-05 až UC-10)</h3>

        ${a.stav==="V realizaci"&&a.pocet_kol_uprav>0?`
          <div class="sub-box">
            <strong>UC-10: Zhodnocení rozsahu dodatečných úprav</strong>
            ${ka("vyvojar","btn-dev-uc10","Odsouhlasit hodnocení úprav (UC-10)","Technický dopad úprav...")}
          </div>`:""}

        ${a.stav==="V realizaci"&&a.pozorovani_dokonceno?'<button type="button" class="btn btn-primary" id="btn-dev-uc05">Společně zkompletovat požadavky (UC-05)</button>':""}

        ${a.stav==="Zkompletována s možnými nedostatky"?`
          <div class="sub-box">
            <strong>UC-06: Posouzení úplnosti a proveditelnosti</strong>
            <ul class="clean-list">
              ${_.length?_.map(k=>`<li><strong>${k.autor_role==="MANAZER"?"Manažer":"Vývojář"}:</strong> ${d(k.text)}</li>`).join(""):'<li class="muted">Zatím nebyly vloženy žádné poznámky.</li>'}
            </ul>
            <p class="muted">Poznámky: manažer ${y}/5, vývojář ${b}/5.</p>
            ${Z.includes("VYVOJAR")?'<p class="muted">Vývojář již posouzení odsouhlasil.</p>':`<div class="inline-form">
                <input type="text" id="dev-proveditelnost-note" placeholder="Přidat technickou poznámku..." />
                <button type="button" class="btn btn-outline btn-sm" id="btn-dev-uc06-add-note">Přidat poznámku</button>
              </div>
              <button type="button" class="btn btn-primary btn-sm" id="btn-dev-uc06-approve">Potvrdit (UC-06)</button>`}
            ${Z.includes("MANAZER")?'<p class="muted">Manažer již posouzení odsouhlasil.</p>':'<p class="muted">Čeká se na souhlas manažera.</p>'}
          </div>`:""}

        ${a.stav==="Kompletní po úpravě"?`
          <div class="sub-box">
            <strong>UC-07: Společná schůzka se zákazníkem po zkompletování</strong>
            <input type="datetime-local" id="termin-dev-uc07" required />
            <input type="text" id="dev-zapis-uc07" placeholder="Zápis ze společné schůzky..." />
            <button type="button" class="btn btn-primary btn-sm" id="btn-dev-uc07" style="margin-top:0.5rem;">
              Zaznamenat společnou schůzku
            </button>
          </div>`:""}

        ${a.stav==="Ve finální verzi ladění"?`
          <div class="sub-box">
            <strong>UC-08: Společné doladění zadání</strong>
            <textarea id="dev-specifikace" rows="3">${d(a.specifikace_zadani)}</textarea>
            <button type="button" class="btn btn-primary btn-sm" id="btn-dev-uc08" style="margin-top:0.5rem;">
              Dokončit ladění a otevřít odhady (UC-08)
            </button>
          </div>`:""}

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
              ${o.length>0?o.map(k=>`
                  <tr>
                    <td>${d(k.nazev)}</td>
                    <td>${k.je_funkcni?"Funkční":"Nefunkční"}</td>
                    <td>${k.priorita}</td>
                    <td>${k.odhad_casu} h</td>
                    <td>${k.odhad_nakladu.toLocaleString("cs-CZ")} Kč</td>
                    <td>
                      ${t?`<button type="button" class="btn btn-outline btn-sm" data-edit-poz="${d(k.id_pozadavku)}">Upravit</button>
                      <button type="button" class="btn-xs btn-xs-danger" data-del-poz="${d(k.id_pozadavku)}">✕</button>`:""}
                    </td>
                  </tr>
                  ${t?`
                  <tr data-edit-row="${d(k.id_pozadavku)}" hidden>
                    <td colspan="6">
                      <form data-edit-form="${d(k.id_pozadavku)}" class="form-grid">
                        <div class="form-group">
                          <label for="edit-nazev-${d(k.id_pozadavku)}">Název požadavku</label>
                          <input id="edit-nazev-${d(k.id_pozadavku)}" name="nazev" value="${d(k.nazev)}" required />
                        </div>
                        <div class="form-group">
                          <label for="edit-funkcnost-${d(k.id_pozadavku)}">Funkčnost požadavku</label>
                          <select id="edit-funkcnost-${d(k.id_pozadavku)}" name="je_funkcni">
                            <option value="true" ${k.je_funkcni?"selected":""}>Funkční (F)</option>
                            <option value="false" ${k.je_funkcni?"":"selected"}>Nefunkční (NF)</option>
                          </select>
                        </div>
                        <div class="form-group">
                          <label for="edit-priorita-${d(k.id_pozadavku)}">Priorita</label>
                          <select id="edit-priorita-${d(k.id_pozadavku)}" name="priorita">
                            <option value="M" ${k.priorita==="M"?"selected":""}>M (Must have)</option>
                            <option value="S" ${k.priorita==="S"?"selected":""}>S (Should have)</option>
                            <option value="C" ${k.priorita==="C"?"selected":""}>C (Could have)</option>
                          </select>
                        </div>
                        <div class="form-group">
                          <label for="edit-cas-${d(k.id_pozadavku)}">Odhadovaný čas (hodiny)</label>
                          <input id="edit-cas-${d(k.id_pozadavku)}" type="number" name="odhad_casu" min="0" value="${k.odhad_casu}" required />
                        </div>
                        <div class="form-group">
                          <label for="edit-naklady-${d(k.id_pozadavku)}">Odhad nákladů (Kč)</label>
                          <input id="edit-naklady-${d(k.id_pozadavku)}" type="number" name="odhad_nakladu" min="0" step="1" value="${k.odhad_nakladu}" required />
                        </div>
                        <div>
                          <button type="submit" class="btn btn-primary btn-sm">Uložit změny</button>
                          <button type="button" class="btn btn-outline btn-sm" data-cancel-edit-poz>Zrušit</button>
                        </div>
                      </form>
                    </td>
                  </tr>`:""}`).join(""):'<tr><td colspan="6" class="muted">Zatím nebyly přidány žádné požadavky.</td></tr>'}
            </tbody>
          </table>
        </div>

        ${t?`<form id="form-novy-pozadavek" class="sub-box" style="margin-top:1rem;">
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
        </form>`:'<p class="muted">Po odeslání finálního zadání zákazníkovi již požadavky nelze upravovat.</p>'}

        <div class="sub-box" style="margin-top:1rem;">
          <p>
            <strong>Odhady jednotlivých požadavků (interní):</strong> ${u} hod | ${l.toLocaleString("cs-CZ")} Kč
          </p>
          ${a.stav==="Čeká na vypracování odhadů"?`
            <strong>Odhady podle rolí</strong>
            ${c?K(a.odhady_roli||[],a.odhad_dalsi,a.odhad_poznamky):ua("dev-odhady",a.odhady_roli,a.odhad_dalsi,a.odhad_poznamky)}
            ${z.includes("VYVOJAR")?'<p class="muted">Vývojář již odhady odsouhlasil.</p>':`<button type="button" class="btn btn-primary" id="dev-odhady-approve">
                    Odsouhlasit odhady a odeslat ke společnému schválení (UC-09)
                  </button>`}
            ${z.includes("MANAZER")?'<p class="muted">Manažer již odhady odsouhlasil.</p>':'<p class="muted">Čeká se na souhlas manažera.</p>'}`:(E=a.odhady_roli)!=null&&E.length?`<strong>Finální souhrn odhadů podle rolí:</strong>
                  ${K(a.odhady_roli,a.odhad_dalsi,a.odhad_poznamky)}`:'<p class="muted">Odhady podle rolí zatím nejsou vyplněny.</p>'}
        </div>
      </div>
    </div>
  `}function Ma(e,a){var n,o,t,i,r,u;e.querySelectorAll("[data-open-zakazka]").forEach(l=>{l.addEventListener("click",()=>{const z=l.dataset.openZakazka;m.dispatch({type:"NAVIGOVAT",payload:{cesta:`/zakazka/${z}`}})})}),a&&(va(e,"vyvojar","btn-dev-uc10",l=>{m.dispatch({type:"SCHVALIT_AKCI",payload:{id_zakazky:a,akce:"PREDELANI_ZADANI",data:{hodnoceni:l.join(`
`)}}})}),(n=e.querySelector("#btn-dev-uc05"))==null||n.addEventListener("click",()=>{m.dispatch({type:"SCHVALIT_AKCI",payload:{id_zakazky:a,akce:"ZKOMPLETOVANI"}})}),(o=e.querySelector("#btn-dev-uc06-add-note"))==null||o.addEventListener("click",()=>{var z;const l=((z=e.querySelector("#dev-proveditelnost-note"))==null?void 0:z.value)||"";m.dispatch({type:"PRIDAT_POZNAMKU_PROVEDTELNOSTI",payload:{id_zakazky:a,text:l}})}),(t=e.querySelector("#btn-dev-uc06-approve"))==null||t.addEventListener("click",()=>{m.dispatch({type:"SCHVALIT_AKCI",payload:{id_zakazky:a,akce:"PROVEDTELNOST"}})}),(i=e.querySelector("#btn-dev-uc08"))==null||i.addEventListener("click",()=>{var z;const l=((z=e.querySelector("#dev-specifikace"))==null?void 0:z.value)||"";m.dispatch({type:"SCHVALIT_AKCI",payload:{id_zakazky:a,akce:"LADENI_ZADANI",data:{specifikace_zadani:l}}})}),(r=e.querySelector("#btn-dev-uc07"))==null||r.addEventListener("click",()=>{var c,_;const l=((c=e.querySelector("#dev-zapis-uc07"))==null?void 0:c.value)||"",z=((_=e.querySelector("#termin-dev-uc07"))==null?void 0:_.value)||"";if(!z){window.alert("Datum a čas společné schůzky jsou povinné.");return}m.dispatch({type:"SCHVALIT_AKCI",payload:{id_zakazky:a,akce:"SPOLECNA_SCHUZKA",data:{zapis:l,datum_schuzky:new Date(z).toISOString()}}})}),(u=e.querySelector("#form-novy-pozadavek"))==null||u.addEventListener("submit",l=>{var b,p,f,j,E;l.preventDefault();const z=((b=e.querySelector("#poz-nazev"))==null?void 0:b.value)||"",c=((p=e.querySelector("#poz-typ"))==null?void 0:p.value)==="true",_=((f=e.querySelector("#poz-priorita"))==null?void 0:f.value)||"M",Z=Number(((j=e.querySelector("#poz-cas"))==null?void 0:j.value)||"0"),y=Number(((E=e.querySelector("#poz-naklady"))==null?void 0:E.value)||"0");m.dispatch({type:"PRIDAT_POZADAVEK",payload:{id_zakazky:a,nazev:z,priorita:_,je_funkcni:c,odhad_casu:Z,odhad_nakladu:y}})}),e.querySelectorAll("[data-edit-poz]").forEach(l=>{l.addEventListener("click",()=>{const z=l.closest("tr"),c=z==null?void 0:z.nextElementSibling;z instanceof HTMLTableRowElement&&c instanceof HTMLTableRowElement&&(z.hidden=!0,c.hidden=!1)})}),e.querySelectorAll("[data-cancel-edit-poz]").forEach(l=>{l.addEventListener("click",()=>{const z=l.closest("tr"),c=z==null?void 0:z.previousElementSibling;z instanceof HTMLTableRowElement&&c instanceof HTMLTableRowElement&&(z.hidden=!0,c.hidden=!1)})}),e.querySelectorAll("[data-edit-form]").forEach(l=>{l.addEventListener("submit",z=>{var p,f,j,E,k;z.preventDefault();const c=((p=l.querySelector('[name="nazev"]'))==null?void 0:p.value)||"",_=((f=l.querySelector('[name="je_funkcni"]'))==null?void 0:f.value)==="true",Z=((j=l.querySelector('[name="priorita"]'))==null?void 0:j.value)||"M",y=Number(((E=l.querySelector('[name="odhad_casu"]'))==null?void 0:E.value)||"0"),b=Number(((k=l.querySelector('[name="odhad_nakladu"]'))==null?void 0:k.value)||"0");m.dispatch({type:"UPRAVIT_POZADAVEK",payload:{id_zakazky:a,id_pozadavku:l.dataset.editForm,nazev:c,priorita:Z,je_funkcni:_,odhad_casu:y,odhad_nakladu:b}})})}),e.querySelectorAll("[data-del-poz]").forEach(l=>{l.addEventListener("click",()=>{const z=l.dataset.delPoz;m.dispatch({type:"SMAZAT_POZADAVEK",payload:{id_zakazky:a,id_pozadavku:z}})})}),ca(e,"dev-odhady",l=>{m.dispatch({type:"SCHVALIT_AKCI",payload:{id_zakazky:a,akce:"ODHADY",data:l?{odhad_dalsi:l.odhad_dalsi,odhad_poznamky:l.odhad_poznamky}:void 0,odhady_roli:l==null?void 0:l.odhady_roli}})}))}const qa={Nová:"Zakázka je založená; probíhají úvodní schůzky.","V realizaci":"Probíhá pozorování a tvorba nebo úprava zadání, včetně případných kol úprav.","Zkompletována s možnými nedostatky":"Požadavky jsou zkompletovány; následuje společné posouzení úplnosti a proveditelnosti.","Kompletní po úpravě":"Bylo dokončeno společné posouzení úplnosti a proveditelnosti.","Ve finální verzi ladění":"Zakázka čeká na společné doladění zadání a požadavků.","Čeká na vypracování odhadů":"Vývojář může začít odhadovat časovou náročnost požadavků.","Čeká na odeslání":"Zadání je hotové a čeká na odeslání zákazníkovi.","Čeká na schválení":"Zadání je hotové a odeslané zákazníkovi.",Schválená:"Konečný stav – zákazník zadání odsouhlasil nebo uplynuly 2 dny bez reakce.","Ukončená (nesplněno)":"Konečný stav – vyčerpán limit 2 kol úprav bez schválení."};function ha(e){return`
    ${R(e)}
    <div class="muted">${d(qa[e])}</div>
  `}function W(e){let a="";const n=e.typ==="UPOMINKA";return!e.vyrizeno&&e.typ==="PRODLOUZENI_POZOROVANI"&&(a=`
      <div class="email-actions">
        <button
          type="button"
          class="btn btn-primary btn-sm"
          data-prodlouzeni-schvalit="${d(e.id_zakazky)}"
          data-email-id="${d(e.id_emailu)}"
          data-novy-termin="${d(e.navrhovany_termin||"")}"
        >
          ✓ Souhlasím s prodloužením termínu (REQ-F-07)
        </button>
        <button
          type="button"
          class="btn btn-danger btn-sm"
          data-prodlouzeni-zamitnout="${d(e.id_zakazky)}"
          data-email-id="${d(e.id_emailu)}"
        >
          ✕ Zamítnout prodloužení (REQ-F-22)
        </button>
      </div>`),!e.vyrizeno&&e.typ==="FINALNI_ZADANI"&&(a=`
      <div class="email-actions">
        <button
          type="button"
          class="btn btn-primary"
          data-zadani-schvalit="${d(e.id_zakazky)}"
          data-email-id="${d(e.id_emailu)}"
        >
          ✓ Schválit finální zadání (REQ-F-23)
        </button>
        <div class="inline-form" style="margin-top:0.75rem;">
          <input type="text" id="pripominky-${d(e.id_emailu)}" placeholder="Připomínky k doplnění zadání..." />
          <button
            type="button"
            class="btn btn-warning btn-sm"
            data-zadani-vratit="${d(e.id_zakazky)}"
            data-email-id="${d(e.id_emailu)}"
          >
            ↩ Vrátit zadání k úpravě (REQ-F-13)
          </button>
        </div>
      </div>`),`
    <div class="email-card ${e.vyrizeno?"":"email-unread"}${n?" email-reminder":""}">
      <div class="email-header">
        <div>
          ${n?'<span class="reminder-exclamation" aria-label="Upomínka">!</span>':""}
          ${e.vyrizeno?"":'<span class="badge badge-warning">VYŽADUJE REAKCI</span>'}
          <strong>${d(e.predmet)}</strong>
        </div>
        <span class="muted">${$(e.datum_odeslani)}</span>
      </div>
      <div class="muted" style="font-size:0.85rem; margin-bottom:0.5rem;">
        Komu: ${d(e.komu_email)} | Zakázka: ${d(e.id_zakazky)}
      </div>
      <pre class="email-body">${d(e.obsah)}</pre>
      ${a}
      ${n?`<div class="email-upominka" style="margin-top:0.5rem; color:red; font-weight:bold;">
              ! Pozor, jedná se o upomínku k zakázce ${d(e.id_zakazky)}.
            </div>`:""}
    </div>
  `}function xa(e){const{zakazky:a,emaily:n}=e;return`
    <div class="page-header">
      <div>
        <h1>Klientský portál &amp; Simulace e-mailové schránky</h1>
        <p class="muted">Omezený pohled zákazníka – přehled vlastních zakázek, doručených dokumentů a schvalování.</p>
      </div>
      <button type="button" class="btn btn-secondary" data-nav="/emaily">
        E-mailová schránka (${n.filter(t=>!t.vyrizeno).length} nevyřízených)
      </button>
    </div>

    <div class="card">
      <h3>Vaše zakázky (${a.length})</h3>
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
            ${a.map(t=>`
              <tr>
                <td><strong>${d(t.id_zakazky)}</strong></td>
                <td>${d(t.nazev)}</td>
                <td>${ha(t.stav)}</td>
                <td>${t.pocet_kol_uprav} / 3</td>
                <td>${t.casovy_odhad_hodiny>0?`${t.casovy_odhad_hodiny} hod`:"Zpracovává se"}</td>
                <td>
                  <button type="button" class="btn btn-primary btn-sm" data-open-zakazka="${d(t.id_zakazky)}">
                    Detail zakázky
                  </button>
                </td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <h3>Doručené e-maily ze systému (${n.length})</h3>
      ${n.length>0?n.map(t=>W(t)).join(""):'<p class="muted">Zatím nebyly doručeny žádné e-maily.</p>'}
    </div>
  `}function Fa(e,a){const{emaily:n}=e;return`
    <div class="page-header">
      <div>
        <h1>${a?"Simulovaná e-mailová schránka zákazníka":"Historie odeslaných systémových e-mailů"}</h1>
        <p class="muted">Jednosměrné rozhraní pro automatické doručování zadání, upomínek a notifikací.</p>
      </div>
      <button type="button" class="btn btn-outline btn-sm" data-nav="/prehled">← Zpět na přehled</button>
    </div>

    <div class="card">
      ${n.length>0?n.map(o=>W(o)).join(""):'<p class="muted">Žádné e-maily k zobrazení.</p>'}
    </div>
  `}function Ha(e){const{zakazka:a,pozadavky:n,emaily:o}=e,t=g.jeKonecnyStav(a.stav),i=a.odhady_roli||[],r=T(i);return`
    <div class="page-header">
      <div>
        <button type="button" class="btn btn-outline btn-sm" data-nav="/prehled">← Zpět na přehled</button>
        <h1 style="margin-top:0.5rem;">${d(a.nazev)} (${d(a.id_zakazky)})</h1>
      </div>
      <div>
        <span class="muted">Aktuální fáze zakázky:</span><br />
        ${ha(a.stav)}
      </div>
    </div>

    <div class="card">
      <h3>Souhrn zadání pro zákazníka</h3>
      <p><strong>Specifikace zadání:</strong><br/>${d(a.specifikace_zadani)}</p>
      <p>
        <strong>${i.length?"Celkový časový odhad podle rolí:":"Celkový časový odhad:"}</strong> ${a.casovy_odhad_hodiny>0?`${a.casovy_odhad_hodiny} hod`:"Zatím nestanoven"} |
        <strong>Odhad nákladů podle rolí:</strong> ${i.length?`${r.naklady_kc.toLocaleString("cs-CZ")} Kč`:"Zatím nestanoven"} |
        <strong>Odmítnutí zadání:</strong> ${a.pocet_kol_uprav} / 3
      </p>
      ${i.length?K(i,a.odhad_dalsi,a.odhad_poznamky):`<p><strong>Odhad zdrojů:</strong> ${d(a.odhad_zdroju||"Zatím nestanoven")}</p>`}

      <h4>Specifikované požadavky (${n.length})</h4>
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
            ${n.length>0?n.map(u=>`
                <tr>
                  <td>${d(u.nazev)}</td>
                  <td>${u.je_funkcni?"Funkční":"Nefunkční"}</td>
                  <td>${u.priorita}</td>
                  <td>${u.odhad_casu} hod</td>
                </tr>`).join(""):'<tr><td colspan="4" class="muted">Požadavky jsou právě zpracovávány.</td></tr>'}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <h3>E-mailová komunikace k zakázce</h3>
      ${o.map(u=>W(u)).join("")}
    </div>

    ${t?"":`
      <div class="card card-danger">
        <h3>Zrušení sběru požadavků (REQ-F-17)</h3>
        <p class="muted">Máte právo kdykoliv během rozpracování zrušit sběr požadavků. Systém Vám automaticky předá dosavadní výsledky e-mailem.</p>
        <div class="inline-form">
          <input type="text" id="inp-duvod-zruseni" placeholder="Důvod zrušení sběru požadavků..." />
          <button type="button" class="btn btn-danger btn-sm" id="btn-zrusit-sber">
            Požádat o zrušení sběru požadavků
          </button>
        </div>
      </div>`}
  `}function Ya(e,a){var n;e.querySelectorAll("[data-open-zakazka]").forEach(o=>{o.addEventListener("click",()=>{const t=o.dataset.openZakazka;m.dispatch({type:"NAVIGOVAT",payload:{cesta:`/zakazka/${t}`}})})}),e.querySelectorAll("[data-prodlouzeni-schvalit]").forEach(o=>{o.addEventListener("click",()=>{m.dispatch({type:"ROZHODNOUT_O_PRODLOUZENI",payload:{id_zakazky:o.dataset.prodlouzeniSchvalit,id_emailu:o.dataset.emailId,schvaleno:!0,novy_termin:o.dataset.novyTermin}})})}),e.querySelectorAll("[data-prodlouzeni-zamitnout]").forEach(o=>{o.addEventListener("click",()=>{m.dispatch({type:"ROZHODNOUT_O_PRODLOUZENI",payload:{id_zakazky:o.dataset.prodlouzeniZamitnout,id_emailu:o.dataset.emailId,schvaleno:!1}})})}),e.querySelectorAll("[data-zadani-schvalit]").forEach(o=>{o.addEventListener("click",()=>{m.dispatch({type:"REAKCE_ZAKAZNIKA_ZADANI",payload:{id_zakazky:o.dataset.zadaniSchvalit,id_emailu:o.dataset.emailId,schvaleno:!0}})})}),e.querySelectorAll("[data-zadani-vratit]").forEach(o=>{o.addEventListener("click",()=>{var r;const t=o.dataset.emailId,i=((r=e.querySelector(`#pripominky-${t}`))==null?void 0:r.value)||"";m.dispatch({type:"REAKCE_ZAKAZNIKA_ZADANI",payload:{id_zakazky:o.dataset.zadaniVratit,id_emailu:t,schvaleno:!1,pripominky:i}})})}),a&&((n=e.querySelector("#btn-zrusit-sber"))==null||n.addEventListener("click",()=>{var t;const o=((t=e.querySelector("#inp-duvod-zruseni"))==null?void 0:t.value)||"";m.dispatch({type:"ZRUSIT_SBER_ZAKAZNIKEM",payload:{id_zakazky:a,duvod:o}})}))}const O=document.getElementById("app");function ma(e){const{relace:a,cesta:n,zprava:o}=e;if(document.title=a?la(a.role):"Sběr a analýza požadavků - Prototyp TO-BE",!a||n==="/prihlaseni"){a||(document.title="Přihlášení | Sběr požadavků"),O.innerHTML=Ta(o),Ka(O);return}document.title=a.role==="MANAZER"?"Manažer projektu | Sběr požadavků":a.role==="VYVOJAR"?"Vývojář | Sběr požadavků":a.role==="POZOROVATEL"?"Pozorovací tým | Sběr požadavků":"Zákazník | Sběr požadavků";const t=I.rozparsujCestu(n);let i="",r;try{const u=A.ziskejPrehledProRoli(a);if(t.stranka==="to-be")A.overPristupKToBeModelu(a),i=Ca();else if(t.stranka==="emaily"){if(a.role!=="ZAKAZNIK"&&a.role!=="MANAZER")throw new Error("Přístup odepřen (RBAC): Vaše role nemá přístup k e-mailové komunikaci se zákazníkem.");i=Fa(u,a.role==="ZAKAZNIK")}else if(t.stranka==="zakazka"&&t.paramId){r=t.paramId;const l=A.ziskejDetailZakazky(a,t.paramId);a.role==="MANAZER"?i=Sa(l):a.role==="VYVOJAR"?i=Ua(l):a.role==="POZOROVATEL"?i=wa(l):i=Ha(l)}else if(t.stranka==="zakaznici"){if(a.role!=="MANAZER")throw new Error("Přístup odepřen (RBAC): Správu zákazníků smí používat pouze manažer projektu.");i=Ra(u.zakaznici)}else a.role==="MANAZER"?i=Pa(u):a.role==="VYVOJAR"?i=La(u):a.role==="POZOROVATEL"?i=Va(u):i=xa(u);O.innerHTML=sa({relace:a,virtualniCas:u.virtualni_cas,aktivniCesta:n,zprava:o,obsahHtml:i})}catch(u){const l=u instanceof Error?u.message:"Chyba oprávnění nebo neplatný požadavek.",z=A.ziskejPrehledProRoli(a);O.innerHTML=sa({relace:a,virtualniCas:z.virtualni_cas,aktivniCesta:n,zprava:{typ:"error",text:l},obsahHtml:`
        <div class="card">
          <h2>Přístup k zobrazení byl zablokován kontrolou oprávnění</h2>
          <p>${l}</p>
          <button type="button" class="btn btn-primary" data-nav="/prehled">Návrat na povolený přehled</button>
        </div>
      `})}Oa(O),a.role==="MANAZER"?Na(O,r):a.role==="VYVOJAR"?Ma(O,r):a.role==="POZOROVATEL"?Ia(O,r):a.role==="ZAKAZNIK"&&Ya(O,r)}m.prihlasSe(ma);ma(m.ziskejStav());
