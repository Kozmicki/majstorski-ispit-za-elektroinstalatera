import { lessonImages } from './lessons.images.js';
import { drawExamIllustration, escapeXml } from './exam.drawings.js';

const diagram = (title, kind, steps) => ({ title, kind, steps });
const photo = (lessonId, caption) => ({ photo: lessonImages[lessonId], caption });

const illustrations = {
  'propisi-i-norme': [
    diagram('Propis i norma', 'compare', [['PROPIS', 'Obvezni zahtjevi'], ['NORMA', 'Tehnička pravila i kriteriji'], ['PRIMJENJIVOST NORME', 'Propis · ugovor · projekt']]),
    diagram('Razine normizacije', 'compare', [['IEC', 'Međunarodna razina'], ['CENELEC', 'Europska razina'], ['HZN', 'Hrvatska razina']]),
    diagram('HRN HD 60364', 'flow', [['PODRUČJE', 'Niskonaponske instalacije'], ['PROVJERA', 'Primjenjivo izdanje'], ['POVEZANI ZAHTJEVI', 'Važeći propisi i projekt']]),
    photo('propisi-i-norme', 'Oznaka CE predstavlja proizvođačevu usklađenost. Nije isto što i ENEC ili potvrda ispravnosti instalacije.'),
    diagram('Grafički električni simboli', 'compare', [['IZVORI', 'Izmjenični i istosmjerni izvor'], ['ELEMENTI', 'Otpornik · osigurač · sklopka'], ['OZNAKE', 'Svjetiljka · uzemljenje · kondenzator']]),
    diagram('Koju shemu odabrati?', 'compare', [['JEDNOPOLNA / VIŠEPOLNA', 'Krugovi / pojedini vodiči'], ['SPOJNA', 'Veze između priključaka'], ['FUNKCIONALNA', 'Slijed djelovanja']]),
  ],
  'elektrotehnicka-mjerenja': [
    diagram('Mjerenje napona i struje', 'compare', [['VOLTMETAR', 'Paralelno trošilu'], ['AMPERMETAR', 'Serijski u teorijskom krugu'], ['POGREŠAN SPOJ', 'Ampermetar preko izvora: kratki spoj']]),
    diagram('U–I metoda: izračun otpora', 'flow', [['ZADANO', 'U = 24 V · I = 2 A'], ['FORMULA', 'R = U / I'], ['REZULTAT', 'R = 12 Ω']]),
    diagram('Vatmetar i vrste snage', 'compare', [['VATMETAR', 'Strujni dio serijski, naponski paralelno'], ['P / S / Q', 'Aktivna / prividna / jalova'], ['JEDINICE', 'W / VA / var']]),
    diagram('Aktivna snaga sinusnog kruga', 'compare', [['JEDNOFAZNI KRUG', 'P = U · I · cos φ'], ['SIMETRIČNI TROFAZNI', 'P = √3 · UL · I · cos φ'], ['UVJETI', 'Poznat faktor snage i vrsta napona']]),
    diagram('Fazni i linijski napon', 'compare', [['FAZNI NAPON Uf', 'Faza prema neutralnoj točki'], ['LINIJSKI NAPON UL', 'Između dviju faza'], ['SIMETRIČNA ZVIJEZDA', 'UL = √3 · Uf']]),
    diagram('Od snage do energije', 'flow', [['SNAGA I VRIJEME', 'P = 2 kW · t = 3 h'], ['FORMULA', 'E = P · t'], ['BROJILO ENERGIJE', 'E = 6 kWh']]),
  ],
  'vodovi-i-pribor': [
    photo('vodovi-i-pribor', 'Na presjeku razlikuj vodič, izolaciju i plašt. Presjek i nazivni napon različiti su podaci.'),
    diagram('Korekcija dopuštene struje', 'flow', [['TABLIČNA VRIJEDNOST', '30 A'], ['ZADANI FAKTORI', '0,9 · 0,8'], ['KORIGIRANA Iz', '30 · 0,9 · 0,8 = 21,6 A']]),
    diagram('Usklađivanje voda i zaštite', 'compare', [['STRUJNI UVJET', 'Ib ≤ In ≤ Iz'], ['DJELOVANJE ZAŠTITE', 'I2 ≤ 1,45 · Iz'], ['DODATNE PROVJERE', 'Kratki spoj · isključenje · pad napona']]),
    diagram('Pojednostavljeni pad napona', 'flow', [['ULAZNI PODACI', 'ρ · l · I · A'], ['JEDNOFAZNI OTPORNIČKI MODEL', 'ΔU ≈ 2 · ρ · l · I / A'], ['POSTOTAK', '100 · ΔU / U']]),
    diagram('Izbor instalacijskog pribora', 'flow', [['UVJETI', 'Vodovi i namjena prostora'], ['PRIBOR', 'Cijevi · kanali · kutije · spojnice'], ['PROVJERA', 'Zaštita · popunjenost · dostupnost']]),
    diagram('Što čitati na kabelu?', 'compare', [['OZNAKA', 'Napon · izolacija · broj žila · presjek'], ['ENERGETSKI VOD', 'Opterećenje i zaštita'], ['SIGNALNI VOD', 'Smetnje · zaslon · razdvajanje']]),
  ],
  'strojevi-i-uredaji': [
    photo('strojevi-i-uredaji', 'Primarni i sekundarni namot povezuje magnetski tok. Za idealni transformator vrijedi U1 / U2 = N1 / N2.'),
    diagram('Brzina i klizanje motora', 'flow', [['SINKRONA BRZINA', 'ns = 60f / p = 1500 min⁻¹'], ['BRZINA ROTORA', 'n = 1440 min⁻¹'], ['KLIZANJE', 's = (ns − n) / ns = 4%']]),
    diagram('Tri izvedbe elektromotora', 'compare', [['TROFAZNI ASINKRONI', 'Stator · rotor · okretno polje'], ['JEDNOFAZNI ASINKRONI', 'Često pomoćni namot i kondenzator'], ['ISTOSMJERNI S ČETKICAMA', 'Komutator i četkice']]),
    diagram('Ulazna i izlazna snaga', 'flow', [['ELEKTRIČNI ULAZ', 'Pul = Pizl / η ≈ 3,53 kW'], ['MOTOR', 'η = 0,85 · gubici'], ['MEHANIČKI IZLAZ', 'Pizl = 3 kW']]),
    diagram('Grijanje vode i zaštita', 'compare', [['GRIJAČ', 'Električna energija → toplina'], ['RADNI TERMOSTAT', 'Upravlja temperaturom'], ['TOPLINSKA ZAŠTITA', 'Neovisno ograničava pregrijavanje']]),
    diagram('Rashladni ciklus', 'flow', [['KOMPRESOR', 'Podiže tlak'], ['KONDENZATOR', 'Predaje toplinu'], ['EKSPANZIJSKI ELEMENT', 'Snižava tlak'], ['ISPARIVAČ', 'Prima toplinu; ciklus se ponavlja']]),
  ],
  'vrste-instalacija': [
    photo('vrste-instalacija', 'Razdjelnik sadrži sklopne i zaštitne uređaje za izlazne krugove. Oznake povezuju krugove s dokumentacijom.'),
    diagram('Razdjelni sustavi', 'compare', [['TN-S / TN-C / TN-C-S', 'PE i N / PEN / razdvajanje PEN-a'], ['TT', 'Neovisno uzemljenje dostupnih dijelova'], ['IT', 'Izoliran izvor ili velika impedancija']]),
    diagram('Dvije različite vrste zona', 'compare', [['ZONE VOĐENJA', 'Organiziraju trase vodova'], ['ZONE KADE I TUŠA', 'Posebna ograničenja i zaštita'], ['NE MIJEŠATI', 'Različita namjena i pravila']]),
    diagram('Zahtjevi različitih prostora', 'compare', [['STAMBENI', 'Kućanska trošila'], ['POSLOVNI', 'Namjena i kontinuitet'], ['INDUSTRIJSKI', 'Motori i vanjski utjecaji']]),
    diagram('Zahtjevi motornog pogona', 'flow', [['NATPISNA PLOČICA', 'Nazivni uvjeti motora'], ['RAD I POKRETANJE', 'Struje pokretanja i jalova snaga'], ['PROJEKT', 'Sklapanje · zaštita · kompenzacija']]),
    diagram('Požar i eksplozivna atmosfera', 'compare', [['POŽARNA UGROŽENOST', 'Nastanak i širenje požara'], ['EKSPLOZIJSKA UGROŽENOST', 'Eksplozivna atmosfera'], ['Ex OPREMA', 'Oznaka + klasifikacija + dokumentacija']]),
  ],
  'elektricna-rasvjeta': [
    diagram('Svjetlotehničke veličine', 'compare', [['TOK / JAKOST SVJETLOSTI', 'lm / cd'], ['OSVIJETLJENOST', 'lx · svjetlost na površini'], ['LUMINANCIJA', 'cd/m²']]),
    diagram('Svjetlosna učinkovitost', 'flow', [['TOK I SNAGA', 'Φ = 1200 lm · P = 12 W'], ['IZRAČUN', 'Φ / P'], ['UČINKOVITOST', '100 lm/W']]),
    diagram('Kvaliteta rasvjete', 'compare', [['BOJA', 'Temperatura u K i reprodukcija'], ['VIDNA UDOBNOST', 'Jednolikost i bliještanje'], ['ODRŽAVANJE', 'Starenje i zaprljanost']]),
    diagram('Od zadatka do rasvjete', 'flow', [['NAMJENA PROSTORA', 'Prolaz ili precizan rad'], ['RADNA POVRŠINA', 'Osvijetljenost · sjene · jednolikost'], ['ODABIR', 'Primjerena optika i raspored']]),
    photo('elektricna-rasvjeta', 'LED izvor zahtijeva odgovarajući driver i hlađenje. Visoka učinkovitost sama ne jamči kvalitetu rasvjete.'),
    diagram('Izvor, svjetiljka i IP', 'compare', [['IZVOR', 'Proizvodi svjetlost'], ['SVJETILJKA', 'Usmjerava svjetlost i štiti izvor'], ['IP OZNAKA', 'Zaštita od čvrstih tijela i vode']]),
  ],
  'rezervno-napajanje': [
    diagram('Funkcije naponskih pretvarača', 'compare', [['ISPRAVLJAČ / INVERTER', 'AC → DC / DC → AC'], ['FILTAR', 'Smanjuje valovitost'], ['STABILIZATOR', 'Održava predviđeni izlazni napon']]),
    diagram('Ispravljanje izmjeničnog napona', 'compare', [['JEDNOPOLUPERIODNO', 'Koristi jednu poluperiodu'], ['PUNOVALNO', 'Koristi obje poluperiode'], ['MOSTNI SPOJ', 'Tipično četiri diode']]),
    photo('rezervno-napajanje', 'UPS objedinjuje bateriju, pretvarače i upravljanje za održavanje napajanja pri poremećaju.'),
    diagram('Vrste UPS sustava', 'compare', [['STANDBY', 'Prebacuje na baterijski pretvarač'], ['LINE-INTERACTIVE', 'Regulira dio mrežnih odstupanja'], ['ONLINE', 'Dvostruka pretvorba u normalnom radu']]),
    diagram('Procjena autonomije', 'flow', [['NAZIVNA ENERGIJA', '24 V · 20 Ah = 480 Wh'], ['IDEALNI IZRAČUN', 't = E / P = 480 / 120'], ['REZULTAT', '4 h; stvarno manje zbog gubitaka']]),
    diagram('Slijed rezervnog napajanja', 'flow', [['POREMEĆAJ', 'Detekcija'], ['REZERVNI IZVOR', 'Upravljanje i stabilizacija'], ['DOPUŠTENI PREKLOP', 'Bez povratnog napajanja'], ['RAD', 'Nadzor izvora i trošila']]),
  ],
  'zastita-od-munje': [
    photo('zastita-od-munje', 'Hvataljke, odvodi i uzemljivači zajedno prihvaćaju i odvode struju munje prema tlu.'),
    diagram('Metode projektiranja hvataljki', 'compare', [['ZAŠTITNI KUT', 'Prema uvjetima odabrane metode'], ['MREŽA', 'Projektirani raspored'], ['KOTRLJAJUĆA KUGLA', 'Geometrijska provjera zaštite']]),
    diagram('Razine zaštite LPL', 'compare', [['LPL I', 'Stroži projektni parametri'], ['LPL II–IV', 'Druge razine parametara'], ['PROJEKT', 'Nema univerzalnog kuta ili razmaka']]),
    diagram('Uzemljivači i trajnost', 'compare', [['IZVEDBE', 'Temeljni · prstenasti · druge'], ['MATERIJALI I SPOJEVI', 'Kompatibilnost i korozija'], ['KONTINUITET', 'Povezanost dijelova sustava']]),
    diagram('Provjera uzemljenja', 'flow', [['MJERNI SPOJ', 'Omogućuje predviđenu provjeru'], ['ODGOVARAJUĆA METODA', 'Uvjeti sustava i mjerne petlje'], ['EVIDENCIJA', 'Otpor nije jedini dokaz ispravnosti']]),
    diagram('Tri sloja zaštite od munje', 'compare', [['VANJSKI SUSTAV', 'Vodi struju munje'], ['IZJEDNAČENJE POTENCIJALA', 'Ograničava razlike potencijala'], ['SPD TIPOVI 1 / 2 / 3', 'Koordinirano ograničavaju prenapone']]),
  ],
  proracuni: [
    diagram('Proračun projektne struje', 'compare', [['JEDNOFAZNO', 'I = P / (U · cos φ)'], ['SIMETRIČNO TROFAZNO', 'I = P / (√3 · UL · cos φ)'], ['UVJETI', 'Sinusni krug · poznat faktor snage']]),
    diagram('Snaga motora i vrsta napona', 'compare', [['ULAZNA SNAGA', 'Pul = Pizl / η'], ['LINIJSKI NAPON', 'UL između faza'], ['SIMETRIČNA ZVIJEZDA', 'Uf = UL / √3']]),
    diagram('Potrebna kompenzacijska snaga', 'flow', [['PODACI', '10 kW · cos φ1 = 0,8 · cos φ2 = 0,95'], ['FORMULA', 'Qc = P · (tan φ1 − tan φ2)'], ['REZULTAT', 'Qc ≈ 4,21 kvar = 4210 var']]),
    diagram('Kapacitet po grani', 'compare', [['JEDNOFAZNO', 'C = Qc / (ωU²)'], ['TROKUT', 'C = Qc / (3ωUL²)'], ['ZVIJEZDA', 'C = Qc / (ωUL²); ω = 2πf']]),
    diagram('Broj svjetiljki', 'flow', [['PODACI', 'E · A · Φ · UF · MF'], ['FORMULA', 'N = E · A / (Φ · UF · MF)'], ['ZAOKRUŽIVANJE', '4,17 → najmanje 5; zatim provjere']]),
    diagram('Kako prikazati izračun?', 'flow', [['ZADANO', 'Podaci i jedinice'], ['POSTUPAK', 'Formula i uvrštenje'], ['ZAKLJUČAK', 'Rezultat i granice modela']]),
  ],
  'antenski-sustavi': [
    photo('antenski-sustavi', 'Koaksijalni kabel ima središnji vodič, dielektrik, zaslon i plašt. TV sustavi uobičajeno koriste 75 Ω impedanciju.'),
    diagram('Karakteristike antene', 'compare', [['FREKVENCIJSKO PODRUČJE', 'Primjenjive frekvencije'], ['DOBITAK I USMJERENOST', 'Djelovanje prema referenci i smjeru'], ['POLARIZACIJA', 'Orijentacija elektromagnetskog polja']]),
    diagram('Razdioba i pojačavanje signala', 'compare', [['RAZDJELNIK', 'Dijeli signal na više izlaza'], ['ODCJEPNIK', 'Izdvaja dio s glavnog voda'], ['POJAČALO', 'Povećava razinu, ne vraća kvalitetu']]),
    diagram('Put antenskog signala', 'flow', [['ANTENA', 'Prijam signala'], ['OBRADA I RAZDIOBA', 'Pojačalo · razdjelnik · odcjepnik'], ['VOD I PRIKLJUČNICA', 'Jedan ili više korisnika']]),
    diagram('Bilanca razine signala', 'flow', [['ULAZ', '70 dBµV'], ['GUBICI', '8 dB + 4 dB'], ['IZLAZ', '70 − 8 − 4 = 58 dBµV']]),
    diagram('Satelitski signalni put', 'flow', [['REFLEKTOR', 'Usmjerava signal prema LNB-u'], ['LNB', 'Pojačava i pretvara frekvenciju'], ['RAZDIOBA I VOD', 'Eventualni multiswitch i kabel'], ['PRIJAMNIK', 'Obrada primljenog signala']]),
  ],
  'slaba-struja': [
    diagram('Protuprovalni sustav', 'flow', [['DETEKTORI', 'Prijava događaja'], ['CENTRALA I UPRAVLJANJE', 'Obrada i korisničke naredbe'], ['DOJAVA', 'Upozorenje; sustav ima napajanje']]),
    photo('slaba-struja', 'Vatrodojavna centrala obrađuje detekciju i uzbunjivanje. Alarm označava opasnost, a kvar problem sustava.'),
    diagram('Poziv, komunikacija i otvaranje', 'compare', [['ZVONAC', 'Signalizira poziv'], ['PORTAFON', 'Govor ili video'], ['UPRAVLJANJE BRAVOM', 'Otvaranje; odvojeno od napajanja']]),
    diagram('Videonadzorni sustav', 'flow', [['KAMERA', 'Snimanje prizora'], ['PRIJENOS', 'Put signala i propusnost'], ['SNIMANJE I PRIKAZ', 'Pohrana · ovlasti · privatnost']]),
    diagram('Klasična i IP telefonija', 'compare', [['ZAJEDNIČKI ELEMENTI', 'Priključci · vodovi · centralna oprema'], ['KLASIČNA', 'Telefonske veze'], ['IP TELEFONIJA', 'Podatkovna mreža']]),
    diagram('Komponenta, kanal i medij', 'compare', [['KATEGORIJA', 'Svojstva pojedine komponente'], ['KLASA', 'Svojstva cijelog kanala'], ['MEDIJ', 'Bakrena parica · zaslon · optika']]),
  ],
  'pametne-kuce': [
    diagram('Klasična instalacija i KNX', 'compare', [['KLASIČNA', 'Funkcija uglavnom određena ožičenjem'], ['KNX / EIB', 'Komunikacija i parametriranje'], ['ENERGETSKI DIO', 'I dalje napaja trošila']]),
    diagram('Elementi KNX sustava', 'compare', [['SENZOR', 'Prima ili mjeri informaciju'], ['AKTUATOR', 'Upravlja izlazom'], ['SABIRNICA', 'Napajanje i spojni elementi']]),
    diagram('Komunikacija uređaja', 'flow', [['KOMUNIKACIJSKI OBJEKT', 'Podatak povezan s funkcijom'], ['TELEGRAM', 'Prenosi podatak ili naredbu'], ['PRIMATELJ', 'Kompatibilna vrsta podatka']]),
    diagram('Dvije vrste KNX adresa', 'compare', [['FIZIČKA ADRESA', 'Identificira uređaj'], ['GRUPNA ADRESA', 'Povezuje funkciju i objekte'], ['PRIMJER', 'Tipkalo → funkcija → aktuator']]),
    diagram('KNX projekt u ETS-u', 'compare', [['ETS', 'Projektiranje i parametriranje'], ['MEDIJI', 'TP · RF · IP'], ['TOPOLOGIJA', 'Linije i područja prema izvedbi']]),
    diagram('Scenarij automatizacije', 'flow', [['ULAZ', 'Tipkalo ili senzor'], ['UVJET I NAREDBA', 'Projektirana funkcija'], ['IZLAZ', 'Aktuator i trošilo'], ['IZNIMKE', 'Kvar · povrat napajanja · ručni rad']]),
  ],
  'zastitne-mjere': [
    diagram('Što određuje električnu opasnost?', 'compare', [['STRUJA', 'Iznos i put kroz tijelo'], ['TRAJANJE', 'Vrijeme izloženosti'], ['UVJETI DODIRA', 'Napon sam nije dovoljan pokazatelj']]),
    diagram('Slojevi zaštite od dodira', 'compare', [['OSNOVNA ZAŠTITA', 'Normalno stanje: aktivni dijelovi'], ['ZAŠTITA PRI KVARU', 'Dostupni dijelovi postanu opasni'], ['DODATNA ZAŠTITA', 'Nadopunjuje postojeće mjere']]),
    diagram('Zaštitne mjere i uvjeti', 'compare', [['IZOLACIJA I KUĆIŠTA', 'Sprječavanje osnovnog dodira'], ['ISKLJUČENJE I POTENCIJALI', 'Ograničavanje opasnosti pri kvaru'], ['SELV / PELV', 'Posebni uvjeti izvora i odvajanja']]),
    diagram('PE, N i PEN', 'compare', [['PE', 'Zaštitna funkcija'], ['N', 'Neutralna radna funkcija'], ['PEN', 'Kombinirana funkcija gdje je dopušteno']]),
    photo('zastitne-mjere', 'RCD uspoređuje struje aktivnih vodiča. Uvjeti djelovanja i vrijeme isključenja moraju odgovarati razdjelnom sustavu.'),
    diagram('Siguran prvi odgovor na nesreću', 'flow', [['NE DODIRIVATI', 'Osobu u kontaktu s izvorom struje'], ['POZVATI 112', 'Slijediti upute hitne službe'], ['SIGURAN PRISTUP', 'Pomoć prema osposobljenosti']]),
  ],
  'sklopni-aparati': [
    diagram('Nadstruja i djelovanje zaštite', 'compare', [['PREOPTEREĆENJE', 'Prevelika struja u ispravnom putu'], ['KRATKI SPOJ', 'Neželjeni put male impedancije'], ['ZAŠTITA', 'Taljenje / termičko i magnetsko djelovanje']]),
    diagram('Tri podatka zaštitnog uređaja', 'compare', [['NAZIVNA STRUJA', 'Predviđeno opterećenje'], ['KARAKTERISTIKA', 'Djelovanje prema struji i vremenu'], ['PREKIDNA MOĆ', 'Prekidanje očekivane struje kvara']]),
    photo('sklopni-aparati', 'Shema prikazuje diferencijalni princip. RCCB nema vlastitu nadstrujnu zaštitu, a RCBO kombinira obje funkcije.'),
    diagram('Tip RCD-a i selektivnost', 'compare', [['TIPOVI AC / A / F / B', 'Različiti oblici diferencijalne struje'], ['SELEKTIVNOST', 'Željeni redoslijed djelovanja'], ['ODABIR', 'Trošilo · projekt · zahtjevi']]),
    diagram('Kontakti i zavojnica', 'compare', [['NO / NC', 'Otvoren / zatvoren bez pobude'], ['ZAVOJNICA', 'Upravlja promjenom kontakata'], ['KONTAKTI', 'Energetski / pomoćni']]),
    diagram('Relej i sklopnik', 'compare', [['RELEJ', 'Kontakti prema upravljačkom signalu'], ['SKLOPNIK', 'Učestalo sklapanje energetskog kruga'], ['ODABIR', 'Kategorija uporabe i napon zavojnice']]),
  ],
  'mreze-i-postrojenja': [
    diagram('Put električne energije', 'flow', [['PROIZVODNJA', 'Izvor energije'], ['PRIJENOS I TRANSFORMACIJA', 'Različite naponske razine'], ['DISTRIBUCIJA', 'Mreža prema korisnicima'], ['TROŠILA', 'Korištenje energije']]),
    diagram('Napon, struja i gubici', 'flow', [['ISTA PRENESENA SNAGA', 'Viši napon → manja struja'], ['GUBICI', 'P gubitaka = I²R'], ['PRIMJER', 'I / 2 → gubici / 4 pri istom R']]),
    diagram('Radijalna i prstenasta mreža', 'compare', [['RADIJALNA', 'Jednostavan put napajanja'], ['PRSTENASTA', 'Moguć alternativni put'], ['POUZDANOST', 'Ovisi o sklapanju, pogonu i zaštiti']]),
    photo('mreze-i-postrojenja', 'Na nadzemnom vodu uoči stupove, vodiče i izolatore. Izolator odvaja i podupire vodič, nije sklopni uređaj.'),
    diagram('Kabelska mreža i pribor', 'compare', [['KABEL', 'Prijenos energije'], ['SPOJNICA / ZAVRŠETAK', 'Nastavak voda / prijelaz na opremu'], ['POLAGANJE', 'Toplinski i mehanički uvjeti']]),
    diagram('Funkcije postrojenja', 'compare', [['TRANSFORMACIJA', 'Promjena izmjeničnog napona'], ['SKLAPANJE', 'Uspostava ili prekid puta'], ['ZAŠTITA', 'Reakcija na predviđeni kvar']]),
  ],
  gospodarstvo: [
    diagram('Poduzetničke osobine i odgovornosti', 'compare', [['PLANIRANJE', 'Cilj i resursi'], ['POUZDANOST', 'Rokovi i kvaliteta'], ['ODGOVORNOST', 'Troškovi i zaposlenici']]),
    diagram('Uvjeti vezanog obrta', 'flow', [['STRUČNA OSPOSOBLJENOST', 'Majstor i poslovođa'], ['PISANA DOKUMENTACIJA', 'Registar i sredstva'], ['SIGURNOST', 'Procjena i oprema']]),
    diagram('Načini oporezivanja obrta', 'compare', [['PAUŠALNI', 'Zakonski paušal i uvjeti'], ['POREZ NA DOHODAK', 'Prihodi − priznati rashodi'], ['POREZ NA DOBIT', 'Režim društva i važeći propisi']]),
    diagram('Računovodstveni rezultat', 'flow', [['PRIHODI', 'Isporučen rad i roba'], ['RASHODI', 'Priznati troškovi'], ['DOBIT / GUBITAK', 'Prihodi − rashodi']]),
    diagram('Kalkulacija cijene', 'flow', [['MATERIJAL', 'Nabavna vrijednost'], ['RAD I VOŽNJA', 'Prodajni sati i režija'], ['MARŽA I OBVEZE', 'Konačna ponuda i fiskalni iznos']]),
    diagram('Poslovni ciklus obrta', 'flow', [['POSLOVNI PLAN', 'Tržište i financije'], ['NABAVA I ZALIHE', 'Materijal i račun'], ['RAČUN', 'Dokumentacija i naplata'], ['POREZI I IZVJEŠTAJI', 'Zakonske obveze']]),
    diagram('Ponuda i marža', 'compare', [['MATERIJAL', 'Nabavna cijena i zaliha'], ['RAD', 'Prodajni sati i režija'], ['MARŽA', 'Ciljani rezultat i rizik']]),
    diagram('Odnosi s kupcem', 'flow', [['POUZDANA INFORMACIJA', 'Opseg i rok'], ['POTVRDA POSLA', 'Pisani dogovor'], ['IZVEDBA', 'Kvaliteta i dokumentacija'], ['UPLATA', 'Račun i naplata']]),
    diagram('Konkurencija i pozicioniranje', 'compare', [['CIJENA', 'Transparentna ponuda'], ['BRZINA', 'Realni rok i dostupnost'], ['SPECIJALIZACIJA', 'Znanost, kvaliteti i garancija']]),
    diagram('Novčani tijek i likvidnost', 'flow', [['PRIMITCI', 'Uplate kupaca'], ['PLAĆANJA', 'Materijal i obveze'], ['SALDO', 'Kapital i rokovi'], ['PLAN', 'Akontacija i naplata']]),
  ],
  'pravni-propisi': [
    diagram('Zakon o obrtu i vezani obrti', 'compare', [['OBRT', 'Samostalna djelatnost'], ['STRUČNI UVJET', 'Majstor i poslovođa'], ['NADZOR', 'Obrtni registar i komora']]),
    diagram('Radni odnos', 'flow', [['UGOVOR', 'Bitni uvjeti rada'], ['RADNO VRIJEME', 'Raspored i izvanredni rad'], ['GODIŠNJI ODMOR', 'Pravo i planiranje'], ['PRESTANAK', 'Otkaz i zakonski rok']]),
    diagram('Zaštita na radu', 'compare', [['PROCJENA RIZIKA', 'Poslodavac organizira'], ['ZAŠTITA', 'Alati i oprema'], ['OSPOSOBLJAVANJE', 'Radnik i mentor']]),
    diagram('Ugovor s potrošačem', 'flow', [['PREDMET', 'Opseg i materijal'], ['CIJENA I ROK', 'Jasan ugovor'], ['REKLAMACIJA', 'Dokaz nedostatka'], ['JAMSTVO', 'Zakonski i ugovorni uvjeti']]),
    diagram('Uloga HOK-a i nadležnih tijela', 'compare', [['HOK', 'Ispiti i zastupanje obrtnika'], ['INSPEKTORI I TLA', 'Nadzor i provedba propisa'], ['OBRTNI REGISTAR', 'Uvjeti i evidencija']]),
    diagram('Obrt i trgovačka društva', 'compare', [['OBRT', 'Samostalna osoba'], ['J.D.O.O.', 'Jedan osnivač i pravna osobnost'], ['D.O.O.', 'Društvo i organizacija']]),
    diagram('Otvaranje obrta', 'flow', [['ŠIFRA DJELATNOSTI', 'Identifikacija usluge'], ['STRUČNI UVJET', 'Majstor i poslovođa'], ['PROSTOR I DOZVOLE', 'Prikladnost i dozvole'], ['REGISTAR', 'Prijava i evidencija']]),
    diagram('Zakonska odgovornost', 'compare', [['UGOVOR', 'Predmet i kvaliteta'], ['ZAKON', 'Obveze i odgovornost'], ['ŠTETA', 'Dokaz uzroka i štete'], ['OSIGURANJE', 'Financijska zaštita']]),
    diagram('Radno vrijeme i otkaz', 'flow', [['RADNI ODNOS', 'Ugovor i važeći zakon'], ['RADNO VRIJEME', 'Plan i prekovremeni rad'], ['ODMOR', 'Zakonsko pravo'], ['OTKAZ', 'Osnova, rok i postupak']]),
    diagram('Reklamacija i jamstvo', 'compare', [['PRIJAVA', 'Opis nedostatka'], ['UTVRĐIVANJE', 'Uzrok i opseg'], ['ODGOVORNOST', 'Nedostatak rada ili okoline'], ['POPRAVAK', 'Rok i dokumentacija']]),
  ],
  'radna-pedagogija': [
    diagram('Strukovno obrazovanje i naukovanje', 'flow', [['UČENIK', 'Uči znanje i vještinu'], ['MENTOR', 'Pokazuje i prati'], ['MAJSTOR', 'Stručna i profesionalna odgovornost']]),
    diagram('Psihologija učenja i motivacija', 'compare', [['PREDZNANJE', 'Veže se na poznato'], ['CILJ', 'Jasan i mjerljiv'], ['POVRATNA INFORMACIJA', 'Brza i primjenjiva']]),
    diagram('Priprema nastavnog procesa', 'flow', [['CILJ', 'Što učenik mora znati i učiniti'], ['ALAT I MATERIJAL', 'Provjereni resursi'], ['SIGURNOST', 'Procjena i zaštita'], ['DOKUMENTACIJA', 'Zadaci i ocjena']]),
    diagram('Metoda četiri stupnja', 'flow', [['1. PRIPREMA', 'Cilj i predznanje'], ['2. POKAZIVANJE', 'Koraci i objašnjenje'], ['3. PONAVLJANJE', 'Učenik izvodi uz pomoć'], ['4. OSAMOSTALJIVANJE', 'Samostalan rad i provjera']]),
    diagram('Praćenje napretka', 'compare', [['SIGURNOST', 'Upravljanje opasnošću'], ['KVALITETA', 'Rezultat i ispravnost'], ['POSTUPAK', 'Redoslijed i vrijeme']]),
    diagram('Praktična provjera pred komisijom', 'flow', [['NAJAVA', 'Cilj i zaštita'], ['DEMONSTRACIJA', 'Pokaz i objašnjenje'], ['IZVOĐENJE', 'Učenik ponavlja'], ['PROVJERA', 'Znanje i kriteriji']]),
    diagram('Didaktička struktura sata', 'flow', [['UVOD', 'Predznanje i motivacija'], ['OBJAŠNJENJE', 'Pojmovi i postupak'], ['VJEŽBA', 'Izvođenje i korekcija'], ['PROVJERA', 'Rezultat i zaključak']]),
    diagram('Diferencirano poučavanje', 'compare', [['PREDZNANJE', 'Različiti polazni uvjeti'], ['NAČIN POJAŠNJENJA', 'Prikaz, govor i pisani redoslijed'], ['TEMPO', 'Koraci prema učeniku']]),
    diagram('Sigurnost učenika', 'flow', [['PROCJENA', 'Posao i oprema'], ['OSPOSOBLJAVANJE', 'Ovlast i nadzor'], ['PREKID', 'Nesigurna radnja'], ['KOREKCIJA', 'Siguran nastavak']]),
    diagram('Pedagoška dokumentacija', 'compare', [['ZADATAK', 'Cilj i datum'], ['NAPREDAK', 'Postignuća i pogreške'], ['OCJENA', 'Unaprijed zadani kriteriji'], ['PLAN', 'Sljedeća vježba']]),
  ],
};

