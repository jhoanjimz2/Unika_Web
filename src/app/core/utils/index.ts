export interface Step {
  icon: string,
  title: string,
  description: string
}

export interface HeaderImage {
  src: string,
  class: string
}

export const flags: Record<string, string> = {
  '+55 BR': 'assets/images/flags/brazil.png',
  '+57 CO': 'assets/images/flags/colombia.png',
  '+34 ES': 'assets/images/flags/spain.jpg',
  '+33 FR': 'assets/images/flags/france.png',
  '+39 IT': 'assets/images/flags/italy.jpg',
  '+351 PT': 'assets/images/flags/portugal.png',
  '+40 RO': 'assets/images/flags/romania.png'
};

export const stepsHeaderImages: HeaderImage[] = [
  {
    src: "assets/images/layout/get-started-img-1.png",
    class: "img-secondary",
  },
  {
    src: "assets/images/layout/quotas-issued-img.png",
    class: "img-info",
  },
  {
    src: "assets/images/layout/get-started-img-2.png",
    class: "img-main",
  },
  {
    src: "assets/images/layout/quota-price-img.png",
    class: "img-info",
  },
  {
    src: "assets/images/layout/get-started-img-3.png",
    class: "img-secondary",
  },
]

export const stepsHome: Array<Step> = [
  {
    icon: 'assets/images/icon/create-account-icon.png',
    title: 'Crea un account',
    description: 'Registrati in pochi click. Ricorda che Unika non condivide i tuoi dati con nessuna azienda esterna.',
  },
  {
    icon: 'assets/images/icon/wallet-icon.png',
    title: 'Wallet gratuiti',
    description: 'Appena verificata la tua identità ti verranno assegnati 3 wallet gratuiti, un wallet ATM, un wallet NIK e un terzo per gli altri token',
  },
  {
    icon: 'assets/images/icon/we-guide-you-icon.png',
    title: 'Ti guidiamo noi',
    description: 'Se hai bisogno di una guida utilizza il nostro servizio di gestione. Avrai un consulente tutto per te per scegliere al meglio.',
  },
  {
    icon: 'assets/images/icon/invest-icon.png',
    title: 'Investi da 9,90€',
    description: 'Con Unika puoi investire a partire da 9,90€ per Token. Non servono grandi capitali, prova anche tu.',
  }
]

export const stepsTokenize: Array<Step> = [
  {
    icon: 'assets/images/icon/free-account-icon.png',
    title: 'Apri un account gratuito',
    description: 'Puoi aprire un account gratuito e ricevere immediatamente un wallet per acquistare, gestire e vendere le tue Quote. Non avrai nessun vincolo e non ci sono commissioni mensili.',
  },
  {
    icon: 'assets/images/icon/choose-favorites-icon.png',
    title: 'Scegli i tuoi preferiti',
    description: 'Esplora i progetti per categoria e aree di interesse. Scegli i progetti che più si avvicinano alla tua etica e alle tue preferenze. Ricorda che amiamo condividere i successi delle aziende sostenute con chi ne sa apprezzare il valore.',
  },
  {
    icon: 'assets/images/icon/check-guarantees-icon.png',
    title: 'Verifica le garanzie',
    description: 'Ci sono due tipologie di Quote,  standard e garantite. Le Quote garantite sono verificate da Unika attraverso 9 criteri di valutazione, sono supportate da un team interno e hanno un fondo rimborso disponibile.',
  },
  {
    icon: 'assets/images/icon/invest-icon.png',
    title: 'Investi in sicurezza',
    description: 'Unika accetta pagamenti tracciati con carta, con bonifico e in cryptovaluta. Potrai ricevere i tuoi profitti mensili su qualsiasi conto corrente bancario in area SEPA a te intestato previa verifica della tua identità.',
  }
]

export const stepsTokenizeBusiness: Array<Step> = [
  {
    icon: 'assets/images/icon/free-account-icon.png',
    title: 'Apri un account gratuito',
    description: 'Puoi aprire un account gratuito e ricevere immediatamente un wallet per acquistare, gestire e vendere le tue Quote. Non avrai nessun vincolo e non ci sono commissioni mensili.',
  },
  {
    icon: 'assets/images/icon/choose-favorites-icon.png',
    title: 'Scegli i tuoi preferiti',
    description: 'Esplora i progetti per categoria e aree di interesse. Scegli i progetti che più si avvicinano alla tua etica e alle tue preferenze. Ricorda che amiamo condividere i successi delle aziende sostenute con chi ne sa apprezzare il valore.',
  },
  {
    icon: 'assets/images/icon/check-guarantees-icon.png',
    title: 'Verifica le garanzie',
    description: 'Ci sono due tipologie di Quote,  standard e garantite. Le Quote garantite sono verificate da Unika attraverso 9 criteri di valutazione, sono supportate da un team interno e hanno un fondo rimborso disponibile.',
  },
]

export const stepsTokenizeIdea: Array<Step> = [
  {
    icon: 'assets/images/icon/free-account-icon.png',
    title: '1. Apri un account e invia la richiesta',
    description: 'Presenta la tua idea e indica il capitale necessario.',
  },
  {
    icon: 'assets/images/icon/choose-favorites-icon.png',
    title: '2. Analizziamo la tua applicazione',
    description: 'Valutazione dettagliata delle esigenze operative e del potenziale di mercato.',
  },
  {
    icon: 'assets/images/icon/check-guarantees-icon.png',
    title: '3. Emissione delle quote',
    description: 'Creiamo i Token Quota e li rendiamo disponibili alla sottoscrizione.',
  },
  {
    icon: 'assets/images/icon/invest-icon.png',
    title: '4. Vendita e raccolta fondi',
    description: 'Gli investitori acquistano i token tramite NIK, validando subito l’interesse del mercato.',
  },
]