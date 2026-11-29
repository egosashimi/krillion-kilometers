/*
 * Trench — depth charts, part 2. Same format as data-1.js.
 */
(function (root) {
  const list = [
    {
      id: 'olympic', emoji: '🏅', prompt: 'Name a Summer Olympic sport or event (any year)',
      zones: [
        `Swimming; Gymnastics; Track and field|Athletics|Track; Basketball; Soccer|Football; Tennis; Volleyball;
         Boxing`,
        `Diving; Wrestling; Cycling; Rowing; Fencing; Archery; Weightlifting; Judo; Taekwondo; Beach volleyball;
         Golf; Baseball; Softball; Water polo; Equestrian|Show jumping|Dressage|Horse riding;
         Table tennis|Ping pong; Badminton; Rugby sevens|Rugby; Sailing; Skateboarding; Surfing; Triathlon;
         Marathon; Hurdles; Long jump; High jump; Pole vault; Javelin; Shot put; Discus; Field hockey|Hockey;
         Handball; Karate; 100 metres|100m|100 meters|Sprint|Sprinting`,
        `Canoeing|Canoe|Kayaking|Kayak; Artistic swimming|Synchronized swimming; Trampoline; Rhythmic gymnastics;
         Modern pentathlon|Pentathlon; Decathlon; Heptathlon; Hammer throw; Triple jump; Steeplechase;
         Race walking|Racewalk; BMX; Mountain biking; Sport climbing|Climbing|Rock climbing;
         Breaking|Breakdancing; Shooting; Open water swimming|Marathon swimming; Relay; Keirin; Cricket; Lacrosse;
         Flag football; Squash; Pommel horse; Balance beam; Uneven bars; Rings; Vault; Parallel bars;
         Floor exercise|Floor`,
        `Tug of war; Polo; Croquet; Basque pelota|Pelota; Jeu de paume|Real tennis; Rackets; Motorboating|Powerboating;
         Roque; Live pigeon shooting|Pigeon shooting; Art competitions; Plunge for distance; Standing long jump;
         Standing high jump; Rope climbing; Club swinging; Weight throw|56-pound weight throw; Underwater swimming;
         Cross-country running; Canoe slalom|Slalom; Madison; Omnium; Team pursuit; Kitesurfing|Kiteboarding;
         Windsurfing|Boardsailing; Freestyle BMX; Sabre|Saber; Épée; Foil; Skeet; Greco-Roman wrestling`,
        `Obstacle swimming; Equestrian vaulting; Horse long jump; Horse high jump; Glima; Korfball; Roller hockey;
         Pesäpallo; Bowling; Wushu; Gliding; Kaatsen; Savate; Budo; Water skiing; Alpinism; Duelling pistol;
         Tandem cycling; Military patrol; Bandy`,
      ],
    },
    {
      id: 'currency', emoji: '💰', prompt: 'Name a currency (past or present)',
      zones: [
        `Dollar|US dollar|USD; Euro; Pound|British pound|Pound sterling|Sterling|GBP; Yen|Japanese yen; Peso`,
        `Rupee|Indian rupee; Yuan|Renminbi|RMB|Chinese yuan; Franc|Swiss franc; Ruble|Rouble; Bitcoin;
         Canadian dollar|Loonie; Australian dollar; Won; Lira|Turkish lira; Krone; Krona; Real|Brazilian real;
         Rand; Shekel; Dinar; Rupiah`,
        `Baht; Dong; Złoty; Forint; Koruna; Riyal|Rial; Dirham; Ringgit; Peseta; Deutsche Mark|Mark|Deutschmark;
         Drachma; Guilder; Escudo; Shilling; Naira; Cedi; Birr; Hryvnia; Leu; Lev; Kuna; Taka; Afghani; Tenge;
         Sol|Peruvian sol; Bolívar; Colón; Quetzal; Córdoba; Lempira; Balboa; Gourde; Kwacha; Kwanza; Pula;
         Ethereum; Dogecoin; Doubloon; Denarius; Ducat; Florin`,
        `Lek; Dram; Manat; Lari; Som; Somoni; Tugrik|Tögrög; Kip; Riel; Kyat; Ngultrum; Rufiyaa; Pataca; Ouguiya;
         Ariary; Loti; Lilangeni; Nakfa; Dalasi; Leone; Kina; Vatu; Tala; Paʻanga|Pa'anga; Guaraní; Boliviano;
         Sucre; Austral; Cruzeiro; Markka; Schilling; Irish pound|Punt; Tolar; Kroon; Litas; Lats; ECU|Ecu;
         Sestertius; Obol; Talent; Thaler|Taler; Groat; Farthing; Guinea; Crown; Piastre|Piaster; Rentenmark;
         Zaire; Inti; Mohur; Tael; Cowrie shell|Cowrie; Wampum`,
        `Rai stones|Rai stone|Rai; Kissi penny; Manilla; Tetradrachm; Stater; Solidus; Bezant; Livre; Sou;
         Louis d'or; Pistole; Piece of eight|Pieces of eight|Real de a ocho; Mancus; Sceat; Noble; Tanga; Koban;
         Ryō|Ryo; Aspron; Follis; Siliqua; Aureus; Quadrans; Dupondius; Hyperpyron; Kreuzer; Pfennig; Heller;
         Groschen; Batzen; Rappen; Öre`,
      ],
    },
    {
      id: 'code', emoji: '💻', prompt: 'Name a programming language',
      zones: [
        `Python; JavaScript|JS; Java; C++|CPP|C plus plus; C; C#|C sharp; HTML`,
        `Ruby; PHP; Swift; Go|Golang; Rust; SQL; TypeScript|TS; Kotlin; R; Perl; Scratch; MATLAB;
         Assembly|ASM|Assembler; BASIC; Visual Basic|VB|VB.NET; Lua; Dart; Bash|Shell; CSS`,
        `Haskell; Scala; Fortran; COBOL; Lisp|Common Lisp; Pascal; Objective-C|ObjC; Julia; Elixir; Erlang;
         Clojure; F#|F sharp; Groovy; Prolog; Delphi; Ada; Smalltalk; Scheme; OCaml; PowerShell; Solidity; Zig;
         Elm; CoffeeScript; Racket; Logo; VBA; ActionScript; Verilog; VHDL; Mojo`,
        `Simula; ALGOL; APL; BCPL; B; PL/I|PL1; Forth; Tcl; Rexx; AWK; Crystal; Nim; Haxe; D; Apex; ABAP; LabVIEW;
         GDScript; Carbon; Raku|Perl 6; Hack; Idris; Agda; Coq|Rocq; Lean; Eiffel; Modula-2|Modula; Oberon; Self;
         Io; Factor; J; K; Q; Red; Rebol; Pony; Vala; Gleam; V|Vlang; Odin; Hare; Chapel; Ballerina; PureScript;
         ReasonML|Reason; ReScript; Standard ML|SML; Miranda; Clean; Mercury; Curry; Dylan; Boo; Ceylon; Fantom;
         Wolfram Language|Mathematica|Wolfram; SAS; Stata`,
        `Befunge; Malbolge; INTERCAL; Whitespace; Piet; Shakespeare; Chef; LOLCODE; ArnoldC; Unlambda; Ook!|Ook;
         Rockstar; Emojicode; Jelly; 05AB1E; GolfScript; Pyth; SNOBOL; JOSS; Plankalkül; FLOW-MATIC|Flowmatic;
         Short Code; Autocode; IPL; COMTRAN; JOVIAL; MUMPS|M; CLU; Sather; Icon; Occam; Joy; Nemerle; Zonnon; ATS`,
      ],
    },
    {
      id: 'bird', emoji: '🦜', prompt: 'Name a bird',
      zones: [
        `Eagle|Bald eagle; Robin; Penguin; Owl; Parrot; Crow; Pigeon; Flamingo; Hummingbird; Blue jay; Cardinal;
         Ostrich; Chicken|Hen|Rooster; Duck`,
        `Dove; Hawk; Falcon|Peregrine falcon; Seagull|Gull; Sparrow; Swan; Goose; Turkey; Peacock|Peafowl; Pelican;
         Toucan; Woodpecker; Vulture; Stork; Heron; Emu; Kiwi; Canary; Finch; Raven; Magpie;
         Parakeet|Budgie|Budgerigar; Cockatoo; Macaw; Kingfisher; Starling; Swallow; Puffin; Albatross; Condor;
         Crane; Quail; Pheasant; Mockingbird; Oriole; Bluebird; Wren`,
        `Mallard; Loon; Ibis; Egret; Cormorant; Osprey; Kestrel; Kite; Harrier; Buzzard; Roadrunner; Nightingale;
         Lark|Skylark; Thrush; Warbler; Chickadee; Nuthatch; Titmouse|Tit; Grackle; Blackbird; Cuckoo; Hornbill;
         Lyrebird; Kookaburra; Cassowary; Rhea; Dodo; Bird of paradise; Quetzal; Tern; Sandpiper; Plover; Grouse;
         Partridge; Ptarmigan; Swift; Purple martin|Martin; Goldfinch; Cockatiel; Lovebird; Myna|Mynah; Shoebill;
         Secretary bird; Blue-footed booby|Booby; Frigatebird; Gannet; Kea; Kākāpō|Kakapo;
         Whip-poor-will; Nighthawk; Junco; Towhee; Tanager; Bunting; Cedar waxwing|Waxwing; Meadowlark;
         Killdeer; Avocet; Roseate spoonbill|Spoonbill; Harpy eagle; Golden eagle; Snowy owl; Barn owl;
         Great horned owl`,
        `Hoatzin; Potoo; Frogmouth|Tawny frogmouth; Oilbird; Sapsucker; Flicker; Phoebe; Vireo; Kinglet;
         Gnatcatcher; Dipper; Wagtail; Pipit; Shrike; Bulbul; Drongo; Sunbird; Honeyeater; Bowerbird;
         Fairywren|Fairy wren; Pardalote; Weka; Takahē|Takahe; Tūī|Tui; Kākā|Kaka; Bee-eater; Roller; Hoopoe;
         Trogon; Motmot; Jacamar; Puffbird; Barbet; Tinamou; Guan; Curassow; Chachalaca; Jacana; Limpkin;
         Sunbittern; Kagu; Seriema; Bustard; Sandgrouse; Pratincole; Skua; Jaeger; Murre|Guillemot;
         Razorbill|Auk; Petrel; Shearwater; Fulmar; Grebe; Coot; Moorhen; Rail; Gallinule; Bittern; Hamerkop;
         Ibisbill; Wallcreeper; Treecreeper; Nightjar; Wryneck; Crossbill; Grosbeak; Redstart; Bobolink;
         Dickcissel; Cowbird; Phalarope; Dunlin; Godwit; Curlew; Whimbrel; Turnstone; Oystercatcher; Stilt;
         Snipe; Woodcock`,
        `Hihi; Kōkako|Kokako; Tīeke|Saddleback; Rifleman; Bushtit; Verdin; Wrentit; Phainopepla; Mesite; Asity;
         Sapayoa; Broadbill; Pitta; Antpitta; Tapaculo; Ovenbird; Woodcreeper; Manakin; Cotinga; Bellbird;
         Umbrellabird; Cock-of-the-rock; Plantcutter; Sharpbill; Scrubbird; Bristlebird; Thornbill; Whipbird;
         Logrunner; Sittella; Riflebird; Satinbird; Berrypecker; Wattle-eye; Batis; Helmetshrike; Bushshrike;
         Rockfowl|Picathartes; Rockjumper; Sugarbird; Hypocolius; Palmchat; Olive warbler; Wattlebird; Moho;
         Huia; Moa; Elephant bird; Great auk; Passenger pigeon; Carolina parakeet; Ivory-billed woodpecker`,
      ],
    },
    {
      id: 'cocktail', emoji: '🍸', prompt: 'Name a cocktail',
      zones: [
        `Margarita; Martini|Dirty martini; Mojito; Piña colada; Cosmopolitan|Cosmo; Bloody Mary; Old Fashioned`,
        `Manhattan; Daiquiri; Long Island Iced Tea|Long Island; Mai Tai; Moscow Mule; Negroni;
         Whiskey sour|Whisky sour; Gin and tonic|G&T; Sex on the Beach; Mimosa; Aperol spritz|Spritz;
         Tequila sunrise; White Russian; Screwdriver; Espresso martini; Paloma; Cuba libre|Rum and coke;
         Mint julep; Sangria; Bellini; Tom Collins`,
        `Sidecar; Gimlet; Black Russian; Caipirinha; Pisco sour; Dark 'n' Stormy|Dark and Stormy; Hurricane;
         Zombie; Singapore Sling; French 75; Sazerac; Boulevardier; Mudslide; Kamikaze; Lemon drop;
         Appletini|Apple martini; Grasshopper; Irish coffee; Hot toddy; Eggnog; Michelada; Salty dog; Greyhound;
         Sea Breeze; Bay Breeze; Fuzzy navel; Blue Lagoon; Harvey Wallbanger; Rusty Nail; Godfather; Rob Roy;
         Gibson; Vesper; Aviation; Bramble; Painkiller; Bahama Mama; Kir Royale|Kir; Amaretto sour; Penicillin;
         Paper Plane; Last Word; Corpse Reviver; Jungle Bird`,
        `Clover Club; Bee's Knees; Hanky Panky; Vieux Carré; Ramos Gin Fizz|Ramos fizz; Gin fizz;
         Brandy Alexander|Alexander; Stinger; Sherry cobbler; Jack Rose; Ward Eight; Mary Pickford; El Presidente;
         Hemingway daiquiri|Papa doble; Navy grog; Fog cutter; Scorpion; Missionary's Downfall; Saturn;
         Three Dots and a Dash; Suffering Bastard; Bijou; Martinez; Tuxedo; Brooklyn; Red Hook;
         Remember the Maine; Monkey Gland; Blood and Sand; Bobby Burns; Widow's Kiss; Pegu Club; Southside;
         Gold Rush; Naked and Famous; Oaxaca Old Fashioned; Trinidad Sour; Caipiroska; Batida; Canchánchara;
         Chilcano; Cola de mono; Terremoto; Fernet con coca|Fernandito; Tinto de verano; Kalimotxo|Calimocho;
         Pimm's Cup|Pimms; Snowball; Black Velvet; Boilermaker; Pickleback; Sgroppino; Americano; Garibaldi;
         Hugo|Hugo spritz`,
        `Tipperary; Bamboo; Adonis; Corn 'n' Oil|Corn and Oil; Death in the Afternoon; Zaza; Fish House Punch;
         Tom and Jerry; Sherry flip|Flip; Smoking Bishop; Wassail; Cherry Bounce; Syllabub; Posset; Coquito;
         Sangrita; Agua de Valencia; Tremblement de terre|Earthquake; Satan's Whiskers; Twentieth Century; Blinker;
         Toronto; Seelbach; Alaska; Diamondback; Cameron's Kick; Algonquin; Doctor Funk; Test Pilot; Port Light;
         Chartreuse Swizzle; Queen's Park Swizzle; Hotel Nacional`,
      ],
    },
    {
      id: 'boardgame', emoji: '🎲', prompt: 'Name a board game',
      zones: [
        `Monopoly; Chess; Scrabble; Clue|Cluedo; Checkers|Draughts; Candy Land|Candyland; Risk; Sorry!|Sorry`,
        `Battleship; Connect Four|Connect 4; The Game of Life|Game of Life|Life; Trivial Pursuit;
         Catan|Settlers of Catan; Chutes and Ladders|Snakes and Ladders; Operation; Guess Who?|Guess Who;
         Mouse Trap|Mousetrap; Jenga; Pictionary; Backgammon; Go|Baduk|Weiqi; Stratego; Othello|Reversi;
         Ticket to Ride; Mancala; Ludo|Parcheesi|Pachisi; Trouble; Yahtzee; Hungry Hungry Hippos; Boggle;
         Mastermind`,
        `Pandemic; Carcassonne; Codenames; Axis & Allies; Diplomacy; Mahjong|Mah-jongg; Shogi;
         Xiangqi|Chinese chess; Chinese checkers; Cranium; Taboo; Splendor; 7 Wonders|Seven Wonders; Azul;
         Wingspan; Terraforming Mars; Gloomhaven; Twilight Imperium; Scattergories; Balderdash; Kingdomino; Dixit;
         Mysterium; King of Tokyo; Small World; Agricola; Puerto Rico; Power Grid; Patchwork; Blokus; Qwirkle;
         Sequence; Rummikub; Upwords; Payday; Tic-tac-toe|Noughts and crosses; Hive; Root; Everdell; Scythe;
         Spirit Island; Arkham Horror; Betrayal at House on the Hill|Betrayal`,
        `Senet; Royal Game of Ur|Game of Ur; Nine Men's Morris|Mills; Hnefatafl|Tafl; Fanorona; Oware|Awari; Bao;
         Chaturanga; Shatranj; Halma; Konane; Alquerque; Fox and Geese; Brass|Brass Birmingham;
         Through the Ages; Caylus; El Grande; Tigris & Euphrates; Tikal; Torres; Acquire; Cosmic Encounter;
         Dune; Survive: Escape from Atlantis|Survive; HeroQuest; Talisman; Fireball Island;
         Crossbows and Catapults; Stay Alive; Mall Madness; Dream Phone; Girl Talk; Don't Wake Daddy; Hotels;
         Kill Doctor Lucky; Tsuro; Santorini; Onitama; Lost Cities; Hanabi; Concordia; Orléans; Viticulture;
         Great Western Trail; Mage Knight; Twilight Struggle; Le Havre; Race for the Galaxy; Terra Mystica;
         Lords of Waterdeep; Takenoko; Jaipur; Kemet; Cyclades; Eclipse; Ra; Modern Art; Hey, That's My Fish!;
         Abalone; GIPF; YINSH; Quoridor; Pente; Gomoku; Hex; Havannah; TwixT|Twixt; Arimaa`,
        `Mehen; Patolli; Puluc; Bul; Ludus latrunculorum|Latrunculi; Petteia; Tablut; Ard Rí; Brandubh;
         Fidchell; Gwyddbwyll; Surakarta; Yoté; Seega; Bagh-Chal; Pallanguzhi; Chaupar; Mū tōrere; Hasami shogi;
         Janggi|Korean chess; Makruk|Thai chess; Sittuyin; Shatar; Tamerlane chess; Courier chess; Kriegspiel;
         Anti-Monopoly; The Landlord's Game; The Mansion of Happiness; The Checkered Game of Life`,
      ],
    },
    {
      id: 'color', emoji: '🎨', prompt: 'Name a color',
      zones: [
        `Red; Blue; Green; Yellow; Purple; Orange; Pink; Black; White`,
        `Brown; Gray|Grey; Teal; Turquoise; Magenta; Cyan; Maroon; Navy|Navy blue; Violet; Indigo; Lavender; Beige;
         Gold; Silver; Crimson; Lime|Lime green; Tan; Cream; Coral; Peach; Mint|Mint green; Olive; Aqua; Burgundy;
         Fuchsia; Scarlet; Ivory; Lilac; Sky blue|Baby blue; Hot pink; Charcoal; Royal blue; Forest green; Mauve;
         Salmon; Rose; Mustard; Khaki`,
        `Periwinkle; Chartreuse; Vermilion; Cerulean; Ochre|Ocher; Sienna|Burnt sienna; Umber|Burnt umber;
         Mahogany; Rust; Taupe; Amber; Emerald; Jade; Sapphire; Ruby; Cobalt|Cobalt blue; Ultramarine; Azure;
         Sepia; Puce; Plum; Eggplant|Aubergine; Wine; Cherry; Raspberry; Blush; Champagne; Bronze; Copper; Sage;
         Seafoam|Seafoam green; Slate|Slate gray; Gunmetal; Off-white; Eggshell; Alabaster; Sand; Caramel;
         Chocolate; Coffee; Mocha; Cinnamon; Tangerine; Apricot; Marigold; Canary|Canary yellow; Lemon;
         Neon green; Kelly green; Hunter green; Midnight blue; Powder blue; Steel blue; Denim;
         Cornflower|Cornflower blue; Electric blue; Orchid; Cerise; Carmine; Cardinal; Brick red; Oxblood;
         Burnt orange; Pumpkin; Terracotta; Rose gold`,
        `Heliotrope; Wenge; Gamboge; Celadon; Viridian; Phthalo green|Phthalo blue|Phthalo; Prussian blue;
         Payne's grey|Payne's gray; Falu red; Coquelicot; Smaragdine; Glaucous; Fulvous; Xanadu; Zaffre;
         Caput mortuum; Mummy brown; Isabelline; Feldgrau; Atomic tangerine; Razzmatazz; Wisteria; Thistle;
         Byzantium; Tyrian purple; Aureolin; Citrine; Saffron; Jonquil; Fallow; Bistre; Cordovan; Sarcoline;
         Eburnean; Amaranth; Haint blue; Vantablack; International Klein Blue|IKB|Klein blue; Tiffany blue;
         Millennial pink; Mountbatten pink; Eigengrau; Arsenic; Verdigris; Cinnabar; Smalt; Sang de boeuf;
         Nankeen; Chamoisee; Drab; Ecru; Greige; Fawn; Buff; Russet; Auburn; Titian`,
        `Hooker's green; Lincoln green; Skobeloff; Wild Watermelon; YInMn blue|YInMn; Scheele's green;
         Paris green; Orpiment; Realgar; Indian yellow; Dragon's blood; Kermes; Woad; Orchil|Archil; Maya blue;
         Egyptian blue; Han purple; Lead-tin yellow; Naples yellow; Vandyke brown; Stil de grain; Bice; Celeste;
         Kobicha; Gris-de-lin; Elephant's breath; Dead salmon; Incarnadine; Nacarat`,
      ],
    },
    {
      id: 'tree', emoji: '🌳', prompt: 'Name a type of tree',
      zones: [
        `Oak; Pine; Maple; Palm|Palm tree; Birch; Willow|Weeping willow; Apple; Redwood; Cherry|Cherry blossom`,
        `Elm; Spruce; Fir|Douglas fir; Cedar; Sequoia|Giant sequoia; Aspen; Ash; Cypress; Magnolia; Dogwood;
         Hickory; Walnut; Beech; Poplar; Sycamore; Cottonwood; Baobab; Banyan; Eucalyptus|Gum tree; Bamboo;
         Olive; Juniper; Chestnut; Hemlock; Mahogany; Teak; Joshua tree; Coconut|Coconut palm; Orange; Lemon;
         Peach; Pear; Fig; Mango; Larch`,
        `Alder; Yew; Linden|Lime tree|Basswood; Hawthorn; Rowan|Mountain ash; Hazel; Hornbeam; Sassafras;
         Mulberry; Persimmon; Pecan; Almond; Catalpa; Tulip tree|Tulip poplar; Sweetgum; Black locust|Locust;
         Honey locust; Mimosa; Acacia; Jacaranda; Ginkgo|Gingko; Monkey puzzle|Araucaria; Rubber tree; Ebony;
         Rosewood; Sandalwood; Balsa; Cork oak; Bristlecone pine; Ponderosa pine; Lodgepole pine; Tamarack;
         Buckeye; Horse chestnut; Box elder; Sugar maple; Japanese maple; Red maple; Holly; Boxwood; Myrtle;
         Bay laurel|Laurel; Redbud; Crabapple; Plum; Apricot; Avocado; Cacao; Coffee; Neem; Kapok|Ceiba;
         Mangrove; Tupelo|Black gum; Bald cypress; Dawn redwood; Cedar of Lebanon; Arborvitae|Thuja; Sumac`,
        `Wollemi pine; Dragon blood tree|Dragon tree; Quiver tree; Bottle tree; Paperbark|Melaleuca; Jarrah; Karri;
         Kauri; Rimu; Tōtara|Totara; Pōhutukawa|Pohutukawa; Kōwhai|Kowhai; Ironwood; Lignum vitae; Osage orange;
         Hackberry; Pawpaw; Yellowwood; Kentucky coffeetree; Sourwood; Hophornbeam; Serviceberry; Witch hazel;
         Empress tree|Paulownia; Tree of heaven|Ailanthus; Sal; Sacred fig|Bodhi tree|Peepal; Ashoka; Tamarind;
         Mopane; Marula; Umbrella thorn; Whistling thorn; Sausage tree; Fever tree; Silk floss tree;
         Royal poinciana|Flamboyant|Flame tree; Frangipani|Plumeria; Breadfruit; Jackfruit; Durian; Cashew;
         Brazil nut; Macadamia; Pistachio; Carob; Argan; Date palm; Raffia palm; Coco de mer; Talipot palm;
         Hinoki; Sugi|Japanese cedar; Katsura; Zelkova; Camphor; Cassia; Clove; Nutmeg; Allspice`,
        `Monkeypod|Monkey pod; Ombú; Rainbow eucalyptus; Snow gum; Ghost gum; Huon pine; King Billy pine;
         Celery-top pine; Antarctic beech; Southern beech|Nothofagus; Alerce; Lenga; Ñire; Coihue; Quebracho;
         Lapacho; Palo santo; Palo verde; Desert willow; Smoke tree; Franklinia|Franklin tree; Pond apple;
         Gumbo-limbo; Poisonwood; Manchineel; Strangler fig; Cecropia; Brazilwood|Pau-brasil`,
      ],
    },
    {
      id: 'dino', emoji: '🦕', prompt: 'Name a dinosaur or prehistoric creature',
      zones: [
        `Tyrannosaurus rex|T. rex|T rex|Tyrannosaurus; Triceratops; Velociraptor|Raptor; Stegosaurus;
         Brontosaurus; Pterodactyl|Pterodactylus; Brachiosaurus`,
        `Spinosaurus; Ankylosaurus; Diplodocus; Pteranodon; Parasaurolophus; Allosaurus; Apatosaurus; Iguanodon;
         Pachycephalosaurus; Dilophosaurus; Mosasaurus; Megalodon; Woolly mammoth|Mammoth;
         Smilodon|Saber-toothed tiger|Sabre-toothed tiger|Sabertooth; Plesiosaurus|Plesiosaur; Gallimimus;
         Compsognathus; Archaeopteryx; Giganotosaurus; Carnotaurus; Argentinosaurus; Utahraptor`,
        `Deinonychus; Therizinosaurus; Oviraptor; Microraptor; Troodon; Maiasaura; Edmontosaurus; Hadrosaurus;
         Corythosaurus; Styracosaurus; Protoceratops; Psittacosaurus; Baryonyx; Suchomimus; Carcharodontosaurus;
         Albertosaurus; Gorgosaurus; Daspletosaurus; Megalosaurus; Ceratosaurus; Coelophysis; Herrerasaurus;
         Eoraptor; Plateosaurus; Camarasaurus; Dreadnoughtus; Patagotitan; Titanosaurus; Kentrosaurus;
         Euoplocephalus; Nodosaurus; Dimetrodon; Ichthyosaurus|Ichthyosaur; Quetzalcoatlus; Elasmosaurus;
         Liopleurodon; Dunkleosteus; Trilobite; Mastodon; Ammonite; Megatherium|Giant ground sloth; Glyptodon;
         Woolly rhinoceros|Woolly rhino; Terror bird; Titanoboa; Sarcosuchus; Deinosuchus; Pachyrhinosaurus;
         Amargasaurus; Mamenchisaurus; Sinosauropteryx; Yutyrannus; Tarbosaurus; Majungasaurus; Irritator;
         Ouranosaurus`,
        `Concavenator; Muttaburrasaurus; Minmi; Leaellynasaura; Australovenator; Masiakasaurus; Rajasaurus;
         Abelisaurus; Cryolophosaurus; Guanlong; Dilong; Mononykus; Shuvuuia; Citipati; Gigantoraptor;
         Deinocheirus; Struthiomimus; Ornithomimus; Heterodontosaurus; Scelidosaurus; Sauropelta; Borealopelta;
         Zuul; Stygimoloch; Dracorex; Lambeosaurus; Shantungosaurus; Saurolophus; Kosmoceratops; Nasutoceratops;
         Einiosaurus; Centrosaurus; Chasmosaurus; Torosaurus; Leptoceratops; Hypsilophodon; Thescelosaurus;
         Tenontosaurus; Camptosaurus; Brachylophosaurus; Nigersaurus; Sauroposeidon; Supersaurus; Barosaurus;
         Saltasaurus; Europasaurus; Hatzegopteryx; Rhamphorhynchus; Dimorphodon; Nothosaurus; Tanystropheus;
         Helicoprion; Anomalocaris; Opabinia; Hallucigenia; Eurypterid|Sea scorpion; Meganeura; Arthropleura;
         Tiktaalik; Lystrosaurus; Gorgonops|Gorgonopsid; Moschops; Edaphosaurus; Postosuchus;
         Paraceratherium|Indricotherium; Andrewsarchus; Entelodont|Hell pig; Megaloceros|Irish elk; Diprotodon;
         Thylacoleo; Basilosaurus; Ambulocetus; Pakicetus; Livyatan`,
        `Mei long; Bambiraptor; Halszkaraptor; Balaur; Yi qi; Ambopteryx; Epidexipteryx; Anchiornis; Jeholornis;
         Confuciusornis; Hesperornis; Ichthyornis; Vegavis; Bajadasaurus; Brachytrachelopan; Mapusaurus;
         Tyrannotitan; Meraxes; Llukalkan; Sigilmassasaurus; Ichthyovenator; Becklespinax; Proceratosaurus;
         Juratyrant; Eotyrannus; Moros; Suskityrannus; Timurlengia; Nanuqsaurus; Lythronax; Teratophoneus;
         Bistahieversor; Alioramus; Qianzhousaurus; Zhuchengtyrannus; Dynamoterror; Thanatotheristes;
         Medusaceratops; Spiclypeus; Wendiceratops; Regaliceratops; Sinoceratops; Ajkaceratops; Yinlong; Aquilops;
         Gryposaurus; Ugrunaaluk; Pegomastax; Fruitadens; Tianyulong; Kulindadromeus; Qantassaurus;
         Diluvicursor; Weewarrasaurus; Kunbarrasaurus`,
      ],
    },
    {
      id: 'language', emoji: '🗣️', prompt: 'Name a language',
      zones: [
        `English; Spanish; French; Mandarin|Chinese|Mandarin Chinese; German; Japanese; Italian; Russian; Arabic;
         Portuguese`,
        `Korean; Hindi; Latin; Greek; Dutch; Swedish; Hebrew; Turkish; Polish; Cantonese; Vietnamese; Thai;
         Tagalog|Filipino; American Sign Language|ASL|Sign language; Bengali|Bangla; Urdu; Persian|Farsi; Swahili;
         Norwegian; Danish; Finnish; Irish|Irish Gaelic|Gaelic; Ukrainian; Indonesian; Punjabi`,
        `Esperanto; Czech; Hungarian; Romanian; Bulgarian; Serbian; Croatian; Slovak; Slovenian; Lithuanian;
         Latvian; Estonian; Icelandic; Welsh; Scottish Gaelic; Catalan; Basque; Galician; Albanian; Armenian;
         Georgian; Tamil; Telugu; Marathi; Gujarati; Kannada; Malayalam; Nepali; Sinhala; Khmer; Lao; Burmese;
         Malay; Javanese; Mongolian; Kazakh; Uzbek; Pashto; Kurdish; Amharic; Somali; Yoruba; Igbo; Hausa; Zulu;
         Xhosa; Afrikaans; Haitian Creole; Hawaiian; Māori|Maori; Navajo; Cherokee; Quechua; Yiddish; Sanskrit;
         Ancient Egyptian; Aramaic; Old English; Klingon; Hmong; Tibetan; Uyghur; Belarusian; Macedonian;
         Bosnian; Maltese; Luxembourgish`,
        `Faroese; Frisian; Breton; Cornish; Manx; Romansh; Sardinian; Corsican; Occitan; Ladino; Sorbian;
         Kashubian; Sámi|Sami; Karelian; Chuvash; Tatar; Bashkir; Yakut|Sakha; Chechen; Avar; Ossetian; Abkhaz;
         Tajik; Turkmen; Kyrgyz; Dari; Balochi; Sindhi; Kashmiri; Konkani; Tulu; Odia|Oriya; Assamese; Maithili;
         Bhojpuri; Santali; Dzongkha; Tetum; Cebuano|Bisaya; Ilocano; Hiligaynon; Sundanese; Balinese; Tok Pisin;
         Fijian; Samoan; Tongan; Tahitian; Chamorro; Marshallese; Palauan; Inuktitut; Greenlandic|Kalaallisut;
         Cree; Ojibwe; Lakota; Dakota; Mohawk; Hopi; Zuni; Nahuatl; Yucatec Maya|Maya|Mayan; Kʼicheʼ|K'iche'|Kiche;
         Guarani; Aymara; Mapudungun; Wolof; Fula|Fulani; Twi|Akan; Ewe; Lingala; Kikuyu; Luganda; Kinyarwanda;
         Kirundi; Malagasy; Shona; Sesotho; Setswana; Tigrinya; Oromo; Berber|Tamazight; Coptic; Akkadian;
         Sumerian; Hittite; Etruscan; Gothic; Old Norse; Middle English; Pali; Geʽez|Ge'ez; Phoenician; Elamite;
         Tocharian; Sogdian; Avestan; Ugaritic; Quenya; Sindarin; Dothraki; Na'vi; Toki Pona; Lojban; Volapük;
         Interlingua; Ido`,
        `Ainu; Ket; Burushaski; Nivkh; Yaghan; Pirahã; Kusunda; Nihali; Hadza; Sandawe; Taa|ǃXóõ; Juǀʼhoan|Ju'hoan;
         Khoekhoe|Nama; Archi; Ubykh; Livonian; Votic; Ingrian; Veps; Ter Sámi; Pite Sámi; Yurok; Karuk; Hupa;
         Haida; Tlingit; Eyak; Wichita; Osage; Comanche; Chickasaw; Tuscarora; Mutsun; Wiyot; Ayapaneco;
         Silbo Gomero; Ithkuil; Láadan; Solresol; Pitkern|Pitcairn-Norfolk; Rotokas; Tuyuca; Arrernte;
         Pitjantjatjara; Warlpiri; Yolŋu Matha|Yolngu; Guugu Yimithirr; Tiwi; Dyirbal; Rapa Nui; Niuean;
         Tokelauan; Tuvaluan; Nauruan; Rotuman; Hawaiian Pidgin; Gullah; Michif; Chinook Jargon;
         Cappadocian Greek; Tsakonian; Griko; Yevanic`,
      ],
    },
    {
      id: 'flower', emoji: '🌸', prompt: 'Name a flower',
      zones: [
        `Rose; Tulip; Sunflower; Daisy; Lily; Orchid; Daffodil`,
        `Carnation; Lavender; Lilac; Peony; Hydrangea; Iris; Marigold; Poppy; Violet; Dandelion;
         Chrysanthemum|Mum; Lotus; Jasmine; Gardenia; Hibiscus; Magnolia; Cherry blossom|Sakura; Begonia; Petunia;
         Geranium; Pansy; Zinnia; Dahlia; Lily of the valley; Morning glory; Snapdragon; Tiger lily; Azalea;
         Camellia; Gerbera|Gerbera daisy; Baby's breath; Buttercup; Forget-me-not; Bluebell; Calla lily;
         Poinsettia; Honeysuckle; Wisteria; Bird of paradise|Strelitzia; Aster; Gladiolus`,
        `Freesia; Ranunculus; Anemone; Hyacinth; Crocus; Snowdrop; Amaryllis; Lisianthus; Foxglove; Hollyhock;
         Larkspur; Delphinium; Cosmos; Calendula; Nasturtium; Sweet pea; Primrose; Cornflower|Bachelor's button;
         Clematis; Bougainvillea; Plumeria|Frangipani; Protea; Anthurium; Heliconia; Columbine;
         Coneflower|Echinacea; Black-eyed Susan|Rudbeckia; Goldenrod; Yarrow; Lupine|Lupin; Edelweiss; Heather;
         Gorse; Trillium; Bleeding heart; Allium; Verbena; Lantana; Salvia; Phlox; Impatiens; Fuchsia; Gazania;
         Alstroemeria; Stephanotis; Tuberose; Oleander; Rhododendron; Forsythia; Sweet William; Statice;
         Moonflower; Passionflower|Passion flower; Water lily; Cyclamen; Hellebore|Christmas rose; Peace lily;
         African violet`,
        `Corpse flower|Titan arum; Rafflesia; Ghost orchid; Jade vine; Kadupul; Middlemist red; Chocolate cosmos;
         Parrot's beak; Hoya|Wax flower; Gloriosa|Flame lily; Kangaroo paw; Waratah; Banksia; Wattle;
         Sturt's desert pea; Bottlebrush; Pincushion protea|Leucospermum; Vanda; Cattleya;
         Phalaenopsis|Moth orchid; Dendrobium; Lady's slipper; Bee orchid; Monkey orchid; Celosia|Cockscomb;
         Love-in-a-mist|Nigella; Scabiosa|Pincushion flower; Craspedia|Billy buttons; Sea holly|Eryngium;
         Astrantia; Veronica; Gaillardia|Blanket flower; Coreopsis; Dianthus; Lobelia; Ageratum; Alyssum;
         Portulaca|Moss rose; Torenia; Nemesia; Osteospermum; Penstemon; Agapanthus; Crocosmia; Nerine;
         Red hot poker|Kniphofia; Foxtail lily|Eremurus; Fritillaria|Fritillary; Grape hyacinth|Muscari; Scilla;
         Camassia; Trout lily; Bloodroot; Hepatica; Pasqueflower; Mayapple; Jack-in-the-pulpit;
         Queen of the night|Night-blooming cereus; Indian paintbrush; Bluebonnet; Fireweed; Lady's mantle;
         Bee balm|Bergamot; Valerian; Tansy; Feverfew; Chamomile; Borage`,
        `Shenzhen Nongke orchid; Juliet rose; Youtan Poluo; Gibraltar campion; Kokiʻo|Kokio;
         Ghost plant|Indian pipe; Hydnora; Sapria; Queen of the Andes|Puya raimondii; Bat flower|Tacca;
         Hot lips|Hooker's lips; Naked man orchid; Flying duck orchid; Tulip orchid|Anguloa; Parrot flower;
         Carrion flower|Stapelia; Dittany; Asphodel; Saxifrage; Gentian; Soldanella; Jewelweed; Turtlehead;
         Obedient plant; Cardinal flower; Spiderwort; Joe-Pye weed; Ironweed; Rattlesnake master; Prairie smoke;
         Shooting star; Sego lily; Mariposa lily; Fairy duster; Ocotillo; Brittlebush`,
      ],
    },
    {
      id: 'car', emoji: '🚗', prompt: 'Name a car brand',
      zones: [
        `Toyota; Ford; Honda; Chevrolet|Chevy; BMW; Tesla; Mercedes-Benz|Mercedes|Benz; Ferrari; Lamborghini`,
        `Nissan; Volkswagen|VW; Audi; Porsche; Jeep; Dodge; Hyundai; Kia; Subaru; Mazda; Lexus; Jaguar; Cadillac;
         Buick; GMC; Chrysler; Volvo; Land Rover|Range Rover; Mitsubishi; Bugatti; Rolls-Royce; Bentley;
         Aston Martin; Maserati; Mini; Fiat; Lincoln; Acura; Infiniti; Ram; McLaren`,
        `Peugeot; Renault; Citroën; Alfa Romeo; Lotus; Pagani; Koenigsegg; Suzuki; Genesis; Rivian; Lucid; Polestar;
         Smart; Saab; Pontiac; Oldsmobile; Plymouth; Mercury; Saturn; Hummer; DeLorean; Scion; SEAT; Škoda; Opel;
         Vauxhall; Dacia; Lada; BYD; Geely; Isuzu; Daihatsu; Tata; Mahindra; MG; Datsun; Studebaker; Packard;
         Edsel; AMC; Maybach; Alpine; Cupra; Lancia; Abarth; Morgan; TVR; Triumph; Austin`,
        `Hudson; Nash; DeSoto; Kaiser; Willys; Tucker; Cord; Duesenberg; Auburn; Pierce-Arrow; Stutz;
         Hispano-Suiza; Isotta Fraschini; Bizzarrini; De Tomaso; Iso; Spyker; Donkervoort; Noble; Caterham;
         Ariel; Ginetta; Jensen; Bristol; Rover; Hillman; Humber; Sunbeam; Riley; Wolseley; Morris; Reliant;
         Trabant; Wartburg; Moskvitch; Zastava|Yugo; Tatra; Simca; Talbot; Panhard; Facel Vega; Matra; Borgward;
         NSU; Wanderer; Horch; DKW; Glas; Rimac; Fisker; Karma; Lynk & Co; NIO; XPeng; Li Auto; Zeekr; Hongqi;
         Great Wall; Chery; Haval; Proton; Perodua; VinFast; Togg; Holden; Saleen; Hennessey; SSC; Rezvani;
         Vector; Mosler; Panoz; Shelby`,
        `Arash; Ascari; Keating; Trion; Zenvo; W Motors; Laraki; Aurus; ZIL; GAZ; Marussia; Hindustan; Premier;
         Kantanka; Innoson; Mobius; Bufori; Inokom; Dartz; Gumpert; Apollo; Artega; Melkus; Wiesmann; Isdera; RUF;
         Alpina; Venturi; Hommell; Aixam; Ligier; Microcar; Peel; Messerschmitt; Heinkel; Goggomobil; Bond;
         Gordon Murray Automotive|GMA; Vencer; Glickenhaus; Czinger; Aptera; Elio; Bollinger; Canoo; Lordstown;
         Faraday Future; Byton; Sono Motors; Lightyear`,
      ],
    },
    {
      id: 'bread', emoji: '🥖', prompt: 'Name a type of bread',
      zones: [
        `Baguette; Sourdough; White bread; Rye; Bagel; Croissant; Pita; Naan; Brioche; Whole wheat|Wholemeal`,
        `Ciabatta; Focaccia; Tortilla; Cornbread; Pumpernickel; Banana bread; Challah; Multigrain; English muffin;
         Biscuit; Garlic bread; Flatbread; Roti; Chapati; Soda bread|Irish soda bread; Pretzel; Breadstick;
         Hamburger bun|Bun; Dinner roll|Roll; Texas toast; Monkey bread; Zucchini bread`,
        `Panettone; Concha|Pan dulce; Bolillo; Arepa; Injera; Lavash; Matzo|Matzah; Paratha; Puri|Poori; Bhatura;
         Kulcha; Johnnycake; Hush puppy|Hushpuppy; Scone; Crumpet; Bannock; Fry bread; Stollen; Pandoro; Babka;
         Kaiser roll; Potato bread; Milk bread|Shokupan|Hokkaido milk bread; Mantou|Steamed bun; Bao; Pain de mie;
         Fougasse; Pain au chocolat; Simit; Pide; Khachapuri; Pão de queijo|Cheese bread; Damper; Sopaipilla;
         Bialy; Hot cross bun; Chelsea bun; Brötchen; Pumpkin bread; Raisin bread; Ezekiel bread`,
        `Vollkornbrot; Pain d'épi|Épi; Pain de campagne; Boule; Bâtard; Ficelle; Michetta; Pane carasau; Piadina;
         Grissini; Taralli; Pane di Altamura; Coppia ferrarese; Pan de cristal; Mollete; Telera; Pan de muerto;
         Rosca de reyes; Barmbrack; Farl; Stottie cake; Bara brith; Lardy cake; Cottage loaf; Bloomer;
         Barm cake|Barm; Oatcake; Lefse; Flatbrød; Knäckebröd|Crispbread; Limpa; Rugbrød; Kalach;
         Borodinsky|Borodino bread; Lepinja; Pogača; Somun; Lángos; Kifli; Pulla; Barbari; Sangak; Taftoon;
         Kaʿak|Ka'ak; Manakish|Manoushe; Markook; Laffa; Jachnun; Malawach; Kubaneh; Bazlama; Gözleme; Chorek;
         Tingmo; Shaobing; Youtiao; Melonpan|Melon pan; Anpan; Pandesal|Pan de sal; Ensaymada; Roti canai; Appam;
         Kisra; Bammy; Coco bread; Hallulla; Marraqueta; Chipa; Broa; Massa sovada|Portuguese sweet bread;
         Anadama; Sally Lunn; Salt-rising bread; Parker House roll; Spoonbread|Spoon bread`,
        `Hardtack|Ship's biscuit; Manchet; Maslin; Horse bread; Trencher; Panis quadratus; Taguella; Sheermal;
         Bakarkhani; Girda; Tsoureki; Prosphora; Christopsomo; Kürtőskalács|Chimney cake; Schüttelbrot;
         Vinschgauer; Aish baladi; Lahoh; Canjeero; Dabo; Kitcha; Ambasha; Agege bread; Tapalapa; Cemita;
         Pambazo; Kulich; Karavai`,
      ],
    },
    {
      id: 'dance', emoji: '💃', prompt: 'Name a dance or dance style',
      zones: [
        `Ballet; Hip hop|Hip-hop; Salsa; Tango; Waltz; Tap|Tap dance; Breakdance|Breakdancing|Breaking; Jazz`,
        `Swing; Ballroom; Contemporary; Modern|Modern dance; Cha-cha|Cha-cha-cha; Foxtrot; Samba; Rumba;
         Line dancing|Line dance; Square dancing|Square dance; Belly dance|Belly dancing; Flamenco;
         Irish dance|Irish dancing|Riverdance; Polka; Twerking|Twerk; Macarena; Disco; Bachata; Merengue; Zumba;
         Lindy hop; Charleston; Jive; Hula; Pole dance|Pole dancing; Krump|Krumping; Popping; The Twist|Twist;
         Electric slide`,
        `Paso doble; Quickstep; Viennese waltz; Mambo; Lambada; Kizomba; Zouk; Cumbia; Dancehall; Bhangra; Kathak;
         Bharatanatyam; Bollywood; Capoeira; Clogging; Stepping|Step; Voguing|Vogue; Waacking; Locking; Tutting;
         House; Shuffle|Melbourne shuffle; Jitterbug; Boogie-woogie; Shag; Balboa; Can-can|Cancan; Mazurka;
         Polonaise; Minuet; Contra dance; Morris dance|Morris dancing; Highland dance|Highland dancing; Céilí;
         Haka; Tinikling; Lion dance; Dragon dance; Butoh; Odissi; Kuchipudi; Garba; Dandiya Raas|Dandiya;
         Sevillanas; Jota; Tarantella; Hora; Kolo; Sirtaki; Fandango; Bolero; Floss; Dougie; Nae nae; Dab;
         Running man; The Robot|Robot; Cupid Shuffle; Cha Cha Slide; The Hustle|Hustle; Mashed potato;
         Hand jive; Bunny hop; Conga; Limbo; Chicken dance; Harlem shake`,
        `Gavotte; Cotillion; Allemande; Bourrée; Courante; Sarabande; Jig|Gigue; Reel; Hornpipe; Strathspey;
         Pavane; Galliard; La volta|Volta; Branle; Quadrille; Lancers; Schottische; Varsovienne;
         Two-step|Texas two-step; West Coast Swing; Cakewalk; Black Bottom; Big Apple; Shim sham; Krakowiak;
         Oberek; Csárdás; Verbunkos; Hopak|Gopak; Trepak; Khorovod; Lezginka; Dabke|Dabkeh; Zeibekiko; Hasapiko;
         Tsamiko; Kalamatianos; Horon; Halay; Attan; Ahidus; Schuhplattler; Ländler; Zwiefacher; Bon Odori;
         Awa Odori; Eisa; Nihon buyo|Buyo; Kecak; Legong; Barong; Pendet; Saman; Jaipong; Buchaechum|Fan dance;
         Talchum; Cham; Yangge; Apsara; Ramwong; Kandyan; Kathakali; Mohiniyattam; Manipuri; Sattriya; Chhau;
         Yakshagana; Lavani; Ghoomar; Kalbelia; Bihu; Giddha; Gumboot dance|Gumboot; Pantsula; Indlamu; Adumu;
         Agbadza; Kpanlogo; Coupé-décalé; Ndombolo; Soukous; Mapouka; Azonto; Gwara gwara; Kuduro; Semba;
         Marrabenta; Séga; Maloya; Tamure; Siva; Fa'ataupati; Meke; Kapa haka; Poi; Joropo; Marinera; Cueca;
         Chacarera; Zamba; Malambo; Huayno; Diablada; Caporales; Saya; Morenada; Tinku; Festejo; Plena; Bomba;
         Son jarocho; Jarabe tapatío|Mexican hat dance; Danzón; Guaguancó; Pachanga; Boogaloo; Forró; Frevo;
         Maracatu; Axé; Lundu; Maxixe; Carimbó`,
        `Saltarello; Estampie; Farandole; Rigaudon; Passepied; Loure; Chaconne; Passacaglia; Canarios; Moresca;
         Bergamasca; Basse danse; Tourdion; Pyrrhic dance; Hyporchema; Kordax; Emmeleia; Sikinnis; Geranos;
         Tripudium; Bacchu-ber; Ezpatadantza; Pauliteiros; Muiñeira; Verdiales; Seguidilla; Zapateado; Paloteo;
         Hambo; Polska; Springar; Halling; Pols; Snoa; Rheinländer; Humppa; Jenkka; Letkajenkka|Letkiss; Sârba;
         Călușari|Calus; Rachenitsa; Pravo horo; Paidushko; Teshkoto; Kolomyjka; Arkan; Hutsulka; Kozachok;
         Barynya; Yablochko`,
      ],
    },
    {
      id: 'myth', emoji: '🐉', prompt: 'Name a mythical creature',
      zones: [
        `Dragon; Unicorn; Mermaid; Vampire; Werewolf; Phoenix; Bigfoot|Sasquatch; Fairy|Faerie; Ghost`,
        `Griffin|Gryphon; Centaur; Pegasus; Minotaur; Kraken; Loch Ness Monster|Nessie; Yeti|Abominable Snowman;
         Troll; Goblin; Elf; Dwarf; Ogre; Giant; Zombie; Banshee; Gnome; Leprechaun; Cyclops; Medusa|Gorgon;
         Hydra; Sphinx; Chupacabra; Genie|Djinn|Jinn; Siren; Basilisk; Cerberus; Gargoyle; Wendigo; Mothman;
         Pixie; Sprite; Imp; Demon; Satyr; Faun; Nymph; Golem; Hippogriff`,
        `Kitsune; Tengu; Kappa; Oni; Baku; Naga; Garuda; Rakshasa; Qilin|Kirin; Fenghuang; Thunderbird;
         Jersey Devil; Skinwalker; Jackalope; Kelpie; Selkie; Brownie; Boggart; Changeling; Dullahan; Púca|Pooka;
         Will-o'-the-wisp; Wyvern; Manticore; Chimera; Harpy; Cockatrice; Leviathan; Behemoth; Roc; Valkyrie;
         Fenrir; Jörmungandr|Midgard Serpent; Sleipnir; Draugr; Níðhöggr|Nidhogg; Succubus; Incubus; Lamia;
         Scylla; Typhon; Bunyip; Yowie; Taniwha; Tikbalang; Aswang; Manananggal; Baba Yaga; Domovoi; Rusalka;
         Firebird; Leshy; Kikimora; Koschei; Zmey; Dybbuk; Ziz; Ifrit; Ghoul; Simurgh; Huma; Anzû|Anzu; Lamassu;
         Ammit; Tarasque; Melusine; Ogopogo; Champ; Mokele-mbembe; La Llorona; El Cucuy|Cucuy|El Coco; Nagual;
         Ahuizotl; Cadejo; Curupira; Boitatá; Mapinguari; Encantado; Saci`,
        `Bakeneko; Nekomata; Jorōgumo; Rokurokubi; Nurikabe; Tsukumogami; Yuki-onna; Kuchisake-onna; Tsuchinoko;
         Ittan-momen; Umibōzu; Ningyo; Amabie; Gashadokuro; Nue; Inugami; Shisa; Haetae|Haechi; Gumiho;
         Dokkaebi; Bonnacon; Catoblepas; Leucrotta; Yale; Peryton; Amphisbaena; Questing Beast; Caladrius;
         Barghest; Black Shuck; Grindylow; Jenny Greenteeth; Nuckelavee; Each-uisge; Cù-sìth; Cait sìth;
         Redcap; Bean nighe; Ghillie Dhu; Blue men of the Minch; Afanc; Gwyllgi; Knucker; Lambton Worm;
         Tatzelwurm; Krampus; Perchta; Erlking; Nachzehrer; Wolpertinger; Strigoi; Pricolici; Bies; Vodyanoy;
         Alkonost; Sirin; Gamayun; Huldra; Nisse|Tomte; Nøkken|Neck|Nix; Lindworm; Hafgufa; Fossegrim; Menehune;
         Patupaiarehe; Drop bear; Min Min light; Rainbow Serpent; Yara-ma-yha-who; Hoop snake; Hodag; Squonk;
         Fur-bearing trout; Snallygaster; Wampus cat; Qalupalik; Adlet; Akhlut; Piasa; Mishipeshu|Underwater panther;
         Uktena; Horned serpent; Ahool; Orang pendek; Kapre; Tiyanak; Bakunawa; Nuno; Pontianak|Kuntilanak;
         Penanggalan; Toyol; Makara; Vetala; Yali; Gandaberunda; Sharabha; Kinnara; Yaksha`,
        `Abada; Grootslang; Tokoloshe; Impundulu; Mamlambo; Inkanyamba; Adze; Asanbosam; Ninki Nanka;
         Emela-ntouka; Kongamato; Nandi bear; Popobawa; Biloko; Jengu; Mami Wata; Aziza; Al-mi'raj; Buraq;
         Shahmaran; Zahhak; Div; Peri; Shadhavar; Karkadann; Camahueto; Trauco; Invunche|Imbunche; Caleuche;
         Pombero; Luison|Lobizón; Teju Jagua; Chonchon; Muki; Pishtaco; Tunche; Yacumama; Ucumar; Tizheruk;
         Ceffyl Dŵr; Bannik; Ovinnik; Likho; Drekavac; Bukavac; Myling; Iku-Turso; Hiisi; Mo'o; Adaro; Mimi;
         Muldjewangk; Sigbin`,
      ],
    },
    {
      id: 'bug', emoji: '🐞', prompt: 'Name a bug (insect, spider, or other creepy-crawly)',
      zones: [
        `Ant; Bee|Honeybee; Butterfly; Spider; Mosquito; Fly|Housefly; Ladybug|Ladybird; Cockroach|Roach`,
        `Beetle; Grasshopper; Dragonfly; Wasp; Moth; Cricket; Caterpillar; Firefly|Lightning bug; Termite; Flea;
         Tick; Scorpion; Centipede; Millipede; Praying mantis|Mantis; Hornet; Bumblebee; Stink bug; Gnat;
         Louse|Lice; Bed bug|Bedbug; Earwig; Cicada; Locust; Stick insect|Walking stick|Stick bug;
         Monarch butterfly|Monarch; Tarantula; Black widow; Daddy longlegs|Harvestman; Silverfish; Aphid;
         Fruit fly; Horsefly; Yellowjacket; Pill bug|Roly poly|Woodlouse`,
        `Weevil; Dung beetle; Stag beetle; Rhinoceros beetle; June bug; Japanese beetle; Boll weevil;
         Water strider|Pond skater; Mayfly; Damselfly; Lacewing; Katydid|Bush cricket; Leafhopper; Mealybug;
         Scale insect; Thrips; Whitefly; Sawfly; Hoverfly; Crane fly|Mosquito hawk; Botfly; Tsetse fly; Sandfly;
         Midge; Mite; Chigger; Brown recluse; Wolf spider; Jumping spider; Orb weaver; Funnel-web spider;
         Huntsman spider; Camel spider|Solifugid; Vinegaroon|Whip scorpion; Assassin bug;
         Giant water bug|Water bug|Toe-biter; Backswimmer; Antlion|Doodlebug; Velvet ant; Tarantula hawk;
         Mud dauber; Paper wasp; Carpenter bee; Carpenter ant; Fire ant; Army ant; Leafcutter ant; Bullet ant;
         Atlas moth; Luna moth; Hawk moth|Sphinx moth|Hummingbird moth; Silkworm|Silk moth;
         Spongy moth|Gypsy moth; Tent caterpillar; Inchworm; Swallowtail; Painted lady; Blue morpho|Morpho;
         Cabbage white; Hercules beetle; Goliath beetle; Bombardier beetle; Tiger beetle; Click beetle;
         Ground beetle; Rove beetle; Blister beetle; Longhorn beetle; Jewel beetle; Emerald ash borer;
         Bark beetle; Mealworm; Glowworm; Springtail; Cockchafer|Maybug; Spotted lanternfly|Lanternfly;
         Asian giant hornet|Murder hornet; Orchid mantis; Leaf insect; Wētā|Weta; Mole cricket;
         Camel cricket|Cave cricket; Jerusalem cricket|Potato bug`,
        `Wireworm; Dobsonfly|Hellgrammite; Alderfly; Snakefly; Scorpionfly; Caddisfly; Stonefly; Webspinner;
         Ice crawler|Grylloblattid; Twisted-wing parasite|Strepsiptera; Fig wasp; Gall wasp; Ichneumon wasp;
         Emerald cockroach wasp|Jewel wasp; Cuckoo wasp; Fairyfly; Horntail; Treehopper; Spittlebug|Froghopper;
         Planthopper; Cochineal; Lac insect; Psyllid; Phylloxera; Kissing bug|Triatomine; Ambush bug; Lace bug;
         Squash bug; Boxelder bug; Shield bug; Wheel bug; Bat bug; Water scorpion; Water boatman;
         Whirligig beetle; Diving beetle; Burying beetle|Sexton beetle; Carrion beetle; Darkling beetle;
         Dermestid|Hide beetle; Deathwatch beetle; Powderpost beetle; Oil beetle; Namib beetle|Fogstand beetle;
         Titan beetle; Violin beetle; Giraffe weevil; Trilobite beetle; Peacock spider; Diving bell spider;
         Trapdoor spider; Ogre-faced spider|Net-casting spider; Spitting spider; Bolas spider;
         Darwin's bark spider; Goliath birdeater; Pseudoscorpion; Whip spider|Amblypygid; Velvet worm;
         Tardigrade|Water bear; Pill millipede; House centipede|Scutigera; Giant centipede; Snow flea; Bee fly;
         Robber fly; Stalk-eyed fly; Bat fly; Louse fly; Flesh fly; Blowfly|Bluebottle|Greenbottle;
         Phorid fly|Scuttle fly; Black soldier fly; Deer fly; Snipe fly; Owlfly; Mantidfly|Mantisfly;
         Devil's flower mantis; Ghost mantis; Dead leaf mantis; Peanut-headed lanternfly; Glasswing butterfly;
         Birdwing|Birdwing butterfly; Death's-head hawkmoth; Rosy maple moth; Io moth; Cecropia moth;
         Polyphemus moth; Puss caterpillar; Saddleback caterpillar; Hickory horned devil; Bagworm;
         Clothes moth; Codling moth; Wax moth; Vampire moth; Tiger moth; Hornet moth; Comet moth;
         Madagascar hissing cockroach|Hissing cockroach`,
        `Lord Howe Island stick insect|Tree lobster; Wallace's giant bee; Queen Alexandra's birdwing; Hercules moth;
         White witch moth; Atlas beetle; Actaeon beetle; Elephant beetle; Golden tortoise beetle;
         Wētāpunga|Wetapunga; Brazilian treehopper; Leafcutter bee; Orchid bee; Sweat bee; Mining bee; Mason bee;
         Stingless bee; Cuckoo bee; Panda ant; Dracula ant; Trap-jaw ant; Honeypot ant; Weaver ant;
         Bulldog ant|Bull ant; Jack jumper; Silver ant; Crazy ant; Pharaoh ant; Ghost ant; Emperor scorpion;
         Deathstalker; Arizona bark scorpion; Shocking pink dragon millipede; Illacme plenipes;
         Amazonian giant centipede; Rhinoceros cockroach; Mormon cricket; Pygmy grasshopper; Lubber grasshopper;
         Rainbow grasshopper; Monkey grasshopper; Leaf-mimic katydid; Thread-legged bug; Screwworm; Tachinid fly;
         Conopid fly; Mydas fly`,
      ],
    },
  ];

  if (typeof module === 'object' && module.exports) module.exports = list;
  else (root.TRENCH_CATEGORIES = root.TRENCH_CATEGORIES || []).push(...list);
})(typeof self !== 'undefined' ? self : this);
