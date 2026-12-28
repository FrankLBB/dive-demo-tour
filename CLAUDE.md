@AGENTS.md

<!-- Übernommen aus dem Projekt „Kataloge“ (.claude/CLAUDE.md und Arbeitsnotizen), angepasst an dieses Projekt. -->

## Development Rules

- Only implement explicitly requested changes — no unsolicited "improvements", optimizations, or bonus changes
- Ask before acting when requirements are unclear
- Communicate what will change before making changes, and summarize what was done after
- Never delete files, UI elements, or functionality without explicit request
- Always run the test suite (e.g. `npm test`) before any push or deploy — do not push/deploy if tests fail
  - Dieses Projekt hat noch keine Testsuite. Bis es eine gibt, muss mindestens der Produktions-Build fehlerfrei laufen, und die Typprüfung (`npm install --no-save typescript@5.9.3 @types/node@22 @types/react@19 @types/react-dom@19`, dann `npx tsc --noEmit -p .`) darf keine neuen Fehler zeigen.

## Kurzbefehle für Git

Die Tests (siehe oben) laufen jeweils vorher; schlagen sie fehl, wird nicht gepusht.

- **„Pushe nach development“**: Änderungen committen → nach `development` pushen.
- **„Pushe nach main“**: Änderungen committen → nach `development` pushen → `development` in `main` mergen (Fast-Forward) → nach `main` pushen (startet Frontend- und ggf. Backend-Deployment) → zurück zu `development`.

Beide Befehle gelten als ausdrückliche Freigabe für Commit und Push – keine zusätzliche Rückfrage. Ohne einen dieser Befehle vor einem Push auf `main` einmal bestätigen lassen.

- Vor dem Push auf `main` prüfen, dass `origin/main` keine eigenen Commits hat. Nie mit Force pushen.
- Ein Push auf `main` veröffentlicht das **Frontend** über Vercel (Repository `FrankLBB/dive-demo-tour`).
- Das **Backend** (`supabase/functions/server/`, live als Edge Function `make-server-281a395c`) veröffentlicht die GitHub Action `.github/workflows/deploy-functions.yml` bei einem Push auf `main`, der Backend-Dateien ändert, oder manuell. Sie braucht das GitHub-Secret `SUPABASE_ACCESS_TOKEN`. Ohne diese Automatik nur mit eigener Freigabe veröffentlichen.
- Nach einem Commit oder Push auf dem Arbeitsbranch bleiben, nicht von selbst zu `main` wechseln.

## Debugging

- **Der Benutzer hat keinen Zugriff auf eine Browser-Konsole / DevTools.** Bei Fehleranalysen, die normalerweise einen Blick in die Console erfordern, NICHT nach Console-Output fragen — stattdessen direkt eine sichtbare Diagnose vorschlagen: temporäres Fehler-Modal, sichtbare Statuszeile in der UI, oder Anzeige des Werts im bestehenden Fehler-Text. Diagnose-Code nach der Analyse explizit wieder zurückbauen (auf Bestätigung warten).
- Meldet der Benutzer bei lokaler Entwicklung „funktioniert nicht“, zuerst einen Hard-Reload (Cmd+Shift+R) empfehlen, bevor Code geändert wird. Vite übernimmt Änderungen nicht immer zuverlässig.

## Prompt-Anchors (gezielte Code-Änderungen per Prompt)

Im Code werden an ausgewählten Stellen Kommentare mit `// PROMPT-ANCHOR: <Name>` gesetzt. Wenn der Benutzer per Prompt eine dieser Stellen ändern lässt, immer per `grep -rn "PROMPT-ANCHOR: <Name>" src supabase` finden und nur die zugehörige Zeile/Konstante anpassen.

In diesem Projekt sind noch keine Anchors gesetzt. Neue hier als Tabelle eintragen (Anchor, Datei, Wert, Prompt-Beispiel).
