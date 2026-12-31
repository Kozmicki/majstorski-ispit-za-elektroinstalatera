# Majstorski ispit · Elektroinstalater

Node.js / Express aplikacija s frontend sučeljem u čistom HTML-u, CSS-u i
JavaScriptu. Nema JSX-a, EJS-a, TypeScripta ni frontend build koraka.

## Pokretanje

Potreban je Node.js 22.9 ili noviji.

```sh
npm install
npm start
```

Otvori **http://127.0.0.1:3000**. Za automatsko ponovno pokretanje backenda
koristi `npm run dev`. Opcionalno kopiraj `.env.example` u `.env` i promijeni
`PORT` ili `HOST`. Zadani host je lokalni; aplikacija nema autentikaciju.

```sh
npm test
```

Testovi koriste ugrađeni Node.js test runner i privremeni HTTP poslužitelj.
Nakon kloniranja, `npm ci` instalira točno zaključane verzije ovisnosti.

## Organizacija

- `src/config/` — konfiguracija okruženja i putanje.
- `src/routes/` — HTTP rute.
- `src/modules/lessons/` — sadržaj lekcija i logika pretrage/ocjenjivanja.
- `src/app.js` — Express aplikacija, statičke datoteke i obrada pogrešaka.
- `src/server.js` — pokretanje poslužitelja.
- `public/` — HTML, CSS i JavaScript frontend.
- `files/Elektroinstalater.pdf` — izvorni dokument.
- `test/` — testovi API-ja.

## Sadržaj i korištenje

15 izvorno napisanih proširenih lekcija prati svih 15 područja i obrazovne ishode
PDF-a *Ispitni katalog za majstorski ispit — Elektroinstalater*, Zagreb,
travanj 2022. Svaka lekcija ima ishode, šest tematskih cjelina s objašnjenjima
i proračunima gdje su primjereni, slikovni primjer, sažetak, odjeljak
**„Ovo treba znati na ispitu”** i dva pitanja s povratnom informacijom.
Ispitni odjeljak sadrži šest konkretnih stavki za ponavljanje po lekciji:
pojmove koje treba objasniti, razlike koje treba razumjeti, sheme koje treba
prepoznati i formule koje treba primijeniti uz njihove pretpostavke.
To je autorski pregled obrazovnih ishoda, nije službeni popis pitanja niti
jamstvo sadržaja konkretnog ispita. Ne utječe na ocjenjivanje kviza ili
prethodno spremljeni napredak. Trajanje čitanja prilagođeno je proširenju.
Stranice navedene u aplikaciji jesu fizičke
stranice PDF-a (broj u PDF pregledniku), ne tiskana numeracija.

### Slike u primjerima

Svih 15 lekcija ima slikovni primjer s opisom i alternativnim tekstom.
13 fotografija i shema preuzeto je s Wikimedia Commons i pohranjeno u
`public/images/examples/`, tako da preglednik ne kontaktira vanjski servis
za prikaz slika. Dvije ilustracije koriste se u više povezanih lekcija.
Slike se učitavaju odgođeno; neuspješno učitavanje prikazuje jasnu poruku
i ostavlja opis te poveznicu na izvor dostupnima.

Izvor, autor, konkretna licenca, poveznica na licencu i napomena o izmjenama
navode se ispod svake slike. Metapodaci i veze s lekcijama nalaze se u
`src/modules/lessons/lessons.images.js`. Veće fotografije smanjene su na
najviše 1280 piksela, a JPEG zapisi optimizirani. SVG ilustracije nisu
mijenjane. Svaka slika zadržava navedenu izvornu licencu; to nije
licenciranje cijele aplikacije tom licencom. Pri daljnjoj distribuciji
ili izmjenama sačuvaj atribucije i poštuj uvjete pojedine licence.

