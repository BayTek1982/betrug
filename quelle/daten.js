/* Betrugs-Alarm – alle Inhalte als Daten (Quelle für App, spätere Shorts und Stimme).
   Übungstexte: {1:Stelle} markiert die verdächtige Stelle Nr. 1, g[0] erklärt sie.
   Alle Firmen und Namen sind erfunden. Adressen enden auf .example (kann es nie geben).
   Telefonnummern stammen aus dem Bereich, den die Bundesnetzagentur für Film und Fernsehen reserviert hat. */
const Q={
 enkel:['Polizei: Enkeltrick','https://www.polizei-beratung.de/themen-und-tipps/betrug/enkeltrick/'],
 schock:['Polizei: Schockanrufe','https://www.polizei-beratung.de/themen-und-tipps/betrug/schockanrufe/'],
 num:['Bundesnetzagentur: Gefälschte Rufnummern','https://www.bundesnetzagentur.de/DE/Vportal/TK/Aerger/Faelle/Manipulation/start.html'],
 falschpol:['Verbraucherzentrale: Falsche Polizisten am Telefon','https://www.verbraucherzentrale.de/wissen/vertraege-reklamation/abzocke/vorsicht-falsche-polizisten-am-telefon-12273'],
 sms:['Verbraucherzentrale: Betrug per SMS','https://www.verbraucherzentrale.de/wissen/digitale-welt/mobilfunk-und-festnetz/neue-voicemaildrittanbietersperre-betrugsversuche-per-sms-und-mail-61763'],
 smish:['BSI: SMS-Phishing („Smishing“)','https://www.bsi.bund.de/DE/Service-Navi/Presse/Alle-Meldungen-News/Meldungen/Smishing_SMS-Phishing_141021.html'],
 phish:['Verbraucherzentrale: Phishing-Mails erkennen','https://www.verbraucherzentrale.de/wissen/digitale-welt/phishingradar/phishingmails-woran-sie-sie-erkennen-und-worauf-sie-achten-muessen-6073'],
 phishpol:['Polizei: Schutz vor Phishing','https://www.polizei-beratung.de/themen-und-tipps/sicher-handeln/onlinebetrug-maschen/phishing/'],
 phishcheck:['BSI und Polizei: Checkliste Phishing (PDF)','https://www.polizei-beratung.de/fileadmin/Dokumente/Phishing-Schutz-Checkliste-Ernstfall-BSI-ProPK.pdf'],
 shop:['Verbraucherzentrale: Fakeshops erkennen','https://www.verbraucherzentrale.de/wissen/digitale-welt/onlinehandel/abzocke-online-wie-erkenne-ich-fakeshops-im-internet-13166'],
 finder:['Verbraucherzentrale: Fakeshop-Finder','https://www.verbraucherzentrale.de/fakeshopfinder-71560'],
 kunden:['Polizei: Falscher Kundenservice','https://www.polizei-beratung.de/themen-und-tipps/sicher-handeln/onlinebetrug-maschen/fake-kundenservice-support-scams/'],
 mobil:['Polizei: Betrug beim mobilen Bezahlen','https://www.polizei-beratung.de/themen-und-tipps/sicher-handeln/onlinebetrug-maschen/betrug-beim-mobilen-bezahlen/'],
 love:['Verbraucherzentrale: Liebesbetrug','https://www.verbraucherzentrale.de/wissen/digitale-welt/onlinedienste/love-scamming-so-schuetzen-sie-sich-vor-liebesbetrug-93503'],
 scam:['Polizei: Scamming','https://www.polizei-beratung.de/themen-und-tipps/betrug/scamming/'],
 anlage:['Polizei: Anlagebetrug','https://www.polizei-beratung.de/themen-und-tipps/sicher-handeln/onlinebetrug-maschen/anlagebetrug-investment-scam/'],
 bafin:['BaFin: Betrügerische Handelsplattformen','https://www.bafin.de/DE/verbraucherinnen-verbraucher/themen-finanzprodukte/finanzbetrug-erkennen/anlagebetrug/betruegerische-handelsplattformen/betruegerische-handelsplattformen_node.html'],
 sperr:['Sperr-Notruf 116 116: Häufige Fragen','https://www.sperr-notruf.de/faq'],
 sperraus:['Sperr-Notruf aus dem Ausland','https://www.sperr-notruf.de/sperrvermittlung-aus-dem-ausland'],
 obcheck:['BSI und Polizei: Checkliste Onlinebanking (PDF)','https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/Publikationen/Broschueren/Wegweiser_Checklisten_Flyer/Checkliste_BSI_ProPK_Onlinebanking.pdf?__blob=publicationFile'],
 geld:['Verbraucherzentrale: Geld zurückholen','https://www.verbraucherzentrale.de/wissen/digitale-welt/onlinehandel/internetbetrug-so-koennen-sie-versuchen-ihr-geld-zurueckzuholen-33155'],
 last:['Verbraucherzentrale: Lastschrift zurückgeben','https://www.verbraucherzentrale.de/wissen/geld-versicherungen/sparen-und-anlegen/bezahlen-im-sepalastschriftverfahren-das-sollten-sie-darueber-wissen-16639'],
 tech:['Polizei: Falsche Software-Mitarbeiter','https://www.polizei-beratung.de/aktuelles/detailansicht/tech-support-scam-telefonbetrug-erkennen-und-vermeiden/'],
 wache:['Onlinewachen der Polizei','https://portal.onlinewache.polizei.de/de/'],
 ring:['WEISSER RING: Hilfe für Opfer','https://weisser-ring.de/weisser-ring/kontakt'],
 bsi:['BSI: Service-Center','https://www.bsi.bund.de/DE/Service-Navi/Kontakt/Service-Center/service-center_node.html']
};

/* ---- Zeichen-Bausteine für die Szenen (Zeichenfläche 400 × 280) ---- */
const Z={
 e:(x,y,s,c)=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" dominant-baseline="central">${c}</text>`,
 t:(x,y,s,a='start',f='--tx',w=600,z=17)=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="${w}" text-anchor="${a}" style="fill:var(${f})">${s}</text>`,
 r:(x,y,w,h,f='--card2',st='--line',rx=12,sw=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="fill:var(${f});stroke:var(${st});stroke-width:${sw}"/>`,
 rand:(x,y,w,h,c='--red')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" style="fill:color-mix(in srgb,var(${c}) 16%,transparent);stroke:var(${c});stroke-width:3"/>`,
 p:(x,y,s,c='--red')=>{const w=s.length*10.4+28;return `<rect x="${x-w/2}" y="${y-18}" width="${w}" height="36" rx="18" style="fill:var(${c})"/><text x="${x}" y="${y+6}" font-size="17" font-weight="800" text-anchor="middle" style="fill:var(--onp)">${s}</text>`;},
 b:(x,y,w,l,rechts)=>`<rect x="${x}" y="${y}" width="${w}" height="${l.length*23+20}" rx="14" style="fill:var(--card2);stroke:var(--mut);stroke-width:2"/><path d="${rechts?`M${x+w-46} ${y+l.length*23+19}l26 20-4-20z`:`M${x+46} ${y+l.length*23+19}l-26 20 4-20z`}" style="fill:var(--card2);stroke:var(--mut);stroke-width:2"/><rect x="${x+12}" y="${y+l.length*23+14}" width="${w-24}" height="5" style="fill:var(--card2)"/>`+l.map((s,i)=>Z.t(x+15,y+27+i*23,s)).join(''),
 a:(x1,y1,x2,y2,c='--red')=>{const w=Math.atan2(y2-y1,x2-x1),k=11,h=(o)=>`${x2-k*Math.cos(w+o)} ${y2-k*Math.sin(w+o)}`;return `<path d="M${x1} ${y1}L${x2} ${y2}M${h(.55)}L${x2} ${y2}L${h(-.55)}" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" style="stroke:var(${c})"/>`;},
 handy:(x,y,w,h)=>Z.r(x,y,w,h,'--card','--mut',22,4)+`<rect x="${x+w/2-22}" y="${y+9}" width="44" height="6" rx="3" style="fill:var(--line)"/>`,
 fenster:(x,y,w,h,s)=>Z.r(x,y,w,h,'--card','--mut',12,2)+`<path d="M${x} ${y+34}h${w}" style="stroke:var(--line);stroke-width:2"/>`+['--red','--gold','--green'].map((c,i)=>`<circle cx="${x+18+i*17}" cy="${y+17}" r="5" style="fill:var(${c})"/>`).join('')+Z.t(x+76,y+23,s,'start','--mut',600,16),
 gut:(a,b)=>Z.p(200,96,a,'--green')+Z.a(200,122,200,152,'--green')+Z.p(200,178,b,'--green')
};
/* Szene: [von Schritt, bis Schritt, Start 0–1, Zeichnung, Bewegung] */
const IMMER=9;

