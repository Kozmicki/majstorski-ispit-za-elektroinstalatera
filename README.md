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

15 izvorno napisanih sažetih lekcija prati svih 15 područja i obrazovne ishode
PDF-a *Ispitni katalog za majstorski ispit — Elektroinstalater*, Zagreb,
travanj 2022. Svaka lekcija ima ishode, objašnjenja, primjer, sažetak i dva
pitanja s povratnom informacijom. Stranice navedene u aplikaciji jesu fizičke
stranice PDF-a (broj u PDF pregledniku), ne tiskana numeracija.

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
| GET | `/api/lessons/:id` | Sadržaj i pitanja bez točnih odgovora |
| POST | `/api/lessons/:id/quiz` | Ocjenjivanje odgovora |
| GET | `/api/source` | Izvorni PDF |

Za kviz pošalji JSON `{"answers":[1,0]}`: indeksi odabranih opcija počinju
od nule. Odgovor sadrži `score`, `total`, `percent`, `passed` i `results`
(točnost, indeks točne opcije i objašnjenje svakog pitanja). Nevaljan unos
vraća 400, nepoznata lekcija 404, a pogreške JSON objekt s poljem `error`.
Backend ne pohranjuje korisničke podatke ni rezultate.
