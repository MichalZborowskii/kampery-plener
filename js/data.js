// Baza treści Kampery Plener - merytoryka z kamperyplener.pl (08.12.2026)
// Aby dodać nowe filmy YouTube lub galerie z realizacji, dopisz obiekty do poniższych tablic.

window.PLENER_DATA = {
  services: [
    {
      num: '01',
      title: 'Sprzedaż kamperów',
      desc: 'Gotowe kampervany - od ręki lub na zamówienie.'
    },
    {
      num: '02',
      title: 'Cena w parze z jakością',
      desc: 'Najlepszy stosunek ceny do jakości na rynku.'
    },
    {
      num: '03',
      title: 'Całoroczność i komfort zimowy',
      desc: 'Autorskie systemy docieplania o najwyższych parametrach.'
    },
    {
      num: '04',
      title: 'Budowa od podstaw',
      desc: 'Kompletna budowa kampervana od pustego busa po gotowy dom na kółkach.'
    },
    {
      num: '05',
      title: 'Warianty wyposażenia',
      desc: 'Możliwość dopasowania wyposażenia do Twoich potrzeb i stylu podróżowania.'
    },
    {
      num: '06',
      title: 'Pełna autonomiczność',
      desc: 'Gwarantujemy możliwość podróżowania bez potrzeby korzystania z prądu na kempingach.'
    }
  ],

  // Kolejność celowo eksponuje warianty 4x4 AWD jako modele flagowe.
  models: [
    {
      id: 'sprinter-4x4',
      brand: 'Mercedes-Benz',
      drive: '4x4',
      driveLabel: '4x4 AWD',
      gearbox: 'Automat',
      power: '190 KM',
      flagship: true,
      name: 'MERCEDES Sprinter 319 CDI Pro AWD 4x4 automat',
      shortName: 'Sprinter 319 CDI Pro AWD 4x4',
      priceNet: 402700,
      image: 'img/models/sprinter-4x4.jpg',
      summary: 'Wersja 4x4 stworzona do wypraw poza utwardzonymi drogami i w trudnych warunkach.',
      description: 'Kamper na bazie Mercedesa Sprinter z napędem na cztery koła - dla tych, którym zwykłe drogi już nie wystarczają. Silnik 319 CDI w połączeniu z układem AWD otwiera drzwi do miejsc, gdzie inne kampery po prostu nie dotrą.',
      features: [
        'Napęd AWD 4x4 - bez ograniczeń terenowych',
        'Mocny silnik 190 KM',
        'Automatyczna skrzynia biegów - komfort w każdym terenie',
        'Instalacja solarna i system zarządzania energią',
        'Przestronne wnętrze z ergonomicznym układem'
      ]
    },
    {
      id: 'man-4x4',
      brand: 'MAN',
      drive: '4x4',
      driveLabel: '4x4 AWD',
      gearbox: 'Automat',
      power: '180 KM',
      flagship: true,
      name: 'MAN TGE AWD 4x4 180 KM automat',
      shortName: 'MAN TGE AWD 4x4 180 automat',
      priceNet: 377700,
      image: 'img/models/man-4x4.jpg',
      summary: 'Wersja 4x4 stworzona do wypraw poza utwardzonymi drogami i w trudnych warunkach.',
      description: 'Najbardziej wszechstronna wersja z napędem 4x4 i automatem. Przeznaczona do podróży poza utwardzonymi drogami oraz dla osób planujących wyprawy w trudniejsze tereny i zimowe warunki.',
      features: [
        'Napęd na 4 koła - idealny do trudniejszych dróg',
        'Automat i silnik 180 KM - komfort jazdy',
        'Zaawansowane systemy kamperowe',
        'Pełne zaplecze kuchenne i sanitarne',
        'Instalacja solarna i akumulatory LiFePO4'
      ]
    },
    {
      id: 'sprinter-rwd',
      brand: 'Mercedes-Benz',
      drive: 'RWD',
      driveLabel: 'RWD',
      gearbox: 'Automat',
      power: '190 KM',
      flagship: false,
      name: 'MERCEDES Sprinter 319 CDI Pro RWD automat',
      shortName: 'Sprinter 319 CDI Pro RWD',
      priceNet: 379000,
      image: 'img/models/sprinter-rwd.jpg',
      summary: 'Wygodny kamper z automatyczną skrzynią do komfortowych podróży na każdej trasie.',
      description: 'Mocny silnik 319 CDI i automatyczna skrzynia biegów sprawiają, że długie trasy mijają bez wysiłku. Stworzona dla tych, którzy cenią komfort prowadzenia tak samo jak komfort nocowania.',
      features: [
        'Silnik 319 CDI - dynamika i niezawodność',
        'Mocny silnik 190 KM',
        'Automatyczna skrzynia biegów - komfort w każdych warunkach',
        'Przestronne wnętrze z ergonomicznym układem',
        'Instalacja solarna i system zarządzania energią'
      ]
    },
    {
      id: 'man-180-auto',
      brand: 'MAN',
      drive: 'FWD',
      driveLabel: 'FWD',
      gearbox: 'Automat',
      power: '180 KM',
      flagship: false,
      name: 'MAN TGE FWD 180 KM automat',
      shortName: 'MAN TGE FWD 180 automat',
      priceNet: 367700,
      image: 'img/models/man-fwd-1.jpg',
      summary: 'Wygodny kamper z automatyczną skrzynią do komfortowych podróży na każdej trasie.',
      description: 'Komfortowa odmiana z automatyczną skrzynią biegów i mocnym silnikiem. Idealna do częstych podróży i jazdy miejskiej, gdzie liczy się wygoda prowadzenia.',
      features: [
        'Automatyczna skrzynia - wygoda w trasie',
        'Mocny silnik 180 KM',
        'Ergonomiczny układ wnętrza z łóżkiem',
        'Wysokiej klasy wyposażenie kempingowe',
        'Okna dachowe z moskitierą + solar'
      ]
    },
    {
      id: 'man-180-man',
      brand: 'MAN',
      drive: 'FWD',
      driveLabel: 'FWD',
      gearbox: 'Manual',
      power: '180 KM',
      flagship: false,
      name: 'MAN TGE FWD 180 KM manual',
      shortName: 'MAN TGE FWD 180 manual',
      priceNet: 345700,
      image: 'img/models/man-fwd-2.jpg',
      summary: 'Mocniejsza wersja zapewniająca komfortową jazdę także przy pełnym obciążeniu.',
      description: 'Mocniejsza wersja z silnikiem 180 KM i manualną skrzynią, zapewniająca lepszą dynamikę jazdy przy zachowaniu rozsądnych kosztów. Dobry wybór na dalsze podróże i jazdę z pełnym obciążeniem.',
      features: [
        'Silnik 180 KM - większa moc i elastyczność',
        'Pełna zabudowa z komfortową strefą dzienną',
        'Funkcjonalna kuchnia i łazienka/prysznic',
        'Akumulatory LiFePO4 + panel solarny',
        'Ogrzewanie Truma Combi'
      ]
    },
    {
      id: 'man-140-man',
      brand: 'MAN',
      drive: 'FWD',
      driveLabel: 'FWD',
      gearbox: 'Manual',
      power: '140 KM',
      flagship: false,
      name: 'MAN TGE FWD 140 KM manual',
      shortName: 'MAN TGE FWD 140 manual',
      priceNet: 329700,
      image: 'img/models/man-fwd-1.jpg',
      summary: 'Kompaktowy kamper idealny do codziennych podróży oraz weekendowych wyjazdów.',
      description: 'Podstawowa, funkcjonalna wersja kampera z manualną skrzynią biegów. Idealna dla osób szukających prostego i ekonomicznego rozwiązania do podróży w 2-3 osoby, z pełną zabudową kempingową.',
      features: [
        'Ekonomiczna zabudowa kempingowa dla 2-4 osób',
        'Kuchnia z lodówką kompresorową',
        'Komfortowa przestrzeń mieszkalna i łóżko',
        'Ogrzewanie i instalacja 12 V / 230 V',
        'Okna dachowe z moskitierą'
      ]
    }
  ],

  whyUs: [
    {
      title: 'Najwyższa jakość',
      desc: 'Każdy kamper budujemy z najlepszych materiałów i komponentów - bez kompromisów.'
    },
    {
      title: 'Doświadczenie',
      desc: 'Lata serwisowania kamperów pozwalają nam unikać typowych błędów masowej produkcji.'
    },
    {
      title: 'Gwarancja',
      desc: 'Każda nasza realizacja objęta jest gwarancją - budujemy z myślą o trwałości.'
    },
    {
      title: 'Wsparcie po sprzedaży',
      desc: 'Nie zostawiamy klientów po zakupie - służymy pomocą i serwisem na każdym etapie.'
    }
  ],

  specKpis: [
    { label: 'Zabudowa wewnętrzna', value: 'Pełna tapicerka, szafki Moon Box IO' },
    { label: 'Strefa sypialna', value: 'Łóżko 195x130 cm, do 190 cm' },
    { label: 'Kuchnia', value: 'Moon Kitchen, lodówka 70 L' },
    { label: 'Okna i wentylacja', value: 'Okna uchylne, 2 dachowe' },
    { label: 'Łazienka', value: 'Prysznic, toaleta separacyjna' },
    { label: 'Całoroczność', value: 'Truma Combi D4, 89 L + 80 L' },
    { label: 'Instalacja elektryczna', value: 'LiFePO4 100 Ah, Victron' },
    { label: 'Oświetlenie', value: 'LED sufit + zewn. COB' }
  ],

  specDetails: [
    {
      title: 'Zabudowa wewnętrzna',
      image: 'img/interior/img-5117.jpg',
      paragraphs: [
        'Wnętrze kampervana zostało zaprojektowane z myślą o komforcie i funkcjonalności w codziennym użytkowaniu. Cała przestrzeń mieszkalna jest w pełni tapicerowana. Tapicerka obejmuje sufit, ściany, tylne drzwi oraz wnęki drzwi przesuwnych, co zapewnia bardzo dobrą izolację oraz przytulny, estetyczny charakter wnętrza.',
        'Górna zabudowa oparta jest na aluminiowych szafkach Moon Box IO z trwałymi frontami HPL. Szafki poprowadzone są na całej długości części mieszkalnej, łącznie z przestrzenią nad przednią ławką, oferując dużą ilość miejsca do przechowywania przy zachowaniu lekkiej konstrukcji i ergonomii.'
      ]
    },
    {
      title: 'Strefa sypialna',
      image: 'img/interior/img-5103.jpg',
      paragraphs: [
        'Strefa sypialna wyposażona jest w poprzeczne łóżko o długości 195 cm i szerokości 130 cm, zamontowane na aluminiowych podstawach Moon Garage dedykowanych do MAN, Craftera oraz wersji 4x4 ElectricThermo i WaterThermo H81 D43 z modułem 120 cm. Materac o wymiarach 130 x 190 cm posiada system poszerzeń umożliwiających komfortowy sen na szerokości do 190 cm.',
        'Łóżko otwierane jest od strony przedniej, co zapewnia wygodny dostęp do przestrzeni bagażowej i ułatwia codzienne użytkowanie pojazdu w trasie.'
      ]
    },
    {
      title: 'Kuchnia',
      image: 'img/interior/img-5157.jpg',
      paragraphs: [
        'Kuchnia wykonana została w systemie aluminiowym Moon Kitchen Solid Vandermoon. Wyposażona jest w umywalkę oraz wysuwany blat roboczy umieszczony nad lodówką kompresorową do zabudowy SLIM70 12/24 V o pojemności 70 litrów marki Indel B.',
        'Do gotowania przewidziano mobilną dwupalnikową kuchenkę gazową na kartusze TS267 Tiross, co daje elastyczność użytkowania zarówno wewnątrz pojazdu, jak i na zewnątrz pojazdu w trasie.'
      ]
    },
    {
      title: 'Okna i wentylacja',
      image: 'img/interior/img-5148.jpg',
      paragraphs: [
        'Kamper posiada boczne okna kamperowe uchylne z podwójnymi, profilowanymi i przyciemnianymi szybami. Jedno okno znajduje się w drzwiach przesuwnych, drugie w lewej ścianie przy stoliku.',
        'Nad strefą sypialną zamontowano dwa okna dachowe o wymiarach 40 x 40 cm, wyposażone w moskitiery i rolety, zapewniające bardzo dobrą wentylację oraz dostęp światła dziennego.'
      ]
    },
    {
      title: 'Łazienka',
      image: 'img/interior/img-5120.jpg',
      paragraphs: [
        'Łazienka została wyposażona w kabinę prysznicową z umywalką, szafką podumywalkową oraz toaletę separacyjną samoworkującą.',
        'Całość uzupełnia sufitowe oświetlenie LED oraz mechaniczna wentylacja, co pozwala na komfortowe użytkowanie niezależnie od warunków zewnętrznych.'
      ]
    },
    {
      title: 'Strefa dzienna',
      image: 'img/interior/img-5132.jpg',
      paragraphs: [
        'Za fotelem kierowcy znajduje się wygodna dwuosobowa ławka przeznaczona do użytkowania postojowego. Przy ławce zamontowano składany stolik z dodatkowym dolnym panelem, który można rozłożyć również dla osoby siedzącej na obróconym fotelu pasażera.',
        'Fotele kierowcy i pasażera wyposażone są w obrotnice, co pozwala w pełni wykorzystać przestrzeń mieszkalną podczas postoju.'
      ]
    },
    {
      title: 'Izolacja i wyposażenie zewnętrzne',
      image: 'img/interior/img-5695.jpg',
      paragraphs: [
        'Szyby przednie oraz szyba czołowa wyposażone są w panele termiczne poprawiające izolację termiczną oraz zapewniające prywatność.',
        'Z tyłu zabudowy sypialnianej dostępny jest zewnętrzny prysznic z możliwością korzystania z ciepłej i zimnej wody. W przednim zderzaku pojazdu zamontowano minimalistyczne gniazdo ładowania 230 V.'
      ]
    },
    {
      title: 'Całoroczność i komfort zimowy',
      image: 'img/interior/img-5107.jpg',
      paragraphs: [
        'Za komfort cieplny odpowiada system ogrzewania Truma Combi D4 sterowany panelem iNet X z kolorowym wyświetlaczem LCD oraz możliwością zdalnego sterowania przez aplikację.',
        'Kamper wyposażony jest w wskaźniki LCD poziomu wody czystej i szarej. Zbiornik wody czystej ma pojemność 89 litrów, natomiast zbiornik wody szarej 80 litrów.'
      ]
    },
    {
      title: 'Instalacja elektryczna',
      image: 'img/interior/img-5111.jpg',
      paragraphs: [
        'Instalacja elektryczna w kampervanie Plener w wersji podstawowej została zaprojektowana jako niezawodny i bezpieczny system zapewniający komfortowe użytkowanie pojazdu podczas podróży i postoju. Sterowanie instalacją odbywa się za pomocą panelu włączników z fizycznymi przyciskami, co gwarantuje prostą, intuicyjną obsługę oraz wysoką trwałość rozwiązania.',
        'Za ładowanie akumulatorów z zewnętrznego źródła zasilania odpowiada ładowarka Victron AC DC o mocy 15 A. Podczas jazdy energia dostarczana jest przez ładowarkę Victron Orion-Tr 12/12 9A, która stabilnie doładowuje system z alternatora pojazdu.',
        'Energia magazynowana jest w akumulatorach LiFePO4 o łącznej pojemności 100 Ah, zapewniających odpowiednią autonomię energetyczną do standardowego użytkowania kampera w wersji podstawowej. Cała instalacja wyposażona jest w pełny system zabezpieczeń elektrycznych oraz centralny wyłącznik masowy. Do dyspozycji użytkownika przewidziano cztery gniazda USB oraz trzy gniazda 230 V.'
      ]
    },
    {
      title: 'Oświetlenie',
      image: 'img/interior/img-5143.jpg',
      paragraphs: [
        'Oświetlenie wnętrza realizowane jest przez ciągły pas LED w suficie na całej długości zabudowy, sterowany fizycznym przełącznikiem przy wejściu. Dodatkowe listwy LED zamontowano pod szafkami górnymi nad łóżkiem po obu stronach, nad modułem kuchennym oraz nad ławką i stolikiem.',
        'W toalecie zastosowano sufitową lampkę LED. Oświetlenie zewnętrzne drzwi zintegrowane z rynną deszczową LED COB Viganella 180 dedykowane jest do modeli Crafter, MAN i Sprinter.'
      ]
    }
  ],

  configGroups: [
    {
      id: 'namiot',
      title: 'PAKIET FULL NAMIOT SYPIALNY',
      openByDefault: true,
      options: [
        {
          id: 'pakiet-namiot',
          title: 'PAKIET FULL NAMIOT SYPIALNY',
          priceNet: 37500,
          bullets: [
            'Materac o wymiarach 200x110 cm',
            'Podsufitka z listwą LED',
            'Doprowadzenie ogrzewania',
            'Gniazdo zapalniczkowe',
            'Panel fotowoltaiczny wraz z kontrolerem Victron',
            'Panele termiczne na zimniejsze warunki'
          ]
        }
      ]
    },
    {
      id: 'zabudowa',
      title: 'ZABUDOWA I UKŁAD WNĘTRZA',
      openByDefault: true,
      options: [
        {
          id: 'fotele-lotnicze',
          title: 'Dwa dodatkowe fotele lotnicze z podłokietnikami oraz systemem ISOFIX umożliwiające rozbudowę kampera do wersji czteroosobowej wraz z homologacją',
          priceNet: 16600
        },
        {
          id: 'markiza-dometic',
          title: 'Markiza Dometic o długości 3 metrów z dedykowanym systemem montażowym oraz przygotowaniem pod instalację fotowoltaiczną',
          priceNet: 3900
        },
        {
          id: 'okna-tylne',
          title: 'Dwa okna kamperowe dwuszybowe z żaluzją i moskitierą o wymiarach 50 x 50 cm montowane w drzwiach tylnych',
          priceNet: 5980
        },
        {
          id: 'moon-org-max-bez',
          title: 'Moon Organizer Max bez okien w drzwiach tylnych',
          priceNet: 3930,
          exclusiveGroup: 'moon-organizer',
          note: 'Wybierz jeden z 3 wariantów Moon Organizer'
        },
        {
          id: 'moon-org-bez',
          title: 'Moon Organizer bez okien w drzwiach tylnych oraz bez tapicerki drzwi tylnych',
          priceNet: 3900,
          exclusiveGroup: 'moon-organizer',
          note: 'Wybierz jeden z 3 wariantów Moon Organizer'
        },
        {
          id: 'moon-org-max-okna',
          title: 'Moon Organizer Max przeznaczony do wersji z fabrycznymi oknami w drzwiach tylnych',
          priceNet: 3930,
          exclusiveGroup: 'moon-organizer',
          note: 'Wybierz jeden z 3 wariantów Moon Organizer'
        },
        {
          id: 'szuflada-tyl',
          title: 'Szuflada w przedziale tylnym na pełną szerokość pojazdu z wysuwem 1,5 m i udźwigiem 120 kg',
          priceNet: 3800
        },
        {
          id: 'szafki-molle',
          title: 'Aluminiowe szafki Moon Box IO z systemem Light Molle oraz dwukolorowym punktowym oświetleniem LED pod każdą szafką',
          priceNet: 1250
        },
        {
          id: 'dywaniki',
          title: 'Dywaniki dopasowane do pojazdu',
          priceNet: 2450
        }
      ]
    },
    {
      id: 'elektryka',
      title: 'ELEKTRYKA I ZARZĄDZANIE ENERGIĄ',
      openByDefault: false,
      options: [
        {
          id: 'victron-multiplus',
          title: 'Victron Multiplus Compact 12/1600/70-16 230 V umożliwiający korzystanie z gniazd 230 V bez podłączenia do zewnętrznego źródła prądu',
          priceNet: 5360
        },
        {
          id: 'lifepo4-150',
          title: 'Dopłata do akumulatora LiFePO4 o pojemności 150 Ah (pierwsza sztuka)',
          priceNet: 360,
          exclusiveGroup: 'battery-upgrade',
          note: 'Wariant akumulatora (150 Ah lub 300 Ah)'
        },
        {
          id: 'lifepo4-300',
          title: 'Zestaw dwóch akumulatorów LiFePO4 o pojemności 150 Ah łączny pakiet 300 Ah',
          priceNet: 2320,
          exclusiveGroup: 'battery-upgrade',
          note: 'Wariant akumulatora (150 Ah lub 300 Ah)'
        },
        {
          id: 'victron-smartshunt',
          title: 'Victron SmartShunt 500 A 50 mV',
          priceNet: 670
        },
        {
          id: 'victron-cerbo',
          title: 'System zarządzania energią Victron Cerbo GX MK2 wraz z GX Touch 70 oraz GX IO Extender 150',
          priceNet: 4830
        },
        {
          id: 'victron-xs-50',
          title: 'Ładowarka z alternatora Victron XS 50A',
          priceNet: 2330
        },
        {
          id: 'victron-230-30',
          title: 'Ładowarka Victron 230V o mocy 30A',
          priceNet: 680
        },
        {
          id: 'epever-1000',
          title: 'Przetwornica napięcia Epever IPB1000-12 1000 W',
          priceNet: 1730,
          exclusiveGroup: 'inverter',
          note: 'Wybierz moc przetwornicy (1000 W lub 500 W)'
        },
        {
          id: 'epever-500',
          title: 'Przetwornica napięcia Epever IPB500-12 500 W',
          priceNet: 1330,
          exclusiveGroup: 'inverter',
          note: 'Wybierz moc przetwornicy (1000 W lub 500 W)'
        },
        {
          id: 'auto-led-szafki',
          title: 'Automatyczne wewnętrzne oświetlenie szafek wiszących',
          priceNet: 1660
        },
        {
          id: 'lampki-lozko',
          title: 'Dwie dodatkowe lampki LED do czytania nad łóżkiem po prawej stronie pojazdu',
          priceNet: 730
        }
      ]
    },
    {
      id: 'fotowoltaika',
      title: 'FOTOWOLTAIKA',
      openByDefault: false,
      options: [
        {
          id: 'pv-150',
          title: 'Pakiet dwóch paneli fotowoltaicznych 150 W z kontrolerem Victron SmartSolar MPPT 100/20',
          priceNet: 2650,
          exclusiveGroup: 'pv-kit',
          note: 'Wybierz jeden pakiet PV (150 W lub 180 W)'
        },
        {
          id: 'pv-180',
          title: 'Pakiet dwóch paneli fotowoltaicznych 180 W z kontrolerem Victron SmartSolar MPPT 100/30 dostępny wyłącznie w konfiguracji bez klimatyzacji dachowej',
          priceNet: 2690,
          exclusiveGroup: 'pv-kit',
          conflictsWith: ['klima-dometic'],
          note: 'Wyklucza się z klimatyzacją dachową Dometic'
        },
        {
          id: 'pv-mocowania',
          title: 'System mocowań dachowych pod instalację fotowoltaiczną',
          priceNet: 2430
        }
      ]
    },
    {
      id: 'ogrzewanie',
      title: 'OGRZEWANIE, KLIMATYZACJA I WENTYLACJA',
      openByDefault: false,
      options: [
        {
          id: 'truma-d6e',
          title: 'Truma Combi D 6E z panelem iNet X nowej generacji z kolorowym wyświetlaczem LCD i możliwością zdalnego sterowania przez aplikację',
          priceNet: 2730
        },
        {
          id: 'klima-dometic',
          title: 'Klimatyzacja dachowa Dometic FreshJet FJX7 inwerterowa',
          priceNet: 10500,
          conflictsWith: ['pv-180'],
          note: 'Wyklucza pakiet paneli 2x180 W'
        },
        {
          id: 'wentylator-plusfan',
          title: 'Dodatkowy wentylator dachowy PlusFan w tylnej części pojazdu nad łóżkiem',
          priceNet: 830
        }
      ]
    },
    {
      id: 'zima',
      title: 'CAŁOROCZNOŚĆ I KOMFORT ZIMY',
      openByDefault: false,
      options: [
        {
          id: 'wyciszenie-kabiny',
          title: 'Dodatkowe kompletne wyciszenie i docieplenie kabiny kierowcy obejmujące podłogę, drzwi, sufit, klapę silnika oraz przednie nadkola',
          priceNet: 10950
        }
      ]
    },
    {
      id: 'serwis-man',
      title: 'DODATKOWY PAKIET SERWISOWY COMFORT SUPER MAN',
      openByDefault: false,
      options: [
        {
          id: 'comfort-super-man',
          title: 'Pakiet serwisowy Comfort Super MAN - okres trwania 48 miesięcy, przebieg roczny 25 000 km, przebieg całkowity 100 000 km',
          priceNet: 3636,
          brandOnly: 'MAN',
          note: 'Dla baz MAN TGE'
        }
      ]
    }
  ],

  gallery: [
    {
      id: 'r1',
      group: 'sprinter-4x4',
      groupLabel: 'Mercedes Sprinter 4x4 AWD',
      title: 'Oliwkowy Mercedes Sprinter 319 CDI Pro 4x4 AWD - wersja wyprawowa',
      src: 'img/realizacje/sprinter-las-01.jpg',
      photos: [
        { src: 'img/realizacje/sprinter-las-01.jpg', caption: 'Przód z wyciągarką WARN, snorkelem i listwą LED' },
        { src: 'img/realizacje/sprinter-las-02.jpg', caption: 'Profil terenowy z oklejeniem topograficznym i oponami A/T' },
        { src: 'img/realizacje/sprinter-las-03.jpg', caption: 'Tył z logotypem Plener i hakiem holowniczym' },
        { src: 'img/realizacje/sprinter-las-04.jpg', caption: 'Detal przodu: wyciągarka WARN, snorkel i koła Yokohama A/T4' },
        { src: 'img/realizacje/sprinter-las-05.jpg', caption: 'Ujęcie wyprawowe w lesie' }
      ]
    },
    {
      id: 'r2',
      group: 'sprinter-4x4',
      groupLabel: 'Mercedes Sprinter 4x4 AWD',
      title: 'Szaroniebieski Mercedes Sprinter 319 CDI Pro 4x4 AWD - oklejenie Plener',
      src: 'img/realizacje/sprinter2-04.jpg',
      photos: [
        { src: 'img/realizacje/sprinter2-04.jpg', caption: 'Konfiguracja z oponami BFGoodrich A/T, markizą i oklejeniem Plener' },
        { src: 'img/realizacje/sprinter2-01.jpg', caption: 'Profil boczny z poszerzeniami karoserii i bagażnikiem dachowym' },
        { src: 'img/realizacje/sprinter2-03.jpg', caption: 'Widok od strony kierowcy - poszerzenie sypialni i okna 50x50' },
        { src: 'img/realizacje/sprinter2-02.jpg', caption: 'Egzemplarz przed aplikacją pakietu oklejenia i kół A/T' }
      ]
    },
    {
      id: 'r3',
      group: 'sprinter-4x4',
      groupLabel: 'Mercedes Sprinter',
      title: 'Grafitowy Mercedes Sprinter 319 CDI Pro - pełna zabudowa Moon Box IO',
      src: 'img/interior/img-5798.jpg',
      photos: [
        { src: 'img/interior/img-5798.jpg', caption: 'Wrocławski Rynek - otwarta strefa wejściowa, markiza i oklejenie Plener' },
        { src: 'img/interior/img-5686.jpg', caption: 'W trasie - grafitowy Mercedes Sprinter z oklejeniem Plener' },
        { src: 'img/interior/img-5800.jpg', caption: 'Bagażnik z wysuwaną platformą i organizerami na drzwiach' },
        { src: 'img/interior/img-5103.jpg', caption: 'Strefa sypialna z klimatyzacją Dometic i łóżkiem poprzecznym' },
        { src: 'img/interior/img-5117.jpg', caption: 'Aluminiowe szafki górne Moon Box IO z dębowym frontem' }
      ]
    },
    {
      id: 'r4',
      group: 'man-fwd',
      groupLabel: 'MAN TGE 180',
      title: 'MAN TGE 3.180 - grafitowa zabudowa wyprawowa z poszerzeniami',
      src: 'img/realizacje/man-01.jpg',
      photos: [
        { src: 'img/realizacje/man-01.jpg', caption: 'Profil boczny z poszerzeniami karoserii i oknami 50x50' },
        { src: 'img/realizacje/man-02.jpg', caption: 'Widok od tyłu z bagażnikiem dachowym' },
        { src: 'img/realizacje/man-03.jpg', caption: 'Przód pojazdu MAN TGE 3.180' },
        { src: 'img/realizacje/man-04.jpg', caption: 'Gotowy egzemplarz przed halą warsztatową Plener' }
      ]
    },
    {
      id: 'r5',
      group: 'man-fwd',
      groupLabel: 'MAN TGE 140',
      title: 'MAN TGE 3.140 - srebrna zabudowa całoroczna',
      src: 'img/realizacje/man2-01.jpg',
      photos: [
        { src: 'img/realizacje/man2-01.jpg', caption: 'Srebrny MAN TGE 3.140 - przód i profil boczny' },
        { src: 'img/realizacje/man2-02.jpg', caption: 'Widok boczny z poszerzeniami i przyciemnianymi oknami' }
      ]
    },
    {
      id: 'r6',
      group: 'flota',
      groupLabel: 'Flota Plener',
      title: 'Wydane kampervany przed warsztatem we Wrocławiu',
      src: 'img/realizacje/man2-04.jpg',
      photos: [
        { src: 'img/realizacje/man2-04.jpg', caption: 'MAN TGE 3.180 oraz dwa Mercedesy Sprinter 4x4 AWD przed wydaniem' },
        { src: 'img/realizacje/man2-03.jpg', caption: 'Dwa Mercedesy Sprinter 4x4 AWD - wersja z otwartym namiotem dachowym i szaroniebieska' },
        { src: 'img/realizacje/sprinter-03.jpg', caption: 'Otwarty namiot dachowy na Mercedesie Sprinterze 319 CDI 4x4 AWD' }
      ]
    }
  ],

  videos: [
    {
      id: 'cCL500sgYcM',
      category: 'Prezentacja marki',
      title: 'Plener - NOWA MARKA KAMPERVANÓW NA POLSKIM RYNKU'
    },
    {
      id: 'uAAGHusOYNI',
      category: 'Wnętrze i zabudowa',
      title: 'NOWY campervan na polskim rynku | Prezentacja środka kampera PLENER'
    },
    {
      id: '0beg77nCsfk',
      category: 'Strefa sanitarna',
      title: 'Prezentacja ŁAZIENKI nowego campervana - Plener'
    },
    {
      id: 'XBSu968bmf8',
      category: 'Serwis i doposażenie',
      title: 'Kupiłeś kampera lub przyczepę kempingową? Sprawdź, jak najlepiej doposażyć'
    }
  ],

  reviews: [
    {
      author: 'AZ',
      text: 'Długo czekałem z wystawieniem opinii, żeby sprawdzić po czasie efekty pracy serwisu i dziś mogę powiedzieć, że wszystko działa bez zarzutu i całość zakończyła się pełnym sukcesem. Mimo wielu przeciwności firma wywiązała się z ustaleń i odpowiedzialnie podeszła do tematu. Rzetelne podejście i dobra komunikacja. Polecam.'
    },
    {
      author: 'Joker',
      text: 'Bardzo dobre miejsce do zakupu kampera, serwisu jak również wynajmu. Duża oferta kamperów! My właśnie odebraliśmy nasz hotel na kółkach. Fachowa pomoc przy wyborze jak również przy doradzeniu świetnych dodatków z których będzie nam się lepiej korzystało podczas wyjazdu. Polecam serdecznie!'
    },
    {
      author: 'Czesława Dzimira Gawin',
      text: 'Polecam z całego serca i duszy serwisowanie i naprawy w tej firmie. Ludzie skupieni na drugim człowieku, znający swój fach i zawsze gotowi do pomocy. Nawet jak się jest 2000 tys. km. od nich to i tak pomogą. Bo potrafią i chcą. Gdyby wszyscy tak pracowali to ŚWIAT byłby piękniejszy. Pozdrawiam serdecznie.'
    }
  ],

  faq: [
    {
      q: 'Na jakiej bazie budujecie kampervany?',
      a: 'Specjalizujemy się w zabudowach na bazie MAN TGE oraz Mercedes Sprinter (w tym wariantach 4x4 AWD), ale jesteśmy otwarci na inne modele - skontaktuj się z nami, aby omówić możliwości.'
    },
    {
      q: 'Ile trwa budowa kampera od podstaw?',
      a: 'Czas realizacji zależy od zakresu projektu - zazwyczaj od 8 do 16 tygodni. Po ustaleniu szczegółów podajemy dokładny termin.'
    },
    {
      q: 'Czy mogę zamówić zabudowę częściową?',
      a: 'Tak! Wykonujemy zarówno kompletne zabudowy, jak i pojedyncze elementy - np. instalację elektryczną, kuchnię czy łazienkę.'
    },
    {
      q: 'Czy oferujecie gwarancję?',
      a: 'Tak, każda nasza zabudowa objęta jest gwarancją. Szczegóły gwarancji ustalamy indywidualnie w zależności od zakresu prac.'
    },
    {
      q: 'Czy mogę zobaczyć kampera przed zakupem?',
      a: 'Oczywiście! Zapraszamy do naszego warsztatu przy ul. Stawowej 18 we Wrocławiu-Wróblowicach, gdzie można obejrzeć nasze realizacje i porozmawiać o projekcie.'
    },
    {
      q: 'Jak wygląda proces zamawiania?',
      a: 'Zaczynamy od rozmowy o Twoich potrzebach, następnie przygotowujemy projekt i wycenę. Po akceptacji rozpoczynamy budowę z regularnymi aktualizacjami postępów.'
    },
    {
      q: 'Czy doposażacie istniejące kampery?',
      a: 'Tak! Zajmujemy się modernizacją i doposażaniem istniejących kamperów - od wymiany instalacji po montaż nowych systemów.'
    },
    {
      q: 'Czy sprzedajecie gotowe kampery?',
      a: 'Tak, w naszej ofercie znajdują się gotowe kampervany premium. Sprawdź naszą stronę realizacji lub skontaktuj się po aktualną dostępność.'
    }
  ],

  serviceGroups: [
    {
      num: '01',
      title: 'Zewnętrze, solary i energia',
      items: [
        'Montaż markiz do kamperów i przyczep kempingowych',
        'Montaż instalacji fotowoltaicznych w kamperach i przyczepach kempingowych',
        'Montaż lub wymiana akumulatorów we wszystkich technologiach',
        'Montaż przetwornic 12 V / 230 V',
        'Montaż dodatkowych instalacji akumulatorowych'
      ]
    },
    {
      num: '02',
      title: 'Komfort, gaz, woda i klima',
      items: [
        'Montaż klimatyzacji dachowych i podławkowych',
        'Montaż instalacji GAS BANK i systemów Dual Control',
        'Montaż piekarników w kamperach i przyczepach',
        'Montaż gniazd zewnętrznych gazu',
        'Montaż pryszniców zewnętrznych'
      ]
    },
    {
      num: '03',
      title: 'Podwozie, okna i multimedia',
      items: [
        'Montaż systemów zawieszeń pneumatycznych tylnej osi w kamperach',
        'Montaż routerów Wi-Fi',
        'Montaż okien dachowych i bocznych',
        'Montaż systemów TV SAT i DVB-T',
        'Montaż dodatkowych wyjść prądowych na zewnątrz kampera lub przyczepy'
      ]
    }
  ],

  serviceBrands: [
    'Dometic', 'Truma', 'Sinclair', 'Kampa', 'Berger', 'Fiamma',
    'Webasto', 'AZO Digital', 'VOLT', 'Thule', 'Reimo', 'MTT System', 'System MA-VE'
  ],

  serviceGallery: [
    {
      id: 'sg1',
      group: 'serwis',
      groupLabel: 'Prace montażowe',
      title: 'Montaż wyposażenia i elementów wnętrza na stanowisku serwisowym',
      src: 'img/serwis/serwis-01.jpg'
    },
    {
      id: 'sg2',
      group: 'serwis',
      groupLabel: 'Prace montażowe',
      title: 'Instalacja i dopasowanie stolika oraz systemów zabudowy',
      src: 'img/serwis/serwis-02.jpg'
    },
    {
      id: 'sg3',
      group: 'serwis',
      groupLabel: 'Zabudowa serwisowa',
      title: 'Prace stolarsko-montażowe w strefie mieszkalnej kampera',
      src: 'img/serwis/serwis-03.jpg'
    },
    {
      id: 'sg4',
      group: 'serwis',
      groupLabel: 'Instalacje wewnętrzne',
      title: 'Dopasowanie podzespołów i prowadzenie instalacji',
      src: 'img/serwis/serwis-04.jpg'
    },
    {
      id: 'sg5',
      group: 'serwis',
      groupLabel: 'Serwis kamperów',
      title: 'Modernizacja i przegląd zabudowy kampera',
      src: 'img/serwis/serwis-05.jpg'
    },
    {
      id: 'sg6',
      group: 'serwis',
      groupLabel: 'Warsztat Wrocław',
      title: 'Prace serwisowe i kontrola połączeń w kamperze',
      src: 'img/serwis/serwis-06.jpg'
    },
    {
      id: 'sg7',
      group: 'serwis',
      groupLabel: 'Naprawy i diagnostyka',
      title: 'Serwis podzespołów mechanicznych i zabudowy kempingowej',
      src: 'img/serwis/serwis-07.jpg'
    },
    {
      id: 'sg8',
      group: 'serwis',
      groupLabel: 'Autoryzowany serwis',
      title: 'Szczegółowa weryfikacja i naprawa elementów wyposażenia',
      src: 'img/serwis/serwis-08.jpg'
    },
    {
      id: 'sg9',
      group: 'serwis',
      groupLabel: 'Zespół serwisowy',
      title: 'Stanowisko serwisowe Kampery Plener we Wrocławiu-Wróblowicach',
      src: 'img/serwis/serwis-09.jpg'
    }
  ],

  accessories: [
    {
      id: 'acc-01',
      category: 'zabezpieczenia',
      categoryLabel: 'Zabezpieczenie kampera przed kradzieżą',
      title: 'Alarm do kampera ze śledzeniem GPS',
      price: '3 850,00 zł',
      priceType: 'brutto',
      desc: 'Autoalarm Sirius GPS z lokalizacją pojazdu i montażem w naszym serwisie.',
      image: 'img/akcesoria/akc-01.jpg'
    },
    {
      id: 'acc-02',
      category: 'zabezpieczenia',
      categoryLabel: 'Zabezpieczenie kampera przed kradzieżą',
      title: 'Blokada kierownicy do kampera wraz z montażem',
      price: '1 700,00 zł',
      priceType: 'brutto',
      desc: 'Mechaniczna blokada antykradzieżowa Bear-Lock z profesjonalnym montażem.',
      image: 'img/akcesoria/akc-02.jpg'
    },
    {
      id: 'acc-03',
      category: 'zabezpieczenia',
      categoryLabel: 'Zabezpieczenie kampera przed kradzieżą',
      title: 'Blokada skrzyni biegów do kampera wraz z montażem',
      price: '1 500,00 zł',
      priceType: 'brutto',
      desc: 'Trwałe zabezpieczenie mechaniczne skrzyni biegów dopasowane do bazy kampera.',
      image: 'img/akcesoria/akc-03.jpg'
    },
    {
      id: 'acc-04',
      category: 'serwis-zawieszenie',
      categoryLabel: 'Poziomowanie i zawieszenia',
      title: 'System poziomowania hydraulicznego MA-VE',
      price: '22 000,00 zł',
      priceType: 'brutto + montaż',
      desc: 'Automatyczny hydrauliczny system poziomowania kampera w każdych warunkach terenowych.',
      image: 'img/akcesoria/akc-04.jpg'
    },
    {
      id: 'acc-05',
      category: 'serwis-zawieszenie',
      categoryLabel: 'Poziomowanie i zawieszenia',
      title: 'Montaż zawieszenia pneumatycznego do kampera',
      price: '999,00 zł',
      priceType: 'brutto (sam montaż)',
      desc: 'Profesjonalny montaż układu pneumatycznego tylnej osi na stanowisku serwisowym.',
      image: 'img/akcesoria/akc-05.jpg'
    },
    {
      id: 'acc-06',
      category: 'serwis-zawieszenie',
      categoryLabel: 'Poziomowanie i zawieszenia',
      title: 'Zawieszenie pneumatyczne do kampera FORD TRANSIT MK8',
      price: '1 999,00 zł',
      priceType: 'brutto',
      desc: 'Zestaw pneumatyczny podnoszący stabilność jazdy i dopuszczalne obciążenie tylnej osi.',
      image: 'img/akcesoria/akc-06.jpg'
    },
    {
      id: 'acc-07',
      category: 'serwis-zawieszenie',
      categoryLabel: 'Poziomowanie i zawieszenia',
      title: 'Zawieszenie pneumatyczne do kampera DUCATO, BOXER, JUMPER',
      price: '1 999,00 zł',
      priceType: 'brutto',
      desc: 'Kompletne zawieszenie pneumatyczne dla najpopularniejszych podwozi kamperowych.',
      image: 'img/akcesoria/akc-07.jpg'
    },
    {
      id: 'acc-08',
      category: 'serwis-zawieszenie',
      categoryLabel: 'Przedsezonowy serwis',
      title: 'Przegląd przedsezonowy kampera lub przyczepy',
      price: '499,00 zł',
      priceType: 'brutto',
      desc: 'Przegląd przedsezonowy i coroczny instalacji, szczelności oraz podzespołów przed wyjazdem.',
      image: 'img/akcesoria/akc-08.jpg'
    },
    {
      id: 'acc-09',
      category: 'akumulatory',
      categoryLabel: 'Akumulatory LiFePO4',
      title: 'Akumulator JLFP12-100B Enerblock 12V 100Ah LiFePO4',
      price: '1 750,00 zł',
      priceType: 'brutto',
      desc: 'System BMS i komunikacja Bluetooth. Wyższa odporność na głębokie rozładowania niż AGM/GEL, bez efektu pamięci.',
      image: 'img/akcesoria/akc-09.jpg'
    },
    {
      id: 'acc-10',
      category: 'akumulatory',
      categoryLabel: 'Akumulatory LiFePO4',
      title: 'Akumulator JLFP12-120B Enerblock 12V 120Ah LiFePO4 BMS 1536 Wh',
      price: '2 299,00 zł',
      priceType: 'brutto',
      desc: 'Niska waga, szeroki zakres temperatur pracy, BMS i Bluetooth oraz szybkie ładowanie z zachowaniem pełnej pojemności.',
      image: 'img/akcesoria/akc-10.jpg'
    },
    {
      id: 'acc-11',
      category: 'akumulatory',
      categoryLabel: 'Akumulatory LiFePO4',
      title: 'Akumulator LiFePO4 LP12-100 100Ah 12V 150A Bluetooth mata grzewcza',
      price: '1 449,00 zł',
      priceType: 'brutto',
      desc: 'Zintegrowana mata grzewcza do bezpiecznego ładowania zimą, BMS 150 A i podgląd Bluetooth.',
      image: 'img/akcesoria/akc-11.jpg'
    },
    {
      id: 'acc-12',
      category: 'akumulatory',
      categoryLabel: 'Akumulatory LiFePO4',
      title: 'Akumulator LiFePO4 LP12-150 150Ah 12V 150A Bluetooth mata grzewcza',
      price: '1 999,00 zł',
      priceType: 'brutto',
      desc: 'Większa autonomia na wyjazdy off-grid: 150 Ah z matą grzewczą i modułem Bluetooth.',
      image: 'img/akcesoria/akc-12.jpg'
    },
    {
      id: 'acc-13',
      category: 'akumulatory',
      categoryLabel: 'Akumulatory LiFePO4',
      title: 'Akumulator LiFePO4 LP12-200 200Ah 12V 150A Bluetooth mata grzewcza',
      price: '2 749,00 zł',
      priceType: 'brutto',
      desc: 'Pojemny pakiet 200 Ah z matą grzewczą do pracy całorocznej i obsługą dużych odbiorników 230 V.',
      image: 'img/akcesoria/akc-13.jpg'
    },
    {
      id: 'acc-14',
      category: 'namioty',
      categoryLabel: 'Namioty dachowe',
      title: 'Namiot dachowy do samochodu 2-osobowy',
      price: '4 117,50 zł',
      priceType: 'brutto',
      desc: 'Lekki namiot dachowy dla 2 osób do montażu na aucie wyprawowym lub osobowym.',
      image: 'img/akcesoria/akc-14.jpg'
    },
    {
      id: 'acc-15',
      category: 'namioty',
      categoryLabel: 'Namioty dachowe',
      title: 'Dragon Winch Namiot dachowy typu R do samochodu 2-osobowy',
      price: '7 399,00 zł',
      priceType: 'brutto',
      desc: 'Aluminiowa konstrukcja, łatwy transport oraz wysokiej jakości wodoodporne materiały.',
      image: 'img/akcesoria/akc-15.jpg'
    },
    {
      id: 'acc-16',
      category: 'namioty',
      categoryLabel: 'Namioty dachowe',
      title: 'Dragon Winch Namiot dachowy typu S do samochodu 2-osobowy',
      price: '8 899,00 zł',
      priceType: 'brutto',
      desc: 'Wzmocniona aluminiowa obudowa i przestronne wnętrze sypialne dla 2 osób.',
      image: 'img/akcesoria/akc-16.jpg'
    },
    {
      id: 'acc-17',
      category: 'klimatyzacja',
      categoryLabel: 'Klimatyzacja i montaż',
      title: 'Klimatyzator Dometic FreshJet FJX4 2200 wraz z montażem',
      price: '9 999,00 zł',
      priceType: 'brutto (z montażem)',
      desc: 'Kompleksowy zakup i autoryzowany montaż dachowej klimatyzacji Dometic FJX4 2200.',
      image: 'img/akcesoria/akc-17.jpg'
    },
    {
      id: 'acc-18',
      category: 'klimatyzacja',
      categoryLabel: 'Klimatyzacja i montaż',
      title: 'Klimatyzator Dometic FreshJet FJX7 2200',
      price: '11 999,00 zł',
      priceType: 'brutto',
      desc: 'Cichy, wydajny klimatyzator inwerterowy nowej generacji z pompą ciepła.',
      image: 'img/akcesoria/akc-18.jpg'
    },
    {
      id: 'acc-19',
      category: 'klimatyzacja',
      categoryLabel: 'Klimatyzacja i montaż',
      title: 'Montaż klimatyzacji w przyczepie lub kamperze',
      price: '1 000 - 1 200 zł',
      priceType: 'netto',
      desc: 'Montaż w miejsce okna dachowego 40x40 cm: 1 000 zł netto. Z wycinaniem nowego otworu: 1 200 zł netto.',
      image: 'img/akcesoria/akc-19.jpg'
    },
    {
      id: 'acc-20',
      category: 'klimatyzacja',
      categoryLabel: 'Klimatyzacja i montaż',
      title: 'Klimatyzator Sinclair ASV-35BS',
      price: '4 799,00 zł',
      priceType: 'brutto',
      desc: 'Klimatyzator dachowy Sinclair przeznaczony do kamperów i przyczep kempingowych.',
      image: 'img/akcesoria/akc-20.jpg'
    },
    {
      id: 'acc-21',
      category: 'klimatyzacja',
      categoryLabel: 'Klimatyzacja i montaż',
      title: 'Klimatyzator Sinclair ASV-35BIS',
      price: '4 890,00 zł',
      priceType: 'brutto',
      desc: 'Wydajna wersja klimatyzatora dachowego Sinclair do większych pojazdów kempingowych.',
      image: 'img/akcesoria/akc-21.jpg'
    },
    {
      id: 'acc-22',
      category: 'klimatyzacja',
      categoryLabel: 'Klimatyzacja i montaż',
      title: 'Klimatyzator Sinclair ASV-25BIS',
      price: '4 699,00 zł',
      priceType: 'brutto',
      desc: 'Kompaktowy klimatyzator dachowy Sinclair do kampervanów i mniejszych przyczep.',
      image: 'img/akcesoria/akc-22.jpg'
    }
  ]
};