| Lokalna slika | Autor / izvorni suradnik | Licenca |
| --- | --- | --- |
| [CE](https://commons.wikimedia.org/wiki/File:Conformit%C3%A9_Europ%C3%A9enne_(logo).svg) | MatthiasDD | Javna domena; moguća dodatna pravila uporabe oznake |
| [Multimetar](https://commons.wikimedia.org/wiki/File:Digital_Multimeter_Aka.jpg) | André Karwath (Aka) | [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/) |
| [Kabel](https://commons.wikimedia.org/wiki/File:Leitungsende_Abisoliert_en.svg) | Marekich | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Transformator](https://commons.wikimedia.org/wiki/File:Transformer3d_col3.svg) | BillC | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Razdjelnik](https://commons.wikimedia.org/wiki/File:ModernConsumerUnitHager.JPG) | Rvcrewe | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [LED](https://commons.wikimedia.org/wiki/File:Led-lampa.jpg) | Zátonyi Sándor (ifj.), Fizped | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| [UPS](https://commons.wikimedia.org/wiki/File:UPSFrontView.jpg) | Amakuru; Ed g2s (dorada) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Zaštita od munje](https://commons.wikimedia.org/wiki/File:Lightning-rod-diagram.svg) | Wdchk | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Koaksijalni kabel](https://commons.wikimedia.org/wiki/File:Coaxial_cable_cutaway.svg) | Tkgd2007 | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| [Vatrodojavna centrala](https://commons.wikimedia.org/wiki/File:Potomac_hall_facp.jpg) | Ben Schumin | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [KNX model](https://commons.wikimedia.org/wiki/File:KNX_model.jpg) | Frecks | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| [RCD](https://commons.wikimedia.org/wiki/File:FISkizze_fixed_for_dark_theme.svg) | Elchriso | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Prijenosna mreža](https://commons.wikimedia.org/wiki/File:500kV_3-Phase_Transmission_Lines.png) | Varistor60 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |

Slike su ilustracije pojmova, ne izvedbeni nacrti ni potvrda sukladnosti
prikazane instalacije. Postojeće oznake na stranim shemama nisu prijevod
ili zamjena za aktualnu hrvatsku projektnu dokumentaciju.

Pretraživanje i filtri rade na pregledu lekcija. Najmanje 60% na kvizu označava
lekciju završenom; kod dva pitanja to znači oba točna odgovora. Napredak se
sprema lokalno u `localStorage`, nije korisnički račun i ne sinkronizira se
između uređaja. Ako spremanje nije dostupno, aplikacija prikazuje upozorenje.

Katalog navodi približno 40 zadataka, najviše 120 minuta za pisani dio,
prolaz od 60% te upućivanje na usmeni dio od 30% do ispod 60%. Broj zadataka,
vrijeme i udjeli područja prikazani su kao informacije iz kataloga.
Ova aplikacija nije simulacija punog ispita: kvizovi imaju 30 autorskih
pitanja višestrukog izbora, bez vremenskog ograničenja.

PDF je predložak tema, nije udžbenik. Lekcije nisu službeni ispitni zadaci,
iscrpna stručna literatura ni zamjena za praktičnu nastavu i aktualne propise
i norme. Izdanja i primjenjivost normi provjeri kod nadležnih izvora.
Primjeri proračuna su obrazovni i nisu izvedbeni projekti. Rad na električnim
instalacijama prepusti osposobljenim osobama.

## API

| Metoda | Putanja | Opis |
| --- | --- | --- |
| GET | `/api/health` | Status poslužitelja |
| GET | `/api/catalog` | Izvor, podaci o ispitu i ukupno trajanje čitanja |
| GET | `/api/lessons?q=rasvjeta` | Sažeci i opcionalna pretraga |
| GET | `/api/lessons/:id` | Prošireni sadržaj, `examChecklist`, slikovni primjer i pitanja bez točnih odgovora |
| POST | `/api/lessons/:id/quiz` | Ocjenjivanje odgovora |
| GET | `/api/source` | Izvorni PDF |

Za kviz pošalji JSON `{"answers":[1,0]}`: indeksi odabranih opcija počinju
od nule. Odgovor sadrži `score`, `total`, `percent`, `passed` i `results`
(točnost, indeks točne opcije i objašnjenje svakog pitanja). Nevaljan unos
vraća 400, nepoznata lekcija 404, a pogreške JSON objekt s poljem `error`.
Backend ne pohranjuje korisničke podatke ni rezultate.
