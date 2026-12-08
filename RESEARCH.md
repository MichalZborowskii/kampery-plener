# Research i Audyt: Kampery Plener (`kamperyplener.pl`) -> Nowa wersja pokazowa 4x4

Data analizy: 08.12.2026
Źródło prawdy projektu: `kamperyplener.pl` (pobrane 08.12.2026), mail Macieja Janiszewskiego z 18.11.2026 (`kamperyplener.pl - zmiany na stronie opis dzialan`), notatki z `clients/kampery-plener.md` oraz kanał YouTube `@centrumkamperowewrocawkamp2868`.

---

## 1. Audyt obecnej strony `kamperyplener.pl`

Przegląd techniczny i merytoryczny obecnego WordPressa/Elementora ujawnił konkretne luki obniżające wiarygodność i konwersję:

1. **Martwy link w menu i stopce (`/faq/` -> 404):**
   W nawigacji na wszystkich stronach link do FAQ wskazuje `/faq/`, który zwraca błąd `HTTP 404`. Prawdziwa strona FAQ znajduje się pod roboczym adresem `/elementor-strona-60/`.
2. **Niespójność cenowa modelu MAN TGE AWD 4x4 180 KM automat:**
   - Na stronie głównej (`/`): **402 700 zł netto**.
   - Na podstronie `/oferta-2/`: **377 700 zł netto**.
   W projekcie pokazowym zachowano wartości z odpowiednich opisów `/oferta-2/` (377 700 zł netto dla MAN 4x4) i oznaczono ten punkt do szybkiej weryfikacji z Maciejem przed aktualizacją cennika.
3. **Brak czytelnego porównania pakietów i konfiguratora:**
   Na `/specyfikacja/` 29 opcji dodatkowych w 7 grupach siedzi w długich, statycznych akordeonach Elementora. Klient nie może sprawdzić sumy konfiguracji (netto/brutto), nie widzi zależności (np. zakaz łączenia paneli 2x180 W z klimatyzacją dachową Dometic, warianty Moon Organizer, akumulatory 150 Ah vs 300 Ah) i musi przepisywać nazwy ręcznie do formularza.
4. **Słaba ekspozycja segmentu 4x4:**
   Na stronie głównej wersje 4x4 pojawiają się obok standardowych FWD/RWD bez wyraźnego pozycjonowania wyprawowego. Pierwsza sekcja hero jest statyczna, bez filmu pokazującego pojazd w ruchu i warunkach terenowo-zimowych.
5. **Ślady starej domeny i wypożyczalni:**
   - Polityka prywatności (`/politykaprywatnosci/`) w treści odwołuje się do nieaktualnych adresów `https://klfold.cfolks.pl` oraz `wynajem@klfold.cfolks.pl` i starego operatora hostingu `JDM.pl`.
   - Opinia klienta "Joker" wspomina jeszcze o wynajmie kamperów (zachowana w treści zgodnie z dotychczasową decyzją klienta, ale warto zapytać Macieja o jej zostawienie lub zastąpienie opinią z zakupu/zabudowy).
6. **Błędy techniczne i językowe:**
   - Niespójna kolejność nagłówków na `/realizacje/` (powielone nazwy pojazdów `MERCEDES SPRINTER 319 CDI PRO 4x4 AWD automat` i `MAN TGE FWD 180 automat` bez filtrowania i opisu).
   - Literówki na stronie głównej, ofercie i FAQ: `"Przygoda zaczyna się, od kluczyka"`, `"Moźliwość"`, `"bez potrzeby korzystania z prądy"`, `"lodówką compressorową"`, `"poznaj nas biżej"`, brakujący pytajnik w `"Czy oferujecie gwarancję"`, `"przez zakupem"`, `"dzis"`.
   - Rozjechany slug strony oferty (`/oferta-2/`) i kontaktu (`/kontaktplener/`).

---

## 2. Analiza konkurencji (Polska i rynek zagraniczny)

### Rynek polski (producenci kampervanów premium i 4x4)

| Marka | Fokus 4x4 (Sprinter / MAN) | Wideo w Hero | Konfigurator | Jawność cen | Wyróżnik UX / pozycjonowanie |
|---|---|---|---|---|---|
| **Vannado** (`vannado.com/pl/`) | Mocny (Karakorum, Altiplano na MAN TGE 4x4 i Sprinter) | Tak | Tak | Nie | Silna narracja o materiałach naturalnych, jasny podział na 3 linie modelowe |
| **Avantura Campers** (`avanturacampers.pl`) | Mocny (m.in. MAN TGE 4x4) | Tak | Tak | Nie | Przyjazny układ z naciskiem na estetykę wnętrza, wyodrębniony proces współpracy |
| **AlesCamp** (`alescamp.pl`) | Mocny (Sprinter 4x4 L2H2/L3H2) | Nie | Tak | Tak (od...) | Czyste rozdzielenie detali stolarskich, realizacji i FAQ, widoczny punkt wejścia cenowego |
| **Wavecamper** (`wavecamper.com/pl/`) | Średni (głównie mniejsze busy + Ford/VW 4x4) | Tak | Tak | Nie | Modułowość i codzienna użyteczność, wyraźny podział napędów w nawigacji |
| **Globe-Traveller** (`globe-traveller.eu`) | Średni (linia Falcon na Crafterze 4x4) | Nie | Nie | Nie | Architektoniczny minimalizm, rysunki rzutów, mocny nacisk na całoroczność i podwójną podłogę |
| **Balcamp** (`balcamp.pl`) | Średni (seria SP na MAN/Sprinter 4x4) | Tak | Nie | Nie | Długa tradycja zabudów, ale strona cięższa i mniej przejrzysta na mobile |
| **Affinity** (`affinity-rv.eu`) | Niski (głównie FWD / układy rodzinne) | Tak | Tak | Tak | Duże zdjęcia motoryzacyjne, nacisk na ergonomię przestrzeni |

