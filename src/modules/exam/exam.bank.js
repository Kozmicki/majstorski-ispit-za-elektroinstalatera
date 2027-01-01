const question = (area, chapter, level, prompt, options, correct, explanation, wrongExplanations = {}) => ({
  area, chapter, level, type: 'single', prompt, options, correct, explanation,
  wrongExplanations: { ...Object.fromEntries(options.map((option, index) =>
    [option, index === correct ? '' : `Netočna je opcija „${option}”, jer ne odgovara na: ${prompt}`])), ...wrongExplanations },
});

const multiple = (area, chapter, level, prompt, options, correct, explanation) => ({
  area, chapter, level, type: 'multiple', prompt, options, correct, explanation,
  wrongExplanations: {},
});

const trueFalse = (area, chapter, level, prompt, correct, explanation) =>
  question(area, chapter, level, prompt, ['Točno', 'Netočno'], correct ? 0 : 1, explanation);

const text = (area, chapter, level, prompt, answers, explanation) => ({
  area, chapter, level, type: 'text', prompt, answers, correct: answers[0], explanation,
  wrongExplanations: {},
});

const economyConcepts = [
  ['Osnove poduzetništva', 'Tko je poduzetnik?', ['Osoba ili društvo koje samostalno pokreće gospodarsku djelatnost radi profita i odgovara za rizik', 'Samo radnik u državno poduzeće', 'Samoposlužni aparat'], 0, 'Poduzetnik organizira rad, kapital i rizik.'],
  ['Osnove poduzetništva', 'Koja osobina olakšava poduzetnički uspjeh?', ['Odluke bez procjene', 'Pouzdanost i odgovornost', 'Izbjegavanje pisanih zapisa'], 1, 'Pouzdanost i odgovornost grade povjerenje kupaca i dobavljača.'],
  ['Pokretanje obrta', 'Što se obično provjerava prije otvaranja vezanog obrta?', ['Stručno zvanje i uvjeti poslovođe', 'Samo boja vozila', 'Povijest konkurenta'], 0, 'Vezani obrti imaju posebne uvjete u Zakonu o obrtu i podzakonskim pravilima.'],
  ['Pokretanje obrta', 'Zašto obrt mora imati dopuštena sredstva rada i zaštitu na radu?', ['Zbog procjene i zaštite rada', 'Da bude veće kućište', 'Da se izbjegne računovodstvo'], 0, 'Sigurnost i dokaz kvalitete dio su obavljanja djelatnosti.'],
  ['Vrste obrta', 'Koji obrt nikako nije samostalno trgovačko društvo?', ['Obrt', 'd.o.o.', 'j.d.o.o.'], 0, 'Obrt obično obavlja fizička osoba ili obiteljska zajednica bez pravne osobnosti obrta.'],
  ['Oporezivanje', 'Paušalni obrt koristi se prema čemu?', ['Samo prema puni broju zaposlenih', 'Zakonskim uvjetima i ograničenjima paušalnog dohotka', 'Broju izdanih molbi'], 1, 'Paušalni obrt mora zadovoljiti zakonska ograničenja i koristiti važeću stopu.'],
  ['Oporezivanje', 'Što se oporezuje kod obrta na dohodak?', ['Razlika prihoda i priznati rashoda', 'Iznos svih računa bez odbitaka', 'Samo novac na tekućem računu'], 0, 'Gospodarski dohodak temelji se na prihodu umanjenom za priznate rashode i osobne odbitke.'],
  ['Oporezivanje', 'Koji obrt plaća porez na dobit?', ['Obrt koji postane porezni obveznik na dobit', 'Svaki obrt uvijek', 'Samo paušalni obrt'], 0, 'Oblikom i pretpostavljenim uvjetima obrt može biti obveznik poreza na dohodak, a korporativni oblici mogu biti obveznici poreza na dobit.'],
  ['Računovodstvo', 'Što je prihod?', ['Ekonomsko povećanje rezultata prodajom rada ili robe', 'Samo gotovinski primitak', 'Svaki broj na bankovnom izvodu'], 0, 'Prihod nastaje isporukom i ugovornim pravom naplate, ne nužno trenutačnom uplatom.'],
  ['Računovodstvo', 'Što je rashod?', ['Trošak koji se priznaje u obračunskom razdoblju', 'Samo nepodmirena obveza', 'Porezna članarina'], 0, 'Rashod se priznaje prema računovodstvenim pravilima i može imati novčani tijek kasnije.'],
  ['Računovodstvo', 'Dobit nastaje kada su:', ['Prihodi veći od rashoda', 'Rashodi veći od prihoda', 'Plaćanja jednaka 0'], 0, 'Dobit je pozitivna razlika prihoda i rashoda.'],
  ['Troškovi', 'Koji je primjer fiksnog troška?', ['Najam radionice', 'Materijal kabelske trase', 'Direktno plaćeni sat montaže'], 0, 'Najam postoji i kada nema novog posla u razdoblju.'],
  ['Troškovi', 'Koji je primjer varijabilnog troška?', ['Zaliha kabela potrošena za zadatak', 'Godišnja članarina', 'Najam uredskog prostora'], 0, 'Kabel i drugi materijal rastu s obimom obavljenih poslova.'],
  ['Cijena rada', 'Kako se izračunava prodajna satnica u osnovi?', ['Potrebni prihodi i troškovi podijele se prodajnim satima', 'Dijele se samo godišnje količine kabela', 'Odabere se nasumično'], 0, 'Satnica mora pokriti prodajne sate i nadoknaditi troškove.'],
  ['Kalkulacija', 'Što mora sadržavati ponuda za elektroposao?', ['Opseg, materijal, rad i cijenu', 'Samo naziv obrta', 'Samo poreznu stopu'], 0, 'Jasna ponuda ograničava nesporazume i olakšava dokazanu odgovornost.'],
  ['Zalihe', 'Zašto obrt prati zalihe?', ['Da izbjegne nedostatak i višak materijala', 'Da zapiše samo prihode', 'Da izračuna temperaturu'], 0, 'Upravljanje zalihama smanjuje izvanredne troškove i kašnjenja.'],
  ['Poslovni plan', 'Što analizira poslovni plan?', ['Tržište, troškove, rezultate i rizike', 'Samo izgled vozila', 'Samo broj prijatelja'], 0, 'Poslovni plan povezuje tržišnu strategiju i financije.'],
  ['Marketing', 'Koja je pouzdana marketinška poruka elektroobrta?', ['Jasan opis usluge, cijena ili okvir i rok', 'Neprovjerena obećanja o izvedenim radovima', 'Kopirani popis konkurencije bez licence'], 0, 'Transparentna ponuda i dokaz kvalitete grade povjerenje.'],
  ['Financiranje', 'Što treba usporediti prije kredita za ormar i alate?', ['Kamatu, trošak, rok i novčani tijek', 'Samo boju ugovora', 'Samo broj posuda'], 0, 'Zaduženje mora biti podudaran s kapacitetom novčanog toka i rizikom.'],
  ['Dokumentacija', 'Koji je dokument potvrdio prodaju klijentu?', ['Račun', 'Samo ponuda bez prihvata', 'Bilješka u privatnom telefonu'], 0, 'Račun služi za fiskalnu i poreznu evidenciju u skladu s važećim pravilima.'],
];

