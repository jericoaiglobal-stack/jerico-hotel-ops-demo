// Jerico Hotel Ops – guest page language packs (extensible)
var XL={
fr:{n:'🇫🇷 Français',T:{wel:'Comment pouvons-nous vous aider ?',rm:'Chambre',c:'Ménage',m:'Technicien',r:'Service en chambre',c2:'De quoi avez-vous besoin ?',m2:'Quel est le problème ?',r2:'Menu – livré en chambre',tot:'Total',snd:'Envoyer la demande',ok:'Merci ! Votre demande a été reçue, un collègue arrive.',new:'Nouvelle demande',nt:'Remarque (facultatif)'},
O:[['Ménage complet','Changement de serviettes','Changement de draps','Oreiller / couverture en plus','Produits d’accueil','Ne pas déranger'],['Robinet qui fuit / eau','Clim / chauffage en panne','Lumière en panne','Problème TV / Wi-Fi','Problème de porte / serrure','Autre problème']],
aih:'Assistant IA – questions sur l’hôtel',ph:'Votre question…',no:'Je n’ai pas de réponse exacte. Dois-je transmettre à la réception ?',fw:'Transmettre à la réception',sent:'✅ Transmis, la réception vous répond bientôt.',hi:'Bonjour ! Demandez : Wi-Fi, bar, petit-déjeuner, spa, départ…',ch:['Code Wi-Fi ?','Quand ferme le bar ?','Petit-déjeuner ?','Départ ?'],
k:['mot de passe','petit','déjeuner','dîner','piscine','départ','arrivée','téléphone','voiture'],
a:{wifi:'📶 Wi-Fi : <b>{wifi}</b>, mot de passe : <b>{pass}</b>',bar:'🍸 Le bar est ouvert <b>{bar}</b>',bf:'🍳 Petit-déjeuner : <b>{bf}</b> au restaurant',rest:'🍽️ Restaurant : <b>{rest}</b>',spa:'💆 Spa et piscine : <b>{spa}</b>',co:'🧳 Départ : avant <b>{co}</b>',ci:'🔑 Arrivée : à partir de <b>{ci}</b>',rec:'🛎️ Réception <b>{rec}</b>, composez le <b>{tel}</b> depuis la chambre.',park:'🚗 Parking : <b>{park}</b>/jour, à la réception.'}},
it:{n:'🇮🇹 Italiano',T:{wel:'Come possiamo aiutarla?',rm:'Camera',c:'Pulizia',m:'Tecnico',r:'Servizio in camera',c2:'Di cosa ha bisogno?',m2:'Qual è il problema?',r2:'Menù – consegnato in camera',tot:'Totale',snd:'Invia richiesta',ok:'Grazie! Richiesta ricevuta, un collega arriva subito.',new:'Nuova richiesta',nt:'Nota (facoltativa)'},
O:[['Pulizia completa','Cambio asciugamani','Cambio lenzuola','Cuscino / coperta extra','Prodotti da bagno','Non disturbare ora'],['Rubinetto che gocciola / acqua','Aria condizionata / riscaldamento guasto','Luce non funziona','Problema TV / Wi-Fi','Problema porta / serratura','Altro problema']],
aih:'Assistente IA – chieda dell’hotel',ph:'Scriva la sua domanda…',no:'Non ho una risposta precisa. Inoltro alla reception?',fw:'Inoltra alla reception',sent:'✅ Inoltrato, la reception risponderà presto.',hi:'Ciao! Chieda pure: Wi-Fi, bar, colazione, spa, check-out…',ch:['Password Wi-Fi?','Quando chiude il bar?','Colazione?','Check-out?'],
k:['colazione','cena','pranzo','ristorante','piscina','partenza','arrivo','telefono','parcheggio','auto'],
a:{wifi:'📶 Wi-Fi: <b>{wifi}</b>, password: <b>{pass}</b>',bar:'🍸 Il bar è aperto <b>{bar}</b>',bf:'🍳 Colazione: <b>{bf}</b> al ristorante',rest:'🍽️ Ristorante: <b>{rest}</b>',spa:'💆 Spa e piscina: <b>{spa}</b>',co:'🧳 Check-out: entro le <b>{co}</b>',ci:'🔑 Check-in: dalle <b>{ci}</b>',rec:'🛎️ Reception <b>{rec}</b>, componga il <b>{tel}</b> dal telefono in camera.',park:'🚗 Parcheggio: <b>{park}</b>/giorno, alla reception.'}},
pl:{n:'🇵🇱 Polski',T:{wel:'Jak możemy pomóc?',rm:'Pokój',c:'Sprzątanie',m:'Technik',r:'Room service',c2:'Czego Pan/Pani potrzebuje?',m2:'Jaki jest problem?',r2:'Menu – dostawa do pokoju',tot:'Razem',snd:'Wyślij prośbę',ok:'Dziękujemy! Prośba przyjęta, pracownik jest w drodze.',new:'Nowa prośba',nt:'Uwagi (opcjonalnie)'},
O:[['Pełne sprzątanie','Wymiana ręczników','Wymiana pościeli','Dodatkowa poduszka / koc','Uzupełnienie kosmetyków','Proszę nie przeszkadzać'],['Cieknący kran / woda','Klimatyzacja / ogrzewanie nie działa','Światło nie działa','Problem z TV / Wi-Fi','Problem z drzwiami / zamkiem','Inny problem']],
aih:'Asystent AI – zapytaj o hotel',ph:'Wpisz pytanie…',no:'Nie mam dokładnej odpowiedzi. Przekazać pytanie do recepcji?',fw:'Przekaż do recepcji',sent:'✅ Przekazano, recepcja wkrótce odpowie.',hi:'Dzień dobry! Proszę pytać: Wi-Fi, bar, śniadanie, spa, wymeldowanie…',ch:['Hasło Wi-Fi?','Kiedy zamyka się bar?','Śniadanie?','Wymeldowanie?'],
k:['hasło','śniadan','kolacj','obiad','restaurac','basen','wymeld','zamel','telefon','parking','samoch'],
a:{wifi:'📶 Wi-Fi: <b>{wifi}</b>, hasło: <b>{pass}</b>',bar:'🍸 Bar jest otwarty <b>{bar}</b>',bf:'🍳 Śniadanie: <b>{bf}</b> w restauracji',rest:'🍽️ Restauracja: <b>{rest}</b>',spa:'💆 Spa i basen: <b>{spa}</b>',co:'🧳 Wymeldowanie: do <b>{co}</b>',ci:'🔑 Zameldowanie: od <b>{ci}</b>',rec:'🛎️ Recepcja <b>{rec}</b>, proszę wybrać <b>{tel}</b> z telefonu w pokoju.',park:'🚗 Parking: <b>{park}</b>/dzień, w recepcji.'}}
};
// keyword → topic map for extra languages
var XK={'mot de passe':'wifi','hasło':'wifi','petit':'bf','déjeuner':'bf','colazione':'bf','śniadan':'bf','dîner':'rest','cena':'rest','pranzo':'rest','ristorante':'rest','kolacj':'rest','obiad':'rest','restaurac':'rest','piscine':'spa','piscina':'spa','basen':'spa','départ':'co','partenza':'co','wymeld':'co','arrivée':'ci','arrivo':'ci','zamel':'ci','téléphone':'rec','telefono':'rec','telefon':'rec','voiture':'park','parcheggio':'park','auto':'park','parking':'park','samoch':'park'};
var RTL=['ar','he','fa','ur'];
(function(){var sel=document.getElementById('lg');
for(var l in XL){var x=XL[l];T[l]=x.T;T[l].aih=x.aih;OPT[l]=x.O;PH[l]=x.ph;NO[l]=x.no;FW[l]=x.fw;SENT[l]=x.sent;HI[l]=x.hi;CH[l]=x.ch;
 for(var k in A)A[k][l]=x.a[k]||A[k].en;
 var o=document.createElement('option');o.value=l;o.textContent=x.n;sel.appendChild(o)}
for(var w in XK)A[XK[w]].k.push(w);
var L1=L;L=function(l){L1(l);document.documentElement.dir=RTL.indexOf(l)>=0?'rtl':'ltr'};
var b=(navigator.language||'hu').slice(0,2);
if(XL[b]){sel.value=b;L(b);var c=document.getElementById('chat');if(c){c.innerHTML='';say(HI[b],'bot')}}
})();
