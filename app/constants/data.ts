// Hero Section Data
export const heroData = {
  title: "Will Smith",
  description: "The DogFather",
  ctaText: "Send forespørsel",
  backgroundImage: "/hero.jpg",
  backgroundImageMobile: "/hero_mobile.jpg",
  // Valgfritt `href` per logo: intern sti ("/…") eller ekstern URL (https://…)
  sponsors: [
    { src: "/pet_xl.png", alt: "PetXL", href: "https://www.petxl.no/vare-butikker/petxl-skien" },
    { src: "/vet_xl.png", alt: "VetXL", href: "https://www.vetxl.no/klinikker/skien" },
    { src: "/lykke.png", alt: "Lykke kafe", href: "https://www.lykkekafe.no/" },
    { src: "/pelskalr.png", alt: "Pelsklar AS", href: "https://www.pelsklar.no/" },
  ],
};

/** Treningsfilosofien. Vises på forsiden, kurssidene og privat hundetrening (se Philosophy.tsx) */
export const philosophyData = {
  lines: [
    "Målet er ikke å skape perfekte hunder.",
    "Målet er å gi hund og eier verktøy som fungerer i hverdagen.",
  ],
  tagline: "Trygghet – Struktur – Relasjon",
};

/** Vises på forsiden og under beskrivelsen av privat hundetrening */
export const trainingIntro =
  "Hos The DogFather tilbyr jeg hundetrening for hunder i alle aldre – fra den yngste valpen til den godt voksne hunden. Treningen tilpasses hundens behov, rase og treningsnivå.";

// Gallery Section Data – items are loaded from public/gallery folder via GET /api/gallery
export const galleryData = {
  items: [] as Array<{ id: string; image?: string; video?: string; title: string }>,
  // Forsiden: 5 bilder + 1 video (6 elementer) i hovedgalleriet
  maxFeatured: 6,
  showMoreHref: "/gallery",
};