const lawConcepts = [
  ['Zakon o obrtu', 'Koji zakon uređuje obrtničku djelatnost u Hrvatskoj?', ['Zakon o obrtu', 'Zakon o cestama', 'Zakon o zaštiti bilja'], 0, 'Zakon o obrtu glavni je okvir obrtništva.'],
  ['Zakon o obrtu', 'Što je vezani obrt?', ['Obrt za koji zakon propisuje posebne uvjete', 'Obrt vezan osiguračem', 'Obrt samo u kući'], 0, 'Vezani obrti zahtijevaju posebnu stručnu osposobljenost i uvjete.'],
  ['Elektroinstalater', 'Koji status je najvažniji za obavljanje elektroinstalaterskog vezanog obrta?', ['Majstorsko zvanje i odgovarajući poslovođa', 'Samo vozačka dozvola', 'Samoproglašena certifikacija'], 0, 'Vezani obrt ima posebne uvjete stručnosti i odgovornih osoba.'],
  ['Zakon o radu', 'Što uređuje Zakon o radu?', ['Radni odnosi i prava i obveze radnika i poslodavca', 'Samo porez na obrt', 'Samo javne ugovore'], 0, 'Zakon o radu obuhvaća temelje radnog odnosa.'],
  ['Ugovor o radu', 'Kada se ugovor o radu sklapa?', ['Po zasnivanju radnog odnosa kad zakon zahtijeva', 'Tek nakon otkaza', 'Samo pri kraju godine'], 0, 'Ugovor definiruje bitne uvjete rada i prava.'],
  ['Poslodavac', 'Koja je obveza poslodavca?', ['Organizirati siguran i primjeren rad i isplaćivati plaću', 'Nadgledati privatni život', 'Bez ograničenja otkazivati'], 0, 'Poslodavac mora poštivati radni zakon i zaštitu na radu.'],
  ['Zaposlenik', 'Koja je obveza zaposlenika?', ['Izvršavati posao stručno i poštovati zaštitne mjere', 'Samostalno mijenjati ugovor', 'Izuzeti se od mjera bez uputa'], 0, 'Zaposlenik mora poštovati radne obveze i sigurnosne upute.'],
  ['Radno vrijeme', 'Što valja provjeriti u ugovoru i rokovniku?', ['Zakonito radno vrijeme i izvanredni rad', 'Samo boju uniforme', 'Samo mjesto parkiranja'], 0, 'Trajanje i izmjene radnog vremena uređena su zakonom i kolektivnim pravilima.'],
  ['Godišnji odmor', 'Tko ima pravo na godišnji odmor?', ['Zaposlenik prema Zakonu o radu i važećim pravilima', 'Samo vlasnik obrta', 'Samo pripravnik'], 0, 'Godišnji odmor je pravo zaposlenika uz zakonske uvjete i planiranje.'],
  ['Otkaz', 'Što je otkazni rok?', ['Zakonom ili ugovorom propisan rok nakon otkazne obavijesti', 'Vrijeme do sljedećeg mjesečnog računa', 'Vrijeme servisiranja alata'], 0, 'Otkazni rok mora se odrediti prema zakonskim i ugovornim pravilima.'],
  ['Zakon o zaštiti na radu', 'Koji dokument obično procjenjuje radne rizike?', ['Procjena rizika i sigurnosna dokumentacija', 'Oglas na tržištu', 'Popis narudžbi'], 0, 'Procjena rizika temelj je sigurnog organiziranja rada.'],
  ['Zaštita na radu', 'Tko mora osigurati osposobljavanje i zaštitnu opremu?', ['Poslodavac u organizaciji rada', 'Isključivo dobavljač kabela', 'Klijent bez obveza'], 0, 'Poslodavac organizira resurse i uvjete zaštite.'],
  ['Potrošač', 'Koji zakon štiti potrošače u Hrvatskoj?', ['Zakon o zaštiti potrošača', 'Zakon o obrtu bez obzira na sve', 'Zakon o radu'], 0, 'Zakon o zaštiti potrošača uređuje ugovorne i jamstvene odnose.'],
  ['Ugovor', 'Što mora biti jasno u ugovoru s klijentom?', ['Predmet, opseg, cijena, rok i odgovornost', 'Samo ime majstora', 'Samo broj telefona'], 0, 'Jasni elementi ugovora smanjuju sporove i omogućuju dokaz.'],
  ['Jamstvo', 'Reklamacija nastaje kada:', ['Rad ima nedostatak prema ugovoru ili zakonu', 'Klijent kasno plati', 'Rad je brže završen'], 0, 'Klijent može prigovoriti nedostatak ugovorenog rada ako su uvjeti primijenjeni.'],
  ['Odgovornost', 'Tko je odgovoran za štetu koju obrt uzrokuje nedostatnim radom?', ['Obrt i odgovorne osobe prema zakonu i ugovoru', 'Isključivo dobavljač materijala', 'Samo vlasnik objekta'], 0, 'Odgovornost ovisi o stvarnoj ulozi i ugovoru, ali obrt je obveznik kvalitete.'],
  ['GDPR', 'Zašto obrt štiti osobne podatke klijenata?', ['Opća uredba i hrvatski propisi određuju zakonitost i sigurnost', 'Podatke smije objaviti javno', 'Samo radi registracije'], 0, 'Osobni podatci smiju se prikupljati za određenu svrhu uz odgovarajuće ovlasti i zaštitu.'],
  ['HOK', 'Koja je uloga Hrvatske obrtničke komore?', ['Predstavlja, educira i sudjeluje u komisijama i sustavu obrtnika', 'Izdaje građevinske dozvole za sve objekte', 'Sudjeluje u privatnim ugovorima'], 0, 'HOK organizira stručne i ispitne funkcije u sustavu obrtnika.'],
  ['Obrt', 'Koji je oblik najbliži samostalnom obrtniku?', ['Obrt', 'd.o.o.', 'POD'], 0, 'Obrt je najdirektniji oblik obavljanja obrtničke djelatnosti.'],
  ['Društvo', 'Koja je osnovna razlika d.o.o. i j.d.o.o.?', ['Broj osnivača i organizacijski zahtjevi', 'Oboje nemaju pravnu osobnost', 'j.d.o.o. nema kapital'], 0, 'Oba su društva s ograničenom odgovornošću, a j.d.o.o. obično ima jednog osnivača i jednostavniju strukturu.'],
];

