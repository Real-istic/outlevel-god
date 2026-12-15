# Outlevel God

[Jetzt spielen](https://real-istic.github.io/outlevel-god/)

Rundenbasierter Dark-Fantasy-Battler im Browser. Jeder Angriff erfordert eine Eingabe.


python build.py ausführen, anschließend docs/index.html öffnen. F öffnet die Fähigkeiten. Zwei Plätze wählen und die Änderung übernehmen. H trinkt einen Trank. Standardbelegung mit 1 oder Leertaste für Faustschlag, Q nur bei einem Schwert zum Kontern, danach zwei andere Kampfaktionen ausführen, 2 für die aktive Technik mit 3 Wut. E für Schulterstoß (nimmt 2 Deckung, danach 3 andere Aktionen). R erhöht den Wuteinsatz, Umschalt + R senkt ihn. B löst den Wutschlag mit 1–5 Wut aus. Direkt über der Wutschlag-Leiste kannst du für 20, 30 und 40 Gold bis zu 6 Wutplätze freischalten. I öffnet das Inventar. Automatische lokale Speicherung im gleichen Browser und unter demselben Pfad. Keine Angriffe ohne Eingabe. Gegenschaden wird im selben Zug abgerechnet.

Mit G öffnest du die Schmiede. Pro Gegenstand sind drei Verbesserungen für 20, 35 und 50 Gold möglich. Der Bonus bleibt am Gegenstand. Über dem Barbaren siehst du die gewählte Ladung des Wutschlags. Das Fragezeichen neben Kriegsruf erklärt die Ladungen und die Wirkung.

Jeder Stufenaufstieg gibt einen Talentpunkt. Jeder Baum beginnt mit einer Technik. Pro Baum stehen drei Zweige mit je zwei aufeinander aufbauenden passiven Talenten zur Wahl. Jedes Talent erhöht zusätzlich den Rang der Technik. Die Grundwerte steigen automatisch. Im Inventar sind alle Bäume und die acht Ausrüstungsplätze sichtbar. Das Ersetzen eines Gegenstands erfordert eine Bestätigung.

Am Anfang von Welle 1 und 6 jedes Sturms wird ein Rückkehrpunkt gespeichert. Nach einer Niederlage kannst du dort mit vollen LP und dem damaligen Besitz weiterspielen oder einen neuen Barbaren beginnen.

Nach dem Sieg kannst du mit deinem Barbaren in den nächsten Sturm wechseln. Jeder Sturm umfasst dieselben zehn Wellen mit stärkeren Gegnern. Bis alle 21 Talente erlernt sind, erhältst du beim Wechsel einen zusätzlichen Talentpunkt. Alternativ startest du mit dem gesicherten Stärkebonus neu.

Konter und Deckungsbrüche laden den Kriegsruf auf. Nach drei Ladungen schaltet T den Bonus für den nächsten Angriff ein oder aus. Er erhöht den Schaden um 35 % und nimmt dem Gegner eine zusätzliche Deckung. Ein Konter verbraucht den Bonus nicht. R verstärkt ausschließlich den Wutschlag.

python audio.py und python resonance.py erzeugen die Sounds, python build.py die Einzeldatei. node balance.cjs index.html 500 simuliert elf Strategien mit je 500 Läufen. node test.cjs prüft Eingaben, Warten und Kampflogik. Keine externen Pakete nötig.

Grafikprüfung vor dem Build
Mit python review.py die Prüfbögen review.html und poses.html aus dem aktuellen Spiel erstellen. Beide vergrößert kontrollieren. Die Standposen in guard.png und foeguard.png mit check.png und dem laufenden Spiel vergleichen. Für jede Figur Schulteransätze, Verlauf beider Arme, Finger, Füße, Lichtkanten und benachbarte Pixel prüfen. Windup, Kontakt und Rückzug auch im Spiel prüfen. Fehlerhafte Bilder ersetzen und die Prüfung wiederholen. Erst nach Sichtprüfung die betroffenen SHA-256-Werte in approved.json aktualisieren. Die Prüfsummen erkennen Änderungen, keine Anatomiefehler.
## Tonquellen

- `sounds/Wutauf.wav`, `sounds/Wutab.wav`: „anime charge 03“ von freesound_community, Pixabay Content License, https://pixabay.com/sound-effects/film-special-effects-anime-charge-03-96230/ (gekürzt, Wutab rückwärts).
