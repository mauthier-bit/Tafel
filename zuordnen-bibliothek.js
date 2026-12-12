/* Aufgabensammlung für das Zuordnungswerkzeug (paarweise Zuordnung)
   -----------------------------------------------------------------
   Jede Gruppe liefert Paare aus linker und rechter Karte.
   Aufbau: { j:Jahrgangsstufe, g:Themenbereich, paare:[[links, rechts], …] }
   Die Funktionsgraphen stecken in funktionen-bibliothek.js; beide Quellen
   werden im Zuordnungswerkzeug gemeinsam angeboten.
*/
(function(){
"use strict";
const G=[

/* ---------- Mathematik 6: Brüche ---------- */
{ j:6, g:'Bruch und Dezimalbruch', paare:[
 ['1/2','0,5'], ['1/4','0,25'], ['3/4','0,75'], ['1/5','0,2'], ['2/5','0,4'],
 ['1/8','0,125'], ['3/8','0,375'], ['1/10','0,1'], ['7/10','0,7'], ['1/20','0,05'],
 ['1/3','0,333…'], ['2/3','0,666…'], ['9/10','0,9'], ['5/8','0,625'] ] },

{ j:6, g:'Brüche erweitern und kürzen', paare:[
 ['1/2','4/8'], ['2/3','8/12'], ['3/4','9/12'], ['1/5','3/15'], ['5/6','10/12'],
 ['3/8','6/16'], ['2/7','6/21'], ['4/9','12/27'], ['3/5','12/20'], ['7/8','21/24'] ] },

{ j:6, g:'Unechter Bruch und gemischte Zahl', paare:[
 ['7/2','3 1/2'], ['11/4','2 3/4'], ['5/3','1 2/3'], ['9/2','4 1/2'], ['17/5','3 2/5'],
 ['13/6','2 1/6'], ['22/7','3 1/7'], ['15/4','3 3/4'], ['8/3','2 2/3'], ['19/8','2 3/8'] ] },

/* ---------- Potenzterme: gleiche Sorte Aufgabe, über die Jahrgangsstufen hinweg ---------- */
{ j:5, g:'Potenzterme', paare:[
 ['2 · 2 · 2','2³'], ['5 · 5','5²'], ['10 · 10 · 10 · 10','10⁴'], ['3 · 3 · 3 · 3','3⁴'],
 ['2⁵','32'], ['3⁴','81'], ['10³','1000'], ['4³','64'], ['2⁶','64'], ['5³','125'] ] },

{ j:6, g:'Potenzterme', paare:[
 ['2⁻¹','1/2'], ['10⁻²','0,01'], ['10⁻³','0,001'], ['(1/2)³','1/8'], ['(2/3)²','4/9'],
 ['0,1²','0,01'], ['(3/4)²','9/16'], ['5⁻¹','1/5'], ['(1/10)²','0,01'], ['(0,5)²','0,25'] ] },

{ j:7, g:'Potenzterme', paare:[
 ['a³ · a²','a⁵'], ['x⁵ : x²','x³'], ['(a²)³','a⁶'], ['a² · b²','(a · b)²'],
 ['(2a)³','8a³'], ['x · x⁴','x⁵'], ['(x³)²','x⁶'], ['2³ · 2⁴','2⁷'],
 ['(3x)²','9x²'], ['a⁷ : a⁷','1'] ] },

{ j:8, g:'Potenzterme', paare:[
 ['x⁻²','1/x²'], ['(x³)⁻¹','1/x³'], ['a⁰','1'], ['3x⁻¹','3/x'],
 ['(2/x)²','4/x²'], ['x³ : x⁵','1/x²'], ['(x⁻¹)⁻¹','x'], ['2⁻³','1/8'],
 ['(a/b)⁻¹','b/a'], ['x⁻¹ · x⁴','x³'] ] },

{ j:9, g:'Potenzterme', paare:[
 ['x^(1/2)','√x'], ['x^(1/3)','∛x'], ['x^(3/2)','√(x³)'], ['8^(1/3)','2'],
 ['16^(3/4)','8'], ['25^(1/2)','5'], ['27^(2/3)','9'], ['x^(1/2) · x^(1/2)','x'],
 ['(√x)³','x^(3/2)'], ['100^(1/2)','10'] ] },

/* ---------- Mathematik 8: Bruchterme ---------- */
{ j:8, g:'Bruchterme kürzen und umformen', paare:[
 ['6x / (3x)','2'],
 ['(4a) / (2a)','2'],
 ['x² / x','x'],
 ['(3x + 6) / 3','x + 2'],
 ['(x² − 4) / (x + 2)','x − 2'],
 ['(5x) / x²','5 / x'],
 ['(x + 1) / (2x + 2)','1/2'],
 ['(3a²b) / (6ab)','a / 2'],
 ['1/x + 2/x','3 / x'],
 ['1/x − 1/(2x)','1 / (2x)'],
 ['1/2 + 1/x','(x + 2) / (2x)'],
 ['(a/b) · (b/a)','1'],
 ['(2/x) · (x/3)','2/3'],
 ['(1/x) : (2/x)','1/2'],
 ['(x² − 9) / (x − 3)','x + 3'],
 ['2 / (x + 1) + 3 / (x + 1)','5 / (x + 1)'] ] },

/* ---------- Mathematik 9: Wurzelterme ---------- */
{ j:9, g:'Wurzelterme vereinfachen', paare:[
 ['√50','5√2'],
 ['√12','2√3'],
 ['√72','6√2'],
 ['√45','3√5'],
 ['√8 + √2','3√2'],
 ['√18 − √2','2√2'],
 ['√3 · √12','6'],
 ['√2 · √8','4'],
 ['(√5)²','5'],
 ['(2√3)²','12'],
 ['3√2 · 2√2','12'],
 ['1 / √2','√2 / 2'],
 ['√(9/16)','3/4'],
 ['√(a²)','|a|'],
 ['√20 + √5','3√5'],
 ['√6 · √6','6'] ] },

/* ---------- Mathematik 10: Logarithmusterme ---------- */
{ j:10, g:'Logarithmusterme', paare:[
 ['log₂(8)','3'],
 ['log₂(16)','4'],
 ['log₂(32)','5'],
 ['log₂(1)','0'],
 ['log₂(2)','1'],
 ['log₃(9)','2'],
 ['log₃(27)','3'],
 ['log₅(25)','2'],
 ['log₁₀(1000)','3'],
 ['log₁₀(10⁶)','6'],
 ['log₁₀(0,1)','−1'],
 ['log₂(1/2)','−1'],
 ['log₂(1/8)','−3'],
 ['log₄(2)','0,5'],
 ['log₂(2⁵)','5'],
 ['log₇(49)','2'] ] },

/* ---------- Mathematik 7: Zahlenrätsel und Gleichungen ---------- */
{ j:7, g:'Zahlenrätsel und Gleichungen', paare:[
 ['Das Dreifache einer Zahl, vermindert um 5, ergibt 16.','3x − 5 = 16'],
 ['Addiert man zu einer Zahl 8, so erhält man das Doppelte der Zahl.','x + 8 = 2x'],
 ['Die Hälfte einer Zahl, vermehrt um 7, ergibt 12.','x : 2 + 7 = 12'],
 ['Vermindert man das Fünffache einer Zahl um 9, so erhält man 31.','5x − 9 = 31'],
 ['Das Doppelte der um 3 vergrößerten Zahl ergibt 20.','2 · (x + 3) = 20'],
 ['Eine Zahl und ihr Nachfolger ergeben zusammen 45.','x + (x + 1) = 45'],
 ['Ein Viertel einer Zahl ist um 6 kleiner als die Zahl.','x : 4 = x − 6'],
 ['Subtrahiert man 12 vom Dreifachen einer Zahl, so erhält man die Zahl selbst.','3x − 12 = x'],
 ['Das Siebenfache einer Zahl ist genauso groß wie die um 24 vergrößerte Zahl.','7x = x + 24'],
 ['Zwei aufeinanderfolgende gerade Zahlen ergeben zusammen 38.','x + (x + 2) = 38'],
 ['Vergrößert man eine Zahl um ihr Doppeltes, so erhält man 27.','x + 2x = 27'],
 ['Nimmt man von einer Zahl 4 weg und verdoppelt danach, erhält man 18.','2 · (x − 4) = 18'],
 ['Ein Drittel einer Zahl und 5 ergeben zusammen die halbe Zahl.','x : 3 + 5 = x : 2'],
 ['Das um 6 verminderte Vierfache einer Zahl ist 30.','4x − 6 = 30'] ] },

/* ---------- Mathematik 7: Terme umformen ---------- */
{ j:7, g:'Term und umgeformter Term', paare:[
 ['3 · (x + 4)','3x + 12'],
 ['2 · (5x − 3)','10x − 6'],
 ['x + x + x','3x'],
 ['4x + 2x − x','5x'],
 ['(x + 3)²','x² + 6x + 9'],
 ['(x − 5)²','x² − 10x + 25'],
 ['(x + 4) · (x − 4)','x² − 16'],
 ['5x + 10','5 · (x + 2)'],
 ['a · a · a','a³'],
 ['2a + 3b + 4a − b','6a + 2b'],
 ['−(x − 7)','−x + 7'],
 ['x · x + 2 · x · 3','x² + 6x'],
 ['6x − 3 · (x − 2)','3x + 6'],
 ['(2x)²','4x²'] ] },

/* ---------- Mathematik 7: Vierecke und ihre Symmetrie ----------
   In Klammern steht jeweils, dass die allgemeine Form gemeint ist: Ein Quadrat ist
   ja auch ein Rechteck, hat aber vier Symmetrieachsen statt zwei. Ohne diesen Zusatz
   wäre die Zuordnung nicht eindeutig. */
{ j:7, g:'Vierecke: Art und Symmetrie', paare:[
 ['Quadrat','achsensymmetrisch zu vier Achsen, außerdem punktsymmetrisch'],
 ['Rechteck (kein Quadrat)','achsensymmetrisch zu zwei Achsen durch die Seitenmitten, außerdem punktsymmetrisch'],
 ['Raute (kein Quadrat)','achsensymmetrisch zu beiden Diagonalen, außerdem punktsymmetrisch'],
 ['Parallelogramm (kein Rechteck, keine Raute)','nur punktsymmetrisch, keine Symmetrieachse'],
 ['gleichschenkliges Trapez (kein Parallelogramm)','eine Symmetrieachse durch die Mitten der beiden parallelen Seiten, nicht punktsymmetrisch'],
 ['Drachenviereck (keine Raute)','eine Symmetrieachse – eine der beiden Diagonalen, nicht punktsymmetrisch'],
 ['Trapez mit ungleich langen Schenkeln','weder achsen- noch punktsymmetrisch'] ] },

/* ---------- Distributivgesetz: über drei Jahrgangsstufen hinweg dieselbe Idee ---------- */
{ j:5, g:'Distributivgesetz (ganze Zahlen)', paare:[
 ['7 · (20 + 3)','7 · 20 + 7 · 3'],
 ['4 · (50 + 6)','4 · 50 + 4 · 6'],
 ['6 · (40 + 5)','6 · 40 + 6 · 5'],
 ['9 · (30 − 2)','9 · 30 − 9 · 2'],
 ['8 · (100 − 7)','8 · 100 − 8 · 7'],
 ['12 · (10 + 9)','12 · 10 + 12 · 9'],
 ['(12 + 5) · 3','12 · 3 + 5 · 3'],
 ['(20 − 4) · 7','20 · 7 − 4 · 7'],
 ['25 · (8 + 4)','25 · 8 + 25 · 4'],
 ['7 · 102','7 · 100 + 7 · 2'],
 ['6 · 98','6 · 100 − 6 · 2'],
 ['5 · (10 + 4 + 2)','5 · 10 + 5 · 4 + 5 · 2'],
 ['3 · (20 + 6 + 1)','3 · 20 + 3 · 6 + 3 · 1'],
 ['2 · (30 + 8 + 5)','2 · 30 + 2 · 8 + 2 · 5'] ] },

{ j:6, g:'Distributivgesetz (Brüche und Dezimalzahlen)', paare:[
 ['1/2 · (8 + 6)','1/2 · 8 + 1/2 · 6'],
 ['2/3 · (9 + 3)','2/3 · 9 + 2/3 · 3'],
 ['3/4 · (8 − 4)','3/4 · 8 − 3/4 · 4'],
 ['4/5 · (15 + 5)','4/5 · 15 + 4/5 · 5'],
 ['(3/5 + 1/5) · 10','3/5 · 10 + 1/5 · 10'],
 ['0,5 · (12 + 4)','0,5 · 12 + 0,5 · 4'],
 ['0,2 · (30 + 15)','0,2 · 30 + 0,2 · 15'],
 ['1,5 · (10 − 2)','1,5 · 10 − 1,5 · 2'],
 ['0,1 · (70 − 20)','0,1 · 70 − 0,1 · 20'],
 ['2,5 · (1,2 + 0,8)','2,5 · 1,2 + 2,5 · 0,8'],
 ['(0,4 + 0,6) · 7','0,4 · 7 + 0,6 · 7'],
 ['0,25 · (40 + 8 + 4)','0,25 · 40 + 0,25 · 8 + 0,25 · 4'],
 ['1/3 · (6 + 9 + 3)','1/3 · 6 + 1/3 · 9 + 1/3 · 3'],
 ['1,2 · (5 + 10 + 20)','1,2 · 5 + 1,2 · 10 + 1,2 · 20'] ] },

{ j:7, g:'Distributivgesetz (Terme)', paare:[
 ['4 · (x + 5)','4x + 20'],
 ['7 · (2x − 3)','14x − 21'],
 ['(y + 8) · 5','5y + 40'],
 ['−3 · (x − 2)','−3x + 6'],
 ['x · (x + 7)','x² + 7x'],
 ['2a · (3a + 4)','6a² + 8a'],
 ['x · (4x − 7)','4x² − 7x'],
 ['5 · (2x + 3y)','10x + 15y'],
 ['8 · (3x − 2y)','24x − 16y'],
 ['1/2 · (6x + 10)','3x + 5'],
 ['a · (b + c + d)','ab + ac + ad'],
 ['2 · (x + 3y + 4)','2x + 6y + 8'],
 ['4 · (a + b + 2c)','4a + 4b + 8c'],
 ['3x · (x + 2y + 5)','3x² + 6xy + 15x'] ] },

/* ---------- Mathematik 8: binomische Formeln ---------- */
{ j:8, g:'Binomische Formeln: ausmultiplizieren', paare:[
 ['(a + 2)²','a² + 4a + 4'],
 ['(x + 5)²','x² + 10x + 25'],
 ['(y − 3)²','y² − 6y + 9'],
 ['(a − 7)²','a² − 14a + 49'],
 ['(2a + 1)²','4a² + 4a + 1'],
 ['(3x − 2)²','9x² − 12x + 4'],
 ['(2a + b)²','4a² + 4ab + b²'],
 ['(x − 2y)²','x² − 4xy + 4y²'],
 ['(a + b)(a − b)','a² − b²'],
 ['(x + 6)(x − 6)','x² − 36'],
 ['(2x + 3)(2x − 3)','4x² − 9'],
 ['(5 + a)(5 − a)','25 − a²'],
 ['(3a + 4b)(3a − 4b)','9a² − 16b²'],
 ['(x + 1/2)²','x² + x + 1/4'] ] },

{ j:8, g:'Binomische Formeln: faktorisieren', paare:[
 ['a² + 4a + 4','(a + 2)²'],
 ['x² + 10x + 25','(x + 5)²'],
 ['y² − 6y + 9','(y − 3)²'],
 ['a² − 14a + 49','(a − 7)²'],
 ['4a² + 4a + 1','(2a + 1)²'],
 ['9x² − 12x + 4','(3x − 2)²'],
 ['x² − 4xy + 4y²','(x − 2y)²'],
 ['x² − 9','(x + 3)(x − 3)'],
 ['x² − 36','(x + 6)(x − 6)'],
 ['4x² − 25','(2x + 5)(2x − 5)'],
 ['49 − a²','(7 + a)(7 − a)'],
 ['9a² − 16b²','(3a + 4b)(3a − 4b)'],
 ['a² + 2ab + b²','(a + b)²'],
 ['x² − 2x + 1','(x − 1)²'] ] },

/* ---------- Mathematik 9: teilweises Wurzelziehen ---------- */
{ j:9, g:'Teilweises Wurzelziehen (Zahlen)', paare:[
 ['√8','2√2'],
 ['√18','3√2'],
 ['√20','2√5'],
 ['√27','3√3'],
 ['√32','4√2'],
 ['√48','4√3'],
 ['√75','5√3'],
 ['√98','7√2'],
 ['√108','6√3'],
 ['√128','8√2'],
 ['√147','7√3'],
 ['√162','9√2'],
 ['√200','10√2'],
 ['√300','10√3'],
 ['2√50','10√2'],
 ['3√12','6√3'] ] },

{ j:9, g:'Teilweises Wurzelziehen mit Variablen (a, x ≥ 0)', paare:[
 ['√(a³)','a√a'],
 ['√(x⁵)','x²√x'],
 ['√(a⁷)','a³√a'],
 ['√(4a²)','2a'],
 ['√(25x⁴)','5x²'],
 ['√(9x³)','3x√x'],
 ['√(a²b)','a√b'],
 ['√(x⁴y)','x²√y'],
 ['√(8a³)','2a√(2a)'],
 ['√(18x³)','3x√(2x)'],
 ['√(12a²)','2a√3'],
 ['√(50x²)','5x√2'],
 ['√(a³b²)','ab√a'],
 ['√(27x⁵)','3x²√(3x)'] ] },

/* ---------- Mathematik 10: Logarithmusgesetze ---------- */
{ j:10, g:'Logarithmusgesetze', paare:[
 ['log(a · b)','log(a) + log(b)'],
 ['log(a / b)','log(a) − log(b)'],
 ['log(aⁿ)','n · log(a)'],
 ['log(√a)','0,5 · log(a)'],
 ['log(1/a)','−log(a)'],
 ['log₂(8 · 4)','5'],
 ['log₂(32 / 4)','3'],
 ['log₃(9²)','4'],
 ['log(100 · 1000)','5'],
 ['log₂(√8)','1,5'],
 ['ln(e)','1'],
 ['ln(1)','0'],
 ['ln(e³)','3'],
 ['ln(1/e)','−1'],
 ['log₁₀(10ˣ)','x'],
 ['2^(log₂(7))','7'] ] },

/* ---------- Physik: Einheiten umrechnen ---------- */
{ f:'Ph', j:7, g:'Dichte: g/cm³, kg/dm³ und kg/m³', paare:[
 ['1 g/cm³','1000 kg/m³'],
 ['2,7 g/cm³','2700 kg/m³'],
 ['7,8 g/cm³','7800 kg/m³'],
 ['0,92 g/cm³','920 kg/m³'],
 ['11,3 g/cm³','11300 kg/m³'],
 ['19,3 g/cm³','19300 kg/m³'],
 ['13,6 g/cm³','13600 kg/m³'],
 ['0,8 g/cm³','800 kg/m³'],
 ['2,5 g/cm³','2500 kg/m³'],
 ['0,0013 g/cm³','1,3 kg/m³'],
 ['5 g/cm³','5 kg/dm³'],
 ['3,2 kg/dm³','3200 kg/m³'],
 ['850 kg/m³','0,85 g/cm³'],
 ['1500 g/dm³','1,5 kg/dm³'] ] },

{ f:'Ph', j:8, g:'Geschwindigkeit: km/h und m/s', paare:[
 ['36 km/h','10 m/s'],
 ['72 km/h','20 m/s'],
 ['18 km/h','5 m/s'],
 ['90 km/h','25 m/s'],
 ['108 km/h','30 m/s'],
 ['54 km/h','15 m/s'],
 ['3,6 km/h','1 m/s'],
 ['1,8 km/h','0,5 m/s'],
 ['100 km/h','rund 27,8 m/s'],
 ['12 m/s','43,2 km/h'],
 ['2,5 m/s','9 km/h'],
 ['0,2 m/s','0,72 km/h'],
 ['50 m/s','180 km/h'],
 ['8 m/s','28,8 km/h'] ] },

{ f:'Ph', j:9, g:'Temperatur: °C und K', paare:[
 ['0 °C','273,15 K'],
 ['100 °C','373,15 K'],
 ['20 °C','293,15 K'],
 ['25 °C','298,15 K'],
 ['37 °C','310,15 K'],
 ['10 °C','283,15 K'],
 ['−18 °C','255,15 K'],
 ['−40 °C','233,15 K'],
 ['1000 °C','1273,15 K'],
 ['−273,15 °C','0 K'],
 ['300 K','26,85 °C'],
 ['500 K','226,85 °C'],
 ['77 K','−196,15 °C'],
 ['4,2 K','−268,95 °C'] ] },

{ f:'Ph', j:9, g:'Energie: J und kWh', paare:[
 ['1 kWh','3,6 MJ'],
 ['2 kWh','7,2 MJ'],
 ['0,5 kWh','1,8 MJ'],
 ['10 kWh','36 MJ'],
 ['3 kWh','10,8 MJ'],
 ['5 kWh','18 MJ'],
 ['20 kWh','72 MJ'],
 ['100 kWh','360 MJ'],
 ['2,5 kWh','9 MJ'],
 ['0,1 kWh','360000 J'],
 ['0,25 kWh','900000 J'],
 ['1,5 kWh','5400000 J'],
 ['36000 J','0,01 kWh'],
 ['720000 J','0,2 kWh'] ] },

{ f:'Ph', j:9, g:'Ladung: C, Ah und mAh', paare:[
 ['1 Ah','3600 C'],
 ['2 Ah','7200 C'],
 ['10 Ah','36000 C'],
 ['4,5 Ah','16200 C'],
 ['0,25 Ah','900 C'],
 ['0,05 Ah','180 C'],
 ['1 mAh','3,6 C'],
 ['100 mAh','360 C'],
 ['500 mAh','1800 C'],
 ['5000 mAh','18000 C'],
 ['3000 mAh','3 Ah'],
 ['1500 mAh','1,5 Ah'],
 ['2500 mAh','2,5 Ah'],
 ['0,8 Ah','800 mAh'] ] },

/* ---------- Physik: gültige Ziffern (Taschenrechnerwert → sinnvoll gerundet) ---------- */
{ f:'Ph', j:7, g:'Gültige Ziffern', paare:[
 ['8,3741 m (3 gültige Ziffern)','8,37 m'],
 ['12,4567 cm (4 gültige Ziffern)','12,46 cm'],
 ['0,004567 kg (2 gültige Ziffern)','0,0046 kg'],
 ['2,3049 g/cm³ (3 gültige Ziffern)','2,30 g/cm³'],
 ['145,82 g (4 gültige Ziffern)','145,8 g'],
 ['7,0952 L (3 gültige Ziffern)','7,10 L'],
 ['0,07846 m³ (2 gültige Ziffern)','0,078 m³'],
 ['36,249 mm (3 gültige Ziffern)','36,2 mm'],
 ['1,8356 kg (2 gültige Ziffern)','1,8 kg'],
 ['0,51283 L (3 gültige Ziffern)','0,513 L'] ] },

{ f:'Ph', j:8, g:'Gültige Ziffern', paare:[
 ['23,4567 m/s (3 gültige Ziffern)','23,5 m/s'],
 ['0,082345 kWh (2 gültige Ziffern)','0,082 kWh'],
 ['1234,7 J (3 gültige Ziffern)','1,23 · 10³ J'],
 ['96,049 km/h (4 gültige Ziffern)','96,05 km/h'],
 ['0,0039876 kWh (3 gültige Ziffern)','0,00399 kWh'],
 ['15,996 m/s (3 gültige Ziffern)','16,0 m/s'],
 ['847,32 J (2 gültige Ziffern)','8,5 · 10² J'],
 ['3,6049 kJ (3 gültige Ziffern)','3,60 kJ'],
 ['0,74851 kW (3 gültige Ziffern)','0,749 kW'],
 ['58,347 km/h (2 gültige Ziffern)','58 km/h'] ] },

{ f:'Ph', j:9, g:'Gültige Ziffern', paare:[
 ['0,23456 A (3 gültige Ziffern)','0,235 A'],
 ['229,87 V (4 gültige Ziffern)','229,9 V'],
 ['4,7051 Ω (3 gültige Ziffern)','4,71 Ω'],
 ['0,0062849 A (2 gültige Ziffern)','0,0063 A'],
 ['1498,6 Ω (3 gültige Ziffern)','1,50 · 10³ Ω'],
 ['12,0049 V (4 gültige Ziffern)','12,00 V'],
 ['0,98765 W (2 gültige Ziffern)','0,99 W'],
 ['36,452 °C (3 gültige Ziffern)','36,5 °C'],
 ['4186,8 J/(kg·K) (3 gültige Ziffern)','4,19 · 10³ J/(kg·K)'],
 ['0,00049982 F (2 gültige Ziffern)','5,0 · 10⁻⁴ F'] ] },

{ f:'Ph', j:11, g:'Gültige Ziffern', paare:[
 ['9,80665 m/s² (3 gültige Ziffern)','9,81 m/s²'],
 ['299792458 m/s (4 gültige Ziffern)','2,998 · 10⁸ m/s'],
 ['6,67430 · 10⁻¹¹ N·m²/kg² (3 gültige Ziffern)','6,67 · 10⁻¹¹ N·m²/kg²'],
 ['1,602176634 · 10⁻¹⁹ C (3 gültige Ziffern)','1,60 · 10⁻¹⁹ C'],
 ['6,62607015 · 10⁻³⁴ J·s (4 gültige Ziffern)','6,626 · 10⁻³⁴ J·s'],
 ['0,000123456 s (3 gültige Ziffern)','1,23 · 10⁻⁴ s'],
 ['54321 N (2 gültige Ziffern)','5,4 · 10⁴ N'],
 ['1,00794 u (3 gültige Ziffern)','1,01 u'],
 ['0,0909091 kg (3 gültige Ziffern)','0,0909 kg'],
 ['7,6543 · 10⁵ Pa (2 gültige Ziffern)','7,7 · 10⁵ Pa'] ] },

{ f:'Ph', j:7, g:'Gültige Ziffern (ohne Einheiten)', paare:[
 ['5,6789 (3 gültige Ziffern)','5,68'],
 ['0,012345 (2 gültige Ziffern)','0,012'],
 ['19,9876 (4 gültige Ziffern)','19,99'],
 ['3,0049 (3 gültige Ziffern)','3,00'],
 ['0,99499 (2 gültige Ziffern)','0,99'],
 ['7,8912 (2 gültige Ziffern)','7,9'],
 ['0,0070513 (3 gültige Ziffern)','0,00705'],
 ['249,51 (3 gültige Ziffern)','2,50 · 10²'],
 ['0,66666 (4 gültige Ziffern)','0,6667'],
 ['98765 (3 gültige Ziffern)','9,88 · 10⁴'],
 ['1,0049 (4 gültige Ziffern)','1,005'],
 ['0,00098765 (2 gültige Ziffern)','9,9 · 10⁻⁴'],
 ['45,678 (1 gültige Ziffer)','5 · 10¹'],
 ['0,04321 (1 gültige Ziffer)','0,04'] ] },

/* ---------- Physik: Staustufenmodell (elektrisch <-> mechanisch) ----------
   Passt zum Werkzeug staustufen.html. Die Fassung fuer die 9. Jahrgangsstufe enthaelt
   zusaetzlich die Begriffe zu Spannung, Energie und Leistung. */
{ f:'Ph', j:8, g:'Staustufenmodell: elektrisch und mechanisch', paare:[
 ['elektrische Ladung Q','Wassermenge in Litern'],
 ['elektrischer Strom','fließendes Wasser'],
 ['Stromstärke I','Durchfluss in Litern je Sekunde'],
 ['Spannungsquelle (Batterie)','Pumpe'],
 ['Pluspol','Ende mit dem höchsten Wasserstand'],
 ['Minuspol','Ende mit dem tiefsten Wasserstand'],
 ['Widerstand','Engstelle in der Rinne'],
 ['großer Widerstand','schmaler Spalt an der Engstelle'],
 ['kleiner Widerstand','breiter Spalt an der Engstelle'],
 ['Leitung','Rinne'],
 ['Verbraucher','Wasserrad'],
 ['geöffneter Schalter','Sperre quer in der Rinne'],
 ['geschlossener Stromkreis','geschlossener Wasserkreislauf'],
 ['Kurzschluss','Rinne ohne jede Engstelle'],
 ['Amperemeter','Wasserzähler in der Rinne'],
 ['Reihenschaltung','mehrere Engstellen hintereinander'],
 ['Parallelschaltung','Rinne teilt sich in mehrere Zweige'],
 ['Die Stromstärke ist überall gleich groß.','Durch jede Stelle fließt gleich viel Wasser je Sekunde.'],
 ['An der Verzweigung teilt sich der Strom.','An der Verzweigung teilt sich der Durchfluss.'] ] },

{ f:'Ph', j:9, g:'Staustufenmodell: elektrisch und mechanisch', paare:[
 ['elektrische Ladung Q','Wassermenge in Litern'],
 ['elektrischer Strom','fließendes Wasser'],
 ['Stromstärke I','Durchfluss in Litern je Sekunde'],
 ['Spannungsquelle (Batterie)','Pumpe'],
 ['Pluspol','Ende mit dem höchsten Wasserstand'],
 ['Minuspol','Ende mit dem tiefsten Wasserstand'],
 ['Widerstand','Engstelle in der Rinne'],
 ['großer Widerstand','schmaler Spalt an der Engstelle'],
 ['kleiner Widerstand','breiter Spalt an der Engstelle'],
 ['Leitung','Rinne'],
 ['Verbraucher','Wasserrad'],
 ['geöffneter Schalter','Sperre quer in der Rinne'],
 ['geschlossener Stromkreis','geschlossener Wasserkreislauf'],
 ['Kurzschluss','Rinne ohne jede Engstelle'],
 ['Amperemeter','Wasserzähler in der Rinne'],
 ['Reihenschaltung','mehrere Engstellen hintereinander'],
 ['Parallelschaltung','Rinne teilt sich in mehrere Zweige'],
 ['Die Stromstärke ist überall gleich groß.','Durch jede Stelle fließt gleich viel Wasser je Sekunde.'],
 ['An der Verzweigung teilt sich der Strom.','An der Verzweigung teilt sich der Durchfluss.'],
 ['Spannung U','Höhenunterschied der Wasserspiegel'],
 ['Spannung der Quelle U₀','Förderhöhe der Pumpe'],
 ['Spannung an einem Widerstand','Stufe an der Engstelle'],
 ['Voltmeter','Höhenmessgerät zwischen zwei Stellen'],
 ['elektrische Energie','Energie des gehobenen Wassers'],
 ['Spannung = Energie je Ladung','Höhe = Energie je Liter Wasser'],
 ['elektrische Leistung P','Energie je Sekunde am Wasserrad'],
 ['Die Teilspannungen ergeben zusammen U₀.','Die Stufen ergeben zusammen die Förderhöhe.'] ] },

];

/* ---------- Gruppenaufgaben: ein Feld, mehrere Karten ----------
   Hier gehören mehrere Situationen zu demselben Urnenmodell – als Paare wären sie
   nicht eindeutig zuzuordnen, deshalb stehen sie als Gruppe (Feld + Karten). */
/* ---------- Kleine Bilder für die Induktionsaufgabe (Physik 10) ----------
   Alle Bilder liegen auf derselben Fläche (200 x 120) und bestehen aus
   wenigen Bausteinen: Induktionsspule mit Messgerät, Stabmagnet, Leiter-
   schlaufe, homogenes Feld, gerade und gebogene Pfeile.                    */
const IF={ rot:'#dc2626', blau:'#2563eb', lin:'#1f2430', grau:'#8d97a6', feld:'#7c9bd1' };
function ibild(inner){
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120">'+
    '<rect width="200" height="120" fill="#ffffff"/>'+
    '<g font-family="-apple-system,Helvetica,Arial,sans-serif" font-size="11" fill="'+IF.lin+'">'+
    inner+'</g></svg>');
}
function ipfeil(x1,y1,x2,y2,col,bd){
  const c=col||IF.lin, w=bd||2.2, a=Math.atan2(y2-y1,x2-x1), s=8;
  return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>'+
    '<path d="M'+x2+' '+y2+' L'+(x2-Math.cos(a-0.45)*s)+' '+(y2-Math.sin(a-0.45)*s)+
    ' L'+(x2-Math.cos(a+0.45)*s)+' '+(y2-Math.sin(a+0.45)*s)+' z" fill="'+c+'"/>';
}
function idreh(cx,cy,r,col){                 /* gebogener Pfeil (Drehung) */
  const c=col||IF.lin, a0=-2.5, a1=-0.5;
  const x0=cx+Math.cos(a0)*r, y0=cy+Math.sin(a0)*r, x1=cx+Math.cos(a1)*r, y1=cy+Math.sin(a1)*r;
  const vx=cx+Math.cos(a1-0.22)*r, vy=cy+Math.sin(a1-0.22)*r;
  return '<path d="M'+x0+' '+y0+' A'+r+' '+r+' 0 0 1 '+x1+' '+y1+'" fill="none" stroke="'+c+'" stroke-width="2.2"/>'+
    ipfeil(vx,vy,x1,y1,c,2.2);
}
function ispule(cx,cy,senk){                 /* Induktionsspule mit Messgerät */
  let s=''; const n=4;
  if(senk){ for(let i=0;i<n;i++) s+='<ellipse cx="'+cx+'" cy="'+(cy-24+i*16)+'" rx="22" ry="7" fill="none" stroke="'+IF.lin+'" stroke-width="2.4"/>';
    s+='<path d="M'+(cx+22)+' '+(cy-24)+' H'+(cx+40)+' V'+(cy+6)+'" fill="none" stroke="'+IF.lin+'" stroke-width="1.4"/>'+
       '<path d="M'+(cx+22)+' '+(cy+24)+' H'+(cx+34)+' V'+(cy+22)+'" fill="none" stroke="'+IF.lin+'" stroke-width="1.4"/>'+
       '<circle cx="'+(cx+40)+'" cy="'+(cy+14)+'" r="9" fill="#fff" stroke="'+IF.lin+'" stroke-width="1.6"/>'+
       '<text x="'+(cx+40)+'" y="'+(cy+18)+'" text-anchor="middle" font-size="10" font-weight="700">V</text>';
  } else { for(let i=0;i<n;i++) s+='<ellipse cx="'+(cx-24+i*16)+'" cy="'+cy+'" rx="7" ry="22" fill="none" stroke="'+IF.lin+'" stroke-width="2.4"/>';
    s+='<path d="M'+(cx-24)+' '+(cy+22)+' V'+(cy+34)+' H'+(cx+8)+'" fill="none" stroke="'+IF.lin+'" stroke-width="1.4"/>'+
       '<path d="M'+(cx+24)+' '+(cy+22)+' V'+(cy+34)+' H'+(cx+18)+'" fill="none" stroke="'+IF.lin+'" stroke-width="1.4"/>'+
       '<circle cx="'+(cx+13)+'" cy="'+(cy+34)+'" r="9" fill="#fff" stroke="'+IF.lin+'" stroke-width="1.6"/>'+
       '<text x="'+(cx+13)+'" y="'+(cy+38)+'" text-anchor="middle" font-size="10" font-weight="700">V</text>'; }
  return s;
}
function imagnet(x,y,l,h,quer){              /* Stabmagnet, N rot / S blau */
  if(quer) return '<rect x="'+x+'" y="'+y+'" width="'+h+'" height="'+(l/2)+'" fill="'+IF.rot+'"/>'+
    '<rect x="'+x+'" y="'+(y+l/2)+'" width="'+h+'" height="'+(l/2)+'" fill="'+IF.blau+'"/>'+
    '<text x="'+(x+h/2)+'" y="'+(y+l/4+4)+'" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">N</text>'+
    '<text x="'+(x+h/2)+'" y="'+(y+3*l/4+4)+'" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">S</text>';
  return '<rect x="'+x+'" y="'+y+'" width="'+(l/2)+'" height="'+h+'" fill="'+IF.rot+'"/>'+
    '<rect x="'+(x+l/2)+'" y="'+y+'" width="'+(l/2)+'" height="'+h+'" fill="'+IF.blau+'"/>'+
    '<text x="'+(x+l/4)+'" y="'+(y+h/2+4)+'" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">N</text>'+
    '<text x="'+(x+3*l/4)+'" y="'+(y+h/2+4)+'" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">S</text>';
}
function ikreuz(x,y,r,col){                  /* Feldlinie in die Zeichenebene hinein */
  const c=col||IF.feld, d=r*0.72;
  return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#fff" stroke="'+c+'" stroke-width="1.4"/>'+
    '<path d="M'+(x-d)+' '+(y-d)+' L'+(x+d)+' '+(y+d)+' M'+(x+d)+' '+(y-d)+' L'+(x-d)+' '+(y+d)+
    '" stroke="'+c+'" stroke-width="1.4"/>';
}
function ifeldRein(x,y,w,h){                /* homogenes Feld senkrecht in die Zeichenebene */
  let s='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#eef3fb" stroke="'+IF.feld+'" stroke-dasharray="5 4"/>';
  const sp=5, ze=3;
  for(let r=0;r<ze;r++) for(let c=0;c<sp;c++)
    s+=ikreuz(x+w*(c+0.5)/sp, y+h*(r+0.5)/ze, 5);
  s+='<text x="'+(x+w-4)+'" y="'+(y-4)+'" text-anchor="end" font-size="10" fill="'+IF.feld+'" font-weight="700">B in die Ebene</text>';
  return s;
}
function ikante(x,y,w){                     /* Schlaufe von der Seite: Ebene parallel zu B */
  return '<line x1="'+x+'" y1="'+y+'" x2="'+(x+w)+'" y2="'+y+'" stroke="'+IF.lin+'" stroke-width="4" stroke-linecap="round"/>'+
    '<line x1="'+x+'" y1="'+(y-6)+'" x2="'+x+'" y2="'+(y+6)+'" stroke="'+IF.lin+'" stroke-width="2"/>'+
    '<line x1="'+(x+w)+'" y1="'+(y-6)+'" x2="'+(x+w)+'" y2="'+(y+6)+'" stroke="'+IF.lin+'" stroke-width="2"/>'+
    '<circle cx="'+(x+w/2)+'" cy="'+(y+16)+'" r="7" fill="#fff" stroke="'+IF.lin+'" stroke-width="1.6"/>'+
    '<text x="'+(x+w/2)+'" y="'+(y+20)+'" text-anchor="middle" font-size="9" font-weight="700">V</text>';
}
function ifeld(x,y,w,h,mitRand){             /* homogenes Feld: Pfeile nach rechts */
  let s=mitRand?'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#eef3fb" stroke="'+IF.feld+'" stroke-dasharray="5 4"/>':'';
  const n=4;
  for(let i=0;i<n;i++){ const yy=y+h*(i+0.5)/n; s+=ipfeil(x+6,yy,x+w-6,yy,IF.feld,1.6); }
  s+='<text x="'+(x+w-6)+'" y="'+(y-4)+'" text-anchor="end" font-size="10" fill="'+IF.feld+'" font-weight="700">B</text>';
  return s;
}
function ischlaufe(x,y,w,h,col){
  return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="none" stroke="'+(col||IF.lin)+'" stroke-width="2.6"/>'+
    '<circle cx="'+(x+w/2)+'" cy="'+(y+h)+'" r="7" fill="#fff" stroke="'+(col||IF.lin)+'" stroke-width="1.6"/>'+
    '<text x="'+(x+w/2)+'" y="'+(y+h+4)+'" text-anchor="middle" font-size="9" font-weight="700">V</text>';
}
function ielektro(x,y,zu){                   /* Elektromagnet mit Schalter */
  let s='';
  for(let i=0;i<4;i++) s+='<ellipse cx="'+(x+i*13)+'" cy="'+y+'" rx="6" ry="17" fill="none" stroke="'+IF.lin+'" stroke-width="2.2"/>';
  s+='<path d="M'+x+' '+(y+17)+' V'+(y+32)+' H'+(x+39)+' V'+(y+17)+'" fill="none" stroke="'+IF.lin+'" stroke-width="1.4"/>';
  s+='<line x1="'+(x+12)+'" y1="'+(y+32)+'" x2="'+(x+12)+'" y2="'+(y+24)+'" stroke="'+IF.lin+'" stroke-width="1.6"/>';
  s+=zu?'<line x1="'+(x+12)+'" y1="'+(y+32)+'" x2="'+(x+26)+'" y2="'+(y+32)+'" stroke="'+IF.lin+'" stroke-width="2.4"/>'
       :'<line x1="'+(x+12)+'" y1="'+(y+32)+'" x2="'+(x+25)+'" y2="'+(y+24)+'" stroke="'+IF.lin+'" stroke-width="2.4"/>';
  s+='<line x1="'+(x+26)+'" y1="'+(y+28)+'" x2="'+(x+26)+'" y2="'+(y+36)+'" stroke="'+IF.lin+'" stroke-width="1.6"/>';
  return s;
}
/* die vierzehn Vorgänge */
const INDUKTION={
 zu:       ()=>ibild(ispule(150,52)+imagnet(28,42,46,20)+ipfeil(80,52,112,52,IF.rot)),
 heraus:   ()=>ibild(ispule(118,52)+imagnet(104,42,46,20)+ipfeil(96,80,52,80,IF.rot)),
 magDreht: ()=>ibild(ispule(152,52)+imagnet(44,30,44,18,true)+idreh(53,52,30,IF.rot)),
 einSchalt:()=>ibild(ispule(152,52)+ielektro(26,44,true)+ipfeil(70,96,100,96,IF.rot)+
                     '<text x="26" y="20" font-size="10" font-weight="700">einschalten</text>'),
 ausSchalt:()=>ibild(ispule(152,52)+ielektro(26,44,false)+
                     '<text x="26" y="20" font-size="10" font-weight="700">ausschalten</text>'),
 spuleDreht:()=>ibild(imagnet(18,42,44,20)+ispule(132,52)+idreh(132,52,38,IF.rot)),
 schlaufeDreht:()=>ibild(ifeldRein(14,20,172,82)+ischlaufe(74,40,54,38)+idreh(101,59,36,IF.rot)),
 zusammen: ()=>ibild(ifeldRein(14,20,172,82)+ischlaufe(70,40,60,38)+
                     ipfeil(56,59,72,59,IF.rot)+ipfeil(144,59,128,59,IF.rot)),
 rausZiehen:()=>ibild(ifeldRein(10,20,118,82)+ischlaufe(100,40,52,38)+ipfeil(112,94,176,94,IF.rot)),
 ruht:     ()=>ibild(ispule(118,52)+imagnet(104,42,46,20)+
                     '<text x="100" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="'+IF.grau+'">in Ruhe</text>'),
 verschoben:()=>ibild(ifeldRein(10,20,180,82)+ischlaufe(46,40,52,38)+ipfeil(106,59,160,59,IF.rot)),
 parallel: ()=>ibild(ifeld(10,22,180,74,true)+ikante(44,60,62)+ipfeil(118,60,176,60,IF.rot)+
                     '<text x="100" y="112" text-anchor="middle" font-size="10" fill="'+IF.grau+'">Schlaufenebene parallel zu B</text>'),
 bleibtAn: ()=>ibild(ispule(152,52)+ielektro(26,44,true)+
                     '<text x="26" y="20" font-size="10" font-weight="700">bleibt an</text>'+
                     '<text x="44" y="104" text-anchor="middle" font-size="10" fill="'+IF.grau+'">I bleibt gleich</text>'),
 still:    ()=>ibild(ifeldRein(14,16,172,82)+ischlaufe(72,36,56,38)+
                     '<text x="100" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="'+IF.grau+'">in Ruhe</text>'),
 mit:      ()=>ibild(ispule(140,46)+imagnet(26,36,44,20)+ipfeil(76,46,100,46,IF.rot)+ipfeil(150,96,174,96,IF.rot)+
                     '<text x="100" y="112" text-anchor="middle" font-size="10" fill="'+IF.grau+'">gleich schnell</text>')
};

const GR=[

/* ---------- Mathematik 7: Vierecke an ihren Eigenschaften erkennen ----------
   Hier wird nicht die Figur, sondern eine Eigenschaft einsortiert - je Vierecksart
   eine zu den Seiten, eine zu den Winkeln und eine zu den Diagonalen.
   Wie bei der Aufgabe "Art und Symmetrie" steht in Klammern, dass die allgemeine
   Form gemeint ist: Ein Quadrat ist auch ein Rechteck. Jede Karte ist zusaetzlich
   so formuliert, dass sie auf genau eine der sechs Arten passt - deshalb stehen
   Zusaetze wie "aber nicht alle Seiten gleich lang" oder "keine Diagonale halbiert
   einen Winkel" dabei. */
{ j:7, g:'Vierecke: Seiten, Winkel und Diagonalen', felder:[
 ['Quadrat', [
   'Seiten: alle vier gleich lang, benachbarte Seiten senkrecht zueinander',
   'Winkel: alle vier 90°, dazu alle Seiten gleich lang',
   'Diagonalen: gleich lang, senkrecht zueinander, halbieren einander' ] ],
 ['Rechteck (kein Quadrat)', [
   'Seiten: gegenüberliegende parallel und gleich lang, benachbarte verschieden lang und senkrecht zueinander',
   'Winkel: alle vier 90°, aber nicht alle Seiten gleich lang',
   'Diagonalen: gleich lang, halbieren einander, stehen aber nicht senkrecht zueinander' ] ],
 ['Raute (kein Quadrat)', [
   'Seiten: alle vier gleich lang, kein Winkel 90°',
   'Winkel: beide Diagonalen halbieren die Winkel, durch die sie verlaufen; kein Winkel 90°',
   'Diagonalen: senkrecht zueinander, halbieren einander, sind aber verschieden lang' ] ],
 ['Parallelogramm (weder Rechteck noch Raute)', [
   'Seiten: gegenüberliegende parallel und gleich lang, benachbarte verschieden lang und nicht senkrecht zueinander',
   'Winkel: beide Paare gegenüberliegender Winkel gleich groß, keiner 90°, keine Diagonale halbiert einen Winkel',
   'Diagonalen: halbieren einander, sind aber verschieden lang und nicht senkrecht zueinander' ] ],
 ['gleichschenkliges Trapez (kein Parallelogramm)', [
   'Seiten: genau ein Paar paralleler Seiten, die beiden anderen gleich lang',
   'Winkel: an jeder der parallelen Seiten zwei gleich große Winkel, gegenüberliegende verschieden groß',
   'Diagonalen: gleich lang, halbieren einander aber nicht' ] ],
 ['Drachenviereck (keine Raute)', [
   'Seiten: zwei Paare gleich langer Nachbarseiten, keine zwei Seiten parallel',
   'Winkel: genau ein Paar gegenüberliegender Winkel gleich groß',
   'Diagonalen: senkrecht zueinander, aber nur eine wird von der anderen halbiert' ] ] ]},

{ j:12, g:'Zufallsexperimente und Urnenmodelle', felder:[
 ['mit Zurücklegen · Reihenfolge zählt (nᵏ)', [
   'Eine Münze fünfmal werfen und die Folge notieren',
   'Zahlenschloss mit vier Ziffern von 0 bis 9',
   'Dreimal würfeln und die Augenzahlen der Reihe nach aufschreiben',
   'Toto: für elf Spiele je 1, X oder 2 tippen',
   'Beim Korbwurf dreimal werfen und Treffer oder Fehlwurf notieren',
   'Ein Kennwort aus fünf Buchstaben bilden' ] ],
 ['ohne Zurücklegen · Reihenfolge zählt (n · (n−1) · …)', [
   'Gold, Silber und Bronze unter acht Läuferinnen vergeben',
   'Die ersten drei Pferde eines Rennens in der richtigen Reihenfolge tippen',
   'Aus zwölf Kindern Sprecher, Vertreter und Kassenwart wählen',
   'Drei verschiedene Eissorten auf der Waffel übereinander',
   'Die Startreihenfolge der fünf Schwimmer einer Staffel festlegen' ] ],
 ['ohne Zurücklegen · Reihenfolge egal (n über k)', [
   'Lotto: sechs Zahlen aus 49 ziehen',
   'Aus zehn Aufgaben drei zum Rechnen auswählen',
   'Eine Mannschaft aus fünf von zwölf Spielern aufstellen',
   'Drei Lose aus der Tombola ziehen und behalten',
   'Fünf Karten aus dem Skatblatt auf die Hand nehmen',
   'Aus der Klasse eine Gruppe von vier Kindern bilden' ] ],
 ['mit Zurücklegen · Reihenfolge egal', [
   'Drei Kugeln Eis aus acht Sorten in einem Becher',
   'Fünf Gummibärchen aus vier Farben in eine Tüte',
   'Beim Dart dreimal werfen – nur die getroffenen Felder zählen, nicht die Reihenfolge',
   'Sechs Semmeln aus vier Sorten beim Bäcker kaufen',
   'Drei Würfel gleichzeitig werfen und nur notieren, welche Augenzahlen fallen' ] ]
]}

];


/* ---------- Physik 10: Induktion – Bildkarten in zwei Felder ----------
   Die Karten zeigen ein kleines Bild und eine kurze Zeile. Gefragt ist nur:
   Ändert sich der magnetische Fluss durch die Spule bzw. die Schlaufe?     */
const GB=[

{ f:'Ph', j:10, g:'Induktion – wann entsteht eine Spannung?', felder:[
 ['Es entsteht eine Induktionsspannung', [
   [INDUKTION.zu,          'Magnet bewegt sich auf die Spule zu'],
   [INDUKTION.heraus,      'Magnet wird aus der Spule herausgezogen'],
   [INDUKTION.magDreht,    'Magnet dreht sich vor der Spule'],
   [INDUKTION.spuleDreht,  'Spule dreht sich vor dem Magneten'],
   [INDUKTION.einSchalt,   'Elektromagnet wird eingeschaltet'],
   [INDUKTION.ausSchalt,   'Elektromagnet wird ausgeschaltet'],
   [INDUKTION.schlaufeDreht,'Schlaufe dreht sich im homogenen Feld'],
   [INDUKTION.zusammen,    'Schlaufe wird im Feld zusammengezogen'],
   [INDUKTION.rausZiehen,  'Schlaufe wird aus dem Feld herausgezogen'] ] ],
 ['Es entsteht keine Induktionsspannung', [
   [INDUKTION.ruht,        'Magnet liegt ruhig in der Spule'],
   [INDUKTION.bleibtAn,    'Elektromagnet bleibt eingeschaltet'],
   [INDUKTION.verschoben,  'Schlaufe wird im Feld verschoben, bleibt ganz im Feld'],
   [INDUKTION.parallel,    'Schlaufenebene parallel zu den Feldlinien – Schlaufe wird herausgezogen'],
   [INDUKTION.still,       'Schlaufe liegt still im homogenen Feld'],
   [INDUKTION.mit,         'Magnet und Spule bewegen sich gleich schnell nebeneinander'] ] ]
]}

];

/* ---------- Verschachtelte Mengen: eine Gruppe liegt in der anderen ----------
   Die Zahl in der Mitte ist die Tiefe: 0 = äußere Menge, 1 = darin enthalten …
   Jede Karte gehört damit auch zu allen Mengen, die ihre Menge umschließen –
   gesucht ist beim Einsortieren immer die kleinste passende. */
const GV=[
/* Jahrgangsstufe 6: nur bis zu den rationalen Zahlen – negative Zahlen und Brüche sind
   dort neu, die reellen Zahlen kommen erst mit den Wurzeln. */
{ f:'M', j:6, g:'Zahlbereiche ℕ ⊂ ℤ ⊂ ℚ (ineinander liegende Mengen)', felder:[
 ['ℚ – rationale Zahlen (Brüche und Dezimalzahlen)', 0, ['0,5','3/4','−1,25','2/5','−7/2']],
 ['ℤ – ganze Zahlen (auch negative)', 1, ['−3','−12','−40','−1','−250']],
 ['ℕ – natürliche Zahlen', 2, ['7','23','150','0','1000']] ]},

/* Jahrgangsstufe 9: ℕ, ℤ und ℚ stehen schon in 5/6, die reellen Zahlen kommen aber
   erst mit den Wurzeln dazu – vorher lässt sich die äußerste Menge nicht füllen. */
{ f:'M', j:9, g:'Zahlbereiche ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ (ineinander liegende Mengen)', felder:[
 ['ℝ – reelle Zahlen', 0, ['π','√2','−√3','e','0,101001000…']],
 ['ℚ – rationale Zahlen', 1, ['0,75','−2/3','3,5','−1,2','2/7']],
 ['ℤ – ganze Zahlen', 2, ['−7','−2','−15','−100','−1']],
 ['ℕ – natürliche Zahlen', 3, ['1','5','42','100','0']] ]},

{ f:'M', j:6, g:'Brüche (Stamm- und Scheinbrüche als Teilmengen)', felder:[
 ['echte Brüche (Zähler < Nenner)', 0, ['2/3','3/5','7/9','5/8','4/7']],
 ['Stammbrüche (Zähler 1)', 1, ['1/2','1/5','1/8','1/12','1/3']],
 ['unechte Brüche (Zähler ≥ Nenner)', 0, ['7/4','9/5','11/3','8/5','13/6']],
 ['Scheinbrüche (gehen glatt auf)', 1, ['4/4','6/3','10/5','12/4','9/9']] ]}
];

/* ---------- Mathematik 7: Haus der Vierecke – Figuren einsortieren ----------
   Gezeichnet wird jede Figur aus vier Eckpunkten: erst drehen, dann in die
   Bildflaeche einpassen. Gedreht wird mit Absicht, denn ein Quadrat auf der
   Spitze bleibt ein Quadrat – wer nur waagerechte Seiten kennt, haelt es
   leicht fuer eine Raute. Bewusst ohne rechte Winkel und Seitenstriche: Die
   Figuren sollen angeschaut und nicht die Markierungen abgelesen werden.

   Das Haus der Vierecke ist ein Netz und kein Baum – das Quadrat liegt im
   Rechteck UND in der Raute, die Raute im Parallelogramm UND im Drachen.
   Das Werkzeug legt eine Menge immer in genau eine andere, deshalb stehen
   hier die beiden Wege als zwei Aufgaben nebeneinander. Die Figuren sind
   durchnummeriert (1 bis 16 und 17 bis 27), damit sich die Aufschriften
   nicht doppeln, wenn jemand beide Aufgaben zusammen uebernimmt – dann
   stehen die beiden Wege als zwei getrennte Kaesten nebeneinander. */
function vviereck(punkte, dreh){
  const a=(dreh||0)*Math.PI/180, co=Math.cos(a), si=Math.sin(a);
  let p=punkte.map(q=>[q[0]*co-q[1]*si, q[0]*si+q[1]*co]);
  const xs=p.map(q=>q[0]), ys=p.map(q=>q[1]);
  const x0=Math.min.apply(null,xs), y0=Math.min.apply(null,ys);
  const bw=Math.max.apply(null,xs)-x0, bh=Math.max.apply(null,ys)-y0;
  const sk=Math.min(170/bw, 96/bh);
  p=p.map(q=>[(q[0]-x0)*sk+(200-bw*sk)/2, (q[1]-y0)*sk+(120-bh*sk)/2]);
  return ibild('<polygon points="'+p.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')+
    '" fill="#dbeafe" stroke="#2563eb" stroke-width="2.8" stroke-linejoin="round"/>');
}
const VE={
  /* Quadrat */
  qu:  [[0,0],[10,0],[10,10],[0,10]],
  /* Rechtecke, kein Quadrat (Seitenverhaeltnis 1,6 / 2,3 / 1,4) */
  re1: [[0,0],[16,0],[16,10],[0,10]],
  re2: [[0,0],[21,0],[21,9],[0,9]],
  re3: [[0,0],[13,0],[13,9],[0,9]],
  /* Parallelogramme, weder Rechteck noch Raute */
  pa1: [[0,0],[15,0],[19,9],[4,9]],
  pa2: [[0,0],[13,0],[20,8],[7,8]],
  pa3: [[0,0],[12,0],[17,7],[5,7]],
  pa4: [[0,0],[16,0],[22,10],[6,10]],
  /* Rauten, kein Quadrat (Winkel 60 Grad bzw. 52 Grad) */
  ra1: [[0,0],[10,0],[15,8.66],[5,8.66]],
  ra2: [[0,0],[10,0],[16.16,7.88],[6.16,7.88]],
  /* Trapeze, kein Parallelogramm */
  tr1: [[0,0],[14,0],[11,9],[3,9]],        /* gleichschenklig */
  tr2: [[0,0],[12,0],[7,8],[0,8]],         /* rechtwinklig */
  tr3: [[0,0],[13,0],[7,8],[2,8]],         /* schief */
  tr4: [[0,0],[16,0],[13,5],[5,5]],        /* flach, gleichschenklig */
  /* Drachenvierecke, keine Raute: die beiden Seitenpaare unterscheiden sich
     deutlich (Verhaeltnis mindestens 1,5), damit nicht geraten werden muss */
  dr1: [[0,0],[5,4],[0,15],[-5,4]],
  dr2: [[0,0],[4,7],[0,10],[-4,7]],
  dr3: [[0,0],[6,4],[0,16],[-6,4]],
  dr4: [[0,0],[5,4],[14,0],[5,-4]]
};
/* [Figur, Drehwinkel] -> Karte mit Bild und neutraler Aufschrift */
function vkarten(nr, liste){
  return liste.map(function(x){ return [function(){ return vviereck(VE[x[0]], x[1]); }, 'Viereck '+(nr++)]; });
}

const GVB=[

{ f:'M', j:7, g:'Haus der Vierecke: Trapez ⊃ Parallelogramm ⊃ Rechteck ⊃ Quadrat', felder:[
 ['Trapez – mindestens ein Paar paralleler Seiten', 0,
   vkarten(1, [['tr1',0],['tr2',18],['tr3',-14],['tr4',196]])],
 ['Parallelogramm – zwei Paare paralleler Seiten', 1,
   vkarten(5, [['pa1',0],['pa2',29],['pa3',118],['pa4',-37]])],
 ['Rechteck – vier rechte Winkel', 2,
   vkarten(9, [['re1',0],['re2',23],['re3',101],['re1',66]])],
 ['Quadrat – vier gleich lange Seiten und vier rechte Winkel', 3,
   vkarten(13, [['qu',0],['qu',45],['qu',21],['qu',63]])] ]},

{ f:'M', j:7, g:'Haus der Vierecke: Drachenviereck ⊃ Raute ⊃ Quadrat', felder:[
 ['Drachenviereck – zwei Paare gleich langer Nachbarseiten', 0,
   vkarten(17, [['dr1',0],['dr2',34],['dr3',-21],['dr4',72]])],
 ['Raute – vier gleich lange Seiten', 1,
   vkarten(21, [['ra1',0],['ra2',27],['ra1',73],['ra2',-41]])],
 ['Quadrat – eine Raute mit vier rechten Winkeln', 2,
   vkarten(25, [['qu',0],['qu',45],['qu',34]])] ]}

];


window.TafelPaare={
  verfuegbar:()=>G.length>0,
  anzahl:()=>G.reduce((s,g)=>s+g.paare.length,0)+GR.reduce((s,g)=>s+g.felder.reduce((t,f)=>t+f[1].length,0),0)
    +GV.reduce((s,g)=>s+g.felder.reduce((t,f)=>t+f[2].length,0),0)
    +GB.reduce((s,g)=>s+g.felder.reduce((t,f)=>t+f[1].length,0),0)
    +GVB.reduce((s,g)=>s+g.felder.reduce((t,f)=>t+f[2].length,0),0),
  /* gleiche Struktur wie die anderen Quellen: b = linke Karte, e = rechte Karte.
     Gruppeneinträge bringen zusätzlich k = die Karten, die in dieses Feld gehören. */
  daten(){ const out=[];
    G.forEach(gr=>gr.paare.forEach(p=>out.push({ f:gr.f||'M', j:gr.j, g:gr.g, b:p[0], e:p[1] })));
    GR.forEach(gr=>gr.felder.forEach(f=>out.push({ f:gr.f||'M', j:gr.j, g:gr.g, b:f[0], e:f[1].join(' · '), k:f[1].slice() })));
    /* t = Tiefe, ord = Platz in dieser Bibliothek. Die Tiefe allein genügt nicht: Der
       Auswahldialog sortiert alphabetisch, und dann läge „Scheinbrüche" plötzlich in den
       echten statt in den unechten Brüchen. Mit ord wird die ursprüngliche Reihenfolge
       beim Übernehmen wiederhergestellt. */
    let nr=0;
    GV.forEach(gr=>gr.felder.forEach(f=>out.push({ f:gr.f||'M', j:gr.j, g:gr.g, b:f[0], e:f[2].join(' · '), k:f[2].slice(), t:f[1], ord:nr++ })));
    /* ineinander liegende Mengen mit Bildkarten (Haus der Vierecke) */
    GVB.forEach(gr=>gr.felder.forEach(f=>out.push({ f:gr.f||'M', j:gr.j, g:gr.g, b:f[0],
      e:f[2].map(k=>k[1]).join(' · '), k:f[2].map(k=>k[1]),
      kbild:()=>f[2].map(k=>[k[0](),k[1]]), t:f[1], ord:nr++, art:'figur' })));
    /* Bildkarten: k sind die Zeilen (Vorschau), kbild liefert Bild + Zeile je Karte */
    GB.forEach(gr=>gr.felder.forEach(f=>out.push({ f:gr.f||'Ph', j:gr.j, g:gr.g, b:f[0],
      e:f[1].map(k=>k[1]).join(' · '), k:f[1].map(k=>k[1]),
      kbild:()=>f[1].map(k=>[k[0](),k[1]]) })));
    return out; }
};
})();