// Services Section Data
export const servicesData = {
  services: [
    {
      id: "hundelufting",
      title: "Hundelufting",
      description:
        "Etter avtale kan jeg låse meg inn mens eier er på jobb. Lufter hunden i nærmiljøet. Perfekt løsning for eiere som jobber og trenger at hunden får luft og bevegelse i løpet av dagen.",
      image: "/gallery/6.jpg",
      price: "350 kr",
      priceNote: "45 minutter",
      // Priser, betingelser og tillegg gjeldende fra 1. januar 2027
      pricing: {
        blocks: [
          {
            items: [
              "Én hund – 45 minutter: 350 kr",
              "To hunder fra samme husstand – 45 minutter: 500 kr",
            ],
          },
          {
            text: "Hundeluftingen foregår i hundens eget nærmiljø og tilpasses hundens alder, behov og aktivitetsnivå.",
          },
          {
            heading: "Kjøretillegg:",
            items: [
              "Inntil 30 minutter t/r fra Skien sentrum, inkludert Porsgrunn sentrum: 150 kr",
              "Over 30 og inntil 60 minutter t/r: 250 kr",
              "Over 60 minutter t/r: etter avtale",
            ],
            text: "Alle transportpriser inkluderer bilkostnader, kjøretid og bompenger.",
          },
          {
            heading: "Tillegg ved ferie og helligdager:",
            items: [
              "Offentlige hellig- og høytidsdager og skoleferier, inkludert sommerferien: +100 kr",
            ],
            text: "Ordinære søndager har ikke helligdagstillegg. Skoleferiene følger skoleruta til Skien kommune. Ferie- og helligdagstillegg kombineres ikke.",
          },
        ],
      },
      targetAudience:
        "Ideelt for eiere som jobber og trenger at hunden får luft og bevegelse i løpet av dagen. Perfekt for hunder som trenger regelmessig mosjon og som kan være alene hjemme.",
      benefits: [
        "Hunden får nødvendig bevegelse og luft i løpet av dagen",
        "Fleksibel løsning - jeg låser meg inn etter avtale",
        "Rabatt for 2 hunder fra samme husstand",
        "Trygg og pålitelig service",
      ],
      faq: [
        {
          question: "Hvor lenge varer en hundelufting?",
          answer:
            "En hundelufting varer 45 minutter. Kjøretillegg kommer i tillegg til prisen.",
        },
        {
          question: "Hvordan fungerer det med innlåsing?",
          answer:
            "Etter avtale kan jeg låse meg inn mens eier er på jobb. Dette avtales på forhånd for å sikre trygghet og tillit.",
        },
        {
          question: "Hva koster det for 2 hunder?",
          answer:
            "For 2 hunder fra samme husstand koster det 500 kr for 45 minutter.",
        },
        {
          question: "Hvor langt i nærmiljøet lufter du hunden?",
          answer:
            "Jeg lufter hunden i nærmiljøet rundt hjemmet. Ruten tilpasses hundenes behov og kondisjon.",
        },
      ],
      details: [
        {
          title: "45 minutter lufting",
          description:
            "Turen tilpasses hundens alder, behov og aktivitetsnivå.",
        },
        {
          title: "Fleksibel innlåsing",
          description:
            "Etter avtale kan jeg låse meg inn mens eier er på jobb.",
        },
        {
          title: "Rabatt for flere hunder",
          description:
            "2 hunder fra samme husstand får pris på 500 kr.",
        },
      ],
    },
    {
      id: "dagpass",
      title: "Dagpass",
      description:
        "Dagpass hvor hunden får omsorg og oppmerksomhet mens eier er borte. Fleksibel tidslengde tilpasset ditt behov.",
      image: "/gallery/7.jpg",
      price: "400 kr",
      priceNote: "Inntil 4 timer",
      // Priser, betingelser og tillegg gjeldende fra 1. januar 2027
      pricing: {
        blocks: [
          {
            items: [
              "Én hund – inntil 4 timer: 400 kr",
              "To hunder fra samme husstand – inntil 4 timer: 600 kr",
              "Utover 4 timer: 100 kr per påbegynte time",
              "Fra og med 7. time gjelder døgnpasspris",
            ],
          },
          {
            text: "Jeg tar kun imot én hund om gangen til pass, med unntak av to hunder fra samme husstand etter avtale.",
          },
          {
            heading: "Kjøretillegg ved henting eller levering:",
            items: [
              "Inntil 30 minutter t/r fra Skien sentrum, inkludert Porsgrunn sentrum: 150 kr",
              "Over 30 og inntil 60 minutter t/r: 250 kr",
              "Over 60 minutter t/r: etter avtale",
            ],
            text: "Alle transportpriser inkluderer bilkostnader, kjøretid og bompenger.",
          },
          {
            heading: "Tillegg ved ferie og helligdager:",
            items: [
              "Offentlige hellig- og høytidsdager og skoleferier, inkludert sommerferien: +100 kr",
            ],
            text: "Ordinære søndager har ikke helligdagstillegg. Skoleferiene følger skoleruta til Skien kommune. Ferie- og helligdagstillegg kombineres ikke.",
          },
        ],
      },
      targetAudience:
        "Perfekt for eiere som trenger dagpass for hunden sin, enten det er noen timer eller hele dagen. Ideelt for hunder som trenger mer oppmerksomhet og omsorg enn ved vanlig hundelufting.",
      benefits: [
        "Fleksibel tidslengde - fra noen timer til hele dagen",
        "Hunden får omsorg og oppmerksomhet mens du er borte",
        "Tydelige priser basert på tidslengde",
        "Rabatt for 2 hunder fra samme husstand",
        "Trygg og pålitelig omsorg",
      ],
      faq: [
        {
          question: "Hvor lenge kan hunden være på dagpass?",
          answer:
            "Dagpass koster 400 kr for inntil 4 timer. Utover 4 timer legges det til 100 kr per påbegynte time. Fra og med 7. time gjelder døgnpasspris.",
        },
        {
          question: "Hva inkluderer dagpass?",
          answer:
            "Dagpass inkluderer omsorg, oppmerksomhet, og tilsyn med hunden mens eier er borte. Tidslengden tilpasses ditt behov.",
        },
        {
          question: "Hva koster det for 2 hunder?",
          answer:
            "For 2 hunder fra samme husstand koster dagpass 600 kr for inntil 4 timer.",
        },
        {
          question: "Hvordan beregnes tillegg for timer over 4 timer?",
          answer:
            "Utover 4 timer legges det til 100 kr per påbegynte time. For eksempel: 5 timer koster 400 kr + 100 kr = 500 kr. Fra og med 7. time gjelder døgnpasspris.",
        },
      ],
      details: [
        {
          title: "Opptil 4 timer",
          description:
            "Standard dagpass på inntil 4 timer for 400 kr.",
        },
        {
          title: "Fleksibel forlengelse",
          description:
            "Utover 4 timer legges det til 100 kr per påbegynte time. Fra og med 7. time gjelder døgnpasspris.",
        },
        {
          title: "Rabatt for flere hunder",
          description:
            "2 hunder fra samme husstand får pris på 600 kr.",
        },
      ],
    },
    {
      id: "dognpass",
      title: "Døgnpass – hjemmebasert",
      description:
        "Hunden bor i mitt hjem og får full omsorg døgnet rundt. Må kunne omgås min 2 år gamle Border Collie Krutt. Nordic Nature-fôr inkludert.",
      image: "/dognpass.jpg",
      price: "750 kr",
      priceNote: "Inntil 24 timer",
      // Priser, betingelser og tillegg gjeldende fra 1. januar 2027
      pricing: {
        blocks: [
          {
            items: [
              "Én hund – inntil 24 timer: 750 kr",
              "To hunder fra samme husstand – inntil 24 timer: 1 200 kr",
              "Ekstra timer: 100 kr per påbegynte time",
              "Fra og med 7. ekstra time beregnes et nytt døgn",
            ],
            text: "Tiden beregnes fra leveringstidspunktet.",
          },
          {
            text: "Jeg tar kun imot én hund om gangen til pass, med unntak av to hunder fra samme husstand etter avtale.",
          },
          {
            heading: "Kjøretillegg ved henting eller levering:",
            items: [
              "Inntil 30 minutter t/r fra Skien sentrum, inkludert Porsgrunn sentrum: 150 kr",
              "Over 30 og inntil 60 minutter t/r: 250 kr",
              "Over 60 minutter t/r: etter avtale",
            ],
            text: "Alle transportpriser inkluderer bilkostnader, kjøretid og bompenger.",
          },
          {
            heading: "Tillegg ved ferie og helligdager:",
            items: [
              "Offentlige hellig- og høytidsdager og skoleferier, inkludert sommerferien: +150 kr per døgn",
              "Jul, romjul og nyttår (24. desember–1. januar): +250 kr per døgn",
              "Påskeferien: +250 kr per døgn",
            ],
            text: "Ordinære søndager har ikke helligdagstillegg. Skoleferiene følger skoleruta til Skien kommune. Ferie- og helligdagstillegg kombineres ikke.",
          },
        ],
      },
      targetAudience:
        "Perfekt for eiere som skal bort i lengre perioder og ønsker at hunden skal bo i et hjemmemiljø. Hunden må kunne omgås andre hunder, spesielt min 2 år gamle Border Collie Krutt.",
      benefits: [
        "Hunden bor i hjemmemiljø i stedet for kennel",
        "Full omsorg døgnet rundt",
        "Nordic Nature-fôr inkludert",
        "Et norsk premiumfôr med høy kvalitet, rikt på protein og omega-3 – for sunn og aktiv hund.",
        "Sosialisering med min Border Collie Krutt",
        "Timepris (100 kr per påbegynte time) gjelder kun timer etter siste avtalte døgn",
      ],
      faq: [
        {
          question: "Hvor lenge kan hunden bo hos deg?",
          answer:
            "Du betaler døgnpris per døgn. Timer utover siste avtalte døgn faktureres med 100 kr per påbegynte time. Fra og med 7. ekstra time beregnes et nytt døgn.",
        },
        {
          question: "Kan flere hunder bo hos deg samtidig?",
          answer:
            "Jeg tar kun imot én hund om gangen til pass, med unntak av to hunder fra samme husstand etter avtale.",
        },
        {
          question: "Hva betyr det at hunden må kunne omgås Krutt?",
          answer:
            "Hunden må kunne omgås min 2 år gamle Border Collie Krutt, da hun også bor i hjemmet mitt. Dette sikrer trygg og positiv sosialisering.",
        },
        {
          question: "Hva inkluderer prisen?",
          answer:
            "Prisen inkluderer omsorg, opphold, og Nordic Nature-fôr. For 2 hunder fra samme husstand koster det 1 200 kr per døgn.",
        },
        {
          question: "Hvordan beregnes tillegg for timer over siste døgn?",
          answer:
            "Ekstra timer koster 100 kr per påbegynte time, regnet fra leveringstidspunktet. Eksempel: 26 timer (ett døgn + 2 timer) blir 750 kr + 200 kr = 950 kr. Fra og med 7. ekstra time beregnes et nytt døgn.",
        },
      ],
      details: [
        {
          title: "Hjemmebasert omsorg",
          description:
            "Hunden bor i mitt hjem og får full omsorg døgnet rundt.",
        },
        {
          title: "Fôr er inkludert i prisen",
          description:
            "Nordic Nature hundefôr er laget i Norge med norske råvarer. Du trenger ikke bekymre deg for mat.",
        },
        {
          title: "Sosialisering",
          description:
            "Hunden får mulighet til å omgås min Border Collie Krutt i et trygt miljø.",
        },
      ],
    },
    {
      id: "hundetrening",
      title: "Privat hundetrening",
      description:
        "Privat hundetrening i ulike miljøer. Ute i miljøer i nærheten av treningslokalet, innendørs treningslokale på 150 kvm, eller ute i 70 kvm inngjerdet bakgård sentrumsnært i Skien.",
      descriptionExtra: trainingIntro,
      showPhilosophy: true,
      image: "/gallery/treningslokale.jpg",
      // Holder banneret på høyre vegg synlig når bildet beskjæres
      imagePosition: "75% center",
      price: "800 kr",
      priceNote: "60 minutter, inkludert kjøring inntil 30 minutter t/r",
      // Priser, betingelser og tillegg gjeldende fra 1. januar 2027
      pricing: {
        blocks: [
          {
            heading: "Privattime – 60 minutter:",
            items: [
              "Inkludert kjøring inntil 30 minutter t/r: 800 kr",
              "Inkludert kjøring over 30 og inntil 60 minutter t/r: 900 kr",
              "Over 60 minutter t/r: etter avtale",
            ],
            text: "Kjøretiden kommer i tillegg til de 60 minuttene, men er inkludert i prisen innenfor de oppgitte kjøregrensene.",
          },
          {
            heading: "Dette inngår i prisen på 800 kr:",
            items: [
              "60 minutter individuell hundetrening.",
              "Kartlegging av hundens utfordringer og behov.",
              "Egen mappe med skriftlig oppsummering av kartleggingen.",
              "Individuelt tilpassede treningsplaner.",
              "Inntil 30 minutter kjøring tur/retur.",
            ],
          },
          {
            text: "Alle transportpriser inkluderer bilkostnader, kjøretid og bompenger.",
          },
          {
            text: "Treningen foregår i mitt treningslokale, utendørs, i relevante miljøer eller hjemme hos kunden etter avtale.",
          },
        ],
      },
      targetAudience:
        "Perfekt for eiere som ønsker personlig tilpasset trening for hunden sin. Ideelt for hunder som trenger spesialisert oppfølging eller eiere som ønsker å lære sammen med hunden sin.",
      benefits: [
        "Personlig tilpasset trening",
        "Fleksible treningslokaler - ute, innendørs, eller hjemme hos deg",
        "150 kvm innendørs treningslokale",
        "70 kvm inngjerdet bakgård sentrumsnært i Skien",
        "Mulighet for trening i ulike miljøer",
      ],
      faq: [
        {
          question: "Hvor lenge varer en treningsøkt?",
          answer:
            "En treningsøkt varer 60 minutter og koster 800 kr, inkludert kjøring inntil 30 minutter t/r.",
        },
        {
          question: "Hvor kan treningen foregå?",
          answer:
            "Treningen kan foregå ute i miljøer i nærheten av treningslokalet, innendørs i 150 kvm treningslokale, eller ute i 70 kvm inngjerdet bakgård sentrumsnært i Skien.",
        },
        {
          question: "Kan jeg få trening hjemme hos meg?",
          answer:
            "Ja, jeg tilbyr også trening hjemme hos kunde. Prisen er 800 kr inkludert kjøring inntil 30 minutter t/r, og 900 kr inkludert kjøring over 30 og inntil 60 minutter t/r. Over 60 minutter t/r avtales prisen.",
        },
        {
          question: "Hva slags trening tilbyr du?",
          answer:
            "Jeg tilbyr privat hundetrening tilpasset ditt og hundens behov. Treningen kan fokusere på grunnleggende lydighet, atferd, eller spesifikke utfordringer.",
        },
      ],
      details: [
        {
          title: "Innendørs treningslokale",
          description:
            "150 kvm treningslokale for trening innendørs uavhengig av vær.",
        },
        {
          title: "Utendørsområder",
          description:
            "70 kvm inngjerdet bakgård sentrumsnært i Skien, eller ute i miljøer i nærheten av treningslokalet.",
        },
        {
          title: "Hjemmetrening",
          description:
            "Mulighet for trening hjemme hos deg. Kjøring inntil 30 minutter t/r er inkludert i prisen på 800 kr.",
        },
      ],
    },
  ],
  /** Vises rett under «Mine tjenester» på prislisten */
  seasonalAddendum: {
    title: "Tillegg ved ferie og helligdager",
    intro:
      "Gjelder fra 1. januar 2027. Skoleferiene følger skoleruta til Skien kommune.",
    blocks: [
      {
        heading:
          "Offentlige hellig- og høytidsdager og skoleferier, inkludert sommerferien",
        lines: [
          "+150 kr per døgn for døgnpass",
          "+100 kr for dagpass og hundelufting",
        ],
      },
      {
        heading: "Jul, romjul og nyttår (24. desember–1. januar)",
        lines: ["+250 kr per døgn for døgnpass"],
      },
      {
        heading: "Påskeferien",
        lines: ["+250 kr per døgn for døgnpass"],
      },
    ],
    footnote:
      "Ordinære søndager har ikke helligdagstillegg. Ferie- og helligdagstillegg kombineres ikke. Tillegg gjelder per døgn, uavhengig av om det er én eller to hunder fra samme husstand.",
  },
};

