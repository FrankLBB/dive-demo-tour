# 📧 Resend DNS-Konfiguration für dive-demo-tour.eu

## ✅ Schritt 1: Domain bei Resend hinzufügen

1. Gehe zu: **[resend.com/domains](https://resend.com/domains)**
2. Klicke auf **"Add Domain"**
3. Gib ein: `dive-demo-tour.eu`
4. Klicke auf **"Add"**

Resend zeigt Dir nun 3 DNS-Einträge an, die Du bei Strato hinzufügen musst.

---

## 📋 DNS-Einträge für Strato

Nachdem Du die Domain bei Resend hinzugefügt hast, werden Dir diese 3 Einträge angezeigt:

### **1. SPF Record (TXT)**
Verhindert, dass Deine E-Mails als Spam markiert werden.

```
Typ:        TXT
Name:       @ (oder leer lassen, oder "dive-demo-tour.eu")
Wert:       v=spf1 include:_spf.resend.com ~all
TTL:        3600 (oder Standard)
```

---

### **2. DKIM Record (TXT)**
Signiert Deine E-Mails digital (verhindert Phishing).

```
Typ:        TXT
Name:       resend._domainkey
Wert:       [WIRD VON RESEND ANGEZEIGT - siehe unten]
TTL:        3600 (oder Standard)
```

**⚠️ WICHTIG:** Der Wert für DKIM ist einzigartig für Deine Domain!  
Du findest ihn im Resend Dashboard unter "Domain Details".

Der Wert sieht ungefähr so aus:
```
v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQC...
```

**Kopiere den KOMPLETTEN Wert** aus dem Resend Dashboard!

---

### **3. DMARC Record (TXT)**
Bestimmt, was mit fehlgeschlagenen E-Mails passiert.

```
Typ:        TXT
Name:       _dmarc
Wert:       v=DMARC1; p=none; rua=mailto:dmarc@dive-demo-tour.eu
TTL:        3600 (oder Standard)
```

---

## 🔧 Schritt 2: DNS-Einträge bei Strato eintragen

### **Login bei Strato:**

1. Gehe zu: **[strato.de](https://www.strato.de)**
2. Klicke auf **"Login"** (oben rechts)
3. Melde Dich mit Deinen Zugangsdaten an
4. Gehe zu **"Paket-Verwaltung"** oder **"Domains"**

---

### **DNS-Einstellungen öffnen:**

1. Klicke auf **"Domains"** im Menü
2. Wähle **"dive-demo-tour.eu"** aus
3. Klicke auf **"DNS-Einstellungen"** oder **"DNS verwalten"**
4. Eventuell musst Du auf **"Erweiterte Einstellungen"** oder **"Expertenmodus"** klicken

---

### **TXT-Records hinzufügen:**

Für **JEDEN** der 3 Einträge oben:

1. Klicke auf **"Neuen Eintrag hinzufügen"** oder **"TXT-Record erstellen"**
2. Trage die Werte ein:
   - **Typ:** TXT
   - **Name/Host:** (siehe oben)
   - **Wert/Value:** (siehe oben)
   - **TTL:** 3600 (oder Standard lassen)
3. Klicke auf **"Speichern"**
4. Wiederhole für alle 3 Einträge

---

### **Beispiel-Eingabe bei Strato:**

#### **SPF-Eintrag:**
```
┌────────────────────────────────────────────┐
│ Neuer TXT-Record                           │
├────────────────────────────────────────────┤
│ Name/Host:    @                            │
│               (oder leer)                  │
│                                            │
│ Wert:         v=spf1 include:_spf.resend.com ~all │
│                                            │
│ TTL:          3600                         │
│                                            │
│           [ Speichern ]  [ Abbrechen ]     │
└────────────────────────────────────────────┘
```

#### **DKIM-Eintrag:**
```
┌────────────────────────────────────────────┐
│ Neuer TXT-Record                           │
├────────────────────────────────────────────┤
│ Name/Host:    resend._domainkey            │
│                                            │
│ Wert:         v=DKIM1; k=rsa; p=MIGfMA0... │
│               [KOMPLETTER WERT VON RESEND] │
│                                            │
│ TTL:          3600                         │
│                                            │
│           [ Speichern ]  [ Abbrechen ]     │
└────────────────────────────────────────────┘
```

#### **DMARC-Eintrag:**
```
┌────────────────────────────────────────────┐
│ Neuer TXT-Record                           │
├────────────────────────────────────────────┤
│ Name/Host:    _dmarc                       │
│                                            │
│ Wert:         v=DMARC1; p=none; rua=mailto:dmarc@dive-demo-tour.eu │
│                                            │
│ TTL:          3600                         │
│                                            │
│           [ Speichern ]  [ Abbrechen ]     │
└────────────────────────────────────────────┘
```

---

## ⏱️ Schritt 3: Warten (DNS-Propagierung)

**WICHTIG:** DNS-Änderungen dauern **24-48 Stunden**, bis sie weltweit verbreitet sind.

- **Strato:** Normalerweise 2-6 Stunden
- **Weltweit:** Bis zu 48 Stunden

**Tipp:** Du kannst die Propagierung prüfen unter:
- [dnschecker.org](https://dnschecker.org/)

---

## ✅ Schritt 4: Domain bei Resend verifizieren

Nach 24 Stunden:

1. Gehe zurück zu: **[resend.com/domains](https://resend.com/domains)**
2. Klicke auf **"dive-demo-tour.eu"**
3. Klicke auf **"Verify Records"** oder **"Check DNS"**
4. Wenn alles grün ist ✅: **Domain ist verifiziert!**

---

## 🔍 DNS-Einträge prüfen (optional)

Du kannst die Einträge auch manuell prüfen:

### **SPF prüfen:**
```bash
nslookup -type=txt dive-demo-tour.eu
```
Erwartetes Ergebnis:
```
dive-demo-tour.eu text = "v=spf1 include:_spf.resend.com ~all"
```

### **DKIM prüfen:**
```bash
nslookup -type=txt resend._domainkey.dive-demo-tour.eu
```
Erwartetes Ergebnis:
```
resend._domainkey.dive-demo-tour.eu text = "v=DKIM1; k=rsa; p=MIGfMA0..."
```

### **DMARC prüfen:**
```bash
nslookup -type=txt _dmarc.dive-demo-tour.eu
```
Erwartetes Ergebnis:
```
_dmarc.dive-demo-tour.eu text = "v=DMARC1; p=none; rua=mailto:dmarc@dive-demo-tour.eu"
```

---

## 🐛 Fehlersuche

### **Problem: Strato akzeptiert SPF-Eintrag nicht**

**Lösung 1:** Verwende `dive-demo-tour.eu` statt `@`
```
Name: dive-demo-tour.eu
```

**Lösung 2:** Lasse das Name-Feld komplett leer
```
Name: [leer]
```

---

### **Problem: DKIM-Wert ist zu lang**

Strato hat manchmal ein Limit von 255 Zeichen pro TXT-Record.

**Lösung:** Der DKIM-Wert muss in mehrere Strings aufgeteilt werden:

```
Wert: "v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb..." "...restlicher_wert_hier"
```

Resend zeigt Dir normalerweise bereits die richtige Formatierung an.

---

### **Problem: DNS-Änderungen werden nicht angezeigt**

**Lösung:**
1. Warte 24 Stunden
2. Leere Deinen DNS-Cache:
   - **Windows:** `ipconfig /flushdns`
   - **Mac:** `sudo dscacheutil -flushcache`
   - **Linux:** `sudo systemd-resolve --flush-caches`
3. Prüfe mit [dnschecker.org](https://dnschecker.org/)

---

### **Problem: Resend zeigt "Not Verified"**

**Checkliste:**
- [ ] Hast Du 24 Stunden gewartet?
- [ ] Sind ALLE 3 Einträge bei Strato eingetragen?
- [ ] Ist der DKIM-Wert KOMPLETT kopiert?
- [ ] Hast Du auf "Verify" bei Resend geklickt?

---

## 📧 Schritt 5: E-Mail-Code aktualisieren

Sobald die Domain verifiziert ist, informiere mich, dann passe ich den Code an:

**VORHER (Test-Modus):**
```typescript
from: "DIVE Demo Tour <onboarding@resend.dev>"
```

**NACHHER (Deine Domain):**
```typescript
from: "DIVE Demo Tour <noreply@dive-demo-tour.eu>"
```

Du kannst dann auch verschiedene Absender-Adressen verwenden:
- `noreply@dive-demo-tour.eu` - Automatische E-Mails
- `info@dive-demo-tour.eu` - Allgemeine Anfragen
- `events@dive-demo-tour.eu` - Event-Bestätigungen
- `admin@dive-demo-tour.eu` - Admin-Benachrichtigungen

**WICHTIG:** Die E-Mail-Adressen müssen **NICHT** bei Strato existieren!  
Sie werden nur zum Versenden verwendet (via Resend).

---

## 📊 Status-Übersicht

Nach erfolgreicher Einrichtung sollte das Resend-Dashboard so aussehen:

```
┌────────────────────────────────────────────────┐
│ dive-demo-tour.eu                    ✅ Verified │
├────────────────────────────────────────────────┤
│ SPF      ✅ Configured                          │
│ DKIM     ✅ Configured                          │
│ DMARC    ✅ Configured                          │
│                                                │
│ Status:   Active                               │
│ Created:  [Datum]                              │
│                                                │
│ [ View DNS Records ]  [ Remove Domain ]        │
└────────────────────────────────────────────────┘
```

---

## 📝 Zusammenfassung

| Schritt | Aktion | Dauer |
|---------|--------|-------|
| 1 | Domain bei Resend hinzufügen | 2 Min |
| 2 | DNS-Einträge bei Strato eintragen | 10 Min |
| 3 | Warten auf DNS-Propagierung | 24h |
| 4 | Domain bei Resend verifizieren | 1 Min |
| 5 | Code aktualisieren (ich mache das) | 5 Min |

---

## 🆘 Support

**Falls Du Probleme hast:**

1. **Resend Support:** [resend.com/docs](https://resend.com/docs)
2. **Strato Support:** [strato.de/faq](https://www.strato.de/faq/)
3. Schicke mir einen Screenshot des Fehlers, ich helfe Dir!

---

## ✅ Nächste Schritte

1. [ ] Domain bei Resend hinzufügen
2. [ ] DNS-Einträge bei Strato eintragen (siehe oben)
3. [ ] 24 Stunden warten
4. [ ] Domain bei Resend verifizieren
5. [ ] Mir Bescheid geben → Ich aktualisiere den Code! 🚀

---

**Erstellt:** Februar 2026  
**Domain:** dive-demo-tour.eu  
**DNS-Provider:** Strato  
**E-Mail-Provider:** Resend