const MASCHEN=[
{id:'anruf',ac:'#22d3ee',ico:'📞',name:'Enkeltrick und Schockanruf',kurz:'„Oma, ich hatte einen Unfall!“',bild:2,
 steps:['Das Telefon klingelt. Eine Stimme sagt: „Rate mal, wer hier ist!“ Oder jemand weint nur. Einen Namen nennt die Person nicht.',
  'Dann kommt der Schock: Angeblich gab es einen schweren Unfall. Oft spricht nun ein falscher Polizist oder ein falscher Anwalt. Sie sollen Angst bekommen.',
  'Jetzt geht es um Geld: eine Kaution, Bargeld, Gold oder Schmuck. Alles soll ganz schnell gehen. Jemand will es bei Ihnen abholen.',
  'Die echte Polizei verlangt am Telefon niemals Geld. Und sie ruft nie mit der Nummer 110 an. Steht 110 im Display, ist die Nummer gefälscht.',
  'Legen Sie auf. Das ist nicht unhöflich. Rufen Sie dann Ihre Familie unter der Nummer an, die Sie schon lange kennen. Oder wählen Sie selbst die 110.'],
 szene:[
  [0,3,0,Z.e(58,176,62,'🙂')+Z.t(58,226,'Sie','middle')],[0,3,.05,Z.e(342,176,62,'🥸')+Z.t(342,226,'Anrufer','middle')],
  [0,1,.1,Z.e(200,176,50,'☎️'),'ring'],
  [0,0,.25,Z.b(150,40,236,['„Rate mal, wer','hier ist!“'],1)],[0,0,.6,Z.p(200,254,'Kein Name genannt')],
  [1,1,.05,Z.b(150,40,236,['„Ich hatte einen','schweren Unfall!“'],1)],[1,1,.3,Z.e(94,72,54,'🚑')],[1,1,.55,Z.p(200,254,'Schock und Angst')],
  [2,2,.05,Z.b(150,40,236,['„Wir brauchen','30.000 Euro. Jetzt!“'],1)],[2,2,.35,Z.e(120,176,44,'💶'),'weg:140'],[2,2,.6,Z.p(200,254,'Geld und Zeitdruck')],
  [3,3,.05,Z.r(118,44,164,96,'--card','--mut',18,3)+Z.t(200,76,'Anruf von','middle','--mut')+Z.t(200,116,'110','middle','--tx',800,34)],[3,3,.35,Z.rand(150,84,100,46)+Z.e(282,46,46,'❌')],[3,3,.55,Z.p(200,254,'Nummer ist gefälscht')],
  [4,IMMER,.05,Z.e(200,40,48,'🙂')],[4,IMMER,.15,Z.p(200,96,'1. Auflegen','--green')],[4,IMMER,.35,Z.a(200,122,200,152,'--green')+Z.p(200,178,'2. Familie selbst anrufen','--green')],[4,IMMER,.6,Z.p(200,232,'Oder 110 wählen','--blue')]],
 was:'Betrüger geben sich am Telefon als Familie, Polizei oder Anwalt aus. Sie wollen Bargeld, Gold oder Schmuck.',
 zeichen:['Die Person nennt ihren Namen nicht.','Es geht um Unfall, Gefängnis oder Einbrecher.','Sie sollen schnell Geld oder Schmuck übergeben.','Sie sollen mit niemandem darüber reden.'],
 tun:'Auflegen. Nicht die Rückruf-Taste drücken. Die bekannte Nummer der Familie selbst wählen. Nie Geld an Fremde geben.',
 tipp:'Machen Sie in der Familie ein geheimes Codewort aus. Wer es am Telefon nicht kennt, ist nicht echt.',
 q:['enkel','schock','num','falschpol']},

{id:'paket',ac:'#fb923c',ico:'📦',name:'Falsche Paket-SMS',kurz:'„Ihr Paket wartet. Hier klicken.“',bild:1,
 steps:['Auf dem Handy erscheint eine Nachricht: Ein Paket kann angeblich nicht geliefert werden. Es fehlt nur eine kleine Gebühr.',
  'In der Nachricht steht ein Link. Die Adresse gehört aber nicht zum Paketdienst. Sie führt auf eine gefälschte Seite.',
  'Dort sollen Sie Ihre Kartennummer eingeben. Es geht nicht um 1,99 Euro. Die Betrüger wollen Ihre Kartendaten.',
  'Manchmal sollen Sie auch eine App installieren. Das ist ein Schadprogramm. Es kann Ihr Handy ausspähen und heimlich SMS verschicken.',
  'Tippen Sie den Link nicht an. Löschen Sie die Nachricht. Erwarten Sie ein Paket? Dann öffnen Sie selbst die App oder Seite vom Paketdienst.'],
 szene:[
  [0,3,0,Z.handy(14,12,210,256)],
  [0,1,.15,Z.r(26,36,186,176)+Z.t(38,62,'Unbekannt','start','--mut')+Z.t(38,90,'Ihr Paket wartet.')+Z.t(38,114,'Es fehlen 1,99 €.')+Z.t(38,138,'Bitte zahlen:')],
  [0,1,.3,Z.t(38,172,'paket-zoll7','start','--blue',700)+Z.t(38,194,'.example','start','--blue',700)],
  [0,0,.45,Z.e(312,92,70,'📦')],[0,0,.65,Z.p(312,170,'Lockmittel')],
  [1,1,.1,Z.rand(31,152,176,52)],[1,1,.3,Z.a(262,178,216,178)],[1,1,.45,Z.p(312,140,'Falscher')+Z.p(312,178,'Link')],
  [2,2,.05,Z.t(30,58,'Gebühr zahlen')+Z.r(28,72,182,40,'--bg','--line',8)+Z.t(38,98,'Kartennummer','start','--mut')+Z.r(28,122,182,40,'--bg','--line',8)+Z.t(38,148,'Prüfziffer','start','--mut')],[2,2,.3,Z.e(120,212,48,'💳'),'weg:180'],[2,2,.45,Z.e(312,130,62,'🥸')],[2,2,.6,Z.p(312,60,'Datenklau')],
  [3,3,.05,Z.e(119,92,58,'📲')+Z.t(119,152,'App installieren?','middle')+Z.r(58,172,122,44,'--card2','--mut')+Z.t(119,200,'Ja','middle')],[3,3,.3,Z.a(262,194,190,194)],[3,3,.45,Z.e(312,104,58,'🦠')+Z.p(312,168,'Schädlich')],
  [4,IMMER,.05,Z.e(200,40,48,'📱')],[4,IMMER,.15,Z.p(200,96,'1. Link nicht antippen','--green')],[4,IMMER,.35,Z.a(200,122,200,152,'--green')+Z.p(200,178,'2. Selbst nachsehen','--green')],[4,IMMER,.6,Z.p(200,232,'Dann SMS löschen','--blue')]],
 was:'Eine falsche SMS lockt mit einem Paket. Hinter dem Link warten eine gefälschte Seite oder ein Schadprogramm.',
 zeichen:['Sie erwarten gar kein Paket.','Es wird eine kleine Gebühr verlangt.','Die Adresse im Link sieht fremd aus.','Sie sollen eine App installieren.'],
 tun:'Nicht antippen, nicht antworten, löschen. Die Sendung nur in der App oder auf der Seite des Paketdienstes prüfen.',
 tipp:'Fragen Sie sich zuerst: Habe ich überhaupt etwas bestellt? Zoll wird meist erst bei der Übergabe bezahlt, nicht per SMS-Link.',
 q:['sms','smish','phishpol']},

{id:'mail',ac:'#60a5fa',ico:'✉️',name:'Phishing-Mail',kurz:'„Ihr Konto wird gesperrt!“',bild:0,
 steps:['Sie bekommen eine E-Mail. Sie sieht aus wie von einer Bank oder einer Firma. Das nennt man Phishing. Man spricht es „Fisching“.',
  'Schauen Sie auf den Absender. Der Name passt vielleicht. Aber die Adresse dahinter ist fremd oder wirr.',
  'Die Mail macht Druck: „Nur noch 24 Stunden!“ oder „Ihr Konto wird gesperrt!“ So sollen Sie nicht in Ruhe nachdenken.',
  'Der Knopf führt auf eine gefälschte Seite. Wer dort sein Passwort eingibt, schenkt es den Betrügern.',
  'Klicken Sie nicht. Öffnen Sie die Seite der Bank immer selbst. Banken fragen nie per E-Mail nach Passwort, PIN oder TAN.'],
 szene:[
  [0,3,0,Z.fenster(14,12,372,204,'E-Mail')],
  [0,3,.12,Z.t(30,74,'Von: Ihre Bank')+Z.t(30,97,'info@konto-x81.example','start','--mut',600,16)],
  [0,3,.24,Z.t(30,134,'Noch 24 Stunden! Sonst sperren','start','--tx',700)+Z.t(30,156,'wir Ihr Konto.','start','--tx',700)],
  [0,3,.36,Z.r(30,170,168,36,'--blue','--blue',9)+Z.t(114,194,'Jetzt anmelden','middle','--onp',800)],
  [0,0,.6,Z.p(200,248,'Sieht echt aus','--gold')],
  [1,1,.1,Z.rand(22,80,216,26)],[1,1,.3,Z.a(292,93,248,93)],[1,1,.45,Z.p(200,248,'Fremde Adresse')],
  [2,2,.1,Z.rand(22,114,290,50)],[2,2,.3,Z.e(344,138,42,'⏰'),'ring'],[2,2,.45,Z.p(200,248,'Zeitdruck und Drohung')],
  [3,3,.1,Z.rand(24,166,180,44)],[3,3,.3,Z.a(272,188,214,188)+Z.e(312,186,46,'🎣')],[3,3,.45,Z.p(200,248,'Führt zur falschen Seite')],
  [4,IMMER,.05,Z.e(200,40,48,'✉️')],[4,IMMER,.15,Z.p(200,96,'1. Nicht klicken','--green')],[4,IMMER,.35,Z.a(200,122,200,152,'--green')+Z.p(200,178,'2. Seite selbst öffnen','--green')],[4,IMMER,.6,Z.p(200,232,'Mail löschen','--blue')]],
 was:'Betrüger verschicken Mails im Namen von Banken, Firmen und Ämtern. Sie wollen Ihre Zugangsdaten stehlen.',
 zeichen:['Die Absender-Adresse passt nicht zur Firma.','Man droht Ihnen oder setzt eine kurze Frist.','Sie sollen auf einen Link oder Anhang klicken.','Man fragt nach Passwort, PIN oder TAN.','Die Anrede ist allgemein: „Sehr geehrter Kunde“.'],
 tun:'Nicht klicken, nichts öffnen, nicht antworten. Bei Zweifel die Firma anrufen, mit einer Nummer, die Sie selbst heraussuchen.',
 tipp:'Auch fehlerfreie Mails können falsch sein. Verdächtige Mails können Sie an phishing@verbraucherzentrale.nrw weiterleiten. Danach löschen.',
 q:['phish','phishpol','phishcheck']},

{id:'shop',ac:'#a78bfa',ico:'🛒',name:'Fake-Shop',kurz:'Bezahlt, aber nie geliefert.',bild:1,
 steps:['Im Internet finden Sie einen Shop. Er sieht schön aus und hat alles auf Lager. Doch den Shop gibt es gar nicht wirklich.',
  'Das erste Warnzeichen ist der Preis. Alles ist viel billiger als in anderen Geschäften.',
  'An der Kasse bleibt oft nur Vorkasse übrig. Sie sollen also zuerst überweisen. Dieses Geld bekommen Sie kaum zurück.',
  'Suchen Sie das Impressum. Dort müssen Name und Adresse der Firma stehen. Fehlt es, kaufen Sie dort nicht. Vorsicht: Es kann auch gefälscht sein.',
  'Prüfen Sie den Shop vor dem Kauf. Die Verbraucherzentrale hat dafür den kostenlosen Fakeshop-Finder. Und zahlen Sie am besten auf Rechnung.'],
 szene:[
  [0,3,0,Z.fenster(14,12,372,204,'super-billig.example')],
  [0,1,.15,Z.r(32,62,130,136)+Z.e(97,128,78,'🚲')],
  [0,1,.3,Z.t(182,88,'Elektro-Fahrrad','start','--tx',700)+Z.t(182,122,'sonst 2.499 €','start','--mut')+Z.t(182,166,'299 €','start','--green',800,36)],
  [0,0,.6,Z.p(200,248,'Tolles Angebot?','--gold')],
  [1,1,.1,Z.rand(174,130,130,46)],[1,1,.3,Z.a(352,153,314,153)],[1,1,.45,Z.p(200,248,'Viel zu billig')],
  [2,2,.05,Z.t(34,78,'So können Sie zahlen:')+['Rechnung','Lastschrift'].map((s,i)=>`<g opacity=".55">${Z.t(66,112+i*32,s)}<path d="M62 ${106+i*32}h100" style="stroke:var(--tx);stroke-width:2.500"/></g>`).join('')+Z.t(66,184,'Vorkasse','start','--tx',800)+`<circle cx="46" cy="178" r="8" style="fill:var(--red)"/>`],[2,2,.3,Z.rand(30,160,140,36)],[2,2,.35,Z.e(230,130,44,'💶'),'weg:90'],[2,2,.5,Z.p(200,248,'Nur Vorkasse')],
  [3,3,.05,Z.t(34,80,'Impressum','start','--tx',800)+Z.t(34,116,'Firma:','start','--mut')+Z.t(34,146,'Adresse:','start','--mut')+Z.t(34,176,'Telefon:','start','--mut')],[3,3,.25,[116,146,176].map(y=>Z.t(116,y,'– – –','start','--red',800)).join('')+Z.e(300,132,66,'❓')],[3,3,.5,Z.p(200,248,'Wer steckt dahinter?')],
  [4,IMMER,.05,Z.e(200,40,48,'🔎')],[4,IMMER,.15,Z.p(200,96,'1. Shop prüfen','--green')],[4,IMMER,.35,Z.a(200,122,200,152,'--green')+Z.p(200,178,'2. Auf Rechnung zahlen','--green')],[4,IMMER,.6,Z.p(200,232,'Hilfe: Fakeshop-Finder','--blue')]],
 was:'Ein Fake-Shop ist ein gefälschtes Geschäft im Internet. Sie zahlen, aber die Ware kommt nie. Oder es kommt billiger Schrott.',
 zeichen:['Die Preise sind viel zu niedrig.','Am Ende geht nur Vorkasse.','Das Impressum fehlt oder ist unvollständig.','Es gibt nur begeisterte Bewertungen.'],
 tun:'Die Adresse vom Shop im Fakeshop-Finder der Verbraucherzentrale eingeben. Im Internet nach Erfahrungen mit dem Shop suchen.',
 tipp:'Klicken Sie auf das Gütesiegel. Ein echtes Siegel führt zur Seite des Anbieters. Passiert nichts, ist es wohl nur ein Bild.',
 q:['shop','finder']},

{id:'bank',ac:'#34d399',ico:'🏦',name:'Falscher Bank\u00ADmitarbeiter',kurz:'„Geben Sie das bitte schnell frei.“',bild:2,
 steps:['Das Telefon klingelt. Im Display steht der Name Ihrer Bank. Doch diese Anzeige kann man fälschen. Sie beweist nichts.',
  'Die Stimme ist freundlich und warnt Sie: Angeblich räumt gerade jemand Ihr Konto leer. Nur Sie können es noch stoppen.',
  'Dafür sollen Sie eine TAN nennen oder etwas in der Bank-App freigeben. Angeblich wird die Buchung so gestoppt.',
  'In Wahrheit geben Sie damit die Überweisung an die Betrüger frei. Das Geld ist oft in Sekunden weg.',
  'Legen Sie auf. Wählen Sie die Nummer Ihrer Bank selbst. Echte Bankmitarbeiter fragen nie nach PIN, TAN oder Passwort.'],
 szene:[
  [0,3,0,Z.handy(14,12,176,256)],
  [0,1,.1,Z.t(102,62,'Anruf','middle','--mut')+Z.t(102,96,'Meine Bank','middle','--tx',800,20)+Z.e(102,160,56,'📞'),'ring'],
  [0,3,.15,Z.e(320,178,62,'🥸')],
  [0,0,.35,Z.b(206,34,182,['„Guten Tag, hier','ist Ihre Bank.“'],1)],[0,0,.6,Z.p(296,246,'Kann falsch sein')],
  [1,1,.05,Z.b(206,34,182,['„Jemand räumt','Ihr Konto leer!“'],1)],[1,1,.45,Z.p(296,246,'Angst machen')],
  [2,3,.05,Z.t(102,58,'Freigeben?','middle','--tx',800)+Z.t(102,92,'4.800 €','middle','--tx',800,26)+Z.t(102,118,'an Unbekannt','middle','--mut')+Z.r(38,140,128,46,'--red','--red')+Z.t(102,169,'Freigeben','middle','--onp',800)],
  [2,2,.2,Z.b(206,34,182,['„Bitte schnell','freigeben!“'],1)],[2,2,.5,Z.p(296,246,'Nicht tun!')],
  [3,3,.1,Z.rand(32,134,140,58)],[3,3,.25,Z.e(196,164,46,'💶'),'weg:70'],[3,3,.5,Z.p(296,246,'Geld ist weg')],
  [4,IMMER,.05,Z.e(200,40,48,'🏦')],[4,IMMER,.15,Z.p(200,96,'1. Auflegen','--green')],[4,IMMER,.35,Z.a(200,122,200,152,'--green')+Z.p(200,178,'2. Bank selbst anrufen','--green')],[4,IMMER,.6,Z.p(200,232,'Nie eine TAN nennen','--blue')]],
 was:'Betrüger rufen an und spielen Ihre Bank. An Ihr Geld kommen sie nur mit Ihrer Hilfe: mit einer TAN oder einer Freigabe.',
 zeichen:['Der Anruf kommt überraschend und ist eilig.','Man fragt nach PIN, TAN oder Passwort.','Sie sollen in der App etwas freigeben.','Sie sollen ein Programm installieren.','Sie sollen Geld auf ein „sicheres Konto“ überweisen.'],
 tun:'Auflegen. Die Nummer der Bank steht auf dem Kontoauszug oder auf der Karte. Diese Nummer selbst wählen.',
 tipp:'Lesen Sie vor jeder Freigabe: Wie viel Geld? An wen? Haben Sie das nicht selbst gestartet, geben Sie nichts frei.',
 q:['kunden','mobil','num','obcheck']},

{id:'liebe',ac:'#f472b6',ico:'💔',name:'Liebes\u00ADbetrug',kurz:'Große Liebe. Nie getroffen. Braucht Geld.',bild:3,
 steps:['Im Internet schreibt Sie jemand an. Das Foto ist schön, die Worte sind lieb. Oft ist die Person angeblich im Ausland, zum Beispiel als Arzt oder Soldat.',
  'Schon nach wenigen Tagen ist von großer Liebe die Rede. Sie schreiben sich jeden Tag. So entsteht Vertrauen.',
  'Ein Treffen klappt aber nie. Auch ein Videoanruf geht nicht. Immer kommt etwas dazwischen. Das Foto ist oft gestohlen.',
  'Dann kommt die Bitte um Geld: für einen Flug, eine Operation oder den Zoll. Wer einmal zahlt, wird immer wieder gefragt.',
  'Schicken Sie nie Geld an jemanden, den Sie nicht wirklich getroffen haben. Reden Sie mit einem Menschen, dem Sie vertrauen.'],
 szene:[
  [0,3,0,Z.handy(14,12,216,256)+Z.e(48,48,34,'🧑‍⚕️')+Z.t(74,54,'Dr. Richard','start','--tx',800)],
  [0,0,.2,Z.r(28,78,176,58)+Z.t(40,102,'Dein Lächeln ist')+Z.t(40,124,'wunderschön!')],[0,0,.45,Z.e(314,110,66,'💐')],[0,0,.65,Z.p(314,190,'Schmeichelt')],
  [1,1,.05,Z.r(28,78,176,58)+Z.t(40,102,'Du bist die Liebe')+Z.t(40,124,'meines Lebens!')],[1,1,.25,Z.e(314,110,66,'❤️'),'ring'],[1,1,.45,Z.p(314,190,'Nach 5 Tagen')],
  [2,2,.05,Z.r(28,78,176,58)+Z.t(40,102,'Meine Kamera ist')+Z.t(40,124,'leider kaputt.')],[2,2,.25,Z.e(314,110,66,'📵')],[2,2,.45,Z.p(314,190,'Nie im Bild')],
  [3,3,.05,Z.r(28,78,176,82)+Z.t(40,102,'Bitte hilf mir!')+Z.t(40,126,'Ich brauche nur')+Z.t(40,150,'2.000 € …')],[3,3,.3,Z.e(122,212,46,'💶'),'weg:150'],[3,3,.5,Z.p(314,110,'Will Geld')],
  [4,IMMER,.05,Z.e(200,40,48,'🤝')],[4,IMMER,.15,Z.p(200,96,'1. Nie Geld schicken','--green')],[4,IMMER,.35,Z.a(200,122,200,152,'--green')+Z.p(200,178,'2. Mit Freunden reden','--green')],[4,IMMER,.6,Z.p(200,232,'Kontakt abbrechen','--blue')]],
 was:'Betrüger spielen im Internet die große Liebe vor. Sie sammeln Vertrauen und bitten dann um Geld.',
 zeichen:['Liebesschwüre nach wenigen Tagen.','Treffen und Videoanruf klappen nie.','Eine plötzliche Notlage im Ausland.','Bitte um Geld, Gutscheine oder Ihre Kontodaten.'],
 tun:'Kein Geld senden. Kein Paket weiterleiten. Das Foto mit der umgekehrten Bildersuche im Internet prüfen.',
 tipp:'Es kann jeden treffen. Niemand muss sich schämen. Erzählen Sie früh einer Freundin, einem Freund oder der Familie davon.',
 q:['love','scam','ring']},

{id:'anlage',ac:'#facc15',ico:'📈',name:'Falsche Geldanlage',kurz:'„Garantiert reich, ohne Risiko!“',bild:3,
 steps:['Im Internet sehen Sie Werbung: Aus 250 Euro sollen schnell Tausende werden. Oft zeigt sie sogar Prominente. Die wissen davon nichts.',
  'Sie melden sich an. Ein netter „Berater“ ruft an. Auf dem Bildschirm steigt Ihr Geld jeden Tag. Doch diese Zahlen sind erfunden.',
  'Weil es so gut läuft, sollen Sie immer mehr einzahlen. Manchmal will der Berater sogar auf Ihren Computer zugreifen.',
  'Dann wollen Sie Ihr Geld zurück. Plötzlich sollen Sie vorher Steuern oder Gebühren zahlen. Ihr Geld sehen Sie nicht wieder.',
  'Prüfen Sie jeden Anbieter vorher in der Datenbank der BaFin. Das ist die staatliche Aufsicht über Banken. Lassen Sie sich nie drängen.'],
 szene:[
  [0,3,0,Z.fenster(14,12,372,204,'quarzfuchs.example')],
  [0,0,.15,Z.t(200,92,'Aus 250 € werden','middle','--tx',700,22)+Z.t(200,140,'9.000 €','middle','--green',800,44)+Z.t(200,180,'Garantiert! Ohne Risiko!','middle','--tx',700)],[0,0,.55,Z.p(200,248,'Zu schön, um wahr zu sein')],
  [1,2,.05,Z.t(32,76,'Ihr Guthaben','start','--mut')+'<path d="M32 200H368" style="stroke:var(--line);stroke-width:2"/>'],
  [1,2,.1,'<path pathLength="100" d="M36 194L90 180L130 184L180 150L220 156L270 112L310 118L362 66" fill="none" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" style="stroke:var(--green)"/>','linie'],
  [1,1,.6,Z.p(200,248,'Gewinne sind erfunden')],
  [2,2,.1,Z.t(32,106,'8.940 €','start','--green',800,28)],[2,2,.2,Z.e(60,150,44,'💶'),'weg:130'],[2,2,.5,Z.p(200,248,'Immer mehr einzahlen')],
  [3,3,.05,Z.e(200,84,50,'🔒')+Z.t(200,136,'Auszahlung gesperrt','middle','--tx',800,20)+Z.t(200,168,'Zahlen Sie zuerst','middle')+Z.t(200,192,'1.500 € Gebühr.','middle')],[3,3,.3,Z.rand(106,148,188,56)],[3,3,.5,Z.p(200,248,'Geld kommt nie zurück')],
  [4,IMMER,.05,Z.e(200,40,48,'🏛️')],[4,IMMER,.15,Z.p(200,96,'1. Bei der BaFin prüfen','--green')],[4,IMMER,.35,Z.a(200,122,200,152,'--green')+Z.p(200,178,'2. Zeit lassen','--green')],[4,IMMER,.6,Z.p(200,232,'Nie Fernzugriff erlauben','--blue')]],
 was:'Falsche Berater versprechen hohe Gewinne. Die Handelsseite ist gefälscht. Das eingezahlte Geld landet direkt bei den Betrügern.',
 zeichen:['Hoher Gewinn wird garantiert.','Prominente machen angeblich Werbung.','Ein Berater ruft oft an und drängt.','Vor der Auszahlung sollen Sie noch einmal zahlen.','Sie sollen ein Programm für Fernzugriff installieren.'],
 tun:'Den Namen in der Unternehmensdatenbank der BaFin suchen. Auch die Warnliste der BaFin ansehen. Steht nichts dort: Finger weg.',
 tipp:'Kostenlose Auskunft gibt das Verbrauchertelefon der BaFin: 0800 2 100 500, Montag bis Freitag von 8 bis 18 Uhr.',
 q:['anlage','bafin']}
];

