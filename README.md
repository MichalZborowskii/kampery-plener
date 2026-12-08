# Kampery Plener - Nowa strona pokazowa 4x4

Projekt odświeżonej witryny **Kampery Plener** w estetyce hybrydowej (ciemne wejście z filmem 4x4 i realizacjami + jasne, czytelne sekcje oferty, specyfikacji i interaktywnego konfiguratora). Zachowuje 100% merytoryki, cenników i wyposażenia z `kamperyplener.pl`.

## Podgląd online (GitHub Pages)
- https://michalzborowskii.github.io/kampery-plener/

## Uruchomienie lokalne
Ze względu na odczyt parametrów URL i testowanie osadzania wideo otwieraj przez lokalny serwer HTTP:

```bash
python3 -m http.server 8765
```

Następnie otwórz http://localhost:8765/index.html.

## Szybka aktualizacja treści (od stycznia - auto demo i YouTube)
- Film YouTube w hero (desktop i mobile): edytuj `hero.youtubeId` oraz `hero.startSeconds` w `js/config.js`.
- Modele, ceny, 29 opcji konfiguratora w 7 grupach, galeria realizacji, filmy YouTube i FAQ: edytuj `js/data.js`.
- Szczegółowy audyt starej strony i analiza konkurencji 4x4: zobacz `RESEARCH.md`.