const pedagogyConcepts = [
  ['Sustav obrazovanja', 'U koji sustav spada naukovanje?', ['Strukovno obrazovanje i praktično osposobljavanje', 'Samostalno visokokolsko istraživanje', 'Obvezno sveučilišno istraživanje'], 0, 'Naukovanje povezuje praktično radno učenje i obrazovanje.'],
  ['Uloga majstora', 'Što je primarna uloga majstora kao mentora?', ['Sigurno i stručno voditi praktično učenje', 'Samostalno raditi za učenika', 'Odlaziti bez nadzora'], 0, 'Majstor predaje postupke i odgovara za sigurnu demonstraciju.'],
  ['Pedagoška osnova', 'Što je cilj poučavanja?', ['Da učenik usvoji znanje i sposobnost primjene', 'Da učenik zapamti jedino određeni izraz', 'Da mentor pokaže alat'], 0, 'Poučavanje zahtijeva razumijevanje i primjenu.'],
  ['Psihologija učenja', 'Zašto kratke pouke mogu biti učinkovitije?', ['Učenik lakše obrađuje i primjenjuje mali broj koraka', 'Smanjuju svaku procjenu rizika', 'Uvijek zamjenjuju praksu'], 0, 'Podjela u mjerljive korake smanjuje kognitivni teret.'],
  ['Motivacija', 'Koji pristup najviše povećava motivaciju?', ['Jasni cilj i uočljiv napredak', 'Nejasne kazne', 'Usporedbe bez povratne informacije'], 0, 'Cilj i povratna informacija vode napredak i samouvjerenost.'],
  ['Komunikacija', 'Kako mentor treba izreći upute?', ['Kratko, jasno i konkretnim redoslijedom', 'Samo tehničkim žargonom', 'Bez ponavljanja važnih sigurnosnih koraka'], 0, 'Jasne upute smanjuju pogreške i nesigurnost.'],
  ['Metode poučavanja', 'Koja metoda najčešće spaja demonstraciju i praksa?', ['Metoda četiri stupnja', 'Predavanje bez pokaza', 'Ispit bez pripreme'], 0, 'Metoda četiri stupnja vodi od pripreme do samostalnosti.'],
  ['Planiranje', 'Što je dio pripreme nastave?', ['Cilj, predznanje, alat, materijal i sigurnost', 'Samo popis prisutnih', 'Samo trajanje pauze'], 0, 'Planiranje osigurava ciljanu i sigurnu izvedbu.'],
  ['Praktično poučavanje', 'Tko mora provjeriti alat prije demonstracije?', ['Mentor i učenik prema odgovarajućim kriterijima', 'Samoučenik bez nadzora', 'Samo klijent'], 0, 'Odgovornost je organizirana i alat mora biti prikladan i kontroliran.'],
  ['Praćenje napretka', 'Kako se objektivno prati napredak?', ['Prema unaprijed zadanim kriterijima i bilješkama', 'Samo osobnim dojmom mentora', 'Samo brzinom rada'], 0, 'Kriteriji i evidencija omogućuju pouzdanu povratnu informaciju.'],
  ['Ocjenjivanje', 'Što se mora razlikovati pri ocjeni?', ['Greška u sigurnosti i greška u kvaliteti', 'Broj riječi i promjer kabela', 'Samo broj urađeni zadataka'], 0, 'Sigurnosna greška ima veći rizik i mora se odmah ispraviti.'],
  ['Dokumentacija', 'Zašto se vodi pedagoška dokumentacija?', ['Dokumentira napredak, zadatke i ocjene', 'Zamjenjuje radni prostor', 'Dovoljna je za isključivo plaćanje'], 0, 'Dokumentacija je dokaz praćenja i osnova daljnjih odluka.'],
  ['Zaštita učenika', 'Koji je prvi korak prije praktičnog zadatka?', ['Procjena rizika i upoznavanje sa zaštitom', 'Uklanjanje zaštitnih pregrada', 'Povećanje napona'], 0, 'Sigurnost se planira prije početka rada.'],
  ['Prvi stupanj', 'Što mentor čini u pripremi?', ['Najavljuje cilj, provjerava predznanje i priprema sredstava', 'Izvodi cijeli zadatak umjesto učenika', 'Ocjenjuje bez povratne informacije'], 0, 'Priprema postavlja sigurnu i jasnu osnovu.'],
  ['Drugi stupanj', 'Kako se pokazuje radnja u drugom stupnju?', ['U logičnim dijelovima uz objašnjavanje i fokus na sigurnost', 'Bez objašnjenja i samo brzinom', 'Korištenjem stvarno živog visokonaponskog rada'], 0, 'Pokazivanje mora biti povezano sa svrhom i sigurnošću.'],
  ['Treći stupanj', 'Što učenik radi u trećem stupnju?', ['Ponovljeno prepričava i izvodi uz mentorovu pomoć', 'Samo promatra sa strane', 'Samostalno ocjenjuje mentora'], 0, 'Aktivno ponavljanje omogućuje korekciju prije samostalnosti.'],
  ['Četvrti stupanj', 'Što je cilj osamostaljivanja?', ['Samostalan rad uz provjeru i dokumentirani napredak', 'Uklanjanje svih mjera zaštite', 'Prestati pratiti zadatak'], 0, 'Osamostaljivanje zahtijeva sigurnu i provjerenu primjenu.'],
  ['Povratna informacija', 'Kako se ispravlja pogreška?', ['Konkretno, mirno i uz demonstraciju ispravnog koraka', 'Sarkazmom i javnim omalovažavanjem', 'Bez objašnjenja'], 0, 'Povratna informacija mora biti prihvatljiva i primjenjiva.'],
  ['Didaktička priprema', 'Što kandidat mora imati pred komisiju?', ['Cilj, alat, materijal, sigurnost i plan četiri stupnja', 'Samostalnu teoriju bez demonstracije', 'Samo nastavni uređaj'], 0, 'Ispitna demonstracija mora pokazati didaktičku pripremu i praktičnost.'],
  ['Provjera znanja', 'Kako provjeriti usvojeno znanje?', ['Pitanjima o procesu, sigurnosti i praktičnom ponavljanju', 'Samo prisutnošću učenika', 'Bez zadatka'], 0, 'Provjera uključuje razumijevanje i sposobnost izvedbe.'],
];

export const examBank = [];

for (const [chapter, stem, options, correct, explanation] of economyConcepts) {
  examBank.push(question('gospodarstvo', chapter, 'osnovna', stem, options, correct, explanation));
}
for (const [chapter, stem, options, correct, explanation] of lawConcepts) {
  examBank.push(question('pravni-propisi', chapter, 'osnovna', stem, options, correct, explanation));
}
for (const [chapter, stem, options, correct, explanation] of pedagogyConcepts) {
  examBank.push(question('radna-pedagogija', chapter, 'osnovna', stem, options, correct, explanation));
}

const variants = [
  { suffix: 'Koji je ispravan izbor za ovaj koncept?', type: 'multiple', add: 'Navedeno može imati više uloga; odaberite sve ispravne uloge.' },
  { suffix: 'Točno ili netočno?', type: 'tf' },
  { suffix: 'Objasnite svojim riječima.', type: 'text' },
  { suffix: 'Situacijsko pitanje: primijenite koncept u elektroinstalaterskom poslu.', type: 'situation' },
];

