export interface Dictionary {
  nav: {
    home: string;
    menu: string;
    bakery: string;
    drinks: string;
    dessentials: string;
    about: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    headline: [string, string, string];
    subheadline: string;
    ctaMenu: string;
    ctaVisit: string;
    scroll: string;
  };
  common: {
    search: string;
    searchPlaceholder: string;
    filters: string;
    category: string;
    allCategories: string;
    price: string;
    vegetarianOnly: string;
    bestSellers: string;
    newItems: string;
    clearAll: string;
    popular: string;
    vegetarian: string;
    newBadge: string;
    save: string;
    saved: string;
    savedToFavorites: string;
    removedFromFavorites: string;
    noResultsTitle: string;
    noResultsBody: string;
    resultsCount: string;
    viewFullMenu: string;
    backToTop: string;
  };
  sections: {
    menuEyebrow: string;
    menuTitle: string;
    menuSubtitle: string;
    aboutEyebrow: string;
    aboutTitle: string;
    aboutBody: string;
    galleryEyebrow: string;
    galleryTitle: string;
    gallerySubtitle: string;
    testimonialsEyebrow: string;
    testimonialsTitle: string;
    contactEyebrow: string;
    contactTitle: string;
  };
  about: {
    items: { title: string; body: string }[];
  };
  contact: {
    addressLabel: string;
    address: string;
    phoneLabel: string;
    emailLabel: string;
    hoursLabel: string;
    followLabel: string;
    mapLabel: string;
  };
  hours: {
    everyday: string;
    weekdays: string;
    weekend: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    languages: string;
    hours: string;
    rights: string;
    privacy: string;
    terms: string;
  };
  theme: {
    light: string;
    dark: string;
    toggle: string;
  };
  legal: {
    privacyTitle: string;
    privacyBody: string;
    termsTitle: string;
    termsBody: string;
    backHome: string;
  };
}