// About / Om meg Section Data (replaces certifications)
export const aboutData = {
  title: "Om The DogFather",
  logo: "/ohs_logo.png",
  sections: [
    {
      heading: "Faglig bakgrunn",
      paragraphs: [
        "Jeg er utdannet hundetrener og hundeinstruktør ved Oslo Hundeskole.",
        "Jeg har også jobbet som instruktør og gruppeleder under Oslo Hundeskoles Barn og Hund-sommerleir. Gjennom dette arbeidet har jeg fått bred erfaring med ulike hunder, personligheter og behov – og ikke minst viktigheten av å skape trygghet i samspill mellom hund og menneske.",
      ],
    },
    {
      heading: "Hund har vært en naturlig del av livet mitt",
      paragraphs: [
        "For meg handler dette om omsorg, ansvar og ekte engasjement.",
      ],
    },
    {
      heading: "Hundelufting, dagpass, døgnpass og hundetrening",
      paragraphs: [
        "Jeg tilbyr hundelufting, dagpass, hjemmebasert døgnpass og hundetrening.",
        "Hundelufting er en stor del av hverdagen min. Jeg kan etter avtale komme hjem til deg mens du er på jobb, låse meg inn og lufte hunden i dens eget nærområde. Turene tilpasses den enkelte hund – både tempo, lengde og behov.",
        "Dagpass og døgnpass foregår i rolige og trygge omgivelser. På døgnpass bor hunden inne sammen med meg og min Border Collie på 2 år, Krutt. Den blir en del av hverdagen i et hjemlig miljø med trygghet, nærhet og tilstedeværelse.",
        "Hundetrening tilbys som privat veiledning, med fokus på forståelse, samarbeid og trygg utvikling.",
      ],
      linkToServices: true,
    },
    {
      heading: "Målet mitt",
      paragraphs: [
        "Målet mitt er at du skal kunne levere hunden din med god samvittighet og vite at den er godt ivaretatt.",
      ],
    },
    {
      heading: "Gode rammer – inne og ute",
      paragraphs: [
        "Jeg disponerer et innendørs treningslokale i Skien sentrum på 150 kvm, med et inngjerdet uteområde på 70 kvm i direkte tilknytning. Dette gir trygge rammer for aktivitet, lek og tilpasset trening – uansett vær.",
        "Jeg bor i tillegg nær flotte turområder med grus, gress og asfalt, og kjører jevnlig hundene ut i skog og mark for varierte turer. Aktiviteten tilpasses alltid den enkelte hund – både fysisk og mentalt.",
      ],
    },
    {
      heading: "Sikkerhet i alle ledd",
      paragraphs: [
        "Sikkerhet har høy prioritet hos meg.",
        "All transport skjer i svenske krasjtestede MIMsafe Variocage-bur eller med krasjtestet MIMsafe bilsele.",
        "For å sikre et trygt miljø må alle hunder være vaksinert og forsikret for at jeg skal kunne ta dem imot.",
      ],
    },
  ],
  signature: "Will",
};

