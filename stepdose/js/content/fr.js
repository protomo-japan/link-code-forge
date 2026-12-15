// Stepdose 홈페이지 문구 — Français.
// 기계 번역(machine-translated) — 원어민 검수 전(앱의 fr도 같은 상태). 검수된 문구를 그대로 쓴 키: hero.title·cta.title
// (스토어 이미지 header), features.items.*.title(스토어 이미지 shots[0], 줄바꿈만 뺌). 용어·말투(vous)는 앱 로케일(fr)을 따른다.
// 상표 문구(footer.trademark)는 공식 현지어 문구가 없어 영어 원문을 쓴다. 가격은 USD(지역마다 다름 고지).
window.STEPDOSE_HOME = window.STEPDOSE_HOME || {};
window.STEPDOSE_HOME.fr = {
  meta: {
    title: "Stepdose – Suivi des injections GLP-1 : doses, poids et repas",
    description:
      "Notez vos injections ou comprimés GLP-1, rappels, sites d’injection, poids, repas et stock, et apportez un PDF à votre consultation. Un outil de suivi, pas un avis médical.",
    ogAlt: "Écrans de l’app Stepdose : compte à rebours avant la prochaine dose et évolution du poids",
  },
  a11y: { skip: "Aller au contenu", sections: "Sections", legal: "Mentions légales" },
  nav: { features: "Fonctions", how: "Comment ça marche", pricing: "Tarifs", faq: "FAQ", language: "Langue", getApp: "Obtenir l’app" },
  hero: {
    eyebrow: "Suivi des injections et comprimés GLP-1",
    title: "Votre suivi GLP-1,\nau même endroit",
    sub: "Notez vos injections ou comprimés, votre calendrier de paliers, votre poids, vos repas et votre stock — pour toujours savoir ce qui vient ensuite.",
    badgeAlt: "Télécharger dans l’App Store",
    playLine: "Android : bientôt sur Google Play",
    note: "Gratuit pour commencer · Pour iPhone · 9 langues",
  },
  facts: ["Ne modifie jamais votre dose", "Vos données restent sur votre appareil par défaut", "Aucun compte requis pour commencer", "Disponible en 9 langues"],
  useCases: {
    title: "Pensée pour les jours entre deux doses",
    items: [
      "C’est quel jour, ma prochaine injection ?",
      "Où ai-je fait l’injection la semaine dernière ?",
      "Ai-je eu assez de protéines et d’eau aujourd’hui ?",
      "Que demander à ma prochaine consultation ?",
    ],
  },
  how: {
    title: "Trois étapes pour commencer",
    steps: [
      { title: "Ajoutez votre médicament", body: "Choisissez votre médicament, la dose actuelle et le jour de prise. Absent de la liste ? Ajoutez le vôtre." },
      { title: "Notez au fil de l’eau", body: "Injections ou comprimés, poids, repas et ressenti, en quelques touches." },
      { title: "Apportez-le en consultation", body: "Regroupez vos questions au même endroit et partagez un rapport PDF pour le médecin." },
    ],
  },
  features: {
    title: "Tout pour votre suivi, dans une seule app",
    premiumTag: "Premium",
    items: [
      {
        title: "Votre prochaine injection en vue",
        body: "Un compte à rebours jusqu’à votre prochaine dose, des rappels et une alerte avant chaque palier prévu. Stepdose ne modifie jamais votre dose.",
        alt: "Écran d’accueil : 4 jours avant la prochaine injection, avec le suivi de la semaine et les rappels",
      },
      {
        title: "Notez l’injection en un instant",
        body: "Injections ou comprimés, doses sautées et rotation des sites qui se souvient du site de la semaine dernière.",
        alt: "Écran Noter l’injection : schéma du corps avec le site de la semaine dernière et le suivant",
      },
      {
        title: "Votre poids, en un coup d’œil",
        body: "Une courbe de tendance claire, avec un objectif de perte ou une zone de maintien.",
        alt: "Écran Poids : courbe de tendance avec une zone de maintien",
      },
      {
        title: "Fibres, eau et repas, jour après jour",
        body: "Protéines, fibres et eau du jour avec des repères, saisie rapide des repas et favoris.",
        premium: "Estimation calories et macros par photo (20 par jour)",
        alt: "Écran Repas : eau, fibres et repas du jour avec les favoris",
      },
      {
        title: "Préparez votre consultation",
        body: "Notez vos questions pour le rendez-vous et créez un rapport PDF pour le médecin. 3 gratuits, illimités avec Premium.",
        alt: "Écran Préparer la consultation : résumé des 4 dernières semaines et questions à poser",
      },
    ],
  },
  more: {
    title: "Et aussi",
    items: [
      { title: "Courbe de taux estimée", body: "Une vue de référence de la façon dont vos doses s’additionnent (estimation seulement)." },
      { title: "Stock", body: "Stylos et doses restantes." },
      { title: "Symptômes", body: "Votre ressenti et son intensité." },
      { title: "Infos", body: "De courts guides sur la rotation des sites, les effets secondaires fréquents et les calendriers de paliers." },
      { title: "Widgets", body: "Votre prochaine dose sur l’écran d’accueil et l’écran verrouillé." },
      { title: "App Santé", body: "Lit le poids, les pas, le sommeil et plus pour vos rapports." },
    ],
  },
  safety: {
    title: "Une aide au suivi,\npas un soignant",
    calloutTitle: "Pas un avis médical",
    callout:
      "Stepdose ne pose pas de diagnostic, ne traite pas et ne prescrit pas. Les calendriers de paliers de l’app sont des exemples tirés de la notice, et la courbe de taux est une estimation. Suivez toujours votre prescripteur et parlez-en à votre professionnel de santé avant de modifier votre dose.",
  },
  privacy: {
    title: "Vos données, vos règles",
    items: [
      "Vos données restent sur votre appareil par défaut.",
      "La synchronisation dans le cloud est facultative et nécessite une connexion.",
      "Les photos de repas que vous choisissez d’analyser servent uniquement à l’estimation et ne sont pas stockées sur nos serveurs.",
      "Nous ne vendons pas vos données de santé.",
      "Stepdose n’est affiliée à aucun fabricant de médicaments.",
    ],
  },
  pricing: {
    title: "Commencez gratuitement",
    sub: "Suivez votre routine gratuitement. Passez à Premium pour l’historique complet, les analyses et plus encore.",
    free: {
      name: "Gratuit",
      price: "US$0",
      items: [
        "Journal des doses, rappels et rotation des sites",
        "Courbe de taux et changement de médicament",
        "Poids, repas, symptômes et stock",
        "Guides Infos",
        "3 rapports PDF pour le médecin",
      ],
    },
    premium: {
      name: "Premium",
      price: "US$4.99/mois",
      priceSr: "US$4.99 par mois",
      alt: "ou US$25.99/an",
      altSr: "ou US$25.99 par an",
      trial: "Abonnement annuel · 7 jours d’essai gratuit pour les nouveaux abonnés",
      lead: "Tout le contenu gratuit, plus",
      items: [
        "Historique complet et tendances",
        "Analyses des paliers et tendances du journal",
        "Rapports PDF pour le médecin illimités",
        "Synchro avec l’app Santé",
        "Estimation calories et macros par photo (20 par jour)",
        "Widgets écran d’accueil et verrouillé",
      ],
    },
    notice:
      "Les prix varient selon la région ; le prix affiché dans l’App Store s’applique. Le paiement est débité de votre compte Apple. Les abonnements se renouvellent automatiquement sauf résiliation au moins 24 heures avant la fin de la période en cours. Gérez ou résiliez à tout moment dans les réglages de votre compte App Store.",
  },
  faq: {
    title: "Questions fréquentes",
    items: [
      {
        q: "Stepdose est-il un avis médical ? Modifie-t-il ma dose ?",
        a: "Non. Stepdose est un outil de suivi. Il vous rappelle votre calendrier prévu mais ne modifie jamais votre dose. Parlez à votre professionnel de santé avant tout changement.",
      },
      {
        q: "Quels médicaments puis-je noter ?",
        a: "Sémaglutide, tirzépatide, liraglutide, dulaglutide et exénatide, en injection ou en comprimés, ou ajoutez le vôtre. Stepdose n’est affiliée à aucun fabricant de médicaments.",
      },
      {
        q: "Faut-il un compte ?",
        a: "Non. Continuez en invité. La connexion avec Apple ou Google est facultative et sert uniquement à activer la synchronisation dans le cloud.",
      },
      {
        q: "Où sont stockées mes données ?",
        a: "Sur votre appareil par défaut. Si vous vous connectez, vos données sont synchronisées dans le cloud. Nous ne vendons pas vos données de santé.",
      },
      {
        q: "Existe-t-il une version Android ?",
        a: "Stepdose arrive bientôt sur Google Play. L’app est déjà disponible sur iPhone.",
      },
      {
        q: "Comment résilier ou supprimer mon compte ?",
        a: "Résiliez à tout moment dans les réglages de votre compte App Store. Pour supprimer votre compte et les données synchronisées, consultez Supprimer le compte.",
      },
    ],
  },
  cta: {
    title: "Votre suivi GLP-1,\nau même endroit",
    sub: "Gratuit pour commencer sur iPhone.",
    link: "Télécharger dans l’App Store →",
    play: "Bientôt sur Google Play",
  },
  footer: {
    copy: "© 2026 CodeForge",
    privacy: "Politique de confidentialité",
    terms: "Conditions d’utilisation",
    support: "Assistance",
    delete: "Supprimer le compte",
    disclaimer: "Stepdose est un outil de suivi, pas un avis médical.",
    trademark:
      "Apple, the Apple logo, and App Store are trademarks of Apple Inc., registered in the U.S. and other countries. Google Play and the Google Play logo are trademarks of Google LLC.",
  },
};
