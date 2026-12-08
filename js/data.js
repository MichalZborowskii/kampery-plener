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
      id: 'g1',
      group: 'sprinter-4x4',
      groupLabel: 'Mercedes Sprinter 4x4 AWD',
      title: 'Mercedes Sprinter 319 CDI Pro 4x4 AWD - namiot dachowy',
      src: 'img/realizacje/sprinter-01.jpg'
    },
    {
      id: 'g2',
      group: 'sprinter-4x4',
      groupLabel: 'Mercedes Sprinter 4x4 AWD',
      title: 'Mercedes Sprinter 319 CDI Pro 4x4 AWD - profil terenowy z namiotem',
      src: 'img/realizacje/sprinter-02.jpg'
    },
    {
      id: 'g3',
      group: 'sprinter-4x4',
      groupLabel: 'Mercedes Sprinter 4x4 AWD',
      title: 'Mercedes Sprinter 319 CDI Pro 4x4 AWD - poszerzenia i bagażnik',
      src: 'img/realizacje/sprinter2-01.jpg'
    },
    {
      id: 'g4',
      group: 'sprinter-4x4',
      groupLabel: 'Mercedes Sprinter 4x4 AWD',
      title: 'Mercedes Sprinter 319 CDI Pro 4x4 AWD - na placu przed wydaniem',
      src: 'img/realizacje/sprinter2-02.jpg'
    },
    {
      id: 'g5',
      group: 'sprinter-4x4',
      groupLabel: 'Mercedes Sprinter 4x4 AWD',
      title: 'Mercedes Sprinter 319 CDI Pro 4x4 AWD - ujęcie boczne',
      src: 'img/realizacje/sprinter2-03.jpg'
    },
    {
      id: 'g6',
      group: 'man-fwd',
      groupLabel: 'MAN TGE 180',
      title: 'MAN TGE 3.180 - zabudowa kampervan z poszerzeniami',
      src: 'img/realizacje/man-01.jpg'
    },
    {
      id: 'g7',
      group: 'man-fwd',
      groupLabel: 'MAN TGE 180',
      title: 'MAN TGE 3.180 - tylne okna 50x50 i bagażnik dachowy',
      src: 'img/realizacje/man-02.jpg'
    },
    {
      id: 'g8',
      group: 'man-fwd',
      groupLabel: 'MAN TGE 180',
      title: 'MAN TGE 3.180 - przód pojazdu po zabudowie',
      src: 'img/realizacje/man-03.jpg'
    },
    {
      id: 'g9',
      group: 'man-fwd',
      groupLabel: 'MAN TGE 180',
      title: 'MAN TGE 3.180 przed halą warsztatową Plener',
      src: 'img/realizacje/man-04.jpg'
    },
    {
      id: 'g10',
      group: 'man-fwd',
      groupLabel: 'MAN TGE 140',
      title: 'MAN TGE 3.140 - srebrna zabudowa wyprawowa',
      src: 'img/realizacje/man2-01.jpg'
    },
    {
      id: 'g11',
      group: 'man-fwd',
      groupLabel: 'MAN TGE 140',
      title: 'MAN TGE 3.140 - widok boczny z tylnymi oknami',
      src: 'img/realizacje/man2-02.jpg'
    },
    {
      id: 'g12',
      group: 'sprinter-4x4',
      groupLabel: 'Flota 4x4 i MAN',
      title: 'Zestawienie gotowych realizacji Mercedes Sprinter 4x4 oraz MAN TGE',
      src: 'img/realizacje/man2-04.jpg'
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
  ]
};