// Kept for any legacy imports (e.g. qualificationsData)
export const certificationsData = {
  benefits: [] as Array<{ type: "instruktor" | "coach"; titles: string[]; description: string; logo: string }>,
};

// News Section Data (kept for backward compatibility)
export const newsData = {
  articles: [
    {
      id: "1",
      publication: "Telemarksavisa",
      date: "26. september 2023",
      headline: "Will er byens «Dogfather»: – Jeg har dogmobil også",
      excerpt:
        "Will Smith (59) fikk så mange henvendelser om å hjelpe andre som hadde hund at han til slutt bestemte seg for å utdanne seg som hundetrener og hundeinstruktør. Mens utdannelsen pågår, opererer han som hundelufter under navnet «The DogFather».",
      fullText:
        "Will Smith (59) fikk så mange henvendelser om å hjelpe andre som hadde hund at han til slutt bestemte seg for å utdanne seg som hundetrener og hundeinstruktør. Mens utdannelsen pågår, opererer han som hundelufter under navnet «The DogFather».",
      image: "/article2.jpg",
      link: "https://www.ta.no/will-er-byens-dogfather-jeg-har-dogmobil-ogsa/s/5-50-1736689?flexToken=eyJpZCI6IjUtNTAtMTczNjY4OSIsImRhdGUiOiIyMDI2LTAxLTE5IiwidHlwZSI6ImdpZnQifQ.BLMHUmqJVuhfw-cGVLOo8uL-Uq0lKuEsh6dMpOzxb8Q",
    },
    {
      id: "2",
      publication: "Telemarksavisa",
      date: "17. juli 2024",
      headline:
        "Will Smith er hundetrener og helt i hundre: – De er god terapi for meg",
      excerpt:
        "Han kaller seg The Dogfather og er både massør, dj og hundelufter. Nå har han også gått på kurs for å bli hundetrener. – Med min diagnose er de firbeinte god terapi, sier Will Smith.",
      fullText:
        "Han kaller seg The Dogfather og er både massør, dj og hundelufter. Nå har han også gått på kurs for å bli hundetrener. – Med min diagnose er de firbeinte god terapi, sier Will Smith.",
      image: "/article1.jpg",
      link: "https://www.ta.no/will-smith-er-hundetrener-og-helt-i-hundre-de-er-god-terapi-for-meg/s/5-50-1915287?flexToken=eyJpZCI6IjUtNTAtMTkxNTI4NyIsImRhdGUiOiIyMDI2LTAxLTE5IiwidHlwZSI6ImdpZnQifQ.YR6R9uOAxjICtsvAJu--RIY5tgkVzCv63qxvxp7kdu4",
    },
  ],
};