/* ---- Übungen ---- art: anruf · sms · mail · chat · seite · brief · app;  b:1 = Betrug */
const UEB=[
{id:'a1',m:'anruf',art:'anruf',b:1,von:'Unbekannte Nummer',t:['{1:„Hallo Oma, rate mal, wer hier ist!“}','„Ich hatte einen Unfall. {2:Ich brauche heute noch 18.000 Euro.}“','„{3:Bitte sag Papa nichts davon.}“'],g:['Der Anrufer nennt seinen Namen nicht. Sie sollen raten.','Es geht sofort um viel Geld.','Sie sollen es geheim halten. So kann niemand Sie warnen.'],r:'Auflegen und den Enkel unter seiner bekannten Nummer anrufen.'},
{id:'a2',m:'anruf',art:'anruf',b:1,von:'{1:110}',t:['„Hier spricht Kommissar Brandner. In Ihrer Straße sind Einbrecher unterwegs.“','„{2:Legen Sie Ihren Schmuck in eine Tüte. Ein Kollege holt ihn gleich ab.}“','„{3:Bleiben Sie bitte am Telefon.}“'],g:['Die echte Polizei ruft nie mit der 110 an.','Die Polizei holt nie Geld oder Schmuck zur Sicherheit ab.','So können Sie nicht selbst bei der Polizei nachfragen.'],r:'Auflegen. Dann selbst die 110 wählen.'},
{id:'a3',m:'anruf',art:'sms',b:1,von:'0171 39200 24 (unbekannt)',t:['Hallo Mama, {1:mein Handy ist kaputt. Das ist meine neue Nummer.}','Kannst du {2:heute noch eine Rechnung für mich überweisen?} 1.940 Euro.','{3:Anrufen geht gerade nicht.}'],g:['Eine neue Nummer ist der Anfang vieler Betrugsfälle.','Schnell kommt die Bitte um Geld.','Damit Sie die Stimme nicht hören.'],r:'Das Kind unter der alten, bekannten Nummer anrufen.'},
{id:'a4',m:'anruf',art:'anruf',b:0,von:'Lena (gespeicherter Kontakt)',t:['„Hallo, hier ist Lena!“','„Kommst du am Sonntag zum Kaffee? Ich backe Apfelkuchen.“'],g:['Die Anruferin nennt ihren Namen.','Niemand will Geld oder Daten.','Es gibt keinen Druck.'],r:'Alles in Ordnung. Nur wenn plötzlich Geld ins Spiel kommt: auflegen und selbst zurückrufen.'},
{id:'a5',m:'anruf',art:'anruf',b:0,von:'030 23125 140',t:['„Guten Tag, hier ist die Praxis Dr. Fennbach. Wir müssen Ihren Termin am Donnerstag verschieben.“','„Passt Ihnen Freitag um 10 Uhr? Sie können auch gern unter der Nummer auf Ihrer Terminkarte zurückrufen.“'],g:['Den Termin gibt es wirklich.','Niemand will Geld oder geheime Daten.','Sie dürfen in Ruhe selbst zurückrufen.'],r:'Alles in Ordnung. Wer unsicher ist, ruft die Praxis zurück.'},

{id:'p1',m:'paket',art:'sms',b:1,von:'{1:0171 39200 81}',t:['Ihr Paket konnte nicht zugestellt werden. {2:Offene Zollgebühr: 1,99 €.}','Jetzt zahlen: {3:flitzhase-zoll.pay-37.example}'],g:['Eine fremde Handynummer, kein Paketdienst.','Eine kleine Gebühr ist der Köder. Es geht um Ihre Kartendaten.','Diese Adresse gehört nicht zum Paketdienst.'],r:'Nicht antippen. Löschen.'},
{id:'p2',m:'paket',art:'sms',b:1,von:'Flitzhase Paket',t:['Ihre Sendung ist unterwegs!','{1:Installieren Sie unsere neue App}, um das Paket zu verfolgen: {2:flitz-app.download9.example}'],g:['Eine App aus einem SMS-Link kann ein Schadprogramm sein.','Echte Apps kommen aus dem App-Laden auf Ihrem Handy.'],r:'Nichts installieren. Auch der Name oben kann gefälscht sein.'},
{id:'p3',m:'paket',art:'mail',b:1,von:'Flitzhase Paket <{1:service@xk-29.example}>',be:'{2:Letzte Mahnung} zu Ihrem Paket',t:['Lieber Kunde,','Ihr Paket geht {3:in 12 Stunden zurück}. Bitte bestätigen Sie Adresse und Kreditkarte.'],kn:'{4:Adresse bestätigen}',g:['Die Adresse passt nicht zum Namen.','„Letzte Mahnung“ soll Angst machen.','Kurze Frist: So entsteht Zeitdruck.','Der Knopf führt auf eine falsche Seite.'],r:'Nicht klicken. Selbst beim Paketdienst nachsehen.'},
{id:'p4',m:'paket',art:'app',b:0,sit:'Sie haben ein Paket bestellt. Sie öffnen selbst die App vom Paketdienst.',von:'App: Flitzhase Paket',t:['Ihre Sendung kommt heute zwischen 14 und 16 Uhr.','Sie müssen nichts weiter tun.'],g:['Sie erwarten wirklich ein Paket.','Sie haben die App selbst geöffnet.','Es gibt keinen Link und keine Gebühr.'],r:'Alles in Ordnung. So prüfen Sie Pakete richtig.'},
{id:'p5',m:'paket',art:'brief',b:0,sit:'Sie haben ein Paket bestellt. Im Briefkasten liegt eine Karte.',von:'Karte von Flitzhase Paket',t:['Wir haben Sie leider nicht angetroffen.','Ihr Paket liegt bei: Frau Öztürk, Hausnummer 12.'],g:['Sie erwarten ein Paket.','Sie können einfach nebenan klingeln.','Niemand will Geld oder Daten.'],r:'Alles in Ordnung. Vorsicht nur, wenn auf so einer Karte ein QR-Code zum Bezahlen steht.'},

{id:'m1',m:'mail',art:'mail',b:1,von:'Murmelbach-Bank <{1:sicherheit@mb-login77.example}>',be:'Ihr Konto wird gesperrt',t:['{2:Sehr geehrter Kunde,}','wir haben etwas Verdächtiges bemerkt. {3:Bestätigen Sie Ihre Daten in 24 Stunden}, sonst sperren wir Ihr Konto.'],kn:'{4:Jetzt anmelden}',g:['Die Adresse gehört nicht zur Bank.','Ihre Bank kennt Ihren Namen.','Drohung und kurze Frist.','Der Knopf führt auf eine falsche Seite.'],r:'Mail löschen. Die Seite der Bank selbst öffnen oder dort anrufen.'},
{id:'m2',m:'mail',art:'mail',b:1,von:'Steuer-Rückzahlung <{1:amt@erstattung-jetzt.example}>',be:'Sie bekommen {2:486,20 € zurück}',t:['Guten Tag,','Ihre Erstattung liegt bereit. {3:Geben Sie bitte Ihre Kartennummer und PIN ein}, damit wir das Geld senden können.'],kn:'Geld abrufen',g:['Ein Amt schreibt nicht von so einer Adresse.','Unerwartetes Geld ist ein Köder.','Niemand braucht Ihre PIN, um Ihnen Geld zu senden.'],r:'Löschen. Bei Zweifel beim Amt anrufen. Die Nummer steht auf einem alten Bescheid.'},
{id:'m3',m:'mail',art:'mail',b:1,von:'Rechnungsstelle <{1:rg@office-442.example}>',be:'Rechnung 88213, {2:sofort zahlen}',t:['Hallo,','{3:im Anhang finden Sie die Rechnung für Ihre Bestellung.}','📎 {4:Rechnung.zip}'],g:['Kein Firmenname, eine wirre Adresse.','Druck, damit Sie schnell öffnen.','Sie haben dort gar nichts bestellt.','Im Anhang kann ein Schadprogramm stecken.'],r:'Den Anhang nicht öffnen. Mail löschen.'},
{id:'m4',m:'mail',art:'mail',b:0,sit:'Sie sind Kunde beim Stromwerk Federau.',von:'Stromwerk Federau <service@stromwerk-federau.example>',be:'Ihre Jahresrechnung ist da',t:['Guten Tag Herr Petersen,','Ihre neue Rechnung liegt in Ihrem Kundenkonto. Bitte öffnen Sie unsere Seite wie gewohnt und melden Sie sich an.','Ihre Kundennummer endet auf 417.'],g:['Die Adresse passt zur Firma.','Ihr Name und Ihre Kundennummer stimmen.','Es gibt keinen Link, keine Drohung und keine Frist.'],r:'In Ordnung. Und richtig: die Seite selbst öffnen, nie über einen Link.'},
{id:'m5',m:'mail',art:'mail',b:0,sit:'Sie haben dort gestern einen Termin gemacht.',von:'Augenpraxis Seeblick <termin@praxis-seeblick.example>',be:'Ihr Termin am 14. März',t:['Guten Tag Frau Albers,','wir erinnern Sie an Ihren Termin am 14. März um 9:30 Uhr. Bitte bringen Sie Ihre Brille mit.'],g:['Den Termin haben Sie selbst gemacht.','Die Anrede stimmt.','Niemand will Geld oder Passwörter.'],r:'Alles in Ordnung.'},

{id:'s1',m:'shop',art:'seite',b:1,von:'{1:marken-billig-24x.example}',t:['Kaffee-Automat „Aroma 900“','statt 899 € {2:nur 89 €}','{3:Nur noch 2 Stück! Angebot endet in 09:58 Minuten.}','Zahlung: {4:nur Vorkasse per Überweisung}'],g:['Ein seltsamer Name für ein Geschäft.','90 Prozent billiger ist nicht glaubhaft.','Die Uhr soll Sie hetzen.','Vorkasse: Ihr Geld ist weg, bevor Sie etwas haben.'],r:'Nicht kaufen. Shop im Fakeshop-Finder prüfen.'},
{id:'s2',m:'shop',art:'seite',b:1,von:'brennholz-sofort.example',t:['Kaminholz, 2 Raummeter, {1:39 € mit Lieferung}','Bewertungen: {2:5,0 Sterne. „Perfekt!“ „Super!“ „Perfekt!“}','Impressum: {3:Diese Seite wird gerade bearbeitet.}'],g:['Viel zu billig.','Nur Bestnoten und immer die gleichen Worte.','Ohne Name und Adresse wissen Sie nicht, wer verkauft.'],r:'Finger weg. Ein Shop ohne Impressum ist ein klares Warnzeichen.'},
{id:'s3',m:'shop',art:'chat',b:1,sit:'Sie wollen auf einem Marktplatz ein gebrauchtes Handy kaufen.',von:'Verkäufer „Marko_88“',t:['Ja, ist noch da!','{1:Abholen geht leider nicht, ich bin im Ausland.}','{2:Zahl bitte per „Geld an Freunde“}, dann spare ich die Gebühr.'],g:['Sie können die Ware nicht ansehen.','Bei „Geld an Freunde“ gibt es keinen Käuferschutz.'],r:'Nicht zahlen. Nur mit Käuferschutz kaufen oder abholen und bar zahlen.'},
{id:'s4',m:'shop',art:'seite',b:0,von:'quittenkiste.example',t:['Wasserkocher „Blau“, 34,90 € (woanders 33 bis 38 €)','Zahlung: Rechnung, Lastschrift, Karte','Impressum: Quittenkiste GmbH, Inhaberin Petra Holm, Musterweg 5, 00000 Musterstadt, Telefon 030 23125 208'],g:['Der Preis ist normal.','Sie können auf Rechnung zahlen.','Name, Adresse und Telefon sind da.'],r:'Sieht gut aus. Bei einem neuen Shop trotzdem kurz den Fakeshop-Finder fragen.'},
{id:'s5',m:'shop',art:'mail',b:0,sit:'Sie haben gestern bei der Quittenkiste einen Wasserkocher bestellt.',von:'Quittenkiste <bestellung@quittenkiste.example>',be:'Danke für Ihre Bestellung',t:['Guten Tag Frau Albers,','wir haben Ihre Bestellung erhalten: 1 Wasserkocher „Blau“, 34,90 €.','Die Rechnung liegt im Paket. Sie haben 14 Tage Zeit zum Bezahlen.'],g:['Sie haben das wirklich bestellt.','Ware und Preis stimmen.','Sie zahlen erst, wenn die Ware da ist.'],r:'Alles in Ordnung.'},

{id:'b1',m:'bank',art:'anruf',b:1,von:'Murmelbach-Bank',t:['„Hier ist die Sicherheitsabteilung. {1:Gerade werden 4.800 Euro von Ihrem Konto abgebucht!}“','„Ich kann das stoppen. {2:Lesen Sie mir bitte die TAN vor}, die Sie gleich bekommen.“'],g:['Der Schreck soll Sie schnell handeln lassen.','Eine echte Bank fragt nie nach einer TAN.'],r:'Auflegen. Die Bank selbst anrufen. Der Name im Display kann gefälscht sein.'},
{id:'b2',m:'bank',art:'app',b:1,sit:'Am Telefon sagt ein „Bankmitarbeiter“: „Drücken Sie auf Freigeben, dann ist die Buchung gestoppt.“',von:'Ihre Bank-App',t:['Überweisung {1:3.250,00 €}','an {2:K. Unbekannt}'],kn:'{3:Freigeben}',g:['Hier geht Geld weg. Nichts wird gestoppt.','Diesen Empfänger kennen Sie nicht.','Mit „Freigeben“ erlauben Sie die Überweisung.'],r:'Nicht freigeben. Ablehnen, auflegen und die Bank selbst anrufen.'},
{id:'b3',m:'bank',art:'anruf',b:1,von:'030 23125 577',t:['„Ihr Onlinebanking ist veraltet. Ich helfe Ihnen gern.“','„{1:Installieren Sie bitte ein kleines Programm, damit ich Ihren Bildschirm sehe.}“','„{2:Danach melden Sie sich bei Ihrer Bank an.}“'],g:['So bekommt der Anrufer Zugriff auf Ihren Computer.','Dann kann er Ihr Konto sehen und Geld überweisen.'],r:'Auflegen. Nie Fremde auf den eigenen Computer lassen.'},
{id:'b4',m:'bank',art:'app',b:0,sit:'Sie kaufen gerade selbst bei der Quittenkiste ein. Direkt danach meldet sich Ihre Bank-App.',von:'Ihre Bank-App',t:['Kartenzahlung 34,90 €','an Quittenkiste'],kn:'Freigeben',g:['Sie haben den Kauf selbst gestartet.','Der Betrag stimmt genau.','Der Empfänger stimmt genau.'],r:'In Ordnung. Genau so: erst Betrag und Empfänger lesen, dann freigeben.'},
{id:'b5',m:'bank',art:'brief',b:0,sit:'Ihre alte Bankkarte läuft bald ab.',von:'Brief der Murmelbach-Bank',t:['Guten Tag Frau Albers,','hier ist Ihre neue Karte. Ihre PIN bleibt gleich.','Bei Fragen kommen Sie gern in Ihre Filiale.'],g:['Sie haben eine neue Karte erwartet.','Niemand fragt nach PIN oder TAN.','Es gibt keinen Link und keinen QR-Code.'],r:'Alles in Ordnung. Die alte Karte zerschneiden, auch durch den Chip.'},

{id:'l1',m:'liebe',art:'chat',b:1,sit:'Sie schreiben sich seit sechs Tagen. Getroffen haben Sie sich nie.',von:'Kapitän James',t:['{1:Du bist die Liebe meines Lebens.}','{2:Mein Schiff liegt fest und mein Konto ist gesperrt.}','{3:Kannst du mir 2.000 Euro leihen?} Ich gebe dir alles zurück!'],g:['Große Liebe nach sechs Tagen, ohne Treffen.','Eine plötzliche Notlage weit weg.','Jetzt geht es um Geld.'],r:'Kein Geld senden. Kontakt abbrechen. Chat aufheben und zur Polizei gehen.'},
{id:'l2',m:'liebe',art:'chat',b:1,sit:'Sie haben einen Videoanruf vorgeschlagen.',von:'Sofia',t:['{1:Meine Kamera ist leider schon wieder kaputt.}','Ich möchte dich so gern besuchen! {2:Kaufst du mir das Flugticket? Schick mir einfach Gutschein-Karten und die Codes.}'],g:['Wer sich nie zeigt, hat etwas zu verbergen.','Gutschein-Codes sind wie Bargeld. Sie sind sofort weg.'],r:'Nichts kaufen, keine Codes senden.'},
{id:'l3',m:'liebe',art:'chat',b:1,von:'Dr. Michael',t:['{1:Ich habe dir ein Paket mit Schmuck geschickt.}','{2:Der Zoll verlangt 850 Euro von dir.} Bitte zahle schnell!','{3:Oder ich überweise dir Geld, und du schickst es für mich weiter.}'],g:['Das teure Geschenk gibt es nicht.','Erfundene Gebühren sind ein alter Trick.','Vorsicht: Wer fremdes Geld weiterleitet, kann sich strafbar machen.'],r:'Nicht zahlen und nie fremdes Geld weiterleiten.'},
{id:'l4',m:'liebe',art:'chat',b:0,sit:'Sie schreiben sich seit drei Wochen. Gestern hatten Sie einen Videoanruf.',von:'Wolfgang',t:['Das Gespräch gestern war schön!','Wollen wir am Samstag im Café am Markt einen Kaffee trinken? Bring gern eine Freundin mit.'],g:['Sie haben ihn im Video gesehen.','Er schlägt ein Treffen an einem öffentlichen Ort vor.','Er will kein Geld.'],r:'Klingt gut. Beim ersten Treffen immer an einen öffentlichen Ort gehen und jemandem Bescheid sagen.'},
{id:'l5',m:'liebe',art:'chat',b:0,von:'Renate aus dem Wanderverein',t:['Hallo! Hier ist Renate, wir sind am Sonntag zusammen gewandert.','Kommst du nächste Woche wieder mit? Treffpunkt ist wie immer am Bahnhof.'],g:['Sie kennen Renate wirklich.','Sie treffen sich in einer Gruppe.','Es geht nicht um Geld.'],r:'Alles in Ordnung.'},

{id:'g1',m:'anlage',art:'seite',b:1,von:'quarzfuchs-invest.example',t:['{1:Aus 250 € werden 9.000 € im Monat!}','{2:Garantiert. Ohne Risiko.}','{3:Bekannter Fernsehstar verrät sein Geheimnis.}'],g:['So hohe Gewinne gibt es nicht.','Keine Geldanlage mit hohem Gewinn ist ohne Risiko.','Bilder von Prominenten werden oft gestohlen oder gefälscht.'],r:'Seite schließen. Keine Telefonnummer eintragen.'},
{id:'g2',m:'anlage',art:'anruf',b:1,sit:'Auf der Seite von Quarzfuchs Invest steht: Ihr Guthaben beträgt 14.200 Euro. Sie möchten es ausgezahlt haben.',von:'Ihr „Berater“',t:['„Das Geld ist fast bei Ihnen!“','„{1:Vorher müssen Sie nur noch 1.900 Euro Steuern an uns zahlen.}“','„{2:Das geht aber nur noch heute.}“'],g:['Steuern zahlt man nie im Voraus an einen Berater.','Wieder Zeitdruck.'],r:'Nichts mehr zahlen. Bank anrufen, Beweise sichern, Anzeige machen.'},
{id:'g3',m:'anlage',art:'mail',b:1,sit:'Sie haben vor einem Jahr Geld bei einem Betrug verloren.',von:'Kanzlei Geldzurück <{1:hilfe@recht-77.example}>',be:'Wir haben Ihr Geld gefunden',t:['Guten Tag,','{2:wir holen Ihr verlorenes Geld zurück.}','{3:Bitte überweisen Sie vorab 490 Euro Gebühr.}'],g:['Eine Adresse, die zu keiner Kanzlei passt.','Ungefragte Hilfe: Oft sind es dieselben Betrüger noch einmal.','Erst zahlen, dann Hilfe. Das ist wieder Betrug.'],r:'Nicht zahlen. Der Polizei melden.'},
{id:'g4',m:'anlage',art:'brief',b:0,sit:'Sie haben Ihre Bank in der Filiale um einen Termin gebeten.',von:'Brief der Murmelbach-Bank',t:['Guten Tag Herr Petersen,','wie besprochen treffen wir uns am 3. Mai um 11 Uhr in der Filiale.','Bitte beachten Sie: Bei Geldanlagen sind auch Verluste möglich. Nehmen Sie sich Zeit für die Entscheidung.'],g:['Sie haben selbst um den Termin gebeten.','Die Bank nennt auch das Risiko.','Niemand drängt Sie.'],r:'In Ordnung. Nehmen Sie ruhig jemanden zum Gespräch mit.'},
{id:'g5',m:'anlage',art:'chat',b:1,von:'Gruppe „Börsen-Profis VIP“',t:['{1:Willkommen! Sie wurden in unsere geheime Gruppe eingeladen.}','Lisa: „{2:Schon wieder 3.000 € verdient, danke Professor!}“','Professor: „{3:Morgen kaufen alle diese Aktie. Schnell sein!}“'],g:['Niemand verschenkt geheime Börsen-Tipps.','Die begeisterten Mitglieder gehören oft zu den Betrügern.','Sie sollen kaufen, ohne nachzudenken.'],r:'Gruppe verlassen und blockieren.'}
];

