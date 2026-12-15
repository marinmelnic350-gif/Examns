# LaMasă — Aplicație de rezervări la restaurant

Proiect demonstrativ pentru Biletul de examen nr. 22, disciplina **Asistență în managementul proiectelor software**.

## Descriere
Site web demonstrativ pentru un restaurant, cu pagină de prezentare, secțiune de meniu și formular de rezervare. Formularul validează câmpurile și afișează un mesaj de confirmare demonstrativ. Datele nu sunt salvate într-o bază de date.

## Structura proiectului
```text
Restaurant-Reservation-App/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Rulare
Deschide fișierul `index.html` într-un browser.

## Comenzi Git pentru examen

### 1. Clonarea repository-ului
```bash
git clone https://github.com/USERNAME/Restaurant-Reservation-App.git
cd Restaurant-Reservation-App
```

### 2. Crearea unui branch hotfix
```bash
git switch -c hotfix
```
Modifică, de exemplu, un text din `index.html`, apoi execută:
```bash
git status
git diff
git add index.html
git commit -m "Fix: corectare text pe pagina principală"
git push -u origin hotfix
```

### 3. Fetch și merge
```bash
git switch main
git fetch origin
git log --oneline main..origin/main
git merge origin/main
git status
git log --oneline --graph --decorate -10
```

## Notă
Pentru `git push` este necesar să fii autentificat în GitHub și să ai permisiuni de scriere în repository.
