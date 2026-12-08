// Centralna konfiguracja strony Kampery Plener.
// Aby podmienić film w hero lub zaktualizować dane firmy, edytuj ten plik.
window.PLENER_CONFIG = {
  brandName: 'Kampery Plener',
  tagline: 'Budowa, zabudowa i sprzedaż kampervanów premium. Jakość bez kompromisów.',
  hero: {
    // ID filmu YouTube na wejście (desktop i mobile).
    // W styczniu można tu wpisać ID nowego filmu z auta demo 4x4.
    // startSeconds: 5 pomija niemiecki napis początkowy, a utrzymuje szybki start.
    youtubeId: 'nM0BGEZJUaM',
    startSeconds: 5,
    videoTitle: 'Mercedes-Benz Sprinter 4x4 - prezentacja terenowo-zimowa',
    posterImage: 'img/interior/img-5686.jpg'
  },
  vatRate: 0.23,
  contact: {
    phoneDisplay: '+48 517 170 021',
    phoneHref: 'tel:+48517170021',
    email: 'plener@kamperyplener.pl',
    address: 'Stawowa 18, 55-330 Wróblowice-Wrocław',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Stawowa+18+55-330+Wr%C3%B3blowice+Wroc%C5%82aw'
  },
  social: {
    youtubeChannel: 'https://www.youtube.com/@centrumkamperowewrocawkamp2868',
    facebook: 'https://www.facebook.com/kampery.plener',
    instagram: 'https://www.instagram.com/kampery.plener/'
  }
};
