import Link from "next/link";

export const aanraders = [
  {
  slug: "beste-slimme-camera",
  title: "Beste slimme camera (2026)",
  description:
    "Op zoek naar de beste slimme camera? Bekijk onze aanraders voor binnen, buiten, PoE, budget en privacyvriendelijke oplossingen.",
  image: "/images/blog/beste-slimme-camera.png",
  intro:
    "Een slimme camera verhoogt de veiligheid van je huis en geeft je meer controle, waar je ook bent. In deze koopgids vind je onze beste keuzes voor binnen, buiten, PoE, budget en privacyvriendelijke oplossingen.",
  relatedBlog: "wat-is-een-slimme-camera",
  available: true,
  datePublished: "2025-10-10",

  dateModified: "2025-10-10",

  whoIsThisFor: [
    "Voor wie zijn huis beter wil beveiligen",
    "Voor gebruikers die twijfelen tussen wifi en PoE",
    "Voor wie een camera zoekt zonder verplicht abonnement",
    "Voor wie privacy en lokale opslag belangrijk vindt",
  ],

  buyingAdviceIntro:
    "Niet elke slimme camera past bij dezelfde situatie. De juiste keuze hangt af van waar je de camera wilt gebruiken, hoe belangrijk stabiliteit is en of je beelden lokaal of in de cloud wilt opslaan.",

  whatToLookFor: [
    "Binnen- of buitencamera",
    "Wifi of PoE",
    "Lokale opslag of cloudopslag",
    "Wel of geen abonnement",
    "Privacy, meldingen en smart home integratie",
  ],

  relatedBlogs: [
    "wat-is-een-slimme-camera",
    "beste-slimme-sensoren",
    "aqara-vs-tapo",
  ],

  relatedGuides: [
    "beste-slimme-sensoren",
    "beste-smart-home-hub",
  ],


  comparisonTable: {
    headers: ["Model", "Type", "Protocol", "Prijs", "Geen abo nodig"],
    rows: [
    ["Eufy Indoor Cam", "Binnen", "Wi-Fi", "~€45", "✓"],
    ["Eufy Solo Outdoor", "Buiten (accu)", "Wi-Fi", "~€80", "✓"],
    ["Reolink PoE", "Buiten (PoE)", "Ethernet", "~€60", "✓"],
    ["Tapo C200", "Binnen (budget)", "Wi-Fi", "~€25", "✓"],
    ["Eve Cam", "Binnen (privacy)", "HomeKit", "~€130", "✓"],
    ["Tapo C220", "Binnen (pan-tilt)", "Wi-Fi", "~€35", "✓"],
    ["Tapo C230", "Binnen (babyfoon)", "Wi-Fi", "~€45", "✓"],
    ["Tapo C500", "Buiten (360°)", "Wi-Fi", "~€40", "✓"],
    ["Tapo C530WS", "Buiten (3K)", "Wi-Fi", "~€65", "✓"],
    ],
  },
  picks: [
    {
      title: "Beste binnencamera voor de meeste mensen: Eufy Indoor Cam",
      description:
        "Betaalbare binnencamera met lokale opslag, goede beeldkwaliteit en geen verplicht abonnement. Ideaal voor binnengebruik, huisdieren of extra toezicht in huis.",
      image: "/images/products/eufy-indoor-cam.png",
      href: "/producten/eufy-indoor-cam",
      badges: ["Beste keuze", "Binnen", "Geen abonnement"],
      pros: ["Geen abonnement nodig", "Lokale opslag via SD-kaart"],
      cons: ["Alleen geschikt voor binnen"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DEufy%2520Indoor%2520Cam",
    },
    {
      title: "Beste buitencamera op wifi: Eufy Solo Outdoor",
      description:
        "Weerbestendige buitencamera met accu en lokale opslag. Handig als je geen kabel wilt trekken en toch een flexibele buitencamera zoekt.",
      image: "/images/products/eufy-solo-outdoor.png",
      href: "/producten/eufy-solo-outdoor-cam",
      badges: ["Buiten", "Accu", "Wi-Fi"],
      pros: ["Geen kabels nodig", "Lokale opslag zonder abonnement"],
      cons: ["Accu opladen elke 1–3 maanden"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DEufy%2520Solo%2520Outdoor",
    },
    {
      title: "Beste PoE camera: Reolink PoE Camera",
      description:
        "Bekabelde camera met maximale stabiliteit en lokale opslag via NVR. Ideaal als je betrouwbaarheid belangrijker vindt dan eenvoudige installatie.",
      image: "/images/products/reolink-poe-camera.png",
      href: "/producten/reolink-poe-camera",
      badges: ["PoE", "Maximale stabiliteit", "Lokaal"],
      pros: ["Maximale stabiliteit via kabel", "Lokale opslag via NVR"],
      cons: ["Kabelinstallatie vereist"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DReolink%2520PoE%2520Camera",
    },
    {
      title: "Beste budget slimme camera: TP-Link Tapo C200",
      description:
        "Goede wifi camera voor binnen met verrassend veel functies voor de prijs. Een slimme keuze als je goedkoop wilt beginnen.",
      image: "/images/products/tapo-c200.png",
      href: "/producten/tapo-c200",
      badges: ["Budget", "Wi-Fi", "Binnen"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DTapo%2520C200",
    },
    {
      title: "Beste privacyvriendelijke slimme camera: Eve Cam",
      description:
        "Premium binnencamera met focus op privacy en lokale verwerking via HomeKit Secure Video. Interessant voor Apple-gebruikers die privacy belangrijk vinden.",
      image: "/images/products/eve-cam.png",
      href: "/producten/eve-cam",
      badges: ["Privacy", "HomeKit", "Premium"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DEve%2520Cam",
    },
    {
      title: "Beste budget binnencamera met pan-tilt: Tapo C220",
      description:
        "2K binnencamera met pan-tilt functie en AI-detectie voor een scherpe prijs. Ideaal als je een beweegbare binnencamera wilt zonder duur abonnement.",
      image: "/images/products/tapo-c220-beveiligingscamera-binnen-2k-4mp-qhd-pan.jpg",
      href: "/producten/tapo-c220-beveiligingscamera-binnen-2k-4mp-qhd-pan",
      badges: ["Budget", "2K", "Pan-tilt"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DTapo%2520C220",
    },
    {
      title: "Beste binnencamera met babyfoon functie: Tapo C230",
      description:
        "3K binnencamera die huilgeluiden herkent en als babyfoon werkt. Handig als je één camera wilt die meer doet dan bewaken.",
      image: "/images/products/tp-link-tapo-c230.png",
      href: "/producten/tp-link-tapo-c230",
      badges: ["3K", "Babyfoon", "Wi-Fi"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DTapo%2520C230",
      coolblueUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13813&p=https%3A%2F%2Fwww.coolblue.nl%2Fproduct%2F960205",
    },
    {
      title: "Beste budget buitencamera met 360° rotatie: Tapo C500",
      description:
        "Betaalbare buitencamera met volledige rotatie, nachtzicht en bewegingsdetectie. Goede keuze als je een eenvoudige buitencamera wil zonder veel gedoe.",
      image: "/images/products/tp-link-tapo-c500.png",
      href: "/producten/tp-link-tapo-c500",
      badges: ["Buiten", "360°", "Budget"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DTapo%2520C500",
      coolblueUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13813&p=https%3A%2F%2Fwww.coolblue.nl%2Fproduct%2F924862",
    },
    {
      title: "Beste buitencamera met hoge resolutie: Tapo C530WS",
      description:
        "Weerbestendige buitencamera met 3K kwaliteit, automatische bewegingstracking en ingebouwde spotlights. Sterk voor wie premium beeldkwaliteit wil op een middenprijspunt.",
      image: "/images/products/tp-link-tapo-c530ws.png",
      href: "/producten/tp-link-tapo-c530ws",
      badges: ["Buiten", "3K", "Spotlights"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DTapo%2520C530WS",
      coolblueUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13813&p=https%3A%2F%2Fwww.coolblue.nl%2Fproduct%2F960206",
    },
  ],

  faq: [
    {
      question: "Wat is de beste slimme camera voor thuis?",
      answer:
        "Dat hangt af van je situatie. Voor binnen is een model zoals de Eufy Indoor Cam vaak een sterke keuze. Voor maximale stabiliteit is een PoE camera zoals Reolink interessanter.",
    },
    {
      question: "Wat is beter: wifi of PoE camera?",
      answer:
        "Wifi camera’s zijn makkelijker te installeren en ideaal voor beginners. PoE camera’s zijn stabieler en betrouwbaarder, vooral voor buitencamera’s en vaste beveiligingsopstellingen.",
    },
    {
      question: "Heb je een abonnement nodig voor een slimme camera?",
      answer:
        "Niet altijd. Sommige camera’s bieden lokale opslag via SD-kaart of NVR en werken prima zonder abonnement. Andere merken gebruiken cloudopslag met extra betaalde functies.",
    },
    {
      question: "Welke slimme camera is het beste voor privacy?",
      answer:
        "Camera’s met lokale opslag en minimale cloudafhankelijkheid zijn meestal het beste voor privacy. Modellen zoals Eve Cam en Eufy zijn daarom populair bij gebruikers die privacy belangrijk vinden.",
    },
  ],
},

  {
  slug: "beste-slimme-deurbel",
  title: "Beste slimme deurbel (2026)",
  description:
    "De beste slimme deurbellen van dit moment. Bekijk onze aanraders voor bedraad, accu, zonder abonnement en smart home integratie.",
  image: "/images/blog/beste-slimme-deurbel.png",
  intro:
    "Een slimme deurbel laat je zien wie er voor de deur staat, ook als je niet thuis bent. In deze koopgids vind je onze beste keuzes voor bedrade modellen, accu-deurbellen, slimme deurbellen zonder abonnement en opties met sterke smart home integratie.",
  relatedBlog: "beste-slimme-sensoren",
  available: true,
  datePublished: "2025-10-18",

  dateModified: "2025-10-18",

  whoIsThisFor: [
    "Voor wie zijn voordeur slimmer en veiliger wil maken",
    "Voor gebruikers die twijfelen tussen bedraad en accu",
    "Voor wie geen maandelijkse abonnementskosten wil",
    "Voor wie een slimme deurbel wil koppelen aan een smart home systeem",
  ],

  buyingAdviceIntro:
    "Niet elke slimme deurbel past bij iedere woning. De juiste keuze hangt af van je bestaande bedrading, hoe belangrijk beeldkwaliteit is en of je beelden lokaal of via de cloud wilt opslaan.",

  whatToLookFor: [
    "Bedraad of op accu",
    "Beeldkwaliteit en kijkhoek",
    "Wel of geen abonnement",
    "Lokale opslag of cloudopslag",
    "Compatibiliteit met Apple Home, Alexa, Google of Home Assistant",
  ],

  relatedBlogs: [
    "beste-slimme-sensoren",
    "wat-is-een-slimme-camera",
    "wat-zijn-slimme-sensoren",
  ],

  relatedGuides: [
    "beste-slimme-verlichting",
    "beste-slimme-sensoren",
    "beste-smart-home-hub",
  ],


  comparisonTable: {
    headers: ["Model", "Stroomtype", "Protocol", "Prijs", "Chime mee"],
    rows: [
    ["Aqara G4410", "Bedraad", "Zigbee", "~€100", "✓"],
    ["Tapo D205", "Accu", "Wi-Fi", "~€65", "✗"],
    ["Tapo D235", "Bedraad/Accu", "Wi-Fi", "~€80", "✗"],
    ["Reolink Video Doorbell", "Bedraad", "Wi-Fi", "~€90", "✗"],
    ["Hue Secure Videodeurbel", "Bedraad", "Zigbee", "~€230", "✓"],
    ["Tapo D210", "Accu", "Wi-Fi", "~€75", "✓"],
    ],
  },
  picks: [
    {
      title: "Beste bedrade slimme deurbel: Aqara Doorbell G410",
      description:
        "Sterke keuze als je een stabiele bedrade slimme deurbel zoekt met hoge beeldkwaliteit, Matter-ondersteuning en goede integratie met Apple Home.",
      image: "/images/products/aqara-doorbell-g410-grey.png",
      href: "/producten/aqara-doorbell-g410-grey",
      badges: ["Bedraad", "Matter", "HomeKit"],
      pros: ["Matter-ondersteuning", "Hoge beeldkwaliteit"],
      cons: ["Vereist bestaande bedrading"],
    },
    {
      title: "Beste slimme deurbel op accu: Tapo D205",
      description:
        "Eenvoudig te installeren zonder bestaande bekabeling. Ideaal als je flexibiliteit wilt en snel wilt starten met een slimme deurbel op batterij.",
      image: "/images/products/tapo-d205.png",
      href: "/producten/tapo-d205",
      badges: ["Accu", "2K", "Eenvoudig"],
      pros: ["Geen bedrading nodig", "Eenvoudige installatie"],
      cons: ["Accu opladen elke 1–3 maanden"],
    },
    {
      title: "Beste slimme deurbel zonder abonnement: Tapo D235",
      description:
        "Slimme deurbel met veel functies zonder verplichte maandelijkse kosten. Interessant als je lokale opslag en lagere vaste kosten belangrijk vindt.",
      image: "/images/products/tapo-d235.png",
      href: "/producten/tapo-d235",
      badges: ["Geen abonnement", "Lokaal", "Slimme keuze"],
      pros: ["Geen abonnementskosten", "Lokale opslag mogelijk"],
      cons: ["Minder uitgebreid ecosysteem dan Ring"],
    },
    {
      title: "Beste slimme deurbel voor smart home integratie: Aqara Doorbell G410",
      description:
        "Uitstekende keuze als je de deurbel wilt opnemen in een groter smart home systeem met Apple Home, Alexa, Google of Matter-ondersteuning.",
      image: "/images/products/aqara-doorbell-g410-black.png",
      href: "/producten/aqara-doorbell-g410-black",
      badges: ["Smart home", "Matter", "Integratie"],
    },
    {
      title: "Beste premium slimme deurbel: Reolink Video Doorbell WiFi",
      description:
        "Sterke premium keuze met hoge videokwaliteit en betrouwbare detectie. Geschikt voor wie maximale prestaties en een serieuzere beveiligingsoplossing zoekt.",
      image: "/images/products/reolink-video-doorbell-wifi.png",
      href: "/producten/reolink-video-doorbell-wifi",
      badges: ["Premium", "Bedraad", "Hoge kwaliteit"],
    },
    {
      title: "Beste slimme deurbel voor Philips Hue gebruikers: Hue Secure Videodeurbel + Chime",
      description:
        "Premium bedrade videodeurbel met 2K beeld die naadloos integreert met het Philips Hue ecosysteem. Inclusief Chime — ideaal als je al Hue lampen hebt en alles wil koppelen.",
      image: "/images/products/hue-secure-bedrade-videodeurbel-chime.png",
      href: "/producten/hue-secure-bedrade-videodeurbel-chime",
      badges: ["Philips Hue", "2K", "Chime inbegrepen"],
    },
    {
      title: "Beste accu deurbel met chime inbegrepen: Tapo D210",
      description:
        "Accu deurbel waarbij de chime al bij aankoop is meegeleverd. Handig als je snel wil starten zonder extra accessoires te kopen en zonder bedrading te trekken.",
      image: "/images/products/tp-link-tapo-d210-slimme-video-deurbel.png",
      href: "/producten/tp-link-tapo-d210-slimme-video-deurbel",
      badges: ["Accu", "Chime inbegrepen", "Geen abonnement"],
    },
  ],

  faq: [
    {
      question: "Wat is de beste slimme deurbel voor de meeste mensen?",
      answer:
        "Dat hangt af van je situatie. Heb je bestaande bedrading, dan is een bedrade slimme deurbel vaak de stabielste keuze. Heb je geen bedrading, dan is een model op accu meestal praktischer.",
    },
    {
      question: "Wat is beter: een bedrade slimme deurbel of een deurbel op accu?",
      answer:
        "Een bedrade slimme deurbel is meestal stabieler en hoeft niet opgeladen te worden. Een accu-deurbel is makkelijker te installeren en ideaal als je geen bestaande bedrading hebt.",
    },
    {
      question: "Heb je een abonnement nodig voor een slimme deurbel?",
      answer:
        "Niet altijd. Sommige slimme deurbellen bieden lokale opslag via een sd-kaart, basisstation of interne opslag. Andere merken gebruiken cloudopslag waarvoor een abonnement nodig kan zijn.",
    },
    {
      question: "Welke slimme deurbel werkt goed met smart home systemen?",
      answer:
        "Slimme deurbellen met ondersteuning voor Matter, Apple Home, Alexa, Google Home of Home Assistant zijn het interessantst als je ze wilt opnemen in je bredere smart home setup.",
    },
  ],
},

  {
  slug: "beste-slimme-sensoren",
  title: "Beste slimme sensoren (2026)",
  description:
    "Op zoek naar de beste slimme sensoren? Bekijk onze aanraders voor beweging, deurcontact, klimaat en waterlekkage — voor automatisering, veiligheid en energiebesparing.",
  image: "/images/blog/beste-slimme-sensoren.png",
  intro:
    "Slimme sensoren vormen de basis van een écht slim huis. Ze zorgen ervoor dat verlichting, verwarming en beveiliging automatisch reageren. In deze koopgids vind je onze beste keuzes voor bewegingssensoren, deurcontacten en slimme automatiseringen.",
  relatedBlogs: [
  "wat-zijn-slimme-sensoren",
  "wat-is-zigbee",
  "wat-is-matter"
],
relatedGuides: [
  "beste-smart-home-hub",
  "beste-slimme-verlichting",
  "beste-slimme-sensoren"
],
  available: true,
  datePublished: "2025-11-01",

  dateModified: "2025-11-01",

  whoIsThisFor: [
    "Voor iedereen die automatiseringen wil maken (licht, verwarming, meldingen)",
    "Voor wie zijn huis veiliger wil maken met sensoren",
    "Voor gebruikers van Homey of Home Assistant",
    "Voor wie energie wil besparen met slimme triggers",
  ],

  buyingAdviceIntro:
    "Niet elke sensor is hetzelfde. De juiste keuze hangt af van wat je wilt automatiseren. Sommige sensoren zijn perfect voor verlichting, terwijl andere juist bedoeld zijn voor beveiliging of klimaatcontrole.",

  whatToLookFor: [
    "Type sensor (beweging, deur, temperatuur, water)",
    "Protocol (Zigbee, Z-Wave, Matter of Wi-Fi)",
    "Batterijduur",
    "Lokale werking vs cloud",
    "Compatibiliteit met Homey of Home Assistant",
  ],


  comparisonTable: {
    headers: ["Model", "Type", "Protocol", "Prijs", "Hub nodig"],
    rows: [
    ["Aqara sensoren", "Beweging/Deur", "Zigbee", "~€15-€25", "Ja"],
    ["Eve Door & Window", "Deur/Raam", "Matter (Thread)", "~€40", "Matter hub"],
    ["Eve Motion", "Beweging", "Matter (Thread)", "~€50", "Matter hub"],
    ["Aqara FP1E", "Aanwezigheid (radar)", "Zigbee", "~€50", "Ja"],
    ["Sonoff SNZB-03P", "Beweging (budget)", "Zigbee", "~€12", "Ja"],
    ["Bosch Deur/Raam 2", "Deur/Raam", "Matter", "~€35", "Matter hub"],
    ["Tapo T30 Kit", "Starterkit", "Wi-Fi", "~€40", "Nee"],
    ],
  },
  picks: [
    {
      title: "Beste slimme sensoren voor de meeste mensen: Aqara sensoren",
      description:
        "Uitstekende prijs-kwaliteitverhouding en zeer stabiel via Zigbee. Ideaal voor automatiseringen zoals verlichting bij beweging of meldingen bij open deuren.",
      image: "/images/products/aqara-motion-sensor.png",
      href: "/producten/aqara-motion-sensor",
      badges: ["Beste keuze", "Zigbee", "Automatisering"],
      pros: ["Uitstekende prijs-kwaliteit", "Lange batterijduur (tot 2 jaar)"],
      cons: ["Zigbee hub vereist"],
    },
    {
      title: "Beste deur- en raamsensor (Matter): Eve Door & Window",
      description:
        "Slimme deur- en raamsensor met Matter ondersteuning. Perfect voor meldingen en beveiliging, met focus op privacy en lokale werking.",
      image: "/images/products/eve-door-window.png",
      href: "/producten/eve-door-window",
      badges: ["Matter", "Privacy", "Beveiliging"],
      pros: ["Matter-ondersteuning", "Volledig lokale werking, geen cloud"],
      cons: ["Hogere prijs dan Zigbee alternatieven"],
    },
    {
      title: "Beste premium bewegingssensor: Eve Motion (Matter)",
      description:
        "Hoogwaardige bewegingssensor met Matter ondersteuning. Werkt lokaal en is ideaal voor geavanceerde automatiseringen binnen Apple Home en andere ecosystemen.",
      image: "/images/products/eve-motion-matter-bewegingssensor.png",
      href: "/producten/eve-motion-matter-bewegingssensor",
      badges: ["Matter", "Premium", "Lokaal"],
      pros: ["Matter — geen hub nodig", "Werkt volledig lokaal"],
      cons: ["Duurder dan Zigbee bewegingssensoren"],
    },
    {
      title: "Beste aanwezigheidssensor voor betrouwbare automatiseringen: Aqara FP1E",
      description:
        "Radarsensor die detecteert of iemand aanwezig is — ook als diegene stilzit. Perfect voor lichtautomatiseringen die niet uitgaan terwijl je op de bank zit.",
      image: "/images/products/aqara-presence-sensor-fp1e.png",
      href: "/producten/aqara-presence-sensor-fp1e",
      badges: ["Aanwezigheidsdetectie", "Radar", "Zigbee"],
    },
    {
      title: "Beste budget Zigbee bewegingssensor: Sonoff SNZB-03P",
      description:
        "Betaalbare Zigbee bewegingssensor die werkt met vrijwel elke Zigbee hub. Ideaal als je meerdere sensoren wil plaatsen zonder hoge kosten.",
      image: "/images/products/sonoff-zigbee-bewegingssensor-snzb-03p-voor-huisbe.png",
      href: "/producten/sonoff-zigbee-bewegingssensor-snzb-03p-voor-huisbe",
      badges: ["Budget", "Zigbee", "Universeel"],
    },
    {
      title: "Beste Matter deur- en raamsensor: Bosch Deur- en Raamcontact 2",
      description:
        "Matter-compatibele deur- en raamsensor voor meldingen en automatiseringen. Sterk als je een Bosch smart home opbouwt of een universele Matter-sensor zoekt.",
      image: "/images/products/bosch-deur-en-raamcontact-2-matter.png",
      href: "/producten/bosch-deur-en-raamcontact-2-matter",
      badges: ["Matter", "Bosch", "Beveiliging"],
    },
    {
      title: "Beste instapkit voor sensoren: Tapo T30 Smart Sensor Kit",
      description:
        "Starterspakket met bewegingssensor, openingssensor en hub in één doos. Ideaal als je snel en eenvoudig sensoren wil toevoegen aan een Tapo-setup.",
      image: "/images/products/tp-link-tapo-t30-smart-sensor-kit.png",
      href: "/producten/tp-link-tapo-t30-smart-sensor-kit",
      badges: ["Kit", "Wi-Fi", "Eenvoudig"],
    },
  ],

  faq: [
    {
      question: "Welke slimme sensoren heb je echt nodig?",
      answer:
        "De meeste mensen beginnen met een bewegingssensor en een deur- of raamsensor. Daarmee kun je al veel automatiseringen maken, zoals automatisch licht en meldingen bij open deuren.",
    },
    {
      question: "Wat is beter: Zigbee of Matter sensoren?",
      answer:
        "Zigbee sensoren zijn vaak stabieler en energiezuinig, vooral in grotere setups. Matter sensoren zijn toekomstbestendig en werken beter tussen verschillende ecosystemen, maar zijn nog iets minder breed beschikbaar.",
    },
    {
      question: "Heb je een hub nodig voor slimme sensoren?",
      answer:
        "In de meeste gevallen wel. Vooral Zigbee en Z-Wave sensoren werken via een hub zoals Homey of Home Assistant. Sommige Matter en wifi sensoren kunnen zonder hub werken.",
    },
    {
      question: "Wat kun je automatiseren met slimme sensoren?",
      answer:
        "Je kunt verlichting automatisch laten inschakelen bij beweging, meldingen krijgen bij open deuren, verwarming aanpassen op temperatuur en zelfs waterlekkage detecteren.",
    },
  ],
},

  {
  slug: "beste-slimme-verlichting",
  title: "Beste slimme verlichting (2026)",
  description:
    "Op zoek naar de beste slimme verlichting? Bekijk onze aanraders voor Philips Hue, Innr, Tapo en Govee — voor stabiliteit, budget, kleur en sfeer.",
  image: "/images/blog/beste-slimme-verlichting.png",
  intro:
    "Slimme verlichting is voor veel mensen de eerste stap in een smart home. Je kunt lampen automatiseren, sfeer creëren en verlichting slim laten reageren op tijd, beweging of routines. In deze koopgids vind je onze beste keuzes voor stabiliteit, budget, kleurverlichting en led-strips.",
  relatedBlogs: [
  "wat-is-slimme-verlichting",
  "wat-is-zigbee",
  "home-assistant-vs-homey"
],
relatedGuides: [
  "beste-smart-home-hub",
  "beste-slimme-sensoren",
  "beste-slimme-stekkers"
],
  available: true,
  datePublished: "2025-11-12",

  dateModified: "2025-11-12",

  whoIsThisFor: [
    "Voor beginners die slim willen starten met verlichting",
    "Voor wie later wil uitbreiden met sensoren en schakelaars",
    "Voor gebruikers die twijfelen tussen wifi en Zigbee",
    "Voor wie sfeer, kleur en automatisering wil combineren",
  ],

  buyingAdviceIntro:
    "Niet elk verlichtingssysteem past bij dezelfde situatie. De juiste keuze hangt af van je budget, of je een hub wilt gebruiken en of je later verder wilt uitbreiden met sensoren, schakelaars en automatiseringen.",

  whatToLookFor: [
    "Wifi of Zigbee",
    "Wel of geen hub nodig",
    "Kleurverlichting of alleen wit licht",
    "Uitbreidbaarheid met sensoren en schakelaars",
    "Compatibiliteit met Homey, Home Assistant of spraakassistenten",
  ],


  comparisonTable: {
    headers: ["Merk/Lijn", "Protocol", "Prijs/lamp", "Hub nodig", "Kleuren"],
    rows: [
    ["Philips Hue", "Zigbee + Matter", "~€20-€25", "Hue Bridge", "✓"],
    ["Innr", "Zigbee", "~€15", "Zigbee hub", "Beperkt"],
    ["Tapo L510E", "Wi-Fi", "~€12", "Nee", "Alleen wit"],
    ["Tapo L530E", "Wi-Fi", "~€15", "Nee", "✓"],
    ["Govee", "Wi-Fi + BT", "~€20-€60", "Nee", "✓"],
    ["Tapo L535E", "Wi-Fi + Matter", "~€18", "Matter hub opt.", "✓"],
    ["Tapo L930-5 strip", "Wi-Fi", "~€45", "Nee", "✓ (segment)"],
    ["Nanoleaf Lines", "Wi-Fi + Matter", "~€180", "Nee", "✓ (design)"],
    ["Govee Neon Rope", "Wi-Fi + BT", "~€60", "Nee", "✓ (neon)"],
    ],
  },
  picks: [
    {
      title: "Beste slimme verlichting voor de meeste mensen: Philips Hue",
      description:
        "Het meest complete en stabiele ecosysteem voor slimme verlichting. Ideaal als je betrouwbaarheid, goede automatiseringen en veel uitbreidingsmogelijkheden wilt.",
      image: "/images/products/philips-hue-white-ambiance.png",
      href: "/producten/philips-hue-white-ambiance-starterkit",
      badges: ["Beste keuze", "Meest stabiel", "Ecosysteem"],
      pros: ["Meest stabiel en betrouwbaar", "Breed ecosysteem met sensoren en schakelaars"],
      cons: ["Duurder dan wifi-alternatieven"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DPhilips%2BHue%2BWhite%2BAmbiance%2BStarterkit",
      coolblueUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13813&p=https%3A%2F%2Fwww.coolblue.nl%2Fzoeken%3Fquery%3DPhilips%2BHue%2BWhite%2BAmbiance%2BStarterkit",
    },
    {
      title: "Beste budget Zigbee verlichting: Innr",
      description:
        "Sterke prijs-kwaliteitverhouding voor wie Zigbee verlichting wil zonder de premium prijs van Philips Hue. Slim als je wel stabiliteit wilt, maar minder wilt uitgeven.",
      image: "/images/products/innr-zigbee-e27.png",
      href: "/producten/innr-zigbee-e27",
      badges: ["Budget", "Zigbee", "Prijs-kwaliteit"],
      pros: ["Betaalbaar Zigbee alternatief voor Hue", "Stabiele verbinding via hub"],
      cons: ["Minder uitgebreid ecosysteem dan Philips Hue"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DInnr%2BZigbee%2BE27",
      coolblueUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13813&p=https%3A%2F%2Fwww.coolblue.nl%2Fzoeken%3Fquery%3DInnr%2BZigbee%2BE27",
    },
    {
      title: "Beste slimme verlichting zonder hub: Tapo L510E",
      description:
        "Een betaalbare wifi lamp voor wie simpel wil starten zonder extra bridge of hub. Handig voor losse kamers of een eerste kennismaking met smart home.",
      image: "/images/products/tapo-l510e.png",
      href: "/producten/tapo-l510e",
      badges: ["Goedkoop", "Geen hub", "Wi-Fi"],
      pros: ["Geen hub nodig", "Zeer betaalbaar (±€12)"],
      cons: ["Alleen wit licht, geen kleur"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DTapo%2BL510E",
      coolblueUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13813&p=https%3A%2F%2Fwww.coolblue.nl%2Fzoeken%3Fquery%3DTapo%2BL510E",
    },
    {
      title: "Beste wifi kleurverlichting: Tapo L530E",
      description:
        "Goede keuze als je zonder hub kleurverlichting wilt gebruiken. Ideaal voor sfeerlicht in woonkamer, slaapkamer of game room.",
      image: "/images/products/tapo-l530e.png",
      href: "/producten/tapo-l530e",
      badges: ["Kleur", "Wi-Fi", "Sfeer"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DTapo%2BL530E",
      coolblueUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13813&p=https%3A%2F%2Fwww.coolblue.nl%2Fzoeken%3Fquery%3DTapo%2BL530E",
    },
    {
      title: "Beste led-strips en sfeerverlichting: Govee",
      description:
        "Sterk in led-strips, effecten en opvallende sfeerlicht-opstellingen. Interessant als je vooral decoratieve verlichting en beleving zoekt.",
      image: "/images/products/govee-rgbic-ledstrip.png",
      href: "/producten/govee-rgbic-ledstrip",
      badges: ["LED-strips", "Sfeer", "Effecten"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DGovee%2BRGBIC%2Bledstrip",
    },
    {
      title: "Beste wifi kleurenlamp met Matter: Tapo L535E",
      description:
        "Verbeterde opvolger van de L530E met Matter-ondersteuning en energiemeting. Goede keuze als je kleurverlichting wilt met toekomstbestendige integraties.",
      image: "/images/products/tp-link-tapo-l535e-wit-en-gekleurd-licht-e27.png",
      href: "/producten/tp-link-tapo-l535e-wit-en-gekleurd-licht-e27",
      badges: ["Matter", "Kleur", "Energiemeting"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DTapo%2BL535E",
      coolblueUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13813&p=https%3A%2F%2Fwww.coolblue.nl%2Fzoeken%3Fquery%3DTapo%2BL535E",
    },
    {
      title: "Beste slimme led-strip met segmentcontrole: Tapo L930-5",
      description:
        "Led-strip van 5 meter met 50 onafhankelijke kleurzones en muziekrespons. Ideaal als je sfeerverlichting wilt die meegaat met muziek of per segment verschilt.",
      image: "/images/products/tp-link-tapo-l930-5-lichtstrip-5m.png",
      href: "/producten/tp-link-tapo-l930-5-lichtstrip-5m",
      badges: ["LED-strip", "Segmentcontrole", "Muziek"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DTapo%2BL930",
      coolblueUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13813&p=https%3A%2F%2Fwww.coolblue.nl%2Fzoeken%3Fquery%3DTapo%2BL930",
    },
    {
      title: "Beste designverlichting voor de wand: Nanoleaf Lines Starterkit",
      description:
        "Modulaire lichtpanelen die je zelf configureert op de muur. Opvallend als wanddecoratie en perfect voor sfeer in game rooms of woonkamers.",
      image: "/images/products/nanoleaf-lines-60-degrees-starterkit-slimme-verlic.png",
      href: "/producten/nanoleaf-lines-60-degrees-starterkit-slimme-verlic",
      badges: ["Design", "Modulair", "Wandpanelen"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DNanoleaf%2BLines%2BStarterkit",
      coolblueUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13813&p=https%3A%2F%2Fwww.coolblue.nl%2Fzoeken%3Fquery%3DNanoleaf%2BLines",
    },
    {
      title: "Beste neon sfeerlamp: Govee Neon Rope Light 2",
      description:
        "Flexibele neon ledstrip om elke gewenste vorm mee te maken. Sterk als opvallend accentlicht of als uniek decoratiestuk in je kamer.",
      image: "/images/products/govee-neon-rope-light-2-white-5m.png",
      href: "/producten/govee-neon-rope-light-2-white-5m",
      badges: ["Neon", "Sfeer", "Decoratie"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DGovee%2BNeon%2BRope%2BLight",
    },
    {
      title: "Beste budgetkeuze kleur: Innr Smart Bulb Colour E27",
      description:
        "Betaalbare Zigbee-kleurlamp van Innr. Werkt met Homey Pro, Home Assistant en de Philips Hue Bridge. Goed alternatief voor wie kleurverlichting wil zonder de prijs van Hue. Online te bestellen via bol.com.",
      image: "/images/products/innr-zigbee-e27.png",
      href: "/producten/innr-zigbee-e27",
      badges: ["Budget", "Kleur", "Zigbee"],
      pros: ["Werkt met Homey Pro en Hue Bridge", "Online te bestellen via bol.com"],
      cons: ["Minder naamsbekendheid dan Hue of IKEA"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3Dinnr%2Bsmart%2Bbulb%2Bcolour%2Be27",
    },
    {
      title: "Beste Zigbee alternatief: Innr Smart Bulb Comfort E27",
      description:
        "Zigbee-lamp die werkt met Homey, Home Assistant en de Philips Hue Bridge. Goedkoper dan Hue, betere kwaliteit dan IKEA. Warm tot koud wit (1800K–6500K). Ideaal als je een Zigbee-netwerk al hebt en goedkoop wilt uitbreiden.",
      image: "/images/products/innr-zigbee-e27.png",
      href: "/producten/innr-zigbee-e27",
      badges: ["Zigbee", "Comfort white", "Prijs-kwaliteit"],
      pros: ["Werkt met elke Zigbee-hub", "Uitstekende lichtkleur (1800K–6500K)", "Langere levensduur dan budget-alternatieven"],
      cons: ["Geen kleurversie in dit model", "Minder merkbekendheid dan Hue of IKEA"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3Dinnr%2Bsmart%2Bbulb%2Be27",
    },
  ],

  selectionGuide: {
    title: "Welk systeem past bij jou?",
    rows: [
      ["Ik wil gewoon beginnen, geen gedoe", "IKEA TRÅDFRI wifi of Tapo"],
      ["Ik heb al een Zigbee-hub (Homey/HA)", "IKEA TRÅDFRI of Innr"],
      ["Ik wil het beste, prijs maakt niet uit", "Philips Hue"],
      ["Ik wil uitbreiden op bestaande Hue", "Innr of Hue zelf"],
      ["Budget maximaal €30 voor 2 lampen", "IKEA of Tapo"],
    ],
  },

  personalNote:
    "Ik gebruik zelf IKEA Zigbee-lampen in combinatie met een Homey Pro (model 2019). In de woonkamer heb ik 4 E27-lampen gekoppeld, in de slaapkamer 2. De combinatie werkt stabiel, maar ik heb geleerd dat je niet meer dan 15-20 IKEA-lampen op één Zigbee-netwerk zonder router wil hebben. Voor grotere installaties zou ik eerder naar Innr of Hue grijpen. Als je nog maar net begint: start met 2-3 IKEA-lampen en kijk hoe het bevalt.",

  faq: [
    {
      question: "Wat is de beste slimme verlichting voor beginners?",
      answer:
        "Voor beginners is wifi verlichting zoals de Tapo L510E vaak de makkelijkste keuze, omdat je zonder hub kunt starten. Wil je direct een stabiel en uitbreidbaar systeem, dan is Philips Hue meestal de beste keuze.",
    },
    {
      question: "Wat is beter: wifi of Zigbee verlichting?",
      answer:
        "Wifi verlichting is makkelijker om mee te beginnen. Zigbee verlichting is vaak stabieler en beter uitbreidbaar, vooral als je meerdere lampen, sensoren en schakelaars wilt combineren.",
    },
    {
      question: "Heb je een hub nodig voor slimme verlichting?",
      answer:
        "Niet altijd. Wifi lampen werken vaak direct zonder hub. Zigbee verlichting gebruikt meestal wel een bridge of hub, maar biedt vaak meer stabiliteit en sterkere automatiseringen.",
    },
    {
      question: "Welke slimme verlichting werkt goed met Homey of Home Assistant?",
      answer:
        "Zigbee-verlichting zoals Philips Hue en Innr werkt vaak erg goed met Homey en Home Assistant. Ook sommige wifi lampen zijn te koppelen, maar Zigbee is meestal de sterkere basis voor grotere setups.",
    },
  ],
},

  {
  slug: "beste-smart-home-hub",
  title: "Beste smart home hub (2026)",
  description:
    "De beste smart home hubs van dit moment. Bekijk onze aanraders voor beginners, power users en wie meerdere merken slim wil combineren.",
  image: "/images/blog/beste-smart-home-hub.png",
  intro:
    "Een smart home hub is het hart van je slimme huis. Met een goede hub kun je apparaten van verschillende merken combineren, automatiseringen maken en je smart home veel stabieler opbouwen. In deze koopgids vind je onze beste keuzes voor gemak, flexibiliteit en lokale controle.",
  relatedBlogs: [
  "beste-smart-home-hub",
  "home-assistant-vs-homey",
  "zigbee-vs-zwave-vs-matter-vs-wifi"
],
relatedGuides: [
  "beste-slimme-sensoren",
  "beste-slimme-verlichting",
  "beste-slimme-stekkers"
],
  available: true,
  datePublished: "2025-11-20",

  dateModified: "2025-11-20",

  whoIsThisFor: [
    "Voor iedereen die meerdere smart home merken wil combineren",
    "Voor gebruikers van Zigbee, Z-Wave, Matter of Wi-Fi apparaten",
    "Voor wie krachtigere automatiseringen wil maken",
    "Voor wie minder afhankelijk wil zijn van losse apps",
  ],

  buyingAdviceIntro:
    "Niet elke smart home hub past bij hetzelfde type gebruiker. De juiste keuze hangt vooral af van hoeveel gemak, controle en technische vrijheid je zoekt. Sommige hubs zijn ideaal voor beginners, terwijl andere juist gemaakt zijn voor mensen die alles lokaal en volledig naar wens willen inrichten.",

  whatToLookFor: [
    "Ondersteuning voor Zigbee, Z-Wave, Matter en Wi-Fi",
    "Gebruiksgemak en installatie",
    "Lokale werking en betrouwbaarheid",
    "Aantal integraties en ondersteunde merken",
    "Mogelijkheden voor automatiseringen",
  ],


  comparisonTable: {
    headers: ["Hub", "Protocollen", "Prijs", "Lokaal", "Matter"],
    rows: [
    ["Homey Pro", "Zigbee, Z-Wave, Matter, Wi-Fi, IR", "~€400", "✓", "✓"],
    ["Home Assistant Green", "Alles via add-ons", "~€100", "✓", "✓"],
    ["SmartThings Hub", "Zigbee, Z-Wave, Matter", "~€80", "Deels", "✓"],
    ["Bosch SHC 2", "Zigbee (Bosch)", "~€120", "✓", "✓"],
    ],
  },
  picks: [
    {
      title: "Beste smart home hub voor de meeste mensen: Homey Pro (2026)",
      description:
        "Gebruiksvriendelijke alles-in-één hub met ondersteuning voor Zigbee, Z-Wave, Matter, Wi-Fi en veel integraties. Nieuwste versie (2026) met 4GB RAM — ideaal als je meerdere merken wilt combineren zonder technisch gedoe.",
      image: "/images/products/homey-pro-2026.png",
      href: "/producten/homey-pro-2026",
      badges: ["Beste keuze", "All-in-one", "Nieuwste versie"],
      pros: ["Werkt met alle protocollen (Zigbee, Z-Wave, Matter)", "4GB RAM — geschikt voor grote setups"],
      cons: ["Abonnement €2,99/maand voor extra functies"],
    },
    {
      title: "Nieuwste Homey Pro: Homey Pro (2026)",
      description:
        "De nieuwste versie van Homey Pro uitgebracht in december 2025. 4GB RAM (dubbel t.o.v. 2023), zelfde prijs van €399. Geschikt voor grote smart home setups met meer dan 50 apparaten.",
      image: "/images/products/homey-pro-2026.png",
      href: "/producten/homey-pro-2026",
      badges: ["Nieuw 2026", "4GB RAM", "All-in-one"],
      pros: ["4GB RAM voor grote setups", "Zelfde prijs als vorige versie (€399)"],
      cons: ["Nieuw model — minder gebruikerservaringen beschikbaar"],
    },
    {
      title: "Beste smart home hub voor power users: Home Assistant Green",
      description:
        "De beste keuze als je maximale controle wilt, veel lokaal wilt laten draaien en diep in automatiseringen wilt duiken. Perfect voor tweakers en serieuze smart home bouwers.",
      image: "/images/products/home-assistant-green.png",
      href: "/producten/home-assistant-green",
      badges: ["Power users", "Lokaal", "Maximale controle"],
      pros: ["Volledig lokaal en gratis software", "Maximale aanpasbaarheid"],
      cons: ["Steile leercurve voor beginners"],
    },
    {
      title: "Beste smart home hub voor Samsung-gebruikers: SmartThings Hub",
      description:
        "Interessante keuze als je al Samsung-apparaten gebruikt of een eenvoudige hub zoekt binnen het SmartThings ecosysteem.",
      image: "/images/products/samsung-smartthings-hub.png",
      href: "/producten/samsung-smartthings-hub",
      badges: ["Samsung", "Eenvoudig", "Ecosysteem"],
    },
    {
      title: "Beste hub voor Bosch smart home: Bosch Smart Home Controller 2",
      description:
        "Centrale hub voor Bosch smart home producten met Zigbee, Matter en lokale werking. Interessant als je het Bosch ecosysteem opbouwt met thermostaten, sensoren en stekkers.",
      image: "/images/products/bosch-smart-home-controller-2.png",
      href: "/producten/bosch-smart-home-controller-2",
      badges: ["Bosch", "Zigbee + Matter", "Lokaal"],
    },
  ],

  faq: [
    {
      question: "Wat is de beste smart home hub voor beginners?",
      answer:
        "Voor de meeste beginners is Homey Pro de beste keuze. Deze hub is gebruiksvriendelijk, ondersteunt veel protocollen en maakt het combineren van verschillende merken eenvoudig.",
    },
    {
      question: "Wat is beter: Homey of Home Assistant?",
      answer:
        "Homey is meestal beter voor wie gemak en snelheid wil. Home Assistant is sterker voor gebruikers die maximale controle, lokale werking en uitgebreide aanpassingen willen.",
    },
    {
      question: "Heb je altijd een smart home hub nodig?",
      answer:
        "Nee, niet altijd. Met losse Wi-Fi apparaten kun je vaak zonder hub starten. Een hub wordt vooral interessant zodra je meerdere merken, Zigbee-apparaten of uitgebreide automatiseringen wilt gebruiken.",
    },
    {
      question: "Waarom is een smart home hub handig?",
      answer:
        "Een smart home hub brengt apparaten van verschillende merken samen in één systeem. Daardoor kun je alles centraal bedienen en slimme automatiseringen maken die met losse apps vaak niet mogelijk zijn.",
    },
  ],
},

  {
  slug: "beste-slimme-stekkers",
  title: "Beste slimme stekkers (2026)",
  description:
    "Op zoek naar de beste slimme stekker? Bekijk onze aanraders met en zonder energiemeting, voor Wi-Fi, Zigbee en Matter smart homes.",
  image: "/images/blog/beste-slimme-stekkers.png",
  intro:
    "Een slimme stekker is vaak de makkelijkste manier om je huis slimmer te maken. Je kunt apparaten op afstand bedienen, schema’s instellen en in veel gevallen ook je energieverbruik meten. In deze koopgids vind je onze aanraders voor beginners, Zigbee-gebruikers en slimme stekkers met Matter.",
  relatedBlogs: [
  "wat-is-een-slimme-stekker",
  "wat-is-zigbee",
  "wat-is-matter"
],
relatedGuides: [
  "beste-smart-home-hub",
  "beste-slimme-verlichting",
  "beste-slimme-sensoren"
],
  available: true,
  datePublished: "2025-12-05",

  dateModified: "2025-12-05",

  whatToLookFor: [
    "Wi-Fi, Zigbee of Matter",
    "Wel of geen energiemeting",
    "Compatibiliteit met Homey of Home Assistant",
    "Maximaal vermogen",
    "Formaat en gebruiksgemak",
  ],


  comparisonTable: {
    headers: ["Model", "Protocol", "Prijs", "Energiemeting", "Matter"],
    rows: [
    ["Tapo P110", "Wi-Fi", "~€15", "✓", "✗"],
    ["Aqara Smart Plug", "Zigbee", "~€20", "✓", "✗"],
    ["Eve Energy", "Matter (Thread)", "~€40", "✓", "✓"],
    ["Tapo P110M", "Wi-Fi + Matter", "~€18", "✓", "✓"],
    ["Tapo P410M outdoor", "Wi-Fi + Matter", "~€30", "✓", "✓"],
    ["Bosch SPC 2", "Matter", "~€35", "✓", "✓"],
    ],
  },
  picks: [
    {
      title: "Beste slimme stekker voor de meeste mensen: TP-Link Tapo P110",
      description:
        "Een betaalbare Wi-Fi slimme stekker met energiemeting. Ideaal als je zonder hub wilt starten en direct inzicht wilt in stroomverbruik.",
      image: "/images/products/tapo-p110.png",
      href: "/producten/tapo-p110",
      badges: ["Beste keuze", "Wi-Fi", "Energiemeting"],
      pros: ["Energiemeting ingebouwd", "Geen hub nodig"],
      cons: ["Geen Matter-ondersteuning"],
    },
    {
      title: "Beste slimme stekker voor Zigbee: Aqara Smart Plug",
      description:
        "Zeer stabiele Zigbee-stekker voor wie werkt met een smart home hub zoals Homey of Home Assistant. Sterk in automatiseringen en betrouwbaarheid.",
      image: "/images/products/aqara-smart-plug.png",
      href: "/producten/aqara-smart-plug",
      badges: ["Zigbee", "Stabiel", "Voor hubs"],
      pros: ["Stabiele Zigbee verbinding", "Werkt lokaal via hub"],
      cons: ["Zigbee hub vereist"],
    },
    {
      title: "Beste Matter slimme stekker: SwitchBot Matter Plug Mini",
      description:
        "Compacte slimme stekker met Matter ondersteuning. Interessant als je een toekomstbestendige setup wilt en verschillende ecosystemen wilt combineren.",
      image: "/images/products/switchbot-matter-plug-mini.png",
      href: "/producten/switchbot-matter-plug-mini",
      badges: ["Matter", "Compact", "Energiemeting"],
      pros: ["Matter-ondersteuning", "Compacte uitvoering"],
      cons: ["Hogere prijs dan Tapo-alternatieven"],
    },
    {
      title: "Beste slimme buitenstekker: TP-Link Tapo P410M",
      description:
        "Waterdichte buitenstekker met energiemeting en Matter-ondersteuning. Handig voor buitenverlichting, een terrasheater of het monitoren van zonnepanelen.",
      image: "/images/products/tp-link-tapo-p410m.png",
      href: "/producten/tp-link-tapo-p410m",
      badges: ["Buiten", "Waterdicht", "Energiemeting"],
    },
    {
      title: "Beste slimme stekker voor Bosch gebruikers: Bosch Smart Plug Compact",
      description:
        "Compacte Matter stekker met energiemeting die goed integreert in het Bosch Smart Home ecosysteem. Interessant als je al andere Bosch producten gebruikt.",
      image: "/images/products/bosch-smart-plug-compact.png",
      href: "/producten/bosch-smart-plug-compact",
      badges: ["Matter", "Compact", "Bosch"],
    },
  ],

  faq: [
    {
      question: "Wat is de beste slimme stekker voor beginners?",
      answer:
        "Voor de meeste beginners is een Wi-Fi slimme stekker zoals de TP-Link Tapo P110 de beste keuze. Je hebt geen aparte hub nodig en kunt snel starten via de app.",
    },
    {
      question: "Wat is beter: een Wi-Fi of Zigbee slimme stekker?",
      answer:
        "Wi-Fi is makkelijker om mee te starten omdat je geen hub nodig hebt. Zigbee is vaak stabieler en slimmer uitbreidbaar als je meerdere apparaten, sensoren en automatiseringen wilt gebruiken.",
    },
    {
      question: "Heb je een hub nodig voor een slimme stekker?",
      answer:
        "Dat hangt af van het type. Wi-Fi slimme stekkers werken meestal zonder hub. Zigbee slimme stekkers hebben meestal wel een hub nodig, zoals Homey, Home Assistant of een bridge van het merk zelf.",
    },
    {
      question: "Waarom is energiemeting handig?",
      answer:
        "Met energiemeting zie je hoeveel stroom een apparaat verbruikt. Dat helpt bij het opsporen van sluipverbruik en maakt slimme besparingsroutines mogelijk.",
    },
  ],
},

  {
  slug: "beste-slimme-producten-voor-huisdieren",
  title: "Beste slimme producten voor huisdieren (2026)",
  description:
    "Op zoek naar slimme producten voor huisdieren? Bekijk onze aanraders voor camera’s, automatiseringen en slimme oplossingen voor veiligheid en comfort.",
  image: "/images/aanraders/huisdieren.png",
  intro:
    "Met slimme technologie kun je jouw hond, kat of ander huisdier beter in de gaten houden en zorgen voor extra veiligheid en comfort — zelfs wanneer je niet thuis bent. In deze koopgids vind je onze beste keuzes voor toezicht, automatisering en slimme routines.",
  relatedBlog: "smart-home-voor-huisdieren",
  available: true,
  datePublished: "2025-12-15",

  dateModified: "2025-12-15",

  whoIsThisFor: [
    "Voor mensen die hun huisdieren op afstand willen monitoren",
    "Voor wie meer veiligheid wil wanneer ze niet thuis zijn",
    "Voor huisdieren die alleen thuis blijven",
    "Voor wie automatiseringen wil gebruiken (voer, temperatuur, meldingen)",
  ],

  buyingAdviceIntro:
    "Niet elk smart home product is direct geschikt voor huisdieren. De beste keuzes zijn producten die betrouwbaarheid, automatisering en veiligheid combineren, zodat je altijd weet wat er thuis gebeurt.",

  whatToLookFor: [
    "Camera met live beeld en meldingen",
    "Automatiseringen (licht, ventilator, voeding)",
    "Lokale opslag of privacy-instellingen",
    "Betrouwbare verbinding (wifi of Zigbee)",
    "Integratie met smart home systemen",
  ],

  relatedBlogs: [
    "smart-home-voor-huisdieren",
    "beste-slimme-verlichting",
    "wat-zijn-slimme-sensoren",
  ],

  relatedGuides: [
    "beste-slimme-verlichting",
    "beste-slimme-stekkers",
    "beste-smart-home-hub",
  ],


  comparisonTable: {
    headers: ["Product", "Type", "Prijs", "Automatisering"],
    rows: [
    ["Tapo C220", "Bewakingscamera (pan-tilt)", "~€35", "Bewegingsmelding"],
    ["Eufy Indoor Cam", "Bewakingscamera", "~€45", "Huisdierdetectie"],
    ["Govee Neon / Strip", "Sfeerverlichting", "~€45-€60", "Timer/scene"],
    ["Tapo P110", "Slimme stekker", "~€15", "Schema's"],
    ["Aqara bewegingssensor", "Bewegingssensor", "~€15", "Auto verlichting"],
    ],
  },
  picks: [
    {
      title: "Beste camera voor huisdieren: TP-Link Tapo C225",
      description:
        "Slimme camera met 2K beeldkwaliteit, bewegingsdetectie en tweeweg-audio. Ideaal om je huisdieren te monitoren en direct te reageren via je smartphone.",
      image: "/images/products/tapo-c225-beveiligingscamera.png",
      href: "/producten/tapo-c225",
      badges: ["2K", "Camera", "Huisdieren"],
    },
    {
      title: "Beste slimme stekker voor ventilator of aquarium: Tapo P110",
      description:
        "Automatiseer ventilatoren, verwarming of aquariumverlichting. Handig om temperatuur en routines automatisch te regelen.",
      image: "/images/products/tapo-p110.png",
      href: "/producten/tapo-p110",
      badges: ["Automatisering", "Energiemeting", "Slimme routines"],
    },
    {
      title: "Beste stabiele oplossing (Zigbee): Aqara Smart Plug",
      description:
        "Zeer stabiele slimme stekker via Zigbee. Ideaal als je met een hub werkt en betrouwbare automatiseringen wilt maken.",
      image: "/images/products/aqara-smart-plug.png",
      href: "/producten/aqara-smart-plug",
      badges: ["Zigbee", "Stabiel", "Automatisering"],
    },
    {
      title: "Beste smart hub voor automatisering: Homey Pro (2026)",
      description:
        "Combineer camera’s, sensoren en stekkers in slimme scenario’s zoals meldingen bij beweging, temperatuurcontrole en automatische routines.",
      image: "/images/products/homey-pro-2026.png",
      href: "/producten/homey-pro-2026",
      badges: ["Geavanceerd", "Automatisering", "All-in-one"],
    },
  ],

  faq: [
    {
      question: "Welke smart home producten zijn handig voor huisdieren?",
      answer:
        "De meest gebruikte producten zijn slimme camera’s, stekkers en sensoren. Hiermee kun je toezicht houden, automatiseringen maken en meldingen ontvangen.",
    },
    {
      question: "Hoe kan ik mijn huisdier in de gaten houden als ik niet thuis ben?",
      answer:
        "Met een slimme camera kun je live meekijken via je smartphone en meldingen krijgen bij beweging. Sommige camera’s hebben ook tweeweg-audio zodat je kunt praten.",
    },
    {
      question: "Kan ik automatiseringen maken voor mijn huisdieren?",
      answer:
        "Ja, met een smart hub kun je automatiseringen maken zoals ventilator aan bij hitte, verlichting automatisch inschakelen of meldingen bij activiteit.",
    },
    {
      question: "Is een smart home veilig voor huisdieren?",
      answer:
        "Ja, mits je betrouwbare apparaten gebruikt en goed instelt. Slimme technologie kan juist extra veiligheid bieden, bijvoorbeeld bij hitte, beweging of noodsituaties.",
    },
  ],
},

 {
  slug: "beste-slimme-producten-voor-kinderen",
  title: "Beste slimme producten voor kinderen (2026)",
  description:
    "Op zoek naar slimme producten voor kinderen? Bekijk onze aanraders voor babycamera’s, nachtverlichting, sensoren en slimme automatiseringen voor veiligheid en rust.",
  image: "/images/aanraders/kinderen.png",
  intro:
    "Een smart home kan extra veiligheid en rust geven in huis. Denk aan automatische nachtverlichting, meldingen als je kind uit bed komt en een babycamera waarmee je op afstand kunt meekijken. In deze koopgids vind je onze beste keuzes voor gezinnen.",
  relatedBlog: "smart-home-voor-kinderen",
  available: true,
  datePublished: "2026-01-08",

  dateModified: "2026-01-08",

  whoIsThisFor: [
    "Voor ouders met jonge kinderen of baby's",
    "Voor wie extra veiligheid wil in huis",
    "Voor gezinnen die nachtroutines willen automatiseren",
    "Voor wie meldingen wil bij beweging of open deuren",
  ],

  buyingAdviceIntro:
    "Slimme producten voor kinderen draaien vooral om veiligheid, rust en overzicht. De beste keuzes zijn producten die automatisch reageren, meldingen geven en eenvoudig te gebruiken zijn zonder technisch gedoe.",

  whatToLookFor: [
    "Camera met live beeld en meldingen",
    "Zachte (automatische) nachtverlichting",
    "Bewegings- en deursensoren",
    "Betrouwbare automatiseringen",
    "Gebruiksgemak en veiligheid",
  ],

  relatedBlogs: [
    "smart-home-voor-kinderen",
    "beste-slimme-verlichting",
    "wat-zijn-slimme-sensoren",
  ],

  relatedGuides: [
    "beste-slimme-verlichting",
    "beste-slimme-sensoren",
    "beste-smart-home-hub",
  ],


  comparisonTable: {
    headers: ["Product", "Type", "Prijs", "Leeftijd"],
    rows: [
    ["Philips Hue Go", "Slaapkamerlamp met kleuren", "~€80", "4+"],
    ["Tapo L530E", "Kleuren wifi-lamp", "~€15", "4+"],
    ["Govee Neon Rope", "Neon sfeerlamp", "~€60", "8+"],
    ["Nanoleaf Shapes Mini", "Design verlichting", "~€50", "8+"],
    ["Tapo C230 (babyfoon)", "Camera met geluiddetectie", "~€45", "0-3"],
    ["Eve Motion", "Bewegingssensor voor kinderbeveiliging", "~€50", "Alle"],
    ],
  },
  picks: [
    {
      title: "Beste baby-/binnencamera: Eufy Indoor Cam",
      description:
        "Betrouwbare binnencamera met goede beeldkwaliteit en geen verplicht abonnement. Ideaal als babycamera of voor toezicht in de kinderkamer.",
      image: "/images/products/eufy-indoor-cam.png",
      href: "/producten/eufy-indoor-cam",
      badges: ["Beste keuze", "Camera", "Geen abonnement"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DEufy%2BIndoor%2BCam",
    },
    {
      title: "Beste nachtverlichting zonder hub: Tapo L510E",
      description:
        "Slimme lamp om eenvoudig zachte nachtverlichting te creëren. Combineer met een sensor voor automatisch licht wanneer je kind uit bed stapt.",
      image: "/images/products/tapo-l510e.png",
      href: "/producten/tapo-l510e",
      badges: ["Goedkoop", "Geen hub", "Nachtverlichting"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DTapo%2BL510E",
      coolblueUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13813&p=https%3A%2F%2Fwww.coolblue.nl%2Fzoeken%3Fquery%3DTapo%2BL510E",
    },
    {
      title: "Beste bewegingssensor (Zigbee): Aqara Motion Sensor",
      description:
        "Stabiele sensor voor meldingen en automatiseringen, zoals licht aan bij beweging in de nacht of notificaties wanneer je kind uit bed komt.",
      image: "/images/products/aqara-motion-sensor.png",
      href: "/producten/aqara-motion-sensor",
      badges: ["Zigbee", "Stabiel", "Automatisering"],
    },
    {
      title: "Beste deursensor (privacy): Eve Door & Window",
      description:
        "Handig voor meldingen bij deuren of traphekjes. Ideaal voor extra veiligheid en inzicht zonder in te leveren op privacy.",
      image: "/images/products/eve-door-window.png",
      href: "/producten/eve-door-window",
      badges: ["Privacy", "Sensor", "Veiligheid"],
    },
    {
      title: "Beste smart hub voor routines: Homey Pro (2026)",
      description:
        "Maak slimme routines zoals nachtmodus, automatische verlichting en meldingen op vaste tijden. Ideaal om meerdere apparaten samen te laten werken.",
      image: "/images/products/homey-pro-2026.png",
      href: "/producten/homey-pro-2026",
      badges: ["Automatisering", "All-in-one", "Smart home"],
    },
  ],

  faq: [
    {
      question: "Welke slimme producten zijn handig voor kinderen?",
      answer:
        "De meest gebruikte producten zijn slimme camera’s, verlichting en sensoren. Hiermee kun je toezicht houden, automatische verlichting instellen en meldingen krijgen.",
    },
    {
      question: "Hoe maak je automatische nachtverlichting voor kinderen?",
      answer:
        "Met een slimme lamp en een bewegingssensor kun je instellen dat het licht automatisch zacht aangaat wanneer er beweging wordt gedetecteerd in de nacht.",
    },
    {
      question: "Is een smart home veilig voor kinderen?",
      answer:
        "Ja, mits goed ingesteld. Slimme sensoren en meldingen kunnen juist extra veiligheid bieden, bijvoorbeeld bij open deuren of beweging in de nacht.",
    },
    {
      question: "Heb je een hub nodig voor smart home automatiseringen?",
      answer:
        "Niet altijd. Voor eenvoudige toepassingen kun je zonder hub starten. Voor uitgebreidere automatiseringen en meerdere apparaten is een smart home hub vaak de beste keuze.",
    },
  ],
},

// ✅ NIEUW: Beste slimme thermostaat
{
  slug: "beste-slimme-thermostaat",
  title: "Beste slimme thermostaat (2026)",
  description:
    "Vergelijk de beste slimme thermostaten van 2026. Tado, Netatmo en Google Nest vergeleken op energiebesparing, compatibiliteit en gebruiksgemak.",
  image: "/images/aanraders/beste-slimme-thermostaat.png",
  intro:
    "Een slimme thermostaat is een van de slimste investeringen voor je huis. Je bespaart energie, hebt altijd controle via je telefoon en je huis is warm als je thuiskomt — maar nooit onnodig. In deze koopgids vind je de beste opties voor de meeste Nederlandse huishoudens.",
  available: true,
  datePublished: "2026-01-18",

  dateModified: "2026-12-08",

  relatedBlogs: [
    "smart-home-energiebesparing",
    "home-assistant-vs-homey",
  ],

  relatedGuides: [
    "beste-slimme-stekkers",
    "beste-smart-home-hub",
    "beste-slimme-sensoren",
  ],

  whoIsThisFor: [
    "Voor wie wil besparen op de energierekening",
    "Voor wie onderweg de verwarming wil regelen",
    "Voor wie een slimme thermostaat zoekt zonder ingewikkelde installatie",
    "Voor wie zijn thermostaat wil koppelen aan Homey of Home Assistant",
  ],

  buyingAdviceIntro:
    "Wil je per kamer apart kunnen regelen in een groter huis met meerdere zones? Dan is ook Honeywell Evohome het overwegen waard — duurder en complexer om te installeren dan Tado of Netatmo, maar wel de meest complete kamerregeling.",

  whatToLookFor: [
    "Compatibiliteit met je cv-ketel (OpenTherm of aan/uit)",
    "Geofencing: automatisch verlagen als je weggaat",
    "Integratie met jouw smart home platform",
    "Wel of geen verplicht abonnement",
    "Kamerregeling als je per ruimte wilt regelen",
  ],


  comparisonTable: {
    headers: ["Model", "Protocol", "Prijs", "Multi-zone", "Matter"],
    rows: [
    ["Tado slimme thermostaat", "Wi-Fi", "~€120", "Ja (uitbreidbaar)", "✗"],
    ["Bosch Kamerthermostaat 2", "Matter", "~€150", "Ja", "✓"],
    ["Netatmo thermostaat", "Wi-Fi", "~€130", "Beperkt", "✗"],
    ["Homematic IP thermostaat", "Eigen RF", "~€100", "Ja", "✗"],
    ],
  },
  picks: [
    {
      title: "Beste keuze voor de meeste mensen: Tado Slimme Thermostaat V3+",
      description:
        "De meest complete slimme thermostaat voor Nederlandse huishoudens. Geofencing werkt uitstekend en de besparing op je energierekening is merkbaar. Breed compatibel met Homey, Alexa, Google en HomeKit.",
      image: "/images/products/tado-smart-thermostat-v3.png",
      href: "/producten/tado-smart-thermostat-v3",
      badges: ["Beste keuze", "Geofencing", "Brede compatibiliteit"],
      pros: ["Geofencing op telefooonlocatie", "Breed compatibel met alle platforms"],
      cons: ["AI Assist kost €29,99/jaar extra"],
    },
    {
      title: "Beste keuze zonder abonnement: Netatmo Slimme Thermostaat",
      description:
        "Strakke thermostaat van Netatmo die prima werkt zonder verplicht abonnement. Ideaal als je Apple HomeKit gebruikt of geen maandelijkse kosten wilt.",
      image: "/images/products/netatmo-slimme-thermostaat.png",
      href: "/producten/netatmo-slimme-thermostaat",
      badges: ["Geen abonnement", "Apple HomeKit", "Strak design"],
      pros: ["Geen abonnementskosten", "Apple HomeKit ondersteuning"],
      cons: ["Minder geavanceerde automatisering dan Tado"],
    },
    {
      title: "Beste keuze voor Google Home gebruikers: Google Nest Thermostaat",
      description:
        "Leert jouw verwarmingsschema en past zich automatisch aan. Naadloze integratie met Google Home. Ideaal als je al diep in het Google-ecosysteem zit.",
      image: "/images/products/google-nest-thermostaat.png",
      href: "/producten/google-nest-thermostaat",
      badges: ["Google Home", "Leergedrag", "Premium"],
      pros: ["Leert je schema automatisch", "Naadloze Google Home integratie"],
      cons: ["Enkel zinvol binnen Google-ecosysteem"],
    },
  ],

  faq: [
    {
      question: "Wat is de beste slimme thermostaat voor Nederland?",
      answer:
        "Tado is voor de meeste Nederlandse huishoudens de beste keuze. De geofencing werkt betrouwbaar en hij is breed compatibel. Wil je geen abonnement? Kies dan Netatmo.",
    },
    {
      question: "Werkt een slimme thermostaat met mijn cv-ketel?",
      answer:
        "De meeste slimme thermostaten werken met gangbare cv-ketels via OpenTherm of een aan/uit-verbinding. Controleer altijd de compatibiliteitslijst van de fabrikant voor jouw keteltype.",
    },
    {
      question: "Hoeveel bespaar je met een slimme thermostaat?",
      answer:
        "Gemiddeld 15–25% op stookkosten. Functies zoals geofencing en aanwezigheidsdetectie zorgen dat je woning alleen verwarmd wordt als dat nodig is.",
    },
    {
      question: "Heb je een hub nodig voor een slimme thermostaat?",
      answer:
        "Niet per se. Tado en Netatmo werken zelfstandig via wifi. Wil je ze koppelen aan Homey of Home Assistant, dan is een hub handig maar niet verplicht.",
    },
  ],
},

// ✅ NIEUW: Beste slimme bewegingssensor
{
  slug: "beste-slimme-bewegingssensor",
  title: "Beste slimme bewegingssensor (2026)",
  description:
    "Op zoek naar de beste slimme bewegingssensor? Vergelijk Aqara, Eve en Tapo op nauwkeurigheid, batterijduur en smart home compatibiliteit.",
  image: "/images/aanraders/beste-slimme-bewegingssensor.png",
  intro:
    "Een slimme bewegingssensor is de motor achter vrijwel elke smart home automatisering. Licht dat aanspringt als je een kamer binnenloopt, meldingen als er iemand voor de deur staat, of de verwarming die omlaag gaat als niemand thuis is — het begint bij een goede sensor.",
  available: true,
  datePublished: "2026-01-25",

  dateModified: "2026-01-25",

  relatedBlogs: [
    "wat-zijn-slimme-sensoren",
    "wat-is-zigbee",
    "home-assistant-vs-homey",
  ],

  relatedGuides: [
    "beste-slimme-sensoren",
    "beste-slimme-verlichting",
    "beste-smart-home-hub",
  ],

  whoIsThisFor: [
    "Voor wie licht automatisch wil laten aan- en uitschakelen",
    "Voor wie meldingen wil als er beweging is thuis",
    "Voor wie aanwezigheid per kamer wil detecteren",
    "Voor wie zijn automatiseringen betrouwbaarder wil maken",
  ],

  whatToLookFor: [
    "Detectiebereik en -hoek",
    "Batterijduur",
    "Protocol: Zigbee, Matter of wifi",
    "Reactiesnelheid (latency)",
    "Compatibiliteit met je hub of platform",
  ],


  comparisonTable: {
    headers: ["Model", "Protocol", "Prijs", "Detectie", "Hub nodig"],
    rows: [
    ["Aqara Motion Sensor P1", "Zigbee", "~€20", "Beweging + licht", "Ja"],
    ["Philips Hue Motion", "Zigbee", "~€40", "Beweging + licht", "Hue Bridge"],
    ["Eve Motion", "Matter (Thread)", "~€50", "Beweging + licht", "Matter hub"],
    ["Aqara FP1E", "Zigbee", "~€50", "Aanwezigheid (radar)", "Ja"],
    ["Sonoff SNZB-03P", "Zigbee", "~€12", "Beweging", "Ja"],
    ],
  },
  picks: [
    {
      title: "Beste bewegingssensor voor de meeste mensen: Aqara Motion Sensor P1",
      description:
        "Betrouwbare Zigbee-bewegingssensor met lange batterijduur en snelle detectie. Werkt met Homey, Home Assistant, Apple HomeKit en Google Home.",
      image: "/images/products/aqara-motion-sensor.png",
      href: "/producten/aqara-motion-sensor",
      badges: ["Beste keuze", "Zigbee", "Lange batterij"],
      pros: ["Tot 2 jaar batterijduur", "Snelle detectie (0,5 seconde)"],
      cons: ["Zigbee hub vereist"],
    },
    {
      title: "Beste keuze voor Matter: Eve Motion",
      description:
        "Thread/Matter bewegingssensor van Eve met directe Apple HomeKit ondersteuning en privacyvriendelijk design. Geen cloud vereist.",
      image: "/images/products/eve-motion-matter-bewegingssensor.png",
      href: "/producten/eve-motion-matter-bewegingssensor",
      badges: ["Matter", "Thread", "HomeKit"],
      pros: ["Matter — geen hub nodig", "Volledig lokale werking, geen cloud"],
      cons: ["Duurder dan Zigbee sensoren"],
    },
    {
      title: "Beste keuze voor aanwezigheidsdetectie: Aqara FP2",
      description:
        "Geavanceerde radarsensor die detecteert of iemand aanwezig is — ook als diegene stilzit. Ideaal voor betrouwbare automatiseringen.",
      image: "/images/products/aqara-fp2-aanwezigheidssensor.png",
      href: "/producten/aqara-fp2-aanwezigheidssensor",
      badges: ["Aanwezigheidsdetectie", "Radar", "Geavanceerd"],
      pros: ["Detecteert ook stilzittende personen", "Meerdere zones instelbaar"],
      cons: ["Hogere prijs, vereist wifi en Aqara hub"],
    },
    {
      title: "Beste budget bewegingssensor: Tapo T100",
      description:
        "Betaalbare wifi-bewegingssensor zonder hub. Werkt met de Tapo-app, Alexa en Google Home. Ideaal om snel te starten.",
      image: "/images/products/tapo-t100.png",
      href: "/producten/tapo-t100",
      badges: ["Budget", "Geen hub", "Wi-Fi"],
    },
  ],

  faq: [
    {
      question: "Wat is de beste slimme bewegingssensor?",
      answer:
        "De Aqara Motion Sensor P1 is voor de meeste mensen de beste keuze: snel, betrouwbaar en goede batterijduur. Wil je Matter? Dan is de Eve Motion een uitstekende optie.",
    },
    {
      question: "Wat is het verschil tussen een bewegingssensor en aanwezigheidssensor?",
      answer:
        "Een bewegingssensor detecteert alleen beweging. Een aanwezigheidssensor zoals de Aqara FP2 detecteert ook of iemand stilzit, via radar. Handig voor slimme verlichting die niet uitgaat terwijl je op de bank zit.",
    },
    {
      question: "Heb je een hub nodig voor een bewegingssensor?",
      answer:
        "Dat hangt af van het protocol. Zigbee-sensoren hebben een hub nodig (Homey, Home Assistant). Wi-Fi sensoren zoals de Tapo T100 werken zonder hub. Matter-sensoren werken met een Matter controller.",
    },
  ],
},

// ✅ NIEUW: Beste mesh wifi
{
  slug: "beste-mesh-wifi-systeem",
  title: "Beste mesh wifi systeem (2026)",
  description:
    "Een mesh wifi systeem zorgt voor stabiel internet in elk hoekje van je huis — essentieel voor een betrouwbaar smart home. Vergelijk TP-Link Deco, Eero en Google Nest Wifi.",
  image: "/images/aanraders/beste-mesh-wifi-systeem.png",
  intro:
    "Een sterk wifi-netwerk is de basis van elk smart home. Met een mesh-systeem verdeel je het signaal via meerdere punten door je huis en heb je overal een stabiele verbinding — geen dode hoeken meer. In deze koopgids vind je de beste opties voor elk budget.",
  available: true,
  datePublished: "2026-02-05",

  dateModified: "2026-02-05",

  relatedBlogs: [
    "wat-is-zigbee",
    "wat-is-matter",
    "google-home-vs-alexa",
  ],

  relatedGuides: [
    "beste-smart-home-hub",
    "beste-slimme-verlichting",
    "beste-slimme-stekkers",
  ],

  whoIsThisFor: [
    "Voor wie last heeft van dode wifi-hoeken in huis",
    "Voor wie veel smart home apparaten gebruikt",
    "Voor wie een stabiel netwerk wil voor camera's, hubs en slimme lampen",
    "Voor wie een router vervangt voor iets gebruiksvriendelijkers",
  ],

  whatToLookFor: [
    "Wifi 6 of 6E voor snellere verbindingen",
    "Dekking per punt (m²)",
    "Aantal punten in de set",
    "Smart home integratie (Matter, Thread, Alexa, Google)",
    "Gebruiksgemak van de app",
  ],


  comparisonTable: {
    headers: ["Model", "Wifi-standaard", "Prijs (kit)", "Nodes", "Matter/Thread"],
    rows: [
    ["TP-Link Deco BE25 (1-pack)", "Wi-Fi 7", "~€130", "1", "✓"],
    ["TP-Link Deco BE25 (2-pack)", "Wi-Fi 7", "~€200", "2", "✓"],
    ["TP-Link Deco BE65 (2-pack)", "Wi-Fi 7 (premium)", "~€380", "2", "✓"],
    ["TP-Link Deco X10 (3-pack)", "Wi-Fi 6", "~€130", "3", "Deels"],
    ["Eero Pro 6E", "Wi-Fi 6E", "~€250", "1", "✓"],
    ["Google Nest Wifi Pro", "Wi-Fi 6E", "~€200", "1", "✓ (Thread)"],
    ],
  },
  picks: [
    {
      title: "Beste mesh wifi voor de meeste mensen: TP-Link Deco XE75",
      description:
        "Krachtig WiFi 6E mesh-systeem met uitstekende dekking en eenvoudige installatie. Uitbreidbaar en betrouwbaar voor grote woningen met veel apparaten.",
      image: "/images/products/tp-link-deco-xe75.png",
      href: "/producten/tp-link-deco-xe75",
      badges: ["Beste keuze", "WiFi 6E", "Uitbreidbaar"],
    },
    {
      title: "Beste keuze voor Google Home: Google Nest Wifi Pro",
      description:
        "Googles krachtigste mesh-router met Matter-hub ingebouwd. Ideaal als je Google Home gebruikt en één apparaat wil dat wifi én Matter combineert.",
      image: "/images/products/google-nest-wifi-pro.png",
      href: "/producten/google-nest-wifi-pro",
      badges: ["Google Home", "Matter ingebouwd", "WiFi 6E"],
    },
    {
      title: "Beste keuze voor Alexa gebruikers: Amazon Eero Pro 6E",
      description:
        "Gebruiksvriendelijk mesh-systeem met Alexa-integratie. Snelle installatie via de app en goed te combineren met andere Amazon producten.",
      image: "/images/products/eero-pro-6e.png",
      href: "/producten/eero-pro-6e",
      badges: ["Alexa", "Eenvoudig", "WiFi 6E"],
    },
    {
      title: "Beste wifi 7 beginpunt voor een appartement: TP-Link Deco BE25",
      description:
        "Één wifi 7 station voor kleinere woningen of als uitbreidbaar startpunt voor een groter mesh-netwerk. Goede keuze als je toekomstbestendig wil beginnen.",
      image: "/images/products/tp-link-deco-be25.png",
      href: "/producten/tp-link-deco-be25",
      badges: ["WiFi 7", "Uitbreidbaar", "Appartement"],
    },
    {
      title: "Beste wifi 7 mesh voor één verdieping: TP-Link Deco BE25 2-pack",
      description:
        "Twee wifi 7 stations voor volledige dekking op één verdieping. Goede prijs-kwaliteitsverhouding als je nu al wil upgraden naar wifi 7.",
      image: "/images/products/tp-link-deco-be25-2-pack.png",
      href: "/producten/tp-link-deco-be25-2-pack",
      badges: ["WiFi 7", "2-pack", "Prijs-kwaliteit"],
    },
    {
      title: "Beste premium wifi 7 mesh: TP-Link Deco BE65 2-pack",
      description:
        "Krachtig triband wifi 7 mesh met 6 GHz band voor maximale snelheid op meerdere verdiepingen. Ideaal voor grotere woningen met veel verbonden apparaten.",
      image: "/images/products/tp-link-deco-be65-2-pack.png",
      href: "/producten/tp-link-deco-be65-2-pack",
      badges: ["WiFi 7", "Triband", "Premium"],
    },
    {
      title: "Beste budget wifi 6 mesh voor grotere woningen: TP-Link Deco X10 3-pack",
      description:
        "Drie wifi 6 stations voor stabiel internet in een volledige woning. Betaalbare keuze als je dekkingsproblemen wil oplossen zonder premium wifi 7 prijs.",
      image: "/images/products/tp-link-deco-x10-3-pack.png",
      href: "/producten/tp-link-deco-x10-3-pack",
      badges: ["WiFi 6", "3-pack", "Budget"],
    },
  ],

  faq: [
    {
      question: "Wat is een mesh wifi systeem?",
      answer:
        "Een mesh-systeem gebruikt meerdere wifi-punten die samenwerken als één netwerk. Apparaten schakelen automatisch over naar het dichtste punt, waardoor je overal een stabiele verbinding hebt.",
    },
    {
      question: "Heb ik een mesh systeem nodig voor smart home?",
      answer:
        "Niet verplicht, maar sterk aangeraden als je veel slimme apparaten hebt of een grotere woning. Een stabiel netwerk voorkomt uitvallers bij camera's, sensoren en lampen.",
    },
    {
      question: "Wat is het verschil tussen WiFi 6 en WiFi 6E?",
      answer:
        "WiFi 6E voegt de 6 GHz-band toe aan WiFi 6. Dat betekent minder congestie en hogere snelheden op korte afstand. Voor smart home is WiFi 6 doorgaans al meer dan genoeg.",
    },
    {
      question: "Werkt een mesh systeem als router?",
      answer:
        "Ja. Je sluit het primaire punt aan op je modem van de provider en de overige punten verbinden draadloos of via een kabel als satellites.",
    },
  ],
},

// ✅ NIEUW: Beste slimme slot
{
  slug: "beste-slimme-slot",
  title: "Beste slimme deurslot (2026)",
  description:
    "Vergelijk de beste slimme deursloten. Nuki, Yale Linus en Danalock vergeleken op gebruiksgemak, compatibiliteit en veiligheid.",
  image: "/images/aanraders/beste-slimme-slot.png",
  intro:
    "Met een slim deurslot sluit en open je je deur zonder sleutel — via je telefoon, vingerafdruk of automatisch als je thuis aankomt. De meeste modellen monteren op je bestaand slot, zodat je geen duur cilinderslot hoeft te vervangen.",
  available: true,
  datePublished: "2026-02-15",

  dateModified: "2026-02-15",

  relatedBlogs: [
    "wat-zijn-slimme-sensoren",
    "home-assistant-vs-homey",
    "google-home-vs-alexa",
  ],

  relatedGuides: [
    "beste-slimme-verlichting",
    "beste-slimme-sensoren",
    "beste-smart-home-hub",
  ],

  whoIsThisFor: [
    "Voor wie niet meer met een sleutel wil hoeven",
    "Voor wie tijdelijke toegang wil geven aan gasten of bezorgers",
    "Voor wie de deur automatisch wil vergrendelen bij vertrek",
    "Voor wie het slimme slot wil koppelen aan Homey of Home Assistant",
  ],

  whatToLookFor: [
    "Monteert op bestaand slot (geen cilindervervanging)",
    "Batterijduur",
    "Protocol: wifi, Bluetooth, Z-Wave of Zigbee",
    "Compatibiliteit met jouw smart home platform",
    "Auto-lock functie",
  ],


  comparisonTable: {
    headers: ["Model", "Protocol", "Prijs", "Auto-lock", "Matter"],
    rows: [
    ["Nuki Smart Lock Pro 4", "Matter + BT", "~€230", "✓", "✓"],
    ["Yale Linus Smart Lock", "Zigbee", "~€180", "✓", "✗"],
    ["Danalock V3", "Zigbee/Z-Wave", "~€130", "✓", "✗"],
    ["Aqara Smart Lock U100", "Zigbee", "~€150", "✓", "✗"],
    ],
  },
  picks: [
    {
      title: "Beste slimme slot voor de meeste mensen: Nuki Smart Lock 4 Pro",
      description:
        "Het populairste slimme slot in Nederland. Monteert in minuten op je bestaand cilinderslot. Werkt via wifi én bluetooth en is compatibel met Homey, HomeKit, Alexa en Google.",
      image: "/images/products/nuki-smart-lock-4-pro.png",
      href: "/producten/nuki-smart-lock-4-pro",
      badges: ["Beste keuze", "Populairste model", "WiFi + Bluetooth"],
      pros: ["Monteert op bestaand slot, geen vervangen", "±6 maanden batterijduur"],
      cons: ["Hogere aanschafprijs (±€180)"],
    },
    {
      title: "Beste compact slim slot: Yale Linus Smart Lock",
      description:
        "Compact en strak slim slot van vertrouwd merk. Werkt met de Yale Access app en integreert met Alexa en Google Home. Ideaal voor wie een strak design wil.",
      image: "/images/products/yale-linus-smart-lock.png",
      href: "/producten/yale-linus-smart-lock",
      badges: ["Compact", "Yale betrouwbaarheid", "Alexa & Google"],
      pros: ["Compact en strak design", "Vertrouwd merk met goede reputatie"],
      cons: ["Minder integraties dan Nuki"],
    },
    {
      title: "Beste slim slot voor geavanceerde setups: Danalock V3",
      description:
        "Slim slot met Bluetooth, Z-Wave en Zigbee. Ideaal voor wie werkt met Home Assistant of een geavanceerde Homey-setup en maximale integratiemogelijkheden wil.",
      image: "/images/products/danalock-v3.png",
      href: "/producten/danalock-v3",
      badges: ["Z-Wave", "Zigbee", "Home Assistant"],
      pros: ["Zigbee + Z-Wave voor maximale integratie", "Uitstekend voor Home Assistant"],
      cons: ["Complexere installatie dan Nuki"],
    },
  ],

  faq: [
    {
      question: "Wat is het beste slimme deurslot?",
      answer:
        "Nuki Smart Lock 4 Pro is voor de meeste mensen de beste keuze. Het monteert op vrijwel elk bestaand slot, heeft een lange batterijduur en is breed compatibel met populaire smart home platforms.",
    },
    {
      question: "Moet ik mijn cilinder vervangen voor een slim slot?",
      answer:
        "Nee. De meeste slimme sloten zoals Nuki en Yale Linus monteren aan de binnenkant op je bestaande slot. Je hebt van buitenaf nog gewoon een sleutel nodig.",
    },
    {
      question: "Is een slim deurslot veilig?",
      answer:
        "Ja, mits je een betrouwbaar merk kiest. Nuki, Yale en Danalock gebruiken encryptie voor alle communicatie. Zorg ook voor een sterk wachtwoord in de app.",
    },
    {
      question: "Werkt een slim slot als de stroom uitvalt?",
      answer:
        "Slimme sloten werken op batterijen en zijn daardoor niet afhankelijk van stroom. Bij een lege batterij kun je altijd nog met een fysieke sleutel naar binnen.",
    },
  ],
},

// ✅ NIEUW: Beste energie monitor
{
  slug: "beste-energie-monitor",
  title: "Beste slimme energiemeter (2026)",
  description:
    "Zie realtime je energieverbruik en bespaar op je rekening. Vergelijk de beste P1-meters en energiemonitoren voor thuis. Werkt met Home Assistant en Homey.",
  image: "/images/aanraders/beste-energie-monitor.png",
  intro:
    "Wil je weten hoeveel energie je verbruikt — en waar je kunt besparen? Met een slimme energiemeter zie je in realtime je verbruik en teruglevering van zonnepanelen. Onmisbaar als je je energierekening omlaag wilt brengen.",
  available: true,
  datePublished: "2026-02-22",

  dateModified: "2026-02-22",

  relatedBlogs: [
    "smart-home-energiebesparing",
    "beste-slimme-thermostaat",
    "home-assistant-vs-homey",
  ],

  relatedGuides: [
    "beste-slimme-stekkers",
    "beste-slimme-thermostaat",
    "beste-smart-home-hub",
  ],

  whoIsThisFor: [
    "Voor wie realtime inzicht wil in zijn energieverbruik",
    "Voor wie zonnepanelen heeft en wil zien hoeveel teruglevering er is",
    "Voor wie wil weten welke apparaten het meeste stroom verbruiken",
    "Voor wie smart home wil gebruiken voor energiebesparing",
  ],

  whatToLookFor: [
    "Compatibiliteit met je slimme meter (P1-poort)",
    "Realtime of per uur data",
    "Integratie met Home Assistant, Homey of eigen app",
    "Zonnepanelen-ondersteuning",
    "1-fase of 3-fase meting",
  ],


  comparisonTable: {
    headers: ["Model", "Type", "Prijs", "Realtime", "P1-poort"],
    rows: [
    ["HOMEWIZARD Energy P1", "P1 meter", "~€25", "✓", "✓"],
    ["SMAPPEE Infinity", "Kabelkast + sub", "~€300", "✓", "✗"],
    ["Tapo P110", "Stekker met meting", "~€15", "✓", "✗"],
    ["Shelly 3EM", "Kabelkast monitor", "~€80", "✓", "✗"],
    ],
  },
  picks: [
    {
      title: "Beste keuze voor de meeste mensen: HomeWizard Energy P1 Meter",
      description:
        "Eenvoudig te installeren P1-meter die je slimme meter uitleest. Realtime inzicht in verbruik en teruglevering via de gratis HomeWizard Energy app. Werkt met Home Assistant en Homey.",
      image: "/images/products/homewizard-energy-p1-meter.png",
      bolUrl: "https://partner.bol.com/click/click?p=61&t=url&s=1515439&f=TXL&url=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fp%2Fwi-fi-energie-monitor-p1-meter-inzicht-in-je-stroomverbruik-via-app%2F9300000005832994%2F",
      badges: ["Beste keuze", "Eenvoudig", "P1-meter"],
      pros: ["Gratis app zonder abonnement", "Werkt met Home Assistant en Homey"],
      cons: ["Alleen P1-poort, geen kabelkastmeting"],
    },
    {
      title: "Beste compact model: HomeWizard Wi-Fi P1 Dongle",
      description:
        "Kleine wifi-dongle die direct in de P1-poort van je slimme meter past. Goedkoop, snel ingesteld en ideaal als je alleen realtime data wilt.",
      image: "/images/products/homewizard-wifi-p1-dongle.png",
      bolUrl: "https://partner.bol.com/click/click?p=61&t=url&s=1515439&f=TXL&url=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fp%2Fwi-fi-energie-monitor-p1-meter-inzicht-in-je-stroomverbruik-via-app%2F9300000005832994%2F",
      badges: ["Compact", "Budget", "Snel installeren"],
      pros: ["Kleinste formaat, steekt direct in de meter", "Zeer lage prijs"],
      cons: ["Minder uitgebreide app dan grotere modellen"],
    },
    {
      title: "Beste keuze voor zonnepanelen en 3-fase: Shelly Pro 3EM",
      description:
        "Professionele 3-fase energiemeter voor montage in de meterkast. Ideaal als je zonnepanelen hebt of een 3-fase aansluiting en alles wilt koppelen aan Home Assistant of Homey.",
      image: "/images/products/shelly-pro-3em.png",
      href: "/producten/shelly-pro-3em",
      badges: ["3-fase", "Zonnepanelen", "Home Assistant"],
      pros: ["3-fase meting", "Uitstekend voor zonnepanelen monitoring"],
      cons: ["Montage in meterkast vereist"],
    },
  ],

  faq: [
    {
      question: "Wat is een P1-meter?",
      answer:
        "Een P1-meter sluit je aan op de P1-poort van je slimme meter. Daarmee lees je realtime je energieverbruik en teruglevering uit. Je hebt geen monteur nodig — zelf insteken en klaar.",
    },
    {
      question: "Werkt een energiemeter met zonnepanelen?",
      answer:
        "Ja. Een P1-meter toont zowel verbruik als teruglevering. Sommige modellen, zoals de Shelly Pro 3EM, bieden extra functies voor zonnepaneel-automatiseringen.",
    },
    {
      question: "Werkt de HomeWizard P1 meter met Home Assistant?",
      answer:
        "Ja. De HomeWizard P1 Meter heeft een officiële Home Assistant integratie. Je kunt realtime data zien en gebruiken in automatiseringen.",
    },
    {
      question: "Hoeveel kost een slimme energiemeter?",
      answer:
        "Een eenvoudige P1-meter kost tussen de €20 en €40. Professionele modellen zoals de Shelly Pro 3EM kosten meer maar bieden ook 3-fase meting en uitgebreidere integraties.",
    },
  ],
},

// ─── Nieuwe koopgidsen ───────────────────────────────────────────────────────

{
  slug: "beste-slimme-radiatorkraan",
  title: "Beste slimme radiatorkraan (2026)",
  description:
    "Vergelijk de beste slimme radiatorkranen: Tado, Aqara E1 en Tapo KE100. Bespaar tot 25% op je stookkosten en regel elke kamer apart.",
  image: "/images/categories/slimme-radiatorkraan.jpg",
  intro:
    "Een slimme radiatorkraan geeft je per kamer controle over de temperatuur. Je stookt alleen waar nodig, wanneer nodig — en dat scheelt flink op de energierekening. In deze koopgids vergelijken we de beste modellen voor 2026.",
  available: true,
  datePublished: "2026-03-05",

  dateModified: "2026-03-05",

  whoIsThisFor: [
    "Voor wie elke kamer apart wil kunnen verwarmen",
    "Voor wie wil besparen op de energierekening",
    "Voor wie al een slimme thermostaat heeft en verder wil automatiseren",
    "Voor wie geen verbouwing wil maar wel wil verduurzamen",
  ],

  buyingAdviceIntro:
    "De keuze voor een slimme radiatorkraan hangt af van je bestaande smart home systeem. Heb je al Tado? Kies dan Tado radiatorkranen. Werk je met Zigbee via Homey of Home Assistant? Dan is Aqara E1 de slimmere keuze.",

  whatToLookFor: [
    "Compatibiliteit met je bestaande systeem (Tado, Aqara, Tapo)",
    "Wel of geen abonnement nodig",
    "Protocollen: wifi, Zigbee of eigen protocol",
    "Batterijduur",
    "Aansluitingen: controleer je radiatormerk",
  ],

  relatedBlogs: [
    "slimme-radiatorkraan",
    "smart-home-energiebesparing",
    "wat-is-zigbee",
  ],

  relatedGuides: [
    "beste-slimme-thermostaat",
    "beste-energie-monitor",
    "beste-smart-home-hub",
  ],


  comparisonTable: {
    headers: ["Model", "Protocol", "Prijs", "App", "Matter"],
    rows: [
    ["Tado radiatorknop", "Wi-Fi", "~€80", "Tado", "✗"],
    ["Bosch Radiatorknop 2", "Matter", "~€80", "Bosch SHC", "✓"],
    ["Eve Thermo", "Matter (Thread)", "~€80", "Eve", "✓"],
    ["Netatmo radiatorknop", "Wi-Fi", "~€70", "Netatmo", "✗"],
    ],
  },
  picks: [
    {
      title: "Beste keuze voor de meeste mensen: Tado Slimme Radiatorkraan V3+",
      description:
        "De Tado radiatorkraan is de makkelijkste keuze voor wie wil beginnen met slimme verwarming. Eenvoudige installatie, geofencing en een uitstekende app. Optioneel abonnement voor geavanceerde functies.",
      image: "/images/products/tado-radiatorkraan-v3-plus.png",
      href: "/producten/tado-radiatorkraan-v3-plus",
      badges: ["Beste keuze", "Eenvoudig", "Geofencing"],
    },
    {
      title: "Beste keuze voor Zigbee-gebruikers: Aqara E1 Radiatorkraan",
      description:
        "De Aqara E1 is een betrouwbare Zigbee-radiatorkraan zonder abonnement. Werkt met Homey, Home Assistant en Apple HomeKit. Goedkoper dan Tado en geen terugkerende kosten.",
      image: "/images/products/aqara-e1-radiatorkraan.png",
      bolUrl: "https://partner.bol.com/click/click?p=61&t=url&s=1515439&f=TXL&url=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fp%2Faqara-radiator-thermostat-e1-zigbee-3-0-slimme-thermostaatkraan%2F9300000123398174%2F",
      badges: ["Zigbee", "Geen abonnement", "HomeKit"],
    },
    {
      title: "Beste budgetkeuze: Tapo KE100",
      description:
        "De goedkoopste optie met een app. Werkt via de Tapo H200 hub. Prima voor wie laagdrempelig wil beginnen zonder grote investering.",
      image: "/images/products/tapo-h200-smart-hub.png",
      bolUrl: "https://partner.bol.com/click/click?p=61&t=url&s=1515439&f=TXL&url=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fp%2Ftp-link-ke100-radiatorthermostaat-smart-elektronisch%2F9300000136657858%2F",
      badges: ["Budget", "Wifi", "Eenvoudig"],
    },
    {
      title: "Beste toekomstbestendige radiatorkraan: Bosch Slimme Radiatorknop 2 Matter",
      description:
        "Slimme radiatorknop met Matter-ondersteuning voor gebruik in een breder smart home systeem zonder vendor lock-in. Werkt het best in combinatie met de Bosch Smart Home Controller.",
      image: "/images/products/bosch-slimme-radiatorknop-2-matter.png",
      href: "/producten/bosch-slimme-radiatorknop-2-matter",
      badges: ["Matter", "Toekomstbestendig", "Bosch"],
    },
    {
      title: "Beste kamertemperatuurmeting per ruimte: Bosch Slimme Kamerthermostaat 2",
      description:
        "Draadloze kamerthermostaat die samenwerkt met Bosch radiatorknopppen voor nauwkeurige temperatuurregeling per ruimte. Inclusief luchtvochtigheidsensor.",
      image: "/images/products/bosch-slimme-kamerthermostaat-2.png",
      href: "/producten/bosch-slimme-kamerthermostaat-2",
      badges: ["Kamerregeling", "Draadloos", "Bosch"],
    },
  ],

  faq: [
    {
      question: "Hoeveel bespaar je met een slimme radiatorkraan?",
      answer:
        "Gemiddeld 10 tot 25% op je stookkosten, afhankelijk van je woningtype en gebruik. De besparing is het grootst als je kamers hebt die je niet de hele dag gebruikt.",
    },
    {
      question: "Heb je een hub nodig voor een slimme radiatorkraan?",
      answer:
        "Dat hangt af van het merk. Tado werkt via een eigen bridge. Aqara E1 heeft een Aqara hub nodig. Tapo KE100 werkt via de Tapo H200 hub.",
    },
    {
      question: "Past een slimme radiatorkraan op elke radiator?",
      answer:
        "Bijna altijd wel. De meeste merken leveren adapters mee voor de gangbare aansluitingen: M30×1,5, RAV, Danfoss RA. Controleer het aansluitmerk van je radiator voor zekerheid.",
    },
    {
      question: "Kan een slimme radiatorkraan samenwerken met een slimme thermostaat?",
      answer:
        "Ja, en dat is juist de krachtigste combinatie. De slimme thermostaat regelt de ketel, de radiatorkranen regelen per kamer. Tado biedt dit als compleet systeem.",
    },
  ],
},

{
  slug: "beste-smart-home-huurwoning",
  title: "Beste smart home producten voor een huurwoning (2026)",
  seoTitle: "Smart home voor een huurwoning",
  description:
    "Smart home in een huurwoning: welke producten kun je plaatsen zonder boren of verbouwen? Ontdek de beste draadloze opties die je bij vertrek gewoon meeneemt.",
  image: "/images/blog/slimme-lampen-zonder-hub.png",
  intro:
    "In een huurwoning heb je beperkte mogelijkheden — geen gaten boren, geen vaste installaties. Maar je kunt nog steeds een slim huis inrichten. We zetten de beste producten op een rij die je gewoon meeneemt als je verhuist.",
  available: true,
  datePublished: "2026-03-15",

  dateModified: "2026-03-15",

  whoIsThisFor: [
    "Voor huurders die een slimmer huis willen zonder te verbouwen",
    "Voor studenten en starters die flexibel willen blijven",
    "Voor wie producten wil die je bij vertrek meeneemt",
    "Voor wie snel en eenvoudig wil beginnen",
  ],

  buyingAdviceIntro:
    "In een huurwoning draait alles om draadloos en niet-permanent. Geen vaste bedrading, geen schroeven in muren. Kies voor wifi- of Zigbee-producten die werken via een stopcontact of batterij.",

  whatToLookFor: [
    "Geen boor- of schroefwerkzaamheden vereist",
    "Werkt op batterij of via stopcontact",
    "Makkelijk te verwijderen en mee te nemen",
    "Geen ingewikkelde installatie",
  ],

  relatedBlogs: [
    "slimme-lampen-zonder-hub",
    "smart-home-energiebesparing",
    "wat-is-zigbee",
  ],

  relatedGuides: [
    "goedkoopste-smart-home-beginners",
    "beste-slimme-verlichting",
    "beste-slimme-stekkers",
  ],


  comparisonTable: {
    headers: ["Product", "Type", "Prijs", "Boren nodig"],
    rows: [
    ["Philips Hue (starter)", "Slimme verlichting", "~€60", "Nee"],
    ["Tapo L530E", "Wifi lamp", "~€15", "Nee"],
    ["Tapo P110", "Slimme stekker", "~€15", "Nee"],
    ["Nuki Smart Lock", "Slim slot (opzet)", "~€230", "Nee"],
    ["Aqara sensoren", "Sensoren (kleefstrip)", "~€15-€25", "Nee"],
    ["Tapo C220", "Camera (bureauvoet)", "~€35", "Nee"],
    ],
  },
  picks: [
    {
      title: "Beste start voor verlichting: Philips Hue Starterkit White Ambiance",
      description:
        "Slimme lampen die je gewoon in het bestaande armatuur schroeft. Geen bedrading, geen verbouwing. Neemt de Hue Bridge mee als je verhuist.",
      image: "/images/products/philips-hue-white-ambiance-starterkit.png",
      href: "/producten/philips-hue-white-ambiance-starterkit",
      badges: ["Geen installatie", "Meenemen bij verhuizing", "Beste keuze verlichting"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DPhilips%2BHue%2BWhite%2BAmbiance%2BStarterkit",
      coolblueUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13813&p=https%3A%2F%2Fwww.coolblue.nl%2Fzoeken%3Fquery%3DPhilips%2BHue%2BWhite%2BAmbiance%2BStarterkit",
    },
    {
      title: "Beste slimme stekker: Tapo P115",
      description:
        "Plug-and-play slimme stekker met energiemeting. Gewoon inpluggen, app instellen en klaar. Perfect voor huurwoningen.",
      image: "/images/products/tapo-p115.png",
      href: "/producten/tapo-p115",
      badges: ["Plug & play", "Geen installatie", "Energiemeting"],
    },
    {
      title: "Beste draadloze sensor: Aqara deur- en raamsensor P2",
      description:
        "Plak hem op een deur of raam met 3M-tape. Geen boren, geen schade. Krijg een melding als een deur opengaat.",
      image: "/images/products/aqara-deur-raamsensor-p2.png",
      href: "/producten/aqara-deur-raamsensor-p2",
      badges: ["Plakken met tape", "Geen boren", "Batterij"],
    },
    {
      title: "Beste slimme thermostaat voor huurders: Tado Slimme Thermostaat",
      description:
        "Vervang alleen de thermostaat op de muur — dat mag in de meeste huurwoningen. Bij vertrek zet je de oude er gewoon weer op.",
      image: "/images/products/tado-smart-thermostat-v3.png",
      href: "/producten/tado-smart-thermostat-v3",
      badges: ["Makkelijk te verwijderen", "Energiebesparing", "Geen verbouwing"],
    },
    {
      title: "Beste accu deurbel zonder boren: Tapo D210",
      description:
        "Slimme deurbel op batterij met chime inbegrepen — geen bedrading nodig. Ideaal voor huurwoningen waar je de buitenmuur niet wil aanpassen.",
      image: "/images/products/tp-link-tapo-d210-slimme-video-deurbel.png",
      href: "/producten/tp-link-tapo-d210-slimme-video-deurbel",
      badges: ["Geen boren", "Accu", "Chime inbegrepen"],
    },
    {
      title: "Beste budget draadloze deurcontactsensor: Sonoff Zigbee Openingssensor",
      description:
        "Betaalbare openingssensor die je plakt op deur of raam met meegeleverde tape. Eenvoudig te verwijderen en mee te nemen bij verhuizing.",
      image: "/images/products/sonoff-zigbee-openingssensor-voor-smart-home-syste.png",
      href: "/producten/sonoff-zigbee-openingssensor-voor-smart-home-syste",
      badges: ["Plakken met tape", "Budget", "Zigbee"],
    },
    {
      title: "Beste wifi upgrade die je meeneemt: TP-Link Deco BE25",
      description:
        "Wifi 7 mesh station dat je gewoon meeneemt als je verhuist. Geeft een sterk netwerk voor smart home apparaten in een appartement of kleine woning.",
      image: "/images/products/tp-link-deco-be25.png",
      href: "/producten/tp-link-deco-be25",
      badges: ["WiFi 7", "Meenemen bij verhuizing", "Uitbreidbaar"],
    },
  ],

  extraContent: (
    <>
      <h2>Wat mag je als huurder wel en niet?</h2>
      <p>
        Als huurder mag je in principe alles plaatsen wat <em>geen permanente
        wijziging</em> aanbrengt aan de woning:
      </p>
      <ul>
        <li>Slimme lampen wisselen mag altijd — je schroeft ze gewoon in</li>
        <li>Slimme stekkers en stekkerdozen mag je overal gebruiken</li>
        <li>Sensoren bevestigen met nano-tape of zelfklevende strips mag</li>
        <li>Thermostaat vervangen mag in de meeste gevallen bij terugplaatsing</li>
      </ul>
      <p>
        Wat je <strong>niet zomaar mag</strong>: gaten boren voor kabels, vaste
        installatiewerk aan elektrische bedrading, externe camera&apos;s
        bevestigen aan de gevel, of de intercominstallatie aanpassen zonder
        toestemming van de verhuurder.
      </p>

      <h2>Waar je op moet letten per productcategorie</h2>
      <p>
        <strong>Slimme thermostaat:</strong> vervangt je bestaande thermostaat
        zonder boren, maar bewaar de originele zodat je die bij vertrek
        terugplaatst. Bekijk de{" "}
        <Link href="/aanraders/beste-slimme-thermostaat">
          koopgids slimme thermostaten
        </Link>
        .
      </p>
      <p>
        <strong>Slimme deurbel:</strong> kies een draadloze accu-deurbel die je
        met dubbelzijdig tape of een klem bevestigt. Bedrade deurbellen vereisen
        elektriciteitswerk en zijn niet geschikt voor huurders.
      </p>
      <p>
        <strong>Buitencamera:</strong> binnencamera&apos;s zijn altijd
        toegestaan, maar buitencamera&apos;s aan de gevel vereisen meestal
        toestemming van de verhuurder. Gebruik eventueel een camera op een
        raamhouder binnenshuis, gericht naar buiten.
      </p>
      <p>
        Meer over bevestigen zonder schade: onze{" "}
        <Link href="/aanraders/beste-slimme-sensoren">
          koopgids slimme sensoren
        </Link>
        .
      </p>

      <h2>Checklist: alles meenemen als je verhuist</h2>
      <p>
        Een groot voordeel van slim starten als huurder: je neemt alles mee. In
        de nieuwe woning hervat je de installatie in minder dan een uur.
      </p>
      <ul>
        <li>Bewaar de originele thermostaat in de doos</li>
        <li>Maak foto&apos;s van hoe sensoren bevestigd waren</li>
        <li>Exporteer of noteer je app-configuratie</li>
        <li>Verwijder nano-tape voorzichtig om schade te voorkomen</li>
      </ul>

      <h2>Voorbeeldsetup onder €150</h2>
      <ul>
        <li>2x Tapo L530E lamp: ~€30</li>
        <li>2x Tapo P115 stekker: ~€26</li>
        <li>2x Aqara bewegingssensor: ~€36</li>
        <li>1x Tapo D205 accu-deurbel: ~€55</li>
        <li>
          <strong>Totaal: ~€147</strong>
        </li>
      </ul>
      <p>
        Wil je nog goedkoper starten? Lees:{" "}
        <Link href="/blog/slim-huis-budget">
          slim huis beginnen onder €100
        </Link>
        .
      </p>
    </>
  ),

  faq: [
    {
      question: "Mag je smart home producten plaatsen in een huurwoning?",
      answer:
        "In principe wel, zolang je geen permanente wijzigingen aanbrengt. Lampen vervangen, stekkers gebruiken en sensoren plakken met tape is bijna altijd toegestaan. Bij twijfel: vraag het aan je verhuurder.",
    },
    {
      question: "Welke smart home producten kun je meenemen bij verhuizing?",
      answer:
        "Vrijwel alles. Slimme lampen, stekkers, sensoren op batterij en kleine hubs zoals de Philips Hue Bridge of Homey Bridge kun je gewoon meenemen. Alleen vaste installaties (zoals inbouwspots) blijven achter.",
    },
    {
      question: "Heb je internet nodig voor smart home in een huurwoning?",
      answer:
        "Voor de meeste producten wel. Wifi-producten werken via je router. Zigbee-producten hebben een hub nodig die via wifi communiceert. Zonder internet zijn sommige functies beperkt.",
    },
    {
      question: "Mag ik een slimme thermostaat plaatsen in een huurwoning?",
      answer:
        "In de meeste gevallen wel, als je de bestaande thermostaat terugplaatst bij vertrek. Tado en Netatmo zijn ontworpen voor eenvoudige zelfinstallatie zonder permanente wijzigingen. Vraag bij twijfel toestemming aan je verhuurder.",
    },
    {
      question: "Heb ik toestemming nodig voor slimme lampen?",
      answer:
        "Nee. Slimme lampen vervangen gewone lampen en laten geen sporen achter. Je kunt ze gewoon meenemen bij vertrek. Geen toestemming nodig.",
    },
  ],
},

{
  slug: "goedkoopste-smart-home-beginners",
  title: "Goedkoop smart home beginnen: starterset onder €50 (2026)",
  seoTitle: "Goedkoop smart home beginnen vanaf €50",
  description:
    "Wil je beginnen met smart home maar heb je een beperkt budget? Ontdek hoe je voor minder dan €50 al een functioneel slim huis hebt.",
  image: "/images/blog/slimme-lampen-zonder-hub.png",
  intro:
    "Smart home hoeft niet duur te zijn. Voor minder dan €50 kun je al beginnen met slimme verlichting, een slimme stekker en basisautomatisering. We laten je zien hoe.",
  available: true,
  datePublished: "2026-04-01",

  dateModified: "2026-04-01",

  whoIsThisFor: [
    "Voor beginners die willen starten met smart home",
    "Voor wie een beperkt budget heeft",
    "Voor studenten en starters",
    "Voor wie wil uitproberen zonder groot risico",
  ],

  buyingAdviceIntro:
    "Begin klein en breidt uit. Koop eerst één product, leer hoe het werkt en voeg daarna meer toe. De meeste budgetproducten van Tapo en IKEA werken goed als startpunt.",

  whatToLookFor: [
    "Lage aanschafprijs",
    "Geen verplichte hub of abonnement",
    "Makkelijke installatie via app",
    "Uitbreidbaar met meer producten later",
  ],

  relatedBlogs: [
    "slimme-lampen-zonder-hub",
    "wat-is-zigbee",
    "smart-home-energiebesparing",
  ],

  relatedGuides: [
    "beste-slimme-verlichting",
    "beste-slimme-stekkers",
    "beste-smart-home-huurwoning",
  ],


  comparisonTable: {
    headers: ["Product", "Type", "Prijs", "Protocol", "Hub nodig"],
    rows: [
    ["Tapo L530E", "Wifi lamp (kleur)", "~€15", "Wi-Fi", "Nee"],
    ["Tapo P110", "Slimme stekker", "~€15", "Wi-Fi", "Nee"],
    ["Tapo C200", "Beveiligingscamera", "~€25", "Wi-Fi", "Nee"],
    ["Sonoff SNZB-03P", "Bewegingssensor", "~€12", "Zigbee", "Ja"],
    ["Tapo T30 Kit", "Sensorstarter kit", "~€40", "Wi-Fi", "Nee"],
    ["Amazon Echo Dot", "Slimme speaker", "~€30", "Wi-Fi/BT", "Nee"],
    ],
  },
  picks: [
    {
      title: "Beste budgetlamp om mee te starten: Tapo L530E",
      description:
        "Kleurrijke wifi-lamp zonder hub, rechtstreeks via de Tapo app in te stellen. Eén lamp, één app, geen extra kosten. Ideaal als eerste stap.",
      image: "/images/products/tapo-l530e.png",
      href: "/producten/tapo-l530e",
      badges: ["Beste keuze", "Geen hub nodig", "Goedkoop"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DTapo%2BL530E",
      coolblueUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13813&p=https%3A%2F%2Fwww.coolblue.nl%2Fzoeken%3Fquery%3DTapo%2BL530E",
    },
    {
      title: "Beste goedkope slimme stekker: Tapo P115",
      description:
        "Slimme stekker met energiemeting voor ~€12. Zet apparaten op afstand aan en uit, maak schema's en zie hoeveel stroom ze verbruiken.",
      image: "/images/products/tapo-p115.png",
      href: "/producten/tapo-p115",
      badges: ["~€12", "Plug & play", "Energiemeting"],
    },
    {
      title: "Beste budget binnencamera: Tapo C200",
      description:
        "Voor ~€25 een volwaardige binnencamera met bewegingsdetectie, 360° draaien en nachtzicht. Geen abonnement nodig bij gebruik van lokale SD-kaart.",
      image: "/images/products/tapo-c200.png",
      href: "/producten/tapo-c200",
      badges: ["~€25", "Geen abonnement", "Lokale opslag"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DTapo%2BC200",
    },
    {
      title: "Beste goedkope Zigbee sensor: Sonoff Zigbee Openingssensor",
      description:
        "Budget deurcontactsensor voor ~€10 die werkt met elke Zigbee hub. Ideaal om voor weinig geld te starten met automatiseringen via Homey of Home Assistant.",
      image: "/images/products/sonoff-zigbee-openingssensor-voor-smart-home-syste.png",
      href: "/producten/sonoff-zigbee-openingssensor-voor-smart-home-syste",
      badges: ["~€10", "Zigbee", "Budget"],
    },
  ],

  faq: [
    {
      question: "Kun je beginnen met smart home voor minder dan €50?",
      answer:
        "Absoluut. Een slimme lamp van Tapo kost ~€10-€15. Een slimme stekker ~€12. Een budgetcamera ~€25. Voor €50 heb je al een functionele basis zonder hub of abonnement.",
    },
    {
      question: "Heb je een hub nodig als beginner?",
      answer:
        "Nee. Wifi-producten van Tapo, Govee en IKEA werken direct via een app zonder extra hub. Pas als je meer controle wilt of Zigbee-producten toevoegt is een hub nuttig.",
    },
    {
      question: "Welk merk is het goedkoopst voor beginners?",
      answer:
        "TP-Link Tapo biedt de beste prijs-kwaliteitverhouding voor beginners. Lampen, stekkers en camera's zijn betaalbaar, de app werkt goed en er is geen abonnement nodig.",
    },
  ],
},

{
  slug: "alle-lsc-smart-connect-producten-action",
  title: "LSC Smart Connect Action: alle producten",
  description:
    "Compleet overzicht LSC Smart Connect producten van Action. Slimme lampen, camera's, stekkers en meer. Directe links naar Action en bol.com.",
  image: "/images/blog/lsc-smart-connect-van-action.png",
  datePublished: "2026-04-15",

  dateModified: "2026-04-15",

  intro:
    "LSC Smart Connect is het goedkoopste smart home merk van Nederland. Via Action en shop.action.com haal je slimme lampen, stekkers, camera's en meer in huis vanaf €6,49. In deze koopgids vind je de beste picks per categorie met directe links.",

  whoIsThisFor: [
    "Beginners die willen starten met smart home voor een lage prijs",
    "Studenten en huurders zonder groot smart home budget",
    "Google Home of Amazon Alexa gebruikers",
    "Wie al regelmatig bij Action shopt en slim wil uitbreiden",
  ],

  buyingAdviceIntro:
    "LSC Smart Connect werkt op het Tuya-platform en vereist alleen wifi (2.4GHz). Geen hub nodig. Apple HomeKit wordt niet ondersteund. Voor complexe automatiseringen heb je Homey of Home Assistant nodig.",

  whatToLookFor: [
    "Zorg dat je router 2.4GHz wifi uitzendt — 5GHz wordt niet ondersteund",
    "Download de LSC Smart Connect app vóór aankoop om kennis te maken",
    "Wil je energiemeting? Kies de slimme stekker max 3680W of de 3-pack",
    "Camera buitenshuis? Kies de weerbestendige buitencamera of een solar variant",
    "Wil je kleurverandering? Let op RGB of RGBIC in de productnaam",
    "Volledige assortiment is alleen online via shop.action.com beschikbaar",
  ],

  relatedBlogs: ["lsc-smart-connect-action-smart-home", "slim-huis-budget"],
  relatedGuides: [
    "beste-slimme-verlichting",
    "beste-slimme-stekkers",
    "beste-slimme-sensoren",
    "goedkoopste-smart-home-beginners",
  ],

  comparisonTable: {
    headers: ["Product", "Categorie", "Prijs", "Kenmerk"],
    rows: [
      ["Slimme ledlamp E27", "Verlichting", "€7,95", "RGB, dimbaar"],
      ["Slimme ledlampen 3-pack", "Verlichting", "€12,95", "3× E27"],
      ["Slimme GU10 spots 3-pack", "Verlichting", "€12,95", "Inbouwspot"],
      ["Slimme ledpanelen 6-pack", "Verlichting", "€17,95", "Wandpanelen RGB"],
      ["Plafonnière Ø29cm 22W", "Verlichting", "€14,95", "1800lm, kleur"],
      ["Ledstrip 3 meter", "LED strips", "€14,95", "RGB"],
      ["XXL ledstrip 10 meter", "LED strips", "€19,95", "RGB, groot"],
      ["Neon ledstrip 6m RGBIC", "LED strips", "€19,95", "Neoneffect"],
      ["Slimme ledstrip 20m RGBIC", "LED strips", "€24,95", "Extra lang"],
      ["Slimme stekker max 3680W", "Stekkers", "€6,49", "Energiemeting"],
      ["Slimme stekkerdoos", "Stekkers", "–", "Meerdere poorten"],
      ["Outdoor duo-stopcontact", "Stekkers", "–", "Waterdicht"],
      ["Indoor IP camera 1080p", "Beveiliging", "€9,95", "Binnenshuis"],
      ["Buitencamera 1080p", "Beveiliging", "€25,95", "Weerbestendig"],
      ["Solar buitencamera 1080p", "Beveiliging", "€38,95", "Geen kabel"],
      ["Videodeurbel met chime 3MP", "Beveiliging", "–", "Met draadloze bel"],
      ["Babyfoon met camera 1080p", "Baby & dier", "€24,95", "Nachtzicht"],
    ],
  },

  picks: [
    /* ── Verlichting binnen (10) ── */
    {
      title: "LSC Slimme ledlamp E27 — beste instapper",
      description:
        "Voor €7,95 heb je een dimbare RGB-lamp in E27 fitting. Werkt direct via de LSC app zonder hub. Perfecte eerste stap voor smart home op een budgetprijs.",
      image: "/images/products/lsc/slimme-ledlamp-e27.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["€7,95", "RGB", "Geen hub"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2Bledlamp%2BE27",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F3224260%2Flsc-smart-connect-slimme-ledlamp%2F",
    },
    {
      title: "LSC Slimme Ledlampen 3-pack — €4,32 per lamp",
      description:
        "Drie slimme E27 lampen voor €12,95 — slechts €4,32 per stuk. 700 lumen, RGB kleuren. Ideaal om meerdere kamers in één keer slim te maken.",
      image: "/images/products/lsc/slimme-ledlamp-e27.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["€12,95", "E27", "3-pack"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2Bledlampen%2B3-pack",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F3208075%2Flsc-smart-connect-slimme-ledlampen%2F",
    },
    {
      title: "LSC Slimme GU10 spots 3-pack — voor inbouwspots",
      description:
        "Drie slimme GU10 inbouwspots voor €12,95. 390 lumen, RGB. Ideaal voor keuken of badkamer. Eenvoudig te vervangen door bestaande GU10 spots.",
      image: "/images/products/lsc/slimme-gu10-spots-3-pack.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["€12,95", "GU10", "3-pack"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2BGGU10%2Bspots",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F3208076%2Flsc-smart-connect-slimme-spots%2F",
    },
    {
      title: "LSC Slimme Ledpanelen 6-pack — muurpanelen met RGB",
      description:
        "Zes zelfklevende RGB-wandpanelen van 12×12cm. Plak in elk patroon op de muur en bedien ze via de app. Leuk voor slaapkamer of gamerkamer.",
      image: "/images/products/lsc/slimme-ledpanelen-6-pack.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["€17,95", "Panelen", "Zelfklevend"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2Bledpanelen",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F3216802%2Flsc-smart-connect-slimme-ledpanelen%2F",
    },
    {
      title: "LSC Plafonnière Ø29cm — complete slimme plafondlamp",
      description:
        "Complete slimme plafonnière van 22W en 1800 lumen. Directe vervanger voor een gewone plafondlamp. Warm tot koud wit plus kleur via de app.",
      image: "/images/products/lsc/plafonnière-Ø29cm.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["€14,95", "22W", "1800lm"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2Bplafonniere",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F3218147%2Flsc-smart-connect-plafonniere%2F",
    },
    {
      title: "LSC Ledstrip 3 meter — sfeer achter de tv",
      description:
        "Slimme RGB-ledstrip van 3 meter voor €14,95. Plak achter je tv of onder een kast voor sfeerverlichting. Kleur en helderheid instelbaar via de app.",
      image: "/images/products/lsc/ledstrip-3-meter.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["€14,95", "RGB", "3m"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2Bledstrip",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F3200654%2Flsc-smart-connect-ledstrip%2F",
    },
    {
      title: "LSC XXL Ledstrip 10 meter — voor grote ruimtes",
      description:
        "Tien meter slimme RGBIC ledstrip voor €19,95. Per 25cm een andere kleur instelbaar. Met afstandsbediening. Ideaal voor woonkamer of slaapkamer.",
      image: "/images/products/lsc/xxl-ledstrip-10-meter.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["€19,95", "10m", "RGBIC"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2BXXL%2Bledstrip",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F3202086%2Flsc-smart-connect-xxl-ledstrip%2F",
    },
    {
      title: "LSC Neon Ledstrip 6 meter — neoneffect aan de muur",
      description:
        "Flexibele neon-look ledstrip van 6m met 432 LED's. Elke 15cm een andere kleur. Buigbaar in elke vorm. Online exclusief bij shop.action.com.",
      image: "/images/products/lsc/neon-ledstrip-6m-rgbic.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["€19,95", "Neon", "6m"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2Bneon%2Bledstrip",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F8712879165217%2Flsc-smart-connect-neon-ledstrip",
    },
    {
      title: "LSC Slimme Ledstrip 20 meter — langste in het assortiment",
      description:
        "Twintig meter RGBIC ledstrip voor €24,95. Per 30 LED's een kleur instelbaar. Online exclusief. Ideaal voor grote ruimtes of meerdere zones.",
      image: "/images/products/lsc/slimme-ledstrip-20m-rgbic.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["€24,95", "20m", "RGBIC"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2Bledstrip%2B20%2Bmeter",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F8712879165194%2Flsc-smart-connect-slimme-ledstrip",
    },
    {
      title: "LSC HDMI Sync Box Ledstrip — tv-kleuren op de muur",
      description:
        "Ledstrip van 2,6m die tv-kleuren synchroniseert via HDMI. 18W, geschikt voor tv's tot 65 inch. Ambilight-effect voor elke tv. Plug & play.",
      image: "/images/products/lsc/d7d0201c-062a-43e3-b3f3-9ad019a65d25.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["€34,95", "HDMI", "TV-sync"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2BHDMI%2Bsync",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F3207950%2Fslimme-hdmi-sync-box-ledstrip%2F",
    },

    /* ── Verlichting buiten (7) ── */
    {
      title: "LSC Buitenverlichting 13 meter — tuin en terras",
      description:
        "Slimme lichtsnoer voor buiten van 13m. Waterdicht, RGB, app-bedienbaar. Ideaal voor tuin of terras. Dimbaar en in te stellen via timer.",
      image: "/images/products/lsc/lichtslinger-buiten-13,5m.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["€19,95", "13m", "Waterdicht"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2Bbuitenverlichting",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F3224396%2Flsc-smart-connect-buitenverlichting%2F",
    },
    {
      title: "LSC Lichtslinger buiten 13,5m — sfeer in de tuin",
      description:
        "Weerbestendige lichtslinger van 13,5 meter voor tuin of terras. Dimbaar en via de app te bedienen. Perfect voor zomeravonden buiten.",
      image: "/images/products/lsc/lichtslinger-buiten-13,5m.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["13,5m", "Buiten", "IP44"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2Blichtslinger",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F8712879155010%2Flsc-smart-connect-lichtslinger-voor-buiten",
    },
    {
      title: "LSC Buiten Wandlamp Kubus — stijlvol met RGB",
      description:
        "Stijlvolle slimme buitenwandlamp van 6,5W met 2×330lm. RGB instelbaar, weerbestendig. Met verstelbare shutters voor gerichte verlichting.",
      image: "/images/products/lsc/buiten-wandlamp-kubus-rgb.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["€18,95", "Wandlamp", "RGB"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2Bwandlamp%2Bkubus",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F8712879151593%2Flsc-smart-connect-outdoor-wandlamp",
    },
    {
      title: "LSC Klassieke Lantaarn — nostalgisch slim design",
      description:
        "Klassieke tuin-lantaarn met slimme filamentlamp. Verbindt via wifi, app-bedienbaar. Stijlvol voor tuin, oprit of terras.",
      image: "/images/products/lsc/klassieke-lantaarn-met-filament.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["Lantaarn", "Filament", "Tuin"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2Blantaarn",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F8712879157694%2Flsc-smart-connect-klassieke-lantaarn",
    },
    {
      title: "LSC Tuinlampen Zwart — sfeervol langs het pad",
      description:
        "Slimme tuinlampen in strak zwart design. RGB kleuren, te monteren in de grond of aan een muur. Geschikt voor paden en borders.",
      image: "/images/products/lsc/tuinlampen-zwart.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["Tuin", "RGB", "Set"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2Btuinlampen",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F8712879157670%2Flsc-smart-connect-tuinlampen-zwart",
    },
    {
      title: "LSC Tuinspots 3 stuks 24V — kleurrijke grondspots",
      description:
        "Set van 3 slimme tuinspots op 24V. Te monteren in de grond of op een muur. RGB kleuren instelbaar via de app.",
      image: "/images/products/lsc/tuinspots-3-stuks-24v.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["Tuin", "3 stuks", "24V"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2Btuinspots",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F8712879154488%2Flsc-smart-connect-tuinspots",
    },
    {
      title: "LSC Grondspotjes 10 stuks RGB — complete tuinverlichting",
      description:
        "Tien slimme grondspotjes voor tuin, oprit of pad. RGB en warm-wit, met 10m aansluitkabel. Compleet systeem voor een verlichte tuin.",
      image: "/images/products/lsc/grondspotjes-10-stuks-rgb.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["10 stuks", "RGB", "Tuin"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2Bgrondspotjes",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F8712879157502%2Flsc-smart-connect-grondspotjes",
    },

    /* ── Stekkers (4) ── */
    {
      title: "LSC Slimme stekker max 3680W — energiemeting inbegrepen",
      description:
        "Voor €6,49 maak je elk stopcontact slim. Aan/uit via app of stem, met energiemeting. De goedkoopste manier om stroomverbruik te monitoren.",
      image: "/images/products/lsc/slimme-stekker-max-3680w.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["€6,49", "Energiemeting", "3680W"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2Bslimme%2Bstekker",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F3202087%2Flsc-smart-connect-slimme-stekker%2F",
    },
    {
      title: "LSC Slimme Stekkers 3-pack met energiemeting",
      description:
        "Drie slimme stekkers met ingebouwde energiemeting in één pakket. Monitor het stroomverbruik van meerdere apparaten tegelijk via de app.",
      image: "/images/products/lsc/slimme-stekkers-3-pack-met-energiemeting.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["3-pack", "Energiemeting", "Wifi"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2Bstekker%2B3-pack",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F8712879162506%2Flsc-smart-connect-stekker",
    },
    {
      title: "LSC Slimme Stekkerdoos — meerdere apparaten slim",
      description:
        "Slimme stekkerdoos met individueel bedienbare stopcontacten. Timer en planning via de app. Handig voor bureau, entertainment of keuken.",
      image: "/images/products/lsc/slimme-stekkerdoos.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["Stekkerdoos", "Timer", "Wifi"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2Bstekkerdoos",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F8712879159049%2Flsc-smart-connect-stekkerdoos",
    },
    {
      title: "LSC Outdoor Duo-Stopcontact — waterdicht buiten",
      description:
        "Waterdicht slim buitenstopcontact met twee aansluitingen. Ideaal voor tuingebruik. Bediening via app en spraakassistenten.",
      image: "/images/products/lsc/0utdoor-duo-stopcontact-waterdicht.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["Buiten", "Waterdicht", "Dubbel"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2Boutdoor%2Bstopcontact",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F8718964105045%2Flsc-smart-connect-outdoor-duo-stopcontact",
    },

    /* ── Beveiliging (5) ── */
    {
      title: "LSC Indoor IP camera 1080p — goedkoopste binnencamera",
      description:
        "Voor €9,95 een volwaardige binnencamera met bewegingsdetectie, nachtzicht en tweeweg audio. Ideaal als eerste beveiligingscamera.",
      image: "/images/products/lsc/indoor-ip-camera-1080p.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["€9,95", "1080p", "Nachtzicht"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2Bindoor%2Bcamera",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F3215672%2Flsc-smart-connect-smart-indoor-ip-camera%2F",
    },
    {
      title: "LSC Draaibare Camera 1296p — pan-tilt binnencamera",
      description:
        "Slimme draaibare binnencamera met 1296p resolutie. Pan en tilt via de app. Automatische bewegingstracking met pushmelding.",
      image: "/images/products/lsc/draaibare-camera-1296p.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["€17,97", "Pan-tilt", "1296p"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2Bdraaibare%2Bcamera",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F3007325%2Flsc-smart-connect-draaibare-camera%2F",
    },
    {
      title: "LSC Buitencamera 1080p — weerbestendige bewaking",
      description:
        "Weerbestendige buitencamera voor €25,95. IR nachtzicht tot 20m, bewegingsdetectie met pushmelding. Betaalbare beveiliging voor buiten.",
      image: "/images/products/lsc/buitencamera-1080p.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["€25,95", "Buiten", "IR 20m"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2Bbuitencamera",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F3202092%2Flsc-smart-connect-ip-camera-voor-buiten%2F",
    },
    {
      title: "LSC Draadloze Solar Buitencamera — geen kabel nodig",
      description:
        "Volledig draadloze buitencamera op zonne-energie. 1080p, accu-backup, geen stopcontact nodig. Overal te plaatsen.",
      image: "/images/products/lsc/draadloze-buitencamera-solar-1080p.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["€38,95", "Solar", "Draadloos"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2Bsolar%2Bcamera",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F8712879163534%2Flsc-smart-connect-draadloze-camera-voor-buiten",
    },
    {
      title: "LSC Videodeurbel met chime 3MP — slim aan de deur",
      description:
        "Slimme deurbel met 3MP camera en draadloze bel (chime). Bekijk wie aan de deur staat via je smartphone, met tweeweg communicatie.",
      image: "/images/products/lsc/videodeurbel-met-chime-3mp.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["3MP", "Chime inbegrepen", "Tweeweg audio"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2Bvideodeurbel",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F8712879164500%2Flsc-smart-connect-videodeurbel",
    },

    /* ── Huisdieren (2) ── */
    {
      title: "LSC Slimme voederbak met camera 4L — voor je huisdier",
      description:
        "Automatische voederbak van 4 liter met ingebouwde camera. Plan voedertijden via de app en bekijk je kat of hond live.",
      image: "/images/products/lsc/slimme-voederbak-met-camera-4l.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["€59,95", "4 liter", "Camera"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fb%2Flsc-smart-connect%2F606566673%2F",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F8712879164302%2Flsc-smart-connect-slimme-voederbak",
    },
    {
      title: "LSC Slimme Voederbak voor Traktaties — beloon op afstand",
      description:
        "Slimme traktatiedispenser met camera. Beloon je huisdier op afstand via de app. Tweeweg audio zodat je ook kunt praten met je huisdier.",
      image: "/images/products/lsc/slimme-voederbak-voor-traktaties.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["Huisdier", "Traktaties", "Camera"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2Bvoederbak%2Btraktaties",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F8712879162698%2Flsc-smart-connect-slimme-voederbak-voor-traktaties",
    },

    /* ── Baby (2) ── */
    {
      title: "LSC Babyfoon met camera wit 1080p — slim in de kinderkamer",
      description:
        "Slimme babyfoon met 1080p camera, nachtzicht en tweeweg audio. Bekijk en luister naar je baby via de app, waar je ook bent.",
      image: "/images/products/lsc/babyfoon-met-camera-wit-1080p.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["€24,95", "1080p", "Nachtzicht"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2Bbabyfoon",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fp%2F8712879165347%2Flsc-smart-connect-babyfoon-met-camera-wit",
    },
    {
      title: "LSC Babyfoon met camera groen 1080p — kleurrijke variant",
      description:
        "Zelfde functies als de witte variant maar in een opvallend groen design. 1080p camera, nachtzicht en tweeweg audio via de app.",
      image: "/images/products/lsc/babyfoon-met-camera-groen-1080p.png",
      href: "/aanraders/alle-lsc-smart-connect-producten-action",
      badges: ["€24,95", "1080p", "Groen"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DLSC%2BSmart%2BConnect%2Bbabyfoon",
      actionUrl:
        "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=25288&p=https%3A%2F%2Fshop.action.com%2Fnl-nl%2Fb%2Flsc-smart-connect",
    },
  ],

  faq: [
    {
      question: "Zijn LSC Smart Connect producten ook in de winkel verkrijgbaar?",
      answer:
        "Het basisassortiment (lampen, ledstrips, stekkers) ligt in de Action winkels. Het volledige assortiment — inclusief camerasystemen, babyfoons en online-exclusieve ledstrips — vind je alleen op shop.action.com.",
    },
    {
      question: "Werkt LSC Smart Connect met Google Home?",
      answer:
        "Ja. Voeg de LSC Smart Connect service toe in de Google Home app en bedien alle apparaten via stemcommando's met 'Hey Google'.",
    },
    {
      question: "Heeft LSC Smart Connect een hub nodig?",
      answer:
        "Nee. Alle LSC Smart Connect producten werken direct via wifi (2.4GHz) en de LSC Smart Connect app. Geen bridge of hub nodig.",
    },
    {
      question: "Werkt LSC met Apple HomeKit?",
      answer:
        "Nee. LSC Smart Connect ondersteunt geen Apple HomeKit. Kijk dan naar Philips Hue of Eve voor HomeKit-compatibele producten.",
    },
    {
      question: "Wat kost bezorging via shop.action.com?",
      answer:
        "Bezorging aan huis kost €5,99. Afhalen in de Action winkel is gratis, maar online-exclusieve producten zijn niet in de winkel beschikbaar.",
    },
  ],
},

{
  slug: "beste-slimme-stekkers-2026",
  title: "Beste slimme stekkers 2026",
  description:
    "De beste slimme stekkers van 2026: schakel apparaten op afstand, meet energieverbruik en automatiseer je huis. Onze top picks voor elk budget.",
  image: "/images/blog/beste-slimme-stekkers.png",
  intro:
    "Een slimme stekker is de makkelijkste manier om elk apparaat slim te maken — zonder installateur en al vanaf €10. Je schakelt via app of stem, stelt timers in en meet soms zelfs het stroomverbruik.",
  available: true,
  datePublished: "2026-05-01",

  dateModified: "2026-05-01",

  whoIsThisFor: [
    "Voor wie wil beginnen met smart home zonder grote investering",
    "Voor wie bestaande apparaten slim wil maken",
    "Voor wie inzicht wil in energieverbruik per apparaat",
    "Voor wie automatisch wil schakelen via timer of automatisering",
  ],

  whatToLookFor: [
    "Wifi (2.4GHz) of Zigbee/Z-Wave",
    "Wel of geen energiemeting",
    "Enkelvoudige stekker of stekkerdoos",
    "Maximaal vermogen (watt)",
    "Compatibiliteit met Google Home, Alexa of Apple HomeKit",
  ],

  picks: [
    {
      title: "Budget pick: TP-Link Tapo P115",
      description:
        "Betaalbare slimme stekker met energiemeting, timers en app-bediening. Werkt met Google Home en Alexa. Ideaal instapmodel.",
      image: "/images/products/tapo-p115.png",
      href: "/producten/tapo-p115",
      badges: ["Budget", "Energiemeting", "Populair"],
      pros: ["Energiemeting ingebouwd", "Zeer betaalbaar (±€12)"],
      cons: ["Geen Matter-ondersteuning"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DTapo%2520P115",
    },
    {
      title: "Beste voor Zigbee: Aqara Smart Plug",
      description:
        "Stabiele Zigbee-stekker die direct werkt met Homey Pro en Home Assistant, zonder aparte hub. Inclusief energiemeting. Prima alternatief voor wie een betrouwbare Zigbee-stekker zoekt die online te bestellen is.",
      image: "/images/products/aqara-smart-plug.png",
      href: "/producten/aqara-smart-plug",
      badges: ["Zigbee", "Energiemeting"],
      pros: ["Werkt direct met Homey Pro", "Energiemeting ingebouwd"],
      cons: ["Geen IKEA-ecosysteem integratie"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DAqara%2520Smart%2520Plug",
    },
    {
      title: "Beste stekkerdoos: TP-Link Tapo P300",
      description:
        "Slimme stekkerdoos met 3 schakelbare stopcontacten en 3 USB-poorten. Handig voor bureau, tv-meubel of thuiskantoor.",
      image: "/images/products/placeholder.png",
      href: "/producten/tapo-p115",
      badges: ["Stekkerdoos", "USB", "3 stopcontacten"],
      pros: ["3 stopcontacten + 3 USB-poorten", "Ideaal voor bureau of tv-meubel"],
      cons: ["Geen energiemeting per stopcontact"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DTapo%2520P300",
    },
  ],

  faq: [
    {
      question: "Wat is het verschil tussen een slimme stekker met en zonder energiemeting?",
      answer:
        "Een stekker met energiemeting toont hoeveel watt een apparaat verbruikt en berekent de kosten. Handig om energievreters te spotten. Kost gemiddeld €5 meer dan een stekker zonder meting.",
    },
    {
      question: "Werkt een slimme stekker op 5GHz wifi?",
      answer:
        "Nee. De meeste slimme stekkers werken alleen op 2.4GHz wifi. Zorg dat je router dit uitzendt en dat je er niet per ongeluk 5GHz aan koppelt bij de installatie.",
    },
    {
      question: "Hoeveel watt kan een slimme stekker aan?",
      answer:
        "De meeste modellen (zoals Tapo P115) ondersteunen maximaal 3680W (16A). Dat is voldoende voor de meeste huishoudelijke apparaten. Vermijd gebruik met grote verwarming of wasmachines boven 3000W.",
    },
  ],
},

{
  slug: "beste-robotstofzuigers-2026",
  title: "Beste robotstofzuigers 2026",
  description:
    "De beste robotstofzuigers van 2026: slimme navigatie, dweilfunctie en app-bediening. Onze eerlijke aanraders per budget en gebruik.",
  image: "/images/categories/robotstofzuiger.jfif",
  intro:
    "Een robotstofzuiger houdt je vloer schoon zonder dat je er zelf bij hoeft te zijn. Moderne modellen navigeren slim via laser, maken een plattegrond van je huis en kun je inplannen via de app.",
  available: true,
  datePublished: "2026-05-08",

  dateModified: "2026-05-08",

  whoIsThisFor: [
    "Voor wie dagelijks wil stofzuigen zonder zelf te doen",
    "Voor huishoudens met huisdieren (veel haar)",
    "Voor wie vloeren én tegels wil laten reinigen",
    "Voor wie een automatische routine wil instellen",
  ],

  whatToLookFor: [
    "Navigatie: gyroscoop, camera of LiDAR (laser)",
    "Zuigkracht (Pa)",
    "Dweilfunctie: ja of nee",
    "Zelfledigend basisstation",
    "Compatibiliteit met Google Home, Alexa of Apple HomeKit",
  ],

  picks: [
    {
      title: "Budget pick: Xiaomi Robot Vacuum E10",
      description:
        "Betrouwbare instap-robotstofzuiger met 2500Pa zuigkracht en app-bediening. Geschikt voor vlakke vloeren en kleine ruimtes.",
      image: "/images/products/placeholder.png",
      href: "/aanraders/beste-robotstofzuigers-2026",
      badges: ["Budget", "App-bediening"],
      pros: ["Lage aanschafprijs", "App-bediening aanwezig"],
      cons: ["Geen LiDAR, minder nauwkeurige navigatie"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DXiaomi%2520Robot%2520Vacuum%2520E10",
    },
    {
      title: "Beste mid-range: Dreame L10s Ultra",
      description:
        "LiDAR-navigatie, krachtige zuigkracht en automatisch dweilen. Maakt een gedetailleerde plattegrond en vermijdt obstakels nauwkeurig.",
      image: "/images/products/placeholder.png",
      href: "/aanraders/beste-robotstofzuigers-2026",
      badges: ["LiDAR", "Dweilen", "Beste keuze"],
      pros: ["LiDAR navigatie voor nauwkeurige routes", "Automatisch dweilen"],
      cons: ["Hogere aanschafprijs dan budget modellen"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DDreame%2520L10s",
    },
    {
      title: "Beste voor huishoudens met huisdieren: Roborock S8",
      description:
        "Krachtige zuigkracht, dubbele zijborstels en effectieve dweelfunctie. Gaat goed om met dierenhaar en gaat over drempelranden.",
      image: "/images/products/placeholder.png",
      href: "/aanraders/beste-robotstofzuigers-2026",
      badges: ["Huisdieren", "Dweilen", "Roborock"],
      pros: ["Uitstekend voor dierenhaar", "Gaat over drempelranden"],
      cons: ["Hogere prijs in het middensegment"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DRoborock%2520S8",
      coolblueUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13813&p=https%3A%2F%2Fwww.coolblue.nl%2Fzoeken%3Fquery%3DRoborock%2BS8",
    },
  ],

  faq: [
    {
      question: "Wat is het verschil tussen gyroscoop en LiDAR navigatie?",
      answer:
        "Gyroscoop-robots rijden in willekeurige patronen of rasters — goedkoper maar minder efficiënt. LiDAR-robots mappen je huis met laser en rijden gestructureerde banen. LiDAR is nauwkeuriger en sneller klaar.",
    },
    {
      question: "Werkt een robotstofzuiger ook als dweiler?",
      answer:
        "Alleen modellen met een dweilfunctie dweilen ook. Let op de kwaliteit: goedkope modellen slepen alleen een vochtige doek mee, terwijl duurdere modellen (Dreame, Roborock) de doek actief draaien of wringen.",
    },
    {
      question: "Heeft een robotstofzuiger een wifi-router nodig?",
      answer:
        "Ja, voor app-bediening en spraakbesturing wel. De meeste werken op 2.4GHz wifi. Zonder wifi werken ze soms nog wel handmatig via een knop, maar app-functies en planningen werken dan niet.",
    },
  ],
},

{
  slug: "slimme-verlichting-per-kamer",
  title: "Slimme verlichting per kamer: wat werkt het best?",
  description:
    "Welke slimme lamp is het best voor de woonkamer, slaapkamer of keuken? Praktische gids met aanbevelingen per ruimte en budget.",
  image: "/images/blog/beste-slimme-verlichting.png",
  intro:
    "Niet elke kamer heeft dezelfde verlichtingsbehoefte. De woonkamer vraagt om sfeer en dimmen, de keuken om helder werklicht, de slaapkamer om rustig warm licht. In deze gids leg ik per kamer uit welke slimme lamp het best werkt en welk budget je nodig hebt.",
  available: true,
  datePublished: "2026-05-15",

  dateModified: "2026-05-15",

  whoIsThisFor: [
    "Voor wie slimme verlichting per kamer wil installeren",
    "Voor wie twijfelt tussen E27, E14 of GU10-fitting",
    "Voor wie wil weten welk systeem het best past per ruimte",
    "Voor wie sfeer combineert met energie besparen",
  ],

  picks: [
    {
      title: "Woonkamer: Philips Hue White Ambiance E27",
      description:
        "Dimbaar, instelbare kleurtemperatuur (warm tot koud) en stabiel Zigbee-netwerk. Ideaal voor sfeerverlichting en automatische dimming 's avonds. Werkt met Homey, Alexa en Google Home.",
      image: "/images/products/philips-hue-white-ambiance.png",
      href: "/producten/philips-hue-white-ambiance-starterkit",
      badges: ["Woonkamer", "Dimbaar", "Sfeer"],
      pros: ["Uitstekende lichtkleur voor sfeer", "Stabiel bij grote setups"],
      cons: ["Bridge vereist (€60 eenmalig)"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DPhilips%2BHue%2BWhite%2BAmbiance%2BE27",
    },
    {
      title: "Woonkamer budget kleur: Innr Smart Bulb Colour E27",
      description:
        "Betaalbare Zigbee-kleurlamp voor de woonkamer. Werkt met Homey Pro en de Hue Bridge. Prima voor 2–5 lampen als je kleurverlichting wil zonder de prijs van Philips Hue.",
      image: "/images/products/innr-zigbee-e27.png",
      href: "/producten/innr-zigbee-e27",
      badges: ["Budget", "Kleur", "Woonkamer"],
      pros: ["Betaalbare kleurlamp via bol.com", "Zigbee — werkt met Homey"],
      cons: ["Iets duurder dan IKEA, maar online bestelbaar"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3Dinnr%2Bsmart%2Bbulb%2Bcolour%2Be27",
    },
    {
      title: "Slaapkamer: Philips Hue White Ambiance E27 (los)",
      description:
        "Warm wit licht met wake-up functie. Stel in dat de lamp langzaam helderder wordt als wekker. Dimbaar tot 1% voor nachtlampfunctie. Ideaal voor mensen die 's ochtends niet abrupt wakker willen worden.",
      image: "/images/products/philips-hue-white-ambiance.png",
      href: "/producten/philips-hue-white-ambiance-starterkit",
      badges: ["Slaapkamer", "Wake-up licht", "Dimbaar"],
      pros: ["Wake-up simulatie via app", "Dimbaar tot bijna uit"],
      cons: ["Duurder dan IKEA-alternatief"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3DPhilips%2BHue%2BWhite%2BAmbiance%2BE27",
    },
    {
      title: "Keuken: Innr Smart Spot GU10",
      description:
        "GU10-spot voor inbouwspots in de keuken. Zigbee, werkt met Homey Pro en Philips Hue Bridge. Helder wit licht (4000K) voor werklicht. Beter alternatief voor Hue GU10 tegen lagere prijs.",
      image: "/images/products/innr-zigbee-e27.png",
      href: "/producten/innr-zigbee-e27",
      badges: ["Keuken", "GU10", "Werklicht"],
      pros: ["GU10 fitting voor inbouwspots", "Helder werklicht (4000K)"],
      cons: ["Alleen online verkrijgbaar"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3Dinnr%2Bsmart%2Bspot%2Bgu10",
    },
    {
      title: "Thuiskantoor: Innr Smart Bulb Comfort E27",
      description:
        "Tunable white Zigbee-lamp van Innr: van warm (2700K) naar koel (6500K) voor optimaal werklicht. Werkt met Homey Pro en Hue Bridge. Online te bestellen via bol.com.",
      image: "/images/products/innr-zigbee-e27.png",
      href: "/producten/innr-zigbee-e27",
      badges: ["Thuiskantoor", "Tunable white", "Focus"],
      pros: ["Instelbare kleurtemperatuur (2700K–6500K)", "Zigbee — werkt met Homey"],
      cons: ["Geen kleur, alleen wit-tonen"],
      bolUrl: "https://www.awin1.com/cread.php?awinaffid=2855887&awinmid=13926&p=https%3A%2F%2Fwww.bol.com%2Fnl%2Fnl%2Fs%2F%3Fsearchtext%3Dinnr%2Bsmart%2Bbulb%2Be27",
    },
  ],

  selectionGuide: {
    title: "Aanbeveling per kamer — snel overzicht",
    rows: [
      ["Woonkamer", "Hue White Ambiance", "Innr Colour E27"],
      ["Slaapkamer", "Hue White Ambiance", "Innr Comfort E27"],
      ["Keuken", "Innr Smart Spot GU10", "Innr GU10 budget"],
      ["Thuiskantoor", "Hue White Ambiance", "Innr Comfort E27"],
      ["Buiten", "Hue buitenlamp (IP44)", "Innr outdoor spot"],
    ],
  },

  faq: [
    {
      question: "Welke fitting heb ik nodig: E27, E14 of GU10?",
      answer:
        "E27 is de standaard grote schroeffitting — voor staande lampen, hanglampen en plafondlampen. E14 is de kleine schroeffitting voor kandelabers en kleine armaturen. GU10 is de bajonettfitting die je vindt in inbouwspots en keukens. Check de fitting van je armatuur voordat je koopt.",
    },
    {
      question: "Kan ik een slimme lamp gebruiken met een bestaande dimmer?",
      answer:
        "Nee. Een traditionele dimmer werkt niet samen met slimme lampen — dit kan de lamp beschadigen of ervoor zorgen dat hij niet correct werkt. Vervang de dimmer door een gewone schakelaar, of gebruik een slimme schakelaar die de dimfunctie via de app regelt.",
    },
    {
      question: "Hoeveel watt heeft een slimme lamp nodig?",
      answer:
        "Slimme lampen zijn LED en verbruiken 4–10 watt voor een normale helderheid (400–800 lumen). Dat is vergelijkbaar met een gewone LED-lamp. De extra functionaliteit (wifi of Zigbee chip) verbruikt nauwelijks extra energie.",
    },
    {
      question: "Kan ik verschillende merken per kamer combineren?",
      answer:
        "Ja, met een hub zoals Homey Pro kun je Philips Hue in de woonkamer en IKEA in de slaapkamer combineren. Alles wordt dan vanuit één app beheerd. Zonder hub ben je gebonden aan het ecosysteem van één merk per kamer.",
    },
  ],
},
];

// Koopgidsen waarvan de eigen slug in next.config.mjs permanent redirect — niet
// bruikbaar als linkdoel omdat de pagina zelf wordt weggeredirect.
export const SHADOWED_GUIDE_SLUGS = new Set([
  "beste-slimme-camera",
  "beste-slimme-deurbel",
  "beste-slimme-slot",
  "beste-slimme-stekkers-2026",
  "beste-robotstofzuigers-2026",
]);

/**
 * Zoekt de koopgids die een product als "pick" bevat, zodat productkaarten
 * buiten /producten/[slug] (dat voor veel slugs 301-redirect) naar de
 * bijbehorende koopgids kunnen linken in plaats van naar de redirect.
 */
export function getGuideSlugForProduct(productSlug) {
  const targetHref = `/producten/${productSlug}`;
  const guide = aanraders.find(
    (g) =>
      !SHADOWED_GUIDE_SLUGS.has(g.slug) &&
      g.picks?.some((pick) => pick.href === targetHref)
  );
  return guide?.slug ?? null;
}