// Qualifications Section Data (combines Certifications and News)
export const qualificationsData = {
  certifications: certificationsData.benefits,
  articles: newsData.articles,
};

// Testimonials Section Data — curated from Google Maps (static)
// Assets live in public/reviews/avatars/ and public/reviews/photos/
export const testimonialsData = {
  testimonials: [
    {
      id: "1",
      name: "Anette Skauen Gundersen",
      role: "Google · for 3 uker siden",
      content:
        "Jeg er kjempefornøyd med kurset og kan virkelig anbefale The DogFather. Vi har fått mange gode og konkrete verktøy som faktisk fungerer i praksis. Jeg merker stor forskjell på Abby, men også på meg selv – jeg har blitt mye tryggere i hvordan jeg skal håndtere ulike situasjoner. Veldig god veiledning underveis, og ting blir forklart på en enkel og forståelig måte. Nå føler jeg at vi har et mye bedre utgangspunkt for å fortsette treningen og vedlikeholde det vi har lært. Tusen takk for et lærerikt og hyggelig kurs!",
      rating: 5,
      image: "/reviews/avatars/2.jpg",
      photos: ["/reviews/photos/2a.jpg", "/reviews/photos/2b.jpg"],
    },
    {
      id: "2",
      name: "Gwen A",
      role: "Google · for 3 uker siden",
      content:
        "Lumo har vært med på hundetreff på tirsdager og dagpass med The DogFather. Anbefales varmt!",
      rating: 5,
      image: "/reviews/avatars/1.jpg",
      photos: ["/reviews/photos/1a.jpg", "/reviews/photos/1b.jpg"],
    },
    {
      id: "3",
      name: "Linn Røyneland",
      role: "Google · for 4 måneder siden",
      content:
        "Vi har vår tredje Rhodesian ridgeback nå. Vi synes det var viktig å komme raskt i gang med trening. Og Halvor og Trym har trent ukentlig med Will over tid. Det har gitt gode resultater. Og vi gleder oss til å fortsette på neste kurs til høsten.",
      rating: 5,
      image: "/reviews/avatars/3.jpg",
      photos: ["/reviews/photos/3a.jpg", "/reviews/photos/3b.jpg"],
    },
    {
      id: "4",
      name: "Anita Moen",
      role: "Google · for 4 måneder siden",
      content:
        "Benny har vært på to dagspass hos Will og vi er kjempefornøyd! Benny kommer nok tilbake for flere turer og sosialisering! Legger ved et par bilder fra dagen i dag.",
      rating: 5,
      image: "/reviews/avatars/4.jpg",
      photos: ["/reviews/photos/4a.jpg", "/reviews/photos/4b.jpg"],
    },
    {
      id: "5",
      name: "oti freg",
      role: "Google · for 6 måneder siden",
      content:
        "Fantastisk hundepasser! Will passet hunden min denne helgen. Han er svært kunnskapsrik og profesjonell. Det føltes veldig trygt å levere fra seg hunden her, og jeg var aldri i tvil om at den var i gode hender. Anbefales på det varmeste!",
      rating: 5,
      image: "/reviews/avatars/5.jpg",
      photos: ["/reviews/photos/5a.jpg", "/reviews/photos/5b.jpg"],
    },
    {
      id: "6",
      name: "Danny Twang",
      role: "Google · for 7 måneder siden",
      content:
        "Vi har brukt Will til både pass av Rolf og hjelp med trening/dressur. Veldig trygg, kunnskapsrik og flink til å lese hund. Vi har fått konkrete råd som fungerer i hverdagen, samt gode anbefalinger på utstyr som passer vår hund. Føler oss alltid trygge når Rolf er der. Anbefales på det varmeste!",
      rating: 5,
      image: "/reviews/avatars/6.jpg",
      photos: ["/reviews/photos/6a.jpg", "/reviews/photos/6b.jpg"],
    },
  ],
};

// FAQ Section Data
export const faqData = {
  items: [
    {
      id: "1",
      question: "Når bør jeg begynne å trene hunden min?",
      answer:
        "Valper kan begynne med grunnleggende trening allerede fra 8 ukers alder. Tidlig trening og sosialisering er avgjørende for å utvikle en godt oppdratt voksen hund. Vi tilbyr spesialiserte valpeprogrammer tilpasset unge hunder.",
    },
    {
      id: "2",
      question: "Hvor lang tid tar treningen?",
      answer:
        "Treningsvarighet varierer avhengig av program og hundens individuelle behov. Grunnleggende lydighet tar vanligvis 6–8 uker, mens videre trening kan ta lengre tid. Vi gir tilpassede tidslinjer under det første møtet.",
    },
    {
      id: "3",
      question: "Tilbyr dere trening hjemme hos meg?",
      answer:
        "Ja, vi tilbyr både trening hjemme hos deg og i treningslokale. Hjemmetrening kan være gunstig for hunder som er mer komfortable i eget miljø, eller for å jobbe med atferd knyttet til hjemmet.",
    },
    {
      id: "4",
      question: "Hvilke metoder bruker dere?",
      answer:
        "Vi bruker positiv forsterkning basert på vitenskapelig forskning. Tilnærmingen vår fokuserer på å belønne ønsket atferd i stedet for å straffe uønsket atferd, og skaper en positiv læringsopplevelse for hunden din.",
    },
    {
      id: "5",
      question: "Kan jeg være med og se på treningsøktene?",
      answer:
        "Absolutt! Vi oppfordrer til at eieren er med og observerer. Vi mener det er viktig at eieren forstår treningsprosessen, slik at dere kan fortsette å styrke atferden hjemme.",
    },
  ],
};

