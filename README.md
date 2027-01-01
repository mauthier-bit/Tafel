# Digitale Tafel

Eine iPad-optimierte digitale Tafel (Whiteboard) als Web-App. Läuft komplett im Browser,
funktioniert nach dem ersten Laden auch **offline** (PWA) und braucht keinen Server.

## Funktionen

- **✍️ Text** (Knopf direkt unter dem Stift): auf die Tafel tippen – **an dieser Stelle** öffnet sich
  das Schreibfeld. Die Tafel erkennt dabei, **womit** du tippst:
  - **mit dem Pencil** → ein großer, halbdurchsichtiger **Schreibbereich** zum Handschreiben;
    **iPadOS (Kritzeln) wandelt die Handschrift in Text um**. Der Bereich **wächst beim Schreiben
    mit** und hält immer eine Zeile Platz frei.
  - **mit dem Finger oder der Maus** → das schmale Feld zum Tippen wie bisher.
  Geschrieben wird gleich in der späteren **Größe und Farbe** (Text hat eine eigene Farbe neben
  Stift, Linien und Marker); ein Tipp daneben übernimmt den Text als Objekt an dieser Stelle.
  Formeln erkennt das nicht, dafür bräuchte es einen Cloud-Dienst.
- **Schreiben:** Stift (mit Apple-Pencil-Druckstärke), Marker; **eigener Farb-Button**
  (Farbe & Dicke) mit **sieben Strichstärken** (1,5 · 2,2 · 3 · 5 · 8 · 13 · 20). Die Stufe **2,2**
  schließt die Lücke zwischen den beiden dünnsten Stärken – dort war der Sprung mit dem Faktor 2
  deutlich größer als bei allen anderen Stufen (rund 1,6). Die Punkte in den Knöpfen sind leicht
  gestaucht gezeichnet, damit auch die feinen Stufen auseinanderzuhalten sind.
  **Stift, Linien/Formen und Marker haben getrennte Farben** (Stift und Marker zusätzlich getrennte Strichstärken): der Stift
  schreibt standardmäßig **schwarz**, Linien und Formen ebenfalls **schwarz**, der Marker **gelb**,
  der **Laserpointer rot** – auch er hat eine **eigene Farbe**: bei aktivem Laser den Farb-Button
  öffnen und eine Farbe (oder über den Regenbogen eine **beliebige eigene Farbe**) wählen.
  Beim Umschalten kommt automatisch die
  zuletzt für dieses Werkzeug gewählte Farbe zurück (geräteweit gespeichert); voreingestellt sind
  beim Stift die zweite Stufe (wie bisher) und beim Marker die vierte. Auf dunklem
  Hintergrund werden **Stift sowie Linien/Formen** automatisch auf Weiß gestellt, die Markerfarbe bleibt.
- **Farbpalette selbst zusammenstellen** (Einstellungen → Werkzeugleisten → „Farbpalette"): auf eines
  der **acht Felder** tippen und eine beliebige Farbe wählen – die Auswahl gilt sofort in **allen**
  Farbmenüs (Stift/Marker, Formen, Kontextmenü, Lineal und Geodreieck) und bleibt geräteweit
  gespeichert; „Palette zurücksetzen" stellt die Standardfarben wieder her.
  Neben den festen Farben gibt es einen **bunten Punkt** – ein Tipp öffnet den vollen Farbwähler
  für beliebige Farben (auch bei der Objektfarbe im Kontextmenü).
- **Werkzeug-Menüs blenden sich von selbst aus:** Nach der Wahl einer **Farbe**, einer
  **Dicke/Größe** oder einer **Form** bleibt das Menü noch kurz stehen und **blendet dann langsam
  aus** – man muss es also nicht mit einem zweiten Tipp auf das Werkzeug schließen. Das gilt für das
  Menü des **Stift-/Marker-/Radierer-Knopfes** und für das **Formen-Menü** (die Schalter „Gefüllt"
  und „Freihand erkennen" lösen es nicht aus). Tippt man während des Ausblendens hinein, ist es
  sofort wieder da. Einstellbar unter **Einstellungen → Werkzeugleisten** direkt unter der
  Farbpalette: der Schalter **„Werkzeug-Menüs von selbst ausblenden"** (aus = sie bleiben offen wie
  früher), **„stehen lassen"** (Wartezeit) und **„ausblenden in"** (Dauer des Ausblendens), beide
  **0 s bis 3 s** in Schritten von 0,1 s; „Standard" stellt **0,2 s / 0,8 s** wieder her. Die
  Einstellung bleibt geräteweit gespeichert.
- **Formen**, in dieser Reihenfolge: **Linie** und **Pfeil**, dann **Kreis** (aufziehen) und **Ellipse**,
  dann die Dreiecke – **gleichseitig**, **gleichschenklig**, **rechtwinklig** –, dann die Vierecke –
  **Rechteck**, **Quadrat**, **Parallelogramm**, **Trapez**, **Raute**, **Drachenviereck** –, dann
  **regelmäßiges Vieleck** und **Vieleck**: Ecken nacheinander antippen – ein grüner
  Ring markiert den ersten Punkt; tippt man ihn erneut an (ab drei Ecken), wird das Vieleck geschlossen und gezeichnet.
  „Rückgängig“ nimmt während des Setzens die letzte Ecke zurück. Alle neuen Formen lassen sich füllen, verschieben und skalieren.
  Ein **allgemeines Dreieck** gibt es nicht mehr als eigenen Knopf – dafür ist das **Vieleck** da, mit
  dem sich jedes Dreieck über seine drei Ecken genau setzen lässt. Ältere Tafelbilder mit der alten
  Form werden weiter richtig gezeichnet.
- **Enden der Linie** (Kontextmenü, nur bei der Linie; die Zeile steht genau über der Zeile
  **Linie** für durchgezogen/gestrichelt/gepunktet, beide gleich breit): **beide · nur Anfang · nur Ende**. Die
  gesetzten Enden **begrenzen** die Linie; wo keines sitzt, läuft sie weiter.
  - **beide** – eine gewöhnliche **Strecke** (Voreinstellung, sieht aus wie bisher).
  - **nur Anfang** – eine **Halbgerade** vom Anfangspunkt aus **über den Endpunkt hinaus**.
  - **nur Ende** – eine **Halbgerade** vom Endpunkt aus **über den Anfangspunkt hinaus**.
  Für die beidseitig unbegrenzte **Gerade** gibt es weiterhin das eigene Werkzeug.
- **Regelmäßiges Vieleck:** Der Knopf zeichnet zunächst ein **Sechseck**; im **Kontextmenü** steht
  darunter **„Ecken"** mit **− / +**, womit sich jedes regelmäßige Vieleck von **3 bis 12 Ecken**
  einstellen lässt – Fünfeck, Achteck, Zehneck. Eine Seite liegt dabei immer unten, und die Figur
  bleibt regelmäßig, egal wie der Rahmen aufgezogen wurde.
- **Tiefe, Schrägmaß und Winkel.** Bei **Prisma**, **Pyramide** und **Quader** sind die drei Größen
  des Schrägbilds **vollständig getrennt**:
  - **Breite und Höhe** kommen allein aus dem **Rahmen** – die Vorderfläche ist genau so groß, wie
    der Rahmen vorgibt.
  - Die **Tiefe** („Länge nach hinten") stellt der **gelbe Punkt** ein. Er sitzt am **hinteren Ende
    der Tiefenkante** (beim Quader auf der Ecke H) und wird in dieser Richtung gezogen – angezeigt
    wird „Tiefe 1,25 × Breite", von 0,15 bis 3,5 Breiten. **Die Vorderfläche bleibt dabei gleich
    groß:** Der Rahmen wächst mit, wenn der Körper tiefer wird.
  - **Schrägmaß** und **Winkel** stehen im **Kontextmenü**, jeweils mit **− / +**: das Schrägmaß
    (20 % bis 100 %, Standard **55 %**) sagt, wie stark die Tiefe beim Zeichnen **verkürzt** wird
    (Kabinettprojektion: 50 %), der Winkel (15° bis 75°, Standard **45°**), unter welchem Winkel die
    Tiefenkanten nach hinten laufen. Auch hier bleibt die Vorderfläche stehen und nur der Rahmen
    wächst – so lässt sich am selben Körper vorführen, was Schrägmaß und Winkel jeweils bewirken.
  Vorher hing alles an einem einzigen Wert: Der gelbe Punkt veränderte das Schrägmaß **und** die
  Vorderfläche, und beim liegenden Prisma wirkten die **beiden** gelben Punkte fast gleich.
  Die Standardtiefe ist so gewählt, dass die **Grundfläche regelmäßig** ist (beim Quader 0,75
  Breiten, beim liegenden Prisma 2 Breiten) – zieht man den gelben Punkt weiter, wird aus dem
  regelmäßigen Sechseck ein in die Tiefe gestrecktes; das ist gewollt und am Körper gut zu sehen.
  In derselben Zeile wie die Eckenzahl steht beim Prisma rechts ein Umschalter **„stehend / liegend"**:
  Liegend steht die Grundfläche **vorne** und der Körper reicht nach hinten – das klassische Bild
  eines liegenden Prismas; der gelbe Punkt stellt dann seine **Länge** ein.
  Beim Umschalten bleibt es **dasselbe Prisma**, nur anders hingelegt: Grundfläche und Länge werden
  umgerechnet, Tiefe und Rahmen passen sich an. Ein liegendes Prisma mit **wenig Tiefe** wird dadurch
  zu einem stehenden mit **geringer Höhe**, ein langer liegender Balken zu einer hohen Säule – und das
  **Netz bleibt gleich**. Zweimal umschalten führt genau auf die Ausgangsform zurück.
- **Netz eines Körpers** (Kontextmenü, Knopf **„Netz"** rechts in der Zeile der Eckenzahl): legt das
  **aufgeklappte Netz** des ausgewählten Körpers **daneben** auf die Tafel – für **Prisma, Pyramide,
  Quader, Zylinder und Kegel**. Es entsteht als gewöhnliches Objekt: verschiebbar, skalierbar,
  drehbar, füllbar, in Farbe und Strichart wie jede andere Form.
  - **Prisma:** n Rechtecke nebeneinander, dazu die beiden Grundflächen oben und unten an der
    mittleren Fläche.
  - **Pyramide:** die Grundfläche mit einem Dreieck an jeder Kante.
  - **Quader:** das klassische **Kreuznetz** – vier Flächen in einer Reihe, Deckel und Boden an der
    dritten.
  - **Zylinder:** der Mantel als Rechteck (Breite = Umfang) mit den beiden Kreisen.
  - **Kegel:** der Mantel als **Kreissektor** (Radius = Mantellinie) mit dem Grundkreis.
  Die Maße folgen dem **gezeichneten Körper**, und zwar **in Originalgröße**: Aus dem Schrägbild
  werden Eckenzahl, Höhe und Grundfläche zurückgerechnet (bei **Prisma und Pyramide** über die
  **waagrechte** Grundkante, die unverkürzt gezeichnet ist), und das Netz wird so groß daneben gelegt,
  dass **jede Kante genau so lang ist wie am Körper**. Die Grundkante des Prismas, die Höhe, die
  Vorderfläche des Quaders, der Grundkreis und die Mantellinie des Kegels lassen sich am Netz
  nachmessen und stimmen mit dem Körper überein – man kann es also gedanklich (oder auf Papier)
  zusammenfalten. Ein schlanker hoher Kegel bekommt dadurch einen **schmalen Sektor**, ein flacher
  einen fast vollen Kreis. **In die Tiefe** verkürzt das Schrägbild wie üblich: Dort zeigt das Netz
  die **wahre Länge** – die gezeichnete Tiefe wird dafür durch das eingestellte **Schrägmaß**
  geteilt; das gilt für die Tiefe des Quaders ebenso wie für die Länge des **liegenden Prismas**.
  Zieht man die **Tiefe** eines Prismas oder einer Pyramide auf, ist die Grundfläche **kein
  regelmäßiges Vieleck mehr** – das Netz zeigt dann genau diese gestreckte Grundfläche: Beim Prisma
  bekommt jede Seitenfläche ihre **eigene Breite**, bei der Pyramide ist jedes Mantel-Dreieck
  **unterschiedlich** und nicht mehr gleichschenklig (die Spitze steht ja über der Mitte, ihr Lot
  trifft die Grundkante also nicht mehr in deren Mitte). Alle Kanten passen weiterhin **paarweise
  zusammen**, das Netz lässt sich also wirklich zum gezeigten Körper falten. Das Netz bleibt
  **unverzerrt**; zieht man es anschließend größer, ändert sich nur die Darstellung.
  - **Flächen beschriften** (Schalter im Kontextmenü des Netzes): schreibt **Grundfläche**,
    **Deckfläche** und **Mantel** (beim Quader **Seitenflächen**) in die passenden Teilflächen,
    Schriftgröße über **Schrift −/+**.
- **Pfeilspitzen je Seite** (Kontextmenü beim Pfeil): zwei Zeilen – **Anfang** und **Ende** – mit je
  vier Möglichkeiten: **ohne Spitze · offene Spitze · gefüllte Spitze · Punkt**. Damit entstehen
  einfache Pfeile, Doppelpfeile, Vektorpfeile mit gefüllter Spitze und Strecken mit markiertem
  Anfangs- oder Endpunkt. Die zuletzt gewählte Kombination gilt auch für **neue** Pfeile. Ältere
  Doppelpfeile werden weiter richtig gezeichnet.
  **Beide Spitzen sind größer** geworden (offene und gefüllte). Die Linie endet außerdem
  **kurz vor der gefüllten Spitze**: Vorher lief sie
  bis zum Pfeilende durch, und ihr rundes Ende schaute vorne aus der Spitze heraus – stark vergrößert
  sah der Pfeil dadurch stumpf aus statt spitz.
  Im Kontextmenü stehen **Enden**, **Linie** und **Gefüllt** in derselben Spalte untereinander,
  ebenso die **− / +**-Knöpfe von **Schrift** und **Ecken**; der Regler für die **Transparenz** ist
  dadurch breiter geworden.
- **Gelber Formgriff** (wie in Word): Bei **Trapez, Parallelogramm und Drachenviereck** erscheint im
  ausgewählten Zustand zusätzlich zu den weißen Eckgriffen ein **gelber Punkt**, mit dem sich ein Detail der
  Figur verstellen lässt, ohne sie zu skalieren:
  - **Trapez** – Länge der **oberen parallelen Seite** (der Punkt sitzt auf der oberen linken Ecke).
  - **Parallelogramm** – **Neigung**, also die Verschiebung der zweiten Parallelen.
  - **Drachenviereck** – Höhe der beiden **symmetrischen Querecken**.
  Die **Raute** hat keinen gelben Punkt: Sie füllt ihren Rahmen immer ganz aus, ihre Diagonalen sind also
  genau Breite und Höhe des Rahmens – das lässt sich mit den Eckgriffen genauso einfach einstellen.
- **Roter Punkt bei Parallelogramm und Trapez:** Neben dem gelben Punkt sitzt oben in der **Mitte der
  oberen Seite** ein **roter Punkt**. Er **verschiebt die obere Seite waagrecht**, ohne ihre **Länge** und
  ohne die **Höhe** der Figur zu ändern – die untere Seite bleibt, wo sie ist, und der **Rahmen wächst
  mit**, wenn die obere Seite seitlich übersteht.
  - Beim **Trapez** entsteht so ein **schiefes Trapez** (bis zu 2,5 Grundseiten nach links oder rechts);
    der gelbe Punkt regelt weiterhin, **wie lang** die obere Seite ist.
  - Beim **Parallelogramm** neigt sich die Figur stärker oder schwächer, **ohne schmaler zu werden**;
    über die Senkrechte hinaus neigt sie sich auch **nach links**. Der gelbe Punkt neigt dagegen
    innerhalb des bestehenden Rahmens, die Seiten werden dabei also kürzer.
  Beim Ziehen steht neben dem Finger der aktuelle Wert (z. B. „Neigung 41 %" oder „Versatz 35 % der
  Grundseite"). Alle Werte sind **Verhältnisse**, bleiben beim Vergrößern und Drehen also erhalten, und
  werden mit dem Projekt gespeichert.
- Dazu kommen **Schrägbilder** von **Quader, Prisma, Pyramide, Zylinder und Kegel** (mit
  gestrichelten verdeckten Kanten). Bei **Prisma** (Standard: Dreiecksprisma) und **Pyramide** (Standard: vierseitig)
  legt man im **Kontextmenü** unter „Ecken der Grundfläche“ die Eckenzahl fest (3–12); die verdeckten Kanten werden
  jeweils passend gestrichelt. Im **Kontextmenü** lassen sich bei Vielecken (Rechteck, Quadrat, Dreiecke, Parallelogramm, Trapez,
  Raute, Drachenviereck, Sechseck, Vieleck) und bei Quader, Prisma und Pyramide **„Ecken beschriften“** (A, B, C …; Pyramidenspitze S,
  Quader ABCD unten/EFGH oben) und **„Seiten/Kanten beschriften“** (a, b, c …; im Dreieck liegt a gegenüber von A) einschalten.
  Die Beschriftung steht außen an der Figur, bleibt beim Drehen waagrecht und hat die Farbe der Form; ihre **Schriftgröße**
  stellt man daneben im Kontextmenü mit − / + ein. Neben dem Schalter **„Gefüllt"** steht im Kontextmenü ein
  **Regler „Transparenz"** (0–100 %, in 5er-Schritten): **0 % deckt ganz**, der Standard **80 %** entspricht der
  bisherigen zarten Füllung, **100 %** macht die Füllung unsichtbar. Der Regler wirkt sofort auf alle ausgewählten
  Formen; zieht man ihn bei ausgeschalteter Füllung, wird „Gefüllt" automatisch eingeschaltet.
  Beide Punkte erscheinen **nur bei Formen mit Innenfläche**. Bei **Linie, Pfeil, Gerade, Zirkelbogen
  und Kreis (Mittelpunkt + Radius)** sowie bei den **Körpern** fehlen sie, weil sie dort nichts bewirken. Der zuletzt
  eingestellte Wert gilt geräteweit für neu gezeichnete Formen. Eine Zeile darüber steht die **Linienart**:
  **durchgezogen · gestrichelt · gepunktet** (drei Knöpfe mit einer Musterlinie darauf). Sie gilt für
  **ausgewählte Freihandstriche und ebene Formen** – Hilfslinien lassen sich so nachträglich stricheln.
  Bei den **Körpern** (Quader, Prisma, Pyramide, Zylinder, Kegel) erscheint die Zeile **nicht**: Dort sind
  gestrichelte Linien schon für die verdeckten Kanten vergeben. Gestrichelte und gepunktete Striche werden
  in gleichmäßiger Stärke gezeichnet, die Druckstärke des Stifts wirkt nur bei durchgezogenen. Der **obere Teil des Kontextmenüs** ist dafür aufgeräumt:
  „Farbe", „Dicke/Größe" und „Gefüllt" beginnen in derselben Spalte, sodass Farbfelder, Stärken und Schalter genau
  untereinander stehen; die Farbfelder sind höher und haben mehr Luft zueinander (sauberer zu treffen), und eine feine
  Trennlinie setzt den allgemeinen Teil von den formabhängigen Einstellungen ab. Dort stehen „Ecken/Seiten beschriften"
  nebeneinander, und „Schrift: − + " teilt sich eine Zeile mit dem Knopf **„✎ Beschriftung"**.
  Alle im **Formen**-Popover. Ein **erneutes Tippen auf „Formen"**
  klappt die Auswahl wieder zu (das Werkzeug bleibt aktiv). Sind Formen-Auswahl und **Farbpalette**
  gleichzeitig offen, weichen sie einander aus, statt sich zu überdecken.
- **Glatte Striche:** Auch druckabhängige Striche (Apple Pencil) werden als **Kurven** gezeichnet –
  je Messpunkt ein kurzes Kurvenstück statt gerader Verbindungen. Schnell geschriebene Bögen zeigen
  dadurch keine Polygon-Ecken mehr, ohne zusätzliche Punkte (gleicher Speicherbedarf) und sogar
  etwas schneller als vorher.
- **Freihand → Form** (Schalter „Freihand erkennen" – im **Formen**-Menü **und** in
  **Einstellungen → Bedienung**; beide Schalter zeigen immer denselben Stand): Ist er an, werden mit dem
  **Stift** gezeichnete Kritzel beim Loslassen automatisch zu einer sauberen Form, wenn die Zeichnung
  eindeutig genug ist – sonst bleibt der Strich als Freihand stehen.
  - Die Erkennung zählt zuerst die **Ecken**: Sie vereinfacht den Zug, fasst dicht beieinander
    liegende Punkte zusammen und lässt nur echte Richtungswechsel (ab etwa 24°) als Ecke gelten.
    Dadurch wird der Startpunkt mitten auf einer Seite nicht mehr als zusätzliche Ecke gezählt –
    früher wurde daraus schon mal aus einem Dreieck ein Viereck.
  - **Drei Ecken → Dreieck mit genau den gezeichneten Ecken.** Ein schiefes oder rechtwinkliges
    Dreieck bleibt schief bzw. rechtwinklig; früher kam immer ein gleichschenkliges Dreieck im
    umgebenden Rechteck heraus.
  - **Vier Ecken:** Nur wenn alle Winkel nahe 90° liegen **und** die Seiten ungefähr waagrecht und
    senkrecht verlaufen, wird daraus ein **Rechteck**. Sonst bleibt die Figur als **Viereck** mit den
    gezeichneten Ecken stehen – Trapez und Raute werden also nicht mehr zum Rechteck gestaucht.
  - **Fünf und sechs Ecken** werden als Vieleck übernommen, aber nur, wenn das Vieleck den Zug
    wirklich besser trifft als eine Ellipse. Ein krakelig gezeichneter Kreis bleibt dadurch ein Kreis
    und wird nicht zum Achteck.
  - **Keine Ecken → Ellipse** (bzw. Kreis), ein offener gerader Zug → **Linie**.
  Farbe und Strichstärke werden übernommen, „Rückgängig" nimmt die Umwandlung
  zurück. Marker, Lineal-Striche und geglättete Strecken bleiben unberührt. Die Schalter „Gefüllt"
  und „Freihand erkennen" stehen kompakt direkt untereinander.
- **Freihand → gerade Strecke:** Beim normalen Schreiben am Ende einer Linie **kurz
  ruhig halten** → aus der Linie wird eine gerade Strecke (Anfang → gehaltener Punkt).
  Sonst bleibt es die Freihandlinie. In den **Einstellungen → Bedienung** lässt sich
  **„Linie gerade ziehen" ganz abschalten** (Standard: an) und die **Haltezeit** einstellen:
  **0,2 s bis 2 s**, Standard **0,7 s**. Kürzer heißt
  schneller, aber es passiert auch leichter aus Versehen beim langsamen Schreiben.
  (Als „ruhig" zählt dabei ein Wackeln bis 14 px.)
- **Kritzeln löscht** (Einstellungen → Bedienung, Standard **an**): Wer eine falsche Zahl
  ausbessern will, **streicht sie mehrfach durch** – hin und her wie mit dem Bleistift. Die Tafel
  erkennt das Gekritzel, löscht, was darunter liegt, und zeichnet den Kritzel selbst nicht.
  Erkannt wird ein Strich, der **mindestens viermal die Richtung wechselt** (waagrecht oder
  senkrecht, jeder Ausschlag mindestens ein Drittel der Kritzelbreite) und dabei **mehr als
  doppelt so weit läuft, wie sein Kasten groß ist**. Ein großes **W**, ein **m** oder ein
  Unterstrich hin und zurück reichen dafür **nicht**. Gelöscht wird nur, was der Kritzel zu
  **mindestens 62 %** abdeckt; findet er nichts, bleibt er ein ganz normaler Strich.
  **Eingebettete Werkzeuge, Bilder, PDF-Seiten und Folien bleiben immer stehen**, der Marker
  löscht nie, und **„Zurück" holt alles wieder**. Auf einer **Folie** löscht das Gekritzel nur
  deren eigene Beschriftung – was darunter auf der Tafel liegt, bleibt unberührt.
- **Folie** (Werkzeug bei den Schreibwerkzeugen): legt ein **durchsichtiges Blatt** auf die Tafel,
  das **immer ganz vorn** liegt – auch über Werkzeugen, Bildern und Dokumenten. Im **Schreibmodus**
  wird einfach darauf geschrieben (ein „Beschriften" wie beim Dokument braucht es nicht), und die
  Schrift **bleibt auf der Folie**: Verschiebt oder vergrößert man sie, wandert die Beschriftung mit.
  So lässt sich auch über einem **laufenden Werkzeug** etwas anstreichen, ohne das Werkzeug zu
  verändern – während „Objekt bedienen" läuft, nimmt die Folie den Stift an, daneben bleibt das
  Werkzeug bedienbar. Auch **verschieben und größer ziehen** lässt sie sich bei laufendem Werkzeug:
  einfach in den **Auswahl-Modus** wechseln, „Objekt bedienen" darf dabei anbleiben. Der **grüne
  Rand** zeigt, wie weit die Folie reicht; an den **dickeren abgerundeten Ecken** lässt sie sich
  größer und kleiner ziehen, gegriffen wird sie irgendwo in der Fläche. Der **Radierer** nimmt auf
  der Folie nur ihre eigene Schrift weg – wie beim beschrifteten Dokument den berührten Strich ganz.
  Im **Kontextmenü** stehen **Farbe** und ein Regler für die **Transparenz** (100 % = ganz klar,
  0 % = **deckend** – damit lässt sich etwas **abdecken** und später aufdecken), dazu
  **„Auf Tafel legen"** (Folie samt Beschriftung wird als Bild auf die Tafel gelegt, die Folie
  ist danach wieder frei), **„Kopieren"** (dasselbe Bild in die Zwischenablage) und
  **„Beschriftung löschen"**. Umgekehrt macht **„⬚ → Folie"** im Kontextmenü eines **Dokuments
  oder Bildes** aus der angezeigten Seite eine Folie: **Weiß wird durchsichtig**, Schrift, Linien
  und farbige Flächen bleiben stehen (ab fast weiß verschwindet alles, darunter wird weich
  ausgeblendet, damit die Buchstabenränder nicht ausfransen). Daneben steht
  **„🎨 → Folie (Farbe tippen)"**: Damit wird **irgendeine andere Farbe** durchsichtig – nach dem
  Antippen des Knopfes einmal **im Bild auf die Farbe tippen**, die verschwinden soll (zum Beispiel
  der blaue Hintergrund einer Folienvorlage). Alles, was dieser Farbe nahe kommt, wird
  durchsichtig, der Rest bleibt; ein Tipp neben das Bild bricht ab. So lässt sich ein Arbeitsblatt
  über ein laufendes Werkzeug legen – man sieht beides zugleich. Vorhandene Notizen kommen mit,
  „Zurück" holt das Dokument wieder. Im **Vollbild** gibt es die Folie im **☰-Menü der Pille**
  („⬚ Folie") – damit lässt sich **über jedem Vollbild** etwas anschreiben, auch über Werkzeugen,
  die sonst kein „Beschriften" kennen. Beim Verlassen des Vollbilds bleibt die Folie mit allem,
  was darauf steht, auf der Tafelseite liegen.
- **Konstruktionswerkzeuge:** **Kreis** (erster Punkt = Mittelpunkt – bleibt als Punkt sichtbar –,
  aufziehen = Radius, live angezeigt) und **Gerade** (zwei Punkte ziehen, loslassen → Gerade
  durch beide Punkte)
- **Pfeil** (Werkzeug): Pfeile ziehen. Im Kontextmenü steht unter **„Pfeilspitze"**, ob der Pfeil
  **→ ein Ende** oder **↔ beide Enden** mit einer Spitze bekommt (Doppelpfeil, z. B. für Abstände
  und Zuordnungen). Die zuletzt gewählte Form gilt gleich für den nächsten Pfeil.
- **Koordinatensystem** (Werkzeug): fügt ein **transparentes** Achsenkreuz mit x/y-Achsen-
  beschriftung und Zahlenskala als bewegliches Objekt ein – man kann direkt darauf zeichnen. Im
  Kontextmenü lässt sich der **x- und y-Bereich** (Ausschnitt) über **＋/−-Buttons** einstellen sowie
  **Gitterlinien** und **Achsenbeschriftung** ein-/ausschalten (Gitter standardmäßig **aus** – meist
  reicht das Karogitter des Hintergrunds), einen **Hintergrund** (Schalter + Farbwähler, Standard weiß;
  aus = transparent wie bisher) sowie die **Schriftgröße der Beschriftung** (＋/−). Achsen
  An jeder Zahl sitzt ein **kleiner Teilstrich** quer über der Achse, so dass die Skala auch ohne
  Gitter gut ablesbar ist. Achsen
  sind kräftig mit großen Pfeilspitzen und gut lesbaren Beschriftungen: Der Achsenname steht
  **unter der x-Achse** bzw. **links neben der y-Achse**, mit deutlichem Abstand zu den Zahlen. An den
  **Pfeilspitzen bleibt die letzte Zahl weg** (die Beschriftung hört eine Einheit vorher auf), und
  Zahlen, die dem Achsennamen zu nahe kämen, entfallen ebenfalls.
  Das Kontextmenü ist kompakt: x- und y-Bereich je eine Zeile, darunter die vier Schalter
  **Gitter · Beschriftung · Einheit = 1 cm · Am Karo** als Raster, dann Schrift und zuletzt
  Hintergrund mit Farbfeld und **✎ Namen**.
  Beide Schalter – **Einheit = 1 cm** und **Am Karo** – sind **von Haus aus an**: Ein neu eingefügtes
  Koordinatensystem ist also sofort maßstabsgetreu und liegt auf dem Karo (10 × 10 Einheiten = 10 × 10 cm).
  - **1 Einheit = 1 cm:** Damit wird das Achsenkreuz **maßstabsgetreu** – eine Einheit ist genau ein
    Zentimeter, also mit **Lineal und Geodreieck nachmessbar** (die Achsen heißen dann „x in cm" und
    „y in cm", sofern sie noch x und y hießen). Zieht man das Objekt größer, bleibt der Maßstab
    erhalten und der **Achsenbereich wächst** stattdessen mit.
  - **Am Karo einrasten:** Liegt auf dem Tafelblatt ein **Karomuster**, springen **Ursprung und
    Einheiten genau aufs Karo** – eine Einheit wird ein ganzes Vielfaches der Kästchenweite (bei
    5-mm-Karo und cm-Einheiten also zwei Kästchen), und das Achsenkreuz rastet beim Verschieben
    immer wieder auf einem Gitterkreuz ein. So passen gezeichnete Punkte, Karo und Achsen zusammen.
    Ohne Karomuster ist der Schalter blass und weist beim Antippen darauf hin.
- **Zahlenstrahl** (im Formen-Popover): waagerechter Strahl mit Pfeilspitze, Teilstrichen und Zahlen
  als bewegliches Objekt. Im Kontextmenü einstellbar: **Beginn, Ende, Beschriftungsintervall**
  (0,1 bis 1000), **Zahlen an/aus** sowie **Schriftgröße, Fett und Kursiv**; **Farbe und Liniendicke**
  kommen aus den Farbpunkten bzw. „Dicke/Größe" oben im selben Kontextmenü. Wird die Teilung sehr fein,
  bleiben alle Striche stehen, aber nur jede n-te Zahl wird beschriftet, damit nichts überlappt.
  - Wie beim Koordinatensystem gibt es die Schalter **Einheit = 1 cm** und **Am Karo** – beide
    **von Haus aus an**. Eine Einheit ist dann genau ein Zentimeter (mit dem Lineal nachmessbar),
    **Null und Teilstriche liegen auf dem Karo**, und der Strahl rastet beim Verschieben wieder darauf
    ein. Zieht man ihn breiter, bleibt der Maßstab erhalten und der **Zahlenbereich wächst**
    stattdessen mit (aus 0–10 wird z. B. 0–13). Ohne Karomuster auf dem Tafelblatt ist „Am Karo"
    blass und weist beim Antippen darauf hin.
- **Lineal** und **Geodreieck:** über ihren Knopf einblenden – mit **cm-/mm-Skala und Zahlen**. Über das
  kleine **⚙-Feld auf dem Werkzeug** öffnet sich ein Menü für **Länge bzw. Größe (8–40 cm), Millimeter
  an/aus, Zahlen an/aus und Farbe** (unten schließt ein **„Schließen"-Knopf** das Menü);
  stimmen die Zentimeter auf einem Gerät nicht (z. B. Windows-Tablet mit anderer Anzeigeskalierung),
  lässt sich der **Maßstab** in den Einstellungen → Tafelblatt kalibrieren (siehe unten);
  voreingestellt sind **Lineal 19 cm** und **Geodreieck 15 cm**, jeweils **mit Millimeter-Skala**;
  die Einstellungen bleiben geräteweit gespeichert. Sie **bleiben aktiv**, während der
  Stift zeichnet. Mit dem Finger am **unteren** Teil verschieben / am **Dreh-Griff** drehen – beim
  Lineal sitzt er in der Ecke, beim Geodreieck **rund 1 cm unterhalb der Spitze**, also im Dreieck
  drin, wo er sich auch dann noch fassen lässt, wenn die Spitze an den Rand stößt. Mit dem Stift
  **an einer Kante** entlang entsteht eine saubere gerade Linie – beim Geodreieck **an allen drei
  Kanten**, also auch an den beiden kurzen (45°-)Kanten.
  **Prozentlineal:** Der Schalter **„Prozent 0–100 %"** im ⚙-Menü ersetzt die Zentimeter durch eine
  **Prozentskala**, die immer **von 0 % am linken bis 100 % am rechten Ende** läuft (Zehnerschritte
  beschriftet – erst bei einem sehr kurzen Lineal nur jede 20. oder 50. Marke, damit die Zahlen nicht
  übereinanderlaufen; „Feinstriche" schaltet 2-%- bzw. 5-%-Striche dazu). Dafür bekommt das Lineal **rechts
  einen zweiten Griff mit ↔**: Damit lässt sich seine **Länge stauchen und strecken** (3–80 cm),
  wobei die **0 %-Marke stehen bleibt** – so legt man die 100 % auf eine vorgegebene Strecke
  (Säule, Strecke an der Tafel, Bildbreite) und liest daran direkt Prozente ab. Der **Dreh-Griff**
  rückt dabei ein Stück nach innen, damit sich die beiden Griffe nicht in die Quere kommen.
  **Ausrichten und Schrift:** Im ⚙-Menü beider Werkzeuge stehen **drei Knöpfe in einer Zeile** –
  **„waagrecht"** (legt Lineal bzw. Geodreieck exakt waagrecht), **„senkrecht"** (exakt senkrecht)
  und **„⟳ 90°"** (dreht **aus der jetzigen Lage** um 90° weiter, eine Schräglage bleibt dabei
  erhalten) – sowie **A− / A+ für die
  Schriftgröße der Beschriftung** (8–22 px). Damit die Zahlen dabei **auf dem Werkzeug bleiben**, wird
  automatisch **jede zweite, fünfte oder zehnte Zahl** beschriftet, sobald die Schrift für den
  Strichabstand zu groß wird; beim Geodreieck entfallen zusätzlich die Zahlen, für die in der
  schmaler werdenden Spitze kein Platz mehr ist, und die Winkelzahlen wachsen mit.
  Das Geodreieck hat
  eine **Winkelskala (0–180°)**, eine Lot-Linie, eine **innenliegende cm-Skala**, deren **Null in der
  Mitte der langen Seite** liegt und die nach links und rechts hochzählt (wie beim echten Geodreieck), und
  **Parallelen zur längsten Seite** (zum Zeichnen von Parallelen).
- **Winkel zeichnen (Geodreieck):** mit dem Stift **mindestens 1 Sekunde in der Mitte der langen Seite**
  (dem Scheitelpunkt) ruhig halten – danach lässt sich von dort eine **gerade Linie über die Winkelskala**
  ziehen. Der **aktuelle Winkel zur Kante** wird dabei laufend angezeigt (α = …°) und die Linie rastet
  auf **ganze Grad** ein, sodass der gezeichnete Winkel genau dem angezeigten Wert entspricht.
- **Zirkel** (Werkzeug): Kreisbögen in **zwei Schritten** – **1)** Mittelpunkt antippen und
  Radius aufziehen, loslassen (der Radius wird gefixt, ein gestrichelter Kreis bleibt als
  Hilfe stehen); **2)** einmal herumziehen, um den Bogen zu zeichnen. Radius/Winkel live.
- **Scheinwerfer:** Größe und **Form** des Spots mit **zwei Fingern** einstellen – **waagrecht**
  aufgezogen wird er nur **breiter**, **senkrecht** nur **höher** (also ellipsenförmig, gut für eine
  Zeile oder eine Spalte), **diagonal** wächst bzw. schrumpft der ganze Fleck. Die Richtung wird beim
  Aufsetzen der Finger festgelegt und wechselt während des Ziehens nicht. Beim erneuten Einschalten
  ist der Spot wieder rund. In den **Einstellungen → Bedienung** lässt sich wählen, ob der
  Lichtfleck ein **Kreis bzw. eine Ellipse** ist (wie bisher) oder ein **Rechteck** – der Kasten
  rahmt eine Textzeile, einen Absatz oder eine einzelne Aufgabe genauer ein. Beide Formen werden
  mit denselben Gesten aufgezogen, die Einstellung bleibt auf dem Gerät gespeichert.
- **Lupe im Scheinwerfer** (Einstellungen → Bedienung, Schalter **„Lupe"**): Ist sie an, zeigt der
  Lichtfleck seinen Ausschnitt **vergrößert**. Neben dem Fleck steht dann ein **senkrechter Regler**
  für die Vergrößerung von **1-fach bis 6-fach**; der eingestellte Wert steht als „2,0×" darüber.
  Bei 1-fach sieht alles aus wie ohne Lupe. Der Ausschnitt wird **neu gezeichnet**, nicht das
  Tafelbild vergrößert – Schrift, Striche und Figuren bleiben dadurch **scharf**, auch bei 6-fach.
  Der Punkt unter der Mitte des Flecks bleibt beim Vergrößern stehen, sodass man mit dem Finger
  oder der Maus über die Tafel fährt und die Lupe mitwandert. Der Regler bewegt den Fleck nicht,
  solange man an ihm zieht. Form (Kreis oder Rechteck) und Größe gelten wie gehabt, die Lupe
  übernimmt beides. Einstellung und Vergrößerung bleiben auf dem Gerät gespeichert.
- **Laserpointer – Nachleuchten einstellbar** (Einstellungen → Bedienung): Wie lange die Leuchtspur
  hinter dem Punkt stehen bleibt, ist in Schritten von **0,1 s bis 3 s** wählbar (Standard 0,7 s).
  Länger heißt: Die Klasse sieht den ganzen gezeigten Weg; kürzer heißt: nur den Punkt selbst.
- **Endlose Seite:** beliebig nach unten/rechts weiterschreiben – mit dem Finger schieben
  (bzw. Pencil schreibt, Finger schiebt) oder am Desktop mit dem Mausrad/Trackpad scrollen
- **Tabellenkalkulation** einfügen (eigene Seite): Zellbezüge **relativ (A1) und absolut ($A$1)**,
  Grundrechenarten, Potenz `^`, `sqrt`, `sin`, `cos` (Bogenmaß); Kopieren/Einfügen passt
  relative Bezüge an. Die Tabelle wird im Projekt gespeichert. Neu: Formel **`=zufallszahl(1;6)`** (ganze Zufallszahl im Bereich; ohne Klammern 0–1), ein **✓-Button** neben der Eingabezeile übernimmt die Eingabe (wie Enter), und im Kontextmenü lassen sich **Schriftgröße, Fett und Kursiv** für Zellen und Spalten-/Zeilenköpfe einstellen.
- **Schriftgröße vieler Werkzeuge im Kontextmenü einstellbar** (＋/−): Tabelle, Funktionsplotter,
  Vierfeldertafel, Baumdiagramm, Wahrscheinlichkeitsrechner und Stellenwerttafel. Neben ＋/− gibt es dort jeweils einen Button für **Fett (F)** und **Kursiv (K)** – auch beim Koordinatensystem und der Tabellenkalkulation. „Fett" wirkt auch auf Teile, die ohnehin schon halbfett sind (Tabellen-/Spaltenköpfe, Ereignisnamen, Summenzeile, Ergebniszeile): sie werden dann noch kräftiger gesetzt.
- **Im Kontextmenü steht nur, was auch etwas bewirkt:** **Fett (F)** und **Kursiv (K)** erscheinen
  nur bei Werkzeugen, die beides kennen – beim **Einheitenumrechner**, beim **Induktions-Werkzeug**,
  bei **Bild beschriften** und beim **interaktiven Video** gibt es deshalb nur noch ＋/− für die
  Schriftgröße. Beim **Funktionsplotter** hängen **Farbe** und **Dicke/Größe** am Reiter: Im Reiter
  **Graph** stehen beide (sie gelten für die gerade gewählte Funktion), in **Tabelle** und
  **Maschine** nur die Farbe, und in den Reitern **Transformationen** und **Modellieren** keines von
  beiden – dort zeichnet der Plotter mit seinen eigenen Farben (im Reiter **Modellieren** wählt man die
  Farbe des Modellgraphen über den **Farbkreis vor dem Term**).
- Beim Wechsel auf die **Schreibwerkzeuge** ist immer der **Stift** aktiv.
- **Diagramme aus der Tabelle:** einen **Zellbereich markieren** (mit gedrücktem Finger/Maus über
  die Zellen ziehen) und auf **„📊 Diagramm"** tippen – die markierten Zahlen werden wahlweise als
  **Säulendiagramm**, **Liniendiagramm**, **Kreisdiagramm** oder **Boxplot** (mit Min/Q₁/Median/Q₃/Max)
  angezeigt. Bei zwei markierten Spalten (bzw. Zeilen) dient die erste als **Beschriftung**, die zweite
  als Werte.
  - **Liniendiagramm – auch mit mehreren Linien:** Markiert man **mehrere Spalten**, wird die erste zur
    x-Achse und **jede weitere zu einer eigenen Linie**; der Name einer Linie steht in der Zelle über
    dem Bereich und erscheint in der **Legende**. Unter „⚙ Achsen" lassen sich mehrere Wertebereiche
    auch eintippen, **mit Strichpunkt getrennt** (`B14:B314;H14:H314`). Sind die Rubriken **Zahlen**,
    bekommt die x-Achse einen **echten Maßstab** (passende Teilstriche statt gleicher Abstände) – so
    entsteht aus zwei Spalten x und y ein richtiges Funktions- oder Bahndiagramm. Bis 40 Punkte je
    Linie werden die Messpunkte zusätzlich als Kreise gesetzt.
  - Im **Säulendiagramm** entfallen bei sehr vielen Säulen (langen Messreihen) die Zahlen über den
    Säulen, und beschriftet wird nur noch jede n-te – so bleibt auch eine Reihe mit 300 Werten lesbar.
  Im **Säulen- und Liniendiagramm** öffnet **„⚙ Achsen"** zusätzlich die Achsen-Einstellungen: **Rubriken (x)** und
  **Werte (y)** lassen sich als eigene Bereiche festlegen – entweder eintippen (z. B. `A1:A8`) oder über
  **„Markieren"**: das Diagramm blendet sich kurz aus, man markiert den Bereich in der Tabelle und tippt
  auf **„Übernehmen"**. Dazu kommen **Achsentitel** für x und y sowie **Start- und Endwert der senkrechten
  Achse** (leer = automatisch, „Auto" setzt beides zurück).
  Mit **A− / A+** im Diagrammkopf lässt sich die **Schriftgröße der Diagrammbeschriftung** einstellen
  (Achsen, Rubriken, Werte, Titel, Legende); die Ränder wachsen automatisch mit.
- **Tabellen-Schrift und Spaltenbreite:** Wird die Schrift der Tabelle mit A+ vergrößert, werden die
  **Spalten (und die Zeilennummern-Spalte) automatisch mitbreiter**; beim Verkleinern gehen sie auf
  die gewohnte Breite zurück. Selbst gezogene Spaltenbreiten bleiben dabei im gleichen Verhältnis.
- **Formeln durch Ziehen ausfüllen:** unten rechts an der markierten Zelle/Auswahl sitzt ein kleines
  blaues **Ausfüllkästchen** – nach unten oder zur Seite ziehen füllt die Formel/den Wert in die
  überstrichenen Zellen; **relative Bezüge (A1) werden angepasst, absolute ($A$1) bleiben fest**
  (touch-optimiert fürs iPad).
- **Tabelle (als Objekt):** im Kontextmenü **Zeilen-, Spalten-**, **Schrift-** und **Linienstärke**
  per ＋/− einstellbar.
- **Finger-Modus (Tabelle):** Umschalter **„👆 Auswählen ⇄ ✋ Scrollen"** oben in der Tabelle.
  Standard **Auswählen** – der Finger markiert Bereiche und bedient das Ausfüllkästchen (statt zu
  scrollen); zum Blättern großer Tabellen einmal auf **Scrollen**. (Voraussetzung: oben
  **„Einbettungen bedienen"** aktiviert; der Stift funktioniert in beiden Modi.)
- **Import & Einfügen (Tabelle):** Button **„📥 Import"** liest **CSV**- (Komma/Semikolon/Tab,
  auch Anführungszeichen) oder **Excel-Dateien (.xlsx)** ein (offline; ab A1). Button **„📋 Einfügen"**
  fügt tabellarische Daten **aus der Zwischenablage** (z. B. aus Excel/Sheets kopiert) ab der
  aktuellen Zelle ein. (Altes `.xls` bitte vorher als `.xlsx` oder CSV speichern.)
- **Wissenschaftlicher Taschenrechner** (Werkzeug): + − × ÷, Klammern, `xʸ`, √, sin/cos/tan,
  ln/log, π, e, **Ans** (letztes Ergebnis), **Binomialkoeffizient** `nCr(n;k)` (Taste „nCr“, Semikolon-Taste für das zweite Argument, z. B. nCr(49;6) = 13983816),
  `x²`, **⇧ Shift** für die Umkehrfunktionen (sin⁻¹, cos⁻¹, tan⁻¹, eˣ, 10ˣ, **1/x** aus xʸ – hängt ^(-1) an, n-te Wurzel ⁿ√ als root(n;x) – z. B. root(3;27) = 3; Shift gilt für einen Tastendruck, im DEG-Modus kommt sin⁻¹ in Grad). Nach „=“ beginnt eine Zahl/Funktion/Ans eine neue Rechnung, ein Rechenzeichen rechnet mit Ans weiter. **Iteration:** erneutes „=“ wiederholt die letzte Rechnung mit dem neuen Ans (z. B. 5 = , Ans+1/Ans = = = …); die letzte Rechnung steht klein über der Anzeige; ⌫ löscht Funktionsnamen und Ans am Stück
  und **Fakultät** `n!`, umschaltbar **DEG/RAD**. Tastenanordnung: C ( ) ⌫ · ⇧ Shift x² xʸ √ · sin cos tan π · ln log n! nCr · Ziffernblock (0 , e +) · ; Ans S⇔D =; **DEG/RAD** als Umschalter oben rechts über der Anzeige. **Exakte Ergebnisse** (Taste **S⇔D** bzw. Schalter „exakt/dezimal“ über der Anzeige, wird gemerkt): Brüche (1/3+1/4 = 7/12), Vielfache von π (sin⁻¹(0,5) = π/6), Wurzelterme (cos(π/6) = √3/2, √8 = 2√2, (1+√5)/2); nicht erkennbare Zahlen (e, ln 2, sin 1) bleiben Dezimalzahlen. π und √ dürfen ohne Malpunkt stehen (2π/3, 2√3), sodass exakte Ergebnisse weiterbearbeitet werden können. **Dezimaltrennzeichen ist das Komma** (Ergebnisse z. B. 5,2), das **Semikolon** trennt Argumente (nCr(n;k), root(n;x))
- **Aufnahme** (Werkzeug): nimmt die Tafelfläche **mit Ton** auf, direkt abspielbar (echtes
  H.264-**MP4**, sonst WEBM) und speicherbar. Während der Aufnahme **verschwindet das Fenster**;
  oben in der Mitte bleibt nur ein rotes **„■ Aufnahme stoppen"** mit laufender Zeit. Die Statuszeile
  Mit **„🎙 Nur Ton"** lässt sich auch **nur eine Tonaufnahme** machen (ohne Bild): danach anhören und
  entweder **auf die Tafel legen** (Audioplayer als bewegliches Objekt) oder als **Datei speichern**
  (.m4a bzw. .webm). Wie Videoclips gelten Tonaufnahmen nur für die laufende Sitzung; im Kontextmenü
  des Objekts steht „🎙 Ton speichern". Mit **„🗑 Verwerfen"** lässt sich eine Aufnahme direkt im
  Fenster wieder löschen (bereits auf der Tafel abgelegte Aufnahmen bleiben davon unberührt). Die Statuszeile
  sagt, ob **mit Ton** aufgenommen wird (bei verweigertem Mikrofon läuft die Aufnahme stumm weiter).
  Nach dem Stoppen prüft die Tafel die fertige Datei und schreibt in die Statuszeile, ob wirklich eine
  **Tonspur** drin ist – steht dort „mit Ton" und man hört trotzdem nichts, liegt es am Gerät
  (iPad: Lautstärke bzw. Stummschalter im Kontrollzentrum).
- **Screenshot** (Werkzeug, direkt vor der Aufnahme): nimmt einen **Ausschnitt der Tafelfläche** auf. Vorher
  wählt man im Fenster das **Ziel** (auf die Tafel legen · in die Zwischenablage · als PNG
  speichern) und die **Form**: **Rechteck, Oval oder Lasso**. Danach den Bereich ziehen – der Rest des
  Bildschirms wird abgedunkelt; „Abbrechen" (oder Esc) bricht ab. Bei Oval und Lasso ist alles außerhalb
  der Form transparent. Leisten und eingebettete Web-/Video-Seiten sind nicht im Bild.
- **Projekte / Klassen** (Einstellungen): mehrere Projekte (z. B. „Mathe 6a", „Physik 11c")
  anlegen, **umbenennen**, dazwischen **wechseln** und **schließen**. Jedes Projekt hat eigene
  Seiten **und** eine eigene Klassenliste. Alles wird automatisch im Browser gesichert.
  Gespeichert wird in der **IndexedDB** des Browsers (genug Platz auch für Fotos und PDF-Seiten; ältere Projekte
  aus dem kleinen localStorage werden beim ersten Öffnen automatisch übernommen). Eingefügte Fotos werden auf
  höchstens 2400 px an der langen Seite verkleinert. Scheitert das Speichern trotzdem, erscheint ein Hinweis
  (dann über „Speichern“ als Datei sichern). Nach dem Zurückwechseln aus einer anderen App prüft die Tafel
  die Bildschirmgröße nach, damit die Zeichenfläche wieder den ganzen Bildschirm füllt.
  **„Speichern und schließen"** sichert das Projekt zuerst als `.tafel`-Datei und entfernt es
  danach (nach Rückfrage) aus der App – später einfach über „Laden" wieder öffnen.
- **Reihen automatisch fortsetzen:** Zwei (oder mehr) Zellen markieren und am kleinen Quadrat unten
  rechts ziehen – `1;2` wird zu `3;4;5 …`, `5;10` zu `15;20 …`, auch rückwärts, nach rechts und mit
  Kommazahlen. Auch Text mit Zahl (`Gruppe 1` → `Gruppe 2 …`) wird fortgesetzt; ein **einzelner Wert**
  und **Formeln** werden wie bisher kopiert (Formeln mit angepassten Bezügen).
- **Zeilenzahl** wählbar (60 / 100 / 200 / 500 / 1000) über das Auswahlfeld in der Leiste; beim Import
  oder Einfügen größerer Datenmengen wächst das Blatt automatisch mit. Die Einstellung wird im Projekt
  gespeichert.
- **Solange eine Formel offen ist**, gehört jeder Tipp auf eine Zelle zur Formel – die Eingabe wird
  dabei nie beendet. Tippt man direkt hintereinander auf zwei Zellen, wird der Bezug **ersetzt**.
  Beendet wird die Formel mit **✓** (Leiste), **„✓ Fertig"** (Formel-Tastatur) oder **Enter**;
  **Esc** verwirft die Eingabe. Danach wählt ein Tipp wieder ganz normal Zellen aus.
- **Zellen und Bereiche mit dem Finger übernehmen:** Beginnt man eine Formel (`=` oder `=summe(`),
  setzt ein **Antippen** einer Zelle deren Bezug ein (`=A3`, dann normal weitertippen: `+5`), und
  **Streichen** über mehrere Zellen setzt den Bereich (`A1:A7`) ein – auch beim Antippen eines Spalten- oder
  Zeilenkopfes (ganze Spalte/Zeile). **Kopfzelle antippen** markiert die ganze Spalte bzw. Zeile
  (Ziehen über mehrere Köpfe markiert mehrere), und der **rechte Rand einer Kopfzelle** lässt sich
  ziehen, um die **Spaltenbreite** zu ändern (Doppeltipp = Standardbreite). Breiten werden im Projekt
  gespeichert und aus **Excel-Dateien** mit übernommen. Während des Tippens werden **alle in der Formel
  verwendeten Zellen und Bereiche farbig umrandet** (jeder Bezug in einer eigenen Farbe) – und der
  **Bezug in der Formel selbst erscheint in derselben Farbe**, in der Eingabezeile wie in der Zelle.
- **Formeln:** Grundrechenarten, Klammern, `^`, Zellbezüge relativ und absolut (`A1`, `$A1`, `A$3`,
  `$A$3` – beim Ausfüllen wird nur der nicht festgehaltene Teil angepasst). Dezimalzahlen mit Komma
  oder Punkt (`=runden(2,345;2)`), Argumente mit `;` trennen.
  - **Rechnen:** SUMME, MITTELWERT, PRODUKT, MIN, MAX, ANZAHL, WURZEL, POTENZ, ABS, EXP, LN,
    LOG (auch mit Basis: `=log(8;2)`), SIN/COS/TAN, GRAD, BOGENMASS, PI, E
  - **Runden & ganze Zahlen:** RUNDEN(x;Stellen), AUFRUNDEN, ABRUNDEN, GANZZAHL, REST, GGT, KGV
  - **Statistik:** MEDIAN, MODALWERT, SPANNWEITE, VARIANZ / VARIANZEN, STABW / STABWN,
    QUARTIL(Bereich;0–4), QUANTIL(Bereich;p)
  - **Bedingungen:** Vergleiche `= <> < <= > >=`, WENN(Bedingung;dann;sonst) – auch mit Text
    (`=wenn(A1>=50;"bestanden";"durchgefallen")`), UND, ODER, NICHT, WAHR, FALSCH
  - **Zählen/Zufall:** ZÄHLENWENN(Bereich;Kriterium) – Zahl, Vergleich (`">3"`) oder Text (`"ja"`);
    ZUFALL(), ZUFALLSZAHL(a;b), ZUFALLSBEREICH(a;b)
  - **Leere Zellen und Texte** werden in Bereichen übersprungen: `=mittelwert(A1:A100)` rechnet nur
    mit den gefüllten Zellen.
  - **Formel-Tastatur** (Knopf **⌨**): blendet unten ein Tastenfeld ein, das aufs Formelschreiben
    zugeschnitten ist – Ziffern, `= + − × ÷ ^ ( ) ; : , < > ≥ ≤ ≠`, Rücktaste, Cursor ◀ ▶, „✓ Fertig"
    (übernimmt und springt eine Zeile tiefer) und eine Reihe fertiger Funktionen (SUMME, MITTELWERT,
    WENN, ZÄHLENWENN …), die gleich mit `=` und Klammer eingesetzt werden. Solange sie offen ist,
    bleibt die **Systemtastatur zu**, und die Tabelle rutscht nach oben, damit nichts verdeckt wird.
    Zellbezüge tippt man weiter direkt im Blatt an – ideal fürs iPad ohne Tastatur. Für Texte
    (z. B. Tabellenköpfe) schaltet die Taste **ABC** auf die gewohnte Systemtastatur um – mit
    Umlauten, Diktat und Autokorrektur; der Knopf **⌨** holt die Formeltasten wieder zurück.
    Die **$-Taste** schaltet den Bezug am Cursor durch `A1 → $A$1 → A$1 → $A1` (wie F4 in Excel).
  - **Namen für Zellen und Bereiche:** oben links auf die Zellbezeichnung tippen und einen Namen
    vergeben (leer lassen = entfernen). Danach rechnet man damit wie mit einer Variablen:
    `=Preis*MwSt`, `=summe(Werte)`. Namen sind **immer fest** – beim Ausfüllen wandern sie nicht mit
    (relative Bezüge wie `A1` dagegen schon). Sie werden in der Formel genauso farbig markiert wie
    Zellbezüge und mit der Tabelle gespeichert.
  - **Rückgängig / Wiederherstellen** (↶ ↷ in der Leiste, auch ⌘Z / Strg+Z bzw. ⇧⌘Z).
    Es wirkt auf **alle Änderungen an den Objekten einer Seite**: Schreiben, **Radieren**,
    Löschen, Einfügen, Duplizieren, Gruppieren/Lösen, Ebenen-Wechsel und „Seite leeren"
    (bis zu 40 Schritte je Seite). Auch das **Verschieben, Skalieren und Drehen** von Objekten
    wird zurückgenommen – mit dem Finger, an den Eckgriffen und mit der Zwei-Finger-Geste:
    Wer im Auswahl-Modus statt der Seite aus Versehen etwas Geschriebenes verschiebt, holt es
    mit einem Tipp auf ↶ zurück. Ein Schritt entsteht erst, wenn wirklich gezogen wird
    (die ersten drei Punkte gelten noch als Tippen) – ein Antippen zum Auswählen legt also
    keinen leeren Schritt an.
  - **Schriftgröße** direkt im Werkzeug über **A− / A+**.
  - **Datei-Menü** (📁): **Neu** (leere Tabelle – setzt auch Spaltenbreiten, Schriftgröße und
    Zeilenzahl zurück), **Vorlage einfügen** (siehe unten), **Öffnen** (eigene `.json`-Tabelle, CSV, Excel),
    **Tabelle speichern** (`.json` mit Formeln, Spaltenbreiten, Zeilenzahl), **Als CSV speichern**
    (Semikolon, deutsche Kommazahlen – öffnet sich direkt in Excel), **Aus Zwischenablage einfügen**,
    **Alles löschen**.
  - **Vorlagen** (📁 → *Vorlage einfügen …*): einundzwanzig fertige Blätter, **jedes bringt sein Diagramm
    schon mit** – ein Tipp auf „📊 Diagramm" zeigt ohne weiteres Markieren die passende Kurve
    (Diagrammart, Bereiche und Achsentitel stecken in der Vorlage). Mehrere Linien, wo der Vergleich
    etwas bringt: gerechnete und exakte Lösung, Mutter- und Tochterkerne, beide Geraden, Spannung am
    Kondensator und am Widerstand. Jedes Blatt hat außerdem ein **kleines Sinnbild**
    in der Auswahl (gezeichnet im Code, also auch offline da), Überschrift, den
    **Eingabewerten oben** (Masse, Zinssatz, Startwert …) und der Tabelle darunter; die Formeln
    greifen mit **absoluten Bezügen** auf die Eingaben zu, damit sich alles durch Ändern einer
    einzigen Zelle neu rechnet. Unter jeder Tabelle stehen ein bis vier Sätze, was man daran sieht.
    Eine Vorlage ersetzt den Inhalt (Rückfrage) und lässt sich mit **↶** wieder zurücknehmen.
    - **Heron: Wurzel ziehen** (Mathe 9/10) – Mittelwert aus x und a/x, daneben der Fehler zu √a.
      Nach fünf Schritten stimmen alle angezeigten Stellen.
    - **Newton-Verfahren** (Mathe 11/12) – xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ) für f(x) = x³ − 2x − 5;
      Funktion und Ableitung stehen als Formel in den Spalten C und D und sind austauschbar.
    - **Fallschirmsprung** (Physik 10/11) – **Methode der kleinen Schritte** mit Luftwiderstand ~ v²:
      a = g − k/m · v², Δt = 0,1 s, 150 Schritte. Der Schirm **öffnet sich in zwei Sekunden**
      (k wächst von 0,25 auf 25 kg/m), die Geschwindigkeit fällt von 50 m/s auf 5,6 m/s.
      Gerechnet ohne Zwischenschritt von Hand: Endgeschwindigkeit frei 56,0 m/s, am Schirm 5,60 m/s.
      Eine Zeile unter der Tabelle warnt vor zu großer Schrittweite – mit Δt = 1 s wird v tatsächlich
      negativ und das Verfahren entgleist (geprüft).
    - **Raketenstart und Flughöhe** (Physik 10/11) – Modellrakete mit Schub, **abnehmender Masse**
      (der Treibstoff wird während der Brenndauer abgezogen) und Luftwiderstand; a = (F − m·g −
      k·v·|v|)/m, Δt = 0,05 s. Gemessen: Gipfelhöhe 98,5 m nach 5,6 s, größte Geschwindigkeit
      36,8 m/s – erreicht beim Brennschluss, nicht am Gipfel.
    - **Schräger Wurf mit Luftwiderstand** (Physik 10/11) – Wurfbahn in x und y mit Luftwiderstand
      ~ v², daneben in zwei weiteren Spalten die **ideale Wurfparabel** zum Vergleich. Oben stehen
      Weite und Höhe beider Fälle nebeneinander (v₀ = 25 m/s, 45°: ohne Luft 63,7 m und 15,9 m,
      mit Luft 46,9 m und 13,5 m). Ab dem Aufschlag bleiben x und y stehen, damit oben die richtige
      Wurfweite steht; die Bahn mit Luft ist sichtbar unsymmetrisch.
    - **Sprung aus der Stratosphäre** (Physik 10/11) – Felix Baumgartners Sprung aus 39 km Höhe.
      Die Luftdichte folgt der **barometrischen Höhenformel** ρ(h) = ρ₀ · e^(−h/h₀) und steht damit
      im Luftwiderstand: Oben ist die Luft nur ein Hundertstel so dicht, er fällt fast wie im Vakuum
      und wird **schneller als der Schall**; beim Eintauchen in die dichtere Luft wird die
      Beschleunigung negativ, obwohl er weiter fällt. Spalten für Höhe, Dichte, v, a, Machzahl und
      km/h. Mit dem üblichen h₀ = 8000 m liefert das Modell 1190 km/h (Mach 1,10) nach 48 s in
      29 km Höhe, mit h₀ = 7000 m dagegen **1362 km/h und Mach 1,26** – die gemessenen Werte waren
      1357,6 km/h und Mach 1,25. Nach 240 s steht die Tabelle bei 3 000 m, also dort, wo der freie
      Fall wirklich endete. Die Modellgrenzen (feste Skalenhöhe, festes g, feste Schallgeschwindigkeit)
      stehen unter der Tabelle.
    - **Federpendel** (Physik 11) – harmonische Schwingung mit a = −D/m · x. Gerechnet wird in der
      Reihenfolge „erst v, dann x mit dem **neuen** v" – nur so bleibt die Energie stabil: Die
      Energiespalte schwankt um ±3 % um ihren Anfangswert, **ohne zu wachsen**. Nimmt man das alte v,
      schaukelt sich die Schwingung auf; das steht als Versuch darunter. Daneben die exakte Lösung
      x₀·cos(ωt) (Abweichung nach drei Schwingungen 3,5 % der Amplitude) sowie ω, T und f.
    - **Fadenpendel** (Physik 11) – gerechnet mit dem **echten sin φ**, nicht mit der Näherung.
      Deshalb zeigt die Tabelle, was die Formel für kleine Winkel nicht hergibt: Bei φ₀ = 60°
      dauert eine Schwingung **2,15 s statt 2,01 s** (gemessen in der Tabelle; die Näherungsformel
      sagt 2,14 s). Bei φ₀ = 5° liegen beide Kurven übereinander. Eine Vergleichsspalte rechnet die
      Lösung für kleine Winkel mit.
    - **Kondensator laden** (Physik 11) – der Strom (U₀ − U_C)/R bringt in jedem Schritt die Ladung
      I·Δt auf den Kondensator, daraus folgt die neue Spannung und damit ein kleinerer Strom.
      Mit τ = R·C = 1 s liefert die Tabelle 6,42 V nach τ, 9,54 V nach 3τ und 9,94 V nach 5τ
      (exakt 6,32 / 9,50 / 9,93 – die Spalte daneben rechnet es mit). Eine weitere Spalte zeigt die
      Spannung am Widerstand; beide ergeben in jeder Zeile zusammen genau U₀ (Maschenregel).
    - **Termwerte vergleichen** (Mathe 7, im Lehrplan als *Termwerte berechnen* genannt): drei Terme
      nebeneinander für x von −5 bis 10, dazu zwei **Differenzspalten**. 3·(x+4)−2x und x+12 sind
      äquivalent – die Differenz ist überall null; 3x+4−2x sieht ähnlich aus, liegt aber überall um 8
      daneben (der klassische Klammerfehler). Mit dem ehrlichen Hinweis: Eine Tabelle ist **kein
      Beweis** für Äquivalenz – ein einziger abweichender Wert genügt aber als **Gegenbeispiel**.
    - **Zufallsexperiment: Würfeln** (Mathe 8, im Lehrplan als *Zufallsexperimente auswerten und
      simulieren*): 150 Würfe mit `=ZUFALLSBEREICH(1;6)`, daneben die Auswertung mit ZÄHLENWENN –
      absolute und relative Häufigkeit neben der Wahrscheinlichkeit 1/6, dazu Mittelwert gegen den
      Erwartungswert 3,5. Die Summen der Häufigkeiten (150 bzw. 1) sind die Probe. Jede Änderung
      würfelt neu; eigene Würfe aus dem Unterricht lassen sich einfach in die Spalte schreiben.
    - **Kette rutscht über die Tischkante** (Physik 10/11): n Glieder, die Reibungszahl auf dem Tisch
      und die Zahl der anfangs hängenden Glieder sind einstellbar. **Mit jedem Glied, das über die
      Kante kippt, wächst die Zugkraft und schrumpft die Reibung** – die Beschleunigung steigt
      deshalb in Stufen, im Diagramm als Treppe zu sehen (gemessen: von 1,52 m/s² bei sieben
      Gliedern bis 9,81 m/s² im freien Fall, die Stufen werden nach hinten immer kürzer). Oben steht,
      wie viele Glieder mindestens hängen müssen, damit sich überhaupt etwas bewegt (bei μ = 0,3 und
      n = 20 sind es fünf); stellt man weniger ein, bleibt die Kette liegen und die Spalte *Zustand*
      sagt es. Mit μ = 0 wird aus der Treppe eine gleichmäßig wachsende Beschleunigung.
    - **Lineare Funktion: Wertetabelle** (Mathe 7/8) – f(x) = m·x + t und g(x) = m₂·x + t₂ für
      x von −5 bis 5, mit **`$B$3`/`$B$4` absolut** für m und t und **relativem** Bezug auf x;
      darunter der berechnete Schnittpunkt. Gedacht zum Ausfüllen am Kästchen.
    - **Monte Carlo: π bestimmen** (Mathe 10) – 150 Punkte mit **`=ZUFALLSZAHL()`**, die Treffer im
      Viertelkreis zählt **`=ZÄHLENWENN(D9:D158;1)`**, daraus π ≈ 4 · Treffer/n und die Abweichung.
      Jede Änderung würfelt neu.
    - **Zinseszins und Sparplan** (Mathe 10) – Kapital, Zinsen und Einzahlung über 20 Jahre,
      dazu die Verdopplungszeit ln2/ln(1+p).
    - **Radioaktiver Zerfall** (Physik 10 · Mathe 10) – kleine Schritte gegen die exakte Formel
      N₀ · 2^(−t/T); die Fehlerspalte zeigt, was die Schrittweite kostet.
    - **Zerfallsreihe: Mutter und Tochter** (Physik 10/11) – der Mutterkern zerfällt zum
      **ebenfalls radioaktiven** Tochterkern, dieser zum stabilen Endprodukt. Die Zahl der
      Tochterkerne steigt erst an und fällt dann wieder; beim Höchststand halten sich Entstehen und
      Zerfallen die Waage (λ₁·N_Mutter = λ₂·N_Tochter). Eine Spalte prüft, dass die Summe aller drei
      Sorten N₀ bleibt, eine weitere rechnet die **exakte Lösung (Bateman)** daneben – bei T₁ = 60 s,
      T₂ = 15 s und Δt = 1 s weicht der Schritt-Wert um höchstens 25 von 10 000 ab, das Maximum
      liegt bei t = 40 s.
    - **Euklidischer Algorithmus** (Mathe 5/6, Vertiefung) – Teilen mit Rest, dann a durch b und
      b durch r ersetzen; der letzte Rest vor der Null ist der ggT (1071 und 462 → 21, in drei
      Schritten). Geprüft auch für a < b, teilerfremde Zahlen und a = b.
    - **Erweiterter euklidischer Algorithmus** (Mathe/Informatik Oberstufe) – dieselbe Rechnung mit
      zwei zusätzlichen Spalten s und t, sodass **s·a + t·b = ggT** gilt (1071 und 462 → 21 =
      (−3)·1071 + 7·462). Eine **Probespalte** rechnet s·a + t·b in jeder Zeile aus und muss überall
      die Zahl aus der r-Spalte ergeben – ein Selbsttest, der auch bei eigenen Zahlen anspringt.
    - **Diffusion durch eine Membran** (Physik 9) – zwei Kammern, N Teilchen, in jedem Schritt
      wechselt ein **zufällig gezogenes** Teilchen die Seite (`=ZUFALLSBEREICH(1;N)`). Aus „alle
      links" wird von selbst die Gleichverteilung; im Gleichgewicht schwankt die Zahl weiter um N/2
      (gemessen: nach Schritt 50 zwischen 17 und 30 bei N = 50). Die Sätze darunter erklären, warum
      jeder einzelne Schritt umkehrbar ist und das Ganze trotzdem nur in eine Richtung läuft.
    - **Klassenarbeit auswerten** (Mathe 8) – 24 Noten mit Mittelwert, Median, Spannweite,
      Standardabweichung und der Häufigkeit jeder Note (ZÄHLENWENN) – fertig fürs Säulendiagramm.
  - **Eigenständig nutzbar:** `sheet.html` lässt sich auch direkt aufrufen (z. B. per QR-Code für die
    Klasse). Dort **speichert die Tabelle automatisch im Browser**, ist nach dem Neuladen also noch da;
    zum Abgeben/Weitergeben dient „Tabelle speichern" bzw. der CSV-Export.
  - **Anzeige mit deutschem Komma** (0,75 · 4,33) – auch in den Diagramm-Achsen und -Infozeilen;
    eingeben darf man Komma oder Punkt.
- **Umschalter Schreiben ⇄ Werkzeuge:** ganz oben in der senkrechten Leiste ein **runder, blauer Knopf**
  (auch Laserpointer und Scheinwerfer darunter sind rund und damit abgesetzt). Er zeigt den **aktiven** Bereich (abklingende Schreibwelle mit Schwung = Schreibwerkzeuge, Mauszeiger = Auswählen & Werkzeuge); Antippen
  wechselt. Beim Wechsel zu den Schreibwerkzeugen ist sofort der **Stift** aktiv, bei den Werkzeugen das Auswählen.
  **Laserpointer und Scheinwerfer** schalten sich durch **erneutes Antippen** oder durch Tippen auf den Umschalter
  wieder aus (dann gilt wieder das zuletzt benutzte Werkzeug der aktiven Leiste, die Leiste bleibt).
- **Die Werkzeug-Menüs** (Zeit, Klasse & Interaktion, Diverses, Mathe & Physik) klappen auf, wenn man
  ihren Knopf antippt, und wieder zu, sobald man **woanders hintippt** – auf die Tafelfläche, auf ein
  anderes Werkzeug, in ein Fenster. Ihr eigener Knopf schließt sie natürlich auch weiterhin, und wer ein
  Werkzeug **aus** dem Menü wählt, schließt es damit ebenfalls (das galt bisher nicht für *Diverses*).
  Das Stift- und das Formen-Menü bleiben wie gehabt offen, solange man damit arbeitet.
- **Werkzeugsuche** (Lupe, in der senkrechten Leiste gleich unter Laserpointer und Scheinwerfer – dort, weil diese Gruppe in **beiden** Modi stehen bleibt, und wie diese **rund**): öffnet ein kleines Fenster mit einem Suchfeld. Getippt wird ein **Name oder ein Stichwort** („Spannung“ → Stromkreis und Induktion, „Trapez“ → die Form, „Pythagoras“ → Figuren & Körper, „Würfel“ → Zufall). Jeder Treffer steht mit **Symbol, Name, Kurzbeschreibung und Gruppe** da; Antippen (oder die Eingabetaste für den ersten Treffer) **löst den echten Knopf aus** – Nachfrage „eigene Seite oder Objekt?“, Seitenverhältnis und Undo laufen also wie immer. Gesucht wird in **allen Leisten-Knopf​en**, nicht nur in den Werkzeugen (auch Lineal, Radierer, Formen, Seiten- und Einstellungsleiste), ohne Rücksicht auf Groß-/Kleinschreibung und Umlaute, in Name **und** Beschreibung und dazu in Stichwörtern, die in keinem Titel stehen. Die Liste kommt aus den Knöpfen selbst – dieselbe Quelle wie die Favoritenliste, es gibt also keine zweite Liste, die veralten könnte. **Ohne Eingabe** stehen dort die **zuletzt** so geholten Werkzeuge und die **Favoriten**. Wer sich auskennt und lieber eine Zeile mehr Platz für die Favoriten hätte, blendet die Lupe in **Einstellungen → Werkzeugleisten** aus („Lupe für die Werkzeugsuche zeigen“); die Einstellung bleibt am Gerät erhalten.
- **Favoriten und der Umschalter:** Tippt man einen Favoriten an, der zu den **Schreibwerkzeugen**
  gehört (Stift, Marker, Text, Diktat, Formen, Radierer), **schaltet der Umschalter von selbst auf
  „Schreiben"** – vorher blieb er auf „Auswählen & Werkzeuge" stehen, obwohl das Werkzeug schon
  aktiv war. Werkzeuge der rechten Leiste entscheiden weiterhin selbst, in welchem Zustand sie
  enden; Laserpointer, Scheinwerfer, Lineal und Geodreieck gehören zu keiner der beiden Seiten und
  lassen den Umschalter unverändert.
- **Nach dem Einfügen stimmt der Umschalter:** Legt man ein **Werkzeug, Bild, eine Uhr, einen
  Zahlenstrahl oder ein Koordinatensystem** auf die Tafel, ist das neue Objekt **ausgewählt** – der
  Umschalter steht jetzt auch auf **„Auswählen & Werkzeuge"** und nicht mehr auf „Schreiben".
  Vorher sprang die Leiste auf die Schreibwerkzeuge, obwohl in Wirklichkeit das Auswählen aktiv war;
  man sah also eine Leiste, zu der das aktive Werkzeug gar nicht passte.
- **Favoriten:** Oben in der senkrechten Leiste – gleich unter Umschalter, Laserpointer und Scheinwerfer – lassen sich bis zu
  **8 Lieblingswerkzeuge** ablegen; sie sind in jedem Modus sichtbar. Einen beliebigen Knopf (aus jeder
  Leiste, auch aus den Untermenüs) **eine Sekunde gedrückt halten** → „★ Zu den Favoriten". Auf einem
  Favoriten liefert dasselbe lange Drücken „▲ Nach oben / ▼ Nach unten / ☆ Entfernen". In den
  Einstellungen (Reiter **Werkzeuge**, unterer Bereich) gibt es zusätzlich eine Liste aller Knöpfe zum An- und
  Abwählen sowie **„Favoriten zurücksetzen"**. Die Auswahl gilt geräteweit, projektübergreifend.
- **Die Erklärungen stehen hinter einem „?“.** Beide Abschnitte des Reiters **Werkzeuge** hatten
  ihren Hinweistext direkt unter der Überschrift; zusammen füllten sie den halben Reiter, obwohl
  man sie nur einmal liest, und die Listen rutschten nach unten aus dem Bild. Jetzt steht neben
  jeder Überschrift ein **?**, das denselben Text in einem eigenen Fenster zeigt.
  Dieses Fenster und die Dialoge „＋ Werkzeug“ und „＋ Gruppe“ liegen **vor** dem
  Einstellungsfenster. Das war vorher nicht verlässlich: `.extDlgWin` setzte zwar `z-index:140`,
  stand aber **vor** `.win{z-index:40}` in der Datei – bei gleich starken Regeln gewinnt die
  spätere, der Dialog bekam also 40 wie das Einstellungsfenster. Dass er meist trotzdem vorn lag,
  war Zufall der Reihenfolge im Dokument; am iPad ging es anders aus. Jetzt `.win.extDlgWin`:
  zwei Klassen, gewinnt immer.
- **Eigene Werkzeuge einhängen** (Einstellungen → **Werkzeuge**, oberer Bereich): Eine eigenständige
  HTML-Datei (Lernumgebung, Arbeitsblatt …) **oder eine Seite aus dem Netz** lässt sich als Werkzeug
  einhängen -- mit „＋ Werkzeug“ die Quelle wählen (📄 Datei vom Gerät oder 🌐 Seite aus dem Netz),
  Name und Emoji festlegen, Gruppe zuordnen. Sie bekommt einen echten Knopf in den
  Leisten und ist damit auch über Favoriten, Suche, Kontextmenü und Ausblenden erreichbar -- die
  lesen alle aus den Knöpfen selbst, eine zweite Liste wäre eine zweite Wahrheit. „＋ Gruppe“ legt eine
  eigene Werkzeuggruppe mit eigenem Knopf in der Werkzeugleiste an, wie „Mathe & Physik“; Seiten ohne
  Gruppe sammeln sich hinter einem gemeinsamen Knopf. Eingehängte Seiten gehören zum **Gerät**, nicht
  zum Projekt, stehen also in jeder Klasse bereit: die Liste (Name, Emoji, Gruppe, Zugriff) im
  localStorage, der HTML-Text in einer eigenen IndexedDB `tafel-tools` -- localStorage fasst für alle
  Klassen zusammen nur ca. 5 MB, eine Lernumgebung allein kann ein Megabyte groß sein.
  Je Werkzeug gibt es den Haken **„darf auf Tafeldaten zugreifen“**, standardmäßig **aus**: Ohne ihn
  läuft die Seite mit `sandbox="allow-scripts"` ohne `allow-same-origin`, hat also ein eigenes,
  undurchsichtiges Origin und kommt an Projekte, Klassenliste und Lehrerplan nicht heran -- dafür
  aber auch nicht an einen eigenen Speicher für Eingaben. Bei einer **Datei** nicht möglich sind **Teilen per QR-Code**
  (eine `srcdoc`-Seite hat keine Adresse) und ein **gespeicherter Zustand** im Projekt; die Seite
  fängt bei jedem Einfügen von vorn an. Wird ein Werkzeug entfernt, verschwindet nur der Knopf --
  schon eingefügte Objekte bleiben, denn ihr Inhalt liegt im Projekt.
  - **Seite aus dem Netz:** Statt einer Datei genügt eine Adresse; das Schema darf fehlen
    (`leifiphysik.de` wird zu `https://leifiphysik.de/`), `javascript:` und `data:` werden
    abgewiesen. Eingefügt wird sie als gewöhnliche Webseite (`etype:'html'`) -- und bekommt damit
    **den Teilen-Knopf**: Der QR-Code zeigt auf die Adresse, die Klasse hat die Seite auf dem
    eigenen Gerät. Den Haken für den Zugriff gibt es hier nicht; eine fremde Seite läuft ohnehin
    in ihrem eigenen Origin. Gespeichert wird nur die Adresse, nicht der Inhalt -- also **kein
    Offline-Betrieb**. **Sperrt eine Seite das Einbetten, bleibt der Rahmen weiß**: LEIFIphysik
    etwa erlaubt per `frame-ancestors` nur sich selbst und mebis, das ISB sperrt ganz. Dann hilft
    die Pille **„↗ Öffnen“** über dem Rahmen oder der QR-Code. GeoGebra und PhET lassen sich
    einbetten. Suchen lässt sich eine solche Seite auch über ihren Rechnernamen
    („leifiphysik“ findet sie, auch wenn sie anders heißt).
- **Werkzeuge in den Menüs ausblenden** (Einstellungen → **Werkzeuge**): Neben der Stern-Spalte
  steht in derselben Liste eine zweite Spalte mit einem **Auge 👁**. Damit verschwindet ein Werkzeug
  aus den Menüs – nützlich, wenn man in einem Schuljahr bestimmte Werkzeuge nie braucht und die
  Menüs übersichtlicher werden sollen. Dasselbe geht unterwegs, indem man den Knopf **eine Sekunde
  gedrückt hält** → „👁 Im Menü ausblenden".
  - **Eine ganze Gruppe ausblenden nimmt alles mit:** Wer in der Gruppe **Werkzeuge** den Knopf
    **„Mathe & Physik"** ausblendet, hat damit auch **jedes Werkzeug darin** ausgeblendet; in der
    Liste stehen sie durchgestrichen und ihr Auge ist gesperrt, denn darüber entscheidet jetzt die
    Gruppe. Umgekehrt verschwindet ein **Gruppenknopf von selbst**, sobald man alle Werkzeuge darin
    einzeln ausgeblendet hat – er hätte nichts mehr zu zeigen.
  - Ausgeblendet wird **nur der Knopf**: Schon eingefügte Objekte bleiben unberührt und werden
    weiterhin geladen, gespeichert und bedient; auch „Werkzeug zeigen" am Objekt findet sein Werkzeug.
  - Was ausgeblendet ist, findet auch die **Werkzeugsuche** nicht mehr und kann **kein Favorit** sein;
    ein Werkzeug, das Favorit war, fällt beim Ausblenden aus der Favoritenleiste. Wird gerade das
    **Schreibwerkzeug** ausgeblendet, mit dem man schreibt, springt die Tafel auf das erste, das noch
    da ist.
  - Ausgeblendet werden kann nur in den **Werkzeug-Menüs** (Schreiben, Formen, Werkzeuge, Zeit,
    Klasse & Interaktion, Mathe & Physik, Diverses) – nicht in der **Leiste oben links** und nicht in
    der **Seiten-Leiste**, sonst könnte man sich den Weg zu den Einstellungen selbst zumauern.
  - **„Alle Werkzeuge wieder einblenden"** holt mit einem Griff alles zurück. Die Auswahl gilt
    geräteweit und projektübergreifend.
- Voreinstellungen bei einem neuen Projekt: Muster **Karo**, **„Finger wählt aus"** an, Leisten **hell/hellgrau**.
- **Wie das Blatt wächst** (Einstellungen → Tafelblatt): **nach rechts und unten** (Standard – eine
  endlose Fläche) oder **nur nach unten**; dann bleibt die Breite die Bildschirmbreite, das Blatt ist
  also wie eine **endlose Rolle Papier**, und man kann sich beim Schreiben nicht seitlich „verlaufen".
  Beim Hineinzoomen bleibt der Bereich, der durch den Zoom entsteht, weiterhin seitlich erreichbar.
- **Das Einstellungsfenster** ist in fünf **Reiter** gegliedert – **Tafelblatt**, **Werkzeugleisten**,
  **Werkzeuge**, **Bedienung** und **Projekt & Klasse** –, sodass kaum noch gescrollt werden muss. Die Reiter stehen
  als **echte Reiterleiste** auf einer durchgehenden Linie; der geöffnete ist **farbig unterstrichen**
  statt als Knopf hervorgehoben – so ist auf den ersten Blick klar, dass es Reiter sind.
  Im Reiter **Werkzeugleisten** stehen **Dunkel** und **Hell** als zwei **gleich breite** Knöpfe
  links, die **fünf Farbvorlagen** daneben statt darunter; die Knöpfe nehmen den Platz ein, der neben
  den Vorlagen frei bleibt. Die **Favoriten** haben einen **eigenen Reiter** bekommen – sie sind eine
  Liste über alle Werkzeuge und passten nicht mehr zu den Leisten-Einstellungen. Dort nutzt die Liste
  jetzt **gut die halbe Bildschirmhöhe** (auf dem iPad rund 430 statt 220 px), man scrollt also
  deutlich weniger. Die **Farbpalette** zeigt ihre acht Farben als **Pillen**,
  wodurch **„Palette zurücksetzen"** daneben Platz findet. **„Abstand der oberen Leisten"** ist von
  **Bedienung** hierher gewandert – es gehört zu den Leisten, nicht zur Bedienung.
- **Hintergrundfarben** (Einstellungen): Weiß, **Tafelgrün**, Schwarz, Dunkelgrau, **Dunkelblau**,
  **dunkles Weinrot**, Hellblau sowie **helles Gelb / Grün / Rot / Orange / Lila** und ein
  **Regenbogen-Button** für eine **beliebige Farbe** (Farbwähler) – die Farbkreise sind größer und
  die aktive Farbe ist am blauen Ring erkennbar – getrennt einstellbar vom **Muster**
  (Kein / Karo / Punkte / **Notenlinien** / **Dreiecke** – gleichseitiges 60°-Raster).
  Darunter steht eine eigene Leiste **Lineatur (Schreiblinien)** mit **Klasse 1 / 2 / 3 / 4** – die
  Schreiblinien der Grundschule nach DIN 16552-1:
  - **Klasse 1:** Vierliniensystem (Oberlinie, Mittellinie, Grundlinie, Unterlinie) mit **5 mm**
    Linienabstand. Damit auf einen Blick klar ist, **welche Linien zu einer Zeile gehören**, ist die
    **Grundlinie kräftig und dick**, die Mittellinie dünn, **Ober- und Unterlinie gestrichelt**, das
    **Schreibband zwischen Mittel- und Grundlinie zart hinterlegt** (wie die Kontrastlineatur im
    Heft) – und zwischen zwei Schreibzeilen bleibt **ein halber Zeilenhöhe breiter Zwischenraum**
    (Schreibzeile 15 mm, Abstand 7,5 mm).
  - **Klasse 2:** dasselbe Bild mit **4 mm** (Schreibzeile 12 mm, Abstand 6 mm).
  - **Klasse 3:** **zwei Linien** je Schreibzeile (Mittel- und Grundlinie) im Abstand **3,5 mm**,
    Zeilenraster rund 9 mm.
  - **Klasse 4:** die einfache Schreiblinie – das bisherige Muster „Linien", unverändert.

  Die **Größe des Musters** ist direkt darunter einstellbar (＋/− und „Standard"): Kästchenweite,
  Linien-/Punktabstand, Notenlinienabstand bzw. Seitenlänge der Dreiecke – je Musterart gespeichert.
  Bei den Lineaturen Klasse 1 bis 3 ist es der **Linienabstand in Millimetern** (halbe Millimeter),
  das ganze Liniensystem wächst mit.
  Die **Kästchenweite wird in Millimetern** angezeigt und in 1-mm-Schritten verstellt; **Standard sind
  5 mm**, damit das Karo genau zur Skala von **Lineal und Geodreieck** passt.

  Im Reiter stehen **Muster, Lineatur, Linienabstand und Rand beieinander**; erst danach kommt,
  wie das Blatt wächst.

  **Rand der Schreibzeilen** (nur bei Klasse 1 bis 4): **Kein Rand / Links / Rechts / Beide Seiten**.
  Mit Rand bekommen die Zeilen eine feste **Zeilenbreite** (5 bis 40 cm, **Standard 20 cm**),
  dazwischen bleibt **1 cm** frei – es sieht aus wie Heftseiten nebeneinander. Steht die
  **Hauptleiste links**, beginnt die erste Zeile **neben ihr**, und links davon wird nichts
  gezeichnet – sonst läge der linke Rand hinter der Leiste. Steht sie unten oder rechts oder ist
  sie ausgeblendet, beginnt das Blatt wie gewohnt. Der senkrechte
  Strich reicht bei Klasse 1 bis 3 **von der Ober- bis zur Unterlinie** und lässt die Lücke zur
  nächsten Zeile frei, so dass man auf einen Blick sieht, **welche Linien zu einer Schreibzeile
  gehören**; bei Klasse 4 läuft er durch. Ohne Rand laufen die Linien durch wie bisher.
- **Sticker & Klassenliste** (Gruppe „Klasse & Interaktion", Stern-Knopf) – ein Fenster mit zwei
  Bereichen, gespeichert **je Projekt (= Klasse)**:
  - **Sticker:** Die gesammelten Sticker der aktiven Klasse werden groß angezeigt; ein Tipp auf einen
    der 16 Sticker in der Auswahl (u. a. ⭐ 🏆 👑 🎉 😊 🦄 🦋 🐱) **vergibt** ihn – mit großer Einblendung
    und **Applaus**, dazu **abwechselnd** ein **Konfettiregen** (ca. 4 Sekunden) oder ein **Feuerwerk**
    (Raketen mit bunten Funken und leisem Knallen vor abgedunkeltem Hintergrund, ca. 4–5 Sekunden).
    Gilt auch für den automatischen Sticker; alle Töne werden im Browser erzeugt, es wird keine
    Audiodatei geladen.
    „Sticker entfernen" lässt einzelne Sticker per Tipp wieder wegnehmen, „Alle entfernen" leert die
    Sammlung. Schalter **„Automatisch bei Ruhe"**: siehe Lärmampel.
  - **Knopfleiste** über der Tabelle: **＋ Name**, 👁 Anzeigen, Kategorien, 🧹 (Zurücksetzen, nur Symbol), 🖨 Drucken, 📄 PDF und das Suchfeld, das den Rest der Zeile ausfüllt. **＋ Name** ergänzt einzelne Namen (mehrere mit Semikolon getrennt) in **derselben** Klassenliste wie das Feld unter „Projekt & Klasse"; schon vorhandene Namen werden nicht doppelt aufgenommen.
  - **Suchfeld** am Ende derselben Zeile (bricht auf schmalen Bildschirmen in die nächste Zeile um): filtert die Tabelle beim Tippen (Groß-/Kleinschreibung und Umlaute egal, „weiss“ findet „Weiß“), × leert die Suche. Die Tabelle passt ihre Höhe an das Fenster an (auch bei eingeblendeten Kategorien), sodass immer bis zur letzten Zeile gescrollt werden kann. Kompakte Knöpfe und Reiter; lange Kategorienamen in der Kopfzeile brechen um, damit die Tabelle auch im schmalen Fenster (680 px) ohne seitliches Scrollen passt. Vor den Namen steht eine **Nummernspalte** (fortlaufend in der aktuellen Sortierung; beim Suchen behält jeder Name seine Nummer; bleibt wie der Name beim seitlichen Scrollen stehen). Auch der Ausdruck hat die Spalte „Nr.“ (Kästchenliste jetzt mit 24 Spalten, damit sie auf A4 passt).
  - **Klassenliste:** die Namen der aktiven Klasse **alphabetisch** in einer **scrollbaren Tabelle**
    (Kopfzeile und Namensspalte bleiben beim Scrollen stehen); dahinter je **Kategorie eine Spalte**.
    Die Tabelle nutzt bis zu **86 % der Bildschirmhöhe**, damit möglichst viele Namen auf einmal
    zu sehen sind (dasselbe gilt für den Stundenplan im selben Fenster).
    - **Art der Kategorie:** *Zähler* (Zelle antippen = **+1**), *Haken* (Zelle antippen =
      **✓ setzen/entfernen**), *Karten*, *Joker*, *Noten* oder *Frei*. Standard: ⚠️ Verwarnung,
      👍 Lob, ℹ️ Hinweis, 📚 Keine Hausaufgabe (Zähler), 🟨 **Karten**, 🃏 **Joker**, 📝 **Noten**
      und ✏️ **Frei**; die Art lässt sich unter „Kategorien" umstellen.
    - **Karten:** gelbe und rote Karten wie beim Sport. Zelle (oder im Namensmenü die Kategorie)
      antippen → kleines Fenster mit **🟨 gelbe Karte** und **🟥 rote Karte**; beide lassen sich
      **mehrfach** geben. In der Zelle stehen sie als **farbige Kärtchen** nebeneinander (Datum beim
      Antippen/Überfahren), im selben Fenster zeigt eine Liste alle Karten mit Datum, **×** nimmt eine
      einzelne wieder zurück. Sortiert wird nach Gewicht – eine **rote Karte zählt doppelt**; im
      Ausdruck steht z. B. „2× gelb, 1× rot".
    - **Joker:** jedes Kind hat zu Beginn **drei Joker** – etwa „einmal die Hausaufgabe nachreichen".
      In der Zelle stehen sie als **Kärtchen**: volle sind noch da, blasse sind eingelöst. Zelle
      antippen → kleines Fenster mit **🃏 Joker einlösen** und **✨ Joker verdienen**; verdiente Joker
      kommen zu den drei dazu, die Gesamtzahl wächst also („2 von 4 frei"). Ist keiner mehr übrig,
      ist „einlösen" grau. Eine Liste zeigt jede Buchung mit Datum, **×** nimmt sie zurück. Im
      Namensmenü löst ein Tipp auf die Kategorie einen Joker ein, **✨** daneben verdient einen.
      Sortiert wird nach den **noch freien** Jokern (die meisten zuerst); im Ausdruck steht z. B.
      „1 von 4, 3× eingelöst, 1× verdient". Wie viele Joker es zu Beginn gibt (0 bis 9), steht unter
      „Kategorien" in einem Feld neben der Art – die Vorgabe ist 3.
    - **Frei:** eine freie Textzeile je Kind. Zelle antippen → Eingabefeld direkt in der Tabelle,
      **Enter** oder Wegtippen speichert, **Esc** bricht ab. Lange Texte werden gekürzt angezeigt
      (vollständig beim Bearbeiten und im Druck). Sortiert wird alphabetisch nach dem Text, leere
      Zeilen ans Ende. Im Namensmenü wird die Zeile per Tipp zum Eingabefeld, ✕ löscht den Text.
    - **Noten:** Zelle (oder im Namensmenü die Kategorie) antippen → kleines Fenster mit **Note 1–6**,
      **Art gLN/kLN** (die zuletzt gewählte Art ist vorbelegt) und **Datum** (heute vorbelegt) →
      „eintragen". In der Zelle erscheinen die Noten als Kästchen (**gLN gefüllt**, kLN umrandet, Datum
      beim Antippen/Überfahren). Im selben Fenster lassen sich bisherige Noten ansehen und einzeln
      löschen – bei verborgener Klassenliste erst nach „Bisherige Noten anzeigen". Sortiert wird eine
      Notenspalte nach dem **ungewichteten Schnitt** (bester zuerst, Kinder ohne Note am Ende).
    - **Rollen:** Zelle (oder im Namensmenü die Kategorie) antippen → Fenster mit den fünf Rollen
      **🔭 Späher · ✨ Magier · 💚 Heiler · 🛡️ Wächter · 🔮 Seher**, jede mit ihrem Auftrag.
      Wer die Rolle in dieser Spalte schon hat, steht hinter ihrem Namen – man sieht also beim
      Zuweisen, wen man ablöst. Noch einmal auf dieselbe Rolle tippen legt sie ab, ebenso
      „Keine Rolle" bzw. ✕ im Namensmenü. **? Was die Rollen können** öffnet die Erklärung.
      Sortiert wird nach der Reihenfolge der Rollen (Späher zuerst, ohne Rolle ans Ende).
      Gespeichert wird die **Kennung**, nicht der Name – die Zuweisung bliebe also richtig,
      wenn eine Rolle einmal anders hieße. Dieselben Rollen nutzt die **Sozialform**.
    - **Direkt in den Spalten eintragen:** Jede Zelle einer sichtbaren Spalte ist antippbar; leere
      Zellen zeigen dafür ein blasses **+** (Zähler, Noten), **○** (Haken) bzw. **✎** (Frei);
      eine Joker-Spalte zeigt immer den Vorrat, auch wenn noch nichts gebucht wurde.
    - **Name antippen** öffnet alle Kategorien des Kindes (auch ausgeblendete) mit **+1 / −1** bzw.
      **✓ / ✕**.
    - **Spaltenkopf antippen** sortiert nach dieser Kategorie (erst meiste/abgehakte oben, erneut
      tippen = umgekehrt); „Name" sortiert wieder alphabetisch (A–Z / Z–A). Beim Antippen der Zellen
      bleibt die Reihenfolge stehen, damit die Zeilen nicht unter dem Finger wegspringen.
    - **„Anzeigen/Verbergen"** blendet alle Kategorien-Spalten ein oder aus (standardmäßig verborgen
      – praktisch, wenn die Tafel projiziert wird). Bei eingeblendeten Werten lässt sich über die
      Knöpfe **„Spalten:"** jede Kategorie **einzeln ein- oder ausblenden**.
    - Unter **„Kategorien"**: Symbol, Name und Art (Zähler/Haken/Karten/Joker/Noten/Rollen/Frei)
      je Kategorie, löschen, „+ Kategorie", „Standard". „Zurücksetzen" löscht alle Zähler, Haken,
      Karten, Joker, Noten, Rollen und Texte der Klasse.
    - **🖨 Drucken:** druckt genau das Sichtbare – Namen plus eingeblendete Spalten, in der aktuellen
      Sortierung, mit Klassenname und Datum (Noten mit Art und Datum). Bei verborgener Klassenliste
      wird nur die Namensliste gedruckt – wahlweise **nur mit Zeilen** oder mit Zeilen **und ca. 5 mm
      breiten Kästchenspalten** (26 Spalten, zum Abhaken).
    - **📄 PDF:** dieselbe Vorlage als PDF-Datei – auf dem iPad über das **Teilen-Blatt** (AirDrop,
      Mail, „In Dateien sichern", **Drucken**), sonst als Download. A4, bei breiten Vorlagen
      (Sitzplan) automatisch Querformat; Tabellen werden an Zeilenkanten umbrochen und die
      Kopfzeile auf jeder Seite wiederholt.
    - **Homebildschirm-Programm (iPadOS):** dort gibt es **keinen Druckdialog** – `window.print()`
      bleibt in einer Homebildschirm-App wirkungslos (in Safari und am Mac geht es). Die Tafel
      erkennt diesen Fall (`navigator.standalone`) und gibt bei **🖨 Drucken** automatisch dasselbe
      PDF aus; im Teilen-Blatt steht „Drucken". Gilt für Klassenliste, Stundenplan, Sitzplan und
      Dienstpläne – und über `druck.js` für **alle Werkzeuge mit Druckknopf** (siehe unten).
    - Alle Ausdrucke (Klassenliste, Sitzplan, Dienstpläne) tragen im Kopf das **aktuelle Schuljahr**
      (z. B. „Schuljahr 2026/27"), ermittelt aus dem Ferienkalender: ab Beginn der Sommerferien gilt
      schon das neue Schuljahr.
- **🪑 Sitzplan** (Reiter im Klassen-Fenster): Reihen anlegen und darin **Einzel-, Zweier- oder
  Viererbänke** hinzufügen; für jeden Platz wird der Name aus der Klassenliste gewählt. Oben zeigt ein
  Balken **„▲ Vorne · Tafel ▲"**, wo vorne ist. Darunter stehen die noch nicht verteilten Namen (und
  eine Warnung bei doppelt eingeteilten). Dazu zwei Felder für die **Klassensprecher**.
  **🖨 Drucken** gibt den Sitzplan samt Klassensprechern aus.
  - **🕵 Klassenmemory** (Knopf neben „Drucken"): legt zu jeder Schülerin und jedem Schüler einen
    lustigen **Decknamen** an („Flinker Dachs", „Goldener Pfannkuchen"; jedes Kind bekommt ein eigenes
    Tier bzw. Ding). Die Liste zeigt *Name → Deckname*; das **× neben einem Decknamen** nimmt das Kind
    heraus (es kommt beim nächsten Öffnen nicht von selbst zurück – dafür gibt es
    „👥 Namen aus der Klassenliste"), **🎲 Neue Decknamen** lost für alle neu aus, das × rechts oben
    schließt die Liste. **▶ Spielen** verteilt die Decknamen **gemischt und zufällig** über die
    sichtbare Tafel (als gewöhnliche Textobjekte, ein wenig gekippt, in einem gemischten Raster –
    sie liegen also nicht übereinander) und schließt das Klassen-Fenster. Auf der Tafel steht jeder
    Deckname **zweizeilig** (Eigenschaftswort über dem Tier bzw. Ding), damit die Schrift aus der
    letzten Reihe lesbar bleibt, und hat rechts oben ein **kleines Kreuz**: antippen nimmt diesen
    Decknamen von der Tafel – praktisch, sobald ein Kind erraten ist. Die echten Namen bleiben
    dabei im Fenster, auf der Tafel stehen nur die Decknamen. **Zurück** nimmt die ganze Verteilung
    in einem Schritt wieder weg. Decknamen werden bei der Klasse gespeichert.
- **🗒 Notizen** (Reiter im Klassen-Fenster): ein großes Notizfeld zur aktiven Klasse, wird mit
  dem Projekt gespeichert (und exportiert).
- **📅 Termine** (vierter Reiter): **Monatskalender** (‹ › blättern, „Heute"; Punkte zeigen Einträge:
  blau = Termin, orange = Erinnerung). Tag antippen → Einträge des Tages; darunter das Formular:
  - **Termin** mit Titel, Datum, Uhrzeit und optional **„vorher erinnern"** (5/10/15/30 Min, 1 Std,
    1 Tag, 2 Tage, 5 Tage, 1 Woche). Zur Termin-Zeit – und bei gewählter Erinnerung zusätzlich vorher – erscheint oben rechts
    auf der Tafel ein **Popup mit Gong**, das sich mit × oder „Schließen" wegklicken lässt.
  - **Erinnerung** mit Titel, Datum und Uhrzeit: poppt zur Zeit auf und lässt sich dort mit
    **„✓ Erledigt"** abhaken oder **„In 10 Min erneut"** verschieben. Offene Erinnerungen, die fällig
    wurden, während die Tafel geschlossen war, erscheinen beim nächsten Öffnen; verpasste Termine
    werden nur bis 12 Stunden danach noch angezeigt.
  - Unter **„Anstehend"** stehen die nächsten Termine und alle offenen Erinnerungen (überfällige rot);
    ✓ markiert eine Erinnerung als erledigt (↺ öffnet sie wieder), × löscht einen Eintrag.
  - Popups erscheinen **nur für die aktive Klasse** – fällige Einträge einer anderen Klasse kommen
    spätestens, wenn du dieses Projekt öffnest. Gespeichert werden alle Termine geräteweit; der
    Kalender zeigt die Einträge der aktiven Klasse, mit **„alle Klassen"** alle (mit Klassennamen).
  - **🗂 Kalender ein-/ausblenden:** Darunter lässt sich eine Liste aufklappen, in der **jeder Kalender
    einzeln** steht – **Meine Termine (ohne Klasse)**, jede Klasse und jeder **eingelesene oder
    abonnierte** Kalender, mit der Anzahl seiner Einträge. Haken weg heißt: Dieser Kalender
    verschwindet aus Monatsansicht, Tagesliste und „Anstehend". Aufgeführt wird nur, was hier auch
    auftauchen kann – andere Klassen also erst mit gesetztem Haken **„alle Klassen"**.
    Die Einstellung gilt **geräteweit** und **gemeinsam mit dem Terminkalender im Lehrer-Stundenplan**:
    Was dort ausgeblendet wird, ist auch hier weg und umgekehrt, ohne Neuladen.
  - **🏖 Schulferien (Bayern)** lassen sich einblenden (Ferientage sind im Kalender hell hinterlegt).
    Voreingetragen sind die **amtlichen bayerischen Ferientermine 2025–2030** (aus dem iCal-Export des
    Kultusministeriums). Unter „bearbeiten" lässt sich jeder Zeitraum ändern, löschen oder ergänzen
    („+ Zeitraum", „Standard (Bayern)"); die Liste gilt geräteweit.
  - **📥 .ics importieren:** Beliebige Ferienkalender im **iCal-Format** (z. B. der Download von
    km.bayern.de oder das eigene Bundesland) einlesen – auf Nachfrage **ersetzend** oder **ergänzend**.
    Erkannt werden ganztägige Einträge (das Ende in der Datei ist der Folgetag und wird korrekt
    umgerechnet), umbrochene Zeilen und Einträge mit Uhrzeit.
  - **🧹 Dienste:** Es lassen sich **mehrere Dienstpläne** anlegen (z. B. Putzdienst, Tafeldienst).
    Über die Knöpfe oben im Dienst-Bereich wechselst du zwischen ihnen, **„+ Dienst"** legt einen
    neuen an, „Dienst löschen" entfernt den gewählten; der Schalter rechts schaltet **den gewählten**
    Dienst ein oder aus (ausgeschaltete sind an „(aus)" erkennbar). Kalender, Tagesliste, „Anstehend",
    Erinnerungen und Druck berücksichtigen **alle eingeschalteten** Dienste.
    Je Dienst: Aufgabe (z. B. Putzdienst), **Gruppengröße**, **Rhythmus** (täglich an Schultagen,
    wöchentlich, zweiwöchentlich) und Startdatum. „Gruppen bilden" teilt die Klassenliste
    alphabetisch, „Neu mischen" zufällig. Die Tafel zeigt den **aktuellen Dienst** und die nächsten
    Zeiträume; im Kalender steht die Gruppe am jeweiligen Tag. **Ferien bleiben frei** – dort ruht der
    Dienst und die Reihenfolge rückt nicht weiter. Gedruckt werden die nächsten Zeiträume.
    Der Dienst erscheint auch **im Kalender**: der erste Tag jedes Zeitraums bekommt einen **grünen
    Punkt**, und unter „Anstehend" stehen die nächsten Dienst-Zeiträume zwischen den Terminen.
    Mit **„🔔 Erinnerung zum Dienstbeginn um …"** poppt zu Beginn jedes Zeitraums ein Fenster mit der
    **Gruppe und ihren Namen** auf (einmal je Zeitraum und Dienst; war die Tafel zu, kommt es beim
    nächsten Öffnen). **🖨 Dienstpläne** druckt alle eingeschalteten Dienste nacheinander.
- **🗓 Stundenplan** (eigener Reiter im Klassen-Fenster): der Plan der Klasse – **Zeiten links,
  Montag bis Freitag als Spalten**.
  - **Zeiten:** Jede Zeile hat einen **Namen** („1. Stunde", „Pause" – frei änderbar) und **Beginn/Ende**
    als Uhrzeitfelder. Wird das **Ende** einer Einheit geändert, **rücken alle folgenden mit**, solange
    sie lückenlos anschließen – eine um 5 Minuten längere Stunde verschiebt also den ganzen Vormittag.
    **＋ Stunde** hängt 45 Minuten an, **＋ Pause** 15 Minuten, **×** löscht eine Zeile,
    **„Standardzeiten"** setzt wieder 8:00–13:00 im 45-Minuten-Takt (die eingetragenen Fächer bleiben).
  - **Fächer** werden einfach in die Zellen getippt; eine **Vorschlagsliste** (Mathematik, Physik,
    Deutsch, Natur und Technik, Religion, Ethik, Sport …) hilft beim Tippen. **Gleiches Fach = gleiche
    Farbe**, quer durch die Woche. **Pausen** laufen als graues Band durch alle Tage. Der **heutige Tag**
    ist in der Kopfzeile hervorgehoben, die **laufende Stunde** liegt auf gelbem Grund.
  - **Rote Linie für die aktuelle Uhrzeit:** Quer durch den Plan läuft eine dünne rote Linie mit einem
    Punkt am linken Rand. Sie steht **innerhalb der laufenden Stunde anteilig zur verstrichenen Zeit** –
    um 12:11 in einer Stunde von 11:30 bis 12:15 also fast ganz unten. In einer Lücke zwischen zwei
    Einheiten liegt sie auf der Trennlinie, vor der ersten Stunde ganz oben; nach der letzten Stunde
    verschwindet sie. Sie wandert alle 30 Sekunden weiter, solange der Plan offen ist.
  - **🚪 Räume:** Unter jedem Fach steht eine zweite, kleine Zeile für den **Raum** (z. B. „B204",
    „NWT 1"). Das Feld bietet sich erst an, wenn ein Fach dasteht. Der Knopf **„🚪 Räume"** blendet
    diese Zeile ein und aus – eingetragene Räume bleiben dabei erhalten.
  - **„Fächer leeren"** löscht nur die Einträge (Fächer und Räume), die Zeiten bleiben. **🖨 Drucken**
    gibt den Plan als Tabelle mit Zeiten, Fächern und Räumen aus (mit Klassenname, Schuljahr und Datum).
  - Der Plan gehört **zur Klasse** (zum Projekt) und wird mit ihr gespeichert und exportiert. Die
    **Uhr** übernimmt diese Zeiten: „Schulstunden zeigen" richtet sich nach dem Stundenplan der aktiven
    Klasse – gibt es keinen, gelten die Standardzeiten (Bayern, 45-Minuten-Takt).
- Das Klassen-Fenster („Klassenliste & Aufgaben") ist 900 px breit (damit die fünf Wochentage des
  Stundenplans und die Einträge im Reiter „Events" nebeneinander passen); **„🖨 Drucken"** steht mit
  „Anzeigen/Verbergen", „Kategorien" und „Zurücksetzen" in einer Zeile. Reihenfolge der Reiter:
  **Klassenliste · Stundenplan · Termine · Sitzplan · Events · Sticker · Notizen**, beim Öffnen ist die
  Klassenliste aktiv.
- **🎂 Events** (Reiter im Klassen-Fenster): drei Anlässe zum Feiern, alle zur aktiven Klasse.
  - **Geburtstage.** Neben jedem Namen der Klassenliste steht ein Feld für das Geburtsdatum
    (**TT.MM.JJJJ**, das Jahr darf fehlen; auch **nachträglich** jederzeit eintragbar). Die Daten
    lassen sich auch mit der Klassenliste importieren: In den Einstellungen nimmt der CSV-Import
    je Zeile ein Datum neben dem Namen an. Hinter jedem Namen steht, wie alt das Kind wird und
    wann es so weit ist; wer heute Geburtstag hat, steht oben. Die Namensliste steht in einem
    eigenen, **scrollenden Kasten**, damit „Ehrung" und „Adventskalender" immer sichtbar bleiben. Ein **Schalter** oben schaltet die
    Funktion ein: Ist er an, feiert die Tafel jedes Kind **von selbst** an seinem Geburtstag
    (einmal am Tag, auch wenn die Tafel über Nacht läuft) – ist er aus, feiert sie nicht von
    selbst. Gefeiert wird im Vollbild mit **Geburtstagstorte** und „Alles Gute zum Geburtstag,
    *Name*!"; haben mehrere am selben Tag Geburtstag, stehen sie zusammen im Fenster. Die
    **Melodie von „Happy Birthday"** spielt die Tafel auf Knopfdruck (selbst erzeugte Töne, kein
    Nachladen; zwei durchlaufende Stimmen). Damit am iPad wirklich etwas zu hören ist, meldet die
    Tafel ihren Ton als richtige Tonausgabe an (`audioSession` „playback“) – sonst schaltet ihn der
    Lautlos-Schalter stumm –, baut einen von iPadOS unterbrochenen Tonkanal neu auf und wartet mit
    dem Einplanen der Noten, bis der Ton tatsächlich läuft. Das gilt auch für Gong, Applaus und
    Lärmampel. Der Knopf 🎂 neben einem Namen feiert jederzeit von Hand, auch bei
    ausgeschaltetem Schalter. Der **29. Februar** wird in Nicht-Schaltjahren am 28. gefeiert.
  - **🏅 Ehrung.** Name, eine **Auswahl „Aus der Klasse …"**, Anlass und der Knopf
    „Ehrung starten" stehen **in einer Zeile**: Der Name erscheint groß auf der Tafel, begleitet
    von **Feuerwerk, Konfetti und Applaus**. Die Auswahl (seit v1069) trägt den Namen mit einem
    Tippen ein und springt danach auf den Kopfeintrag zurück; ist der Anlass noch leer, landet der
    Schreibstrich gleich dort. Ohne Klassenliste ist sie ausgeblendet. Sie ersetzt nicht die
    Vorschlagsliste am Namensfeld, sondern steht daneben – Safari zeigt eine `datalist` auf dem
    iPad nicht zuverlässig.
  - **🎄 Adventskalender.** Eine Zeile mit zwei Knöpfen: **„⚙ Einstellungen"** öffnet ein
    eigenes Fenster, **„🎄 Öffnen"** holt das Werkzeug `advent.html` (siehe unten).
  - Im Fenster **„Adventskalender"** (kommt beim Öffnen **nach vorne**, auch wenn das Klassenfenster
    gerade obenauf liegt) wird der Kalender **eingestellt – nicht mehr im Kalender
    selbst**, an der Tafel soll niemand versehentlich daran drehen: **Jahrgangsstufe**,
    **Schwierigkeitsgrad**, **Name der Klasse** (leer = Name des Projekts), **Belohnungen**
    (mit Strichpunkt getrennt), die **Inhalte der Aufgaben** (was die Stufe noch nicht kennt, ist
    gesperrt), das Häkchen **„jedes Kind kommt erst wieder dran, wenn alle anderen dran waren"**
    und **„Türchen zurücksetzen"** (schließt alle Türchen und leert die Liste „wer war schon
    dran"). Beim **Öffnen** bekommt der Kalender die **Namen der Klassenliste** von selbst; wird
    die Liste später länger, holt **„👥 Namen aus Klassenliste"** sie nachträglich in den schon
    liegenden Kalender (darunter steht, wie viele Namen die Klasse gerade hat). Alles gehört
    **zur Klasse** und wird mit ihr gespeichert; die übrigen Einstellungen zieht ein liegender
    Kalender bei jeder Änderung **sofort** nach, die Namensliste nur auf Knopfdruck.
  - Die **Geburtstagsliste** bekommt genau die Höhe, die nach Ehrung und Adventskalender übrig
    bleibt – mindestens 140 px, höchstens 340 px. Gerechnet wird mit der Höhe, die der
    Fensterkörper haben **darf** (72 % der Bildschirmhöhe), nicht mit seiner gerade sichtbaren
    Höhe: Die hängt selbst am Inhalt und schrumpft beim Messen mit. Am iPad (820 px) sind das
    **340 px** – rund zwölf Namen auf einen Blick, der Rest scrollt in der Liste.
- **Adventsrechnen** (Werkzeug, aus dem Reiter „Events"): ein Adventskalender mit 24 Türchen.
  **In der Tafel hat der Kalender kein Zahnrad mehr** – eingestellt wird im Reiter „Events"
  (siehe oben). Allein im Browser geöffnet bleibt das Zahnrad mit allen Feldern. Die **Namen aus
  der Klassenliste** – das gezogene Kind, der Name auf dem geöffneten Türchen und „X bekommt …"
  – stehen in einer **handgeschriebenen Schrift** (Noteworthy, sonst Marker Felt oder Chalkboard SE;
  alles Schriften, die iPad und Mac schon haben, es wird nichts nachgeladen).
  **„🎲 Kind ziehen"** würfelt ein Kind **aus der Klassenliste** aus (jedes kommt erst wieder dran,
  wenn alle anderen dran waren – abschaltbar), es sucht sich ein Türchen aus und rechnet eine
  **weihnachtlich verpackte Kopfrechenaufgabe**. Die Aufgaben erzeugt derselbe Generator wie das
  Spiel **Kopfrechen-Duell**, deshalb lassen sich im Kalender (⚙ Einstellungen) **Jahrgangsstufe**
  (5–11), **Inhalte** (Ganze Zahlen, Einheiten, Zehnerpotenzen, Brüche, Dezimalbrüche, Potenzen,
  Wurzeln, Logarithmen – was die Stufe noch nicht kennt, ist gesperrt) und **Schwierigkeit**
  (leicht/gemischt/schwer) einstellen. Eingetippt wird mit dem Tastenfeld, ein Bruch mit dem
  Bruchstrich `/`, Kommazahlen mit dem Komma. Stimmt das Ergebnis, geht das Türchen auf, Konfetti
  fällt, die Lösung mit Rechenweg steht daneben und das Kind bekommt die **Belohnung** des Tages
  (eine Liste, die der Reihe nach durchgewechselt wird). Geöffnete Türchen lassen sich jederzeit
  wieder ansehen. Namen, Belohnungen und geöffnete Türchen gehören **zur Klasse** (zum Tafelobjekt);
  „Namen aus der Klassenliste holen" trägt die Namen erneut ein. Allein im Browser geöffnet merkt
  sich die Seite ihren Stand selbst.
- **Stoppuhr: Rundenzeiten und Hundertstel.** Die Stoppuhr läuft auf **Hundertstelsekunden**
  (`mm:ss.hh`). Ist in den Einstellungen der **Knopf für Rundenzeiten** eingeschaltet, steht neben
  „Start" ein Knopf **„Runde"**: Jeder Tipp schreibt eine Zeile mit **Rundennummer, Gesamtzeit und
  Abstand zur Runde davor**, neueste oben; „Reset" leert die Liste wieder. Die Liste ist auf
  **170 px bzw. 28 % der Bildschirmhöhe** begrenzt und **scrollt** darin – das Fenster wächst also
  auch nach vielen Runden nicht weiter, und die neueste Runde steht immer sichtbar obenan.
- **Timer: Minuten einstellen.** Die Reihe der Vorgaben lautet **5 · 10 · 15 · 20 · 45** Minuten –
  die typischen Arbeitsphasen und eine ganze Stunde. Darunter steht das Eingabefeld zwischen einem
  **−** und einem **+**, die die Zeit **minutenweise** ändern (0 bis 180), daneben ausgeschrieben
  **„Minuten"** auf gleicher Höhe wie das Feld. Beides gibt es ebenso in der Sozialform, und beide
  Fenster halten denselben Wert.
- **Wenn das Mikrofon nicht kommt, sagt die Tafel jetzt warum.** Früher hieß es immer nur
  „Kein Mikrofon-Zugriff. Bitte über https öffnen und erlauben“ – egal, ob der Zugriff
  abgelehnt war, das Gerät kein Mikrofon hat oder die Kamera es gerade belegt. Jetzt nennt die
  Meldung den Grund und sagt, was zu tun ist. Hat das **Gerät** den Zugriff gesperrt, steht das
  ausdrücklich da – samt dem Weg über die iPad-Einstellungen –, denn dann hilft kein neuer
  Versuch, und es betrifft **alle** Werkzeuge der Tafel, nicht nur das gerade benutzte.
  Werkzeuge, die wirklich eine Tonspur anfordern (Audio-Physik, Motion-Tracker mit
  Start/Stopp-Klatschen, Messwert-Analyse, Versuchsprotokoll), melden das schon **beim
  Einfügen**, statt stumm nichts anzuzeigen.
- **Reiter „Werkzeuge“: die beiden Knöpfe stehen jetzt nebeneinander und immer im Bild.**
  „Favoriten zurücksetzen“ und „Alle Werkzeuge wieder einblenden“ lagen untereinander
  **unterhalb** des Fensters – gemessen 85 und 125 px zu tief – und waren nur nach langem
  Scrollen durch die gut 140 Einträge der Favoritenliste zu erreichen. Der Reiter ist jetzt
  eine Spalte: die Listen scrollen in sich, die Knopfzeilen bleiben stehen, und das Fenster
  selbst muss überhaupt nicht mehr scrollen. Die Favoritenliste nimmt den Platz, der übrig
  bleibt (gemessen 346 px bei vollem Fenster, 111 px bei 440 px Höhe), die Liste der eigenen
  Werkzeuge darüber höchstens 180 px. Auch mit zwölf eigenen Werkzeugen bleiben die Knöpfe
  im Bild.
- **In den Werkzeugen steht nur noch der Vorname.** In der Klassenliste bleibt der volle Name
  stehen – danach wird sortiert und benotet –, aber was an der Wand erscheint, heißt jetzt
  „Anna“ statt „Meier, Anna“: Namen aufrufen, Gruppen bilden, Sozialform (Rollen,
  Expertengruppen, Speeddating), Sitzplan samt Ausdruck, Dienstplan, Geburtstagsgruß,
  Klassenmemory, Punkte-Teams, Adventskalender und Pinnwand. Der volle Name bleibt überall
  der Schlüssel, nur die Anzeige wird gekürzt; der Notenbogen und die Pflegeliste der
  Geburtstage zeigen ihn weiter.
  Zwei Kinder mit demselben Vornamen bekommen so viele Anfangsbuchstaben des Nachnamens
  dazu, wie sie **selbst** zum Unterscheiden brauchen: unter drei Annas heißt Schmidt
  „Anna S.“, während Meier und Müller „Anna Me.“ und „Anna Mü.“ brauchen. Ist ein
  Nachname der Anfang des anderen, wird entsprechend weitergezählt („Anna Meier“ /
  „Anna Meierh.“); bleibt es doch gleich, steht wieder der volle Name da.
  Welcher Teil der Vorname ist, erkennt die Tafel am Komma: „Meier, Anna“ hat ihn hinten.
  Ohne Komma entscheidet der Umschalter **Namensform** unter der Klassenliste
  („Anna Meier“ / „Meier Anna“) – aus der Schulverwaltung kommt oft die zweite Form.
  Die Zeile darunter zeigt an echten Namen der Klasse, wie es in den Werkzeugen aussieht.
  Die Einstellung gehört zum Projekt und wird mitgespeichert.
  **Nachgezogen (v1036):** Im Punktestand standen zwei Stellen noch auf dem vollen Namen – die
  Mitgliederzeile unter jedem Team und die Siegerehrung. Die Auswahlliste daneben war schon
  richtig, deshalb fiel es erst im Unterricht auf. Beide kürzen jetzt ebenfalls und sortieren
  nach dem angezeigten Namen; nach dem vollen zu sortieren sieht in einer Liste aus Vornamen
  willkürlich aus.

  Nebenbei behoben: Aufzählungen wie „Noch ohne Platz: …“ waren in Listenform nicht lesbar,
  weil die Kommas in den Namen mit den Trennkommas verschwammen.
- **Die eigentliche Ursache: die Audio-Sitzung stand auf „nur abspielen“.** iPadOS und macOS
  führen je Seite eine **Audio-Sitzung**. Steht die auf `playback`, lehnt WebKit **jede**
  Mikrofonanfrage ab – mit `InvalidStateError` und der Konsolenmeldung „AudioSession category is
  not compatible with audio capture“. Auf `playback` kommt die Sitzung, **sobald die Seite einmal
  Ton ausgegeben hat**: das Timer-Signal, die Glocke beim Speeddating, der stumme Ausgang der
  Tonauswertung selbst. Das erklärt das „bisher ging es doch“: Solange die Tafel in einer
  Sitzung noch keinen Ton gespielt hatte, ging das Mikrofon; danach nicht mehr – und zwar in
  **allen** Werkzeugen auf einmal, auf iPad **und** Mac. Jetzt wird die Sitzung vor jeder
  Mikrofonanfrage auf `play-and-record` gestellt und beim Freigeben auf `auto` zurück; schlägt es
  trotzdem mit `InvalidStateError` fehl, folgt ein zweiter Anlauf mit `auto`. Gemessen an einer
  nachgebauten Sitzung, die wie WebKit ablehnt: vorher abgelehnt, jetzt eine Anfrage und sie
  gelingt; nach dem Ausschalten steht die Sitzung wieder auf `auto`.
- **Die Audio-Sitzung steht nur noch, solange ein Klang läuft.** Der Griff oben half zwar der
  Tafel selbst, nicht aber den Werkzeugen in den Rahmen: Die **erste Berührung** der Tafel stellte
  die Sitzung auf `playback` – und dort blieb sie für den Rest der Sitzung. Danach lehnte WebKit
  jede Mikrofonanfrage der **ganzen Seite** ab, also auch die von MotionTrace, Audio-Physik,
  Messwert und Versuchsprotokoll, die von der Audio-Sitzung gar nichts wissen. Das erklärt
  zugleich, warum ein **Neustart der Tafel** immer half und es danach wieder aufhörte.
  Jetzt bekommt jeder Klang seine Länge mit (Glocke 2 s, Applaus so lang er dauert …): Die Sitzung
  geht nur für diese Zeit auf `playback` und danach auf `auto` zurück; wer gerade **misst**, wird
  gar nicht erst gestört – dann bleibt der Klang bei „Lautlos" eben stumm. Gemessen an einer
  nachgebauten Sitzung: erste Berührung `auto`, während der Glocke `playback`, 2,5 s später wieder
  `auto`.
- **MotionTrace startet auch ohne Mikrofon.** Der Start holte erst die Kamera, dann das Mikrofon –
  scheiterte das Mikrofon, brach der **ganze** Start ab („⚠ …", Knopf „Erneut versuchen"), obwohl
  nur das **Start/Stop-Klatschen** daran hängt. Jetzt stellt der Tracker die Audio-Sitzung selbst
  auf Aufnahme, versucht es bei `InvalidStateError` ein zweites Mal mit `auto` – und wenn es dann
  immer noch nichts wird, startet er trotzdem: Der Klatsch-Schalter ist dann abgeschaltet und
  heißt „🎤 Klatschen – kein Mikrofon". Gemessen in beiden Fällen.
- **Gemeinsamer Baustein `mikro.js`.** Damit nicht jedes Werkzeug dieselbe Hürde einzeln umschiffen
  muss, legt sich `mikro.js` einmal vor `getUserMedia`: Vor jeder Anfrage **mit Tonspur** wird die
  Sitzung auf `play-and-record` gestellt, bei `InvalidStateError` folgt ein zweiter Anlauf mit
  `auto`. Anfragen ohne Ton (reine Kamera) und alle Fehlermeldungen bleiben unberührt. Eingebunden
  in **Audio-Physik, Das Auge und Messwert-Erfassung**; MotionTrace und MotionTrace-Spiel tragen
  dieselbe Logik in sich, weil sie als **Einzeldatei** weitergegeben werden.
- **Seitenumbrüche: Bereiche bleiben ganz, sonst wird zwischen ihren Teilen geschnitten.**
  Bisher suchte das Programm nur dann eine bessere Schnittstelle, wenn das Seitenende einen
  **geschützten Bereich** zerteilte. Ein Bereich, der höher ist als eine Seite, zählt aber gar
  nicht als geschützt – sonst würde er jeden Schnitt in seinem Inneren verbieten. Genau dort
  wurde deshalb ohne Rücksicht geschnitten, mitten durch Tabellenzeilen und Absätze. Jetzt gibt
  es **zwei Ebenen**: die Kanten der Bereiche (Abschnitt, Versuchsteil, Messwert-Box, Foto,
  Ergebnis) – damit ein Bereich ganz auf einer Seite bleibt – und **feine Kanten**
  (Tabellenzeile, Absatz, Überschrift, Bild), die in zu hohen Bereichen einspringen. Behälter
  wie Tabelle oder Abbildung dürfen dabei geteilt werden, ihre Zeilen nicht. Geschnitten wird
  immer so **tief wie möglich**, damit wenig Platz ungenutzt bleibt. Gemessen an einem Protokoll
  mit zwei zu hohen Abschnitten (1,05 und 3,21 Seiten, 120 Tabellenzeilen): fünf Seiten, **kein
  Bereich zerschnitten**, und jeder Schnitt liegt **1,2 px** von einer Zeilenkante entfernt – bei
  60 px Zeilenhöhe also genau auf der Kante, die 1,2 px sind die Rundung der Seitenhöhe (0,15 mm).
- **Die Messwert-Erfassung hatte beide Fehler noch.** Sie stammt aus derselben Vorlage wie das
  Versuchsprotokoll, war aber nie mitrepariert worden: Sie staucht ihre Seiten nicht mehr (die
  Hilfsleinwand war eine ganze Seite hoch, egal wie hoch der Ausschnitt war) und schneidet nach
  denselben Regeln. Gemessen: dieselben fünf Seiten mit denselben Höhen wie oben.
- **Beim PDF entstand auf dem iPad eine überflüssige zweite Datei.** jsPDF bringt eine eigene
  Speicherfassung mit, die vor dem Sichern **ein zweites Fenster** öffnet und dort das Wort
  `downloading...` hineinschreibt; in der Homebildschirm-App bleibt davon eine leere Textdatei neben
  dem PDF liegen. Die Tafel hat längst einen eigenen Weg dafür – echte Datei mit Namen und Typ über
  das **Teilen-Blatt**, Herunterladen nur als Rückfall. Den benutzen jetzt auch **Versuchsprotokoll**
  und **Messwert-Erfassung** sowie der **Dokumentscanner** und der **PDF-Export eines Dokuments** in
  der Tafel selbst. Gemessen: vorher ein zweites Fenster plus Download, jetzt genau **eine** Datei
  (`Pruefprotokoll.pdf`, `application/pdf`, 28 kB) und kein zweites Fenster.
- **Silent Zoo fragte das Mikrofon zweimal an.** Im Tafel-Fenster lässt der Zoo die Tafel messen –
  er wartete darauf aber nur **1,8 Sekunden**. So lange steht der Erlaubnis-Dialog fast nie nur:
  Der Zoo gab auf und fragte **selbst**, und dieser zweite Zugriff beendete den ersten Strom
  (iPadOS lässt nur einen zu). Ergebnis: **zwei Abfragen** hintereinander und danach **kein Pegel**.
  Jetzt meldet die Tafel sofort „ich frage gerade", und der Zoo wartet dann auf ihre Antwort statt
  auf die Uhr. Die kurze Frist gilt nur noch, wenn sich die Tafel überhaupt nicht meldet (alte
  Fassung aus dem Zwischenspeicher). Gemessen mit einem nachgebauten Dialog von 2,5 s: vorher zwei
  Anfragen und kein Pegel, jetzt **eine** Anfrage und 33 Pegel-Pakete in sechs Sekunden.
- **Jeder Fehlversuch ließ eine Tonmaschine offen zurück – bis gar keine mehr entstand.**
  Die Tafel baut für die Tonauswertung einen `AudioContext` und merkt sich ihn erst am **Ende**
  des Aufbaus. Scheitert etwas davor, zeigte die gemerkte Stelle noch auf die alte Maschine (oder
  auf nichts) – das Aufräumen schloss also die **falsche**, und die neue blieb für immer offen.
  Safari lässt nur wenige gleichzeitig zu. In einer Homebildschirm-App, die tagelang läuft,
  sammeln sich die Leichen, bis keine neue mehr entsteht – dann wirft der Browser
  **`InvalidStateError`**, und zwar in **allen** Werkzeugen auf einmal. Das erklärt das
  „bisher ging es doch“: Am Anfang reicht es, nach einigen Fehlversuchen nicht mehr.
  Gemessen: fünf Fehlversuche hinterließen fünf offene Maschinen, jetzt keine – und ein guter
  Versuch danach läuft wieder. Tritt der Fehler doch auf, sagt die Meldung jetzt, dass ein
  Neuladen hilft. Derselbe Fallstrick im Silent Zoo ist mit abgesichert.
- **Ein toter Mikrofonstrom blockierte alles Weitere.** Die Tafel hielt den einmal geholten Strom
  fest, solange eine Tonspur „live“ meldete. Nimmt die Kamera das Mikrofon an sich oder schickt
  iPadOS die App in den Hintergrund, bleibt die Spur live, liefert aber nichts mehr – und von da
  an bekam jeder neue Versuch denselben toten Strom: Die Lärmampel zeigte dauerhaft Ruhe, der
  Silent Zoo rührte sich nicht, und Neustarten half nicht, weil nie wieder gefragt wurde. Jetzt
  wird geprüft, ob das Gerät den Strom noch bedient; taugt er nicht mehr, wird aufgeräumt und
  neu gefragt.
- **Einstellungen bei der Lärmampel.** Auch im Ruhe-Fenster hat die Lärmampel neben „Mikrofon starten"
  ein **⚙**, hervorgehoben, solange es offen ist. Dahinter liegen die **Anzeige** (Ampel · Zeiger ·
  Balken) und der **Warnton** samt Schwelle. Im Fenster stehen dadurch nur noch die Anzeige, der
  Mikrofon-Knopf und die Empfindlichkeit.
- **Einstellungen bei Stoppuhr und Timer.** Beide Fenster haben – wie die Lärmampel – einen
  Einstellungen-Knopf, hinter dem alles steckt, was nicht ständig gebraucht wird: ein **⚙** direkt
  neben „Start" und „Reset" (bei der Stoppuhr hinter „Runde"), hervorgehoben, solange er offen ist.
  Das Stoppuhr-Fenster ist dafür mindestens **330 px** breit, damit die Knopfzeile nie umbricht.
  Dahinter liegen: bei der
  **Stoppuhr** der Schalter für den Rundenknopf, beim **Timer** die Erinnerung vor Schluss samt
  Restzeit, und bei beiden die **Schriftgröße** der Zeitanzeige (−/+, 30 bis 130 px in Achterschritten,
  je Uhr getrennt und **gemerkt**). Auch der **Timer in der Sozialform** hat in seinen Einstellungen eine
  **Schriftgröße** (5 bis 18, Standard 10): Sie zählt in Anteilen der Bildschirmgröße, die Anzeige
  wächst also auf jedem Gerät mit. Im **verkleinerten** Fenster bleibt sie davon unberührt und
  kompakt.
- **Timer: Erinnerung vor Schluss.** Der Schalter **„🔔 Erinnerung vor Schluss"** (im Timer-Fenster
  unter „⚙ Einstellungen", in der Sozialform im Timer-Kasten) mit der Auswahl **30 Sek · 1 · 2 · 3 · 5 Min Restzeit**. Ist er an,
  erklingen bei der eingestellten Restzeit **zwei weiche Schläge** – leiser als der Schlusston, damit
  beides auseinanderzuhalten ist – und eine kurze Einblendung sagt „Noch 1 Min". Der Ton kommt pro
  Durchlauf **genau einmal**; ist die eingestellte Laufzeit kürzer als die Vorwarnzeit, bleibt er aus.
  Beim Einschalten erklingt er einmal zur Probe (das gibt iPadOS zugleich die Freigabe für Töne).
  Schalter und Zeit werden **gemerkt**.
- **Größere Zeitanzeigen:** Timer und Stoppuhr starten im Fenster mit **58 px** statt 44 px (und
  lassen sich dort bis 130 px stellen), in der Sozialform mit **10 vmin** statt 8 vmin – aus der
  letzten Reihe deutlich besser zu lesen.
- **Sozialform verkleinern.** In der laufenden Anzeige sitzt oben rechts das Zeichen **⤡**.
  Damit wird aus der bildschirmfüllenden Anzeige ein **kleines Fenster**, das **Sozialform, Timer und
  Lärmampel** weiter zeigt – die **Tafel bleibt daneben sichtbar und bedienbar**, man kann also
  weiterschreiben, während der Arbeitsauftrag an der Tafel steht. Das Fenster lässt sich am **Balken
  oben** an jede Stelle **verschieben** und bleibt dabei immer ganz im Bild (auch wenn sich der
  Bildschirm dreht). **⤢** stellt die große Anzeige wieder her; das ⚙ und das Öffnen über das
  Werkzeug tun das ebenfalls. Im kleinen Fenster bleibt die **Lärmanzeige gut
  ablesbar**: Zeiger 190 × 112, Balken 190 × 80 und Lampen 44 px – also nur wenig kleiner als in
  der großen Ansicht.
- **Spiele-Suite** (Diverses, Knopf mit der **Spielfigur**): der Knopf öffnet nicht nur ein Spiel,
  sondern die **ganze Spiele-Suite** in einem eigenen Fenster – 26 fertige Unterrichtsspiele
  (Galgenmännchen, Bruno, D-Uno, Termino, Memory, Mathe- und Physik-Tabu, Just Mathe und
  Just Physik, Superhirn, Geobrett-Rallye, Puzzle, Schiffe versenken, Schatzsuche, Breakout …) mit den Filtern der Übersicht (Fach, Jahrgang, Spielform,
  Suche). Die Spiele liegen als **Kopie** in `spiele/` und laufen damit auch **offline**; sie
  starten **im Fenster** statt in einem neuen Tab, **◀ Übersicht** führt zurück. Mit dem Knopf
  **⤢** im Fensterkopf wird das Fenster auf **Vollbild** vergrößert – dann läuft das Spiel so
  groß wie auf einer eigenen Seite, was am Beamer der Normalfall ist; **⤡** holt es zurück an
  seinen Platz. Die drei Knöpfe im Fensterkopf stehen in derselben Reihenfolge wie bei allen
  anderen Fenstern: **Verkleinern, Vollbild, Schließen**. Die Übersicht hat außerdem bei **jedem Spiel einen Teilen-Knopf**, der einen
  QR-Code auf genau dieses Spiel zeigt (siehe Spiele-Suite). Der Service
  Worker hält sie in einem **eigenen Vorrat** (`tafel-spiele`), der ein Tafel-Update übersteht –
  erst wenn `SPIELE_V` in `sw.js` hochgezählt wird, werden sie neu geholt. Das macht
  `~/git/sync-spiele.sh` von selbst, sobald es neue Spielstände in die Tafel kopiert.
- **Silent Zoo** (Diverses, `silentzoo.html`): das **Gegenstück zur Lärmampel** – und wie diese
  ein **eigenes Fenster**, kein Tafelobjekt: es gehört zur Lehrkraft, nicht zu einer Seite, lässt
  sich an den unteren Rand legen und merkt sich seine Einstellung **geräteweit**. Bestraft wird
  nichts, **belohnt wird Ruhe**. Gezeigt wird eine gemalte Landschaft: **Wald**, **Savanne** oder
  **Unterwasserwelt** (Korallen, Seegras, Anemonen, Lichtstrahlen von der Wasseroberfläche);
  umschalten lässt sie sich oben oder im **⚙**, die Tiere passen sich an. Nach **▶ Start** hört das
  Mikrofon mit: Bleibt es für die eingestellte **Ruhezeit** unter der **Schwelle**, kommt ein Tier
  ins Bild – und so weiter, je länger die Ruhe hält, desto voller wird die Landschaft. Wird es zu
  laut, läuft die zweite Uhr: hält der Lärm an, geht jedes Mal ein Tier wieder weg, bis es wieder
  leise wird. Oben links zeigt ein Kasten die **Lautstärke**, die **Schwelle** als Strich und den
  Stand der laufenden Uhr; darunter stehen der Zustand („leise – noch 2:30 min") und die Zahl der
  Tiere. **Der Kasten wächst mit dem Text:** In einem schmal gezogenen Fenster wird er breiter,
  statt dass sich die beiden Angaben überlagern, und reicht auch die volle Breite nicht mehr,
  rutscht die Tierzahl in eine eigene Zeile. Im **⚙** stehen **Empfindlichkeit** (1 bis 16, Standard 6 – ein
  Klassenzimmer ist auch im Gespräch leiser, als man denkt, deshalb ist die Grundverstärkung
  kräftig; gemessen wird in Fließkommazahlen, damit bei Ruhe nicht das eigene Rauschen der
  Messung als Pegel erscheint), **Schwelle**, beide **Zeiten** und
  die **Höchstzahl** der Tiere. Die Ruhezeit reicht von **3 Sekunden bis 5 Minuten** – ab einer
  Minute steht sie als **m:ss** da (z. B. `2:30 min`), damit sie ablesbar bleibt.
  Der Knopf heißt im Betrieb **⏸ Pause**, denn genau das ist er: er hält nur das Mikrofon an,
  **die Tiere bleiben im Bild** und **▶ Start** macht weiter. Weg sind sie erst mit **Zurücksetzen**.
  Das Mikrofon
  läuft nur, solange der Knopf auf **⏸ Pause** steht – aufgenommen oder gespeichert wird nichts.
  Geht es nicht an, **sagt das Bild warum** (nicht erlaubt, kein Mikrofon, kein https), statt stumm
  zu bleiben; eine von iPadOS schlafen gelegte Tonauswertung weckt ein **Tippen ins Bild**.
  **In der Tafel misst immer die Tafel selbst** und schickt den Pegel herüber (allein im Browser
  geöffnet, misst der Zoo wie bisher selbst). Das ist kein Notbehelf, sondern der Normalweg:
  iPadOS gibt das Mikrofon nur **einem** zur Zeit, ein zweiter Zugriff bricht den ersten ab –
  vorher haben sich Lärmampel und Silent Zoo deshalb gegenseitig abgeschaltet.
- **Ruhe: ein Fenster für Lärmampel und Silent Zoo.** Beide wohnen zusammen in **einem Fenster**
  mit dem Namen **Ruhe** und dem **Katzen-Symbol**; den eigenen Knopf für die Lärmampel in der
  Gruppe *Diverses* gibt es nicht mehr (ein Favorit darauf wandert von selbst mit). Oben im Fenster
  stehen die beiden Schalter **🔊 Lärmampel · 🐾 Silent Zoo**; das Fenster wird für die Ampel
  schmal und für den Zoo breit. **Dieselbe Wahl gibt es in der Sozialform**, die sie aber für sich
  trifft: Fenster und Sozialform können Verschiedenes zeigen, ohne sich zu stören.
  - **Ein Mikrofon, eine Messung.** Die Tafel öffnet den Tonstrom **einmal**, rechnet den Pegel
    **einmal** und schickt ihn an jeden, der ihn gerade braucht (Lärmampel, Zoo im Fenster, Zoo in
    der Sozialform – auch gleichzeitig). Im **Ruhe-Fenster** ist immer nur eine der beiden Anzeigen
    zu sehen, darum schaltet das Umschalten dort die andere ab; wird das Fenster geschlossen oder
    minimiert oder die Sozialform verlassen, **gibt der Zoo das Mikrofon frei**. Aus ist es, sobald
    es niemand mehr braucht – eine laufende Aufnahme behält es.
  - Gemessen wird in **Fließkommazahlen** mit stummem Ausgang (Safari rechnet sonst an einem Zweig
    gar nicht, der nirgends endet), und die Tonmaschine entsteht noch **in der Fingerberührung**,
    damit iPadOS sie nicht schlafen legt. Schläft sie doch, sagt das die Anzeige, statt still
    **0 %** zu zeigen.
- **Lärmampel: drei Ansichten.** Über die Schalter **Ampel · Zeiger · Balken** lässt sich die
  Darstellung wechseln – im **Ruhe-Fenster** hinter dem **⚙** und in den **Sozialform-Einstellungen**;
  die Wahl gilt für beide gemeinsam. Voreingestellt ist der **Zeiger**.
  - **Ampel** – die bisherigen drei Leuchten rot/gelb/grün, von denen jeweils eine an ist.
  - **Zeiger** – ein **Zeigerinstrument**: ein Zeiger schlägt über eine Skala aus, die mit
    zunehmender Lautstärke von **grün über orange nach rot** läuft. Die Bewegung ist weich
    (kurze Übergangszeit), damit der Zeiger nicht springt.
  - **Balken** – eine **Balkenkette** wie bei einer Aussteuerungsanzeige: zwölf ansteigende Balken,
    die von links nach rechts **grün, orange, rot** gefärbt sind. Je lauter es ist, desto mehr
    Balken leuchten auf; die übrigen bleiben grau.
  Alle drei zeigen denselben Messwert und dieselbe **Empfindlichkeit**; der Sticker bei Ruhe und die
  Rot-Erkennung laufen in jeder Ansicht weiter. Die gewählte Ansicht wird **gemerkt** und ist beim
  nächsten Start wieder da.
- **Warnton** (Schalter **„🔔 Warnton bei Überschreiten"** samt Regler **Schwelle**, im Fenster und in
  der Sozialform-Einstellungen): Bleibt es lauter als die eingestellte Schwelle (25 % bis 95 %, Standard 70 %),
  ertönt ein kurzer, freundlicher **Zweiklang**. Er kommt erst, wenn die Schwelle **drei Messungen
  hintereinander** überschritten ist – ein einzelnes Husten oder ein fallendes Mäppchen löst ihn
  also nicht aus – und danach frühestens **nach 5 Sekunden** wieder. Beim Einschalten erklingt er
  einmal zur Probe; das gibt iPadOS zugleich die nötige Freigabe für Töne. Schalter und Schwelle
  werden **gemerkt**.
- **Kein Nachleuchten mehr:** Beim Zurückgehen der Anzeige blieben auf dem iPad die **Leucht-Höfe**
  stehen. Die Balken werden deshalb nicht mehr aus Bausteinen der Seite gebaut, sondern auf eine
  **Zeichenfläche gemalt**, die vor jedem Bild komplett geleert wird – damit kann gar nichts mehr
  stehen bleiben. Bei den Lampen bleibt es beim Überblenden einer eigenen Leuchtebene.
- **Mikrofon wieder ausschalten:** Der Knopf heißt, während die Messung läuft, **„⏹ Mikrofon aus"**
  und schaltet sie auf einen Tipp wieder ab – das Mikrofon wird dabei freigegeben (außer eine
  Aufnahme braucht es gerade noch). Vorher stand dort nur „läuft…" und der Knopf war gesperrt.
- **Teilen per QR-Code in weiteren Werkzeugen:** Auch **Video Physik**, **MotionTrace**, **Audio Physik**,
  **Messwert-Analyse**, **Versuchsprotokoll**, die **Zeitleiste der Mathematik und Physik** und die
  **Tabellenkalkulation** haben in ihrer Kopfleiste einen **Teilen-Knopf** mit QR-Code: Die Klasse
  scannt und hat die App auf dem eigenen Gerät. Es ist derselbe Baustein wie in der Spiele-Suite –
  die QR-Bibliothek steckt **in der Datei selbst**, der Knopf funktioniert deshalb auch in den
  einzelnen Kopien ohne weitere Dateien. Wird die Datei lokal geöffnet, zeigt der Code auf die
  veröffentlichte Fassung; über **„Adresse ändern"** lässt sich eine eigene Adresse hinterlegen.
  Die 30 Werkzeuge mit `teilen.js` behalten ihren bisherigen Knopf, der zusätzlich die **eingestellte
  Aufgabe** mitgibt.
- **Sozialform: erst einrichten, dann anzeigen.** Die Sozialform bringt ihre **eigenen
  Einstellungen** mit und hängt nicht mehr an den Werkzeugfenstern. Der Knopf öffnet zuerst ein
  **Einrichtungs-Fenster**, in dem alles der Reihe nach gewählt wird:
  - **Stillarbeit · Partnerarbeit · Gruppenarbeit** als große Karten (die gewählte ist blau umrandet).
    Das Symbol für **Gruppenarbeit** hat ein **breiteres Feld** (32 statt 24 Einheiten) als die
    beiden anderen, damit die drei Figuren einander nicht berühren; es ist dadurch ein Drittel
    breiter, aber genauso hoch – die Karten stehen weiter in einer Reihe.
  - **Angehakt ist am Anfang nichts.** Wer die Sozialform aufruft, bekommt erst die nackte Wahl
    der Arbeitsform; Gruppen, Rollen, Puzzle, Speeddating und Timer schaltet man dazu. Die Wahl
    bleibt danach für das nächste Mal gespeichert – ein bereits gespeicherter Stand bleibt also,
    wie er ist.
  - **Zu zweit entscheidet ein Umschalter**, nicht zwei Häkchen: **ohne Einteilung · 👥 Paare ·
    🔁 Speeddating**. Feste Paare und wechselnde Partner schließen einander aus – beim
    Speeddating wechseln die Paare ja gerade –, zwei Häkchen nebeneinander ließen aber zu, beides
    anzukreuzen. Bei Still- und Gruppenarbeit steht dort wie bisher das Häkchen für die Gruppen.
  - **Die Einteilung folgt der Arbeitsform.** Wer von Gruppen- auf Partnerarbeit wechselt, bekommt
    **neue Paare** – früher blieben die Vierergruppen stehen und wurden zu zweit angezeigt. Zu
    zweit heißen sie **Paar 1, Paar 2 …** statt „Gruppe 1“, und **↻ Neu mischen** bleibt dort
    erreichbar (es stand früher in derselben Zeile wie die Gruppengröße und verschwand mit ihr).
    Speeddating wird beim Wechsel auf eine andere Form abgeschaltet, statt unsichtbar
    mitzulaufen.
  - **Gruppen** (nur bei Partner- und Gruppenarbeit): Auf Wunsch teilt die Tafel die **Klassenliste**
    ein – bei Partnerarbeit zu zweit, sonst in Gruppen der eingestellten Größe (2 bis 8).
    **↻ Neu mischen** würfelt neu; die Einteilung steht gleich als Vorschau darunter und ist
    dieselbe wie im Fenster **Gruppen bilden**. Sie gehört zu **dieser Klasse**: Beim Wechsel des
    Projekts wird sie verworfen (sonst stünden dort die Namen der vorigen Klasse), und die nächste
    Einteilung wird aus der Liste der neuen Klasse gewürfelt.
  - **🛡️ Rollen zuweisen** (nur bei Gruppenarbeit): verteilt die fünf Rollen
    **🔭 Späher · ✨ Magier · 💚 Heiler · 🛡️ Wächter · 🔮 Seher**. Sind Gruppen eingeteilt,
    bekommt **jede Gruppe alle Rollen** – bei Fünfergruppen hat jedes Kind genau eine.
    **Sind es weniger Kinder als Rollen, tragen manche zwei** (bei zwei Kindern drei und zwei):
    Die übrigen Rollen gehen reihum noch einmal an die Gruppe, damit keine liegen bleibt.
    Bei größeren Gruppen rechnen die Übrigen ohne eigene Rolle mit und stehen als
    „ohne eigene Rolle" darunter. Ohne Gruppen werden die Rollen **einmal für die
    ganze Klasse** vergeben. Wer in der **Klassenliste** schon eine Rolle trägt, behält sie –
    eine dort getroffene Einteilung wirkt hier also weiter; alle übrigen werden gemischt verteilt.
    **🎲 neu verteilen** würfelt neu, **? Rollen erklären** öffnet die Erklärung
    (Auftrag, typischer Satz und die Fähigkeit, die **einmal je Aufgabe** einsetzbar ist).
    - **Von Hand ändern:** Jede Zeile der Verteilung ist antippbar – angetippt wird die **Rolle**,
      gewählt wird, **wer sie bekommt** (mit dem Hinweis, was die Betreffenden bisher tragen).
      Die beiden **tauschen**: Wer die Rolle hatte, bekommt dafür die des anderen, oder rückt zu
      den Übrigen, wenn der neue Träger bisher keine hatte. So bleibt jede Rolle vergeben und
      niemand verliert seine ohne Ersatz. Das geht auch noch in der **laufenden Anzeige**.
    - Eine Einteilung, die älter ist als die Klassenliste, wird vor dem Verteilen bereinigt:
      Wer nicht mehr in der Liste steht, fällt heraus.
  - **🧩 Expertengruppen (Gruppenpuzzle)** (nur bei Gruppenarbeit, braucht eine Einteilung):
    Die eingeteilten Gruppen sind die **Stammgruppen**; jedes Kind bekommt ein **Thema** und
    trifft sich mit allen, die dasselbe haben, in der **Expertengruppe**. Die **Zahl der Themen**
    steht mit −/+ daneben, die **Namen** im Feld darunter (mit `;` trennen – wer nichts einträgt,
    bekommt „Thema 1, Thema 2 …"). Verteilt wird reihum, mit einem Versatz je Stammgruppe:
    So sitzt in **jeder Expertengruppe mindestens eines aus jeder Stammgruppe**, und jede
    Stammgruppe hat hinterher zu **jedem** Thema jemanden. Gehen Themen und Gruppengröße nicht
    auf, unterscheiden sich die Expertengruppen um höchstens ein Kind. Hat eine Stammgruppe
    **weniger Kinder als es Themen gibt**, sagt ein Hinweis, dass dort hinterher ein Thema fehlt.
    **🎲 neu verteilen** würfelt neu; neue Gruppen ziehen die Experten automatisch nach.
  - **🔁 Speeddating** (nur bei Partnerarbeit): Nach jeder Runde wechselt der Partner.
    Gepaart wird nach dem **Rundenturnier**, also so, dass **jede/r jede/n genau einmal** trifft –
    möglich sind bei *n* Kindern *n*−1 Runden (bei ungerader Zahl *n*, dann ist in jeder Runde
    ein **Trio** dabei, das wandert, damit niemand aussetzt). Mit −/+ wird gewählt, **wie viele
    Runden** gespielt werden. Gewechselt wird mit **▶ weiter** oder, wenn der Timer läuft,
    **sobald die Zeit um ist** – die Uhr stellt sich dann selbst wieder auf die volle Zeit.
    Dazu läutet auf Wunsch eine **🔔 Glocke**; ▶ daneben spielt sie einmal zur Probe
    (das gibt sie auf dem iPad zugleich für später frei).
  - **Timer**: an oder aus. In **einer Zeile** stehen die Vorgaben 5 · 10 · 15 · 20 · 45 Minuten und
    daneben das Feld mit −/+ für jede andere Zeit; in der zweiten Zeile die **Erinnerung** vor
    Schluss und die **Schriftgröße** der Zeitanzeige.
  - **Ruhe-Anzeige**: **ohne**, **🔊 Lärmampel** oder **🐾 Silent Zoo**. Darunter stehen die
    Einstellungen des Gewählten, je zwei Angaben nebeneinander:
    - **Lärmampel**: *Anzeige* (Ampel · Zeiger · Balken) und *Empfindlichkeit*, darunter *Warnton*
      mit seiner *Schwelle*.
    - **Silent Zoo**: *Landschaft* (Wald · Savanne · Meer) und *Empfindlichkeit*, darunter *Schwelle*
      und die *Höchstzahl* der Tiere sowie **leise → ein Tier kommt nach** und
      **laut → ein Tier geht nach** (mit −/+; die Ruhezeit geht bis **5 Minuten** und springt
      unten in Sekunden-, oben in größeren Schritten). Diese Werte liegen dort, wo der Zoo sie
      auch selbst speichert – sie gelten also ebenso im Ruhe-Fenster und wandern sofort in jeden
      offenen Zoo. Jeder Reglerschubs **wird sofort gesichert**, nicht erst beim Loslassen – sonst
      wäre der Wert verloren, wenn Safari am Finger kein `change` meldet.
    Dazu der **⭐ Sticker**: bei der Ampel, *wenn sie bis zum Timer-Ende nicht rot wird*, beim Zoo,
    *wenn bis zum Timer-Ende kein Tier wieder weggeht*.
  - **▶ Starten** schaltet um auf die **Anzeige**: großes Symbol der Sozialform, die **Zeit** groß,
    darunter die gewählte Ruhe-Anzeige und – falls eingeteilt – die **Gruppen** samt **Rollen**.
    Beim **Gruppenpuzzle** steht dort stattdessen eine Leiste, die zwischen
    **🧩 Expertenarbeit** (die Expertengruppen, je Name die Stammgruppe dahinter) und
    **👥 Stammgruppen** (je Name das Thema, bei eingeschalteten Rollen auch das Rollenzeichen
    davor) umschaltet – so findet die Klasse nach der Expertenphase wieder zusammen und sieht,
    wer worüber berichtet. Beim **Speeddating** steht dort die laufende **Runde** mit den Paaren
    und der Knopf für die nächste. Die Gruppenzeile entfällt beim Puzzle wie beim Speeddating:
    Die Einteilung steckt schon in den Karten darunter, zweimal gezeigt schöbe sie die eigentliche
    Antwort aus dem Bild. **Passt die Anzeige einmal nicht auf den Bildschirm** – viele Paare,
    flaches Fenster –, **lässt sie sich scrollen**, und Symbol und Zeit bleiben oben erreichbar
    (`justify-content:safe center`; mit einfachem `center` schöbe ein zu hoher Inhalt den Kopf
    nach oben aus dem Bild, und dorthin käme man auch mit Scrollen nicht mehr). Beim Silent Zoo
    füllt die **Landschaft fast das ganze Fenster**; **Symbol, Beschriftung und Zeit liegen oben
    darauf** – ohne Kasten, nur mit einem weichen hellen Schein, damit sie auf jedem Hintergrund
    lesbar bleiben (im kleinen Fenster rücken sie nach rechts, damit sie nicht auf dem Pegelkasten
    des Zoos liegen). Der Zoo zeigt dort **nur das Bild**: seine eigene
    Leiste ist ausgeblendet, gestartet und zurückgesetzt wird er von der Tafel.
    **Ohne Mikrofon zeigt der Zoo trotzdem seine Landschaft** und sagt in seinem eigenen Bild,
    dass das Mikrofon fehlt – das ist deutlicher, als die Sozialform ohne jede Erklärung ohne
    Zoo zu lassen. Nur wenn auch die Landschaft nicht lädt, bleibt der Kasten weg.
    **Und keinen leeren Kasten gibt es seither auch:** Früher wurde
    die Zoo-Darstellung schon beim Starten eingeschaltet, der Rahmen aber erst geladen, wenn der
    Zugriff erlaubt war. Wurde er abgelehnt, blieb ein leeres Feld von über 500 px Höhe stehen und
    schob Symbol, Zeit und Gruppen aus dem Bild. Jetzt erscheint der Kasten erst, wenn die
    Landschaft wirklich da ist; sonst läuft die Sozialform ohne ihn weiter, mit einem Hinweis. Störende Knöpfe gibt
    es nicht mehr – nur oben rechts drei kleine Zeichen: **⏸** Pause, **⤡** verkleinern und
    **×** schließen.
  - **⏸ Pause** geht **zurück in die Einstellungen, ohne etwas zu verlieren**: Der Timer bleibt
    mit seiner **Restzeit** stehen, die **Tiere bleiben im Bild**, Mikrofon frei. Oben steht
    *Pause – Einstellungen ändern*, der große Knopf heißt **▶ Weiter**. So lassen sich
    Empfindlichkeit, Schwelle, Ruhezeit oder auch die Sozialform mitten in der Arbeitsphase
    ändern. **▶ Weiter** setzt fort; nur wenn die **Minuten** verstellt wurden, beginnt der Timer
    neu. **×** beendet dagegen alles und setzt den Timer zurück.
  - **Verkleinert** wird daraus ein **verschiebbares Fenster** über der Tafel, das alles weiterlaufen
    lässt: Zeit, Ruhe-Anzeige und Gruppen bleiben zu sehen, die Tafel daneben bedienbar. Am **Balken
    oben** lässt es sich an jede Stelle ziehen und bleibt ganz im Bild.
  - Die Wahl (Form, Gruppengröße, Timer, Ruhe) wird **geräteweit gemerkt** (`tafel_soz`), beim
    nächsten Öffnen steht alles wieder so da – samt einer frischen Gruppeneinteilung. Reicht die
    Höhe nicht, **rollen die Einstellungen**, und die Zeile mit **▶ Starten** bleibt unten stehen.
- **Stift-Testseite** `pentest.html` (im selben Ordner, direkt aufrufbar): kleine, von der Tafel
  unabhängige Seite zum Prüfen der Stifteingabe – zählt Pointer- und Touch-Ereignisse gegen die
  tatsächlich gezeichneten Striche und lässt `preventDefault`, `PointerCapture` und die Eingabeart
  umschalten. Damit lässt sich eingrenzen, ob fehlende Striche an der App oder am Browser liegen.
- **Maßstab kalibrieren** (Einstellungen → Tafelblatt, optional): Standard ist auf das **iPad**
  abgestimmt: **5 cm = 261 px** (52,2 px = 1 cm, am iPad nachgemessen) – ohne Zutun ändert sich nichts.
  Wer den alten Standard (37,8 px) verwendet hat, bekommt beim Update automatisch den neuen Wert; eine
  selbst kalibrierte Einstellung bleibt erhalten. Bei Bedarf den angezeigten Balken mit
  einem echten Lineal messen und mit ＋/− auf **genau 5 cm** stellen; Lineal, Geodreieck und
  Karo-Muster übernehmen den Maßstab (ihre Zentimeter-Angaben bleiben dabei gleich), „Standard"
  stellt den Ausgangswert wieder her. Die Einstellung gilt geräteweit.
- **Maus:** Rechts- und Mittelklick zeichnen nicht (nur die linke Taste) – relevant an Geräten mit
  Maus/Trackpad oder Stiften mit Knopf.
- **Erscheinung der Leisten** (Einstellungen → „Leisten"): **Dunkel** oder **Hell** (Voreinstellung) – bei Hell
  cremeweiße Knöpfe mit schwarzen Symbolen und Beschriftungen. Darunter stehen je Variante mehrere
  **Farbtöne** zur Wahl: dunkel = Graphit, Dunkelblau, dunkles Weinrot, Dunkelbraun, Dunkelgrün;
  hell = Cremeweiß, Hellblau, Hellgelb, Beige, Hellgrau (Voreinstellung). Gilt für alle drei Leisten samt Stift-/Formen-
  Popovers; jede Variante merkt sich ihren Farbton. Die Einstellung gilt geräteweit (projektübergreifend).
  Bei dunklem Hintergrund schreibt der Stift automatisch weiß.
- **Kontextmenü verschieben:** Oben im Kontextmenü sitzt ein **Griff** (der kleine graue Balken, durch eine feine
  Linie vom Inhalt darunter abgesetzt). Daran lässt sich das
  Menü an eine beliebige Stelle schieben – praktisch, wenn es gerade die Form verdeckt, die man bearbeitet.
  Einmal verschoben, bleibt es dort stehen (auch bei einem anderen Objekt und nach dem Neuladen); der kleine runde
  Knopf **↺** oben rechts stellt es wieder neben das ausgewählte Objekt. Der ☰-Knopf wandert mit.
- **Ebene ändern:** Im Kontextmenü eines ausgewählten Objekts gibt es **▲ Vor / ▼ Zurück** (eine Ebene)
  und **⤒ Ganz vorn / ⤓ Ganz hinten**. Funktioniert auch mit einer Mehrfachauswahl und mit
  eingebetteten Werkzeugen (Tabelle, Glücksrad …) gegenüber Gezeichnetem.
- **Angetipptes Objekt kommt nach vorne:** Liegen zwei **Werkzeuge, Videos, Bilder oder
  Dokumente** übereinander, genügt ein Tipp auf das hintere – es rückt sofort vor das andere,
  „⤒ Ganz vorn" braucht man dafür nicht mehr. Das gilt in **beiden Modi**: beim **Auswählen**
  (Tipp auf das Objekt) und beim **Bedienen** (Tipp in das Werkzeug selbst – die Tafel erkennt am
  Tastaturfokus, welches gemeint ist). Dasselbe passierte schon bisher beim Anfassen an der
  Kopfleiste und beim Aufklappen einer Minimier-Pille.
  **Was darauf liegt, kommt mit:** Striche, Texte und Formen, die **ganz im Rahmen** des Objekts
  stehen und vorher **darüber** lagen, werden mit nach vorne gestellt – sonst verschwände die
  Beschriftung unter dem Bild, das man bloß greifen wollte. Was vorher **darunter** lag, bleibt
  unten, und Gezeichnetes außerhalb des Rahmens behält seinen Platz.
  **Dabei lädt nichts neu:** Die Reihenfolge der Einbettungen steckt seit Version 688 in der
  Stapelfolge (z-index) statt in der Reihenfolge im Dokument. Vorher wurden die Rahmen umgehängt,
  und Safari lud sie dabei neu – ein laufendes Video sprang an den Anfang zurück. Jetzt läuft es
  weiter, auch wenn man es nach vorne holt.
- **Eigene Fenster nach vorne:** Auch bei den Fenstern, die kein Tafelobjekt sind (Taschenrechner,
  Stoppuhr, Timer, Umfrage, Ruhe, QR-Code, Lehrer-Stundenplan …), kommt das angetippte nach
  vorne, wenn zwei übereinanderliegen. Menüs, Meldungen und das Kontextmenü bleiben darüber.
- **Text:** Textfelder anlegen; **Doppeltipp** auf einen Text zum Nachbearbeiten. Bei ausgewähltem
  Text bietet das **Kontextmenü** zusätzlich **Fett, Kursiv, Aufzählung (Liste)** und eine
  **Schriftgrößen-Einstellung** (＋/−). Texte sind immer **linksbündig am Textanker** – auch dann,
  wenn auf derselben Seite Objekte mit zentrierter Beschriftung liegen (Uhr, Koordinatensystem,
  Diagramm). Das war bis Version 329 nach dem Laden einer Datei nicht zuverlässig der Fall.
- **Diktierstift** (Schreibwerkzeuge, Mikrofon-Symbol): an die gewünschte Stelle tippen und sprechen – der
  erkannte Text erscheint live in einem Textfeld (Deutsch, Web-Spracherkennung von Safari/Siri). Gesprochene
  Satzzeichen: „Punkt“, „Komma“, „Fragezeichen“, „Ausrufezeichen“, „Doppelpunkt“, „neue Zeile“ („Punkt A“ bleibt
  als Wort stehen). „■ Stopp“ beendet das Zuhören und lässt das Textfeld mit Tastatur offen, um den Text zu korrigieren; „✓ Fertig“ oder Wegtippen übernimmt den Text als normales Textobjekt (Farbe wie beim Text). Mit dem Diktierstift auf einen vorhandenen Text tippen = dort weiterdiktieren; Doppeltipp (Auswahl) öffnet jeden Text zum Bearbeiten.
  Während des Diktats bleibt die Bildschirmtastatur zu. Ist die Spracherkennung nicht verfügbar oder nicht
  erlaubt, bleibt das Textfeld offen – dann die **Mikrofon-Taste der iPad-Tastatur** zum Diktieren nutzen.
  **Wichtig:** In der **App vom Home-Bildschirm** sperrt iPadOS die Web-Spracherkennung – die Tafel merkt das nach
  ein paar Sekunden, blendet den Hinweis „Mikrofon-Taste der Tastatur verwenden“ ein und lässt das Textfeld mit
  Tastatur offen (dort funktioniert das iPad-Diktat immer). Im **Safari-Browser** läuft das Diktat direkt; Safari
  braucht dafür „Siri & Diktat“ und eine Internetverbindung. Auch **Mindmap** und **Pinnwand** haben einen 🎙-Knopf; lässt Safari die Spracherkennung im eingebetteten Werkzeug nicht zu, übernimmt die **Tafel selbst** das Zuhören und schickt den Text ins Werkzeug.
- **Mindmap** (Schreibwerkzeuge): Thema in der Mitte; **+ Unterpunkt** / **+ Nachbar** hängen Äste an
  (neuer Knoten wird automatisch frei platziert und sofort beschriftet), Knoten **antippen** = auswählen,
  **nochmal antippen** = Text ändern (Enter fertig, Esc abbrechen, Tab = weiterer Unterpunkt), **ziehen** =
  verschieben (Unterpunkte wandern mit), **🎙** diktiert den Knotentext, **🗑** löscht einen Ast, **🎨** färbt
  einen Ast, **↶** Rückgängig, **⟳ Ordnen** ordnet alles kreisförmig ohne Überlappungen an, **A−/A+** sowie
  Schrift (fett/kursiv) im Kontextmenü, **🖼 Tafel / 📋 Kopieren** als Bild und **⇪ Teilen**: Der
  QR-Code gibt die **ganze Mindmap** an die Klasse – wer ihn scannt, hat sie auf dem eigenen Gerät und
  kann dort **weiterarbeiten** (auf der geteilten Fassung ist der Teilen-Knopf ausgeblendet).
  Passt sich automatisch der Objektgröße an; auch „Als eigene Seite anzeigen“.
- **Reihenfolge** (Diverses, `reihenfolge.html`): Eine **Argumentationskette** liegt **gemischt** als
  Kartenstapel vor und muss in die richtige Reihenfolge gebracht werden – von der Voraussetzung über
  die Begründungen bis zum Ergebnis.
  - **Ordnen:** Jede Karte hat links einen **Ziehgriff** (die Nummer mit den Punkten darunter). Nur
    dort beginnt das Verschieben – **über der Karte selbst wischt man wie gewohnt und die Liste
    scrollt**. So kommt man auch bei langen Ketten überall hin, ohne aus Versehen etwas zu
    verschieben. Beim Ziehen zeigt eine gestrichelte Lücke, wo die Karte landet; hält man den Finger
    am oberen oder unteren Rand, **rollt die Liste von selbst weiter**. Alternativ verschieben die
    Knöpfe **▲ ▼** eine Karte um einen Platz.
  - **🔀 Mischen** mischt neu (und sorgt dafür, dass die Lösung nicht zufällig schon dasteht),
    **✓ Prüfen** färbt jede Karte grün oder rot und zeigt „x von n an der richtigen Stelle",
    **🕘 Lösung** stellt die richtige Reihenfolge her.
  - **📚 Aufgaben** (Symbol: Buchrücken im Regal – das aufgeschlagene Buch steht fürs Glossar)
    öffnet die Bibliothek mit **49 fertigen Ketten** (rund 517 Schritte), filterbar
    nach **Fach, Jahrgangsstufe und Themenbereich**. Sie umfasst drei Sorten:
    - **Beweise:** Winkelsumme im Dreieck (Jgst. 7, über die Parallele durch C und die
      Wechselwinkel), Satz des Thales (Jgst. 8) und Irrationalität von Wurzel 2 (Jgst. 9).
    - **Ursache-Wirkungs-Ketten aus der Physik** (Jgst. 10): Magnetkugel im Kupferrohr, Kraft
      zwischen parallelen Leitern, **Wirbelstrombremse**, **Induktionsherd** und **Entstehung der
      Nordlichter** – jeweils von der Beobachtung über Induktionsgesetz, Lorentzkraft und
      Energiebilanz bis zur Erklärung. Dazu der **Gleichstrommotor** in sieben Schritten: Lorentzkraft
      auf die beiden Längsseiten der Leiterschlaufe, Totpunkt und Trägheit, und daraus die
      Notwendigkeit des Kommutators mit den Schleifkontakten. Zu jedem Schritt gehört ein Bild
      (Blick längs der Drehachse): Polschuhe, Feldlinien, die Querschnitte der beiden Längsseiten
      mit × und •, die Kraftpfeile und der Drehsinn, am Schluss der geteilte Ring mit den
      Schleifkontakten. Als Gegenstück dazu der **Generator** in sieben Schritten – derselbe Aufbau,
      nur von außen gedreht: Lorentzkraft auf die mitbewegten Ladungen längs des Drahtes, Totpunkt
      ohne Spannung, Umkehr der Spannung dahinter (über zwei Schleifringe wäre das Wechselspannung)
      und derselbe Kommutator, der daraus eine pulsierende Gleichspannung macht; dort zeigen die
      Bilder statt der Kraftpfeile die Bewegungsrichtung der Längsseiten. Und der **Transformator**
      in sieben Schritten: zwei Spulen auf einem Eisenkern, das wechselnde Feld, der Fluss im Kern,
      das Induktionsgesetz, das Verhältnis der Windungszahlen, warum es mit Gleichspannung nicht
      geht und am Schluss U₁ · I₁ = U₂ · I₂ als Grund für die Hochspannungsübertragung – mit
      Schaltbildern vom Kern mit beiden Spulen, Flusspfeilen, Quelle und Messgerät. Dazu die **Knobelaufgabe
      Umschütträtsel**: mit einem 3-Liter- und einem 5-Liter-Gefäß genau 4 Liter abmessen (Jgst. 5).
    - **Lösungsalgorithmen – „Wie gehe ich vor?":** Dreisatz (6), Prozentaufgabe mit gesuchtem
      Grundwert (6), ungleichnamige Brüche addieren (6), lineare Gleichung (7), Textaufgabe in eine
      Gleichung übersetzen (7), **Konstruktionen mit Zirkel und Lineal** – Mittelsenkrechte,
      Winkelhalbierende, Umkreis und Inkreis (7) –, **Dreieckskonstruktionen zu den Kongruenzsätzen
      SSS, SWS, WSW und SsW** (7, jeweils mit Planfigur, Probe und der Begründung, warum die
      Angaben eindeutig sind), Geradengleichung aus zwei Punkten (8),
      Gleichungssystem mit dem Additionsverfahren (8), quadratische Gleichung (9), Wurzelgleichung
      (9), Sachaufgabe mit dem Satz des Pythagoras (9), Strahlensatzaufgabe (9), Baumdiagramm mit
      Pfadregeln (9), Extremwertaufgabe mit quadratischer Funktion (9), Exponentialgleichung (10),
      Extremwertaufgabe mit Ableitung (11), **Heron-Verfahren** zur Wurzelberechnung (9),
      **Newton-Verfahren** zur Nullstellensuche (11), Signifikanztest (12), Schnittpunkt von Gerade und Ebene
      (13), Fläche zwischen Graph und x-Achse (13); in Physik: eine Aufgabe systematisch rechnen
      (7), Messwerte auswerten und Proportionalität prüfen (8), Bildkonstruktion an der Sammellinse
      (8), Aufgabe mit der Linsengleichung (8), Sachaufgabe mit dem Energieerhaltungssatz (9),
      Gesamtwiderstand einer gemischten Schaltung (9), Kräftezerlegung an der schiefen Ebene (10),
      Altersbestimmung über die Halbwertszeit (10) und Bewegung mit konstanter Beschleunigung (11).
    Mit **✎ Schritte** trägt man eigene Ketten ein: eine
    Überschrift und je Zeile ein Schritt, in der richtigen Reihenfolge – gemischt wird beim Übernehmen.
  - **Bilder zur Veranschaulichung:** Die geometrischen Ketten bringen **Figuren** mit, die beim
    Übernehmen erzeugt werden.
    - Bei den **Konstruktionen** (Mittelsenkrechte, Winkelhalbierende, Umkreis, Inkreis, SSS, SWS,
      WSW, SsW), den beiden geometrischen **Beweisen** (Satz des Thales, Winkelsumme im Dreieck) und
      den beiden **Physik-Ketten** zum Elektromagnetismus (Kraft zwischen parallelen Leitern,
      Magnetkugel im Kupferrohr – mit Magnetfeld, Stromrichtung und Kraftpfeilen)
      gehört **zu jedem Schritt ein eigenes Bild**: Es zeigt die Figur so, wie sie **nach diesem
      Schritt** aussieht – das jeweils **neu hinzukommende Element rot**, alles Frühere schwarz oder
      grau. Einstich, Zirkelöffnung und Hinweise erscheinen nur in ihrem eigenen Schritt, damit die
      Zeichnung nicht zuwächst.
    - Bei vier Vorgehensketten (Pythagoras, Strahlensatz, schiefe Ebene, Linsengleichung) steht
      **eine Figur zur ganzen Aufgabe** unter der Überschrift.
    - Der Knopf in der zweiten Leiste schaltet die **Darstellung** weiter und zeigt dabei an, welche
      gerade gilt: **🖼 Text + Bild** → **🖼 nur Bilder** → **🖼 nur Text**. Mit Bildern wird die Kette
      zur geführten Konstruktionsbeschreibung, ohne Bilder ist sie anspruchsvoller – und **nur
      Bilder** macht daraus eine rein geometrische Aufgabe: Die Karten zeigen allein die Figuren,
      und die Reihenfolge muss aus der Zeichnung erschlossen werden. **Nur Bilder** erscheint nur
      dort, wo **jeder** Schritt ein eigenes Bild hat, also bei den zwölf Ketten mit Schrittbildern.
      Ein **Tipp auf ein Bild** zeigt es groß. Gedruckt wird in der gewählten Darstellung, und beim
      **Teilen** bekommen die Schüler genau die Darstellung, die an der Tafel eingestellt war – ohne
      Umschalter, damit „nur Bilder" nicht mit einem Tipp wieder zum Text wird.
    - Die Figuren werden **im Gerät gezeichnet** (Canvas, keine Bilddateien) und automatisch auf den
      bemalten Bereich zugeschnitten – je Kette auf denselben Ausschnitt, damit nichts springt. Sie
      werden **mit dem Projekt gespeichert**, sind also auch ohne Netz wieder da.
  - **Eigene Aufgaben aufheben:** Im selben Fenster lässt sich **„in meine Bibliothek aufnehmen"**
    ankreuzen und dazu **Fach und Jahrgangsstufe** wählen. Die Aufgabe wird dann **auf dem Gerät
    gespeichert** (unabhängig vom Projekt) und erscheint in der Auswahl unter dem Bereich **„Eigene
    Aufgaben"** – mit denselben Filtern wie die mitgelieferten Ketten. Der Knopf **📂 Eigene** zeigt,
    wie viele es sind, und öffnet eine Liste zum **Laden** und **Löschen**. Eine Aufgabe mit gleicher
    Überschrift wird ersetzt, nicht doppelt angelegt.
    Dort stehen auch **⬆ Exportieren** und **⬇ Importieren**: Der Export sichert alle eigenen
    Aufgaben als `.json`-Datei, der Import liest sie auf einem anderen Gerät (oder nach dem Löschen
    der Website-Daten) wieder ein. Gleichnamige Aufgaben werden ersetzt und unbrauchbare Einträge
    übersprungen – dieselbe Datei zweimal einzulesen verdoppelt also nichts.
  - Dazu **A−/A+**, **🖨 Drucken** (Arbeitsblatt mit Ankreuzkästchen je Karte), **🖼 Tafel / 📋 Kopieren**
    und der Umschalter **Benutzen/Bearbeiten** – in der Tafel **ganz links in der Kopfleiste des
    Fensters**, außerhalb der Tafel oben rechts im Werkzeug selbst. Beim Benutzen bleiben nur
    **🔀 Mischen**, **✓ Prüfen**, **🕘 Lösung**, **⇧ Teilen** und die Anzeige der Schrittzahl stehen;
    **📊 Aufgaben**, **✎ Schritte**, **Schrift A−/A+**, **🖨 Drucken**, **🖼 Tafel**, **📋 Kopieren**,
    **📂 Eigene** und **Leeren** verschwinden. Reihenfolge und Stand werden **mit dem Tafel-Projekt
    gespeichert**.
- **Lehrerstatus** (Diverses, `lehrerstatus.html`): eine **Ampel als Schild** – gedacht für die
  Tür, das Pult oder die Freiarbeit, damit die Klasse ohne Nachfragen sieht, woran sie ist.
  **Angetippt wird die Leuchte** (oder ihre Aufschrift), dann leuchtet sie und die anderen
  verlöschen: **rot „nicht stören"**, **orange „in dringenden Fällen"**, **grün „ansprechbar"**
  (grün ist die Vorgabe). Die Ampel **wächst mit dem Objekt**; wird es sehr schmal, bleibt nur
  die Ampel ohne Aufschrift stehen. Der gewählte Stand wird **mit dem Tafel-Projekt gespeichert**.
  Bedient wird sie wie jedes Tafelobjekt über **„Objekt bedienen"**.
- **Links** (Diverses, `links.html`): die **Lesezeichenliste für den Unterricht** – Seiten, die man
  immer wieder braucht, liegen als Knopf bereit; ein Tipp öffnet sie. Wie der Lehrer-Stundenplan
  **kein Tafelobjekt, sondern ein eigenes Fenster**, und **geräteweit gespeichert** (`tafel_links`):
  dieselbe Liste in jedem Projekt, in jeder Klasse, auf jeder Seite.
  - **+ Neuer Link**: Name und Adresse; `https://` darf fehlen und wird ergänzt, eine Adresse, die der
    Browser nicht versteht, wird abgelehnt. **Suchen** filtert schon beim Tippen nach **Name und
    Adresse**. **Ordnen** blendet je Zeile **↑ ↓** (verschieben), **✎** (ändern) und **×** (löschen) ein.
  - **▣** zeigt den Link als **QR-Code** (Ruhezone aus der Modulzahl gerechnet, also wirklich 4 Module),
    damit die Klasse die Seite auf dem eigenen Gerät öffnet, ohne abzutippen.
  - **⊞** legt die Seite als **bewegliches Objekt auf die Tafel**, statt einen Tab zu öffnen – das ist
    der „tafelinterne Browser“, soweit es ihn geben kann: **Jede Webseite entscheidet selbst, ob sie
    sich einbetten lässt** (X-Frame-Options/CSP), und das lässt sich weder umgehen noch vorher
    abfragen. Gemessen im Dezember 2026: **GeoGebra, Mathegym, Abiturlösung** und die einzelnen
    **PhET-Simulationen** erlauben es, **LEIFIphysik, ISB, IQB, MintApps** und die PhET-Startseite
    nicht – dort bleibt die Fläche leer und die Platzhalterkarte des Objekts bietet „↗ Öffnen“ an.
  - Angelegt ist die Liste mit **GeoGebra, LEIFIphysik, PhET, Mathegym, Abiturlösung, MintApps, ISB,
    IQB** und **ByCS** (`portal.bycs.de`); gelöschte Vorgaben holt in der Hilfe „Vorgabe-Links wieder
    ergänzen“ zurück. **ByCS** sperrt das Einbetten zwar nicht, die **Anmeldung schlägt im Rahmen aber
    fehl** (Sitzungs-Cookies, wie beim Vertretungsplan) – also im Browser öffnen, nicht mit ⊞.
- **Lehrer-Stundenplan** (Diverses, `lehrerplan.html`): der **eigene** Wochenplan der Lehrkraft,
  unabhängig von der Klasse – Zeiten links, **Mo–Fr** (auf Wunsch **Mo–Sa**) als Spalten.
  Er ist **kein Tafelobjekt, sondern ein eigenes Fenster**: Der Knopf öffnet ihn, das × schließt ihn,
  und alles Eingetragene bleibt erhalten – der Plan gehört zur Lehrkraft, nicht zu einer Seite oder
  Klasse, und wird **geräteweit gespeichert** (also in jedem Projekt derselbe).
  - **Rote Linie für die aktuelle Uhrzeit:** wie beim Klassen-Stundenplan – eine dünne rote Linie quer
    durch den Plan, anteilig innerhalb der laufenden Einheit, alle 30 Sekunden nachgeführt.
  - **Zweiter Reiter „🔁 Vertretungsplan":** Dort steht eine Karte mit der hinterlegten Adresse
    (Standard: `hca.webuntis.com`) und dem Knopf **„↗ Vertretungsplan öffnen"**, der die Seite im
    **eigenen Tab** öffnet. Das ist kein Umweg, sondern nötig: **WebUntis lässt sich zwar einbetten,
    die Anmeldung schlägt im Rahmen aber fehl** („Es ist ein Fehler aufgetreten") – der Browser gibt
    einer eingebetteten fremden Seite die Sitzungs-Cookies nicht. Über **✎ Link** lässt sich eine
    andere Adresse hinterlegen; hat die Schule einen **öffentlichen Vertretungs-Monitor** (ohne
    Anmeldung), zeigt ihn **„trotzdem hier versuchen"** direkt im Fenster an.
  - **Dritter Reiter „📅 Termine" – der Terminkalender der Lehrkraft.** Umschaltbar zwischen
    **Monat** und **Woche**: Die Monatsansicht zeigt Punkte an belegten Tagen, die **Wochenansicht**
    über die ganze Breite sieben Tagesspalten **mit den Einträgen im Klartext** (Uhrzeit und Titel,
    Erinnerungen gelb, eingelesene Kalender türkis; bei mehr als vier Terminen steht „+n weitere").
    ‹ und › blättern je nach Ansicht um einen **Monat** oder eine **Woche**, **Heute** springt zurück.
    Ist das Werkzeug schmal, stehen die sieben Tage **untereinander** statt nebeneinander.
    Darunter stehen die Einträge des gewählten Tages und eine Liste **„Anstehend"**.
    Hier lassen sich **Termine und Erinnerungen eintragen, die keine Klasse betreffen** (Konferenz,
    Fortbildung, Noten eintragen …) – mit Datum, Uhrzeit und wahlweise einer Erinnerung **vorher**.
    Umgekehrt stehen hier **die Termine aller Klassen** mit, jeweils mit dem Klassennamen darunter;
    der Haken **„Klassentermine"** blendet sie alle auf einmal aus, **🗂 Kalender** jeden einzeln.
    Beides ist **derselbe Speicher** wie bei **Einstellungen → Klasse → 📅 Termine**: Was hier
    eingetragen wird, erscheint dort sofort und umgekehrt. Ein Termin **ohne Klasse** gilt in
    **jedem Projekt** und erinnert auch dort – egal, welche Klasse gerade geöffnet ist.
    - **📥 ICS – Kalenderdatei einlesen:** eine `.ics`-Datei (das übliche Format von Apple Kalender,
      Google Kalender, Outlook, WebUntis …) auswählen, einen Namen für den Kalender vergeben – die
      Termine landen im Kalender, tragen diesen Namen und lassen sich darüber auch wieder
      **ein- und ausblenden**; liest man dieselbe Datei erneut ein, werden ihre Einträge **ersetzt**
      statt verdoppelt. **Ganztägige** Einträge poppen auf der
      Tafel **nicht** auf, Termine **mit Uhrzeit** schon. Einfache **Serientermine**
      (täglich/wöchentlich – auch „Mo und Mi" –, monatlich, jährlich, mit Anzahl oder Enddatum)
      werden aufgelöst; eingelesen wird das Fenster von **60 Tagen zurück bis 500 Tagen voraus**.
    - **🗂 Kalender ein-/ausblenden:** Der Knopf listet **jeden Kalender einzeln** auf – **Meine Termine
      (ohne Klasse)**, jede **Klasse** und jeden **eingelesenen oder abonnierten** Kalender, mit der
      Anzahl der Einträge daneben. Haken weg heißt: Dieser Kalender verschwindet aus Monatsansicht,
      Tagesliste und „Anstehend"; **Alle anzeigen / Alle ausblenden** schaltet in einem Rutsch.
      Die Einstellung gilt **geräteweit und für beide Kalender** – was hier ausgeblendet ist, ist auch
      unter **Einstellungen → Klasse → 📅 Termine** ausgeblendet und umgekehrt; beide Fenster ziehen
      sofort nach.
    - **🔗 Abos – Kalender abonnieren:** eine **ICS-Adresse** (`https://…` oder `webcal://…`)
      hinterlegen; der Kalender wird beim Öffnen des Reiters erneuert, höchstens alle **6 Stunden**,
      und beim Erneuern werden seine alten Einträge ersetzt (keine Dubletten). **⟳** aktualisiert
      sofort, **×** entfernt das Abo **samt seiner Termine**. Hinweis im Fenster: Viele Anbieter
      geben ihre ICS-Datei einer fremden Webseite **nicht direkt** heraus (CORS) – dann die Datei
      einmal herunterladen und über **📥 ICS** einlesen, das klappt immer.
  - **Vierter Reiter „📝 Arbeitsplan" – der Arbeitsplan für eine Klasse.** Oben wird eingestellt,
    **für wen** und **für wann** der Plan gilt: die **Klasse** (das Auswahlfeld kennt alle Klassen aus
    dem Stundenplan, **✎ Klasse** trägt eine weitere ein), der **erste Tag** und die **Zahl der Tage**
    (**1 bis 21**). Der Plan muss **nicht am Montag beginnen** – für eine Vorbereitung auf eine
    Schulaufgabe lässt sich etwa „ab Mittwoch, 10 Tage" einstellen. **‹ ›** blättern immer um genau
    **eine Woche** (der Wochentag bleibt also gleich), **Woche** springt auf den Montag dieser Woche,
    **Heute** auf den heutigen Tag, **📅** übernimmt den Tag, der im Reiter **📅 Termine** gewählt ist.
    Das Feld **Start** stellt den **Wochentag** ein, mit dem der Plan beginnt – auch dann, wenn schon
    eine Woche oder ein Datum gewählt ist: Der Plan **rückt dann samt seiner Aufträge** auf diesen Tag
    derselben Woche. Liegt dort schon ein Plan, wird gefragt, ob stattdessen zu ihm gewechselt werden
    soll. Ohne Datum verschiebt **Start** nur die Aufschriften (beginnt der Plan z. B. am Donnerstag,
    heißen die Karten Donnerstag, Freitag, Samstag …).
    Mit **ohne Datum** entsteht ein Plan **ohne Kalenderbezug** – dann stehen nur die Wochentage
    (bzw. „1. Tag, 2. Tag …") über den Spalten.
    - **Zu jeder Klasse und jedem Beginn gehört ein eigener Plan**, auch die Zahl der Tage gehört zum
      einzelnen Plan. Nichts geht beim Blättern verloren, leere Pläne werden nicht mitgeschleppt.
      Wer erst schreibt und dann Klasse oder Datum einstellt, wird gefragt, ob die Aufträge
      **mitkommen** sollen. **⎘ Vorwoche** holt die Aufträge des gleichen Wochentags eine Woche
      davor (die Haken sind dann zurückgesetzt).
    - **Je Tag beliebig viele Aufträge**, jeder mit **Fach** (freiwillig), **Text** (mehrzeilig) und
      **Link** (freiwillig). **↑ ↓** sortieren, **×** löscht, **📋** fügt eine Adresse aus der
      Zwischenablage ein, **↗** öffnet sie zur Probe. Am **Griff ⠿** lässt sich ein Auftrag
      **mit dem Finger verschieben** – innerhalb des Tages und genauso **auf einen anderen Tag**:
      Ein blauer Strich zeigt, wo er landet, am Rand der Liste wird von selbst mitgerollt.
      Angefasst wird nur der Griff, Schreiben und Blättern bleiben also unberührt. Jeder Auftrag hat ein **Häkchen für „erledigt"**
      – es bleibt auch im **Benutzen-Modus** bedienbar, Abgehaktes wird grün hinterlegt und
      durchgestrichen. Darüber stehen eine **Überschrift** und eine Zeile **Hinweis an die Klasse**.
    - **🖨 Drucken** macht daraus ein **A4-Blatt (PDF)**: Überschrift, Klasse, Zeitraum, wahlweise eine
      **Namenszeile**, der Hinweis und dann je Tag ein Kasten mit den Aufträgen – **vor jedem Auftrag
      ein Kästchen zum Abhaken**, darunter die **Adresse** des Links und daneben sein **QR-Code**
      (abschaltbar, mit weißer Ruhezone, damit ihn iPhone und iPad lesen). Tage ohne Auftrag bekommen
      **Linien zum Eintragen**. Mit **Haken mitdrucken** erscheinen bereits abgehakte Aufträge auch
      auf dem Blatt als erledigt; ohne den Haken ist das Blatt leer zum Abhaken von Hand. In der
      Homebildschirm-App entsteht das PDF über das Teilen-Blatt (darin steht „Drucken").
    - **Querformat.** Der Haken **Querformat** stellt die Tage **nebeneinander in Spalten** –
      auf dem Bildschirm (waagerecht zu rollen) und genauso im Druck, dann auf einem **quer
      liegenden A4-Blatt**. Mehr Tage, als nebeneinander Platz haben, rutschen in eine zweite
      Spaltenreihe; die QR-Codes werden in den schmalen Spalten etwas kleiner gesetzt.
  - **Je Stunde drei Zeilen:** **Klasse** (z. B. „9c", „11/2"), **Fach** und **Raum**. **Gleiche Klasse
    bekommt dieselbe Farbe**, quer durch die Woche – so sieht man auf einen Blick, wann man wo ist.
  - **Aufsichten:** Die Zeile **„Vor dem Unterricht"** (7:45–8:00) und jede **Pause** haben eigene Felder
    je Tag für **Aufsicht** und **Ort** (z. B. „Hofaufsicht / Pausenhof Süd"). Eingetragene Aufsichten
    heben sich warm hervor. Ist in einer Pausenzeile nichts eingetragen, bleibt sie ein ruhiges Band.
  - **Zeiten** wie im Klassen-Stundenplan: Name, Beginn und Ende je Zeile, **＋ Stunde** (45 min),
    **＋ Pause** (15 min), **×** löscht, **Standard** setzt 8:00–13:00 zurück (Einträge bleiben).
    Wird eine **Endzeit** geändert, rücken die folgenden Einheiten mit; die Zeilen ordnen sich
    **nach der Anfangszeit**, eine früh gelegte Aufsicht rutscht also nach oben.
  - Oben steht ein Feld für den **Namen**, der über dem Plan erscheint. **🚪 Räume** blendet Räume
    und Aufsichtsorte aus, **A−/A+** ändert die Schriftgröße; beide stehen in der **ersten Leiste**
    und bleiben auch im **Benutzen-Modus** stehen. Der **heutige Tag** ist
    hervorgehoben, die **laufende Stunde** liegt auf gelbem Grund (aktualisiert sich jede Minute).
  - **💾 Speichern:** legt den ganzen Plan – Zeiten, Einträge und Name – als **`.json`-Datei** ab.
    Das ist die Sicherung und zugleich der Weg auf ein zweites Gerät.
  - **📥 Import:** liest eine solche Datei wieder ein – **und versteht außerdem den Wochenplan
    aus WebUntis als PDF** (in WebUntis beim eigenen Stundenplan auf **Drucken/PDF** und die Datei
    sichern). Daraus entstehen die **Zeilen samt Zeiten** (Stunden und die Pausen dazwischen, leere
    Zeilen am Ende werden weggelassen) und je Tag die **Einträge**: **Klasse, Fach und Raum**, in
    einer Pause oder vor dem Unterricht **Aufsicht und Ort**. Eine **Doppelstunde** wird als solche
    erkannt und steht in **beiden** Zeilen – dafür sucht der Import den farbigen Balken, den jede
    Karte in WebUntis links trägt. Steht im Kopf der PDF eine **Lehrkraft**, wird ihr Kürzel als
    Name übernommen, falls noch keiner eingetragen ist. Vorher fragt eine Rückfrage mit der Anzahl
    der gefundenen Stunden und Einträge, denn der **bisherige Plan wird ersetzt**. Was von Hand
    **in die PDF hineingeschrieben** wurde (Notizen, Kommentare), gehört nicht zum Plan und wird
    nicht gelesen.
  - Der Plan wird **geräteweit gespeichert** (unabhängig vom Projekt) und steht beim nächsten Öffnen
    des Fensters wieder genauso da.
- **Galgenmännchen** (Diverses): Ratespiel für Fachbegriffe. Im **Bearbeiten-Modus** trägt die
  Lehrkraft unter **„✎ Begriffe"** einen oder mehrere Begriffe ein – wahlweise mit Hinweis
  (`Begriff = Hinweis`). Die Liste ist **nur im Bearbeiten-Modus sichtbar**; im **Benutzen-Modus**
  sieht die Klasse nur die Lücken. Buchstaben werden über die **Tastenreihe** (oder die echte
  Tastatur) geraten: Treffer erscheinen an allen passenden Stellen, Fehlgriffe lassen die Figur am
  Galgen weiterwachsen – das Gerüst steht von Anfang an hellgrau da, die Figur kommt Stück für Stück
  dazu. Einstellbar sind die **erlaubte Fehlerzahl (3–12)** und ob
  **Umlaute** eigene Tasten bekommen (sonst zählen Ä/Ö/Ü/ß als A/O/U/S). **💡 Tipp** deckt einen
  Buchstaben auf und kostet dafür einen Versuch, **↻ Neues Spiel** geht zum nächsten Begriff.
  - **Der Hinweis bleibt zunächst verdeckt:** Gibt es zum Begriff eine Erklärung, steht unter den
    Lücken nur der Knopf **„💡 Hinweis zeigen"** – erst ein Tipp darauf blendet sie ein (in der Leiste
    macht das auch **„💡 Hinweis"**, der dann **„Hinweis verbergen"** heißt). So raten die Kinder erst
    selbst, und die Hilfe kommt, wenn sie gebraucht wird.
  - **Aufteilung der beiden Leisten:** Oben stehen links die Knöpfe zum Vorbereiten
    (**✎ Begriffe**, **📚 Lehrplan**) und rechts die Knöpfe fürs Bild und die Darstellung
    (**A−/A+**, **🖼 Tafel**, **📋 Kopieren**, **Teilen** – alle im selben Knopfstil).
    In der zweiten Leiste liegt alles zum laufenden Spiel, ganz links **↻ Neues Spiel**, dann
    Fehlerzahl, **💡 Tipp**, **💡 Hinweis**, **Umlaute** und **2 Teams**. Ist das Werkzeug allein
    geöffnet, hält die obere Leiste rechts Platz für den schwebenden Umschalter
    **Benutzen/Bearbeiten** frei.
  Dazu der Umschalter **Benutzen/Bearbeiten**; der
  Spielstand wird mit dem Tafel-Projekt gespeichert.
  - **Zwei Teams:** Der Schalter **„2 Teams"** blendet über dem Spielfeld zwei Punktekonten ein
    (die Namen lassen sich antippen und ändern). Das Team, das an der Reihe ist, wird blau
    hervorgehoben. **Jeder getroffene Buchstabe bringt einen Punkt**, das Team bleibt dran; bei
    einem **Fehlgriff wechselt** die Reihe. Wer das Wort vollendet, bekommt **drei Punkte dazu**.
    Ein **Tipp** zählt wie ein Fehlgriff, und beim nächsten Begriff beginnt das andere Team.
    Der Knopf daneben zeigt den Spielstand und setzt ihn auf Wunsch zurück.
- **Begriffe aus dem Lehrplan** (Glossar, Kreuzworträtsel, Buchstabengitter, Galgenmännchen,
  Mindmap, Begriffsnetz, Pinnwand, Zuordnen):
  Die Tafel bringt ein **Lehrplan-Glossar** mit rund **475 Fachbegriffen** aus dem **LehrplanPLUS
  Bayern (Gymnasium, G9)** für **Mathematik (Jgst. 5 bis 13)** und **Physik (Jgst. 7 bis 13;
  Jgst. 7 aus Natur und Technik)** – gegliedert nach den **Lernbereichen** des Lehrplans. Über den
  Knopf **📚 Begriffe** (im Glossar **📚 Lehrplan**), der in **jedem** dieser Werkzeuge oben in der
  Bedienleiste steht, öffnet sich ein Fenster mit den
  Filtern **Fach · Jahrgangsstufe · Themenbereich** und einer Suche; man kreuzt Begriffe an,
  (das Fenster ist **880 Punkte breit**, damit die Jahrgangsstufen in **eine Zeile** passen. Die
  **Filterzeilen stehen immer vollständig da** – wird das Fenster niedriger, geben nacheinander die
  **Trefferliste**, dann die **Wahlzeilen** unten nach, und erst unterhalb von 285 Punkten Höhe
  rollen auch die Filter. Geprüft in allen Werkzeugen mit diesem Fenster (Zuordnen, Reihenfolge,
  Lückentext, Glossar, Mindmap, Begriffsnetz, Pinnwand, Kreuzworträtsel, Buchstabengitter,
  Galgenmännchen): Bis hinunter zu 300 Punkten Fensterhöhe bleiben alle Filter und „Übernehmen"
  sichtbar. Der
  **Themenbereich** steht als **Auswahlfeld** da, sobald es mehr als acht gibt – als Reihe von
  Knöpfen wäre die Liste zu lang und würde abgeschnitten; die vierte Zeile heißt beim Lückentext
  **Art** (Sachtext · Alltag · Geschichte) und beim Zuordnen **Darstellung**, und sie erscheint nur,
  wenn jeder Wert dort auch einen lesbaren Namen hat). Jedes Werkzeug **benennt seine Einträge selbst**:
  Das Fenster zählt **Begriffe**, im Buchstabengitter **Wörter**, im Lückentext **Texte**, beim
  Zuordnen **Aufgaben** und beim Reihenfolge-Werkzeug **Ketten** – und die Suche fragt entsprechend
  nach „Begriff oder Erklärung", „Titel oder Text", „Aufgabe oder Lösung" oder „Überschrift oder
  Anfang".
  nimmt mit **„10 zufällig"** eine Stichprobe oder übernimmt einfach alles Gefilterte.
  **„Übernehmen" steht zusätzlich oben in der Kopfzeile** des Auswahlfensters und ist damit auch dann
  erreichbar, wenn das Werkzeug als kleines Objekt auf der Tafel liegt. Nach dem Schließen steht das
  Werkzeug wieder in seiner alten Größe da und ist **weiterhin ausgewählt** – „☰" und „Objekt bedienen"
  bleiben also griffbereit. Das Fenster ist 700 px breit,
  **nutzt die Höhe aus, die da ist** (bis 96 % der Fensterhöhe) und gibt den Platz der
  **Begriffsliste**: Kopf- und Fußzeile (einzeilig) bleiben stehen, die Filterzeilen rücken zusammen
  und werden scrollbar, die Liste zeigt **sechs Begriffe** auf einmal – im Zuordnungswerkzeug, wo jede
  Zeile ein Diagramm oder einen Graphen zeigt, **viereinhalb**. Liegt das Werkzeug als **kleines Objekt** auf der Tafel und
  wäre das Fenster zu niedrig, stellt die Tafel das Werkzeug **für die Dauer der Auswahl auf
  Vollbild** und danach wieder zurück – das Objekt muss also nicht aufgezogen werden.
  - Im **Glossar** entstehen daraus fertige Karten mit Abschnittsüberschriften („Mathematik 7 ·
    Symmetrie und Winkel"); das Glossar lässt sich anschließend wie immer ergänzen und abfragen.
  - Im **Kreuzworträtsel** wird der Begriff zum Lösungswort und die Erklärung zum Hinweis.
  - Im **Buchstabengitter** werden die Begriffe zu Suchwörtern (mehrteilige oder sehr lange
    Begriffe lässt das Gitter aus und sagt das).
  - Im **Galgenmännchen** wird der Begriff zum Rätselwort und die Erklärung zum Hinweis.
  - In der **Mindmap** werden die Themenbereiche zu Ästen und die Begriffe hängen darunter
    (anschließend wird automatisch neu geordnet).
  - Im **Begriffsnetz** erscheinen die Begriffe als Felder im Kreis – verbinden und „✨ Entwirren".
  - An der **Pinnwand** wird jeder Begriff eine Karte (Begriff oben, Erklärung darunter); die
    Karten werden gleich sauber ausgerichtet.
  - Beim **Zuordnen** wählt man im Auswahlfenster unter **„Aufgabe"** die Form: **paarweise**
    (Begriff ↔ Erklärung, zum Verbinden) oder **als Gruppen** – dann werden die Themenbereiche zu
    Feldern, in die die Begriffe einsortiert werden.
  - **Teilmengen (ineinander liegende Gruppen):** Ein **`>`** am Zeilenanfang legt eine Gruppe **in die
    darüberstehende** hinein (`>>` eine Ebene tiefer usw.). Die Felder werden dann **ineinander
    gezeichnet**, und gesucht ist immer die **kleinste passende Menge**. Beim Prüfen gibt es drei
    Rückmeldungen: **grün** (genau richtig), **orange** (liegt in einer umschließenden Menge – stimmt,
    geht aber genauer) und **rot** (falsch); die Meldung zählt beides getrennt. In der Bibliothek
    stecken dazu drei fertige Aufgaben: **„Zahlbereiche ℕ ⊂ ℤ ⊂ ℚ"** (Jgst. 6, für die Einführung der
    negativen Zahlen und der Brüche) und **„Zahlbereiche ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ"** (Jgst. 9, weil die reellen
    Zahlen erst mit den Wurzeln dazukommen) – −7 gehört darin sichtbar auch zu ℚ und ℝ – sowie
    **„Brüche (Stamm- und Scheinbrüche als Teilmengen)"** (Jgst. 6) mit Stammbrüchen in den echten und
    Scheinbrüchen in den unechten Brüchen.
  - **Bilder aus der Bibliothek** (Schaltzeichen, Figuren, Tortenbilder, Diagramme, Graphen) werden
    mit ihrer eigenen Größe eingesetzt und passen sich dem Rahmen an – auf der Karte höchstens
    70 px hoch, in der Paarkarte 96 px, im Kopf eines Gruppenfelds 110 px.
  - **Eigene Glossare:** Im selben Fenster lässt sich über **„📄 eigenes Glossar …"** eine mit dem
    Glossar-Werkzeug **gespeicherte Datei** laden – dann filtert man statt nach Fach und
    Jahrgangsstufe nach den **Abschnitten dieser Datei**. So lassen sich auch selbst gepflegte
    Begriffslisten in alle sieben Werkzeuge übernehmen.
  Die Begriffe folgen den Lernbereichen des Lehrplans, die **Erklärungen sind eigens für die Tafel
  geschrieben** (kurze, schülergerechte Sätze) – der Lehrplantext selbst wird nicht wiedergegeben.
- **Teilen per QR-Code** (29 Werkzeuge): Der Knopf **„Teilen"** (Pfeil aus dem offenen Kasten)
  zeigt einen **QR-Code**. Wer ihn mit der Kamera scannt, öffnet **dasselbe Werkzeug mit genau der
  Aufgabe**, die an der Tafel eingestellt ist – ohne Konto, ohne Anmeldung, ohne Server.
  Dabei sind: **Zuordnen**, **Reihenfolge**, **Lückentext**, **Stromkreis**, **Wellenwanne**,
  **Optiklabor**, **Term-Umformer**, **Figuren und Körper**, **Vierecke** (mit Geobrett), **Messwert-Analyse**,
  **Stellenwerttafel**, **Strahlensätze**, **Baumdiagramm**, **Vierfeldertafel**,
  **Kreuzworträtsel**, **Buchstabengitter**, **Galgenmännchen**, **Glossar**, **Lernlandkarte**,
  **Begriffsnetz**, **Pinnwand**, **Wortwolke**, **Zeitleiste**, **Diagramm**,
  **Formel umstellen**, **Bruch**, **Wahrscheinlichkeitsrechner** (mit dem eingelesenen Datensatz)
  und **3D-Koordinatensystem** (mit allen eingetragenen Punkten, Geraden und Ebenen)
  sowie der **Funktionsplotter** (Terme, Parameter, Tabelle, Maschinen – auch verdeckte Terme bleiben verdeckt).
  - In der geteilten Fassung sind die **Bearbeiten-Werkzeuge und der Umschalter „Bearbeiten"
    ausgeblendet** – und mit ihnen die **Lösung**: Beim Kreuzworträtsel und beim Buchstabengitter
    verschwinden die Wortliste, der Lösungsschalter und die Begriffsknöpfe, beim Rest die jeweilige
    Bearbeitungsleiste. Der Knopf **„Auf Tafel"** erscheint nur im Tafel-Betrieb; am Schülergerät
    bleibt **„Kopieren"**.
  - **Wie es funktioniert:** Die Aufgabe steckt komprimiert im **Fragment der Adresse** (hinter dem
    `#`). Dieser Teil wird nie an einen Server geschickt. Stammt die Aufgabe aus einer **Bibliothek**,
    wandert nur ihr **Titel** mit und das Schülergerät baut sie selbst auf – dadurch bleibt der Code
    winzig (etwa 140 bis 210 Zeichen) und **Bilder sind wieder dabei**: Tortenstücke, Funktionsgraphen
    und die Konstruktionsfiguren der Reihenfolge-Ketten werden im Schülergerät neu gezeichnet. Nur
    **selbst eingetippte** Aufgaben reisen vollständig mit; der Code wird dann dichter, und ab etwa
    900 Zeichen weist das Fenster darauf hin, dass man ihn groß zeigen oder stattdessen den **Link
    kopieren** sollte. Bei den Geräte-Werkzeugen wandert der eingestellte Aufbau mit: gemessen
    wurden etwa **339 Zeichen** für einen Optikaufbau mit drei Bauteilen, **398** für eine Schaltung
    mit drei Bauteilen und zwanzig Leitungsstücken, **306** für eine Wellenwanne, **205** für den
    Term-Umformer, **319** für einen Quader mit Angaben und **196** für die Stellenwerttafel. Fotos
    der Messwert-Analyse bleiben außen vor – sie wären zu groß für einen Code.
  - **Arbeitsauftrag dazugeben:** Unter dem QR-Code steht ein Feld, in das man **freiwillig** einen
    Arbeitsauftrag schreiben kann („Ordnet zu zweit … Zeit: 15 Minuten"). Mit **A+ / A−** stellt man
    die Schriftgröße ein, damit der Auftrag auch aus der letzten Reihe lesbar ist; wird der Text
    länger, **wächst das Feld und der QR-Code wird kleiner**. Der Auftrag reist im selben Link mit
    und erscheint auf dem Schülergerät als **Leiste am unteren Rand**, die sich zusammenklappen
    lässt. Innerhalb derselben Sitzung bleibt der zuletzt getippte Auftrag stehen, sodass er für
    mehrere Aufgaben hintereinander nicht neu geschrieben werden muss.
  - **Was die Schüler sehen:** Die geteilte Fassung öffnet im **Benutzen-Modus**. Bibliothek,
    Vorlagen, Bearbeiten, Drucken und der Umschalter fehlen, und die **Lösung lässt sich nicht
    aufdecken** – **Prüfen** und **Mischen** bleiben. Bei den Geräte-Werkzeugen heißt das: Der Aufbau
    steht da und lässt sich **bedienen** (Welle starten, Schaltung schließen, Strahlen verfolgen),
    aber nicht umbauen. Was die Schüler eintragen, bleibt auf ihrem Gerät: Das Teilen
    ist ein **Einbahnweg**, die Tafel sammelt nichts ein.
  - **Zusammenspiel mit dem Vollbild:** Das Fenster holt sich für den QR-Code so viel Platz wie
    möglich. Liegt das Werkzeug **schon im Vollbild**, bekommt der Rahmen dafür genau die
    Bildschirmhöhe, damit die Knöpfe unter dem Code nicht abgeschnitten werden. **Beendet man das
    Vollbild**, während das Fenster offen ist, schließt es mit – im kleinen Objekt wäre es ohnehin
    abgeschnitten – und das Werkzeug bleibt **ausgewählt und bedienbar** (dasselbe gilt für die
    Bibliotheks-Auswahl).
  - **Voraussetzungen:** Die Geräte brauchen Internet, denn der Code zeigt auf die veröffentlichte
    Tafel (`mauthier-bit.github.io/Tafel/`) – auch dann, wenn die Tafel gerade lokal läuft. Der Link
    ist nicht verschlüsselt: Wer sich auskennt, kann die Aufgabe daraus auslesen.
- **Fertige Zuordnungsaufgaben** (Zuordnen): Der Knopf **„Aufgaben"** öffnet eine Bibliothek mit
  **fertigen Aufgaben**, filterbar nach **Fach, Jahrgangsstufe**, **Bereich** (Lehrplanthema, als
  Auswahlfeld) und **Darstellung**: **nur Text · Funktionsgraph · Diagramm · Tortenbild · Figur**.
  Über die Darstellung findet man die Aufgaben **mit Bildern** quer durch alle Themen – etwa alle
  zwölf Bruchaufgaben mit Tortenstücken. Unten wählt man die **Aufgabenart**: paarweise (zwei Karten)
  oder als Gruppe (alle zugehörigen Karten). Insgesamt stehen rund **1181 Karten** bereit:
  (Alle Bibliotheken **fertiger Aufgaben** – Zuordnen, Lückentext, Reihenfolge – tragen dasselbe
  Symbol: **Buchrücken im Regal**. Das **aufgeschlagene Buch** bleibt dem **Glossar** und den
  Lehrplanbegriffen vorbehalten, damit die beiden Quellen auf einen Blick zu unterscheiden sind.)
  - **Staustufenmodell: elektrisch und mechanisch** (Physik, Jgst. **8** mit 19 Paaren und Jgst. **9**
    mit 27 Paaren): Zu jedem elektrischen Begriff die Entsprechung im Wasserkreislauf des Werkzeugs
    `staustufen.html` – Ladung → Wassermenge, Stromstärke → Durchfluss, Widerstand → Engstelle,
    Batterie → Pumpe, Verbraucher → Wasserrad, Schalter → Sperre, Amperemeter → Wasserzähler,
    Reihen- und Parallelschaltung, Kurzschluss. Die Fassung für die 9. Jahrgangsstufe enthält dieselben
    Paare und zusätzlich die acht Begriffe zu **Spannung, Energie und Leistung** (Spannung → Höhen-
    unterschied, U₀ → Förderhöhe, Voltmeter → Höhenmessgerät, Leistung → Energie je Sekunde am Rad).
  - **Induktion – wann entsteht eine Spannung?** (Physik, Jgst. 10, **15 Bildkarten**): Jede Karte
    zeigt ein **kleines Bild** – Induktionsspule mit Messgerät, Stabmagnet, Leiterschlaufe im
    homogenen Feld – und daneben **eine kurze Zeile**. Damit die Lage eindeutig ist, steht das
    homogene Feld in den Schlaufenbildern **senkrecht zur Zeichenebene** (⊗-Symbole, Beschriftung
    „B in die Ebene"), die Schlaufe liegt also **in** der Zeichenebene. Einsortiert wird in zwei
    Felder:
    **„Es entsteht eine Induktionsspannung"** (Magnet fährt auf die Spule zu oder aus ihr heraus,
    Magnet dreht sich vor der Spule, Spule dreht sich vor dem Magneten, Elektromagnet wird ein-
    bzw. ausgeschaltet, Schlaufe dreht sich im Feld, Schlaufe wird zusammengezogen, Schlaufe wird
    aus dem Feld herausgezogen) und **„Es entsteht keine Induktionsspannung"** (Magnet liegt ruhig
    in der Spule, Elektromagnet bleibt eingeschaltet, Schlaufe wird im Feld **verschoben** und
    bleibt dabei **ganz im Feld**, Schlaufe liegt still, Magnet und Spule bewegen sich **gleich
    schnell nebeneinander**, und – mit waagrechten Feldlinien gezeichnet – eine Schlaufe, deren
    **Ebene parallel zu den Feldlinien** liegt und die herausgezogen wird). Diese beiden Fälle sind
    Absicht: Es bewegt sich etwas, der Fluss ändert sich trotzdem **nicht** – einmal, weil die
    Schlaufe im Feld bleibt, einmal, weil durch die hochkant stehende Schlaufe gar kein Fluss geht.
    Die Bilder werden beim Übernehmen gezeichnet.
  - **Vierecke: Art und Symmetrie** (Jgst. 7, sieben Paare): Quadrat ↔ vier Symmetrieachsen und
    punktsymmetrisch, Raute ↔ beide Diagonalen als Achsen, Parallelogramm ↔ nur punktsymmetrisch,
    gleichschenkliges Trapez ↔ eine Achse durch die Mitten der parallelen Seiten, Drachenviereck ↔
    eine Diagonale als Achse, Trapez mit ungleichen Schenkeln ↔ gar keine Symmetrie. In Klammern
    steht jeweils die Einschränkung („Rechteck (kein Quadrat)"), denn ein Quadrat ist auch ein
    Rechteck – ohne diesen Zusatz wäre die Zuordnung nicht eindeutig.
  - **Vierecke: Seiten, Winkel und Diagonalen** (Jgst. 7, **18 Karten in sechs Gruppen**):
    Hier wird nicht die Figur einsortiert, sondern eine **Eigenschaft** – je Vierecksart eine zu
    den **Seiten**, eine zu den **Winkeln** und eine zu den **Diagonalen** („Diagonalen: gleich
    lang, halbieren einander, stehen aber nicht senkrecht zueinander" gehört zum Rechteck).
    Wie bei „Art und Symmetrie" steht die Einschränkung in Klammern, und jede Karte ist so
    formuliert, dass sie auf **genau eine** der sechs Arten passt: Ohne den Zusatz „aber nicht
    alle Seiten gleich lang" träfe „alle vier Winkel 90°" auch auf das Quadrat zu, ohne „keine
    Diagonale halbiert einen Winkel" träfe der Winkelsatz des Parallelogramms auch auf die Raute
    zu. Im Auswahlfenster lässt sich auch nur ein Teil der Arten übernehmen.
  - **Haus der Vierecke** (Jgst. 7, **27 Figurenkarten** in zwei Aufgaben): Die Karten zeigen
    **gezeichnete Vierecke**, einsortiert wird in **ineinander liegende Mengen** – gesucht ist
    immer die **kleinste passende**. Ein Quadrat im Feld „Rechteck" ist deshalb nicht falsch,
    sondern **orange**: richtig, aber es geht genauer. Weil das Haus der Vierecke ein **Netz**
    ist (das Quadrat liegt im Rechteck *und* in der Raute, die Raute im Parallelogramm *und* im
    Drachenviereck), das Werkzeug aber jede Menge in genau **eine** andere legt, stehen die beiden
    Wege als zwei Aufgaben nebeneinander: **Trapez ⊃ Parallelogramm ⊃ Rechteck ⊃ Quadrat**
    (16 Figuren) und **Drachenviereck ⊃ Raute ⊃ Quadrat** (11 Figuren). Übernimmt man beide
    zusammen, erscheinen sie als zwei getrennte Kästen; die Figuren sind deshalb durchgehend
    von 1 bis 27 nummeriert. Jede Figur ist **gedreht** gezeichnet – ein Quadrat auf der Spitze
    bleibt ein Quadrat –, und es gibt **keine Markierungen** für rechte Winkel oder gleiche
    Seiten: Es soll die Figur angeschaut und nicht das Zeichen abgelesen werden. Das Trapez ist
    dabei als Viereck mit **mindestens** einem Paar paralleler Seiten definiert, sonst läge das
    Parallelogramm nicht darin. Die Bilder werden beim Übernehmen gezeichnet.
  - **Bruch und Dezimalbruch** (Jgst. 6): 1/4 ↔ 0,25, 5/8 ↔ 0,625, 1/3 ↔ 0,333…
  - **Brüche erweitern und kürzen** (Jgst. 6): 2/3 ↔ 8/12, 3/8 ↔ 6/16
  - **Unechter Bruch und gemischte Zahl** (Jgst. 6): 11/4 ↔ 2 3/4, 17/5 ↔ 3 2/5
  - **Brüche und Tortenstücke** (Jgst. 6, **zwölf Brüche**): Zu jedem Bruch gehören **drei
    Tortenbilder mit demselben Anteil** – das **gekürzte** und zwei **erweiterte** (z. B. 3/4 als
    3 von 4, 6 von 8 und 9 von 12 Stücken) – **und dazu die erweiterten Brüche als Zahlenkarten**
    (6/8 und 9/12). **Als Gruppe** steht der gekürzte Bruch als Feld, die **fünf** Karten werden
    einsortiert: drei Bilder und zwei Brüche. **Paarweise** gehört zum Bruch ein **erweitertes**
    Tortenbild, man muss also kürzen. Die Bilder werden beim Übernehmen gezeichnet.
    Eine zweite Wahlzeile **„Dezimalbrüche: ohne / mit"** nimmt den **Dezimalbruch** als weitere
    Karte dazu (0,75 zu 3/4). Bei 1/3, 2/3, 1/6 und 5/6 erscheint er in **Periodenschreibweise**
    mit Strich über der Periode; paarweise steht dann der Dezimalbruch links und das gekürzte
    Tortenbild rechts.
  - **Kartensätze aus dem Memory-Spiel** (`memory-bibliothek.js`, **73 Sätze, 582 Paare**,
    Jgst. 5 bis 13, Mathematik und Physik): Die Sätze des Spiels **„Memory – Mathematik & Physik"**
    aus der Spiele-Suite stehen hier ebenfalls zur Verfügung – von Potenz und Produkt, Primfaktoren,
    Bruchrechnung, Termen, Logarithmen und Stammfunktionen bis zu Einheiten, Wärmelehre,
    Schwingungen und Schaltzeichen. Jeder Satz ist ein eigener **Bereich**, so dass man ihn mit einem
    Griff komplett übernimmt (acht Paare).
    **52 Sätze sind reine Textpaare** – Potenzen erscheinen hochgestellt (a² · a ↔ a³), Brüche als
    2/5 : 3/8, Indizes tiefgestellt (log₃ 9 ↔ 2). **21 Sätze bringen Zeichnungen mit**: Figuren und
    Winkel, Punkte im Koordinatensystem, Körper, Schaltzeichen, Bewegungsdiagramme sowie Term und
    Graph bei linearen, quadratischen, Potenz-, Exponential- und Sinusfunktionen. Sie zählen in der
    Darstellung je nach Satz als **Figur**, **Funktionsgraph** oder **Diagramm**.
    Die Paare entstehen wie im Spiel **beim Öffnen im Gerät** – aber mit einem **festen Startwert**,
    damit jedes Gerät dieselben Paare erzeugt. Nur so findet ein **geteilter Link** die Aufgabe
    wieder, denn er verweist auf Kartensatz und Kartentext, nicht auf die Bilder selbst.
    (Die Kartensätze sind eine **Kopie** aus `memory.html`; wird das Spiel erweitert, muss die Datei
    erneut übernommen werden.)
  - **Potenzterme** (Jgst. 5 bis 9, je zehn Paare mit wachsender Schwierigkeit): 2 · 2 · 2 ↔ 2³
    und 2⁵ ↔ 32 in Jgst. 5, negative Exponenten wie 10⁻² ↔ 0,01 in Jgst. 6, die Potenzgesetze
    a³ · a² ↔ a⁵ und (a²)³ ↔ a⁶ in Jgst. 7, Terme wie x⁻² ↔ 1/x² und (a/b)⁻¹ ↔ b/a in Jgst. 8,
    rationale Exponenten wie x^(1/2) ↔ √x und 16^(3/4) ↔ 8 in Jgst. 9
  - **Bruchterme kürzen und umformen** (Jgst. 8): (x² − 4)/(x + 2) ↔ x − 2 · (3a²b)/(6ab) ↔ a/2 ·
    1/2 + 1/x ↔ (x + 2)/(2x) – Kürzen, Erweitern, Addieren, Multiplizieren und Dividieren
  - **Wurzelterme vereinfachen** (Jgst. 9): √50 ↔ 5√2 · √8 + √2 ↔ 3√2 · 1/√2 ↔ √2/2 ·
    √(a²) ↔ |a| – teilweises Radizieren, Zusammenfassen und rationaler Nenner
  - **Binomische Formeln** (Jgst. 8, zweimal 14 Paare): einmal **ausmultiplizieren**
    ((a + 2)² ↔ a² + 4a + 4 · (2a + b)² ↔ 4a² + 4ab + b² · (x + 6)(x − 6) ↔ x² − 36) und einmal
    **faktorisieren**, also der umgekehrte Blick (x² − 9 ↔ (x + 3)(x − 3) · 9x² − 12x + 4 ↔ (3x − 2)²).
  - **Teilweises Wurzelziehen** (Jgst. 9, 16 Paare mit Zahlen): √8 ↔ 2√2 · √108 ↔ 6√3 ·
    √200 ↔ 10√2 · 3√12 ↔ 6√3
  - **Teilweises Wurzelziehen mit Variablen** (Jgst. 9, 14 Paare, nicht negative Variablen):
    √(a³) ↔ a√a · √(x⁵) ↔ x²√x · √(8a³) ↔ 2a√(2a) · √(27x⁵) ↔ 3x²√(3x)
  - **Logarithmusterme** (Jgst. 10): log₂(8) ↔ 3 · log₁₀(0,1) ↔ −1 · log₄(2) ↔ 0,5
  - **Logarithmusgesetze** (Jgst. 10, 16 Paare): die Gesetze selbst (log(a · b) ↔ log(a) + log(b) ·
    log(aⁿ) ↔ n · log(a) · log(√a) ↔ 0,5 · log(a)), dazu Werte mit natürlichem Logarithmus
    (ln(e³) ↔ 3 · ln(1/e) ↔ −1) und Umkehrungen wie 2^(log₂(7)) ↔ 7
  - **Einheiten umrechnen (Physik)** – fünf Sätze zu je **vierzehn Paaren**, nach Jahrgangsstufen:
    - **Dichte** (Jgst. 7): g/cm³ ↔ kg/m³ an echten Stoffwerten – 2,7 g/cm³ ↔ 2700 kg/m³ (Aluminium),
      11,3 g/cm³ ↔ 11300 kg/m³ (Blei), 0,0013 g/cm³ ↔ 1,3 kg/m³ (Luft); dazu **kg/dm³** und g/dm³,
      damit auffällt, dass g/cm³ und kg/dm³ **dieselbe** Zahl haben (5 g/cm³ ↔ 5 kg/dm³)
    - **Geschwindigkeit** (Jgst. 8): 36 km/h ↔ 10 m/s, 3,6 km/h ↔ 1 m/s, 50 m/s ↔ 180 km/h – in beide
      Richtungen, dazu 100 km/h ↔ rund 27,8 m/s als Beispiel mit Rundung
    - **Temperatur** (Jgst. 9): 0 °C ↔ 273,15 K, −273,15 °C ↔ 0 K, 77 K ↔ −196,15 °C (flüssiger
      Stickstoff), 4,2 K ↔ −268,95 °C (flüssiges Helium)
    - **Energie** (Jgst. 9): 1 kWh ↔ 3,6 MJ, 0,25 kWh ↔ 900000 J, 36000 J ↔ 0,01 kWh
    - **Ladung** (Jgst. 9): 1 Ah ↔ 3600 C, 1 mAh ↔ 3,6 C, 5000 mAh ↔ 18000 C, 0,8 Ah ↔ 800 mAh –
      die Angaben auf Akkus werden damit vergleichbar
  - **Gültige Ziffern (Physik)** – vier Sätze zu je **zehn Paaren** für die Jahrgangsstufen **7, 8, 9
    und 11**: Links steht das **Taschenrechnerergebnis** mit der geforderten Stellenzahl, rechts der
    sinnvoll **gerundete Wert** – 8,3741 m (3 gültige Ziffern) ↔ 8,37 m · 0,004567 kg (2) ↔ 0,0046 kg ·
    0,23456 A (3) ↔ 0,235 A. Dabei sind gezielt die Stolperstellen: **nachfolgende Nullen gehören
    dazu** (2,3049 g/cm³ (3) ↔ 2,30 g/cm³ · 12,0049 V (4) ↔ 12,00 V), der **Übertrag beim Runden**
    (15,996 m/s (3) ↔ 16,0 m/s), **führende Nullen zählen nicht** und für große wie winzige Werte die
    **Zehnerpotenz**, weil „1230 J" sonst nicht erkennen ließe, wie viele Ziffern gelten
    (1234,7 J (3) ↔ 1,23 · 10³ J · 1498,6 Ω (3) ↔ 1,50 · 10³ Ω). In Jgst. 11 kommen die
    **Naturkonstanten** dazu (299 792 458 m/s (4) ↔ 2,998 · 10⁸ m/s). Dazu kommt ein Satz
    **ohne Einheiten** (14 Paare) – reine Zahlen, die in **jeder Jahrgangsstufe** passen:
    5,6789 (3) ↔ 5,68 · 3,0049 (3) ↔ 3,00 · 249,51 (3) ↔ 2,50 · 10² · 45,678 (1 gültige Ziffer) ↔ 5 · 10¹.
  - **Zufallsexperimente und Urnenmodelle** (Jgst. 12, **Gruppenaufgabe**): 22 Alltags- und
    Spielsituationen werden den **vier Urnenmodellen** zugeordnet – *mit Zurücklegen · Reihenfolge zählt*
    (Münzwurf, Zahlenschloss, dreimal würfeln, Toto, Korbwurf, Kennwort), *ohne Zurücklegen ·
    Reihenfolge zählt* (Gold/Silber/Bronze, Pferderennen, Ämterwahl, drei Eissorten auf der Waffel,
    Staffelreihenfolge), *ohne Zurücklegen · Reihenfolge egal* (Lotto, drei aus zehn Aufgaben,
    Mannschaft, Tombola, Skatblatt, Gruppe aus der Klasse) und *mit Zurücklegen · Reihenfolge egal* (drei Kugeln Eis im Becher,
    Gummibärchen, Dart, Semmeln, drei Würfel gleichzeitig). Jedes **Modell ist ein Feld**, die
    Situationen sind die Karten; man kann auch nur zwei Modelle auswählen. Weil zu einem Feld mehrere
    Karten gehören, wird diese Aufgabe **immer als Gruppenaufgabe** geladen – paarweise wäre sie nicht
    eindeutig. Gegensatzpaare wie *Eis auf der Waffel* (Reihenfolge zählt) und *Eis im Becher*
    (Reihenfolge egal) machen den Unterschied der Modelle sichtbar.
  - **Zahlenrätsel und Gleichungen** (Jgst. 7): „Das Dreifache einer Zahl, vermindert um 5, ergibt
    16." ↔ 3x − 5 = 16 – vierzehn Rätsel vom einfachen Ansatz bis zu Klammer und Nachfolgerzahl
  - **Term und umgeformter Term** (Jgst. 7): 3 · (x + 4) ↔ 3x + 12, (x + 3)² ↔ x² + 6x + 9,
    5x + 10 ↔ 5 · (x + 2) – Ausmultiplizieren, Ausklammern, Zusammenfassen und binomische Formeln
  - **Distributivgesetz** – dieselbe Idee über drei Jahrgangsstufen, je **vierzehn Paare**; links steht
    die Produktform, rechts die ausmultiplizierte Summe, und in jedem Satz sind auch Aufgaben mit
    **drei Summanden** dabei:
    - **ganze Zahlen** (Jgst. 5): 7 · (20 + 3) ↔ 7 · 20 + 7 · 3 · 9 · (30 − 2) ↔ 9 · 30 − 9 · 2 ·
      (12 + 5) · 3 ↔ 12 · 3 + 5 · 3 · 5 · (10 + 4 + 2) ↔ 5 · 10 + 5 · 4 + 5 · 2; dazu das
      **vorteilhafte Rechnen** (7 · 102 ↔ 7 · 100 + 7 · 2, 6 · 98 ↔ 6 · 100 − 6 · 2)
    - **Brüche und Dezimalzahlen** (Jgst. 6): 1/2 · (8 + 6) ↔ 1/2 · 8 + 1/2 · 6 ·
      3/4 · (8 − 4) ↔ 3/4 · 8 − 3/4 · 4 · 2,5 · (1,2 + 0,8) ↔ 2,5 · 1,2 + 2,5 · 0,8 ·
      0,25 · (40 + 8 + 4) ↔ 0,25 · 40 + 0,25 · 8 + 0,25 · 4
    - **Terme** (Jgst. 7): 4 · (x + 5) ↔ 4x + 20 · 7 · (2x − 3) ↔ 14x − 21 · −3 · (x − 2) ↔ −3x + 6 ·
      2a · (3a + 4) ↔ 6a² + 8a · a · (b + c + d) ↔ ab + ac + ad · 3x · (x + 2y + 5) ↔ 3x² + 6xy + 15x
  - **Bewegungsdiagramme** (Physik, Jgst. 10): **zwölf Bewegungen** in drei Sammlungen –
    **t-s und t-v**, **t-v und t-a** sowie **t-s und t-a**. Dabei sind gleichförmige Fahrt,
    Beschleunigung aus dem Stand, Abbremsen bis zum Stillstand, Stillstand, Rückwärtsfahrt,
    beschleunigen–fahren–bremsen, Weiterbeschleunigen aus Anfangstempo, Bremsen bis zum Rückwärtsrollen,
    zweistufiges Beschleunigen, Stop and go, Anfahren mit sofortigem Bremsen und gleichmäßiges
    Langsamerwerden. Grundlage ist jeweils die **Beschleunigung a(t)**; daraus werden v(t) und s(t)
    aufsummiert, sodass alle drei Diagramme exakt zusammenpassen. Bewegungen mit gleichem Diagramm
    (z. B. Stillstand und gleichförmige Fahrt haben beide a = 0) werden automatisch aussortiert,
    damit jede Aufgabe eindeutig bleibt.
  - **Funktion und Ableitung** (Mathematik, Jgst. 11): **vierzehn Funktionen** in drei Sammlungen –
    **f und f ′**, **f ′ und f ″** sowie **f und f ″**. Von f(x) = x² über f(x) = 0,25x⁴ − x² und
    f(x) = −x³ + 3x² bis f(x) = sin(x). Auch hier sind beide Seiten Graphen, sodass über Steigung,
    Hoch-, Tief- und Wendepunkte argumentiert werden muss; mehrdeutige Paare (etwa zwei Funktionen
    mit derselben konstanten zweiten Ableitung) fallen automatisch heraus.
  - **Funktionsterm und Graph** (Jgst. 8 bis 12): **45 Funktionen** von der linearen Funktion bis zur e-Funktion, filterbar nach
  **Jahrgangsstufe** (8 bis 12) und **Funktionstyp** (linear, gebrochen-rational, quadratisch,
  Potenz, exponentiell, Sinus/Kosinus, ganzrational, Wurzel, Logarithmus). Zu jedem Term wird der
  **Graph beim Übernehmen gezeichnet** – es liegen also keine Bilddateien im Projekt, und die
  Darstellung ist auf jedem Bildschirm scharf.
  Auch hier legt die Auswahl **„Aufgabe"** die Form fest:
  - **paarweise (zwei Karten)**: links die eine Seite, rechts die andere, zu verbinden per Linie
    oder Drag-and-drop.
  - **als Gruppe (alle zugehörigen Karten)**: Jede Aufgabe wird ein eigenes Feld, in das **alle**
    zugehörigen Karten einsortiert werden. Bei den Bewegungen steht dann das **t-s-Diagramm** als
    Feld oben, und **t-v- und t-a-Diagramm** müssen hineingezogen werden; bei den Ableitungen bildet
    der **Graph von f** das Feld und **f ′ und f ″** gehören hinein. Aufgaben, zu denen es nur zwei
    Karten gibt (Terme, Brüche, Zahlenrätsel), bleiben dabei ein Feld mit einer Karte – dort ist die
    paarweise Form meist übersichtlicher.
  Mit **„10 zufällig"** bekommt man schnell eine Übungsrunde, mit **„alle"** die ganze Sammlung
  eines Themas. Zwei Aufgaben mit **derselben Lösung** (etwa (x + 1)/(2x + 2) und (1/x) : (2/x),
  die beide 1/2 ergeben) werden dabei automatisch aussortiert, damit jede Zuordnung eindeutig ist.
- **Texte für den Lückentext** (Lückentext): Der Knopf **„Texte"** öffnet eine Bibliothek mit
  **126 Sachtexten, Alltagstexten und Geschichten** (je rund 160 bis 250 Wörter), passend zu den
  Lernbereichen des LehrplanPLUS und sprachlich an die Jahrgangsstufe angepasst. Für die
  **Unterstufe** gibt es dabei auch **erfundene Geschichten** – Drachenturm, Elfenwiese, Piratenpizza,
  Hexenrezept, Koboldflohmarkt, Wichtelwerkstatt –, bei denen nur die **Fachbegriffe** zählen:
  Zahlengerade, Betrag, Gegenzahl, Nenner, kürzen, erweitern, Term, Äquivalenzumformung. Je höher die
  Jahrgangsstufe, desto fachlicher werden die Texte, bis hin zu Ableitung, Binomialverteilung,
  Hauptsatz, Impulserhaltung, Schwingkreis und Fotoeffekt. Zur **Kombinatorik** gehört der Text
  **„Vier Modelle für das Ziehen aus einer Urne"** (Jgst. 12): Er führt die beiden Leitfragen
  – zurücklegen oder nicht, Reihenfolge oder nicht – und daraus die vier Modelle samt nᵏ,
  fallendem Produkt und Binomialkoeffizient ein, mit Zahlenschloss, Siegerehrung, Lotto und
  Eiskugeln als Beispielen; er passt zur gleichnamigen Zuordnungsaufgabe. Für den **Elektromagnetismus (Physik 10)**
  entwickeln vier Texte die **Ursachenkette** Schritt für Schritt: **Lorentzkraft**, **Elektromotor**,
  **Kraft zwischen parallelen Leitern** und **Magnetkugel im Kupferrohr** (dort wird die Stromrichtung
  über die **Energiebilanz** begründet: Die Kugel kommt langsamer an als im freien Fall, die fehlende
  Bewegungsenergie steckt in den Wirbelströmen).
  **44 weitere Texte entstanden aus den Argumentationsketten** des Reihenfolge-Werkzeugs: Dieselben
  Inhalte stehen damit einmal als **zu ordnende Kette** und einmal als **zusammenhängender Text** zur
  Verfügung – Beweise (Thales, Winkelsumme, Irrationalität von Wurzel 2), die **Konstruktionen** mit
  Zirkel und Lineal samt der vier **Kongruenzsätze**, die **Lösungswege** von der Bruchaddition über
  Dreisatz, Gleichungen, Pythagoras, Strahlensatz und Pfadregeln bis zu Extremwertaufgaben,
  Signifikanztest und Schnittpunkt von Gerade und Ebene, dazu **Heron-** und **Newton-Verfahren**,
  das **Umschütträtsel** und aus der Physik unter anderem Messwerte auswerten, Linsengleichung,
  schiefe Ebene, Halbwertszeit, **Wirbelstrombremse**, **Induktionsherd** und **Nordlichter**.
  Gefiltert wird
  nach **Fach, Jahrgangsstufe, Themenbereich** und **Art** (Sachtext · Alltag · Geschichte); die
  Trefferliste zeigt Titel, Anfang und Wortzahl. Ein Klick übernimmt den Text, danach setzt man die
  Lücken wie gewohnt von Hand oder per **Zufällig**. Über **„📄 eigener Text …"** lässt sich auch
  eine eigene Textdatei laden.
- **Begriffsnetz** (Diverses): freies **Netz aus Begriffen** – anders als die Mindmap ohne Hierarchie,
  jeder Begriff kann mit jedem verbunden werden (Concept Map). **+ Begriff** legt ein Feld an,
  **Doppeltippen auf die freie Fläche** ebenfalls; **antippen** wählt aus, **nochmal antippen**
  ändert den Text, **ziehen** verschiebt. **🔗 Verbinden**: Begriff auswählen, auf „Verbinden" tippen,
  dann den zweiten Begriff antippen – eine schon bestehende Verbindung wird dabei wieder gelöst.
  Eine **Linie antippen** wählt sie aus (🗑 löscht sie), **nochmal antippen** beschriftet sie
  (z. B. „führt zu", „ist Teil von"); **Linien beschriften** blendet diese Texte ein und aus.
  - **Richtung (19.12.2026):** Eine ausgewählte Verbindung bekommt mit dem Knopf **→** neben
    „🔗 Verbinden" eine **Pfeilspitze** – bei jedem Tippen reihum **keine – hin – zurück**.
    Das Zeichen auf dem Knopf zeigt dabei, wohin der Pfeil **auf dem Bildschirm** weist, nicht die
    innere Reihenfolge der beiden Felder. So lassen sich Netze bauen, in denen die Pfeile sagen,
    **was woraus folgt** – in der Physikdidaktik der Normalfall. Verbindungen ohne Richtung bleiben
    wie bisher schlichte Linien; alte Netze sehen unverändert aus.
  - **🗂 Beispiel wählen …** (19.12.2026) ist eine **Auswahlliste** und lädt ein fertiges Netz –
    **↶** macht es rückgängig. Nach dem Laden springt die Liste auf den Kopfeintrag zurück, damit sie
    nicht so aussieht, als sei dieses Netz dauerhaft „eingestellt“. Zur Wahl stehen:
    **Energie** (Physik 8), **Newton II** (Physik 9/10: Bewegungsgrößen und F · Δt = m · Δv, 14 Felder,
    nach einem Begriffsnetz aus der Fachdidaktik), **Vierecke: Art** (Mathematik 7, das Haus der
    Vierecke – die Pfeile lesen sich „ist ein besonderes") und **Vierecke: Symmetrie**
    (dieselben Vierecke nach Achsen- und Punktsymmetrie geordnet) und **Häufigkeitsnetz** (Stochastik 11:
    die neun Begriffe N, A, Ā, B, B̄ und die vier Schnittmengen mit allen 16 Pfeilen, wie im Werkzeug
    **Vierfeldertafel**, aber mit allgemeinen Bezeichnungen).
  - **Querstriche (19.12.2026):** Ein Buchstabe mit kombinierendem Querstrich (B̄) bekam den Strich je
    nach Schriftgrad **neben** den Buchstaben statt darüber – beim fertigen Zeichen Ā dagegen nicht,
    was im selben Netz unterschiedlich aussah. Beide Schreibweisen werden jetzt als echte
    **Überstreichung** gezeichnet; der gespeicherte Text bleibt unverändert, Bearbeiten und Teilen
    merken nichts davon. Die Linienbeschriftungen der
    beiden Vierecksnetze erscheinen mit **Linien beschriften**.
    In der **ersten** Leiste stehen jetzt ganz links **Neu · Speichern · Laden**, dahinter ein Trennstrich
    und die Werkzeuge zum Bauen; rechts davon „📚 Begriffe" und die Beispielliste. Die zweite Leiste
    behält nur noch, was die **Darstellung** betrifft (Entwirren, Größe, Linien beschriften, Schrift).
  - **✨ Entwirren** ordnet das Netz neu: Die Verbindungen wirken wie **Federn**, alle Begriffe
    **stoßen sich ab**, danach werden das Netz auf die Form der Fläche gezogen und überlappende
    Felder auseinandergeschoben. Im Test sank die Zahl der sich kreuzenden Linien von 8 auf 1, ohne
    dass sich zwei Felder überdecken – man sieht die Umordnung als kurze Bewegung.
  - **Größe = Verbindungen** zeigt Begriffe mit **vielen Verbindungen größer** – wer im Netz viele
    Bezüge hat, ist offensichtlich wichtig. Abschaltbar, dann sind alle Felder gleich groß.
  - Dazu **Farbe** je Begriff, **Rückgängig**, **A− / A+** für die Schrift, **🖼 Tafel / 📋 Kopieren**
    (Netz als Bild), **Neu**, **Speichern/Laden** als `.json` und der Umschalter
    **Benutzen/Bearbeiten**. Das Netz wird **mit dem Tafel-Projekt gespeichert**; im kleinen
    Objektfenster verkleinert es sich so weit, dass immer das ganze Netz zu sehen ist.
- **Gleichungslöser** (Mathe & Physik): bewegliches Objekt mit großem Eingabefeld und fünf Reitern.
  In der **ersten Zeile** stehen die Reiter und rechts davon **A− / A+**, **⌨ Formeln** und
  **⤴ Teilen** – in jedem Reiter an derselben Stelle; der Umschalter **2 / 3 Unbekannte** sitzt
  darunter in einer **eigenen Zeile** und erscheint nur beim Gleichungssystem. Der Knopf
  **⌨ Formeln** bedient auch im Reiter „Formel umstellen" die Tastenzeile (dort unten im Werkzeug).
  Die fünf Reiter:
  - **Gleichung** (Variable x): tippt man z. B. `2x+3=7`, `x^2-5x+6=0` oder `3/(x-2)=2/(x+1)`.
    **Lineare, quadratische und Bruchgleichungen** werden mit Lösungsweg gelöst – bei Bruchgleichungen
    mit **Definitionsmenge 𝔻**, **Hauptnenner** (in Linearfaktoren), der Gleichung nach dem
    Multiplizieren (ganzzahlig), ggf. Diskriminante und **Lösungsmenge 𝕃**. Lösungen, die nicht in 𝔻
    liegen, werden rot als „entfällt" markiert (z. B. `x/(x-2)=2/(x-2)`). Ergebnisse als **Bruch**
    (z. B. −3/5), sonst gerundet; höhere Grade werden numerisch gelöst. `:` = geteilt, Komma als
    Dezimalzeichen möglich.
  - **Waage** – Äquivalenzumformungen zum Anfassen. Eine Gleichung wie `3x+2 = x+8` kommt mit
    **„⚖ Auf die Waage"** als **Balkenwaage** aufs Bild: Die blauen **Kisten** sind die gesuchte Größe
    **x**, die grauen Würfel wiegen je **1**. Beides liegt in genau der Anzahl auf den Schalen, die in
    der Gleichung steht.
    - **„Auf beiden Seiten":** **− 1 · + 1 · − x · + x** und **: 2, : 3 …** (die Teiler erscheinen nur,
      wenn beide Seiten wirklich restlos in gleiche Teile passen). Alles, was auf beiden Seiten gleich
      geschieht, lässt die Waage **im Gleichgewicht** – das ist der Kern der Äquivalenzumformung.
    - **„Nur links" / „Nur rechts":** verändert absichtlich **eine** Seite – die Waage **kippt**
      sichtbar und eine rote Meldung erklärt, dass die Gleichung nun nicht mehr stimmt (im Protokoll
      steht dann `3x + 1 ≠ x + 8`). Gut, um zu zeigen, **warum** man immer beides tun muss.
    - Darunter wächst das **Protokoll** in der gewohnten Schreibweise mit, Umformung für Umformung:
      `3x + 2 = x + 8 | −1`, `3x + 1 = x + 7 | −1`, `3x = x + 6 | −x`, `2x = 6 | :2`, `x = 3`.
      Bleibt links eine Kiste und rechts nur Gewichte, steht grün da: **„x = 3 – eine Kiste wiegt
      3 Gewichte"** – so wird das **unbekannte Gewicht bestimmt**. **↩ Schritt zurück** und
      **⟲ Von vorn** jederzeit.
    - Klammern und Brüche in der Eingabe sind erlaubt (`2(x+3)=x+7`), das Ergebnis muss aber auf eine
      Waage passen: **ganze, nicht negative Anzahlen**. `x+5=2` (Lösung −3), `x/2+3=5` (eine halbe
      Kiste) oder `x²`-Terme lehnt das Werkzeug mit einem erklärenden Satz ab, statt etwas
      Unphysikalisches zu zeichnen.
  - **Umkehr & Tausch** – für die **5. und 6. Klasse**. Man tippt die Aufgabe mit **Platzhalter**
    (`_`, `?`, `□` oder `x`), etwa `12 + _ = 20`, `_ · 6 = 42` oder `36 : _ = 9`, und bekommt den Weg
    Schritt für Schritt: **Aufgabe → (Tauschaufgabe) → Umkehraufgabe → Lösung → Probe**.
    Die **Tauschaufgabe** erscheint nur, wo sie hingehört – bei **Plus und Mal mit dem Platzhalter
    vorne** (`_ + 9 = 17` wird zu `9 + □ = 17`); bei Minus und Geteilt führt die **Umkehraufgabe**
    direkt zum Ziel. Zu jedem Schritt steht ein Satz, **warum** das geht („Vom Ganzen den bekannten
    Teil abziehen", „Das Ergebnis mit dem Teiler malnehmen").
    Daneben lässt sich ein **Beispiel mit ganz kleinen Zahlen** einblenden (`□ · 2 = 6` zu `□ · 6 = 42`):
    dieselbe Aufgabenart, derselbe Aufbau – und **dieselben Farben für dieselben Rollen**, nämlich
    **blau** für die bekannte Zahl, **grün** für das Ergebnis und **orange** für die gesuchte Zahl.
    So sieht man am leichten Beispiel, was im eigenen, größeren zu tun ist.
    Gerechnet wird **exakt mit Brüchen**, deshalb geht das Werkzeug auch über die 5. Klasse hinaus:
    **negative Zahlen** (`−5 + _ = 3`), **Dezimalbrüche** (`2,5 · _ = 10`) und **Brüche in
    Bruchschreibweise** (`3/4 + _ = 1`, `_ · 2/3 = 4`, auch gemischt wie `1 1/2 + _ = 2`).
    Enthält die Aufgabe Brüche, steht auch die Lösung als Bruch da (`□ = 1/4`), sonst als
    Dezimalzahl – und wo ein Dezimalbruch nicht reicht, erscheint ebenfalls ein Bruch
    (`_ · 3 = 1` → `□ = 1/3`). Das **Beispiel** daneben bleibt bei glatten kleinen Zahlen.
    Bleibt nur eine Rückmeldung: **Teilen durch 0**.
  - **Formel umstellen** – das **ganze Werkzeug „Formel umstellen"** steckt als Reiter mit drin;
    einen eigenen Knopf in der Gruppe **Mathe & Physik** gibt es dafür nicht mehr, es wohnt jetzt hier.
    (Ältere Projekte mit einem eigenständigen Formel-Objekt öffnen weiterhin ganz normal.) So lässt
    sich am selben Objekt erst eine Gleichung lösen und dann eine Formel nach einer anderen Größe
    auflösen, ohne ein zweites Werkzeug auf die Tafel zu holen. **A− / A+** des Gleichungslösers stellen auch
    hier die Schrift, und **„🖼 Rechenweg → Tafel"** legt das Bild wie gewohnt neben das Objekt.
    Die Bedienung steht in **einer Zeile**: **↺ Neu**, der Name der Vorlage,
    **🖼 Rechenweg → Tafel** und **📋 Kopieren**. Die **Tastenzeile** (·, /, ^, ( ), √, π,
    Index, =, x², x³ für die Formel-Eingabe) schaltet der Knopf **⌨ Formeln** oben neben den
    Reitern – wie in den anderen Reitern auch. Teilen, Schriftgröße und Drucken gibt es hier
    nicht mehr – geteilt wird oben neben den Reitern, die Schrift stellt der Gleichungslöser.
    Ist das Objekt **breit genug** (ab etwa 820 px), stehen die Karten in **zwei Spalten**: links die
    Formel mit der Vorlagensammlung, rechts die gesuchte Größe, der **Rechenweg** und das Einsetzen
    der Werte. Damit ist alles ohne Scrollen zu sehen, und der Platz unter der Formel bleibt nicht
    mehr leer; schmale Objekte zeigen die Karten wie bisher untereinander.
  - **⤴ Teilen** sitzt **neben den Reitern** (bei A− / A+ und „⌨ Formeln") und gibt per **QR-Code
    genau die Ansicht weiter, die gerade zu sehen ist**: der gewählte Reiter, die Eingaben, der
    Waage-Verlauf und die eingebettete Formel. Vorher hatte nur der Reiter „Formel umstellen" einen
    eigenen Teilen-Knopf.
  - **Einfache trigonometrische Gleichungen** (sin, cos, tan mit linearem Argument, z. B. `2sin(x)=1`,
    `cos(2x+30)=0,5`, auch quadratisch wie `2sin^2(x)-sin(x)-1=0` per Substitution): allgemeine Lösung
    mit k ∈ ℤ und alle Lösungen in [0°; 360°[. Umschalter **Grad / Bogenmaß** (dann z. B. π/6, 5π/12).
    Unmögliche Werte (|sin| > 1) werden rot markiert.
  - **Nullprodukte:** Steht auf einer Seite ein **Produkt** (oder lässt sich durch **Ausklammern**
    eines erzeugen) und ist die andere Seite 0, wird jeder **Faktor einzeln** gelöst – etwa
    `sin(x)·cos(x) − 0,5·sin(x) = 0`: ausgeklammert zu `sin(x)·(cos(x) − ½) = 0`, daraus
    `x ∈ {0°; 180°}` **oder** `x ∈ {60°; 300°}`. Der Weg zeigt die Zerlegung und dann jeden Faktor
    mit eigenem Lösungsweg. So gehen auch Mischformen wie `sin(x)·(x−2) = 0`, `x·(x−3)·(x+1) = 0`
    oder `e^x·(x−1) = 0` (dort hat `e^x = 0` keine Lösung und entfällt).
  - **Einfache Exponential- und Logarithmusgleichungen:** `3*2^x=48` (Umformen + log₂),
    `8^x=4^(x+1)` (gleiche Basis → Exponentenvergleich), `2^x=3^(x-1)` (logarithmieren),
    `e^(2x)-3e^x+2=0` (Substitution u = eˣ, u ≤ 0 entfällt), `ln(2x-1)=3`, `lg(x)=2` (mit Definitionsmenge).
  - **Schriftgröße:** Knöpfe **A− / A+** oben im Werkzeug (auch über das Kontextmenü, dort zusätzlich fett/kursiv); die Formel-Tastatur behält ihre Größe.
  - **Formel-Tastatur** (Knopf „⌨ Formeln"): Ziffern, Rechenzeichen, Klammern, x, π, °, sin/cos/tan,
    eˣ, ln, lg, √, x² – wie in der Tabellenkalkulation; die iPad-Tastatur bleibt dabei zu. „ABC" wechselt
    zur normalen Tastatur, „✓ Fertig" schließt sie (bei Gleichungssystemen: nächste Zeile).
  - **Gleichungssystem** mit **2 Unbekannten (x, y)** oder **3 Unbekannten (x, y, z)**: Gleichungen I–III
    eintippen → geordnete Form, **Stufenform (Gauß-Verfahren)**, Lösung und Lösungsmenge
    (z. B. 𝕃 = {(1 | 2 | 3)}); erkennt auch **keine Lösung** (Widerspruch 0 = 1) und **unendlich viele
    Lösungen** (mit Parameter t bzw. t, s).
  (Handschrift-Erkennung ist offline nicht möglich – für handschriftliche/komplexere Mathematik
  die **GeoGebra-App** nutzen.)
- **Tabelle** (Gruppe **Diverses**): fügt eine **gewöhnliche
  Tabelle** als bewegliches Objekt ein, deren Zellen direkt beschrieben werden. Über **zwei eigene
  Bedienzeilen** lässt sich die Tabelle gestalten. **Erste Zeile:** **Zeilen** und **Spalten** sowie
  **Spaltenbreite** und **Zeilenhöhe** – sie wirken auf die zuletzt angetippte Zelle (die Anzeige nennt
  „Spalte 2 · Zeile 3"), jeder Schritt macht sie um ein Viertel breiter bzw. höher, **„gleich verteilen"**
  stellt alles zurück. **Zweite Zeile:** **Schriftgröße**,
  **fett/kursiv**, **Ausrichtung** (links, mittig, rechts), **Randstärke** (0–6) und welche Linien
  gezeichnet werden (**alle, nur außen, nur Zeilen, keine**), **Kopfzeile** und **erste Spalte**
  hervorheben sowie **Zellenfüllung** in sechs Farben – wahlweise für die angetippte **Zelle**, die
  ganze **Zeile**, die **Spalte** oder die ganze **Tabelle**. Mit **▲** klappt die Zeile weg (▾ holt
  sie zurück), damit in kleinen Objekten die ganze Fläche der Tabelle gehört.
  Dazu 🖼 Bild und 📋 Kopieren. Zeilen- und Spaltenzahl lassen sich weiterhin auch im **Kontextmenü**
  ändern, alle Inhalte und Einstellungen werden im Projekt gespeichert.
- **GeoGebra-App** (Werkzeug): fügt ein vollständiges **GeoGebra-App-Fenster** ein – wahlweise als
  bewegliches **Objekt** oder als **eigene Seite**. Braucht Internet.
  Das Symbol ist eine **Ellipse mit fünf Punkten auf der Linie** – angelehnt an das GeoGebra-Zeichen.
  - **Eigene .ggb-Datei öffnen:** Über der App liegt eine schmale Leiste mit **„📂 ggb-Datei öffnen"**;
    daneben steht der Name der geöffneten Datei. Die Datei wird vom Gerät gelesen und in der App
    geöffnet – es muss also **nichts** auf geogebra.org liegen. Am Rechner lässt sich eine Datei auch
    einfach **auf das Fenster ziehen**. Eine Datei bringt die **Classic**-Oberfläche mit (alle
    Werkzeuge, Algebra- und Grafikfenster), die leere App startet wie bisher als Grafikrechner.
  - **„Teilen" in der Leiste:** Neben dem Dateiknopf steht ein **Teilen**-Knopf. Er zeigt einen
    QR-Code auf die **GeoGebra-App im Netz** – `geogebra.org/graphing` bei der leeren App,
    `geogebra.org/classic`, sobald eine ggb-Datei geöffnet ist. Ein Scan, und die Klasse hat
    dieselbe App auf dem eigenen Gerät. Geteilt wird **nur die App**, nicht die Konstruktion:
    Die .ggb-Datei liegt auf dem Lehrergerät und hat keine Adresse im Netz. Einen Arbeitsauftrag
    kann dieser Code deshalb auch nicht mitgeben – das Feld dafür bleibt hier weg.
    Im Fenster gibt es dafür das Feld **Material-ID**: Steht dort eine ID (`abc123de`) oder ein
    Link auf ein Material (`geogebra.org/m/abc123de`, auch die lange Einbettungsadresse), zeigt
    der QR-Code auf **dieses Material** statt auf die leere App – so bekommt die Klasse genau
    das Arbeitsblatt, das auf geogebra.org liegt. Die Eingabe bleibt bis zum Neuladen erhalten.
  - **Wird mit dem Projekt gespeichert:** Die Konstruktion – ob aus einer Datei geladen oder von Hand
    gebaut – wird nach jeder Eingabe in das Tafel-Projekt übernommen (bis etwa 4,5 MB) und ist beim
    nächsten Öffnen wieder da. Früher war der Inhalt nach dem Neuladen verloren.
  - Im Fenster **Einfügen → GeoGebra** gibt es dafür den Knopf **„📂 ggb-Datei vom Gerät wählen"**.
    Dieselbe Datei lässt sich auch über den allgemeinen Dateiknopf unter **Einfügen → Datei**
    wählen – eine **.ggb**-Datei landet von dort genauso in der GeoGebra-App auf der Tafel. Das Feld
    **Material-ID oder Link** bleibt für Materialien, die auf geogebra.org liegen (die werden als
    Webseite eingebettet und nicht mitgespeichert).
  - **„⇪ Teilen (QR-Code)":** Bei einem über **Material-ID oder Link** eingebetteten Material steht
    im Kontextmenü ein Teilen-Knopf – siehe unten; er gibt die Materialseite (`geogebra.org/m/…`)
    an die Klasse weiter. Bei einer **eingebetteten ggb-Datei** gibt es ihn nicht, sie liegt ja nur
    im Projekt und hat keine Adresse im Netz.
- **CODAP** (Werkzeug, Statistik): bettet das Statistik-Werkzeug **CODAP v3** (Concord Consortium,
  Open Source, codap3.concord.org) ein – Daten in **Tabellen** sammeln, per Ziehen in **Graphen**
  darstellen (Punkt-, Streu-, Säulen-, Boxplot …), Mittelwerte/Geraden einzeichnen, Beispieldaten
  öffnen. Wahlweise als **Objekt** oder **eigene Seite**, Oberfläche auf Deutsch. Braucht Internet.
  Der CODAP-Inhalt wird **nicht** mit dem Tafel-Projekt gespeichert – bei Bedarf in CODAP über
  **Datei → Speichern** als `.codap`-Datei sichern.
  - **„Teilen" in der Leiste:** Über CODAP liegt – wie beim GeoGebra-Werkzeug – eine schmale
    Leiste mit einem **Teilen**-Knopf. Der QR-Code zeigt auf **CODAP im Netz**, die Klasse hat
    das Werkzeug also mit einem Scan auf dem eigenen Gerät. Im Feld **Daten-Link** lässt sich die
    Adresse einer **CSV-Datei** oder eines **CODAP-Dokuments** eintragen; dann hängt sie als
    `?url=…` am Link und CODAP öffnet auf dem Schülergerät gleich diese Daten. Die Adresse muss
    öffentlich erreichbar sein – Tabellen, die nur hier im Fenster stehen, haben keine.
- **„Als eigene Seite anzeigen":** Bei einem als Objekt eingefügten **Wahrscheinlichkeitsrechner**,
  **Messwert-Analyse**- oder **GeoGebra-App**-Objekt erscheint im Kontext-Panel eine Schaltfläche,
  die das Objekt nachträglich groß auf eine **neue eigene Seite** verschiebt (Inhalt bleibt erhalten).
  Ein seitenfüllend eingefügtes Werkzeug hält zur senkrechten **Werkzeugleiste** zehn Punkte
  Abstand und nach **oben rund 5 mm mehr** – so liegt die **Kopfleiste des Fensters**, die über dem
  Objekt sitzt, vollständig unter den oberen Leisten und lässt sich zum Verschieben packen.
  Dasselbe gilt für ein **hohes Werkzeug**, das als Objekt eingefügt wird: Es rutscht so weit
  nach unten, dass seine Kopfleiste frei bleibt.
- **„⇪ Teilen (QR-Code)":** Bei allen Objekten, die einen Inhalt **aus dem Netz** zeigen, steht im
  Kontextmenü ein Teilen-Knopf: **GeoGebra-Material** (Material-ID oder Link), **Video** (YouTube
  oder Videoadresse) und **Webseite/H5P**. Er öffnet das **QR-Fenster** mit der Adresse, von der der
  Inhalt stammt – die Klasse scannt den Code und hat **denselben Inhalt** auf dem eigenen Gerät;
  dieselbe Logik wie der Teilen-Knopf der Tafel-Werkzeuge. Bei YouTube wird die kurze Adresse
  (`youtu.be/…`) genommen, der Code bleibt dadurch grob. Der Code ist schon im Fenster groß genug
  zum Abscannen; **„🔍 Groß zeigen"** blendet ihn **bildschirmfüllend** auf weißem Grund ein (mit
  der Adresse darunter), sodass ihn die ganze Klasse **vom Beamerbild aus der letzten Reihe**
  scannen kann – Tippen oder Esc schließt wieder. **„Auf Seite einfügen"** legt ihn zusätzlich als
  Bild auf die Tafel. Objekte,
  deren Inhalt **im Projekt** liegt (eingebettete ggb-, HTML-, Audio- oder Videodatei), haben den
  Knopf nicht – zu ihnen gibt es keine Adresse im Netz.
- **„⤢ Vollbild":** Bei jedem bedienbaren eingebetteten Objekt (Mathe- und Physik-Werkzeuge, die
  Werkzeuge aus **Diverses**, Web- und H5P-Objekte) sowie bei **Dokumenten (PDF, PowerPoint-Seiten)
  und Bildern** steht im Kontext-Panel **„⤢ Vollbild"**. Bei einem Dokument erscheint die Seite in
  voller Breite; unten liegt eine Leiste zum **Blättern** (‹ 2/12 ›, auch mit den Pfeiltasten).
  Das Objekt füllt dann **genau den Bildschirm** (abzüglich der Griffleiste), die Leisten
  verschwinden, und es lässt sich sofort bedienen. Früher behielt der Rahmen das Seitenverhältnis
  des Objekts: War das Objekt hochformatiger als der Bildschirm, wurde er höher als dieser, und
  man musste im Vollbild scrollen – obwohl im kleinen Objekt alles zu sehen war. Dabei wanderte
  auch die Bedienleiste des Werkzeugs aus dem Bild. Jetzt richtet sich das Werkzeug nach dem
  Rahmen (feste Leiste, scrollender Inhalt darunter): Die Leiste bleibt stehen, und höchstens der
  Inhalt rollt. Oben liegt eine schmale **Griffleiste**: von dort
  **nach unten wischen** – oder **Esc** bzw. der große Knopf **„⤢ Vollbild beenden"** – bringt die Tafel in den
  vorherigen Zustand zurück, mit Leisten und dem Objekt an seiner alten Stelle. Im Vollbild liegt das
  Objekt **über dem Tafelblatt**, das Seitenmuster (Karo, Linien …) scheint also nicht hindurch. Der **Inhalt bleibt
  dabei erhalten** (das Objekt wird nicht neu geladen), und ein Seitenwechsel beendet das Vollbild.
  Weil auf dem iPad das Wischen vom oberen Rand dem System gehört, ist der Knopf **groß und deutlich**
  und lässt sich am Griff **an eine beliebige Stelle ziehen**, wenn er im Weg ist – die Stelle wird
  gemerkt.
  - **☰ – das Menü in der schwebenden Pille.** Neben „Vollbild beenden" sitzt in derselben Pille ein
    **☰**. Es klappt ein kleines Menü auf, das **über dem Vollbild** liegt und nur das zeigt, was sich
    hier auch wirklich bedienen lässt – das große Kontext-Panel der Tafel ist im Vollbild ja nicht
    erreichbar. Je nach Objekt sind das:
    - bei **Dokumenten und Bildern**: **✎ Beschriften** (siehe unten), **🧽 Notizen löschen**,
      **🖼 Als Bild sichern** und bei Dokumenten **📄 Als PDF sichern**;
    - bei **Werkzeugen** der Umschalter **Bearbeiten / Benutzen** – im Vollbild ist die Kopfleiste des
      Fensters ja ausgeblendet – sowie **Schrift −/+** bei allen Werkzeugen, die eine Schriftgröße kennen,
      und **⇪ Teilen (QR-Code)** bei Web-, GeoGebra- und Videoobjekten;
    - ganz unten noch einmal **⤢ Vollbild beenden**.
    Ein Tipp auf die Pille selbst beendet das Vollbild weiterhin **sofort**; das Menü bleibt offen, bis
    man es wieder zuklappt, und wandert beim Verschieben der Pille mit.
  - **Beschriften im Vollbild.** „✎ Beschriften" schreibt auch hier **direkt auf die Seite**: Die Seite
    wird ohne ihre Notizen gezeigt, darüber liegt eine durchsichtige Zeichenfläche, und was dort
    entsteht, gehört **zur Seite** – genau wie auf der Tafel, nur in Beamergröße. Im Menü stehen dafür
    **Stift, Marker, Radierer**, die **Farbpalette**, **Dicke −/+** und **↶ Rückgängig**, denn die
    Werkzeugleisten sind im Vollbild ausgeblendet. Ein Strich ist so dick, **wie er hier erscheint** –
    am kleinen Objekt auf der Tafel wird er entsprechend feiner, er gehört ja zur Seite.
    Solange beschriftet wird, liegt ein **roter Rahmen** um den Bildschirm; der rote Knopf
    „Beschriften beenden" bleibt im Vollbild weg, er stünde im Bild. Beendet wird über das ☰-Menü.
    Beim **Blättern** bleibt jede Notiz bei ihrer Seite. Ist die Seite höher als der Bildschirm,
    **schiebt der Finger** die Seite weiter und der **Stift schreibt** (bei „Mit dem Finger schreiben"
    nimmt die Zeichenfläche jede Berührung an – dann erst das Beschriften beenden, um zu schieben).
    Die Zeichenfläche nimmt jede Berührung **selbst** an und schiebt die Seite beim Finger selbst
    weiter (mit Nachlauf). So kann der **Apple Pencil die Seite nicht mehr versehentlich verschieben**,
    statt zu schreiben – vorher brach die Spur dabei immer wieder ab.
    **Videos** lassen sich im Vollbild nicht beschriften – der Stift käme nicht an das Bild heran;
    der Knopf beendet dort das Vollbild und schaltet in der normalen Ansicht aufs Beschriften um.
- **Kopieren / Ausschneiden / Einfügen:** im Kontext-Panel **Kopieren**/**Ausschneiden** (oder
  ⌘/Strg + C/X) – Objekte lassen sich **auf einer anderen Seite** oder **in einer anderen App**
  einfügen (als Bild). Umgekehrt fügt **„Aus Zwischenablage einfügen"** im Einfügen-Fenster (oder
  ⌘/Strg + V) Objekte, Bilder oder Text **aus anderen Apps** in die Tafel ein. Zusätzlich gibt es
  in der **Einstellungs-Leiste (oben links)** einen eigenen Knopf **„Aus der Zwischenablage einfügen"**.
- **Radierer:** radiert Teile von Strichen weg (nicht nur ganze Striche) – **Rückgängig macht auch das Radieren wieder rückgängig**.
  Der Radierer hat – wie Stift und Marker – seine **eigene Größe**: bei gewähltem Radierer zeigt
  **„Farbe & Dicke"** die Reihe **Radierer-Größe** (sechs Stufen von sehr fein bis grob, Farben sind dort
  ausgeblendet, weil sie nichts bewirken). Die Größe bleibt gespeichert. Beim Radieren zeigt ein
  **roter gestrichelter Kreis** am Stift, wie viel gerade weggenommen wird.
- **Schnell aufeinanderfolgende Striche:** Bleibt ein Strich „offen", weil das System das
  Loslassen des Stifts verschluckt hat, wird er jetzt **sauber übernommen** und der nächste Strich
  beginnt sofort – vorher ging in solchen Fällen jeder zweite kurze Strich verloren (typisch beim
  schnell geschriebenen **Gleichheitszeichen**). Ein Wächter erkennt zusätzlich verlorene
  Stiftkontakte und schließt den Strich ab, statt ihn zu verwerfen.
- **Doppeltipp-Erkennung ausgehebelt:** Setzt der Stift kurz nach dem letzten Strich **dicht daneben**
  wieder auf (typisch beim Gleichheitszeichen), hielt iPadOS das für einen **Doppeltipp** und verwarf
  den Kontakt – der Strich fehlte komplett. Die Tafel unterbindet auf der Zeichenfläche jetzt die
  Standardaktion der Touch-Ereignisse, damit Safaris Gestenerkennung gar nicht erst greift.
- **Der Stift hat Vorrang:** Liegt beim Schreiben ein **Finger oder der Handballen** auf der Tafel,
  schreibt der Pencil trotzdem weiter (bisher blockierte eine solche Berührung das Schreiben, bis
  man die Hand anhob). Nur bei **zwei** Fingern (Zoomen/Schieben) hält sich der Stift heraus.
- **Lineal:** einblendbar, mit Pencil verschieben/drehen, Striche schnappen an die Kante
- **Lasso-Auswahl** (in der Leiste **Auswählen & Werkzeuge**): einen Bereich **einrahmen** – mit dem
  Stift immer, **mit dem Finger**, sobald „Finger wählt aus (Auswahl-Modus)" eingeschaltet ist
  (dieselbe Regel wie beim Auswahl-Werkzeug). **Erneutes Antippen** des Knopfes schaltet das Lasso
  wieder aus (zurück zum Auswählen) – wie bei Laserpointer und Scheinwerfer (ist die Kurve nicht
  geschlossen, wird sie automatisch mit einer geraden Strecke geschlossen). Nach dem Loslassen
  erscheint ein Menü mit **Kopieren · Ausschneiden · Gruppieren · Löschen** für alle eingerahmten
  Objekte. (Die Rechteck-Auswahl im Auswahl-Modus bleibt zusätzlich erhalten.)
- **Beschriftungen ändern:** Bei beschriftbaren Formen öffnet **✎ Beschriftung** im Kontextmenü (rechts neben der
  Schriftgröße) ein Fenster mit je einem
  Feld pro Ecke und Seite/Kante. Dort lassen sich eigene Buchstaben oder Namen eintragen (z. B. Süd, Ost, Nord oder
  „Weg 1“); ein leeres Feld lässt die Stelle frei, **Standard wiederherstellen** bringt A, B, C … und a, b, c … zurück.
  Dasselbe Fenster gibt es über einen eigenen, breiten Knopf unter der Schrift-Zeile auch beim **Koordinatensystem** (**✎ Achsen & Ursprung**): Namen der beiden Achsen und des
  Ursprungs, z. B. x₁, x₂, O – und beim **Zahlenstrahl** (**✎ Achsenname & Einheit**): Name an der Pfeilspitze, z. B. t, und Einheit hinter
  jeder Zahl, z. B. s oder cm. Im Fenster gibt es eine Reihe **Sonderzeichen** (₀–₉, ₙ, ², ³, ′, ″, °, ·,
  α β γ δ φ π Δ ∡ ‾), die in das zuletzt angetippte Feld eingesetzt werden – so entstehen Indizes wie x₁.
- **Auswählen, Verschieben, Skalieren, Drehen:** Objekt antippen → Rahmen mit Griffen
  (Eck- und Kantengriffe = Größe, Kreis oben = drehen). Beim Ziehen an einem Griff bleibt die **gegenüberliegende
  Kante bzw. Ecke stehen** – das Objekt wächst nur in Zugrichtung (auch bei gedrehten Objekten).
  Bei **Formen** (auch Körpern, Netzen und Pfeilen) bleibt die **Strichstärke dabei unverändert** – genau
  die, die im Kontextmenü eingestellt ist, wie beim Zeichnen und wie bei der **zentrischen Streckung**.
  Nur **Handschrift** wird samt Strichstärke größer, damit vergrößerte Notizen nicht dünn wirken.
  Im Kontextmenü unter **Drehen & Strecken** (mit Anzeige des aktuellen Winkels): **⟲ 90° / ⟳ 90°** dreht exakt um 90°,
  **⊾ Gerade** richtet schräg (z. B. mit zwei Fingern) gedrehte Objekte auf das nächste Vielfache von 90° aus.
  Das **Kontextmenü** ist dafür **etwas breiter (380 statt 320 Punkte) und deutlich flacher** geworden:
  Drehen/Strecken und die vier Ebenen-Knöpfe stehen jetzt in je **einer** Zeile statt in zweien, die
  Trennlinien sind weg. Bei einem Dreieck sind das **441 statt 619 Punkte Höhe**. Wird es durch die
  Einstellungen eines Werkzeugs trotzdem einmal höher als der Bildschirm, lässt es sich **scrollen**.
  Mehrere bzw. gruppierte Objekte drehen gemeinsam um ihre gemeinsame Mitte.
- **⊹ Strecken (zentrisch)** – ebenfalls im Kontextmenü unter **Drehung**: eine echte **zentrische Streckung**.
  Ablauf: Knopf antippen → **Zentrum Z** auf der Tafel antippen (es wird als Punkt mit „Z" angezeigt) →
  mit dem **Stift aufsetzen und ziehen**: vom Zentrum **weg** vergrößert, zum Zentrum **hin** verkleinert.
  Der **Streckfaktor k** steht live neben dem Stift (Schritte von 0,05), gestrichelte **Strahlen vom Zentrum
  durch die Eckpunkte** zeigen die Zuordnung. Zieht man **über das Zentrum hinaus**, wird k **negativ** und
  die Bildfigur erscheint punktgespiegelt auf der anderen Seite. Beim Loslassen entsteht die **neue Figur**
  (das Original bleibt stehen, die Bildfigur ist ausgewählt), Strecken schaltet sich ab und das Werkzeug
  von vorher ist wieder aktiv. Im Kontextmenü steht neben „Drehen & Strecken" der Schalter
  **„Zentrum behalten"**: ist er an, bleibt das Zentrum Z nach dem Strecken als **kleiner Punkt** auf der
  Tafel liegen (sonst verschwindet es, wie bisher). Die Einstellung wird gemerkt.
  Der **Stift malt während des Streckens nicht**; „Abbrechen" im Hinweisband
  oder Esc bricht ab, **Rückgängig** nimmt die Streckung komplett zurück. Mehrere bzw. gruppierte Objekte
  werden gemeinsam gestreckt (die Bildfigur wird dabei zu einer eigenen Gruppe). **Strichstärken und
  Schriftgrößen bleiben unverändert** – nur die Figur selbst wird gestreckt. **Texte bleiben lesbar**
  (nicht auf den Kopf gestellt), ebenso die Bedienoberfläche eingebetteter Werkzeuge – **Bilder**
  werden bei negativem k punktgespiegelt.
  Am Objekt erscheint ein **kleiner Button (☰)** –
  ein Tipp klappt das **Kontext-Panel** auf/zu (Farbe, Dicke/Größe, Füllung, Kopieren usw.),
  damit es nicht ständig im Weg ist.
- **Finger-Bedienung im Auswahl-Modus** (Einstellungen, standardmäßig **aus**): ist der Schalter
  **„Finger wählt aus (Auswahl-Modus)"** aktiv, kann man bei gewähltem **Auswahl-Cursor** auch
  **mit dem Finger** Objekte antippen und verschieben; eine **Zwei-Finger-Geste auf einem
  ausgewählten Objekt** skaliert (aufziehen/zusammenziehen) und **dreht** es. Ist der Schalter aus,
  bleibt alles wie gewohnt (Finger schiebt/zoomt nur das Blatt, Auswählen nur mit dem Stift).
- **Bedienleisten der Werkzeuge:** Die Leisten brechen nicht mehr in viele Zeilen um, wenn das Fenster schmal ist
  oder die Schrift vergrößert wird. Beim **Bruch-Werkzeug** bleiben es genau **zwei Zeilen** – Reiter oben,
  Bedienelemente darunter –, die bei Platzmangel **seitlich gescrollt** werden; die Knöpfe A−/A+, 🖼 Tafel und
  📋 Kopieren stehen dabei fest am rechten Rand. Ebenso scrollen jetzt die Leisten von **Wahrscheinlichkeits­rechner,
  Baumdiagramm, Würfel, Stellenwerttafel, Vierfeldertafel, Einheitskreis, Funktionsplotter, 3D-Koordinatensystem,
  Stromkreis, Pinnwand und Mindmap**, statt umzubrechen. Im **3D-Koordinatensystem** gilt das nur für die Leiste
  über dem Bild (sie hat jetzt einen eigenen hellen Hintergrund und überlappt nichts mehr); die Optionen im Panel
  („Ansicht", Beispiele) dürfen weiterhin **mehrere Zeilen** nutzen, weil dort Platz ist. Im **Bruch-Werkzeug** stehen A−/A+, 🖼 Tafel und 📋 Kopieren jetzt in der
  **oberen** Zeile neben den Reitern, damit die Bedienzeile darunter ganz für das Werkzeug bleibt.
  Das **Baumdiagramm** hat zwei Zeilen (Eingaben · Knöpfe) und blendet seine Kurzanleitung über einen
  **„?"-Knopf** ein; ebenso die **Stellenwerttafel**. Im **Wahrscheinlichkeitsrechner** stehen Parameter und
  Abfrage in einer Zeile, Ergebnis, μ/σ und die Werkzeugknöpfe in der zweiten. Das **Venn-Diagramm** des
  Baumdiagramms erscheint jetzt **unter** dem Baum, statt ihn zu überlagern.
- **Werkzeuge einzeln öffnen:** Alle Werkzeug-Seiten (z. B. `wahrscheinlichkeit.html`, `plotter.html`,
  `gluecksrad.html`) laufen auch **ohne die Tafel** direkt im Browser. Sie schicken ihren Zustand nur dann an die
  Tafel, wenn sie wirklich eingebettet sind, und nehmen Zustands-Nachrichten nur von der Tafel an.
- **✂ Trimmen** (Kontextmenü, nur bei **Videoclips**): öffnet das Fenster **„Videoclip trimmen"** mit dem Clip,
  zwei Reglern für **Anfang** und **Ende** (der Knopf **„hier"** übernimmt jeweils die aktuelle Stelle),
  **▶ Ausschnitt ansehen**, **⤢ Ganzer Clip** und **✂ Übernehmen**. Danach spielt der Clip auf der Tafel nur noch
  diesen Ausschnitt: Start springt auf den Anfang, am Ende hält er an und steht wieder am Anfang. Der Schnitt gilt
  für das Abspielen; **„🎬 Video speichern"** sichert weiterhin die ganze Aufnahme (Hinweis im Toast).
- **Dokument-Objekt (mehrseitig):** Mehrere gescannte Seiten lassen sich als **ein Objekt** auf die Tafel legen
  („📚 Als Dokument" im Scan-Fenster). Es verhält sich wie ein Bild – verschieben, skalieren, drehen, beschreiben –
  zeigt unten rechts die **Seitenzahl** („2 / 5") und wird über das Kontextmenü mit **‹ Seite / Seite ›**
  durchgeblättert. Ist das Dokument **ausgewählt**, erscheinen unten am Objekt zusätzlich zwei kleine runde
  **Blätter-Knöpfe ‹ ›** (am Anfang bzw. Ende ausgegraut); ein **Doppeltipp** auf das Objekt blättert ebenfalls weiter. **„📄 Als PDF sichern"** im
  Kontextmenü schreibt alle Seiten wieder in eine PDF-Datei (A4, Hoch- oder Querformat je Seite).
- **✂ Bild bearbeiten** (Kontextmenü, nur bei **Bildern**, in einer Zeile neben **✎ Beschriften**):
  öffnet das Fenster **„Bild bearbeiten“** mit dem Bild in Originalauflösung und vier Reitern.
  **✂ Zuschneiden:** Der Ausschnitt wird als Rahmen gezeigt (alles außerhalb ist abgedunkelt, Drittellinien helfen
  beim Ausrichten): **Ecken ziehen** verändert ihn, **in der Mitte ziehen** verschiebt ihn, **außerhalb aufziehen**
  setzt einen neuen Rahmen, **⤢ Ganzes Bild** nimmt alles zurück; die Größe des Ausschnitts steht darunter.
  Der Ausschnitt bleibt genau an der Stelle liegen, an der er vorher im Bild war (auch bei gedrehten Bildern),
  und die Größe auf der Tafel passt sich an.
  **✏️ Stift:** mit Finger oder Pencil ins Bild malen – sechs Farben, drei Stärken, **↩ Zurück** nimmt Strich für
  Strich weg. Das ist etwas anderes als der Stift der Tafel: der malt auf die Tafel über das Bild, dieser ändert das
  Bild selbst – beim Zuschneiden und Verschieben bleibt der Strich deshalb da, wo er hingehört.
  **🎨 Farbe** stellt die Sättigung (oder **Graustufen**), **◐ Kontrast** stellt Kontrast und Helligkeit –
  gerechnet wie die CSS-Filter, damit es aussieht wie in jedem anderen Programm. **✓ Übernehmen** schreibt alles
  ins Bild. Gedreht wird weiter mit dem Griff am Objekt selbst, das kann die Tafel schon.
  Das **Dateiformat richtet sich nach dem Inhalt**: Strichzeichnungen, Tafelbilder und Arbeitsblätter haben wenige
  Farben, dort verwischt JPEG jede Kante – sie werden als **verlustfreies WebP** gespeichert. An einem Arbeitsblatt
  von 1400×1980 mit rotem Markierstrich gemessen: 70 KB statt 1023 KB als PNG, und Pixel für Pixel gleich. Fotos
  bleiben JPEG, dort fällt der Unterschied nicht auf. Vorher entschied das Ausgangsformat – ein Arbeitsblatt, das
  einmal als JPEG hereinkam, verwischte bei jedem Zuschnitt weiter. Bilder aus dem Netz sperrt der Browser fürs
  Auslesen; das sagt das Werkzeug jetzt beim Öffnen statt erst beim Übernehmen.
  **⤢** in der Kopfzeile schaltet das Fenster auf **Vollbild** – zum Zuschneiden und Malen zählt
  Fläche: die Vorschau wächst von 520×325 auf 784×490 Bildpunkte. Ein **kleines Bild wird dort bis
  zum Dreifachen vergrößert** (im Fenster nie – das wäre nur unscharf), damit man die Bildpunkte
  groß sieht und genau trifft. Beim Schließen geht das Fenster wieder auf seine normale Größe.
  **Rückgängig** (↶) stellt das ganze Bild wieder her. Das gilt für **alle Bilder**: eingefügte
  Dateien, Kamerafotos, Scans, Screenshots, QR-Codes und Bilder, die Werkzeuge auf die Tafel legen.
- **Seitenfüllende Inhalte** (Bild oder Scan „als Seite", Werkzeug über **„📄 Als eigene Seite anzeigen"** bzw.
  „als eigene Seite" beim Einfügen) hängen nicht mehr in der linken oberen Ecke, sondern beginnen **etwas weiter
  innen** – die vertikale Werkzeugleiste und die Seitenleiste verdecken den Rand also nicht mehr. Bereits
  gespeicherte Seiten behalten ihre bisherige Lage.
- Das **Kontextmenü** ist nach Abschnitten geordnet (Objekt-Einstellungen · Ebene · Aktionen) und zeigt
  nur, was beim ausgewählten Objekt wirklich etwas bewirkt – Farbe und Dicke erscheinen z. B. nicht bei
  einer eingefügten Tabelle oder einem Bild. Es beginnt nie direkt am oberen Bildschirmrand, sondern
  bleibt immer **unter der Statusleiste des iPads** (Safe Area + etwa 4 mm Luft) – dasselbe gilt für den
  ⚙-Knopf und den Modus-Umschalter daneben, sodass der Schließen-Knopf immer erreichbar ist.
- **Gruppieren / Lösen / Duplizieren / Löschen** im Kontext-Panel („Lösen" hebt die Gruppe auf und
  die Auswahl auf, damit die Objekte danach wirklich einzeln beweglich sind)
- **Laserpointer** und **Scheinwerferspot** – nutzbar auch **mit dem Finger**, unabhängig von der Einstellung „Nur mit Stift schreiben"
- **Grauschleier, solange nicht bedient wird:** Eingebettete Objekte liegen **ausgegraut** auf der
  Tafel, solange **„Objekt bedienen" aus** ist. Man erkennt sofort, was für ein Werkzeug es ist und
  wie seine Oberfläche aussieht – aber ebenso, dass man es gerade nur **verschieben, skalieren und
  drehen** kann. Mit „Objekt bedienen" verschwindet der Schleier. Die Objekte bleiben dabei
  **undurchsichtig**: Liegen zwei übereinander, scheint das hintere nicht durch das vordere.
- **Fensterrahmen im Bedienmodus:** Sobald **„Objekt bedienen"** an ist, bekommt jedes eingebettete
  Objekt (Werkzeug, eingebettete HTML-Seite, Video, Livebild …) eine **schmale Kopfleiste mit Griff
  (⠿ und Name)** über dem oberen Rand und **zwei Griffe an den unteren Ecken**. Sie sind als
  **Ecken** gezeichnet – zwei leicht abgerundete, kräftige und durchscheinende Striche, die ein paar
  Pixel über die Ecke hinausstehen; so verdecken sie fast nichts vom Werkzeug. Oben braucht es keine
  Griffe, dort liegt die Kopfleiste. Damit lässt es sich **verschieben
  und in der Größe ändern, ohne das Bedienen zu beenden** – wie bei einem Fenster. Der Rest des
  Rahmens nimmt keine Berührungen an: Man bedient das Werkzeug weiter ganz normal. Die Griffe bleiben
  beim Zoomen **immer gleich groß** (auf dem Bildschirm), drehen sich mit einem gedrehten Objekt mit,
  und **„Rückgängig"** stellt die vorherige Größe und Lage wieder her. Im **Vollbild** und beim
  **Beschriften eines Videos** erscheinen sie nicht – dort gibt es eigene Leisten. Ist „Objekt
  bedienen" aus, ist alles wie zuvor (Auswahl-Werkzeug mit Rahmen und Griffen auf der Tafel).
  - **Rechts in der Kopfleiste** stehen drei Knöpfe: **– Minimieren**, **⤢ Vollbild** und
    **× Schließen** (Schließen lässt sich mit „Rückgängig" zurückholen). Sie sind **breit genug zum
    Treffen mit dem Finger** (knapp 40 px).
  - **Ganz links in der Kopfleiste** sitzt bei den Werkzeugen mit zwei Modi der Umschalter
    **✎ Bearbeiten / ▶ Benutzen** (siehe unten). Er ist blau, solange bearbeitet wird. Ist das
    Fenster schmaler als etwa 300 px, bleibt davon nur das Zeichen ✎ bzw. ▶ stehen, damit die
    Knöpfe rechts nicht herausfallen.
  - **Minimieren** legt das Fenster als **Symbol mit Namen an den unteren Bildschirmrand** – und zwar
    mit dem **eigenen Symbol des Werkzeugs**, genau wie es in der Werkzeugleiste aussieht
    (eingebettete Websites, Videos, Tonaufnahmen und das Livebild bekommen ein passendes Zeichen); auf der
    Tafel ist es dann ganz weg (auch beim Zeichnen, Auswählen und im Bild-/PDF-Export). Ein Tipp auf
    das Symbol holt es in alter Größe und Lage zurück – und stellt es dabei **nach vorne**, also
    vor alle anderen Objekte. Mit dem Minimieren **endet der Bedienmodus** – man will danach ja
    meist etwas anderes tun. Sind **alle** Werkzeuge einer Seite minimiert, verschwindet auch der
    Knopf **„Objekt bedienen"**: Es ist ja nichts da, was man bedienen könnte. Holt man ein Werkzeug
    zurück, **schaltet sich das Bedienen von selbst wieder ein** – genau dafür holt man es ja.
  - **Minimieren geht auch ohne Bedienmodus:** Im **Kontextmenü** eines ausgewählten Objekts stehen
    **⤢ Vollbild** und **– Minimieren** nebeneinander (je halbe Breite). Das gilt für **Werkzeuge,
    Dokumente und Bilder**; bei Videoclips und Tonaufnahmen, die kein Vollbild haben, steht
    „Minimieren" allein über die ganze Breite.
  - Die Leiste der minimierten Objekte bleibt **im freien Streifen neben der Werkzeugleiste** –
    sie schiebt sich nie über deren Knöpfe (auch nicht, wenn Favoriten die Leiste lang machen).
    Auch die **aufklappenden Menüs** enden jetzt immer **oberhalb** dieser Leiste: Formen (samt der
    untersten Zeile „Freihand erkennen"), Farbe und Dicke, die Werkzeuggruppen (Mathe, Physik,
    Zeit, Klasse, Diverses) sowie die Einstellungen von Lineal, Geodreieck und Uhr. Reicht der Platz
    nicht, wird das Menü scrollbar statt verdeckt.
    Passen nicht alle Symbole nebeneinander, lässt sich die Leiste seitlich schieben. Minimierte
    Objekte lassen sich auch nicht mehr versehentlich mit **Rahmen- oder Lasso-Auswahl** erwischen.
  - **Auch die Werkzeugfenster** (Ruhe, Stoppuhr, Timer, Umfrage, QR-Code, Punktestand,
    Gruppen, Taschenrechner, Klasse, Lehrer-Stundenplan) haben in ihrer Titelzeile jetzt ein
    **„–"** neben dem **„×"**: Sie legen sich genauso als Symbol an den unteren Rand und kommen mit
    einem Tipp zurück. Die Leiste bleibt auch sichtbar, wenn „Objekt
    bedienen" wieder aus ist, und der minimierte Zustand wird mit dem Projekt gespeichert.
  - Rahmen und Leiste liegen **in derselben Ebene wie ihr Werkzeug**: Liegt ein Fenster hinter einem
    anderen, verschwindet auch seine Kopfleiste dahinter.
  - **An der Kopfleiste gepackt kommt das Fenster nach vorne.** Wer ein hinten liegendes Fenster an
    seiner Leiste anfasst, will ja damit arbeiten – es stellt sich deshalb beim Zupacken vor alle
    anderen Objekte. **„Rückgängig"** nimmt auch das zurück.
  - **Beim Bedienen gibt es keine Auswahl.** Schaltet man „Objekt bedienen" ein, verschwinden der
    blau gestrichelte Auswahlrahmen und der ☰-Knopf: Bedient wird im Werkzeug selbst, verschoben,
    vergrößert, minimiert und geschlossen wird über die Kopfleiste. Das Kontextmenü (Ebene, Seite,
    Farbe …) erreicht man wie gewohnt, sobald „Bedienen beenden" gedrückt und das Objekt
    ausgewählt ist.
  - Die **Eckgriffe lassen sich abschalten** (Einstellungen → Bedienung → „Eckgriffe am eingebetteten
    Objekt", voreingestellt **an**); die Kopfleiste bleibt in jedem Fall. Zum Verkleinern von oben
    her zieht man das Fenster einfach an der Kopfleiste an eine andere Stelle und dann von unten
    auf die gewünschte Größe.
  - **Laserpointer und Scheinwerfer gehen vor.** Beide zeigen nur und hinterlassen nichts – deshalb
    bekommt die Tafel die Berührung, sobald eines von beiden aktiv ist, **auch wenn „Objekt
    bedienen" an ist**. So lässt sich **in einer laufenden App** etwas zeigen oder hervorheben,
    ohne sie zu verstellen: kein versehentliches Antippen von Knöpfen, kein Verschieben des
    Fensters an seiner Kopfleiste oder an den Griffen. Das Bedienen bleibt dabei **eingeschaltet**
    (der Knopf heißt weiter „Bedienen beenden", das Objekt bleibt farbig) und gilt **sofort wieder**,
    sobald der Laserpointer bzw. der Scheinwerfer aus ist – erneut auf seinen Knopf tippen oder ein
    anderes Werkzeug wählen. Beim Einschalten sagt eine kurze Meldung, was gerade gilt.
    Alle anderen Werkzeuge verhalten sich unverändert: Mit eingeschaltetem „Objekt bedienen"
    schreibt der Stift weiterhin nicht auf das Objekt, und Auswählen und Lasso greifen wie bisher
    ins Werkzeug durch.
  - **Auch im Vollbild**, und genau dort am nötigsten: Im Menü der Pille (**☰**) stehen über
    „Beschriften" die beiden Knöpfe **🔴 Laserpointer** und **🔦 Scheinwerfer** – über einem
    **Werkzeug** ebenso wie über **Bild, Dokument und Video**. Nötig sind sie dort, weil im
    Vollbild die Leisten ausgeblendet sind und sich auch nicht über die Randgriffe zurückholen
    lassen (`body.fs-mode .edgezone{display:none}`). Solange einer von beiden läuft, **rückt die
    Tafel über den Inhalt** (`body.fs-mode.zeigerVor #board{z-index:45}`) – über das Werkzeug
    (Objektebene 5) wie über die Seite eines Dokuments (`#fsDoc`, 44); sonst läge die Leuchtspur
    dahinter. Sie zeichnet dann **nur** die Spur, nicht die übrige Seite. Darüber bleiben die
    Blätterpfeile (46), der Schleier des Scheinwerfers (im Vollbild 47) und die Pille (48), so dass
    man immer abschalten kann. Beendet wird über denselben Knopf („✓ Laserpointer beenden"), danach
    rutscht die Tafel wieder unter den Inhalt und er ist sofort wieder bedienbar.
    **Zeigen und Beschriften schließen sich aus** – beide wollen denselben Zeiger; wer das eine
    startet, beendet das andere. Zwei Dinge, die dabei bewusst so sind: Ein **Dokument lässt sich
    nicht rollen**, solange gezeigt wird (die Tafel liegt ja darüber) – dafür gibt es den
    Rollstreifen am rechten Rand und die Blätterpfeile. Und die **Lupe** des Scheinwerfers bleibt
    im Vollbild aus: Sie zeichnet die Tafelseite neu, nicht den Bildschirm, und würde dort den
    leeren Hintergrund hinter dem Objekt zeigen.
- **Die Pille im Vollbild** ist nur noch **zweigeteilt**: links ein **×** (Vollbild beenden),
  ein Trennstrich, rechts **☰** (Menü). Beide Felder sind 46 × 46 px groß, die ganze Pille also
  92 px breit statt der früheren Leiste mit „⤢ Vollbild beenden". Sie **endet nur beim Antippen**;
  **Ziehen verschiebt** sie, und der Tipp beim Ablegen zählt nicht als Klick. Die Stelle wird
  gemerkt (`tafel_fsbtn`) und beim Laden, beim Öffnen des Vollbilds und beim Drehen des iPads
  **in den Bildrand geholt** – sonst läge sie nach einem Gerätewechsel oder einer Drehung
  außerhalb und wäre nicht mehr erreichbar.
  Ihre **Deckkraft** steht in den Einstellungen unter **Werkzeugleisten → Vollbild-Pille**
  (30 % bis 100 %, voreingestellt **85 %**, geräteweit gemerkt). **Beim Berühren wird sie immer
  voll sichtbar**, damit man trifft, was man drückt.
- Der Knopf **„Objekt bedienen" / „Bedienen beenden"** oben in der Mitte sitzt **bündig mit der
  Unterkante der oberen Leisten** – auf dem iPad genau wie am Rechner. Die Leisten stehen selbst
  schon unterhalb der Statusleiste; ein zusätzlicher Sicherheitsabstand hätte den Knopf auf dem
  iPad nur tiefer gesetzt. Sind die Leisten **ausgeblendet**, rückt er stattdessen mit sicherem
  Abstand unter die Statusleiste, damit er auch dort ganz antippbar bleibt (dasselbe gilt für
  „Aufnahme stoppen").
- **Werkzeuggruppe „Diverses"** (Zeigewerkzeuge, Symbol: **Werkzeugkoffer**): darin liegen **Mindmap**, **Begriffsnetz**, **Galgenmännchen**, **Pinnwand**,
  **Kreuzworträtsel**, **Zeitleiste**, **Wortwolke** und **Buchstabengitter**.
  - **Alle acht haben den Umschalter „Benutzen / Bearbeiten"** in der Kopfleiste ihres Fensters:
    Beim Benutzen verschwinden die Knöpfe zum Vorbereiten (Schrift, Tafel, Kopieren, Neu,
    Speichern, Laden, Drucken, Begriffe eingeben, Neu anordnen) und es bleibt nur, was man mit
    der Klasse wirklich braucht – Einzelheiten weiter unten bei „Benutzen oder Bearbeiten".
  - **Kreuzworträtsel:** Über **„✎ Begriffe"** eine Liste eintragen – je Zeile `Begriff = Hinweis` (der Hinweis darf
    fehlen). Die Tafel legt daraus ein **verschränktes Kreuzworträtsel** (40 Versuche, das kompakteste gewinnt),
    nummeriert die Startfelder und schreibt die Hinweise als **Waagerecht/Senkrecht** darunter oder daneben
    (Auswahl „Hinweise unten/rechts"). **🎲 Neu anordnen** würfelt ein anderes Gitter, der Haken **„Lösung"**
    füllt die Buchstaben ein, **„Nummern"** und **„Hinweise"** lassen sich abschalten. Begriffe, für die kein
    Kreuzungspunkt frei ist, werden oben gemeldet.
  - **Buchstabengitter (Suchrätsel):** Wörter über **„✎ Wörter"** eintragen (je Zeile eines), Gittergröße 7–22
    einstellen und die Richtungen wählen: **→ und ↓** (leicht), **+ schräg** oder **+ rückwärts** (schwer).
    **🎲 Neu mischen** erzeugt ein neues Gitter, der Haken **„Lösung"** markiert alle Wörter farbig, die
    **Wortliste** lässt sich ausblenden (sie steht unter oder – bei breitem Objekt – neben dem Gitter).
  - **Wortwolke:** Begriffe über **„✎ Wörter"** eintragen – **mehrfach genannte Wörter werden automatisch größer**.
    Jeder Begriff steht in der Liste **nur einmal**, dahinter sein **Zähler** mit **− / + zum Hoch- und
    Runterzählen** und **✕ zum Entfernen**; auf den Begriff tippen benennt ihn um. Wird ein Begriff **noch
    einmal eingegeben**, verschwindet die Dopplung und es wird nur der Zähler erhöht (mit Hinweis
    „… gibt es schon – Zähler jetzt 3"; Groß- und Kleinschreibung spielt dabei keine Rolle). Wird eine
    **ganze Liste eingefügt** (Zeilen, Komma oder Semikolon), steht jeder Begriff ebenfalls nur einmal da und
    die Zähler stimmen – gemeldet wird z. B. „2 neu, 4 schon vorhanden (Zähler erhöht)". So bleibt die
    Eingabe auch bei einer Zuruf-Runde übersichtlich. **„A–Z"** sortiert die Liste alphabetisch
    (deutsche Sortierung: Umlaute wie a/o/u, Groß- und Kleinschreibung egal – „Zahl" vor „Zähler");
    die Wolke selbst bleibt davon unberührt, dort entscheidet weiter die Anzahl der Nennungen.
    **„☝ Antippen zählt"** schaltet eine zweite Eingabeart frei: Solange der Knopf leuchtet,
    zählt ein Tipp **auf den Begriff in der Wolke** diesen eine Nennung hoch (mit Hinweis über der
    Wolke und Rückmeldung „… jetzt 3" in der Leiste) – praktisch, wenn man den Begriff in der Liste
    erst suchen müsste. Ohne den Knopf bleibt ein Tipp wirkungslos, damit nichts aus Versehen
    hochzählt; der Hinweis steht weder im Tafelbild noch im Ausdruck. Ein Gewicht lässt sich weiterhin direkt angeben
    (`Bruch = 5`). Die Wolke ordnet sich in einer Spirale an, **skaliert
    sich selbst** auf die Objektgröße und lässt sich in **vier Farbstimmungen** (bunt, blau, warm, grau) sowie
    wahlweise **nur waagerecht** oder **waagerecht & senkrecht** anzeigen; **„Anzahl zeigen"** schreibt die
    Nennungen in Klammern dazu. Gut für Brainstorming, Wortschatz oder Auswertungen von Zuruf-Runden.
  - **Zeitleiste:** Über **„✎ Einträge"** je Zeile `Zeitpunkt = Ereignis` eintragen – **Jahr** (`1687`), **Datum**
    (`12.4.1961`), **vor Christus** (`-500` oder `500 v. Chr.`) und **Zeiträume** (`1789–1799 = Französische
    Revolution`, erscheinen als Balken). Die Tafel setzt die Ereignisse **abwechselnd über und unter** die Achse
    (bei Bedarf gestapelt) und wählt die **Jahresmarken** automatisch. Umschalter **„maßstabsgetreu"** ↔
    **„gleichmäßig verteilt"** (praktisch, wenn ein Ereignis weit weg liegt), dazu **Jahresmarken** und
    **Jahreszahl am Ereignis** ein-/ausschaltbar sowie drei Farbstimmungen.
    Mit **◀ / ▶ / alle** lässt sich die Leiste **Schritt für Schritt aufdecken** (Anzeige „3/5"), ideal zum
    gemeinsamen Erarbeiten. Die Schrift passt sich kleinen Objekten automatisch an.
  - Alle vier Werkzeuge haben wie gewohnt **A− / A+** (auch über die Schriftgröße im Kontextmenü), **🖼 Tafel**,
    **📋 Kopieren** und **🖨 Drucken** (öffnet das fertige Blatt als Druckvorschau); Umlaute bleiben erhalten,
    ß wird zu SS.
- In der Gruppe **„Diverses"** stehen in der **ersten Zeile** die vier oft gebrauchten Helfer:
  **Ruhe** (Lärmampel und Silent Zoo, Katzen-Symbol), **Taschenrechner**, **Lehrer-Stundenplan**
  und **QR-Code-Generator**; darunter
  folgen die übrigen Werkzeuge (Mindmap, Begriffsnetz, Pinnwand, Galgenmännchen, Kreuzworträtsel,
  Zeitleiste, Wortwolke, Zuordnen, Lückentext, Tabelle, Lernlandkarte, Glossar, Reihenfolge,
  Buchstabengitter).
- **Pinnwand** (in der Gruppe „Diverses"): Karten anheften wie auf einer Korkwand.
  **+ Karte** öffnet einen Dialog mit Text (auch **🎙 Diktieren**), **Farbe** (7 Zettelfarben), **Bild**
  (Foto/Kamera, wird verkleinert gespeichert), **Link** (antippbar), **👍-Zähler** und **Namen aus der Klassenliste** der aktiven Klasse (Auswahlliste getrennt nach „noch nicht vergeben“ / „schon auf anderen Karten“, **🎲 Zufall** wählt bevorzugt einen noch freien Namen, mehrere Namen pro Karte, × entfernt; ohne Klassenliste Namen eintippen) – die Namen stehen mit 👤 auf der Karte; ✎ auf der Karte oder
  Doppeltipp bearbeitet, dort auch **Löschen** und **Kopie**. Ansicht **✥ Frei** (Karten mit Pin beliebig
  ziehen, **▦** ordnet im Raster) oder **▥ Spalten** (Spalten anlegen, per Antippen umbenennen, ✕ löschen;
  Karten seitlich bzw. nach kurzem Halten zwischen Spalten ziehen, senkrecht wischen blättert). **👍** auf der
  Karte zählt hoch, **⇅ 👍** sortiert nach Likes, **🔀** mischt, **🙈 Verdecken** dreht alle Karten um (einzeln
  antippen deckt auf), Hintergrund **Kork/Hell/Tafelgrün**, **↶** Rückgängig, **A−/A+** und Schrift im
  Kontextmenü, **🖼 Tafel / 📋 Kopieren** als Bild. Hinweis: Die Pinnwand liegt nur auf diesem iPad – Schüler
  können nicht von eigenen Geräten aus Karten hinzufügen.
  - **Material an einer Karte** (seit v1070): im Kartenfenster unter **Bild** eine Zeile
    **Material** – eine Datei oder eine Adresse je Karte, wie im Lernbuffet und in der Lernlandkarte.
  - **Karten verbinden** (seit v1073): „🔗 Verbinden" antippen, dann die eine und die andere
    Karte – fertig ist die Linie. Eine Linie antippen schaltet weiter: **Linie → Pfeil → Pfeil
    zurück → gelöst**. Gezeichnet wird auf eine **Leinwand** unter den Karten, nicht als SVG –
    nur so kommen die Linien in „Bild → Tafel" mit (geprüft: Linie und Pfeilspitze liegen im Bild).
    Beim Ziehen einer Karte wandern die Linien mit, weil sie aus den DOM-Lagen gezeichnet werden
    und nicht aus den gespeicherten Anteilen. Auf Kork und Tafelgrün sind sie weiß, auf Hell
    dunkelgrau; Dicke und Pfeilspitze wachsen mit der Schriftgröße, damit sie am Beamer tragen.
    **Nur bei frei angeordneten Karten** – in Spalten scrollen die Karten in Listen, dort ist der
    Knopf ausgegraut und die Leinwand ausgeblendet. Wird eine Karte gelöscht, gehen ihre Linien mit.
    Datenmodell `S.links=[{a,b,r}]` mit `r` = 0 ohne Richtung, 1 a→b, 2 b→a – wie die Kanten im
    Begriffsnetz, von dort ist auch die Geometrie (Randpunkt, Pfeilspitze) übernommen.
    **Falle:** Die Leinwand braucht `width:100%;height:100%` im CSS. Ihr `width`-Attribut ist ihre
    eigene Größe und schlägt bei einem ersetzten Element das `inset:0` – ohne diese Zeile ist sie
    doppelt so groß wie die Fläche und alle Linien sitzen falsch (erst so gesehen, dann gemessen).
  - **Neu · Sichern · Laden** (seit v1073) als Symbole links in der Leiste, nur im Bearbeiten-Modus.
    Die Datei ist `{typ:'pinnwand', d:S}`; beim Laden werden Verbindungen auf fehlende Karten und
    auf die Karte selbst verworfen und eine unbekannte Richtung auf „ohne" gesetzt.
  - **Die Leiste misst sich selbst** (seit v1073, gestuft seit v1074) statt einer festen
    Breitenschwelle: `scrollWidth` gegen `clientWidth`, in drei Stufen – **1.** alles vorn mit
    Wort, **2.** nur noch die Zeichen (`#bar.knapp`), **3.** Mischen und Ordnen in den
    Aufklapper ⚙. So bleibt möglichst viel mit einem Tipp erreichbar: auf dem iPad quer (1024)
    und hochkant (820) stehen seit v1074 **alle** Knöpfe vorn, nur ohne Worte; ab etwa 1150
    Punkten kommen die Worte dazu. Im ⚙ bleiben Begriffe, Spalte, Hintergrund und die
    Schriftgröße. Gemessen wird erst nach `load`, weil Teilen- und Bildknopf sonst noch fehlen.
    **Bild, Kopieren, Teilen und QR** tragen immer nur ihr Zeichen (mindestens 34 px breit, damit
    sie mit dem Finger zu treffen sind). Die Leiste bekommt rechts Platz für den Umschalter
    „Benutzen/Bearbeiten" – dieselbe Zeile wie im Lernbuffet.
    **⇅ 👍 (nach Daumen sortieren)** steht seit v1074 wieder fest in der Leiste, nicht im ⚙.
    Das Symbol für **Laden** ist seit v1074 dasselbe wie im Lernbuffet (Mappe mit Pfeil nach oben).
    Zur Wahl stehen **Datei** (wird im Tafelobjekt mitgespeichert) oder **Adresse**; ein Umschalter
    wechselt zwischen beidem, beim Wechsel auf Adresse wird die Datei entfernt (sie läge sonst
    weiter im Projekt). Erkannt werden **Bild, Audio, Video, PDF, GeoGebra (.ggb)** und
    **sonstige Dateien** – Bild, Ton und Film erscheinen gleich zum Ansehen bzw. Abspielen, PDF und
    Adressen öffnen sich in einem neuen Fenster, alles andere lädt zum Sichern herunter.
    **Grenzen:** 2 MB je Datei, 8 MB je Objekt – nicht wegen des QR-Codes, sondern weil die Tafel
    das ganze Projekt bei jeder Änderung neu schreibt; ein großes Video machte jeden Strich zäh.
    Größeres gehört als Adresse hierher. **Beim Teilen** gehen Adressen immer mit, Bilder
    verkleinert, angehängte Dateien **nicht** – der Eintrag bleibt stehen und sagt „liegt auf der
    Tafel", damit die Klasse weiß, dass es dazu Material gibt.
    Eingebettet wird nur, was als Bild, Ton, Film, PDF oder ZIP (davon ist .ggb eine Form) erkannt
    wird; eine mitgeschickte HTML-Datei wird verworfen, sonst könnte ein geteilter Link fremden
    Code mitbringen. Das Datenmodell (`{typ:'material', art, quelle:'datei'|'link', daten|url}`)
    ist auf einen **eigenen Webserver** hin gebaut: Dann lädt das Anhängen hoch und speichert nur
    noch die Adresse – an Anzeige und Daten ändert sich nichts, alte eingebettete Dateien laufen weiter.
    Auf der Bedienleiste von Ton und Film wird die Karte **nicht gezogen**, sonst ließe sich nichts
    abspielen.
  - **Teilen mit Fotos**: Die Kartenfotos liegen mit 800 px im Projekt und gingen früher ungefragt
    in voller Größe in den Link. Jetzt werden sie **erst beim Teilen klein gerechnet** (gemessen:
    drei Fotos 231 KB → 48 KB), und **▣ QR** dampft sie für einen QR-Code weiter ein – das reicht
    bei einer einzelnen Skizze (1 889 Zeichen), bei mehreren Fotos nicht; dann sagt es das Werkzeug
    und man gibt den Link weiter. Passen auch verkleinert nicht alle Fotos in einen Link, geht die
    Pinnwand ohne Fotos mit und sagt es.
- **Zoom/Verschieben:** zwei Finger zoomen, ein Finger schiebt (Pencil schreibt weiter). Die Seite
  ist **oben und links fest begrenzt** (Ursprung oben-links) und **nach unten und rechts unbegrenzt** –
  man schiebt also nur nach unten/rechts.
- **Seiten:** hinzufügen, löschen, blättern
- **Dokument und Bild beschriften (PDF „ausfüllen"):** Bei einem **Dokument-Objekt** (mehrseitiges PDF,
  PowerPoint oder Scan, mit ‹ › blätterbar) **und bei jedem eingefügten Bild** (Foto, Scan, Grafik,
  Kamerabild) steht im Kontextmenü **„✎ Beschriften"**. Ist der Schalter an, **leuchtet ein roter
  Rahmen** um das Dokument – deutlich anders als der blaue Auswahlrahmen –, und oben in der Mitte steht der
  rote Knopf **„✎ Beschriften beenden"**, mit dem sich der Modus jederzeit verlassen lässt (im Schreibmodus
  ist das Kontextmenü ja nicht sichtbar). Alles, was mit **Stift, Marker, Formen oder Text** auf das
  Dokument geschrieben wird, gehört von da an **zur angezeigten Seite** – wie eine Folie, die fest auf der
  Seite liegt. Beim **Blättern** erscheint zu jeder Seite nur ihre eigene Folie. Der **Radierer** löscht
  innerhalb des Dokuments nur Notizen, nicht das Dokument selbst; **„🧽 Notizen löschen"** räumt
  die angezeigte Seite auf einmal frei. Die Knöpfe stehen als eigener, durch Trennlinien abgesetzter Block im
  Kontextmenü: „Beschriften" oben, darunter die Blätter-Knöpfe mit „Notizen löschen" daneben, darunter
  **„🖼 Als Bild sichern"** und „Als PDF sichern".
  **Auch im Vollbild lässt sich beschriften** – über das ☰-Menü in der schwebenden Pille; dort stehen
  dann auch Stift, Marker, Radierer, Farben, Dicke und Rückgängig (siehe „⤢ Vollbild").
  **„🖼 Als Bild sichern"** legt die **angezeigte Seite** bzw. **das Bild mitsamt allen Notizen** als
  Bilddatei ab – in voller Auflösung der Vorlage, nicht als Bildschirmausschnitt. Die Datei heißt nach dem
  Objekt (`Arbeitsblatt-Seite-2.png`); ein Bild ohne Notizen kommt unverändert heraus, sonst wird ein PNG
  daraus. So lässt sich ein ausgefülltes Arbeitsblatt einzeln weitergeben, ohne gleich das ganze Dokument
  als PDF zu sichern.
  **Rückgängig** nimmt auch die Notizen zurück, eine nach der anderen, und das Beschriften läuft danach
  weiter – der rote Rahmen und der Knopf bleiben stehen, der nächste Strich landet wieder auf der Seite.
  Ist das Dokument nicht mehr da (gelöscht oder andere Tafelseite), endet das Beschriften von selbst.
  Beim **Bild** gilt alles genauso, nur ohne Blättern: Die Notizen gehören zu diesem einen Bild.
- **Video beschriften.** Dasselbe gibt es jetzt auch bei **Videos** – beim Videoclip aus der Kamera, bei
  einer eingefügten Videodatei und beim eingebetteten Video. Ein von Hand gezeichneter **Pfeil bleibt
  beim Abspielen stehen**: Die Beschriftung liegt fest über dem Bild, das Video läuft darunter weiter.
  Gut für „hier wirkt die Kraft", für Hilfslinien, Achsen oder einen markierten Bezugspunkt.
  **Zum Abspielen kommt sich nichts in die Quere:** Solange **„Objekt bedienen" aus** ist, zeichnet der
  Stift auf das Video; erst mit eingeschaltetem „Objekt bedienen" gehen Tipper an Play, Zeitleiste und
  Ton. Die Beschriftung nimmt **nie** Berührungen an, die Bedienelemente des Videos bleiben also frei.
  Technisch liegt sie auf einer eigenen durchsichtigen Fläche über dem Video – nötig, weil Videos
  anders als PDFs nicht in die Tafelfläche gemalt werden, sondern als eigene Elemente darüber liegen.
  Verschieben, Skalieren und Drehen nehmen die Beschriftung mit, der Radierer löscht im
  Beschriften-Modus nur sie und nicht das Video, und sie bleibt auch im **Vollbild** stehen.
- **Bedienleiste über dem Video.** Beim Beschriften eines Videos stehen **„✎ Beschriften beenden"**,
  der Zeit-Chip und ein **Zeitregler** zusammen in **einer Zeile direkt über dem Video**; die Leiste
  wandert mit, wenn man das Video verschiebt oder die Tafel zoomt, und bleibt am oberen Bildrand
  stehen, statt hinauszurutschen. Mit dem **Regler** fährt man das Video an die Stelle, zu der man
  etwas einzeichnen will – **ohne „Objekt bedienen" einzuschalten**, der Stift bleibt also die ganze
  Zeit zum Zeichnen bereit. Rechts daneben steht die Stelle als Zeit (`0:02,4`). Bei einem
  **zugeschnittenen Clip** läuft der Regler nur über den sichtbaren Ausschnitt.
  Bei Dokumenten und Bildern bleibt alles wie bisher: Dort gibt es nur den roten Knopf oben.
  Im **Kontextmenü** des Videoclips steht **„✎ Beschriften"** in derselben Zeile wie **„🎬 Speichern"**
  und **„✂ Trimmen"**; bei Dokumenten und Bildern bleibt der Knopf wie gehabt in seiner eigenen Zeile.
  **„🧽 Notizen löschen"** fragt beim Video entsprechend „Die Notizen in diesem Video löschen?",
  beim Bild „… auf diesem Bild", beim Dokument „… auf Seite 3".
- **Endlose Wiederholung.** Ist **„Objekt bedienen"** an, sitzt links oben auf dem Videoclip der Knopf
  **„🔁 Wiederholen"**. Ein Tipp, und das Video läuft ohne Ende weiter – praktisch für einen kurzen
  Bewegungsausschnitt, den die Klasse mehrfach sehen soll. Der Knopf färbt sich dabei blau und heißt
  „🔁 Wiederholung an"; erneut antippen beendet die Schleife. Bei einem **zugeschnittenen Clip** wird
  nur der gewählte Ausschnitt wiederholt. Die Einstellung wird **mit dem Projekt gespeichert**.
- **Notizen an die Abspielzeit binden.** Während des Beschriftens steht im selben Balken ein
  Chip **„🕒 Zeit: …"**. Ein Tipp wechselt durch **immer · 2 s · 5 s · 10 s · ab hier**:
  - **immer** – die Notiz ist das ganze Video über zu sehen (wie bisher, Standardeinstellung).
  - **2 / 5 / 10 Sekunden** – die Notiz erscheint an der Stelle, an der sie gezeichnet wurde, und
    verschwindet nach der eingestellten Dauer wieder. So lässt sich eine Bewegung Schritt für Schritt
    kommentieren, ohne dass sich die Pfeile überlagern.
  - **ab hier** – die Notiz erscheint an dieser Stelle und bleibt bis zum Ende des Videos.
  Zusammen mit dem Regler heißt das: Stelle wählen, Dauer wählen, zeichnen.
  Die Einstellung gilt für **neu gezeichnete** Notizen und wird gemerkt; vorhandene Notizen behalten,
  was sie haben. Jede Notiz bekommt einen Hauch Vorlauf (0,15 s), damit sie schon steht, wenn der
  Moment kommt. **Beim Beschriften** sind Notizen außerhalb ihres Zeitfensters **blass** zu sehen –
  man weiß also, was an anderen Stellen des Videos schon eingezeichnet ist – beim normalen Abspielen
  sind sie ganz weg. Während das Video läuft, tauchen sie auf die Zehntelsekunde genau auf und wieder
  ab; dafür zeichnet die Tafel die Beschriftung des laufenden Videos eigens nach.
  Mit **„✓ Beschriften beenden"** ist das Dokument bzw. Bild wieder ein normales Objekt: **Verschieben, Skalieren und
  Drehen** nehmen die Notizen mit, als wären sie aufgedruckt – auch das Beschriften im **gedrehten** Zustand
  stimmt hinterher. Die Notizen werden **mit dem Projekt gespeichert**, erscheinen im **Vollbild** und in
  **„📄 Als PDF sichern"** sowie im PDF-Export der Tafelseite.
  Was neben dem Dokument geschrieben wird, bleibt wie bisher ein gewöhnliches Objekt der Tafelseite.
  Im Kontextmenü eines Bildes erscheinen deshalb „Beschriften", „Notizen löschen" und „Als Bild sichern"
  genauso; die Blätter-Knöpfe und „Als PDF sichern" bleiben den Dokumenten vorbehalten.
- **PDF-Ausgabe (19.12.2026):** `pdf.save()` wird **nirgends mehr** gerufen – weder in `druck.js`
  noch in der Tafel selbst. jsPDF entscheidet dort nach Browser, wie gespeichert wird, und auf dem
  iPad kam dabei neben dem PDF eine zweite, überflüssige Datei heraus. Stattdessen: Teilen-Blatt
  (darin steht „Drucken“), sonst ein unsichtbarer Verweis mit `download` – **ohne** ein Fenster
  aufzumachen. Lehnt WebKit das Teilen-Blatt ab (das tut es, wenn zwischen dem Antippen und dem
  fertigen PDF zu viel Zeit vergeht), wird **einmal nachgefragt** statt still herunterzuladen:
  „PDF ist fertig – Teilen / Drucken · Sichern“. So entsteht in jedem Fall **genau eine** Datei.
  Die Werkzeug-Rahmen bekommen dazu das Recht **`web-share`** in ihrer `allow`-Liste; ohne das
  verweigert Safari das Teilen-Blatt in einem eingebetteten Werkzeug.
  **Und der eigentliche Grund für die zweite Datei (19.12.2026):** dem Teilen-Blatt wurde neben der
  Datei noch ein `title` mitgegeben. Beim „In Dateien sichern" legt iPadOS dafür eine **eigene
  Textdatei** an, in der nur dieser Titel steht (gemeldet: eine Textdatei mit dem Inhalt
  „Versuchsprotokoll.pdf"). Geteilt wird jetzt **nur noch `files`** – der Dateiname steckt ohnehin
  im File-Objekt.

  **Anordnung (19.12.2026):** „🖼 Als Bild sichern" steht in einer **eigenen Zeile**; darunter liegen
  „⬚ → Folie (Weiß weg)" und „→ Folie (Farbe tippen)" nebeneinander und **genau gleich breit**
  (`flex:1 1 0` zusammen mit `min-width:0` – ohne das entscheidet die Länge der Beschriftung über die Breite).
  Der Farbtopf vor „Farbe tippen" ist weg, sonst bricht die Beschriftung auf zwei Zeilen um; und beide
  Knöpfe haben `align-self:stretch`, weil das Zeichen ⬚ seine Zeile 4 px höher macht als die daneben.
  *Warum als Folie und nicht im PDF?* Ein eingefügtes PDF liegt in der Tafel schon als **Bild je Seite** vor
  (so lässt es sich überhaupt verschieben, zoomen und auf der Tafel zeigen); die PDF-Datei selbst ist dann
  nicht mehr da. Die Folie ist außerdem **verlustfrei**: Striche bleiben Striche, lassen sich einzeln
  radieren, bleiben beim Zoomen scharf und verändern das Dokument nie.
- **Einbetten als bewegliches Objekt:** Bilder, **YouTube/Video**, **Webseiten/HTML**, **GeoGebra**
  und die **Tabellenkalkulation** – verschieben/skalieren/drehen wie jedes andere Objekt. Zum
  Bedienen (Video abspielen, Zellen auswählen, GeoGebra ziehen …) **oben** auf
  **„Objekt bedienen"** tippen (schaltet zwischen Zeichnen und Bedienen um). Der Knopf sitzt
  **mittig oben**, wenn die oberen Leisten eingeklappt sind, und rutscht in die **Lücke zwischen
  den Leisten**, wenn sie ausgeklappt sind – immer vollständig sichtbar.
  In die Link-Felder kann man per **📋-Knopf aus der Zwischenablage** einfügen. Mit der Option
  **„Als eigene Seite einfügen"** kommt das Eingebettete stattdessen groß auf eine neue Seite.
  Beim Webseiten-Feld darf auch ein **kompletter `<iframe src="…">`-Einbettungscode** eingefügt
  werden – die URL wird automatisch herausgezogen; enthält der Code **width/height**, übernimmt das Objekt dieses
  **Seitenverhältnis**. So lassen sich auch **H5P-Inhalte** einbetten (h5p.org, H5P.com, Moodle, Lumi-Cloud):
  im H5P-Inhalt auf **„Einbetten"** tippen, den Code kopieren und hier einfügen – das Objekt heißt dann „H5P-Inhalt"
  und ist über **„Objekt bedienen"** interaktiv nutzbar.
- **H5P-Datei (.h5p) einfügen – auch offline:** über **Einfügen → Datei** („PDF / Bild / ppt / ggb / H5P / HTML / Audio
  wählen") lässt sich eine heruntergeladene **.h5p-Datei** direkt auf die Tafel legen. Die Tafel entpackt sie im
  Browser und spielt sie mit einem **eingebauten H5P-Player** ab (h5p-standalone, liegt im Ordner `h5p/`) – ganz
  ohne Internet. Das Objekt trägt den Titel des Inhalts, lässt sich wie jedes andere verschieben und skalieren und
  ist nach einem Tipp auf **„Objekt bedienen"** benutzbar (Quiz beantworten, Lösung zeigen …).
  Die entpackten Inhalte liegen im **Browser-Speicher des Geräts** (eigener Cache `tafel-h5p`, bleibt auch bei
  App-Updates erhalten): Nach dem Neuladen ist der Inhalt wieder da, auf einem **anderen Gerät** oder in einer
  exportierten Projektdatei jedoch nicht – dort zeigt das Objekt einen Hinweis, die Datei erneut einzufügen. **Hinweis:** Manche Websites (z. B. leifiphysik.de)
  verbieten das Einbetten technisch (`X-Frame-Options` / CSP) – das lässt sich nicht umgehen. Statt
  eines leeren weißen Kastens zeigt das Objekt dann eine **Info-Karte mit der Domain**; über
  **„Einbettungen bedienen" → „↗ Öffnen"** (oben links am Objekt) lässt sich die Seite im Browser öffnen.
  Direkte Inhalts-URLs (z. B. **PhET-Simulationen**) funktionieren dagegen problemlos.
- Im Einfügen-Fenster steht der Abschnitt **Datei** mit dem blauen, einzeiligen Knopf
  **„PDF / Bild / ppt / ggb / H5P / HTML / Audio / Video"**; die ausführlichen Erläuterungen dazu
  stecken darunter hinter der Zeile **„ℹ️ Was kommt wie auf die Tafel?"** und klappen erst auf Tippen
  auf. Die Zeile ist bewusst **kein Knopf**, sondern nur Text mit einem kleinen Pfeil rechts – sie
  gehört zum Hinweis, nicht zur Bedienung. **Sobald eine Datei gewählt ist, schließt sich das
  Einfügen-Fenster von selbst** – man will ja gleich mit dem eingefügten Objekt weiterarbeiten
  (dasselbe gilt für „ggb-Datei vom Gerät wählen"; die übrigen Knöpfe im Fenster machten das schon).
- **PDF einfügen:** über **Einfügen → Datei** („PDF / Bild / ppt / ggb / H5P / HTML / Audio / Video"). Jede PDF-Seite wird
  gerendert; zwei Schalter bestimmen die Form:
  **„Als eigene Seite einfügen"** (aus) macht aus jeder PDF-Seite eine eigene Tafelseite.
  Sonst entscheidet **„Mehrseitiges als Dokument"** (standardmäßig **an**): bei mehr als einer Seite entsteht
  **ein blätterbares Dokument-Objekt** (‹ ›, Seitenzahl, „📄 Als PDF sichern"); ist der Schalter aus, kommt jede
  Seite als **einzelnes bewegliches Bild** (verschieben, skalieren, drehen, **zuschneiden**; leicht versetzt
  gestapelt). Für **PowerPoint-Folien** gilt dasselbe.
- **HTML-Datei einfügen:** über **Einfügen → Datei** eine eigenständige `.html`-Seite wählen (eigene
  Lernumgebung, Arbeitsblatt, Simulation …). Sie erscheint als **bedienbares Objekt**, lässt sich über
  **„Objekt bedienen"** benutzen, per **„⤢ Vollbild"** großziehen und wird **mit dem Projekt
  gespeichert** – nach dem Neuladen ist sie also wieder da. Dafür muss die Datei **alles enthalten,
  was sie braucht** (Bilder, Stile und Skripte im Dokument selbst oder als Web-Adresse); Verweise auf
  Nachbardateien funktionieren nicht – darauf weist die Tafel beim Einfügen hin. Grenze: 3 MB.
- **Audiodatei einfügen (mp3 …):** über **Einfügen → Datei** („PDF / Bild / ppt / ggb / H5P / HTML / Audio / Video").
  Unterstützt **mp3, m4a, aac, wav, ogg, opus**; die Datei landet als kleiner **Abspieler** (Play,
  Position, Lautstärke) als bewegliches Objekt auf der Tafel – zum Abspielen oben auf **„Einbettung
  bedienen"** tippen. Dateien **bis 4 MB werden mit dem Projekt gespeichert** und sind nach dem
  Neuladen noch da; größere Dateien laufen nur bis zum Neuladen. Über das Kontextmenü lässt sich der
  Ton mit **„🎙 Ton speichern"** wieder als Datei sichern.
- **Videodatei einfügen (mp4 …):** ebenfalls über **Einfügen → Datei**. Unterstützt **mp4, m4v, mov,
  webm** (alles, was das iPad abspielt); das Video kommt als **Abspieler** (Play, Position,
  Lautstärke, Vollbild) im **richtigen Seitenverhältnis** auf die Tafel – zum Abspielen oben auf
  **„Objekt bedienen"** tippen. Mit **„Als eigene Seite"** füllt es die Seite, bleibt dabei aber
  unverzerrt. Dateien **bis 12 MB werden mit dem Projekt gespeichert** und sind nach dem Neuladen
  noch da; größere laufen nur bis zum Neuladen (danach steht eine Karte mit dem Dateinamen da).
  Im Kontextmenü stehen wie bei Kamera-Clips **„🎬 Video speichern"** und **„✂ Trimmen"** – damit
  lässt sich der Abspielbereich festlegen, sodass im Unterricht genau der gewünschte Ausschnitt
  läuft. Kann das iPad ein Format nicht abspielen (z. B. .avi, .mkv), sagt die Tafel das beim
  Einfügen; solche Dateien vorher als **MP4 (H.264)** speichern.
- **PowerPoint (.pptx) einfügen:** über **„PDF / Bild / ppt …"** – jede Folie wird als Bild
  dargestellt (einfache Darstellung: **Text & Bilder**, keine Animationen/Themes/SmartArt) und
  wahlweise als **Objekt** oder als **eigene Seite** eingefügt. Läuft offline (entpackt die .pptx
  im Browser). Für **exakte** Darstellung die Präsentation als **PDF** exportieren und einfügen.
- **Kamera** (Werkzeug): Live-Bild in einem Fenster (z. B. für Versuche), Kamera umschaltbar,
  **Zoom mit zwei Fingern** direkt im Bild (Doppeltipp = zurück; am Rechner auch per Mausrad) –
  der Zoom steckt auch im Foto und in der Videoaufnahme,
  „Foto auf Tafel" legt einen Schnappschuss als bewegliches Objekt ab.
  - Die Knöpfe sind in Paaren angeordnet: **Kamera starten / Kamera wechseln**, **📷 Foto auf Tafel /
    ● Video auf Tafel**, **📄 Scannen / 🔎 Dokumentenkamera**, darunter der aufklappbare Look-Bereich.
    Alle Knöpfe sind **gleich breit** und haben **denselben Abstand** zueinander.
  - **Aufhellen (Regler, 0–100 %):** Hebt bei schwachem Licht über dem Heft die Helligkeit an (dazu
    etwas Kontrast, damit es nicht flau wird). Der Regler liegt **unten im Kamerabild selbst** –
    zwischen einer **kleinen und einer großen Sonne**, rechts der Prozentwert –, sodass man die Wirkung
    beim Schieben direkt sieht. Denselben Regler gibt es **unten im Livebild auf der Tafel**, man kann
    also mitten im Unterricht nachregeln, ohne das Kamerafenster zu öffnen; beide zeigen immer
    denselben Wert. Gilt für **Vorschau, Foto, Videoclip und Dokumentenkamera** gleichermaßen und wirkt sofort.
    Gerechnet wird ohne `ctx.filter` (den kennt Safari erst ab Version 17 – auf älteren iPads bliebe das
    Bild sonst unverändert): Das fertige Bild wird additiv auf sich selbst gezeichnet, was einer
    Multiplikation entspricht und auf jeder Grafikeinheit läuft. **Dasselbe gilt für die Looks:**
    Fehlt der Canvas-Filter, rechnet die Tafel **grayscale, sepia, saturate, brightness und contrast
    selbst** (gleiche Formeln wie der Filter, Abweichung unter 1 % – geprüft gegen den Browser-Filter).
    Solche Looks laufen dann wie die gerechneten etwas kleiner und mit etwas weniger Bildern je Sekunde.
    **Wichtig für Dokumentenkamera und Videoaufnahme:** Look und Aufhellung werden auf einer eigenen
    Leinwand gerechnet; in die aufgenommene Leinwand kommt immer nur ein fertiges Bild. Rechenschritte
    wie das Zurückschreiben einzelner Bildpunkte vertragen sich in Safari nicht mit der Bildaufzeichnung –
    sonst blieben Livebild und Aufnahme schwarz. Scheitert ein Effekt trotzdem, wird das **unbearbeitete
    Kamerabild** gezeigt statt gar keines. Gerechnet wird auf der Grafikeinheit – im
    entzerrten Livebild direkt im Shader, sonst über den Canvas-Filter –, es kostet also keine
    Bildrate. Die Einstellung bleibt geräteweit gespeichert.
    Im Knopf **„● Video auf Tafel"** sitzt rechts ein kleiner Schalter **„mit Ton"** – blau heißt: Die
    Aufnahme bekommt eine Tonspur. Während der Aufnahme ist er ausgeblendet (der Knopf zeigt dann die
    laufende Zeit und, falls zutreffend, „Ton").
  - **Looks (Filter und Rahmen):** Unter dem Bild lässt sich ein **Look** wählen – er gilt für
    **Vorschau, Foto, Videoclip und Dokumentenkamera** gleichermaßen, weil das Bild dafür durch ein
    Canvas läuft (ein reiner CSS-Filter würde beim Aufnehmen verlorengehen). Zur Wahl stehen:
    **Ohne**, **Schwarz-weiß**, **Alter Film** (Sepia, Filmkorn, Vignette, leichtes Flimmern),
    **Alter Fernseher** (Holzgehäuse mit gewölbter Mattscheibe, Drehknöpfen, Lautsprechergitter und
    Zeilenstruktur), **Bühnenvorhang** (roter Vorhang mit Volant und Goldborte um das Bild),
    **Polaroid** (weißer Rand, unten breit), **Gezeichnet** (Kantenerkennung – das Bild sieht aus wie
    mit Bleistift skizziert), **Comic** (Farbstufen mit dunklen Konturen) und **Greenscreen**.
    Die Liste ist **aufklappbar** („🎨 Look: …"), damit das Kamerafenster übersichtlich bleibt; die
    Wahl bleibt gespeichert.
  - **Greenscreen:** ein möglichst gleichmäßig ausgeleuchtetes **grünes (oder blaues) Tuch** hinter
    die Person hängen – alles in dieser Farbe wird durch einen Hintergrund ersetzt. Einstellbar sind
    **Grün/Blau**, die **Toleranz** (0–12: wie genau die Farbe getroffen sein muss) und das
    **Hintergrundbild**. Zur Wahl stehen **acht fertige Hintergründe** als Vorschaukacheln –
    **Weltraum** (Sterne mit Ringplanet), **Wald**, **Strand**, **Pyramiden**, **Berge**, **Stadt**
    (Skyline bei Nacht), **Studio**, **Meeresboden** (Lichtstrahlen, Fische, Korallen, Seegras),
    **Vulkan** (Lavaströme, Funken, Rauch) und **Klassenzimmer** (grüne Tafel) – dazu **🖼 Eigenes
    Bild wählen** für eine eigene Datei. Die fertigen Hintergründe sind **gezeichnet**, brauchen also
    keine Dateien, funktionieren offline und passen sich jedem Bildformat an. Der Rand wird weich
    ausgeblendet und ein grüner Farbsaum entfärbt. Auch der Greenscreen gilt für Foto, Video und
    Dokumentenkamera; Farbe, Toleranz und Hintergrund bleiben gespeichert. Die beiden gerechneten Looks („Gezeichnet", „Comic") laufen bewusst mit kleinerer
    Auflösung und ~18 Bildern je Sekunde, damit das iPad flüssig bleibt; Fotos entstehen darin
    trotzdem in guter Größe. Ideen für den Unterricht: Vorhang für Präsentationen und
    Schüler-Vorführungen, Fernseher/Alter Film für historische Rollenspiele oder „Nachrichten von
    1955", Gezeichnet, um ein Tafelbild oder einen Versuchsaufbau in eine Skizze zu verwandeln.
  **„🔎 Dokumentenkamera"** legt das **Livebild** als Objekt auf die Tafel – ideal, um ein Heft
  unter der Kamera gemeinsam zu korrigieren. Das Kamerafenster schließt sich dabei, das Bild bleibt
  sichtbar und lässt sich wie jedes Objekt **verschieben und über die Eckgriffe vergrößern**;
  **− / +** unten rechts im Bild zoomen stufenweise (1,0× bis 8,0×, Anzeige daneben), **💡** unten
  links schaltet die **Kamera-Leuchte** ein, um das Blatt auszuleuchten (nur wo der Browser das
  erlaubt – das iPad gibt die Leuchte bisher nicht frei und sagt das dann auch), das kleine
  rote **×** oben rechts schließt es wieder. Im **Kontextmenü** gibt es für das Livebild jetzt auch
  **„Vollbild"**: Das Kamerabild füllt dann den ganzen Bildschirm, die eigenen Knöpfe (Zoom,
  Leuchte, Aufhellen) bleiben erhalten und behalten ihre Größe – gut, wenn die ganze Klasse ein
  Heft oder einen Versuch mitverfolgen soll. Beendet wird das Vollbild wie bei jedem Objekt:
  über „Vollbild beenden" oder mit einem Wisch von oben nach unten. **Die Kamera schaltet sich danach selbst ab** – und zwar
  auf jedem Weg: ob das Livebild über sein ×, über „Löschen" im Kontextmenü, über „Seite leeren" oder
  beim Laden eines anderen Projekts verschwindet. Solange ein Kamerafenster offen ist, ein Livebild
  auf **irgendeiner** Seite steht oder eine Aufnahme läuft, bleibt sie an; sonst geht sie binnen
  weniger Sekunden aus (der grüne Punkt am iPad erlischt). Mehrere Livebilder gleichzeitig sind möglich; gespeichert werden sie
  nicht – beim Laden eines Projekts ist das Livebild weg.
  - **Entzerren (schräges iPad):** Im Knopf „🔎 Dokumentenkamera" sitzt rechts der kleine Schalter
    **„entzerren"**. Eingeschaltet erscheinen **vier Punkte** über dem Kamerabild; schiebt man sie auf
    die Ecken des Blattes, zeigt das Livebild auf der Tafel die Seite **gerade von oben** – auch wenn
    das iPad schief daneben steht. **„Ecken automatisch"** setzt die Punkte mit derselben Erkennung
    wie beim Scannen, **„Ecken zurücksetzen"** stellt das Rechteck wieder her. Die vier Punkte bleiben
    immer **innerhalb des sichtbaren Vorschaubereichs** – die Vorschau zeigt wegen des 4:3-Rahmens
    nicht das ganze Kamerabild, und außerhalb davon ließen sie sich nicht mehr anfassen.
  - **„Karo erkennen":** Bei kariertem Papier geht es **ohne Blattecken**. Die beiden Scharen der
    Karolinien laufen in der Schrägansicht auf je einen **Fluchtpunkt** zu; aus beiden ergibt sich die
    Lage der Blattebene. Zusätzlich wird der **Abstand der Linien** in beiden Richtungen gemessen –
    weil Karos quadratisch sind, kommt dabei auch das richtige Seitenverhältnis heraus, und zum Schluss
    zieht sich der Ausschnitt auf die **helle Papierfläche** zusammen. Der große Vorteil: Es müssen
    **keine Blattecken im Bild sein** – man kann mitten in ein Heft hineinzoomen. Gerechnet wird einmal
    auf Knopfdruck (rund 50 ms); das Ergebnis landet in denselben vier Punkten und lässt sich danach
    von Hand nachziehen. **Liniertes oder blankes Papier** reicht nicht (nur eine bzw. keine
    Linienschar) – dann kommt die Meldung „Keine Karolinien erkannt" und man nimmt die Ecken. Die Ecken werden
    **einmal festgelegt** und dann für jedes Bild verwendet – es wird also nicht laufend nachgesucht,
    sonst würde das Bild bei jeder Handbewegung zittern. Sie bleiben **geräteweit gespeichert**, das
    schief stehende iPad muss also nicht jede Stunde neu eingestellt werden. Gerechnet wird in
    **WebGL** (eine Projektivabbildung je Bildpunkt auf der Grafikeinheit) – der Pixel-für-Pixel-Weg des
    Scanners wäre für 30 Bilder in der Sekunde viel zu langsam. Das Livebild bekommt dabei das
    **Seitenverhältnis des geradegezogenen Blattes** – und zwar **fortlaufend**: Ändert man die Ecken
    nachträglich oder schaltet das Entzerren um, passt sich der Rahmen des Livebildes sofort mit an,
    sodass nie etwas gestaucht oder abgeschnitten wirkt. Gilt **nur für die Dokumentenkamera**: Foto,
    Videoclip und Vorschau bleiben unverzerrt.
  **„📄 Scannen"** (in derselben Reihe) öffnet die **iPad-Kamera**, man fotografiert das Blatt, und
  der **Scan-Editor** geht auf. Das Foto kommt damit in **voller Sensorauflösung mit Autofokus** – rund
  zwölf Megapixel statt der 1280 × 720, die Safari aus dem Live-Strom je nach Gerät herausgibt; bei
  kleiner Schrift ist das der entscheidende Unterschied. Die Kamera muss dafür **nicht laufen**, der
  Knopf geht auch im geschlossenen Kamerafenster. Die Quellauflösung steht unten im Scan-Fenster
  („Quelle 4032 × 3024"), man sieht also sofort, womit gerade gearbeitet wird.
  Im Editor sucht die Tafel die Blattecken selbst (hellste zusammenhängende Fläche), die vier Griffe
  lassen sich nachziehen, dann wird die Seite **perspektivisch entzerrt** – mit **bilinearer Abtastung**
  (glatte Kanten statt Treppchen) und bis **3000 px** Kantenlänge.
  Nach dem Entzerren wird die Seite **nachgeschärft** (unscharfe Maske auf dem beleuchtungsbereinigten
  Bild, also vor dem Spreizen – so wird die Schrift kantig, ohne dass Rauschen mitwächst), und Papier
  oberhalb von 90 % Helligkeit wird **rein weiß** gesetzt, damit keine Papiertextur als Schleier stehen bleibt.
  Schwarz-weiße Seiten werden **verlustfrei als PNG** gesichert, Graustufen/Farbe als JPEG in hoher Qualität. Drei Aufbereitungen: **Schwarz-weiß** (Beleuchtung wird
  herausgerechnet – weißes Papier, schwarze Schrift, auch bei Schatten), **Graustufen**, **Farbe**.
  **„➕ Seite sichern"** sammelt mehrere Seiten, **„🖼 Als Bild auf die Tafel"** legt jede Seite als **bewegliches
  Bild-Objekt** ab (verschieben, skalieren, drehen, **zuschneiden**; mehrere Seiten liegen leicht versetzt),
  **„📚 Als Dokument"** fasst alle gesammelten Seiten zu **einem blätterbaren Objekt** zusammen (siehe unten),
  **„📄 Als Seite"** legt sie wie bisher als eigene Tafelseiten (Blatt-Hintergrund) ab – dabei beginnt das Blatt
  jetzt **neben bzw. unter den Werkzeugleisten**, sodass der obere und linke Rand sichtbar bleibt
  und **„PDF sichern"** speichert alle gesammelten Seiten als mehrseitige **PDF-Datei** (A4).
  Das Kamera- und das Scan-Fenster sind deutlich größer (bis 900 bzw. 820 px breit); ihre Breite richtet sich
  zusätzlich nach der **Bildschirmhöhe**, damit Kamerabild und Knopfreihen immer vollständig sichtbar bleiben. **„Video auf Tafel"** nimmt
  einen Clip auf (nochmal antippen = beenden, mit laufender Zeitanzeige) und legt ihn als abspielbares
  Videoobjekt auf die Tafel – wahlweise **mit Ton** (kleiner Schalter „mit Ton" im Knopf selbst; ohne Mikrofonfreigabe
  wird stumm aufgenommen). Zum Abspielen oben „Objekt bedienen" antippen. Clips gelten nur für die
  laufende Sitzung: im gespeicherten Projekt bleibt ein Platzhalter statt der Videodaten – wer eine
  Aufnahme behalten will, wählt den Clip aus und tippt im **Kontextmenü** auf **„🎬 Video speichern"**
  (.mp4 bzw. .webm). (Nur über https.)
- **Punktestand** (Werkzeug): Score-Board für Spiele – Teams mit Namen, hoch-/runterzählen.
  - **👥 Mitglieder:** Der Knopf klappt die Klassenliste der aktuellen Klasse auf. Neben jedem
    Namen steht ein Auswahlfeld mit allen Teams – so lassen sich die Mitglieder **von Hand**
    zuordnen. **„Zufällig verteilen“** mischt die Namen und teilt sie reihum auf die Teams auf,
    die Teams werden dabei gleich groß; **„Zuordnung leeren“** nimmt alle Namen wieder heraus.
    Jeder Name steht in höchstens einem Team, unter jedem Team stehen seine Mitglieder, und eine
    Zeile darunter nennt die Namen, die noch kein Team haben. Wird ein Team gelöscht, sind seine
    Mitglieder wieder frei. Die Zuordnung gehört zur Klasse: beim Wechsel des Projekts wird sie
    vergessen (Teams und Punkte bleiben stehen).
  - **🏆 Siegerehrung:** Der Knopf feiert das Ergebnis im Vollbild – mit **Feuerwerk,
    Konfetti und Applaus**. Bei **zwei oder drei Teams** erscheint nur der Sieger, groß und mit
    Pokal; **ab vier Teams** kommt das **Siegertreppchen** mit den ersten drei Plätzen. Es baut
    sich von hinten nach vorn auf (3., 2., 1. Platz), unter jedem Teamnamen stehen Punktzahl und
    Mitglieder. **Gleichstand teilt sich einen Platz** – dann fällt der nächste weg (1., 1., 3.).
    „🎉 Noch einmal“ wiederholt die Feier, „Fertig“, ein Tipp daneben oder **Esc** beendet sie.
    Ohne Punkte oder mit nur einem Team gibt es stattdessen einen Hinweis.
- **Gruppen bilden** (Werkzeug): erzeugt aus der Klassenliste zufällige, ausgewogene Gruppen
  in einstellbarer Größe; „Auf Tafel" schreibt die Gruppen auf die Tafel.
  **🧩 Expertengruppen (Gruppenpuzzle)** gibt es hier genauso wie in der **Sozialform**:
  angehakt, erscheinen **Themenzahl** und **Themennamen** (mit `;` getrennt), hinter jedem Namen
  steht sein Thema, und darunter stehen die Expertengruppen. **neu verteilen** würfelt neu,
  **Auf Tafel** nimmt sie mit. Zahl und Namen der Themen sind **dieselben wie in der Sozialform** –
  wer sie an einer Stelle einstellt, findet sie an der anderen wieder, ebenso wie die Einteilung
  selbst. Sind die Gruppen kleiner als die Themenzahl, sagt ein Hinweis, dass dort beim
  Zusammentragen ein Thema fehlt. Das Symbol zeigt zwei
  Personen, die in einem **flachen, oben offenen Oval** stehen – schräg von oben gesehen, sodass
  der Ring **hinter den beiden verschwindet** und sie aus der Öffnung herausragen. Der Ring steht
  für die Gruppe, die sie zusammenfasst, und unterscheidet den Knopf auf einen Blick von der
  **Sozialform** (zwei Personen ohne Ring).
- **Uhr** (Werkzeug): fügt eine live laufende Analoguhr als bewegliches Objekt ein. Im **Kontextmenü**
  der Uhr lassen sich zwei Anzeigen zuschalten – sie stehen **nebeneinander in einer Zeile**, wie im
  Menü der schwebenden Uhr: **Schulstunden** markiert die **laufende Schulstunde
  farbig auf dem Zifferblatt** – das Blatt wird dabei als Minutenskala gelesen, die 2. Stunde
  (8:45–9:30) färbt also den Bereich von Minute 45 bis Minute 30 ein; der bereits vergangene Teil ist
  kräftiger, darunter stehen Name, Zeitspanne und die **Restzeit** („2. Stunde · 8:45–9:30 · 20 min
  übrig"), Pausen erscheinen grau. Der Takt ist 1. Std 8:00–8:45, 2. Std 8:45–9:30, Pause bis 9:45,
  3. Std 9:45–10:30, 4. Std 10:30–11:15, Pause bis 11:30, 5. Std 11:30–12:15, 6. Std 12:15–13:00.
  **Digitalanzeige** blendet zusätzlich die Uhrzeit in Ziffern ein.
  **Immer im Vordergrund** löst die Uhr von der Seite: Sie **schwebt dann über allem** – auch **über
  den Werkzeugleisten**, sie verschwindet also nicht mehr dahinter – und bleibt beim
  **Blättern, beim Wechsel der Klasse und nach dem Neuladen** an derselben Stelle stehen (sie gehört
  dann nicht mehr zum Projekt, sondern zum Gerät – wie die Werkzeugleisten). Verschieben: einfach mit
  dem Finger anfassen – das geht auch dort, wo sie über einer Leiste liegt; der Knopf darunter
  reagiert dann nicht. Das kleine **⚙ im Zifferblatt** (zwischen Mitte und 12) öffnet ihr Menü mit
  **Größe**, **Schulstunden**, **Digitalanzeige**, **„Wieder als Objekt auf die Seite"** (legt sie mit
  gleicher Größe und Position zurück auf die aktuelle Seite) und **„Uhr ausblenden"**.
- **Funktionsanalyse** (Werkzeug, Symbol „f(x)“) – **eine Funktionsart auswählen, zwei Richtungen untersuchen.**
  Oben links steht die Funktionsart: **lineare**, **quadratische**, **Potenz-**, **ganzrationale**
  (Grad ≥ 3), **elementar gebrochen rationale** (a/(x + b) + c), **einfach gebrochen rationale**,
  **trigonometrische** und **Exponentialfunktion**. Jede bringt ihre eigenen Beispiele mit und sagt in einer Zeile über den
  Eigenschaften, ob der eingetippte Term zu ihr passt – gerechnet wird trotzdem, wer eine Gerade
  in die quadratischen Funktionen tippt, bekommt also die Gerade samt Hinweis.
  **Sinus und e hoch x rechnen anders als der Rest.** Der übrige Rechenkern arbeitet mit Zähler-
  und Nennerpolynomen – sin und eˣ passen dort nicht hinein. Diese beiden Arten bringen den Term
  stattdessen auf eine **Normalform** (a·sin(bx + c) + d bzw. a·e^(bx) + c), aus der sich
  Amplitude, Periode, Mittellinie, Nullstellen, Extrem- und Wendepunkte, Asymptote,
  Wachstumsfaktor und Halbwertszeit **exakt** ablesen lassen – keine numerische Suche, und
  Vielfache von π stehen auch als solche da (0, π, 2π statt 0; 3,142; 6,283). **cos** wird in
  sin umgerechnet und darunter wieder als Kosinus gezeigt, **bˣ** wird zu e^(bx) und darunter
  wieder mit der Basis – so sieht man beide Schreibweisen nebeneinander. Mit Asymptote y ≠ 0
  heißt es **beschränktes Wachstum** bzw. beschränkte Abnahme, wie im Lehrplan.
  Was sich **nicht** auf die Normalform bringen lässt – sin(x)·cos(x), zwei Wellen verschiedener
  Periode, eˣ + sin(x) –, wird mit Begründung abgelehnt statt still falsch gerechnet. Ein **e
  vor einer Hochzahl** ist die eulersche Zahl, sonst ein gewöhnlicher Parameter; die Scheitelform
  a(x − d)² + e bleibt davon unberührt. Weil sich bei einer Welle Nullstellen und Extrema
  unendlich oft wiederholen, zeigt die Liste, **was im Fenster liegt**, und sagt die Periode dazu.
  **Zwei Reiter.** „Term → Graph“: Term eingeben, jeder Buchstabe außer x wird zum Parameter mit
  Regler, darunter Graph und Eigenschaften. „Eigenschaften → Term“: vorgeben, was der Graph tun
  soll, und den Term dazu bekommen – bei der **Geraden** aus **zwei Punkten A und B**, bei der
  **Parabel** je nach Termform aus **drei Punkten**, aus **zwei Nullstellen** oder aus dem
  **Scheitel**, bei der **Welle** aus **Amplitude, Periode, Mittellinie und Verschiebung**, bei der
  **Exponentialfunktion** aus **zwei Punkten** (wahlweise mit waagrechter Asymptote).
  Die Streckung a lässt sich dabei eintippen **oder aus einem weiteren Punkt**
  des Graphen bestimmen; bei der Nullstellenform genügt auch die **Wertemenge**, weil die
  Nullstellen die Symmetrieachse schon festlegen. Bei der Scheitelform kann statt des Scheitels
  die **Symmetrieachse zusammen mit der Wertemenge** vorgegeben werden – ihr Randwert ist die
  Höhe des Scheitels, ihre Richtung sagt, wohin die Parabel geöffnet ist. Im Umschalter daneben
  steht **der eingetippte Randwert statt eines Platzhalters** und folgt der Eingabe sofort:
  aus „[m; +∞[“ wird „[−3; +∞[“, bei 1,5 als Bruch „[3/2; +∞[“. So liest man dort die
  Wertemenge, wie sie auch in der Lösung steht. Ein leeres Feld lässt den letzten Wert stehen. Die vorgegebenen
  Punkte sind im Koordinatensystem **ziehbar** (wahlweise auf halbe Einheiten einrastend), und
  der Rechenweg steht darunter: Steigungsdreieck, Mitte zwischen den Nullstellen, Scheitelform.
  **Bei den ganzrationalen Funktionen** ist der zweite Reiter die Steckbriefaufgabe: Vorgegeben
  werden Grad (3 bis 5) und Symmetrie (keine, zur y-Achse, zum Ursprung), dazu bis zu drei
  Nullstellen (die erste wahlweise doppelt oder dreifach), bis zu zwei Punkte des Graphen und --
  mit zugeschalteten Ableitungen -- ein Extrempunkt und ein Wendepunkt, jeweils nur als Stelle
  oder mit Hoehe. Jede Vorgabe wird eine Gleichung fuer die Koeffizienten; sagt eine nichts Neues
  mehr, wird sie uebergangen und gemeldet, und was offen bleibt, stellen Regler ein -- der
  hoechste Koeffizient zuerst, damit der Grad erhalten bleibt. Nach dem Rechnen wird geprueft, ob
  an der vorgegebenen Stelle wirklich ein Extrem- bzw. Wendepunkt liegt und nicht nur eine
  waagrechte Tangente oder ein Terrassenpunkt. Nullstellen, Punkte sowie Extrem- und Wendepunkt
  sind im Koordinatensystem ziehbar.

  **Bei den gebrochen rationalen Funktionen** gibt es den zweiten Reiter ebenfalls: Vorgegeben
  werden **Polstellen** (einfach, doppelt oder zwei), **Nullstellen** (keine, eine, doppelt, zwei
  oder „nicht vorgeben“) und die **Asymptote** (waagrecht y = c oder schräg y = m·x + t);
  mit zugeschalteten Ableitungen dazu ein **Extrempunkt** und ein **Wendepunkt**, wahlweise nur
  die Stelle oder der ganze Punkt. Aus jeder Vorgabe wird eine Gleichung für die
  Zählerkoeffizienten; was dadurch schon festliegt, wird **berechnet statt abgefragt** (Feld
  gesperrt, mit Marke), was offen bleibt, bekommt **Regler für die freien Koeffizienten**.
  Führt eine Vorgabe in eine Sackgasse – f wäre ganzrational oder hätte eine hebbare
  Lücke –, wird sie zurückgestellt und gemeldet. Nullstellen (●) und Polstellen (■)
  sind auf der x-Achse ziehbar, ebenso Extrem- und Wendepunkt; hohle Punkte sind berechnet.
  Der Rechenweg stammt aus der erprobten Vorlage „Gebrochen rationale Funktionen“ –
  gegen sie geprüft: 20 Vorgabensätze, Terme, Hinweise und gesperrte Felder identisch.
  **Drei Termformen der Parabel** – allgemein a x² + b x + c, Nullstellenform a(x − x₁)(x − x₂)
  und Scheitelform a(x − x_S)² + y_S – gelten in **beiden** Reitern und werden oben über den
  Vorgaben gewählt; jede bringt ihren eigenen Startterm mit. Die Ausgabe lässt sich zwischen
  faktorisiert, ausmultipliziert und Scheitelform umschalten.
  **Ohne Ableitungen.** Im Zahnrad lassen sich 1. und 2. Ableitung zuschalten (mit Extrem- und
  Wendepunkten, Monotonie, Krümmung und wahlweise den Graphen von f′ und f″). Das **Zahnrad
  bleibt auch im Benutzen-Modus und in der geteilten Fassung stehen** – die Ableitungen werden
  während der Stunde zugeschaltet, nicht beim Einrichten (wie im Staustufenmodell). Sind sie aus – und
  das ist der Standard –, kommen **Scheitel, Scheitelform, Symmetrieachse und Monotonie der
  Parabel** aus der Scheitelform und die **Steigung der Geraden** aus dem Steigungsdreieck, so wie
  es vor der Differentialrechnung behandelt wird. Jede Funktionsart behält dabei ihre **eigenen
  Parameterwerte**: Das a der Parabel und das a der Hyperbel sind zwei verschiedene Regler.
  **Formel-Tastatur** wie im Funktionsplotter: Der Knopf „⌨ Formeln“ in der Leiste blendet
  unten eine eigene Tastatur ein (Ziffern, Rechenzeichen, Dach für Potenzen, Dezimalkomma und
  die Parameterbuchstaben), die Tastatur des iPads bleibt weg. sin, ln und Wurzel fehlen dort
  absichtlich – die rechnet dieses Werkzeug noch nicht. Im zweiten Reiter ist der Knopf weg,
  weil es dort kein Termfeld gibt.
  **Unter dem Graphen steht je Funktion eine Knopfgruppe** – `f:` G VZ M K, `f′:` G VZ M und
  `f″:` G VZ. **G** zeichnet den Graphen dieser Funktion, die übrigen färben den Hintergrund
  streifenweise ein und zeigen darunter eine Zeile mit Zeichen: **VZ** das Vorzeichen (+ / −),
  **M** die Monotonie (↗ / ↘) und **K** die Krümmung (☺ / ☹). Grün heißt positiv, rot negativ.
  Die Gruppen zu f′ und f″ erscheinen nur, wenn die Ableitung in den Einstellungen eingeschaltet
  ist; das frühere Häkchen „Graphen der eingeschalteten Ableitungen einzeichnen" ist dafür
  entfallen.

  Aktiv sind **immer höchstens ein Graph und höchstens ein Bereich**: ein neuer Knopf löst den
  alten derselben Sorte ab, ein zweiter Druck schaltet ihn aus. So lässt sich etwa der Graph von f
  mit dem Vorzeichen von f′ zeigen. Didaktisch wichtig ist dabei, dass **dieselben Bänder unter
  verschiedenen Namen** auftauchen: die Monotonie von f ist das Vorzeichen von f′, und die
  Krümmung von f ist die Monotonie von f′ und zugleich das Vorzeichen von f″.

  Bei der **beliebigen Art** gibt es als Beispiel auch den **oberen Halbkreis** wurzel(a² − x²)
  mit dem Radius am Regler. Ein Beispiel darf sein Fenster mitbringen; mit `gleich:true` bekommen
  beide Achsen denselben Maßstab (die obere y-Grenze wird aus dem Seitenverhältnis gerechnet,
  feste Werte passen nicht auf jedes Gerät) – sonst sähe der Kreis wie eine Ellipse aus.

  Die Bereiche werden Bildpunkt für Bildpunkt abgetastet, deshalb stimmen sie auch bei der
  beliebigen Art und brechen an Polstellen richtig. Die vier Felder für den Bildausschnitt klappen
  mit ↔ auf und zu, damit die Leiste auf dem iPad einzeilig bleibt.

  **Im Koordinatensystem** zoomen zwei Finger wie im Funktionsplotter: waagrecht nur die
  x-Achse, senkrecht nur die y-Achse, schräg beide zugleich – entschieden wird nach dem Winkel
  beim Aufsetzen, damit die Achse während der Geste bleibt.
  **Definitionsmenge und Wertemenge** stehen bei allen Arten oben in der Liste – bei
  ganzrationalen Funktionen geraden Grades wird die Wertemenge mit der 1. Ableitung aus dem
  tiefsten Tiefpunkt (bzw. höchsten Hochpunkt) berechnet –, dazu Symmetrie,
  Nullstellen, Polstellen, hebbare Lücken, Asymptoten, Schnittpunkte mit der Asymptote,
  Grenzwerte und der y-Achsenabschnitt.

  **Ist das Fenster breit genug** (ab 861 px), steht der Graph neben der Steuerung und nutzt die
  **ganze Höhe**; gescrollt wird dann nur die linke Spalte mit Term bzw. Eigenschaften, der Graph
  bleibt stehen. Im schmalen Fenster bleibt es bei der bisherigen Anordnung untereinander.

  **Asymptoten lassen sich ziehen** (gebrochen rationale Funktionen, Reiter „Eigenschaften → Term"):
  die **waagrechte** an einer Raute auf der y-Achse, die **schräge** an **zwei freien Rauten** – aus
  ihnen folgen m und t, der jeweils andere Punkt bleibt stehen.

  Bei den **ganzrationalen** Funktionen reicht der Grad von 3 bis 7, dazu **„keinen vorgeben"**:
  dann sucht das Werkzeug den **kleinsten Grad**, der alle Vorgaben widerspruchsfrei erfüllt, und
  schreibt ihn unter die Auswahl. Eingebbar sind bis zu **fünf Nullstellen mit eigener Vielfachheit**
  (einfach, doppelt, dreifach – m-fach heißt: f und die ersten m − 1 Ableitungen sind dort 0) sowie
  bis zu **drei Extrem- und drei Wendepunkte**, wahlweise nur die Stellen oder Stellen und Höhen.
  Jeder Punkt hat seinen eigenen Griff im Koordinatensystem.

  Bei den **einfach gebrochen rationalen** Funktionen gibt es als vierte Wahl **„keine Polstelle
  (Nenner x² + q)"**: Für q > 0 hat der Nenner keine reelle Nullstelle, die Funktion ist auf ganz ℝ
  definiert und der Graph eine durchgehende Kurve – etwa 1/(x² + 1). Bei q ≤ 0 und bei schräger
  Asymptote sagt das Werkzeug, warum es nicht geht.

- **Funktionsplotter** (Werkzeug) – **sechs Reiter: Graph, Maschine, Transformationen, lim, f⁻¹, Modellieren.**
  Der Funktionsterm lässt sich im **Graph** und an der **Maschine** eingeben und gilt sofort überall; „＋“ legt eine
  weitere Funktion an (im Graph eine Eingabezeile, sonst eine weitere Maschine).
  **„Analyse“ hinter den Reitern** legt die **Funktionsanalyse** daneben und gibt den Term der gerade
  gewählten Funktion samt der Werte von a, b, c … mit; welche Funktionsart es ist, bestimmt die
  Funktionsanalyse selbst (x³ − 3x wird dort ganzrational, 2/(x−1)+1 elementar gebrochen rational).
  Terme, die sie noch nicht rechnet – sin, ln, Wurzeln, x im Exponenten, abschnittsweise definierte –
  sagt der Plotter vorher an, statt drüben eine leere Seite zu zeigen. Der Knopf wirkt nur, wenn der
  Plotter auf der Tafel liegt.
  **Beispiele gleich hinter dem Term** (Graph und Maschine, je Funktion eine eigene Liste): `mx+t`,
  `a/(x+b)+c`, `ax^2+bx+c`, `b*a^x`, `a*sin(bx)+c`, `ax^3+bx^2+cx`, `a/(x+b)^2+c`, `ax^b+c`, `a*e^x`,
  `ln(bx)` und `a*sqrt(bx)` – also genau die Funktionsklassen, die sich mit Schiebereglern
  erkunden lassen; jedes Beispiel bringt Startwerte für seine Parameter mit.
  **Die Regler richten sich nach dem Term** (nur in **Graph** und **Maschine**): Steht kein Parameter
  im Term, ist die Reglerzeile leer – `x^2` zeigt also gar keinen Regler mehr. Und die Parameter
  müssen nicht a, b, c heißen: **jeder einzelne Buchstabe außer x, y und e** (x ist die Variable,
  y der Funktionswert, e die eulersche Zahl) wird als Parameter erkannt, auch zusammengeschrieben. `mx+t` bekommt also
  Regler für **m** und **t**, `k*sin(w*x)` welche für **k** und **w** – so heißen die Größen am
  Graphen wie an der Tafel. Die Reihenfolge der Regler ist die des ersten Auftretens im Term, bei
  mehreren Funktionen über alle Zeilen hinweg; **höchstens fünf** bekommen einen Regler, ein
  sechster bleibt auf seinem Startwert stehen und wird darunter genannt. Startwert ist **1**, wenn
  der Buchstabe mit ·, / oder ^ verbunden ist (sonst läge die Kurve flach), sonst **0**; ein Wert,
  den es schon gibt, bleibt beim Umschreiben des Terms erhalten.
  **lim und f⁻¹ machen es genauso** – mit ihren **eigenen** Werten (ein m im lim-Term hat nichts mit
  dem m im Graph zu tun) und mit **höchstens drei** Reglern. **Transformationen und Modellieren**
  bleiben unberührt bei ihren festen Größen (dort a, b, c, d als Transformationsgrößen). **Deutsche Namen gehen auch:** `wurzel(x)` statt `sqrt(x)` und
  `betrag(x)` statt `abs(x)` – beides versteht der Term-Zerleger in **allen** Reitern (auch
  Transformationen, lim, f⁻¹ und Modellieren). **Geschrieben wird der Betrag wie im Heft:**
  aus `abs(x² − 4)` wird **|x² − 4|** – im Rechenweg der Maschine, im großen Term über dem
  lim-Graphen und in der Termzeile der Transformationen.
  **Sprungstellen werden nicht überbrückt:** Wo eine Funktion springt (das Standardbeispiel
  `|x|/x` bei 0), zog der Linienzug früher einen senkrechten Strich durch die Lücke. Jetzt wird
  die Linie getrennt und an **beiden Enden ein offener Kringel** gesetzt – dieselbe Schreibweise
  wie an den Nahtstellen abschnittsweise definierter Funktionen (ausgefüllt = der Wert gehört
  dazu). Unterschieden wird am Halbieren des Intervalls: Bei einer steilen, aber durchgehenden
  Kurve schrumpft der Höhenunterschied mit, an einem Sprung bleibt er stehen; Polstellen
  (1/x, tan x) bleiben wie bisher einfach getrennt, ohne Kringel. Das gilt im **Graphen**, im
  **lim**-Bild und in **Transformationen**; im Reiter **f⁻¹** wird die Linie nur getrennt.
  **Hebbare Lücken stehen auch im Graphen** als offener Kringel auf der Kurve: Bei
  (x²−1)/(x−1) fehlt der Punkt (1|2), bei (x³−x)/(x²−x) gleich zwei – (0|1) und (1|2).
  Gerechnet wird wie im Reiter lim (Zähler und Nenner als Polynome, gemeinsame Faktoren
  gekürzt), es geht also bei **gebrochen-rationalen** Termen; die Kringel hängen an den
  **Schiebereglern** mit (a·(x²−1)/(x−1) rückt mit a von (1|2) auf (1|4)) und jede Funktion
  bekommt sie in **ihrer Farbe**. Gerechnet wird nur, wenn sich Term oder Parameter ändern –
  Zoomen und Schieben kosten nichts.
  Das Termfeld ist dafür etwas kürzer. **Mit dem Beispiel springen auch a, b und c auf Startwerte**,
  sonst lägen `b*a^x`, `a*sin(bx)+c`, `ln(bx)` und `a*sqrt(bx)` mit b = 0 flach auf der x-Achse oder
  ganz außerhalb und man sähe nichts; die übrigen starten mit den gewohnten 1 / 0 / 0, also als
  x, x², 1/x, x³, 1/x² und e^x. Danach schiebt man a, b und c wie immer.
  **Jede Maschine hat ihre eigene Wertetabelle** – im selben Kasten, gleich unter dem Rechenweg. Die
  x-Werte gehören damit **zur Funktion** und nicht mehr allen gemeinsam: An der einen Maschine lassen
  sich ganz andere Stellen betrachten als an der nächsten. Auch der **Haken „Tabelle"** gehört zur
  einzelnen Maschine und blendet **nur deren** Tabelle aus – an der einen kann sie offen sein und an
  der nächsten zu. Haken und **＋ x / − x** stehen **links in der y-Zeile**, in der ohnehin Platz war;
  das spart zwei Zeilen je Funktion. Ist die Tabelle zu, verschwinden auch ＋ x und − x. In der Tabellenzeile stehen nur Name und „→ Graph" – den **Term bearbeitet man oben an
  der Maschine**, eine eigene Eingabe braucht die Tabelle nicht mehr. Alles davon (x-Werte und Haken)
  wird **je Funktion mit dem Projekt gespeichert**; ältere Projekte mit **einer gemeinsamen Tabelle**
  bekommen deren x-Werte und deren Haken für jede Funktion.
  Dadurch wird oben Platz frei: **„⌨ Formeln" und „Teilen" stehen jetzt in der Reiterzeile** und gelten
  für jeden Reiter. In der zweiten Zeile bleiben außerhalb des Graphen nur **A−/A+, 🖼 Tafel und 📋 Kopieren** –
  und weil die im Modus **Benutzen** ohnehin wegfallen, verschwindet die Zeile dort ganz.
  **Zoomen je Achse (Graph und Modellieren):** Zwei Finger zoomen – und zwar **so, wie sie stehen**:
  liegen sie **waagrecht** nebeneinander, ändert sich nur die **x-Achse**, stehen sie **senkrecht**
  übereinander, nur die **y-Achse**, **schräg** zoomt wie bisher **beides gleichermaßen**. Entschieden
  wird beim Aufsetzen, die Achse bleibt also während der ganzen Geste dieselbe. So lässt sich ein
  flacher Verlauf in y strecken, ohne dass er in x auseinandergezogen wird. Am Rechner macht das
  Mausrad beides; mit **Umschalt** nur x, mit **Alt** nur y. **„Ansicht"** stellt wieder gleiche
  Maßstäbe her.
  **Abschnittsweise definierte Funktionen:** Term und Bedingung abwechselnd mit **Semikolon** trennen –
  `x^2; x<=2; x+2; 2<x<=3; x^3; x>3`. Erlaubt sind `<`, `<=`, `>`, `>=` (auch `≤` und `≥`, beide liegen
  auf der Formel-Tastatur neben dem `;`), einseitig (`x>3`) oder beidseitig (`2<x<=3`); der **letzte**
  Abschnitt darf ohne Bedingung bleiben oder `sonst` heißen und gilt dann für alle übrigen x. Trifft mehr
  als eine Bedingung zu, gewinnt der **vordere** Abschnitt. Als Grenze ist auch ein Term erlaubt (`x<a`) –
  die Grenze wandert dann mit dem Schieberegler. Gezeichnet wird jeder Abschnitt **genau bis an seine
  Grenze**, und an den Nahtstellen steht die übliche Schreibweise: **ausgefüllter Punkt**, wo der Wert
  dazugehört, **offener Kreis**, wo nicht – geht der Graph ohne Sprung weiter, bleibt die Stelle frei.
  Außerhalb des Definitionsbereichs wird nichts gezeichnet (Tabelle und Maschine zeigen dort „—“), und
  in der Maschine steht der Rechenweg des Abschnitts, der für dieses x zuständig ist. Die Reiter
  **Transformationen** und **lim** arbeiten weiter mit einem einzigen Term.
  **f(0) (Reiter Graph):** Der Knopf **„f(0)"** markiert den **Schnittpunkt mit der y-Achse** – einen
  ausgefüllten Punkt auf der y-Achse mit `y = −1,5` daneben, in der Farbe jeder Funktion. Gibt es ihn
  nicht (`1/x`, `√(x−3)`, ein Abschnitt, der x = 0 auslässt), wird für diese Funktion nichts gezeichnet.
  **Formel-Tastatur** („⌨ Formeln"): In der oberen Zeile stehen neben den Funktionen auch **x, a, b, c**
  (andere Parameterbuchstaben tippt man über die eigene Tastatur)
  sowie **; < ≤ > ≥** für abschnittsweise definierte Funktionen; ein zweites `x` liegt wie bisher rechts
  unten im Zahlenblock.
  **Nullstellen (Reiter Graph):** Der Knopf **„Nullstellen"** blendet die Nullstellen **am Graphen**
  ein – als **ausgefüllter Punkt** auf der x-Achse mit dem Wert daneben (`x = −3`), in der Farbe der
  jeweiligen Funktion (ausgefüllt, weil der offene Kreis bei abschnittsweise definierten Funktionen
  „gehört nicht dazu“ bedeutet)
  und nur im sichtbaren Bereich. Gesucht wird numerisch, auch **Berührpunkte** ohne Vorzeichenwechsel
  werden gefunden; an einer **Polstelle** wechselt zwar das Vorzeichen, der Wert ist dort aber riesig –
  solche Stellen werden geprüft und nicht angezeigt (nachgemessen an 1/(x−2): keine Nullstelle).
  Auch eine Nullstelle **am Rand des Definitionsbereichs** wird gefunden, wo es keinen
  Vorzeichenwechsel gibt: √(x−3) bei x = 3, √(4−x²) bei −2 und 2, √x bei 0. Gehört der Rand
  nicht zum Definitionsbereich („x²−1 für x>1“), bleibt dort nur der offene Kreis und keine
  Nullstelle; mit „x≥1“ steht sie da.
  Verdeckte Funktionen bleiben außen vor, damit Rätselaufgaben nicht verraten werden.
  **Von der Maschine in die Tabelle:** Neben dem y-Wert steht außer „→ Graph" der Knopf **„→ Tabelle"**.
  Er trägt das gerade eingestellte **Wertepaar als neue Spalte** in die Tabelle **dieser** Maschine ein –
  dieselbe Wirkung wie „＋ x-Wert", nur mit dem x der Maschine. Steht die Spalte schon da, ist der Knopf **grün** und ein
  zweiter Tipp nimmt sie wieder weg. Ist die Tabelle ausgeblendet, **holt der erste Tipp sie nur hervor** –
  er nimmt keine Spalte weg, die man gar nicht sehen konnte.
  So füllt sich die Tabelle Punkt für Punkt, während man mit dem Schieberegler durch die x-Werte fährt.
  **Punktweise zum Graphen:** In **Tabelle** und **Maschine** steht bei jeder Funktion der Knopf
  **„→ Graph"** (in der Maschine gleich neben dem y-Wert). In der Tabelle zeichnet er **alle
  Wertepaare dieser Zeile** als Punkte
  in das Koordinatensystem des Reiters Graph, bei der Maschine **den gerade eingestellten Punkt**
  (nochmaliges Antippen nimmt ihn wieder weg; die Zahl am Knopf sagt, wie viele Punkte gesetzt sind,
  das „×“ daneben räumt alle weg). Im Reiter **Graph** hat jede Funktion dafür **zwei Schalter**:
  das **Auge** verdeckt den **Term** (wie bisher), das **∿** blendet den **Graphen** aus – beides
  unabhängig voneinander und unabhängig von den anderen Reitern. So lässt sich der Graph erst
  **Punkt für Punkt aus der Wertetabelle aufbauen** und dann als Kurve darüberlegen. Die Punkte liegen
  immer **über** der Kurve, bleiben also sichtbar; sie folgen dem Term, wenn er sich ändert.
  **Tabelle:** in der Kopfzeile stehen die **x-Werte zum Eintippen** („＋ x-Wert“ hängt eine Spalte an und
  setzt den bisherigen Schritt fort, „− x-Wert“ nimmt die letzte weg); darunter die berechneten y-Werte
  in der Farbe der Funktion. Ist ein Term mit dem **Auge verdeckt**, stehen die Werte trotzdem da –
  das ist ja der Sinn der Rätselaufgabe.
  **Maschine:** oben der x-Wert, der durch einen Trichter in die Maschine (Zahnräder, darin die
  Funktionsvorschrift) fällt, darunter der **Rechenweg mit eingesetztem x** (`f₁(−1,5) = 2·(−1,5)² + (−3)·(−1,5) + 1`;
  negative Werte werden nur geklammert, wo es nötig ist) und unten der ausgeworfene y-Wert.
  Neben dem x steht ein **Schieberegler**, mit dem sich x durchfahren lässt – die Maschine rechnet
  dabei mit, und mit „→ Graph“ lassen sich einzelne Punkte festhalten. Er deckt den gerade
  **sichtbaren x-Bereich** des Reiters Graph ab (und einen Wert, der daneben liegt). Die x-Pille
  bleibt dabei **mittig über der Maschine** stehen, der Regler sitzt rechts daneben.
  **lim (Grenzwerte):** Dieser Reiter steht wie „Transformationen" **für sich** – eigener Term, eigene
  Zeichenfläche und eigene Parameter; die **Beispiele** sind nach
  Art gegliedert (ganzrational, gebrochen-rational, e-Funktion, Logarithmus und Wurzel, Sinus und Kosinus).
  Zwei davon sind für den Unterricht besonders ergiebig: `(2x²−4x−6)/(x²−4)` hat **zwei Polstellen**
  (±2) mit jeweils wechselndem Vorzeichen und die waagrechte Asymptote `y = 2` – an ihm lässt sich
  das Ablesen der Vorzeichen viermal üben. `(x²−3x+2)·e^x` zeigt, dass die **e-Funktion jede Potenz
  schlägt**: für `x → −∞` steht `+∞` über dem Polynom und `0` über `e^x`, und das Ergebnis ist 0
  (waagrechte Asymptote `y = 0`); für `x → +∞` wächst es über alle Grenzen.
  **Ablauf:** Term eintippen oder ein Beispiel wählen – dann stehen **Term und Graph groß** da (der Term als
  echter Bruch über der Zeichenfläche), und rechts erscheinen die **Ränder des Definitionsbereichs** zum
  **Exakte Stellen statt gerundeter Dezimalzahlen:** Definitionslücken, Ränder und Nullstellen stehen,
  wo es geht, exakt da – `x² − 2` im Nenner ergibt `x = −√2; √2` (nicht „1,4142“), `2x² − 1` ergibt
  `±√2/2`, `x² + 2x − 1` zerfällt in `(x + 1 + √2)(x + 1 − √2)`, `3x − 1` ergibt `1/3`, und bei
  `tan(x)` stehen die Stellen bei `±π/2; ±3π/2`. Gerechnet wird weiter mit Dezimalzahlen voller
  Rechengenauigkeit; nur für die Anzeige wird zurückübersetzt (gesucht wird die ganzzahlige Gleichung
  `a·x² + b·x + c = 0` mit den kleinsten Zahlen, die die Stelle erfüllt). Was sich so nicht fassen
  lässt, bleibt eine gerundete Dezimalzahl, und kurze Dezimalzahlen wie `2,5` bleiben, wie sie sind.
  Früher wurde die Stelle auf acht Nachkommastellen gerundet weitergerechnet – dann ging die
  Faktorisierung nicht mehr auf und aus der Polstelle bei `√2` wurde eine vermeintlich hebbare Lücke.
  Untersuchen: ±∞ und jede Definitionslücke **einzeln von links und von rechts** (`x → 2⁻` und `x → 2⁺`,
  auch bei einer hebbaren Lücke – dass beide Seiten denselben Wert ergeben, ist ja der Grund dafür),
  jeweils in **lim-Schreibweise** (`lim` mit `x → 2⁻` darunter)
  mit einem **„?"** statt des Ergebnisses. **Tippt man einen Rand an**, erscheint in diesem Feld der
  Grenzwert mit der **Begründung am Term** und den **eingesetzten Werten** als Beleg; gleichzeitig wird
  im großen Term hervorgehoben, worauf es ankommt (die **größte Potenz** kräftig, alles Übrige blass; an
  einer Lücke der **Faktor, der 0 wird**) und im Graphen die passende Stelle markiert.
  **Vorzeichen-Marker an Polstellen:** Dort, wo nur das Vorzeichen über „+∞ oder −∞" entscheidet, werden
  Zähler und Nenner als **Produkt von Faktoren** geschrieben und jeder Faktor wie mit einem Marker
  eingefärbt: **grün**, wenn er neben der Stelle positiv ist, **rot**, wenn er negativ ist. Bei
  `(x−5)/((x−2)(x+3))` und `x → 2⁻` sind also `(x−5)` und `(x−2)` rot und `(x+3)` grün – daraus ergibt
  sich insgesamt **+**, und weil der Nenner gegen 0 geht, `f(x) → +∞`. Von rechts wechselt nur `(x−2)`
  die Farbe, und damit kippt das Gesamtvorzeichen. Mehrfache Faktoren stehen als Potenz (`(x−1)²`, auf
  beiden Seiten grün), der Faktor, der 0 wird, bleibt zusätzlich **fett**. Die Begründung daneben nennt
  dieselben Vorzeichen noch einmal in Worten.
  Diese zerlegte Form steht hinter dem Knopf **„Faktor"** und ist **voreingestellt aus**: Zuerst
  sieht man nur den eingegebenen Bruch, und erst auf Wunsch kommt `= (x + 1) · (x − 1) ⁄ (x − 2)`
  dazu. Die Begründung wechselt mit: ohne Faktoren spricht sie von Zähler und Nenner, mit Faktoren
  nennt sie jeden einzelnen. Der Knopf ist **grau**, wo das Zerlegen nichts bringt – wenn der Term
  schon als Produkt eingegeben wurde, wenn es keine Definitionslücke gibt oder wenn der Term gar
  kein Bruch ist. Die Wahl wird **mit dem Projekt gespeichert**.
  **Auch der Term, wie er eingegeben wurde**, bekommt diese Marken – er steht ja links neben der
  zerlegten Form (`f(x) = … = …`). Zähler und Nenner werden dort als Ganzes eingefärbt und bekommen
  ihren Wert darüber bzw. darunter; der Nenner steht an einer Lücke als **`+0`** oder **`−0`**, je
  nachdem, von welcher Seite man kommt. Bei `(x²−1)/(x−2)` und `x → 2⁻` also `3` über `x² − 1` (grün)
  und `−0` unter `x − 2` (rot), von rechts `+0` (grün) – man sieht den Grund für `−∞` bzw. `+∞` schon
  am unfaktorisierten Term, noch bevor man zerlegt. Das gilt auch bei einer **hebbaren Lücke**, wo
  beide 0 werden, und bei einem Nenner wie `2 − x`, der von links `+0` ist. Nur wenn der Term kein
  Bruch ist (z. B. `1/(x−1) + 1/(x+1)`), bleibt er ohne Marken – dort gibt es keinen Zähler und
  Nenner zum Einfärben, und die zerlegte Form daneben zeigt es.
  **Werte über und unter den Teiltermen:** Über jedem Teil des Zählers und unter jedem Teil des Nenners
  steht, welchen Wert er an der untersuchten Stelle annimmt – bei `(x−5)/((x−2)(x+3))` und `x → 2⁻`
  also `−3` über dem Zähler sowie `5` und `−0` unter den beiden Nennerfaktoren (von rechts `+0`).
  Für `x → ±∞` stehen dort `+∞` bzw. `−∞` über Zähler und Nenner. Auch Terme, die kein Bruch sind,
  werden dazu in ihre Faktoren zerlegt: `x·e^(−x)` zeigt für `x → +∞` über `x` ein `+∞` und über
  `e^(−x)` eine `0`, für `x → −∞` ein rotes `−∞` und ein grünes `+∞`; `sin(x)/x` zeigt bei 0
  die Form `0/0`. **Auch Summen und Differenzen** werden so zerlegt: `x² − e^x` zeigt für
  `x → +∞` über beiden Teilen ein `+∞`, fett über `e^x` – die e-Funktion wächst schneller und
  gibt den Ausschlag; für `x → −∞` steht über `e^x` eine `0`, und fett ist `x²`. Bestimmend ist
  dabei der Summand, der betragsmäßig weit (mindestens zehnfach) vor den übrigen liegt – heben sich
  zwei auf wie bei `√(x²+x) − x`, ist nichts fett. **Fett steht, was das Ergebnis bestimmt** – bei `x·e^(−x)` für
  `x → +∞` also die `0`, bei einem Bruch der Teil mit dem höheren Grad. Gehen beide Teile in dieselbe
  Richtung (`∞/∞`, `−∞ · ∞`), ist nichts fett – dann entscheidet nur das Vorzeichen bzw.
  der Vergleich der Potenzen. Nochmaliges Antippen
  schließt das Feld wieder – so lässt sich ein Rand nach dem anderen besprechen.
  - **Teilen mit Hintergrundbild**: Das Foto hinter den Messdaten wurde früher beim Teilen
    **weggelassen**. Jetzt geht es verkleinert mit (gemessen: 162 KB → 19 KB), und **▣ QR** dampft
    es für einen QR-Code ein, wenn es die Vorlage hergibt.
  - **Gebrochen-rationale und ganzrationale Terme** werden dafür ausmultipliziert in die Form Zähler/Nenner
    gebracht und **am Term** entschieden: Gradvergleich für x → ±∞ (Nenner größer → 0; gleich → Quotient der
    größten Koeffizienten; Zähler größer → ±∞ mit Vorzeichen), an den Nullstellen des Nenners **Polstelle
    oder hebbare Lücke** (Kürzen von (x − x₀)), samt Vorzeichenbetrachtung links und rechts.
  - **Faktorisiert, wo es nötig ist:** Die Umformungen stehen **neben dem Originalterm, mit „=" verbunden** –
    an einer Definitionslücke der Nenner als Produkt mit dem Faktor, der 0 wird, hervorgehoben, bei einer
    **hebbaren Lücke** zusätzlich gekürzt:
    `f(x) = (x² − 1)/(x − 1) = (x − 1)·(x + 1) / (x − 1) = x + 1 für x ≠ 1`.
    Steht links schon dasselbe wie rechts, wird es nur einmal geschrieben. **Auch der eingegebene Term
    steht als Bruch** da (nicht in einer Zeile mit Schrägstrich); wird die Kette zu breit, setzt sie sich
    automatisch kleiner, bis sie ganz hineinpasst.
  - **Zusammengesetzte Terme werden zerlegt:** Bei einem Produkt oder Quotienten steht das Verhalten der
    einzelnen Teile dabei – z. B. bei `x·e^(−x)` für x → +∞: „Die einzelnen Teile: x → +∞, e^(−x) → 0",
    bei `x·ln(x)` für x → 0⁺: „x → 0, ln(x) → −∞", bei `sin(x)/x`: „sin(x) bleibt zwischen −1 und 1,
    im Nenner x → +∞". Dazu kommt jeweils, welcher Teil gewinnt.
  - **Parameter** dürfen im Term stehen – a, b, c oder beliebige andere Buchstaben (außer x, y, e);
    gerechnet wird mit den **eingestellten Reglerwerten** (sie stehen in der Kopfzeile, die auch die
    Namen nennt). Die Regler erscheinen **nur für die Buchstaben, die im Term stehen** (höchstens drei),
    und verschwinden wieder, wenn man sie aus dem Term nimmt. Der Reiter lim hat dabei **eigene
    Werte**: zieht man dort an a, bleibt a in den vorderen drei Reitern, wie es war – und umgekehrt. Zieht man den Regler, ändern sich Grenzwerte, Lücken und Begründungen
    sofort mit – bei `a/(x−2)` kippen mit dem Vorzeichen von a auch die beiden Seiten der Polstelle.
    Eine **symbolische Fallunterscheidung** (a > 0 / a < 0) macht der Reiter nicht.
    Im Reiter lim stehen die drei Regler **nebeneinander in einer Zeile** und teilen sich die
    ganze Breite: je breiter das Fenster, desto länger die Regler (bei iPad-Breite gut 9 cm je
    Regler, in einem halbbreiten Fenster rund 5 cm). Erst **unter 560 px** bekommt wieder
    **jeder seine eigene Zeile** – entweder alle drei nebeneinander oder alle drei untereinander,
    nichts dazwischen. In den anderen Reitern bleibt es wie bisher bei drei Zeilen.
  - Bei **e-Funktion, Logarithmus, Wurzel und Sinus** steht die passende Begründung dabei („die e-Funktion
    wächst schneller als jede Potenz", „der ln wächst langsamer, aber unbeschränkt", „Sinus schwankt immer
    wieder zwischen −1 und 1"); der Wert selbst wird durch Einsetzen bestimmt – das sieht man den Karten an.
  - **Asymptoten** blendet ein Knopf ein: **waagrechte** (y = …), **senkrechte** (x = …) und – über
    Polynomdivision – auch die **schiefe Asymptote** (z. B. y = x bei (x²+1)/x), jeweils **mit Gleichung**.
  - **Knopf „|x| groß"**: Zeigt, wie sich der Term für große Beträge von x verhält – da zählen
    nur die **größten Potenzen** von Zähler und Nenner. Der gekürzte Vergleichsterm hängt sich
    mit einem **≈** gleich **an den Term an**, und im Term selbst stehen die **kleineren Potenzen
    blass** – genauso wie beim angetippten Rand x → ±∞ (ist ein Rand gewählt, gilt dessen eigene
    Hervorhebung) (`f(x) = (2x² + 3x − 7)/(x + 2) ≈ 2x`, der Anhang in
    Petrol), darunter steht nur noch der Satz „für große |x| zählen nur die größten Potenzen:
    2x²/x" – steht dort dasselbe wie oben (`x³`, `1/x²`), bleibt der Satz allein stehen.
    Der Graph **zoomt weit hinaus** (bis die
    Definitionslücken dicht beieinander liegen) und zeichnet den Vergleichsterm **gestrichelt in
    Petrol** dazu, beschriftet mit „y ≈ 2x". Weit draußen liegen beide Kurven aufeinander, in der
    Nähe der Lücke laufen sie sichtbar auseinander – genau das ist der Punkt.
    **Das ist nicht die Asymptote:** Bei `(2x²+3x−7)/(x+2)` ist der Vergleichsterm `2x`, die schiefe
    Asymptote dagegen `y = 2x − 1`. Der Unterschied bleibt beschränkt, fällt neben Werten in der
    Größenordnung von 2x aber nicht mehr ins Gewicht; deshalb steht dort ein **≈** und eine eigene
    Farbe, nicht das Lila der Asymptoten. Sind beide Knopfe an, sieht man beide Geraden samt
    ihren Gleichungen nebeneinander. Der Knopf ist **ausgegraut**, solange sich der Vergleichsterm
    nicht am Term ablesen lässt – er arbeitet nur bei **ganz- und gebrochen-rationalen** Termen
    (bei `sin(x)/x`, `ln(x)` oder `x²−e^x` bleibt er aus). Die Auswahlliste **„Beispiele"** daneben
    ist wie die Knöpfe gestaltet und schmal gehalten; die langen Terme stehen in der aufgeklappten Liste.
  - **Knopf „1/f"**: Blendet die **Kehrwertfunktion** ein – **Term und Graph**. Unter dem großen
    Term steht dafür eine eigene Zeile in Rosa: `1/f(x) = …`, bei einem Bruch mit **vertauschtem
    Zähler und Nenner** (aus `(x²+1)/(x²−4)` wird `(x²−4)/(x²+1)`, aus `1/x` schlicht `x`), sonst
    mit der **1 über dem Term** (`1/sin(x)`). Dahinter der Merksatz: **Nullstellen von f werden zu
    Polstellen, Polstellen zu Nullstellen.** Betrachtet wird dabei – wie immer – der **maximale
    Definitionsbereich des neuen Terms**, und der ist ein anderer als bei f: aus `1/(x−2)` wird
    `x − 2`, und das ist bei x = 2 schlicht 0. Der Graph von 1/f liegt **rosa unter dem Graphen von
    f** und ist mit „y = 1/f(x)" beschriftet. Für den zusätzlichen Knopf ist das **Eingabefeld
    etwas kürzer** geworden, damit die Leiste in einer Zeile bleibt.
    **Farben:** **senkrechte** Asymptoten **orange**, **waagrechte und schiefe** **lila**.
    Der Grenzwert selbst steht in der Farbe seines Vorzeichens: **+∞ grün**, **−∞ rot**, ebenso
    endliche Werte (**−1 rot**, **2 grün**); die **0** ist vorzeichenlos und bleibt **dunkelgrau** –
    wie die Vorzeichen-Marker am Term; der Pfeil am Graphen hat dieselbe Farbe.
  - **Die Ansicht passt sich dem angetippten Rand an:** Bei **x → ±∞** zoomt der Graph in x weit hinaus
    (bis x = 100 bzw. −100), der y-Ausschnitt bleibt – so sieht man, wie die Kurve abflacht, sich einer
    Asymptote nähert oder oben bzw. unten aus dem Bild läuft. Bei einer **Definitionslücke** rückt der
    Ausschnitt nah an die Stelle heran (x₀ ± 7). Schließt man die Karte wieder, steht die Standardansicht.
    Mit **zwei Fingern** wird wie im Reiter Graph gezoomt: **waagrecht** nebeneinander nur die x-Achse,
    **senkrecht** übereinander nur die y-Achse, **schräg** beides (am Rechner Mausrad, mit Umschalt nur x,
    mit Alt nur y).
  - **Exponenten stehen hoch:** Der angezeigte Term schreibt `x·e^(−x)` als x·e<sup>−x</sup>, ebenso bei
    allen anderen Termen mit Potenzen.
  - Die **gewählte Karte** ist im Graphen hervorgehoben: der Streifen auf der richtigen Seite, Punkte, die
    sich der Stelle nähern, und ein Pfeil in die Richtung des Grenzwerts. Hebbare Lücken erscheinen als
    **offener Kreis**. Nachgerechnet wurden unter anderem 1/(x−2), (x²−1)/(x−1), (3x²−12)/(x²−4x+4),
    e^x/x, x·e^(−x), ln(x), √(x−1), √(4−x²), sin(x)/x, tan(x) und 1/sin(x).
  **Umkehrfunktion** (in der Reiterleiste kurz **f⁻¹**, zwischen lim und Modellieren)**:** Der vierte
  eigenständige Reiter, wie lim mit **eigenem Term und eigenen Reglern** für a, b und c. Links der Graph, rechts die Bereiche, in denen f **streng monoton** und
  damit umkehrbar ist. **Ansicht** stellt für x und y **denselben Maßstab** her – nur dann sieht die
  Spiegelung an y = x im Bild auch wie eine Spiegelung aus. Gezoomt wird trotzdem **frei in x und y**
  (zwei Finger waagrecht nur x, senkrecht nur y, schräg beides; am Rechner Mausrad, mit Umschalt nur
  x, mit Alt nur y); sind die Maßstäbe verschieden, steht ein **Hinweis** unten im Bild.
  - **Knopf „M"** blendet die **Monotoniebereiche** als farbige Bänder ein: **steigend grün (↗)**,
    **fallend orange (↘)**. Gesucht werden sie **numerisch** zwischen **−20 und 20** (Raster mit 6000
    Schritten): getrennt wird an **Definitionslücken**, **Polstellen** und **Extremstellen**, die
    danach genauer eingekreist werden. Am Rand des untersuchten Bereichs wird **weiter draußen
    nachgesehen** (x = ±50 bis ±10⁶) und aus den Werten der **Grenzwert hochgerechnet**: läuft f
    gegen eine Zahl, steht sie da; wächst es über alle Grenzen, steht **±∞**; nur wenn sich das
    nicht entscheiden lässt (Sinus schwankt einfach weiter), bleibt es bei **„…"**.
    Eine **konstante** Funktion liefert gar keinen Bereich – sie lässt sich nicht umkehren, und das
    steht dann auch da.
  - **Gibt es nur einen Bereich**, ist er gleich gewählt – bei `2·e^x+1` oder `ln(x)` gibt es ja
    nichts auszusuchen. **Einen Bereich antippen** (im Band oder in der Liste rechts) wählt ihn aus: f wird dort **kräftig**
    gezeichnet, außerhalb blass. Dazu stehen **D** und **W** als Intervalle da, mit **offenen Grenzen**
    (`]0; 4]`) an Polstellen und dort, wo f am Rand keinen Wert mehr hat – `√(x−1)` ergibt
    **[1; +∞[**, `ln(x)` dagegen **]0; +∞[**. **∞ ist immer ausgenommen**, und `]−∞; +∞[` wird zu
    **ℝ** zusammengezogen: `2·e^x+1` hat **D = ℝ** und **W = ]1; +∞[**. ±∞ wird durch Herantasten
    von innen bestimmt (ln(x) für x → 0 ergibt −∞, nicht den Wert dicht daneben).
    **Zahlen stehen exakt da, wo es geht:** bei `sin(x)` heißt der mittlere Bereich **[−π/2; π/2]**,
    nicht [−1,5708; 1,5708]; ebenso erscheinen Brüche und Quadratwurzeln (√2/2) – dieselbe
    Schreibweise wie im Reiter lim. Dafür werden die Extremstellen nicht nur eingekreist, sondern
    anschließend über die **Nullstelle der Steigung** halbiert; die ternäre Suche allein kommt nur
    auf etwa 1e−8 heran, und damit wäre π/2 nicht als π/2 zu erkennen.
  - **Knopf „f⁻¹"** zeichnet die **Umkehrfunktion** zu diesem Bereich in **Violett**. Gezeichnet wird
    nicht gerechnet: zu jedem x wird der Punkt **(f(x) | x)** gesetzt – das Spiegelbild an **y = x**,
    die als gestrichelte Gerade mit im Bild steht. Jede Strecke wird dabei **am Bildrand
    abgeschnitten**: bei e^x liegt das Spiegelbild sonst bei Koordinaten um 10¹⁰, und **Safari
    zeichnet einen Pfad mit solchen Punkten gar nicht mehr** – auf dem iPad fehlte dann die
    ganze Kurve, während am Rechner alles zu sehen war.
  - **Liegt der angetippte Bereich nicht im Bild** (bei sin(x) etwa der Ast ganz links), zieht die
    Ansicht nach. Sie enthält immer **beides**: den Bereich auf der x-Achse und die Werte von f –
    denn dort liegt die Umkehrfunktion, die Achsen tauschen ja. Steigt f sehr steil, bekommt jede
    Seite nur ihren Anteil, damit der Ausschnitt nicht ins Uferlose wächst.
  - **Knopf „Punkt"** setzt einen **Punkt P auf den Graphen von f** und sein **Spiegelbild P′**, beide
    mit Koordinaten beschriftet und durch eine gestrichelte Strecke verbunden. Der Punkt lässt sich
    **mit dem Finger am Graphen entlangziehen** (auf zwei Stellen gerundet); daneben bleibt Schieben
    und Zoomen wie gewohnt.
  - **Der Term der Umkehrfunktion** steht rechts, **wenn er sich angeben lässt**: über die
    **Scheitelform** bei quadratischen Termen (`x²−4x+3` auf [2; …[ ergibt 2 + √(x+1)), über die
    Formel für `(ax+b)/(cx+d)`, und sonst durch **Rückwärtsgehen der Rechenkette**, solange x nur
    **einmal** vorkommt (√, Potenzen, e-Funktion, ln, Sinus/Kosinus/Tangens). Der Zweig richtet sich
    nach dem gewählten Bereich: auf `]…; 0]` steht −√x, auf `[0; …[` steht √x.
    **Jeder Vorschlag wird geprüft:** nur wenn f⁻¹(f(x)) = x an 24 Stellen des Bereichs stimmt, wird
    er gezeigt. Sonst steht dort ehrlich, dass der Term sich nicht auflösen lässt – der **Graph**
    entsteht trotzdem, denn gespiegelt wird immer (bei `x·e^x` etwa, oder bei einem Sinus-Ast
    außerhalb von [−π/2; π/2]).
  - **„Rechenweg zeigen"** im Term-Kasten klappt die **Rechnung Schritt für Schritt** auf – wie im
    Heft, mit dem Rechenschritt am Rand: `y = 2·e^x + 1`, `x = 2·e^y + 1` (x und y vertauschen),
    `x − 1 = 2·e^y` (| − 1), `(x − 1)/2 = e^y` (| : 2), `y = ln((x−1)/2)` (| ln anwenden). Bei
    quadratischen Termen läuft es über die **Scheitelform**, beim Bruch `(ax+b)/(cx+d)` über
    Ausmultiplizieren, Sortieren und Ausklammern. Wo eine **Wurzel zwei Vorzeichen** hat, steht das
    da – und dazu, welches im gewählten Bereich gilt.
  - **Knopf „D/W"** zeigt **Definitions- und Wertemenge** als Kasten: links die von f, rechts die
    von f⁻¹, dazwischen **gekreuzte Pfeile** – beim Umkehren tauschen die beiden die Rollen.
    Gibt es Asymptoten, steht darunter, dass auch sie die Richtung tauschen (aus x = 1 wird y = 1).
  - **Knopf „Asymptoten"** zeichnet sie ein: die von **f gestrichelt blau**, die **vertauschten von
    f⁻¹ violett**. Der Knopf ist **ausgegraut**, solange es im gewählten Bereich keine gibt.
    Senkrechte findet er dort, wo f am Rand über alle Grenzen wächst, waagrechte durch Nachsehen
    weit draußen (x = ±50 bis ±3200).
  - **Knopf „Tabelle"** blendet unter dem Graphen eine **Wertetabelle** zum sichtbaren Teil des
    Bereichs ein; die **unteren beiden Zeilen** sind **dieselbe Tabelle andersherum gelesen**: aus
    (x | f(x)) wird (f(x) | x) – die Wertetabelle der Umkehrfunktion. Alle vier Zeilen stehen in
    **einer** Tabelle, damit die Spalten genau untereinander stehen und **gemeinsam** zur Seite
    geschoben werden.
  - Geprüft wurden x², x³, x²−4x+3, x⁴−2x², 2x+3, 1/x, (2x+1)/(x−3), e^x, ln(x), √(x−1), √(4−x²),
    |x|, sin(x), tan(x) und die konstante Funktion.

  **Transformationen:** Dieser Reiter steht **für sich** – er hat seine **eigene Funktion** und
  seine eigene Zeichenfläche, die Funktionen der drei anderen Reiter bleiben unberührt. Das zeigt auch
  die Reiterleiste: **Graph, Tabelle und Maschine** sitzen als **eine Gruppe** in einem gemeinsamen
  Rahmen (sie teilen sich dieselben Funktionen), **Transformationen** und **lim** stehen mit Abstand daneben.
  In der Eingabezeile stehen **zwei Funktionen nebeneinander**: **f(x) =** und **f₂(x) =**.
  Ein Tipp auf die Beschriftung (oder in das Feld) macht eine davon **aktiv** – sie ist blau
  hervorgehoben, und die **vier Regler gehören ab dann ihr**. Die andere behält ihre eigenen Werte,
  wird aber weiter **mitgezeichnet** (etwas blasser), sodass sich zwei Funktionen **unabhängig
  voneinander** transformieren und vergleichen lassen. Wortbeschreibung und Term in der Spalte
  zeigen die aktive Funktion an – über den Reglern steht „Parameter · f" bzw. „Parameter · f₂",
  darunter ebenso „Wortbeschreibung · f₂" und „Term · f₂" (**g₂(x) = …**); solange die zweite Zeile leer ist,
  bleibt alles wie bei einer Funktion.
  Hier steht eine **Ausgangsfunktion f** – entweder aus der Liste
  (Parabel, kubisch, Wurzel, Hyperbel, Sinus, Kosinus, e-Funktion, 2ˣ, Logarithmus sowie je eine
  unsymmetrische Funktion vom **Grad 3** und vom **Grad 4**), als **eigener Term** oder
  **„Freihand – selbst zeichnen"**: Dann zieht man mit dem Finger eine **eigene Kurve** in die
  Zeichenfläche, und **diese Skizze** wird gestreckt, gespiegelt und verschoben. Im Term steht dann
  nur noch **f** (z. B. **g(x) = −1,5·f(x + 2)**) – es gibt ja keine Formel dazu. **„✎ neu zeichnen"**
  startet eine neue Skizze, ein getippter Term löst sie wieder ab; die Skizze wird mit dem Projekt
  gespeichert und beim Teilen mitgegeben. Vier Schieberegler bauen daraus
  **g(x) = a · f(b · (x + c)) + d** (a und b von −4 bis 4, c und d von −5 bis 5):
  - **„Zwischenschritte"** zeigt die Schritte als gestrichelte Graphen in der Reihenfolge
    **a → b → c → d**, also **erst strecken, dann verschieben**: **a** (senkrechtes Strecken/Stauchen,
    **grün**), **b** (waagrechtes Strecken/Stauchen, **blau**), **c** (waagrechte Verschiebung, **rot**),
    zuletzt **d** (senkrechte Verschiebung, **violett**) – das Ergebnis **g** ist dick in der Farbe des
    **letzten wirksamen Parameters**, die Ausgangsfunktion **f** dünn in Grau. Jeder Regler hat links einen
    **farbigen Punkt**: ein Tippen darauf öffnet den **Farbwähler** (dieselbe Palette wie bei den
    Funktionsfarben, dazu ein freier Farbton und „↺“ für die Standardfarbe), sodass sich die Farbe
    **jedes Parameters** einzeln einstellen lässt; die Farben gelten für Graph, Beschriftung und Term
    und werden beim Kopieren, auf der Tafel und beim Teilen mit übernommen.
    In dieser Reihenfolge ist **jeder Schritt eine Streckung an einer Achse oder eine Verschiebung**;
    würde man zuerst verschieben und dann strecken, müsste man an der **verschobenen** Achse strecken.
  - **Rechts neben dem Graphen steht eine eigene Spalte** mit allem, was nicht der Graph ist:
    oben die **vier Schieberegler** für a, b, c, d (immer **untereinander**, egal wie breit das
    Werkzeug steht), darunter die **Wortbeschreibung** und der
    **Term** (auf dem iPad passt das zusammen genau neben das Graphenfenster). Häkchen oben
    steuern, was davon zu sehen ist:
    **„Graph"** blendet die Zeichenfläche selbst ein und aus (ausgeblendet füllt die Spalte die
    ganze Breite – gut, wenn die Klasse den Graphen erst **vorhersagen** soll);
    **„Zwischenschritte"** zeichnet wie bisher die gestrichelten Zwischengraphen;
    **„Terme"** zeigt in der Spalte **beide Termformen** – die Kurzform
    **g(x) = a·f(b·(x + c)) + d** und den ausgeschriebenen Term – groß in einem Kasten, mit
    **jedem Parameter in seiner Farbe** (a grün, b blau, c rot, d violett) und dem „g" in der Farbe
    des Ergebnisgraphen;
    **„Wortbeschreibung"** stellt die Schritte als **Liste** darunter, eine Zeile je Parameter in
    seiner Farbe (z. B. „b = 3: waagrecht gestaucht (Faktor 0,333)"), darunter die Erinnerung
    „der Reihe nach: erst strecken, dann verschieben".
    Ist nichts davon angehakt, verschwindet die Spalte und der Graph bekommt die ganze Breite;
    auf schmalen Geräten rückt sie unter den Graphen.
  - **„Hintergrundmuster"** legt ein **mitgezogenes Gitter** ins Bild: Es ist das Einheitsgitter
    der Ausgangsfunktion, auf das **dieselbe Abbildung** angewandt wird wie auf den Graphen
    ((u | v) → (u : b − c | a·v + d)). Seine Linien stehen also im Abstand **1 : b** bzw. **a**,
    sein Nullpunkt liegt bei **(−c | d)**, und das **Bild des Einheitsquadrats** ist leicht getönt.
    Das **Koordinatensystem bleibt, wo es ist** – man sieht nebeneinander, dass der Graph im
    mitgezogenen Gitter **genauso aussieht wie f** im normalen: gestreckt, gestaucht, gespiegelt
    oder verschoben wurde nicht die Funktion, sondern das Gitter.
  - **„Parameter"** versteckt die **Schieberegler** und in der Wortbeschreibung die **ausdrückliche
    Angabe** „c = 2". **Im Satz bleiben die Zahlen stehen** („c: um 2 nach links verschoben",
    „a: senkrecht gestreckt (Faktor 2)") – genau daraus sollen **a, b, c, d bestimmt** werden
    (dass „um 2 nach links" eben c = +2 heißt). Ein Haken zurück deckt die Werte wieder auf.
    (Soll auch der Term nichts verraten, nimmt man „Terme" dazu weg.)
  - Der ausgeschriebene Term: Aus f(x) = x² und a = 2, b = 3, c = 1, d = −4
    wird **g(x) = 2·(3·(x + 1))² − 4** – der eingegebene Term wird dabei wirklich eingesetzt, auch bei
    sin, Wurzel oder einem eigenen Polynom, und nur dort geklammert, wo es nötig ist.
  - **„Reihenfolge"** ist ein **Knopf** neben „Ansicht" (kein Häkchen – es wird ja nichts ein- oder
    ausgeblendet, sondern etwas vorgeführt). Er öffnet unter der Knopfzeile eine eigene Zeile mit
    dem Umschalter **innen / außen** und den **beiden Ablaufreglern** gleich daneben.
    Die greifen die klassische Stolperstelle auf – als **Ablauf zum Mitfahren**:
    Zwei Regler führen dieselben zwei Schritte in **verschiedener Reihenfolge** vor. Beim oberen
    (**„erst strecken, dann verschieben"**) wird in der **ersten Hälfte** des Reglerwegs gestreckt
    und in der **zweiten Hälfte** verschoben, beim unteren (**„erst verschieben, dann strecken"**)
    genau andersherum; daneben steht mit, was gerade passiert („strecken 60 %", „verschieben 40 %",
    „fertig"). Zwei Kurven laufen dabei mit – die eine in der Farbe des Ergebnisses, die andere
    braun. **So sieht man, wo der Unterschied entsteht:** Am Ende liegen beide **nicht** aufeinander,
    **innen** verschiebt f(b·x + c) nur um c : b statt um c, **außen** verschiebt a·(f(…) + d) um
    a·d statt um d. Umgeschaltet wird zwischen **innen (b und c)** und **außen (a und d)**; Terme und
    Begründung stehen unten in der Spalte.
  Die Zeichenfläche lässt sich **ziehen und zoomen** (zwei Finger oder Mausrad), **„Ansicht"** stellt das
  Standardfenster wieder her, **„↺"** setzt a, b, c, d auf 1, 1, 0, 0 zurück. Der ganze Stand – Term,
  Regler und Schalter – wird mit dem Projekt gespeichert und vom **Teilen**-Knopf mitgegeben.
  **Modellieren:** Auch dieser Reiter steht **für sich** – eigene Daten, eigene Zeichenfläche, die
  Funktionen der anderen Reiter bleiben unberührt. Hier werden **Messdaten modelliert**: Die
  Punkte lassen sich **wahlweise in die Tabelle tippen** (Spalten *x* und *y*, „＋ Punkt" hängt eine
  Zeile an, „×" nimmt eine weg) **oder direkt ins Koordinatensystem setzen** – solange
  **„＋ Punkte setzen"** eingeschaltet ist, legt ein Tipp in die Fläche einen neuen Punkt an
  (ist der Knopf aus, verschiebt dasselbe Tippen und Ziehen die Ansicht; mit zwei Fingern geht
  beides immer). **Jeder Punkt bleibt beweglich:** Man zieht ihn mit dem Finger, die Werte rasten
  auf einem Zehntel des Achsenschritts ein, stehen sofort in der Tabelle, und das Modell rechnet
  sich **beim Ziehen** neu mit. Ein **zweiter Tipp** auf einen Punkt nimmt ihn weg.
  **Fünf Funktionstypen** stehen zur Wahl:
  - **ganzrational** – hier gibt es den Umschalter **exakt / genähert**:
    **exakt** legt den Graphen **genau durch alle Punkte**, der **Grad richtet sich nach der Zahl der
    Bedingungen** (zwei Punkte → Grad 1, drei Punkte → Grad 2 …; lässt sich die Aufgabe mit einem
    kleineren Grad lösen, wird der kleinere angegeben). **genähert** rechnet wie bei den anderen
    Typen eine **Ausgleichskurve** – dann wird der **Grad (1 bis 6) selbst gewählt**, und der Graph
    geht nicht mehr durch die Punkte, sondern möglichst nah an ihnen vorbei.
  - **exponentiell:** **y = a · bˣ**, auf Wunsch (**„mit + c"**) mit Verschiebung **y = a · bˣ + c**
    (für Abkühlungs- und Sättigungsvorgänge).
  - **trigonometrisch:** **y = a · sin(b · (x − c)) + d**.
  - **Normalverteilung:** die Glockenkurve **y = a · e^(−(x − μ)² / (2 · σ²))**, ebenfalls mit
    **„mit + c"**; unter dem Term stehen **μ** und **σ** als Zahlen.
  - **weitere:** Hier stehen in einer Auswahl **a · x · e^(−b · x)** und **a · x² · e^(−b · x)**
    (Anstieg mit Abklingen – Einschwingvorgänge, Medikamentenspiegel, Niederschlag nach einem
    Regenguss) sowie **„eigener Term"**: Dann erscheint ein Eingabefeld für einen **beliebigen Term
    mit x sowie a und b**, etwa `a*x^3*e^(-b*x)`, `a*e^(-b*x^2)`, `a*x/(1+b*x)` oder `sin(a*x)+b`.
    **a und b werden an die Daten angepasst** (kleinste Quadrate), unter dem Term stehen beide
    Zahlen. Steht **a** nur als Faktor davor, ergibt es sich unmittelbar und nur **b** wird
    abgesucht; sonst werden **a und b gemeinsam** gesucht – von mehreren Startwerten aus, damit
    etwa bei `sin(a*x)` nicht die erstbeste Nebenlösung gewonnen wird.
  Außer bei **exakt** wird **angenähert** (Methode der kleinsten Quadrate; Periode, Wachstumsrate
  bzw. μ und σ werden dabei mit abgesucht); unter dem Term steht die **mittlere Abweichung**, und
  das Häkchen **„Abweichungen"** zeichnet zu jedem Punkt den senkrechten Abstand zur Kurve.
  **„Ableitung" (nur bei ganzrational und exakt):** Dann kommt eine **dritte Spalte *y*′** in die Tabelle, und
  an jedem Punkt im Koordinatensystem sitzt ein **Steigungsregler** – ein kurzes Tangentenstück mit
  Griff, das sich **drehen** lässt. Eine gezogene (oder eingetippte) Steigung ist eine **zusätzliche
  Bedingung**, der Grad steigt entsprechend: zwei Punkte mit je einer Steigung → **Grad 3**. So
  lassen sich **Steckbrief- und Trassierungsaufgaben** aufbauen und gleich nachziehen. Solange eine
  Steigung offen ist, zeigt der Griff gestrichelt die Steigung des aktuellen Modells; ein **zweiter
  Tipp** auf den Griff gibt sie wieder frei (die Zelle wird leer).
  **Ausgabe sind Term und Graph:** Rechts (auf schmalen Geräten unter der Zeichenfläche neben der
  Tabelle) steht der **fertige Funktionsterm** groß in einem Kasten, darunter eine Zeile dazu
  („Grad 2 – der Graph geht genau durch alle 3 Punkte"). Ein **Farbkreis vor dem Term** wählt die
  **Farbe des Modellgraphen** (dieselbe Auswahl wie bei den Funktionsfarben, „↺" zurück zu Rot);
  Term und Kurve haben immer dieselbe Farbe. Das Häkchen **„Term"** **blendet den Term aus** – dann
  steht im Kasten „? ? ?“, während der Graph weiter zu sehen ist: *Welcher Term gehört zu dieser
  Kurve?* Die Zeile darunter (Grad, Näherung, mittlere Abweichung) bleibt stehen. **„Werte an den Punkten"** schreibt die
  Koordinaten an die Punkte, **„Graph"** blendet die Kurve weg (gut, wenn die Klasse den Verlauf
  erst **vorhersagen** soll), **„Ansicht"** stellt das Fenster auf die Daten ein – **x- und
  y-Richtung getrennt**, sodass auch Messreihen mit großen y-Werten (Bakterien, Temperaturen)
  vernünftig dastehen. Über **„Beispiel …"** liegen fertige Datensätze bereit (Gerade durch zwei
  Punkte, Wurfbahn, Trassierung mit Steigungen, Bakterien, Abkühlung, Messwerte als Glocke,
  Tageslänge, Medikamentenspiegel im Blut nach einer **Tablette** bzw. nach einer
  **Retardkapsel** („Medikament (Tablette)" und „Medikament (Retard)") – die beiden Datensätze zu **a · x · e^(−b · x)** und **a · x² · e^(−b · x)**:
  x in Stunden nach der Einnahme, y in Milligramm je Liter Blut). Daten, Typ und Schalter werden mit dem Projekt gespeichert und beim **Teilen**
  mitgegeben.
  **Import – Messwerte von woanders:** Über der Wertetabelle stehen drei gleich breite Knöpfe
  nebeneinander, die die Zeile ganz ausfüllen: **„Import"**, **„Linie"** und **„Bild"**. **„Import"** klappt ein Feld auf, in das man Werte **einfügen** kann
  (aus der Tabelle, aus einem Messprogramm, aus einer Mail) – **je Zeile ein Punkt**, getrennt durch
  **Tabulator, Semikolon oder Leerzeichen**, Zahlen deutsch (Komma) oder englisch (Punkt); eine
  **dritte Spalte** wird als Steigung *y*′ gelesen. **„Datei …"** liest stattdessen eine **CSV- oder
  Textdatei** ein. Eine **Kopfzeile** („t  s“) fällt von selbst weg, weil sich aus ihr keine Zahlen
  lesen lassen. **„übernehmen"** setzt die Werte als Daten ein und stellt die Ansicht darauf ein;
  mit dem Häkchen **„anfügen"** kommen sie **zu den vorhandenen Punkten dazu**.
  **Linie – eine Kurve zeichnen und modellieren lassen:** Ist **„Linie"** eingeschaltet (der Knopf
  ist dann **blau hinterlegt und blau umrandet**), zieht man
  mit dem Finger eine **Freihandlinie** in die Zeichenfläche (auch **über einem Foto**). Beim
  Loslassen werden daraus **24 gleichmäßig verteilte Punkte**, die wie getippte Punkte in der
  Tabelle stehen, beweglich bleiben und sofort modelliert werden. Beim Typ **ganzrational** wird
  dabei auf **„genähert"** umgestellt – ein Graph *exakt* durch zwei Dutzend Punkte würde nur noch
  wild schwingen. Eine neue Linie ersetzt die alten Punkte; **„Linie"** und **„＋ Punkte setzen"**
  schließen einander aus.
  **Bild – Funktionen in Fotos:** Der Knopf daneben legt
  ein **Foto** unter das Koordinatensystem (Brücke, Springbrunnen, Wurf …). Alles, was danach mit dem
  Bild zu tun hat, steht in einer eigenen Leiste **unter Zeichenfläche und Datenspalte** – sie ist so
  breit wie das ganze Fenster, damit alle Knöpfe in **eine Zeile** passen.
  Nach dem Laden ist **„Bild anpassen"** an: Das Bild lässt sich
  **schieben** und an seiner **Ecke größer oder kleiner ziehen**, bis Ursprung und Achsen dort liegen,
  wo sie hingehören (die Zeichenfläche selbst verschiebt und zoomt man weiter mit **zwei Fingern**).
  Ein Regler daneben stellt ein, **wie kräftig** das Bild zu sehen ist.
  **Gitter und Achsen stellen sich von selbst auf das Bild ein:** Die Tafel misst beim Laden die
  **Helligkeit des Fotos** – und zwar **feldweise**, nicht nur im Ganzen. Über hellen Stellen werden
  Gitter, Achsen und Achsenzahlen **dunkel** gezeichnet, über dunklen **weiß**; bei einem Foto mit
  hellem Himmel und dunklem Wasser wechselt die Farbe also **mitten im Bild** genau dort, wo der
  Untergrund wechselt. Der **Deckkraft-Regler zählt mit**: Je durchsichtiger das Bild gestellt ist,
  desto mehr weiße Seite scheint durch, desto heller wirkt es – ein dunkles Foto auf 30 % bekommt
  deshalb wieder dunkle Achsen. Außerhalb des Fotos bleibt alles wie gewohnt.
  **📏 Maßstab – echte Längen aus dem Foto:** Zwei Punkte verbinden, deren **wirklicher Abstand
  bekannt** ist (Pfeilerabstand, Türhöhe, ein Zollstock im Bild), oben die **Länge in Einheiten**
  eintragen und **„übernehmen"**. Dabei **verschiebt sich nichts**: Bild, Achsenkreuz und bereits
  gesetzte Punkte bleiben genau dort stehen, wo sie sind – es ändert sich nur die **Einteilung der
  Achsen**, und alle Zahlen werden mit umgerechnet (aus 3,2 werden dann z. B. 9,6 m). **x- und
  y-Achse bekommen denselben Maßstab**, bei einem Foto gehört das so. Die beiden Griffe liegen **im
  Bild**, wandern beim Schieben und Zoomen also mit; an der Strecke steht laufend, wie lang sie
  **gerade** ist. Danach greift man Punkte ab und modelliert **in echten Metern**.
  **⌖ Ursprung:** In die Fläche tippen (oder ziehen) – dorthin wandert der **Ursprung des
  Koordinatensystems**. Auch hier bleibt alles stehen, wo es ist: Bild und Punkte behalten ihren
  Platz, nur die Achsen ziehen um, und alle Werte werden umgerechnet. Zusammen mit **📏 Maßstab**
  ist das Bild damit in zwei Schritten eingemessen: erst den Nullpunkt setzen, dann die Längen.
  **✂ Zuschneiden:** Rahmen über den interessanten Teil ziehen (Ecken anfassen, in der Mitte
  verschieben), **„zuschneiden"** behält nur diesen Ausschnitt – alles andere verschwindet, und der
  Rest bleibt **genau dort liegen**, wo er im Koordinatensystem war (der Maßstab ändert sich also
  nicht). **„abbrechen"** lässt das Bild, wie es war.
  Solange **„Bild anpassen"** an ist, **nimmt das Bild die Punkte mit**: Schiebt oder streckt man es,
  bleibt jeder Punkt auf derselben Stelle des Fotos stehen und bekommt die passenden neuen Werte –
  er wurde ja am Bild abgelesen. So lässt sich das Koordinatensystem auch nachträglich noch
  zurechtrücken, ohne die Messpunkte neu setzen zu müssen.
  Ist **„Bild anpassen"** wieder aus, tippt man die **Punkte auf das Bild** und modelliert wie sonst.
  **„Bild weg"** entfernt es. Das Bild wird **ins Projekt mitgespeichert** (verkleinert auf höchstens
  1400 Pixel); beim **Teilen** per QR-Code bleibt es weg – der Code wäre sonst nicht mehr lesbar.
  **Term verdecken (👁 neben der Eingabe):** Der Term bleibt erhalten und wirkt weiter, ist aber **nirgends mehr
  zu sehen** – statt seiner steht „? ? ?“ (auch in der Maschine und in Bildern für die Tafel). So wird aus jeder
  Funktion eine Aufgabe: *Welche Funktion steckt dahinter?* Ein zweiter Tipp zeigt ihn wieder.
  **„x“ und „y“ (im Reiter Graph):** blenden einen **beweglichen Punkt auf der x- bzw. y-Achse** ein. Zu einem
  x-Wert zeigen gestrichelte Linien zu **jedem Graphen** und weiter zur y-Achse den zugehörigen y-Wert; zu einem
  y-Wert sucht das Werkzeug **alle sichtbaren x-Stellen** mit f(x) = y (auch Berührpunkte wie Scheitel) und zeigt
  sie an. Beide Punkte zieht man mit dem Finger die Achse entlang, der Wert rastet auf einem Zehntel des
  Achsenschritts ein. **⤴ Teilen** gibt den ganzen Zustand (Terme, Parameter, Tabelle, Maschinen, Reiter,
  verdeckte Terme) als Link und QR-Code an die Klasse.
  Funktionsterm eingeben (Parameter wie **a, b, c** oder **m, t** → Schieberegler),
  Malpunkte dürfen fehlen (`2x`, `ax^2+bx+c`, `3(x+1)`, `2sin(x)`, `(x+1)(x−1)`), `|x|` ist der Betrag;
  das Minuszeichen bindet **schwächer als die Potenz** (`-x^2` ist also −(x²), `2^-3` bleibt möglich),
  und ein Term mit Tippfehler wird **nicht** gezeichnet, statt eine falsche Kurve zu zeigen;
  der Graph wird gezeichnet; im Bedien-Modus mit **Fingergeste zoom-/verschiebbar**. Über **„＋ Funktion"**
  lassen sich **mehrere Funktionen gleichzeitig** anzeigen (je eigene Farbe, eigene Eingabezeile, mit „×"
  entfernbar); die **Parameter a/b/c wirken auf alle Funktionen gemeinsam**.
  **Farbe direkt an der Funktion:** Ein Tipp auf den **farbigen Punkt vor „f₁(x) ="** öffnet eine
  kleine Farbauswahl – zehn Farben plus ein Feld für eine **eigene Farbe**; die gewählte Farbe gilt
  sofort für Punkt, Beschriftung und **Graph** und wird mit dem Tafel-Projekt gespeichert.
  **Farbe und Linienstärke**
  im **Kontextmenü** wirken auf den **aktiven Graphen** (die farblich hervorgehobene Eingabezeile –
  im Bedien-Modus die Zeile antippen, um sie auszuwählen). **⌨ Formeln** blendet eine **Formel-Tastatur** ein (Ziffern, x, a/b/c, + − × ÷ ^ ², Klammern, sin/cos/tan, √, ln, eˣ, |x|, π – schreibt in das Feld, in dem der Cursor gerade steht – auch in den **eigenen Term** im Reiter Modellieren –, die iPad-Tastatur bleibt zu; „ABC“ wechselt zur normalen Tastatur). **A−/A+** (neben „Ansicht“) für die Schriftgröße – Achsenbeschriftung, Eingabezeilen und Parameterregler wachsen mit (auch im Kontextmenü, dort zusätzlich fett/kursiv); **🖼 Tafel / 📋 Kopieren**: Bild **des gerade
  geöffneten Reiters** – Graph mit Legende (Terme, Parameterwerte), die **Wertetabelle** oder die **Maschinen** –
  neben das Werkzeug legen bzw. in die Zwischenablage kopieren.
- **Vierfeldertafel** (Werkzeug): 2×2-Tabelle mit editierbaren Beschriftungen. **Alle neun Felder** (vier innere,
  Zeilen- und Spaltensummen, Gesamt) sind eintragbar – beliebige gegebene Werte eintragen und **„Berechnen“** tippen:
  fehlende Felder werden **blau** ergänzt. Eingaben als Zahl, Dezimalzahl (Punkt oder Komma), Bruch (`1/4`) oder
  Prozent (`30 %`); das Ergebnis erscheint im selben Stil. **Wahrscheinlichkeiten** (Prozent, Brüche oder nur Werte
  zwischen 0 und 1): die Gesamtsumme ist **fest 1 bzw. 100 %** (ein anderer Wert wird als Fehler gemeldet). **Absolute
  Zahlen** (Werte größer 1): Gesamt = Stichprobenumfang, frei; Mischen von Prozent und absoluten Zahlen wird gemeldet. **Widersprüche werden beim Berechnen gemeldet** und die beteiligten Felder **rot** markiert – sowohl
  wenn eine Summe nicht aufgeht („A∩B + A∩B̄ ≠ Σ A") als auch, wenn sich daraus etwas Unmögliches
  ergibt (eine **negative** Zahl oder bei Wahrscheinlichkeiten ein Wert **außerhalb von 0 bis 1**);
  das gilt **auch dann, wenn noch Felder offen sind** – „Σ A = 120" bei „Gesamt = 100" ist ein
  Widerspruch und keine bloß unvollständige Angabe. Fehlt dagegen wirklich nur etwas, heißt es wie
  bisher **„Nicht eindeutig"**.
  Ändert man eine Eingabe, verschwinden die berechneten Werte bis zum nächsten „Berechnen“; ein überschriebenes blaues
  Feld wird zur Vorgabe. **„🌳 Baumdiagramme“** blendet unter der Tafel die **beiden zugehörigen Bäume** ein
  (einmal zuerst A, einmal zuerst B) – mit den bedingten Wahrscheinlichkeiten an den Ästen (blau) und den
  Pfadwahrscheinlichkeiten rechts (violett); Prozent- und Bruch-Eingaben erscheinen auch im Baum so, Gegenereignisse
  mit Querstrich. Die Bäume aktualisieren sich bei jedem „Berechnen“ und wandern mit in „🖼 Tafel“/„📋 Kopieren“.
  **„◯ Venn-Diagramm“** zeigt dieselben vier Werte als zwei Kreise in der Grundmenge Ω (Schnittmenge in der Mitte,
  „weder noch“ unten rechts außerhalb).
  **„👆 Auswahl“** schaltet in den **Auswahl-Modus**: Eine Tabellenzelle (auch eine Summe), im Baum ein **Ast der
  ersten Stufe**, ein **Ereignisname der zweiten Stufe** oder ein **Pfadwert**, oder eine Teilmenge im Venn-Diagramm
  antippen – die zugehörigen Ereignisse werden in **allen sichtbaren Darstellungen orange hervorgehoben** (nochmal
  antippen = abwählen). Die **bedingten Wahrscheinlichkeiten an der zweiten Stufe** sind bewusst **nicht** wählbar
  und werden nie eingefärbt: Sie kommen weder in der Tafel noch im Venn-Diagramm vor. Solange der Modus an ist, sind
  die Felder gesperrt, damit nichts versehentlich überschrieben wird.
  „Berechnete leeren“ / „Alles leeren“. Ältere Tafeln (nur innere Felder) werden automatisch ergänzt. Die Schriftgröße aus dem Kontextmenü gilt für Ereignisse, **Gegenereignisse und das Σ-Zeichen** gleichermaßen. Oben rechts: **A−/A+** für die Schriftgröße (auch im Kontextmenü) und **🖼 Tafel / 📋 Kopieren**: Tabelle als Bild.
  - **Zwei Reiter und Beispiele (19.12.2026):** In der Kopfzeile steht links ein Umschalter
    **Vierfeldertafel / Häufigkeitsnetz**, daneben eine Liste mit fünf fertigen Aufgaben
    (Mammographie, Grippetest, Impfung und Krankenhaus, Dopingtest, Geübt und bestanden). Eine Aufgabe
    trägt nur das ein, was sie hergibt; den Rest rechnet das Werkzeug aus. Der Aufgabentext steht
    danach in der Kopfzeile. Beide Reiter zeigen **dieselben neun Zahlen** – die Eingabefelder wandern
    beim Umschalten in die andere Darstellung, es gibt also nichts doppelt und nichts zu übertragen.
  - **Häufigkeitsnetz** (nach Binder/Krauss, Regensburg): neun Felder im **3×3-Raster**, die Gesamtheit in
    der **Mitte**, die vier Randhäufigkeiten an den Seiten, die vier Schnittmengen in den Ecken. Die
    **16 Pfeile** tragen genau die **16 elementaren Wahrscheinlichkeiten**: vier Rand- (dicke Pfeile zu den
    Seiten), vier Schnitt- (gepunktet zu den Ecken) und acht bedingte (dünn von einer Randmenge zur Ecke).
    Keine Linie kreuzt eine andere, kein Begriff kommt doppelt vor – das ist der Vorzug gegenüber dem
    Doppelbaum, in dem die Gesamtheit zweimal steht. Jeder Anteil erscheint in Prozent, sobald er sich
    ausrechnen lässt, sonst grau als Zeichen (`P(B|A)`).
    Vier Knöpfe heben Teilstrukturen hervor, der Rest wird blass:
    **🌳 Baumdiagramm 1** (zuerst nach A/Ā verzweigt), **🌳 Baumdiagramm 2** (zuerst nach B/B̄),
    **⊞ Vierfeldertafel** (nur Rand- und Schnittanteile – bedingte stehen in keiner Vierfeldertafel) und
    **⊃ Obermengen**. Der letzte Knopf geht **Ecke für Ecke** durch: Jede Schnittmenge liegt in genau
    **drei** Obermengen – den beiden Teilgruppen und der Gesamtheit –, und genau diese drei und die drei
    Pfeile dorthin bleiben stehen. Nochmal tippen nimmt die nächste Ecke, nach der vierten ist es wieder
    aus; der Knopf zeigt dabei, welche Ecke gerade dran ist. Bei den anderen drei Knöpfen schaltet
    nochmal tippen die Hervorhebung aus.
  - **⊥ Unabhängig (19.12.2026):** Ein Umschalter in der **oberen Bedienzeile**, der in **beiden**
    Darstellungen gilt. Ist er an, rechnet das Werkzeug mit der Annahme, dass sich die beiden Ereignisse nicht
    beeinflussen – zu den sechs Summen kommt dann je Feld eine **Produktgleichung**
    (P(A∩B) = P(A)·P(B), mit absoluten Zahlen A∩B · Gesamt = ΣA · ΣB). Damit genügen
    **Gesamtzahl und je ein Randwert**, bei Wahrscheinlichkeiten sogar **P(A) und P(B) allein**;
    ohne die Annahme meldet dieselbe Eingabe „Nicht eindeutig“.
    **Reihenfolge der Rechnung:** erst alles, was aus den Angaben und den Summen folgt, dann erst die
    Unabhängigkeit – die Annahme füllt nur echte Lücken und überschreibt nie eine Angabe.
    Umgekehrt würde ein Widerspruch als Summenfehler erscheinen statt dort, wo er hingehört.
    Sind alle Felder gefüllt, ist der Knopf zugleich die **Probe auf Unabhängigkeit**: Passt es nicht,
    nennt die Meldung P(A∩B) und P(A)·P(B) im Vergleich (Mammographie: 0,008 gegen 0,00103).
    Im Netz sieht man die Annahme sofort – alle bedingten Anteile werden gleich den Randanteilen.
    Bei abzählbaren Dingen kommen dabei oft **krumme Zahlen** heraus; genau die wären nötig, damit
    die Ereignisse unabhängig sind.
  - **Baumdiagramme, lange Namen (19.12.2026):** Die Spalten der Bäume lagen auf festen Anteilen der
    Breite (0,34·W und 0,66·W). Sobald ein Ereignisname länger war als ein Buchstabe, deckte er den
    Pfadwert zu („nicht im Krankenhaus“ über „0,796“). Jetzt werden die Textbreiten **gemessen** und die
    Spalten daraus aufgebaut; die Äste bekommen, was übrig bleibt. Reicht die Breite nicht
    (lange Namen in einem schmalen Objekt), wird die Namensschrift gestaucht, bis alles nebeneinander
    Platz hat. Geprüft mit „nicht Schüler mit Fahrrad“ bei 600 px.
  - **Dezimalkomma (19.12.2026):** Ausgerechnete Werte erschienen mit **Punkt**, wenn in keiner Eingabe
    ein Komma stand – bei lauter ganzen Zahlen also immer („82.5“). Jetzt gibt es einen Punkt nur
    zurück, wenn der Nutzer selbst einen getippt hat; sonst steht da **82,5**. Komma, Bruch und
    Prozent bleiben unverändert. Mit der Unabhängigkeit fällt das ständig an, deshalb kam es jetzt auf.
  - **„Alles leeren“** setzt seit dem 19.12.2026 auch die **Ereignisnamen** wieder auf **A** und **B**
    zurück – in Tabelle, Netz, Bäumen und Venn-Diagramm – und blendet den Aufgabentext aus.
  - **Eine Kopfzeile (19.12.2026):** Reiter, Beispielliste, **⊥ Unabhängig**, **?** und die Knöpfe für Schrift, Bild und Teilen
    stehen in **einer** Zeile; die frühere Erklärzeile ist weg. Das **?** blendet stattdessen eine
    Kurzanleitung ein, die zur gerade gezeigten Darstellung passt (Vierfeldertafel oder Netz). Der Text
    einer geladenen Beispielaufgabe steht in einer eigenen Zeile darüber und kommt mit ins Tafelbild.
    Geprüft am Mammographie-Beispiel der Veröffentlichung: alle 16 Prozentwerte stimmen mit der
    dortigen Abbildung überein.
- **Baumdiagramm** (Werkzeug): Stufen und Verzweigungen einstellbar. Sind **Vierfeldertafel** und
  **Venn-Diagramm** gleichzeitig eingeblendet, wird der Baum **nicht mehr zusammengequetscht** – er
  behält seine Höhe und der Bereich darunter lässt sich **scrollen**. Über den Umschalter
  **▶ Benutzen / ✎ Bearbeiten** verschwindet beim Arbeiten die **erste Bedienzeile** (Stufen,
  Verzweigungen, Stichprobe, Schriftgröße), sodass mehr Platz bleibt; die Knöpfe zum Arbeiten
  (Vierfeldertafel, Venn, Auswahl, Berechnen, Berechnete leeren) bleiben stehen. **„◯ Venn“** zeigt die Pfadwerte als **Venn-Diagramm** –
  eine Mengenblase je Stufe, also 2 Kreise bei 2 Stufen und 3 Kreise bei 3 Stufen (nur bei je 2 Verzweigungen;
  bei mehr Stufen erscheint ein Hinweis). **„👆 Auswahl“** hebt einen angetippten Ast der ersten Stufe, einen
  Pfadwert, einen Ereignisnamen (= alle Pfade mit diesem Ereignis), eine Tafelzelle oder eine Venn-Teilmenge in allen
  sichtbaren Darstellungen orange hervor; bedingte Wahrscheinlichkeiten ab der zweiten Stufe sind nicht wählbar. **„▦ Vierfeldertafel“** blendet bei
  **2 Stufen × 2 Verzweigungen** die zugehörige Vierfeldertafel unter dem Baum ein (Ereignisnamen und Zahlenformat
  wie im Baum; noch fehlende Werte stehen als „?“); sie wandert auch mit ins Bild („🖼 Tafel“/„📋 Kopieren“). Wahrscheinlichkeiten **an die Äste und/oder
  rechts an die Pfade** (Pfadwahrscheinlichkeiten) eintragen – beliebig gemischt – und **„Berechnen“** tippen: fehlende
  Werte werden **blau** ergänzt (Astsumme = 1, Pfadregel, Summenregel; z. B. aus P(A) und zwei Pfadwahrscheinlichkeiten
  den ganzen Baum). Eingaben als Dezimalzahl, Bruch oder Prozent, Ergebnis im selben Stil; Hinweise bei nicht eindeutigen
  Angaben, Widersprüchen oder Werten außerhalb von 0 bis 1. Ändern einer Eingabe entfernt die berechneten Werte bis zum
  nächsten „Berechnen“; „Berechnete leeren“. Ältere Bäume zeigen ihre Pfadprodukte wie bisher. Über jedem Knoten lässt sich per Tipp ein **Ereignisname** eintragen – die Eingabe `nichtA` erscheint als **Ā** (A mit Querstrich). Oben kann zusätzlich ein **Stichprobenumfang n** eingegeben werden; ist er gesetzt, stehen unter den Ereignissen die **absoluten Häufigkeiten** n·P(Pfad) (an der Wurzel n selbst). Oben rechts: **A−/A+** für die Schriftgröße (auch im Kontextmenü) und **🖼 Tafel / 📋 Kopieren**: Baum als Bild.
- **Wahrscheinlichkeitsrechner** (Werkzeug): Binomial- und Normalverteilung – Wahrscheinlichkeiten
  (=, ≤, <, ≥, >, zwischen) mit Histogramm bzw. Glockenkurve und markiertem Bereich; bei Binomial
  zusätzlich eine **scrollbare Wertetabelle** (k, P(X=k), P(X≤k)). Rechts neben dem Ergebnis: **A−/A+** für die Schriftgröße (auch im Kontextmenü), **📊 Daten** sowie **🖼 Tafel / 📋 Kopieren** und **Teilen** –
  Eingaben, Ergebnis, Diagramm und sichtbarer Teil der Tabelle als Bild.
  - **Grenzen am Diagramm ziehen:** Jede Grenze sitzt zugleich als **blauer Punkt auf der x-Achse**,
    mit einer gestrichelten Linie nach oben – bei „zwischen" sind es zwei. Mit Finger oder Stift
    verschoben, wandert die Grenze mit: Beim **Binomial** rastet sie auf **ganze k** ein, bei
    **Normal** auf eine runde Schrittweite (rund 120 Stufen über die Breite). Eingabefeld,
    markierter Bereich, Wahrscheinlichkeit und die Hervorhebung in der Wertetabelle ziehen
    **sofort** nach, und während des Ziehens steht der Wert oben über dem Punkt. Die beiden
    Grenzen von „zwischen" **überholen sich nicht**, und am Rand der Achse ist Schluss
    (Binomial: 0 bis n). Angefasst wird ungefähr – wer im Umkreis von drei Millimetern neben
    einem Punkt aufsetzt, hat ihn; ein Tipp weiter weg verändert nichts.
  - **📊 Daten – eigener Datensatz mit Anpassung:** Im Fenster lassen sich **Messwerte eingeben oder
    einfügen** (getrennt durch Leerzeichen, Komma, Semikolon oder Zeilenumbruch, Dezimalkomma erlaubt;
    je Zeile geht auch `Wert = Anzahl` für eine Häufigkeitstabelle) oder als **Textdatei einlesen**
    (📂 Datei …, auch CSV). Ein **Beispiel**-Knopf füllt passende Zahlen ein. „Übernehmen & anpassen"
    schätzt die Parameter **je nach Reiter**: im Reiter **Normal** werden **μ = x̄** und **σ = s** aus
    den Daten gesetzt, im Reiter **Binomial** wird **p = x̄ / n** bestimmt. Ist das **n** nicht bekannt,
    schätzt der Haken **„n aus den Daten schätzen"** es über die Momentenmethode mit (x̄ = n·p und
    s² = n·p·(1−p), also p = 1 − s²/x̄).
  - Der Datensatz bleibt danach **über der Verteilung sichtbar**: bei Binomial als **rot umrandete
    Säulen** der relativen Häufigkeiten über den blauen Modellsäulen, bei Normal als **rotes
    Histogramm** (Dichte, Klassenzahl ≈ √N) unter der Glockenkurve – so sieht man auf einen Blick, wie
    gut die Näherung passt. Eine rote Pille neben dem Ergebnis zeigt N, x̄, s und die Spannweite;
    „Entfernen" nimmt den Datensatz wieder heraus.
- **Messwert-Analyse** (Werkzeug): bindet das Messdaten-Tool ein (als Objekt oder eigene Seite;
  die **Kurvenanpassung** rechnet die Gerade exakt (gewichtete Ausgleichsrechnung) und findet auch
  bei e-Funktion, Potenz- und Sinusanpassung die richtigen Parameter – Startwerte kommen aus einer
  logarithmischen bzw. doppelt-logarithmischen Ausgleichsgeraden, danach wird parameterweise nachgeschärft;
  fragt beim Einfügen nach). Braucht Internet (nutzt Chart.js u. a. per CDN).
- **Tabellenkalkulation** (Mathe & Physik, `sheet.html`): dasselbe Werkzeug wie unter „Einfügen", jetzt
  auch direkt in der Werkzeuggruppe. Symbol: ein Tabellenblatt mit **hervorgehobener Zelle und
  Gleichheitszeichen** – damit nicht mit Stellenwerttafel (Gitter) oder Vierfeldertafel (vier Felder)
  zu verwechseln.
- **Video-Physik** (Mathe & Physik, `videophysik.html`): **Stroboskopbilder und Bewegungsanalyse** aus
  einem Video – Punkte Bild für Bild verfolgen und daraus Weg, Geschwindigkeit und Beschleunigung
  gewinnen. Braucht die Kamera bzw. eine Videodatei. Symbol: Videobild mit einer Punktbahn.
  Neben **Gitter** und **Achsen** steht in der Toolbar ein Schalter **Maßstab**: Er blendet die
  gesetzte Strecke samt Länge auch im Bild und im Video ein (im Ausdruck war sie immer dabei).
  Ihre Enden sind **kurze Querstriche** genau auf den gesetzten Punkten – ein gefüllter Kreis
  verdeckt die Stelle, die man ablesen will.
  Im **⚙ Einstellungen** oben rechts stellt **Farben und Linien im Bild** ein, wie Maßstabslinie,
  Achsen und Gitter aussehen: **Farben** für Maßstab, x-Achse, y-Achse und die Gitterlinien beider Richtungen,
  dazu **Gitterweite** (in Maßstabseinheiten, nicht mehr fest 1), **Linienart** (durchgezogen,
  gestrichelt, gepunktet, Strich-Punkt) und **Liniendicke**. Das ist kein Schmuck: Auf hellem
  Sand ist das Standardgelb unsichtbar, auf dunklem Asphalt das Standardblau. Die Wahl gilt
  geräteweit (`vpDarstellung`), wandert mit ins **Projekt** (`.vphys`) und in den **Ausdruck**.
- **Audio-Physik** (Mathe & Physik, `singmyfunction.html`): **Töne aufnehmen und analysieren** –
  Frequenz, Obertöne und Klangspektrum, dazu Synthese. Braucht das Mikrofon. Symbol: Mikrofon mit einer
  **Sinuswelle darunter**.
- **Versuchsprotokoll** (Mathe & Physik, `versuchsprotokoll.html`): **Messreihen eintragen, auswerten
  und als Protokoll ausgeben** (mit Diagrammen). Symbol: Klemmbrett mit Kurve. Davor steht die
  **Messwert-Analyse**, weil beide zur Auswertung eines Versuchs gehören.
  In der **Vorschau des fertigen Protokolls** stehen zwei Knöpfe:
  **Drucken** öffnet das Protokoll in einem **eigenen Fenster** und ruft dort den Druckdialog auf
  (aus dem eingebetteten Rahmen heraus druckt Safari nicht); in der **Homebildschirm-App**, die
  gar keinen Druckdialog kennt, kommt stattdessen ein PDF über das Teilen-Blatt, in dem
  „Drucken“ steht.
  **PDF** schneidet das Protokoll in A4-Seiten. Dabei wird **nie mitten durch einen Abschnitt,
  einen Versuchsteil, eine Messwert-Box, ein Foto oder das Ergebnis geschnitten**: passt der
  nächste Block nicht mehr aufs Blatt, bleibt unten Platz und er beginnt auf der nächsten
  Seite. Nur ein Abschnitt, der für sich schon höher als eine Seite ist, muss geteilt werden –
  dann an den Grenzen seiner Versuchsteile.
- **Mathe und Physik Geschichte** (Mathe & Physik, `geschichte.html`): **Zeitleiste der Mathematik,
  Physik und Astronomie** mit ihren Wechselwirkungen – dazu Chroniken und eine Karte. Letzter Knopf der
  Symbol: **Sanduhr** (Timer und Stoppuhr sind runde Uhren, die Sanduhr ist also eindeutig).
- **Motion-Tracker** (Mathe & Physik, `motiontracker.html`): misst **Bewegung und Abstand von
  Personen per Kamera-KI** – ohne zusätzlichen Sensor. Drei Reiter: **① Aufzeichnung** (Bewegung
  aufnehmen und einblenden), **② Bewegungsziel** und **③ Battle** (zwei Spieler gegeneinander).
  Beim Einfügen fragt die Tafel wie bei der Messwert-Analyse, ob das Werkzeug eine **eigene Seite**
  werden soll – dafür ist es gemacht, auf einer ganzen Seite hat das Kamerabild genug Platz.
  **Braucht Kamera und Mikrofon** (die Tafel gibt dem Objekt dafür eigens die Kamera-Erlaubnis; beim
  ersten Start fragt das iPad nach) **und Internet**, weil das KI-Modell zur Körpererkennung aus dem
  Netz geladen wird. Die Bilder selbst bleiben auf dem Gerät.
  **Mit der Aufzeichnung läuft auch ein Mitschnitt des Kamerabildes.** Danach steht in der Zeile
  über dem Diagramm links ein **▶-Knopf**: Er spielt den Mitschnitt über dem Livebild ab, und
  dabei wandert ein **gelber Zeitstrich** mit der Zeitangabe durch die Diagramme (in der
  Split-Ansicht durch **beide**) – so sieht man zu jedem Punkt der Kurve die zugehörige Bewegung.
  Ein kleiner **Regler daneben** stellt das Tempo von **0,1× (Zeitlupe) bis 2×** ein. Nochmal
  tippen hält an, das Standbild und der Strich bleiben stehen; am Ende bleibt das letzte Bild
  stehen. Ein **Tab-Wechsel**, eine **neue Aufnahme** oder **Löschen** bringen das Livebild
  zurück. Der Mitschnitt bleibt **auf dem Gerät** und wird nirgends gespeichert – mit dem
  Schließen der Seite ist er weg.
- **Seitenübersicht:** auf die **Seitenzahl** (z. B. „2/5") tippen → Miniaturen aller Seiten,
  eine antippen wechselt direkt dorthin. Jede Miniatur hat oben rechts ein **⋮-Menü** (mit **×** zum
  Schließen) mit **Umbenennen, Duplizieren, Kopieren, Ausschneiden, Einfügen**, **📑 Als PDF**
  (**nur diese eine Seite** als PDF – Dateiname aus Projekt- und Seitenname, z. B. `Mathe-8b-Hausaufgabe.pdf`)
  sowie **Seitenstil** (Muster
  Kein/Karo/Lineatur 1–4/Punkte/Noten/Dreiecke **und** Hintergrundfarbe) – **je Seite einzeln** einstellbar –
  und oben links ein **rotes ×** zum **Löschen** der Seite
  (der Seitenname erscheint auch in der Kopfzeile). Hinter der letzten Seite steht eine gestrichelte
  Kachel **„＋ Neue Seite"** – sie hängt eine leere Seite ans Ende an und springt gleich dorthin.
  Die Miniaturen behalten immer **dieselbe Größe** (werden bei vielen Seiten nicht gequetscht) –
  bei Bedarf wird die Übersicht **scrollbar**. Die Spaltenzahl wird auch beim **Drehen des iPads**
  neu berechnet, sodass keine Seite mehr seitlich aus dem Fenster rutscht.
  **Mehrere Seiten auswählen:** Der Knopf **„☑ Auswählen"** oben rechts schaltet die Übersicht in den
  **Auswahlmodus** – jede Miniatur bekommt einen **Haken-Kreis**, Antippen wählt aus bzw. ab (statt zur Seite
  zu springen), ausgewählte Seiten sind blau umrandet. Unten erscheint eine Leiste mit der Anzahl und den
  Knöpfen **Alle**, **⋮ Menü**, **📑 Als PDF** und **Fertig** (zum Verwerfen der Auswahl genügt
  **Fertig** – der nächste Tipp auf „☑ Auswählen" fängt wieder bei null an).
  **⋮ Menü** öffnet dasselbe Kontextmenü wie bei einer einzelnen Seite, nur **für die ganze Auswahl**:
  **Muster** und **Hintergrundfarbe** lassen sich damit für alle ausgewählten Seiten **auf einmal**
  setzen (statt Seite für Seite), dazu **Duplizieren, Kopieren, Ausschneiden, Einfügen** und
  **🗑 Löschen** für die gesamte Auswahl. Haben die ausgewählten Seiten **unterschiedliche** Muster
  oder Farben, ist nichts hervorgehoben – der erste Tipp macht sie dann alle gleich. Ändert sich die
  Auswahl, während das Menü offen ist, **zieht es sofort nach**. Kopierte Seiten lassen sich auch über
  das ⋮-Menü einer **einzelnen** Seite wieder einfügen (sie landen hinter dieser Seite). „Als PDF" legt die ausgewählten Seiten in
  **Seitenreihenfolge** in **eine** PDF-Datei (Name z. B. `Mathe-8b-Seiten-1-3-4.pdf`, bei mehr als vier
  Seiten `Mathe-8b-Auswahl-7-Seiten.pdf`). Im Auswahlmodus sind ⋮, ×, die Kachel „Neue Seite" und das
  Verschieben per Langdruck ausgeblendet, damit sich die Auswahl nicht unter der Hand verschiebt;
  **Fertig** stellt alles zurück.
  **Bedienung der Miniaturen:** **antippen** springt zur Seite, **streichen** scrollt die Übersicht
  (auch direkt auf einer Miniatur), **lange gedrückt halten** (ca. eine halbe Sekunde) und ziehen
  ordnet die Seiten neu. Zusätzlich gibt es oben rechts **▲/▼-Knöpfe** zum seitenweisen Scrollen
  (sie erscheinen nur, wenn es etwas zu scrollen gibt). Die Höhe richtet sich nach dem **wirklich
  sichtbaren** Bereich, damit am iPad nichts hinter den Safari-Leisten verschwindet.
- **QR-Code-Generator** (Gruppe **Diverses**): Text oder Link eintippen – oder mit dem
  **📋-Knopf neben dem Feld aus der Zwischenablage einfügen**, was auf dem iPad das
  Abtippen langer Adressen erspart. Die Vorschau baut sich sofort neu auf; „🔍 Groß zeigen“
  blendet den Code bildschirmfüllend ein, „Auf Seite einfügen“ legt ihn als Bild auf die Tafel.
- **Klassenlisten:** pro Projekt – **Namen direkt eintippen** (ein Name pro Zeile im Einstellungen-
  Fenster) oder **CSV importieren** (Name in der 1. Spalte); Button „Zufälliger Name" zieht per Zufall
  eine Person (ohne Wiederholung) – **animiert wie ein Spielautomat**: die Namen laufen im Slot-Fenster
  durch, werden langsamer und bleiben auf dem gezogenen Namen stehen.
- **PDF-Export** in vier Abstufungen: die **ganze Tafel** über **Einstellungen → Projekt & Klasse →
  „📑 Alle Seiten als PDF"**, die
  **aktuelle Seite** über den **Teilen-Knopf in der Seiten-Leiste**, **eine beliebige Seite** über
  **📑 Als PDF** im ⋮-Menü der Seitenübersicht und **mehrere ausgewählte Seiten** über
  **„☑ Auswählen"** in der Seitenübersicht (Haken setzen, dann „📑 Als PDF"). Auf dem iPad öffnet sich dabei das gewohnte
  **Teilen-Blatt** (AirDrop, Mail, Nachrichten, „In Dateien sichern“) – so lässt sich eine einzelne Tafelseite
  direkt weitergeben; wo das Gerät das nicht kann, wird die Datei wie bisher **heruntergeladen**.
  Der Dateiname der Gesamtausgabe trägt jetzt den **Projektnamen** (z. B. `Mathe-8b-2026-10-07.pdf`).
- **Vollbild-Button** (oben links in der Einstellungs-Leiste; wird beim **Minimieren** der Leiste
  mit ausgeblendet)
- **Speichern/Laden** als `.tafel`-Datei + automatische Sicherung im Browser
- **Widgets:** Ruhe (ein Fenster für Lärmampel – Ampel, Zeiger oder Balkenkette – und Silent Zoo), Stoppuhr, Timer,
  **Sozialform** (einrichten: Stillarbeit / Partnerarbeit / Gruppenarbeit, auf Wunsch Gruppen aus der
  Klassenliste, Timer und Ruhe-Anzeige → anzeigen: Symbol, große Zeit, Lärmampel oder Silent Zoo und
  die Gruppen; auf Wunsch als verschiebbares kleines Fenster über der Tafel), Umfrage
- **Hintergrund:** Weiß / Karo / Linien / Punkte / Notenlinien / Dreiecke (Einstellungen)

## Leisten (Bedienung)

Es gibt drei feste Leisten, jede lässt sich über ihren **Pfeil-Knopf minimieren**:

1. **Hauptleiste (links, senkrecht – oder unten bzw. rechts):** standardmäßig am **linken Rand vertikal**
   angeordnet (damit man beim
   Schreiben nicht versehentlich etwas auslöst). Oben **untereinander** vier immer sichtbare Buttons –
   die **Schwunglinie** = Schreiben (Stiftwerkzeuge), der **Auswahl-Cursor** = Auswählen &
   Werkzeuge (Objekte auswählen/verschieben, **Lasso-Auswahl** + Zeit, Klasse & Interaktion,
   Diverses mit Ruhe (Lärmampel/Silent Zoo), Taschenrechner, QR …, Mathe & Physik, Screenshot, Aufnahme, Kamera,
   Einfügen), der **Laserpointer** und der **Scheinwerfer**.
   Ein **Trennstrich** trennt diese Buttons vom jeweiligen Werkzeugmenü (das bei Bedarf **scrollt**).
   Die Leiste beginnt **unter der oberen Einstellungs-Leiste** und
   wächst nach unten. Ihr **Platz** ist in den **Einstellungen → Werkzeugleisten** wählbar:
   **links** (Standard), **unten** – dann liegt sie waagerecht am unteren Rand, was auf großen
   Whiteboards angenehm ist, und die Menüs klappen nach oben auf – oder **rechts** für Linkshänder. Verwandte Werkzeuge sind zur Übersicht in **Gruppen-Popovers**
   zusammengefasst (wie „Formen"): der **Formen**-Button enthält Linie/Rechteck/Ellipse/Dreiecke/Pfeil
   **und** Kreis, Gerade, Zirkel, Zahlenstrahl, Koordinatensystem (alle Knöpfe gleich groß);
   ein **Zeit**-Button (Uhr, Stoppuhr, Timer);
   ein **Klasse & Interaktion**-Button (Sozialform, Gruppen bilden, Umfrage, Zufälliger Name, Punktestand)
   und ein **Mathe & Physik**-Button mit 31 Werkzeugen in **sechs Reihen**, vom Rechnen zur Physik geordnet:
   **1.** Stellenwerttafel · Bruch · Term-Umformer · Gleichungslöser (mit Waage, Umkehraufgabe und
   **Formel umstellen**) · Funktionsplotter — **2.** Ableitungen · Einheitskreis · Strahlensätze ·
   Figuren & Körper · **Vierecke** · 3D-Koordinatensystem — **3.** GeoGebra-App · CODAP · Diagramm · Zufall ·
   Vierfeldertafel — **4.** Baumdiagramm · Wahrscheinlichkeitsrechner · **Tabellenkalkulation** ·
   Motion-Tracker · **Bewegungsdiagramme** · **Mathe und Physik Geschichte** — **5.** Stromkreis ·
   **Staustufenmodell** ·
   Optiklabor · Wellenwanne · **Atomphysik** · **Induktion** · **Energieumwandlung** ·
   **Wärme und Teilchen** · **Stoßvorgänge** — **6.** **Video-Physik** · **Audio-Physik** · Messwert-Analyse ·
   **Versuchsprotokoll** · Einheitenumrechner.
   Die Aufklappmenüs legen sich **nie über die Werkzeugleiste**: Sie öffnen neben ihr, bleiben unter
   der oberen Leiste und nehmen bei schmalem Fenster **weniger Spalten** (bei wenig Höhe lassen sie
   sich scrollen) – so ist jeder Knopf erreichbar, auch im geteilten Bildschirm.
- **Strahlensätze** (Mathe & Physik): die Strahlensatzfigur mit Scheitel **S**, zwei Strahlen und zwei
  Parallelen (**A, B** und **A′, B′**). Ein Knopf legt fest, ob die Parallelen auf **derselben Seite**
  des Scheitels liegen (V-Figur) oder auf **verschiedenen** (X-Figur); je ein weiterer Knopf schaltet
  einen **3. Strahl** (Punkte C, C′) und eine **3. Parallele** (A″, B″, C″) hinzu.
  - Die Knöpfe **V, F, X und Z** heben die beteiligten Strecken **wie mit einem Textmarker** hervor und
    schreiben die **Verhältnisgleichung** darüber – mit den eingetragenen Zahlen in Klammern. Die Farben
    sagen dabei, welche Rolle eine Strecke hat: **grün** die kurzen Strahlenabschnitte (SA, SB), **blau**
    die langen (SA′, SB′) – bei einer dritten Parallelen kommt **violett** dazu – und bei **F und Z**
    **orange** die **Parallelenabschnitte** (AB, A′B′). In der Verhältnisgleichung sind dieselben Strecken
    in denselben Farben unterlegt. Versetzt werden die Marker nur dort, wo sie sich sonst überdecken
    würden: In der **V- und F-Figur** liegen die Strecken vom Scheitel aus ineinander (SA steckt in SA′),
    deshalb liegen ihre Marker dort **gestaffelt neben dem Strahl** – wie die Maßbänder in einem
    Schulbuch. In der **X- und Z-Figur** liegen sie auf **verschiedenen Seiten** des Scheitels und können
    sich gar nicht überdecken; dort liegt der Marker **direkt auf der Strecke**. Die Figur selbst bleibt schwarz. **V** und **X** zeigen den
    **1. Strahlensatz** (Abschnitte auf den Strahlen, auch in der Form SA : AA′ = SB : BB′), **F** und **Z**
    den **2. Strahlensatz** (Parallelenabschnitte, SA : SA′ = AB : A′B′). V und F gehören zur V-Figur,
    X und Z zur X-Figur – ein Tipp auf X oder Z stellt die Figur gleich mit um.
  - **Rechnen wie beim Baumdiagramm:** rechts steht zu jeder Strecke ein Eingabefeld – zu den Strecken
    **vom Scheitel aus** (SA, SA′) ebenso wie zu den **Teilstrecken** (AA′) und den Parallelenabschnitten
    (AB, A′B′). „Berechnen" ergänzt alles, was sich daraus ergibt, in **Blau**; „Leeren" nimmt die
    berechneten Werte wieder heraus. In der X-Figur wird richtig gerechnet, dass die Teilstrecke AA′
    **durch den Scheitel** läuft (AA′ = SA + SA′). Die Längen stehen auch an der Figur.
  - Die Figur ist **maßstäblich**: Sind die Verhältnisse bekannt, rücken die Parallelen entsprechend
    (in der berechneten Lage gestutzt, in der freien Lage genau – siehe unten).
    **Widersprüchliche Längen werden beim Berechnen gemeldet:** Jede eingetragene Strecke wird mit der
    Figur verglichen; passt eine nicht, erscheint rot „Widerspruch: SB′ = 12 passt nicht zu den übrigen
    Angaben (daraus ergäbe sich 9)" und das Feld wird rot. Gerundete Eingaben (3,3 statt 3,33…) lösen
    die Meldung **nicht** aus – erst eine Abweichung von mehr als rund 1,5 %.
    Dazu **A− / A+**, **Auf Tafel**, **Kopieren** und **Teilen** (QR-Code). **A− / A+** vergrößert
    bzw. verkleinert **alles**: die Beschriftung der Figur **und** rechts die Überschriften,
    Streckennamen, Eingabefelder, berechneten Werte und die Verhältnisgleichung – die rechte Spalte
    wird dabei etwas breiter, damit die Felder nicht gequetscht werden.
  - **Punktnamen** (seit v1058): Oben rechts steht zugeklappt **Punktnamen**. Dort bekommt jeder
    Punkt einen eigenen Namen – der Scheitel und jeder Schnittpunkt. Die Aufgaben der
    Arbeitsblätter heißen so wirklich **Z, A, B, C** statt **S, A, A′**. Bleibt ein Feld leer,
    gilt der alte Name. Die Namen wandern sofort in die Figur, in die Streckennamen rechts und in
    die Verhältnisgleichung („ED : EC = DB : CA“ statt „SA : SA′ = AB : A′B′“).
  - **Beispiele** (seit v1058): Zwei Reiter **Mathematik** und **Modellierung**, daneben die
    Auswahlliste. **Mathematik** bringt die acht Rechenaufgaben des Blattes „Aufgaben
    Strahlensätze“ (a bis f, die Zusatzaufgabe h und das Viereck ABCD aus Level 2),
    **Modellierung** die zehn Anwendungen aus „Die Vermessung der Welt“ (beide Seen, Brunnentiefe,
    Baumhöhe aus Schattenlängen, chinesisches Rechenbuch, Flussbreite, Nachbarhaus mit V- und
    X-Methode, Daumensprung, Messkeil). Jedes Beispiel bringt Figur, Punktnamen, die gegebenen
    Längen und den **Aufgabentext** mit, der über der Figur erscheint und auch im Teilen-Link
    mitgeht. Wo das Arbeitsblatt keine Zahlen nennt (Flussbreite, Nachbarhaus, Baumhöhe), kommt
    nur die Figur – die Messwerte trägt man selbst ein.
  - **Skizze zur Anwendung** (seit v1059): Jede Aufgabe im Reiter *Modellierung* bringt ein
    schematisches Bild mit - See, Brunnen im Schnitt, Baum mit Schatten, Stadtmauer mit Toren,
    Fluss, Straße mit Nachbarhaus, Augenpaar mit Auto, Messkeil in der Öffnung. Der Knopf
    **Skizze** blendet es aus und wieder ein.
    - Die Skizze wird **aus den Punkten der Figur** gezeichnet, nicht als fertiges Bild
      hineingelegt. Sie passt deshalb immer: zieht man den Scheitel, wandert der See mit;
      dreht man einen Strahl, dreht sich der Schatten mit.
    - Damit das ein Bild der Sachlage ergibt, bringt jedes dieser Beispiele auch eine **Lage**
      mit: Boden waagerecht, Brunnen nach unten, Baum nach oben. Die Parallelen stehen darin
      **gestutzt** wie in der berechneten Lage - sonst wäre der 62,5 Fuß tiefe Brunnen neben
      seinem 5 Fuß hohen Stab nur ein Strich. Sobald man einen Punkt auf der zweiten (oder
      dritten) Parallelen selbst zieht, wird die Figur maßstäblich und sagt es.
    - **Lage zurück** bringt die Figur bei diesen Aufgaben wieder in die Lage des Beispiels
      (sonst, wie bisher, in die berechnete Lage).
    - Ein eingefügtes **Foto ersetzt die Skizze**; der Knopf sagt dann „Skizze (Foto liegt
      darüber)“.
  - **Bild als Hintergrund** (seit v1058): **Bild** legt ein Foto oder eine Skizze hinter die Figur,
    eingepasst und vollständig sichtbar; **Bild ✕** nimmt es wieder weg. Das Bild wird auf etwa
    1400 px verkleinert und gehört zum Tafelobjekt – in den **Teilen-Link kommt es nicht**, ein Foto
    sprengt jeden QR-Code. Geteilt werden Figur, Zahlen, Namen und Aufgabentext.
  - **Figur über das Bild legen** (seit v1058): **Scheitel und Schnittpunkte lassen sich ziehen.**
    Der helle Ring um einen Punkt zeigt es an. Der Scheitel verschiebt die ganze Figur; ein
    Schnittpunkt dreht seinen Strahl; an der **gestrichelten Parallelen** selbst dreht sich die
    Richtung **aller** Parallelen. Beim ersten Ziehen springt die Figur in die **freie Lage**, der
    Knopf **Lage zurück** stellt die berechnete wieder her.
    - **Die Verhältnisse bleiben dabei richtig.** Scheitel verschieben und Strahlen drehen ändert
      ohnehin keines. Eine **Parallele** lässt sich nur verschieben, solange die eingetragenen
      Längen ihre Lage noch nicht festlegen; sonst dreht sich nur der Strahl und es erscheint
      „Die eingetragenen Längen legen fest, wo diese Parallele liegt“. So kann die gezeichnete
      Figur den Zahlen nie widersprechen – man darf am Bild nachmessen.
    - **Zwei Maßstäbe:** Die **berechnete** Lage bleibt wie bisher schematisch – die Parallelen
      rücken höchstens im Verhältnis 1 : 3,4 auseinander, sonst wäre die Brunnenaufgabe
      (1 : 13,5) nicht mehr lesbar. Die **frei gelegte** Figur ist dagegen **maßstäblich**, weil
      sie zum Foto passen muss. Beim Umschalten kann sie deshalb springen; dann steht kurz
      „Die Figur liegt jetzt maßstäblich – die Parallelen stehen im Verhältnis 1 : 13,5“.
      Sie wird dabei in den Rahmen eingepasst. Landet eine aus einem anderen Rahmen übernommene
      Lage ganz neben dem Bild (geteilter Link, gedrehtes iPad), passt sie sich einmal selbst ein.
  - **Beim Benutzen** bleibt die **ganze Bedienzeile** stehen (gleiche Seite, 3. Strahl,
    3. Parallele, V F X Z, Berechnen, Leeren) – nur **A−/A+**, **🖼 Tafel** und **📋 Kopieren**
    verschwinden. Der **Teilen-Knopf** bleibt ebenfalls.
- **Vierecke** (Mathe & Physik, ab Jgst. 7): zwei Reiter – **Vierecke** (Figuren antippen) und
  **Geobrett** (Figuren über Pins spannen). Im Reiter **Vierecke** ein Gitter aus Vierecken, von denen
  alle angetippt werden sollen, auf die die Aufgabe zutrifft – zum Beispiel „Tippe alle Rauten an“.
  - **21 Aufgaben** in vier Gruppen, im Auswahlfeld **Aufgabe**: *Vierecksarten* (Quadrate,
    Rechtecke, Rauten, Parallelogramme, Trapeze, gleichschenklige Trapeze, Drachenvierecke),
    *Symmetrie* (ohne Achse, genau eine Achse, zwei und mehr Achsen, punktsymmetrisch),
    *Seiten und Winkel* (vier gleich lange Seiten, gleich lange Nachbarseiten, zwei Paare parallel,
    genau ein Paar parallel, vier rechte Winkel, mindestens ein rechter Winkel, gegenüberliegende
    Winkel gleich groß) und *Diagonalen* (senkrecht, gleich lang, halbieren einander).
  - **Oberbegriffe zählen mit**: Jedes Quadrat ist auch ein Rechteck, eine Raute, ein
    Parallelogramm, ein Trapez und ein Drachenviereck. Wo das für die Aufgabe wichtig ist, steht
    es als Hinweiszeile unter der Aufgabe, damit nichts zu raten bleibt.
  - **Prüfen** färbt die angetippten Figuren grün (richtig) oder rot (falsch) und zählt daneben aus;
    **Lösung** zeigt zusätzlich die übersehenen mit gestricheltem grünem Rand. Ein weiterer Tipp
    nimmt die Färbung zurück, man kann also sofort weitersuchen. **Leeren** setzt nur die Auswahl
    zurück, **Neu** lost neue Figuren aus.
  - Die Figuren kommen aus **28 Grundformen** und werden jedes Mal **gedreht, gespiegelt und
    unterschiedlich groß** gezeigt – die Art ist also nie an der Lage zu erkennen. Welche Figur zu
    welcher Art gehört, **rechnet das Werkzeug aus den Eckpunkten aus** (Seitenlängen, Winkel,
    Parallelität, Symmetrieachsen, Diagonalen); es steht nirgends als Etikett daneben.
    Wie viele Figuren passen, wechselt von Runde zu Runde.
  - **Beim Wechsel der Aufgabe bleiben die Figuren stehen**, solange die neue Frage zu ihnen passt –
    dieselbe Reihe lässt sich so nacheinander nach Art, Symmetrie, Seiten, Winkeln und Diagonalen
    durchgehen. Nur wenn keine oder alle Figuren passen würden, wird neu ausgelost.
  - Im **⚙** die Anzahl der Figuren (8 bis 24), die Nummerierung und – standardmäßig aus – die
    **nicht konvexen** Vierecke (Pfeildrachen). Das Gitter rechnet die Spaltenzahl so aus, dass alle
    Figuren **ohne Scrollen** sichtbar und dabei **so groß wie möglich** sind.
  - Dazu **A− / A+**, **Auf Tafel**, **Kopieren** und **Teilen** (QR-Code). Der geteilte Link enthält
    nur den **Startwert des Zufalls**, nicht die Figurenliste – der QR-Code bleibt klein, und auf den
    Schülergeräten entstehen daraus **genau dieselben** Figuren. In der geteilten Fassung fehlen
    **Lösung**, **Neu** und **⚙**.
  - **Beim Benutzen** bleiben **Aufgabe**, **Neu**, **Prüfen**, **Lösung** und **Leeren** stehen,
    nur **A−/A+**, **⚙**, **🖼 Tafel** und **📋 Kopieren** verschwinden.
  - **Reiter Geobrett**: Pins in einem Gitter, zwischen die mit dem Finger Gummibänder gespannt
    werden – Ziehen von Pin zu Pin oder die Pins einzeln **antippen**, ein Tipp auf den **ersten**
    Pin schließt die Figur.
    - **Auch weite Strecken** sind spannbar, nicht nur Schritte zum Nachbarpin: etwa von einem Pin
      zwei Reihen hoch und eine Spalte nach links. Beim Ziehen kommt nur noch ein Pin ins Band, den
      der Finger wirklich berührt (Fangradius 0,3 statt 0,45 Gitterweiten) – vorher sammelte eine
      solche Strecke die beiden Pins daneben ein, die nur 0,447 Gitterweiten von der Geraden
      entfernt liegen, und war damit gar nicht spannbar. Ein **Tipp** auf irgendeinen Pin
      verlängert das Band ebenfalls dorthin, ganz ohne zwischen den Pins hindurchzuzielen.
    - **Ecken nachträglich ändern**: Der Knopf **Ecken** schaltet um. Dann trägt jede Ecke jeder
      Figur einen weißen Griff: **ziehen** setzt die Ecke auf einen anderen Pin (nicht auf einen,
      der schon Ecke derselben Figur ist), **antippen** löscht sie. Eine geschlossene Figur behält
      mindestens drei Ecken; bleibt von einem offenen Band nur ein Pin übrig, verschwindet es.
      **Zurück** nimmt jede dieser Änderungen wieder zurück, ein Zug zählt dabei als ein Schritt.
      Solange der Knopf an ist, wird nichts Neues gespannt; bei den Zieh-Aufgaben ist er gesperrt,
      dort hängen die Griffe ohnehin schon an der Figur.
    - **Gitterstruktur** wählbar: **Quadrate**, **gleichseitige Dreiecke** oder **Sechsecke**
      (Wabengitter). **Größe** von 3×3 bis 10×10 Pins. Sechs **Farben** für nebeneinander liegende
      Figuren; **Fertig** schließt die Figur bzw. legt eine Strecke aus zwei Pins ab, danach beginnt
      der nächste Tipp ein neues Band. Ein abgelegtes offenes Band lässt sich an seinem Endpunkt
      wieder aufnehmen.
    - **Die Figur wird erkannt** und unter dem Brett benannt – Dreiecke (gleichseitig,
      gleichschenklig, rechtwinklig, spitz-/stumpfwinklig), Vierecke wie im ersten Reiter und
      beliebige n-Ecke (auch „regelmäßig“ und „nicht konvex“), dazu die Zahl der
      **Symmetrieachsen**, **punktsymmetrisch** und der **Flächeninhalt**. Gerechnet wird aus den
      Eckpunkten: Zwischenpins auf einer Strecke zählen nicht als Ecke, überschlagene Figuren
      werden als solche gemeldet.
    - **Flächeninhalt** im Quadratgitter in **Kästchen** (Vielfache von 0,5), in den anderen Gittern
      in **kleinen Gitterdreiecken** – beides exakt (Gaußsche Trapezformel), keine Schätzung.
    - **43 Aufgaben** im Auswahlfeld, nach Gitter gruppiert: Quadrat, schräges Quadrat, Rechteck,
      Parallelogramm, Drachenviereck, Trapez, rechtwinkliges und gleichschenkliges Dreieck,
      Figuren mit vorgegebenem Flächeninhalt, Fünfeck mit genau einer Symmetrieachse, Fünfeck mit
      einspringender Ecke, punktsymmetrische Figur mit sechs Ecken; im Dreiecksgitter
      gleichseitiges Dreieck, Raute, gleichschenkliges Trapez, regelmäßiges Sechseck; im
      Wabengitter Sechseck, gleichseitiges Dreieck, punktsymmetrische Figur. Die Aufgabe stellt
      das passende Gitter und die nötige Mindestgröße selbst ein.
    - **Ergänzungsaufgaben** (fünf Stück): Ein Teil der Figur ist schon **grau gespannt** und steckt
      als festes Anfangsstück im Gummiband – weitergezogen wird vom markierten Endpunkt.
      **Prüfen** verlangt, dass die vorgegebenen Strecken wirklich zur fertigen Figur gehören.
    - **Zieh-Aufgaben** (siebzehn Stück, Gruppe *Ecke ziehen*): Die Figur ist schon fertig gespannt und
      hat an jeder Ecke einen **weißen Griff**. Die Aufgabe sagt, was daraus werden soll – aus dem
      Trapez ein Rechteck, ein gleichschenkliges Trapez oder ein Parallelogramm, aus dem
      Drachenviereck eine Raute, ein rechter Winkel im Dreieck, im Dreiecksgitter ein
      gleichseitiges Dreieck. **Elf davon** halten den **Flächeninhalt fest**: Die Figur soll anders
      aussehen, aber gleich groß bleiben – rechtwinkliges, spitzwinkliges und stumpfwinkliges
      Dreieck, Quadrat, Rechteck, Parallelogramm, Trapez, Drachenviereck und im Dreiecksgitter die
      Raute; bei zweien soll das Dreieck dabei zusätzlich gleichschenklig bzw. gleichseitig werden.
      Der Trick dahinter ist die **Scherung**: Die Ecke wandert parallel zu der Verbindung ihrer
      beiden Nachbarecken, beim Dreieck also parallel zur gegenüberliegenden Seite.
      Erlaubt ist **genau eine** bewegte Ecke; **Prüfen**
      sagt es, wenn noch nichts oder zu viel bewegt wurde. **Zurück** nimmt den letzten Zug
      zurück, **Leeren** stellt die Ausgangsfigur wieder her.
    - **Prüfen** meldet, ob eine der gespannten Figuren die Aufgabe erfüllt, und benennt sonst,
      was gespannt wurde; **Lösung** spannt eine mögliche Figur; **Zurück** nimmt den letzten Pin
      zurück (danach die letzte fertige Figur), **Fertig** schließt das Band, **Leeren** räumt das
      Brett (die Vorgabe bleibt). Im **⚙** lassen sich die Gitterlinien und die Angabe des
      Flächeninhalts abschalten.
    - Die **Rückmeldung** zur Aufgabe steht in einer eigenen Zeile **unter dem Brett**, nicht in
      der Bedienzeile – sie bleibt also auch in schmalen Fenstern ohne Scrollen sichtbar.
    - **Teilen** gibt Gitter, Größe und Aufgabe weiter – bei den Zieh-Aufgaben auch die
      Ausgangsfigur, sonst nicht die Figuren; die Klasse zeichnet selbst. In der geteilten Fassung fehlen die Reiter, **Lösung**, **⚙** und die Auswahlfelder.
- **Zufall** (Mathe & Physik, Würfel-Symbol mit fünf Augen): ein Werkzeug mit **sieben Reitern**.
  Die früheren Einzelwerkzeuge „Würfel" und „Glücksrad" stecken darin; **alte Tafelseiten werden beim
  Laden automatisch umgestellt** und öffnen gleich im passenden Reiter.
  Rechts oben in der Reiterzeile sitzen **Teilen (⇪), 🖼 Tafel, 📋 Kopieren und A− / A+**.
  Der QR-Code gibt den **Aufbau** weiter – Reiter, Würfel, Rad, Urne und der eingestellte
  Monte-Carlo-Versuch. **Gezählt wird auf dem Schülergerät von vorne**, die eigenen Ergebnisse der
  Lehrkraft gehen also nicht mit. **🖼 Tafel / 📋 Kopieren** legen den **offenen Reiter ohne die
  Bedienzeilen** als Bild daneben bzw. in die Zwischenablage. **A− / A+** ändern die Schriftgröße
  (9–30 px, wirkt auch auf die Beschriftung in den Zeichnungen); dieselbe Zeile steht im
  **Kontextmenü der Tafel** (mit Fett und Kursiv), und das Werkzeug hat jetzt den Umschalter
  **Benutzen / Bearbeiten** – im Benutzen-Modus bleiben nur die Reiter, die Bedienung und der
  Teilen-Knopf stehen, die vier Knöpfe rechts verschwinden. Der Aufbau samt Zählständen wird wie
  bisher **mit dem Projekt gespeichert**.
  - **Münze:** **1 bis 100 Würfe** auf einmal – die Anzahl lässt sich mit **−/+** ändern oder **direkt
    eintippen** – die Münzen erscheinen als goldenes **K** (Kopf) und
    silbernes **Z** (Zahl) und passen ihre Größe an die Anzahl an. Ein Knopf schaltet zwischen
    **fairer Münze (p = 0,5)** und **gezinkt**; dann lässt sich **p(Kopf)** frei einstellen (0,01 bis 0,99).
    Unter den Münzen stehen die Trefferzahlen und der Anteil Kopf, darunter eine **Gesamtzählung über
    alle Würfe** – so sieht man beim Weiterwerfen, wie sich die relative Häufigkeit der
    Wahrscheinlichkeit nähert. „↺ Zählung" setzt sie zurück.
  - **Würfel:** 1–6 Würfel mit wählbarer Seitenzahl (2–20), „Würfeln" rollt, Summe wird angezeigt.
    **Antippen eines Würfels wechselt seine Farbe** (durch eine Palette) – so kann man mehrere Würfel
    zur Unterscheidung einfärben; die Farben bleiben beim Würfeln erhalten. (Nur die **Würfelfläche**
    wird gefärbt, die Augen bleiben schwarz.)
  - **Glücksrad:** dreht auf einen zufälligen Sektor. **Anzahl der Sektoren sowie Beschriftung (Zahl)
    und Farbe je Sektor** lassen sich im **Kontextmenü** einstellen (die Zeile erscheint dort, sobald
    dieser Reiter offen ist). Der **Zeiger oben** ist rot mit weißem Saum und schwarzem Rand und sitzt
    über dem Radrand, damit auch von hinten im Klassenzimmer klar zu sehen ist, welcher Sektor getroffen wurde.
  - **Urne:** 2–20 Kugeln, **mit oder ohne Zurücklegen**, **1–8 Züge** (das sind die Plätze, auf die
    gezogen wird) und **Reihenfolge zählt / egal**. Die Kugeln lassen sich **nummerieren** (an/aus) und
    einfärben – ein Knopf schaltet zwischen **einfarbig, zwei, drei Farben und bunt**, einzelnes Antippen
    färbt eine Kugel um. „Ziehen" zieht Zug für Zug; ohne Zurücklegen blasst die gezogene Kugel in der
    Urne aus. **„Rechnung"** blendet die **Anzahl der möglichen Ziehungen** mit dem Rechenweg ein –
    je nach Einstellung N<sup>k</sup>, das fallende Produkt N · (N−1) · …, oder (bei egaler Reihenfolge)
    dasselbe Produkt **geteilt durch k!**; dazu werden die **k! Anordnungen derselben Ziehung** als kleine
    Kugelreihen **gezeigt**, damit sichtbar wird, warum geteilt wird. Für „mit Zurücklegen, Reihenfolge egal"
    erklärt das Fenster, warum das Teilen durch k! dort **nicht** passt, und rechnet mit „Sterne und Striche".
  - **Ohne Nummerierung** sind gleichfarbige Kugeln **nicht zu unterscheiden** – dann gibt es weniger
    Möglichkeiten, und das Fenster rechnet es vor: erst so, **als wären die Kugeln nummeriert**, dann
    werden die Vertauschungen gleichfarbiger Kugeln wieder **herausgeteilt**. Werden **alle** Kugeln
    gezogen (Reihenfolge zählt), steht dort der Klassiker: bei 3 blauen und 2 roten Kugeln
    5! = 120, geteilt durch 3! · 2! = 12, also **10** unterscheidbare Reihenfolgen – und das Fenster
    nennt es beim Namen: der **Binomialkoeffizient** C(5; 3). Zieht man nur einen Teil, steht die
    Rechnung **je Farbmuster** da (mit den Mustern als kleine Kugelreihen); ohne Reihenfolge werden
    schlicht die möglichen Farbmuster aufgezählt. Auch das Ergebnis der Ziehung erscheint dann als
    **Farbpunkte** statt als Zahlen.
  - **Ziehen und Verteilen:** zeigt die **zwei Sichtweisen auf dieselbe Rechnung** am Beispiel
    Schüler/Stühle. Bei **9 Schülern auf 5 Stühle** werden die Stühle der Reihe nach besetzt – für jeden
    wird ein Schüler **gezogen** (9 · 8 · 7 · 6 · 5). Bei **5 Schülern auf 9 Stühle** sucht sich jeder
    Schüler einen freien Stuhl, die Schüler werden also **verteilt** – und es steht dieselbe Rechnung da.
    Ein Knopf **„⇄ Rollen tauschen"** springt zwischen beiden Fällen, „▶ Ein Platz" spielt Schritt für
    Schritt durch (der Faktor jedes Schritts wächst im Produkt mit), „Rechnung" schreibt beide
    Sichtweisen untereinander. Merksatz im Fenster: gezogen wird immer aus der **größeren** Menge,
    die **kleinere** liefert die Plätze.
  - **Monte Carlo** (Mathe 8–11): fünf Simulationen in einer Auswahlliste. Gemeinsam ist allen:
    Der Zufall wird sehr oft befragt, und **neben der Schätzung steht immer der exakte Wert**
    (grün gestrichelt). Gesteuert wird mit **▶ Start/Pause** (Tempo 1, 10, 100 oder 1000 Versuche je Bild)
    und mit den Knöpfen **+1 · +10 · +100 · +1.000 · +10.000**, die eine feste Zahl Versuche auf einen
    Schlag dazunehmen; **↺** setzt die Zählung zurück. Alles steht **in einer Zeile** – erst wenn das
    Fenster zu schmal wird, rutscht *Start* in eine eigene Zeile darüber. **„log. Achse"** zeichnet die Versuchsachse
    logarithmisch – dann sieht man die wilden ersten Versuche und die späte Ruhe **auf einem Bild**.
    Unter jeder Simulation lässt sich ein **Kasten „Hintergrund und Theorie"** aufklappen (anfangs zu)
    mit Herleitung, Formeln, dem typischen Denkfehler und dem Lehrplanbezug.
    **„exakter Wert"** blendet den grünen Strich und die exakten Zahlen ein oder aus – bei **π** und
    beim **Gesetz der großen Zahlen** steht er von Anfang an da (er ist dort bekannt und der
    Vergleichspunkt), beim **Geburtstags-** und beim **Ziegenproblem** bleibt er zunächst verdeckt,
    damit die Klasse erst schätzt. Die Einstellung merkt sich jeder Versuch für sich.
    - **π bestimmen** (Jgst. 10): zufällige Punkte im Einheitsquadrat, grün im Viertelkreis, rot außerhalb.
      Der Anteil nähert sich π/4, also ist π ≈ 4 · Treffer/n. Daneben läuft die Schätzkurve mit.
      Angezeigt wird auch die **Abweichung** und die typische Streuung 1,64/√n – damit wird greifbar,
      dass der Fehler nur mit **1/√n** fällt (hundertmal so viele Punkte für eine weitere Ziffer).
      Im Theoriekasten steht dazu eine **Aufgabe**: Wie entscheidet man aus den beiden Zufallszahlen
      x und y, ob der Punkt grün oder rot zählt? Über den Satz des Pythagoras ist d = √(x² + y²),
      der Punkt zählt bei x² + y² ≤ 1 (die Wurzel darf entfallen, weil beide Seiten nicht negativ
      sind). Drei Punkte sind zum Rechnen angegeben – darunter einer, der **genau** auf dem Kreis
      liegt –, die **Lösung steht hinter einem Knopf**.
    - **Gesetz der großen Zahlen** (Jgst. 8): Münze (Kopf), Würfel (Sechs bzw. gerade Augenzahl) oder
      zwei Würfel (Summe 7). Links die Kurve der relativen Häufigkeit gegen p, **rechts das Histogramm
      aller Ergebnisse** – jeder Balken ist eine relative Häufigkeit, der grüne Strich darüber die
      Wahrscheinlichkeit; blau sind die Ergebnisse, die zum Ereignis gehören. Unter dem Bild stehen
      **relative und absolute Abweichung** nebeneinander: Die relative wird kleiner, die absolute
      |Treffer − n·p| wächst – der häufigste Irrtum beim Gesetz der großen Zahlen.
      **Die Verlaufskurve lässt sich senkrecht heranholen** (zwei Finger spreizen, am Rechner
      Mausrad; ein Finger verschiebt): Liegt die Linie nach vielen Tausend Versuchen scheinbar
      glatt auf p, zeigt der Ausschnitt, dass sie weiter schwankt – nur in einem immer schmaleren
      Band. Die Achsenbeschriftung bekommt dabei automatisch mehr Nachkommastellen. **„Ansicht"**
      (erscheint oben rechts im Diagramm, sobald ein Ausschnitt gewählt ist) oder ein **Doppeltipp**
      holt die ganze Höhe zurück. Das geht genauso bei den Kurven von π und Geburtstagsproblem;
      waagrecht stehen immer alle Versuche im Bild – dafür ist die logarithmische Achse da.
    - **Geburtstagsproblem** (Jgst. 10): 2 bis 80 Personen je Gruppe. Die letzte Gruppe steht als
      Punkte auf einem **Jahresring**, Doppelbelegungen rot. Die Kurve vergleicht den Anteil der
      Gruppen mit gleichem Geburtstag mit dem exakten Wert (bei 23 Personen 50,7 %); dazu die Zahl
      der **Paare**, die den Effekt erklärt (23 Personen → 253 Paare).
    - **Ziegenproblem** (Jgst. 11, als Einstieg ab 10): **3 bis 12 Türen**. Der Moderator kennt das Auto
      und öffnet alle Ziegentüren bis auf eine. Im Automatiklauf wird **jede Runde doppelt ausgewertet**
      – dieselbe Situation einmal geblieben, einmal gewechselt –, die beiden Balken laufen gegen
      1/t und (t−1)/t. Mit **„👆 selbst spielen"** spielt man eine Runde von Hand: Tür antippen,
      der Moderator öffnet, dann **Bleiben** oder **Wechseln** und die Auflösung mit 🚗 oder 🐐.
      Die drei Knöpfe liegen dabei **im Bild direkt unter den Türen**, nicht unten am Rand.
      Jede selbst gespielte Runde **zählt in dieselbe Statistik**, aber nur für die wirklich gespielte
      Strategie – darum stehen bei den Balken dann zwei verschiedene Rundenzahlen.
    - **Buffonsches Nadelproblem** (Vertiefung zu Jgst. 10): Nadeln der Länge l fallen auf Linien im
      Abstand d = 1 (l : d von 0,2 bis 1,0 einstellbar); grün sind die Nadeln, die eine Linie kreuzen.
      Daneben steht der **Ergebnisraum**: ein Rechteck, waagrecht die Winkelangabe, senkrecht der
      Abstand des Nadelmittelpunkts zur nächsten Linie (0 bis d/2). Jeder Wurf ist dort ein Punkt,
      die Treffer liegen **unter der Randkurve** x = (l/2)·sin φ – die Wahrscheinlichkeit ist also
      schlicht der Flächenanteil.
      Der eigentliche Zweck ist der Knopf **Modell**: Dieselbe Frage, aber drei verschiedene
      Annahmen darüber, was „zufällig" heißt (Bertrandsches Paradoxon). Weil immer
      P = (l/d)·E(sin φ) gilt, hängt alles am Mittelwert von sin φ:
      **φ gleichverteilt** → 2/π, Randkurve ist eine Sinuskurve, π ≈ 2·l·n/(d·k);
      **cos φ gleichverteilt** → π/4, Randkurve ist ein **Viertelkreis** (dieselbe Fläche wie in der
      π-Simulation), π ≈ 4·d·k/(l·n);
      **sin φ gleichverteilt** → ½, Randkurve ist eine Gerade, das Dreieck hat den Anteil ½ – **hier
      kommt π gar nicht mehr vor**. Gemessen mit je 100 000 Nadeln bei l = d: 0,6382 / 0,7846 / 0,5009
      gegen die exakten 0,6366 / 0,7854 / 0,5000. Physikalisch richtig ist für eine fallende Nadel
      das erste Modell (keine Richtung ist bevorzugt); die anderen sind nicht falsch gerechnet,
      sondern beschreiben einen anderen Zufall. Der Theoriekasten führt das aus.
  - **Galton** (Mathe 12, mit p = 0,5 schon ab Jgst. 10): ein **Galtonbrett** mit **3 bis 16 Reihen**
    und frei einstellbarem **p(rechts) von 5 % bis 95 %** in Fünferschritten. Oben das Nagelfeld,
    unten die **Fächer 0 bis n** als Histogramm.
    **„1 Kugel"** lässt eine einzelne Kugel fallen; ihr **Weg bleibt als blaue Linie stehen**, und
    unter dem Bild steht, wie oft sie nach rechts gefallen ist und in welches Fach sie kam – damit
    lässt sich ein einzelner Pfad in Ruhe besprechen. **„▶ Dauerfeuer"** schüttet Kugeln nach, das
    **Tempo** ist von 2 bis 150 Kugeln je Sekunde einstellbar (die Kugeln fallen dabei sichtbar
    durchs Feld); **+10 · +100 · +1.000** zählen sofort dazu, **↺** setzt zurück. Beim Reiterwechsel
    und beim Pausieren werden die noch fallenden Kugeln mitgezählt.
    **„Binomialverteilung"** legt den erwarteten Verlauf n · C(n;k) · p^k · (1−p)^(n−k) als
    **grünes Histogramm** über die Fächer: Die erwarteten Balken stehen breit im Hintergrund, die
    gezählten schmaler und blau davor – so verdeckt keines das andere. Mit wenigen Kugeln weichen
    sie stark ab, mit vielen fügen sie sich ein.
    **„Wege"** schreibt die Anzahl der Wege C(n;k) über jedes Fach, also zeilenweise das
    **Pascalsche Dreieck**: Die äußeren Fächer sind nicht deshalb leer, weil „rechts" seltener wäre,
    sondern weil nur ein einziger Weg dorthin führt. Dazu lassen sich die Wege in ein Fach
    **einzeln durchblättern**: Unter dem Brett stehen **◀ ▶** („Fach 5 · Weg 8 von 252 · 5× rechts"),
    am Rechner gehen auch die **Pfeiltasten** links/rechts; jede Entscheidung nach **rechts ist rot**
    markiert, die nach links grau. Ein anderes Fach wählt man durch **Antippen** des Fachs (es wird
    violett umrandet) oder mit den Pfeiltasten hoch/runter. Unter dem Bild stehen **Mittelwert und
    häufigstes Fach** neben **Erwartungswert n·p und Standardabweichung √(n·p·q)**
    (gemessen: 20 000 Kugeln bei n = 10, p = 0,2 → Mittelwert 2,01 gegen erwartete 2,00).
    Auch hier gibt es den aufklappbaren Kasten **„Hintergrund und Theorie"**.
- **Bruch** (Mathe & Physik): acht Reiter, jeweils als **Kreis oder Rechteck** (Knopf „◯ Kreis / ▭ Rechteck“),
  wahlweise **einfarbig, 🍕 Pizza** (Sauce, Käse, Peperoni, Kruste), **🍰 Kuchen** (Torte mit schmalem Guss-Rand,
  Sahnehäubchen mit Kirsche, Blechkuchen mit Guss und verteilten Früchten) **oder 🍫 Schokolade**
  (Kreis: **Schokokuchen** mit Schokoguss, Raspeln und Schokoröllchen am Rand; Rechteck: **Schokoladentafel**,
  deren geprägte Stücke sich nach dem **eingestellten Nenner** richten – jede Teilungslinie liegt auf einer Rille,
  die Reihen ergeben sich so, dass die Stücke etwa quadratisch bleiben) als Füllung der Anteile (Reiter „Intro“, „Darstellung“, „Verteilen“ und „Vergleichen“);
  Torte bzw. Pizza werden **als Ganzes** gestaltet, die Einteilung machen nur die Striche – so bleibt das Bild auch
  beim Erweitern ruhig,
  Schriftgröße über **A−/A+** und das Kontextmenü, **🖼 Tafel / 📋 Kopieren** als Bild.
  Alle Zahlenfelder (Zähler, Nenner, Erweitern/Kürzen, Anzahl der Personen und Stücke …) haben links und rechts
  einen **−/+ Knopf**, der den Wert um eins verkleinert bzw. vergrößert – so lässt sich alles mit dem Finger
  einstellen, ohne Tastatur.
  - **„Intro“ (1. Reiter, Startansicht):** nur das Ganze als Bild. Im Feld **„Ein Ganzes in … Teile teilen.“** wird die Anzahl der
    Teile eingestellt (1–24), die **Teilungslinien** erscheinen sofort. Durch **Antippen einzelner Stücke** wird
    ausgewählt, wie viel man davon nimmt – die Stücke werden hervorgehoben (bei Pizza/Kuchen wird der Belag
    sichtbar). **„zurücksetzen“** zeigt wieder das Ganze. Solange **nichts** gewählt ist, liegt das Ganze als **komplette Pizza, Torte oder Tafel Schokolade**
    da (mit den Teilungslinien); beim ersten Antippen bleibt nur dieses eine Stück übrig, jedes weitere Stück kommt
    dazu. Erst mit dem Haken **„Bruch anzeigen“** erscheinen unten
    der zugehörige **Bruch** und der Text „x von n Teilen“ – so entsteht der Bruch aus dem Bild.
  - **„Darstellung“ (2. Reiter):** Zähler und Nenner eingeben. Zunächst steht **nur der Bruch** groß in der Mitte
    (beim Erweitern als Kette, z. B. 1/2 = 2/4); erst mit dem Haken **„Darstellung“** erscheint das **Bild** mit
    gefüllten Teilen. Der **Dezimalwert** erscheint nur bei gesetztem Haken **„Dezimalbruch“**. **„Erweitern ·“**
    und **„Kürzen :“** mit frei wählbarer Zahl sowie **„ganz kürzen“** (größter gemeinsamer Teiler). Beim Erweitern
    bleiben die **ursprünglichen Teilungslinien dick** stehen – man sieht, dass der gefärbte Anteil gleich bleibt
    (z. B. 2/3 = 8/12). Lässt sich mit der Zahl nicht kürzen, erscheint ein Hinweis.
  - **„Anteile“ (3. Reiter):** **Anteil – das Ganze – Bruchteil**, mit zwei Unterbereichen (Auswahl links):
    **„Bruchteil gesucht“** (3/4 von 1 l = 750 ml) und **„Ganzes gesucht“** (3/8 sind 75 ct → das Ganze sind 200 ct).
    Das Wörtchen dazwischen – **„von“** bzw. **„sind“** – steht in der Bedienleiste **wie mit dem Textmarker
    hervorgehoben**, denn genau daran hängt, was gesucht ist.
    Das Ganze wird frei eingestellt: zuerst die **Größe** (Zeit, Masse, Volumen, Länge, Fläche, Geld), dann die
    **Maßzahl** (Komma erlaubt, z. B. 1,5) und danach die **Einheit** dieser Größe (z. B. d · h · min · s,
    t · kg · g · mg, hl · l · ml, km · m · cm · mm, km² · ha · a · m² · dm² · cm² · mm², € · ct) – im zweiten
    Unterbereich ist diese Eingabe der bekannte **Bruchteil**. Der Haken **„Veranschaulichung“** blendet die Bilder
    ein: **Uhr(en)** (Zeit – ein Zifferblatt steht immer für **eine Stunde** bzw. bei Tagen für einen Tag und bei
    Sekunden für eine Minute, die Uhr bleibt also ablesbar: 2 h ergeben **zwei** Zifferblätter, 90 min ein volles
    und ein halbes, 30 min die helle Halbscheibe bis zur 6 – der gefärbte Anteil endet dann genau auf der
    passenden Minutenmarke), **Wurst** (Masse), **Messbecher** mit beschrifteter Skala (Volumen), **Maßband** mit Skala
    (Länge), **Hunderterquadrat** (Fläche) oder **Geldschein** (Geld). In jedem Bild ist das Ganze durch **alle
    Teilungsstriche des Nenners** geteilt, sodass man den Bruch direkt abzählen kann; der Anteil ist kräftig
    gefärbt und eine rote gestrichelte Linie zeigt die Stelle.
    - **„Bruchteil gesucht“:** der **Dreisatz in Bildern** – erst das Ganze b/b mit seinem Wert, dann **ein Teil**
      1/b (Wert **: b**), dann der gesuchte Bruchteil a/b (Wert **· a**), z. B. 3/3 = 60 min → 1/3 = 20 min →
      2/3 = 40 min. Bei Zähler oder Nenner 1 entfällt der Zwischenschritt. Unter der Ergebniszeile stehen die
      **Fachbegriffe**: „Anteil“ unter dem Bruch, „das Ganze“ und „Bruchteil“ unter den beiden Größen
      (z. B. 3/4 · von · 600 ml · = · 450 ml).
    - **„Ganzes gesucht“:** der **Dreisatz in Bildern** – erst a/b mit dem bekannten Wert, dann **ein Teil** 1/b
      (Wert **: a**), dann das Ganze b/b (Wert **· b**), z. B. 3/8 = 75 ct → 1/8 = 25 ct → 8/8 = 200 ct.
      Bei Zähler 1 entfällt der Zwischenschritt.
    In **beiden** Unterbereichen erscheinen die Schritte **nacheinander** über die Knöpfe **„Schritt 1“** und
    **„Schritt 2“** (erneutes Antippen nimmt einen Schritt zurück); zuerst steht nur das Bekannte mit der Frage
    („Wie groß ist der Bruchteil?“ bzw. „Wie groß ist das Ganze?“), mit jedem Schritt kommen Bild, Wert und die
    passende Rechenzeile dazu. Bei der **Uhr** zeigt der erste Schritt nur das **Gegebene** (das Ganze bzw. den
    bekannten Bruchteil) ohne Teilungsstriche – sonst könnte man die Lösung am Zifferblatt ablesen; ab Schritt 1
    erscheint das Ganze mit seinen Teilen. Im ersten Schritt ist das Bild groß und zeigt bei Länge und Volumen auch die
    **Skala**; sobald mehrere Bilder nebeneinander stehen – und im Unterbereich „Ganzes gesucht“ immer, weil die
    Skala sonst die Lösung verriete – wird nur der Bruch im Bild gezeigt.
    Das Ergebnis erscheint in der Einheit, in der es **glatt aufgeht** – z. B. „2/3 von 1 h = 40 min“,
    „3/8 von 2 kg = 750 g“, „2/5 von 1 m² = 40 dm²“; geht es in keiner Einheit glatt auf, wird auf zwei Stellen
    gerundet und mit **≈** angezeigt. Der **Rechenweg** erscheint per Haken darunter, als durchgehende
    Gleichungskette: 3/8 von 2 kg = 2000 g : 8 · 3 = 250 g · 3 = 750 g bzw.
    1/8 sind 75 ct : 3 = 25 ct und 8/8 sind 25 ct · 8 = 200 ct. Rechnung und Ergebnissatz stehen **direkt unter
    der Veranschaulichung** und in gut lesbarer Schrift.
  - **„Verteilen“ (4. Reiter):** der Bruch als **Quotient** – „2 Ganze auf 3 Personen“. Über der Darstellung
    steht dazu „2 Ganze – jedes in 3 Teile geschnitten“. Oben liegen die
    Pizzen/Kuchen, jedes in so viele Teile geschnitten, wie es Personen gibt; unten stehen **leere Teller**.
    Die Teile lassen sich **mit dem Finger nach unten auf einen Teller ziehen** (der Teller wird beim Ziehen
    markiert); wer schon genug hat, bekommt nichts mehr – dann erscheint ein Hinweis. **„alles verteilen“** macht
    es in einem Schritt, **„↺“** setzt zurück. Jeder Teller zeigt seinen Anteil (z. B. 2/3), und ist alles gerecht
    verteilt, erscheint es grün. Unten steht die Rechnung, z. B. 2 : 3 = 2/3 oder 5 : 3 = 5/3 = 1 2/3.
  - **„Vergleichen“:** zwei Brüche mit einem **„?“** dazwischen – zunächst ohne Bild. Jeder Bruch lässt sich
    einzeln **erweitern** („links“/„rechts“ mit der Zahl daneben), bis der Vergleich klappt; dabei **bleiben die
    Bilder aus**, man sieht also nur, wie sich die Brüche ändern. Beim Erweitern steht oben in **zwei
    Zeilen** der **ursprüngliche** Bruch groß und darunter der **erweiterte** („= 4/6“); unter den
    Bildern stehen die Brüche nicht noch einmal – dort würden sie nur den Hinweis überdecken.
    **„👁 Bilder“** zeigt beide als Zeichnung –
    dann lässt sich auch ein Bild direkt **antippen**, um diesen Bruch zu erweitern. Je nach Lage hilft ein Hinweis weiter: gleiche Nenner (größerer Zähler gewinnt), **gleiche Zähler**
    (kleinerer Nenner gewinnt) oder gemeinsamer Nenner. **„Zeichen“** setzt schließlich **<, > oder =** ein.
  - **„+ und −“:** die drei Bilder stehen **nebeneinander** (1. Bruch + 2. Bruch = Ergebnis). Solange die Nenner
    verschieden sind, bleibt das Ergebnis ein gestricheltes „?“. Die beiden Summanden lassen sich **einzeln
    erweitern** – Bild antippen oder „links“/„rechts“ mit der Zahl daneben – bis ein **gemeinsamer Nenner**
    erreicht ist; dann erscheint das Ergebnis und der Rechenweg, z. B. 1/2 + 1/3 = 3/6 + 2/6 = 5/6. Beim Minus
    bleiben die weggenommenen Teile blass. „↺“ nimmt die Erweiterungen zurück.
  - **„· und :“:** Beim **Malnehmen** das Rechteckmodell – Breite in Nenner-Teile (blau) und Höhe in Nenner-Teile
    (rot); der violette Überschneidungsteil ist das Produkt. Beim **Teilen** dieselbe Zeichnung als
    **Umkehraufgabe**: Die Höhe ist der zweite Bruch, gesucht ist die **Breite x** mit x · c/d = a/b – der violette
    Bereich zeigt also den ersten Bruch, die Breite das Ergebnis (bei Ergebnissen über 1 mehrere Quadrate
    nebeneinander). Dazu der Rechenweg über den Kehrbruch.
  - **„Bruchzahl“ (ganz rechts):** zwei Unterpunkte (Auswahl links) – **„Bruch zeigen“** (wie bisher) und
    **„Wert ablesen“**: Der Zahlenstrahl wird über **von**, **bis** und die **Unterteilung** („in … Teile“ je
    Einheit) eingestellt; ein **roter Pfeil** lässt sich mit dem Finger verschieben und rastet auf den
    Teilstrichen ein. Der Haken **„Wert anzeigen“** gilt für **beide** Unterpunkte: beim Ablesen erscheint der
    Wert als Bruch über dem Pfeil (darunter je nach Haken die **gekürzte Form**, die **gemischte Zahl** und der
    **Dezimalbruch**; auch negative Bereiche, z. B. −1 bis 1: −2/4 = −1/2 = −0,5), beim „Bruch zeigen“ die
    **blaue Markierung samt Bruch** – ohne Haken ist nur der leere Zahlenstrahl zu sehen.
    Im Unterpunkt „Bruch zeigen“ (Länge des Strahls über **„Zahlenstrahl bis“**): der Bruch als **Zahl auf dem Zahlenstrahl** – Teilstriche im Nenner-Takt,
    der Anteil von 0 bis zum Bruch ist farbig, die Marke sitzt auf dem Zahlenstrahl, und die **1 ist rot und
    fett hervorgehoben** (das Ganze). „bis“ stellt ein, wie weit
    der Strahl reicht (auch für unechte Brüche wie 7/3); per Haken erscheinen die **gemischte Zahl** (7/3 = 2 1/3)
    und der **Dezimalbruch**. So wird sichtbar: Ein Bruch ist nicht nur ein Anteil, sondern auch eine Zahl.
- **Stellenwerttafel** (Mathe & Physik): umschaltbar **Zahl** oder – aus der Auswahlliste
  **„Größen"** – **Längen / Flächen / Volumen / Massen / Zeit / Geld** mit den
  üblichen Einheiten. Die Größen stecken in **einer Liste**, damit die Knopfzeile oben kurz
  bleibt; die gewählte Größe steht blau darin, bei **„Zahl"** zeigt die Liste „Größen …". Ziffern eintippen; ein Tipp auf eine Einheit **verschiebt das Komma** (Umrechnung) –
  **Komma und die zugehörige Einheit werden rot hervorgehoben**. Unten rechts: **A−/A+** für die Schriftgröße (auch im Kontextmenü) sowie **🖼 Tafel / 📋 Kopieren** – die Tafel (ohne Löschknöpfe) als Bild neben das Werkzeug legen bzw. in die Zwischenablage kopieren. Mit **„＋ Zeile"** lassen sich
  weitere Zahlen-Zeilen hinzufügen; jede Zeile zeigt ihren Wert in der gewählten Einheit –
  **so groß wie die Ziffern in der Tafel**, damit er auch von hinten zu lesen ist. Die Schriftgröße im Kontextmenü vergrößert jetzt auch **Zellenbreite und -höhe**. Neue Kategorie **„Zahl"**: Stellen vor dem Komma **E, Z, H, T, ZT, HT, M** (Einer bis Millionen), nach dem Komma **z, h, t, zt** (Zehntel bis Zehntausendstel); das Komma sitzt fest hinter den Einern. „Zahl" steht als eigener Knopf ganz links, davon rechts die Liste „Größen".
  - **Welche Stellen die Tafel zeigt (⚙ Einstellungen):** Neben dem **„?"** sitzt ein **Zahnrad**.
    Dort steht für **jede Größe und für „Zahl"** eine Zeile **„von … bis …"** – damit lässt sich die
    Tafel auf das kürzen, was in der Stunde gebraucht wird, oder weit nach oben und unten
    erweitern. Zur Auswahl stehen:
    **Zahl** von **Brd** (Billiarde) über **HB · ZB · B · HMrd · ZMrd · Mrd · HM · ZM · M** bis zum
    **Millionstel**, **Längen** von **km** bis **nm** (mm → **µm** → **nm**, je drei Ziffern),
    **Volumen** von **km³** über hm³ und **dam³** bis mm³, **Massen** von **Mt** über **kt** und t
    bis **µg**, **Zeit** ab **Jahren** (1 a = 365 d; dann bekommt die Tage-Spalte drei Ziffern und
    nimmt Werte bis 364) bis zur Hundertstelsekunde, **Geld** von **1 Billion €** bis zum
    **0,1 ct** (Standard: 1 Billion € bis **1 ct**). Bei den **Längen** sagt ein drittes Feld,
    **wie viele Ziffern die größte Einheit** bekommt – mit **4 Stellen** reicht die Tafel
    **bis 9999 km**. **Standard ist
    der gewohnte Bereich**; „Standard wiederherstellen" holt ihn zurück. Die Wahl merkt sich der
    Browser und wird mit dem Projekt gespeichert. Ändert man den Bereich der Größe, die gerade in
    der Tafel steht, **fangen ihre Zeilen leer an** – die Ziffern würden sonst plötzlich etwas
    anderes bedeuten. Ist eine Einheit die **größte** der Tafel, bleibt sie frei eintippbar (ohne
    Stunden-Spalte sind auch **70 min** möglich). Im Zahl-Modus schaltet der Button **„%-Komma"** ein zweites (blaues) Komma an der Hundertstel-Stelle ein – dann erscheinen nach dem = beide Darstellungen, z. B. **1,025 = 102,5 %**. Bei „Zahl" reichen die Nachkommastellen jetzt bis **ht** und **m**. Tippt man auf eine Stelle (z. B. h), werden **die Zellen dieser und aller Stellen links davon grün unterstrichen** (die Kopfzeile bleibt unverändert). Erneutes Tippen hebt die Markierung auf.
  - **Drei Eingabewege (v999):** Nicht mehr nur Ziffern in die Tafel – **rechts lässt sich auch der Dezimalbruch
    schreiben**, und bei eingeschaltetem **„Bruch"** zusätzlich **Zähler und Nenner**. Was geschrieben wird, ist die
    Quelle; die beiden anderen Darstellungen rechnen sich daraus aus. Das **Auge** verdeckt genau die beiden
    anderen – damit wird jede Richtung zur Aufgabe: „0,375 – trage es in die Tafel ein", „3/8 – wie heißt der
    Dezimalbruch?" oder umgekehrt. Ein Tipp in die Tafel macht sie wieder zur Quelle.
    Der Knopf **„Bruch"** steht jetzt **immer** zur Verfügung (vorher erst nach dem Antippen einer Stelle); ohne
    Markierung nimmt der Bruch so viele Nachkommastellen, wie wirklich belegt sind (0,25 = 25/100). Mit Markierung
    legt die angetippte Stelle den Nenner fest (h → 100, t → 1000 …) – und **die Nullen der Stufenzahl im Nenner
    werden grün unterstrichen**, genauso wie die Dezimalen in der Tafel: drei Dezimalen, drei Nullen.
    Seit v1002 ist der Dreiklang vollständig: Grün sind **nur die Dezimalen** (die Stellen ab den Einern gehören
    nicht dazu, sie zählen beim Nenner nicht mit), und **auch im Dezimalbruch** stehen die Dezimalen grün
    unterstrichen – mit **ergänzten Endnullen**, damit es so viele sind, wie die Markierung verlangt
    (bei Tausendsteln wird aus 0,5 die Zahl 0,500 = 500/1000). Hat die Zahl mehr Stellen als markiert, ist nur der
    markierte Teil grün (0,1234 bei Hundertsteln → nur „12").
    Passt ein Bruch nicht genau in die Tafel (1/3), steht ein **≈** davor; die Ziffern werden dabei **abgeschnitten,
    nicht gerundet**, damit jede angezeigte Stelle stimmt (1/6 → 0,166666 statt 0,166667).
  - **„Weg zum Dezimalbruch" (v999):** zeigt, wie aus dem Bruch eine Stufenzahl im Nenner wird. Gesucht ist immer die
    **kleinste** Stufenzahl – deshalb wird **gekürzt, wo das geht**, und nur erweitert, wo es nicht anders geht
    (500/1000 = 5/10 „: 100 gekürzt", 3/4 = 75/100 „· 25 erweitert"). Geht beides nicht in einem Schritt, führt
    der Weg über den ganz gekürzten Bruch (6/8 = 3/4 = 75/100, weil der direkte Faktor 12,5 wäre).
    **Bricht der Dezimalbruch nicht ab**, steht darunter die **schriftliche Division**, Zeile für Zeile eingerückt
    wie an der Tafel; die **Periode ist grün und überstrichen**, und beim wiederkehrenden Rest steht
    „↑ derselbe Rest – ab hier wiederholt sich alles".
    Die Division rechnet höchstens **40 Stellen** weit (`DIV_MAX`). Ist die Periode länger – 1/47 hat 46 Stellen –,
    endet sie mit „…" und dem Hinweis, dass noch kein Rest doppelt aufgetreten ist; sonst sähe sie aus wie ein
    abbrechender Dezimalbruch (v1001).
  - **Beispiele (v999):** unten neben „＋ Zeile" eine Auswahlliste mit erprobten Beispielen. Sie **richtet sich nach
    der Größe und danach, was eingeschaltet ist**: bei „Zahl" Stellenwerte und Dezimalbrüche, bei den Größen das
    Umwandeln, bei **Runden** Rundungsaufgaben mit passender Stelle (darunter „Knapp daneben": 0,96 – 0,94 – 0,95),
    bei **Zehnerpotenz** Millionen, Tausender, Tausendstel und Zehntausendstel, bei **Bruch** das Umwandeln in beide
    Richtungen, Erweitern, Kürzen, **gemischte Zahlen** und periodische Brüche.
  - **Gemischte Zahlen (v1000):** Ist bei „Zahl" der **Bruch** eingeschaltet, erscheint der Knopf
    **„gemischte Zahl"** (bei den Größen heißt derselbe Knopf weiter „gemischte Einheiten"). Er zeigt zu einem
    **unechten Bruch** die gemischte Schreibweise: **1,5 = 3/2 = 1½ = 15/10**. Bei einem echten Bruch steht dort
    nichts, bei einem ganzzahligen nur die ganze Zahl (4/2 = 2). Dazu das Beispiel **„Gemischte Zahlen"**
    (3/2, 7/4, 11/5).
    Die Knopfzeile **bricht jetzt um**, statt waagerecht zu scrollen – bei schmalem Fenster lag das Zahnrad sonst
    außerhalb; auf dem iPad quer (1180 px) bleibt sie einzeilig.
  - **Zeit** (Spalten **d · h · min · s** mit je zwei Ziffern, dazu **1/10 s** und **1/100 s**)
    rechnet nicht in Zehnern, sondern mit 24 und 60 – deshalb gibt es hier **kein Komma** in der
    Tafel: Ein Tipp auf eine Einheit sagt, **in welcher Einheit** der Wert herauskommen soll
    (2 h 15 min 30,5 s = **2,25847 h** = **8130,5 s**).
    In **Minuten** und **Sekunden** sind nur Werte von **0 bis 59** möglich: Eine zu große Ziffer
    wird nicht übernommen, das Feld leuchtet kurz **rot** und es erscheint der Hinweis
    „Minuten: nur Werte von 0 bis 59 – 60 Minuten sind 1 Stunde" (entsprechend bei den Sekunden).
    Stunden bleiben frei eintippbar, damit auch **70 h** (ohne Tage-Spalte) möglich sind.
  - **Geld** (Spalten **€** und **ct**): Alle Euro-Stellen stehen unter dem einen Kopf **„€"**,
    die beiden Cent-Stellen unter **„ct"** – dazwischen das rote Komma. Damit die lange Euro-Zahl
    lesbar bleibt, trennt **alle drei Stellen ein feiner Strich** die Tausender
    (1 234 567). Standard ist der Bereich **1 Billion € bis 1 ct**; in den **⚙ Einstellungen**
    lässt er sich kürzen (z. B. **1000 € bis 1 ct**) oder um die **Zehntelcent** erweitern – für
    **Tankpreise** wie **1,739 €** (dann steht rechts der eigene Kopf **1/10 ct**). Ein Tipp auf
    **„ct"** rechnet um: **12,34 € = 1234 ct**; mit **„gemischte Einheiten"** steht daneben
    **12 € 34 ct** (mit Zehntelcent: 1 € 73,9 ct). **Runden** und **Zehnerpotenz** gelten hier wie
    bei den anderen Größen – z. B. auf **Zehnercent** runden: 12,34 € ≈ **12,3 €**.
  - **Ergebnis verdecken (👁):** Links vor jeder Zeile steht ein **Auge** – ein Tipp **verdeckt den
    Wert** dieser Zeile, an seiner Stelle steht ein **„?" im gestrichelten Kästchen**. So lassen sich
    die eingetippten Ziffern als **Aufgabe** stellen und die Ergebnisse erst später einblenden; das
    Auge in der **Kopfzeile** verdeckt bzw. zeigt **alle Zeilen auf einmal**. Verdeckt leuchtet das
    Auge **blau**, sichtbar ist es grau – dieselbe Bedienung wie beim **Funktionsplotter**. Im Bild
    (**🖼 Tafel / 📋 Kopieren**) bleiben die Augen weg, das „?" einer verdeckten Zeile aber stehen.
  - **„Nullen ergänzen"** schreibt in **jede leere Stelle eine Null** – und unterscheidet dabei
    zwei Sorten: **Nötige Nullen stehen schwarz** wie die eingetippten Ziffern, **überflüssige
    grau**. Nötig ist eine Null, die eine **Stelle besetzt** – zwischen der ersten Ziffer und dem
    Komma (**500**) und zwischen dem Komma und der letzten Ziffer (**0,05**), dazu die **Null vor
    dem Komma**, damit die Zahl nicht mit dem Komma anfängt. Überflüssig sind die **führenden**
    Nullen vor der ersten und die **angehängten** hinter der letzten Ziffer (`0 0 0 5 0 0` bei
    5 cm). Die Nullen stehen nur im Bild – am Wert ändert sich nichts, eine leere Stelle zählt
    ohnehin als null –, und welche Null nötig ist, rechnet das Werkzeug nach jeder Eingabe neu.
    Bei **Zeit** gibt es kein Komma; dort hält eine Null nur **zwischen zwei Ziffern** eine Stelle.
  - **„Runden"** sperrt das Eintippen: Die Ziffern bleiben stehen, und ein Tipp auf eine Stelle
    sagt, **auf welche Stelle gerundet** werden soll – sie wird **lila** hervorgehoben. Rechts steht
    dann statt des Dezimalbruchs der **gerundete Wert mit gewelltem Gleichheitszeichen**
    (`1,76 m` → auf dm: **≈ 1,8 m**, auf m: **≈ 2 m**; `9,8 m` → **≈ 10 m**, der Übertrag läuft also
    notfalls über die Tafel hinaus). Gerundet wird nach der Schulregel: ab **5** wird aufgerundet.
    Bei **Zeit** wird in der Stelle selbst gerundet, nicht in Zehnern (1 h 30 min 40 s → auf
    Minuten **≈ 1,51667 h** = 1 h 31 min, auf Zehnerminuten **≈ 1,5 h**). Ein zweiter Tipp auf die
    Stelle nimmt die Markierung zurück, ein Tipp auf **„Runden"** gibt die Tafel wieder frei.
    In den **⚙ Einstellungen** lässt sich dazuschalten, dass auch die **entscheidende Ziffer**
    hervorgehoben wird – die Stelle rechts neben der Rundungsstelle – und dass hinter dem Wert
    **„aufrunden"** bzw. **„abrunden"** steht. Bei **Zeit** entscheidet nicht eine einzelne Ziffer,
    sondern der Rest (1 h 30 min → **aufrunden**); dort steht nur das Wort.
  - **„Zehnerpotenz"** arbeitet wie „Runden": Das Eintippen ist gesperrt, und ein Tipp sagt,
    welche Stelle als **Einerstelle** gelten soll – sie wird **gelb** hervorgehoben. Rechts steht
    der Wert dann als **Zahl mal Zehnerpotenz**: `1,76 m` mit **dm** als Einerstelle ist
    **17,6 · 10⁻¹ m**, mit **m** **1,76 · 10⁰ m**, mit **cm** **176 · 10⁻² m**, mit **km**
    **0,00176 · 10³ m**; bei „Zahl" (347 mit H als Einerstelle) **3,47 · 10²**. Die Hochzahl sagt
    also, **um wie viele Stellen** die angetippte Stelle von der Einerstelle der gewählten Einheit
    weg liegt. „Runden" und „Zehnerpotenz" lassen sich **zusammen** einschalten: Dann steht der
    **gerundete** Wert als Zehnerpotenz (1,76 m, auf m gerundet, mit dm als Einerstelle:
    **≈ 20 · 10⁻¹ m**). Weil beide eine Stelle markieren, sagt der **Ring um den Knopf**, welche
    Stelle der nächste Tipp setzt; ein Tipp auf den anderen Knopf schaltet um, ein Tipp auf den
    Knopf, der schon dran ist, schaltet ihn aus. Die Knöpfe tragen dabei die **Farbe ihrer
    Markierung** (Runden lila, Zehnerpotenz gelb). Bei **Zeit** gibt es die Zehnerpotenz nicht,
    dort wird nicht in Zehnern gerechnet.
  - **„gemischte Einheiten"** zeigt den Wert zusätzlich **blau** in den eingetippten Einheiten:
    **1,25 m = 1 m 2 dm 5 cm**, **1,5 kg = 1 kg 500 g**, **8130,5 s = 2 h 15 min 30,5 s**
    (Zehntel und Hundertstel hängen dabei als Nachkommastellen an den Sekunden).
    (Bei der Kategorie „Zahl" entfällt der Knopf.)
- **Einheitskreis** (Mathe & Physik): interaktiver Einheitskreis, Schriftgröße mit **A−/A+** direkt im
  Werkzeug (rechts unten) oder im **Kontextmenü** (＋/−, fett, kursiv). **🖼 Tafel / 📋 Kopieren**: Kreis samt
  Werten (ohne Bedienknöpfe) als Bild neben das Werkzeug legen bzw. in die Zwischenablage kopieren.
  **⤴ Teilen** gibt die eingestellte Ansicht (Modus, Winkel bzw. Wert, sichtbare Größen, Einrasten,
  Bogenmaß, gezeigte Lösungswinkel) als **QR-Code** an die Klasse. Bedienen über „Objekt bedienen".
  Alle diese Knöpfe (Einrasten · Besondere Winkel · Bogenmaß · Teilen · 🖼 Tafel · 📋 Kopieren · A−/A+)
  stehen in einer **Kopfzeile über die ganze Breite des Werkzeugs**; wird das Werkzeugfenster schmal,
  bricht sie in eine zweite Zeile um, statt seitlich gescrollt werden zu müssen. Zwei Modi:
  - **Winkel → Werte:** Punkt P auf dem Kreis ziehen (oder irgendwo in die Kreisfläche tippen), Winkel
    eintippen (auch im Bogenmaß, z. B. `2π/3`) oder per Schieberegler. Angezeigt werden **sin α (rot)**,
    **cos α (blau)** und **tan α (grün, Abschnitt auf der Tangente x = 1)** – jeweils mit den Knöpfen
    ein-/ausblendbar – als Strecken im Kreis und als Werte, bei besonderen Winkeln **exakt**
    (z. B. ½√3 ≈ 0,866; tan 90° „nicht definiert"), dazu der Quadrant mit den Vorzeichen.
  - **Wert → Winkel:** sin, cos oder tan wählen, Wert eintippen (`0,5`, `1/2`, `½√3`, `-√2/2` …) oder den
    farbigen Anfasser auf der Achse bzw. Tangente ziehen → beide Winkel **α₁, α₂ im Bereich
    0° ≤ α < 360°** in Grad und Bogenmaß, mit Punkten P₁, P₂ im Kreis und Symmetrie-Hinweis; bei
    |sin α| > 1 bzw. |cos α| > 1 „keine Lösung".
    **α₁** und **α₂** stehen – genau wie sin α, cos α und tan α im anderen Modus – als **anklickbare
    farbige Knöpfe** vor ihrem Wert (α₁ orange, α₂ violett; ausgeschaltet blass). Erst ein Tipp darauf
    zeigt den Winkel im Kreis – mit Schenkel, Winkelbogen, Beschriftung, Punkt P₁ bzw. P₂ und der farbigen
    Strecke für sin bzw. cos. **Beide Knöpfe sind zunächst aus**, der Wert selbst (gestrichelte Linie
    bzw. Abschnitt auf der Tangente) ist aber sofort zu sehen – so lässt sich erst fragen „Welche Winkel
    passen?" und dann Lösung für Lösung aufdecken. Die berechneten Winkel stehen unabhängig davon im
    Fenster rechts.
  - **Einrasten:** besondere Winkel (Vielfache von 30° und 45°) und die zugehörigen Werte
    (0, ±½, ±½√2, ±½√3, ±1; bei tan 0, ±⅓√3, ±1, ±√3) rasten beim Ziehen ein; ohne Einrasten ganze Grad
    bzw. Hundertstel. **Besondere Winkel** markiert diese am Kreis, **Bogenmaß** beschriftet sie mit π.
- **Wärme und Teilchen** (Mathe & Physik, Symbol: ein Thermometer): zwei Teile zur Wärmelehre, die
  mit dem **Umschalter oben links** („Erwärmen" / „Mischen") gewechselt werden – er steht in der
  Werkzeugleiste und spart die eigene Reiterzeile.
  - **Erwärmen und Abkühlen:** die **Erwärmungskurve** T(t) bei fester Heizleistung – mit den
    **Haltepunkten** beim Schmelzen und Sieden, an denen die Temperatur stehen bleibt, obwohl
    weiter geheizt wird. Die Kurve **steht nicht von Anfang an da**, sondern **entsteht als Spur
    des Punktes**: Gezeichnet wird nur das Stück, das schon durchfahren ist – so lässt sich erst
    fragen, wie es weitergeht. Beim Kühlen wächst die Spur von rechts nach links; „Anfang" (↺),
    ein anderer Stoff, eine andere Masse oder Starttemperatur und jede Vorlage fangen die Spur
    wieder neu an. Einstellbar sind **Stoff** (Wasser, **Luft**, Ethanol, Eisen, Aluminium,
    **Kohlenstoffdioxid**, **Helium**, **Schwefel**, **Brom**, **Quecksilber**, Kupfer, Blei,
    Speiseöl), **Masse**, **Starttemperatur** und **Leistung** (in dieser Reihenfolge,
    weil man erst sagt, wo man anfängt, und dann, wie stark geheizt wird). Die Kurve beginnt in dem
    **Aggregatzustand, der zur Starttemperatur gehört**: Wasser bei −20 °C als Eis, bei 20 °C als
    Wasser, Luft gleich als Gas – es kommen nur die Abschnitte oberhalb der Starttemperatur vor.
    **Kohlenstoffdioxid** hat einen **eigenen Abschnitt**: Bei Normaldruck wird es gar nicht
    flüssig, sondern geht bei −78,5 °C unmittelbar vom festen in den gasförmigen Zustand über
    (**Sublimation**, 571 kJ/kg). Statt zweier Haltepunkte gibt es also nur einen, im
    Teilchenmodell fehlt die Flüssigkeit, und die Gleichung heißt *sublimieren: E = q · m*.
    Bei **Helium** ist zu bedenken, dass es bei Normaldruck überhaupt nicht fest wird – der
    Schmelzpunkt bei −272,2 °C gilt erst unter etwa 25 bar; die Kurve rechnet ihn trotzdem mit.
  - **Der Leistungsregler ist der Start:** Ein **Schieberegler** stellt die Leistung ein – **nach
    rechts heizen** (Flamme), **nach links kühlen** (Schneeflocken), und **in der Mitte rastet er
    bei 0 W ein**: Dann steht alles still, ohne Flamme. Einen Start-Knopf gibt es beim Erwärmen
    nicht, auch keinen für die Heizung – es ändert sich alles durch Heizen, Kühlen und den Stempel.
    **Frisch eingefügt steht der Regler auf 0 W**, auf der Tafel genauso wie in der einzelnen Seite:
    Das Werkzeug fängt nie von selbst an zu heizen, der Versuch beginnt erst, wenn jemand den Regler
    anfasst oder eine Vorlage lädt.
    Der Regler steht **logarithmisch von 1 W bis 50 kW** (sonst wäre unten nichts einzustellen);
    die Zahl daneben lässt sich antippen und frei eingeben. Beim Kühlen läuft derselbe Versuch
    rückwärts: Der Dampf kondensiert und das Wasser erstarrt – die Haltepunkte sind dieselben. Die
    Raststelle **behält die Stelle**, man kann also bis zur Hälfte heizen, anhalten und von dort
    wieder abkühlen. Am Ende des Diagramms bleibt der Versuch stehen und sagt es.
    **Mehr Leistung heißt auch schneller:** Die Darstellung läuft im **Zeitraffer** (eine runde
    Zehnerpotenz, die in der Achsenbeschriftung steht), so dass 0,5 kg Wasser bei 500 W rund 31 s
    dauern, bei 2000 W noch 8 s – echte 52 min wären es ohne Raffer. Eine Marke wandert über die
    Kurve und zeigt Temperatur, zugeführte Energie und Dauer.
  - **Die Achse unten** zeigt immer die **zugeführte Energie**. Eine Zeitachse wäre bei 0 W gar
    nicht definiert und mit dem Stempel sogar falsch, denn die Arbeit am Gas steckt Energie hinein,
    ohne dass Zeit vergeht. Die **Dauer** steht trotzdem dabei – in der Marke und bei den
    Gleichungen –, solange nur geheizt wird. Nebenbei sieht man so unmittelbar, **wie viel Energie**
    jeder Abschnitt braucht: Das Sieden ist das mit Abstand breiteste Stück.
  - **Innere Energie (Knopf „Energie"):** ein **waagerechter Balken unmittelbar unter der
    Achse**, in derselben Skala – die Achse ist ja nichts anderes als die zugeführte Energie.
    Marke und Balken laufen deshalb zusammen, eine gestrichelte Linie verbindet beide. Er zeigt,
    dass die innere Energie **auch dann weiter wächst, wenn die Temperatur stehen bleibt**: Beim
    Sieden von 0,5 kg Wasser läuft er von 398 kJ auf 1526 kJ, während das Thermometer die ganze
    Zeit 100 °C zeigt. Feine Striche markieren die Grenzen der Abschnitte; am Ende der Füllung
    steht der Wert und, falls mit dem Stempel gearbeitet wurde, die **Arbeit**.
  - **Stempel (Knopf „Stempel"):** ein Kolben von oben, der am Griff **hineingedrückt und wieder
    herausgezogen** wird. Damit gibt es die **zweite Möglichkeit, die innere Energie zu ändern** –
    nicht Wärme zuführen, sondern **Arbeit verrichten**: W = p · ΔV wandert an dieselbe Stelle wie
    die Heizenergie, der Versuch rückt um W/P vor, Temperatur und Druck steigen. Beispiel aus der
    Vorlage *Luft erhitzen* (0,05 kg Luft, 42 l, 20 °C): 40 % Weg hinein sind **2,3 kJ Arbeit**,
    die Luft wird **65,9 °C** warm und der Druck steigt von 100 auf **193 kPa**; herausgezogen
    steht alles wieder bei 20 °C (gemessene Abweichung 0,1 %). **Flüssigkeiten und Festkörper**
    lassen sich nicht zusammendrücken – dort setzt der Stempel nur auf und verrichtet keine Arbeit;
    am rechten Rand des Diagramms bleibt er stehen, weil die innere Energie dort nicht weiter kann.
    Das Hineindrücken sieht man an **drei Stellen zugleich**: Die Marke im Diagramm wandert nach
    rechts und oben, der Energiebalken wächst mit, und die **Gasteilchen werden schneller** (gemessen
    von 20 auf 33 Bildpunkte je Sekunde). Dass der Kasten dabei schrumpft, wird herausgerechnet –
    sonst sähen die Teilchen trotz höherer Temperatur langsamer aus.
    Mit **ausgeschalteter Heizung** sieht man den Fall sauber: Vorlage *Nur Arbeit, keine Wärme* –
    0,05 kg Luft, kein Feuer, nur drücken, und die Temperatur steigt trotzdem (35 % Weg hinein sind
    1,9 kJ Arbeit, 20 °C → 58,2 °C, 100 → 174 kPa).
  - **Messgeräte (Knopf „Messgeräte"):** **Thermometer** und **Druckmessgerät** im Teilchenmodell.
    Der Druck wird aus p · V = m · R_s · T bestimmt; das Gefäß ist so groß gedacht, dass der Stoff
    als Gas bei der Starttemperatur gerade unter 1 bar steht. Damit sieht man beides: Beim
    **Erhitzen von Luft** steigt der Druck allein durch die Temperatur (20 °C → 140 °C ergibt
    100 kPa → 141 kPa), beim **Hineindrücken** steigen Druck und Temperatur zusammen. Die Werte
    sind qualitativ gemeint.
  - **Teilchenmodell:** daneben ein großer Kasten mit **160 Teilchen**, die zeigen, was gerade
    passiert – im Gitter schwingend (fest), dicht durcheinander (flüssig) oder frei fliegend
    (gasförmig). Im **festen** Zustand zittert dabei jedes Teilchen **für sich** um seinen
    Gitterplatz – ein gemeinsames Schwingen sähe aus wie eine Welle und wäre viel zu geordnet –,
    und je näher der Schmelzpunkt kommt, desto heftiger: gemessen 2,1 ‰ der Kastenbreite bei
    −19,6 °C, 7,7 ‰ bei −10 °C und 13,8 ‰ kurz vor 0 °C. Die **Farbe sagt den Aggregatzustand**:
    dunkel im Gitter, in der Stofffarbe flüssig, hell und durchscheinend als Gas. Beim Schmelzen und Sieden wechseln sie **nach und
    nach** hinüber, so dass man sieht, wofür die Energie während des Haltepunkts gebraucht wird;
    die Bewegung wird mit der Temperatur schneller.
    Beim Sieden sinkt der **Flüssigkeitsspiegel**, und die flüssigen Teilchen bleiben darunter.
    Ist der Stempel aktiv, wird **nur das Gas** zusammengedrückt; Flüssigkeit und Festkörper
    bleiben unten liegen.
    Unter dem Kasten steht, **womit** gearbeitet wird: beim Heizen eine **Flamme**, beim Kühlen
    **Schneeflocken**.
  - **Mischungstemperatur:** zwei Behälter mit Stoff, Masse und Temperatur; **Start** schüttet sie
    zusammen – die beiden leeren sich, die Mischung füllt sich und zeigt **T_M**. Beispiel: 0,5 kg
    Eisen mit 300 °C in 2 kg Wasser mit 20 °C ergibt **27,5 °C** – daran sieht man, wie viel mehr
    Wärme Wasser aufnimmt.
  - **Gleichungen** in drei Stufen (aus, Formeln, mit Zahlen): im ersten Reiter je Abschnitt
    **E = c · m · ΔT** bzw. **E = q · m** mit Werten, Energie und Dauer sowie die Summe; im zweiten
    **abgegebene Wärme = aufgenommene Wärme** und daraus T_M.
  - **Vorlagen** (der Knopf steht **ganz rechts neben dem „?"**, wie beim Stoß-Werkzeug, und nur im
    Bearbeiten-Modus): Eis schmilzt und Wasser siedet, Ein Liter Wasser kochen, Wasserdampf kühlt ab,
    **Trockeneis sublimiert** (0,2 kg Kohlenstoffdioxid ab −100 °C: 5,2 kJ zum Erwärmen,
    114,2 kJ zum Sublimieren, zusammen 126 kJ – der Haltepunkt frisst fast alles),
    Blei schmelzen, Eisen glühen, **Schwefel schmelzen** (0,2 kg, Haltepunkte bei 115 °C und
    445 °C, zusammen 386 kJ), **Brom verdampft** (0,1 kg; Brom ist bei Zimmertemperatur flüssig und
    siedet schon bei 58,8 °C – die Kurve beginnt deshalb flüssig, und am Manometer sieht man, wie
    der Druck beim Verdampfen steigt), **Luft erhitzen** und **Nur Arbeit, keine Wärme** (beide bringen Balken,
    Stempel und Messgeräte gleich mit), Heißes Wasser abkühlen, Eisen ins Wasser, Gleiche Massen.
    Dazu **Schrift A−/A+**, **Bild → Tafel**, **Kopieren** und **Teilen (QR-Code)**.
- **Stoßvorgänge** (Mathe & Physik, Symbol: zwei Kugeln mit Pfeil): zwei Körper stoßen zusammen –
  **1D** auf einer Bahn wie auf der Luftkissenbahn oder **2D** in der Fläche wie auf dem Billardtisch,
  **elastisch** oder **unelastisch**, mit Werten, Vektorpfeilen, Aufnahme und Stroboskopbild.
  - **Aufstellen:** Mit dem Finger wird der Körper **hingestellt** – in 2D stellt man damit ein,
    **wie mittig** der Stoß wird.
  - **Geschwindigkeit:** Am runden **Griff an der Spitze des Geschwindigkeitspfeils** ziehen: Die
    Länge gibt den Betrag, die Richtung die Richtung (in 1D nur nach links oder rechts, höchstens
    15 m/s). Steht ein Körper still, sitzt der Griff dicht neben ihm – von dort zieht man den Pfeil
    heraus. Der Wert erscheint beim Ziehen daneben und steht auch in der Zeile unter den Knöpfen,
    wo er sich eintippen lässt; dort steht ebenso die **Masse** (0,05 bis 50 kg; der Radius wächst
    mit der dritten Wurzel der Masse, beide Körper haben also dieselbe Dichte). Damit die Spitze
    dem Finger nicht davonläuft, hängt die Pfeillänge an festen Stufen und steht während des
    Ziehens ganz still. Aufgestellt und eingestellt wird nur im Stand, danach führt „Anfang" (↺)
    wieder dorthin zurück.
  - **Vorlagen:** die klassischen Aufgaben auf Knopfdruck – gleiche Massen mit ruhendem Partner
    (die Geschwindigkeiten tauschen), leicht gegen schwer und umgekehrt, gegeneinander, die
    unelastischen Fälle (zusammen weiter, beide bleiben stehen, Auffahrunfall) und drei schiefe
    Stöße in der Fläche, darunter der Klassiker **gleiche Massen: die Bahnen stehen danach
    senkrecht aufeinander**.
  - **Kein Stoß:** Führen die eingestellten Werte zu keinem Zusammenstoß, steht das über dem Bild –
    mit dem Grund: Sie bewegen sich nicht aufeinander zu, sie fliegen aneinander vorbei oder sie
    treffen sich erst weit außerhalb.
  - **Ablauf:** „Start" lässt den Stoß laufen (und heißt beim Laufen „Pause"); „Start",
    „Beenden" und „Anfang" stehen links fest und scrollen nie weg. **Tempo** (1:1 bis 1:8) steht
    unten neben der Wiedergabe und macht Zeitlupe daraus – beim Ablauf wie beim Abspielen. Der
    Ablauf **endet, sobald beide** Körper die Bahn bzw. die Fläche verlassen haben; einer allein
    reicht nicht. Weil das bei sehr kleinen Geschwindigkeiten dauern kann, steht neben „Start"
    der Knopf **„Beenden"**: Er schließt den Ablauf **hier und jetzt** ab – die Aufnahme bleibt
    stehen, Wiedergabe, Stroboskop und „Auswerten" stehen sofort bereit. Er erscheint nur,
    solange ein Ablauf läuft oder angehalten ist.
  - **Stoßrechnung:** Der Zeitpunkt der Berührung wird **ausgerechnet** und nicht gesucht – deshalb
    liegt im Mitschnitt genau eine Probe im Augenblick des Stoßes, egal wie schnell die Körper sind.
    **Elastisch** werden nur die Anteile längs der Verbindungslinie der Mittelpunkte getauscht
    (zentral in 1D, schief in 2D); **unelastisch** bekommen beide die Schwerpunktsgeschwindigkeit und
    fahren zusammen weiter. Der **Impuls bleibt in beiden Fällen** erhalten, die kinetische Energie
    nur beim elastischen Stoß.
  - **„Anzeigen":** Ein einziger Knopf öffnet das Menü mit allem, was eingeblendet werden kann –
    oben die **Werte** für die Tabelle (v, p, E), darunter die **Pfeile** (v, p und die Änderung Δ).
    Er bleibt auch im **Benutzen-Modus** erreichbar, ebenso **1D/2D** und **elastisch/unelastisch**:
    Diese vier Umschalter gehören zum Vorführen und stehen deshalb immer in der Leiste.
  - **Wertetabelle:** Sie steht in einem **eigenen Feld** – in **1D unter** dem Stoßfenster, in
    **2D rechts daneben** – und lässt sich dort **für sich scrollen**. Die **Stoßfläche hat
    Vorrang**: Wird das Fenster klein, gibt die Tabelle nach und scrollt, statt der Fläche die
    Höhe zu nehmen. Je Größe eine Zeile **vorher** und eine **nachher**, für jeden Körper und
    **zusammen**; in 2D steht in jeder Zelle der **Betrag**, und unter „Anzeigen" lassen sich die
    **Komponenten x | y** dazuschalten (beides zusammen geht auch – dann steht der Betrag klein
    darunter). Voreingestellt ist der Betrag allein, damit die Tabelle schmal bleibt.
    Die Spalte **„zusammen" gibt es auch bei v** – dort sieht man, dass die Summe vorher und
    nachher **nicht** gleich ist, während sie beim Impuls gleich bleibt. Beim unelastischen Stoß
    kommt die Zeile **„davon E<sub>i</sub>"** dazu (innere Energie) – das, was die kinetische
    Energie verloren hat. Die **Einheiten** schreibt die erste Spalte nur auf Wunsch mit
    (**„Einheiten dazuschreiben"** unter „Anzeigen"); ohne sie bleibt sie schmal, und der Platz
    gehört den Zahlen.
  - **Pfeile:** „v" und „p" zeichnen die Vektoren an den Körpern und zusätzlich an der
    **Stoßstelle**: blass gestrichelt der Wert **vorher**, durchgezogen **nachher** (v₁′). „Änderung"
    hängt **Δv** bzw. **Δp** an – in 2D als Verbindung von der Spitze des Vorher-Pfeils zur Spitze
    des Nachher-Pfeils, in 1D als eigener Pfeil darunter. Die Pfeillängen richten sich nach dem
    größten vorkommenden Wert, Geschwindigkeit und Impuls haben dabei getrennte Maßstäbe. Sind
    **beide Arten** eingeblendet, bekommt die zweite eine eigene Spur – sonst lägen die Pfeile
    genau übereinander und man wüsste beim Anfassen nicht, welchen man erwischt.
  - **„Auswerten" – Pfeile anfassen und ergänzen:** Sobald der Stoß gelaufen ist, erscheint in der
    Leiste der Knopf **„Auswerten"**. Ist er an, lässt sich **jeder Pfeil an der Stoßstelle anfassen**:
    Eine **Kopie** folgt dem Finger, und legt man sie richtig an einen anderen Pfeil, **rastet sie
    ein und das fehlende Stück wird ergänzt**:
    - **Fuß an Fuß**, derselbe Körper, vorher und nachher → **Δp₁** bzw. **Δv₁** (und genauso für
      Körper 2). So sieht man, dass **Δv₁ und Δv₂ verschieden** sind, **Δp₁ und Δp₂** aber
      entgegengesetzt gleich.
    - **Spitze an Fuß**, beide Körper zur selben Zeit → **p₁ + p₂ = p gesamt**, einmal vorher und
      einmal nachher – beide Male derselbe Pfeil.
    - Dasselbe geht mit den **Geschwindigkeiten**: **v₁ + v₂** lässt sich genauso aneinanderhängen –
      und vorher und nachher kommt **nicht** dasselbe heraus. Genau daran sieht man, dass es
      **keine Erhaltung der Geschwindigkeit** gibt; der Summenpfeil hat deshalb eine eigene Farbe
      und nicht die des Impulses.
    Eingerastet wird auch an **anderen Kopien**: Zieht man erst eine Kopie in eine freie Ecke und
    hängt die zweite dort an, lässt sich die **ganze Konstruktion am ersten Pfeil verschieben** –
    die angehängten gehen mit. **Mehrere Auswertungen nebeneinander** gehen ohne weiteres: Am
    Original entsteht **jedes Mal eine neue Kopie**, auch wenn dort schon eine liegt, und Fertiges
    bleibt stehen (hat man etwa p₁ + p₂ gebaut, geht Δp₁ gleich daneben). Blendet man eine
    Pfeilart aus, **ruhen** ihre Kopien nur und sind wieder da, sobald man sie einblendet. Ein
    **Tipp auf eine Kopie** entfernt sie, **„Kopien entfernen"** unter „Anzeigen" räumt alle weg.
    Solange „Auswerten" an ist, stehen in der Leiste außerdem **↶ Zurück** (nimmt den letzten
    Schritt der Auswertung zurück – Ziehen, Einrasten, Entfernen) und **🗑 Zurücksetzen** (räumt
    die ganze Auswertung weg; auch das holt „Zurück" wieder). Während der Auswertung stehen die
    **Körper fest** (mit ↺ geht es zurück an den Anfang); ist „Auswerten" aus, liegen auch die
    Pfeile fest.
  - **Auswertung im Stroboskopbild:** Schaltet man nach der Auswertung auf **Stroboskop**, bleibt
    die Konstruktion stehen – sie liegt über dem Stroboskopbild und lässt sich dort **weiter
    verschieben**. In 1D sitzen die Pfeile in der **Zeile des Stoßes**, in 2D an der Stoßstelle.
    **„Bild → Tafel", „Kopieren" und „Speichern" nehmen genau das auf, was man sieht** – Aufnahme
    und eigene Auswertung in einem Bild.
  - **Auswertung – fertig gezeichnet:** Unter **„Anzeigen → Auswertung"** lassen sich zwei fertige
    Bilder einblenden: **Geschwindigkeiten zusammen** und **Impulse zusammen**. In jedem stehen
    zwei Ketten untereinander – **vorher** und **nachher** – mit der Summe als Zahl daneben: Beim
    Impuls steht beide Male **dasselbe**, bei der Geschwindigkeit nicht. Beide sind **von Haus aus
    aus**, denn meist will man selbst auswerten; beim **Teilen per QR-Code** bleiben sie aus, damit
    die Klasse selbst konstruiert.
  - **Start und Wiedergabe:** „Start" oben lässt den Stoß **wirklich ablaufen** und zeichnet ihn
    dabei von selbst auf – einen Aufnahmeknopf braucht es nicht. Das **▶** unten bei „Wiedergabe"
    spielt diesen **Mitschnitt noch einmal ab**, der Regler daneben sucht jede Stelle.
  - **Stroboskopbild:** macht aus der Aufnahme ein Bild mit **gleichmäßigen Blitzen**. Anzahl und
    zeitlicher Abstand lassen sich mit − und + bei „Blitze" **auch im Nachhinein** ändern; beides
    steht nebeneinander („7 · je 0,71 s"), denn das eine ergibt das andere. Der **Zeitpunkt des Stoßes ist immer ein Blitz**: Der Abstand wird so gedehnt, dass
    zwischen Anfang und Stoß ganze Schritte liegen – das Bild beginnt trotzdem bei t = 0. In **1D**
    steht jeder Blitz in einer eigenen Zeile mit seiner Zeit (Zeit nach unten – das ist das
    x-t-Bild des Stoßes), in **2D** stehen die Bilder in der Fläche, mit Zeitmarken und gepunkteter
    Bahn. **Speichern** legt das Bild als PNG-Datei ab; daneben liegen **Bild → Tafel** und
    **Kopieren**, dazu **Teilen (QR-Code)**.
  - **Grenzen:** Die Körper sind Massenpunkte mit Radius; **Drehung** (Drall) beim schiefen Stoß,
    Reibung und Rollen kommen nicht vor. Beim unelastischen Stoß in 2D fahren beide deshalb genau
    mit der Schwerpunktsgeschwindigkeit weiter, statt sich dabei zu drehen.
- **Energieumwandlung** (Mathe & Physik, Symbol: ein großes **E**): eine ganze
  **Umwandlungskette** aus **Reservoiren** und **Wandlern**, mit Animation, Zeitregler, Verlusten und
  den Gleichungen dazu.
  - **Reservoire:** Jedes steht für eine Energieform; sein **Füllstand** zeigt die Energie. Die für
    die Form **charakteristische Größe** bestimmt ihn: Höhe **h**, Geschwindigkeit **v**, Dehnung
    **s**, Temperaturanstieg **ΔT**, umgewandelte Masse **m**, Ladung **Q**, Dauer **t**,
    Massendefekt **Δm**. Dazu kommen die festen Größen (Masse, Federhärte, Spannung,
    Wärmekapazität …), die beim Umwandeln gleich bleiben. Energieformen: **Höhenenergie**
    (E = m·g·h), **kinetische Energie** (E = ½·m·v²), **Spannenergie** (E = ½·D·s²), **innere
    Energie** als **Temperatur** (E = c·m·ΔT), als **Aggregatzustand** (E = q·m) und **chemisch**
    (E = H·m), **elektrische Energie** (E = U·Q), **Strahlungsenergie** (E = P·t) und
    **Kernenergie** (E = Δm·c²).
  - **Mehrere Reservoire je Stufe:** Der Knopf **Reservoir** stellt bis zu drei übereinander – am
    Anfang **addieren** sich ihre Energien (im Bild mit **+** und der Zeile E_ges = E₁ + E₂).
    Dasselbe geht bei **jeder späteren Stufe**, und dort entsteht genau der Fall „auf halber Höhe":
    Bei den oberen Reservoiren stellt man die charakteristische Größe ein (etwa die **Resthöhe**
    h = 2 m), sie holen sich dafür ihren Anteil, und das **unterste bekommt den Rest**. Beispiel:
    Ein Stein mit 2 kg fällt aus 5 m (98,1 J); gibt man der Höhenenergie noch h = 2 m (39,24 J),
    bleiben 58,86 J Bewegungsenergie – **v = 7,67 m/s**, also genau √(2·g·3 m). Die Gleichungen
    zeigen das als **E₁ = m·g·h**, **E₂ = E_zu − E₁** und **v = √(2·E/m)**.
  - **Wandler:** **Umwandlung** hängt einen Wandler mit neuem Reservoir an – Fallen, **Pendeln**
    (abwärts und aufwärts), **Jojo**, schiefe Ebene (hinunter und hinauf), Flaschenzug, Hebel,
    Katapult, Armbrust, Feder, Trampolin, Gummiseil, Generator, **Windrad**, Motor, **E-Bike**,
    Lampe, **Glühbirne**, **Fön**, Solarzelle, Reibung, Feuer, Heizplatte, **Kühlschrank**,
    **Dampfmaschine**, Schmelzen/Verdampfen, Batterie, Akku laden, Verbrennungsmotor, Muskel,
    Kernreaktor oder ein frei wählbarer Wandler. Jeder bringt seine **Energieform am Ausgang** und einen
    **Wirkungsgrad** als Anhaltswert mit.
  - **Wandler mit zwei Ausgängen:** **Glühbirne** (5 % Strahlungsenergie, der Rest innere Energie)
    und **Fön** (10 % Bewegungsenergie des Luftstroms, der Rest Wärme) legen gleich **zwei
    Reservoire** an: Das obere bekommt seinen festen Anteil, das untere den Rest. Beim Wechsel auf
    einen Wandler mit nur einem Ausgang verschwindet das zusätzliche Reservoir wieder – ein selbst
    angelegtes bleibt dagegen stehen.
  - **Kühlschrank:** Er **transportiert** Wärme, statt sie zu erzeugen. Das zeigt die gleichnamige
    Vorlage: Am Anfang stehen zwei Reservoire – die **elektrische Energie** und die **innere
    Energie des Kühlguts** –, und beide zusammen landen in der **Küche**. So wird sichtbar, dass
    hinten mehr Wärme herauskommt, als der Strom liefert.
  - **Zeitregler und „Ablauf":** Der Regler schiebt die Energie durch die Kette. Dabei **leert sich
    das vordere Reservoir, während sich das hintere füllt** – und die charakteristischen Größen
    laufen mit: Beim Fall sinkt **h** von 5 m auf 0, während **v** auf 9,9 m/s steigt. **Ablauf**
    macht dasselbe von allein (rund 1,8 s je Umwandlung), **Anfang** stellt zurück. Auf dem Pfeil
    fließen dabei Energiepunkte mit.
  - **Verluste:** Der Schalter schaltet die **Energieentwertung** ein. Dann zweigt bei jeder
    Umwandlung ein gestrichelter Pfeil nach unten ab und füllt ein graues Reservoir **„entwertet"**;
    der **Wirkungsgrad** ist je Wandler einstellbar (Vorgabe aus der Literatur, z. B. Glühlampe 10 %,
    Generator 90 %).
  - **Gleichungen:** Der Knopf schaltet in drei Stufen – aus, **Formeln** (nur mit Variablen) und
    **mit Zahlen**. Unter jeder Stufe stehen dann die Formel der Energieform, die Umwandlung und die
    **Umkehrung** zur charakteristischen Größe (v = √(2·E/m)).
    Die **Umwandlung** steht zweifach da: einmal als Energiebilanz (**E_zu = η · E_ab**) und einmal
    **mit den Formeln beider Energieformen** – also der Ansatz, den man an der Tafel hinschreibt:
    `½ · m · v² = m · g · h`, darunter mit den bekannten Werten
    `½ · 2 kg · v² = 2 kg · 9,81 m/s² · 5 m`. Mit Verlusten steht das η mit drin
    (`½ · m · v² = η · m · g · h`), und bei **mehreren Reservoiren** wird daraus die gewohnte
    Energieerhaltungsgleichung `m · g · h₂ + ½ · m · v² = m · g · h₁` – kommt dieselbe Energieform
    auf beiden Seiten vor, bekommt ihre Größe dafür eine **Nummer**.
    Die Zeilen zu den einzelnen Reservoiren zeigen die Werte des **aktuellen** Standes – wer den
    Zeitregler bewegt, sieht sie mitlaufen; die Umwandlungsgleichung beschreibt dagegen immer den
    **ganzen** Schritt.
  - **Vorlagen:** Fallender Stein, Pendel, Katapult, Wasserkraftwerk, **Windrad**,
    **Dampfmaschine**, Auto bremst, Wasserkocher, Eis schmilzt, Taschenlampe, Solarlampe,
    Kernkraftwerk, **Kühlschrank**, **Glühbirne**, Zwei Reservoire, leeres Blatt.
    Die **Dampfmaschine** zeigt, wie wenig von der Kohle als Bewegung ankommt: 10 g Steinkohle
    (30 MJ/kg) sind 300 kJ, das Feuer gibt 270 kJ an das Wasser weiter, und von denen werden
    **27 kJ** Bewegung – der Rest, 243 kJ, steht als entwertete Energie daneben. Beim **Pendel** sieht man an der Höhe, was die Verluste ausmachen: Aus 0,40 m
    werden nach Hin- und Rückweg 0,37 m (98 % · 95 %).
  - Antippen wählt ein Reservoir oder einen Wandler aus; alles Weitere steht dann in der zweiten
    Zeile (Energieform, Größen mit − / + oder durch Antippen des Wertes eingeben, Löschen).
    Dazu **Zurück/Vor**, **Schrift A−/A+**, **Bild → Tafel**, **Kopieren** und **Teilen (QR-Code)**.
- **Astronomie** (Mathe & Physik): fünf Reiter – ein **Sonnensystem in 3D** und die vier klassischen
  **geometrischen Entfernungsbestimmungen**. Alles wird im Browser gerechnet, mit den **mittleren
  Bahnelementen für J2000** und der Mittelpunktsgleichung in erster Näherung – also mit Ellipsen,
  aber ohne die Störungen der Körper untereinander. **Sonnenwenden und Venustransite** treffen damit
  auf Minuten genau (8.6.2004 und 6.6.2012 jeweils auf die Minute), **Finsternisse, Mondphasen und
  die Mars-Opposition** auf wenige Stunden. Die Infozeile unter dem Bild nennt Datum, Jahreszeit,
  Mondphase, Winkelabstände und Entfernungen – groß genug für die letzte Reihe.
  - **Sonnensystem:** Sonne, Merkur, Venus, Erde, Mond und Mars mit ihren wahren Umlaufzeiten und
    Neigungen (Merkur ist nur mit Bewegung und Bahn dabei – seine stark elliptische Bahn liegt sichtbar
    außermittig um die Sonne).
    Die Bedienung steht in zwei Zeilen: oben **Zeit und Ereignis** (die Zeitbedienung bleibt fest
    stehen), darunter die **Ansicht** – Standort, Blickziel, Darstellung, Bezug, zweites Fenster und
    der Knopf **Anzeigen**, hinter dem alle Einblendungen als Häkchenliste stehen (die Zahl am Knopf
    sagt, wie viel gerade eingeblendet ist). Die Liste ist in **vier Abschnitte** gegliedert –
    ganz oben die **Himmelskörper**, darunter **Bahnen und Ebenen**, **Erde, Ort und Himmel** und das
    **Weltbild des Ptolemäus** – und das Feld bleibt ganz im Fenster, der letzte Eintrag wird also
    nicht mehr vom unteren Rand abgeschnitten. Bei jedem Himmelskörper steht links der Haken für den
    **Körper** und rechts daneben einer für seine **Bahn**: Mond, Merkur, Venus und Mars lassen sich
    so einzeln wegschalten – der Körper, seine Bahnkurve oder beides. **alle Bahnkurven** ist der
    Hauptschalter darüber; ist er aus, verschwinden auch die Bahnen von Erde und Sonne, und die
    einzelnen Haken stehen blass da, weil sie dann nichts bewirken. Sie zählen nicht in die Zahl am
    Knopf mit – sie gehören zum Körper darüber. Jeder Grundfall schaltet einzeln abgeschaltete Bahnen
    wieder ein, damit ein gewähltes Ereignis immer vollständig beginnt. **▶** startet die Zeit, **Tempo** sagt, wie viel Modellzeit auf eine Sekunde kommt (von Minuten bis
    zu Jahren je Sekunde); **Echtzeit** zeigt, wie langsam der Himmel wirklich ist. **⏪ und ⏩** gehen
    **einen Schritt** zurück oder vor – ein Schritt ist so viel, wie eine Sekunde Lauf bringen würde.
    **Zeitlupe** stellt das Tempo auf das zuletzt gewählte Ereignis ein: bei einer Finsternis rund zehn
    Minuten je Sekunde, bei den Mondphasen ein halber Tag, bei der Marsschleife drei Tage; ohne
    gewähltes Ereignis ein Fünfundzwanzigstel des eingestellten Tempos. Weil die Einzelschritte am
    Tempo hängen, werden sie in der Zeitlupe ebenso fein.
  - **Drei Darstellungen** (Auswahlliste): **maßstabsgetreu** zeigt die wahren Größen – die Körper sind
    winzige Punkte, genau das ist die Aussage; ein dünner Ring hilft, sie zu finden. **anschaulich**
    vergrößert Sonne (20-fach), Planeten (600-fach) und die Mondbahn (40-fach), damit im Überblick
    etwas zu sehen ist; Schatten gibt es dann keine. **Schattenmodell** überhöht alles **quer zur
    Richtung zur Sonne** mit demselben, im ⚙ einstellbaren Faktor (Standard 6-fach): Erde und Mond
    werden größer, die **Schattenkegel dicker** und die **Mondbahn stärker geneigt** (28° statt 5,1°).
    Längs der Achse bleibt alles wahr – deshalb stimmen die Verhältnisse weiter: Der Kernschatten der
    Erde reicht 3,6 Mondbahnradien weit, der Kernschatten des Mondes endet gerade bei der Erde, und
    der Mond passt genauso in den Erdschatten wie in Wirklichkeit (2,65 Mondradien breit). Weil auch
    seine Abweichung von der Erdbahnebene mit überhöht wird, gibt es die **Finsternisse zu denselben
    Zeiten** – im Bild dauern sie nur länger. So lässt sich der **kegelförmige Schattenraum** wirklich
    zeigen: Kernschatten und Halbschatten sind beschriftet, und wer selbst im Kernschatten steht,
    wirft keinen eigenen mehr. Vom Körper aus wird immer maßstabsgetreu gezeigt: Am Himmel messen
    Sonne und Mond ohnehin ihr halbes Grad.
  - **Standort:** **außen** (ziehen = drehen, zwei Finger = zoomen) oder auf **Sonne, Erde, Mond**;
    dazu die Liste **Blick auf** (Sonne, Erde, Mond, Venus, Mars). Von der Erde auf den Mond zeigt die
    **Mondphase**, auf die Sonne den **Venustransit** und eine **Sonnenfinsternis**, auf Mars seine
    **Schleifenbahn** vor den Sternen. Auf der Erde steht man dabei auf dem Punkt der Oberfläche, der
    dem Mondschatten am nächsten liegt – bei einer Finsternis also dort, wo man sie sieht.
  - **Am Ort (Blick in den Himmel):** Der Standort **am Ort** stellt einen auf den Boden eines Ortes –
    voreingestellt **Amberg**, daneben eine Liste von Burghausen über Rom und Nordkap bis Sydney. Dann liegt der **Horizont**
    waagrecht im Bild, unten stehen die **Himmelsrichtungen**, und mit dem Finger dreht man sich um die
    eigene Achse; die Erde dreht sich richtig mit, Sonne, Mond und Sterne gehen auf und unter. Mit
    **Ebenen** erscheinen die **Ekliptik** und die zwölf **Tierkreiszeichen** (die 30°-Abschnitte ab
    dem Frühlingspunkt – sie liegen heute nicht mehr über den gleichnamigen Sternbildern), mit
    **Bahnen** zusätzlich der **Tagbogen** von Sonne und Mond. So wird unmittelbar sichtbar, warum die
    Sonne im Sommer hoch und im Winter flach steht. Der **Mond** wird dabei größer gezeichnet, als er am
    Himmel erscheint – mit seinem halben Grad wäre von der Phase nichts zu sehen –, seine **Lage stimmt
    aber**: Die helle Seite zeigt genau dorthin, wo die Sonne steht, auch wenn sie schon untergegangen
    ist. Beim Hineinzoomen bekommt er wieder sein wahres Maß, und dicht bei der Sonne (Finsternis)
    bleibt er ohnehin maßstabsgetreu. Der gewählte Ort ist auch **auf der Erdkugel
    markiert**, wenn man von außen auf sie schaut – und im zweiten Fenster lässt sich beides
    nebeneinanderlegen.
  - **Horizontkuppel:** Der Schalter **Horizont** legt die Halbkugel des von dort sichtbaren Himmels
    über den Ort – mit Himmelsrichtungen am Rand, Höhenkreisen bei 30° und 60° und dem Zenit obenauf.
    Von außen sieht man damit auf einen Blick, was über und was unter dem Horizont steht. Der **Radius**
    ist daneben einstellbar (in Erdradien, 0,6 bis 100): Bei **60** reicht die Kuppel bis zur Mondbahn –
    liegt der Mond dann innerhalb, steht er am Ort gerade über dem Horizont. Ihr **Fuß steht auf der
    gezeichneten Erdoberfläche am Ort** – auch dort, wo die Erde zum Hinsehen vergrößert gezeichnet wird
    (maßstabsgetreu und im Schattenmodell lag er vorher im Erdmittelpunkt, die Kuppel steckte dann in der
    Kugel). **Bahnen auf der Kuppel** haben eigene Schalter – **Sonne**, **Mond**, **Planeten** –,
    unabhängig voneinander und unabhängig von den Bahnkurven im Raum; unter dem Horizont bleibt eine
    Lücke. **Strahl zum Ort** zieht von jedem eingeblendeten Körper eine gestrichelte Linie bis zum
    Ort selbst – bei der Sonne reicht sie weit über den Bildrand hinaus. An ihrem Winkel zum Horizont
    sieht man, wie hoch die Sonne dort gerade steht und warum sie im Winter so flach einfällt. **Dreht sich mit der Erde** schaltet die **Tagesdrehung** ab: Dann bleibt die Kuppel so
    stehen, wie der Himmel über dem Ort zu der mit **Richtung** gewählten **Uhrzeit** steht, und der Ort
    wandert im Lauf des Tages auf seiner Bahn darunter hindurch – so sieht man, dass sich nicht der
    Himmel dreht, sondern die Erde unter ihm. Oben im Untermenü stehen zwei Haken für das, was auf die
    Kuppel gezeichnet wird: **Ekliptik mit Tierkreis** – die Bahn der Sonne am Himmel und die zwölf
    Zeichen, **ohne** dass dafür die ganze Sonnenbahnebene im Raum eingeblendet werden müsste – und
    der **Himmelsäquator**. Beide gelten nur für die Kuppel; für den Blick vom Ort gibt es sie
    weiterhin unter *Anzeigen*. Dazu sitzen Sonne und Mond als Punkte dort, wo sie an diesem Himmel gerade
    stehen, mit gestrichelter Sichtlinie zum Körper. So sieht man von außen, was der Beobachter am Boden
    gerade über sich hat – und warum die Sonne im Winter einen so flachen Bogen zieht. Kuppel und Boden
    sind **durchsichtig** gezeichnet, sonst bliebe verborgen, was in ihnen steckt; wie durchsichtig,
    steht im ⚙ (Standard 80 %).
  - **Ortsliste statt Knopf:** In der Standortzeile steht die **Ortsliste** an der Stelle des früheren
    Knopfes „am Ort": Wer dort einen Ort wählt, steht sofort auf ihm, und im Feld steht sein Name. Von
    einem anderen Standort aus zeigt sie **„Ort wählen … (Amberg)"** – also den Ort, für den Marke,
    Kuppel und Bahn gerade gelten.
  - **Himmelsäquator** (zweimal: unter *Anzeigen* für den Blick vom Ort, im Untermenü der
    Horizontkuppel für die Kuppel): Die Ebene senkrecht zur Erdachse, an den Himmel verlängert – der
    Himmel über dem Erdäquator. Er steht am Ort im Süden genau **90° minus Breite** hoch (in Amberg 40,6°, am Pol
    0°), geht **im Osten auf und im Westen unter** und schneidet die Ekliptik im **Frühlings- und im
    Herbstpunkt**; der Winkel zwischen beiden ist die Schiefe der Erdachse.
  - **Planeten einzeln ausblenden:** **Merkur**, **Venus** und **Mars** lassen sich unter *Anzeigen*
    jeder für sich wegschalten – der Körper, seine Bahn oder beides; bei Mondphasen und Finsternissen
    stören sie im Bild nur.
  - **heliozentrisch oder geozentrisch:** Das Umschalten ändert nur, **wer stillsteht**. Geozentrisch
    läuft die Sonne um die Erde, und die Bahnen von Venus und Mars bekommen **Schleifen** – dieselbe
    Bewegung, anderer Bezugspunkt. Genau diese Schleifen beschrieb Ptolemäus mit Epizykeln.
  - **Deferent und Epizykel** (unter *Anzeigen* einschaltbar, nur geozentrisch): Jeder Planet sitzt am Ende zweier
    Arme – der erste führt von der Erde zum Mittelpunkt des Epizykels, der auf dem gestrichelten
    **Deferenten** wandert, der zweite von dort zum Planeten auf dem durchgezogenen **Epizykel**. Bei
    **Merkur und Venus** trägt der Deferent die Sonne und der Epizykel ist die Planetenbahn, beim
    **Mars** ist es umgekehrt: Deferent die Marsbahn, Epizykel die **Erdbahn** – deshalb wird er
    rückläufig, wenn die Erde ihn überholt. Die beiden Arme enden **genau** beim gezeichneten Planeten,
    denn geozentrischer Ort = (Planet − Sonne) + (Sonne − Erde).
  - **Bahnen, Ebenen, Schatten, Sterne** lassen sich einzeln einblenden. Die drei **Ebenen**
    haben **je einen eigenen Schalter** und **je einen Regler für die Größe** der Scheibe (30 bis
    300 %), so dass man sie einzeln zeigen und so groß machen kann, wie es zum Bild passt:
    die **Sonnenbahnebene** (heliozentrisch die Erdbahnebene, am Ort die **Ekliptik** mit dem
    Tierkreis), die **Mondbahnebene** und die **Äquatorebene der Erde**. Sind die beiden
    *Bahn*ebenen eingeblendet, erscheint zusätzlich die
    **Knotenlinie** – sie ist die Schnittgerade der beiden Ebenen und hat allein keinen Sinn. Aus der
    Nähe liegen beide Scheiben um die Erde, und man sieht die 5,1°
    – damit wird sichtbar, warum es nicht bei jedem Neumond eine Finsternis gibt.
    Die **Äquatorebene der Erde** ist die Scheibe senkrecht zur Erdachse (hellblau wie der
    Himmelsäquator, nur von außen): Zusammen mit der Sonnenbahnebene sieht man die **23,4°** der
    Erdachse unmittelbar, und weil die Scheibe beim Umlauf **immer gleich geneigt** bleibt, auch,
    warum es Jahreszeiten gibt. Sind diese beiden eingeblendet, erscheint ihre Schnittgerade, die
    grün gestrichelte **Äquinoktienlinie**, mit **Frühlingspunkt** und **Herbstpunkt** an den Enden –
    steht die Erde auf dieser Linie, scheint die Sonne senkrecht auf den Äquator, und Tag und Nacht
    sind überall gleich lang. Sie ist das Gegenstück zur Knotenlinie der beiden Bahnebenen. Die
    Erdkugel bekommt ab einer gewissen Größe **Gradnetz, Wendekreise, Polarkreise und Achse**, dazu
    die **Tag-Nacht-Grenze**: So sind die **Jahreszeiten** zu zeigen.
  - **Grundfälle für den Unterricht:** Ganz oben in der Ereignisliste stehen sechs Fälle, bei denen das
    Datum keine Rolle spielt: **Mondphasen** (ein Monat von Neumond zu Neumond, daneben der Blick von
    der Erde auf den Mond; **Erde und Mond werden dabei gemeinsam vergrößert** – mit demselben Faktor,
    so dass Größenverhältnis und Abstand richtig bleiben; bei eingeblendeten Schattenkegeln und beim
    Hineinzoomen gilt wieder das wahre Maß), **Siderische und synodische Umlaufzeit** (ab Neumond,
    von oben auf das Erde-Mond-System und geozentrisch, damit die Erde stillsteht: Von ihr gehen zwei
    gestrichelte Strahlen aus, die **Startrichtung** des Mondes – sie steht fest zu den Sternen – und
    die **Richtung zur Sonne**, die mitwandert. Nach gut **27,3 Tagen** ist der Mond wieder auf der
    Startrichtung, bis zum nächsten Neumond vergehen rund **29,5 Tage**, weil die Erde inzwischen
    weitergelaufen ist und der Mond diese gut 27° nachholen muss. Unter dem Bild stehen laufend beide
    Winkel „von 360°", und ein **▶** meldet jeden vollen Umlauf. Im Modell nachgemessen, drei Monate
    hintereinander: siderisch 27,30 · 27,31 · 27,32 d, synodisch 29,82 · 29,70 · 29,54 d – der
    einzelne Monat weicht vom Mittel ab, und jeder synodische Umlauf endet wirklich bei Neumond),
    **Sonnenfinsternis** (gesucht wird eine **totale**: Das
    Schattenmodell steht dabei auf 12-fach, und im zweiten Fenster steht man genau dort, wo der
    **Kernschatten auftrifft** – die Sonne verschwindet also wirklich ganz hinter dem Mond),
    **Mondfinsternis**, **Jahreszeiten** (ein Jahr um die
    Sonne mit den **vier Erden** an Sonnenwenden und Tag-und-Nacht-Gleichen, jede mit ihrer Achse – die
    bei allen vieren in dieselbe Richtung zeigt; Erde und Kopien werden dabei groß genug gezeichnet,
    dass Achse und Tag-Nacht-Grenze aus der letzten Reihe zu erkennen sind) und **Tageslängen** (ein Tag, mit dem Breitenkreis des
    Ortes: heller Teil Tag, blauer Nacht, dazu die Tageslänge in Stunden und Minuten im Bild; dieselbe
    Bahn liegt auch auf **allen vier Erden** des Jahreslaufs, so dass der lange Sommer- und der kurze
    Wintertag nebeneinanderstehen) und die **rückläufige Bewegung des Mars** (Start gut zwei Monate vor
    der Opposition, geozentrisch mit der Schleifenbahn, daneben der Blick von der Erde auf Mars vor den
    Sternen; er kehrt dort rund 70 Tage lang um, während die Erde ihn überholt – im Modell gemessen
    69 Tage, rund um die Opposition). Jeder
    Grundfall sucht sich einen passenden Zeitpunkt – bei den Tageslängen den **Ortsmittag** –, stellt
    beide Fenster ein und setzt ein **Tempo**, mit dem ▶ den Ablauf gut zeigt (Finsternis rund zehn
    Minuten je Sekunde, Mondphasen ein Tag, Umlaufzeiten zwei Tage, Jahreszeiten acht Tage).
  - **Ereignisse mit Datum:** Darunter führt die Liste die nächsten Finsternisse, Mondphasen,
    Sonnenwenden, Tag-und-Nacht-Gleichen, die Mars-Opposition und den nächsten Venustransit **mit Datum
    und Art** auf („21.1.2000 · totale Mondfinsternis"); ein Tipp stellt die Zeit dorthin, **↻** füllt
    die Liste ab der eingestellten Zeit neu. Im Feld steht danach, **was gewählt ist** – auch dann,
    wenn das Ereignis gerade vorbei und damit aus der Liste gelaufen ist. Dabei stellt sich (abschaltbar im ⚙) die **Ansicht
    passend** ein – bei der Mondfinsternis also dicht an den Mond, der dann **kupferrot im
    Kernschatten** steht.
  - **Zweites Fenster:** Oben rechts lässt sich dasselbe Ereignis **aus einer zweiten Perspektive**
    einblenden – etwa links die Geometrie von außen und rechts der Blick vom Boden der Erde, oder
    umgekehrt. Die Liste dafür steht in der **Zeitzeile** neben der Ereignisliste und sagt, **von wo**
    geschaut wird; die Liste **unter dem Fenster** sagt,
    **worauf**: von der Erde auf Mond, Sonne, Venus oder Mars (also auch die Marsschleife vor den
    Sternen), vom Mond auf die Erde, von außen auf das Erde-Mond-System oder auf das ganze
    Sonnensystem. Auf **automatisch** sucht sich das Fenster das Ziel selbst: bei Sonnenfinsternis und
    Venustransit von der Erde zur Sonne, sonst zum Mond.
  - **Erdumfang (Eratosthenes):** zwei Orte auf einem Meridian, parallele Sonnenstrahlen,
    Schattenwinkel, Mittelpunktswinkel α und **U = s · 360°/α**. Beispielpaare in der Liste, dazu ein
    **Messfehler-Regler** (jeder Fehler schlägt bei kleinem α viel stärker durch).
  - **Flache Erde:** Derselbe Knopf rechnet die Messungen im flachen Modell durch. Dort müsste die
    Sonne **nahe** stehen; ihre Höhe folgt aus dem Strahlensatz: **h = s / (tan α_A − tan α_B)**. Das
    Bild zeigt den Boden, beide Stäbe mit ihren Schatten, die beiden Strahlen und die Sonne, bei der
    sie sich treffen – mit **bemaßter Höhe**. Heraus kommen ein paar tausend Kilometer statt 149,6
    Millionen, und vor allem: **Jedes Ortspaar ergibt einen anderen Wert** (die Infozeile rechnet vier
    Paare gleich mit: 4 664 km bis 6 341 km). Genau daran scheitert das flache Modell, während auf der
    Kugel ein einziger Erdumfang zu allen Messungen passt.
  - **Erde–Mond:** Bei **genau halbem Mond** ist der Winkel Erde–Mond–Sonne ein rechter, also ist
    **Erde–Mond = Erde–Sonne · cos ε**. Der Regler zeigt, wie brutal empfindlich das ist: Der wahre
    Wert ist ε = 89,85°, schon ein Zehntel Grad verschiebt das Ergebnis um mehr als ein Drittel.
    **Aristarch** maß 87° und bekam heraus, die Sonne sei nur 19-mal weiter als der Mond (wahr: 390-mal).
    **maßstabsgetreu** zeigt, wie flach das Dreieck in Wahrheit ist.
  - **Erde–Sonne:** die **Parallaxe beim Venustransit**. Zwei Beobachter auf der Erde sehen die Venus
    vor verschiedenen Bahnen über die Sonnenscheibe ziehen; aus der Verschiebung Δ folgt
    **1 AE = b · (1/0,2767 − 1)/Δ**. Rechts steht die Sonnenscheibe mit beiden Bahnen im richtigen
    Größenverhältnis (der winzige Abstand wird gekennzeichnet überhöht gezeichnet). Regler für den
    Beobachterabstand und den Messfehler.
  - **Sternparallaxe:** die Erdbahn als Grundlinie, **d = 1 AE / tan p**, mit p in Bogensekunden
    **d[pc] = 1/p[″]**. Beispielsterne von Proxima Centauri bis Wega, ein **Lupen-Regler** für den
    Himmelsausschnitt und der Vergleich mit dem Vollmond (1 800″) – so wird klar, warum die erste
    Sternparallaxe erst 1838 gelang.
- **Atomphysik** (Mathe & Physik): ein Werkzeug mit **sechs Reitern**, die zusammen vom Periodensystem
  bis zu den Elementarteilchen führen. Oben steht die Reiterleiste, darunter der jeweilige Inhalt; jeder Reiter merkt
  sich seinen Stand, auch über das Speichern des Projekts hinweg. Die Reiter sind als
  **Reiterleiste** gestaltet (der gewählte ist unterstrichen), nicht als Knopfreihe.
  - **Zerfall** (fünfter Reiter): das **Würfelmodell** des radioaktiven Zerfalls. Links liegt das
    Feld der Würfel (blau = noch da, rot = gerade zerfallen), rechts entsteht Wurf für Wurf die
    **Zerfallskurve**. Die Bedienung steht in **zwei Zeilen**: oben alles, was mit den **Würfeln**
    zu tun hat (würfeln, ▶ laufen, ↺, Zahl der Kerne, Wahrscheinlichkeit, Augen, Zwischenschritt),
    unten der **Stoff** und was im **Diagramm** zu sehen ist (Halbwertszeit, Ablesen, Tabelle).
    **würfeln** macht einen Wurf, **▶** würfelt von selbst weiter (und wird dabei zu **⏸**),
    **↺** fängt von vorn an.
    Das **Tempo** daneben hat sieben Stufen (−/+): **Stufe 1** ist ein Schritt alle **2 s** – man
    sieht jeden einzelnen lange –, **Stufe 3** die Vorgabe mit 0,7 s, **Stufe 7** alle **0,06 s**,
    dann rauscht es durch (gemessen 20 Schritte in 1,2 s, auch mit 100 000 Würfeln). Wird das
    Tempo während des Laufens geändert, läuft es sofort im neuen Takt weiter.
    - **Zahl der Würfel:** von 10 bis **1 000 000** in Stufen (10, 20, 50, 100 … 200 000, 500 000,
      1 000 000) oder durch Antippen der Zahl frei eingebbar. Ein Wurf über alle 100 000 dauert rund
      **11 ms**, über eine Million **58 ms**, das Zeichnen 9 ms. Ab etwa 3000 Würfeln wird das Feld
      als Punktbild gesetzt; sind es mehr Würfel als Bildpunkte, steht **ein Punkt für mehrere**
      Würfel und wird umso blasser, je mehr davon zerfallen sind (es steht darunter, für wie viele).
      Das Punktbild wird in **Gerätepunkten** gebaut und als Bild gezeichnet – mit `putImageData`
      landete es an halber Stelle in halber Größe und verdeckte die Zeile mit der Anzahl darüber.
    - **Nachrücken** geschieht immer: Zerfallene Würfel werden **weggenommen**, die übrigen rücken
      nach, und weil es immer weniger werden, wird **jeder einzelne größer**. Die Darstellung
      wandert so von selbst zurück – aus dem Punktbild werden **Quadrate** und schließlich wieder
      **Würfel mit Augen** (gemessen mit 100 000 Würfeln: Punkte bis etwa 23 000 übrige, Quadrate
      bis etwa 700, ab da Würfel). Größer als **1,2 cm** (45 Bildpunkte) wird ein Würfel nicht
      mehr; ab etwa 60 übrigen bleibt er so groß, und das Feld wird nur noch kürzer.
    - **Zwischenschritt:** Mit diesem Knopf macht **„würfeln" zwei Schritte einzeln**. Erst der
      Wurf: Alle Würfel zeigen ihre Augen, die Treffer liegen **rot** dazwischen, und darüber steht
      *„120 Würfel geworfen · davon 21 Sechser"*. Der Knopf heißt nun **„wegnehmen"**; der nächste
      Druck räumt sie ab und ordnet die übrigen neu: *„Sechser weggenommen · 99 Würfel übrig"*.
      **▶ laufen** macht die beiden Schritte abwechselnd im Takt. Ohne den Knopf nimmt ein Wurf die
      Treffer wie bisher gleich mit weg.
    - **Ausschnitt:** Mit **zwei Fingern** lässt sich ins Diagramm hineinzoomen, ein
      Finger verschiebt den Ausschnitt, ein **Doppeltipp** stellt ihn zurück; am Rechner zoomt das
      Mausrad (mit Umschalt nur waagerecht, mit Alt nur senkrecht).
      Waagerecht geht es **bis 500-fach**, senkrecht **bis 100 000-fach** – damit sind bei einer
      Million Kernen auch die **letzten Zerfälle** zu sehen: Die Hochachse reicht dann von 0 bis 10
      Würfeln, und man liest ab, wie der Zufall am Ende arbeitet (gemessen: … 6 · 6 · 3 · 3 · 3 · 3 · 2
      – sechs Würfe lang passiert nichts, dann fallen gleich mehrere). Weiter als bis zu **einem
      einzelnen Würfel im ganzen Bild** lässt sich nicht zoomen, sonst stünde nur noch eine leere
      Achse da: Die Grenze ist also die Zahl der Kerne, höchstens 100 000-fach. Senkrecht stark
      vergrößert zeigt die Kurve **jeden einzelnen Wurf als Punkt**, und die Striche der Hochachse
      stehen dort nur noch auf **ganzen Würfeln**.
      **„ans Ende"** (in der unteren Leiste) macht das in **einem Druck**: Der Knopf stellt die
      Hochachse auf **zehn Würfel** (oder das Doppelte dessen, was noch lebt) und zeigt waagerecht
      die **letzten vierzehn Würfe**. Bei einer Million Kernen sieht man danach z. B. die Würfe
      59 bis 73: 9 · 8 · 5 · 3 · 3 · 3 · 3 · 3 · 2 · 1 – fünf Würfe lang bleibt es bei drei Kernen,
      dann geht es Schlag auf Schlag. Mitten im Lauf führt der Knopf ans **aktuelle** Ende der
      Kurve, statt ins Leere zu zoomen; der **Doppeltipp** stellt den vollen Ausschnitt zurück.
      **Die Richtung der Fingergeste entscheidet, welche Achse gedehnt wird:** Liegen die Finger
      nebeneinander (bis 25°), wird nur **waagerecht** gezoomt, übereinander (ab 65°) nur
      **senkrecht**, dazwischen **beides**. Gemessen bei einer Geste auf das Doppelte: waagerecht
      ↔ 2,0 / ↕ 1,0 – senkrecht ↔ 1,0 / ↕ 2,0 – schräg ↔ 2,0 / ↕ 2,0. Oben steht, wie weit jede
      Achse gedehnt ist. Damit sieht man den eigentlichen Punkt: Bei **vielen** Würfeln bleibt die Kurve auch
      stark vergrößert glatt und liegt auf der erwarteten Kurve, bei **wenigen** wird sie
      sprunghaft und weicht sichtbar ab – Zufall im Großen und im Kleinen.
    - **Augen:** Bei wenigen Würfeln (bis etwa 100) zeigt jeder Würfel seine **Augenzahl** – und es
      zerfallen genau die Sechser. Dann sind nur Vielfache von einem Sechstel sinnvoll, der
      Schalter stellt die Wahrscheinlichkeit entsprechend: 16,7 % („Sechs zerfällt"), 33,3 %
      („Fünf und Sechs") bis 83,3 %. Ohne **Augen** lässt sich die **Zerfallswahrscheinlichkeit**
      frei von 1 bis 90 % wählen.
    - **Radioaktive Stoffe:** Eine Auswahlliste bietet fünfzehn bekannte Nuklide von **Po-214**
      (163 µs) bis **U-238** (4,47 Ga), nach Halbwertszeit sortiert und mit einem Stichwort dazu
      (Radon im Keller, Jod in der Schilddrüse, Altersbestimmung …). Die **Halbwertszeiten kommen
      aus denselben Daten wie die Nuklidkarte**, stehen also nicht zweimal im Programm. Mit einem
      Stoff bekommt jeder Wurf eine **Zeit**: Bei der Wahrscheinlichkeit p braucht es
      ln(½)/ln(1−p) Würfe für die Hälfte, ein Wurf bedeutet also so viel von der Halbwertszeit –
      bei einer Sechs 0,263 davon. Für **Radon-222** (3,82 d) ist **ein Wurf ≙ 1 Tag**, für
      **C-14** (5730 a) **1,5 ka**. Die Zeit steht an der Achse, bei der Halbwertszeit
      („≈ 3,8 Würfe ≙ 5,7 ka") und am Ablesepunkt („Wurf 4 · t = 6 ka").
      Der Knopf **„Zeit"** trägt waagerecht die **Zeit statt der Würfe** auf (mit eigener,
      runder Einteilung: 0, 2, 4 … ka); die **Tabelle zeigt dann beides**, Wurf **und** Zeit.
      Umgekehrt geht es auch: Ein Tippen auf „1 Wurf ≙ …" fragt nach der gewünschten Zeit je Wurf
      („1000 a", „5 d", „30 min") und stellt die **Wahrscheinlichkeit** passend ein – für C-14 und
      1000 Jahre je Wurf sind das 11,39 %. Was auf weniger als 1 % oder mehr als 90 % hinausliefe,
      lehnt es mit einem Hinweis ab.
    - **Ablesen:** Der Knopf setzt einen **Punkt auf die Messkurve**, der sich mit dem Finger
      verschieben lässt – er rastet dabei auf den **nächsten Wurf** ein, denn zwischen den Würfen
      gibt es nichts abzulesen. **Über dem Diagramm** stehen dann **Wurf, Zeit, N und ΔN** (dort,
      weil es am Punkt selbst gerade bei der halben Zahl auf der Beschriftung der Halbwertszeit
      läge), und in der Tabelle wird die
      zugehörige **Zeile hervorgehoben** (sie wird nötigenfalls in den sichtbaren Bereich
      geschoben). Solange der Punkt aktiv ist, **verschiebt und zoomt** eine Fingerbewegung im
      Diagramm **nicht** mehr den Ausschnitt, sondern nur noch den Punkt.
    - **Tabelle:** zeigt zu jedem Wurf **N davor**, die zerfallenen **ΔN** und das Verhältnis
      **ΔN : N**. Sie zeigt neun Zeilen und läuft dem letzten Wurf nach; mit dem Finger (oder dem
      Mausrad) lässt sich darin **blättern**, kleine Dreiecke und die Fußzeile sagen, wo man ist. Daran sieht man das Entscheidende: ΔN wird immer kleiner, weil N kleiner wird –
      das Verhältnis bleibt bei der Zerfallswahrscheinlichkeit. Beispiel mit 20 000 Würfeln:
      3285, 2876, 2370, 1862, 1551 zerfallene Würfel bei 16,4 / 17,2 / 17,1 / 16,2 / 16,1 %.
    - **CSV:** sichert alle Würfe als **CSV-Datei** für die Tabellenkalkulation – mit Semikolon
      und Komma wie in den anderen Werkzeugen, einem Kopf aus Kernzahl, Wahrscheinlichkeit,
      Würfelregel, Stoff, Halbwertszeit und Zeit je Wurf und den Spalten **Wurf, Zeit, N vorher,
      ΔN zerfallen, ΔN : N, N nachher**. Die Zeile zum Wurf 0 bringt den Anfangswert mit, so dass
      sich N(t) unmittelbar auftragen lässt.
    - **Halbwertszeit:** legt die erwartete Kurve N₀·(1−p)^n und die Halbwertszeit darüber (bei
      einer Sechs: 3,8 Würfe). Sie ist **anfangs aus** – erst die eigene Messung, dann der
      Vergleich mit der Theorie.
    Jeder Würfel wird dabei **einzeln** geworfen – die Kurve entsteht also wirklich aus dem Zufall
    und nicht aus einer eingesetzten Formel. Nachgemessen: 12 Versuche mit 1000 Würfeln und
    p = 50 % ergaben im Mittel 502,8 übrige nach dem ersten Wurf.
  - **Elementarteilchen** (sechster Reiter): ein Überblick über die Teilchen und ihre Kategorien.
    Oben wird zwischen **vier Ansichten** gewählt, rechts (auf schmalen Geräten unten) steht die
    **Infokarte** zum angetippten Feld. Angetippt wird alles: Teilchen **und** Kategorien.
    - **Standardmodell:** die zwölf **Fermionen** in drei **Generationen** (oben die Quarks u/d,
      c/s, t/b, unten die Leptonen e, µ, τ mit ihren Neutrinos) und daneben die **Bosonen**
      (Gluon, Photon, Z⁰, W±, H⁰). In jedem Feld stehen oben links die **Ladung**, oben rechts der
      **Spin** und unten die **Masse** – der Schalter **Werte** blendet sie aus. Die Beschriftungen
      **Fermionen**, **Bosonen**, **Quarks** und **Leptonen** sind selbst antippbar und erklären
      die Kategorie.
    - **Kategorien:** der **Stammbaum**. Oben die Elementarteilchen (Teilchen → Fermionen/Bosonen →
      Quarks, Leptonen, Eichbosonen, Higgs), unten die zusammengesetzten **Hadronen** → **Baryonen**
      (drei Quarks, Fermionen) und **Mesonen** (Quark + Antiquark, Bosonen). Ein gestrichelter Pfeil
      führt von den Quarks zu den Hadronen: *Quarks kommen nie einzeln vor.* Unter jedem Kasten
      stehen Beispiele zum Antippen.
    - **Mindmap:** derselbe Baum, aber **zum Aufklappen** und über den ganzen Platz verteilt –
      die Wurzel *Teilchen* in der Mitte, links die **Hadronen**, rechts **Fermionen** und
      **Bosonen**. Ein Tipp auf einen Ast klappt ihn auf oder zu und zeigt zugleich seine
      Erklärung in der Infokarte; die **Zahl im farbigen Punkt** sagt, wie viele Teilchen in einem
      zugeklappten Ast stecken. Mit **einem Finger** wird geschoben, mit **zwei Fingern** gezoomt
      (Maus: Rad); die Knöpfe **alles auf**, **alles zu**, **einpassen** und **− / +** tun dasselbe.
      Solange niemand selbst gezoomt hat, passt sich das Bild nach jedem Aufklappen von allein ein.
      Unterhalb der Kategorien stehen die Gruppen, die es nur hier gibt – **Nukleonen, Hyperonen**
      (Lambda, Sigma, Xi, Omega), **Delta**, **Pionen, Kaonen, Eta-, Rho-, K*-, D-, B-Mesonen,
      Quarkonia** –, jede mit eigener Erklärung und ihren Teilchen in der Infokarte.
      **Werte** blendet hier die kurzen Erklärungen unter den Namen aus.
    - **Hadronen:** die klassischen Teilchenbilder – waagerecht der **Isospin I₃**, senkrecht die
      **Strangeness S**. Umschaltbar zwischen **Baryonen** (Spin ½: das **Oktett** mit p, n, Λ⁰, Σ,
      Ξ; Spin 3/2: das **Dekuplett** mit den vier Δ bis hinunter zum Ω⁻) und **Mesonen** (Spin 0:
      das **pseudoskalare Nonett** mit π, K, η, η′; Spin 1: das **Vektornonett** mit ρ, K*, ω, φ).
      In jedem Kreis stehen Symbol, Quarkinhalt und Masse. Wo zwei Teilchen am selben Platz stehen
      (Λ⁰ und Σ⁰, oder π⁰, η und η′), stehen sie nebeneinander. **Ladungslinien** zeichnet die
      Linien gleicher Ladung ein und macht **Q = I₃ + (B + S)/2** sichtbar. Unter dem Bild liegen
      die schwereren Geschwister mit Charm und Bottom (Λ_c⁺, Λ_b⁰ bzw. J/ψ, Υ, D⁰, D⁺, B⁰).
    - Die **Infokarte** nennt Symbol und Namen, die **Kategorienkette** („Hadron → Baryon →
      Fermion"), **Ladung, Spin, Isospin I und I₃, Strangeness, Baryonen- und Leptonenzahl, Masse,
      mittlere Lebensdauer τ** (bei Resonanzen zusätzlich die **Breite Γ**), den **Aufbau**, das
      **Antiteilchen**, die wichtigsten **Zerfälle mit ihren Anteilen** und einen Satz zum Teilchen.
      Zeichen, für die es keine gibt (ν_µ, Λ_c⁺, K⁰_S), werden selbst tiefgestellt gesetzt.
    - **Zahlen:** nach den Tabellen der Particle Data Group (2024). Geprüft wurde maschinell, dass
      Oktett, Dekuplett und die beiden Nonetts vollständig besetzt sind, dass der Quarkinhalt jedes
      Hadrons seine Ladung, Baryonenzahl und Strangeness ergibt, dass **Q = I₃ + (B + S)/2** für
      jedes Hadron stimmt, dass halbzahliger Spin genau bei den Fermionen steht und dass bei allen
      Resonanzen τ = ħ/Γ gilt.
  - **Periodensystem** und **Nuklidkarte** sind unverändert die bisherigen Werkzeuge (siehe unten) –
    sie laufen im Reiter weiter wie zuvor.
  - **Eine Knopfgruppe für alle Reiter:** Rechts in der Reiterleiste stehen **A−/A+**,
    **🖼 Tafel**, **📋 Kopieren**, bei den beiden Karten dazu **🖨 Drucken**, und ganz rechts
    **⇪ Teilen**. Früher brachten Periodensystem und Nuklidkarte diese Knöpfe selbst mit, sodass sie
    je nach Reiter woanders saßen; jetzt blenden die beiden Karten ihre eigenen aus, und die
    Atomphysik gibt den Auftrag an die Karte weiter (das Bild einer Karte reicht sie an die Tafel
    durch). **A−/A+** gilt für alle Reiter. Der **Teilen**-QR-Code gibt den **ganzen Stand**
    weiter – Reiter, Element, gesetzte Elektronen, Protonen und Neutronen und auch die
    Einstellungen der beiden Karten. Ist das Fenster zu schmal für die ganze Zeile, bleiben die
    **Reiter stehen** und nur die **Knopfgruppe lässt sich quer schieben**; senkrecht bewegt
    sich nichts. Erst wenn selbst die Reiter nicht mehr nebeneinander passen, lässt sich
    auch ihre Reihe schieben – so bleibt alles erreichbar.
  - **Hülle: Schalen und Energien** zeigt links die **Energiestufen** (1s, 2s, 2p, 3s …) als Kästchen
    mit Elektronenpfeilen und rechts das **Schalenbild** (K, L, M … mit der Zahl der Elektronen) zum
    ausgewählten Element. Jede **Hauptschale hat ihre eigene Farbe** (K blau, L grün, M orange, N
    violett …) – dadurch sieht man in der Aufbaureihenfolge auf einen Blick, dass **4s vor 3d**
    besetzt wird. Der Schalter **„Unterschalen"** schaltet zwischen beiden Sichtweisen um:
    **eingeschaltet** steht links die **Hauptschale** als eine Stufe, und von ihr führen **Äste**
    zu ihren **Unterschalen** s, p, d, f mit Kästchen, Pfeilen und der Zahl der Elektronen – man
    sieht also die Schale *und* ihre energetische Aufspaltung, auch dass das 3d der M-Schale über
    dem 4s der N-Schale liegt. **Ausgeschaltet** bleiben nur die **Hauptschalen** K, L, M …
    als je eine Stufe, deren Länge die Zahl der Plätze (2n²) zeigt und deren Balken angibt, wie
    weit sie gefüllt ist. Die Elektronen lassen sich **einzeln setzen** (− / + / alle / ↺): So entsteht
    die Besetzung Schritt für Schritt nach der **Aufbaureihenfolge**, das zuletzt gesetzte Elektron ist
    hervorgehoben, und in den Kästchen sieht man die **Hundsche Regel** (erst einfach besetzen, dann
    paaren). Unten stehen Konfiguration, Schalenbesetzung, **Periode und Gruppe** sowie die Zahl der
    **Außenelektronen** – damit wird die Anordnung im Periodensystem erklärt. Weicht die wirkliche
    Konfiguration von der Reihenfolge ab (Chrom, Kupfer, Silber, Gold …), steht sie als Hinweis darunter.
  - **Spektrum (Knopf „Spektrum")** blendet unter dem Diagramm ein **Spektrumband** von 380 bis
    780 nm ein und zeichnet die zugehörigen **Übergänge als Pfeile neben die Energiestufen** –
    gestrichelte Hilfslinien verlängern jede beteiligte Stufe bis zu den Pfeilen. Schaltet man das
    **Schalenbild aus**, bekommen Stufen und Pfeile die ganze Breite.
    Der Knopf **nm / eV** schaltet zwischen **Wellenlänge** und **Photonenenergie** um (E = h·c/λ
    mit h·c = 1239,84 eV·nm); das Band bleibt dabei nach der Wellenlänge geordnet, in eV stehen die
    Zahlen deshalb nicht gleichabständig und laufen von links 3,26 eV nach rechts 1,59 eV.
    - **Gemessene Linien** (farbig im Band): die starken Linien des **neutralen** Atoms aus dem
      **NIST Handbook of Basic Atomic Spectroscopic Data** (Strong Lines, Luftwellenlängen) –
      übernommen, nicht gerechnet; sie stehen zusammen mit den Übergängen in `spektrum-data.js`.
      Hinterlegt sind **79 Elemente** mit zusammen **438 Linien**: alle von **Wasserstoff bis
      Barium** außer **B, Se, Zr und Nb**, dazu **La bis Th** ohne **Pr, Pm, Re, Os, Po, At, Fr,
      Pa und U**. Je Element stehen **bis zu sechs** Linien zwischen 380 nm und 780 nm: zuerst die
      **persistenten** (die „P"-Linien des Handbooks), dann die stärksten; was näher als 0,25 nm
      beieinander liegt, steht nur einmal, sonst wäre die Auswahl von einer einzigen Liniengruppe
      gefüllt. Sind es im Handbook weniger als drei, kommt die Auswahl aus der Linienliste der
      **NIST Atomic Spectra Database**. Beispiele: **H** (656,3 · 486,1 · 434,0 · 410,2 nm),
      **Na** (589,6 / 589,0 nm), **Mg** (die b-Linien 518,4 · 517,3 · 516,7 nm), **Cr** (das
      Tripel 425,4 · 427,5 · 429,0 nm und 520,8 · 520,5 nm), **Sr** 460,7 nm, **Ba** 553,5 nm,
      **Hg** (579,1 · 546,1 · 435,8 · 404,7 nm). Bei den übrigen Elementen bleibt das Band leer und
      sagt das auch – dort gibt die Datenbank zu den sichtbaren Linien keine Konfigurationen an, es
      gäbe also nur Linien ohne Pfeil.
      Gezeigt werden nur **Linien des neutralen Atoms** – passend zur Hülle, die daneben steht. In
      einer Flamme oder Gasentladung leuchten zusätzlich **Ionen** (etwa Sr II 407,8 nm) und
      **Moleküle** mit, deshalb ist die Flammenfarbe nicht einfach die Summe dieser Linien.
    - **Übergänge:** Beim **Wasserstoff** rechnet das Bohrmodell sie nach – **Lyman** (nach n = 1,
      im UV), **Balmer** (nach n = 2, sichtbar, bis 6→2, damit **alle vier** Balmer-Linien im Band
      ihren Pfeil bekommen) und **Paschen** (4→3, 1874,6 nm im Infraroten). Die gerechneten
      Balmer-Linien (656,1 · 486,0 · 433,9 · 410,1 nm) treffen die gemessenen auf 0,3 Promille;
      der Rest ist der Unterschied zwischen Vakuum- und Luftwellenlänge und die mitschwingende
      Kernmasse.
    - **Röntgen (eigener Knopf, anfangs aus):** Es geht um das **sichtbare** Spektrum – die
      Röntgenlinien kommen nur dazu, wenn man sie einschaltet.
      Bei schwereren Elementen gilt das Bohrmodell nur noch für die **inneren** Schalen. Dort
      stehen dann die **charakteristischen Röntgenlinien nach Moseley** (Abschirmung Z−1 für die
      K-Linien, Z−7,4 für L), und zwar mit den richtigen Unterschalen: **Kα 2p→1s**, **Kβ 3p→1s**,
      **Lα 3d→2p**. Sie werden nur gezeichnet, wenn es die Elektronen dafür **wirklich gibt**:
      Neon hat keine M-Schale, also auch kein Kβ; bei Bor bleibt es bei Kα. Dass dafür erst ein
      Elektron **herausgeschlagen** werden muss, zeigt der rote gestrichelte Pfeil **„Loch"** aus
      der K-Schale heraus – ohne Loch kein Übergang dorthin.
      Zahlen: **Cobalt Kα 6,90 keV** (gemessen 6,93), **Kupfer Kα 8,00** (8,05), **Molybdän Kα
      17,15** (17,48), **Mo Lα 2,26 keV** (2,29). Für schwere Kerne wird die Näherung schlechter
      (Quecksilber Kα 63,7 statt 70,8 keV), und **Kβ** überschätzt das Modell deutlich – es rechnet
      mit derselben Abschirmung wie für Kα.
    - **Woher das sichtbare Licht kommt:** Die Röntgenlinien sind Übergänge *innen*, während die
      besetzten Stufen viel höher reichen. Deshalb steht zu **jeder** gemessenen Linie der
      zugeordnete **Übergang der äußeren Elektronen** im Bild. Die Wellenlänge ist gemessen, die
      Zuordnung stammt aus der **NIST Atomic Spectra Database** (Linienabfrage mit den Spalten
      `conf_i` und `conf_k`): Angegeben ist die Unterschale, aus der das Elektron kommt, und die,
      in die es fällt – der Teil der Konfiguration also, der sich ändert. Zugeordnet ist nur, was
      **eindeutig** ist: genau eine Linie der Datenbank innerhalb von 0,015 nm, genau **ein**
      Elektron wechselt die Unterschale, und das obere Niveau liegt in der Aufbaureihenfolge auch
      wirklich **über** dem unteren. Beispiele: **Na 3p→3s** (die gelbe D-Linie), **He 3d→2p** und
      **3p→2s**, **Ne 3p→3s**, **Ca 4p→4s · 5s→4p · 4d→4p**, **Cr 4p→4s · 4p→3d**,
      **Cu 4d→4p · 5s→4p · 5d→4p**, **Ba 6p→6s** (alle sechs), **Hg 7s→6p · 6d→6p · 7d→6p**,
      **Cs 7p→6s · 7d→6p · 8d→6p · 6f→5d**.
      **Mehrere Linien gehören oft zum selben Paar von Unterschalen** – dann gibt es einen Pfeil,
      und darunter stehen seine Wellenlängen nebeneinander. Dass sie trotzdem verschieden sind,
      liegt an den **Termen** (Feinstruktur, Wechselwirkung der Elektronen), die das Schalenbild
      nicht zeigt.
      Liegt das obere Niveau **über der Aufbaureihenfolge** (7d, 8p, 8d, 9d, 6f, 8s – bei Rb, Ag,
      Cd, In, Te, I, Xe, Cs, Hg, Pb, Bi, Rn und Ra), steht es als **gestrichelte Stufe** über der
      Leiter, und der Pfeil kommt von dort; die Leiter wird dann bis 7p durchgezogen, damit
      zwischen ihr und den angedeuteten Stufen keine Unterschale fehlt. Ein Hinweis unter dem Band
      sagt, dass dort im Grundzustand kein Elektron sitzt.
      So haben von den 438 Linien nur noch **fünf** keinen Pfeil (bei Si, Ce, Sm, Au und Th):
      Zu vieren nennt die Datenbank keine Konfiguration des oberen Niveaus, und bei Gold
      627,8 nm wechseln **zwei Elektronen gleichzeitig** den Platz (5d⁹6s² ↔ 5d¹⁰6p) – das kann
      das Schalenbild nicht zeigen. Gemeldet wird es unter dem Band.
      Ein Pfeil zeigt immer **nach unten**. Diese Pfeile sieht man in der Sicht mit
      **Unterschalen**; ohne sie fallen Anfang und Ende oft in dieselbe Hauptschale – dann steht
      unter dem Band der Hinweis auf den Knopf „Unterschalen". Passt die Leiter nicht mehr ins
      Bild, rücken die Stufen enger zusammen und die Beschriftung schrumpft mit, statt oben
      abgeschnitten zu werden.
  - **Kern** zeigt den **Potentialtopf mit zwei Hälften**: links die **Protonen**, rechts die
    **Neutronen**, gefüllt nach den Schalen der magischen Zahlen **2, 8, 20, 28, 50, 82, 126**; eine
    abgeschlossene Schale wird grün hervorgehoben. Die **linke Hälfte ist flacher** (gleiche Ladungen
    stoßen sich ab) und hat außen den **Coulombwall**, der von der Kernladung aus nach außen wie 1/r
    abfällt – **beides wächst mit Z**: Bei Wasserstoff ist kaum etwas davon zu sehen, beim Uran ist der
    Wall hoch und der Protonenboden deutlich angehoben. Deshalb liegen die Protonenstufen höher als die
    Neutronenstufen, und man sieht, warum schwere Kerne mehr Neutronen als Protonen brauchen. Protonen und
    Neutronen lassen sich **einzeln hinzufügen und wegnehmen**; darunter stehen Nuklid, Massenzahl,
    **Halbwertszeit und Zerfallsart** aus denselben Daten wie in der Nuklidkarte, dazu der Grund
    („Ein Neutron wird zum Proton: der Neutronentopf ist zu voll") und der **Tochterkern**.
    **„Umwandlung ausführen"** springt dorthin – so wird die Nuklidkarte von innen heraus verständlich.
    Dabei **fliegt die entstehende Strahlung heraus**: beim β⁻-Zerfall ein **Elektron** und ein
    **Antineutrino**, beim β⁺-Zerfall ein **Positron** und ein **Neutrino**, dazu α-Teilchen,
    einzelne Neutronen oder Protonen und beim Übergang ein γ-Quant. Die beiden Teilchen des
    Betazerfalls fliegen in **verschiedene Richtungen**, denn der Impuls bleibt erhalten; das
    Neutrino ist als **offener, gestrichelter Kreis** gezeichnet, weil es praktisch nicht
    nachzuweisen ist. Oben steht dazu, was gerade geschieht. Die Animation dauert 1,8 s.
    Am obersten besetzten Protonenniveau ist der **Massenunterschied** als gelber Streifen von
    **0,78 MeV** angetragen: Ein Neutron ist um 1,29 MeV schwerer als ein Proton, davon gehen
    0,51 MeV in das Elektron. Ein Neutron darf deshalb bis zu 0,78 MeV **unter** dem Protonenniveau
    liegen und sich trotzdem noch umwandeln – ohne diesen Streifen sieht ein β⁻-Zerfall im Bild
    manchmal unmöglich aus. Ein Schalenschritt steht dabei für etwa **5 MeV**.
    Der Schalter **„Unterschalen"** teilt jede Hauptschale in ihre **Unterschalen** auf
    (1s1/2, 1p3/2, 1p1/2, 1d5/2 … in der üblichen Reihenfolge); die oberste besetzte ist beschriftet.
    Damit wird sichtbar, dass zwei Kerne mit gleicher Schale sehr unterschiedlich hoch gefüllt sein
    können – bei ¹²⁷Te sitzen die Protonen ganz unten in der 82er-Schale (1g7/2), die Neutronen schon
    ganz oben (1h11/2). Ausgeschaltet bleibt die einfache Darstellung mit einer Stufe je Hauptschale.
    Wie weit die Protonenhälfte angehoben wird, rechnet das Werkzeug **aus dem Modell**: so weit, dass
    beim **häufigsten stabilen Isotop** des Elements beide Hälften gleich hoch gefüllt sind. Dadurch
    stimmt das Bild für stabile Kerne, und neutronenreiche bzw. protonenreiche Kerne zeigen von selbst
    die zu hohe Seite. Die Schalen reichen bis zur erwarteten magischen Zahl **184**, sodass auch
    schwere Kerne mit mehr als 126 Neutronen vollständig dargestellt werden.
- **Induktion und Feldlinien** (Mathe & Physik, Symbol: eine **Spule**): Wann entsteht eine Spannung?
  Ein **Film** führt in zehn Kapiteln durch Grundidee, bewegten Magneten, bewegte Spule, Homogenität,
  Feldstärke, **Wechselfeld**, Fläche, Drehung, Zusammenfassung und eine Aufgabe; daneben lässt sich
  alles **selbst ausprobieren**. Zwei Niveaus, umschaltbar zwischen **Qualitativ** (Klasse 10,
  LehrplanPlus) und **Quantitativ** (Oberstufe, mit Induktionsgesetz). Die Szene zeigt Magnet, **Feldlinien** und Spule, darunter
  laufen **Zahl der Feldlinien** und **Spannung** als Diagramme über der Zeit mit.
  - **Kapitel „Wechselfeld"** (nach „Feldstärke"): Der Elektromagnet liegt an **Wechselstrom**. Das Feld
    wird nicht nur stärker und schwächer, sondern **kehrt seine Richtung um** – die Feldlinien zeigen
    abwechselnd nach unten und nach oben (dann violett), **Nord- und Südpol tauschen den Platz** und die
    Zahl der Feldlinien wird im Diagramm negativ. So entsteht **ohne jede Bewegung** eine Wechsel­spannung;
    in der zweiten Hälfte verdoppelt sich die Frequenz und damit der Ausschlag (Û ∝ f). Das ist der
    Übergang zum **Transformator**.
  - Im **Experiment** schaltet ein Umschalter den Elektromagneten zwischen **Gleichstrom** und
    **Wechselstrom** um; bei Wechselstrom kommt ein Regler für die **Frequenz** (0,1 bis 2 Hz) dazu, und
    die Stromstärke wird als **Scheitelwert Î** (Oberstufe zusätzlich **B̂** und die Periodendauer T)
    angezeigt. **Doppelte Frequenz heißt doppelter Ausschlag** (Û = N · A · B̂ · 2πf): Sobald etwas
    schwingt oder sich dreht, liegt die **Spannungsachse auf dem größtmöglichen Ausschlag** (höchste
    einstellbare Frequenz) und bleibt beim Drehen am Frequenzregler **stehen** – sonst würde eine
    mitwachsende Achse genau den Effekt verschlucken, den man zeigen will. Abgeschnitten wird dabei
    nichts.
  - Im Kapitel **„Drehung"** steht die Spule beim Durchgang durch die **Senkrechte** genauso da wie
    im Experiment („senkrecht 1"): Die Fläche liegt parallel zu den Feldlinien, und es wird jetzt
    auch **keine einzige** mehr gezählt – vorher blieb je nach Raster eine Reihe übrig, obwohl die
    Fläche praktisch auf eine Kante geschrumpft war.
  - Unter **„Orientierung der Spule"** stellen **vier Knöpfe mit Sinnbildern** die Spule **waagrecht**,
    **senkrecht 1** (um die Querachse gekippt, die Fläche steht quer zum Blick) oder **senkrecht 2**
    (um die Hochachse gedreht, die Fläche steht in die Tiefe). Beide senkrechten Stellungen sind
    **physikalisch gleichwertig** – die Fläche liegt **parallel zu den Feldlinien**, es geht keine
    einzige hindurch, Φ = A · cos 90° = 0, und auch beim Bewegen entsteht keine Spannung –, im Bild
    sieht man aber beide Möglichkeiten. Der vierte Knopf **„drehen"** lässt die Spule **ständig
    rotieren** – der **Generator** zum Selbstausprobieren: Ein Regler **Drehzahl** (bis 1 Umdrehung
    pro Sekunde) bestimmt, wie schnell sie sich dreht, die Zahl der Feldlinien läuft mit **cos φ** auf
    und ab (in der Oberstufe steht φ in der Messwertliste), und am Messgerät entsteht eine
    **Wechselspannung**, deren Ausschlag mit der Drehzahl wächst. Vor dem Drehzahlregler sitzt ein
    **Play-/Pause-Knopf**: Er hält die Drehung an, wo sie gerade steht, und lässt sie mit derselben
    Drehzahl weiterlaufen (steht die Drehzahl auf null, startet Play mit einer halben Umdrehung pro
    Sekunde). Sobald die Drehung **steht** – angehalten oder Drehzahl ganz links (**„steht still"**) –,
    erscheint der Regler **„Drehen von Hand"**: Damit stellt man die Spule in jede Zwischenlage von
    **0° bis 180°** – bei 90° geht keine Feldlinie mehr hindurch. Von Hand drehen hält die Drehung an,
    löscht aber die eingestellte Drehzahl nicht.
  - Geregelt werden außerdem **Stromstärke**, **Querschnittsfläche** und – jetzt in **beiden
    Niveaus** – die **Windungszahl N** (50 bis 500); mehr Windungen heißt auch in Klasse 10 ein
    größerer Ausschlag. **Positionsregler gibt es keine mehr:** **Magnet und Spule schiebt man
    direkt im Bild** mit dem Finger – **kleiner wie großer Magnet** –, und ein Hinweis unten im Bild
    sagt das auch.
  - Feldlinien, die **nicht** durch die Spule gehen, sind **blasser** gezeichnet; die gezählten stechen
    dadurch deutlich hervor.
  - **Unter den Diagrammen** steht im Experiment eine schmale Leiste zum Auswerten:
    Die **Schneeflocke** friert die **Aufnahme** ein – Versuch und Diagramm bleiben stehen
    (im Bild steht dann **„Experiment · eingefroren"**), und erst jetzt lohnt sich das Messen in
    Ruhe. Ein Griff an irgendeinen Regler des Versuchs lässt die Aufnahme weiterlaufen; ein
    **Wechsel des Niveaus** nicht – man kann also eingefroren erst qualitativ schauen und dann
    die Zahlen der Oberstufe dazuschalten.
    **„Stelle"** legt eine **senkrechte Linie durch beide Diagramme**, die man **im Diagramm
    verschiebt**; sie bleibt an ihrem Platz im Bild stehen, während die Kurve durch sie
    hindurchläuft, und sagt in der Lücke zwischen den Diagrammen, **wie lange sie zurückliegt**.
    **„Tangente"** legt an dieser Stelle die **Tangente an die obere Kurve** – die Steigung ist genau
    die Spannung darunter (Oberstufe: **dΦ/dt in µWb/s**). **„Fläche"**: Mit dem Finger
    **über das untere Diagramm streichen** markiert einen Abschnitt **t₁ bis t₂** (ein Tipp nimmt ein
    kurzes Stück um die Stelle). Gefärbt wird die **Fläche unter der Spannungskurve**, und oben zeigt
    ein Pfeil die **Flussänderung** im selben Abschnitt – beides gehört zusammen:
    **∫U dt = −N · ΔΦ** (Klasse 10: „Fläche ≙ Änderung der Anzahl"). Die Zahlen stimmen überein,
    weil die Spannungskurve als **Steigung ohne Nachlauf** aus dem Verlauf der Feldlinien gerechnet
    wird; das Messgerät darf weiter etwas nachlaufen.
    Der Regler **„Glättung"** (0 bis 300 ms) ist für **Bewegungen von Hand** da: Schiebt man Magnet
    oder Spule mit dem Finger, ruckelt die Kurve. Geglättet wird die **obere** Kurve (Mittel über ein
    Fenster um jeden Punkt), und die **Spannungskurve wird daraus neu als Steigung gerechnet** –
    deshalb passen Fläche und Flussänderung auch dann noch zusammen. Die aufgenommenen Werte
    bleiben unverändert, der Regler lässt sich also auch im **eingefrorenen** Bild noch verstellen.
    Rechts zoomen zwei Knopfpaare die **Hochachsen** von **Anzahl bzw. Φ** und von **U** getrennt
    (halb- bis fünfzigfach – bei ganz langsamen Bewegungen ist die Spannung winzig); der Faktor steht
    **nur an der Achse** (**„in mV ×2"**), und die angeschriebenen
    Werte wandern mit. An den Knöpfen steht er bewusst nicht: Dort würde die Leiste beim Zoomen mal
    breiter, mal schmaler und dadurch umbrechen. Zwischen 881 und 1100 px Fensterbreite ist die
    linke Spalte schmal; dort rücken die Knöpfe der Leiste enger zusammen, damit sie auch auf einem
    iPad mit 1024 px quer **eine** Zeile bleibt. So lässt sich ein kleiner Ausschlag groß zeigen, ohne an den Reglern zu
    drehen. **Im Film gibt es die Leiste nicht** – dort erzählen die Kapitel die Diagramme selbst.
  - **Im Experiment sitzen die beiden Anzeigen klein oben links im Bild:** die **Zahl der Feldlinien**
    und das **Spannungsmessgerät**. Zwei Knöpfe darüber (**„Feldlinien"**, **„Messgerät"**) blenden sie
    einzeln ein und aus. Beide Fenster sind bewusst **schmal**: Bei der Zahl steht nur noch
    **„13 Feldlinien"** (die Zeilen „Die Anzahl bleibt gleich" und „keine Induktionsspannung" entfallen
    hier, in der Oberstufe bleibt die Werteliste), und vom Messgerät ist nur der **Zeigerbereich** zu
    sehen – dadurch ist die Anzeige **größer, ohne breiter zu werden**. Es geht im Bild nur darum,
    **dass** der Zeiger ausschlägt; **wie groß** die Spannung ist, zeigen die **Diagramme** darunter,
    die im Experiment **höher** sind.
    Dadurch bleibt rechts Platz für den **Einstellungsblock**, der nun **neben dem Experiment** steht
    und **genauso hoch** ist wie Bild und Diagramme zusammen: Man sieht beim Schieben der Regler zu,
    was im Bild passiert, statt scrollen zu müssen. **„Zurücksetzen"** sitzt unten am Blockende.
    Im **Film** bleibt alles wie gehabt – dort stehen beide Anzeigen groß in der rechten Spalte.
  - **Nur eine Kopfzeile.** Überschrift und Unterzeile sind weg (die Überschrift steht nur noch für
    Vorlesewerkzeuge im Text), ebenso die Untertitel unter den Niveaus. In der einen verbliebenen
    Zeile stehen links **zwei gleich gestaltete Umschalter** – **„Film / Experiment"** (vorher
    „Selbst ausprobieren") und **„Qualitativ / Quantitativ"** (vorher die Reiter „Klasse 10" und
    „Oberstufe") – und rechts die Tafelknöpfe. Bis hinunter zu 760 px bleibt das **eine** Zeile;
    der gewonnene Platz geht an Bild und Diagramme.
  In der Kopfzeile stehen **A− / A+** für die Schriftgröße und dieselben drei Knöpfe wie in den
  übrigen Werkzeugen: **🖼 Tafel** legt Szene und Diagramme als Bild neben das Werkzeug,
  **📋 Kopieren** nimmt sie in die Zwischenablage, und **⇪ Teilen** gibt den QR-Code an die Klasse –
  geteilt wird **genau die eingestellte Lage**: Modus, Niveau, Kapitel, Zeitpunkt und alle Regler des
  Experiments. **A− / A+** vergrößern Kopfzeile, Reiter, Bildunterschriften und Messwerte; dasselbe
  macht die Schriftgröße im **Kontextmenü der Tafel**.
  Der Umschalter **Film / Selbst ausprobieren** sitzt rechts **neben den Niveau-Reitern**, Kopfzeile
  und Reiterzeile brauchen dadurch nur noch **je eine Zeile** – bei schmalem Objekt entfällt der
  Untertitel und der Schalter heißt kurz **„Experiment"**.
- **Periodensystem** (im Reiter „Periodensystem" der Atomphysik): alle **118 Elemente** mit Symbol, Name, Ordnungszahl und Atommasse.
  Seine eigenen Bedienelemente stehen in **einer einzigen Zeile** (Suchfeld, **Protonen − +**,
  **Neutronen − +**, Nebengruppen, La/Ac, Einfärbung, Name) – die Knöpfe für Schrift, Bild
  und Drucken sitzen in der Atomphysik eine Zeile höher, allein geöffnet rechts in derselben Zeile.
  **↺ Ansicht** steht in der Atomphysik ebenfalls oben in der Reiterzeile (nur beim Periodensystem
  sichtbar), damit in der ersten Zeile Platz für die Schrittknöpfe bleibt; allein geöffnet bleibt er
  am Ende der Zeile.
  - **Protonen − +** springt zum **Nachbarelement** und stellt dabei dessen **häufigstes Isotop** ein
    (gibt es keines – Technetium, alles jenseits von Uran –, das langlebigste). **Neutronen − +**
    wechselt das **Isotop**: Die Infokarte nennt dann **Nuklid** (z. B. U-235), **Neutronenzahl** und
    **Halbwertszeit** mit der **natürlichen Häufigkeit** (U-235: 703 Ma · 0,72 % natürlich). Die Daten
    kommen aus derselben Datei wie die Nuklidkarte (`nuklid-data.js`), so dass beide Reiter dasselbe
    sagen. Einen Kern, den es nicht gibt, lehnt der Knopf ab und sagt es (`C-23 gibt es nicht`);
    jenseits von Plutonium meldet er, dass keine Kerne hinterlegt sind.
  Ein Tipp auf ein Element öffnet eine **Infokarte** (Atommasse, Kategorie, Zustand bei 20 °C, Schmelz- und
  Siedepunkt, Dichte, Elektronenkonfiguration); das **Suchfeld** findet Symbol, Name oder Ordnungszahl.
  **„Nebengruppen"** klappt die Gruppen 3–12 weg (Kurzform mit den Hauptgruppen), **„La/Ac"** blendet die
  Lanthanoide und Actinoide ein oder aus. Die **Einfärbung** lässt sich umstellen: Kategorien, Zustand bei 20 °C,
  Metalle/Nichtmetalle, **Elektronegativität**, **Ionisierungsenergie**, **Schmelzpunkt**,
  **Siedepunkt**, **Dichte** – oder ohne Farbe. Die fünf Größen bekommen einen **Farbverlauf**
  (hell = klein, kräftig = groß) mit einer Legende, die den kleinsten und den größten Wert nennt;
  Elemente ohne Wert (z. B. Edelgase bei der Elektronegativität) bleiben grau. So werden die
  **Trends im Periodensystem** sichtbar: Die Elektronegativität nimmt nach rechts oben zu, die
  Ionisierungsenergie ebenso, die hohen Schmelzpunkte liegen in der Mitte der Nebengruppen.
  Elektronegativität und Ionisierungsenergie stehen auch in der **Infokarte** jedes Elements. Der **Name** ist
  ein-/ausblendbar; die **Atommasse** steht ohne eigenen Schalter in der Zelle, sobald diese groß genug ist
  (ab etwa 46 Bildpunkten) – darunter wäre die Schrift nicht mehr zu lesen, und der frühere Haken dafür
  blieb in einem kleinen Werkzeugfenster wirkungslos. Dazu
  A−/A+, 🖼 Tafel, 📋 Kopieren und **🖨 Drucken** (Querformat). Läuft vollständig offline.
- **Nuklidkarte** (im Reiter „Nuklidkarte" der Atomphysik): alle **3082 Nuklide bis Plutonium (Z ≤ 94)** – N waagerecht,
  Z senkrecht, eingefärbt nach Zerfallsart: **stabil** (schwarz), **α** (gelb), **β⁻** (blau),
  **β⁺/e⁻-Einfang** (rot), **Protonen-** und **Neutronen-Emission**, **spontane Spaltung**; dazu eine Legende.
  **Zoomen** mit zwei Fingern, den Knöpfen **− / +** oder am Rechner mit dem Mausrad, **Verschieben**
  mit einem Finger; die Auswahlliste stellt feste Ausschnitte ein (ganze Karte, leichte Kerne Z ≤ 20,
  mittlere Z 20–60, schwere Z 80–94). Ab mittlerer Vergrößerung stehen die **Massenzahlen** in den
  Feldern, bei starker Vergrößerung zusätzlich **Symbol und Halbwertszeit**.
  - **Antippen** eines Nuklids öffnet eine **Infokarte**: Symbol, Name, Z, N, Massenzahl,
    **Halbwertszeit** (passend gerundet von Nanosekunden bis Milliarden Jahren), **Zerfallsart**
    (bei zwei Wegen mit Anteilen), das entstehende **Tochternuklid** und die **natürliche Häufigkeit**.
    **Nochmal auf dasselbe Nuklid tippen blendet die Karte wieder aus** (ein Tipp auf ein anderes
    Nuklid wechselt wie bisher direkt dorthin).
  - **Suchfeld:** `Cs-137`, `U238` oder `Kohlenstoff 14` springt zum Nuklid und wählt es aus.
  - **Protonen − + und Neutronen − +** in der ersten Zeile rücken die Auswahl **Feld für Feld** weiter:
    Protonen senkrecht, Neutronen waagerecht. Die Karte schiebt sich dabei nur so weit, dass das Feld
    im Bild bleibt. Ohne Auswahl greift der erste Druck das Nuklid, das der **Mitte des Ausschnitts**
    am nächsten liegt – man muss also nicht erst zielen. Gibt es den Nachbarn nicht, bleibt die
    Auswahl stehen und die Zeile sagt `He-2 gibt es nicht`; so sieht man die **Ränder der Karte**
    (Protonen- und Neutronen-Abbruchkante) beim Durchklicken von selbst.
  - **Zerfallsreihen:** Die vier klassischen Reihen (**Thorium 4n**, **Neptunium 4n+1**,
    **Uran-Radium 4n+2**, **Uran-Actinium 4n+3**) werden als Pfeilkette in die Karte gezeichnet –
    α-Schritte und β-Schritte farblich unterschieden. **„Zerfallsweg"** verfolgt die Kette eines
    beliebig ausgewählten Nuklids bis zum stabilen Ende. Mit **◀ ▶** geht man **Schritt für Schritt**
    durch die Reihe (Anzeige z. B. `Ra-224 —α→ Rn-220`, die Infokarte wandert mit), **alle** zeigt die
    ganze Kette, **✕** blendet sie aus.
  - **„magische Zahlen"** legt die Linien bei 2, 8, 20, 28, 50, 82 und 126 über die Karte.
    Dazu A−/A+, 🖼 Tafel, 📋 Kopieren und 🖨 Drucken. Daten: IAEA Nuclear Data Services
    (NUBASE/ENSDF), vollständig offline in `nuklid-data.js`.
- **Optiklabor** (Mathe & Physik): Strahlenoptik zum Anfassen. Die Bedienung ist wie beim Stromkreis
  aufgebaut: links **Neu, Speichern, Laden** und **Löschen**, in der Mitte die seitlich scrollenden
  **Bauteile** – und **hinter ihnen, ebenfalls mitscrollend, die vier Ansichtsschalter
  Dunkel, Lot & Winkel, virtuell und g und b**, damit für die Bauteile viel Platz bleibt –, rechts
  bleiben nur **▶ Animation, Zurück, Vor** und **Vorlagen** stehen; die zweite
  Zeile zeigt die Einstellungen des ausgewählten Bauteils. Bauteile sind **💡 Lampe** (Punktlichtquelle),
  **🔦 Laser** (paralleles Bündel), **Spiegel**, **Wölbspiegel**, **Linse**, **Hindernis**,
  **Blende** (Wand mit einstellbarer Öffnung), **Schirm** und **Himmelskörper** (runde Körper für Finsternisse). Jedes Bauteil wird mit dem Finger verschoben;
  das ausgewählte zeigt einen gestrichelten Kreis mit **Drehgriff**, dazu gibt es **↻ 90°**.
  Der Strahlengang wird laufend neu berechnet (Reflexion, Brechung an der dünnen Linse, Schatten).
  - **Benutzen oder Bearbeiten:** Der Umschalter blendet beim Arbeiten die **Datei- und Bauteilleiste**
    aus; sichtbar bleiben **▶ Animation**, **Dunkel**, **Lot & Winkel**, **virtuell** und **g und b**
    sowie die Einstellzeile des gewählten Bauteils – der Versuch lässt sich also weiter verschieben,
    drehen und umschalten, ohne dass neue Bauteile dazukommen.
  - **Einstellungen:** Lichtfarbe (6 Farben), bei der Lampe drei Betriebsarten – **rundum**,
    **einzelne Strahlen** oder **Lichtfeld**. Bei **einzelnen Strahlen** kommt mit **+** jeweils ein
    Strahl dazu (bis zu zwölf, **−** nimmt einen weg); jeder Strahl hat einen kleinen Punkt, an dem
    man ihn **greifen und in die gewünschte Richtung ziehen** kann – ideal für Bildkonstruktionen, bei
    denen nur zwei oder drei Strahlen gezeichnet werden sollen. Jeder dieser Strahlen bekommt eine
    **eigene Farbe**: den Punkt antippen wählt den Strahl aus (er erscheint dann als „Strahl 2" in der
    zweiten Zeile), die Farbfelder färben genau diesen Strahl, **„alle gleich"** überträgt die Farbe auf
    alle. Dazu **Strahlen oder kontinuierliches Lichtfeld**
    (dann eine gefüllte Lichtfläche statt einzelner Strahlen – so sieht man Schatten wie in Wirklichkeit),
    **Auflösung** und **Ausdehnung** der Lampe (ausgedehnte Lichtquellen erzeugen **Halbschatten**),
    wahlweise ein **Gehäuse** mit einstellbarem **Öffnungswinkel** (5°–350°), sodass die Lampe nur in
    eine Richtung leuchtet – gedreht wird sie am blauen Griff,
    Strahlenzahl und Bündelbreite beim Laser, **Brennweite f** mit Umschalter Sammellinse/Zerstreuungslinse
    bzw. Hohlspiegel/Wölbspiegel, Größe bzw. Radius.
  - **Dunkel** stellt auf schwarzen Hintergrund mit **additiver Farbmischung** um (farbige Schatten),
    **Lot & Winkel** zeichnet am Spiegel das Lot ein und beschriftet **α** und **α′**.
  - **virtuell** zeichnet die **virtuellen Strahlen gestrichelt** ein: am Spiegel die
    Rückverlängerungen hinter die Spiegelfläche (sie treffen sich im **Spiegelbild**) und an der Linse
    die Rückverlängerungen, wenn das Bild virtuell ist (Lupe oder Zerstreuungslinse).
  - **g und b** zeichnet die Abbildung durch die Linse ein: Die **Lampe ist der Gegenstand**, eingetragen
    werden die optische Achse, die **Gegenstandsweite g**, die **Bildweite b** (aus der Linsengleichung
    1/f = 1/g + 1/b) und der **Bildpunkt B** mit dem **Abbildungsmaßstab β** – bei g < f gestrichelt als
    **virtuelles Bild**, bei g = f mit dem Hinweis, dass kein Bild entsteht. Der Bildpunkt liegt genau dort,
    wo sich die berechneten Strahlen schneiden. Längen erscheinen in **cm** (10 px auf der Tafel = 1 cm).
  - **Rückgängig/Vor** für jeden Schritt, **Speichern/Laden** als Datei (.json), **Neu** leert die Fläche.
  - **Vorlagen:** Schatten (Kern- und Halbschatten), farbige Schatten (RGB), Reflexion am Spiegel,
    Sammellinse mit Brennpunkt, Zerstreuungslinse, Hohlspiegel, **Bildkonstruktion an der Sammellinse**
    (der Schirm steht in der Bildebene, alle drei Strahlen treffen dort denselben Punkt),
    **Lupe (virtuelles Bild)**, **Spiegelbild** (das Spiegelbild liegt immer im sichtbaren Bereich),
    Lochkamera sowie die Astronomie-Versuche
    **Mondphasen**, **Mondfinsternis** und **Sonnenfinsternis**: Sonne, Erde und Mond als Modell
    (nicht maßstabsgetreu), der Mond läuft auf seiner Bahn – **▶ Animation** startet und stoppt die
    Bewegung. Rechts unten zeigt ein Fenster, **wie der Mond von der Erde aus aussieht** (Sichel,
    Halbmond, Vollmond mit Prozentangabe, bei einer Mondfinsternis der verdunkelte Mond mit dem
    Hinweis „die Erde nimmt ihm das Sonnenlicht"). Der beleuchtete Teil liegt beim **zunehmenden**
    Mond rechts, beim **abnehmenden** links. Weil Erde und Mond im flachen Modell in einer Ebene
    laufen, gerät der Vollmond dort in jedem Umlauf in den Erdschatten – in Wirklichkeit ist die
    Mondbahn geneigt; die Vorlage weist beim Laden darauf hin.
- **Das Auge** (Physik 7/8, Optik): eigene Seite `auge.html`, aus dem Optiklabor über den Knopf
  **👁 Auge** erreichbar (auf der Tafel legt er das Auge als eigenes Objekt daneben, allein im
  Browser öffnet er einen neuen Tab); in der Tafel steht es auch direkt in der Werkzeugleiste.
  Gerechnet wird mit dem **reduzierten Auge**: Hornhaut und Linse zusammen als *eine* dünne Linse
  vorn am Augapfel (entspannt 41,7 dpt), dahinter die Netzhaut im Abstand **L** (normal 24 mm).
  Links die **Seitenansicht mit Strahlengang**, darunter **Gegenstand und Netzhautbild
  nebeneinander**, rechts die Regler, die Messwerte und eine Diagnose in Worten.
  - **Die Wahl steht in der Kopfzeile:** Neben dem Titel „Das Auge" stehen in *einer* Zeile die
    beiden Knopfpaare **Abbildung / Auflösung** und **anschaulich / maßstäblich** – je zwei
    Knöpfe als ein zusammenhängender Block, damit man sieht, was zusammengehört. Sie gehören zu
    keinem einzelnen Kasten und bleiben so auch bei ausgeblendeten Bedienelementen erreichbar.
    Wird die Fläche schmal (Tafel-Objekt, iPad hochkant), rutschen sie in eine zweite Kopfzeile.
    Daneben stehen der Knopf **Experiment** (siehe unten) und das **Zahnrad**: Dahinter steckt das
    Fenster **Einstellungen**, derzeit mit dem Umschalter **in Dioptrien / als Brennweite**.
  - **Experiment mit einer Testperson** (Knopf **Experiment** in der Kopfzeile): ein Versuch, bei
    dem nicht gerechnet, sondern gemessen wird. Welcher, hängt vom Modus ab.
    - Im Modus **Auflösung**: **zwei Punkte trennen.** Auf dem Schirm steht *ein* Punkt; nach dem
      Start teilt er sich und die beiden Punkte wandern langsam auseinander. Sobald die Testperson
      (aus z. B. 3 m) zwei sieht, stoppt sie – **„Stopp" rufen oder klatschen** (das Mikrofon hört
      mit, mit Pegelanzeige und einstellbarer Ansprechschwelle), ein **Tipp auf den Schirm** oder
      die **Leertaste** gehen immer. Ergebnis: Abstand d, Sehwinkel α = d/g in Bogenminuten und die
      Sehschärfe 1′/α, daneben die beiden gerechneten Grenzen (Beugung an der Pupille,
      Zapfenabstand) zum Vergleich. Einstellbar sind **Entfernung, Punktgröße, Kontrast,
      hell auf dunkel / dunkel auf hell, Geschwindigkeit** und **waagerecht/senkrecht**.
      **Punkte auf 1′ setzen** macht die Punkte so klein, dass man die Auflösung misst und nicht
      ihre Größe. **Ins Modell** überträgt die Messung in die Zeichnung.
    - Im Modus **Abbildung**: **der blinde Fleck.** Auf dem Schirm stehen ein **Fixierkreuz** und
      daneben ein Punkt (für das rechte Auge rechts, für das linke links). Die Testperson fixiert
      das Kreuz und geht darauf zu, bis der Punkt verschwindet; der gemessene Abstand kommt ins
      Feld. Ergebnis: Lage des blinden Flecks in Grad und sein Ort auf der Netzhaut
      (x = L · tan θ), mit dem zweiten Wert („taucht wieder auf bei") auch seine **Größe**.
    - **Gemessen wird immer ein Auge**, das andere wird locker abgedeckt: Den blinden Fleck sieht
      man nur einäugig überhaupt, und beim Auflösungsvermögen liegt man mit beiden Augen rund
      10 % zu gut (binokulare Summation). Die **Messwerte** sammeln sich nach Auge getrennt in
      einer Tabelle, mit Mittelwert.
    - **Schirm messen:** Weil ein Bildpunkt auf jedem Gerät anders groß ist (und am Beamer vom
      Abstand zur Wand abhängt), wird der Schirm **einmal je Gerät** mit dem Lineal gemessen:
      Balken zeigen, messen, Länge eintragen (Komma erlaubt). Der Wert bleibt auf dem Gerät
      gespeichert (`auge-schirm`); ändert sich die Darstellung (Vollbild, Tafelobjekt vergrößert,
      anderes Gerät), sagt das Fenster von selbst, dass neu gemessen werden muss. Ohne Messung
      rechnet es mit einem geschätzten Wert und schreibt überall dazu, dass geschätzt wird.
      Das Ergebnis nennt außerdem die **Genauigkeit**: wie viele Bogenminuten ein Bildpunkt und
      eine Reaktionszeit von 0,3 s ausmachen – und es meldet, wenn die Darstellung geruckelt hat.
    - **Großer Schirm** blendet die Bedienelemente aus (und geht, wo das Gerät es zulässt, ins
      Vollbild); als Tafelobjekt vorher mit **⤢** vergrößern oder das Werkzeug als eigene Seite
      öffnen. Alle Einstellungen und Messwerte reisen im Tafelobjekt und im Teilen-Link mit.
  - **Sechs Gegenstände in Reitern:** **Blume (0,30 m), Mensch (1,5 m) und Haus (7 m)** sowie drei einzelne
    **Leuchtpunkte** (Punkt A, B, C) stehen gleichzeitig in verschiedener Entfernung. Der Mensch
    hat den früheren Baum (6 m) abgelöst: Mit 1,5 m liegt er der Größe nach genau zwischen Blume
    und Haus, und jeder schätzt die Entfernung zu ihm aus eigener Erfahrung. Ältere Tafelobjekte und
    Teilen-Links, die noch einen Baum führen, werden beim Laden auf den Menschen umgesetzt und
    behalten dabei Entfernung und Schalter. Ein Reiter
    je Gegenstand in **einer Zeile**, die die ganze Breite des Kastens ausnutzt (die Leuchtpunkte
    nur als farbige Buchstaben **A**, **B**, **C**); der gewählte Reiter ist zugleich der **Bezug** – Messwerte und Diagnose gelten
    immer für ihn. Darunter stehen seine Entfernung (Regler, 11 cm bis 60 m) und seine Schalter;
    ein **Schalter „sichtbar"** blendet ihn ein und aus, der runde Pfeil **↺** setzt alle
    Gegenstände wieder auf ihre Entfernung und Höhe zurück. Der Farbpunkt im Reiter ist gefüllt
    (beim Leuchtpunkt der Buchstabe farbig), solange der Gegenstand im Bild ist. Ein Gegenstand wird beim Annähern **nicht größer**;
    größer wird nur sein **Bild auf der Netzhaut** (B = G · L / g).
  - **Leuchtpunkte mit eigener Farbe:** Punkt A, B und C sind Gegenstände ohne Ausdehnung – ein
    einzelner leuchtender Punkt in frei wählbarer Farbe (Farbfeld im Reiter). Ihr Bild auf der
    Netzhaut ist genau der **Zerstreuungskreis**; daran sieht man Schärfe und Unschärfe am
    klarsten, ohne dass die Form des Gegenstands ablenkt. Ein Leuchtpunkt lässt sich **frei in
    der Fläche ziehen**: waagerecht die Entfernung, senkrecht die **Höhe über der Achse**
    (**auf die Achse** setzt ihn zurück); senkrecht geht das auch in der Ansicht *maßstäblich*.
    Die Messwerte nennen dann die Höhe, den Winkel zur Achse und den Ort des Bildpunktes auf der
    Netzhaut (tan α · L) – und in beiden unteren Bildern steht der Punkt an der richtigen Stelle,
    im Netzhautbild also spiegelbildlich.
  - **Punkte auf dem Gegenstand:** Bei Blume, Mensch und Haus lassen sich **Punkt 1** und
    **Punkt 2** einzeln einblenden und
    am Gegenstand senkrecht verschieben. Jeder Punkt nimmt die **Farbe der Stelle** an, an der er
    gerade sitzt – oben auf der Blüte rosa, in der Blütenmitte gelb, am Stängel grün.
  - **Zentralstrahl oder Bündel:** je Gegenstand umschaltbar. Der Zentralstrahl durch die
    Pupillenmitte zeigt, **wohin** ein Punkt abgebildet wird; das Bündel durch die ganze Pupille
    zeigt, **wie viel Licht** ankommt und wie groß der Lichtfleck auf der Netzhaut wird. Das
    Bündel ist **durchscheinend gefüllt** – vor dem Auge der Kegel, den die Pupille einsammelt,
    dahinter der Kegel bis zur Netzhaut. So sieht man auf einen Blick, dass eine weite Pupille
    ein dickes Bündel bedeutet und wo sich das Licht trifft. Der **Lichtfleck auf der Netzhaut
    folgt ihrer Krümmung** – gezeichnet wird das Stück Netzhautbogen zwischen den beiden
    Auftreffpunkten, nicht die Sehne dazwischen.
  - **anschaulich oder maßstäblich:** Maßstäblich stimmen Winkel und Größen – dann liegen die
    Gegenstände allerdings weit außerhalb des Bildes und ein naher läuft oben und unten heraus.
    Maßstäblich werden Blume, Mensch und Haus deshalb **gar nicht gezeichnet** – nur ihr Licht
    kommt von links herein; sichtbar bleiben die Leuchtpunkte, die dort nach oben und unten
    gezogen werden können.
    **Anschaulich** holt alles näher heran: Die Entfernungen sind logarithmisch verkürzt, jede Art
    hat eine feste Zeichenhöhe, und man sieht in der Seitenansicht, **welcher Gegenstand scharf
    abgebildet wird** und wo der **Lichtfleck auf der (weiterhin krummen) Netzhaut** sitzt. Hier
    lässt sich ein Gegenstand auch **mit dem Finger** näher heran oder weiter weg ziehen.
    Im Auge selbst wird immer maßstäblich gerechnet und gezeichnet.
  - **Lupe über der Seitenansicht:** Für ein Detail – die Pupille, der Lichtfleck, die Sehzellen
    auf der Netzhaut – lässt sich die ganze Zeichnung vergrößern: **mit zwei Fingern** auf dem
    Bild, am Rechner mit dem Mausrad, oder mit **−** und **+** in der Überschrift des Kastens
    (bis 12-fach). Ins Detail gezoomt schiebt ein Finger im Leeren das Bild, Gegenstände und
    Punkte lassen sich weiter ziehen. **1:1** zeigt wieder die ganze Ansicht und ist
    hervorgehoben, solange vergrößert wird.
  - **Schärfentiefe:** Weil mehrere Gegenstände gleichzeitig abgebildet werden, ist im
    Netzhautbild zu sehen, dass immer nur *eine* Entfernung scharf ist; bei kleiner Pupille
    werden alle schärfer. Das Bild steht auf dem Kopf, wie im echten Auge.
  - **Zwei verschiedene Unschärfen, zwei verschiedene Darstellungen:** Beim Auge **mit Linse**
    kommt die Unschärfe allein von der falschen Akkommodation. Ihre Zerstreuungskreise sind
    winzig gegen das Bild (2 dpt daneben: 0,2 mm auf 24 mm Netzhaut) – ohne Übertreibung bliebe
    ausgerechnet ein großer, naher Gegenstand wie die Blume scheinbar scharf. Sie wird deshalb
    **stark übertrieben** gezeichnet (16-fach), aber **sanft gedeckelt**: Sie läuft gegen den
    Fleck, den dasselbe Auge **ganz ohne Linse** hätte, und wird nie größer. Schlechter als gar
    keine Linse kann eine bloß falsch eingestellte Linse auch in Wirklichkeit nicht sein, und so
    bleibt die Reihenfolge beim Umschalten stimmig (Blume in 50 cm, 4 mm Pupille, gezeichneter
    Fleck: 1 dpt daneben 1,5 mm, 2 dpt 2,6 mm, 8 dpt 4,2 mm – ohne Linse 4,2 mm).
    **Ohne Linse** wird dagegen **maßstäblich** gezeichnet: Der Fleck ist schon in Wirklichkeit
    so groß wie die Pupille (1 mm Blende: 1,0 mm, 8 mm Blende: 8,4 mm), und gerade daran soll man
    sehen, dass eine enge Blende ein brauchbares – wenn auch dunkles – Bild liefert. Welche der
    beiden Darstellungen gerade gilt, sagt das Bild unten rechts. Gezeichnet wird die Unschärfe
    **ohne `ctx.filter`**: Safari kennt die Eigenschaft zwar und gibt sie auch zurück, zeichnet
    den Weichzeichner aber nicht (nachgemessen in Safari 26 am Mac und am iPad – die Blume blieb
    gestochen scharf, auch ohne Linse). Stattdessen wird das Bild einmal auf eine Hilfsfläche
    gezeichnet und dort über das Zerstreuungsscheibchen verteilt – mit fallender Deckkraft
    1, ½, ⅓ … ist das genau der Mittelwert aller Versetzungen. Das ist zugleich das richtige
    Modell (gleichmäßig ausgeleuchtete Scheibe statt Gaußschem Verlauf) und läuft überall
    gleich. Große Scheibchen werden dabei auf einer gröberen Hilfsfläche gerechnet, sonst
    bräuchte ein dünner Blumenstiel hunderte Kopien, um nicht als Leiter zu erscheinen.
  - **„Scharf" heißt überall scharf:** Die Linsengleichung liefert eine *ebene* Bildfläche, die
    Netzhaut ist aber gewölbt – ein Punkt weit neben der Achse läge dann hinter ihr und wäre
    unscharf, obwohl scharf gestellt ist. Deshalb wird der Bildpunkt **längs des Zentralstrahls
    von der Netzhaut aus** gemessen: Scharf gestellt liegt er genau auf der Netzhaut, sonst um
    b − L davor oder dahinter. Das Auge behält so seine runde Form, und trotzdem sind nach
    „Scharf stellen" alle Punkte derselben Entfernung scharf – auch die Leuchtpunkte A, B und C
    weit oben oder unten.
  - **Bildhelligkeit (in der Überschrift über den beiden Bildern):** Eine enge Pupille macht das
    Netzhautbild schnell so dunkel, dass im Unterricht nichts mehr zu erkennen ist. Regler,
    **echte Helligkeit** und **Bild umdrehen** stehen deshalb gleich neben den beiden Bildern,
    auf die sie wirken – im Modus „Auflösung“, wo es diese Bilder nicht gibt, sind sie weg.
    Der Regler hellt
    es deshalb **unabhängig von der Pupille** auf; **echte Helligkeit** stellt wieder auf den
    Wert, den die Pupillenöffnung wirklich durchlässt (Quadrat des Durchmessers). Unter dem Bild
    steht beides: der gezeigte Wert und, wenn aufgehellt wurde, der echte dahinter.
  - **Akkommodation:** Der Regler erhöht die Brechkraft; dabei wird die **Linse in der
    Seitenansicht sichtbar dicker und im Durchmesser kleiner**, und die **Zonulafasern**
    erschlaffen. „scharf" rechnet den nötigen Wert aus.
  - **Alter und Alterssichtigkeit:** Statt der Akkommodationsbreite wird das **Alter** eingestellt;
    die Breite folgt der Faustformel **15 dpt − 0,25 dpt je Lebensjahr** (20 Jahre 10 dpt,
    45 Jahre knapp 4 dpt, 60 Jahre fast nichts). Die Knöpfe **junges Auge** und
    **Alterssichtigkeit** springen dorthin. Für die deutliche Sehweite den Gegenstand auf
    25 cm stellen: Dafür sind genau 4 dpt nötig – die Messwerte führen die Zeile
    „für s₀ = 25 cm nötig" dauerhaft mit.
  - **„anschaulich" und „maßstäblich" sind entkoppelt:** Maßstäblich stimmt jede Länge, gerechnet
    wird mit der wirklichen Höhe über der Achse. Anschaulich bekommt jede Art eine **feste
    Zeichenhöhe** (sonst wäre die Blume ein Krümel neben dem Haus) und der Raum davor ist
    **logarithmisch gestaucht** – der gezeichnete Punkt liegt dann nicht dort, wo der wirkliche
    Strahl herkommt. Gerechnet wird in dieser Ansicht deshalb mit der Richtung, die man im Bild
    **sieht**: Sonst bekäme der **Zentralstrahl an der Linse einen Knick**, obwohl er durch die
    Linsenmitte läuft und dort gar nicht gebrochen wird. (Beim **Bündelrand** bleibt ein Rest:
    Die Pupille wird maßstäblich gezeichnet, die Entfernung nicht – der gezeichnete
    Öffnungswinkel ist deshalb größer als der wirkliche. Das ließe sich nur durch echten Maßstab
    beheben: Schon für 50 cm bräuchte das Bild die 21-fache Augenlänge an Platz.) Am
    Auflösungsmodus ändert das nichts, dort stehen die Punkte ohnehin auf ihrem Sehwinkel.
  - **Augapfel, Netzhaut und Sehnerv:** Netzhaut und Irisblende sind **dünne Linien**
    (Strichbreite 5,5 % bzw. 5,8 % der halben Augenhöhe) – dick gezeichnet verdecken sie bei
    kurzem Augapfel die Bildpunkte. Der **Sehnerv** ist kein angesetzter Strich mehr, sondern
    eine Fläche, deren **Wurzel ein Stück der Augapfel-Kontur selbst** ist: Von dort läuft sie
    senkrecht zur Kontur nach außen und verjüngt sich leicht. Dick gezeichnet wirkte er wie ein
    Stiel; jetzt ist er rund **ein Siebtel des Augendurchmessers** breit – so dick ist der
    Sehnerv auch in Wirklichkeit (3–4 mm bei 24 mm Augapfel). Gezeichnet wird er **vor
    dem Augapfel, aber hinter der Netzhaut** – die deckt die Wurzel ab, so wie sie es am blinden
    Fleck auch tut. Ein aufgesetzter Strich sah dagegen aus, als läge er vor dem Auge.
  - **Irisblende:** Die Pupille (1–8 mm) wird der Kontur des Augapfels folgend gezeichnet – und
    weil sie eine Öffnung ist, **bricht die Kontur des Augapfels dort ab**, statt quer vor der
    Linse durchzulaufen. Sie
    ändert **Helligkeit** (Quadrat des Durchmessers) und **Schärfentiefe** gegenläufig.
    Die **Brille wird gezeichnet, solange sie aufgesetzt ist – auch mit 0 dpt**: Beim Normalauge
    liefert „Passende Brille" genau 0 dpt, und ohne diese Regel wäre die Brille danach spurlos
    verschwunden und ließe sich mit „Brille auf" nicht zurückholen. Mit 0 dpt steht dort eine
    planparallele Scheibe mit der Aufschrift „Brille ohne Wirkung" – Fensterglas, also genau
    das, was ein Auge ohne Fehlsichtigkeit braucht.
    **„ohne Linse"** macht daraus die **Lochkamera**: in jeder Entfernung gleich scharf, aber
    nur so scharf, wie die Blende eng ist – und dann sehr dunkel (1 mm: 2 % Licht und fast
    scharf, 8 mm: volles Licht und Matsch). Mehr Helligkeit gibt es nur gegen Schärfe; die Linse
    macht beides zugleich möglich, dafür nur in *einer* Entfernung. Das Bündel **startet auch
    ohne Linse im Gegenstandspunkt** und läuft von dort auseinander – Licht geht von jedem Punkt
    nach allen Seiten weg, und die Blende schneidet daraus ein schmales Büschel heraus.
    (Anschaulich sind die Entfernungen verkürzt, die Pupille aber maßstäblich: Der gezeichnete
    Öffnungswinkel ist deshalb größer als der wirkliche. Im Auge selbst, wo der Maßstab stimmt,
    laufen die Strahlen mit der wirklichen Steigung weiter.)
  - **Fehlsichtigkeit und Brille:** Die **Länge des Augapfels** (21–27,5 mm) ist einstellbar – der
    Augapfel wird wirklich länger bzw. kürzer, die Netzhaut rückt mit, und eine gestrichelte
    **24-mm-Linie** zeigt, wo sie beim Normalauge läge. Die Brille (−8 bis +8 dpt) gleicht es aus.
  - **Dioptrien oder Brennweite:** ein Umschalter gibt alle Brechkräfte wahlweise als **D** oder
    als **Brennweite f = 1/D** an (entspanntes Auge 41,7 dpt = 24 mm).
  - **Auflösung (Wellenaspekt):** Der zweite Reiter zeigt **zwei Punkte**, die über die Pupille
    **gebeugt** werden. **Abstand** und **Entfernung** der Punkte haben je einen eigenen Regler
    und lassen sich auch **direkt im Bild ziehen**: Ein Punkt folgt dem Finger **waagerecht in
    der Entfernung und senkrecht im Abstand**, beides unabhängig voneinander. Weil der Winkel
    hier stark übertrieben gezeichnet wird, wäre das besonders auffällig: Der Bildpunkt wird
    deshalb **vom Zentralstrahl aus gemessen** (siehe „Scharf heißt überall scharf" oben).
    Entscheidend ist allein der **Winkel α
    zwischen den beiden Zentralstrahlen**: **tan α = d / g**, auf der Netzhaut **s = α · L**.
    Unter den Reglern steht diese Rechnung mit den aktuellen Werten und daneben die Grenze der
    Beugung **α_min = 1,22 · λ / p** – beides als Winkel, deshalb ändert sich am Bild nichts,
    wenn man Abstand *und* Entfernung verdoppelt. Beim Umschalten auf Auflösung werden die
    Leuchtpunkte A, B und C ausgeblendet, damit die beiden Messpunkte für sich stehen.
    Mit **Bündel / Zentralstrahl** lassen sich auch hier beide Punkte zugleich umschalten – der
    Zentralstrahl allein hält die Zeichnung frei, wenn es nur um den Winkel α geht.
    In diesem Modus steht die Abbildung nicht zur Debatte: Es wird **immer mit Linse gerechnet
    und von selbst scharf gestellt** (Akkommodationsregler, „scharf" und „ohne Linse" sind
    ausgeblendet), damit keine Unschärfe das verwischt, worum es geht. Einstellbar bleiben
    **Pupille** und **Wellenlänge** – beide ändern die Beugungsscheibchen.
  - **Zwei Grenzen, die stärkere zählt:** Das Auflösungsvermögen hängt an zwei ganz
    verschiedenen Dingen, beide reine Winkel: die **Beugung** (α ≥ 1,22·λ/p) und das **Raster der
    Sehzellen** (α ≥ 2a/L, sonst liegt zwischen den Maxima keine dunklere Zelle). Messwerte und
    Beschriftung nennen beide einzeln und sagen, welche gerade die Grenze setzt. Der Knopf
    **Beugung an / ohne Beugung** schaltet die erste ab: Ohne sie bleibt jeder Punkt ein Punkt,
    es zählt allein das Raster, und eine feinere Netzhaut löst **immer weiter** auf. Mit Beugung
    ist bei 1,22·λ/p Schluss, auch bei noch so dichten Zellen – **so legt die Beugung fest, wie
    fein die Sehzellen überhaupt stehen müssen**.
  - **Auflösungswinkel zeichnen:** Der Knopf **Auflösungswinkel** legt die Geometrie in die
    Seitenansicht: den Abstand **d** als Maßpfeil, die Entfernung **g** als Maßlinie, den Winkel
    **α** als Bogen an der Pupille (tan α = d/g ≈ α) und die **Auflösungsgrenze als gestrichelten
    Keil** aus der Pupillenmitte. Beides ist gleich stark übertrieben gezeichnet, der Vergleich
    stimmt also: Liegen die Punkte außerhalb des Keils, sind sie zu trennen (grün), innerhalb
    verschmelzen sie (rot). Maßstäblich entfällt die Bemaßung von d und g – dort liegen die
    Punkte weit außerhalb des Bildes –, Keil und Winkelbogen bleiben.
  - **Sehzellendichte:** Der Regler zeigt Abstand *und* Dichte (2,5 µm · 160 000/mm²) und
    **rastet bei 2,5 µm ein** – so fein ist die Netzhaut in der Sehgrube wirklich. Nur bei
    dieser Einrastung steht der blaue Hinweis unter dem Regler, sonst bleibt die Zeile weg;
    was die Beugung verlangt, sagen die Messwerte. Der Bereich ist 1 bis 20 µm, der Regler
    aber **logarithmisch** geteilt (wie der für die Entfernung): Jede Halbierung des Abstands
    bekommt gleich viel Weg. Entscheidend ist das am feinen Ende – dort, wo dichtere Zellen
    nichts mehr bringen, weil die Beugung die Grenze setzt. Dieser Bereich (bei 4 mm Pupille
    unter 2,0 µm) lag linear auf 5 % des Reglerwegs und war kaum zu treffen, jetzt sind es
    rund 23 %; die Einrastung auf 2,5 µm sitzt bei 31 %. Stellt man
    die Zellen enger, ändert sich an dem, was sie melden, nichts mehr – die Beugung liefert
    höchstens Einzelheiten im Abstand des Scheibchenradius, dafür genügen Zellen im Abstand r/2
    (bei 4 mm Pupille rund 2 µm). Stellt man sie weiter, geht sichtbar Information verloren.
    So wird klar, warum das Auge mit 2,5 µm gut abgestimmt ist.
  - **Licht in der Farbe der Wellenlänge:** Das Beugungsbild, die Sehzellen und die
    Helligkeitskurve werden in der Farbe gezeichnet, die zur eingestellten Wellenlänge gehört
    (400 nm violett bis 700 nm rot).
    Anschaulich wird dabei die **Netzhaut selbst in Sehzellen unterteilt** gezeichnet: Jede Zelle
    ist ein Stück Netzhautbogen von der Länge eines Zapfenabstands, eingefärbt mit dem Licht, das
    dort ankommt – die beiden **Beugungsscheibchen werden so zu Flecken auf der krummen
    Netzhaut**. Darunter dieselbe Sache als gerader Streifen mit Maßstabsbalken.
    **Beide zeigen denselben, festen Ausschnitt der Netzhaut** (±35 µm, die Bildunterschrift
    nennt ihn, solange die Lupe des Kastens nicht angefasst wird), also auch gleich viele und
    gleich große Sehzellen **an denselben Stellen**: Die Zellen liegen **symmetrisch zur
    optischen Achse**, auf der Achse selbst liegt also die **Fuge** zwischen zwei Zellen. Nur
    diese Lage passt zur Grenze α ≥ 2a/L – die beiden Punkte stehen symmetrisch zur Achse und
    verlassen deshalb genau bei diesem Winkel gemeinsam die beiden mittleren Zellen. (Läge eine
    Zelle mittig auf der Achse, bliebe schon bei α = a/L eine Zelle dazwischen dunkel, und das
    Bild widerspräche dem Grenzwinkel.) Die senkrechten Striche im
    Lichtbild sind die **Grenzen zwischen den Sehzellen** und stehen genau über den Fugen des
    Streifens darunter. Fest heißt: Es wird nie
    *von selbst* gezoomt – die Sehzellen bleiben genau so lange gleich groß, wie ihr eigener
    Regler nicht angefasst wird. Der Punktabstand verschiebt nur die Flecken, die Pupille
    ändert nur die Scheibchen.
  - **Lupe von Hand:** Wandern die Flecken aus dem Bild (weit auseinander stehende Punkte), sagt
    das Bild das, und mit **−** und **+** in der Überschrift des Kastens – oder **mit zwei
    Fingern** auf dem Bild, am Rechner mit dem Mausrad – lässt sich der Ausschnitt ändern
    (±2,5 mm bis ±3 µm). **±35 µm** stellt ihn wieder auf den festen Wert. Diese Lupe zoomt
    **nur in diesen Kasten** hinein: Die Sehzellen auf der Netzhaut in der Seitenansicht
    bleiben, wie sie sind – dort gilt immer der feste Ausschnitt. Der Maßstabsbalken sucht
    sich eine passende runde Länge. (Für ein Detail der Seitenansicht ist die Lupe über ihr da.)
  - **Intensitätsdiagramm:** Der Knopf **Intensität** blendet darunter den Verlauf ein –
    schwarze Linie, Fläche darunter in der Farbe des Lichts. Normalerweise bleibt er aus,
    dann haben die beiden Bilder mehr Platz. Ist er an, erscheint daneben ein Umschalter
    **Summe / einzeln**: *Summe* zeigt, was wirklich auf die Netzhaut fällt, *einzeln* jedes
    Beugungsscheibchen für sich – in den Farben der beiden Punkte aus der Seitenansicht.
    Einzeln ist das **Rayleigh-Kriterium** unmittelbar abzulesen (Maximum der einen Kurve im
    ersten Minimum der anderen); der Maßstab bleibt derselbe, die beiden Kurven addieren sich
    also sichtbar zur Summe. Das Urteil nennt beide Gründe
    getrennt: das **Rayleigh-Kriterium** (reicht die Beugung?) und das **Abtast-Kriterium**
    (reichen die Sehzellen?).
  - **Bedienelemente ausblenden:** Der kleine Pfeil **▸** oben rechts schiebt die ganze Spalte
    mit den Bedienelementen nach rechts weg – Seitenansicht und Netzhautbild bekommen die volle
    Fläche (zum Zeigen an der Tafel). **◂** holt sie zurück; der Knopf bleibt dabei stehen.
  - **Kästen zum Ausklappen:** Ein Tipp auf die Überschrift von **Gegenstände**, **Zwei Punkte**,
    **Einstellen**, **Auge und Brille** oder **Messwerte** klappt den Kasten zu und wieder auf –
    auf kleinen Flächen bleibt so mehr Platz für die Zeichnung. Der Zustand wird mitgeteilt.
  - **Auch die Angaben in der Seitenansicht klappen zu:** Der Text links oben (im Modus
    „Abbildung" die Entfernungen, im Modus „Auflösung" Punkte, Sehwinkel und Grenze) verdeckt
    an der Tafel leicht den Gegenstand – und oft soll die Klasse erst das Bild sehen und die
    Zahlen danach. Ein Tipp darauf klappt ihn zu, übrig bleibt **„▸ Entfernungen"** bzw.
    **„▸ Punkte und Winkel"**; ein Tipp darauf holt ihn zurück. Ein Griff (Gegenstand,
    Leuchtpunkt) hat Vorrang, damit ein Punkt, der gerade dort oben steht, ziehbar bleibt.
  - **A− / A+** ändern die Schriftgröße, **🖼 Tafel / 📋 Kopieren** legen Seitenansicht und
    Netzhautbild als Bild auf die Tafel bzw. in die Zwischenablage, **⇪** gibt die ganze
    Einstellung als QR-Code an die Klasse.
- **Bewegungsdiagramme** (Mathe & Physik): Eine Bewegung **mit dem Finger aufnehmen** und sofort als
  **t-x-, t-v- und t-a-Diagramm** sehen. Im Aufnahmefeld liegt ein **Lineal in echten Zentimetern**
  (Maßstab in den Einstellungen, iPad ca. 52 px/cm); solange der Finger aufliegt, wird aufgezeichnet,
  beim Abheben ist die Aufnahme fertig. **1D** nimmt nur die waagerechte Bewegung (Messstreifen),
  **2D** die ganze Bahn in der Ebene – dann lassen sich **x**, **y** oder **x + y** zeigen.
  - **Ein ruhender Finger wird mit aufgezeichnet:** Bleibt der Finger liegen, ohne sich zu bewegen,
    **läuft die Zeit weiter** – und mit ihr das Diagramm: x(t) wächst als **waagerechte Linie**,
    v(t) liegt auf der **t-Achse**. Vorher blieb die Aufnahme in so einer Pause einfach stehen, weil
    nur Bewegungen gemeldet werden; jetzt misst das Werkzeug in der Pause selbst nach. Das zählt
    besonders bei **Ziel und Battle**: Wer an der richtigen Stelle **wartet**, bekommt die Zeit
    jetzt als **Treffer** gutgeschrieben statt als Lücke.
  - **Das Lineal liegt oben (1D, waagerecht):** Es klebt am **oberen Rand** des Aufnahmefeldes, mit
    den **Zahlen darüber** und der Messkante nach unten – so **verdeckt der streichende Finger es
    nicht**, und man sieht während der Aufnahme, wo der Körper gerade steht. Messpunkte, Pfeile und
    Körper hängen **unter** dem Lineal, der **Hinweis** steht am unteren Rand. Unter dem Lineal
    stehen keine Anzeigen mehr – die Zeile „Punkte im Abstand von …" und der **Pfeilmaßstab** sind
    dort weg (der Zeitabstand steht in den Einstellungen). Dadurch ist das Feld **flach**; der
    gewonnene Platz gehört den Diagrammen. Nur mit **Vektoren** wird es wieder höher: Dann läuft die
    **Zeitspur vom Lineal aus nach unten** – wie ein Streifen aus dem Zeitschreiber –, und der
    Maßstab der Pfeile steht wieder darunter. In **2D** bleibt alles wie bisher.
  - **Aufteilung im 2D-Modus:** Zwischen Zeichenfläche und Diagrammen liegt ein **Balken mit Griff**,
    den man mit dem Finger **ziehen** kann – nach links und rechts, wenn beide nebeneinander liegen,
    nach oben und unten im Hochformat. Liegt die Zeichenfläche **hinten** (siehe Einstellung oben),
    zieht man sie vom anderen Rand her auf. So bekommt mal die Aufnahme, mal die Auswertung mehr Platz.
    Ein **Doppeltipp** stellt die Standardaufteilung wieder her; die Einstellung wird mit dem Projekt
    gespeichert.
  - **Waagerecht oder senkrecht (1D):** Der Umschalter **x →** / **y ↑** neben **1D / 2D** legt die
    Richtung der Aufnahme fest. Bei **x →** liegt das Aufnahmefeld von Haus aus **über** den
    Diagrammen und das Lineal waagerecht darin; bei **y ↑** steht es **links senkrecht neben** den
    Diagrammen, das Lineal läuft von unten nach oben, und der Finger bewegt sich senkrecht – gut
    für **Fall- und Steigbewegungen**. Die Diagramme heißen dann **y(t), v(t), a(t)**, ebenso die
    Tabelle und die Export-Datei. Mit **Vektoren** läuft die Zeitspur im senkrechten Feld **nach
    rechts** (waagerecht: nach unten). Im **Battle** wird immer senkrecht aufgenommen.
    Das senkrechte Feld ist bewusst **schmal**, damit den
    Diagrammen daneben möglichst viel Breite bleibt. Unter dem senkrechten Lineal steht nur noch
    die **Null**, darum beginnt es **ganz unten am Rand** und die Skala wird entsprechend länger;
    nur mit **Vektoren** stehen Legende und Fußzeile wieder darunter, dann fängt es höher an
    (beide schrumpfen dort so weit, dass sie in die schmale Spalte passen). Eine schon aufgenommene Bewegung bleibt beim Umschalten
    stehen, nur die Beschriftung wechselt.
  - **Wo das Aufnahmefeld liegt, ist einstellbar** (⚙ **Einstellungen**): **oben bzw. links**,
    **unten bzw. rechts** oder **automatisch**. Bei **x →** liegt das Feld über oder unter den
    Diagrammen, bei **y ↑** und in **2D** links oder rechts daneben (im Hochformat darüber oder
    darunter – dort wandert der Ziehbalken mit). **Automatisch** ist die Voreinstellung: bei
    **Aufnahme** liegt das Feld davor, im **Ziel**-Modus dahinter, weil dort sonst die Hand auf
    der Zielkurve liegt. Im **Battle** stehen die beiden Felder immer an den Fensterrändern. Die
    Wahl merkt sich der Browser (wie der Maßstab) und wird mit dem Projekt gespeichert.
  - **Ziel (1D):** Der Umschalter **Aufnahme / Ziel / Battle** neben **1D / 2D** startet zwei Spiele
    zum Lesen von Diagrammen. Bei **Ziel** wählt man zuerst, **welches Diagramm vorgegeben** wird
    (**x(t)**, **v(t)** oder **a(t)**) und wie lange es dauert (**5, 8, 10, 15, 20, 30 s** oder
    **„frei …"** mit eigener Sekundenzahl bis 300); mit **„✎ zeichnen"** (der Knopf ist dann dunkel
    hervorgehoben)
    zieht man die **Zielkurve freihand** mit dem Finger in dieses Diagramm. Danach versucht man, sie
    im Aufnahmefeld **nachzufahren**. Dafür rückt das **Aufnahmefeld hinter die Diagramme** – bei
    **x →** **unter** sie, bei **y ↑** **rechts** daneben –, so liegt die **Hand nicht auf der
    Zielkurve**, die man gerade nachfährt (in den Einstellungen lässt sich das festlegen).
    Um die gestrichelte Zielkurve liegt ein **Trefferband**, und
    unter den Diagrammen steht, **wie viel Prozent der Zeit** man darin lag und wie groß die
    **mittlere Abweichung** war. Ist **v(t)** oder **a(t)** vorgegeben, wird es zur eigentlichen
    Denkaufgabe – man muss sich überlegen, **wie man sich bewegen muss**, damit die abgeleitete
    Größe stimmt. **„Ziel weg"** löscht die Kurve, ein Wechsel des Diagrammtyps oder der Dauer
    ebenso.
  - **Unerreichbare Ziele werden abgefangen:** Zu einer Geschwindigkeits- oder
    Beschleunigungskurve gehört ein **Weg** – bei v(t) die Fläche darunter, bei a(t) zusätzlich die
    frei wählbare Anfangsgeschwindigkeit. Passt dieser Weg nicht in das Aufnahmefeld, ließe sich das
    Ziel gar nicht nachfahren. Das Werkzeug rechnet das beim Zeichnen nach und **verkleinert die
    Kurve so weit, dass sie machbar ist** (bei x(t) schiebt es sie notfalls ins Feld); unter den
    Diagrammen steht dann, wie viel Weg nötig gewesen wäre und auf wie viel Prozent verkleinert
    wurde. Beim Wechsel ins **Battle** wird erneut geprüft, weil die beiden Felder dort anders lang
    sind. Das **Trefferband** passt sich mit an, damit es nach dem Verkleinern nicht breiter ist als
    die Kurve selbst.
  - **Battle (1D):** dasselbe Ziel, aber mit **zwei Aufnahmefeldern** – je eines am **linken und am
    rechten Fensterrand**, senkrecht, damit sich zwei Finger nicht in die Quere kommen. **„▶ Countdown"**
    zählt **3 – 2 – 1** herunter und startet dann **beide Aufnahmen gleichzeitig**; die Felder zeigen
    die Restzeit, und ist der **Ort** vorgegeben, läuft ein **Ring** am Lineal mit, der zeigt, wo man
    gerade sein müsste. Am Ende stehen **beide Kurven** in den Diagrammen (links violett, rechts
    orange), **beide Trefferquoten** in den Feldern und der **Sieger** unter den Diagrammen.
  - **Zurücksetzen (🗑):** Der Knopf verwirft **Aufnahme und Zielkurve** (in allen
    drei Betriebsarten, im Battle auch beide Spieler-Aufnahmen) – für einen sauberen Anfang in der
    nächsten Stunde. Ein versehentlicher Tipp lässt sich mit **↺ (Vorherige)** rückgängig machen.
  - **Glättung** (0 bis 200 ms) bestimmt, wie stark gemittelt wird, bevor abgeleitet wird – ohne sie
    rauschen v und a; die Ableitungen entstehen aus den geglätteten Messwerten auf einem 0,01-s-Raster.
  - **Diagramme einzeln ein- und ausblenden:** Die drei Schalter **x(t)**, **v(t)** und **a(t)**
    entscheiden, welche Diagramme gezeichnet werden; die übrigen teilen sich dann die ganze Höhe.
    So lässt sich erst nur der Ort zeigen (*Wie sieht wohl v aus?*), dann v dazunehmen. In der
    Tabelle darunter stehen weiterhin alle Werte.
  - **Erst vorhersagen, dann einblenden (1D und 2D):** Die drei Schalter lassen sich auch **alle
    ausschalten**. Dann ist nur noch die Bewegung im Aufnahmefeld zu sehen: Man nimmt eine Bewegung
    auf und lässt **erst zeichnen oder beschreiben, wie das Diagramm aussehen muss**, und blendet es
    danach mit **x(t)**, **v(t)** bzw. **a(t)** ein. Solange keines eingeblendet ist, bleibt auch
    die **Wertetabelle leer** – sonst stünde die Antwort schon in den Zahlen.
  - **Stellen und Vektoren:** Ein Tipp ins Diagramm setzt eine **Stelle** – alle drei Diagramme
    zeigen dann den Wert – oder mit dem Werkzeug **Intervall** einen Abschnitt von **t₁ bis t₂**.
    **Stelle merken** hält bis zu acht Stellen fest, **Vektoren** zeichnet an jedem Messpunkt die
    Pfeile für v und a.
  - **Tangenten und Flächen je Diagramm:** Was zu sehen ist, steht **rechts an jedem Diagramm** –
    vorher galt ein Schalter oben für alle drei, und das Bild wurde schnell unübersichtlich.
    - **x(t) · Tangente** – ihre Steigung ist **v** (mit Steigungsdreieck und Wert).
    - **v(t) · Tangente** – ihre Steigung ist **a**. **v(t) · Fläche** – die Fläche unter v(t) von
      t₁ bis t₂ ist die **Ortsänderung Δx**, die im t-x-Diagramm als Pfeil daneben steht.
    - **a(t) · Fläche** – sie ist die **Geschwindigkeitsänderung Δv**, als Pfeil im t-v-Diagramm.

    Dazu kommen in derselben Leiste die **Intervalle**, die man an einem Diagramm abliest:

    - **x(t) · Monotonie** – wo x **steigt** (↗) und wo es **fällt** (↘); an den Grenzen liegen
      **Hoch- und Tiefpunkte**. Entschieden wird das vom **Vorzeichen von v**.
    - **x(t) · Krümmung** – wo x **linksgekrümmt** (∪) und wo es **rechtsgekrümmt** (∩) ist; an den
      Grenzen liegen **Wendepunkte**. Das entscheidet das **Vorzeichen von a**.
    - **v(t) · Vorzeichen** – wo die Bewegung **vorwärts** (+) und wo sie **rückwärts** (−) läuft.
      Genau dort steigt bzw. fällt x(t): dieselbe Aussage wie **x(t) · Monotonie**, eine Zeile
      tiefer gelesen.
    - **v(t) · Monotonie** – wo v steigt und wo es fällt, also **schneller oder langsamer**;
      entschieden vom Vorzeichen von a.
    - **a(t) · Vorzeichen** – wo a positiv und wo es negativ ist; genau dort steigt bzw. fällt v(t).

    Bei den Intervallen steht die **Farbe für das Vorzeichen**, nicht für die Größe – anders als bei
    Tangente und Fläche, deren Knöpfe weiter die Farbe ihrer Größe tragen. Was am **Vorzeichen von v**
    abgelesen wird (Monotonie von x(t), Vorzeichen von v(t)), ist **blau**, wo es vorwärts geht bzw.
    steigt, und **orange**, wo es rückwärts geht bzw. fällt. Was am **Vorzeichen von a** hängt
    (Krümmung von x(t), Monotonie von v(t), Vorzeichen von a(t)), ist **grün** und **rot**. Die
    zugehörigen Knöpfe sind halb in der einen, halb in der anderen Farbe.

    **Grau heißt null.** Liegt die abgelesene Kurve ein Stück weit **auf der t-Achse**, wird dieser
    Abschnitt **grau** – Kurve und Zeichenfläche. Das ist der Fall, wenn **v = 0** ist (x bleibt
    konstant, der Körper steht) oder **a = 0** (v bleibt konstant, x(t) ist dort eine **Gerade**).
    Im Streifen steht dann **→ konstant**, **0 ≈ 0** bzw. **– gerade**. Gemessen wird am Bild: Was
    im Diagramm **nicht sichtbar von der Achse abhebt** (etwa ein Zwanzigstel der Höhe) und
    mindestens **0,3 s** so bleibt, gilt als null; ein kurzer **Nulldurchgang** bleibt dagegen ein
    Durchgang. Zappelt a(t) über das ganze Diagramm, wird nichts grau – dann hilft mehr
    **Glättung**.

    Gefärbt wird dabei dreifach: die **ganze Zeichenfläche** des Diagramms liegt im Intervall in der
    blassen Farbe, die **Kurve selbst** wechselt an der Grenze die Farbe, und unten steht der
    **Streifen** mit Pfeil bzw. Zeichen und – wenn der Platz reicht – dem Wort dazu. Sind in einem
    Diagramm beide Fragen an (bei x(t) Monotonie *und* Krümmung), färben Fläche und Kurve nach der
    **oberen** von beiden; die zweite bleibt ihr Streifen. **Gestrichelte Senkrechte** führen von jeder
    Grenze zur Kurve hinauf, und auf der Kurve sitzt dort ein **Ring**, der den Hoch-, Tief- oder
    Wendepunkt zeigt. In der Tabelle darunter stehen dieselben Intervalle **als Text zum Abschreiben**
    (`Monotonie: ↗ 0,00 – 2,82 s · ↘ 2,82 – 4,50 s`). Kleine Zappler werden dabei **nicht** zu
    eigenen Intervallen: Werte dicht an null zählen noch zum laufenden Abschnitt, und Abschnitte
    unter 0,1 s gehören zum Nachbarn – die Grenze selbst liegt aber genau auf der **Nullstelle**.
    In 2D bekommen **x- und y-Komponente** je einen halbhohen Streifen; der gestrichelte gehört zur
    y-Komponente, passend zur gestrichelten Kurve. Beide Kurven sind dann einzeln gefärbt, die
    Zeichenfläche bleibt frei – sonst lägen zwei verschiedene Einteilungen übereinander. Weil nur die **Quellgröße** gebraucht wird, darf
    ihr Diagramm **ausgeblendet** bleiben: Man kann die Monotonie- und Krümmungsintervalle von x(t)
    zeigen, ohne v(t) und a(t) zu verraten.

    Die Knöpfe für **Tangente und Fläche** tragen die **Farbe der Größe, die sie sichtbar machen**
    (Tangente in x(t) → v, Fläche unter v(t) → x). Zu Beginn ist nur die Tangente
    im t-x-Diagramm an; das Werkzeug **Intervall** schaltet die Fläche unter v(t) dazu. Die Zeile
    **t₁–t₂** der Tabelle zeigt genau das, was auch im Bild steht. Wird ein Diagramm ausgeblendet,
    verschwinden seine Knöpfe mit; für das **Tafelbild** bleibt die Leiste weg, und ein Tipp auf den
    Streifen rechts setzt keine Stelle.
  - **Die Tabelle unter den Diagrammen** ist **abschaltbar** und **von Haus aus aus**: Der Schalter
    **Tabelle** neben **Stellen** und **Vektoren** blendet sie ein, wenn man die Zahlen wirklich
    braucht – sonst gehört ihr Platz den Diagrammen. Eingeblendet zeigt sie **höchstens vier
    Zeilen**; sind mehr Stellen gemerkt, lässt sie sich **scrollen**, und die Kopfzeile bleibt dabei
    stehen. In **Ziel** und **Battle** steht an derselben Stelle das **Ergebnis** – das bleibt immer
    sichtbar.
  - **Knöpfe mit Zeichen statt Text:** **▶** spielt die Bewegung noch einmal ab (1×, 0,5×, 0,25×,
    0,1×) und wird dabei zur **Pause ⏸** – ein weiterer Tipp läuft **dort weiter, wo angehalten
    wurde**, erst am Ende (oder nach einem Tipp auf eine andere Stelle) wieder von vorn. **↺** holt
    die letzte Aufnahme zurück, **🗑** verwirft sie, **⚙** öffnet die Einstellungen – sie stehen in
    einem Feld, das **immer ganz ins Fenster passt** (es rückt vom Rand weg und wird nach unten
    **gescrollt**, wenn der Platz nicht reicht); oben steht **Einstellungen** mit einem
    **Schließen-Kreuz ✕**, das beim Scrollen stehen bleibt. Was ein Zeichen
    tut, steht in seinem **Titel** (langes Berühren) und für die Vorlesefunktion im aria-label.
    **Messwerte als CSV kopieren** (in den Einstellungen) gibt die Tabelle an Excel weiter.
  - **Export** sichert die Werte als **CSV-Datei** (Semikolon, Dezimalkomma; Dateiname
    `bewegung-JJJJ-MM-TT-hh-mm.csv`; in 1D nur die aufgenommene Richtung: `t; x; vx; ax`
    bzw. `t; y; vy; ay`, in 2D beide) – damit lassen sie sich auch im Plotter unter **Modellieren**
    über **Import** wieder einlesen und modellieren.
  - **A− / A+** stellt die **Schriftgröße in den Diagrammen** ein (0,8× bis 2×): Achsenzahlen,
    Beschriftungen, Steigungs- und Flächenangaben und die Ablesetabelle wachsen mit, die Ränder der
    Diagramme ebenfalls – so ist das Bild auch aus der letzten Reihe zu lesen.
  - In der Werkzeugleiste steht **kein Text** mehr (Name und Statuszeile sind weg), damit die Knöpfe
    die ganze Breite bekommen und nicht umbrechen.
  - Aufnahme, Einstellungen, Schriftgröße und gemerkte Stellen werden **im Projekt gespeichert**;
    **🖼 Tafel**, **📋 Kopieren** und **⤴ Teilen** arbeiten wie bei den anderen Werkzeugen. Der
    Umschalter **Benutzen/Bearbeiten** blendet beim Arbeiten die Einstellungen, **Export**,
    **A− / A+** und die Bild-Knöpfe aus.
- **Wellenwanne** (Mathe & Physik): eine echte Wellensimulation (Wellengleichung auf einem Gitter,
  rund 50 000 Zellen, flüssig in Echtzeit). Bedienung wie beim Stromkreis: links **Neu, Speichern, Laden,
  Start/Pause, Neustart, Löschen**, in der Mitte die seitlich scrollenden Bauteile und dahinter –
  ebenfalls mitscrollend – **Rand** und **Huygens**, rechts bleiben nur **Zurück, Vor** und
  **Vorlagen** stehen.
  Die Wanne **startet ruhig**: Das Wasser steht still, bis man auf **▶ Start** tippt – so lässt sich
  der Aufbau erst in Ruhe besprechen. Der Knopf heißt dann **Pause**.
  - **Benutzen oder Bearbeiten:** Der Umschalter blendet beim Arbeiten Datei-Knöpfe, Bauteile,
    Zurück/Vor und Vorlagen aus; sichtbar bleiben **Pause**, **Neustart**, **Rand**, **Huygens** und
    die **Wellenlänge** – der Versuch läuft also weiter und lässt sich beobachten, ohne dass aus
    Versehen neue Bauteile entstehen.
  - **Bauteile:** **Erreger** (Punktquelle, Kreiswellen), **Gerade Welle** (Linienerreger), **Bande**
    (Reflexion), **Spalt** und **Doppelspalt** (Beugung, Spaltbreite und Abstand einstellbar),
    **Hindernis** und **Flachwasser** (dort läuft die Welle langsamer → **Brechung**, auch an einer
    schrägen Grenze; die Zone lässt sich überall innerhalb ihres gestrichelten Rahmens antippen, der
    Drehgriff sitzt an der Ecke – Erreger, Banden und Hindernisse darin haben beim Antippen Vorrang).
    Alles verschiebbar und drehbar; die **Wellenlänge** stellt man in der zweiten Zeile ein.
  - **Rand:** wahlweise **offen** – die Wellen laufen aus dem Bild hinaus, als ginge die Wanne unendlich
    weiter (dafür sorgt ein ringsum laufender, nach außen sanft ansteigender Dämpfungssaum von etwa einer
    Wellenlänge Breite; rund um die Erreger bleibt er wirkungslos, damit auch randnahe Erreger voll
    arbeiten) – oder **Bande** ringsum, dann werden sie am Bildrand zurückgeworfen.
  - **Huygens** zeichnet die **Elementarwellen** ein: an jeder Spaltöffnung (bzw. auf der Wellenfront)
    wachsen Kreise, deren Einhüllende die neue Wellenfront ist.
  - **Vorlagen:** Kreiswellen, Interferenz zweier Erreger, Reflexion an gerader und schräger Bande,
    Beugung am Spalt, Doppelspalt, Beugung am Hindernis, **stehende Welle** (einmal als Überlagerung von
    hinlaufender und an der Bande reflektierter Welle, einmal aus zwei gegenläufigen Erregern – der
    Abstand ist jeweils ein Vielfaches von λ/2, sodass die Knoten an ihrem Platz bleiben), Brechung am
    Flachwasser und an schräger Grenze. Damit die Bäuche bei solchen Resonanzen nicht übersteuern, regelt
    sich die Helligkeit der Darstellung automatisch nach.
- **Doppelspalt** (Mathe & Physik): drei Reiter – **Klassisch**, **Quantenobjekte** und **Licht**.
  Die Längen tragen die Einheit, die zum Reiter passt: **cm** bei Schall, **nm** bei Quantenobjekten,
  **µm** beim Licht. Gerechnet wird mit denselben Zahlen – es kommt ja nur auf das Verhältnis von
  Wellenlänge und Spaltabstand an.
  **Alles zum Bedienen steht in einer einzigen Zeile**, in der Reihenfolge, in der man es braucht:
  links der **Modell-Umschalter**, gleich dahinter der **Ablauf** – **Einzeln**, **Strom**,
  **Sammeln**, **▶** (im Lauf **⏸**) und **↺** zum Zurücksetzen, beide nur als Zeichen mit
  Tooltipp –, und danach, was eingestellt wird: **Wellenlänge**, die Klappliste **Spalt**
  (Spaltabstand, Spaltbreite, Schirmabstand, welche Spalte offen sind, Messgerät), die
  **Anzeigen** sowie **Intensität** und **Tempo** als **−/+** (ohne Zahl – die steht im Tooltipp
  der Beschriftung). Reicht die Breite knapp nicht, **rückt die Zeile enger zusammen** (kleinere
  Schrift, schmalere Knopfränder); reicht auch das nicht – etwa in einem schmalen Tafelobjekt –,
  lässt sie sich **seitwärts schieben**, statt umzubrechen. Gemessen auf dem iPad (1180 px):
  alle sieben Modelle passen in eine Zeile (656 bis 1257 px), nur Licht · Photonen braucht dazu
  den engeren Satz.
  Die **Anzeigen** richten sich nach ihrer Zahl: Sind es **höchstens drei** (Strahlen- und
  Teilchenmodell), stehen sie **gleich in der Leiste** – für zwei Knöpfe lohnt kein Menü. Sind es
  **mehr** (Welle, Quantenobjekte), klappt der Knopf **Anzeigen** eine **eigene Zeile** auf, die
  **offen stehen bleibt**, bis man sie wieder zuklappt; am Knopf steht, wie viele gerade an sind. Die Knöpfe sagen,
  was dahintersteckt: „Anzeigen · 3" heißt drei eingeblendete Sachen, „Spalt · nur oben" heißt,
  dass ein Spalt zu ist. Eine Liste schließt sich, sobald man daneben tippt.
  Der **Schirmabstand e** lässt sich auch am
  **Griff auf dem Schirm** ziehen, der **Spaltabstand** an einem Spalt, **P** überall im Feld.
  **Hinter dem Schirm ist Schluss:** Wellenfeld, Ψ-Feld, Berge, Täler, Maxima und Minima hören am
  Schirm auf – dort wird das Licht bzw. der Schall ja aufgefangen. Bei den **Kreislinien** wird
  die Grenze **gerechnet** (der sichtbare Winkelbereich endet am Schirm) und nicht dem Clip
  überlassen: **Safari hält sich bei großen Kreisbögen nicht an einen Rechteck-Clip** – am Mac
  liefen dadurch die durchgezogenen Berglinien über den Schirm hinaus, auf dem iPad auch die
  gestrichelten Täler. Nachgemessen: ohne Rechnung reichten sie bis an den Bildrand, mit Rechnung
  enden sie am Schirm. Der Platz rechts davon gehört
  dem **Histogramm** bzw. der **Verteilung**: Der Aufbau rückt so weit nach links, dass links nur
  ein schmaler Rand von 10 px bleibt (das sind rund 1 cm mehr als zuvor), und alles, was übrig
  bleibt, liegt hinter dem Schirm.
  **Gestrichelt wird selbst gerechnet:** Jeder Strich eines Kreisbogens wird als kurze Sehne
  gezeichnet, statt `setLineDash` auf den ganzen Bogen loszulassen – **Safari auf dem iPad zieht
  lange gestrichelte Bögen sonst durch** (am Mac nicht). Die Zahl der Striche ist gedeckelt, damit
  ein Riesenkreis das Bild nicht ausbremst.
  Hinter dem **⚙** neben dem „?" stehen die **Farben** von Wellenfeld, Bergen, Tälern, Maxima,
  Minima und Strahlen, ihre **Strichstärken**, je Linie die **Linienart** – ein **Umschalter, der
  die Linie selbst zeigt** (durchgezogen oder gestrichelt, in ihrer eigenen Farbe); voreingestellt
  sind Berge und Maxima durchgezogen, Täler und Minima gestrichelt –
  und die **Deckkraft** des Feldes. Das Fenster ist **680 px breit**, damit Farbe, Linienart und
  Strichstärke je Linie **in einer Zeile** stehen. Die Einstellung gehört zum Bild und wird mitgespeichert und
  mitgeteilt. Beim **Wellenfeld** heißen die beiden Farben **Berge** und **Täler** – „Verdichtung"
  und „Verdünnung" stimmen nur beim Schall, nicht beim Licht.
  Für alle Reiter gleich eingestellt werden **Spaltabstand** und **Spaltbreite**, dazu **Start/Pause**
  und **Zurücksetzen**.
  **Was am Schirm ankommt, zeigen zwei Anzeigen – jede für sich ein- und ausschaltbar** (beide,
  eine davon oder keine), beide stehen in der Liste **Anzeigen** nebeneinander:
  **Histogramm** legt die Treffer als Balken rechts neben den Schirm (bei der **Welle** steht dort
  statt dessen die **Intensitätsverteilung** längs des Schirms, beim Schall **Lautstärke** genannt –
  dieselbe Stelle im Bild, dieselbe Aussage: wo kommt viel an, wo nichts), **Schirm** stellt den
  Schirm **von vorn** als Fenster daneben (Einschläge als Punkte, bei der Schallwelle als
  Helligkeit); der Aufbau rückt dafür zur Seite, damit beides nebeneinander Platz hat.
  Was beide zeigen, entscheidet der Knopf **Sammeln** (gleich hinter **Strom**): **eingeschaltet** wird **ab dem Einschalten** alles
  aufsummiert – im Schirmfenster bleiben die Treffer blass stehen, im Histogramm wachsen die
  Balken, und das Muster entsteht auch bei schwachem Strom. **Ausgeschaltet** ist nur zu sehen,
  was **gerade** eintrifft: Jeder Einschlag leuchtet hell auf und **verblasst** wieder, und
  genauso sinkt sein Balken im Histogramm nach wenigen Sekunden von selbst wieder zusammen –
  bei schwachem Strom ein Flackern ohne Muster, bei starkem Strom das Muster.
  **Zurücksetzen** fängt neu an. Den **Spaltabstand**
  ändert man auch, indem man **an einem Spalt zieht** – in jedem Reiter. Die **Geschwindigkeit ist nicht einstellbar** – beim Schall liegt sie mit
  c = λ·f fest, und die Teilchen sind alle gleich schnell; **Tempo** ändert nur, wie
  schnell die Simulation läuft.
  **Klassisch · Teilchen:** **Einzeln** schießt ein Teilchen, **Strom** fortlaufend. Die Quelle liegt
  weit links außerhalb des Bildes (sonst träfen die Teilchen die Spalte zu steil); zu sehen ist nur das
  letzte Stück des Anflugs – gerade genug, um zu erkennen, dass ein Teil an der Blende **abgefangen**
  wird. Wer einen **offenen** Spalt trifft, fliegt **geradeaus** weiter; ein geschlossener Spalt
  ist zugemauert und hält die Teilchen auf (mit **beide Spalte / nur oben / nur unten**). Wie dicht die Teilchen kommen, sagt
  **Intensität** (1 bis 100 je Sekunde, in gröber werdenden Stufen) – dasselbe gilt für den
  Objektstrom. Mit **Sammeln**
  hält das **Histogramm** rechts neben dem Schirm die Treffer fest – es entstehen **zwei Streifen**,
  kein Muster. Die Zählung (abgefeuert · durch die Spalte · am Schirm) steht unten.
  **Klassisch · Welle:** Hinter den Spalten laufen Elementarwellen los (**Schall**, 343 m/s; aus der
  **Wellenlänge** folgt die Tonhöhe, 34 cm sind rund 1000 Hz); in jedem Spalt steht dazu ein
  **Lautsprecher**. Ein breiter Spalt wird dabei in mehrere
  Elementarwellen zerlegt, die Verbreiterung ergibt sich also von selbst. Das Feld ist nicht von
  Anfang an da: die Welle **läuft von den Spalten aus ins leere Feld hinein**, und zwar genau so
  schnell, wie die Wellenberge wandern (c = λ·f). Erst wenn beide Kreiswellen an einer Stelle
  angekommen sind, kann es dort überhaupt Interferenz geben; vor der Wellenfront bleibt es still –
  auch das Mikrofon an P schweigt, bis der Schall dort ist. **Zurücksetzen** schickt die Welle neu
  los. Das Ψ-Feld der Quantenobjekte ist dagegen sofort vollständig da. Einzeln einblendbar sind
  **Wellenfeld** (Verdichtungen **rot**, Verdünnungen **blau**, dazwischen weiß; die Farben sind
  durchscheinend und gehen weich ineinander über), **Berge** (durchgezogen dunkelrot) und
  **Täler** (gestrichelt dunkelblau) als Kreislinien einzeln – sie liegen genau auf dem Kamm bzw. im Tal
  der Elementarwelle, also eine Viertel Wellenlänge neben dem Nulldurchgang, und die Linien gleichen Gangunterschieds getrennt als
  **Maxima** (grün) und **Minima** (rot gestrichelt) – das sind Hyperbeln mit den beiden Spalten als
  Brennpunkten. Mit **beide / oben / unten** läuft nur ein Lautsprecher: dann bleibt eine einzelne
  Kreiswelle übrig, das Muster verschwindet, und Maxima, Minima und Δs sind ausgegraut
  („nur ein Lautsprecher – keine Interferenz").
  **Geometrie** zeigt die beiden ähnlichen Dreiecke mit demselben Winkel α: das kleine an den Spalten
  (Spaltabstand d als Hypotenuse, Gangunterschied Δs als Gegenkathete → **sin α = Δs/d**) und das große
  von der Spaltmitte zu P (**tan α = y/L**, y Abstand von der Mittellinie, L Abstand zur Spaltebene).
  Liegt P auf dem Schirm, ist L der Schirmabstand e. Punkt P, Gangunterschied und Geometrie gibt es
  auch bei den **Quantenobjekten**.
  **Punkt P** lässt sich frei im Feld verschieben. Dazu gibt es den **Gangunterschied** (in der
  Anzeigen-Zeile kurz **Δs**): beide Wege als
  Strahlen, der **Kreisbogen um P durch den näheren Spalt** gestrichelt bis zum längeren Weg – das Stück
  zwischen Bogen und fernerem Spalt ist Δs und steht **rot am Spalt**, wo es entsteht (dazu
  „Δs = … cm = … λ · Verstärkung/Auslöschung"). Das **Diagramm** zeigt an P die beiden Teilschwingungen
  und ihre Summe. Die **Wellenzüge** sind ein eigener Knopf: sie zeichnen die Welle längs der beiden
  Strahlen – immer zusammen mit den Strahlen zu P, so sieht man, wie viele Wellenlängen auf jeden Weg
  passen und dass auf dem längeren eine halbe mehr liegt. Und das **Mikrofon**, das den Ton mit der **Lautstärke an
  dieser Stelle** hörbar macht (gemessen: Gangunterschied 0 → 98 %, ½ λ → 7 %, 1 λ → 87 %, 1½ λ → 5 %).
  Der Ton geht nur auf Knopfdruck an und wird beim Reiterwechsel wieder stumm.
  **Quantenobjekte:** **Einzeln** schickt eines los, **Strom** viele – wie viele je Sekunde,
  sagt die **Intensität**. Das **Ψ-Feld** zeigt **|Ψ|²**, also die Wahrscheinlichkeit, ein Objekt
  anzutreffen – ein stehendes Bild, dessen helle Streifen Zeile für Zeile zu dem passen, was am
  Schirm ankommt (eine Momentaufnahme der schwingenden Welle täte das nicht, ihre hellen Streifen
  wandern ja). Es bedeutet also: **wo ein Objekt auftrifft, würfelt das Werkzeug nach |Ψ|² am Schirm**. Zwischen
  Spalt und Schirm ist nichts zu sehen – nach dem Weg wird nicht gefragt –, am Schirm blitzt der
  Einschlag auf. Mit **Sammeln** bleiben die Treffer im **Histogramm** und im Schirmfenster stehen:
  erst einzelne Punkte, dann wird aus ihnen das Muster – die **Balkengruppen liegen genau unter den
  hellen Streifen des Ψ-Feldes**. Das **Messgerät** an den Spalten macht den Weg bekannt: dann fliegt jedes Objekt
  sichtbar von „seinem" Spalt weiter, gerechnet wird mit |Ψ₁|² + |Ψ₂|², und die **Streifen
  verschwinden** – übrig bleibt die Summe der beiden Einzelbilder (bei großer Wellenlänge läuft die
  zu einem breiten Berg zusammen, erst bei kleiner Wellenlänge werden daraus zwei getrennte Streifen).
  Das Ψ-Bild steht in Blautönen (es ist keine Verdichtung) und zeigt mit Messung eine ruhige Wolke ohne Streifen. Auch **einzelne Spalte**
  lassen sich schließen (beide · nur oben · nur unten) – der geschlossene Spalt ist dann auch **zu sehen**,
  die Blende ist dort zugemauert. Damit das Muster wirklich entsteht, ist die Wellenlänge hier eigens
  einstellbar (Standard 12 nm bei 60 nm Spaltabstand); bei zu großer Wellenlänge liegt nur das mittlere
  Maximum im Bild und es sieht nach „kein Muster" aus.
  **Licht:** vier Modelle nebeneinander – **Strahlen**, **Teilchen** (klassisch, wie im Reiter
  Klassisch), **Welle** (klassisch, wie die Schallwelle) und **Photonen** (Licht als Quantenobjekte);
  der ganze Name steht jeweils unten in der Hinweiszeile.
  Neu ist das **Strahlenmodell**: Licht läuft geradeaus, was durch die Spalte kommt, beleuchtet den
  Schirm, dazwischen bleibt Schatten. Eine **punktförmige Quelle** wirft scharfe Schatten; mit dem Regler
  **Quelle breit** wird sie ausgedehnt, es entsteht ein **Halbschatten**, und ab einer gewissen Breite
  **überlappen sich die beiden Lichtflecke** (unten steht, was gerade gilt). Von Beugung weiß dieses
  Modell nichts – genau das ist der Vergleich mit den anderen drei.
- **Lernbuffet** (Diverses, seit v1060): eine Tafel voller Aufgaben zu einem Thema, aus denen die
  Klasse in eigenem Tempo auswählt und abhakt. Symbol seit v1063: ein **Teller mit Messer und
  Gabel**, in der Mitte ein Häkchen.
  - **Drei Körbe:** **Pflicht** (macht jeder), **Zur Wahl** (davon so viele, wie in der Leiste
    eingestellt – „davon 2 bearbeiten") und **Zusatz** (freiwillig, für die Schnellen).
  - **Ein Knopf „+ Aufgabe"** (seit v1071, vorher drei: „+ Pflicht", „+ Wahl", „+ Zusatz").
    Der Korb steht ohnehin im Fenster, das sich danach öffnet, und lässt sich dort auch später
    noch ändern – die drei Knöpfe haben die Leiste nur verbreitert und dieselbe Entscheidung
    zweimal abgefragt. Eine neue Aufgabe beginnt als **Pflicht mit einem Stern**; vorher setzte
    „+ Zusatz" gleich drei Sterne, das ist jetzt im Fenster einzustellen.
    Die Kennung des Knopfes ist `bNeuA` – `bNeu` gehört dem Knopf **Neu**.
  - Die ersten beiden Felder im Aufgabenfenster heißen seit v1071 **Titel der Aufgabe** und
    **Anweisungen** (vorher „Aufgabe" und „Woran genau?").
  - **Zwei Arten von Sternen, bewusst getrennt:** Die Sterne rechts an der Aufgabe sind die
    **Schwierigkeit** und gehören der Lehrkraft. Darunter steht „Wie lief’s?" – das sind die Sterne
    der **Schülerin**, ihre eigene Einschätzung, keine Note. Beides lässt sich einzeln abschalten.
  - **Der Balken ist bei 100 %, wenn das Verlangte getan ist** – alle Pflichtaufgaben und die
    geforderte Zahl Wahlaufgaben. Wer mehr macht, setzt rechts ein gestreiftes Stück an (15 px je
    Aufgabe, höchstens 90 px). So steht niemand bei 63 %, der alles erledigt hat, was er musste,
    und Mehrarbeit bleibt trotzdem sichtbar.
  - **Der Bearbeitungsstand gehört dem Gerät, nicht dem Buffet.** Haken und Selbsteinschätzung
    liegen im localStorage unter `lbf-<id>`, **nicht** im Tafelobjekt: Im Tafelobjekt wären sie der
    Stand der Lehrkraft und gingen beim nächsten Teilen an die ganze Klasse. Die `id` wandert
    dagegen mit, deshalb findet jedes Gerät seinen eigenen Stand wieder – auch nach dem Neuladen
    (gemessen: Tafel neu geladen, Buffet und 2 Haken wieder da). **Einen Rückkanal gibt es nicht**,
    die Lehrkraft sieht die Haken der Schüler also nicht; das sagt auch die Hilfe im Werkzeug.
    In den Einstellungen setzt **Meinen Stand zurücksetzen** nur das eigene Gerät zurück.
  - **Beispiele:** sechs fertige Buffets (Graphen quadratischer Funktionen 9, Brüche addieren 6,
    **Termumformungen 7**, Lineare Funktionen 8, Elektrischer Stromkreis 8, Pythagoras 9), jeweils
    mit Hinweiszeile an die Klasse.
  - **Neu · Speichern · Laden** (seit v1066) stehen links in der Bearbeiten-Zeile, sind also nur im
    Bearbeiten-Modus da. Seit v1068 als **Symbole** (leeres Blatt, Diskette, Ordner mit Pfeil – die
    beiden letzten sind die Symbole der Tafel für „Projekt speichern/laden"), Erklärung im `title`;
    die Zeile wurde dadurch von 1147 px auf 1068 px schmaler und passt aufs iPad quer. **Neu** leert das Buffet **und vergibt eine neue `id`** – die Haken der
    Klasse zum alten Buffet bleiben dort liegen und wandern nicht ins frische mit (gemessen:
    Kennung wechselte, Rückgängig holt alle 19 Aufgaben zurück). **Speichern** legt
    `{typ:'lernbuffet', d:zustand()}` als Datei ab, der Name kommt aus dem Titel
    (`termumformungen-mathematik-7-2026-12-26.json`), **Laden** nimmt sie wieder an; eine fremde
    Datei wird abgewiesen („Diese Datei enthält kein Lernbuffet"). Unterschied zu **Leeren**:
    Das behält Titel und Kennung, räumt nur die Aufgaben weg.
  - **Beispiel „Termumformungen (Mathematik 7)"** (seit v1066): die drei Übungsblätter des Nutzers
    aus `M 07 Brainkick` in einem Buffet – 4 Pflicht (Blatt 1: Produkte, gleichartige Terme,
    Klammern auflösen, gemischt), 9 zur Wahl (Blatt 2: drei Schwierigkeitsstufen, Terme aufstellen
    und interpretieren) und 6 Zusatz (Blatt 3: Klammer mal Klammer, binomische Formeln anwenden und
    erkennen, Vermischtes; dazu die Randplatten-Aufgabe). Jede Karte ist **ein Aufgabenblock des
    Blattes** mit allen Teilaufgaben im Text; die Lösungen stehen auf den Blättern. Terme mit
    Unicode-Hochzahlen und ½ ⅓ ⅔ ¼ ¾ – **⅑ (U+2151) bewusst nicht**, das fehlt in vielen
    Systemschriften; dort steht `(1/9)x²`. Zwei Karten tragen den **Term-Umformer** als Aktivität
    zur Selbstkontrolle. Alle Inhalte liegen in **LehrplanPLUS 7, Lernbereich 1 „Terme mit
    Variablen"** (Ausmultiplizieren, Ausklammern, binomische Formeln) – auch das dritte Blatt.
    **Ehrliche Grenze:** Mit 19 ausformulierten Aufgaben wird der geteilte Link 3448 Zeichen lang
    und passt damit **in keinen QR-Code** (Grenze der QR-Norm, nicht unsere) – „Link kopieren".
  - **Aktivitäten** (seit v1065, vorher „Dazu"): Jede Aufgabe führt eine **Liste** von
    Aktivitäten – Aufbau und Bedienung wie bei einem Ort der Lernlandkarte (Auswahl, Textfeld,
    ✕, unten „+ Aktivität"). Möglich sind **Hilfekarte**, **Material**, **Bild**, **Link**, **QR-Code zum Link**,
    **Parabel zum Ablesen** und **jedes Werkzeug der Tafel** aus `OPEN_TOOLS` (seit v1066
    51 Einträge in vier Gruppen: Zur Aufgabe, Mathematik, Physik, Diverses; neu dabei der
    **Term-Umformer**, der dafür auch in `OPEN_TOOLS` in `index.html` und in `AKT` der
    Lernlandkarte steht; seit v1082 auch die **Notenlinien**, in beiden Werkzeugen unter
    Diverses). Mehrere je Aufgabe sind erlaubt, sie
    erscheinen in der Reihenfolge der Liste; jede Parabel deckt ihre Lösung für sich auf.
    Der Werkzeugknopf öffnet das Werkzeug **auf der Tafel** als eigenes Objekt
    (`embed-open`, geprüft: 7 → 8 Rahmen) und **allein geöffnet** in einem neuen Fenster; es
    startet leer, es gibt keinen Rückkanal ins Buffet. Der Katalog `AKT` ist von `lernkarte.html`
    übernommen – kommt dort ein Werkzeug hinzu, gehört es auch hierher.
    Daten: `a.akt=[{typ,…}]`; alte Zustände mit `a.g` (v1062) oder `a.anh` (v1064) werden beim
    Laden umgeschrieben, geteilte Links von damals gehen also weiter auf.
  - **Material** (seit v1070, ebenso in Lernlandkarte und Pinnwand): hängt einer Aufgabe eine
    Datei oder eine Adresse an – Arbeitsblatt, Foto, Sprachaufnahme, Erklärfilm, GeoGebra-Datei.
    Zur Wahl stehen **Datei** (wird im Tafelobjekt mitgespeichert) oder **Adresse**; ein Umschalter
    wechselt zwischen beidem, beim Wechsel auf Adresse wird die Datei entfernt (sie läge sonst
    weiter im Projekt). Erkannt werden **Bild, Audio, Video, PDF, GeoGebra (.ggb)** und
    **sonstige Dateien** – Bild, Ton und Film erscheinen gleich zum Ansehen bzw. Abspielen, PDF und
    Adressen öffnen sich in einem neuen Fenster, alles andere lädt zum Sichern herunter.
    **Grenzen:** 2 MB je Datei, 8 MB je Objekt – nicht wegen des QR-Codes, sondern weil die Tafel
    das ganze Projekt bei jeder Änderung neu schreibt; ein großes Video machte jeden Strich zäh.
    Größeres gehört als Adresse hierher. **Beim Teilen** gehen Adressen immer mit, Bilder
    verkleinert, angehängte Dateien **nicht** – der Eintrag bleibt stehen und sagt „liegt auf der
    Tafel", damit die Klasse weiß, dass es dazu Material gibt.
    Eingebettet wird nur, was als Bild, Ton, Film, PDF oder ZIP (davon ist .ggb eine Form) erkannt
    wird; eine mitgeschickte HTML-Datei wird verworfen, sonst könnte ein geteilter Link fremden
    Code mitbringen. Das Datenmodell (`{typ:'material', art, quelle:'datei'|'link', daten|url}`)
    ist auf einen **eigenen Webserver** hin gebaut: Dann lädt das Anhängen hoch und speichert nur
    noch die Adresse – an Anzeige und Daten ändert sich nichts, alte eingebettete Dateien laufen weiter.
  - **Hilfekarten** (seit v1068, auch in der Lernlandkarte): eine Art Aktivität, die **verdeckt**
    bleibt, bis die Schülerin sie antippt – gestufte Hilfe statt Lösungsblatt. Mehrere an einer
    Aufgabe werden von selbst zu **Hilfe 1, Hilfe 2, Hilfe 3** (bei nur einer steht schlicht
    „Hilfe"), vom Anstupser bis zum Rechenweg. Eine Karte trägt Text (bis 800 Zeichen statt der
    160 einer Beschriftung) und wahlweise ein **Bild**; im Aufgabenfenster steht dafür ein
    mehrzeiliges Feld statt der engen Zeile. Leere Karten fallen beim Übernehmen weg.
    Was offen ist, gehört dem Blick des Augenblicks: Es wird **nicht gespeichert und nicht
    geteilt** – beim nächsten Öffnen ist alles wieder zu (geprüft in der geteilten Fassung:
    Karten da, verdeckt, einzeln aufdeckbar, Bearbeiten-Leiste weg). `+ Aktivität` legt jetzt
    eine Hilfekarte an, nicht mehr ein Bild.
  - Früher „Dazu: Bild, Link, QR-Code, Parabel" (v1064): Jede Aufgabe konnte **eines** davon
    mitbringen. **Bild** – ein Foto oder abfotografiertes
    Arbeitsblatt, beim Einfügen auf 1200 px gerechnet. **Link** – ein Knopf, der die Seite
    öffnet (im Rahmen über `open-url` an die Tafel, sonst `window.open`); nur `http`/`https`,
    `javascript:` wird abgewiesen, auch aus einem geteilten Link. **QR-Code zum Link** – dieselbe
    Adresse zum Abscannen, 360 px gerechnet, 164 px gezeigt, mit weißer Ruhezone. **Parabel** –
    die Besonderheit für quadratische Funktionen (Mathematik 9), siehe nächster Punkt.
    **Bilder und das Teilen:** Beim Teilen werden sie stufenweise kleiner gerechnet (700/520/380/260 px,
    Budget 120 000 Zeichen), und passt es dann immer noch nicht, geht das Buffet ohne Bilder mit und
    sagt es – Muster aus `lernkarte.html`. **Ehrliche Grenze:** Schon ein Foto macht den Link zu
    lang für einen QR-Code (gemessen: 33 KB Bild → 8382 Zeichen); dann geht nur „Link kopieren".
    Links und QR-Anhänge kosten dagegen fast nichts.
  - **Parabeln zum Ablesen** (seit v1062): Eine Aufgabe kann eine **gewürfelte Parabel** mitbringen
    (Aufgabenfenster → „Dazu" → „Parabel": Scheitelform, allgemeine Form, Nullstellenform).
    Die Zahlen stehen als `g:{t,f,a,d,e}` **in der Aufgabe**, nicht in der Beispielliste: einmal
    gewürfelt, dann fest – wer den QR-Code bekommt, sieht dieselbe Parabel, und „Was habt ihr bei
    Nr. 3?" funktioniert. **neu würfeln** steht im selben Fenster, und wer das Beispiel noch einmal
    lädt, bekommt durchweg neue Parabeln. Fenster immer −6…6 in beiden Richtungen, damit die Bilder
    vergleichbar bleiben.
  - **Lösung zeigen** deckt den gefragten Term auf, darunter klein die anderen Formen (abschaltbar
    in den Einstellungen). **Keine krummen Nullstellen:** Statt eines gerundeten
    `(x + 3,732)(x + 0,268)` – das wäre schlicht falsch – steht dort, dass die Nullstellen nicht
    ablesbar sind. Geprüft wurde gegen den **angezeigten Text**: 5327 Terme aus 2100 gewürfelten
    Parabeln zurück nach JavaScript übersetzt und an 25 Stellen nachgerechnet, 0 Abweichungen.
  - **Gezeichnet wird ohne `requestAnimationFrame`** (die Karten stehen beim Zeichnen schon im
    Dokument): In einem verdeckten Fenster kommt der nächste Bildschirmtakt nicht, und die
    Parabeln blieben weiß – genau das ist im Vorschaufenster passiert.
  - **Kopfzeile bei schmalem Rahmen** (seit v1062): Im Bearbeiten-Modus stehen rechts fünf Knöpfe;
    unter 660 px bekommt der Fortschrittsbalken deshalb eine **eigene Zeile** unter Titel und
    Knöpfen, statt alles zusammenzuquetschen. Im Benutzen-Modus fallen drei Knöpfe weg, dort bleibt
    alles in einer Zeile. Die Knöpfe von `shot.js` und `teilen.js` tragen hier **nur ihr Zeichen** –
    die Wörter „Tafel", „Kopieren", „Teilen" liefen aus dem 34-px-Kasten heraus und legten sich
    über die Nachbarn. Allein geöffnet macht der schwebende Umschalter „Benutzen/Bearbeiten" rechts
    Platz (`bar.paddingRight`, Muster aus `strahlensatz.html`).
  - **Rückgängig** umfasst nur das Buffet selbst, nicht den Bearbeitungsstand: Ein Haken ist mit
    einem Tipp zurückgenommen und gehört dem Schüler – den soll kein Undo der Lehrkraft löschen.

- **Lernlandkarte** (Diverses): eine Karte aus **Orten** (Aufgaben, Themen, Stationen), die durch
  **Wege** verbunden sind – der Fortschritt schaltet nach und nach neue Orte frei.
  - **Teilen mit Bildern**: Das Hintergrundbild einer Karte ging früher in voller Größe mit
    (1400 px). Jetzt wird es beim Teilen verkleinert (gemessen: 162 KB → 21 KB), **▣ QR** dampft es
    für einen QR-Code weiter ein, soweit es die Vorlage hergibt. Seit v1068 gilt das auch für die
    **Bilder der Hilfekarten**: `paketBauen` sammelt jedes Bild der Karte ein, nicht mehr nur die
    Hintergründe (gemessen: zwei Bilder à 76 KB → Link 10 022 Zeichen statt rund 200 000).
  - **Die Knöpfe der Aktivitäten tragen seit v1072 den Hausstil** (`btn`, Entfernen in Rot).
    Bei „Datei wählen", „Adresse statt Datei" und „Bild dazu" fehlte die Klasse, darum waren es
    nackte Browserknöpfe: flacher als die Felder daneben, eckig und in anderer Schrift. Jetzt alle
    32 px hoch wie das ✕ in der Zeile darüber; das Adressfeld (`matAdr`) sieht aus wie die übrigen
    Eingaben. Im Lernbuffet war es von Anfang an richtig – dort ist „entfernen" allerdings neutral.
  - **Material an den Orten** (seit v1070): dieselbe Art Aktivität wie im Lernbuffet – eine Datei
    oder eine Adresse am Ort. Sie steht im Fenster des Ortes über den Werkzeugknöpfen.
    Zur Wahl stehen **Datei** (wird im Tafelobjekt mitgespeichert) oder **Adresse**; ein Umschalter
    wechselt zwischen beidem, beim Wechsel auf Adresse wird die Datei entfernt (sie läge sonst
    weiter im Projekt). Erkannt werden **Bild, Audio, Video, PDF, GeoGebra (.ggb)** und
    **sonstige Dateien** – Bild, Ton und Film erscheinen gleich zum Ansehen bzw. Abspielen, PDF und
    Adressen öffnen sich in einem neuen Fenster, alles andere lädt zum Sichern herunter.
    **Grenzen:** 2 MB je Datei, 8 MB je Objekt – nicht wegen des QR-Codes, sondern weil die Tafel
    das ganze Projekt bei jeder Änderung neu schreibt; ein großes Video machte jeden Strich zäh.
    Größeres gehört als Adresse hierher. **Beim Teilen** gehen Adressen immer mit, Bilder
    verkleinert, angehängte Dateien **nicht** – der Eintrag bleibt stehen und sagt „liegt auf der
    Tafel", damit die Klasse weiß, dass es dazu Material gibt.
    Eingebettet wird nur, was als Bild, Ton, Film, PDF oder ZIP (davon ist .ggb eine Form) erkannt
    wird; eine mitgeschickte HTML-Datei wird verworfen, sonst könnte ein geteilter Link fremden
    Code mitbringen. Das Datenmodell (`{typ:'material', art, quelle:'datei'|'link', daten|url}`)
    ist auf einen **eigenen Webserver** hin gebaut: Dann lädt das Anhängen hoch und speichert nur
    noch die Adresse – an Anzeige und Daten ändert sich nichts, alte eingebettete Dateien laufen weiter.
    Das bisherige **„Datei einfügen"** bleibt daneben bestehen: Es hängt nichts an, sondern öffnet
    den Einfüge-Dialog der Tafel – nützlich am Beamer, aber in der geteilten Fassung wirkungslos.
  - **Hilfekarten an den Orten** (seit v1068): wie im Lernbuffet – verdeckter Hinweis, der erst auf
    Antippen erscheint, mehrere werden **Hilfe 1, Hilfe 2, Hilfe 3**. Sie stehen nicht im
    Aufgabentext des Fensters, sondern als eigene Knöpfe darüber; ein Bild darf dazu (1000 px,
    JPEG 0,78, derselbe Weg wie beim Hintergrund). Beim Schließen des Fensters sind sie wieder zu.
  - **Arbeiten mit der Karte:** Ein Ort wird durch Antippen als **erledigt** markiert (grüner Haken);
    daraufhin werden die Wege eingefärbt und die nächsten Orte **freigeschaltet** (sie pulsieren blau).
    Noch nicht erreichbare Orte sind grau mit „?" – mit **verbergen** blendet man sie ganz aus, sodass
    die Karte sich Schritt für Schritt aufdeckt. Ein Balken zeigt, wie viele Orte schon geschafft sind,
    **Zurücksetzen** löscht den Fortschritt aller Karten.
  - **Editor:** Sobald die Bedienleisten über den Umschalter **✎ Bearbeiten** sichtbar sind, ist die
    Karte im Bearbeiten-Modus (ein eigener „Bearbeiten"-Knopf in der Leiste entfällt dadurch).
    **Ort** setzt eine neue Station (Name direkt in der zweiten Zeile
    eintippen), **Weg** zieht eine Verbindung von einem Ort zum nächsten, **Löschen** entfernt Orte oder
    Wege; Orte lassen sich frei verschieben. Über **Hintergrund** kann ein Bild (echte Landkarte,
    Zeichnung, Foto) hinterlegt werden. **Neu** beginnt eine leere Karte, **Zurück** und **Vor** nehmen
    jeden Schritt zurück bzw. wieder her.
  - **Aktivitäten an den Orten:** Jeder Ort kann **mehrere Aufgaben** tragen. In der zweiten Zeile steht
    dafür nur ein Knopf **„✎ Aktivitäten (n)"**; er öffnet ein **Fenster**, in dem die Aktivitäten
    **untereinander** stehen – je Zeile Auswahl, Hinweistext und **✕**, unten **„+ Aktivität"** und
    **„fertig"**. So bleibt die Bedienzeile kurz. Je Aktivität wählt man:
    ein **Text/Arbeitsauftrag**, **„Datei einfügen"** (öffnet den Einfüge-Dialog der Tafel für PDF, Bild
    oder Video) oder eines von rund **28 Werkzeugen** aus **Mathe & Physik** (Gleichungslöser,
    Funktionsplotter, Ableitungen, Einheitskreis, 3D-Koordinatensystem, Vierfeldertafel, Baumdiagramm,
    Wahrscheinlichkeitsrechner, Messwert-Analyse, Bruch, Stellenwerttafel, Einheitenumrechner,
    Stromkreis, Optiklabor, Wellenwanne, Atomphysik, Induktion, Tabellenkalkulation) und
    **Diverses** (Tabelle, Lückentext, Zuordnen, Glossar, Kreuzworträtsel, Buchstabengitter, Wortwolke,
    Zeitleiste, Mindmap, Pinnwand). Orte mit Aktivität tragen ein kleines **▸** bzw. **i**, bei mehreren
    die **Anzahl**. Beim Antippen öffnet sich ein Fenster mit allen Aufträgen und je einem Knopf pro
    Werkzeug (**„▸ Funktionsplotter"** usw.) – das Werkzeug wird dann **neben der Karte auf die Tafel
    gelegt** – sowie **„erledigt ✓"**.
  - **Lernpfade** (seit v1061): Ein Pfad ist eine benannte **Folge vorhandener Orte** – der Weg, den
    eine Gruppe durch die Karte nehmen soll. Über der Karte steht eine Leiste mit **„ganze Karte"** und
    je einem Knopf pro Pfad (mit Zählerstand, z. B. „Tag 2 – Methode und Excel 3/4"). Ein Tipp hebt den
    Pfad hervor: Seine Orte und Wege bleiben kräftig, alles andere tritt zurück, und **rechts erscheint
    der Pfad als Liste** zum Abarbeiten – nummeriert, mit Haken und einem eigenen Fortschrittsbalken.
    Unter 620 px Breite rutscht die Liste unter die Karte.
    Ein Pfad hat **keinen eigenen Fortschritt**: Erledigt ist, was am Ort steht, deshalb zeigen Karte und
    Liste immer dasselbe – ein Haken in der Liste färbt sofort den Ort in der Karte und umgekehrt.
    Ein Ort darf in **mehreren Pfaden** liegen. Orte auf dem gewählten Pfad zeigen ihren Namen auch
    dann, wenn sie noch gesperrt sind – der Pfad ist ja die Ansage, was der Reihe nach kommt.
    Im Bearbeiten-Modus: **„+ Pfad"** legt einen an und schaltet den Sammelmodus ein (Orte in der Karte
    nacheinander antippen), **„Orte anhängen"** nimmt ihn später wieder auf, das Namensfeld benennt ihn,
    **✕** in der Liste nimmt einen Ort **vom Pfad** (der Ort selbst bleibt in der Karte).
  - **Beispiele** (seit v1061): Der Knopf **📖 Beispiele** in der ersten Leiste öffnet eine kleine
    Bibliothek fertiger Karten, nach Fach und Jahrgangsstufe geordnet. Sie ersetzen die jetzige Karte und
    sind danach frei änderbar. Enthalten sind bisher:
    **Physik 10 – Elektromagnetismus** (14 Orte, Lernbereich 1 des LehrplanPLUS: Feld, Lorentzkraft,
    Motor, Induktion, Generator, Transformator; drei Pfade) und
    **Mathematik 11 – Methode der kleinen Schritte** (19 Orte, Wissenschaftswoche für eine Dreiergruppe:
    Fallschirmsprung mit Luftwiderstand in Excel modellieren; ein Pfad je Tag plus „Kür").
    An jedem Ort hängt der Arbeitsauftrag als Text. Die Lage der Orte wird aus einem Raster gerechnet,
    damit die Karten auf jedem Seitenverhältnis ordentlich liegen; die Tage laufen als Schlangenlinie,
    sodass der Übergang von einem Tag zum nächsten immer waagerecht nebeneinander liegt.
    Die Wissenschaftswochen-Karte ist mit ihren langen Aufträgen **zu groß für einen QR-Code** – der
    Teilen-Knopf sagt das und bietet den Link zum Kopieren an.
  - **Verschachtelte Karten:** Jeder Ort kann eine eigene **Unterkarte** bekommen (z. B. ein Modul mit
    mehreren Aufgaben). Orte mit Unterkarte tragen ein **»**; ein Tipp öffnet sie, eine Leiste oben links
    („Lernweg » Übung") führt zurück. Eine Unterkarte gilt automatisch als erledigt, sobald alle ihre
    Orte erledigt sind.
  - Dazu vier **Farbschemata** (Wiese, Meer, Sand, Nacht), ein Schalter für die **Animation**,
    Speichern/Laden als Datei sowie A−/A+, 🖼 Tafel und 📋 Kopieren. Eine fertige Karte lässt sich so
    auch **außerhalb der Tafel bauen, speichern und später in ein Tafel-Objekt laden**.
  - **Benutzen oder Bearbeiten:** Bedient werden Einbettungen wie gewohnt über **„Objekt bedienen"**.
    Bei Lernlandkarte, Tabelle, Lückentext, Zuordnen, Glossar, Baumdiagramm, Stromkreis,
    Optiklabor, Wellenwanne, Diagramm, Bild beschriften, Interaktivem Video, bei allen
    Werkzeugen der Gruppe **„Diverses"** (Mindmap, Begriffsnetz, Galgenmännchen, Pinnwand,
    Kreuzworträtsel, Zeitleiste, Wortwolke, Buchstabengitter, Reihenfolge) und bei den Mathe- und
    Physik-Werkzeugen **Stellenwerttafel, Bruch, Gleichungslöser, Funktionsplotter,
    Einheitskreis, Strahlensatz, Raum, Vierfeldertafel, Wahrscheinlichkeitsrechner,
    Atomphysik und Induktion** sitzt dann
    **ganz links in der Kopfleiste des Fensters** ein **Umschalter**. Es genügt, dass
    **„Objekt bedienen" aktiv ist** – das Objekt muss dafür **nicht ausgewählt** sein, und bei
    mehreren offenen Werkzeugen tippt man ihn gleich am richtigen Fenster an. Er zeigt – wie der
    Umschalter für Schreiben/Auswählen – den **gerade aktiven**
    Zustand: **✎ Bearbeiten** bedeutet, dass gerade bearbeitet wird (alle Bedienleisten sind eingeblendet: Orte und
    Wege anlegen, Tabelle gestalten, Text und Lücken festlegen, Begriffe eintragen …), **▶ Benutzen**
    bedeutet, dass gerade nur benutzt wird. Ein Tipp schaltet jeweils um. Im Benutzen-Modus bleiben nur die Knöpfe zum Arbeiten stehen – beim Lückentext etwa *Prüfen*,
    *Lösung ▶*, *alle Lösungen* und *zurücksetzen*, beim Zuordnen *Prüfen*, *Lösung* und *Mischen*
    (die zweite Zeile verschwindet dort ganz), beim Glossar Suchfeld, Auf-/Zuklappen, Abschnitte,
    Sortierung und *Abfragen*. Der Zustand wird im Projekt gespeichert: Ein für die Klasse vorbereitetes Objekt
    bleibt also im Benutzen-Modus. (Ruft man ein Werkzeug **außerhalb der Tafel** auf, sitzt der
    Umschalter oben rechts im Werkzeug selbst.)
  - **Was in der Gruppe „Diverses" verschwindet:** überall die Knöpfe zum Vorbereiten und
    Weitergeben – **Schrift A−/A+**, **🖼 Tafel**, **📋 Kopieren**, **Neu**, **Speichern**,
    **Laden**, **🖨 Drucken**, die Eingabe der Inhalte (**✎ Begriffe / Wörter / Einträge**,
    **📚 Begriffe**) und **🎲 Neu anordnen / Neu mischen**. Bei Kreuzworträtsel, Zeitleiste,
    Wortwolke und Buchstabengitter fällt zusätzlich die **ganze zweite Leiste** mit den
    Darstellungs-Einstellungen weg. Stehen bleibt, was zum Arbeiten gehört: der Haken **Lösung**
    (Kreuzworträtsel, Buchstabengitter), die Schritte **◀ ▶ alle** der Zeitleiste, bei der
    Pinnwand die ganze Moderation (**+ Karte**, **Verdecken**, **⇅ 👍**, **🔀**, **▦**,
    Hintergrund, Rückgängig), bei Mindmap und Begriffsnetz die Ansichtsknöpfe (**⟳ Ordnen**
    bzw. **✨ Entwirren**, Größe = Verbindungen, Linien beschriften) – und immer der
    **Teilen-Knopf**. Beim Galgenmännchen bleibt die ganze zweite Leiste mit dem Spiel stehen,
    bei der Wortwolke bleibt **✎ Wörter** stehen – dort entsteht die Wolke ja im Unterricht.
  - **Bei den Mathe- und Physik-Werkzeugen** verschwinden die Knöpfe, die mit dem Inhalt nichts
    zu tun haben: **Schrift A−/A+**, **🖼 Bild → Tafel** und **📋 Kopieren**, dazu
    **🖨 Drucken**, wo es das gibt (beim Diagramm außerdem Neu, Speichern, Laden und die
    Lösch-Kreuze der Tabelle). Beim **Strahlensatz** bleibt die ganze Bedienzeile stehen –
    **gleiche Seite / verschiedene Seiten**, **3. Strahl**, **3. Parallele**, **V F X Z**,
    **Berechnen** und **Leeren** sind das, womit man im Unterricht arbeitet; weg fallen nur
    **A−/A+**, **🖼 Tafel** und **📋 Kopieren**. Das gilt auch für
    **Stromkreis**, **Optiklabor**, **Wellenwanne** und **Induktion**. Bei der **Atomphysik**
    reicht der Umschalter bis in die beiden Karten hinein: **Periodensystem** und
    **Nuklidkarte** stecken in eigenen Rahmen und bringen eigene Knöpfe mit – auch dort fallen
    Schrift, Bild, Kopieren und Drucken weg, während Suche, Zoom, Nebengruppen und Zerfallsweg
    bleiben. Alles Fachliche – Reiter, Schieber, Eingabefelder, Ansichten – bleibt
    stehen, ebenso der Teilen-Knopf. Diese Werkzeuge zeigen den Umschalter **nur in der Tafel**;
    allein geöffnet würde die schwebende Pille ihre eigenen Leisten verdecken.
  - **Fertige Seite zum Weitergeben:** **Speichern** bietet zwei Formate – die **Kartendatei (.json)**
    zum Weiterarbeiten und eine **fertige Seite (.html)**, in der die Karte schon steckt. Diese Datei
    läuft **allein im Browser** (ohne Tafel, ohne Internet), zeigt nur die Karte mit den Aufgaben und
    merkt sich den **Fortschritt im Browser** der Schülerin bzw. des Schülers. **Die an den Orten
    hinterlegten Werkzeuge werden mit eingepackt:** Beim Export werden Funktionsplotter, Lückentext,
    Gleichungslöser & Co. samt ihrer Hilfsdateien in die HTML-Datei eingebettet und öffnen sich beim
    Antippen in einem Fenster auf der Karte. So genügt **eine einzige Datei** – je nach Anzahl der
    Aktivitäten etwa 100–400 KB. (Aktivitäten vom Typ „Datei einfügen" brauchen weiterhin die Tafel.)
- **Bild beschriften** (Diverses, `beschriften.html`): ein **Bild aus einer Datei** einfügen, selbst
  etwas **malen** oder eine **Vorlage** nehmen – und an die richtigen Stellen **Beschriftungen** setzen.
  - Im **Bearbeiten-Modus** legt die Lehrkraft die Stellen fest, und ein Knopf trennt die beiden
    Arbeitsweisen sauber: Ist **📍 Marken setzen** **an** (Standard), setzt ein Tipp aufs Bild einen
    Punkt mit einem Kästchen daneben, in das gleich die Beschriftung getippt wird. Zum **Verschieben
    gibt es Griffe**: der **blaue Punkt** selbst und das **∷ links im Kästchen** – beide ziehen
    **immer** und **unabhängig voneinander** (die Verbindungslinie zieht mit). Das ist vor allem mit
    dem **Finger** wichtig: Ohne Griff landet man immer im Textfeld, und das Kästchen bliebe stehen.
    Ist der Knopf **aus**, lässt sich zusätzlich das **ganze Kästchen** anfassen, und ein Tipp ins
    Bild legt nichts Neues an.
    Was gerade gilt, steht unter dem Bild. **×** entfernt eine Beschriftung. Ein Tipp **ins Kästchen**
    öffnet die Tastatur und lässt den Cursor stehen – auch wenn sich dabei die Fläche ändert
    (auf dem iPad schiebt die Tastatur das Bild ja zusammen). Kästchen
    am Rand werden automatisch ins Bild hineingeschoben, damit nichts abgeschnitten wird.
  - Im **Benutzen-Modus** sind die Kästchen leer („?"), und unter dem Bild liegen die Beschriftungen
    **gemischt** als Kärtchen. Die Klasse zieht sie **per Drag-and-drop** an die richtige Stelle –
    oder tippt erst das Kärtchen und dann das Kästchen an, was am Beamer oft leichter ist. Ein Tipp
    auf ein belegtes Kästchen legt die Beschriftung wieder zurück.
    **✓ Prüfen** färbt richtig grün und falsch rot und zählt mit, **↺ Noch einmal** räumt ab,
    **👁 Lösung** trägt alles richtig ein.
  - **📚 Vorlagen** mit fertigen Zeichnungen und Beschriftungen: **Das Auge** (Hornhaut, Pupille, Iris,
    Linse, Glaskörper, Netzhaut, Sehnerv, Lederhaut), **Das Ohr** (Ohrmuschel, Gehörgang, Trommelfell,
    Gehörknöchelchen, Bogengänge, Schnecke, Hörnerv, Ohrtrompete), **Zahlbereiche als Mengenblasen**
    (ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ, jeder Ring mit Beispielzahlen wie 1 2 3, −12, ¾, √2 und π) und das
    **Fadenstrahlrohr** (Glaskolben, Helmholtzspulen, Glühkathode, Anode, Elektronenstrahl, Magnetfeld B).
    Dazu kommt das **Staustufenmodell** (Physik 8–9) als Blick in die 3D-Ansicht des gleichnamigen
    Werkzeugs: Pumpe, Rinne, Engstelle als Quader (R₁) und Wasserrad (R₂), dazu die beiden Wasserstände
    und die Stufe dazwischen. Beschriftet wird die **elektrische** Bedeutung – Batterie, Leitung,
    Widerstand, Verbraucher, Pluspol, Minuspol, Spannung, Stromstärke.
    Die gezeichneten Vorlagen werden gerechnet, nicht als Bild gespeichert – sie bleiben also in jeder
    Größe scharf; das Staustufenmodell ist ein eingebautes Foto (1000 × 750, rund 37 KB), weil die
    räumliche Ansicht sich nicht mit ein paar Linien nachbauen lässt. Geteilt wird in beiden Fällen nur
    der Name der Vorlage, der Link bleibt also kurz.
  - **✏️ Malen** zeichnet mit dem Stift auf das Bild (**↩** nimmt den letzten Strich zurück),
    **🖼 Bild** fügt ein Foto ein (wird auf 1200 px verkleinert), **🗑 Bild** räumt Bild und Zeichnung
    weg und lässt die Beschriftungen stehen.
  - **Teilen mit Bild**: Das eingefügte Bild **geht mit** – verkleinert auf 380 px, damit der Link
    nicht ausufert. Früher wurde es ab 60 000 Zeichen einfach weggelassen, und die Klasse bekam eine
    leere Fläche. Daneben steht **▣ QR**: Dieser Knopf rechnet das Bild so weit herunter, bis die
    ganze Aufgabe in einen **QR-Code** passt (als WebP, bis höchstens 200 px). Bei Skizzen und
    Zeichnungen klappt das (gemessen: Kreisskizze 1 911 Zeichen, Code lesbar), bei Fotos nicht –
    dann sagt es das Werkzeug, und man gibt den **Link** weiter. **Vorlagen** brauchen beides nicht:
    Sie werden gerechnet, es reicht ihr Name im Link. Der Grund für die Grenze: Der Link **ist** die
    Aufgabe, es gibt keinen Server, und in den größten QR-Code passen rund **2 750 Zeichen**.
- **Puzzle** (Diverses, `puzzle.html`): ein **Bild**, eine **PDF-Seite** oder eine **eigene Zeichnung**
  zerschneiden und von der Klasse wieder zusammensetzen lassen.
  - Im **Bearbeiten-Modus** kommt zuerst die Vorlage: **🖼 Bild** nimmt eine Bilddatei oder die
    **erste Seite eines PDFs**, **✏️ Zeichnen** lässt mit vier Farben selbst etwas malen (**↩** nimmt
    den letzten Strich zurück). **🎛️ Bild bearbeiten** richtet das Bild vor dem Schneiden her:
    **Zuschneiden** (Rahmen aufziehen oder an den Ecken fassen, mit Drittellinien wie in der Tafel),
    **Stift** (mit Finger oder Pencil ins Bild malen – sechs Farben, drei Stärken, **↩ Zurück**
    nimmt Strich für Strich weg),
    **Farbe** (Sättigung, dazu ein Knopf für **Graustufen** – gut zum Ausdrucken),
    **Kontrast** (Kontrast und Helligkeit, rettet flaue Handyfotos von der Tafel) und
    **Drehen** (Vierteldrehungen und Spiegeln). Gerechnet wird mit denselben Formeln wie die
    CSS-Filter `saturate()`, `contrast()` und `brightness()`, deshalb sieht es aus wie überall
    sonst; die Vorschau geht durch dieselbe Funktion und stimmt darum mit dem Ergebnis überein.
    Farbe und Kontrast bleiben bis „Fertig“ Werte und werden erst dann einmal eingerechnet –
    sonst wäre das Bild nach ein paar Reglerzügen verwaschen.
    Beim **Drehen und Spiegeln wandern Schnitte und Zeichnung mit** (sie stehen in Anteilen der
    Bildbreite, und ein Raster 4×3 wird dabei zu 3×4); beim **Zuschneiden gehen die Schnitte
    verloren** – sie sind Teilgrenzen, ein halb abgeschnittenes Teil wäre keines mehr. Der Fuß
    des Fensters sagt das vorher an. Die Zeichnung wird mitgeschnitten.
    Der **Stift** ist etwas anderes als **✏️ Zeichnen** in der Leiste: der malt eine Ebene über
    die Vorlage, der Stift ändert das Bild selbst. Was mit ihm gemalt ist, wird darum
    mitgeschnitten und mitgedreht wie jeder andere Bildpunkt.
    **⤢** schaltet das Fenster auf **Vollbild** – zum Zuschneiden und Malen zählt Fläche:
    am Mac wächst die Vorschau von 495×330 auf 824×549 Bildpunkte, am iPad hochkant auf
    800×533. Die Wahl merkt sich das Gerät. Oben bleiben 18 px frei, damit die Kopfzeile in der
    Homebildschirm-App nicht unter dem Streifen gegen die Statusleiste liegt.
  - Das **Dateiformat richtet sich nach dem Inhalt**, beim Einfügen wie beim Bearbeiten.
    Strichzeichnungen, Tafelbilder und Arbeitsblätter haben wenige Farben – dort verwischt JPEG
    jede Kante. Gemessen an einem Arbeitsblatt von 1400×1980 mit rotem Markierstrich: JPEG
    verfehlt dessen Farbe um 52 von 255 (auch bei Güte 95, die nur die Datei größer macht),
    **WebP mit Güte 0,95** trifft sie genau und braucht dabei 584 KB statt 1021 KB als PNG und
    761 KB als JPEG. Fotos bleiben JPEG: dort liegt die Abweichung bei 4 und fällt nicht auf,
    während PNG zwanzigmal so groß wäre. Gezählt wird auf einer kleinen Probe; ab 400 Farben
    gilt ein Bild als Foto. Über 1,2 MB wird immer JPEG genommen – das Projekt liegt im
    Speicher des Browsers.
    Dann wird geschnitten, mit drei Scheren:
    **📏 gerade** (eine Linie ziehen – der Schnitt läuft an beiden Enden bis zum Rand durch),
    **✂️ frei** (freihändig quer über das Bild) und **🧩 Puzzleteile** (die Vorlage mit echten
    **Nasen**, Anzahl über **− Spalten × Zeilen +** von 2×2 bis 9×9). Die Schnitte lassen sich
    **mischen** – erst das Raster, dann noch ein freier Schnitt mitten hindurch. Die rot gestrichelten
    Linien zeigen, wo geschnitten wird, daneben steht die **Zahl der Teile**; **↩** nimmt den letzten
    Schnitt zurück, **🗑 Schnitte** räumt alle weg.
  - **↔ durchgehend / • bis zum Punkt** (gilt für **gerade** und **frei**): Normalerweise läuft jeder
    Schnitt an beiden Enden bis zum Rand durch. Auf **bis zum Punkt** gestellt, **endet er dort, wo man
    loslässt**. Damit schneidet man erst einen **Streifen** ab und teilt dann nur den Rest – der
    Querschnitt zerschneidet den Streifen nicht mehr mit. Die Enden **rasten ein**, wenn sie nah an
    einem Rand oder an einem anderen Schnitt liegen (8 % der kurzen Bildseite); von Hand trifft man
    eine Linie nie auf den Punkt genau, und eine Lücke von wenigen Bildpunkten würde reichen, dass
    kein Teil entsteht. Hängt ein Ende doch frei in der Fläche, **trennt der Schnitt dort nichts** –
    das sagt eine Meldung, denn der Linie sieht man es nicht an. Beim Ziehen zeigt die Vorschau schon,
    was wirklich entsteht.
  - **Schwierigkeitsgrad über das Drehen** (**↻ Drehen**, dreht den Schalter durch
    **aus → Vierteldrehungen → frei**): Ist es **aus**, liegen alle Teile richtig herum und müssen nur
    geschoben werden. Bei **Vierteldrehungen** liegen sie um 90°, 180° oder 270° verdreht da, bei
    **frei** in jedem Winkel (in 5°-Schritten). Beim Spielen dreht ein **kurzer Tipp** auf ein Teil
    es um eine **Vierteldrehung**, und am **blauen Griff** über dem zuletzt angefassten Teil lässt es
    sich **fein drehen** (im Viertel-Modus rastet der Griff auf 90° ein). Ein Teil rastet erst ein,
    wenn es **am richtigen Platz und gerade** ist – sonst steht unten „Fast – das Teil muss noch
    gedreht werden". Der Schalter wirkt sofort: Die losen Teile drehen sich gleich mit.
  - **Lupe im Benutzen-Modus** (nur dort, zerschnitten wird immer in voller Ansicht): Mit **zwei
    Fingern aufziehen** oder den Knöpfen **🔍− / 🔍+** lässt sich die Fläche bis auf das Sechsfache
    vergrößern, damit man lesen kann, was auf den Teilen steht. Die Knöpfe vergrößern auf das
    **zuletzt angefasste Teil** – also erst das Teil antippen, dann 🔍+. Geschoben wird mit **zwei
    Fingern** oder mit **einem Finger auf freier Fläche** (ein Finger auf einem Teil schiebt
    weiterhin das Teil), am Rechner geht auch das **Mausrad**. Der Knopf dazwischen zeigt die
    Vergrößerung (z. B. „225 %") und stellt mit einem Tipp wieder alles her; kleiner als 100 % geht
    nicht. Beim Mischen, bei einem neuen Schnitt und beim Wechsel ins Bearbeiten ist die Lupe
    wieder aus. Sie gehört zur Ansicht: Gespeichert und geteilt wird sie nicht.
  - **Einzelne Teile vergrößern**: Zwei Finger **auf einem Teil** machen nur dieses Teil größer
    (bis fünffach) – praktisch, wenn auf dem Teil etwas Kleingedrucktes steht. Ohne zwei Finger
    geht es mit dem Knopf **🧩+**: Er vergrößert das **zuletzt angefasste Teil** auf das 2,5-fache,
    und aus ihm wird **🧩 1:1**, womit das Teil wieder seine Puzzlegröße bekommt. Solange ein Teil
    vergrößert ist, zeigt ein **blau gestrichelter Rahmen**, wie groß es ins Puzzle gehört.
    **Beim Ablegen im Rahmen wird es von selbst wieder normal groß** und rastet wie gewohnt ein;
    Mischen, Lösung, ein neuer Schnitt und der Wechsel ins Bearbeiten stellen ebenfalls alles
    zurück. Die Teilgröße ist Ansichtssache und wird nicht gespeichert.
  - Im **Benutzen-Modus** liegen die Teile **gemischt rund um den leeren Rahmen**, wie auf dem Tisch.
    Jedes Teil wird mit Finger oder Stift an seinen Platz geschoben und **rastet dort ein** (ab etwa
    3 % der Bildbreite Abstand) – danach liegt es fest. **✓ Prüfen** zählt, wie viele Teile richtig
    liegen, und umrandet sie kurz grün, **🔀 Mischen** verteilt alles neu, **👁 Vorlage** zeigt das
    fertige Bild blass im Rahmen (Hilfe für schwierige Vorlagen), **💡 Lösung** legt alles an
    seinen Platz.
  - **Die richtige Lage jedes Teils merkt sich das Werkzeug**: Gespeichert werden Vorlage und
    Schnitte, und daraus entstehen die Teile jedes Mal gleich (fester Zufall je Schnitt). So stimmt
    der Platz auch dann, wenn man ihn der Form nicht ansieht – etwa bei einem Dokument, das in
    lauter gleiche Rechtecke geschnitten wurde.
  - **Teilen** gibt das **ganze Puzzle** weiter – **mit Bild und Schnitten**, der Empfänger bekommt
    also dieselben Teile (und dieselbe Dreh-Einstellung). Die Vorlage wird dafür auf 380 px
    verkleinert, das sind rund 23 KB. Eine **eigene Zeichnung** bleibt so klein, dass der
    **QR-Code** reicht; bei einem **Foto** wird der Link dafür zu lang – dann steht im
    Teilen-Fenster „Die Aufgabe ist zu umfangreich für einen QR-Code" und man gibt stattdessen den
    **Link** weiter (Knopf „Link kopieren", dann AirDrop, Mail, Teams …). Das Werkzeug sagt beim
    Teilen, welcher der beiden Wege gerade gilt.
  - Daneben steht **▣ QR** (nur bei einer Vorlage aus Bild oder PDF): Dieser Knopf rechnet die
    Vorlage so weit herunter, bis die ganze Aufgabe in einen **QR-Code** passt – als WebP, das
    Strichzeichnungen weit besser packt als JPEG, bis höchstens 200 px herunter. Bei **Skizzen und
    einfachen Zeichnungen** klappt das (gemessen: eine Dreiecksskizze ergibt 2 183 Zeichen und
    einen lesbaren Code), bei **Fotos und dicht beschriebenen Arbeitsblättern** nicht – die wären
    so klein ohnehin nicht mehr zu erkennen. Dann sagt es das Werkzeug und teilt mit dem guten
    Bild, das über den Link weitergegeben wird. Der Grund für die Grenze: Der Link **ist** das
    Puzzle (Bild und Schnitte stecken in der Adresse, es gibt keinen Server), und in den größten
    QR-Code passen nur rund **2 750 Zeichen**.
  - Dazu die gewohnten Knöpfe: **A− / A+**, **🖼 Tafel / 📋 Kopieren**, **⤴ Teilen** sowie
    **💾 / 📂** zum Sichern und Laden der Aufgabe als Datei.
- **Interaktives Video** (Diverses, `video-interaktiv.html`): ein Video mit **Fragen und Hinweisen an
  bestimmten Stellen** – das, wofür man sonst H5P nimmt, nur in der Logik der Tafel.
  - **🎬 Video** wählt die Quelle: eine **Videodatei** vom Gerät (bis **12 MB** wird sie mit dem Projekt
    gespeichert, größere laufen nur bis zum Neuladen), ein **YouTube-Link** (braucht Internet, läuft
    auch im geteilten Link) oder ein **direkter Link** auf eine mp4/webm-Datei, z. B. aus der Schul-Cloud.
  - Im **Bearbeiten-Modus** das Video an die gewünschte Stelle bringen und **＋ Marke** tippen – der
    Knopf steht zusammen mit **🗑 Marke** in der **Zeile unter dem Video**, neben ▶, ⏮ und
    ↺ Zurücksetzen. Darunter
    steht der Marken-Editor: **Zeit** (mit „⟲ hierher" auf die aktuelle Stelle), **Art** und die Inhalte.
    Vier Arten: **Hinweis** (Text einblenden), **Multiple Choice** (beliebig viele Antworten, eine oder
    mehrere richtig), **Wahr oder falsch** (die beiden Felder stehen **schon beim Bearbeiten** fest:
    oben **wahr**, unten **falsch** – man setzt nur noch den Punkt **„richtig"** in die passende
    Zeile; beim Abspielen heißen sie genauso) und **Kurzantwort** (erwartete Antwort, mehrere Varianten mit
    `|` getrennt). Die Marken sitzen als Fähnchen auf der **Zeitleiste**; ein Tipp darauf springt hin.
  - Im **Benutzen-Modus** läuft das Video und **hält an jeder Marke an**: Die Frage legt sich über das
    Bild, die Klasse antwortet, richtig wird grün und falsch rot gezeigt, **↺ Noch einmal** erlaubt einen
    zweiten Versuch, **▶ Weiter** spielt weiter. Unten zählt eine Zeile mit, wie viele Fragen beantwortet
    und wie viele richtig waren; beantwortete Marken werden auf der Zeitleiste grün.
    Neben **▶** liegen **⏮ zum Anfang** und **↺ Zurücksetzen** – letzteres stellt **alle Fragen wieder
    auf unbeantwortet** und spult zurück, sodass die nächste Klasse von vorn anfangen kann. Beide
    Knöpfe sind auch im Benutzen-Modus da.
  - **Ausschnitt (Trimmen):** Braucht man nur einen Teil des Films, setzt man mit **⇤ Start hier** und
    **Ende hier ⇥** die Grenzen auf die aktuelle Stelle; **ganzes Video** hebt das wieder auf. Auf der
    Zeitleiste sind die weggeschnittenen Teile schraffiert, Marken außerhalb werden grau und lösen
    nicht mehr aus (sie bleiben aber erhalten), und die Zählung bezieht sich nur auf den Ausschnitt.
    Abgespielt wird nur zwischen den Grenzen: Startet man davor, springt das Video an den Anfang des
    Ausschnitts, am Ende hält es an. **Kleiner wird die Datei dadurch nicht** – der Ausschnitt steuert
    nur, was abgespielt wird; die Videodatei selbst bleibt unverändert (echtes Kürzen hieße neu
    kodieren).
  - **Kein „🖼 Tafel / 📋 Kopieren":** Ein Standbild eines Videoplayers bringt auf der Tafel nichts –
    die Knöpfe gibt es hier deshalb nicht.
  - **💾 / 📂** sichert die Aufgabe als Datei und lädt sie wieder – **mit** dem Video, wenn es klein
    genug war (sonst sagt das Werkzeug beim Sichern, dass nur die Fragen mitgehen, und nennt beim Laden
    den Dateinamen des fehlenden Videos). Dazu **A− / A+** und **⤴ Teilen**
    (QR-Code; eine **Videodatei** lässt sich so nicht teilen – dafür einen Link verwenden).
  - **Kein H5P:** Ein echter H5P-Editor braucht einen Server (deshalb ist Lumi eine eigene App); die
    Tafel **spielt** `.h5p`-Dateien weiterhin ab (**Einfügen → Datei**), erzeugt sie aber nicht.
- **Lückentext** (Diverses): Text eingeben oder über **📋 Einfügen** aus der Zwischenablage holen
  (**Laden** liest auch eine .txt-Datei). Dann die Lücken festlegen: **Wählen** – die Wörter im Text
  antippen (nochmal antippen hebt die Lücke auf, ein kleines × zeigt das an) – oder **Zufällig**, wobei in der zweiten Zeile
  einstellbar ist, dass jedes 2. bis 20. längere Wort zur Lücke wird. Gefüllt wird wahlweise
  **frei getippt** (Enter springt zur nächsten Lücke) oder per **Ziehen**: die Lösungswörter liegen
  gemischt unter dem Text und werden in die Lücken gezogen (benutzte Wörter werden blass, ein Tipp auf
  eine gefüllte Lücke gibt das Wort zurück). **Prüfen** färbt richtig grün und falsch rot und zählt mit,
  **Lösung ▶** deckt die Lösungen **eine nach der anderen** auf (nochmal am Ende = wieder verdecken).
  Eine einzelne Lücke lässt sich jederzeit mit einem **Doppeltipp** wieder auflösen – das Wort steht dann
  wieder im Text –, **„Lücken löschen"** entfernt auf einmal alle;
  „alle Lösungen" und „zurücksetzen" stehen in der zweiten Zeile. Dazu Speichern/Laden (Text samt
  Lücken), Drucken, A−/A+, 🖼 Tafel und 📋 Kopieren.
- **Zuordnen** (Diverses): Zuordnungsaufgaben zum Ziehen mit dem Finger. Über **„✎ Aufgabe"** je Zeile
  `Oberbegriff = Begriff, Begriff, Begriff` eintragen (für **Paare** genügt ein Begriff je Zeile);
  **🖼 Bild** fügt ein Foto ein, das als `[b1]`, `[b2]` … in jede Zeile geschrieben werden kann – so
  lassen sich auch **Bilder zuordnen** (Bild und Text dürfen in derselben Zeile stehen). Die Karten
  liegen gemischt im Vorrat und werden in die farbigen Gruppenfelder gezogen. Hat jede Zeile genau
  einen Begriff, schaltet das Werkzeug automatisch auf **paarweise Zuordnung** um (gut für Vokabeln,
  Land–Hauptstadt, Formel–Größe); der Knopf **Paare/Gruppen** schaltet von Hand um. Für die Paare
  gibt es daneben einen zweiten Knopf, der die **Art der Zuordnung** zeigt und umschaltet:
  * **Verbinden** (Voreinstellung): links stehen die Begriffe (oder Bilder) untereinander, rechts
    ihre Partner **gemischt**. Eine Karte links und eine rechts antippen – oder von der einen zur
    anderen ziehen – zeichnet eine **Verbindungslinie** in der Farbe der Zeile; ein Tipp auf die Linie
    löst sie wieder. **Prüfen** färbt die Linien grün bzw. rot, **Lösung** zeigt alle Paare gestrichelt.
  * **Ziehen**: die Partner liegen gemischt im Vorrat und werden per **Drag and Drop** auf den
    passenden Begriff gezogen.
  Die Verbindungslinien sind auch in *🖼 Tafel*, *📋 Kopieren* und im Ausdruck enthalten.
  **Prüfen** färbt richtig zugeordnete Karten grün, falsche rot und zählt mit
  („3 von 4 richtig"), **Lösung** zeigt die richtige Verteilung, **Mischen** beginnt von vorn.
  Dazu Speichern/Laden als Datei, Drucken, A−/A+, 🖼 Tafel und 📋 Kopieren.
  - **Teilen mit eigenen Bildern**: Früher ließen sich Aufgaben mit eigenen Bildern **gar nicht
    teilen** („Aufgaben mit eigenen Bildern lassen sich nicht teilen"), die Aufgabe ging also ganz
    verloren. Jetzt gehen die Bildchen **verkleinert mit**, und daneben steht **▣ QR**, der sie so
    weit eindampft, bis alles in einen QR-Code passt (gemessen: zwei Bildchen 1 474 Zeichen,
    Code lesbar).
- **Glossar** (Diverses): Begriffe mit Erklärungen als Karten. Über **„✎ Einträge"** je Zeile
  `Begriff = Erklärung` eintragen; eine Zeile mit `# Überschrift` beginnt einen **Abschnitt**
  (jeder Abschnitt bekommt eine eigene Farbe und einen Filter-Chip). **Suchfeld**, **alle auf-/zuklappen**,
  Sortierung **A → Z** oder wie eingegeben, **Abfragen** (die Erklärungen sind verdeckt und werden durch
  Antippen einzeln aufgedeckt – gut zur Wiederholung), **Speichern/Laden** als Textdatei, **Drucken**
  (druckt immer mit allen Erklärungen) sowie A−/A+, 🖼 Tafel und 📋 Kopieren.
  - **Verweise:** `[[Begriff]]` in einer Erklärung wird zu einem antippbaren Verweis auf den
    gleichnamigen Eintrag – die Karte wird aufgeklappt, in die Mitte gescrollt und kurz gelb umrandet;
    ein laufender Suchbegriff oder Abschnitts-Filter wird dafür aufgehoben. `[[Begriff|anderer Text]]`
    zeigt etwas anderes an als den Namen des Ziels. Einen Eintrag, den es **noch nicht** gibt, zeigt das
    Glossar grau und gepunktet – so sieht man beim Aufbauen, was noch fehlt. Die Verweise gehen auch in
    der **geteilten Fassung** (QR-Code), im Bild für die Tafel und im Ausdruck stehen sie als blauer
    fetter Text ohne Unterstrich.
  - **Geräteweit oder nur diese Seite** (Knopf 🌐): Normalerweise ist das Glossar das **Regelwerk des
    Geräts** – dasselbe in jedem Projekt und auf jeder Tafelseite, also auch dann zum Nachschlagen da,
    wenn man gerade in einer anderen Klasse ist. Mit dem Knopf wird aus einem Glossar eine **Liste nur
    für diese Tafelseite** (z. B. die Begriffe einer einzelnen Stunde); umgekehrt fragt das Werkzeug beim
    Zurückschalten, ob die Einträge der Seite ins geräteweite Glossar **übernommen** werden sollen
    (gleiche Begriffe kommen nur einmal vor) – lehnt man ab, bleiben sie aufgehoben und sind nach dem
    nächsten Umschalten wieder da. **Bestehende Glossare mit eigenem Inhalt bleiben an ihrer Seite**,
    es ändert sich also nichts an alten Projekten. Die geteilte Fassung zeigt immer das, was im Link
    steht, und rührt das Gerät nicht an.
- **Stromkreis** (Mathe & Physik): Schaltungen zeichnen und simulieren. Über den Umschalter
  **▶ Benutzen / ✎ Bearbeiten** verschwindet beim Arbeiten die **ganze obere Werkzeugleiste**
  (Datei, Bauteile, Radierer, Vorlagen) und es bleibt die untere Zeile mit **Werten, Ladungsfluss,
  Diagramm, Schrift und Zoom**; das Werkzeug wird dabei automatisch auf **Auswahl** gestellt, sodass
  sich **Schalter antippen** und Bauteile ziehen lassen, ohne dass man aus Versehen etwas baut. Einfügen als eigene Seite oder
  bewegliches Objekt; Schriftgröße über **A−/A+** im Werkzeug oder im **Kontextmenü** (dort auch fett/kursiv) –
  eine Änderung dort setzt die laufende Simulation (z. B. geladene Kondensatoren) nicht zurück.
  - **Werkzeugleiste:** Links bleiben **Neu, Speichern, Laden, Schließen, Auswahl und Leitung** immer sichtbar,
    rechts **Radierer, Zurück, Vor und Vorlagen**. Nur die **Bauteile dazwischen** werden seitlich gescrollt
    (weiche Kanten zeigen an, dass es weitergeht); ist das Fenster sehr schmal, zeigen die festen Knöpfe nur ihr Symbol.
  - **Bauteile:** Quelle (Gleichspannung, U einstellbar), **Wechselspannungsquelle** (Scheitelwert Û und
    **Frequenz f** einstellbar, z. B. 0,5 Hz zum Zuschauen), Schalter, **Wechselschalter**, Widerstand,
    Lampe (leuchtet je nach Leistung), Diode, **Transistor (NPN)**, Motor (dreht sich je nach Strom),
    **Spule** (mit 5 Ω Drahtwiderstand), **Transformator**, **Kondensator**, **Strommesser** und **Spannungsmesser**.
  - **Transformator** (vier Anschlüsse, 2 × 2 Felder groß): links die Primär-, rechts die Sekundärspule,
    dazwischen der Eisenkern. Einstellbar sind die **Windungszahlen N₁ und N₂**; die Leiste zeigt die
    **Übersetzung N₂/N₁** und den Drahtwiderstand. Angezeigt werden **U₁, U₂, I₁, I₂**,
    mit dem Haken „R, C, L“ auch N₁ und N₂. Gerechnet wird mit **zwei gekoppelten Spulen**
    (L ∝ N², Kopplungsgrad 0,99999).
    - **„idealer Trafo“** (Schalter in der Leiste): ohne Drahtwiderstand. Dann gilt U₂/U₁ = N₂/N₁
      **genau**, auch unter Last (gemessen 0,5000 bei 500/250 mit 12-Ω-Lampe), und die Stromstärken
      verhalten sich umgekehrt (Effektivwerte I₂/I₁ = 1,9994). Ausgeschaltet rechnet der Trafo mit
      **0,001 Ω Drahtwiderstand je Windung**: unbelastet bleibt U₂/U₁ = 0,5000, unter Last fällt die
      Spannung ab (gemessen 0,485). So lässt sich der Unterschied zwischen dem idealen und dem
      wirklichen Transformator mit einem Tipp zeigen.
    - **Bei Gleichspannung** gibt es nur beim Ein- und Ausschalten einen kurzen Stoß: der Eisenkern
      gerät in die **Sättigung** (höchster Fluss 0,02 Vs je Windung), danach ist U₂ = 0 und der Trafo
      wirkt wie ein Kurzschluss – gemessen 2,9 V für 1,8 s, dann 0 V (beim idealen Trafo 3,0 V für
      1,8 s, dann Kurzschlusswarnung).
    - **Wicklungssinn / Phasenlage:** Die beiden **Punkte am Symbol** stehen an den gleichsinnigen
      Anschlüssen (Punktkonvention). **„⇄ Sekundärspule umpolen“** vertauscht die beiden
      Sekundäranschlüsse – der untere Punkt wandert, und U₂ wird **gegenphasig** zu U₁
      (gemessen: gleichsinnig 0,1°, gegensinnig 179,9° Phasenverschiebung).
    - Im **Diagramm** zeigt der Transformator **U₁ und U₂** statt U und I, und zwar auf
      **einer gemeinsamen Achse** (beides sind Spannungen). Man sieht damit auf einen Blick
      beides: dass U₂ halb so groß ist (bei 500/250) und dass beide Kurven gleichzeitig steigen
      und fallen – nach dem Umpolen liegen die Hochpunkte der einen über den Tiefpunkten der anderen.
  - **Zeichnen:** Bauteil wählen und antippen (waagrecht) oder in eine Richtung ziehen; auf eine
    Leitung gesetzt ersetzt es das Leitungsstück. „Leitung" von Gitterpunkt zu Gitterpunkt ziehen
    (Ecken automatisch); Verzweigungen bekommen einen Knotenpunkt. Auswahl: antippen = auswählen,
    ziehen = verschieben, Schalter/Wechselschalter antippen = umlegen. Eigenschaften oben: Wert mit −/+
    oder Eingabe, **↻ Drehen**, **⇄ Umpolen**, **⇅ Spiegeln**, Löschen. Radierer, Zurück/Vor.
  - **Anzeigeart bei Wechselspannung:** Ist eine **Wechselspannungsquelle** ausgewählt, steht in der
    Leiste ein Umschalter **Momentanwerte / Effektivwerte / Scheitelwerte**. „Momentanwerte“ zeigt wie
    bisher die dauernd schwankenden Augenblickswerte (an der Quelle als *u* und *i*), „Effektivwerte“
    das, was ein **Messgerät** anzeigen würde (U, I), „Scheitelwerte“ die größten Werte einer Periode
    (Û, Î). Gerechnet wird über eine volle Periode **echt effektiv** – also auch bei verformten Kurven:
    hinter einer Diode (Einweggleichrichtung) wurde Û/U = 2,07 gemessen, bei der reinen Sinuskurve
    1,4141 (√2 = 1,4142). Die Anzeigeart gilt für **alle** Bauteile und steht links oben im Bild.
  - **Rechnen:** Knotenanalyse – Reihen-, Parallel- und gemischte Schaltungen; Werte **U, I** und
    **R/C/L** einblendbar, Messgeräte zeigen ihren Messwert immer. Kondensator lädt/entlädt sich,
    Spule verzögert den Stromanstieg, Wechselspannung wechselt die Richtung, Diode sperrt,
    Transistor sperrt/verstärkt/schaltet durch. Warnung bei **Kurzschluss**.
  - **Ladungen fließen** bei geschlossenem Stromkreis – als **Elektronen** (− → +) oder positive
    Ladungen (technische Stromrichtung), Geschwindigkeit je nach Stromstärke; nicht durch den Kondensator.
    Ein sehr kleiner Strom (z. B. der Basisstrom, rund 1 % des Kollektorstroms) bekommt ein
    **Mindesttempo**, damit man sieht, dass dort überhaupt etwas fließt.
    Am **Transistor** laufen die Ladungen an den gezeichneten Anschlüssen entlang – über den
    Emitter zur Basisschicht und von dort weiter zum Kollektor, ein kleiner Teil über die Basis;
    im Elektronenbild in der umgekehrten Richtung. Sperrt der Transistor, bewegt sich nichts
    und I_B, I_C werden als 0 angezeigt.
  - **Vorlagen:** einfacher Stromkreis, Reihen-, Parallel-, gemischte Schaltung, **Und-Schaltung**,
    **Oder-Schaltung**, **Wechselschaltung**, Diode, Messgeräte,
    Kondensator laden/entladen, Wechselspannung, **Transformator**, **Energietransport ohne Trafo**,
    **Energietransport mit Hochspannung**, Transistor als Schalter, Spule, leeres Blatt.
    - **Und-Schaltung:** zwei Schalter **hintereinander** – die Lampe leuchtet nur, wenn **beide**
      geschlossen sind (nachgemessen: 0 / 0 / 0 / 497 mA).
    - **Oder-Schaltung:** zwei Schalter **nebeneinander** – die Lampe leuchtet, sobald **einer**
      geschlossen ist (0 / 497 / 497 / 497 mA). Beide Vorlagen starten mit offenen Schaltern, so
      dass die Klasse die vier Fälle selbst durchprobieren kann.
    - **Transformator:** Wechselspannung (Û = 12 V, 2 Hz) an der Primärspule 500, Lampe an der
      Sekundärspule 250 – die Lampe leuchtet mit der halben Spannung. Der Trafo startet **ideal**;
      schaltet man das ab, sieht man den Spannungsabfall am Draht.
    - **Energietransport ohne Trafo / mit Hochspannung** (nach dem Arbeitsblatt „Energieübertragung
      durch Hochspannungsleitungen“): Generator (Û = 12 V, 2 Hz) – Fernleitung mit **20 Ω in jedem
      Leiter** – **fünf zuschaltbare** Lampen zu je 12 Ω als Verbraucher („Dorf am Ende der
      Leitung“). Zu Beginn ist nur der erste Schalter zu, die weiteren kommen im Unterricht dazu.
      Gleiche Quelle, gleiche Leitung, gleiche Lampen; der einzige Unterschied sind die zwei
      **idealen** Transformatoren (100 : 1000 hinauf, 1000 : 100 herunter, also 12 V → 120 V → 12 V) –
      „verlustfreie Transformation“ wie auf dem Arbeitsblatt, so dass der übrige Verlust allein
      aus der Leitung kommt.
      Gemessen bei 1 / 2 / 3 / 4 / 5 zugeschalteten Lampen – **ohne Trafo:** Lampenspannung
      (effektiv) 1,96 / 1,11 / 0,77 / 0,59 / 0,48 V, Wirkungsgrad 23 / 13 / 9 / 7 / 6 %;
      **mit Hochspannung:** 8,17 / 7,88 / 7,61 / 7,36 / 7,12 V, Wirkungsgrad 97 / 94 / 91 / 88 / 86 %.
      Ohne Transformation **glimmt schon die erste Lampe nur**, ab der dritten bleibt das Dorf
      praktisch dunkel – die Leitung ist in derselben Größenordnung wie die Lampen und verheizt
      fast alles. Mit Hochspannung ist derselbe Verbraucher auf der Leitung **hundertmal**
      hochohmiger, der Strom zehnmal kleiner, der Verlust hundertmal – alle fünf Lampen bleiben
      hell. Beide Vorlagen starten mit **Effektivwerten**, damit die Werte ruhig stehen.
      Damit die breiten Vorlagen ganz auf den Bildschirm passen, lässt „Einpassen“ jetzt rechts
      einen Streifen für die **Messwerte** frei: Die Schrift ist in Pixeln fest und wächst nicht
      mit, deshalb wurden die Werte des letzten Bauteils vorher abgeschnitten.
    - **Wechselschaltung** (Flur, Treppenhaus): zwei **Wechselschalter**, dazwischen die beiden
      **korrespondierenden Leitungen**. Jeder der beiden schaltet das Licht um, egal wie der andere
      gerade steht – die Lampe brennt, wenn die Schalter **verschieden** stehen (gemessen
      497 mA bei verschiedenen, 0 mA bei gleichen Stellungen). Sie startet mit brennender Lampe.
  - **📈 Diagramm:** Bauteil antippen → „📈 Diagramm" blendet ein verschiebbares Fenster mit dem
    **zeitlichen Verlauf von Spannung U und Stromstärke I** an diesem Bauteil ein (Nulllinien beider
    Achsen auf gleicher Höhe, beim Transistor U_CE und I_C, beim **Transformator U₁ und U₂**,
    bei Quellen der abgegebene Strom). U/I
    einzeln ein-/ausblendbar, Zeitfenster 5–60 s, ⏸ anhalten, 🖼 Diagramm als Bild auf die Tafel. Das
    Bauteil ist in der Schaltung grün gestrichelt markiert. Gut sichtbar z. B. Laden/Entladen des
    Kondensators, Einschaltverzögerung der Spule oder die Gleichrichtung an der Diode.
  - **Datei:** **Neu** (leere Schaltung), **Speichern** (als `.json`-Datei, Name wählbar – auf dem iPad z. B. in
    „Dateien“), **Laden** (gespeicherte Datei öffnen). Bei nicht gespeicherten Änderungen wird nachgefragt.
  - **Knopf „Hausinstallation"** am Ende der Bauteilleiste: Er öffnet das eigene Werkzeug
    **Elektrische Hausinstallation** (`hausinstallation.html`) als **eigenes Objekt neben dem
    Stromkreis** – mit eigener Kopfleiste, eigenem **Teilen-Knopf** und allem, was ein Werkzeug
    der Tafel hat. Allein im Browser geöffnet (oder geteilt) öffnet derselbe Knopf es in einem
    **neuen Tab**. Zum Werkzeug selbst siehe **Elektrische Hausinstallation** weiter unten.
  - **Eigenständig nutzbar:** `stromkreis.html` direkt im Browser öffnen (…/tafel/stromkreis.html). Dann gibt es
    zusätzlich **Schließen**, und die zuletzt bearbeitete Schaltung wird im Browser gemerkt und beim nächsten
    Öffnen wiederhergestellt („Auf die Tafel“ entfällt, Kopieren bleibt).
  - **🖼 Bild → Tafel** (rechts in der zweiten Zeile, immer sichtbar – auch wenn ein Bauteil ausgewählt ist) legt die Schaltung als Bild neben das Werkzeug; **📋 Kopieren** kopiert sie als
    Bild in die Zwischenablage.
- **Kreuzzahlrätsel** (`kreuzzahl.html`, Mathe 5–13): ein Kreuzworträtsel, in das nicht Begriffe,
  sondern **Ergebnisse** eingetragen werden – Ziffer für Ziffer, wobei **Komma und Minuszeichen ein
  eigenes Kästchen** bekommen. Wo sich zwei Zahlen kreuzen, muss dasselbe Zeichen stehen; das ist die
  Probe. Einstellbar sind Jahrgangsstufe, Themenbereiche (je nach Stufe), Schwierigkeit und
  **Rechenart**; die
  Aufgaben kommen aus demselben Generator wie Kopfrechen-Duell und Mattle, gefiltert auf Ergebnisse,
  die sich mit höchstens sechs Zeichen schreiben lassen (ganze Zahlen und endliche Dezimalbrüche mit
  höchstens zwei Nachkommastellen). **Prüfen** färbt richtig und falsch, **Lösung** zeigt alles,
  **Drucken** gibt genau das Blatt aus, das zu sehen ist – mit eingeblendeter Lösung also das
  Lösungsblatt. Das Rätsel entsteht aus einem festen Startwert, der Teilen-Link bleibt deshalb kurz;
  in der geteilten Fassung fehlen Lösung und Neu, Prüfen bleibt.
  - **Themenbereiche einzeln:** Die Einheiten sind in **Längen**, **Flächen**, **Volumen**
    (mit den Hohlmaßen ml/l/hl und der Brücke 1 l = 1 dm³) und **Zeit** (s, min, h, d – mit den
    Faktoren 60, 60 und 24) aufgeteilt, die Zehnerpotenzen in **10²** (positiver Exponent, ab
    Klasse 5) und **10⁻²** (negativer Exponent, ab Klasse 6; dort höchstens 10⁻², weil ein
    Ergebnis nur zwei Nachkommastellen haben darf). Dazu kommt ab Klasse 6 **Bruch → Dezimalbruch**;
    gewählt werden nur Nenner, die 100 teilen, damit die Dezimaldarstellung endet.
  - **Rechenart:** nur Addition und Subtraktion oder nur Multiplikation und Division. Das wirkt auf
    Ganze Zahlen, Brüche und Dezimalbrüche – Umrechnen, Umwandeln und Potenzen kennen keine
    Rechenart und kommen immer vor, solange ihr Bereich angehakt ist. Eine Ausnahme ist das
    Distributivgesetz (a·b + a·c): Es zählt als Multiplikationsaufgabe, obwohl ein Plus darin steht.
  - Ein Zustand aus einer älteren Fassung behält seine Aufgaben, denn gespeichert ist nur die
    Rätselnummer, nicht das Gitter: Der alte Haken bei „Einheiten umrechnen“ gilt für alle vier
    Nachfolger, der alte Haken bei „Zehnerpotenzen“ für beide Vorzeichen des Exponenten, und
    **Bruch → Dezimalbruch** bleibt aus – sonst ergäbe dieselbe Rätselnummer auf einmal ein
    anderes Rätsel.

- **Staustufenmodell** (`staustufen.html`, Physik 8): eine Schaltung aus Widerständen als **Wasserkreislauf**.
  Die Werte lassen sich mit den Schaltern **R**, **U**, **I** und **P** einzeln ein- und ausblenden. In der zweiten Zeile
  wählt eine Liste die **Art des Bauteils**, danach ändert der Regler Wert **und** Quaderbreite.
  Seit v995 steht die Bedienung in **zwei Zeilen**: oben Vorlage, Ansicht, U₀, die Werteschalter,
  Strömung/Ball/Energie, der **Temporegler** und der Umschalter **Quader rechts/links** (auf welcher Seite
  der Rinne die Quader stehen – außen sieht man den Stau an der Glaswand besser; dieselbe Einstellung
  steht auch unter ⚙); darunter die Bauteilzeile, rechts daran **3D**, Bild → Tafel, Kopieren, Teilen,
  ⚙ und „?“. Die eigene dritte Leiste von v994 ist entfallen, das Modell hat dadurch 38 px mehr Höhe.
  **Im Benutzen-Modus** bleibt die ganze Bedienung aktiv; ausgeblendet werden nur Bild → Tafel,
  Kopieren und Teilen. Bis v995 trugen auch die drei Knöpfe der Energiebilanz (−, +, „Vorrat füllen“)
  die Klasse tafelEdit – am iPad, wo die Tafel meist im Benutzen-Modus steht, war der Ballvorrat
  dadurch gar nicht einstellbar, am Mac im Bearbeiten-Modus schon. Ebenso bleiben jetzt die Hinweise
  „Widerstand/Quader antippen zum Ändern“ stehen: Antippen geht in beiden Modi (der Handler prüft
  D.edit nicht). Und der Benutzen-Modus erzwingt nicht mehr das Modell, wenn nur das Schaltbild
  gewählt ist – ein Relikt aus der Zeit vor v987, als Schaltbild/Modell/beides ein Dreiersegment war.
  Die Bauteilzeile **bricht um** statt waagrecht zu scrollen, sonst lägen die rechten Knöpfe auf einem
  schmalen iPad außerhalb des Sichtbaren; und sie bleibt stehen, auch wenn gerade kein Bauteil gewählt
  ist – dann gehen nur dessen Bedienelemente weg (Liste `SELTEIL`).
  Der Knopf fürs räumliche Bild heißt in allen vier Werkzeugen (hier, Figuren & Körper, Raum, Vektoren)
  nur noch **3D**; was gemeint ist, sagen der Tooltip und der Hinweis unter der Zeichnung
  („Rot-Grün-Brille aufsetzen, rotes Glas links“). „Rot-Grün-3D“ war 103 px breit und sprengte die Zeile.
  Der **Temporegler** bestimmt Tempo und Richtung der Strömung: Mitte = Pause (Standbild, die Teilchen
  bleiben sichtbar stehen), rechts vorwärts bis 2×, links rückwärts bis −2×, kleine Werte = Zeitlupe.
  Er wirkt auf TZEIT **und** auf ba.t, also auf Teilchen, Räder und Bälle zugleich; ein Ball, dessen
  Zeit unter 0 fällt, geht wieder in den Vorrat (sonst stünde er am Pluspol fest und seine Energie wäre
  doppelt gezählt). Der Knopf **Strömung** bleibt daneben der Hauptschalter: aus heißt, dass gar keine
  Teilchen gezeichnet werden. Bei Tempo 0 rechnet die Schleife nichts neu.
  **Die Ecken** waren bis v993 ein blinder Fleck: Dort schieben sich zwei Rinnen ineinander, ihre
  Wasserkästen überlappen sich, und die Tiefensortierung kann nicht entscheiden, welcher vorn liegt –
  wer nur in EINEM von beiden steckte, verschwand, sobald der andere gewann. Gemessen an der
  Reihenschaltung: Der Ball war an **5 von 19** Eckpositionen völlig unsichtbar. Seit v994 liegt alles,
  was im Wasser schwimmt, in **jedem** Kasten, der seine Stelle abdeckt (wasserKaesten, für Marken
  markeMehrfach); Beschriftung und Säule malt nur die zuletzt gemalte, also vorderste Kopie, sonst
  weichen sie einander aus. Dazu laufen die Teilchen jetzt über die ganze Strecke, auf der Wasser steht
  (s.ta … s.tb = die Kastengrenzen), nicht nur zwischen den Knoten – die Ecke blieb sonst leer.
  Gemessen über acht Blickrichtungen: Ball an **1 von 152** Eckpositionen verdeckt (vorher 5 von 19 in
  einer einzigen Richtung), in den Eckbereichen **67 % mehr** sichtbare Teilchenpunkte (52 850 → 88 413)
  und keine leere Ecke mehr.
  Seit v997 stoßen die Teilchen dort **auf Gehrung** aneinander wie zwei Holzleisten: Vorher zeichneten
  in der Ecke beide Rinnen, man sah also beide Strömungsrichtungen übereinander. Jetzt gehört jede
  Stelle dem Arm des Knotens, in dessen Richtung sie vom Knoten aus am weitesten liegt (`ECKEN`,
  `armeAn`, `gehrung`) – bei einer rechtwinkligen Ecke ergibt das genau die Diagonale durch die innere
  und die äußere Ecke. Die Arme kommen aus `LF`, nicht aus den Lauf-Enden: An einer **Verzweigung**
  hat der abzweigende Lauf auf einer Seite gar kein Wasser, und die schlichte Regel „näher an der
  eigenen Achse“ ließe dort einen leeren Keil. Gemessen über alle acht Vorlagen und 14 400 bis 36 000
  Rasterpunkte je Vorlage: **0 Lücken, 0 Doppelungen**, und abseits der Diagonale selbst **0**
  Abweichungen von der Soll-Gehrung (auf der Diagonale ist die Zuordnung ohnehin beliebig).
  In den Ecken laufen dadurch etwa halb so viele Teilchen wie vorher – gewollt, es waren die
  doppelten; gemessen 41 % bzw. 61 % der Pixel, und das Zeichnen wird schneller (p2: 1,92 → 1,14 ms).
  **Nur die Teilchen** bekommen die Gehrung. Bälle, Strompfeile und Messfühler brauchen ihre Kopie in
  jedem Kasten weiter, sonst verschwinden sie dort wieder; nachgemessen: Der Ball ist an genau
  denselben zwei von 60 Positionen verdeckt wie ohne Gehrung (beide Male der Durchgang durch die Pumpe).
  Die **Wasserfläche** selbst bleibt aus überlappenden Rechtecken gebaut. Eine Gehrung wäre dort nicht
  zu sehen: In einer Ecke liegt zwangsläufig ein Knoten, also keine Stufe – nachgemessen sind in allen
  sechs Überlappungen der Standardvorlage beide Wasserstände gleich. Echte Dreiecke hießen, die
  Sortierregel für achsenparallele Quader anzufassen, und genau die trägt die ganze Tiefensortierung.
  Die **Strömung** zeigt weiße Teilchen: die Hälfte schwimmt oben auf, die andere steht quer und in der
  Höhe verteilt im Wasser – so zeigt jede sichtbare Wasserfläche die Strömung, von oben der Spiegel und
  von der Seite die große Wasserwand. Ihre Anzahl richtet sich nach Länge **und** Wassertiefe des Stücks,
  damit auch eine lange, tiefe Rinne nicht leer wirkt.
  Links das **Schaltbild**, rechts dasselbe als **3D-Modell** – die Rinnen liegen genau über dem Schaltbild,
  der Kreis läuft also wie gezeichnet von Pol zu Pol (kein Rückfluss unter dem Bild).
  Die **Pumpe** ist die Batterie, das **Wasser** die Ladung, jeder **Quader** ein Widerstand: Er nimmt die volle
  Höhe der Rinne ein und engt sie nur in der **Breite** ein – je größer *R*, desto schmaler der Spalt.
  Im Fließgleichgewicht staut sich das Wasser davor; der **Höhenunterschied** am Quader ist die abfallende
  **Spannung**, die **Stromstärke** ist überall in der Rinne gleich (gleich viele Teilchen je Zeit – im Spalt
  entsprechend schneller). **Höhenlinien an allen Wänden** machen die Höhen ablesbar: An jeder Stufe der
  Skala läuft eine feine Linie rundum, wie Höhenlinien auf einer Landkarte, die Nulllinie etwas kräftiger.
  Unter der Zeichnung steht, wie viel eine Linie ist (bei 12 V also 2,5 V bzw. 25 cm). Gezeichnet wird nur
  die dem Betrachter **zugewandte** Seite jeder Wand – sonst sähe man durch die Glaswand auch die Linie auf
  ihrer Rückseite, also zwei Striche dicht nebeneinander. Kostet 0,3 ms je Bild.
  Unter ⚙ lassen sich außerdem die **Beschriftung der Pumpe** und die **Beschriftung der Bauteile**
  im Modell abschalten, und die Rinne gibt es auch **sehr schmal**.
  **Schaltbild** und **Modell** sind zwei Schalter: Beide an entspricht dem früheren „beides", der
  letzte eingeschaltete lässt sich nicht ausschalten. Gespeichert wird weiter `plan` / `mod` /
  `beides`, alte Objekte und Links ändern sich also nicht.
  Im **Benutzen-Modus** bleibt die ganze Bedienung da (Vorlagen, Bauteilzeile, Messgeräte);
  nur „Bild → Tafel", „Kopieren" und „Teilen" verschwinden.
  **Strom** (v1003) misst die Stromstärke als Ladung je Zeit. Wie bei „Energie" wird ein Vorrat
  an Bällen festgelegt; nach „Messung starten" laufen sie **von selbst im festen Takt** los –
  von Hand losgeschickt mäße die Uhr das Tempo des Fingers. Über jedem Bauteil läuft eine
  Stoppuhr: Sie startet beim ersten durchgehenden Ball und bleibt beim letzten stehen, danach steht
  dort „6 Bälle · 8,3 s" und darunter „alle 1,7 s = 600 mA". Gerechnet wird mit **(n−1)** Abständen,
  nicht mit n – fünf Bälle in 20 s sind 0,2 A, nicht 0,25 A.
  **Jeder Zweig hat seinen eigenen Takt** (Q : I des Zweiges). Mit einem gemeinsamen Takt und
  gewichteter Verteilung liegen die Bälle eines Zweiges nicht in gleichen Abständen – gemessen:
  bei 600 mA zu 400 mA und zehn Bällen zeigte R₁ 556 mA statt 600 mA und die Pumpe 870 mA statt
  1000 mA. Mit eigenen Takten stimmen alle Uhren exakt. Gebucht wird je **Bauteil und Weg**: Durch
  ein Bauteil, das mehrere Zweige führt (der Reihenteil einer gemischten Schaltung, die Pumpe),
  addieren sich deren Raten – das ist die Knotenregel. Bei offenem Schalter rechnet das Modell mit
  1 MΩ statt unendlich, der Takt wäre 1 666 666,7 s; `sTakt` prüft deshalb dieselbe Grenze wie
  `rGesTxt`. Ändert sich die Schaltung oder läuft die Zeit rückwärts, beginnt die Messung von vorn
  (mit Hinweis) – sonst würden zwei Zustände durcheinander gemessen oder Durchgänge doppelt gezählt.
  Geprüft an allen acht Vorlagen: jede Uhr auf 0,0 % genau, auch in Zeitlupe (0,5×: vierfache
  Laufzeit, identische Werte).
  Neue Vorlage **(R₁ + R₂) ∥ R₃** (20 + 40 parallel zu 30): 20 Ω gesamt, 0,2 A durch den Reihenzweig
  und 0,4 A durch R₃.
  **Fühler und Bügel** der Höhenmessgeräte gehören in die Tiefensortierung: Jede Strecke wird in
  kurze Stücke zerlegt, jedes mit eigenem Kasten – so wird ein Fühler unten von der Rinnenwand
  verdeckt und ragt oben heraus. Vorher lagen sie über dem fertigen Bild und damit auch vor Wänden,
  hinter denen sie stecken. Die Anzeige bleibt obenauf (sie steht über allen Wänden, und im
  Rot-Grün-Bild darf Schrift nicht doppelt erscheinen). Dazu merkt sich der Bildausschnitt **beide
  Enden** des Bügels, nicht nur dessen Mitte – ein breites Messgerät ragte sonst aus dem Bild.
  **Strompfeile** liegen im Wasser ihres Abschnitts und werden mit dessen Kasten einsortiert –
  der Pfeil einer hinteren Rinne verschwindet also hinter dem Wasser der vorderen. Bis v990 wurden
  sie erst nach `malFlaechen` gemalt und lagen in jeder Blickrichtung vorn (seit der ersten
  Fassung). Ein **eigener** Kasten würde nichts nützen: Gegen das Wasser desselben Abschnitts
  trennt ihn keine Achse, die Reihenfolge wäre beliebig, und der Pfeil verschwand im eigenen
  Wasser. Deshalb nimmt `marke(p,mal,k)` jetzt wie `punkt` einen fertigen Kasten entgegen.
  Standardmäßig sind die Pfeile **aus** (Zahnrad).
  **Energie als Säulen** (⚙ „Energie zeigen als“, Standard bleibt das Balkendiagramm): eine Säule
  **über** der Pumpe, eine über jedem Bauteil, eine über jedem Ball – jeweils an deren Ort verankert,
  sie wandern beim Drehen mit. Früher standen sie IM Bauteil, dort war der Füllstand auf dem orangen
  Quader kaum zu sehen. Jede ist ein **Gefäß mit Füllstand** – heller Umriss = Fassungsvermögen,
  farbiger Teil = Inhalt. Das Maß ist seit v994 die **Fläche**: Alle Säulen sind voll gleich hoch
  (`ESAEULE` = `HW`), ihre Breite richtet sich nach dem Fassungsvermögen – Batterie und Bauteile
  fassen den ganzen Vorrat und sind deshalb n-mal so breit wie die eines Balls (`saeuleBreit(faktor)`).
  Vorher war die Höhe das Maß; die Ballsäule war dann nur ein n-tel hoch und bei großem Vorrat kaum
  zu sehen. Gemessen: **54,479 Pixel² je Joule** über alle Säulen und Zeitpunkte, Breiten 6,07 px (Ball)
  zu 30,37 px (Batterie) bei Vorrat 5 – genau 5 : 1. Die Mindestbreite gilt für **einen** Ball, nicht
  für die fertige Säule, sonst löge das Verhältnis bei großem Vorrat. Der Füß-Abstand ist `SFUSS`,
  die Oberkante jedes Bauteils steht in `bl.zo` (Rad: `zc+ra`, Schalter: `HW+0.12`, Leitung: Wasserhöhe).
  Im Säulenmodus bleibt der **Kopf** der Energiebilanz stehen (dort wird der Vorrat eingestellt, und der
  bestimmt jetzt die Breite); nur die Balken darunter verschwinden. Die Säulen liegen im Kasten ihres Bauteils (`bl.k`, beim Bauen gemerkt),
  der Pumpe (`T.pumpe.k`) bzw. des Balls, werden also wie alles andere verdeckt. Der Bildausschnitt
  bekommt einen **festen** Zuschlag für die Ballsäule (ein Ball von n), damit er beim Lauf nicht zoomt.
  **Die Bälle** ebenso: Sie schwimmen im Wasser ihres Abschnitts und liegen in dessen Kasten
  (`o.kw` aus `ballOrt`), die Energiebeschriftung mit ihnen – ist der Ball verdeckt, fehlt auch
  die Zahl. Der Ball, den die Pumpe gerade hebt, gehört in den **Pumpenkasten** (`T.pumpe.k`):
  Dort gibt es kein Wasser, und ein eigener Punktkasten mitten in der Pumpe wäre von ihr durch
  keine Achse zu trennen gewesen – der Ball verschwand. Gemessen über 24 Blickrichtungen: in der
  Rinne überall sichtbar und ohne Sprung, in der Pumpe sichtbar außer in den sechs Richtungen,
  aus denen das ganze Rinnensystem davor liegt (ein sauberer Übergang, kein Flackern).
  **Auswahlzeile:** Ein `<select>` behält nach der Wahl den Fokus, und ein Tipp auf die
  Zeichenfläche nimmt ihn ihm nicht ab. `setzeAuswahl` ließ die Liste deshalb unverändert – sie
  zeigte noch das vorige Bauteil, und wer dieselbe Art noch einmal wählte, löste gar kein `change`
  aus. Beim **Bauteilwechsel** wird die Zeile jetzt immer nachgeführt (und ein offenes Rad
  geschlossen); der Schutz gilt nur noch beim Nachzeichnen desselben Bauteils.
  **Schaltzeichen:** Nur Widerstand und Leitung sind ein Kasten. Der **Schalter** hat zwei
  Anschlusspunkte und den Hebel, das **Wasserrad** einen Kreis mit Speichen, der **Wasserzähler**
  einen Kreis mit A wie ein Amperemeter – ein Kasten darum sähe aus wie ein zweiter Widerstand.
  Im Modell ist die Sperre ein **Schütz: eine Platte ohne Dicke** quer in der Rinne (geschlossen
  steht sie fast ganz am Rand, offen reicht sie durch die ganze Rinne). Das Wasser des Schalters
  ist dafür in zwei Stücke geteilt, die sich an der Platte treffen – läge die Platte mitten in
  einem Wasserkörper, wäre die Reihenfolge der Flächen nicht mehr eindeutig.
  In der Kopfleiste steht alles **dicht beieinander** (kein Dehnabstand mehr vor „Kopieren").
  Dem Umschalter „Bearbeiten / Benutzen" weicht nur die **erste** Zeile aus: Vor den Knopf, der
  sonst unter der Pille läge, setzt `leisteUmbrechen()` einen Zeilenumbruch. Ein Innenabstand an
  der ganzen Leiste (so war es in v987) hätte auch jede weitere Zeile verkürzt – dann brachen
  Zahnrad und „?" um, obwohl rechts noch Platz war. Im Benutzen-Modus und in der geteilten Fassung
  braucht es gar keinen Umbruch, die Leiste bleibt einzeilig.
  Eine Auswahlliste wird nie beschrieben, solange sie bedient wird (`setzeAuswahl`): Auf dem iPad
  schiebt sich die Liste als Rad ins Bild, das ändert die Fenstergröße, der `ResizeObserver` löst
  ein Neuzeichnen aus – und setzte die offene Liste auf ihren alten Wert zurück. Deshalb ließ sich
  ein Bauteil oft erst beim zweiten Versuch auf *Wasserrad* stellen (gemessen gegen v986: dort
  springt die offene Liste von „rad" zurück auf „q", jetzt bleibt sie stehen).
  Unter ⚙ lassen sich die Linien abschalten; die frühere **Skala am linken Rand** steht dort weiter zur
  Verfügung, ist aber nicht mehr voreingestellt. Ein Objekt aus einer Fassung bis v984 bekommt beim Laden
  die Linien und legt die Skala ab – sonst stünde beides nebeneinander.
  - **Vorlagen:** Grundstromkreis, Reihenschaltung mit zwei und mit drei Widerständen, Parallelschaltung mit
    zwei und mit drei Widerständen sowie beide Mischformen aus drei Widerständen
    (R₁ in Reihe zu R₂∥R₃ und R₁∥R₂ in Reihe zu R₃) sowie **Energietransport**
    (Pumpe – weiter Weg – Wasserrad: ein 60-Ω-Wasserrad an 12 V, also 200 mA und 2,4 W). Hier ist
    die **Strecke** lang, nicht der Widerstand: Die beiden langen Kanäle zwischen Pumpe und Rad zeigen,
    dass der Verbraucher weit von der Quelle entfernt steht und die Energie dorthin gebracht wird.
    Auf den Leitungswiderstand geht die Vorlage bewusst nicht ein – wer ihn zeigen will, setzt mit
    **+ Reihe** ein Bauteil „Leitung“ davor.
  - **Energietransport** (Knopf in der Leiste, unabhängig von der Vorlage gleichen Namens): Die Batterie
    bekommt einen **abgezählten Vorrat** an Bällen (−/+, Standard 10), und **über den beiden Ansichten**
    (seit v998; vorher darunter, zwischen Ansichten und Wertetabelle) erscheint eine **Energiebilanz**
    mit einem Balken je Posten – Batterie, unterwegs in den Bällen, und einer je Bauteil. Jeder Ball nimmt beim
    Heben Q·U₀ aus dem Vorrat und gibt es Stufe für Stufe an die Bauteile ab; **die Summe bleibt in jedem
    Augenblick gleich** und steht über den Balken. Geprüft gegen Handrechnung: Reihe 20/40 Ω an 12 V mit zehn
    Bällen zu 1 C → 40 J und 80 J, Summe 120 J; Parallel 20/30 Ω → 72 J und 48 J; p3 und beide Mischformen
    → 72/48/24 J – jeweils genau die Leistungsanteile.
    Dazu nimmt mit eingeschalteter Bilanz jeder Ball den Zweig nach dessen **Stromstärke** (gewichtet und
    gleichmäßig gemischt), ohne Bilanz weiter streng reihum. Spannung, Ladung, Vorrat oder Schaltung zu
    ändern beginnt die Bilanz von vorn; die Bälle, die unterwegs sind, verschwinden dabei.
  - **Der Lauf eines Balls** geht jetzt immer: Pumpe hebt ihn (in der Pumpe, nicht mehr davor in der Luft)
    – Runde – am Minuspol gleitet er in die Pumpe und verschwindet dort.
  - **Wo es bergab geht**, ist das Wasser am Bauteil etwas dunkler gezeichnet – von oben sieht man den
    Höhenunterschied nicht, die Farbe zeigt die Stufe trotzdem.
  - **Eine Bodenplatte** unter dem ganzen Modell statt einer je Rinne: Früher zeichnete jede Rinne ihre eigene
    Platte, an den Ecken sah das aus, als lägen sie nicht in derselben Ebene.
  - **Senkrechte Wasserflächen** werden gegen die Grundrisse der übrigen Rinnen **beschnitten**
    (`wasserTeile`): An jeder Ecke schieben sich zwei Rinnen ineinander, damit kein Loch bleibt – die
    Seitenfläche der einen lief dabei durch das Wasser der anderen und stand dort als dunkelblaue Wand
    vor der Strömung. Gezählt über alle acht Vorlagen: vorher **10 bis 40** solcher Flächen je Vorlage,
    jetzt **0**. (Ein erster Versuch hatte nur die Stirnflächen abgeschaltet; die Seitenflächen, die nur
    mit einem Stück in die Ecke ragen, blieben stehen.)
  - **Abgewandte Wasserflächen werden gar nicht erst gemalt** (`zumBetrachter`): An der Ecke überlappen
    sich die beiden Rinnenkästen, und die Tiefensortierung kann dort nicht entscheiden, welcher vorn
    liegt – dann stand die vom Betrachter **abgewandte** Seitenwand des einen Laufs vor dem Wasser des
    anderen. Eine abgewandte Wand ist aber nie zu sehen (sie steckt hinter dem eigenen Wasser), also
    entfällt sie. Gemessen über alle acht Vorlagen und 18 Blickrichtungen: vorher **6** solcher Flächen
    (2221 Bildpunkte), jetzt **0**. Es fehlt dabei nichts: Von den Bildpunkten, die sich dadurch ändern,
    ist **keiner** grau oder weiß geworden – überall steht weiter Wasser, nur in dem Ton, den die Glaswand
    davor ergibt.
  - **Die Wertetabelle** unter der Zeichnung lässt sich mit ihrer Kopfzeile auf- und zuklappen.
  - **Breite der Rinne** und **Weg zum Verbraucher** stehen unter ⚙: schmal bis sehr breit (0,70 bis 1,45
    Rinnenbreiten; Spalt am Quader, Wände und Ecken folgen von selbst) und kurz bis sehr weit. Der Weg
    kommt aus der Vorlage und springt beim Wechsel auf eine andere wieder auf „normal“ zurück.
  - **Selbst bauen:** Widerstand antippen – im **Schaltbild** oder direkt am **Quader im 3D-Modell** – und mit
    **Regler oder Zahlenfeld** (Komma erlaubt) den Wert ändern; **+ Reihe** und **+ parallel** setzen einen
    weiteren Widerstand dahinter bzw. daneben, **✕** nimmt ihn weg (der letzte bleibt stehen – sonst Kurzschluss).
    **U₀** stellt die Pumpe von 1 V bis 24 V.
  - **Ansicht:** Schaltbild, Modell oder beides nebeneinander; Ziehen dreht das Modell, zwei Finger zoomen und
    verschieben. **Werte** verdeckt alle gerechneten Spannungen und Stromstärken (auch in der Tabelle darunter),
    damit die Klasse erst selbst rechnet. Steht die Ansicht auf **Schaltbild** und die Tafel auf **Benutzen**,
    wechselt das Werkzeug von selbst zum **Modell**.
    Im ⚙ lassen sich **Niveaulinien** (gestrichelt), **Höhenpfeile** (die Spannung), Skala, Strompfeile
    und Tabelle einzeln abschalten. Pumpenschild, Höhenpfeile und Niveaulinien liegen **im** Modell und
    werden deshalb nach Tiefe einsortiert: Dreht man die Ansicht so, dass die Pumpe hinten steht,
    verschwindet ihr Schild hinter der vorderen Rinne, und die Pfeile scheinen nur noch blass durchs Glas.
    (Gemessen am Pfeilblau: von vorn 272 Bildpunkte, von hinten 0.) Nur im **Rot-Grün**-Bild bleiben sie
    oben drauf – dort ginge ihr weißer Rand verloren, und lesbar sein geht vor räumlich richtig.
  - **Fünf Bauteile:** **Widerstand** (Quader mit Spalt), **Wasserrad** als Verbraucher (sitzt an der Stufe,
    dreht sich mit dem Strom und zeigt seine **Leistung**), **Leitung** (lang und weit, kleiner Abfall über
    die ganze Strecke), **Wasserzähler** als Amperemeter (**in** der Rinne, eigene Namen A₁, A₂ …) und
    **Schalter** (Sperre quer durch die Rinne). Ein offener Schalter staut das ganze Wasser vor sich,
    die Strömung steht still, und statt eines Phantasiewerts steht in der Tabelle **Stromkreis offen**.
    Rad und Zähler stehen **in** der Rinne: Die Wände laufen durch und das Wasser steht davor und dahinter.
    Vor dem Rad liegt das Oberwasser bis zur Fallkante, dort stürzt es auf die Schaufeln, darunter läuft
    das Unterwasser weiter. Beide drehen **mit** der Strömung: Die untere Schaufel läuft in Fließrichtung,
    wie bei einem unterschlächtigen Rad.
  - **Höhenmessgeräte** (Knopf **↕ V**): öffnet eine Liste, in der man zwei Stellen wählt – *von* und *bis* –
    und ein Gerät anlegt. Es taucht an beiden Stellen einen Fühler auf den Wasserspiegel und zeigt den
    Höhenunterschied; im Schaltbild erscheint es als **Voltmeter parallel** (V₁, V₂ …).
    Wählbar sind **Pluspol**, **Minuspol** und jede Stelle **vor** oder **nach** einem Bauteil – ein Gerät darf
    also über einem Bauteil liegen, über mehreren oder zwischen zwei Stellen der Leitung
    (Beispiel Reihenschaltung 20/30/10 Ω an 12 V: über R₁ 4 V, über R₁+R₂ 10 V, von „nach R₁“ bis
    „nach R₃“ 8 V, Pol zu Pol 12 V). Höchstens vier gleichzeitig, jedes auf einer eigenen Stufe über
    der Schaltung.
    **Oder zwei Stellen im Schaltbild antippen** (Knopf unter der Liste): Die Fühler dürfen dann
    **überall** auf der Leitung stehen, nicht nur an den Anschlüssen. Ein Tipp nahe an einem Anschluss
    rastet dort ein, sonst rückt er auf das nächste Leitungsstück. Gespeichert wird die Stelle und der
    **Knoten**, nicht die gemessene Höhe – ändert sich ein Widerstand, geht die Anzeige mit (geprüft:
    über R₁ 4 V bei 20 Ω, 7,2 V bei 60 Ω). Liegen die beiden Stellen nicht auf derselben Höhe, hängt
    der Bügel im Schaltbild über dem **ganzen** Bild, sonst liefe ein Fühler mitten durch die Bauteile;
    im Modell steht das Gerät dann schräg über den Rinnen. Wird ein Bauteil gelöscht oder eine andere Vorlage gewählt, verschwinden die Geräte,
    die daran hingen. Sie nehmen kein Wasser weg, verändern die Schaltung also nicht.
  - **Ball** (Knopf **+ Ball**): jeder Druck schickt eine neue abgezählte Portion Wasser los – also eine
    **Ladung Q** –, die einmal im Kreis schwimmt und dann am Minuspol verschwindet. Mehrere zugleich
    zeigen den Strom als Folge von Ladungen; beschriftet wird nur der vorderste, sonst lägen die Zahlen
    übereinander. Der Schalter **E** in der Werteleiste blendet die Energie **E = Q · φ** ein und aus.
    **An einer Verzweigung nimmt jeder Ball einen anderen Zweig**, reihum: Das Werkzeug zählt alle Wege vom
    Plus- zum Minuspol auf (Reihenschaltung 1, Parallelschaltung mit zwei Zweigen 2, mit drei Zweigen 3,
    gemischt 2), und der n-te Ball nimmt den n-ten Weg. An jeder Gabelung einzeln reihum zu entscheiden
    wäre falsch – bei einer Kette aus zwei Zweier-Gabelungen bekäme der letzte Zweig dann nie einen Ball.
    Ehrlich dazu: Die Bälle zeigen, **dass** sich die Ladungen aufteilen, nicht in welchem Verhältnis –
    das steht an den Stromstärken (600 mA zu 200 mA heißt dreimal so viele Ladungen, die Bälle wechseln
    sich trotzdem gleichmäßig ab). An jeder Stufe verliert sie genau den dort umgesetzten Anteil,
    die Pumpe hebt sie wieder hinauf; damit wird die Spannung als **Energie je Ladung** sichtbar.
    Die Ladung ist unter ⚙ wählbar (0,5 C / 1 C / 2 C) – verdoppelt man sie, verdoppeln sich alle
    Energieangaben, die Höhen bleiben gleich. Eine Runde dauert immer etwa 16 Sekunden: Die Strömung wird
    so getaktet, dass die Verhältnisse stimmen (im engen Spalt schneller, im tiefen Wasser langsamer),
    der Ball aber in überschaubarer Zeit herumkommt.
  - **Größen im Modell** (unter ⚙): wahlweise **elektrisch** (V, A, Ω) oder **mechanisch** – dieselben
    Werte als Größen des Wasserkreislaufs: Höhenunterschied in **cm**, Durchfluss in **l/s**,
    Strömungswiderstand in **cm·s/l**, der Ball als Wassermenge in **l**, die Pumpe mit ihrer **Förderhöhe**,
    die Skala als **Höhe in cm**. Dahinter steht ein fester Modellmaßstab – **1 V ≙ 10 cm**, **1 A ≙ 1 l/s**,
    **1 C ≙ 1 l** (mit ρ = 1 kg/l und g = 10 m/s²) –, der so gewählt ist, dass **Leistung und Energie in
    beiden Lesarten dieselbe Zahl** ergeben: 100 cm Gefälle bei 0,25 l/s sind 2,5 W, genau wie 10 V bei 250 mA;
    1 l Wasser 120 cm gehoben sind 12 J, genau wie 1 C bei 12 V. **Schaltbild und Tabelle bleiben elektrisch** –
    in der Ansicht **beides** steht die Zuordnung damit nebeneinander.
  - **Rot-Grün:** das Modell räumlich für eine Brille mit **rotem Glas links** – gleicher Augenabstand und
    gleiche Farben wie beim 3D-Koordinatensystem, bei den Vektoren und bei Figuren & Körper, so dass
    dieselbe Brille passt. Weil das Rinnensystem flach, aber weit ausgedehnt ist, wird der Augenabstand
    auf einen Anteil der Bildbreite begrenzt, sonst entstünde ein Doppelbild.
  - **Grenze:** Es werden nur Schaltungen aus Reihen und Parallelzweigen gerechnet – eine Brückenschaltung
    (Wheatstone) lässt sich damit nicht bauen. Dafür ist der **Stromkreis** da.
- **Elektrische Hausinstallation** (`hausinstallation.html`, Physik 8): ein aufgeschnittenes Haus
  vom **Ortsnetz-Trafo** über Hausanschluss, Zähler und Sicherungskasten bis zur
  **Mehrfachsteckdose** – mit echten Aderfarben (braun L, blau N, grün-gelb PE) und sichtbaren
  Strompfaden. Acht **Szenarien** (Normalbetrieb, Überlastung, Kurzschluss, Körperschluss, ohne
  Schutzleiter, Föhn in der Badewanne, Grenzen des FI, freies Experimentieren) mit Aufgabentext;
  Geräte lassen sich einstecken, Fehler auslösen und **Schmelzsicherung, FI-Schalter und
  Schutzleiter einzeln abschalten**. Der Ablauf läuft in Zeitlupe bzw. Zeitraffer, daneben stehen
  die Messwerte (I in L und N, Differenzstrom, Körperstrom).
  Erreichbar über den Knopf **Hausinstallation** in der Bauteilleiste des **Stromkreises** – von
  dort kommt es als eigenes Objekt auf die Tafel. Es hat einen eigenen **Teilen-Knopf** (⇪ oben
  neben **!** und **?**): Der QR-Code gibt **den eingestellten Aufbau** weiter – Szenario,
  eingesteckte Geräte, Schutzeinrichtungen und die Person; der Ablauf startet auf dem
  Schülergerät neu. Derselbe Aufbau wird auch **mit dem Projekt gespeichert**.
  **Vier Kästen sind aufklappbar** und stehen **anfangs zu**: *Geräte einstecken*, der Kasten zum
  gewählten **Gerät**, der zur **Person** und *Schutzeinrichtungen*. Ein Tipp auf die Überschrift
  klappt auf und wieder zu (▸ / ▾); so passen Plan und Aufgabe zusammen auf einen Bildschirm und
  man holt sich nur hervor, was gerade gebraucht wird. Der **Ein/Aus-Schalter** des Geräts bleibt
  auch im zugeklappten Kasten in der Kopfzeile erreichbar, und die Überschrift nennt weiterhin das
  gewählte Gerät. Die Knöpfe neben der Überschrift klappen nichts um – **Überschrift und Hilfe
  sind getrennt**: Die Überschrift klappt nur auf und zu und schließt dabei einen offenen
  Hilfetext mit, und das **?** zeigt die Hilfe immer, indem es den Kasten gleich mit aufklappt
  (sonst tippte man darauf und sähe nichts).
  **Der Plan lässt sich zoomen:** mit **zwei Fingern** spreizen und schieben (am Rechner mit dem
  Mausrad), bis zu achtfach. Ein Finger bleibt fürs **Antippen** von Steckplätzen, FI-Schalter und
  Sicherung frei. Der Knopf **Ansicht** unten rechts in der Grafik holt den ganzen Plan zurück –
  er erscheint nur, solange ein Ausschnitt gewählt ist.
  **Die drei Leitungen lassen sich einzeln ausblenden:** Die Knöpfe **L**, **N** und **PE** stehen
  unten rechts im Plan links neben *Ansicht*, jeder mit dem Farbfleck seiner Ader. Ein Tipp nimmt
  die Ader samt ihrem gelben Strompfad aus dem Bild (der Knopf steht dann durchgestrichen da), ein
  zweiter holt sie zurück – so verfolgt man einen Leiter allein durch das ganze Haus, etwa den
  Schutzleiter von der Steckdose bis zum Fundamenterder. Die Rechnung ändert sich dabei **nicht**:
  Ströme, Sicherung und FI verhalten sich genau wie vorher, nur die Darstellung ist aufgeräumt.
  Auf der PEN-Strecke vom Trafo zum Hausanschluss bleibt der Neutralleiter stehen, wenn das PE
  ausgeblendet ist. Welche Leitungen zu sehen sind, geht **mit dem Projekt und mit dem QR-Code**
  mit.
- **Ableitungen** (Mathe & Physik): die Lernumgebung „Zusammenhänge von F · f · f′ · f″" als Werkzeug.
  Beim Einfügen fragt die Tafel „eigene Seite oder bewegliches Objekt" (im Kontextmenü auch später
  „Als eigene Seite anzeigen"). Bedienen über „Objekt bedienen": Ausgangsfunktion (F, f, f′, f″),
  Funktionstyp mit Parametern, eigener Term (`ln(x)`, `log(x)`, `-x^2`, `2sin(3x)`, `sin(x)cos(x)`,
  `(x+1)(x-1)` und Dezimalkomma werden verstanden), Freihand-Zeichnen, Graphen ein-/ausblenden mit C-Reglern,
  Analyse-Knöpfe VZ/M/K, Tangente, Fläche/Integral, Intervalle, Symbolleiste, Ableitungsrelation,
  Krümmungs-Smileys, Linienstil, Anleitung (?). Der eingestellte Zustand (Funktion, Parameter, sichtbare
  Graphen, Analyse-Knöpfe, Zoom, Farben, Freihand-Kurve) wird **mit dem Tafel-Projekt gespeichert**
  – und lässt sich mit dem **⤴-Knopf** oben in der Seitenleiste (nur das Sinnbild, neben dem
  Anleitungs-„?") als **QR-Code teilen**: Wer ihn scannt, sieht genau dieselbe Einstellung.
- **Formel umstellen** (im **Gleichungslöser** der fünfte Reiter): Formel eintippen (`F = m · a`) oder aus der **Formelsammlung**
  wählen – Mechanik, Elektrizität, Wärme, Geometrie und Mathematik, jeweils mit Einheiten. Dann die
  **gesuchte Größe antippen**; das Werkzeug stellt **Schritt für Schritt** um und schreibt an jede Zeile
  die Rechenregel: „| : m", „| − b", „| √ (x > 0)", „| Seiten tauschen".
  - Brüche, Wurzeln und Potenzen werden wie im Heft gesetzt; Indizes schreibt man als `v_0`,
    Kreiszahl als `pi`, Wurzel als `sqrt( )`.
  - **Werte einsetzen:** Für jede bekannte Größe gibt es ein Feld (mit Einheit) – das Ergebnis wird
    sofort ausgerechnet.
  - **Grenzen ehrlich benannt:** Kommt die gesuchte Größe **mehrfach** vor (z. B. `t` in
    `s = v₀ · t + ½ · a · t²`), sagt das Werkzeug, dass reines Umstellen nicht reicht – trägt man die
    anderen Werte ein, wird die Gleichung trotzdem **numerisch** gelöst und **alle Lösungen** werden
    genannt (im Sachzusammenhang ist meist die positive gemeint).
  - Dazu **A−/A+**, **🖼 Rechenweg → Tafel**, **📋 Kopieren** und **Drucken**; Formel, Zielgröße und
    eingetragene Werte werden **mit dem Tafel-Projekt gespeichert**.
- **Diagramm** (Mathe & Physik): Daten in eine **Tabelle** eintragen – daraus entsteht daneben sofort das
  **Diagramm**. Die erste Spalte enthält die **Rubriken**, jede weitere Spalte ist eine **Datenreihe**
  (Farbe je Reihe im Tabellenkopf wählbar); **+ Zeile** und **+ Datenreihe** erweitern die Tabelle,
  **✕** löscht Zeilen bzw. Reihen, die **Kopfzeile** lässt sich ausblenden.
  - **Diagrammarten:** Säulen, Balken, Linien, Fläche, Kreis und Ring; bei mehreren Datenreihen
    wahlweise **nebeneinander oder gestapelt** (Säulen, Balken, Fläche).
  - **Bedienung kompakt:** In der **ersten Zeile** stehen links **Neu**, **Speichern**, **Laden**
    und **Ehrlich**, in der Mitte die **Diagrammarten** und rechts die Knopfgruppe **Schrift A−/A+**,
    **🖼 Tafel**, **📋 Kopieren**, **🖨 Drucken** und **⇧ Teilen**. In der **zweiten Zeile** stehen
    **Titel**, **Werte**, **Legende**, **Gitter**, **gestapelt** und **⚙ Achsen** –
    sie passt damit ohne Scrollen auf den iPad-Bildschirm. Alles Weitere öffnet **⚙ Achsen** in einem
    eigenen Fenster („Achsen & Darstellung", oben links angedockt, sodass das Diagramm sichtbar
    bleibt) mit den Gruppen **Achsenbeschriftung**, **Rubrikenachse (x)**, **Werteachse (y)** und
    **Darstellung**; darin liegt auch **Ehrlich darstellen**. Ist eine verzerrende Einstellung aktiv,
    ist der Knopf blau und zeigt ihre **Anzahl** – z. B. „⚙ Achsen (2)".
  - **Tabelle scrollbar:** Bei vielen Zeilen scrollt nur der Tabellenbereich; die **Kopfzeile bleibt
    oben stehen** und die Knöpfe **+ Zeile / + Datenreihe / Kopfzeile** bleiben immer sichtbar.
    **+ Zeile** scrollt automatisch ans Ende.
  - **Achsen:** Für x- und y-Achse lässt sich je eine **Beschriftung** eintragen (z. B. „Zeit t in s"),
    sie steht unter bzw. gedreht neben der Achse. Die **Rubriken** sind wahlweise **Namen**
    (gleichmäßig verteilt) oder **Zahlen** – dann trägt die x-Achse eine echte Skala und die Punkte
    liegen an ihrer Zahlenposition (gut sichtbarer Unterschied z. B. bei den Messzeiten 0, 1, 2, 5, 10 s).
    Bei Zahlen kann der **x-Ausschnitt** automatisch oder **von–bis** gewählt werden.
  - **Verzerrende Wirkungen zeigen** – der eigentliche Unterrichtszweck: Die **y-Achse** läuft
    automatisch oder **von–bis** (unterdrückter Nullpunkt), die Skala ist **linear oder logarithmisch**,
    die **Rubriken** lassen sich **eng zusammenschieben**, das Diagramm in der **Höhe stauchen**, und
    der Wert wirkt wahlweise als **Länge** oder als **Fläche** (dann wächst auch die Breite der Säule
    mit √Wert; beim Kreisdiagramm wird der **Radius** statt der Fläche zum Wert gesetzt). Sobald eine
    solche Einstellung aktiv ist, steht rechts oben im Diagramm eine **Warnzeile** („⚠ Nullpunkt
    unterdrückt · Rubriken eng …"); **Ehrlich** nimmt alle Verzerrungen auf einmal zurück.
  - Dazu Titel, **Werte**, **Legende** und **Gitter** ein-/ausblendbar, **A−/A+** für die Schrift,
    **🖼 Bild → Tafel** und **📋 Kopieren** sowie **Drucken**, **Speichern/Laden** als `.json`.
    Der **Umschalter Benutzen/Bearbeiten** blendet die Tabelle aus, dazu **Neu/Speichern/Laden**
    und die rechte Knopfgruppe (**A−/A+**, **🖼 Tafel**, **📋 Kopieren**, **🖨 Drucken**) – nur
    **⇧ Teilen** bleibt. Zum Vorführen stehen damit **Ehrlich**, die **Diagrammarten** und die
    ganze zweite Zeile zur Verfügung. Tabelle, Diagrammart und alle Einstellungen werden
    **mit dem Tafel-Projekt gespeichert**.
- **Term-Umformer** (Mathe & Physik): Lernwerkzeug zum **Aufstellen und Umformen von Termen**
  (Mathematik 7). Term eintippen – der Umformer zerlegt ihn in **Summanden und Faktoren**, die sich
  **selbst umsortieren und zusammenfassen** lassen (Drag & Drop); dazu **Tipp**, **nächsten Schritt
  ausführen**, **alles vorführen** (mit Tempo), **Gleichartiges färben**, Textmarker und ein
  mitwachsender **Rechenweg**.
  - **Die Malpunkte sind Knöpfe.** Jeder Punkt, an dem etwas geht, **leuchtet** – und liegt dabei
    immer **vor** seinen Nachbarn, auch vor einer Klammer gleich rechts daneben. Ein **gelber** Punkt
    fasst zusammen (2 · 3 = 6, x · x = x²), ein **blauer** vereinfacht **dieses eine Produkt** genau
    so, wie es der Knopf „Produkte vereinfachen" für den ganzen Term tut: Zahl nach vorne, Variablen
    alphabetisch, Malpunkt weg – **x · 2 → 2x**, **b · a → ab**, **a · 3 → 3a**. Ein **grüner** Punkt
    an einer Klammer **multipliziert aus** – dabei fliegt der Faktor sichtbar auf **jeden** Summanden
    der Klammer, und im Rechenweg steht die Rechnung einzeln da (x · 1 + x · x + x · y). Das geht
    **von beiden Seiten**: Der Punkt **vor** der Klammer verteilt den Faktor links davon
    (2 · x · (1 + x + y) → erst nur das **x**, die 2 bleibt vor der Klammer stehen), der Punkt
    **hinter** der Klammer den Faktor rechts davon ((1 + x + y) · x → **1 · x + x · x + y · x**).
    Man muss den Faktor also nicht mehr erst nach vorne schieben.
  - **Ausklammern durch Antippen:** Man tippt in einem Summanden den Teil an, den man ausklammern
    möchte. Steckt er in **jedem** Summanden, wandert er animiert vor die Klammer – bei
    2x + x² − xy also **x** → **x · (2 + x − y)**; tippt man die **2** in 4x + 6y an, kommt
    **2 · (2x + 3y)**. Passt es nicht (etwa das **y** in 2x + x² − xy), wackelt der Teil kurz und
    das Werkzeug sagt, woran es liegt.
  - Die frühere **Probe durch Einsetzen von Zahlen** entfällt; am Ende steht nur noch das Ergebnis. Der lässt sich als Text kopieren, drucken oder als **Bild auf die Tafel
  legen** bzw. **als Bild kopieren**. In der Eingabekarte steht zuerst das **Eingabefeld mit den
  Eingabetasten**, darunter **Ziel** (*Vereinfachen* / *danach ausklammern*) und **Schrittweite** –
  beide einzeilig neben ihrer Beschriftung – und erst danach der Knopf **Umformen ▸**.
  **Beispiele**, **Zuletzt** und **Hinweise zur Eingabe** sind
  **aufklappbar** und stehen nebeneinander in der Eingabekarte, damit die Seite kurz bleibt (die
  Eingabehilfen waren früher eine eigene Karte am Seitenende). In der Kopfzeile stehen neben dem Titel
  **A−/A+** für die Schriftgröße und der Umschalter **hell/dunkel**; **standardmäßig ist es hell**
  (die eigene Wahl wird gemerkt). Der Inhalt nutzt die Fensterbreite bis 1400 px mit **schmalen
  Seitenrändern**. Beim Einfügen fragt die Tafel „eigene Seite oder bewegliches Objekt"
  (im Kontextmenü auch später „Als eigene Seite anzeigen"). **Term, Ziel, Schrittweite, Tempo,
  Einfärbung, Schriftgröße und Hell/Dunkel werden mit dem Tafel-Projekt gespeichert** – beim nächsten
  Öffnen steht der Term wieder da.
- **Figuren & Körper** (Mathe & Physik): Geometrie-Werkzeug für **Flächen, Umfänge und Volumen**
  (Mathematik 9/10). Die Überschrift heißt schlicht **„Figuren und Körper"**; die Zeile **Darstellung**
  (hell/dunkel und **⚙ Linien, Schrift & Buttons**) steht **rechts daneben in der Kopfzeile**, die
  Regler klappen erst auf Tippen auf. **Standardmäßig ist die Darstellung hell** (die eigene Wahl
  wird gemerkt).
  Ausgewählt wird über **zwei Knöpfe – „▭ Figur wählen" und „⬛ Körper wählen"**: Der angetippte Knopf
  öffnet darunter ein **Auswahlmenü** mit allen Figuren bzw. Körpern (Dreiecke, Vierecke, n-Eck,
  Kreis mit Sehne, Prismen, Pyramiden, Pyramidenstumpf, Tetraeder, Zylinder, Kegel, Kegelstumpf,
  Kugel, Rotationskörper-Baukasten); nach der Wahl schließt es sich wieder, daneben steht
  **„gewählt: …"**, und der Knopf der aktiven Gruppe bleibt hervorgehoben. Dann
  **gegebene Größen eintragen** und die gesuchten mit **?** markieren; dazu **Hilfslinien** und
  **rechtwinklige Stützdreiecke** mit **Satz des Pythagoras** sowie **sin, cos, tan** farbig hervorgehoben.
  Skizze mit Zoom, Linienstärke, Schrift- und Buttongröße einstellbar. **Skizze** und **Rechenweg**
  lassen sich einzeln **als Bild auf die Tafel legen** oder **in die Zwischenablage kopieren**.
  - **Rot-Grün-3D** (nur bei den Körpern, Knopf rechts neben den Ansichten): Der Körper wird
    **zweimal gezeichnet**, nach der Tiefe seitlich versetzt – das linke Bild cyan, das rechte rot.
    Mit einer **Rot-Grün-Brille (rotes Glas links)** steht er wirklich im Raum; ohne Brille sieht
    man die beiden farbigen Umrisse. Dasselbe geht im **Rotationskörper-Baukasten**. Gedacht ist es
    für den Beamer: Die Klasse sieht am Schrägbild sonst nur Striche, mit Brille sieht sie, was
    vorne und was hinten liegt. Die Darstellung ist dabei **immer hell**, auch wenn sonst dunkel
    eingestellt ist – die beiden Bilder werden übereinander multipliziert, und das braucht einen
    hellen Grund. Drehen, Zoomen, Beschriftungen und das **Bild für die Tafel** gehen wie gewohnt,
    der Modus reist auch über den **Teilen-Link** mit (die Klasse braucht dann Brillen).
    Dieselbe Technik steckt im **3D-Koordinatensystem** und bei den **Vektoren**.
  **Figur, Einheit, eingetragene Größen, gesuchte Werte, Hilfslinien, Stützdreiecke, Blickwinkel,
  Rot-Grün-3D und Darstellung werden mit dem Tafel-Projekt gespeichert.**
- **Rechnen mit Vektoren** (Mathe 12, Physik 8–10): eigene Seite `vektoren.html`, Knopf **↗ Vektoren**
  in der Mathe-/Physik-Gruppe. Drei Reiter, oben die gewohnten Knöpfe **? · Teilen (QR) · 🖼 Tafel ·
  📋 Kopieren · A−/A+**. Ins Bild kommt immer nur der offene Reiter ohne Bedienzeilen.
  - **Reiter „Mathematik": zwei Zeichenflächen nebeneinander** (hochkant untereinander), beide mit
    Gitter, Achsen und Zahlen, beide einzeln zoom- und verschiebbar (Mausrad, zwei Finger;
    Doppeltipp stellt zurück, **1:1** stellt beide passend ein).
    - **Links „Vektoren festlegen":** Auf die freie Fläche **ziehen** legt einen Vektor an – Aufsetzen
      ist der Anfangspunkt, Abheben die Spitze. **Anfangs- und Endpunkt lassen sich ziehen**, am
      Schaft ziehen verschiebt den ganzen Pfeil. **Fangen** rastet auf ganzen Zahlen ein,
      **Koordinaten** schreibt die Spalte an die Spitze. Bis zu acht Vektoren **a** … **h**, jeder in
      eigener Farbe.
    - **Rechts „Rechnen":** Ein **kurzer Tipp** auf einen Pfeil links legt eine Kopie nach rechts; sie
      liegt dort zunächst **frei herum**. Kopien lassen sich **nur parallel verschieben** – Richtung
      und Länge bleiben. **Gerechnet wird erst durch das Aneinanderlegen:** Kommt ein Fuß oder eine
      Spitze nahe an den Fuß oder die Spitze eines anderen Pfeils, **rastet der Pfeil dort ein**,
      und erst dann erscheinen Ergebnispfeil und Rechnung – vorher steht in der Infozeile, was zu
      tun ist. Neben der Rechnung in Koordinaten steht jeweils die Länge des Ergebnisses.
    - **Welche Figur man legt, entscheidet, was gerechnet wird** – die drei Standardbilder des
      Unterrichts entstehen so von Hand statt per Knopfdruck:
      - **Fuß an Spitze** – eine Kette: Der Ergebnispfeil läuft vom Fuß des ersten zur Spitze des
        letzten Pfeils, gerechnet wird die **Summe** a + b. (Wer es eilig hat, hängt mit
        **aneinanderhängen** alle Pfeile auf einmal zusammen.)
      - **Fuß an Fuß** – der Ergebnispfeil verbindet die beiden **Spitzen**: der **Differenzvektor**
        b − a. Das ist der Pfeil von der Spitze des einen zur Spitze des anderen, bei Ortsvektoren
        also der Vektor von einem Punkt zum anderen.
      - **Spitze an Spitze** – der Ergebnispfeil verbindet die beiden **Füße**: die **Differenz**
        a − b.
      Ein **Tipp auf den Ergebnispfeil** dreht eine Differenz um (aus b − a wird a − b); die beiden
      Pfeile tauschen dazu ihren Platz in der Rechnung.
    - **Am Ergebnispfeil ziehen verschiebt die ganze Rechnung.** Er ist damit der Griff der Figur:
      Alle Pfeile, aus denen er entsteht, wandern gemeinsam mit, die Figur selbst bleibt unverändert –
      so lässt sich eine fertige Rechnung an eine freie Stelle rücken oder an einen bestimmten Punkt
      des Koordinatensystems legen (bei **Fangen** auf ganze Zahlen). Pfeile, die lose daneben liegen,
      bleiben liegen. **Fuß und Spitze** des Ergebnispfeils rasten dabei an Pfeilen ein, die **noch
      nicht** zur Rechnung gehören – so hängt man eine fertige Summe in einem Zug an einen weiteren
      Pfeil an (aus a + b wird a + b + c). Gegriffen wird, **was näher liegt**: In einem flachen
      Dreieck verläuft der Ergebnispfeil dicht an einem Teilpfeil – hätten die Teilpfeile immer
      Vorrang, bekäme man ihn dort nie zu fassen. Ein **kurzer Tipp** verschiebt nichts, er dreht
      weiterhin nur die Differenz um.
    - **Beliebig viele Rechnungen nebeneinander.** Ausgewertet wird nicht nur eine Figur: **Jede
      Rechnung, die dasteht, bekommt ihren eigenen Ergebnispfeil** mit eigener Aufschrift. So lassen
      sich zwei oder drei Aufgaben nebeneinander legen und vergleichen – etwa a + b und a − b, oder
      dieselbe Summe einmal als Kette und einmal als Parallelogramm. Jeder Pfeil gehört zu
      **höchstens einer** Rechnung (zuerst werden die Ketten gebildet, aus dem Rest die Paare); wer
      in keiner liegt, bleibt einfach liegen und wird als „lose“ gezählt. Jeder Ergebnispfeil ist
      **der Griff seiner eigenen Rechnung**: Ziehen verschiebt nur sie, ein Tipp dreht nur ihre
      Differenz um. Unter den Flächen steht **zu jeder Rechnung eine Zeile** mit Termen, Koordinaten
      und Länge; ab der vierten Rechnung steht dort nur noch ein Hinweis auf die übrigen, damit die
      Infozeile die Zeichenfläche nicht zusammendrängt – **gezeichnet werden sie alle**.
    - **Skalarprodukt** (eigener Schalter). Gezeigt wird es an jeder Figur **Fuß an Fuß** – nur dort
      steht der Winkel φ zwischen den Pfeilen im Bild: Winkelbogen (bei 90° das rechte-Winkel-Zeichen),
      das **Lot** von der Spitze des zweiten Pfeils auf die Gerade des ersten und die **Projektion**
      als Maßlinie darunter. Unter der Fläche steht das Skalarprodukt zweifach: als a₁b₁ + a₂b₂ und
      als |a| · |b| · cos φ; wird es 0, stehen die Pfeile senkrecht aufeinander. Der Winkel hängt
      nicht am Koordinatensystem und steht auch ohne es da, Längen brauchen das Gitter als Einheit. **± umkehren** macht aus einem Pfeil seinen
      Gegenvektor und damit aus der Addition eine Subtraktion. Die Koordinatenspalte des Ergebnisses
      legt sich **jenseits der Pfeilspitze** hin, damit sie dort nichts zudeckt, und bleibt im Bild.
    - **Die Kopien hängen am Original:** Wird ein Vektor links geändert, ändern sich alle Kopien
      rechts und das Ergebnis mit. Löscht man ihn, verschwinden auch seine Kopien.
    - **Das Koordinatensystem ist zuschaltbar und verschiebbar.** **Koordinatensystem** blendet Gitter,
      Achsen und Zahlen aus – die Pfeile bleiben dieselben, nur Zahlen gibt es dann keine (die
      Schalter **Fangen** und **Koordinaten** sind dann grau). Am **Kreis im Ursprung** lässt sich das
      System in beiden Flächen verschieben: Die Achsenzahlen wandern mit, **die Vektoren nicht**, und
      ihre Koordinaten bleiben unverändert – gemessen wird ja die Differenz. Genau das ist der Punkt:
      Ein Vektor ist eine Verschiebung und hängt nicht am Koordinatensystem; das braucht man nur, um
      ihn mit Zahlen zu beschreiben.
  - **Reiter „Raum" (3D, Mathematik 12/13):** drei Vektoren a, b und c vom Ursprung aus – hier
    steht, was die Ebene nicht hergibt. Gezeichnet wird in Parallelprojektion, wahlweise als
    **Schrägbild** (x schräg nach vorn und halb so lang, so wie im Heft) oder **frei drehbar**
    (ziehen dreht, zwei Finger zoomen und verschieben, Doppeltipp stellt zurück).
    - **Vektoren ändern:** eine Pfeilspitze anfassen und ziehen, bei **Fangen** auf ganze Zahlen.
      Weil ein Bild nur zwei Richtungen hat, der Raum aber drei, gibt es zwei Arten zu ziehen –
      wie in GeoGebra 3D: **in der x-y-Ebene** (die Höhe z bleibt) oder **entlang z** (x und y
      bleiben). Ein kurzer **Tipp auf die Pfeilspitze** schaltet um, der Knopf **Ziehen** genauso;
      das Zeichen an der Spitze (Ebene oder Doppelpfeil) sagt, was gerade gilt. Genauer geht es
      mit den Stufenknöpfen für x, y und z.
    - **Summe** hängt b (und c) an den vorigen Pfeil und zeichnet den Ergebnispfeil.
    - **Skalarprodukt** wie in der Ebene: Winkelbogen zwischen a und b, Lot von der Spitze von b auf
      die Gerade von a, Projektion als Maßlinie; unter der Fläche a₁b₁ + a₂b₂ + a₃b₃ und |a| · |b| · cos φ.
    - **Vektorprodukt:** a und b spannen ein Parallelogramm auf, der Pfeil **a × b** steht senkrecht
      darauf (kleine Winkelzeichen am Ursprung zeigen es), und seine **Länge ist der Flächeninhalt**
      dieses Parallelogramms. Die Richtung sagt die **rechte Hand** (Daumen a, Zeigefinger b,
      Mittelfinger a × b). Wird der Pfeil mehr als anderthalbmal so lang wie a und b, wird er
      **verkürzt** gezeichnet – mit Hinweis, damit das Bild nicht zusammenschrumpft.
    - **Spat:** das schiefe Kästchen aus a, b und c. Sein **Volumen ist der Betrag des Spatprodukts**
      (a × b) · c; die Grundfläche |a × b| und die gestrichelt eingezeichnete **Höhe** stehen
      daneben. Kommt 0 heraus, liegen die drei Vektoren in einer Ebene; ein Minus heißt nur, dass
      a, b, c ein Linkssystem bilden.
    - **Pyramide:** die Pyramide mit den Kanten a, b und c – sie füllt genau ein **Sechstel** des
      Spats. Beide zusammen eingeschaltet zeigen genau das.
    - **Rot-Grün-3D:** Mit einer Rot-Grün-Brille (rotes Glas links) wird das Bild wirklich räumlich.
      Die Szene wird dafür zweimal gezeichnet, für jedes Auge nach der Tiefe versetzt, einmal in
      Cyan und einmal in Rot; blasse Linien bleiben blass, damit es in der Brille nicht flimmert.
      Die Farben der Pfeile entfallen dabei, ihre Namen bleiben.
    - **Vorlagen:** Drei Vektoren, Vektorprodukt, Spat, Quader, Pyramide (mit runden Zahlen:
      Spatvolumen 36, Pyramide 6).
  - **Reiter „Kräfte": sechs Vorlagen** mit Reglern, maßstäblichen Kraftpfeilen und Messwerten:
    **Schiefe Ebene** (Zerlegung in Hangabtriebs- und Normalkraft), **Slackline** (warum ein fast
    waagerechtes Band ein Vielfaches der Gewichtskraft aushalten muss), **Motorrad in der Kurve**
    (Schräglage, Zentripetalkraft, nötige Haftreibungszahl), **Kettenkarussell** (der Winkel stellt
    sich selbst ein: tan φ = ω²·r/g, iterativ gelöst, weil r vom Winkel abhängt), **Fadenpendel**
    (Rückstellkraft F_G · sin φ) und **Coulombkraft auf eine Probeladung**.
    - **Zerlegung** zeigt, in welche zwei Richtungen die gegebene Kraft zerlegt wird,
      **Resultierende** die Summe der gegebenen Kräfte, **Parallelogramm** die Hilfslinien dazu,
      **Werte am Pfeil** die Beträge. **Pfeillänge** (40–220 %) skaliert alle Pfeile gemeinsam.
    - **Coulombkraft:** Zwei feste Punktladungen Q₁ und Q₂ (je −6 … +6 µC, rot positiv, blau negativ)
      im Abstand d (10–60 cm) wirken auf eine positive Probeladung q (0,1–3 µC), die sich **im Bild
      verschieben** lässt. Gezeichnet werden die beiden Einzelkräfte F₁ und F₂ (abstoßend nach außen,
      anziehend zur Ladung hin) und ihre Summe F_ges; die Zeile darunter nennt r₁, r₂, beide Kräfte,
      die Gesamtkraft, die Feldstärke E = F/q am Ort der Probeladung und k = 8,99 · 10⁹ N·m²/C².
      Gerechnet wird in Mikrocoulomb und Zentimetern, damit die Kräfte im Bereich einiger Newton
      liegen. Die Probeladung hält 3 cm Abstand zu den Ladungen – direkt darauf wüchse die Kraft
      über alle Grenzen. **F₁ von Q₁** und **F₂ von Q₂** blenden die beiden Einzelkräfte getrennt
      ein (sie treten bei dieser Vorlage an die Stelle von „Zerlegung“), so daß sich erst die eine
      Ladung allein betrachten läßt und dann die andere dazukommt. **Feldlinien** zeichnet eine
      Auswahl von Feldlinien ein: je µC so viele Linien, wie der Regler **Liniendichte** daneben
      angibt (1 bis 8 je µC, Standard zweieinhalb, mindestens zwei Linien je Ladung; der Regler
      erscheint, sobald die Feldlinien eingeschaltet sind), gleichmäßig um die Ladung verteilt
      und Schritt für Schritt der Feldrichtung nach verfolgt (Mittelpunktsverfahren, 0,5 cm pro
      Schritt); von einer negativen Ladung aus rückwärts verfolgte Linien, die an einer positiven
      enden, werden weggelassen, sonst lägen sie doppelt. Pfeilspitzen auf den Linien zeigen die
      Feldrichtung; die Probeladung erzeugt kein Feld.
    - **Kräftemaßstab oben rechts:** Alle Pfeile eines Bildes haben denselben Maßstab, und damit die
      größte Kraft hineinpasst, ändert er sich mit den Kräften. Der Balken zeigt eine runde Kraft in
      genau diesem Maßstab. Ohne ihn sah es bei der Slackline so aus, als würde die **Gewichtskraft**
      kleiner, wenn man das Band flacher spannt – kleiner wird aber nur der Maßstab, gewachsen ist
      die Kraft im Band.
    - Bei **schiefer Ebene, Slackline, Fadenpendel und Coulombkraft** lässt sich die Figur direkt
      **im Bild ziehen**. Der **Angriffspunkt** der Kräfte liegt dabei im Körper selbst (bei der
      schiefen Ebene in der Mitte des Klotzes, nicht in der Bahn darunter).
  - **Reiter „Lorentzkraft" (Physik 9–11):** die Dreifingerregel im Raum. Magnetfeld, technische
    Stromrichtung und Kraft stehen als drei Pfeile in einer räumlichen Zeichnung, die sich drehen
    und zoomen lässt; **Von vorn** holt die gewohnte Ansicht zurück, in der die Tafelebene vorn
    liegt und Pfeile nach vorn und hinten zu ⊙ und ⊗ werden (das macht die Zeichnung selbst,
    sobald ein Pfeil im Bild zu kurz würde).
    - **Zwei Vorlagen:** stromdurchflossener **Leiter** oder **bewegte Ladung**. Bei der Ladung ist
      das **Vorzeichen** umstellbar; bei negativer Ladung zeigt die technische Stromrichtung
      **entgegen** der Bewegung und steht gestrichelt daneben – genau daran scheitert die Regel am
      häufigsten.
    - **Bewegter Leiter** (Generatorprinzip): kein Strom, sondern ein Leiter, der durch das Feld
      gezogen wird. Die freien Elektronen fahren mit und spüren F = q · (v × B); weil sie negativ
      sind, sammeln sie sich am einen Ende – das wird **negativ**, das andere **positiv**, zwischen
      ihnen liegt U = B · l · v. Die Enden sind im Bild mit **+** und **−** gekennzeichnet, und der
      Aufgabenteil fragt nach Bewegung, Feld oder Kraft auf die Elektronen.
    - **Zwei parallele Leiter:** beide Leiter stehen im Feld des jeweils anderen. Gleichgerichtete
      Ströme ziehen sich **an**, entgegengesetzte **stoßen sich ab** (ein Knopf schaltet um);
      Stromstärke und Abstand sind einstellbar. Unter der Fläche stehen B = µ₀ · I / (2π · d) und
      die Kraft je Meter F / l = µ₀ · I₁ · I₂ / (2π · d) – die Festlegung, aus der das Ampere kommt.
      Feldringe um jeden Leiter zeigen, woher der Feldpfeil am Ort des Nachbarn kommt.
      **I₁** und **I₂** schalten den Strom in jedem Leiter einzeln ein und aus – mit nur einem
      Strom sieht man das Feld ohne Kraft (F = I · l · B mit I = 0); **Ebene** blendet die Fläche
      ein, in der die Feldringe liegen (senkrecht zu den Leitern).
    - **Sechs Richtungen** für Feld und Strom (rechts, links, oben, unten, heraus, hinein); die
      Kraft ergibt sich. Sind Feld und Strom parallel, wirkt keine Kraft (sin α = 0).
    - **Aufgabenteil:** Von den drei Größen Kraft, Magnetfeld und Stromrichtung (bei der bewegten
      Ladung von den vieren mit dem Vorzeichen) sind alle bis auf eine gegeben – die fehlende steht
      als **?** im Bild und wird durch Antippen beantwortet. Eine falsche Antwort gibt einen Hinweis
      auf die rechte Hand und darf wiederholt werden, **Lösung** zeichnet sie ein, **Neue Aufgabe**
      würfelt weiter. Beim Überlegen darf gedreht werden.
    - **Rot-Grün-3D** wie im Reiter „Raum" – mit der Brille sieht man sofort, ob ein Pfeil nach
      vorn oder nach hinten zeigt.
    - **Fadenstrahlrohr** (Oberstufe): zwei Helmholtz-Spulen, ein gleichmäßiges Feld senkrecht zur
      Tafelebene und eine Elektronenkanone, die waagrecht hineinschießt. **Spulenstrom** stellt das
      Feld ein (B = (4/5)^(3/2) · µ₀ · n · I / R mit n = 130 und R = 15 cm), die **Spannung** das
      Tempo (e · U = ½mv²); daraus folgt der Bahnradius **r = m · v / (e · B)**. Unter der Fläche
      stehen B, v, r, Umlaufdauer und die **spezifische Ladung e/m = 2U / (B² · r²)**. **Neigung**
      kippt den Strahl aus der Kreisebene – dann wird aus dem Kreis eine **Schraubenlinie** samt
      Ganghöhe. **B umkehren** läßt den Strahl andersherum laufen; **Kolben** und **Spulen** lassen
      sich ausblenden, dann ist die Röhre gedanklich beliebig groß und die Bahn füllt die Fläche.
  - **Reiter „Bewegung" (Physik 8–11): acht Vorlagen.** In fünf überlagern sich zwei Bewegungen –
    **Flussüberquerung** (Boot quer zur Strömung, Abtrift und Überfahrtszeit; der Bug lässt sich
    gegen die Strömung drehen), **Flussfahrt mit dem Boot** (längs; ein Knopf neben der
    Vorlagenwahl schaltet zwischen **flussabwärts** und **flussaufwärts** um),
    **Rolltreppe** (Gehen auf der fahrenden Treppe, Geschwindigkeit über dem Boden und Höhengewinn),
    **waagrechter Wurf** und **schiefer Wurf**.
    Bei den beiden Fluss-Vorlagen zeigt der Knopf **Strömung** das fließende Wasser als Streifen,
    die **mit der eingestellten Strömungsgeschwindigkeit wandern**: bei v = 0 steht das Wasser still,
    bei doppeltem v wandert es doppelt so schnell, und beim Ziehen am Zeitregler geht es mit
    (gemessen: gleiches Produkt v·t → gleiche Verschiebung, 1,5-faches v·t → 1,53-fache
    Verschiebung). Damit ist zu sehen, dass das Boot auf einer bewegten Unterlage fährt – der
    Grund für die Überlagerung. Bei den übrigen Vorlagen erscheint der Knopf nicht.
    In den drei übrigen Vorlagen ändert sich die Geschwindigkeit:
    - **Kreisbewegung:** gleiches Tempo, ständig wechselnde Richtung; der Pfeil für die
      Zentripetalbeschleunigung zeigt zum Mittelpunkt, sein Maß ist a = v² / r (dazu Umlaufdauer,
      Frequenz und Winkelgeschwindigkeit).
    - **Stoß an der Wand:** Der Ball trifft schräg auf und wird im selben Winkel zurückgeworfen.
      Nur der Anteil quer zur Wand kehrt sich um – deshalb steht Δv senkrecht auf der Wand.
    - **Gerader Stoß:** zwei **Kugeln** mit einstellbaren Massen und Anfangsgeschwindigkeiten,
      wahlweise **elastisch** oder **unelastisch**. Der Gesamtimpuls bleibt gleich; beim
      unelastischen Stoß steht dabei, wieviel Bewegungsenergie verlorengeht. Die Kugeln haben
      eine Ausdehnung: Der Radius folgt aus der Masse (gleiche Dichte, r = 0,42 m · ∛(m/kg)), und
      der Stoß geschieht, sobald sich die Oberflächen berühren (Abstand der Mittelpunkte
      r₁ + r₂) – vorher durchdrangen sich die Körper bis zum Mittelpunkt.
    - **Änderung berechnen** öffnet ein Fenster, in das die Geschwindigkeit zu zwei Zeitpunkten
      übernommen wird (**vₐ** für den Anfang, **vₑ** für das Ende – v₁ und v₂ sind beim geraden Stoß
      schon die beiden Kugeln). Gezeichnet wird die Vektorsubtraktion **Δv = vₑ − vₐ** –
      beide Pfeile vom selben Punkt aus, der Unterschied von Spitze zu Spitze – und daraus die
      **mittlere Beschleunigung ā = Δv : Δt**. Wo die Vorlage die Beschleunigung selbst kennt,
      steht sie zum Vergleich daneben: beim Wurf genau g, bei der Kreisbewegung um so näher an
      v²/r, je kürzer Δt ist.
    - **▶ Start** lässt die Bewegung ablaufen, der **Zeit**-Regler fährt sie von Hand ab,
      **↺** stellt auf den Anfang zurück. Regler je Vorlage (Geschwindigkeiten, Breite, Länge,
      Neigung, Abwurfwinkel, Höhe …).
    - Die **Teilbewegungen** werden wie im Reiter „Mathematik" **aneinandergelegt**, die
      **Resultierende** läuft vom Fuß des ersten zur Spitze des letzten Pfeils – dieselbe
      Vektoraddition, nur mit Geschwindigkeiten. Die Aufschriften der Teilpfeile liegen dabei außen
      am Dreieck, die der Resultierenden auf der Gegenseite, und seitliche Aufschriften rücken um
      ihre halbe Breite weg, damit sie nicht auf dem Pfeil liegen.
    - **Liegen alle Pfeile auf einer Geraden** (Flussfahrt, Rolltreppe), werden sie **nicht**
      aneinandergelegt – sie lägen sonst übereinander und wären nicht mehr zu lesen. Jeder
      Teilpfeil bekommt dann eine **eigene Linie über der Resultierenden**, alle mit **demselben
      Fußpunkt**, so dass sich die Längen vergleichen lassen; ein dünner gestrichelter Strich
      zeigt, wo der Pfeil wirklich angreift. Auf niedrigen Flächen rücken die Linien zusammen.
    - **Farben:** die **eigene** Bewegung blau (Boot, Person), die Bewegung der **Umgebung** orange
      (Strömung, Treppe), die **Resultierende** grün – früher waren Boot und Strömung blau und
      türkis und am Beamer kaum zu unterscheiden.
    - **Jeder Pfeil und jeder Zahlenwert einzeln:** Die Reihe **Pfeile** hat für jeden Pfeil der
      Vorlage einen Schalter **in dessen Farbe** (v_Boot, v_Fluss, v_res, g …), die Reihe **Werte**
      einen für seinen Zahlenwert; ein Tipp auf die kleine Aufschrift „Pfeile" bzw. „Werte"
      schaltet alle auf einmal (Aufgabe stellen, danach aufdecken). Ein ausgeblendeter Teilpfeil
      **behält seinen Platz in der Kette**, die übrigen rutschen also nicht nach. Die Einstellung
      gehört zur Vorlage und wird je Vorlage gemerkt.
    - Weitere Schalter: **Bahn** (gelaufener Teil kräftig, Rest blass). **Pfeillänge** (40–220 %)
      skaliert alle **Geschwindigkeitspfeile gemeinsam** – einzeln skaliert würden sie nicht mehr
      zur Addition passen. Die **Beschleunigung** ist eine andere Größe und hat deshalb einen
      eigenen Regler (20–300 %), der nur bei den Würfen erscheint.
    - Beim Wurf zeigen gestrichelte Linien die beiden Teilbewegungen getrennt: **gleichförmig**
      waagerecht und **freier Fall** senkrecht.
  - **Reiter „Kräfte & Bewegung" (Physik 8–12): sieben Vorlagen zum Grundgesetz der Mechanik.**
    Gemeinsam ist allen: **Die Bewegung ändert sich nur, wenn die Kräfte sich nicht aufheben.**
    Die Bahn ist deshalb nicht vorgegeben, sondern wird aus den Kräften gerechnet – aus allen
    Kräften F<sub>res</sub>, daraus a = F<sub>res</sub> : m und daraus Schritt für Schritt die
    Bewegung (Runge-Kutta vierter Ordnung, 900–2400 Schritte, einmal gerechnet und gemerkt).
    Wo es geschlossen geht (Kreisbewegung, Millikan), nimmt die Vorlage die Formel.
    - **Im Bild:** alle Kräfte am Körper, ihre Summe **F<sub>res</sub>** (grün) und die
      Geschwindigkeit **v** (rosa, eigener Maßstab – sie ist keine Kraft). Heben sich die Kräfte
      auf, steht **F<sub>res</sub> = 0** am Körper. Gleichgerichtete Pfeile lägen übereinander und
      rücken deshalb nebeneinander, mit dünnem Strich zum Angriffspunkt.
    - **v-t-Diagramm** rechts oben (Knopf **v-t**): Die Steigung ist die Beschleunigung, eine
      waagrechte Kurve heißt Kräftegleichgewicht.
    - **Maßstab der Kraftpfeile:** Bezug ist nicht der höchste Ausschlag, sondern das 92-%-Quantil
      aller Kraftbeträge der Bahn. Sonst hätte der kurze Öffnungsruck des Fallschirms (rund
      sechsfache Erdbeschleunigung) alle anderen Pfeile winzig gemacht; so laufen beim Ruck die
      Pfeile aus dem Bild – was genau die Aussage ist.
    - **Beschleunigendes Auto:** fester Antrieb, Luftwiderstand ½·c<sub>w</sub>·ρ·A·v². Die
      übrige Kraft wird immer kleiner, bei Gleichgewicht ist die Höchstgeschwindigkeit erreicht
      (bei 1200 kg, 1200 N, c<sub>w</sub> 0,30 und 2,2 m²: 55,0 m/s = 198 km/h). Regler für Masse,
      Antrieb, c<sub>w</sub> und Stirnfläche. Auto und Fahrrad laufen über drei Zeitkonstanten,
      am Ende fehlt also ein halbes Prozent zur Höchstgeschwindigkeit – die übrige Kraft ist
      dann auf ein Prozent zusammengeschmolzen und das Gleichgewicht deutlich zu sehen.
    - **Fahrrad bergab:** Der Fahrer tritt nicht; bergab wirkt die **Hangabtriebskraft**
      m·g·sin α gegen den Luftwiderstand ½·c<sub>w</sub>·ρ·A·v². Anfangs ist a = g·sin α
      (bei 5°: 0,85 m/s²), am Ende sind beide Kräfte entgegengesetzt gleich groß (bei 85 kg, 5°,
      c<sub>w</sub> 0,90 und 0,50 m²: 16,4 m/s = 59 km/h). Regler für Masse, Neigung (1–12°,
      die Aufschrift nennt auch die Steigung in Prozent), c<sub>w</sub> und Stirnfläche; die
      Kamera fährt mit, Straßenmarken und Wolken ziehen vorbei. Roll- und Lagerreibung sind
      weggelassen, damit das Gleichgewicht genau zwischen diesen beiden Kräften entsteht.
    - **Fallschirmspringer:** Absprung (a ≈ g) – freier Fall bis zum Gleichgewicht (rund 43 m/s)
      – Öffnen des Schirms (gut zwei Sekunden Entfaltung, Verzögerung einige g) – Sinken mit
      offenem Schirm (rund 4,4 m/s). Regler für Masse, Fläche im freien Fall, Schirmfläche,
      Öffnungszeitpunkt und Absprunghöhe; die Kamera fährt mit, die Höhenskala zieht vorbei.
    - **Kreisbewegung:** Nur die **Richtung** ändert sich – das kann nur eine Kraft senkrecht zur
      Geschwindigkeit (F = m·v² : r). Der Schalter **Schnur reißt** zeigt, daß der Körper dann
      **tangential** geradeaus weiterfliegt und nicht nach außen.
    - **Geschwindigkeitsfilter (Wien-Filter):** q·E nach unten, q·v·B nach oben; nur bei
      **v = E : B** heben sie sich auf. Weil in beiden Kräften dieselbe Ladung steckt, gilt das
      unabhängig von Ladung und Masse – beide Regler ändern nichts an der geraden Bahn (geprüft
      für 1 e und 3 e, 4 u und 50 u: Ablenkung 0). Andere Geschwindigkeiten laufen in die Platten
      oder an der Blende vorbei.
    - **Massenspektrometer:** Filterstufe plus Kammer mit B₂ allein; dort Halbkreis mit
      r = m·v : (q·B₂), Auftreffen auf dem Schirm im Abstand 2r neben dem Spalt. Schalter
      **zwei Isotope** läßt ein zweites Ion mitfliegen (Standard 20 u und 22 u: 2r = 20,7 cm und
      22,8 cm bei B₂ = 400 mT). Aus 2r wird die Masse zurückgerechnet.
    - **Millikan-Versuch:** Öltröpfchen zwischen waagrechten Platten; Gewichtskraft, elektrische
      Kraft q·U : d und Stokes-Reibung 6·π·η·r·v. Das Gleichgewicht ist nach rund 10 µs da – das
      Tröpfchen steigt oder sinkt gleichförmig. Die **Schwebespannung** U₀ = m·g·d : q steht mit
      unter der Fläche (bei r = 1 µm und q = 3 e: 449 V). Der Auftrieb in Luft ist weggelassen
      (gut ein Promille der Gewichtskraft), die Dichte des Öls ist 875 kg/m³.
    - **Einheiten je Vorlage:** Meter und Sekunden beim Auto, Zentimeter und Nanosekunden beim
      Filter, Mikrometer je Sekunde beim Millikan-Versuch; gerechnet wird immer in SI-Einheiten.
  - Zustand (Vektoren, Kopien, Koordinatensystem, Vorlage, Reglerstände) liegt im Tafelobjekt und geht
    beim Teilen mit; Bildausschnitt und Uhrzeit der Bewegung bleiben dabei draußen, damit der QR-Code
    nicht unnötig dicht wird.

- **3D-Koordinatensystem** (Mathe & Physik): räumliches Koordinatensystem im **Schrägbild** wie im
  Heft (x₁ schräg nach vorne, x₂ nach rechts, x₃ nach oben); Achsen **x₁ x₂ x₃ oder x y z** umschaltbar.
  Schriftgröße mit **A−/A+** oben in der Zeichenfläche oder im **Kontextmenü** (＋/−, fett, kursiv). Bedienen über
  „Objekt bedienen". **🖼 Tafel / 📋 Kopieren**: Zeichnung mit Legende der sichtbaren Objekte als Bild neben das
  Werkzeug legen bzw. in die Zwischenablage kopieren.
  - **Ansicht:** mit einem Finger **drehen**, mit zwei Fingern **zoomen/verschieben**, −/＋ zum Zoomen,
    „Schrägbild" setzt die Ansicht zurück. **Bereich** (± 2 … 20) einstellbar, **Gitter** in der
    x₁x₂-Ebene, **Hilfslinien** zu Punkten (Koordinatenquader), **Koordinaten** an Punkten.
  - **Rot-Grün-3D:** Mit einer Rot-Grün-Brille (rotes Glas links) steht die Zeichnung wirklich im
    Raum. Die Szene wird dafür zweimal gezeichnet, für jedes Auge nach der Tiefe versetzt, einmal
    in Cyan und einmal in Rot, und übereinander multipliziert. Jede Farbe behält dabei ihre
    **Helligkeit** – blasses Gitter bleibt blass, sonst flimmert das Bild in der Brille.
  - **Objekte eintippen** (mit eigener **Formel-Tastatur**: X =, λ, μ, x₁…x₃, ∘, |, Namen):
    Punkte `A(2|3|1)` (auch `A(2;3;1)`, `A = B + 2·(1|0|0)`), Geraden `g: X = (1|0|2) + λ·(2|1|−1)`,
    `h: AB`, Ebenen in **Koordinatenform** `E: 2x₁ + x₂ − x₃ = 4`, **Parameterform**
    `F: X = … + λ·… + μ·…`, **Normalenform** `G: (X − (1|1|1)) ∘ (0|0|1) = 0` oder durch drei Punkte
    `E: ABC`. Objekte, die auf Punkten aufbauen, ändern sich mit, wenn man den Punkt bearbeitet.
    Die Eingabe wird sofort geprüft (✓ bzw. Fehlermeldung).
  - **Beispiele** stehen als **Auswahlliste** unter der Eingabe, nach Gruppen geordnet: *Punkte,
    Geraden, Ebenen, Lotgeraden, Lotebenen*. Ein gewähltes Beispiel landet im Eingabefeld (noch mit ＋ bestätigen), die Liste springt auf „Beispiel …" zurück. Die **Lot-Beispiele passen
    zueinander**: (2|1|−1) ist Richtungsvektor der Geraden g und zugleich Normalenvektor der Ebene E,
    man kann also die Lotgerade zu E und die Lotebene zu g nebeneinander zeigen. Dabei sind auch das
    Lot zur x₁x₂-Ebene, eine Gerade senkrecht zu g, die **Mittelsenkrechte Ebene** zweier Punkte und
    die Lotebene zu einer Achse. Schaltet man die Achsen auf x y z um, ändern sich Beschriftung
    **und** eingesetzter Text mit.
  - **Liste:** Farbe antippen = wechseln, ✎ bearbeiten, 👁 ein-/ausblenden, ✕ löschen; Antippen
    hebt das Objekt in der Zeichnung hervor. Unter jeder Ebene steht ihre Koordinatenform.
  - **Darstellung:** Ebenen halbdurchsichtig (am Würfel abgeschnitten oder als **Spurdreieck**),
    **verdeckte Teile** von Achsen und Geraden gestrichelt, verdeckte Punkte hohl.
    **Spurpunkte** (S₁, S₂, S₃ bei Ebenen; S₁₂, S₁₃, S₂₃ bei Geraden) und Spurgeraden einblendbar.
  - **Berechnen** (ein oder zwei Objekte wählen): Koordinaten-, Normalen- und Parameterform einer
    Ebene, Normalenvektor, Spurpunkte, Abstand zum Ursprung; Abstand, Verbindungsvektor und
    Mittelpunkt zweier Punkte; **Punktprobe**, Lotfußpunkt, Spiegelpunkt und **Abstand Punkt–Gerade/Ebene**;
    **Lage zweier Geraden** (identisch, parallel mit Abstand, Schnittpunkt mit Winkel, windschief mit
    Abstand); **Gerade–Ebene** (liegt in, parallel mit Abstand, Schnittpunkt + Schnittwinkel);
    **Ebene–Ebene** (identisch, parallel mit Abstand, Schnittgerade + Schnittwinkel). Ein **Winkel**
    steht bei jeder Paarung, bei der es einen gibt – auch 0° bei parallelen Objekten und der Winkel
    der Richtungen bei **windschiefen** Geraden; ein **Abstand** ebenso, inklusive Gemeinlot. Zu
    Punkt–Gerade gehören jetzt auch **Spiegelpunkt** und ein Knopf für die **Lotgerade**. Ergebnisse
    exakt (Brüche, Wurzeln wie 2√6/3 ≈ 1,633); Schnittpunkte, Lotfußpunkte, Schnittgeraden usw. lassen
    sich mit einem Knopf **einzeichnen**.
  - **Abstand und Winkel in der Ansicht** (👁-Knopf unter der Rechnung, der Knopf zeigt den aktiven
    Zustand): Der Abstand wird als **gestrichelte Strecke mit rechtem Winkel** und Beschriftung
    (z. B. d = √6/3) gezeichnet – bei windschiefen Geraden das **Gemeinlot** mit beiden Lotfüßen –,
    der Winkel als **Kreisbogen** mit φ, bei 90° als Quadrat. Eine Marke merkt sich nur die beiden
    Objekte: Ändert man ein Objekt oder dreht die Ansicht, wandert sie mit; wird ein Objekt
    ausgeblendet, verschwindet sie, wird es gelöscht, verfällt sie. Die Marken werden mit dem
    Tafel-Projekt gespeichert und reisen über den **Teilen-Link** mit.
- **Einheitenumrechner** (Mathe & Physik): rechnet gängige physikalische Größen des Schulbetriebs um –
  **Dichte, Stromstärke, Spannung, Widerstand, Länge, Fläche, Volumen, Masse, Geschwindigkeit,
  Beschleunigung, Kraft, Temperatur (°C/K/°F), Impuls, Wärmekapazität, Kapazität, Ladung, Leistung,
  Magnetische Flussdichte, Energie**. Die Größe wird oben gewählt und gilt für **vier Reiter**:
  - **Umrechnung:** Wert + Ausgangseinheit eingeben → alle Einheiten werden live angezeigt.
  Neben der Größenauswahl stellen **A− / A+** die Schriftgröße für alle drei Reiter ein (auch über das
  Kontextmenü der Tafel).
  - **Erklärung:** zwei Einheiten wählen (⇄ tauscht die Richtung) – darüber steht groß die
    **Umrechnungszahl** (bei Temperaturen die Formel, z. B. °F = °C · 1,8 + 32) und darunter die
    Gegenrichtung. In **einer Zeile** wird die Zahl dann erklärt, wo möglich mit einem Beispiel aus
    dem Alltag: „Wer jede Sekunde einen Meter schafft, kommt in einer Stunde 3600 m weit – das sind
    3,6 km", „1 Ampere bedeutet 1 Coulomb je Sekunde, und eine Stunde hat 3600 Sekunden", „1 cal
    erwärmt 1 g Wasser um 1 °C". Bei **Flächen und Volumina** erklärt die Zeile über die Kantenlänge
    („1 m = 10 dm – und weil ein Volumen drei Längen hat: 10 · 10 · 10 = 1000"), bei reinen
    Vorsilben über die Zehnerschritte („Die Vorsilbe k steht für tausend … das Komma wandert um
    6 Stellen"). Dazu eine Zeile mit einem **Zahlenbeispiel**. Krumme Faktoren werden gerundet und
    mit **≈** gekennzeichnet.
  - **Vorsilben:** eine Tabelle aller Vorsilben von **Peta bis Femto** mit Zeichen, **Zehnerpotenz**,
    Bedeutung (Wort und ausgeschriebene Zahl) und einem Beispiel – 1 PB = 1000 TB, 3 GHz,
    1 km = 1000 m, 1 ha = 100 a, 1 µm (Haardicke 60 µm), 500 nm (grünes Licht), 1 fm (Atomkern).
    Die Zeile für die Einheit selbst (10⁰) ist hervorgehoben.
  - **Gültige Ziffern:** Zahl eintippen, gewünschte Stellenzahl mit **− / +** wählen – die Zahl wird
    dann **eingefärbt**: **blau** die Ziffern, die bleiben, **rot** die erste wegfallende (sie
    entscheidet über das Runden), **grau** der Rest und die führenden Nullen, die ja nicht mitzählen.
    Darunter steht das Ergebnis und **warum** es so lautet: „Die erste wegfallende Ziffer ist eine 1 –
    kleiner als 5, also wird abgerundet." Nachfolgende Nullen werden eigens begründet („Die Null am
    Ende muss stehen bleiben"), und wo die Dezimalschreibweise die Stellenzahl verschleiern würde,
    gibt das Werkzeug die **Zehnerpotenz** aus (249,51 auf 3 gültige Ziffern → 2,50 · 10², nicht 250)
    und sagt auch, warum. Sind weniger Ziffern vorhanden als gefordert, werden Nullen angehängt.
2. **Seiten-Leiste (unten rechts, senkrecht):** blättern (‹ ›), Seite hinzufügen/löschen, Zoom
   zurücksetzen. Der **Minimier-Pfeil zeigt nach unten** (⌄) – klar unterscheidbar von den
   Blätter-Pfeilen. Minimiert bleiben Minimier-Pfeil und **+** (neue Seite) sichtbar.
2b. **Seiten-Leiste (oben rechts, waagrecht):** blättern, **Seite leeren** (**Abzieher**), **Seite löschen**
   (Mülleimer), Seite +, Zoom, Seitenzahl (= Übersicht) und ein **Teilen-Knopf** (Pfeil aus dem offenen
   Kasten), der die **gerade aufgeschlagene Seite** als PDF weitergibt. Die beiden ähnlichen Knöpfe sind
   bewusst verschieden gezeichnet: Der **T-förmige Abzieher** steht **diagonal**, der Griff zeigt nach
   **rechts unten**, und vom Blatt führt **eine graue Bahn** senkrecht weg – genau so breit wie das
   Blatt, also die Fläche, die gerade abgezogen wurde.
   Er wischt nur den Inhalt weg, die Seite selbst bleibt stehen; der **Mülleimer** nimmt die ganze
   Seite aus dem Projekt. Lässt sich **vollständig einklappen**
   – dann bleibt nur der Aufklapp-Pfeil.
3. **Einstellungs-Leiste (oben links):** Projekt-Auswahl, Vollbild, **Zurück/Vor (Rückgängig)**,
   Einstellungen (Hintergrund, Klassenlisten), Speichern, Laden, Einfügen.
   Lässt sich ebenfalls **vollständig einklappen** (nur der Aufklapp-Pfeil bleibt).

**Alle Leisten weg-/hervorwischen (Präsentation):** Die **vertikale Leiste zur äußeren Kante
hinauswischen** blendet **alle** Leisten aus (die vertikale zur Seite, die beiden oberen nach oben).
Am Rand erscheinen dann kleine Griffe. **Von links in die App wischen** holt alle Leisten zurück
(vertikale Leiste **links**); **von rechts hereinwischen** holt sie zurück mit der vertikalen Leiste
**rechts** (dort auch wieder hinauswischbar). **Von unten hereinwischen** holt sie mit der Hauptleiste
**unten** zurück – dort gibt es dafür ebenfalls einen Griff. Die gewählte Seite bleibt gespeichert.

Oben rechts liegt der **Vollbild-Knopf**.

> Hinweis Vollbild: Auf dem iPad ist die Fullscreen-API in Safari eingeschränkt – am
> zuverlässigsten wird es über **Teilen → Zum Home-Bildschirm** (läuft dann randlos).

## Auf dem iPad nutzen

Nach dem Hosting (siehe unten) die Seite in **Safari** öffnen, dann
**Teilen → Zum Home-Bildschirm**. Die Tafel läuft dann als eigene App ohne Safari-Leisten und offline.

**Statusleiste:** Entscheidend ist **nicht** nur der Stil der Statusleiste, sondern vor allem
`viewport-fit`. Mit `viewport-fit=cover` reicht die Seite **unter** die Statusleiste – und neuere
iPadOS-Fassungen zeichnen dort einen weich auslaufenden Hintergrund, der dann über den oberen
Werkzeugleisten liegt. Die Tafel startet deshalb **ohne `viewport-fit=cover`** (wie die anderen
Werkzeuge, die am iPad gut aussehen) und mit `apple-mobile-web-app-status-bar-style: black`.
Ganz **ausblenden** lässt sich die Statusleiste in einer Web-App nicht; wer sie loswerden will, nutzt
den **Geführten Zugriff** (Einstellungen → Bedienungshilfen → Geführter Zugriff; dann dreimal die
obere Taste drücken). Änderungen an diesen Angaben wirken erst, wenn die App **ganz geschlossen**
(aus der App-Übersicht wischen) und neu gestartet wird.
Falls doch einmal etwas über den Leisten liegt, gibt es in **Einstellungen → Bedienung** den Wert
Die längeren Erklärungen der Reiter **Werkzeugleisten** und **Bedienung** stehen hinter einem
**„?"** neben der jeweiligen Zeile – Werkzeug-Menüs von selbst ausblenden, Vollbild-Pille,
Abstand der oberen Leisten, Linie gerade ziehen, Kritzeln löscht, Lupe und Laserpointer. Ein Tipp
öffnet denselben Text in einem eigenen Fenster, wie im Reiter **Werkzeuge**; die Reiter selbst
bleiben kurz genug, um sie ohne Scrollen zu überblicken.

**„Abstand der oberen Leisten"** (0–48 px): Damit rücken Seiten- und Einstellungsleiste so weit nach
unten, dass sie wieder frei stehen – unabhängig davon, was das Betriebssystem oben zeichnet.

**Alle Werkzeuge tragen dieselben drei Angaben** (`apple-mobile-web-app-capable: yes`,
`apple-mobile-web-app-status-bar-style: black`, Viewport **ohne** `viewport-fit=cover`). Damit startet
auch jedes einzelne Werkzeug – vom Motion-Tracker bis zur Zeitleiste – als **randlose App**, wenn man
es für sich auf den Home-Bildschirm legt. In der Tafel eingebettet spielen diese Angaben keine Rolle;
sie gelten nur beim Start vom Home-Bildschirm.

**Scharfe Kante unter der Statusleiste.** iPadOS 26/27 zeichnet in Web-Apps vom Home-Bildschirm am
oberen Rand zusätzlich einen weich auslaufenden Verlauf über den Inhalt – die obersten Bedienelemente
liegen dann wie hinter Nebel. Abschalten lässt er sich weder über ein Meta-Tag noch über CSS. Er
entfällt aber, wenn dort oben eine **deckende Leiste** liegt; ein bildschirmfüllender Kasten mit
deckendem Hintergrund genügt **nicht** (am 13.10.2026 auf iPadOS 27 durchgemessen). Die Tafel selbst
ist davon nie betroffen, weil ihre obersten 12 px frei sind und dort nur der weiße `#bgLayer` liegt.
Alle **Werkzeuge** tragen deshalb ein kleines Skript im Kopf der Datei: Es legt beim Start als App
einen 16 px hohen, deckenden Streifen in der Farbe des Seitenhintergrunds an den oberen Rand und
rückt alles, was in diese 16 px hineinragt, um 16 px nach unten. Wo oben schon eine deckende Leiste
sitzt – etwa die Formelzeile der Tabellenkalkulation –, bleibt alles unverändert. In Safari und in
der Tafel eingebettet tut das Skript nichts; mit `#kante` in der Adresse lässt es sich zum Prüfen
erzwingen und zeigt dann ein kleines Diagnosefeld.

## Auf GitHub Pages hosten

1. Diesen Ordner (`tafel/`) in ein GitHub-Repository legen — am einfachsten den **Inhalt**
   des Ordners direkt ins Repo-Root.
2. Im Repo: **Settings → Pages → Build and deployment → Source: „Deploy from a branch"**,
   Branch `main`, Ordner `/ (root)`, speichern.
3. Nach ein paar Minuten ist die Tafel unter
   `https://DEIN-NAME.github.io/DEIN-REPO/` erreichbar.
4. Über diese **https**-Adresse funktioniert auch die **Lärmampel** (Mikrofon-Zugriff erlauben).

### Ordnerstruktur

```
index.html            ← die App
sheet.html            ← eingebettete Tabellenkalkulation
plotter.html          ← eingebetteter Funktionsplotter
vierfelder.html       ← eingebettete Vierfeldertafel
baum.html             ← eingebettetes Baumdiagramm
wahrscheinlichkeit.html ← Binomial-/Normalverteilungs-Rechner
messwert.html         ← eingebundenes Messwert-Analyse-Tool (nutzt CDN → Internet nötig)
gleichung.html        ← eingebetteter Gleichungslöser (linear/quadratisch/Bruch-, trig., Exponential-/Log-Gleichungen, Nullprodukte, LGS)
tabelle.html          ← eingebettete gewöhnliche Tabelle (Zeilen/Spalten im Kontextmenü)
geogebra.html         ← eingebettete GeoGebra-App (nutzt CDN → Internet nötig)
codap.html            ← eingebettetes CODAP v3 (Statistik, codap3.concord.org → Internet nötig)
wuerfel.html          ← Würfel-Zufallsgenerator (Objekt)
gluecksrad.html       ← Glücksrad (Sektoren im Kontextmenü einstellbar)
bruch.html            ← Bruch mit Kreis-Sektoren-Darstellung
stellenwerttafel.html ← Stellenwerttafel (Längen/Flächen/Volumen/Massen/Zeit/Geld, Komma verschieben)
umrechner.html        ← Einheitenumrechner (physikalische Größen)
einheitskreis.html    ← interaktiver Einheitskreis (sin/cos/tan, Winkel ↔ Werte)
raum.html             ← 3D-Koordinatensystem (Punkte, Geraden, Ebenen, Lagebeziehungen)
ableitungen.html      ← Lernumgebung F · f · f′ · f″ (Ableitungen/Stammfunktionen), mit Zustands-Sync
terme-rechner.html    ← Term-Umformer (Terme aufstellen und umformen, Mathematik 7)
figuren-koerper.html  ← Figuren & Körper berechnen (Flächen, Umfang, Volumen, Mathematik 9/10)
diagramm.html         ← Diagramm aus einer Tabelle (Säulen, Balken, Linien, Kreis …, verzerrende Darstellung)
galgen.html           ← Galgenmännchen (Begriffe raten, Hinweise, Lehrplan-Import)
lehrplan-texte.js     ← Textbibliothek für den Lückentext (Sachtexte, Alltag, Geschichten)
reihenfolge.html      ← Reihenfolge (Argumentationsketten ordnen)
reihenfolge-bibliothek.js ← fertige Argumentationsketten (Beweise, Ursache-Wirkungs-Ketten)
funktionen-bibliothek.js ← Funktionsterme mit gezeichneten Graphen fürs Zuordnen
zuordnen-bibliothek.js ← fertige Zuordnungspaare (Brüche, Zahlenrätsel, Terme)
diagramme-bibliothek.js ← Diagramm-Paare (t-s, t-v, t-a; f, f′, f″)
memory-bibliothek.js  ← Kartensätze des Memory-Spiels (73 Sätze, Text- und Bildpaare)
lehrplan-glossar.js   ← Fachbegriffe nach LehrplanPLUS Bayern G9 (Mathematik, Physik)
lehrplan.js           ← gemeinsames Auswahlfenster für den Lehrplan-Import
teilen.js             ← Teilen per QR-Code (Aufgabe steckt im Fragment der Adresse;
                         TafelTeilen.knopfLink teilt stattdessen einen festen Link ins Netz)
formel.html           ← Formel umstellen (nach einer Größe auflösen, Schritt für Schritt, mit Formelsammlung)
beschriften.html      ← Bild beschriften (Beschriftungen setzen und zuordnen)
beschriften-vorlagen.js ← Vorlagen dafür (Auge, Ohr, Zahlbereiche, Fadenstrahlrohr)
video-interaktiv.html ← Interaktives Video (Fragen und Hinweise an Zeitmarken)
motiontracker.html    ← Motion-Tracker (Bewegung und Abstand per Kamera-KI; braucht Kamera, Mikrofon und Internet)
stromkreis.html       ← Stromkreis-Editor mit Simulation (U, I, R, C, L, Ladungsfluss, Bild-Export)
hausinstallation.html ← Elektrische Hausinstallation (Schutzmaßnahmen; Knopf in der Bauteilleiste des Stromkreises)
optik.html            ← Optiklabor (Strahlenoptik, Schatten, Mondphasen und Finsternisse)
auge.html             ← Das Auge (Netzhautbild, Akkommodation, Irisblende, Brille, Auflösung)
wellen.html           ← Wellenwanne (Reflexion, Brechung, Beugung, Interferenz, Huygens)
astronomie.html       ← Astronomie (Sonnensystem in 3D, Erdumfang, Erde–Mond, Erde–Sonne, Sternparallaxe)
bewegung.html         ← Bewegungsdiagramme (Bewegung mit dem Finger aufnehmen, t-x-, t-v-, t-a-Diagramm)
glossar.html          ← Glossar (Begriffe mit Erklärungen, Abfragemodus)
zuordnen.html         ← Zuordnen (Begriffe und Bilder in Gruppen oder paarweise)
luecken.html          ← Lückentext (Lücken wählen oder zufällig, tippen oder ziehen)
lernkarte.html        ← Lernlandkarte (Orte, Wege, Freischaltung, Unterkarten)
nuklid.html, nuklid-data.js ← Nuklidkarte bis Z = 94 mit Zerfallsreihen (offline)
pse.html, pse-data.js ← Periodensystem der Elemente (alle 118 Elemente, offline)
atomphysik.html       ← Atomphysik: sechs Reiter (Periodensystem, Nuklidkarte, Hülle,
                        Kernpotentialtopf, Zerfall, Elementarteilchen mit Mindmap)
teilchen-data.js      ← Daten der Elementarteilchen und Hadronen (Ladung, Spin, Isospin, Zerfälle)
                        und der Baum für die Mindmap
spektrum-data.js      ← starke sichtbare Spektrallinien von 79 Elementen (NIST) mit den
                        zugeordneten Übergängen der äußeren Elektronen
induktion.html        ← Induktion und Feldlinien (Film und eigenes Ausprobieren)
mindmap.html          ← Mindmap (Diverses)
pinnwand.html         ← Pinnwand mit Karten (Diverses)
kreuzwort.html        ← Kreuzworträtsel aus einer Begriffsliste
wortgitter.html       ← Buchstabengitter-Suchrätsel
wortwolke.html        ← Wortwolke aus einer Begriffsliste
zeitleiste.html       ← Zeitleiste / Timeline
h5p.js                ← H5P-Player für lokale .h5p-Dateien (offline)
pptx.js               ← einfacher PPTX-Renderer (Folien → Bilder, offline)
shot.js               ← Werkzeug als Bild: auf die Tafel legen / in die Zwischenablage kopieren
druck.js              ← Drucken im Homebildschirm-Programm (iPadOS): dieselbe Vorlage als PDF
modus.js              ← Umschalter „Benutzen ↔ Bearbeiten" für die Lernwerkzeuge
manifest.webmanifest  ← PWA-Manifest
sw.js                 ← Service Worker (Offline-Cache)
icon.svg              ← App-Symbol, abgerundet (Browser, Favicon)
icon-maskable.svg     ← randfüllend mit Sicherheitszone (Android)
icon-apple.svg        ← randfüllende Vorlage, aus der die PNG gerendert sind
icon-180/192/512.png  ← Homebildschirm (Safari nimmt dort nur PNG)
vendor/
  pdf.min.js, pdf.worker.min.js   ← PDF-Import (offline)
  jspdf.umd.min.js                ← PDF-Export
  qrcode.min.js                   ← QR-Codes
```

## Am Homebildschirm

Über „Teilen → Zum Home-Bildschirm" läuft die Tafel als eigenständige App ohne Browserleisten.
Das **App-Symbol** zeigt eine weiße Tafel mit blauer Kurve und rotem Punkt, darunter die Ablage
mit Kreide und Stift, auf dunklem Grund. Es liegt als **PNG** bei (180, 192 und 512 px):
**Safari nimmt am Homebildschirm nur PNG** – bei einem SVG legt es stattdessen ein Abbild der
Seite ab, dort war also vorher kein Symbol zu sehen. Die runden Ecken macht iPadOS selbst, die
PNG sind deshalb randfüllend. Für Browser und Android bleiben die SVG-Fassungen (`icon.svg`
abgerundet, `icon-maskable.svg` randfüllend mit Sicherheitszone); die PNG sind aus
`icon-apple.svg` gerendert.

## Drucken (und warum am iPad ein PDF daraus wird)

In einer **Homebildschirm-App** blendet iPadOS **keinen Druckdialog** ein: `window.print()`
läuft dort wirkungslos ins Leere, ohne Fehlermeldung. In Safari selbst und am Mac wird ganz
normal gedruckt. Damit das Drucken trotzdem überall klappt, gibt es den gemeinsamen Baustein
**`druck.js`** (`window.TafelDruck`):

- `TafelDruck.homeApp()` – läuft die Seite als Homebildschirm-App (`navigator.standalone`)?
- `TafelDruck.oeffnen(url,ziel,eigenschaften,{datei,exclude,quer})` – **Ersatz für `window.open`**
  in den Druckfunktionen: außerhalb der Homebildschirm-App ganz normales `window.open`, darin
  wird die geschriebene Seite gesammelt und beim `document.close()` als PDF ausgegeben.
- `TafelDruck.dokument(html,datei)` – eine fertige HTML-Seite als PDF.
- `TafelDruck.seite(datei,{vor,nach})` – die **eigene** Seite als PDF; dafür werden ihre
  `@media print`-Regeln kurz regulär angewandt, damit das PDF wie der Ausdruck aussieht
  (`vor`/`nach` für Werkzeuge, die ihre Zeichenflächen im Druck-Layout neu zeichnen müssen).
- `TafelDruck.element(el,{datei,quer})` und `TafelDruck.bild(canvasOderUrl,datei)`.

`shot.js` zeichnet seit v828 auch **lineare Verläufe als Hintergrund** (auch wiederholende,
mit Stopps in mm, cm, pt oder %) – sonst fehlt z. B. der zentimeterweise gestreifte
5-cm-Kontrollbalken der Videophysik im Bild. Gemessen: fünf Streifen à 10 mm.

Technisch: `TafelShot.rasterize` macht ein Bild der Vorlage (bei einer reinen Bildvorlage wird
das Bild direkt genommen), das an Zeilenkanten (`tr`, `.prow`, Absätze …) auf **A4**-Seiten
geschnitten wird – läuft eine Tabelle weiter, kommt ihre Kopfzeile auf jede Folgeseite.
**Ausrichtung und Rand kommen aus der `@page`-Regel der Vorlage** (`size: A4 landscape`,
`margin: 10mm` …) – bei Werkzeugen, die ihre eigene Seite drucken, aus deren `@page`-Regel
(auch wenn sie in `@media print` steckt): die Vorlage wird genau so breit gerendert, wie die
Seite Platz hat, und genau so ins PDF gesetzt. Dadurch bleiben **Millimeter Millimeter** – wichtig für maßstäbliche
Ausdrucke wie das Stroboskopbild der Videophysik (Bildbreite in mm, 5-cm-Kontrollbalken).
Gemessen im fertigen PDF: Kontrollbalken 49,9 mm statt 50 mm, Bild 199,8 × 119,9 mm statt
200 × 120 mm (0,2 % aus der Pixelrundung, Seitenverhältnis unverändert). Ist eine Vorlage
breiter als die Seite, wird sie als Ganzes gleichmäßig verkleinert – nie abgeschnitten.
Ohne `@page` gilt Hochformat mit 15 mm Rand, breite Vorlagen kommen ins **Querformat**. Ausgegeben wird über das **Teilen-Blatt** (darin steht
„Drucken", dazu AirDrop, Mail, „In Dateien sichern"), sonst als Download. jsPDF und `shot.js`
lädt `druck.js` erst, wenn wirklich ein PDF gebraucht wird. Wichtig beim Einbauen: `addImage`
braucht `'FAST'` als Kompression, sonst wird das PDF zehnmal so groß.

Nebenbei behoben: In Kreuzworträtsel, Wortwolke, Periodensystem, Zeitleiste, Buchstabengitter
und Nuklidkarte landete bisher nicht das aufbereitete Bild im Ausdruck – `TafelShot.rasterize`
liefert `{canvas,w,h}`, der Code nahm aber das Objekt selbst. Die Nuklidkarte druckte dadurch
`[object Object]` statt der Karte, die anderen fielen still auf die nackte Zeichenfläche in
Bildschirmauflösung zurück. Jetzt kommt überall das rasterisierte Bild (2,5-fach) aufs Blatt.

Umgestellt sind damit: Tafel (Klassenliste, Stundenplan, Sitzplan, Dienstpläne), Lückentext,
Zuordnen, Reihenfolge, Glossar, Kreuzworträtsel, Buchstabengitter, Wortwolke, Zeitleiste,
Diagramm, Periodensystem, Nuklidkarte, Term-Umformer, Ableitungen, Messwerte,
Versuchsprotokoll, Videophysik, Audio Physik und MotionTrace.

## Offline

Alle eigenen Dateien (inkl. PDF-Import und -Export, QR) werden vom Service Worker
gecacht und laufen offline. **Eingebettete** YouTube-/Web-/GeoGebra-/CODAP-Seiten brauchen
naturgemäß Internet.

> Nach Änderungen an den Dateien in `sw.js` die Zeile `const CACHE = 'tafel-v1'`
> hochzählen (`tafel-v2`, …), damit Geräte die neue Version laden.

## Einheitliche Leisten (seit v1075)

In **Lernlandkarte**, **Begriffsnetz** und **Mindmap** sehen die Bedienleisten jetzt so aus wie im
Lernbuffet und in der Pinnwand:

- **Neu, Speichern und Laden** tragen nur noch ihr Zeichen – überall dieselben drei Symbole
  (leeres Blatt mit Plus, Diskette, Mappe mit Pfeil nach oben). In der Lernlandkarte stehen sie
  links: **Neu**, dann Speichern, Laden, Beispiele, erst danach Zurück und Vor.
- **Bild → Tafel, Kopieren, Teilen und QR** tragen ebenfalls nur ihr Zeichen; das Wort steht im
  `title`. Sie sind genau so breit wie **A−** und **A+** daneben (41 px in der Lernlandkarte, 39 im
  Begriffsnetz, 37 in der Mindmap – jedes Werkzeug hat seine eigene Knopfgröße), damit sie mit
  dem Finger sauber zu treffen sind.
- Alle drei bekommen rechts **Platz für den Umschalter „Benutzen/Bearbeiten"**. Der steht fixiert
  oben rechts und lag bisher über den letzten Knöpfen: in der Mindmap waren Bild, Kopieren und
  Teilen dadurch nicht anklickbar, in der Lernlandkarte „Zurücksetzen". Dieselbe Zeile wie im
  Lernbuffet (`#bar{paddingRight = Umschalterbreite + 16}`).

## Mindmap: Neu, Speichern und Laden (seit v1076)

Die Mindmap war das letzte dieser Werkzeuge ohne eigene Dateien. Sie hat jetzt dieselben drei
Knöpfe wie Lernbuffet, Pinnwand, Begriffsnetz und Lernlandkarte, mit denselben Symbolen:

- **Neu** fragt nach und setzt auf ein einzelnes „Thema" zurück.
- **Sichern** schreibt `mindmap-JJJJ-MM-TT.json` (`{typ:'mindmap', d:…}`).
- **Laden** prüft die Datei **erst** und lässt die vorhandene Mindmap unangetastet, wenn darin
  keine steckt – auch Schriftgröße und Fettschrift bleiben dann, wie sie waren.

Tafel und Laden benutzen dieselbe Stelle (`mmUebernehmen`), damit die beiden Wege nicht
auseinanderlaufen.

**Die Leiste hätte das nicht mehr gefasst** – drei Knöpfe mehr, und sie läuft über. Sie kürzt
sich jetzt in Stufen, gemessen statt nach Gerätebreite geraten (wie die Pinnwand seit v1074):
**1.** alles mit Wort · **2.** „⟳ Ordnen" nur als Zeichen · **3.** „+ Unterpunkt"/„+ Nachbar"
werden zu „+ Unter"/„+ Neben" (zwei nackte „+" wären nicht zu unterscheiden) · **4.** die Farbe
wandert ins ⚙ · **5.** im kleinen Tafelobjekt auch Ordnen und Diktieren.
Im **⚙** stehen fest Schriftgröße und „📚 Begriffe" – was man einmal beim Vorbereiten einstellt.
Gemessen: iPad quer (1024) und hochkant (820) ohne Wischen, das Tafelobjekt (614) ebenfalls.

Dabei wieder in die bekannte Falle getreten: Der Aufklapper stand beim Laden offen, weil in
dieser Datei `[hidden]{display:none!important}` fehlte – `display:flex` schlägt sonst das
`hidden`-Attribut.

## Gleich hohe Knöpfe (seit v1077)

In **Lernbuffet**, **Pinnwand**, **Lernlandkarte**, **Begriffsnetz** und **Mindmap** sind jetzt
alle Knöpfe einer Leiste gleich hoch. Vorher bestimmte der Inhalt die Höhe: ein Knopf mit Wort
war so hoch wie seine Textzeile, einer mit bloßem Zeichen so hoch wie sein Bildchen. Besonders
der **Teilen-Knopf** fiel auf – im Begriffsnetz und in der Lernlandkarte war er mit 23 px
deutlich flacher als seine Nachbarn mit 29 bzw. 31 px.

Jede Leiste hat nun eine Mindesthöhe (`min-height` + `display:inline-flex`): 34 px im
Lernbuffet, 31 in der Lernlandkarte, 30 in der Pinnwand, 29 im Begriffsnetz, 28 in der Mindmap.
Die Werte unterscheiden sich, weil die Werkzeuge verschiedene Grundgrößen haben – **innerhalb**
einer Leiste ist jetzt alles gleich. Im Lernbuffet gibt `.ic` den Ton an: diese Knöpfe haben eine
feste `height:34px`, die sich von `min-height` nicht kleiner machen lässt.

## Schwebe-Vorschau (v1085)

Hält man den Apple Pencil dicht über die Tafel, ohne aufzusetzen, erscheint an der Stelle ein
Punkt in der Farbe und Dicke des gewählten Werkzeugs – beim Radierer der gestrichelte Kreis.
Einzuschalten unter *Einstellungen → Bedienen → Schwebe-Vorschau*; Geräteeinstellung, gehört
also nicht zum Projekt. Gilt für Stift, Marker und Radierer.

Der Punkt blendet in **einer halben Sekunde** weich ein (gemessen: 13 % nach 101 ms, 47 % nach
217 ms, voll nach 535 ms) und verschwindet **ohne Ausblenden** wieder – gleich, ob der Stift
weggeht, aufsetzt oder die Einstellung ausgeht (v1087). Das Verschwinden setzt 200 ms nach
der letzten Schwebemeldung ein; tiefer darf die Zahl nicht, weil im Protokoll des echten
iPads Lücken bis 67 ms zwischen zwei Schwebemeldungen stehen – bei 120 ms bliebe der Punkt
mitten im Schweben kurz weg. Ist das Einblenden fertig und der Stift ruhig, zeichnet die
Tafel **nicht** neu (gemessen: 0 Neuzeichnungen bei 20 gleichen Schwebemeldungen, 19 bei 20
Meldungen mit Bewegung).

Zwei Dinge stammen aus der Messung am iPad Pro (siehe `pentest.html`): Die **Neigung** des
Stifts meldet Safari beim Schweben nicht – dort stehen nur Nullen –, der Punkt bleibt darum
rund. Und das iPad führt während eines Strichs **zwei Stift-Zeiger** gleichzeitig: Schwebe-
Meldungen mit lauter Nullwerten laufen mitten hinein. Die Vorschau prüft deshalb nicht nur
`e.buttons`, sondern auch, ob gerade gezeichnet wird. Aus demselben Grund verschwindet der
Punkt über einen Zeitgeber statt über `pointerout`: das kommt verschachtelt und würde flackern.

## Stiftgeste: Doppeltipp mit der Spitze (v1083)

Im Einstellungsfenster unter **Bedienen** steht jetzt eine Auswahl **Stiftgeste**. Zwei kurze
Tipper mit der **Stiftspitze** auf die Tafel – dicht hintereinander (unter 0,38 s) und dicht
beieinander (unter 30 px) – schalten das Werkzeug um, ohne dass man zur Leiste greifen muss.
Zur Wahl stehen **nichts**, **Radierer ⇄ Stift** und **Marker ⇄ Stift**. Die Einstellung hängt am
Gerät (`tafel_ui`, Schlüssel `pdt`), nicht am Projekt.

Die beiden Punkte, die das Tippen auf der Tafel hinterlässt, nimmt die Geste selbst wieder
zurück: Bei jedem Tipper wird gezählt, wie viele Objekte dazugekommen sind, und genauso oft
läuft hinterher `undoStep()`. Ein einzelner Tipp setzt also weiterhin ganz normal einen Punkt.

Ausgelöst wird nur bei **Stift**, **Marker** und **Radierer** – im Auswahl-Modus bedeutet ein
Doppeltipp schon „Text bearbeiten“. Ein richtiger Strich, zwei langsame Tipper, der Finger und
zwei gleichzeitige Kontakte lösen nichts aus.

**Was nicht geht:** Das **Drücken** (Squeeze) und der **Doppeltipp am Stift selbst** beim Apple
Pencil Pro. Diese Gesten gehen über `UIPencilInteraction` nur an native Apps; Safari reicht sie
nicht an Webseiten weiter. Selbst die einfachere Barrel-Roll-Drehung liefert dort noch 0 – der
WebKit-Fehlerbericht 296943 dazu ist offen. Nachprüfbar mit **pentest.html**: Knopf
„Pencil Pro prüfen“ nennt die Eigenschaften, die ein PointerEvent hier mitbringt, und protokolliert
Druck, Neigung, Drehung, Schweben sowie jedes Ereignis, unter dem die Gesten auftauchen könnten.

## Notenlinien (v1078)

Ein neues Werkzeug unter **Diverses**: ein Notenblatt, auf das man Noten und Pausen setzt und
das sich abspielen lässt. Gedacht ist es für zwei Stellen im Lehrplan, die man einzeln zuschaltet.

- **Setzen:** über die **Klaviatur** am unteren Rand (weiße und schwarze Tasten, die schwarzen
  setzen gleich ein ♯) oder durch Antippen der Notenlinien – die Höhe des Tippens bestimmt den Ton.
  Jede neue Note hängt sich hinten an. Eine gesetzte Note antippen wählt sie aus; dann ändern die
  Knöpfe der Leiste ihren Wert, punktieren sie oder löschen sie.
- **Zeichenvorrat:** Noten von ganz bis Sechzehntel, punktiert, die passenden Pausen, ♯ ♭ ♮,
  Violin- und Bassschlüssel, die Taktarten 4/4 · 3/4 · 2/4 · 6/8 · 3/8 oder ganz ohne Takt.
  Dazu der **Haltebogen** (v1079): er verbindet die ausgewählte Note mit der nächsten **gleich
  hohen** zu einem Ton – beim Abspielen wird nur einmal angeschlagen, dafür so lange wie beide
  zusammen. Der Knopf ist nur dann bedienbar, wenn die beiden Noten wirklich denselben Ton haben.
  Für die Brüche ist das der Fall, in dem **über den Taktstrich hinweg** addiert wird.
  Die **Notenzeichen sind gezeichnet, nicht aus der Schrift geholt** – die Unicode-Zeichen
  U+1D15D ff. fehlen in den Systemschriften von macOS und iPadOS (nachgemessen: sie sind genau so
  breit wie das Ersatzkästchen). Die Knöpfe tragen deshalb dieselbe Zeichnung wie das Blatt.
  Nur die Schlüssel kommen aus der Schrift, werden aber nachgemessen und aufs System eingepasst.
- **Brüche (Mathematik 6):** Der Haken **Brüche** schreibt unter jede Note ihren Wert als Bruch
  (¼, ⅛, eine punktierte Viertel als ⅜) und über jeden Takt die **Summe** – grün mit Haken, wenn
  der Takt voll ist, sonst orange. Notenwerte sind damit ein Sachzusammenhang, in dem Brüche
  wirklich addiert werden.
- **Hertz (Physik 11):** Der Haken **Hertz** schreibt unter jede Note ihre Frequenz (a′ = 440 Hz).
  Ist zusätzlich eine Note ausgewählt, spannt sich ein Bogen zur vorhergehenden mit dem
  **Intervall**: Name, gemessenes Verhältnis der gleichstufigen Stimmung und daneben das reine
  Verhältnis – bei der Quinte also 1,498 gegenüber 3:2. Genau diese kleine Abweichung ist der
  Punkt, an dem sich über Stimmungen reden lässt.
- **Abspielen:** Der Klang entsteht im Browser (Grundton und drei Obertöne, kurzer Anschlag,
  langsames Ausklingen) und braucht keine Dateien, läuft also offline. Beim Abspielen wandert die
  Markierung mit. Tempo im ⚙ von ♩ = 40 bis 200. Auf dem iPad gibt Safari den Ton erst nach der
  ersten Berührung frei – das erste Antippen einer Taste schaltet ihn frei.
- **Mehrere Systeme:** Passt die Melodie nicht in eine Zeile, läuft sie in der nächsten weiter;
  das Blatt wird dann scrollbar. Die Notengröße kommt aus **A− / A+**, nicht aus der Fensterhöhe –
  sonst schrumpfen die Noten, sobald eine Zeile mehr nötig wäre. Nach oben begrenzt nur, dass ein
  System immer ganz ins Blatt passen muss (wichtig im kleinen Tafelobjekt).
- **Bild für die Tafel** wird selbst gezeichnet statt vom Bildschirm genommen, damit auch die
  unteren Systeme mitkommen, wenn das Blatt länger ist als das Fenster.
- **Teilen** gibt das Notenblatt als QR-Code weiter (ein kurzes Stück Musik bleibt deutlich unter
  der Grenze); in der geteilten Fassung bleiben Abspielen, die beiden Haken und die Klaviatur zum
  Ausprobieren, alles zum Bearbeiten ist ausgeblendet.
- Die Leiste kürzt sich in vier Stufen, wenn der Platz knapp wird: zuerst wandern die Vorzeichen
  ins ⚙, dann Neu/Sichern/Laden, zuletzt das Zurücknehmen. Die Notenwerte, die Pause und das
  Löschen bleiben in jedem Fall vorn.

**Seit v1081** ist das Symbol nur noch die Achtelnote ohne Notenlinien, und das Werkzeug steht
als letzter Eintrag im 5 × 5-Raster der Gruppe *Diverses*.

**Seit v1082** lässt es sich auch als **Aktivität** in **Lernbuffet** und **Lernlandkarte**
anhängen (Gruppe Diverses), und das Kanten-Skript gegen die iPadOS-Statusleiste ist die
erprobte Fassung aus den übrigen Werkzeugen – die alte legte den Streifen über die obere
Hälfte der Knopfleiste, statt den Inhalt darunter zu schieben.

## Grenzen

- Mikrofon (Lärmampel) nur über https, nicht beim direkten Öffnen der Datei (`file://`).
- Eingebettete Seiten lassen sich nicht ins PDF exportieren (nur Annotationen darauf).
