// Stepdose 홈페이지 문구 — Italiano.
// 기계 번역(machine-translated) — 원어민 검수 전(앱의 it도 같은 상태). 검수된 문구를 그대로 쓴 키: hero.title·cta.title
// (스토어 이미지 header), features.items.*.title(스토어 이미지 shots[0], 줄바꿈만 뺌). 용어·말투(tu)는 앱 로케일(it)을 따른다.
// 상표 문구(footer.trademark)는 공식 현지어 문구가 없어 영어 원문을 쓴다. 가격은 USD(지역마다 다름 고지).
window.STEPDOSE_HOME = window.STEPDOSE_HOME || {};
window.STEPDOSE_HOME.it = {
  meta: {
    title: "Stepdose – Diario delle iniezioni GLP-1: dosi, peso e pasti",
    description:
      "Registra iniezioni o compresse GLP-1, promemoria, siti di iniezione, peso, pasti e scorte, e porta un PDF alla visita. Uno strumento di registrazione, non un consiglio medico.",
    ogAlt: "Schermate dell’app Stepdose: conto alla rovescia per la prossima dose e andamento del peso",
  },
  a11y: { skip: "Vai al contenuto", sections: "Sezioni", legal: "Note legali" },
  nav: { features: "Funzioni", how: "Come funziona", pricing: "Prezzi", faq: "Domande", language: "Lingua", getApp: "Scarica l’app" },
  hero: {
    eyebrow: "Diario di iniezioni e compresse GLP-1",
    title: "Routine GLP-1,\ntutto in un posto",
    sub: "Registra iniezioni o compresse, il programma degli aumenti, peso, pasti e scorte — così sai sempre cosa viene dopo.",
    badgeAlt: "Scarica su App Store",
    playLine: "Android: presto su Google Play",
    note: "Gratis per iniziare · Per iPhone · 9 lingue",
  },
  facts: ["Non cambia mai la tua dose", "I dati restano sul tuo dispositivo per impostazione predefinita", "Nessun account per iniziare", "Disponibile in 9 lingue"],
  useCases: {
    title: "Pensata per i giorni tra una dose e l’altra",
    items: [
      "Che giorno è la prossima iniezione?",
      "Dove ho fatto l’iniezione la settimana scorsa?",
      "Oggi ho preso abbastanza proteine e acqua?",
      "Cosa chiedo alla prossima visita?",
    ],
  },
  how: {
    title: "Si parte in tre passi",
    steps: [
      { title: "Aggiungi il tuo farmaco", body: "Scegli il farmaco, la dose attuale e il giorno della dose. Non è nell’elenco? Aggiungi il tuo." },
      { title: "Registra man mano", body: "Iniezioni o compresse, peso, pasti e come ti senti, con pochi tocchi." },
      { title: "Portalo alla visita", body: "Raccogli le tue domande in un unico posto e condividi un report PDF per il medico." },
    ],
  },
  features: {
    title: "Tutto per la tua routine, in un’unica app",
    premiumTag: "Premium",
    items: [
      {
        title: "Sai sempre quando tocca l’iniezione",
        body: "Un conto alla rovescia fino alla prossima dose, promemoria e un avviso prima di ogni aumento previsto. Stepdose non cambia mai la tua dose.",
        alt: "Schermata Home: mancano 4 giorni alla prossima iniezione, con il diario della settimana e i promemoria",
      },
      {
        title: "Registra l’iniezione in pochi secondi",
        body: "Iniezioni o compresse, dosi saltate e rotazione dei siti che ricorda il sito della settimana scorsa.",
        alt: "Schermata Registra iniezione: mappa del corpo con il sito della settimana scorsa e il prossimo",
      },
      {
        title: "L’andamento del peso, a colpo d’occhio",
        body: "Un grafico chiaro dell’andamento, con un obiettivo di calo o una fascia da mantenere.",
        alt: "Schermata Peso: grafico dell’andamento con una fascia da mantenere",
      },
      {
        title: "Fibre, acqua e pasti, giorno per giorno",
        body: "Proteine, fibre e acqua del giorno con valori guida, registro rapido dei pasti e preferiti.",
        premium: "Stima di calorie e macro con foto (20 al giorno)",
        alt: "Schermata Pasti: acqua, fibre e pasti di oggi con i preferiti",
      },
      {
        title: "Prepara la prossima visita",
        body: "Annota le domande per l’appuntamento e crea un report PDF per il medico. 3 gratis, illimitati con Premium.",
        alt: "Schermata Prepara la visita: riepilogo delle ultime 4 settimane e domande da fare",
      },
    ],
  },
  more: {
    title: "E altro ancora",
    items: [
      { title: "Curva di livello stimata", body: "Una vista di riferimento di come si sommano le tue dosi (solo una stima)." },
      { title: "Scorte", body: "Penne e dosi rimaste." },
      { title: "Sintomi", body: "Come ti senti, con l’intensità." },
      { title: "Scopri", body: "Brevi guide su rotazione dei siti, effetti collaterali comuni e programmi di aumento." },
      { title: "Widget", body: "La prossima dose nella schermata Home e di blocco." },
      { title: "App Salute", body: "Legge peso, passi, sonno e altro per i tuoi report." },
    ],
  },
  safety: {
    title: "Un aiuto per registrare,\nnon un medico",
    calloutTitle: "Non è un consiglio medico",
    callout:
      "Stepdose non fa diagnosi, non cura e non prescrive. I programmi di aumento nell’app sono esempi tratti dal foglietto illustrativo e la curva di livello è una stima. Segui sempre chi ti ha prescritto il farmaco e parla con il tuo medico prima di cambiare la dose.",
  },
  privacy: {
    title: "I tuoi dati, a modo tuo",
    items: [
      "I dati restano sul tuo dispositivo per impostazione predefinita.",
      "La sincronizzazione nel cloud è facoltativa e richiede l’accesso.",
      "Le foto dei pasti che scegli di analizzare servono solo per la stima e non vengono salvate sui nostri server.",
      "Non vendiamo i tuoi dati sanitari.",
      "Stepdose non è affiliata ad alcun produttore di farmaci.",
    ],
  },
  pricing: {
    title: "Inizia gratis",
    sub: "Registra la tua routine gratis. Passa a Premium per la cronologia completa, le analisi e altro.",
    free: {
      name: "Gratis",
      price: "US$0",
      items: [
        "Diario delle dosi, promemoria e rotazione dei siti",
        "Curva di livello e cambio di farmaco",
        "Peso, pasti, sintomi e scorte",
        "Guide di Scopri",
        "3 report PDF per il medico",
      ],
    },
    premium: {
      name: "Premium",
      price: "US$4.99/mese",
      priceSr: "US$4.99 al mese",
      alt: "o US$25.99/anno",
      altSr: "o US$25.99 all’anno",
      trial: "Piano annuale · 7 giorni di prova gratuita per i nuovi abbonati",
      lead: "Tutto quello che c’è in Gratis, più",
      items: [
        "Cronologia e andamenti completi",
        "Analisi degli aumenti e schemi del diario",
        "Report PDF per il medico illimitati",
        "Sincronizzazione con l’app Salute",
        "Stima di calorie e macro con foto (20 al giorno)",
        "Widget per schermata Home e di blocco",
      ],
    },
    notice:
      "I prezzi variano in base alla regione; vale il prezzo mostrato su App Store. Il pagamento viene addebitato sul tuo Account Apple. Gli abbonamenti si rinnovano automaticamente se non vengono disdetti almeno 24 ore prima della fine del periodo in corso. Gestisci o disdici quando vuoi nelle impostazioni del tuo account App Store.",
  },
  faq: {
    title: "Domande frequenti",
    items: [
      {
        q: "Stepdose è un consiglio medico? Cambia la mia dose?",
        a: "No. Stepdose è uno strumento di registrazione. Ti ricorda il programma previsto, ma non cambia mai la tua dose. Parla con il tuo medico prima di qualsiasi modifica.",
      },
      {
        q: "Quali farmaci posso registrare?",
        a: "Semaglutide, tirzepatide, liraglutide, dulaglutide ed exenatide, in iniezione o compresse, oppure aggiungi il tuo. Stepdose non è affiliata ad alcun produttore di farmaci.",
      },
      {
        q: "Serve un account?",
        a: "No. Continua come ospite. L’accesso con Apple o Google è facoltativo e attiva solo la sincronizzazione nel cloud.",
      },
      {
        q: "Dove vengono salvati i miei dati?",
        a: "Sul tuo dispositivo per impostazione predefinita. Se accedi, i tuoi dati vengono sincronizzati nel cloud. Non vendiamo i tuoi dati sanitari.",
      },
      {
        q: "Esiste una versione per Android?",
        a: "Stepdose arriverà presto su Google Play. È già disponibile per iPhone.",
      },
      {
        q: "Come disdico l’abbonamento o elimino l’account?",
        a: "Disdici quando vuoi nelle impostazioni del tuo account App Store. Per eliminare l’account e i dati sincronizzati, vedi Elimina account.",
      },
    ],
  },
  cta: {
    title: "Routine GLP-1,\ntutto in un posto",
    sub: "Gratis per iniziare su iPhone.",
    link: "Scarica su App Store →",
    play: "Presto su Google Play",
  },
  footer: {
    copy: "© 2026 CodeForge",
    privacy: "Informativa sulla privacy",
    terms: "Termini di utilizzo",
    support: "Assistenza",
    delete: "Elimina account",
    disclaimer: "Stepdose è uno strumento di registrazione, non un consiglio medico.",
    trademark:
      "Apple, the Apple logo, and App Store are trademarks of Apple Inc., registered in the U.S. and other countries. Google Play and the Google Play logo are trademarks of Google LLC.",
  },
};
