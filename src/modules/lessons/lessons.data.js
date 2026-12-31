const section = (title, text) => ({ title, text });
const question = (prompt, options, correctIndex, explanation) => ({
  prompt, options, correctIndex, explanation,
});

export const lessons = [
  {
    id: 'propisi-i-norme', number: 1, title: 'Elektrotehnički propisi i norme',
    description: 'Razumij ulogu propisa, normi, oznaka i električnih shema.',
    minutes: 8, pages: [6], examWeight: 5,
    outcomes: ['Razlikovati propise i norme.', 'Objasniti usklađenost proizvoda.', 'Razlikovati vrste električnih shema.'],
    sections: [
      section('Propis nije isto što i norma', 'Propis određuje obvezne zahtjeve. Norma opisuje tehnička pravila, postupke i kriterije kojima se može dokazivati njihovo ispunjenje. Primjenjivost norme ovisi o važećem propisu, ugovoru i projektnoj dokumentaciji; nemoj pretpostaviti da je svaka norma automatski zakonski obvezna.'),
      section('Razine normizacije i oznake', 'IEC djeluje na međunarodnoj razini, CENELEC na europskoj, a HZN na hrvatskoj. Obitelj HRN HD 60364 odnosi se na niskonaponske električne instalacije. Oznaka CE označava proizvođačevu izjavu o usklađenosti s primjenjivim europskim zahtjevima, a nije neovisni certifikat kvalitete. ENEC je europski certifikacijski znak za određene električne proizvode.'),
      section('Čitanje dokumentacije', 'Jednopolna shema pojednostavljeno prikazuje strujne krugove i zaštitu. Višepolna prikazuje pojedine vodiče, a spojna shema priključke i veze. Uz simbol provjeri oznaku uređaja i legendu; isti izgled crteža bez konteksta nije dovoljan za sigurno tumačenje.'),
    ],
    example: { title: 'Primjer: odabir dokumentacije', text: 'Za pregled razdjelnika koristiš jednopolnu shemu. Za provjeru priključaka upravljačkog kruga trebaš spojnu shemu. Za proizvod provjeravaš deklaraciju i primjenjive zahtjeve, ne samo prisutnost oznake CE.' },
    takeaway: 'Katalog iz 2022. određuje teme učenja; važeća izdanja propisa i normi provjeravaju se zasebno.',
    questions: [
      question('Što najbolje opisuje oznaku CE?', ['Neovisni certifikat kvalitete', 'Izjavu proizvođača o usklađenosti', 'Oznaku presjeka vodiča'], 1, 'CE se odnosi na usklađenost s primjenjivim europskim zahtjevima.'),
      question('Koja shema pojednostavljeno prikazuje strujne krugove razdjelnika?', ['Jednopolna', 'Situacijska karta terena', 'Dijagram osvijetljenosti'], 0, 'Jednopolna shema prikazuje osnovnu strukturu krugova i zaštitnih uređaja.'),
    ],
  },
  {
    id: 'elektrotehnicka-mjerenja', number: 2, title: 'Osnovna elektrotehnička mjerenja',
    description: 'Napon, struja, otpor, snaga i utrošena energija.',
    minutes: 10, pages: [6], examWeight: 5,
    outcomes: ['Objasniti spojeve mjernih instrumenata.', 'Izračunati otpor U–I metodom.', 'Razlikovati snagu i energiju.'],
    sections: [
      section('Napon i struja', 'Voltmeter se u teorijskoj shemi spaja paralelno elementu, a ampermetar serijski. Idealni voltmeter ima vrlo velik, a idealni ampermetar vrlo malen unutarnji otpor. Spajanje ampermetra izravno između polova izvora može izazvati kratki spoj. Mjerenja na instalacijama obavlja osposobljena osoba odgovarajućim instrumentom.'),
      section('Otpor i aktivna snaga', 'Za otporničko trošilo vrijedi R = U / I. U jednofaznom sinusnom krugu aktivna snaga je P = U · I · cos φ. U simetričnom trofaznom sinusnom sustavu P = √3 · U · I · cos φ, pri čemu je U linijski napon. Faktor snage i uvjeti primjene formule moraju biti poznati.'),
      section('Energija i brojilo', 'Za konstantnu aktivnu snagu vrijedi E = P · t. Snaga izražena u kW i vrijeme u satima daju energiju u kWh. Vatmetar mjeri aktivnu snagu, a brojilo akumulira utrošenu energiju. Ne miješaj kW i kWh.'),
    ],
    example: { title: 'Primjer: otpor i potrošnja', text: 'Na otporničkom trošilu izmjereno je U = 24 V i I = 2 A. R = 24 / 2 = 12 Ω, a P = 48 W. Ako radi 5 h, E = 0,048 kW · 5 h = 0,24 kWh.' },
    takeaway: 'Prije računanja zapiši veličine, jedinice i pretpostavke.',
    questions: [
      question('Koliki je otpor ako je U = 12 V, a I = 3 A?', ['36 Ω', '0,25 Ω', '4 Ω'], 2, 'R = U / I = 12 / 3 = 4 Ω.'),
      question('Koliko energije potroši uređaj snage 2 kW u 3 sata?', ['6 kWh', '6 kW', '0,67 kWh'], 0, 'E = P · t = 2 · 3 = 6 kWh.'),
    ],
  },
  {
    id: 'vodovi-i-pribor', number: 3, title: 'Dimenzioniranje i pribor za električne instalacije',
    description: 'Presjek vodiča, pad napona, kabeli i instalacijski pribor.',
    minutes: 12, pages: [7], examWeight: 10,
    outcomes: ['Objasniti kriterije izbora presjeka.', 'Razlikovati dijelove kabela.', 'Objasniti ulogu instalacijskog pribora.'],
    sections: [
      section('Što određuje dopuštenu struju?', 'Dopuštena struja vodiča ovisi o presjeku, materijalu, izolaciji, načinu polaganja, temperaturi i grupiranju. Zato presjek nije moguće pouzdano odabrati samo iz snage trošila. Potrebne su odgovarajuće tablice i korekcijski faktori.'),
      section('Usklađivanje s nadstrujnom zaštitom', 'Osnovni uvjet je Ib ≤ In ≤ Iz: projektna struja kruga ne prelazi nazivnu struju zaštitnog uređaja, koja ne prelazi dopuštenu struju voda. Provjerava se i uvjet I2 ≤ 1,45 · Iz te kratki spoj, automatsko isključenje i pad napona. Jedan zadovoljen uvjet ne zamjenjuje ostale provjere.'),
      section('Kabel i pribor', 'Kabel sadrži vodiče, izolaciju i, ovisno o izvedbi, plašt ili zaslon. Cijevi, kanali, kutije i spojnice štite i organiziraju instalaciju. Izbor priključnih elemenata mora odgovarati materijalu i presjeku vodiča, uvjetima prostora i uputama proizvođača.'),
    ],
    example: { title: 'Primjer: provjera poznatih podataka', text: 'Za zadane vrijednosti Ib = 18 A, In = 20 A i korigiranu Iz = 24 A, uvjet 18 ≤ 20 ≤ 24 je ispunjen. To još ne dokazuje da je cijeli izbor ispravan: ostaju provjere djelovanja zaštite, kratkog spoja i pada napona.' },
    takeaway: 'Ne postoji univerzalno pravilo „jedan presjek za svaku utičnicu” neovisno o uvjetima.',
    questions: [
      question('Koji je osnovni odnos projektne struje, zaštite i dopuštene struje voda?', ['In ≤ Iz ≤ Ib', 'Ib ≤ In ≤ Iz', 'Iz ≤ Ib ≤ In'], 1, 'Zaštita mora omogućiti rad kruga, ali ne smije dopustiti opterećenje iznad dopuštene struje voda.'),
      question('Što može smanjiti dopuštenu struju voda?', ['Samo boja plašta', 'Naziv proizvođača', 'Viša temperatura i grupiranje kabela'], 2, 'Temperatura i grupiranje utječu na odvođenje topline.'),
    ],
  },
  {
    id: 'strojevi-i-uredaji', number: 4, title: 'Električni strojevi i uređaji',
    description: 'Transformatori, motori, grijanje i rashladni uređaji.',
    minutes: 11, pages: [7, 8], examWeight: 10,
    outcomes: ['Opisati princip transformatora.', 'Objasniti asinkroni motor.', 'Prepoznati glavne elemente rashladnog sustava.'],
    sections: [
      section('Transformator', 'Izmjenična struja u primaru stvara promjenjivi magnetski tok koji inducira napon u sekundaru. Za idealni transformator U1 / U2 = N1 / N2. Osnovni dijelovi su jezgra i namoti. Stvarni transformator ima gubitke u bakru i jezgri; nije predviđen za izravno napajanje primara istosmjernim naponom.'),
      section('Elektromotori', 'Trofazni asinkroni motor stvara okretno magnetsko polje. Rotor u motornom radu zaostaje za sinkronom brzinom, što opisuje klizanje. Jednofazni motor često koristi pomoćni namot i kondenzator za pokretanje. Istosmjerni motor s četkicama ima stator, rotor, komutator i četkice. Natpisna pločica određuje nazivne uvjete rada.'),
      section('Toplina i hlađenje', 'Električni grijač pretvara električnu energiju u toplinu. Termostat upravlja temperaturom, a neovisna toplinska zaštita ograničava opasno pregrijavanje. Rashladni krug tipično sadrži kompresor, kondenzator, ekspanzijski element i isparivač. Klima-uređaj prenosi toplinu; nije jednostavno „proizvođač hladnoće”.'),
    ],
    example: { title: 'Primjer: omjer namota', text: 'Idealni transformator ima N1 = 1000 i N2 = 100 zavoja. Uz U1 = 230 V, U2 = 230 · 100 / 1000 = 23 V. U stvarnom uređaju treba uzeti u obzir opterećenje i gubitke.' },
    takeaway: 'Princip rada objasni kroz pretvorbu energije, pa tek onda navedi dijelove uređaja.',
    questions: [
      question('Kako se rotor asinkronog motora ponaša u uobičajenom motornom radu?', ['Zaostaje za sinkronom brzinom', 'Uvijek miruje', 'Uvijek ima dvostruku sinkronu brzinu'], 0, 'Razlika brzina omogućuje induciranje struje i razvoj momenta.'),
      question('Koji element rashladnog kruga komprimira rashladno sredstvo?', ['Termostat', 'Kompresor', 'Isparivač'], 1, 'Kompresor podiže tlak rashladnog sredstva.'),
    ],
  },
  {
    id: 'vrste-instalacija', number: 5, title: 'Vrste električnih instalacija',
    description: 'Stambeni, poslovni, industrijski i posebni prostori.',
    minutes: 10, pages: [8], examWeight: 10,
    outcomes: ['Usporediti zahtjeve različitih prostora.', 'Objasniti sadržaj razdjelnika.', 'Razlikovati TN, TT i IT sustave.'],
    sections: [
      section('Namjena prostora mijenja zahtjeve', 'Stan, poslovni prostor i industrijski pogon imaju različita trošila, režime rada i vanjske utjecaje. Razdjelnik uključuje sklopne i zaštitne uređaje te priključne elemente. Podjela na krugove olakšava održavanje i ograničava posljedice kvara.'),
      section('Razdjelni sustavi', 'TN sustav povezuje dostupne vodljive dijelove sa uzemljenom točkom izvora zaštitnim vodičima. TT koristi uzemljenje dostupnih dijelova neovisno o uzemljenju izvora. IT ima izoliran izvor od zemlje ili vezu preko velike impedancije. Izbor i zaštita zahtijevaju poznavanje sustava, ne samo naziva.'),
      section('Posebni uvjeti', 'Prostori s kadom i tušem imaju zone i posebna ograničenja opreme. Industrija uključuje pokretanje motora, jalovu snagu i mehaničke utjecaje. Požarno i eksplozijski ugroženi prostori zahtijevaju procjenu rizika i odgovarajuću opremu; obična izvedba ne postaje prikladna samo dodavanjem zaštitne sklopke.'),
    ],
    example: { title: 'Primjer: ured i radionica', text: 'U uredu naglasak može biti na rasvjeti i informatičkoj opremi. Radionica dodatno traži razmatranje motornih opterećenja, struja pokretanja, prašine i mehaničke zaštite. Jednaka ukupna snaga ne znači jednak projekt.' },
    takeaway: 'Uvjeti prostora i razdjelni sustav određuju projektne i zaštitne zahtjeve.',
    questions: [
      question('Što je karakteristično za TT sustav?', ['Nema uzemljenja', 'Sva trošila rade na istosmjernom naponu', 'Uzemljenje dostupnih dijelova neovisno je o uzemljenju izvora'], 2, 'TT razlikuje uzemljenje izvora i uzemljenje dostupnih vodljivih dijelova.'),
      question('Što je potrebno za eksplozijski ugroženi prostor?', ['Procjena rizika i odgovarajuća oprema', 'Samo običan produžni kabel', 'Isključivo veća snaga rasvjete'], 0, 'Takvi prostori imaju posebne zahtjeve koji se ne mogu zamijeniti uobičajenom instalacijom.'),
    ],
  },
  {
    id: 'elektricna-rasvjeta', number: 6, title: 'Električna rasvjeta',
    description: 'Svjetlotehničke veličine, LED izvori i izbor svjetiljki.',
    minutes: 8, pages: [9], examWeight: 5,
    outcomes: ['Razlikovati lumen i luks.', 'Objasniti kriterije izbora rasvjete.', 'Navesti značajke LED izvora.'],
    sections: [
      section('Osnovne veličine', 'Svjetlosni tok Φ izražava se u lumenima (lm), jakost svjetlosti u kandelama (cd), osvijetljenost E u luksima (lx), a luminancija u cd/m². Osvijetljenost govori koliko svjetlosnog toka pada na površinu. Nazivna električna snaga sama ne određuje kvalitetu rasvjete.'),
      section('Izbor izvora i svjetiljke', 'Razmatraju se namjena prostora, potrebna osvijetljenost, jednolikost, bliještanje, reprodukcija boja, temperatura boje i održavanje. LED izvori često imaju dobru svjetlosnu učinkovitost i dug vijek, ali ovise o hlađenju i kvaliteti upravljačkog sklopa.'),
      section('Unutarnja i vanjska rasvjeta', 'Radna površina zahtijeva rasvjetu primjerenu zadatku. Vanjske svjetiljke moraju odgovarati vlazi, prašini, temperaturi i mehaničkim utjecajima. IP oznaka opisuje zaštitu od prodora čvrstih tijela i vode; nije mjera svjetlosnog toka.'),
    ],
    example: { title: 'Primjer: lumen nije luks', text: 'Ako bi 1000 lm jednoliko palo na 2 m² bez gubitaka, osvijetljenost bi bila 500 lx. Stvarna raspodjela ovisi o optici, udaljenosti, refleksijama i gubicima pa je ovo samo idealizirani primjer.' },
    takeaway: 'Dobar projekt rasvjete osigurava vidljivost i udobnost, a ne samo dovoljan broj vata.',
    questions: [
      question('Koja je jedinica osvijetljenosti?', ['W', 'lx', 'lm'], 1, 'Luks označava osvijetljenost; lumen označava svjetlosni tok.'),
      question('Što IP oznaka opisuje?', ['Temperaturu boje', 'Cijenu svjetiljke', 'Zaštitu od prodora čvrstih tijela i vode'], 2, 'IP klasifikacija odnosi se na zaštitu kućišta.'),
    ],
  },
  {
    id: 'rezervno-napajanje', number: 7, title: 'Ispravljači i rezervni izvori napajanja',
    description: 'Ispravljanje, stabilizacija, akumulatori, UPS i agregati.',
    minutes: 9, pages: [9], examWeight: 5,
    outcomes: ['Objasniti ulogu ispravljača.', 'Usporediti UPS i agregat.', 'Razlikovati energiju baterije i snagu izvora.'],
    sections: [
      section('Ispravljač i stabilizator', 'Ispravljač pretvara izmjenični napon u istosmjerni pulsirajući napon. Filtar smanjuje valovitost, a stabilizator održava izlazni napon unutar predviđenog raspona. Inverter radi suprotnu pretvorbu: iz istosmjernog izvora stvara izmjenični izlaz.'),
      section('UPS i baterije', 'UPS održava napajanje osjetljivih trošila tijekom poremećaja, ovisno o topologiji i autonomiji. Sadrži bateriju, pretvaračke i upravljačke sklopove. Kapacitet u Ah nije isto što i raspoloživa energija u Wh; na trajanje utječu gubici, stanje baterije i opterećenje.'),
      section('Rezervni agregat', 'Agregat može dulje napajati sustav uz odgovarajuće gorivo i održavanje, ali pokretanje obično nije trenutno. Automatski preklop mora spriječiti nedopušteno povezivanje izvora i povratno napajanje mreže. Ventilacija, ispušni plinovi i projekt zaštite ključni su za sigurnost.'),
    ],
    example: { title: 'Primjer: idealizirana autonomija', text: 'Baterija 24 V i 20 Ah ima nazivno 480 Wh. Za trošilo od 120 W idealno vrijeme je 4 h. Stvarno vrijeme je kraće zbog gubitaka, dopuštene dubine pražnjenja i uvjeta baterije.' },
    takeaway: 'Rezervni izvor mora odgovarati i snazi trošila i potrebnom vremenu napajanja.',
    questions: [
      question('Što radi ispravljač?', ['Pretvara AC u DC', 'Mjeri otpor zemlje', 'Pretvara tlak u struju'], 0, 'Ispravljač ostvaruje pretvorbu izmjeničnog u istosmjerni oblik napona.'),
      question('Zašto 480 Wh / 120 W ne jamči 4 sata stvarnog rada?', ['Wh nije jedinica energije', 'Postoje gubici i ograničenja baterije', 'Snaga ne utječe na autonomiju'], 1, 'Idealni izračun ne uključuje sve stvarne uvjete rada.'),
    ],
  },
  {
    id: 'zastita-od-munje', number: 8, title: 'Sustav za zaštitu od djelovanja munje',
    description: 'Hvataljke, odvodi, uzemljivači i prenaponska zaštita.',
    minutes: 9, pages: [10], examWeight: 7.5,
    outcomes: ['Navesti cjeline vanjske zaštite.', 'Objasniti ulogu SPD uređaja.', 'Razumjeti svrhu mjerenja uzemljenja.'],
    sections: [
      section('Vanjski sustav zaštite', 'Vanjski sustav čine hvataljke, odvodi i uzemljivači. Hvataljke prihvaćaju udar, odvodi provode struju, a uzemljivač je raspodjeljuje u tlo. Razina zaštite i raspored elemenata proizlaze iz procjene rizika i projekta, a ne iz proizvoljnog izbora.'),
      section('Unutarnja zaštita', 'Izjednačenje potencijala i koordinirani odvodnici prenapona (SPD) ograničavaju opasne razlike potencijala i prenapone. SPD nije isto što i vanjska hvataljka i ne zamjenjuje cjelovit sustav. Odabir tipa i položaja povezan je s izvorom prenapona i razdjelnim sustavom.'),
      section('Pregled i mjerenja', 'Mjerni spojevi omogućuju provjere predviđene projektom. Otpor uzemljenja mjeri se odgovarajućom metodom i instrumentom uz dokumentiranje uvjeta. Jedna univerzalna vrijednost otpora ne može sama potvrditi ispravnost svakog sustava; važni su kontinuitet, izvedba i primjenjivi zahtjevi.'),
    ],
    example: { title: 'Primjer: dvije različite uloge', text: 'Na zgradi vanjski sustav vodi struju munje prema uzemljenju. U instalaciji koordinirani SPD uređaji ograničavaju prenapone prema opremi. Jedna mjera ne uklanja potrebu za drugom ako je ona projektom zahtijevana.' },
    takeaway: 'Zaštita od munje je koordiniran sustav, ne jedan uređaj.',
    questions: [
      question('Koje su glavne cjeline vanjskog sustava?', ['Brojilo, relej i UPS', 'Hvataljke, odvodi i uzemljivači', 'Router, kamera i antena'], 1, 'Te cjeline prihvaćaju i provode struju munje prema tlu.'),
      question('Koja je osnovna uloga SPD-a?', ['Povećati potrošnju', 'Zamijeniti svaki osigurač', 'Ograničiti prenapone'], 2, 'SPD ograničava prolazne prenapone i dio je koordinirane zaštite.'),
    ],
  },
  {
    id: 'proracuni', number: 9, title: 'Dimenzioniranje električnih instalacija i rasvjete',
    description: 'Vježbaj proračun struje, kompenzacije i rasvjete.',
    minutes: 12, pages: [10], examWeight: 2.5,
    outcomes: ['Izračunati struju iz aktivne snage.', 'Objasniti kompenzaciju jalove snage.', 'Izvesti pojednostavljeni proračun rasvjete.'],
    sections: [
      section('Projektna struja', 'U jednofaznom sinusnom krugu I = P / (U · cos φ). U simetričnom trofaznom sustavu I = P / (√3 · U · cos φ), gdje je U linijski napon. Ako je zadana mehanička izlazna snaga motora, pri određivanju ulazne snage treba uključiti učinkovitost η.'),
      section('Kompenzacija jalove snage', 'Potrebna kompenzacijska snaga izračunava se kao Qc = P · (tan φ1 − tan φ2). Kondenzatorska baterija smanjuje induktivnu jalovu snagu koju mreža prenosi. Izračun kapaciteta ovisi o frekvenciji, naponu i spoju kondenzatora; snaga u kvar nije isto što i kapacitet u µF.'),
      section('Metoda svjetlosnog toka', 'Pojednostavljena procjena broja svjetiljki glasi N = E · A / (Φ · UF · MF). E je tražena srednja osvijetljenost, A površina, Φ tok jedne svjetiljke, UF faktor iskorištenja, a MF faktor održavanja. Rezultat se zaokružuje naviše, a raspored, jednolikost i bliještanje zasebno provjeravaju.'),
    ],
    example: { title: 'Primjer: procjena broja svjetiljki', text: 'Za E = 300 lx, A = 20 m², Φ = 3000 lm, UF = 0,6 i MF = 0,8: N = 6000 / 1440 = 4,17. Procjena je najmanje 5 svjetiljki, uz daljnju provjeru rasporeda i kvalitete rasvjete.' },
    takeaway: 'Proračun mora prikazati postupak, jedinice i granice primjene.',
    questions: [
      question('Kolika je struja otporničkog jednofaznog trošila 2300 W pri 230 V?', ['10 A', '100 A', '0,1 A'], 0, 'Uz cos φ = 1, I = 2300 / 230 = 10 A.'),
      question('Kako se zaokružuje procijenjeni broj svjetiljki 4,17?', ['Na 4 bez daljnje provjere', 'Na najmanje 5 uz daljnju provjeru', 'Na 0'], 1, 'Zaokruživanje naviše ne zamjenjuje provjeru rasporeda i jednolikosti.'),
    ],
  },
  {
    id: 'antenski-sustavi', number: 10, title: 'Antenski sustavi i instalacije',
    description: 'Koaksijalni kabeli, razdioba signala i satelitski prijam.',
    minutes: 7, pages: [11], examWeight: 5,
    outcomes: ['Prepoznati dijelove koaksijalnog kabela.', 'Opisati zajednički antenski sustav.', 'Objasniti ulogu LNB-a.'],
    sections: [
      section('Put signala', 'Antenski sustav uključuje antenu, vodove, spojnice i prijamnik, a po potrebi pojačala, razdjelnike i odcjepnike. Koaksijalni kabel ima središnji vodič, dielektrik, vodljivi zaslon i plašt. Za televizijske sustave uobičajena je karakteristična impedancija 75 Ω.'),
      section('Razdioba i slabljenje', 'Kabeli i pasivni elementi uzrokuju slabljenje izraženo u dB. Razdjelnik dijeli signal na više izlaza, a odcjepnik izdvaja dio signala s glavnog voda. Pojačalo ne može vratiti informacije izgubljene zbog loše kvalitete ulaznog signala; prevelika razina može također uzrokovati smetnje.'),
      section('Satelitski prijam', 'Satelitski sustav tipično uključuje reflektor, LNB, kabel i prijamnik; zajednički sustavi mogu koristiti multiswitch. LNB pojačava slab signal i pretvara ga u niži frekvencijski opseg prikladan za prijenos do prijamnika.'),
    ],
    example: { title: 'Primjer: bilanca signala', text: 'Za razinu 70 dBµV na ulazu, gubitak kabela 8 dB i razdjelnika 4 dB, izlazna razina je 58 dBµV. Prihvatljivost ovisi i o kvaliteti signala te zahtjevima prijamnika.' },
    takeaway: 'Provjeravaju se i razina i kvaliteta signala, ne samo postojanje slike.',
    questions: [
      question('Koja je uobičajena impedancija TV koaksijalnog sustava?', ['75 Ω', '230 Ω', '0 Ω'], 0, 'Za TV distribuciju uobičajeno se koristi 75 Ω.'),
      question('Što radi LNB?', ['Mjeri energiju stana', 'Pojačava i frekvencijski pretvara satelitski signal', 'Upravlja grijanjem vode'], 1, 'LNB omogućuje prijenos satelitskog signala kabelom do prijamnika.'),
    ],
  },
  {
    id: 'slaba-struja', number: 11, title: 'Instalacije slabe struje',
    description: 'Vatrodojava, protuprovala, portafoni, video i mreže.',
    minutes: 10, pages: [11], examWeight: 7.5,
    outcomes: ['Navesti elemente signalnih sustava.', 'Razlikovati vatrodojavu i protuprovalu.', 'Objasniti osnovne dijelove računalne mreže.'],
    sections: [
      section('Dojavni sustavi', 'Protuprovalni sustav obično sadrži centralu, detektore, upravljačko sučelje, dojavu i napajanje. Vatrodojava uključuje centralu, automatske detektore, ručne javljače i uređaje za uzbunjivanje. Vrsta detektora odabire se prema pojavi koju treba detektirati i uvjetima prostora.'),
      section('Portafon i videonadzor', 'Portafon povezuje vanjsku pozivnu jedinicu, unutarnje jedinice i upravljanje električnom bravom. Videonadzor uključuje kamere, prijenos, snimanje i prikaz. Potrebno je razmotriti napajanje, pouzdanost, pristup snimkama i zaštitu privatnosti.'),
      section('Računalni vodovi', 'Strukturirano kabliranje uključuje podatkovne utičnice, kabele, prespojne panele i prespojne vodove. Kategorija komponente i klasa cijelog kanala povezane su, ali nisu isti pojam. Oklapanje, razdvajanje od energetskih vodova i kvaliteta završetaka utječu na prijenos i smetnje.'),
    ],
    example: { title: 'Primjer: dokumentiranje sustava', text: 'Na blok-shemi vatrodojave označi centralu, detektore, ručne javljače, signalizaciju i napajanje. Takva funkcionalna shema pomaže razumijevanju, ali nije izvedbeni nacrt povezivanja uređaja.' },
    takeaway: 'Slaba struja ne znači da su pouzdanost i sigurnost manje važne.',
    questions: [
      question('Koji element omogućuje ručno aktiviranje požarne dojave?', ['Ručni javljač', 'Koaksijalni razdjelnik', 'Kondenzator za motor'], 0, 'Ručni javljač omogućuje osobi aktiviranje dojave.'),
      question('Što opisuje klasa u strukturiranom kabliranju?', ['Samo boju kabela', 'Svojstva cijelog prijenosnog kanala', 'Snagu rasvjete'], 1, 'Klasa se odnosi na kanal, dok se kategorija odnosi na komponente.'),
    ],
  },
  {
    id: 'pametne-kuce', number: 12, title: 'Instalacije pametnih kuća',
    description: 'KNX/EIB, senzori, aktuatori i parametriranje u ETS-u.',
    minutes: 8, pages: [12], examWeight: 5,
    outcomes: ['Usporediti klasičnu i KNX instalaciju.', 'Razlikovati senzor i aktuator.', 'Objasniti namjenu ETS-a.'],
    sections: [
      section('Klasična i sabirnička instalacija', 'U klasičnoj instalaciji funkcija je u velikoj mjeri određena ožičenjem. KNX, povezan s ranijim nazivom EIB, koristi komunikaciju između uređaja. Funkcije se definiraju parametriranjem i povezivanjem komunikacijskih objekata. Energetski i komunikacijski dio imaju različite uloge.'),
      section('Senzori i aktuatori', 'Senzor prima informaciju, primjerice pritisak tipkala, temperaturu ili prisutnost. Aktuator upravlja trošilom, primjerice rasvjetom ili sjenilom. U KNX TP izvedbi potrebni su odgovarajuće napajanje sabirnice i komunikacijski vod; druge izvedbe koriste druge medije.'),
      section('ETS i funkcionalna provjera', 'ETS je softver za projektiranje i parametriranje KNX sustava. Fizička adresa identificira uređaj, a grupne adrese povezuju funkcije. Prednosti su fleksibilnost i objedinjavanje sustava, ali projekt mora obuhvatiti dokumentaciju, pristupne ovlasti, održavanje i ponašanje pri kvaru.'),
    ],
    example: { title: 'Primjer: tipkalo i rasvjeta', text: 'Tipkalo šalje komunikacijski telegram za funkciju rasvjete. Odgovarajući aktuator prima telegram i upravlja izlazom. Naknadna promjena funkcije može biti moguća parametriranjem, ako postojeća oprema i projekt to podržavaju.' },
    takeaway: 'Pametna instalacija traži dobro projektirane funkcije, ne samo povezane uređaje.',
    questions: [
      question('Koji softver služi parametriranju KNX sustava?', ['ETS', 'HTML', 'PDF'], 0, 'ETS je namjenski alat za projektiranje i parametriranje KNX-a.'),
      question('Koja je uloga aktuatora?', ['Samo mjeri temperaturu', 'Upravlja trošilom', 'Piše norme'], 1, 'Aktuator provodi upravljačku naredbu na izlazu.'),
    ],
  },
  {
    id: 'zastitne-mjere', number: 13, title: 'Zaštitne mjere pri radu s električnom strujom',
    description: 'Osnovna zaštita, zaštita pri kvaru i sigurno postupanje.',
    minutes: 12, pages: [12, 13], examWeight: 10,
    outcomes: ['Razlikovati izravni dodir i dodir pri kvaru.', 'Objasniti ulogu PE i RCD uređaja.', 'Opisati siguran prvi odgovor na nesreću.'],
    sections: [
      section('Opasnost električne struje', 'Posljedice ovise o putu struje kroz tijelo, trajanju, iznosu i uvjetima dodira. Izravni dodir odnosi se na aktivne dijelove, a neizravni na dostupne vodljive dijelove koji postanu opasni zbog kvara. Ne postoji vrijednost napona koja je bezuvjetno sigurna u svim okolnostima.'),
      section('Slojevi zaštite', 'Osnovna zaštita uključuje izolaciju i kućišta. Zaštita pri kvaru može uključivati zaštitni vodič, izjednačenje potencijala i automatsko isključenje. RCD/ZUDS prati razliku struja kroz aktivne vodiče. Dodatna RCD zaštita ne zamjenjuje osnovnu zaštitu, zaštitni vodič niti sve ostale zahtjeve.'),
      section('Sigurnost i prva pomoć', 'Rad na instalacijama prepusti osposobljenim osobama. Kod nesreće ne dodiruj osobu koja je još u kontaktu s izvorom struje. Pozovi 112 i slijedi upute operatera. Pristupi unesrećenom tek kada je mjesto sigurno; procijeni svijest i normalno disanje te provodi prvu pomoć prema osposobljenosti i uputama hitne službe.'),
    ],
    example: { title: 'Primjer: kvar izolacije', text: 'Ako oštećena izolacija dovede aktivni vodič u dodir s metalnim kućištem, nastaje opasnost dodira pri kvaru. Projektirani zaštitni sustav mora ograničiti opasnost i osigurati potrebno isključenje; kućište se ne provjerava dodirom.' },
    takeaway: 'Zaštitni uređaj nije dopuštenje za rad pod naponom.',
    questions: [
      question('Što prati RCD/ZUDS?', ['Samo temperaturu prostorije', 'Razliku struja kroz aktivne vodiče', 'Potrošnju vode'], 1, 'Neravnoteža može ukazivati na struju koja teče drugim putem.'),
      question('Što učiniti kada je osoba još u kontaktu s izvorom struje?', ['Odmah je povući golim rukama', 'Provjeriti napon dodirom', 'Ne dodirivati je, pozvati 112 i osigurati siguran pristup'], 2, 'Spašavatelj ne smije postati nova žrtva; slijedi upute hitne službe.'),
    ],
  },
  {
    id: 'sklopni-aparati', number: 14, title: 'Sklopni aparati',
    description: 'Osigurači, prekidači, RCD, releji i sklopnici.',
    minutes: 9, pages: [13], examWeight: 7.5,
    outcomes: ['Usporediti nadstrujnu i diferencijalnu zaštitu.', 'Razlikovati relej i sklopnik.', 'Objasniti značajke sklopnog uređaja.'],
    sections: [
      section('Nadstrujna zaštita', 'Taljivi osigurač prekida strujni krug taljenjem elementa pri odgovarajućoj nadstruji. Instalacijski prekidač obično ima termičko i magnetsko djelovanje. Nazivna struja, karakteristika i prekidna moć moraju odgovarati projektu i očekivanim strujama kvara.'),
      section('RCD i kombinirani uređaji', 'RCCB prepoznaje diferencijalnu struju, ali nema vlastitu nadstrujnu zaštitu. RCBO kombinira diferencijalnu i nadstrujnu zaštitu. Nazivna struja uređaja nije isto što i nazivna diferencijalna struja IΔn. Odabir tipa RCD-a ovisi i o prirodi trošila.'),
      section('Releji i sklopnici', 'Relej upravlja kontaktima na temelju upravljačkog signala. Sklopnik je namijenjen učestalom sklapanju energetskih krugova. Njegov izbor uključuje kategoriju uporabe, struju trošila i napon zavojnice. Sklopnik sam po sebi nije cjelovita zaštita od kratkog spoja i preopterećenja.'),
    ],
    example: { title: 'Primjer: dvije oznake na RCD-u', text: 'Oznake 40 A i 30 mA opisuju različite veličine: nazivnu struju i nazivnu diferencijalnu struju. Ne znače da RCCB samostalno pruža nadstrujnu zaštitu krugu.' },
    takeaway: 'Sklapanje, nadstrujna zaštita i diferencijalna zaštita različite su funkcije.',
    questions: [
      question('Koji uređaj kombinira nadstrujnu i diferencijalnu zaštitu?', ['Obični sklopnik', 'RCBO', 'Samo voltmeter'], 1, 'RCBO objedinjuje obje zaštitne funkcije.'),
      question('Je li sklopnik sam po sebi potpuna zaštita motora?', ['Da, u svim slučajevima', 'Da, ako je velik', 'Ne, potrebna je odgovarajuća zaštita'], 2, 'Sklopnik prvenstveno služi sklapanju; zaštita se projektira zasebno.'),
    ],
  },
  {
    id: 'mreze-i-postrojenja', number: 15, title: 'Električne mreže i postrojenja',
    description: 'Prijenos, distribucija, nadzemni i kabelski vodovi.',
    minutes: 9, pages: [13], examWeight: 5,
    outcomes: ['Objasniti ulogu naponskih razina.', 'Usporediti nadzemne i kabelske mreže.', 'Prepoznati osnovne mrežne elemente.'],
    sections: [
      section('Od izvora do potrošača', 'Elektroenergetski sustav uključuje proizvodnju, prijenos, transformaciju i distribuciju. Viši napon omogućuje prijenos iste snage uz manju struju i manje gubitke I²R, uz odgovarajuću izolaciju i opremu. Niskonaponska mreža uobičajeno napaja krajnja trošila.'),
      section('Oblici mreže', 'Radijalna mreža ima jednostavan put napajanja, dok prstenasta može omogućiti alternativni put nakon odgovarajućeg prespajanja. Pouzdanost ovisi o izvedbi, zaštiti i pogonu; sam nacrt prstena ne jamči neprekidnost napajanja. Transformatori povezuju naponske razine.'),
      section('Nadzemni i kabelski vodovi', 'Nadzemne mreže sadrže stupove, vodiče, izolatore i pripadajući pribor. Kabelske mreže koriste kabele, spojnice i završetke; važne su toplinske okolnosti, mehanička zaštita i trasa. Polaganje i rad u mrežama provode se prema projektu i pravilima nadležnog operatora.'),
    ],
    example: { title: 'Primjer: zašto viši napon?', text: 'U pojednostavljenom modelu P = U · I, deseterostruki napon za istu snagu znači deset puta manju struju. Uz isti otpor voda, gubici I²R tada su sto puta manji. Stvarni sustav zahtijeva dodatne tehničke provjere.' },
    takeaway: 'Razumij put energije i ulogu svakog elementa prije proučavanja detaljne sheme.',
    questions: [
      question('Kako se mijenjaju gubici I²R ako se struja prepolovi uz isti otpor?', ['Smanje se na četvrtinu', 'Udvoje se', 'Ostanu jednaki'], 0, 'Kvadrat polovine struje iznosi četvrtinu početne vrijednosti.'),
      question('Koji uređaj povezuje različite naponske razine?', ['Portafon', 'Transformator', 'Ručni javljač'], 1, 'Transformator omogućuje promjenu izmjenične naponske razine.'),
    ],
  },
];

export const source = {
  title: 'Ispitni katalog za majstorski ispit — Elektroinstalater',
  edition: 'Zagreb, travanj 2022.',
  url: '/api/source',
  pageCount: 24,
  note: 'Izvorno napisane sažete lekcije prema područjima i ishodima kataloga. Nisu službena pitanja ni zamjena za stručnu literaturu, važeće norme i praktičnu nastavu.',
  exam: { questions: 40, minutes: 120, passPercent: 60, oralFromPercent: 30, pages: [14, 15, 16] },
};
