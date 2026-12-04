/* =========================================================
   NEWS PFLEGEN
   Hier steht alles, was im Bereich "Neues von der Hütte"
   und in der roten Leiste ganz oben angezeigt wird.

   So geht's:
   - Neue Meldung: einen Block { ... } kopieren, oben in die
     Liste einfügen und die Texte ändern. Die Reihenfolge hier
     ist die Reihenfolge auf der Seite.
   - Die Meldung mit  gross: true  wird als große Karte links
     gezeigt (am besten nur eine). Alle anderen erscheinen
     rechts daneben als kleine Karten.
   - Felder, die man nicht braucht (z. B. bild oder link),
     einfach weglassen.
   - Texte immer in "Anführungszeichen", nach jedem Feld ein
     Komma. Wenn ein " im Text vorkommen soll: „ und “ nehmen.

   Felder:
     datum            z. B. "02.12.2026"
     quelle           z. B. "Nordbayerischer Kurier"
     titel            die Überschrift
     text             nur für die große Karte: kurzer Text
     link             Adresse, auf die die Karte verlinkt
     linkText         nur für die große Karte, z. B. "Artikel lesen"
     bild             Pfad zum Bild, z. B. "assets/img/web/news-tassen.jpg"
     bildBeschreibung kurze Beschreibung des Bildes (für Blinde
                      und Suchmaschinen)
     dunkel: true     kleine Karte in dunklem Holz statt weiß
     hochkant: true   kleines Bild im Hochformat statt quadratisch
   ========================================================= */

window.LFZB_NEWS = {

  // Rote Leiste ganz oben. Zum Ausblenden:  leiste: null,
  leiste: {
    text: "Bald im Fernsehen: Am Donnerstag, 10. Dezember, um 22:30 Uhr sind wir in der ARD zu sehen!",
    textKurz: "Do, 10.12. um 22:30 Uhr sind wir in der ARD!",   // kürzere Fassung fürs Handy
    link: "#news"
  },

  meldungen: [
    {
      gross: true,
      datum: "02.12.2026",
      quelle: "Nordbayerischer Kurier",
      titel: "Noch alle Tassen im Schrank? 1.200 neue Tassen für Bayreuth",
      text: "Auf unseren alten Tassen stand „20 cl“ statt „0,2 l“. Das Eichamt blieb hart, also mussten neue her. Mal schauen, was mit Reutlingen wird... Die ganze Geschichte im Kurier.",
      link: "https://www.kurier.de/inhalt.noch-alle-tassen-im-schrank-eichamt-laesst-bayreuther-buden-betreiber-1200-tassen-entsorgen.ef0e47e1-a909-4ade-8d5e-9a2d7f5c980d.html",
      linkText: "Artikel lesen",
      bild: "assets/img/web/news-tassen.jpg",
      bildBeschreibung: "Gestapelte Tassen an unserem Stand"
    },
    {
      dunkel: true,
      hochkant: true,
      datum: "Do, 10.12. · 22:30 Uhr",
      quelle: "ARD",
      titel: "Kamera läuft: Der NDR hat bei uns in Bayreuth gedreht. Einschalten!",
      bild: "assets/img/web/news-ndr-dreh.jpg",
      bildBeschreibung: "Das Kamerateam vom NDR an unserem Stand in Bayreuth"
    },
    {
      datum: "04.12.2026",
      quelle: "Bayreuth",
      titel: "Schönste Marktbude 2026: Heute um 17 Uhr ist Preisverleihung",
      link: "https://www.bayreuth-tourismus.de/innenstadt/einkaufen/praemierung-der-schoensten-marktbude/"
    },
    {
      datum: "2025",
      quelle: "Bayreuth",
      titel: "Zum dritten Mal in Folge Platz 1 bei „Essen & Trinken“",
      link: "https://www.bayreuth-tourismus.de/innenstadt/einkaufen/praemierung-der-schoensten-marktbude/",
      bild: "assets/img/web/news-schoenste-bude-2025.jpg",
      bildBeschreibung: "Preisübergabe für die schönste Bude 2025"
    }
  ]
};