function expandConcepts(concepts, area) {
  concepts.forEach(([chapter, prompt, options, correct, explanation], index) => {
    const correctText = options[correct];
    variants.forEach((variant, variantIndex) => {
      if (variant.type === 'multiple' && variantIndex === 0) {
        const plausibleWrong = area === 'gospodarstvo'
          ? ['Samo administrativno evidentiranje bez donošenja odluke', 'Samoproglašena cijena bez pokrivanja troškova']
          : area === 'pravni-propisi'
            ? ['Nepropisna radnja bez prava i obveza', 'Samo privatni dogovor koji zamjenjuje obvezni propis']
            : ['Demonstracija bez cilja i povratne provjere', 'Samostalni rad bez sigurnosti i mentorstva'];
        examBank.push(multiple(area, chapter, 'srednja',
          `${prompt} Koje tvrdnje potpuno odgovaraju definiciji?`,
          [correctText, ...plausibleWrong],
          [0],
          `Točno je: ${correctText}. Ostale tvrdnje ne sadržavaju potpuni točan opis pojma iz teme „${chapter}”.`
        ));
      } else if (variant.type === 'tf') {
        examBank.push(trueFalse(area, chapter, 'osnovna',
          `Je li sljedeća tvrdnja ispravna: „${correctText}”?`,
          true,
          `Točno. ${explanation}`
        ));
        const falseStatement = options.find((option, optionIndex) => optionIndex !== correct);
        examBank.push(trueFalse(area, chapter, 'teška',
          `Je li sljedeća tvrdnja ispravna: „${falseStatement}” u vezi ${chapter.toLocaleLowerCase('hr')}?`,
          false,
          `Netočno. ${explanation}`
        ));
      } else if (variant.type === 'text') {
        const keyword = correctText.replace(/[.,]/g, '').trim();
        examBank.push(text(area, chapter, 'srednja',
          `Ukratko objasnite: ${prompt.replace(/\?$/, '')}.`,
          [keyword, correctText, ...correctText.split(' ').slice(-4)],
          `${explanation} Odgovor mora sadržati osnovno značenje pojma i njegovu praktičnu primjenu.`
        ));
      } else {
        const situationPrompt = area === 'gospodarstvo'
          ? `Elektroinstalaterski obrt suočen je sa situacijom vezanom uz ${chapter.toLocaleLowerCase('hr')}.`
          : area === 'pravni-propisi'
            ? `U elektroinstalaterskom poslu javio se slučaj vezan uz ${chapter.toLocaleLowerCase('hr')}.`
            : `Mentor vodi učenika kroz praktični zadatak iz teme ${chapter.toLocaleLowerCase('hr')}.`;
        examBank.push(question(area, chapter, 'situacijska',
          `${situationPrompt} Što je u tom slučaju najprikladnije primijeniti?`,
          [correctText, options[(correct + 1) % options.length], options[(correct + 2) % options.length]],
          0,
          `${explanation} U situaciji treba primijeniti taj koncept, a ne zamijeniti ga drugim pravilom.`,
        ));
      }
    });
  });
}

expandConcepts(economyConcepts, 'gospodarstvo');
expandConcepts(lawConcepts, 'pravni-propisi');
expandConcepts(pedagogyConcepts, 'radna-pedagogija');