/* ---- Notfallplan ---- */
const T=(n,l)=>`<a class="tl" href="tel:${n}">${l}</a>`;
const SCHRITTE={
 bank:['Sofort die Bank anrufen',['Die Nummer steht auf der Karte oder auf dem Kontoauszug.','Sagen Sie: „Das war Betrug. Bitte stoppen Sie die Zahlung und sperren Sie das Konto.“','Jede Minute zählt. Haben Sie selbst überwiesen, kann die Bank das Geld nur manchmal noch stoppen.']],
 sperr:['Karten und Onlinebanking sperren: 116 116',[`Der Sperr-Notruf ist Tag und Nacht da: ${T('116116','116 116')}. Aus dem deutschen Festnetz ist er kostenlos.`,`Aus dem Ausland: ${T('+49116116','+49 116 116')} oder ${T('+493040504050','+49 30 4050 4050')}.`,'Halten Sie Ihre IBAN bereit.','Nicht jeder Anbieter macht mit. Klappt es nicht, sperrt Ihre Bank die Karte selbst.']],
 pw:['Passwörter ändern',['Nehmen Sie ein anderes Gerät, wenn Sie etwas installiert haben.','Zuerst das Passwort vom E-Mail-Konto, dann Bank und Shops.','Für jedes Konto ein eigenes, neues Passwort.','Schalten Sie die Anmeldung in zwei Schritten ein, wenn es sie gibt.']],
 polizei:['Anzeige bei der Polizei machen',['Gehen Sie zur nächsten Wache. Oder machen Sie die Anzeige im Internet bei der Onlinewache Ihres Bundeslandes.',`Kommt gleich jemand zu Ihnen, oder haben Sie Angst? Dann sofort ${T('110','110')} wählen.`,'Auch ein Versuch ist wichtig. Melden Sie ihn.']],
 beweis:['Beweise aufheben',['Nichts löschen: Nachrichten, Mails, Belege, Nummern.','Machen Sie Bildschirmfotos.','Schreiben Sie auf: Wann war das? Wer hat angerufen? Was wurde gesagt?']],
 konto:['Konto genau ansehen',['Schauen Sie in den nächsten Wochen oft auf Ihre Buchungen.','Eine Lastschrift können Sie 8 Wochen lang zurückgeben. Haben Sie sie nie erlaubt, sogar 13 Monate lang.','Auch bei Kreditkarten hilft die Bank beim Zurückholen.']],
 stopp:['Kontakt sofort beenden',['Nicht mehr antworten. Nummer blockieren.','Nichts mehr zahlen, egal was man Ihnen verspricht.','Heben Sie die Nachrichten auf. Sie sind Beweise.']],
 zu:['Seite schließen, nichts eingeben',['Haben Sie nur geklickt und nichts eingegeben? Dann ist oft noch nichts passiert.','Schließen Sie die Seite. Laden Sie nichts herunter.','Wurde doch etwas installiert? Dann oben „App oder Programm installiert“ wählen.']],
 flug:['Handy in den Flugmodus schalten',['So kann das Schadprogramm nichts mehr senden.','Beim Computer: WLAN aus oder Kabel ziehen.','Telefonieren Sie jetzt mit einem anderen Gerät.']],
 weg:['Gerät prüfen lassen',['Entfernen Sie die fremde App. Bei Android hilft dafür der „abgesicherte Modus“.','Holen Sie sich Hilfe, zum Beispiel in einem Fachgeschäft.','Das Handy ganz zurücksetzen: erst nach der Anzeige, sonst sind die Beweise weg.']],
 funk:['Handy-Anbieter anrufen',['Fragen Sie, ob heimlich SMS verschickt wurden.','Bitten Sie um eine „Drittanbieter-Sperre“. Dann kann niemand über die Handyrechnung abbuchen.']],
 netz:['Internet am Computer trennen',['WLAN aus oder Kabel ziehen. Computer ausschalten.','So kann niemand mehr zugreifen.','Telefonieren Sie mit einem anderen Gerät.']],
 not:['110 anrufen',[`Wählen Sie sofort selbst die ${T('110','110')}.`,'Sagen Sie, wer da war, wie die Person aussah und wohin sie ging.','Nicht die Rückruf-Taste benutzen.']],
 reden:['Mit jemandem reden',['Sie sind nicht schuld. Die Täter sind Profis.',`Der WEISSE RING hilft Opfern: ${T('116006','116 006')}, jeden Tag von 7 bis 22 Uhr, kostenlos und anonym.`,'Vorsicht: Später melden sich oft neue Betrüger und wollen Ihr Geld „zurückholen“, gegen Gebühr. Nicht zahlen!']]
};
const LAGEN=[
 ['geld','💶','Ich habe Geld überwiesen',['bank','stopp','beweis','polizei','konto','reden']],
 ['daten','💳','Ich habe Kartendaten, PIN oder TAN verraten',['bank','sperr','pw','konto','beweis','polizei','reden']],
 ['pass','🔑','Ich habe ein Passwort eingegeben',['pw','bank','sperr','konto','beweis','polizei']],
 ['klick','👆','Ich habe nur auf einen Link geklickt',['zu','konto','pw']],
 ['app','📲','Ich habe eine App oder ein Programm installiert',['flug','bank','sperr','pw','funk','beweis','polizei','weg']],
 ['fern','🖥️','Jemand war auf meinem Computer',['netz','bank','sperr','pw','beweis','polizei','weg','reden']],
 ['bar','💍','Ich habe Bargeld oder Schmuck übergeben',['not','beweis','polizei','reden']]
];
const GRUND=['bank','sperr','pw','polizei'];
const NQ=['sperr','sperraus','obcheck','phishcheck','geld','last','sms','tech','wache','ring','bsi'];