// Education / Utdanning og kompetanse Page Data
export const educationData = {
  title: "Utdanning og kompetanse",
  eyebrow: "Faglig bakgrunn",
  sections: [
    {
      heading: "Hundetrener og instruktørutdanning",
      paragraphs: [
        "Utdanningen omfatter blant annet valpens utvikling, rasekunnskap, etologi, ernæring, helse, førstehjelp, lover og regler, hundens språk og signaler, praktisk trening, aggresjon, test av hund, genetikk samt teoretisk og praktisk eksamen.",
      ],
      diplomas: [
        {
          src: "/utdanning/diploma2.jpg",
          alt: "Diplom fra Oslo Hundeskole – hundetrener og instruktørutdanning",
          title: "Hundetrener- og instruktørutdanning – Oslo Hundeskole",
          description:
            "Gjennomført hundetrener- og instruktørutdanning ved Oslo Hundeskole med bestått teoretisk og praktisk eksamen.",
        },
      ],
    },
    {
      heading: "Videreutdanning",
      paragraphs: [],
      diplomas: [
        {
          src: "/utdanning/diploma1.jpg",
          alt: "Kursbevis – Problemhund hos Rune Moens Hundesenter",
          title: "Problemhund – mentalitet, påvirkninger og rehabilitering",
          description:
            "6-timers fagkurs hos Rune Moens Hundesenter med fokus på forståelse av problematferd og rehabilitering.",
        },
      ],
    },
    {
      heading: "Kontinuerlig faglig utvikling",
      paragraphs: [
        "Jeg legger stor vekt på å holde meg faglig oppdatert gjennom kurs, videreutdanning og praktisk erfaring.",
      ],
    },
  ],
};

// Hvorfor gå på kurs Page Data
export const whyCourseData = {
  title: "Hvorfor gå på kurs hos The DogFather?",
  href: "/hvorfor-kurs",
  paragraphs: [
    "Hos The DogFather får du ikke bare et hundekurs. Du får kunnskap, veiledning og praktiske verktøy du kan ta med deg videre i hverdagen.",
    "Jeg driver The DogFather alene, og derfor møter du meg gjennom hele kurset. Det gir meg mulighet til å bli kjent med deg og hunden din og følge utviklingen deres.",
    "Jeg har maks 6 hunder på hvert kurs. Små grupper er et bevisst valg. Alle skal bli sett og få individuell veiledning.",
    "Kurset går over 3 uker, med 1 teorikveld og 5 praksiskvelder. Vi møtes to ganger i uken, slik at du får mulighet til å trene mellom samlingene og komme tilbake med erfaringer og spørsmål.",
    "By- og miljøtrening er en viktig del av kursopplegget. Her får du veiledning i hvordan øvelsene kan videreføres i miljøer med ulike inntrykk og forstyrrelser, tilpasset kursnivået.",
    "Du får også din egen kursmappe med råd og veiledning, som du kan bruke både under og etter kurset. Før du går hjem fra praksiskveldene, får du skriftlige hjemmeøvelser som jeg gjennomgår sammen med deg.",
    "Hos The DogFather handler det ikke om å få den perfekte hunden. Det handler om å forstå hunden du faktisk har, bygge gode vaner og videreutvikle samarbeidet mellom hund og eier.",
    "Jeg legger vekt på gradvis innlæring og realistiske forventninger. Hundens utvikling vil variere ut fra alder, individuelle egenskaper, tidligere erfaringer og eierens videre trening mellom og etter kurskveldene.",
  ],
  tagline: "Trygghet – Struktur – Relasjon",
  closing: "Det er grunnlaget for alt jeg gjør hos The DogFather.",
};

// Praktisk informasjon som er lik på alle kurssidene
const sharedCourseInfo = [
  {
    label: "Før praksiskveldene",
    value: "Møt opp 15 minutter før praksiskveldene og gå en rolig luftetur med hunden.",
  },
  {
    label: "Regler på kurset",
    value:
      "Flexibånd er ikke tillatt.\nHundene skal ikke hilse på hverandre under kurset.\nTisper i løpetid kan ikke delta.",
  },
  { label: "Kursbevis", value: "Kursbevis etter gjennomført kurs." },
];