const electrotechnicalConcepts = [
  ['Propisi i norme', 'Koja oznaka upućuje proizvođača na primjenjive europske zahtjeve usklađenosti?', ['CE', 'IP', 'RCD'], 0, 'Oznaka CE proizvođačeva je izjava o usklađenosti s primjenjivim europskim zahtjevima.'],
  ['Propisi i norme', 'Koja organizacija djeluje na međunarodnoj razini kod električnih normi?', ['IEC', 'HZN', 'CENELEC'], 0, 'IEC je međunarodna organizacija za elektrotehničke norme.'],
  ['Propisi i norme', 'Čemu je namijenjena obitelj HRN HD 60364?', ['Niskonaponskim električnim instalacijama', 'Antenskim prijemnicima', 'Motornoj ulju'], 0, 'HRN HD 60364 obuhvaća niskonaponske električne instalacije.'],
  ['Propisi i norme', 'Koja shema najjasnije prikazuje pojedine vodiče i njihove priključke?', ['Višepolna shema', 'Jednopolna shema', 'Funkcionalna shema'], 0, 'Višepolna shema prikazuje vodiče i priključke zasebno.'],
  ['Propisi i norme', 'Što treba provjeriti uz oznaku proizvoda?', ['Namjenu, nazivne podatke i dokumentaciju', 'Samo boju kućišta', 'Sam broj utora'], 0, 'Namjena i nazivi određuju je li proizvod prikladan za zadani radni uvjet.'],
  ['Propisi i norme', 'Što znači električki simbol na shemi?', ['Funkciju elementa u smjeru radnje', 'Samo fizički oblik proizvoda', 'Napon svakog kroja'], 0, 'Simbol predstavlja funkciju, dok legenda i oznake povezuju element dokumentaciji.'],
  ['Mjerenja', 'Kako se voltmetar priključuje u teorijskoj shemi?', ['Paralelno trošilu', 'Serijski u glavni vod', 'Između faze i uzemljenja bez mjernog područja'], 0, 'Voltmeter ima velik unutarnji otpor i priključuje se paralelno.'],
  ['Mjerenja', 'Kako se ampermetar priključuje u mjerni krug?', ['Serijski u strujni krug', 'Paralelno izvoru', 'Samo u neutralni vod'], 0, 'Ampermetar ima mali unutarnji otpor i priključuje se serijski.'],
  ['Mjerenja', 'Koja se formula koristi za otpor jednosmjernog otporničkog trošila?', ['R = U/I', 'R = U·I', 'R = P·I'], 0, 'Otpor se izračunava dijeljenjem napona strujom.'],
  ['Mjerenja', 'Koja je jedinica električne energije?', ['kWh', 'kW', 'var'], 0, 'kWh je jedinica utrošene električne energije.'],
  ['Mjerenja', 'Kolika je jednofazna aktivna snaga trošila U=230 V, I=10 A i cos φ=1?', ['2300 W', '23 W', '2300 VA'], 0, 'P=U·I·cos φ=230·10·1=2300 W.'],
  ['Mjerenja', 'Za što se koristi vatmetar?', ['Za mjerenje aktivne snage', 'Za mjerenje presjeka kabela', 'Za mjerenje izolacije'], 0, 'Vatmetar mjeri aktivnu snagu u odgovarajućem krugu.'],
  ['Vodovi i pribor', 'Što određuje dopuštenu struju vodiča?', ['Presjek, materijal, polaganje i temperature', 'Samo boja izolacije', 'Samo duljina prostorije'], 0, 'Dopuštena struja ovisi o više fizičkih i toplinskih uvjeta.'],
  ['Vodovi i pribor', 'Kojim odnosom provjeravamo zaštitu i vodič u osnovnom proračunu?', ['Ib ≤ In ≤ Iz', 'Iz ≤ In ≤ Ib', 'In ≤ Ib ≤ Iz'], 0, 'Projektna struja mora biti unutar nazivne struje zaštite i dopuštene struje voda.'],
  ['Vodovi i pribor', 'Kako korekcijski faktor utječe na tabličnu dopuštenu struju?', ['Smanjuje ili povećava tabličnu struju prema uvjetima', 'Uvijek ju mijenja u dvostruki iznos', 'Ne mijenja tablicu'], 0, 'Korigira se primjenjivim faktorima grupiranja, temperature i polaganja.'],
  ['Vodovi i pribor', 'Što opisuje pad napona na vodu?', ['Razliku napona između početka i kraja voda', 'Samo gubitak faze', 'Samo otpor zaštitnog uređaja'], 0, 'Pad napona rezultat je struje i impedancije vodiča.'],
  ['Vodovi i pribor', 'Koji dio kabela štiti žile i organizira strukturu kabla?', ['Plašt', 'Osigurač', 'Mjerilo'], 0, 'Plašt je vanjska zaštitna obloga, dok izolacija odvaja vodiče.'],
  ['Vodovi i pribor', 'Koja spojnica se mora birati prema materijalu i presjeku vodiča?', ['Prikladna odobrena spojnica ili stezaljka', 'Bilo koja metalna spojnica', 'Samo zatezna traka'], 0, 'Spoj mora biti prikladan za vodič, materijal, struju i uvjete mjesta.'],
  ['Motori i uređaji', 'Što stvara trofazni asinkroni motor u svom statoru?', ['Okretno magnetsko polje', 'Postojeće stalno napajanje', 'Ravnomjerni ispravljački napon'], 0, 'Trofazni sustav stvara okretno magnetsko polje u statoru.'],
  ['Motori i uređaji', 'Što je klizanje asinkronog motora?', ['Razlika sinkrone i rotorske brzine u odnosu na sinkronu', 'Broj polova motora', 'Temperatura statora'], 0, 'Klizanje opisuje zaostajanje rotora za magnetskim poljem.'],
  ['Motori i uređaji', 'Koja je sinkrona brzina četveropolnog motora na 50 Hz?', ['1500 min⁻¹', '3000 min⁻¹', '750 min⁻¹'], 0, 'ns=60f/p, a za p=2 i f=50 Hz dobiva se 1500 min⁻¹.'],
  ['Motori i uređaji', 'Koji element transformatora prenosi energiju magnetnim tokom?', ['Jezgra i namoti', 'Mrežni filter', 'RCCB'], 0, 'Primarni i sekundarni namot povezani su magnetskim tokom jezgre.'],
  ['Motori i uređaji', 'U idealnom transformatoru omjer napona jednak je čemu?', ['Omjeru broja zavoja', 'Omjeru frekvencija', 'Omjeru presjeka kabela'], 0, 'U1/U2=N1/N2 u idealnom modelu.'],
  ['Motori i uređaji', 'Koji rashladni element uklanja toplinu iz rashladnog prostora?', ['Isparivač', 'Kondenzator', 'Ekspanzijski ventil'], 0, 'Isparivač prima toplinu iz prostora, a kondenzator je predaje okolini.'],
  ['Vrste instalacija', 'Što je karakteristika TN sustava?', ['Vodovi dostupnih dijelova povezani su sa uzemljenom točkom izvora', 'Izvor i potrošač nisu spojeni', 'Svi krugovi su jednofazni'], 0, 'TN sustav koristi zaštitne vodiče za povezivanje dostupnih vodljivih dijelova.'],
  ['Vrste instalacija', 'Što je karakteristika TT sustava?', ['Uzemljenje dostupnih dijelova neovisno je o uzemljenju izvora', 'Nema neutralnog vodiča', 'Izvor ima izolaciju od zemlje'], 0, 'TT sustav ima neovisna uzemljenja izvora i dostupnih vodljivih dijelova.'],
  ['Vrste instalacija', 'Što je karakteristika IT sustava?', ['Izvor je izoliran od zemlje ili spojen preko velike impedancije', 'PE mora biti izostavljen', 'Izvor je direktno uzemljen'], 0, 'IT sustav održava izvor izvan direktnog uzemljenja kroz izolaciju ili veliku impedanciju.'],
  ['Vrste instalacija', 'Koja je uloga razdjelnika?', ['Sklapanje, zaštita i distribucija izlaznih krugova', 'Samo mjerenje potrošnje', 'Samo mekanička zaštita kabela'], 0, 'Razdjelnik organizira zaštitu i podjelu na izdvojene krugove.'],
  ['Vrste instalacija', 'Zašto se instalacija dijeli na krugove?', ['Da se ograniče posljedice kvara i olakša održavanje', 'Da se poveća struja', 'Da se izbjegne neutralni vodič'], 0, 'Podjela na krugove olakšava selektivnost i održavanje.'],
  ['Vrste instalacija', 'Što je posebno u prostorima s kadom i tušem?', ['Prostorne zone i posebna ograničenja opreme i zaštite', 'Nema potrebe za uzemljenjem', 'Svaki vod mora biti jednofazan'], 0, 'U tim prostorima primjenjuju se posebne zone i minimalni zahtjevi zaštite.'],
  ['Rasvjeta', 'U kojoj se jedinici izražava osvijetljenost?', ['lux (lx)', 'lumen (lm)', 'candela (cd)'], 0, 'Osvijetljenost se izražava u luksima.'],
  ['Rasvjeta', 'Što mjeri svjetlosni tok?', ['Ukupnu svjetlosnu energiju koju izvor emitira', 'Temperaturu boje', 'Potrošnju energije'], 0, 'Svjetlosni tok mjeri se u lumenima.'],
  ['Rasvjeta', 'Što opisuje temperatura boje?', ['Izgled boje bijelog svjetla u kelvinima', 'Jačinu svjetlosnog toka', 'Snagu svjetiljke'], 0, 'Temperatura boje izražava se u K.'],
  ['Rasvjeta', 'Kako se izračunava svjetlosna učinkovitost izvora?', ['Φ/P', 'P/Φ', 'E·A'], 0, 'Svjetlosna učinkovitost je svjetlosni tok podijeljen aktivnom snagom.'],
  ['Rasvjeta', 'Što je bliještanje?', ['Neugodna ili ometajuća svjetlosna situacija', 'Nedostatak vodiča', 'Povećan broj svjetiljki'], 0, 'Bliještanje je vizualna smetnja uzrokovana neprikladnim rasporedom ili sjajem.'],
  ['Rasvjeta', 'Što IP oznaka opisuje na svjetiljci?', ['Zaštitu kućišta od čvrstih tijela i vode', 'Učinkovitost boje', 'Temperaturu boje'], 0, 'IP definira stupanj zaštite kućišta.'],
  ['Rezervno napajanje', 'Koja je uloga ispravljača?', ['Pretvorba izmjenične struje u istosmjernu', 'Pretvorba istosmjerne u izmjeničnu', 'Upravlja grijanjem'], 0, 'Ispravljač pretvara AC u DC.'],
  ['Rezervno napajanje', 'Koja je uloga invertera?', ['Pretvorba istosmjerne energije u izmjeničnu', 'Mjerenje kabela', 'Smanjenje frekvencije'], 0, 'Inverter pretvara DC u AC napajanje.'],
  ['Rezervno napajanje', 'Koja je osnovna funkcija UPS-a?', ['Održati napajanje trošila pri mrežnom prekidu', 'Zamijeniti glavni osigurač', 'Regulirati rasvjetu'], 0, 'UPS održava napajanje baterijskim ili drugim rezervnim izvorom.'],
  ['Rezervno napajanje', 'Kako se izračunava idealno trajanje baterije?', ['E/P', 'P/E', 'U·I·R'], 0, 'Trajanje iznosi raspoloživa energija podijeljena snagom trošila.'],
  ['Rezervno napajanje', 'Što je line-interactive UPS?', ['UPS koji može regulirati dio mrežnih odstupanja prije baterijskog rada', 'UPS bez baterije', 'Samo agregat'], 0, 'Line-interactive tip može regulirati određena mrežna odstupanja.'],
  ['Rezervno napajanje', 'Što je osnovni rizik pogrešnog paralelnog rada agregata i mreže?', ['Povratno napajanje i šteta opreme', 'Smanjenje svjetlosnog toka', 'Povećanje odvojene mase'], 0, 'Izvor mora biti fizički i automatski odvojen odgovarajućim preklopnikom.'],
  ['Zaštita od munje', 'Koju ulogu imaju hvataljke?', ['Prihvataju udar munje i vode ga prema odvodima', 'Mjere temperaturu groma', 'Smanjuju napon kabela'], 0, 'Hvataljke dio su vanjskog sustava zaštite od munje.'],
  ['Zaštita od munje', 'Koju ulogu ima SPD?', ['Ograničava prijelazne prenapone', 'Zamjenjuje uzemljivač', 'Povećava potrošnju'], 0, 'SPD ograničava prenapon i mora biti koordiniran s drugim zaštitama.'],
  ['Zaštita od munje', 'Zašto je potrebno izjednačenje potencijala?', ['Da se smanje opasne razlike potencijala', 'Da se povećaju struje napajanja', 'Da se izbjegne osiguranje'], 0, 'Izjednačenje povezuje vodljive dijelove radi kontrolirane razlike potencijala.'],
  ['Zaštita od munje', 'Što se ispituje na uzemljivaču?', ['Kontinuitet i prikladna mjerenja otpora uzemljenja', 'Samo boja vodiča', 'Samo visina stupa'], 0, 'Mjerenje i pregled moraju potvrditi projektirani sustav i kontinuitet.'],
  ['Zaštita od munje', 'Što označuje LPL razina zaštite?', ['Projektni intenzitet i parametre zaštite od munje', 'Broj utičnica', 'Kategoriju kabela'], 0, 'LPL I–IV povezuje se s razinom zaštite i projektnim parametrima.'],
  ['Zaštita od munje', 'Koje su glavne cjeline vanjskog sustava zaštite od munje?', ['Hvataljke, odvodi i uzemljivači', 'Osigurači i brojilo', 'UPS i transformator'], 0, 'Vanjski sustav sastoji se od hvataljki, odvoda i uzemljivača.'],
  ['Proračuni', 'Koja formula daje jednofaznu struju iz aktivne snage?', ['I=P/(U·cos φ)', 'I=P·U·cos φ', 'I=P/(U²)'], 0, 'Za jednofazni sinusni krug I=P/(U·cos φ).'],
  ['Proračuni', 'Koja formula daje struju u simetričnom trofaznom sustavu?', ['I=P/(√3·U·cos φ)', 'I=P/(U·cos φ)', 'I=√3·P·U'], 0, 'U trofaznom sustavu koristi se linijski napon i √3.'],
  ['Proračuni', 'Čemu služi kompenzacija jalove snage?', ['Smanjuje jalovu snagu koju mreža prenosi', 'Povećava otpor vodiča', 'Zamjenjuje zaštitni uređaj'], 0, 'Kondenzator osigurava potrebnu jalovu snagu bliže trošilu.'],
  ['Proračuni', 'Koja je osnovna formula za procjenu broja svjetiljki?', ['N=E·A/(Φ·UF·MF)', 'N=Φ·A/(E)', 'N=P·A'], 0, 'Metoda svjetlosnog toka kombinira površinu, osvijetljenost i faktore.'],
  ['Proračuni', 'Što se mora razlikovati pri kapacitetu kondenzatora?', ['Jalova snaga u kvar i kapacitet u faradima', 'Napon i otpor', 'Aktivna snaga i nazivni presjek'], 0, 'Kvar je jalova snaga, a F je kapacitet.'],
  ['Proračuni', 'Koja se vrijednost mora u proračunu održati u zadanom spoju?', ['Linijski ili fazni napon prema vrsti spoja', 'Samo temperatura', 'Sam nazivni vektor'], 0, 'Proračun mora znati napon svake grane i vrstu trokut/zvijezda spoja.'],
  ['Antenski sustavi', 'Koja je uobičajena impedancija TV koaksijalnog sustava?', ['75 Ω', '50 Ω', '230 Ω'], 0, 'TV sustavi obično koriste 75 Ω vodove i opremu.'],
  ['Antenski sustavi', 'Koja je uloga razdjelnika signala?', ['Dijeljenje signala na više izlaza', 'Pojačavanje napona mreže', 'Zaštita od munje'], 0, 'Razdjelnik raspodjeljuje signal, uz odgovarajući gubitak.'],
  ['Antenski sustavi', 'Koju ulogu ima odcjepnik?', ['Izdvaja dio signala s glavnog voda', 'Pretvara AC u DC', 'Pojačava satelitski prijem'], 0, 'Odcjepnik omogućuje priključak uz selektivni gubitak signala.'],
  ['Antenski sustavi', 'Koja je uloga LNB-a?', ['Pojačava i pretvara satelitski signal', 'Mjera razinu napona mreže', 'Izrađuje zemljopisnu kartu'], 0, 'LNB pretvara satelitski signal u frekvencijski opseg prikladan prijamniku.'],
  ['Antenski sustavi', 'Što izražava dB u bilanci signala?', ['Odnos razina ili dobitek/gubitak', 'Apsolutnu temperaturu', 'Kapacitet kabela'], 0, 'dB je logaritamski odnos razina, gubitaka i dobitaka.'],
  ['Antenski sustavi', 'Koji kabelski slojevi u koaksijalnom vodu čine oblogu i zaslon?', ['Dielektrik, vodljivi zaslon i plašt', 'Samo izolacija', 'Samo bakrena žica'], 0, 'Koaksijalni kabel ima središnji vodič, dielektrik, zaslon i plašt.'],
  ['Slaba struja', 'Koji sustav koristi detektor dima i ručni javljač?', ['Vatrodojavni sustav', 'Antenski sustav', 'UPS sustav'], 0, 'Vatrodojava kombinira detekciju i ručne javljače.'],
  ['Slaba struja', 'Koji sustav koristi detektore pokreta i centrale za dojavu?', ['Protuprovalni sustav', 'Trofazni sustav', 'Rasvjetni sustav'], 0, 'Protuprovala nadzire ulaze i prostor putem detektora i centrale.'],
  ['Slaba struja', 'Koja je uloga portafona?', ['Poziv, komunikacija i upravljanje električnom bravom', 'Samo rasvjeta', 'Samo regulacija motora'], 0, 'Portafon povezuje vanjsku jedinicu, unutarnju jedinicu i bravu.'],
  ['Slaba struja', 'Što je klasa strukturiranog kabliranja?', ['Svojstvo cijelog prijenosnog kanala', 'Boja kabela', 'Snaga uređaja'], 0, 'Klasa se odnosi na kanal, dok se kategorija odnosi na komponente.'],
  ['Slaba struja', 'Koji element videonadzora snima i pohranjuje signal?', ['Snimač, odnosno uređaj za snimanje', 'Osigurač', 'Razdjelnik signala'], 0, 'Snimanje i pohrana obavljaju se u snimaču ili mrežnom sustavu.'],
  ['Slaba struja', 'Što razlikuje telefoniju od pojačanog antenskog signala?', ['Namjenu dvaju smjerova ili prijenos govorne/podatkovne usluge', 'Samo boju žice', 'Samo frekvenciju'], 0, 'Telefonske i podatkovne mreže imaju definiran prijenos korisničke komunikacije.'],
  ['Pametne kuće', 'Koju ulogu ima KNX senzor?', ['Primanje ili mjerenje informacije i slanje telegrama', 'Aktiviranje napajanja trošila', 'Povećavanje mrežne struje'], 0, 'Senzor javlja stanje ili naredbu drugim KNX uređajima.'],
  ['Pametne kuće', 'Koju ulogu ima KNX aktuator?', ['Upravlja izlaznim trošilom prema telegramu', 'Mjeri temperaturu', 'Napaja cijelu sabirnicu'], 0, 'Aktuator prima telegram i upravlja izlazom.'],
  ['Pametne kuće', 'Čemu služi ETS?', ['Projektiranju i parametriranju KNX sustava', 'Fiskalizaciji računa', 'Mjerenju otpora uzemljenja'], 0, 'ETS je softver za konfiguraciju KNX instalacije.'],
  ['Pametne kuće', 'Što je fizička adresa?', ['Jedinstvena adresa uređaja u sustavu', 'Adresa raspodjele kuće', 'Broj svjetiljki'], 0, 'Fizička adresa identificira uređaj u KNX topologiji.'],
  ['Pametne kuće', 'Što je grupna adresa?', ['Veza funkcije i komunikacijskih objekata uređaja', 'Samo naziv sobe', 'Samo broj faze'], 0, 'Grupna adresa povezuje tipkalo, senzor i aktuator u zajedničku funkciju.'],
  ['Pametne kuće', 'Što prenosi KNX komunikacijski telegram?', ['Podatak ili upravljačku naredbu', 'Fazni napon', 'Masa kuće'], 0, 'Telegram prenosi podatke i naredbe, ne izravno energiju trošilu.'],
  ['Zaštita na radu', 'Što je osnovna zaštita?', ['Zaštita od izravnog dodira aktivnih dijelova', 'Zaštita od prekomjerne cijene', 'Zaštita od požara kablom'], 0, 'Osnovna zaštita sprječava dodir aktivnih dijelova u normalnom radu.'],
  ['Zaštita na radu', 'Što je zaštita pri kvaru?', ['Zaštita dostupnih vodljivih dijelova koji postanu opasni', 'Samo izolacija kabela', 'Samo radna identifikacija'], 0, 'Zaštita pri kvaru ograničava opasnost kad se pojavi kvar izolacije.'],
  ['Zaštita na radu', 'Koja je uloga PE vodiča?', ['Zaštitno povezivanje vodljivih dijelova', 'Povezivanje trošila na neutralu', 'Prijenos televizijskog signala'], 0, 'PE vodič vodi struju kvara prema zaštitnom sustavu.'],
  ['Zaštita na radu', 'Koju ulogu ima RCD/ZUDS?', ['Otkriva razliku struja i isključuje krug', 'Povećava nazivni napon', 'Mjeri temperaturu zraka'], 0, 'RCD reakcijom na diferencijalnu struju smanjuje opasnost od strujnog udara.'],
  ['Zaštita na radu', 'Što je SELV?', ['Zaštitno vrlo nisko naponsko izdvojeno napajanje', 'Visokonaponski sustav', 'Vrsta PE vodiča'], 0, 'SELV je nisko naponski sustav izdvojen od drugih napona i zemlje.'],
  ['Zaštita na radu', 'Što kandidatu treba učiniti prije pristupa nesreći?', ['Osigurati da više nema opasnog izvora i pozvati pomoć', 'Dotići unesrećenu osobu odmah', 'Povećati napajanje'], 0, 'Najprije se osigurava mjesto i izvor struje, pa tek se pruža pomoć.'],
  ['Sklopni aparati', 'Što je RCCB/RCD?', ['Diferencijalna zaštita bez nadstrujne zaštite', 'Osigurač protiv prekomjerne struje', 'Sklopnik motora'], 0, 'RCCB otkriva diferencijalnu struju, ali nema vlastitu nadstrujnu funkciju.'],
  ['Sklopni aparati', 'Što je RCBO?', ['Uređaj koji kombinira nadstrujnu i diferencijalnu zaštitu', 'Samo razdjelni terminal', 'Transformator'], 0, 'RCBO kombinira zaštitu od preopterećenja i diferencijalnu struju.'],
  ['Sklopni aparati', 'Što razlikuje relej od sklopnika?', ['Relej upravlja kontaktima slabim upravljačkim signalom, sklopnik upravlja energetskim krugom', 'Sklopnik nema kontakte', 'Relej je samo osigurač'], 0, 'Relej i sklopnik imaju različite namjene i kategorije uporabe.'],
  ['Sklopni aparati', 'Što označuje NO kontakt?', ['Normalno otvoren kontakt u mirovanju', 'Naponski otvor', 'Neutralni vodič'], 0, 'NO je normalno otvoren kontakt koji se zatvara kada je pobuđen.'],
  ['Sklopni aparati', 'Što označuje NC kontakt?', ['Normalno zatvoren kontakt u mirovanju', 'Novi kontakt', 'Naponska žica'], 0, 'NC kontakt se otvara kada se izvrši upravljačko djelovanje.'],
  ['Sklopni aparati', 'Što čuva prekidna moć zaštitnog aparata?', ['Predviđenu struju koju može sigurno prekinuti', 'Trajanje rada motora', 'Broj svjetiljki'], 0, 'Prekidna moć mora odgovarati strujama kratkog spoja u mjestu ugradnje.'],
  ['Mreže i postrojenja', 'Zašto se elektricitet prenosi većim naponom?', ['Da se pri istoj snazi smanji struja i gubici I²R', 'Da se poveća masa vodiča', 'Da se preskoče transformatorske stanice'], 0, 'Viši napon smanjuje struju za istu snagu i time I²R gubitke.'],
  ['Mreže i postrojenja', 'Koja je uloga transformatora u distribuciji?', ['Promjena naponske razine', 'Mjerenje broja kWh', 'Pojačavanje signala'], 0, 'Transformator povezuje sustave različitih naponskih razina.'],
  ['Mreže i postrojenja', 'Što je radijalna mreža?', ['Mreža koja napaja potrošače jednostavnim putem izvora', 'Mreža bez vodiča', 'Prsten koja ima dva izvora'], 0, 'Radijalna mreža ima jednostavan put napajanja od izvora do trošila.'],
  ['Mreže i postrojenja', 'Koja je prednost prstenaste mreže?', ['Može imati alternativni put napajanja pri odgovarajućem pogonu', 'Uklanja sve zaštite', 'Nema strujnih gubitaka'], 0, 'Prsten može omogućiti alternativni put, ali ne jamči neprekidnost bez odgovarajućih sklopova i zaštite.'],
  ['Mreže i postrojenja', 'Što je kabelska spojnica?', ['Element za nastavak ili povezivanje kabelskih vodova', 'Element za mjerenje temperature', 'Vrsta antenskog razdjelnika'], 0, 'Spojnica nastavlja vod i mora imati odgovarajuću zaštitu i izolaciju.'],
  ['Mreže i postrojenja', 'Koja je uloga kabelskog završetka?', ['Osigurati prikladan prijelaz na opremu i završnu izolaciju', 'Smanjiti napon kućišta', 'Pojačati rad motor'], 0, 'Završetak organizira izlaz iz kabela prema uređaju ili sabirnici.'],
];

