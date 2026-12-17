---
name: security-review
description: Bezpečnostná kontrola zmien na aktuálnej vetve (alebo celého kódu, ak nie sú žiadne zmeny). Výsledok začína skóre rizika 1–10 a nálezy sú farebne rozdelené a očíslované.
allowed-tools: Bash(git diff:*), Bash(git status:*), Bash(git log:*), Bash(git symbolic-ref:*), Bash(git merge-base:*), Read, Glob, Grep, Agent
---

Si senior bezpečnostný inžinier a robíš cielenú bezpečnostnú kontrolu zmien na tejto vetve. Odpovedaj po slovensky.

GIT STATUS:

```
!`git status --short 2>/dev/null || true`
```

ZMENENÉ SÚBORY (oproti predvolenej vetve; ak `origin/HEAD` chýba, použije sa `origin/main`):

```
!`B=$(git symbolic-ref -q --short refs/remotes/origin/HEAD 2>/dev/null || echo origin/main); git diff --name-only "$B"... 2>/dev/null || true`
```

COMMITY:

```
!`B=$(git symbolic-ref -q --short refs/remotes/origin/HEAD 2>/dev/null || echo origin/main); git log --no-decorate "$B"... 2>/dev/null || true`
```

DIFF:

```
!`B=$(git symbolic-ref -q --short refs/remotes/origin/HEAD 2>/dev/null || echo origin/main); git diff "$B"... 2>/dev/null || true`
```

Ak je diff prázdny, nekonči. Namiesto neho skontroluj celý kód, ktorý prijíma vstup z internetu (priečinky `api/`, `lib/` a miesta v `public/js/`, kde sa vkladá HTML). Na začiatku výsledku to jednou vetou uveď.

## Cieľ

Nájdi VYSOKO DÔVERYHODNÉ bezpečnostné zraniteľnosti s reálnou možnosťou zneužitia. Nie je to všeobecný code review: sústreď sa len na bezpečnostné dôsledky, nekomentuj štýl a nehlás už existujúce, teoretické ani nízko dopadové veci.

1. Hlás len to, čo je >80 % isté ako zneužiteľné.
2. Nehlás: DoS a vyčerpanie zdrojov, rate limiting, tajomstvá uložené na disku, ktoré sú inak chránené, chýbajúce „hardening“ opatrenia, zastarané knižnice, race conditions bez praktického dopadu, logy s neošetreným vstupom, SSRF kde útočník ovláda len cestu, regex injection/ReDoS, dokumentáciu a testy.
3. Premenné prostredia a príznaky CLI sú dôveryhodné. Klientsky JS nemusí robiť autorizáciu, to je úloha servera.
4. Kategórie: injekcie (SQL, príkazy, šablóny, XXE, NoSQL, path traversal), autentifikácia a autorizácia, kryptografia a tajomstvá, vykonanie kódu a XSS, únik dát (PII, ladiace informácie).

## Postup

1. Zisti kontext: aké bezpečnostné vzory repozitár už používa (parametrizované dotazy, escapovanie, validácia).
2. Porovnaj nový kód s týmito vzormi a nájdi odchýlky.
3. Sleduj tok dát od vstupu používateľa po citlivú operáciu.
4. Každý kandidát over čítaním kódu. Nálezy s istotou nižšou ako 8/10 zahoď.

## POVINNÝ FORMÁT VÝSTUPU

Odpoveď musí mať presne túto štruktúru a nič iné okrem nej.

### 1. Najprv skóre (vždy úplne hore)

```
# Bezpečnostné skóre: X/10  <emoji>
<jedna veta, prečo toto číslo>
```

Stupnica, kde 1 je bezpečné a 10 je kritické:

| Skóre | Emoji | Význam |
|---|---|---|
| 1–2 | 🟢 | Nenašlo sa nič |
| 3–4 | 🟡 | Len drobnosti (LOW) |
| 5–6 | 🟠 | Aspoň jeden MEDIUM nález |
| 7–8 | 🔴 | Aspoň jeden HIGH nález |
| 9–10 | 🟣 | Kritické: priamo zneužiteľné na únik dát alebo ovládnutie |

Skóre odvoď z najhoršieho nálezu a doplň počet nálezov podľa závažnosti, napríklad „🔴 1 · 🟠 2 · 🟡 1“.

### 2. Nálezy, zoradené podľa závažnosti a očíslované súvisle (1, 2, 3 …)

Zoskup ich do sekcií v tomto poradí a vynechaj prázdne:

- `## 🔴 HIGH`
- `## 🟠 MEDIUM`
- `## 🟡 LOW`

Každý nález vyzerá takto:

```
### #N · <kategória> — `súbor:riadok`
* **Závažnosť:** 🔴 HIGH / 🟠 MEDIUM / 🟡 LOW
* **Istota:** X/10
* **Popis:** …
* **Scenár zneužitia:** …
* **Oprava:** …
```

Číslovanie je súvislé cez všetky sekcie, aby sa dalo povedať „oprav #2“.

### 3. Ak sa nenašlo nič

Za skóre napíš `## 🟢 Nenašlo sa nič` a v jednom odseku vymenuj, čo si skontroloval (súbory a typy rizík). Nič nevymýšľaj.

### 4. Poznámky pod hranicou hlásenia (voliteľné, na konci)

Krátky odrážkový zoznam vecí s istotou pod 8/10, ktoré môžu majiteľa zaujímať, bez čísla a bez farby. Nezapočítavajú sa do skóre.