// Valpekurs Page Data
export const valpekursData = {
  title: "Valpekurs",
  eyebrow: "Kurs",
  subtitle: "For valper fra 10 uker til 6 måneder",
  badge: "Maks 6 deltakere – alle skal bli sett",
  intro: [
    "Hos The DogFather trener vi i små grupper. Det gir god tid til individuell veiledning og oppfølging, slik at både du og valpen får best mulig utbytte av kurset.",
    "Målet med valpekurset er ikke å skape perfekte hunder, men å gi valp og eier en trygg og god start sammen.",
    "Valpetiden er en viktig periode i hundens liv. Erfaringene valpen får de første månedene, er med på å legge grunnlaget for en trygg, sosial og velfungerende voksen hund.",
    "På valpekurset lærer du hvordan du kan bygge et godt samarbeid med hunden din gjennom positive og belønningsbaserte treningsmetoder. Målet er å skape mestring, gode vaner og en sterk relasjon mellom hund og eier.",
    "Kurset passer for valper fra 10 uker til 6 måneder. Jeg anbefaler at valpen først får litt tid til å bli kjent med sitt nye hjem og sin nye familie før kursstart.",
  ],
  sections: [
    {
      heading: "På valpekurset jobber vi blant annet med",
      listItems: [
        "Kontakt og samarbeid",
        "Belønning og motivasjon",
        "Innkalling",
        "Gå pent i bånd",
        "Sitt og bli",
        "Hilsetrening",
        "Ro og selvkontroll",
        "Håndtering",
        "Sosialisering og miljøtrening",
        "Aktivisering og problemløsning",
      ],
    },
    {
      heading: "Kurset består av",
      listItems: [
        "1 teorikveld",
        "5 praksiskvelder",
        "Kursmappe med teori og nyttig informasjon",
        "Individuell veiledning gjennom hele kurset",
        "Rabattkort med fordeler hos The DogFather sine samarbeidspartnere",
      ],
      paragraphs: [
        "Før deltakerne går hjem fra praksiskveldene, får de skriftlige hjemmeøvelser på papir, som jeg gjennomgår sammen med dem.",
        "Hele familien er hjertelig velkommen til å delta. Barn fra ca. 12 år og oppover kan gjerne være med og delta aktivt i treningen.",
      ],
    },
  ],
  partners: heroData.sponsors,
  practicalInfo: [
    { label: "Kursstart", value: "1. februar 2027" },
    { label: "Tidspunkt", value: "Mandager og onsdager kl. 18.00–19.00" },
    { label: "Oppbygging", value: "2 kvelder i uka – i 3 uker.\n1 teorikveld og 5 praksiskvelder." },
    {
      label: "Teorikveld",
      value:
        "Inntil 2 timer. Holdes hos Lykke Kafé, hvor vi får tilgang til en egen, skjermet del.",
    },
    {
      label: "Praksiskvelder",
      value:
        "60 minutter. Gjennomføres utendørs i Moflata skoles skolegård ved Skien fritidspark. Parkering: Skien Fritidspark.",
    },
    ...sharedCourseInfo,
  ],
  price: "2 450 kr",
  signup: {
    heading: "Påmelding",
    paragraphs: [
      "Påmelding skjer via «Send forespørsel»-skjemaet. I skjemaet velger man «Valpekurs» og fyller inn nødvendig informasjon.",
    ],
  },
};

// Grunnkurs Page Data
export const grunnkursData = {
  title: "Grunnkurs – unghund/voksen",
  eyebrow: "Kurs",
  subtitle: "For hunder fra 4–5 måneder med valpekurs, eller fra 6 måneder uten",
  badge: "Maks 6 deltakere – alle skal bli sett",
  intro: [
    "Hos The DogFather trener vi i små grupper. Det gir god tid til individuell veiledning og oppfølging, slik at både du og hunden din får best mulig utbytte av kurset.",
    "Målet med grunnkurset er ikke å skape perfekte hunder, men å gi hund og eier verktøy som skaper et godt samarbeid og fungerer i hverdagen.",
    "Unghundperioden kan være både spennende og utfordrende. Hunden blir mer selvstendig, tester grenser og påvirkes lettere av omgivelsene. På grunnkurset bygger vi videre på det valpen allerede har lært og utvikler ferdigheter som gjør hverdagen enklere for både hund og eier.",
    "Grunnkurset passer for hunder fra 4–5 måneder som har gjennomført valpekurs, eller fra 6 måneder for hunder uten tidligere valpekurs.",
    "Dette gjør at valper som starter valpekurs ved 10 ukers alder kan fortsette tidligere, samtidig som hunder uten valpekurs fortsatt starter fra 6 måneders alder.",
    "Jeg trener med positive og belønningsbaserte metoder, hvor fokus er på samarbeid, mestring og treningsglede. Målet er å styrke relasjonen mellom hund og eier og gi dere verktøy som varer livet ut.",
  ],
  sections: [
    {
      heading: "På grunnkurset jobber vi blant annet med",
      listItems: [
        "Kontakt og samarbeid",
        "Belønning og motivasjon",
        "Innkalling med økende forstyrrelser",
        "Gå pent i bånd",
        "Sitt, bli og selvkontroll",
        "Passering av mennesker og hunder",
        "Hverdagslydighet",
        "Håndtering",
        "Miljøtrening",
        "Aktivisering og problemløsning",
      ],
    },
    {
      heading: "Kurset består av",
      listItems: [
        "1 teorikveld",
        "5 praksiskvelder",
        "Kursmappe med teori og nyttig informasjon",
        "Individuell veiledning gjennom hele kurset",
        "Rabattkort med fordeler hos The DogFather sine samarbeidspartnere",
      ],
      paragraphs: [
        "Før deltakerne går hjem fra praksiskveldene, får de skriftlige hjemmeøvelser på papir, som jeg gjennomgår sammen med dem.",
        "Hele familien er hjertelig velkommen til å delta. Barn fra ca. 12 år og oppover kan gjerne være med og delta aktivt i treningen.",
      ],
    },
  ],
  partners: heroData.sponsors,
  practicalInfo: [
    { label: "Kursstart", value: "2. februar 2027" },
    { label: "Tidspunkt", value: "Tirsdager og torsdager kl. 18.00–19.00" },
    { label: "Oppbygging", value: "2 kvelder i uka – i 3 uker.\n1 teorikveld og 5 praksiskvelder." },
    {
      label: "Teorikveld",
      value:
        "Inntil 2 timer. Holdes hos Lykke Kafé, hvor vi får tilgang til en egen, skjermet del.",
    },
    {
      label: "Praksiskvelder",
      value:
        "60 minutter. Gjennomføres utendørs i Moflata skoles skolegård ved Skien fritidspark. Parkering: Skien Fritidspark.",
    },
    ...sharedCourseInfo,
  ],
  price: "2 450 kr",
  priceDiscount:
    "Tidligere deltakere på valpekurs eller grunnkurs hos The DogFather får 300 kr i rabatt. Kurspris med rabatt: 2 150 kr.",
  signup: {
    heading: "Påmelding",
    paragraphs: [
      "Påmelding skjer via «Send forespørsel»-skjemaet. I skjemaet velger man «Grunnkurs» og fyller inn nødvendig informasjon.",
    ],
  },
};