for (const [chapter, stem, options, correct, explanation] of electrotechnicalConcepts) {
  examBank.push(question('elektrotehnika', chapter, 'osnovna', stem, options, correct, explanation));
}

export const practicalThemes = [
  { title: 'Spajanje obične utičnice', goal: 'Učiti identifikaciju vodiča i sigurnu izvedbu funkcionalne utičnice.', tools: 'Odgovarajući alat, mjerni instrument, ispitni pribor i zaštitna oprema.', priorKnowledge: 'Osnove faze, nulvodiča, PE-a i montaže.', safety: 'Isključenje, provjera odsustva napona i zaštićen radni prostor.', errors: ['Zamjena PEN/PE', 'Olabavljena stezaljka', 'Premali zaustavni rad kabla'], correction: 'Usporedi shemu i označavanje, provjeri završetak i učvršćenje prije ponovne napajanja.' },
  { title: 'Spajanje jednopolnog prekidača', goal: 'Poučiti fazni vod i ispravan kontakt prekidača.', tools: 'Prekidač, kutija, vodič, odvijač i odgovarajući mjerni instrument.', priorKnowledge: 'Jednopolni krug i položaj upravljačkog elementa.', safety: 'Strojno i električno isključeno, provjera i kontrolirani rad.', errors: ['Prekida se neutralni vod', 'Neispravan spoj faze', 'Prekid izole'], correction: 'Vrati shemu, provjeri boje i funkciju, ispravi spoj i ponovi funkcionalnu provjeru.' },
  { title: 'Spajanje izmjeničnog prekidača', goal: 'Objasniti putovanje faznog voda kroz dva upravljačka mjesta.', tools: 'Dva izmjenična prekidača, trožilni izmjenični vod i kutije.', priorKnowledge: 'Kontaktne sklopke i značenje zajedničkog priključka.', safety: 'Isključivanje napajanja i provjera bez napona.', errors: ['Zamjena putovanja i zajedničkog kontakta', 'Pogrešno označavanje', 'Neispravno spajanje'], correction: 'Koristi shemu, označi vodiče i provjeri oba položaja prije završne demonstracije.' },
  { title: 'Spajanje rasvjetnog tijela', goal: 'Poučiti spoj električkog vodljiva i svjetlosnog trošila.', tools: 'Svjetiljka, spojnice, vodiči, držači i mjerni instrument.', priorKnowledge: 'Fazni i neutralni vod, zaštita i rasvjetni krug.', safety: 'Napon isključen, svjetiljka ispravna i težina mehanički osigurana.', errors: ['Preopterećena spojnica', 'Izostavljen PE ako je potrebno', 'Neprikladno napajanje'], correction: 'Usporedi nazivnu pločicu i shemu, rastavi i ponovo pravilno spoji.' },
  { title: 'Montaža razvodne kutije', goal: 'Organizirati vodiče i zaštićene spojeve u kutiji.', tools: 'Razvodna kutija, spojnice, uvodnice i vodiči.', priorKnowledge: 'Vrsta vodiča, mjesto spajanja i zaštitni vodič.', safety: 'Nema napajanja tijekom montaže i kućište je čisto.', errors: ['Zamjena vodiča', 'Slabo uvlačenje', 'Spajanje bez proboja'], correction: 'Označi vodiče, provjeri dopuštene spojeve i redoslijed montaže.' },
  { title: 'Spajanje automatskog osigurača', goal: 'Učiti ugradnju zaštite u razdjelnik uz organizirano označavanje.', tools: 'Osigurač, razdjelnik, vodiči i dijagnostički instrument.', priorKnowledge: 'Faza, neutralni vod i parametri zaštite.', safety: 'Rad u razdjelniku samo u kontroliranim uvjetima i dopuštenim postupcima.', errors: ['Neodgovarajući karakteristika', 'Neadekvatan presjek', 'Labava priključnica'], correction: 'Provjeri dokumentaciju i shemu, ispravi stezanje i ponovo provjeri funkciju.' },
  { title: 'Ugradnja instalacijskih cijevi', goal: 'Demonstrirati zaštitu i pravilno vođenje kabela u cijevi.', tools: 'Cijevi, uvodnice, nosači i alati za polaganje.', priorKnowledge: 'Trasa, radijus savijanja i dopuštenost cijevi.', safety: 'Rizik od reznog alata i stabilnost nosača.', errors: ['Previše savijanje', 'Neravan spoj', 'Nepropusna obloga'], correction: 'Izmjeri poprečni presjek i radijus, zamijeni dio trake ili spoja.' },
  { title: 'Izrada kabelske trase', goal: 'Postaviti održivu i označenu trasu vodiča.', tools: 'Kabelski kanal, nosači, razmaknice i odgovarajući alat.', priorKnowledge: 'Vrste trasa i razdvajanje vodova.', safety: 'Radna platforma i mehanička zaštita trupa', errors: ['Prevelika popunjenost', 'Nedovoljno odstojanje', 'Loše označavanje'], correction: 'Provjeri kodiranje i popunjenost, dodaj nosače i popuni oznake.' },
  { title: 'Ispitivanje električne instalacije', goal: 'Organizirati postupak provjere po zahtjevima i instrumentu.', tools: 'Ispitivatelj instalacije, mjerni pribor i protokoli.', priorKnowledge: 'Kontinuitet, izolacija i zaštita pri kvaru.', safety: 'Bez napajanja prema neovlaštenoj mjernoj mjeri i kontrolirano ispitivanje.', errors: ['Pogrešna metoda', 'Netočna skica', 'Nečitak zapis'], correction: 'Ponovi postavku instrumenta i provjeri rezultat prema važećoj dokumentaciji.' },
  { title: 'Osnove zaštite od električnog udara', goal: 'Učiti prepoznavanje rizika i mjere osnovne i dodatne zaštite.', tools: 'Zaštitna oprema, shema i edukativni modeli.', priorKnowledge: 'PE, izjednačenje i RCD.', safety: 'Demonstracija na niskonaponskom modelu bez stvarnog napajanja.', errors: ['Isključivo oslanjanje na RCD', 'Zaboravljanje PE-a', 'Opasna simulacija'], correction: 'Zaustavi demonstraciju, razjasni slojeve zaštite i ponovi na simuliranom modelu.' },
  { title: 'Spajanje dvopolnog prekidača', goal: 'Razlikovati dvopolno isključenje i izolaciju kabela.', tools: 'Dvopolni prekidač, kutija i odgovarajući vodiči.', priorKnowledge: 'Faza i neutralni vod u odgovarajućem uređaju.', safety: 'Pročisti napon i provjeri dostupne vodljive dijelove.', errors: ['Zamjena polova', 'Neodgovarajuća fazna izolacija', 'Neispravno kućište'], correction: 'Vrati shemu i provjeri svaki pol prije ponovne demonstracije.' },
  { title: 'Izrada jednostavne kontaktne sheme', goal: 'Prevesti logički uvjet u kontaktni prikaz i praktično spajanje.', tools: 'Sklopke, kontakte i plohu za demonstraciju.', priorKnowledge: 'Normalno otvoreni i zatvoreni kontakt.', safety: 'Niski napon u demonstracijskoj opremi.', errors: ['Pogrešan redoslijed', 'Nerazumljiva oznaka', 'Neprovjeren kontakt'], correction: 'Označi kontakte i provedite tabelu istina prije ponovnog spajanja.' },
];
