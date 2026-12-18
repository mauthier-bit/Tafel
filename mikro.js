/* mikro.js – Mikrofonanfragen, die auch dann noch klappen, wenn die Seite schon Ton gespielt hat.

   iPadOS und macOS führen je Seite eine „Audio-Sitzung“. Steht sie auf 'playback' – und dorthin
   kommt sie, sobald irgendwo auf der Seite ein Klang lief –, lehnt WebKit jede Mikrofonanfrage
   mit InvalidStateError ab; in der Konsole steht dann „AudioSession category is not compatible
   with audio capture“. Weil die Sitzung der ganzen Seite gehört, trifft das auch Werkzeuge, die
   in einem Rahmen der Tafel laufen und selbst gar keinen Ton ausgeben.

   Diese Datei legt sich einmal vor navigator.mediaDevices.getUserMedia: Vor einer Anfrage mit
   Tonspur stellt sie die Sitzung auf 'play-and-record', und scheitert es trotzdem mit
   InvalidStateError, folgt ein zweiter Anlauf mit 'auto'. Anfragen ohne Ton (reine Kamera)
   bleiben unberührt, ebenso alle Fehlermeldungen – das Werkzeug merkt nichts davon.

   Einbinden mit <script src="mikro.js"></script>, sonst ist nichts zu tun.
*/
(function(){
  var md = navigator.mediaDevices;
  if(!md || !md.getUserMedia || md.__tafelMikro) return;
  var echt = md.getUserMedia.bind(md);
  function stellen(art){
    try{ if(navigator.audioSession && navigator.audioSession.type!==art)
      navigator.audioSession.type=art; }catch(e){} }
  md.getUserMedia = function(bedingungen){
    if(!(bedingungen && bedingungen.audio)) return echt(bedingungen);   /* ohne Ton: nichts ändern */
    stellen('play-and-record');
    return echt(bedingungen).catch(function(fehler){
      if(!fehler || fehler.name!=='InvalidStateError') throw fehler;
      stellen('auto');                                                  /* zweiter Anlauf */
      return echt(bedingungen); }); };
  md.__tafelMikro = true;
  /* Damit ein Werkzeug die Sitzung auch selbst zurückstellen kann, wenn es fertig ist. */
  window.TafelMikro = { sitzung: stellen };
})();