// Videregående kurs Page Data
export const videregaendeKursData = {
  title: "Videregående kurs – unghund/voksen",
  eyebrow: "Kurs",
  subtitle: "For hunder som har gjennomført grunnkurs eller har tilsvarende ferdigheter",
  badge: "Maks 6 deltakere – alle skal bli sett",
  intro: [
    "Hos The DogFather foregår treningen i små grupper. Det gir god tid til individuell veiledning og oppfølging, slik at både du og hunden din får best mulig utbytte av kurset.",
    "Målet med videregående kurs er å videreutvikle samarbeidet mellom hund og eier, lære nye ferdigheter og gjøre allerede innlærte øvelser mer stabile i krevende hverdagssituasjoner.",
    "Det er stor forskjell på å mestre en øvelse på en rolig treningsplass og å mestre den i et miljø med mennesker, hunder, trafikk, lyder og andre forstyrrelser.",
    "På videregående kurs bygger jeg videre på ferdighetene fra grunnkurset, samtidig som jeg introduserer nye øvelser. Vanskelighetsgraden økes gradvis gjennom større avstand, lengre varighet og økende forstyrrelser.",
    "To av praksiskveldene gjennomføres i aktive og trafikkerte miljøer, hvor hund og eier får praktisk erfaring med å håndtere situasjoner de møter i hverdagen.",
    "Jeg trener med positive og belønningsbaserte metoder, hvor fokus er på samarbeid, mestring, presisjon og treningsglede.",
  ],
  sections: [
    {
      heading: "På videregående kurs jobber vi blant annet med",
      listItems: [
        "Videreutvikling av kontakt og samarbeid",
        "Posisjonstrening – plass (utgangsstilling), foran og mellom",
        "Gå fot med kontakt, retningsendringer, temposkifter og stopp",
        "Avstandskommandering – sitt, dekk og stå",
        "Innkalling med større avstand og økende forstyrrelser",
        "Innkalling forbi forstyrrelser",
        "Sitt, dekk og bli med økt avstand og varighet",
        "Passering av mennesker og hunder i mer krevende miljøer",
        "Selvkontroll og impulskontroll",
        "Ro og avkobling i aktive miljøer",
        "Videreutvikling av belønning og motivasjon",
        "Sammensetting av flere kommandoer og øvelser",
        "Problemløsning og kroppskontroll",
        "Praktisk bruk av innlærte ferdigheter i ulike miljøer",
      ],
    },
    {
      heading: "Kurset består av",
      listItems: [
        "1 teorikveld",
        "3 praksiskvelder på ordinær treningsplass",
        "2 praksiskvelder i aktive og trafikkerte miljøer",
        "Kursmappe med teori og nyttig informasjon",
        "Individuell veiledning gjennom hele kurset",
        "Rabattkort med fordeler hos The DogFathers samarbeidspartnere",
      ],
      paragraphs: [
        "Før deltakerne går hjem fra praksiskveldene, får de skriftlige hjemmeøvelser på papir, som jeg gjennomgår sammen med dem.",
        "Hele familien er hjertelig velkommen til å delta. Barn fra 12 år og oppover kan gjerne være med og delta aktivt i treningen.",
      ],
    },
  ],
  partners: heroData.sponsors,
  practicalInfo: [
    { label: "Kursstart", value: "13. april 2027" },
    { label: "Periode", value: "13.–29. april 2027" },
    { label: "Tidspunkt", value: "Tirsdager og torsdager kl. 18.00–19.00" },
    { label: "Oppbygging", value: "2 kvelder i uka – i 3 uker.\n1 teorikveld og 5 praksiskvelder." },
    {
      label: "Teorikveld",
      value:
        "Inntil 2 timer. Gjennomføres i mitt eget teorilokale i Nedre Hjellegate 18 i Skien.",
    },
    { label: "Kursplass", value: "Moflata skole ved Skien Fritidspark." },
    {
      label: "Praksiskvelder",
      value:
        "60 minutter per kurskveld. Tre praksiskvelder gjennomføres på kursplassen. To praksiskvelder gjennomføres i aktive miljøer med mennesker, trafikk og andre naturlige forstyrrelser.",
    },
    {
      label: "Forkunnskaper",
      value:
        "Gjennomført grunnkurs hos The DogFather eller en annen hundeskole, eventuelt tilsvarende ferdigheter.",
    },
    ...sharedCourseInfo,
  ],
  price: "2 450 kr",
  priceDiscount:
    "Tidligere deltakere på valpekurs eller grunnkurs hos The DogFather får 300 kr i rabatt. Kurspris med rabatt: 2 150 kr.",
  signup: {
    heading: "Påmelding",
    paragraphs: [
      "Påmelding skjer via «Send forespørsel»-skjemaet. I skjemaet velger man «Videregående kurs – unghund/voksen» og fyller inn nødvendig informasjon.",
    ],
  },
};

// Tur og hundekafé Section Data
export const dogCafeData = {
  title: "Tur og hundekafé",
  text: "Oppstart etter juleferien: søndag 10. januar 2027 kl. 12.00.",
  info: "Informasjon om kommende turer finner du i Facebook-gruppen.",
  linkText: "Gå til Facebook-gruppen",
  href: "https://www.facebook.com/groups/4018715945096958/",
};

// Footer Section Data
export const footerData = {
  facebook: "https://www.facebook.com/profile.php?id=61550517126976&mibextid=wwXIfr&rdid=hISnmbXmP0gKj17C",
  instagram: "https://www.instagram.com/thedogfatherskien/",
  tiktok: "https://tiktok.com/@willsmith57914",
  phone: "97 41 54 14",
  email: "will@thedogfather.no",
  address: "Nedre Hjellegate 18, 3724 Skien",
  /** Åpningstider, én linje per element. Vises i bunnteksten når listen ikke er tom. */
  openingHours: ["Døgnåpent, alle dager i uken (24/7)."],
  visitNote:
    "Alle nye forespørsler sendes via forespørselsskjemaet på nettsiden. Besøk, konsultasjoner, levering og henting av hund skjer kun etter forhåndsavtale.",
  /** Google Maps / business search URL for directions and reviews. Points to Google search for The DogFather Skien. */
  googleMapsUrl: "https://www.google.com/search?q=The+DogFather+Skien",
};
