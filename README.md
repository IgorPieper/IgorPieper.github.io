# Igor Pieper | wersja 0.1
1. Wgraj zawartość ZIP (włącznie z `.github/workflows/pages.yml` i `scripts/`) do głównego katalogu repozytorium `IgorPieper.github.io`, gałąź `main`.
2. W Settings → Pages → Build and deployment → Source wybierz **GitHub Actions**.
3. W Actions wybierz **Publish portfolio and refresh books** → Run workflow (main).
4. Workflow pobiera publiczne repozytorium Book_Takeaways i generuje pełną listę PL i EN. Publikacja następuje po udanym pobraniu. Jeśli pobranie zawiedzie, poprzednie wdrożenie pozostaje dostępne. Aktualizacja jest zaplanowana co 6 godzin; można uruchomić ją ręcznie. GitHub może opóźniać harmonogram.
5. Edytuj `content.js`, aby zmieniać pozostałe projekty i linki.

`books-data.js` w repozytorium zawiera wyłącznie niepełny awaryjny podgląd PL ze zrzutu ekranu. Workflow generuje jego pełny odpowiednik w artefakcie publikacji. Nie edytuj go ręcznie. Podgląd HTML może korzystać z publicznego API, a w razie błędu pokazuje dostępne dane awaryjne.

W `content.js` pole `supportUrl` ustaw na adres strony wsparcia, aby aktywować przycisk Wesprzyj. `contactEmail` to adres kopiowany do schowka.

Strona główna otwiera się domyślnie. Kliknięcie logo, nazwy Igor Pieper lub ponowne kliknięcie aktywnej kategorii prowadzi do strony głównej. W tablicy `currentWork` w `content.js` dodawaj aktualne projekty; obsługuje ona `title`, `titleEn`, `description`, `descriptionEn`, `url` i opcjonalne `image`.

Przykładowe kafelki znajdują się w obiekcie `placeholders` w `content.js`. Są oznaczone jako przykłady, nie mają linków i nie uczestniczą w sortowaniu opracowań. Usuń odpowiedni wpis, aby ukryć kafelek.
