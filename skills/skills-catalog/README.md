# Katalog skilli

Statyczna strona z listą skilli. Otwiera ją skrypt `scripts/kek-skills-catalog.ps1` z tego repo.

W repo (takie same na każdym komputerze):
- `index.html`, `style.css`, `app.js`: wygląd strony.

Tylko lokalnie (w `.gitignore`, bo na każdym komputerze są inne skille):
- `skills.json`: cała treść katalogu. **Tylko ten plik się edytuje.**
- `logos/`: logo narzędzi pokazywane w Journey.
- `data.js`: kopia `skills.json` dla przeglądarki. Skrypt tworzy ją przy każdym uruchomieniu, więc nie edytuj jej ręcznie.

## Na nowym komputerze

1. Sklonuj repo i skopiuj `scripts/kek-skills-catalog.ps1` do folderu, który jest w PATH.
2. Poproś Claude'a: „Przeczytaj README.md w folderze skills/skills-catalog i przygotuj skills.json z moich skilli”.
3. Uruchom `kek-skills-catalog.ps1`. Za pierwszym razem zapyta o ścieżkę do tego folderu i ją zapamięta.

Folder zmienił miejsce? Skrypt sam zapyta ponownie. Inną ścieżkę ustawisz przez `kek-skills-catalog.ps1 -ChangePath`.

## Format `skills.json` (instrukcja dla Claude'a)

Przeczytaj `SKILL.md` każdego skilla (zwykle `~/.claude/skills/<nazwa>/SKILL.md`) i zastąp całą zawartość `tabs`.
Pisz po polsku, krótko i tylko to, co wynika ze skilla. Zapisz plik w UTF-8.

```json
{
  "title": "Katalog skilli",
  "tabs": [
    {
      "id": "home",
      "name": "Home",
      "icon": "home",
      "type": "tiles",
      "groups": [
        {
          "name": "Moje skille",
          "skills": [
            { "name": "some-skill", "icon": "code", "summary": "Co robi.", "where": "Tylko w projekcie X" }
          ]
        },
        {
          "name": "Pozostałe",
          "collapsed": true,
          "groups": [
            { "name": "Interfejs", "skills": [{ "name": "other-skill", "icon": "code", "summary": "Co robi." }] }
          ]
        }
      ]
    },
    {
      "id": "some-journey",
      "name": "Some Journey",
      "icon": "route",
      "type": "journey",
      "description": "Jedno zdanie o tej drodze.",
      "lead": {
        "name": "main-skill",
        "icon": "compass",
        "role": "Prowadzi przez wszystkie kroki poniżej",
        "summary": "Co robi.",
        "details": ["Konkretna czynność", "Następna czynność"],
        "you": "co zostaje dla człowieka"
      },
      "stops": [
        {
          "name": "some-skill",
          "logos": ["unity"],
          "summary": "Co robi i po co.",
          "details": ["Konkretna czynność", "Następna czynność"],
          "you": "co zostaje dla człowieka",
          "note": "Kiedy jeszcze się przydaje."
        },
        { "name": "Gotowe", "logos": ["google-play"], "milestone": true, "summary": "Co to znaczy." }
      ]
    }
  ]
}
```

- **Pierwsza zakładka to Home** (`tiles`). Na górze „Moje skille”, czyli napisane przez użytkownika. Skille pobrane idą do
  zwiniętej grupy „Pozostałe” (`collapsed`), podzielonej tematycznie na podgrupy (`groups`). Nie wiesz, czyj jest skill:
  zapytaj. Skilli pokazanych w `journey` nie powtarzaj na Home.
- **`journey`**: proces pokazany z góry na dół. `stops` to skille w kolejności użycia, **każdy tylko raz**, tam gdzie robi
  główną robotę. Jeśli przydaje się też w innym momencie, napisz to w `note`, zamiast go powtarzać.
- **`lead`** tylko wtedy, gdy jeden skill naprawdę prowadzi przez pozostałe. W innym razie pomiń to pole.
- **`milestone`**: wydarzenie, a nie etap pracy. Nie dostaje numeru.
- **`id`**: małe litery i myślniki, bez powtórzeń. **`name`** skilla dokładnie taka, jaką wpisuje się po `/`.
- **`summary`**: jedno lub dwa zdania. **`you`**: kilka słów, małą literą, bez kropki. **`note`**: jedno zdanie.
- **`logos`** w `stops`: logo narzędzia, w którym **głównie** robi się ten krok. Zwykle jedno; drugie jest małym znaczkiem
  w rogu. Nazwa to plik z folderu `logos/` bez `.svg`. Brakujące logo: za zgodą użytkownika pobierz kolorowy plik SVG
  z otwartego zbioru (np. Iconify `logos`, `devicon`, Wikimedia Commons) i zapisz go tam. Bez `logos` użyj `icon`.
- **`details`**: 3–5 konkretnych rzeczy, które skill robi, prostym językiem i bez kropki na końcu.
- **Opcjonalne:** `title`, `description`, `lead`, `role`, `name` grupy, `collapsed`, `icon`, `logos`, `where`, `details`, `note`, `you`, `milestone`.
- **Ikony:** `home`, `route`, `compass`, `plus-square`, `package`, `code`, `cart`, `cloud`, `megaphone`, `shield`, `image`,
  `clipboard`, `phone`, `send`, `terminal`, `database`, `globe`, `document`, `search`, `pencil`, `chart`, `branch`, `chat`,
  `users`, `server`, `layers`, `play`, `hand`, `minus`, `check`. Inna nazwa lub jej brak daje ikonę domyślną.