export function getExamItemImage(lessonId, index) {
  const illustration = illustrations[lessonId]?.[index];
  if (!illustration) throw new Error(`Nedostaje ilustracija za ${lessonId}, stavka ${index + 1}.`);
  if (illustration.photo) return { ...illustration.photo, caption: illustration.caption };
  return {
    src: `/api/exam-prep/images/${lessonId}/${index}.svg`,
    sourceUrl: `/api/exam-prep/images/${lessonId}/${index}.svg`,
    sourceName: 'Otvori obrazovnu shemu',
    author: 'Majstorski ispit · izvorna ilustracija',
    alt: `${illustration.title}: ${illustration.steps.map(([label, detail]) => `${label} — ${detail}`).join('; ')}.`,
    caption: `${illustration.title}${/[.!?]$/.test(illustration.title) ? '' : '.'} Grafički prikaz za prepoznavanje elemenata i razumijevanje teme.`,
    changes: 'Obrazovna shema, nije izvedbeni nacrt.',
  };
}

function lines(text, maxLength = 43) {
  const result = [''];
  for (const word of text.split(' ')) {
    const last = result.length - 1;
    if (result[last] && `${result[last]} ${word}`.length > maxLength) result.push(word);
    else result[last] += `${result[last] ? ' ' : ''}${word}`;
  }
  return result;
}

