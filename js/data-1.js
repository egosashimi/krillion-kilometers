/*
 * Trench — depth charts, part 1.
 *
 * Each category has five zone strings, shallowest first:
 *   [Sunlight, Twilight, Midnight, Abyssal, Hadal]
 * Within a zone, answers are listed from most to least common.
 * `;` separates answers, `|` separates accepted spellings (first is canonical).
 */
(function (root) {
  const list = [
    {
      id: 'country', emoji: '🌍', prompt: 'Name a country',
      zones: [
        `United States|USA|US|America|United States of America|U.S.A.; China; Canada; Mexico; Japan; France;
         Germany; United Kingdom|UK|Britain|Great Britain; Italy; Brazil; Russia; India; Australia; Spain; England`,
        `Egypt; South Korea|Korea; Ireland; Greece; Argentina; Sweden; Netherlands|Holland; Portugal; Norway;
         Switzerland; Poland; Ukraine; Israel; South Africa; Nigeria; Thailand; Vietnam; Turkey|Türkiye; Iran;
         Iraq; Cuba; Colombia; Peru; Chile; New Zealand; Philippines; Indonesia; Pakistan; Saudi Arabia;
         North Korea; Scotland; Denmark; Finland; Belgium; Austria; Kenya; Jamaica`,
        `Afghanistan; Bangladesh; Venezuela; Ecuador; Bolivia; Uruguay; Paraguay; Morocco; Algeria; Tunisia;
         Libya; Ethiopia; Ghana; Somalia; Sudan; Syria; Lebanon; Jordan; Qatar; United Arab Emirates|UAE;
         Kuwait; Yemen; Oman; Singapore; Malaysia; Cambodia; Laos; Myanmar|Burma; Nepal; Sri Lanka; Mongolia;
         Kazakhstan; Iceland; Hungary; Czech Republic|Czechia; Romania; Bulgaria; Serbia; Croatia; Belarus;
         Lithuania; Latvia; Estonia; Slovakia; Slovenia; Bosnia and Herzegovina|Bosnia; Albania; Haiti;
         Dominican Republic; Costa Rica; Panama; Guatemala; Honduras; El Salvador; Nicaragua; Bahamas; Wales;
         Taiwan; Madagascar; Zimbabwe; Rwanda; Uganda; Tanzania;
         Democratic Republic of the Congo|DRC|DR Congo|Congo|Zaire|Congo-Kinshasa; Angola; Senegal; Cameroon;
         Mali; Zambia; Mozambique; Namibia; Botswana; Fiji; Georgia; Armenia; Azerbaijan; Uzbekistan; Monaco;
         Luxembourg; Vatican City|Vatican|Holy See; Malta; Cyprus; Trinidad and Tobago|Trinidad; Palestine`,
        `Northern Ireland; Liechtenstein; San Marino; Andorra; Moldova; North Macedonia|Macedonia; Montenegro;
         Kosovo; Kyrgyzstan; Tajikistan; Turkmenistan; Bhutan; Maldives; Bahrain; Papua New Guinea; Samoa;
         Tonga; Barbados; Belize; Guyana; Suriname; Ivory Coast|Côte d'Ivoire; Burkina Faso; Niger; Chad;
         Mauritania; Eritrea; South Sudan; Malawi; Gabon; Central African Republic|CAR; Guinea; Sierra Leone;
         Liberia; Benin; Togo; Gambia|The Gambia; Cape Verde|Cabo Verde; Mauritius; East Timor|Timor-Leste`,
        `Brunei; Djibouti; Lesotho; Eswatini|Swaziland; Seychelles; Republic of the Congo|Congo-Brazzaville|Congo Republic;
         Equatorial Guinea; Guinea-Bissau; Burundi; Comoros; Grenada; Saint Lucia|St Lucia; Dominica;
         Antigua and Barbuda|Antigua; Saint Vincent and the Grenadines|St Vincent; Saint Kitts and Nevis|St Kitts;
         Vanuatu; Solomon Islands; Kiribati; Marshall Islands; Micronesia|Federated States of Micronesia; Palau;
         Tuvalu; Nauru; São Tomé and Príncipe|Sao Tome`,
      ],
    },
    {
      id: 'element', emoji: '⚗️', prompt: 'Name a chemical element',
      zones: [
        `Oxygen; Hydrogen; Carbon; Gold; Iron; Helium; Nitrogen; Silver`,
        `Copper; Sodium; Calcium; Lead; Aluminum|Aluminium; Uranium; Neon; Platinum; Mercury; Zinc; Chlorine;
         Potassium; Magnesium; Lithium; Titanium; Sulfur|Sulphur; Plutonium; Silicon; Tin; Nickel; Fluorine;
         Iodine; Argon`,
        `Phosphorus; Radium; Cobalt; Chromium; Krypton; Xenon; Radon; Boron; Beryllium; Manganese; Arsenic;
         Tungsten; Bromine; Barium; Cesium|Caesium; Strontium; Einsteinium; Polonium; Selenium; Palladium; Thorium`,
        `Germanium; Gallium; Vanadium; Cadmium; Bismuth; Antimony; Molybdenum; Rhodium; Iridium; Osmium; Indium;
         Zirconium; Francium; Rubidium; Americium; Curium; Nobelium; Californium; Tellurium; Thallium; Scandium;
         Yttrium; Neodymium; Tantalum; Niobium; Astatine; Technetium; Promethium; Mendelevium; Fermium; Oganesson`,
        `Lanthanum; Cerium; Praseodymium; Samarium; Europium; Gadolinium; Terbium; Dysprosium; Holmium; Erbium;
         Thulium; Ytterbium; Lutetium; Hafnium; Rhenium; Ruthenium; Actinium; Protactinium; Neptunium; Berkelium;
         Lawrencium; Rutherfordium; Dubnium; Seaborgium; Bohrium; Hassium; Meitnerium; Darmstadtium;
         Roentgenium; Copernicium; Nihonium; Flerovium; Moscovium; Livermorium; Tennessine`,
      ],
    },
    {
      id: 'state', emoji: '🗽', prompt: 'Name a U.S. state',
      zones: [
        `California; Texas; Florida; New York; Hawaii; Alaska`,
        `Washington; Ohio; Arizona; Colorado; Nevada; Illinois; Georgia; Michigan; Oregon; Pennsylvania;
         Massachusetts; New Jersey; Virginia; Utah; Tennessee; Louisiana`,
        `North Carolina; South Carolina; Kentucky; Alabama; Mississippi; Missouri; Kansas; Oklahoma; Minnesota;
         Wisconsin; Indiana; Iowa; Maine; Vermont; Montana; Idaho; Nebraska; Arkansas; Connecticut; Maryland;
         New Mexico`,
        `North Dakota; South Dakota; Wyoming; New Hampshire; West Virginia; Rhode Island`,
        `Delaware`,
      ],
    },
    {
      id: 'fruit', emoji: '🍉', prompt: 'Name a fruit',
      zones: [
        `Apple; Banana; Orange; Strawberry; Grape; Mango; Pineapple; Watermelon`,
        `Cherry; Peach; Pear; Blueberry; Kiwi|Kiwifruit; Lemon; Lime; Raspberry; Plum; Coconut; Avocado;
         Cantaloupe; Grapefruit; Pomegranate; Blackberry; Tomato; Papaya; Apricot; Honeydew; Cranberry; Tangerine`,
        `Fig; Date; Nectarine; Clementine; Passion fruit; Dragon fruit|Pitaya; Lychee|Litchi; Guava; Persimmon;
         Starfruit|Carambola; Mandarin; Plantain; Raisin; Olive; Jackfruit; Kumquat; Gooseberry; Elderberry;
         Boysenberry; Mulberry; Quince; Durian; Blood orange; Prune`,
        `Rambutan; Mangosteen; Cherimoya|Custard apple; Soursop|Guanabana; Loquat; Tamarind; Yuzu; Feijoa;
         Longan; Ackee; Breadfruit; Huckleberry; Lingonberry; Cloudberry; Pawpaw; Salak|Snake fruit;
         Physalis|Ground cherry|Cape gooseberry; Medlar; Currant|Redcurrant|Blackcurrant; Pomelo; Ugli fruit;
         Acai|Açaí; Goji berry|Goji; Kiwano|Horned melon; Sapodilla; Marionberry`,
        `Jabuticaba; Miracle fruit|Miracle berry; Cupuaçu; Buddha's hand; Bilberry; Salmonberry; Mamey sapote|Mamey;
         Rollinia; Pitanga|Surinam cherry; Langsat|Lanzones; Santol; Marula; Jujube; Calamansi|Calamondin;
         Finger lime; Sea buckthorn; Chokecherry; Serviceberry|Saskatoon; Akebi; Monstera deliciosa;
         Wood apple; Bael; Natal plum|Carissa; Lucuma; Noni`,
      ],
    },
    {
      id: 'dog', emoji: '🐕', prompt: 'Name a dog breed',
      zones: [
        `Golden Retriever; Labrador Retriever|Labrador|Lab; German Shepherd; Poodle; Bulldog|English Bulldog;
         Chihuahua; Beagle; Pug; Siberian Husky|Husky`,
        `Dachshund|Wiener dog|Sausage dog; Rottweiler; Pit Bull|Pitbull|American Pit Bull Terrier; Boxer;
         Corgi|Pembroke Welsh Corgi|Welsh Corgi; Great Dane; Shih Tzu; French Bulldog|Frenchie; Border Collie;
         Dalmatian; Doberman|Doberman Pinscher|Dobermann; Yorkshire Terrier|Yorkie; Pomeranian; Labradoodle;
         Goldendoodle; Maltese; Saint Bernard|St Bernard; Australian Shepherd|Aussie; Greyhound; Collie|Rough Collie;
         Bernese Mountain Dog; Shiba Inu; Jack Russell Terrier|Jack Russell; Cocker Spaniel;
         Schnauzer|Miniature Schnauzer`,
        `Akita; Alaskan Malamute|Malamute; Basset Hound; Bloodhound; Bichon Frise;
         Cavalier King Charles Spaniel|Cavalier; Chow Chow; Shar Pei; Samoyed; Newfoundland; Great Pyrenees;
         Mastiff|English Mastiff; Whippet; Weimaraner; Vizsla; Boston Terrier; Pekingese; Papillon; Bull Terrier;
         Irish Setter; English Springer Spaniel|Springer Spaniel; Lhasa Apso; Havanese; Cane Corso;
         Rhodesian Ridgeback; Afghan Hound; Shetland Sheepdog|Sheltie; Old English Sheepdog;
         West Highland White Terrier|Westie|West Highland Terrier; Scottish Terrier|Scottie;
         Staffordshire Bull Terrier|Staffy; Belgian Malinois|Malinois; Cockapoo;
         German Shorthaired Pointer|Pointer; Italian Greyhound; Miniature Pinscher|Min Pin; Bullmastiff; Basenji;
         Chesapeake Bay Retriever; Australian Cattle Dog|Blue Heeler|Heeler`,
        `Borzoi; Saluki; Irish Wolfhound; Komondor; Puli; Leonberger; Tibetan Mastiff;
         Xoloitzcuintli|Xolo|Mexican Hairless; Chinese Crested; Bedlington Terrier; Airedale Terrier|Airedale;
         Kerry Blue Terrier; Norwegian Elkhound; Keeshond; Schipperke; Brussels Griffon; Affenpinscher;
         Portuguese Water Dog; Anatolian Shepherd; Dogue de Bordeaux; Neapolitan Mastiff; Coton de Tulear;
         Japanese Chin; Pharaoh Hound; Ibizan Hound; Flat-Coated Retriever;
         Nova Scotia Duck Tolling Retriever|Toller; Bouvier des Flandres; Briard; Kuvasz; Tosa|Tosa Inu;
         Dandie Dinmont Terrier; Sealyham Terrier; Clumber Spaniel; Lagotto Romagnolo; Spinone Italiano|Spinone;
         Wirehaired Pointing Griffon; Plott Hound; Redbone Coonhound; Treeing Walker Coonhound;
         Entlebucher Mountain Dog; Greater Swiss Mountain Dog`,
        `Otterhound; Azawakh; Catalburun; Mudi; Norwegian Lundehund|Lundehund; Kai Ken; Kishu Ken|Kishu; Shikoku;
         Thai Ridgeback; Stabyhoun; Sloughi; Chinook; Cesky Terrier; Glen of Imaal Terrier; Skye Terrier;
         Sussex Spaniel; Kooikerhondje; Pumi; Bergamasco; Mountain Cur; Lancashire Heeler; Peruvian Inca Orchid;
         Cirneco dell'Etna|Cirneco; Telomian; Hovawart; Jindo|Korean Jindo; Karakachan; Barbet;
         Grand Basset Griffon Vendéen; Biewer Terrier`,
      ],
    },
    {
      id: 'sea', emoji: '🐙', prompt: 'Name a sea creature',
      zones: [
        `Shark; Whale; Dolphin; Octopus; Jellyfish; Starfish|Sea star; Crab; Clownfish; Sea turtle|Turtle`,
        `Squid; Lobster; Shrimp|Prawn; Seahorse; Stingray|Ray; Seal; Sea lion; Orca|Killer whale;
         Great white shark|Great white; Blue whale; Manta ray|Manta; Eel; Coral; Sea urchin; Clam; Oyster;
         Salmon; Tuna; Walrus; Sea otter|Otter; Penguin; Pufferfish|Blowfish; Swordfish;
         Hammerhead shark|Hammerhead; Humpback whale; Narwhal; Anglerfish; Barracuda; Manatee;
         Sea anemone|Anemone`,
        `Krill; Plankton; Mussel; Scallop; Sea cucumber; Barnacle; Cuttlefish; Nautilus; Beluga|Beluga whale;
         Sperm whale; Moray eel|Moray; Marlin; Sailfish; Halibut; Cod; Sardine; Anchovy; Mackerel; Flounder;
         Grouper; Snapper; Lionfish; Triggerfish; Parrotfish; Angelfish; Ocean sunfish|Sunfish|Mola mola;
         Whale shark; Tiger shark; Bull shark; Dugong; Hermit crab; King crab; Nudibranch|Sea slug;
         Sea sponge|Sponge; Giant squid; Blue-ringed octopus; Box jellyfish; Portuguese man o' war|Man o' war;
         Stonefish; Flying fish; Leafy sea dragon|Sea dragon|Seadragon; Horseshoe crab; Elephant seal;
         Leopard seal; Herring; Haddock; Mahi-mahi|Dorado`,
        `Goblin shark; Frilled shark; Megamouth shark; Greenland shark; Vampire squid; Colossal squid;
         Dumbo octopus; Gulper eel; Viperfish; Fangtooth; Hatchetfish; Lanternfish; Barreleye; Blobfish; Oarfish;
         Coelacanth; Hagfish; Lamprey; Wobbegong; Sawfish; Guitarfish; Remora; Wrasse; Cleaner shrimp;
         Mantis shrimp; Giant isopod|Isopod; Sea spider; Brittle star; Sea pen; Siphonophore;
         Comb jelly|Ctenophore; Salp; Pyrosome; Sea butterfly|Pteropod; Copepod; Chiton; Abalone; Conch; Cowrie;
         Limpet; Sea hare; Vaquita; Pilot whale; Bowhead whale; Minke whale; Beaked whale;
         Chimaera|Ghost shark|Ratfish; Garibaldi; Grunion; Opah|Moonfish`,
        `Yeti crab; Zombie worm|Osedax|Bone-eating worm; Pompeii worm; Giant tube worm|Tube worm;
         Mariana snailfish|Snailfish; Cusk eel; Tripod fish; Amphipod; Xenophyophore; Stoplight loosejaw;
         Black swallower; Bigfin squid; Telescope octopus; Glass octopus; Flapjack octopus; Sea pig|Scotoplanes;
         Scaly-foot snail; Bobbit worm; Christmas tree worm; Feather duster worm; Sea gooseberry;
         Venus flower basket; Pelican eel; Bristlemouth; Dragonfish; Cookiecutter shark; Ninja lanternshark;
         Pacific blackdragon; Football fish; Sea toad; Batfish; Frogfish; Handfish; Ribbon eel; Lumpsucker;
         Cuvier's beaked whale; Spookfish`,
      ],
    },
    {
      id: 'cheese', emoji: '🧀', prompt: 'Name a cheese',
      zones: [
        `Cheddar; Mozzarella; Swiss; Parmesan|Parmigiano Reggiano|Parmigiano; Brie; American; Gouda; Pepper Jack`,
        `Feta; Provolone; Monterey Jack|Jack; Colby; Blue cheese|Blue; Cream cheese; Ricotta; Camembert;
         Goat cheese|Chèvre; Gruyère; Havarti; Muenster|Munster; Cottage cheese; Colby Jack; Asiago;
         Pecorino Romano|Pecorino|Romano; String cheese; Velveeta; Halloumi; Mascarpone`,
        `Gorgonzola; Roquefort; Stilton; Manchego; Edam; Emmental|Emmentaler|Emmenthal; Fontina; Burrata; Paneer;
         Queso fresco; Jarlsberg; Limburger; Raclette; Boursin; Comté; Wensleydale; Cotija; Oaxaca; Taleggio;
         Brunost|Gjetost|Brown cheese; Red Leicester; Double Gloucester; Neufchâtel; Quark; Labneh; Queso blanco;
         Bocconcini; Grana Padano`,
        `Reblochon; Époisses; Morbier; Tomme de Savoie|Tomme; Pont-l'Évêque; Saint-Nectaire|St Nectaire; Cantal;
         Beaufort; Mimolette; Caerphilly; Cheshire; Lancashire; Stinking Bishop; Shropshire Blue; Cambozola;
         Danish Blue|Danablu; Leerdammer; Maasdam; Port Salut; Bel Paese; Scamorza; Caciocavallo; Stracchino;
         Robiola; Montasio; Ossau-Iraty; Valençay; Crottin de Chavignol|Crottin; Brillat-Savarin; Livarot;
         Langres; Mahón; Idiazabal; Cabrales; Torta del Casar; Tetilla; Kashkaval; Sulguni; Graviera;
         Kefalotyri; Mizithra; Akkawi; Nabulsi; Chhena`,
        `Casu marzu; Milbenkäse; Pule; Bryndza; Oscypek; Tête de Moine; Vacherin Mont d'Or|Vacherin; Appenzeller;
         Sbrinz; Schabziger; Bitto; Castelmagno; Fiore Sardo; Formaggio di fossa; Puzzone di Moena; Ragusano;
         Murazzano; Herve; Nieheimer; Handkäse; Harzer; Tilsit|Tilsiter; Danbo; Västerbottensost|Vasterbotten;
         Leipäjuusto|Juustoleipä|Bread cheese; Rubing; Chhurpi; Kesong puti; Urda; Byaslag`,
      ],
    },
    {
      id: 'pasta', emoji: '🍝', prompt: 'Name a pasta shape',
      zones: [
        `Spaghetti; Penne; Macaroni|Elbow macaroni|Elbows; Fettuccine; Lasagna|Lasagne; Ravioli; Linguine`,
        `Rigatoni; Farfalle|Bow tie|Bowtie; Rotini; Tortellini; Fusilli; Angel hair|Capellini; Ziti; Orzo; Gnocchi;
         Shells|Conchiglie|Pasta shells; Tagliatelle; Pappardelle; Manicotti; Cannelloni; Vermicelli; Bucatini;
         Orecchiette`,
        `Cavatappi; Ditalini; Gemelli; Campanelle|Gigli; Radiatori; Rotelle|Wagon wheels|Ruote;
         Paccheri; Stelline|Stars; Acini di pepe; Cavatelli; Tortelloni; Agnolotti; Mafaldine|Mafalda|Reginette;
         Casarecce; Strozzapreti; Trofie; Fregola|Fregula; Pastina; Fideo|Fideos; Lumache|Snails; Mostaccioli;
         Garganelli; Tagliolini; Spaghettini; Cappelletti; Anelli|Anelletti`,
        `Pici; Bigoli; Malloreddus; Corzetti|Croxetti; Sedanini; Calamarata; Mezze maniche; Candele; Cappellacci;
         Tortiglioni; Scialatielli; Busiate; Culurgiones; Mezzelune; Sorpresine; Quadretti; Maltagliati;
         Pizzoccheri; Trenette; Bavette; Lagane; Testaroli; Strangozzi; Umbricelli; Gramigna; Conchiglioni;
         Lumaconi`,
        `Su filindeu; Lorighittas; Capunti; Foglie d'ulivo; Cencioni; Lombrichelli; Fileja; Torchio;
         Cappelli del prete; Tripoline; Fazzoletti; Fusi istriani; Lanterne; Creste di gallo; Marille;
         Cascatelli`,
      ],
    },
    {
      id: 'instrument', emoji: '🎻', prompt: 'Name a musical instrument',
      zones: [
        `Piano; Guitar|Electric guitar|Acoustic guitar; Drums|Drum|Drum kit; Violin|Fiddle; Trumpet; Flute;
         Saxophone|Sax`,
        `Cello; Bass guitar|Bass; Clarinet; Harp; Trombone; Ukulele; Tuba; Harmonica; Banjo; Accordion; Xylophone;
         Keyboard; Oboe; Organ; Tambourine; French horn|Horn; Triangle; Viola; Recorder; Bagpipes|Bagpipe;
         Double bass|Upright bass|Contrabass`,
        `Mandolin; Bassoon; Piccolo; Sitar; Didgeridoo; Cymbals|Cymbal; Bongos|Bongo; Congas|Conga; Marimba;
         Glockenspiel; Harpsichord; Synthesizer|Synth; Kazoo; Theremin; Steel drum|Steel pan|Steelpan;
         Timpani|Kettle drum; Lute; Cowbell; Maracas|Maraca; Castanets; Euphonium; Cornet; Sousaphone;
         Snare drum|Snare; Bugle; Ocarina; Pan flute|Panpipes|Pan pipes; Djembe; Tabla; Koto; Shamisen; Erhu;
         Celesta; Vibraphone; Melodica; Dulcimer; Zither; Lyre; Gong`,
        `Hurdy-gurdy; Balalaika; Bouzouki; Oud; Kalimba|Thumb piano|Mbira; Handpan|Hang|Hang drum; Cajón;
         Shakuhachi; Bodhrán; Tin whistle|Penny whistle; Concertina; Bandoneon; Harmonium; Clavichord; Mellotron;
         Glass harmonica|Glass armonica; Flugelhorn; English horn|Cor anglais; Contrabassoon; Alphorn; Sackbut;
         Crumhorn; Shawm; Serpent; Ophicleide; Duduk; Kora; Santoor|Santur; Sarod; Veena; Shehnai; Mridangam;
         Guzheng; Pipa; Sheng; Taiko; Biwa; Gamelan; Charango; Cuatro; Güiro; Cabasa; Washboard;
         Jaw harp|Jew's harp|Mouth harp; Musical saw|Saw; Autoharp; Banjolele; Rainstick; Waterphone; Vuvuzela;
         Keytar`,
        `Nyckelharpa; Hardanger fiddle; Kantele; Gusli; Bombarde; Zurna; Sarangi; Rebab; Kamancheh;
         Morin khuur|Horsehead fiddle; Guqin; Hulusi; Suona; Dizi; Khene|Khaen; Angklung; Kulintang;
         Ondes Martenot; Stylophone; Octobass; Tromba marina; Baryton; Lithophone; Daxophone; Cristal Baschet;
         Theorbo; Cittern; Psaltery; Rebec; Viola da gamba|Gamba; Cimbalom; Tárogató; Hichiriki; Tongue drum;
         Berimbau; Cuíca; Pandeiro; Bullroarer; Udu`,
      ],
    },
    {
      id: 'bone', emoji: '🦴', prompt: 'Name a bone in the human body',
      zones: [
        `Femur|Thigh bone; Skull|Cranium; Rib|Ribs|Rib cage; Vertebra|Vertebrae|Spine|Backbone|Spinal column; Tibia|Shin bone;
         Clavicle|Collarbone; Pelvis|Hip bone|Hip`,
        `Humerus; Fibula; Radius; Ulna; Sternum|Breastbone; Patella|Kneecap; Mandible|Jaw|Jawbone;
         Scapula|Shoulder blade; Coccyx|Tailbone; Sacrum; Phalanges|Phalanx|Finger bone|Toe bone;
         Stapes|Stirrup; Incus|Anvil; Malleus|Hammer; Metacarpals|Metacarpal; Metatarsals|Metatarsal;
         Carpals|Carpal|Wrist bone; Tarsals|Tarsal`,
        `Maxilla; Calcaneus|Heel bone; Hyoid; Atlas; Axis; Talus|Ankle bone|Astragalus; Ilium; Ischium; Pubis;
         Occipital; Parietal; Temporal; Frontal; Zygomatic|Cheekbone; Nasal; Sphenoid; Ethmoid; Scaphoid`,
        `Lunate; Triquetrum; Pisiform; Trapezium; Trapezoid; Capitate; Hamate; Cuboid; Navicular;
         Cuneiform|Cuneiforms; Lacrimal; Palatine; Vomer; Inferior nasal concha|Nasal concha|Turbinate;
         Sesamoid; Xiphoid process|Xiphoid; Manubrium`,
        `Fabella; Os trigonum; Wormian bone|Sutural bone; Os peroneum; Os vesalianum; Accessory navicular`,
      ],
    },
    {
      id: 'constellation', emoji: '✨', prompt: 'Name a constellation',
      zones: [
        `Orion; Ursa Major|Big Dipper|Great Bear; Ursa Minor|Little Dipper|Little Bear; Cassiopeia;
         Scorpius|Scorpio; Leo`,
        `Taurus; Gemini; Aries; Cancer; Virgo; Libra; Sagittarius; Capricornus|Capricorn; Aquarius; Pisces; Draco;
         Pegasus; Andromeda; Perseus; Cygnus|Swan; Lyra; Hercules; Canis Major; Crux|Southern Cross`,
        `Aquila; Cepheus; Centaurus; Canis Minor; Boötes; Auriga; Hydra; Ophiuchus; Corona Borealis; Lupus; Lepus;
         Phoenix; Monoceros|Unicorn; Delphinus; Carina; Corvus; Cetus; Eridanus; Sagitta`,
        `Vulpecula; Columba; Ara; Pavo; Grus; Tucana; Vela; Puppis; Lynx; Lacerta; Leo Minor; Canes Venatici;
         Coma Berenices; Corona Australis; Piscis Austrinus; Serpens; Scutum; Triangulum; Camelopardalis; Fornax;
         Sculptor; Indus; Musca; Crater; Sextans; Equuleus`,
        `Antlia; Apus; Caelum; Chamaeleon; Circinus; Dorado; Horologium; Hydrus; Mensa; Microscopium; Norma;
         Octans; Pictor; Pyxis; Reticulum; Telescopium; Triangulum Australe; Volans`,
      ],
    },
    {
      id: 'solar', emoji: '🪐', prompt: 'Name a planet, moon, or other body in our solar system',
      zones: [
        `Earth; Mars; Jupiter; Saturn; Venus; Mercury; Pluto; Neptune; Uranus; The Moon|Moon|Luna`,
        `Titan; Europa; Io; Ganymede; Callisto; Phobos; Deimos; Ceres; Enceladus; Triton; Charon; Eris;
         Halley's Comet|Halley|Comet Halley`,
        `Makemake; Haumea; Oberon; Titania; Miranda; Ariel; Umbriel; Mimas; Rhea; Iapetus; Dione; Tethys;
         Hyperion; Phoebe; Sedna; Nereid; Vesta; Pallas; Juno; Hale-Bopp|Comet Hale-Bopp`,
        `Amalthea; Himalia; Thebe; Metis; Adrastea; Pandora; Prometheus; Janus; Epimetheus; Atlas; Pan; Proteus;
         Larissa; Puck; Hygiea; Psyche; Eros; Bennu; Ryugu; Itokawa; Gaspra; Ida; Dactyl; Quaoar; Orcus;
         Gonggong; Arrokoth|Ultima Thule; Shoemaker-Levy 9|Shoemaker-Levy; Comet Encke|Encke; Hydra; Nix;
         Kerberos; Styx; Dysnomia; Varuna; Ixion; Chiron; Apophis; Didymos; Dimorphos`,
        `Elara; Pasiphae; Sinope; Lysithea; Carme; Ananke; Leda; Callirrhoe; Themisto; Ymir; Paaliaq; Siarnaq;
         Tarvos; Kiviuq; Ijiraq; Skathi; Mundilfari; Albiorix; Erriapus; Bestla; Narvi; Daphnis; Aegaeon; Methone;
         Pallene; Anthe; Polydeuces; Helene; Telesto; Calypso; Cordelia; Ophelia; Bianca; Cressida; Desdemona;
         Juliet; Portia; Rosalind; Belinda; Perdita; Mab; Cupid; Caliban; Sycorax; Prospero; Setebos; Stephano;
         Trinculo; Francisco; Margaret; Ferdinand; Naiad; Thalassa; Despina; Galatea; Halimede; Sao; Laomedeia;
         Psamathe; Neso; Hippocamp; Weywot; Vanth; Namaka; Hiʻiaka|Hiiaka; Xiangliu; Salacia; Varda`,
      ],
    },
    {
      id: 'shakespeare', emoji: '🎭', prompt: 'Name a Shakespeare play',
      zones: [
        `Romeo and Juliet; Hamlet; Macbeth; Othello; A Midsummer Night's Dream|Midsummer Night's Dream|Midsummer;
         King Lear`,
        `Julius Caesar; The Tempest; Much Ado About Nothing|Much Ado; Twelfth Night; The Taming of the Shrew;
         The Merchant of Venice; As You Like It`,
        `Richard III|Richard 3|Richard the Third; Henry V|Henry 5|Henry the Fifth; Antony and Cleopatra;
         The Winter's Tale; The Comedy of Errors; Titus Andronicus; The Merry Wives of Windsor|Merry Wives;
         Henry IV|Henry 4|Henry the Fourth|Henry IV Part 1|Henry IV Part 2; Coriolanus; All's Well That Ends Well`,
        `Measure for Measure; Richard II|Richard 2|Richard the Second; Troilus and Cressida;
         Love's Labour's Lost|Love's Labor's Lost; The Two Gentlemen of Verona|Two Gentlemen of Verona; Cymbeline;
         Pericles|Pericles, Prince of Tyre; Timon of Athens; King John; Henry VIII|Henry 8|Henry the Eighth`,
        `Henry VI|Henry 6|Henry the Sixth|Henry VI Part 1|Henry VI Part 2|Henry VI Part 3; The Two Noble Kinsmen;
         Edward III|Edward 3|Edward the Third; Sir Thomas More; Cardenio; Love's Labour's Won`,
      ],
    },
    {
      id: 'president', emoji: '🏛️', prompt: 'Name a U.S. president',
      zones: [
        `Abraham Lincoln|Lincoln|Abe Lincoln; George Washington|Washington; Donald Trump|Trump;
         Barack Obama|Obama; Joe Biden|Biden; John F. Kennedy|JFK|Kennedy|John Kennedy`,
        `Ronald Reagan|Reagan; Franklin D. Roosevelt|FDR|Franklin Roosevelt;
         Theodore Roosevelt|Teddy Roosevelt|Roosevelt; Thomas Jefferson|Jefferson;
         George W. Bush|George W Bush|Bush|Dubya; Bill Clinton|Clinton; Richard Nixon|Nixon; Jimmy Carter|Carter;
         George H. W. Bush|George HW Bush|Bush Sr|George Bush; John Adams|Adams;
         Dwight D. Eisenhower|Eisenhower|Ike; Harry S. Truman|Truman; Andrew Jackson|Jackson`,
        `Lyndon B. Johnson|LBJ|Lyndon Johnson|Johnson; Gerald Ford|Ford; James Madison|Madison;
         Ulysses S. Grant|Grant; Woodrow Wilson|Wilson; James Monroe|Monroe; John Quincy Adams;
         Herbert Hoover|Hoover; Calvin Coolidge|Coolidge; William Howard Taft|Taft; Andrew Johnson;
         William McKinley|McKinley`,
        `James K. Polk|Polk; Grover Cleveland|Cleveland; Warren G. Harding|Harding; Martin Van Buren|Van Buren;
         William Henry Harrison|Harrison; Zachary Taylor|Taylor; James Buchanan|Buchanan;
         Rutherford B. Hayes|Hayes; Benjamin Harrison; John Tyler|Tyler; James A. Garfield|Garfield`,
        `Millard Fillmore|Fillmore; Franklin Pierce|Pierce; Chester A. Arthur|Chester Arthur|Arthur`,
      ],
    },
    {
      id: 'capital', emoji: '🏙️', prompt: 'Name a national capital city',
      zones: [
        `London; Paris; Washington, D.C.|Washington DC|Washington|DC; Tokyo; Rome; Berlin; Madrid; Beijing|Peking;
         Moscow; Ottawa`,
        `Canberra; Cairo; Mexico City; Athens; Dublin; Amsterdam; Brussels; Vienna; Lisbon; Stockholm; Oslo;
         Copenhagen; Helsinki; Seoul; Bangkok; New Delhi|Delhi; Buenos Aires; Brasília; Lima; Santiago; Bogotá;
         Havana; Kyiv|Kiev; Warsaw; Prague; Budapest; Bern; Wellington; Jerusalem; Tehran; Baghdad; Nairobi;
         Pretoria; Manila; Jakarta; Hanoi; Ankara; Riyadh; Edinburgh; Reykjavík`,
        `Islamabad; Kabul; Damascus; Beirut; Amman; Doha; Abu Dhabi; Kuwait City; Muscat; Sana'a; Kathmandu;
         Dhaka; Kuala Lumpur; Singapore; Taipei; Ulaanbaatar|Ulan Bator; Pyongyang; Phnom Penh; Vientiane; Caracas;
         Quito; La Paz; Montevideo; Asunción; Panama City; San José; Kingston; Port-au-Prince; Santo Domingo;
         Guatemala City; Managua; San Salvador; Rabat; Algiers; Tunis; Tripoli; Addis Ababa; Accra; Abuja;
         Dakar; Kinshasa; Luanda; Harare; Lusaka; Kampala; Kigali; Mogadishu; Khartoum; Bucharest; Sofia;
         Belgrade; Zagreb; Ljubljana; Bratislava; Vilnius; Riga; Tallinn; Minsk; Tbilisi; Yerevan; Baku;
         Tashkent; Astana|Nur-Sultan; Valletta; Nicosia; Luxembourg; Monaco; Cardiff; Sarajevo; Colombo`,
        `Naypyidaw|Nay Pyi Taw; Sucre; Tegucigalpa; Dodoma; Antananarivo; Belfast; Tirana; Skopje; Podgorica;
         Chișinău|Chisinau; Pristina; Bishkek; Dushanbe; Ashgabat; Thimphu; Bandar Seri Begawan; Dili; Malé;
         Manama; Port Moresby; Suva; Apia; Nukuʻalofa|Nuku'alofa; Bridgetown; Belmopan; Georgetown; Paramaribo;
         Port of Spain; Nassau; Yamoussoukro; Ouagadougou; Niamey; N'Djamena; Nouakchott; Asmara;
         Djibouti City; Juba; Lilongwe; Maseru; Mbabane; Libreville; Brazzaville; Bangui; Malabo; Conakry;
         Bissau; Freetown; Monrovia; Porto-Novo; Lomé; Banjul; Praia; Port Louis; Moroni; Gitega; Bamako;
         Yaoundé; Maputo; Windhoek; Gaborone; Vaduz; San Marino; Andorra la Vella;
         Sri Jayawardenepura Kotte|Kotte`,
        `Victoria; Basseterre; Kingstown; Castries; Roseau; St. George's|Saint George's; St. John's|Saint John's;
         Port Vila; Honiara; South Tarawa|Tarawa; Funafuti; Yaren; Ngerulmud; Majuro; Palikir; São Tomé`,
      ],
    },
    {
      id: 'gem', emoji: '💎', prompt: 'Name a gemstone or mineral',
      zones: [
        `Diamond; Ruby; Emerald; Sapphire; Amethyst; Pearl; Opal`,
        `Topaz; Jade; Turquoise; Garnet; Quartz; Onyx; Aquamarine; Amber; Peridot; Tanzanite; Citrine; Moonstone;
         Obsidian; Rose quartz; Lapis lazuli|Lapis; Tourmaline; Agate`,
        `Zircon; Jasper; Malachite; Alexandrite; Tiger's eye|Tiger eye; Bloodstone; Spinel; Morganite; Carnelian;
         Hematite; Pyrite|Fool's gold; Feldspar; Calcite; Fluorite; Labradorite; Beryl; Chalcedony; Kunzite;
         Iolite; Rhodochrosite; Sunstone; Jet; Selenite; Gypsum; Talc; Graphite; Corundum; Moissanite;
         Cubic zirconia; Azurite; Apatite; Sodalite; Coral`,
        `Benitoite; Painite; Taaffeite; Grandidierite; Jadeite; Nephrite; Chrysoberyl; Chrysocolla; Chrysoprase;
         Andalusite; Kyanite; Titanite|Sphene; Danburite; Prehnite; Larimar; Charoite; Sugilite; Ammolite;
         Tsavorite; Demantoid; Rhodolite; Spessartine; Moldavite|Tektite; Variscite; Smithsonite; Hemimorphite;
         Unakite; Serpentine; Amazonite; Aventurine; Howlite; Ametrine; Heliodor; Goshenite; Kornerupine;
         Sinhalite; Dumortierite; Mica; Galena; Magnetite; Cinnabar; Bornite|Peacock ore; Stibnite; Wulfenite;
         Vanadinite`,
        `Musgravite; Jeremejevite; Poudretteite; Red beryl|Bixbite; Serendibite; Kyawthuite; Pezzottaite;
         Hibonite; Zektzerite; Ekanite; Kämmererite; Hackmanite; Tugtupite; Euclase; Phenakite; Sapphirine;
         Clinohumite; Jadarite; Vesuvianite|Idocrase; Haüyne|Hauynite; Petalite; Pollucite; Scorodite`,
      ],
    },
    {
      id: 'spice', emoji: '🌿', prompt: 'Name a spice or herb',
      zones: [
        `Black pepper|Pepper; Cinnamon; Basil; Oregano; Garlic|Garlic powder; Paprika|Smoked paprika; Parsley;
         Mint; Rosemary`,
        `Thyme; Cumin; Nutmeg; Ginger; Turmeric; Cilantro|Coriander; Dill; Sage; Chili powder|Chili|Chilli;
         Cayenne; Bay leaf|Bay leaves|Bay; Vanilla; Cloves|Clove; Chives; Curry powder|Curry; Saffron; Allspice;
         Cardamom; Onion powder; Red pepper flakes|Chili flakes|Crushed red pepper`,
        `Fennel; Anise|Aniseed; Star anise; Mustard seed|Mustard; Tarragon; Marjoram; Lemongrass; Caraway;
         Fenugreek; Sesame; Poppy seed; Celery seed; Juniper|Juniper berries; Sumac; Za'atar; Garam masala;
         Five spice|Chinese five spice; Herbes de Provence; Old Bay; Lavender; Chervil; Savory; Horseradish;
         Wasabi; Mace; Lemon balm; Spearmint; Peppermint; Pink peppercorn; White pepper;
         Sichuan pepper|Szechuan pepper; Ras el hanout; Berbere; Harissa; Chipotle; Ancho; Galangal;
         Makrut lime leaf|Kaffir lime leaves|Lime leaf; Curry leaves|Curry leaf; Borage`,
        `Asafoetida|Hing; Ajwain|Carom seeds; Nigella|Kalonji|Black seed|Black cumin; Annatto|Achiote;
         Grains of paradise|Melegueta pepper; Long pepper; Cubeb; Mahlab|Mahleb; Epazote; Lovage; Sorrel; Hyssop;
         Shiso|Perilla; Culantro; Rue; Angelica; Amchur|Amchoor|Mango powder; Kokum; Dukkah; Baharat;
         Shichimi togarashi|Togarashi; Furikake; Advieh; Panch phoron; Tajín; Aleppo pepper; Urfa biber;
         Gochugaru; Sansho; Wattleseed; Lemon myrtle; Pandan; Holy basil|Tulsi; Thai basil;
         Vietnamese coriander|Rau ram; Black cardamom`,
        `Mastic; Sweet woodruff; Tonka bean; Grains of Selim; Mountain pepper|Tasmanian pepper; Anardana; Kencur;
         Fingerroot; Calamus; Orris root; Costmary; Hoja santa; Pápalo; Mugwort; Voatsiperifery; Timur;
         Sweet cicely|Cicely; Myrtle; Boldo; Uziza`,
      ],
    },
    {
      id: 'vegetable', emoji: '🥕', prompt: 'Name a vegetable',
      zones: [
        `Carrot; Broccoli; Potato; Lettuce|Iceberg lettuce; Tomato; Onion; Corn; Cucumber; Spinach`,
        `Celery; Peas|Pea; Green beans|Green bean|String beans; Bell pepper|Pepper; Cabbage; Cauliflower;
         Zucchini|Courgette; Sweet potato; Asparagus; Mushroom; Kale; Brussels sprouts|Brussel sprouts;
         Eggplant|Aubergine; Garlic; Pumpkin; Radish; Beet|Beetroot; Squash; Artichoke`,
        `Leek; Turnip; Parsnip; Okra; Bok choy|Pak choi; Arugula|Rocket; Yam; Butternut squash; Shallot;
         Scallion|Green onion|Spring onion; Collard greens|Collards; Swiss chard|Chard; Watercress; Endive;
         Radicchio; Fennel; Kohlrabi; Rutabaga|Swede; Jalapeño; Edamame; Lima bean; Chickpea|Garbanzo;
         Snap peas|Sugar snap peas; Snow peas; Bean sprouts; Romaine; Cassava|Yuca|Manioc; Taro; Horseradish;
         Mustard greens; Daikon; Jicama; Celeriac|Celery root; Water chestnut; Bamboo shoots; Acorn squash;
         Spaghetti squash`,
        `Salsify; Sunchoke|Jerusalem artichoke; Romanesco; Gai lan|Kai lan|Chinese broccoli; Choy sum;
         Napa cabbage; Tatsoi; Mizuna; Dandelion greens; Purslane; Fiddleheads|Fiddlehead; Ramps|Wild garlic|Ramson;
         Burdock|Gobo; Lotus root; Bitter melon|Bitter gourd; Chayote; Tomatillo; Nopales|Nopal|Cactus paddle;
         Malanga; Oca; Ulluco; Mashua; Yacón; Kabocha; Delicata; Cardoon; Samphire|Sea beans;
         Broccolini|Baby broccoli; Rapini|Broccoli rabe|Cime di rapa; Escarole; Frisée; Mâche|Lamb's lettuce;
         Garlic scapes; Pea shoots; Celtuce; Winged bean; Luffa; Moringa|Drumstick`,
        `Skirret; Crosne|Chinese artichoke; Scorzonera|Black salsify; Hamburg parsley|Parsley root;
         Good King Henry; Orache; Sea kale; Agretti; Puntarelle; Ensete; Arracacha; Tiger nut|Chufa;
         Water spinach|Kangkong; Ash gourd|Winter melon; Pointed gourd|Parwal; Ivy gourd|Tindora; Snake gourd;
         Tinda; Elephant foot yam; Mangelwurzel; Lablab`,
      ],
    },
    {
      id: 'greek', emoji: '🏺', prompt: 'Name a figure from Greek mythology',
      zones: [
        `Zeus; Poseidon; Hades; Athena; Aphrodite; Apollo; Hercules|Heracles`,
        `Hera; Ares; Hermes; Artemis; Achilles; Medusa; Persephone; Demeter; Dionysus; Hephaestus; Perseus;
         Odysseus|Ulysses; Pandora; Prometheus; Kronos|Cronus|Cronos; Atlas; Icarus; Narcissus; Eros; Gaia|Gaea;
         Minotaur; Cerberus; Pegasus; Helen of Troy|Helen; Hestia; Nike; Jason; Theseus; Orpheus; Cyclops`,
        `Ajax; Hector; Paris; Agamemnon; Menelaus; Patroclus; Penelope; Oedipus; Antigone; Ariadne; Daedalus;
         Midas; Sisyphus; Tantalus; Hydra; Chimera; Sirens|Siren; Harpies|Harpy; Furies|Erinyes; Fates|Moirai;
         Muses|Muse; Pan; Rhea; Uranus|Ouranos; Hyperion; Helios; Selene; Eos; Nemesis; Hecate|Hekate; Morpheus;
         Hypnos; Thanatos; Charon; Polyphemus; Circe; Calypso; Cassandra; Echo; Adonis; Ganymede; Psyche; Tyche;
         Iris; Triton; Medea; Atalanta; Bellerophon; Castor; Pollux; Leda; Europa; Io; Orion; Chaos; Typhon;
         Scylla; Charybdis; Sphinx`,
        `Hippolyta; Andromeda; Danaë; Electra; Orestes; Clytemnestra; Iphigenia; Priam; Hecuba; Aeneas; Laocoön;
         Telemachus; Nestor; Tiresias; Arachne; Niobe; Pygmalion; Galatea; Ixion; Phaethon; Asclepius; Hygieia;
         Themis; Mnemosyne; Oceanus; Tethys; Coeus; Crius; Iapetus; Phoebe; Theia; Metis; Styx; Erebus; Nyx;
         Tartarus; Aether; Hemera; Eris; Ate; Momus; Nereus; Proteus; Amphitrite; Thetis; Cadmus; Minos;
         Pasiphae; Endymion; Hyacinthus|Hyacinth; Marsyas; Actaeon; Callisto; Leto; Maia; Dione; Hebe;
         Eileithyia; Enyo; Deimos; Phobos; Harmonia; Hermaphroditus; Priapus; Aristaeus; Ladon; Geryon; Echidna;
         Argus|Argus Panoptes; Talos`,
        `Ophion; Eurynome; Phanes; Chronos; Ananke; Pontus; Ourea; Thalassa; Aergia; Alastor; Achlys; Oizys;
         Philotes; Geras; Apate; Dolos; Sophrosyne; Lethe; Keres; Oneiroi; Phantasos; Phobetor|Icelus; Palaemon;
         Leucothea; Glaucus; Zelus; Kratos; Bia; Pallas; Perses; Astraeus; Asteria; Lelantos; Clymene;
         Epimetheus; Menoetius; Dike; Eunomia; Eirene; Alecto; Megaera; Tisiphone; Atropos; Clotho; Lachesis;
         Thalia; Clio; Calliope; Erato; Euterpe; Melpomene; Polyhymnia; Terpsichore; Urania; Boreas; Zephyrus;
         Notus; Eurus`,
      ],
    },
  ];

  if (typeof module === 'object' && module.exports) module.exports = list;
  else (root.TRENCH_CATEGORIES = root.TRENCH_CATEGORIES || []).push(...list);
})(typeof self !== 'undefined' ? self : this);