/* ---- Wissensfragen: erste Antwort ist richtig ---- l: Masche oder 'notfall' */
const WISSEN=[
 ['Welche Nummer sperrt Karten und Onlinebanking?',['116 116','110','112'],'notfall','Der Sperr-Notruf 116 116 ist Tag und Nacht da.'],
 ['Sie haben Geld an Betrüger überwiesen. Was tun Sie zuerst?',['Die Bank anrufen','Eine Woche abwarten','Dem Betrüger schreiben'],'notfall','Jede Minute zählt. Manchmal kann die Bank das Geld noch stoppen.'],
 ['Im Display steht 110. Wer ruft an?',['Betrüger','Die Polizei','Die Feuerwehr'],'anruf','Die Polizei ruft nie mit der 110 an. Die Anzeige ist gefälscht.'],
 ['Ein „Polizist“ will Ihren Schmuck abholen, damit er sicher ist. Was tun Sie?',['Auflegen und selbst die 110 wählen','Den Schmuck einpacken','Nach dem Dienstausweis fragen und dann alles geben'],'anruf','Die Polizei holt nie Schmuck oder Geld zur Sicherheit ab.'],
 ['Wie rufen Sie nach einem seltsamen Anruf zurück?',['Ich wähle selbst eine bekannte Nummer','Ich drücke die Rückruf-Taste','Ich warte auf den nächsten Anruf'],'anruf','Mit der Rückruf-Taste landen Sie vielleicht wieder bei den Betrügern.'],
 ['Eine SMS verlangt 1,99 € Zoll für ein Paket. Was wollen die Betrüger wirklich?',['Meine Kartendaten','Nur die 1,99 €','Meine Unterschrift'],'paket','Der kleine Betrag ist nur der Köder.'],
 ['Woher laden Sie eine App sicher herunter?',['Aus dem App-Laden auf dem Handy','Aus dem Link in einer SMS','Aus einem Mail-Anhang'],'paket','Apps aus SMS-Links können Schadprogramme sein.'],
 ['Wonach fragt eine echte Bank nie?',['Nach PIN, TAN und Passwort','Nach einem Termin','Nach Ihrer neuen Adresse'],'bank','PIN, TAN und Passwort bleiben immer geheim.'],
 ['Woran erkennen Sie eine Phishing-Mail oft?',['An der fremden Absender-Adresse','An der Uhrzeit','An der Schriftart'],'mail','Der Name kann stimmen. Schauen Sie auf die Adresse dahinter.'],
 ['Eine Mail hat keinen einzigen Fehler. Ist sie sicher echt?',['Nein, auch gute Mails können falsch sein','Ja, ganz sicher'],'mail','Fehlerfreie Texte sind heute leicht zu machen.'],
 ['Welche Zahlungsart ist bei einem unbekannten Shop am sichersten?',['Rechnung','Vorkasse','Bargeld im Brief'],'shop','Bei Rechnung zahlen Sie erst, wenn die Ware da ist.'],
 ['Was hilft, einen Shop zu prüfen?',['Der Fakeshop-Finder der Verbraucherzentrale','Die schönen Bilder im Shop','Die Uhr mit dem Angebot'],'shop','Der Fakeshop-Finder ist kostenlos.'],
 ['Was passiert, wenn Sie in der Bank-App auf „Freigeben“ drücken?',['Das Geld wird überwiesen','Eine Buchung wird gestoppt','Gar nichts'],'bank','Freigeben heißt immer: Ich erlaube diese Zahlung.'],
 ['Ihre Internet-Liebe braucht plötzlich 2.000 €. Sie haben sich nie getroffen. Was tun Sie?',['Kein Geld senden und mit Freunden reden','Die Hälfte senden','Gutscheine kaufen'],'liebe','Schicken Sie nie Geld an jemanden, den Sie nicht wirklich kennen.'],
 ['Wo prüfen Sie, ob ein Geldanbieter erlaubt ist?',['Bei der BaFin','In der Werbung','Beim Berater selbst'],'anlage','Die BaFin hat eine Datenbank mit erlaubten Firmen und eine Warnliste.'],
 ['„Hoher Gewinn, garantiert, ohne Risiko.“ Was ist das?',['Ein Warnzeichen','Ein gutes Angebot','Normal bei Banken'],'anlage','Hoher Gewinn ohne Risiko gibt es nicht.'],
 ['Nach einem Betrug bietet jemand an, das Geld gegen Gebühr zurückzuholen. Was ist das?',['Meist wieder Betrug','Ein Dienst der Polizei','Ein Dienst der Bank'],'notfall','Oft sind es dieselben Täter noch einmal.'],
 ['Wer hilft Opfern unter der Nummer 116 006?',['Der WEISSE RING','Der Paketdienst','Das Finanzamt'],'notfall','Täglich von 7 bis 22 Uhr, kostenlos und anonym.']
];