export function getExamImageSvg(lessonId, index) {
  const illustration = illustrations[lessonId]?.[index];
  if (!illustration || illustration.photo) return null;
  const legendLines = illustration.steps.flatMap(([label, detail]) => lines(`${label}: ${detail}`, 66));
  const height = 455 + legendLines.length * 24;
  const legend = legendLines.map((line, index) =>
    `<text x="28" y="${425 + index * 24}" font-size="17" fill="#4c5c53">${escapeXml(line)}</text>`
  ).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="${height}" viewBox="0 0 640 ${height}" role="img">
    <title>${escapeXml(illustration.title)}</title>
    <desc>${escapeXml(illustration.steps.map(([label, detail]) => `${label}: ${detail}`).join('. '))}</desc>
    <rect width="640" height="${height}" rx="16" fill="#f6f7f2"/>
    <g font-family="Arial, sans-serif" fill="#233631">
      <text x="28" y="38" font-size="12" letter-spacing="2">ISPITNI SAŽETAK · OBRAZOVNA SHEMA</text>
      <text x="28" y="72" font-size="25" font-weight="700">${escapeXml(illustration.title)}</text>
      ${drawExamIllustration(lessonId, index)}
      ${legend}
      <text x="28" y="${height - 14}" font-size="13" fill="#6b7771">Pojednostavljen prikaz za učenje · nije izvedbeni nacrt</text>
    </g>
  </svg>`;
}
