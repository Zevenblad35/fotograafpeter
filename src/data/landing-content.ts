// Uitgebreide, unieke inhoud per landingspagina.
// Een slug die hier staat krijgt een eigen samenvatting, eigen secties en een eigen FAQ.
// Slugs die hier niet staan gebruiken de standaardopbouw van de template.
//
// Regels voor deze teksten:
// - Alleen feiten die kloppen (bedrijfsgegevens, diensten, levering, geografie).
// - Geen tekst die op een andere pagina staat.
// - Geen concurrenten noemen.

export interface LandingSection {
  h2: string;
  body?: string[];
  list?: string[];
  after?: string[];
}

export interface LandingContent {
  summary: string;
  sections: LandingSection[];
  faqTitle: string;
  faq: { question: string; answer: string }[];
}

export const landingContent: Record<string, LandingContent> = {
  // ------------------------------------------------------------------
  'fotograaf-nijverdal': {
    summary:
      '<strong>Fotograaf Peter</strong> is het fotografiebedrijf van Peter Rutgers, gevestigd aan de Zevenblad 35 in Nijverdal (gemeente Hellendoorn, Twente). Sinds 2024 fotografeert hij uitsluitend voor ondernemers, mkb-bedrijven en organisaties: bedrijfsfotografie, personal branding, reclamefotografie en evenementen.',
    sections: [
      {
        h2: 'Een zakelijke fotograaf in Nijverdal',
        body: [
          'Fotograaf Peter richt zich alleen op zakelijke opdrachten. Geen bruiloften, gezinsshoots of particuliere portretten, maar beelden die bedrijven gebruiken op hun website, op LinkedIn, bij vacatures en in hun marketing.',
          'Peter Rutgers woont en werkt in Nijverdal. Fotografie begon voor hem als interesse in echte momenten en echte mensen. Sinds 2024 is het onder de naam Fotograaf Peter zijn vak.',
        ],
      },
      {
        h2: 'Vier soorten opdrachten',
        list: [
          '<a href="/bedrijfsfotografie/" class="link-inline">Bedrijfsfotografie</a>: medewerkers, werkplek en werkprocessen, gefotografeerd op de eigen locatie van het bedrijf.',
          '<a href="/personal-branding/" class="link-inline">Personal branding</a>: een portretserie van ondernemers en zzp\'ers voor hun website en LinkedIn.',
          '<a href="/reclamefotografie/" class="link-inline">Reclamefotografie</a>: producten, gerechten, interieurs en campagnebeeld.',
          '<a href="/landingspaginas/evenementenfotograaf-twente/" class="link-inline">Evenementenfotografie</a>: openingen, jubilea, bijeenkomsten en sportevenementen.',
        ],
        after: [
          'Per dienst staat er voor Nijverdal een aparte pagina met meer uitleg: <a href="/landingspaginas/bedrijfsfotograaf-nijverdal/" class="link-inline">bedrijfsfotograaf</a>, <a href="/landingspaginas/personal-branding-fotograaf-nijverdal/" class="link-inline">personal branding fotograaf</a> en <a href="/landingspaginas/reclamefotograaf-nijverdal/" class="link-inline">reclamefotograaf</a>.',
        ],
      },
      {
        h2: 'Bereikbaarheid en openingstijden',
        body: [
          'De uitvalsbasis is Zevenblad 35, 7443 LZ Nijverdal. Van dinsdag tot en met vrijdag ben ik bereikbaar tussen 09:00 en 17:00. Op maandag en zondag ben ik gesloten. Op zaterdag kan een shoot op afspraak.',
          'De meeste opdrachten fotografeer ik bij de opdrachtgever zelf. Daar staan de werkplek, het team en de producten in hun echte omgeving.',
        ],
      },
      {
        h2: 'Foto, film en online bij één persoon',
        body: [
          'Naast Fotograaf Peter heeft Peter Rutgers twee andere labels. Via <a href="https://www.peterrutgersmedia.nl" rel="noopener" class="link-inline">Peter Rutgers Media</a> helpt hij ondernemers met social media beheer, websites, online vindbaarheid en contentstrategie. Onder de naam <a href="https://thebountyhunter.nl" rel="noopener" class="link-inline">The Bounty Hunter</a> maakt hij film, van korte content tot cinematografische producties.',
          'Heeft een bedrijf in Nijverdal naast foto\'s ook video nodig, of hulp om de beelden online in te zetten, dan kan dat bij hetzelfde aanspreekpunt.',
        ],
      },
    ],
    faqTitle: 'Veelgestelde vragen over Fotograaf Peter in Nijverdal',
    faq: [
      {
        question: 'Fotografeert Fotograaf Peter ook particulieren in Nijverdal?',
        answer: 'Nee. Fotograaf Peter werkt alleen voor bedrijven, ondernemers en organisaties. Bruiloften, gezinsfoto\'s en andere particuliere shoots vallen buiten het aanbod.',
      },
      {
        question: 'Kan ik op zaterdag een fotoshoot plannen?',
        answer: 'Ja, op zaterdag werk ik op afspraak. Dat is handig voor evenementen in het weekend of voor ondernemers die doordeweeks volgeboekt zijn.',
      },
      {
        question: 'Maakt Fotograaf Peter ook video?',
        answer: 'Film en video lopen via <a href="https://thebountyhunter.nl" rel="noopener" class="link-inline">The Bounty Hunter</a>, het filmlabel van Peter Rutgers. Heb je zowel foto als video nodig, geef dat aan bij je aanvraag.',
      },
      {
        question: 'Hoe snel krijg ik antwoord op een aanvraag?',
        answer: 'Binnen één werkdag. Bel <a href="tel:+31851155136" class="link-inline">085 115 5136</a> of mail naar <a href="mailto:peter@fotograafpeter.nl" class="link-inline">peter@fotograafpeter.nl</a>.',
      },
    ],
  },

  // ------------------------------------------------------------------
  'bedrijfsfotograaf-nijverdal': {
    summary:
      'Bedrijfsfotografie in Nijverdal door Fotograaf Peter (Peter Rutgers): een shoot op de eigen locatie van het bedrijf, met portretten, werkplek en werkprocessen. Een dagdeel levert standaard 25 tot 40 bewerkte foto\'s op, een hele dag 60 tot 100. Levering binnen 10 werkdagen via een online galerij.',
    sections: [
      {
        h2: 'Wat er op de foto komt',
        body: [
          'Een bedrijfsshoot laat zien hoe het er bij jullie echt aan toe gaat. Wat we vastleggen hangt af van het bedrijf, maar meestal is het een mix van:',
        ],
        list: [
          'zakelijke portretten van medewerkers, in één stijl zodat ze naast elkaar op de website passen',
          'de werkplek: kantoor, werkplaats, winkel of productieruimte',
          'mensen aan het werk, tijdens hun gewone taken',
          'teamfoto\'s',
          'producten of projecten in hun eigen omgeving',
          'bedrijfsmomenten zoals een opening of jubileum',
        ],
      },
      {
        h2: 'Wat je krijgt',
        body: [
          'Bij een shoot van een dagdeel lever ik standaard 25 tot 40 bewerkte foto\'s, bij een hele dag 60 tot 100. Elke foto is geselecteerd en nabewerkt, in de beeldverhoudingen die je nodig hebt: staand voor LinkedIn, liggend voor de website, vierkant voor social media.',
          'Binnen 10 werkdagen na de shoot staat alles in een online galerij, waaruit je de bestanden downloadt.',
        ],
      },
      {
        h2: 'Waar je de foto\'s voor mag gebruiken',
        body: [
          'Je krijgt een ruim gebruiksrecht voor je website, social media, advertenties, drukwerk en interne communicatie. Dus ook voor een vacature op je eigen site of een bericht op LinkedIn. Voor een landelijke campagne of buitenreclame maken we vooraf aparte afspraken.',
        ],
      },
      {
        h2: 'Zo bereid je de shoot voor',
        body: ['Een goede voorbereiding scheelt tijd op de dag zelf. Wat helpt:'],
        list: [
          'een lijstje van wie er op de foto moet en wanneer die mensen er zijn',
          'weten waar de foto\'s terechtkomen, zodat de juiste beeldverhoudingen erbij zitten',
          'ruimtes die opgeruimd zijn, zonder dat alles er opgepoetst uitziet',
          'werk dat gewoon doorloopt, zodat er echte werksituaties te fotograferen zijn',
        ],
        after: ['Dit stemmen we vooraf kort af, telefonisch of bij jullie op locatie.'],
      },
    ],
    faqTitle: 'Vragen over bedrijfsfotografie in Nijverdal',
    faq: [
      {
        question: 'Moet het werk stilliggen tijdens de shoot?',
        answer: 'Nee. Foto\'s van mensen die gewoon aan het werk zijn laten juist zien hoe het bij jullie gaat. Alleen voor portretten en een teamfoto vraag ik medewerkers om een paar minuten vrij te maken.',
      },
      {
        question: 'Wat is het verschil tussen een dagdeel en een hele dag?',
        answer: 'De tijd en dus het aantal beelden: 25 tot 40 bewerkte foto\'s bij een dagdeel, 60 tot 100 bij een hele dag. Een dagdeel past bij een kleiner bedrijf of een afgebakende vraag, zoals nieuwe portretten. Een hele dag past bij een bedrijf met meerdere afdelingen.',
      },
      {
        question: 'Hoe wordt een bedrijfsshoot geprijsd?',
        answer: 'Per dagdeel of per dag, inclusief nabewerking. Vooraf ontvang je een offerte met tijd, levering en prijs.',
      },
      {
        question: 'Werk je ook voor bedrijven buiten Nijverdal?',
        answer: 'Ja, in heel Twente en Overijssel. Zie <a href="/landingspaginas/bedrijfsfotograaf-twente/" class="link-inline">bedrijfsfotograaf Twente</a> en <a href="/landingspaginas/bedrijfsfotograaf-overijssel/" class="link-inline">bedrijfsfotograaf Overijssel</a>.',
      },
    ],
  },

  // ------------------------------------------------------------------
  'personal-branding-fotograaf-nijverdal': {
    summary:
      'Personal branding fotografie in Nijverdal door Fotograaf Peter: een portretsessie voor ondernemers, zzp\'ers en experts die zelf het gezicht van hun bedrijf zijn. Je ontvangt standaard 15 tot 25 bewerkte beelden in verschillende beeldverhoudingen, voor website, LinkedIn en social media. Personal branding heeft een vast pakkettarief.',
    sections: [
      {
        h2: 'Meer dan een profielfoto',
        body: [
          'Een profielfoto is één beeld van je gezicht. Personal branding is een serie die laat zien wie je bent en wat je doet: een portret van dichtbij, maar ook foto\'s waarop je aan het werk bent, in gesprek bent of op de plek staat waar je werk zich afspeelt.',
          'Met zo\'n serie vul je een website en kun je lange tijd posten zonder steeds dezelfde foto te gebruiken.',
        ],
      },
      {
        h2: 'Voor wie het bedoeld is',
        list: [
          'zzp\'ers en freelancers, zoals coaches, consultants, designers en therapeuten',
          'sprekers en experts die op een podium, in een podcast of in de media verschijnen',
          'eigenaren van kleinere bedrijven die zelf het uithangbord zijn',
          'schrijvers en makers die portretten nodig hebben bij hun werk of voor de pers',
        ],
      },
      {
        h2: 'Wat de serie bevat',
        body: [
          'Standaard 15 tot 25 bewerkte foto\'s, met variatie in afstand en situatie: close-up, half lichaam, sfeerbeelden en foto\'s waarop je met je vak bezig bent. Je krijgt elk beeld in meerdere formaten, zoals een staande uitsnede voor je LinkedIn-profiel, een brede voor de kop van je website en een vierkante voor Instagram.',
        ],
      },
      {
        h2: 'De locatie bepaalt het verhaal',
        body: [
          'Waar we fotograferen hangt af van wat je wilt uitstralen. Je eigen werkplek laat zien hoe je werkt. Een buitenlocatie geeft rust en ruimte, en vanuit Nijverdal is de Sallandse Heuvelrug dichtbij. Binnen en buiten combineren in één sessie kan ook.',
        ],
      },
      {
        h2: 'Na de shoot',
        body: [
          'Wil je hulp bij het gebruiken van de foto\'s, dan kan dat via <a href="https://www.peterrutgersmedia.nl" rel="noopener" class="link-inline">Peter Rutgers Media</a>, het bedrijf waarmee Peter ondernemers helpt met social media beheer, websites en online vindbaarheid.',
        ],
      },
    ],
    faqTitle: 'Vragen over personal branding fotografie in Nijverdal',
    faq: [
      {
        question: 'Ik sta niet graag op de foto. Is personal branding dan iets voor mij?',
        answer: 'Ja. Ik werk zonder standaardposes. Door je te fotograferen terwijl je met je werk bezig bent of in gesprek bent, ontstaan foto\'s waarop je er natuurlijk uitziet.',
      },
      {
        question: 'Wat trek ik aan?',
        answer: 'Kleding waarin je ook bij klanten of op je werk verschijnt. Neem eventueel een tweede outfit mee voor variatie. Effen stoffen werken op foto meestal beter dan drukke prints of fijne ruitjes.',
      },
      {
        question: 'Wat kost een personal branding shoot?',
        answer: 'Personal branding heeft een vast pakkettarief. Via het <a href="/contact/" class="link-inline">contactformulier</a> of telefonisch krijg je het actuele tarief en wat er in het pakket zit.',
      },
    ],
  },

  // ------------------------------------------------------------------
  'reclamefotograaf-nijverdal': {
    summary:
      'Reclamefotografie in Nijverdal door Fotograaf Peter: productfotografie, foodfotografie, interieur- en vastgoedfotografie en campagnebeeld voor bedrijven en merken. Voor webshop, menukaart, advertenties en drukwerk, met een ruim gebruiksrecht en levering binnen 10 werkdagen.',
    sections: [
      {
        h2: 'Vier richtingen binnen reclamefotografie',
        list: [
          '<strong>Productfotografie</strong>: pakshots op een egale achtergrond en sfeerbeelden van het product in gebruik, voor webshops, verkoopplatforms en catalogi.',
          '<strong>Foodfotografie</strong>: gerechten en dranken voor menukaart, website, social media en verpakking.',
          '<strong>Interieur en vastgoed</strong>: kantoren, winkels, horeca en panden, met licht en lijnen die kloppen.',
          '<strong>Campagnebeeld</strong>: beelden rond één concept voor advertenties, drukwerk of buitenreclame.',
        ],
      },
      {
        h2: 'Reclamefotografie of bedrijfsfotografie?',
        body: [
          'Bedrijfsfotografie laat zien wie een bedrijf is: mensen, werkplek, werkwijze. Reclamefotografie draait om wat een bedrijf verkoopt. Het doel is dat een product of gerecht er zo uitziet dat iemand het wil hebben, en dat vraagt meer aandacht voor styling, licht en details.',
          'Heb je beide nodig, dan stemmen we dat samen af. Meer over de andere kant lees je op <a href="/landingspaginas/bedrijfsfotograaf-nijverdal/" class="link-inline">bedrijfsfotograaf Nijverdal</a>.',
        ],
      },
      {
        h2: 'Wat ik van je nodig heb',
        list: [
          'de producten, schoon en onbeschadigd, of gerechten die vers bereid kunnen worden',
          'waar de foto\'s terechtkomen: webshop, verkoopplatform, menukaart, advertentie of drukwerk',
          'de uitstraling die bij je merk past, eventueel met voorbeelden die je aanspreken',
          'eventuele eisen van een verkoopplatform voor formaat of achtergrond',
        ],
      },
      {
        h2: 'Gebruik van de beelden',
        body: [
          'Je krijgt een ruim gebruiksrecht voor website, social media, advertenties en drukwerk. Gaat een beeld naar een landelijke campagne of op een billboard, dan leggen we de licentie daarvoor vooraf apart vast.',
        ],
      },
    ],
    faqTitle: 'Vragen over reclamefotografie in Nijverdal',
    faq: [
      {
        question: 'Fotografeer je producten op een witte achtergrond?',
        answer: 'Ja, pakshots op een egale achtergrond horen bij productfotografie. Daarnaast maak ik sfeerbeelden waarop het product in gebruik of in een passende omgeving te zien is.',
      },
      {
        question: 'Kan foodfotografie in mijn eigen zaak?',
        answer: 'Ja, op locatie in je eigen keuken of restaurant. Dan komen gerechten vers op tafel en zit de sfeer van je zaak in het beeld.',
      },
      {
        question: 'Hoe snel heb ik de foto\'s?',
        answer: 'Binnen 10 werkdagen na de shoot. Gaat het om een lancering of campagne met een vaste datum, geef dat bij je aanvraag aan.',
      },
    ],
  },

  // ------------------------------------------------------------------
  'fotograaf-hellendoorn': {
    summary:
      'Fotograaf Peter is gevestigd in Nijverdal, de grootste kern van de gemeente Hellendoorn. Vanuit daar fotografeert Peter Rutgers voor bedrijven en organisaties in alle kernen van de gemeente: Hellendoorn, Nijverdal, Daarle, Daarlerveen en Haarle. De diensten zijn bedrijfsfotografie, personal branding, reclamefotografie en evenementenfotografie.',
    sections: [
      {
        h2: 'De gemeente Hellendoorn',
        body: [
          'Hellendoorn is de naam van een dorp en van de gemeente waar dat dorp bij hoort. Tot de gemeente behoren de kernen Hellendoorn, Nijverdal, Daarle, Daarlerveen en Haarle. De gemeente ligt in het westen van Twente, tegen de Sallandse Heuvelrug.',
          'Mijn uitvalsbasis aan de Zevenblad in Nijverdal ligt dus in dezelfde gemeente als de bedrijven waar ik hier voor werk.',
        ],
      },
      {
        h2: 'Fotografie per dienst in Hellendoorn',
        list: [
          '<a href="/landingspaginas/bedrijfsfotograaf-hellendoorn/" class="link-inline">Bedrijfsfotograaf Hellendoorn</a>: medewerkers, werkplek en werkprocessen.',
          '<a href="/landingspaginas/personal-branding-fotograaf-hellendoorn/" class="link-inline">Personal branding fotograaf Hellendoorn</a>: portretseries voor ondernemers en zzp\'ers.',
          '<a href="/landingspaginas/reclamefotograaf-hellendoorn/" class="link-inline">Reclamefotograaf Hellendoorn</a>: producten, food, interieur en campagnebeeld.',
          '<a href="/landingspaginas/evenementenfotograaf-twente/" class="link-inline">Evenementenfotografie</a>: lanceringen, bedrijfsfeesten en sportwedstrijden in de gemeente.',
        ],
      },
      {
        h2: 'Verenigingen en organisaties',
        body: [
          'Naast bedrijven fotografeer ik voor sportclubs, verenigingen en andere organisaties: teamfoto\'s, wedstrijden, toernooien en jubilea. Peter traint zelf Brazilian Jiu-Jitsu bij Vechtsport Vereniging Reggedal in Nijverdal.',
        ],
      },
    ],
    faqTitle: 'Vragen over fotografie in de gemeente Hellendoorn',
    faq: [
      {
        question: 'Is Fotograaf Peter gevestigd in de gemeente Hellendoorn?',
        answer: 'Ja. De uitvalsbasis is Zevenblad 35 in Nijverdal, en Nijverdal hoort bij de gemeente Hellendoorn.',
      },
      {
        question: 'Werk je ook in Daarle, Daarlerveen en Haarle?',
        answer: 'Ja, in alle kernen van de gemeente Hellendoorn.',
      },
      {
        question: 'Fotografeer je ook voor sportverenigingen?',
        answer: 'Ja. Sport en verenigingen horen bij mijn werk, bijvoorbeeld voor teamfoto\'s, wedstrijden en jubilea.',
      },
    ],
  },

  // ------------------------------------------------------------------
  'fotograaf-twente': {
    summary:
      'Fotograaf Peter is een zakelijk fotograaf uit Nijverdal die in heel Twente werkt. Peter Rutgers verzorgt bedrijfsfotografie, personal branding, reclamefotografie en evenementenfotografie voor ondernemers, mkb-bedrijven en organisaties in de veertien Twentse gemeenten.',
    sections: [
      {
        h2: 'Werkgebied: de veertien Twentse gemeenten',
        body: ['Twente bestaat uit veertien gemeenten. Ik werk in alle veertien:'],
        list: [
          'Almelo, Borne, Dinkelland, Enschede, Haaksbergen, Hellendoorn en Hengelo',
          'Hof van Twente, Losser, Oldenzaal, Rijssen-Holten, Tubbergen, Twenterand en Wierden',
        ],
        after: [
          'Nijverdal ligt in het westen van Twente, aan de grens met Salland. Opdrachten in de rest van de provincie staan op <a href="/landingspaginas/fotograaf-overijssel/" class="link-inline">fotograaf Overijssel</a>.',
        ],
      },
      {
        h2: 'Diensten in Twente',
        list: [
          '<a href="/landingspaginas/bedrijfsfotograaf-twente/" class="link-inline">Bedrijfsfotograaf Twente</a>',
          '<a href="/landingspaginas/personal-branding-fotograaf-twente/" class="link-inline">Personal branding fotograaf Twente</a>',
          '<a href="/landingspaginas/reclamefotograaf-twente/" class="link-inline">Reclamefotograaf Twente</a>',
          '<a href="/landingspaginas/productfotograaf-twente/" class="link-inline">Productfotograaf Twente</a>',
          '<a href="/landingspaginas/linkedin-fotograaf-twente/" class="link-inline">LinkedIn-fotograaf Twente</a>',
          '<a href="/landingspaginas/evenementenfotograaf-twente/" class="link-inline">Evenementenfotograaf Twente</a>',
        ],
      },
      {
        h2: 'Pagina\'s per plaats',
        body: [
          '<a href="/landingspaginas/fotograaf-almelo/" class="link-inline">Almelo</a> · <a href="/landingspaginas/fotograaf-hengelo/" class="link-inline">Hengelo</a> · <a href="/landingspaginas/fotograaf-enschede/" class="link-inline">Enschede</a> · <a href="/landingspaginas/fotograaf-rijssen/" class="link-inline">Rijssen</a> · <a href="/landingspaginas/fotograaf-holten/" class="link-inline">Holten</a> · <a href="/landingspaginas/fotograaf-wierden/" class="link-inline">Wierden</a> · <a href="/landingspaginas/fotograaf-hellendoorn/" class="link-inline">Hellendoorn</a> · <a href="/landingspaginas/fotograaf-nijverdal/" class="link-inline">Nijverdal</a>',
        ],
      },
      {
        h2: 'Eén fotograaf voor meerdere vestigingen',
        body: [
          'Heeft een bedrijf vestigingen in verschillende Twentse plaatsen, dan kan één fotograaf ze allemaal fotograferen. De beelden krijgen zo dezelfde stijl en passen op de website en in de communicatie bij elkaar.',
          'Ik kom zelf uit deze regio en ken de omgeving en de mensen. Dat maakt samenwerken vaak makkelijker en persoonlijker.',
        ],
      },
    ],
    faqTitle: 'Vragen over fotografie in Twente',
    faq: [
      {
        question: 'In welke delen van Twente werk je?',
        answer: 'In heel Twente, in alle veertien gemeenten. De uitvalsbasis is Nijverdal, in het westen van de regio.',
      },
      {
        question: 'Kun je meerdere vestigingen van één bedrijf fotograferen?',
        answer: 'Ja. Bij bedrijven met vestigingen in verschillende Twentse plaatsen voer ik de hele opdracht uit, zodat de foto\'s dezelfde stijl hebben.',
      },
      {
        question: 'Hoe vraag ik een offerte aan?',
        answer: 'Via het <a href="/contact/" class="link-inline">contactformulier</a>, per mail naar <a href="mailto:peter@fotograafpeter.nl" class="link-inline">peter@fotograafpeter.nl</a> of telefonisch via 085 115 5136. Je krijgt binnen één werkdag antwoord.',
      },
    ],
  },
};
