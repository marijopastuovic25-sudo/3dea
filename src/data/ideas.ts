import type { CategoryMeta, Idea } from '../types';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'fitness',
    label: 'Fitnes',
    shortLabel: 'Fitnes',
    accent: '#34d399',
    softBg: 'rgba(52, 211, 153, 0.14)'
  },
  {
    id: 'home',
    label: 'Dom i okućnica',
    shortLabel: 'Dom',
    accent: '#fbbf24',
    softBg: 'rgba(251, 191, 36, 0.14)'
  },
  {
    id: 'mindset',
    label: 'Pozitivno razmišljanje',
    shortLabel: 'Um',
    accent: '#60a5fa',
    softBg: 'rgba(96, 165, 250, 0.14)'
  },
  {
    id: 'travel',
    label: 'Putovanja',
    shortLabel: 'Putovanja',
    accent: '#38bdf8',
    softBg: 'rgba(56, 189, 248, 0.14)'
  },
  {
    id: 'social',
    label: 'Druženje',
    shortLabel: 'Druženje',
    accent: '#fb923c',
    softBg: 'rgba(251, 146, 60, 0.14)'
  }
];

export const CATEGORY_MAP: Record<string, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c])
);

export const IDEAS: Idea[] = [
  // ================= FITNES (32 ideje) =================
  {
    id: 'fit-01',
    category: 'fitness',
    title: 'Izlazak sunca u pokretu',
    description: 'Navij alarm pola sata ranije i prošeći susjedstvom uz jutarnje svjetlo. Bez slušalica, samo obrati pažnju na ritam koraka i mirise jutra.',
    duration: '1 dan'
  },
  {
    id: 'fit-02',
    category: 'fitness',
    title: 'Izazov 10.000 koraka novom rutom',
    description: 'Prošeći ulicama ili stazama kojima nikad nisi prošao i skupi 10.000 koraka. Svako skretanje biraj po osjećaju kao mali gradski istraživač.',
    duration: '1 dan'
  },
  {
    id: 'fit-03',
    category: 'fitness',
    title: 'Jutarnje istezanje od 10 minuta',
    description: 'Tri dana zaredom započni jutro laganim istezanjem leđa, ramena i kukova čim ustaneš. Tijelo će ti zahvaliti lakoćom već prvog dana.',
    duration: '3 dana'
  },
  {
    id: 'fit-04',
    category: 'fitness',
    title: 'Plesni trening u dnevnoj sobi',
    description: 'Pusti tri omiljene energične pjesme i pleši punom snagom kao da te nitko ne gleda. Najbrži recept za kardio i osmijeh od uha do uha.',
    duration: '1 dan'
  },
  {
    id: 'fit-05',
    category: 'fitness',
    title: 'Isprobaj novu sportsku disciplinu',
    description: 'Rezerviraj probni sat nečeg posve novog: boulderinga, veslanja, joge ili badmintona. Ne moraš biti savršen — cilj je osjetiti uzbuđenje početnika.',
    duration: '1 dan'
  },
  {
    id: 'fit-06',
    category: 'fitness',
    title: 'Dan bez lifta',
    description: 'Danas i sutra biraj isključivo stepenice na poslu, u zgradi i u trgovačkim centrima. Male pobjede brzo se pretvaraju u snažne noge.',
    duration: '2 dana'
  },
  {
    id: 'fit-07',
    category: 'fitness',
    title: 'Mikro-pauze za razgibavanje',
    description: 'Postavi tihi podsjetnik svakih sat vremena i napravi 10 čučnjeva ili kruženja ramenima. Dva dana takvog ritma odmah brišu ukočenost.',
    duration: '2 dana'
  },
  {
    id: 'fit-08',
    category: 'fitness',
    title: 'Brzo planinarenje na obližnji vidikovac',
    description: 'Odaberi najbliže brdo ili šumsku stazu i osvoji je bez žurbe. Na vrhu zastani pet minuta, duboko udahni i upij pogled.',
    duration: '1 dan'
  },
  {
    id: 'fit-09',
    category: 'fitness',
    title: 'Zeleni smoothie eksperiment',
    description: 'Napravi domaću energetsku bombu od špinata, banane, bobičastog voća i sjemenki po vlastitom receptu. Zapiši omjere ako te okus oduševi.',
    duration: '1 dan'
  },
  {
    id: 'fit-10',
    category: 'fitness',
    title: 'Trodnevna hidratacijska misija',
    description: 'Drži bocu svježe vode s limunom ili mentom uvijek nadohvat ruke i prati koliko si svježiji do večeri. Dobra hidracija doslovno mijenja energiju.',
    duration: '3 dana'
  },
  {
    id: 'fit-11',
    category: 'fitness',
    title: 'Vožnja biciklom do zalaska sunca',
    description: 'Isplaniraj opuštenu biciklističku rutu od 30 do 60 minuta prema otvorenom nebu ili rijeci. Uživaj u vjetru u licu i zlatnom satu.',
    duration: '1 dan'
  },
  {
    id: 'fit-12',
    category: 'fitness',
    title: 'Mini-trening na otvorenom vježbalištu',
    description: 'Prošeći do kvartovskog street workout parka i odradi tri jednostavne vježbe s vlastitom težinom. Svjež zrak daje dvostruko više elana.',
    duration: '1 dan'
  },
  {
    id: 'fit-13',
    category: 'fitness',
    title: 'Plivanje za reset uma i tijela',
    description: 'Otiđi na bazen, jezero ili more i otplivaj pola sata vlastitim tempom. Voda fantastično rasterećuje zglobove i smiruje misli.',
    duration: '1 dan'
  },
  {
    id: 'fit-14',
    category: 'fitness',
    title: 'Večernja šetnja bez ekrana',
    description: 'Nakon večere ostavi mobitel kod kuće ili u džepu i prošeći dvadeset minuta. Probava će biti lakša, a san dublji.',
    duration: '1 dan'
  },
  {
    id: 'fit-15',
    category: 'fitness',
    title: 'Tehnike svjesnog disanja',
    description: 'Tri dana odvoji pet minuta za vježbu disanja 4-7-8 ili duboko trbušno disanje. Primijetit ćeš kako ti se fokus i smirenost izoštravaju.',
    duration: '3 dana'
  },
  {
    id: 'fit-16',
    category: 'fitness',
    title: 'Bosonogi trenutak na travi',
    description: 'Pronađi čistu livadu ili dvorište, izuj cipele i deset minuta polako hodaj i isteži stopala. Odličan način za opuštanje napetosti nakon dana u obući.',
    duration: '1 dan'
  },
  {
    id: 'fit-17',
    category: 'fitness',
    title: 'Trodnevni izazov planka',
    description: 'Svaki dan odradi tri kratke serije izdržaja i pomakni osobni rekord za samo pet sekundi. Iznenadit ćeš se koliko brzo jezgra jača.',
    duration: '3 dana'
  },
  {
    id: 'fit-18',
    category: 'fitness',
    title: 'Brzi 15-minutni jutarnji kružni trening',
    description: 'Sastavi krug od 4 omiljene vježbe bez opreme i ponovi ga tri puta prije tuširanja. Krenut ćeš u dan s osjećajem da si već pobijedio.',
    duration: '1 dan'
  },
  {
    id: 'fit-19',
    category: 'fitness',
    title: 'Provjera držanja tijela',
    description: 'Danas svaki put kad prođeš kraj vrata ispravi leđa, opusti ramena i podigni pogled. Bolje držanje odmah podiže i samopouzdanje.',
    duration: '2 dana'
  },
  {
    id: 'fit-20',
    category: 'fitness',
    title: 'Pripremi zdrave međuobroke unaprijed',
    description: 'Nareži svježe voće, mrkvu i pripremi šaku orašastih plodova u male posudice za iduća dva dana. Kada je zdravo pri ruci, odluke su lagane.',
    duration: '2 dana'
  },
  {
    id: 'fit-21',
    category: 'fitness',
    title: 'Igra bacanja frizbija ili lopte',
    description: 'Izvuci rekvizit iz ormara i provedi sat vremena u parku dodajući se s prijateljem ili partnerom. Najzabavniji trening koji ne djeluje kao trening.',
    duration: '1 dan'
  },
  {
    id: 'fit-22',
    category: 'fitness',
    title: 'Isprobaj hladni završetak tuša',
    description: 'Završi tuširanje s 20 do 30 sekundi svježije vode uz duboko i mirno disanje. Daje nevjerojatan val budnosti i energije.',
    duration: '3 dana'
  },
  {
    id: 'fit-23',
    category: 'fitness',
    title: 'Šetnja u bržem ritmu uz podcast',
    description: 'Odaberi inspirativnu epizodu podcasta i poslušaj je cijelu dok koračaš energičnim tempom. Spoji pokret tijela i hranu za mozak.',
    duration: '1 dan'
  },
  {
    id: 'fit-24',
    category: 'fitness',
    title: 'Vježbe za stopala i ravnotežu',
    description: 'Dok pereš zube iduća tri dana, stoj na jednoj nozi minutu pa zamijeni strane. Zabavan trik koji jača gležnjeve i koordinaciju.',
    duration: '3 dana'
  },
  {
    id: 'fit-25',
    category: 'fitness',
    title: 'Domaći proteinski doručak',
    description: 'Isprobaj novi šareni doručak, poput zobenih pahuljica s grčkim jogurtom, bobičastim voćem i orasima. Jutro je puno ljepše kad ti je tijelo nahranjeno.',
    duration: '1 dan'
  },
  {
    id: 'fit-26',
    category: 'fitness',
    title: 'Večernja samomasaža i opuštanje',
    description: 'Posveti 15 minuta opuštanju listova, stopala i vrata teniskom lopticom ili foam rollerom. Savršen uvod u miran san.',
    duration: '1 dan'
  },
  {
    id: 'fit-27',
    category: 'fitness',
    title: 'Brza serija vijače',
    description: 'Nabavi ili pronađi uže za preskakanje i napravi pet veselih rundi po jednu minutu. Odlično budi cirkulaciju i vraća dječju zaigranost.',
    duration: '1 dan'
  },
  {
    id: 'fit-28',
    category: 'fitness',
    title: 'Odradi trening s glazbenom listom',
    description: 'Složi novu playlistu od deset pjesama koje te odmah dižu na noge i iskoristi je za šetnju, trčanje ili vježbanje. Pravi ritam pretvara trud u gušt.',
    duration: '2 dana'
  },
  {
    id: 'fit-29',
    category: 'fitness',
    title: 'Dan aktivnih obveza',
    description: 'Sve sitne obveze u krugu od dva kilometra danas obavi pješice ili biciklom umjesto autom. Spojit ćeš korisno, zdravo i bez stresa u prometu.',
    duration: '1 dan'
  },
  {
    id: 'fit-30',
    category: 'fitness',
    title: 'Isprobaj jogu za dobar san',
    description: 'Navečer prati kratki 15-minutni video nježne joge na prostirci ili tepihu. Primijetit ćeš kako ramena i misli polako popuštaju.',
    duration: '1 dan'
  },
  {
    id: 'fit-31',
    category: 'fitness',
    title: 'Zabilježi svoj napredak osjećaja',
    description: 'Tri dana zaredom nakon kratkog kretanja zapiši jednom riječju kako se osjećaš. Vidjet ćeš jasnu vezu između pokreta i dobrog raspoloženja.',
    duration: '3 dana'
  },
  {
    id: 'fit-32',
    category: 'fitness',
    title: 'Prijateljski mini-izazov u koracima',
    description: 'Pozovi jednog prijatelja na opušteno trodnevno nadmetanje tko će više hodati. Malo zdrave igre motivira više od bilo kojeg plana.',
    duration: '3 dana'
  },

  // ================= DOM I OKUĆNICA (32 ideje) =================
  {
    id: 'home-01',
    category: 'home',
    title: 'Kutak mira za kavu ili čaj',
    description: 'Preuredi jedan mali kutak stana ili balkona udobnim jastukom, biljkom i omiljenom šalicom. Stvori svoje mjesto gdje dan počinje sporije.',
    duration: '1 dan'
  },
  {
    id: 'home-02',
    category: 'home',
    title: 'Posadi začinsko bilje',
    description: 'U tri male tegle na prozorskoj dasci posadi bosiljak, mentu i ružmarin. Prostor će odmah zamirisati, a svako kuhanje postaje posebnije.',
    duration: '1 dan'
  },
  {
    id: 'home-03',
    category: 'home',
    title: 'Osvježi ulazna vrata i hodnik',
    description: 'Makni suvišne stvari iz predsoblja, očisti ogledalo i dodaj toplo svjetlo ili malu biljku. Prvi dojam pri povratku kući mijenja raspoloženje.',
    duration: '1 dan'
  },
  {
    id: 'home-04',
    category: 'home',
    title: 'Mini-galerija uspomena',
    description: 'Isprintaj 5 do 8 najdražih fotografija i složi ih na zid, policu ili ukrasni konopčić sa štipaljkama. Toplina pravih trenutaka uljepšava svaki zid.',
    duration: '2 dana'
  },
  {
    id: 'home-05',
    category: 'home',
    title: 'Misija jedne ladice',
    description: 'Odaberi onu jednu kaotičnu ladicu koja te živcira, sve izvadi i vrati samo ono što zaista koristiš. Nevjerojatno je koliko mira donosi 20 minuta reda.',
    duration: '1 dan'
  },
  {
    id: 'home-06',
    category: 'home',
    title: 'Otvori prostore toplom rasvjetom',
    description: 'Premjesti lampu ili zamijeni hladnu žarulju toplijom u dnevnoj ili spavaćoj sobi. Navečer će dom odjednom djelovati ugodnije i smirenije.',
    duration: '1 dan'
  },
  {
    id: 'home-07',
    category: 'home',
    title: 'Presadi ili spasi sobnu biljku',
    description: 'Provjeri trebaju li tvoje biljke novu zemlju, veću teglu ili samo nježno brisanje listova od prašine. Zeleni sustanari brzo vraćaju energiju.',
    duration: '1 dan'
  },
  {
    id: 'home-08',
    category: 'home',
    title: 'Kutija stvari za poklanjanje',
    description: 'Prošeći kroz ormar i policu s knjigama te izdvoji pet dobrih stvari koje više ne koristiš. Proslijedi ih nekome koga će razveseliti.',
    duration: '2 dana'
  },
  {
    id: 'home-09',
    category: 'home',
    title: 'Večernja čarolija na balkonu',
    description: 'Dodaj niz toplih lampica ili par svijeća u staklenkama na balkon ili terasu. Odjednom imaš vlastiti mali ljetni lounge.',
    duration: '1 dan'
  },
  {
    id: 'home-10',
    category: 'home',
    title: 'Novi raspored namještaja',
    description: 'Premjesti fotelju, tepih ili radni stol na novo mjesto kako bi soba prodisala svježim svjetlom. Promjena perspektive bez potrošenog eura.',
    duration: '1 dan'
  },
  {
    id: 'home-11',
    category: 'home',
    title: 'Napravi hranilicu za ptice',
    description: 'Izradi jednostavnu hranilicu od drveta ili reciklirane boce i postavi je na balkon ili u vrt. Jutarnji ptičji koncert postat će ti najdraži alarm.',
    duration: '1 dan'
  },
  {
    id: 'home-12',
    category: 'home',
    title: 'Organiziraj policu sa začinima',
    description: 'Složi začine po abecedi ili učestalosti korištenja i obriši posudice. Kuhanje će biti brže, urednije i nadahnjujuće.',
    duration: '1 dan'
  },
  {
    id: 'home-13',
    category: 'home',
    title: 'Pospremi kabele iza stola',
    description: 'Poveži i sakrij kabele ispod radnog stola ili televizora pomoću vezica ili kutije. Prostor će odmah izgledati čišće i modernije.',
    duration: '1 dan'
  },
  {
    id: 'home-14',
    category: 'home',
    title: 'Prirodni miris doma',
    description: 'Skuhaj lončić vode s kriškama naranče, cimetom i grančicom ružmarina ili složi eterični difuzor. Cijeli stan će zamirisati kao najljepši vikend.',
    duration: '1 dan'
  },
  {
    id: 'home-15',
    category: 'home',
    title: 'Obnovi stari detalj bojom',
    description: 'Uzmi dosadnu teglu, okvir za slike ili drvenu stolicu i osvježi je novom bojom. Mali ručni projekt daje ogromno zadovoljstvo.',
    duration: '2 dana'
  },
  {
    id: 'home-16',
    category: 'home',
    title: 'Kutak za čitanje bez mobitela',
    description: 'Stavi jednu dobru knjigu, dekicu i malu lampicu na najudobnije mjesto u stanu. Kad je sve spremno, puno je lakše isključiti ekrane.',
    duration: '1 dan'
  },
  {
    id: 'home-17',
    category: 'home',
    title: 'Očisti prozore za više sunca',
    description: 'Operi prozorska stakla u glavnoj sobi dok svira omiljena glazba. Količina svježe svjetlosti koja će ući potpuno mijenja dan.',
    duration: '1 dan'
  },
  {
    id: 'home-18',
    category: 'home',
    title: 'Složi sezonsku kapsulu u ormaru',
    description: 'Izdvoji desetak komada odjeće koje najviše voliš i stavi ih u prvi plan. Jutra će postati jednostavnija i bez žurbe.',
    duration: '2 dana'
  },
  {
    id: 'home-19',
    category: 'home',
    title: 'Osvježi stolić u dnevnoj sobi',
    description: 'Ukloni sve suvišno i ostavi samo tri skladna detalja: knjigu, svijeću i malu vazu sa svježim cvijetom ili grančicom. Minimalizam umiruje oči.',
    duration: '1 dan'
  },
  {
    id: 'home-20',
    category: 'home',
    title: 'Mini-spa dojam u kupaonici',
    description: 'Smotaj čiste ručnike kao u hotelu, dodaj lijep sapun i grančicu eukaliptusa ili svijeću. Svakodnevni ritual postaje mali luksuz.',
    duration: '1 dan'
  },
  {
    id: 'home-21',
    category: 'home',
    title: 'Uredi stazicu ili rub dvorišta',
    description: 'Počupaj suvišnu travu oko pločnika, pometi lišće i uredi rub gredice. Čak i sat vremena rada na zraku vidljivo mijenja okućnicu.',
    duration: '2 dana'
  },
  {
    id: 'home-22',
    category: 'home',
    title: 'Napravi mini-kamenjar ili cvjetnu posudu',
    description: 'Kombiniraj par otpornih sukulenata s lijepim kamenčićima u plitkoj posudi. Održavanje je minimalno, a rezultat pravi ukras.',
    duration: '1 dan'
  },
  {
    id: 'home-23',
    category: 'home',
    title: 'Digitalni i papirnati red na stolu',
    description: 'Pobaci stare račune, razvrstaj važne papire u jednu fasciklu i prebriši radnu površinu. Čist stol odmah čisti i glavu.',
    duration: '1 dan'
  },
  {
    id: 'home-24',
    category: 'home',
    title: 'Posadi cvijet za pčele',
    description: 'Ubaci lavandu, neven ili kadulju u teglu ili ugao vrta kako bi privukao pčele i leptire. Mali dar prirodi koji ti vraća bojom i mirisom.',
    duration: '1 dan'
  },
  {
    id: 'home-25',
    category: 'home',
    title: 'Oživi stari komad tekstila',
    description: 'Zamijeni jastučnice, dodaj šareni prekrivač ili stolnjak vedrije boje. Jedan detalj dovoljan je da cijela prostorija zasja drugačije.',
    duration: '1 dan'
  },
  {
    id: 'home-26',
    category: 'home',
    title: 'Podmaži šarke i pritegni ručke',
    description: 'Riješi one tri sitnice po stanu koje mjesecima škripe ili se klimaju. Zvuk tišine i čvrstoće daje super osjećaj majstora.',
    duration: '1 dan'
  },
  {
    id: 'home-27',
    category: 'home',
    title: 'Stvori stanicu za ključeve',
    description: 'Postavi lijepu zdjelicu ili kukicu kraj vrata za ključeve, naočale i slušalice. Zaboravi na jutarnje potrage po stanu.',
    duration: '1 dan'
  },
  {
    id: 'home-28',
    category: 'home',
    title: 'Očisti i reorganiziraj hladnjak',
    description: 'Isprazni police, prebriši ih i grupiraj namirnice po logici da ništa ne ostane zaboravljeno. Otvaranje hladnjaka bit će pravi užitak.',
    duration: '1 dan'
  },
  {
    id: 'home-29',
    category: 'home',
    title: 'Posteljina kao nova',
    description: 'Presvuci krevet svježom posteljinom, dobro prozrači sobu i poprskaj jastuk blagim mirisom lavande. Večeras te čeka najbolji san tjedna.',
    duration: '1 dan'
  },
  {
    id: 'home-30',
    category: 'home',
    title: 'Mala polica za alate i sitnice',
    description: 'Okupi sav osnovni alat — odvijače, metar, traku i ljepilo — u jednu preglednu kutiju. Kad sljedeći put nešto zatreba, bit ćeš spreman.',
    duration: '2 dana'
  },
  {
    id: 'home-31',
    category: 'home',
    title: 'Uredi prostor za bilješke i ideje',
    description: 'Zakači pluto ploču ili postavi lijepu bilježnicu s olovkom na vidljivo mjesto. Daj dobrim idejama dom čim ti padnu na pamet.',
    duration: '1 dan'
  },
  {
    id: 'home-32',
    category: 'home',
    title: 'Operi i osvježi vrtni namještaj',
    description: 'Prebriši vanjske stolice i stol te dodaj mekani jastuk kako bi opet zvali na sjedenje. Tvoj vanjski dnevni boravak je spreman.',
    duration: '1 dan'
  },

  // ================= POZITIVNO RAZMIŠLJANJE (32 ideje) =================
  {
    id: 'mind-01',
    category: 'mindset',
    title: 'Tri dobre stvari večeras',
    description: 'Prije spavanja zapiši tri sitnice koje su ti danas uspjele ili te nasmijale. Ponavljaj tri večeri i primijetit ćeš kako um lakše uočava dobro.',
    duration: '3 dana'
  },
  {
    id: 'mind-02',
    category: 'mindset',
    title: 'Pismo budućem sebi',
    description: 'Napiši kratko, optimistično pismo sebi za točno godinu dana — što cijeniš danas i čemu se raduješ. Spremi ga u kuvertu ili zakazani email.',
    duration: '1 dan'
  },
  {
    id: 'mind-03',
    category: 'mindset',
    title: 'Jutro bez prvih 30 minuta ekrana',
    description: 'Kad se probudiš, ostavi mobitel sa strane pola sata dok piješ vodu ili kavu. Dan započinje tvojim mislima, a ne tuđim vijestima.',
    duration: '2 dana'
  },
  {
    id: 'mind-04',
    category: 'mindset',
    title: 'Pet minuta promatranja neba',
    description: 'Zastani usred dana, pogledaj oblake ili zalazak sunca bez ikakvog cilja. Kratka pauza širi perspektivu i odmah spušta napetost.',
    duration: '1 dan'
  },
  {
    id: 'mind-05',
    category: 'mindset',
    title: 'Podijeli tri iskrena komplimenta',
    description: 'Danas svjesno pohvali tri osobe — kolegu, poznanika ili potpunog stranca. Dobrota se u trenu vraća i tebi.',
    duration: '1 dan'
  },
  {
    id: 'mind-06',
    category: 'mindset',
    title: 'Digitalni predah na pola dana',
    description: 'Utišaj društvene mreže i notifikacije na jedan vikend prijepodne ili cijelu večer. Otkrit ćeš koliko stvarnog vremena zapravo imaš.',
    duration: '1 dan'
  },
  {
    id: 'mind-07',
    category: 'mindset',
    title: 'Lista malih pobjeda',
    description: 'Na prazan papir zapiši deset stvari koje si ove godine savladao, čak i onih naizgled malih. Ponos na vlastiti put daje krila za dalje.',
    duration: '1 dan'
  },
  {
    id: 'mind-08',
    category: 'mindset',
    title: 'Dan bez prigovaranja',
    description: 'Pokušaj cijeli jedan dan svaku žalbu zamijeniti neutralnim zapažanjem ili prijedlogom rješenja. Nevjerojatno je koliko lakše zvuči dan.',
    duration: '1 dan'
  },
  {
    id: 'mind-09',
    category: 'mindset',
    title: 'Nauči jednu potpuno novu činjenicu',
    description: 'Odaberi temu o kojoj ne znaš ništa — svemir, pčele ili povijest glazbe — i istraži je 20 minuta. Znatiželja je gorivo za optimizam.',
    duration: '1 dan'
  },
  {
    id: 'mind-10',
    category: 'mindset',
    title: 'Napiši poruku zahvalnosti',
    description: 'Sjeti se osobe koja ti je nekad puno pomogla i pošalji joj kratku, iskrenu poruku hvale. Bit će joj najljepše iznenađenje tjedna.',
    duration: '1 dan'
  },
  {
    id: 'mind-11',
    category: 'mindset',
    title: 'Stvori svoju listu radosti',
    description: 'Popiši 15 jednostavnih stvari koje ti pouzdano popravljaju raspoloženje i zalijepi je na vidljivo mjesto. Koristi je kad god zatreba iskra.',
    duration: '1 dan'
  },
  {
    id: 'mind-12',
    category: 'mindset',
    title: 'Kreativni izraz bez pravila',
    description: 'Nacrtaj skicu, složi kratku pjesmu ili fotografiraj sjene i boje oko sebe. Stvaraj samo za vlastiti gušt, bez potrebe za savršenstvom.',
    duration: '1 dan'
  },
  {
    id: 'mind-13',
    category: 'mindset',
    title: 'Pročitaj poglavlje inspirativne knjige',
    description: 'Uzmi biografiju, knjigu o znanosti ili topli roman i čitaj 30 minuta prije spavanja. Dobre priče pune um svježim idejama.',
    duration: '2 dana'
  },
  {
    id: 'mind-14',
    category: 'mindset',
    title: 'Preokreni jednu brigu u mali korak',
    description: 'Zapiši stvar koja ti zadaje nelagodu i smisli jedan sićušni korak koji možeš učiniti već sutra. Akcija je najbolji lijek za previše razmišljanja.',
    duration: '1 dan'
  },
  {
    id: 'mind-15',
    category: 'mindset',
    title: 'Pjesma koja te odmah pokreće',
    description: 'Složi kratku jutarnju playlistu od pet pjesama koje šire čisti optimizam. Pusti prvu čim uđeš pod tuš ili u kuhinju.',
    duration: '1 dan'
  },
  {
    id: 'mind-16',
    category: 'mindset',
    title: 'Očisti feed koji te umara',
    description: 'Otprati ili utišaj desetak profila i kanala koji ti unose nemir i prati par onih koji inspiriraju. Digitalni zrak je jednako važan kao i pravi.',
    duration: '1 dan'
  },
  {
    id: 'mind-17',
    category: 'mindset',
    title: 'Fotolov na lijepe detalje',
    description: 'Danas mobitelom uhvati pet malih lijepih prizora: zanimljiv odsjaj, cvijet u pukotini asfalta ili osmijeh. Treniraš oko da traži ljepotu.',
    duration: '1 dan'
  },
  {
    id: 'mind-18',
    category: 'mindset',
    title: 'Počasti sebe malim ritualom',
    description: 'Skuhaj kavu kao u kafiću, uzmi knjigu i pola sata budi potpuno nedostupan samo za sebe. Briga o sebi puni baterije za sve ostalo.',
    duration: '1 dan'
  },
  {
    id: 'mind-19',
    category: 'mindset',
    title: 'Vježba svjesnog slušanja',
    description: 'U jednom razgovoru danas slušaj sugovornika do kraja bez prekidanja i bez smišljanja odgovora unaprijed. Osjetit ćeš koliko su razgovori dublji.',
    duration: '1 dan'
  },
  {
    id: 'mind-20',
    category: 'mindset',
    title: 'Spisak za nove eksperimente',
    description: 'Zapiši pet bezazlenih stvari koje nisi probao — od novog jela do tečaja keramike. Svaki eksperiment širi granice tvog svijeta.',
    duration: '1 dan'
  },
  {
    id: 'mind-21',
    category: 'mindset',
    title: 'Oprosti sebi jednu sitnu grešku',
    description: 'Podsjeti se nečega zbog čega si se nedavno kritizirao i razgovaraj sa sobom onako kako bi ohrabrio dobrog prijatelja. Nježnost daje snagu.',
    duration: '1 dan'
  },
  {
    id: 'mind-22',
    category: 'mindset',
    title: 'Deset minuta čiste tišine',
    description: 'Sjedni udobno, zatvori oči i pusti misli da prolaze kao oblaci bez ikakve glazbe ili ekrana. Deset minuta mira može preokrenuti cijeli dan.',
    duration: '1 dan'
  },
  {
    id: 'mind-23',
    category: 'mindset',
    title: 'Isprobaj novo jelo koje nikad nisi kuhao',
    description: 'Odaberi recept iz druge kulture i pripremi ga polako kao mali kulinarski eksperiment. Okusi donose putovanje bez kofera.',
    duration: '1 dan'
  },
  {
    id: 'mind-24',
    category: 'mindset',
    title: 'Anonimno dobro djelo',
    description: 'Ostavi veću napojnicu, pridrži vrata s osmijehom ili plati kavu sljedećoj osobi u redu. Tajni osjećaj dobrote grije cijeli dan.',
    duration: '1 dan'
  },
  {
    id: 'mind-25',
    category: 'mindset',
    title: 'Ploča inspiracije za iduću sezonu',
    description: 'Napravi jednostavan kolaž slika, citata i boja koje opisuju kako se želiš osjećati sljedećih mjeseci. Vizualna slika budi motivaciju.',
    duration: '2 dana'
  },
  {
    id: 'mind-26',
    category: 'mindset',
    title: 'Napiši tri stvari koje voliš na sebi',
    description: 'Bez skromnosti zapiši tri svoje osobine ili navike na koje si iskreno ponosan. Svaki put kad posumnjaš, pročitaj ih ponovno.',
    duration: '1 dan'
  },
  {
    id: 'mind-27',
    category: 'mindset',
    title: 'Usvoji novu riječ ili izreku',
    description: 'Pronađi inspirativnu rečenicu ili novu riječ i koristi je tri dana kao mali osobni podsjetnik na vedar stav. Riječi oblikuju raspoloženje.',
    duration: '3 dana'
  },
  {
    id: 'mind-28',
    category: 'mindset',
    title: 'Jedan sat bez multitaskinga',
    description: 'Radi isključivo jednu stvar sat vremena — bilo kuhanje, čitanje ili posao. Fokus donosi iznenađujuće dubok osjećaj mira.',
    duration: '1 dan'
  },
  {
    id: 'mind-29',
    category: 'mindset',
    title: 'Pogledaj dokumentarac koji budi nadu',
    description: 'Pronađi film o prirodi, izumiteljima ili ljudima koji čine dobro. Neka te večeras pred spavanje ispuni osjećaj čuđenja.',
    duration: '1 dan'
  },
  {
    id: 'mind-30',
    category: 'mindset',
    title: 'Zapiši pet snova bez cenzure',
    description: 'Uzmi bilježnicu i napiši pet velikih ili malih želja kao da novac i vrijeme nisu prepreka. Kad ih imenuješ, počinju se činiti mogućima.',
    duration: '1 dan'
  },
  {
    id: 'mind-31',
    category: 'mindset',
    title: 'Dan „zašto ne?”',
    description: 'Reci „da” jednoj maloj spontanoj prilici koju bi inače odgodio — kavi, pozivu ili neobičnoj ideji. Najbolje priče počinju znatiželjom.',
    duration: '1 dan'
  },
  {
    id: 'mind-32',
    category: 'mindset',
    title: 'Večernje zatvaranje dana',
    description: 'U tri kratke rečenice zapiši što te danas naučilo nečemu novom i pusti ostatak iza sebe. Čista glava budi se s novom energijom.',
    duration: '3 dana'
  },

  // ================= PUTOVANJA (32 ideje) =================
  {
    id: 'trv-01',
    category: 'travel',
    title: 'Budi turist u svom gradu',
    description: 'Isplaniraj subotu kao da si prvi put ovdje: obiđi vidikovac, muzej ili park koji uvijek preskačeš. Otkrit ćeš kutke koji su ti cijelo vrijeme pred nosom.',
    duration: '1 dan'
  },
  {
    id: 'trv-02',
    category: 'travel',
    title: 'Spontani izlet do sat vremena vožnje',
    description: 'Otvori kartu, povuci krug od 60 km i odaberi najmanje mjesto koje još nisi posjetio. Popij kavu na glavnom trgu i istraži uličice.',
    duration: '1 dan'
  },
  {
    id: 'trv-03',
    category: 'travel',
    title: 'Izlet vlakom ili autobusom',
    description: 'Uzmi kartu do obližnjeg grada bez stresa s parkiranjem i čitaj ili gledaj kroz prozor dok te voze. Putovanje javnim prijevozom ima svoj poseban šarm.',
    duration: '1 dan'
  },
  {
    id: 'trv-04',
    category: 'travel',
    title: 'Stvori mapu snova',
    description: 'Označi na karti pet mjesta koja želiš vidjeti u iduće dvije godine i zapiši po jednu stvar zbog koje te privlače. Snovi postaju konkretniji kad dobiju točku na karti.',
    duration: '1 dan'
  },
  {
    id: 'trv-05',
    category: 'travel',
    title: 'Piknik na najljepšem vidikovcu',
    description: 'Spakiraj dekicu, sendviče i termosicu i otiđi na najbliži brijeg, obalu ili jezero. Ručak s panoramskim pogledom nadmašuje svaki restoran.',
    duration: '1 dan'
  },
  {
    id: 'trv-06',
    category: 'travel',
    title: 'Lov na najbolju kavu u susjednom kvartu',
    description: 'Prošeći do dijela grada u koji rijetko zalaziš i testiraj malu zanatsku pržionicu ili pekaru. Malo gastronomsko istraživanje za savršeno prijepodne.',
    duration: '1 dan'
  },
  {
    id: 'trv-07',
    category: 'travel',
    title: 'Plan vikenda s budžetom iznenađenja',
    description: 'Odvoji jednu večer i složi realan itinerar za kratki vikend-bijeg u prirodu ili susjedni grad. Već samo planiranje donosi val uzbuđenja.',
    duration: '2 dana'
  },
  {
    id: 'trv-08',
    category: 'travel',
    title: 'Otkrivanje zaboravljenih dvoraca i utvrda',
    description: 'Pronađi staru ruševinu, dvorac ili tvrđavu u svojoj županiji i posjeti je s fotoaparatom. Povijest na otvorenom uvijek budi maštu.',
    duration: '1 dan'
  },
  {
    id: 'trv-09',
    category: 'travel',
    title: 'Dan uz rijeku ili jezero',
    description: 'Spakiraj knjigu, vodu i lagani obrok te provedi popodne kraj najbliže vode. Zvuk valova i žuborenja resetira um bolje od bilo čega.',
    duration: '1 dan'
  },
  {
    id: 'trv-10',
    category: 'travel',
    title: 'Kulinarsko putovanje kod kuće',
    description: 'Odaberi zemlju o kojoj maštaš, pusti njihovu glazbu i skuhaj tradicionalno jelo za večeru. Mali uvod u buduće stvarno putovanje.',
    duration: '1 dan'
  },
  {
    id: 'trv-11',
    category: 'travel',
    title: 'Noćenje pod zvijezdama ili u kolibi',
    description: 'Planiraj jednodnevni bijeg izvan gradske rasvjete ili rezerviraj jednostavnu drvenu kućicu za vikend. Promatranje Mliječne staze vraća osjećaj čuda.',
    duration: '2 dana'
  },
  {
    id: 'trv-12',
    category: 'travel',
    title: 'Napravi foto-knjigu prošlog putovanja',
    description: 'Izaberi 20 najdražih fotografija s prošlog izleta ili godišnjeg i složi ih u digitalni album. Oživjet ćeš uspomene u sat vremena.',
    duration: '2 dana'
  },
  {
    id: 'trv-13',
    category: 'travel',
    title: 'Istraži lokalnu tržnicu',
    description: 'Otiđi ujutro na gradsku ili seosku tržnicu i kupi jednu namirnicu koju nikad nisi probao. Mirisi, boje i razgovori s uzgajivačima su čista pozitiva.',
    duration: '1 dan'
  },
  {
    id: 'trv-14',
    category: 'travel',
    title: 'Posjet botaničkom vrtu ili arboretumu',
    description: 'Pronađi najbliži botanički vrt ili stari perivoj i prošeći polako među rijetkim biljkama. Osjećat ćeš se kao u drugom svijetu usred grada.',
    duration: '1 dan'
  },
  {
    id: 'trv-15',
    category: 'travel',
    title: 'Nauči 10 fraza jezika destinacije snova',
    description: 'Svaki dan odvoji pet minuta za osnovne pozdrave i ljubazne fraze jezika zemlje koju želiš posjetiti. Putovanja su toplija kad progovoriš lokalno.',
    duration: '3 dana'
  },
  {
    id: 'trv-16',
    category: 'travel',
    title: 'Izlet za zalazak sunca',
    description: 'Pronađi otvorenu čistinu, most ili obalu i odvezi se ciljano pola sata prije zalaska. Čekanje zlatnih boja najjeftiniji je spektakl na svijetu.',
    duration: '1 dan'
  },
  {
    id: 'trv-17',
    category: 'travel',
    title: 'Posjet malom muzeju ili galeriji',
    description: 'Odaberi lokalni muzej, etno zbirku ili izložbu u koju nikada nisi ušao. Za sat vremena dobit ćeš potpuno novu perspektivu kraja u kojem živiš.',
    duration: '1 dan'
  },
  {
    id: 'trv-18',
    category: 'travel',
    title: 'Pripremi ruksak za brze izlete',
    description: 'Složi mali paket s bocom vode, jaknom za kišu, kremom za sunce i bilježnicom. Kad dođe dobra prilika, spreman si krenuti za pet minuta.',
    duration: '1 dan'
  },
  {
    id: 'trv-19',
    category: 'travel',
    title: 'Otvori vlastitu „putnu kasicu”',
    description: 'Ubaci prvi iznos u teglu ili zaseban podračun s nazivom idućeg izleta. Svaki sitni doprinos pretvara želju u plan.',
    duration: '1 dan'
  },
  {
    id: 'trv-20',
    category: 'travel',
    title: 'Ruta kroz šumske staze',
    description: 'Preuzmi kartu lokalnih poučnih staza i prođi jednu kružnu rutu. Priroda u svako godišnje doba nudi novu paletu boja.',
    duration: '1 dan'
  },
  {
    id: 'trv-21',
    category: 'travel',
    title: 'Dan vožnje sporednim cestama',
    description: 'Isključi autocestu na navigaciji i provozaj se slikovitim lokalnim cestama do susjednog mjesta. Često su najljepši prizori baš na sporijem putu.',
    duration: '1 dan'
  },
  {
    id: 'trv-22',
    category: 'travel',
    title: 'Složi „razglednicu u pokretu”',
    description: 'Tijekom sljedećeg izleta pošalji pravu papirnatu razglednicu dragom prijatelju ili obitelji. Prava pošta danas je pravo malo blago.',
    duration: '2 dana'
  },
  {
    id: 'trv-23',
    category: 'travel',
    title: 'Istraži lokalne legende i priče',
    description: 'Pronađi dvije stare priče o obližnjem brdu, jezeru ili ulici i prošeći baš tim putem. Mjesta ožive kad znaš njihove tajne.',
    duration: '1 dan'
  },
  {
    id: 'trv-24',
    category: 'travel',
    title: 'Obiteljsko imanje ili vinska cesta',
    description: 'Posjeti mali lokalni OPG, kušaonicu sira, meda ili maslinovog ulja u okolici. Podržat ćeš domaće proizvođače i uživati u autentičnim okusima.',
    duration: '1 dan'
  },
  {
    id: 'trv-25',
    category: 'travel',
    title: 'Jutarnji bijeg na kavu uz more ili prirodu',
    description: 'Ako možeš, ustani rano i odi na prvu jutarnju kavu izvan rutine dok je dan još tih. Takvo jutro traje dvostruko duže.',
    duration: '1 dan'
  },
  {
    id: 'trv-26',
    category: 'travel',
    title: 'Šetnja s temom arhitekture',
    description: 'Prošeći centrom grada gledajući samo iznad visine očiju — balkone, krovove, reljefe i stara vrata. Otkrit ćeš potpuno novi grad.',
    duration: '1 dan'
  },
  {
    id: 'trv-27',
    category: 'travel',
    title: 'Pripremi putnu playlistu',
    description: 'Napravi savršenu glazbenu podlogu za vožnju i sanjarenje od 15 pjesama koje mirišu na slobodu i otvorenu cestu. Pravi uvod u avanturu.',
    duration: '1 dan'
  },
  {
    id: 'trv-28',
    category: 'travel',
    title: 'Testiraj noćni grad u novom svjetlu',
    description: 'Prošeći osvijetljenim starim gradom ili obalom navečer i zabilježi tri omiljena kadra. Noćna šetnja daje čaroban ugođaj.',
    duration: '1 dan'
  },
  {
    id: 'trv-29',
    category: 'travel',
    title: 'Izradi mini-vodič svog kraja',
    description: 'Zapiši pet najboljih mjesta, kafića i vidikovaca u svom kraju kao preporuku za prijatelja koji dolazi u posjet. Vidjet ćeš koliko bogatstva imaš oko sebe.',
    duration: '2 dana'
  },
  {
    id: 'trv-30',
    category: 'travel',
    title: 'Bicikliranje po novoj stazi',
    description: 'Potraži uređenu biciklističku stazu u blizini i iznajmi ili izvezi svoj bicikl na par sati. Novi pejzaži brzo brišu monotoniju.',
    duration: '1 dan'
  },
  {
    id: 'trv-31',
    category: 'travel',
    title: 'Trajekt ili vožnja čamcem',
    description: 'Ako si blizu mora, rijeke ili jezera, priušti si kratku vožnju brodićem ili čamcem. Pogled na kopno s vode uvijek ostavlja bez daha.',
    duration: '1 dan'
  },
  {
    id: 'trv-32',
    category: 'travel',
    title: 'Istraživanje prirodnog fenomena',
    description: 'Posjeti najbliži slap, špilju, vidikovac ili zaštićeni park šume i uzmi dovoljno vremena za šetnju. Priroda je najinspirativniji arhitekt.',
    duration: '1 dan'
  },

  // ================= DRUŽENJE (32 ideje) =================
  {
    id: 'soc-01',
    category: 'social',
    title: 'Glasovna poruka starom prijatelju',
    description: 'Pošalji toplu glasovnu poruku osobi s kojom se dugo nisi čuo samo da joj kažeš kako si se nje sjetio. Pet minuta pažnje vraća osmijeh godinama.',
    duration: '1 dan'
  },
  {
    id: 'soc-02',
    category: 'social',
    title: 'Večer društvenih igara',
    description: 'Pozovi dvoje ili troje dragih ljudi na karte, društvenu igru ili kviz uz grickalice. Iskreni smijeh uz stol puni baterije cijeli tjedan.',
    duration: '2 dana'
  },
  {
    id: 'soc-03',
    category: 'social',
    title: 'Zajedničko kuhanje jedne večere',
    description: 'Dogovori da svatko donese po jedan sastojak i zajedno smislite domaću pizzu, tjesteninu ili takose. Najbolje uspomene rađaju se u kuhinji.',
    duration: '2 dana'
  },
  {
    id: 'soc-04',
    category: 'social',
    title: 'Šetnja i kava za van',
    description: 'Umjesto sjedenja u kafiću, uzmi kavu za ponijeti i prošeći sat vremena s prijateljem parkom ili rivom. Pokret otvara još ljepše razgovore.',
    duration: '1 dan'
  },
  {
    id: 'soc-05',
    category: 'social',
    title: 'Pozovi nekoga koga ne poznaješ dobro',
    description: 'Pozovi simpatičnog kolegu ili susjeda na kratku kavu bez posebnog povoda. Nova poznanstva donose svježu energiju i ideje.',
    duration: '2 dana'
  },
  {
    id: 'soc-06',
    category: 'social',
    title: 'Obiteljski album uživo',
    description: 'Posjeti roditelje, baku ili djeda i zamoli ih da ti ispričaju priču iza par starih fotografija. Takvi trenuci vrijede više od svega.',
    duration: '2 dana'
  },
  {
    id: 'soc-07',
    category: 'social',
    title: 'Mini filmska večer na dekici',
    description: 'Odaberi vedru komediju ili klasik, napravi domaće kokice i pozovi najdraže na zajedničko gledanje. Udobnost i druženje u najboljem spoju.',
    duration: '1 dan'
  },
  {
    id: 'soc-08',
    category: 'social',
    title: 'Podijeli nešto što si ispekao',
    description: 'Ispeci jednostavan kolač, palačinke ili domaći kruh i odnesi komad susjedu ili kolegi. Mali znak pažnje stvara tople zajednice.',
    duration: '1 dan'
  },
  {
    id: 'soc-09',
    category: 'social',
    title: 'Doručak ili brunch bez žurbe',
    description: 'Okupi drage ljude u subotu ili nedjelju ujutro oko finog doručka i svježeg soka. Jutra vikendom najljepša su u dobrom društvu.',
    duration: '2 dana'
  },
  {
    id: 'soc-10',
    category: 'social',
    title: 'Piknik u parku s prijateljima',
    description: 'Dogovori ležerno popodne na travi uz voće, limunadu i dobru glazbu u pozadini. Bez kompliciranja, samo smijeh pod vedrim nebom.',
    duration: '2 dana'
  },
  {
    id: 'soc-11',
    category: 'social',
    title: 'Razmjena omiljenih knjiga',
    description: 'Dogovori se s prijateljem da posudite jedno drugome po jednu knjigu koja vam je ostavila dubok trag. Kasnije popijte kavu o dojmovima.',
    duration: '2 dana'
  },
  {
    id: 'soc-12',
    category: 'social',
    title: 'Nazovi dragu osobu bez povoda',
    description: 'Umjesto tipkanja poruke, nazovi nekoga koga voliš na deset minuta dok šećeš. Toplina glasa ništa ne može zamijeniti.',
    duration: '1 dan'
  },
  {
    id: 'soc-13',
    category: 'social',
    title: 'Večer dubokih pitanja',
    description: 'Na kavi ili večeri pripremite pet zabavnih i znatiželjnih pitanja — o snovima, djetinjstvu ili najluđim idejama. Upoznat ćete se još bolje.',
    duration: '1 dan'
  },
  {
    id: 'soc-14',
    category: 'social',
    title: 'Zajednički odlazak na kviz',
    description: 'Okupi ekipu za pub kviz ili složite vlastitu rundu od 10 pitanja za kućno druženje. Smijeh i timski duh su zajamčeni.',
    duration: '3 dana'
  },
  {
    id: 'soc-15',
    category: 'social',
    title: 'Napiši rukom pisanu čestitku',
    description: 'Zapiši nekoliko lijepih riječi na karticu ili papirić i ostavi je partneru, djetetu ili prijatelju da je pronađe. Sitnica koja se dugo čuva.',
    duration: '1 dan'
  },
  {
    id: 'soc-16',
    category: 'social',
    title: 'Palačinka party kod kuće',
    description: 'Pozovi par dragih osoba na slaganje palačinki s raznim nadjevima i voćem. Jednostavno, veselo i mirisno druženje.',
    duration: '2 dana'
  },
  {
    id: 'soc-17',
    category: 'social',
    title: 'Zajednička glazbena lista prijateljstva',
    description: 'Napravi kolaborativnu playlistu i zamoli tri prijatelja da dodaju po pet pjesama koje ih podsjećaju na lijepe trenutke. Dobit ćeš soundtrack dobrih vibracija.',
    duration: '1 dan'
  },
  {
    id: 'soc-18',
    category: 'social',
    title: 'Posjet izložbi ili predstavi u paru',
    description: 'Izvuci dragu osobu iz rutine pozivom u kazalište, kino ili na lokalni koncert. Zajednički doživljaji dugo griju sjećanja.',
    duration: '3 dana'
  },
  {
    id: 'soc-19',
    category: 'social',
    title: 'Napravi mini-foto izazov s društvom',
    description: 'Dok ste u šetnji, zadajte si temu poput „najzanimljivija sjena” ili „najljepša boja” i usporedite fotke na kavi. Puno smijeha uz malo mašte.',
    duration: '1 dan'
  },
  {
    id: 'soc-20',
    category: 'social',
    title: 'Reci nekome koliko ti znači',
    description: 'Pošalji kratku poruku prijatelju, članu obitelji ili partneru i reci mu jednu konkretnu stvar koju na njemu cijeniš. Ne čekaj poseban datum.',
    duration: '1 dan'
  },
  {
    id: 'soc-21',
    category: 'social',
    title: 'Pomozi nekome na jedan sat',
    description: 'Ponudi pomoć prijatelju u selidbi, učenju, čuvanju ljubimca ili sitnom popravku. Zajednički rad brzo postaje super druženje.',
    duration: '2 dana'
  },
  {
    id: 'soc-22',
    category: 'social',
    title: 'Večer degustacije čajeva ili sireva',
    description: 'Izaberi tri zanimljiva čaja, kave ili lokalna sira i isprobajte ih zajedno ocjenjujući okuse. Osjećaj posebnog događaja u vlastitom dnevnom boravku.',
    duration: '2 dana'
  },
  {
    id: 'soc-23',
    category: 'social',
    title: 'Zajednički zalazak ili gledanje zvijezda',
    description: 'Nagovori prijatelja ili partnera na kratki večernji izlet s termosicom i dekicom. Tišina u dvoje ponekad je najljepši razgovor.',
    duration: '1 dan'
  },
  {
    id: 'soc-24',
    category: 'social',
    title: 'Podijeli recept ili trik koji te oduševio',
    description: 'Javi nekome za film, knjigu, pjesmu ili recept koji je tebi uljepšao tjedan. Lijepe preporuke šire se kao iskre.',
    duration: '1 dan'
  },
  {
    id: 'soc-25',
    category: 'social',
    title: 'Sat vremena bez mobitela na stolu',
    description: 'Na sljedećoj kavi ili večeri predloži igru da svi odlože mobitele po strani na sat vremena. Primijetit ćeš koliko je razgovor življi.',
    duration: '1 dan'
  },
  {
    id: 'soc-26',
    category: 'social',
    title: 'Izlet na otvoreno s društvom',
    description: 'Okupi malu grupu za laganu šetnju prirodom ili vožnju biciklom uz zaustavljanje na sladoled. Zdrav i radostan dan za sve.',
    duration: '2 dana'
  },
  {
    id: 'soc-27',
    category: 'social',
    title: 'Kreativna radionica u dvoje',
    description: 'Upiši s prijateljem jednodnevnu radionicu slikanja, keramike ili kuhanja — ili je improvizirajte doma. Zajedničko učenje povezuje na poseban način.',
    duration: '3 dana'
  },
  {
    id: 'soc-28',
    category: 'social',
    title: 'Zahvali susjedu za toplu riječ',
    description: 'Sljedeći put kad sretneš susjeda, zastani na minutu duže i popričaj o sitnicama. Lijepi odnosi oko doma čine život mirnijim.',
    duration: '1 dan'
  },
  {
    id: 'soc-29',
    category: 'social',
    title: 'Oživi jednu zajedničku tradiciju',
    description: 'Sjeti se nečega što ste nekad rado radili — nedjeljnog ručka, šetnje ili kartanja — i predloži novi termin ovog vikenda.',
    duration: '3 dana'
  },
  {
    id: 'soc-30',
    category: 'social',
    title: 'Snimite kratki video-pozdrav',
    description: 'Kad se okupiš s obitelji ili prijateljima, snimite veselu poruku nekome tko nije mogao doći ili živi daleko. Ljubav lako prelazi kilometre.',
    duration: '1 dan'
  },
  {
    id: 'soc-31',
    category: 'social',
    title: 'Dogovori aktivno druženje',
    description: 'Umjesto klasične kave, pozovi prijatelja na partiju stolnog tenisa, kuglanja ili badmintona u parku. Malo kretanja i puno dobrog raspoloženja.',
    duration: '2 dana'
  },
  {
    id: 'soc-32',
    category: 'social',
    title: 'Pošalji staru zajedničku fotku',
    description: 'Pronađi lijepu staru fotografiju u mobitelu i pošalji je osobi koja je na njoj uz kratku rečenicu o toj uspomeni. Osmijeh je zajamčen.',
    duration: '1 dan'
  }
];

export const IDEAS_BY_ID: Record<string, Idea> = Object.fromEntries(
  IDEAS.map((idea) => [idea.id, idea])
);