### Rynek zagraniczny (wzorce 4x4 / overland)

- **Storyteller Overland (USA, `storytelleroverland.com`):** Bezpośredni przekaz ekspedycyjny, wideo na pierwszym ekranie, wyraźna hierarchia wersji 4x4 z dużym kontrastem i krótkimi parametrami technicznymi zamiast ścian tekstu.
- **Outside Van (USA, `outsidevan.com`):** Przejrzyste portfolio realizacji z filtrowaniem po bazie i stylu zabudowy. Brak zgadywania, co firma faktycznie zbudowała i wydała klientom.
- **Terracamper (Niemcy, `terracamper.de`):** Połączenie dwóch rejestrów: emocjonalnych zdjęć w terenie oraz precyzyjnej, inżynierskiej siatki parametrów i kroków konfiguracji (wybór bazy -> układ -> dach -> opcje).

### Wniosek strategiczny dla Kampery Plener

Większość polskich producentów 4x4 (5 z 7 badanych) ukrywa ceny pod formularzem "Zapytaj o wycenę". Plener ma **trzy silne przewagi**, których nie wykorzystywała stara strona:
1. **Jawny cennik modeli bazowych i wszystkich 29 opcji dodatkowych netto.** Interaktywny konfigurator z natychmiastową wyceną netto/brutto stawia Plenera wyżej pod względem transparentności niż większość konkurentów.
2. **Wiarygodne pochodzenie z serwisu:** Plener przez lata rozbierał i naprawiał setki seryjnych kamperów innych marek. To nie jest slogan lifestyle, tylko twardy argument techniczny (izolacja, prowadzenie elektryki, Victron, aluminiowe moduły Moon Box IO i Moon Kitchen).
3. **Mocne zaplecze podwoziowe 4x4 (Mercedes Sprinter 319 CDI Pro AWD i MAN TGE 4x4 180 KM automat):** W nowej architekturze oba warianty 4x4 otwierają ofertę i konfigurator.

---

## 3. Mapowanie maila Macieja (18.11.2026) na projekt strony

| Wymaganie z maila Macieja | Wdrożenie w wersji pokazowej |
|---|---|
| 1. Kierunek wizerunkowy 4x4 (bez rezygnacji z RWD/FWD) | Hero z filmem Sprinter 4x4 w warunkach zimowo-terenowych, otwarcie oferty dwoma flagowcami 4x4 z oznaczeniem `4x4 AWD`, filtry napędu dla wszystkich 6 wariantów |
| 2. Zachowanie pomarańczowego koloru marki i rozsądny układ | Zachowany `#E65F00` jako główny akcent marki, hybryda ciemnego hero/realizacji z jasnymi, czytelnymi sekcjami specyfikacji i oferty |
| 3. Dopracowany, czytelny konfigurator pakietów i wyposażenia | 2-kolumnowy konfigurator w `specyfikacja.html#konfigurator`: wybór bazy + 7 kategorii i 29 opcji + wykluczanie wariantów (np. panele 180W bez klimatyzacji, jeden wariant Moon Organizer, 150Ah vs 300Ah) + suma netto/brutto + przeniesienie wybranych opcji do formularza wyceny |
| 4. Krótki film prezentujący samochód w ruchu (także na mobile!) | Dedykowane okno YouTube na desktopie (pełny ekran) i na mobile (ramka 16:9 zaraz pod headerem w pierwszym ekranie z przyciskiem dźwięku i play) z natychmiastowym plakatem pod spodem |
| 5. Gotowość pod kanał YouTube i galerie od stycznia (auto demo) | Osobna sekcja YouTube z lekkimi fasadami (4 filmy Plenera) w `o-nas.html` i na stronie głównej + centralne pliki `js/config.js` i `js/data.js` do dodawania kolejnych filmów i galerii w 1 minutę |
| 6. Naprawa błędów starej strony | Działająca podstrona `faq.html` zamiast 404, czyste adresy, uporządkowane realizacje z lightboxem, zaktualizowane linki w polityce prywatności |

---

## 4. Szybka instrukcja rozbudowy (podmiana filmu i dodawanie materiałów od stycznia)

1. **Podmiana filmu w Hero (gdy Maciej nagra własny film autem demo 4x4):**
   Otwórz `js/config.js` i podmień wartość `PLENER_CONFIG.hero.youtubeId` na ID nowego filmu z YouTube (np. z linku `youtube.com/watch?v=TWOJE_ID`). Możesz też zmienić `PLENER_CONFIG.hero.startSeconds` oraz `PLENER_CONFIG.hero.videoTitle`.
2. **Dodanie nowego filmu YouTube do sekcji "Obejrzyj nasze filmy":**
   Otwórz `js/data.js`, znajdź tablicę `PLENER_DATA.videos` i dopisz nowy obiekt z `id`, `category` i `title`. Miniaturka pobierze się automatycznie.
3. **Dodanie nowej galerii zdjęć z realizacji:**
   Wrzuć zoptymalizowane zdjęcia do `img/realizacje/`, a następnie dopisz wpisy w tablicy `PLENER_DATA.gallery` w `js/data.js` (z grupą `sprinter-4x4` lub `man-fwd`).
