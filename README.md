# Ajla Karajko

Dvojezični prijedlog web-stranice u HTML-u, CSS-u i JavaScriptu. Sadrži po sedam stranica na engleskom i bosanskom jeziku.

## GitHub i Vercel

1. Raspakuj ZIP. U korijen GitHub repozitorija prenesi mape `public` i `src` zajedno s datotekama `vercel.json` i `README.md`. Provjeri da je `vercel.json` odmah vidljiv kada otvoriš repozitorij.
2. Na Vercelu otvori **Add New → Project**, odaberi repozitorij i klikni **Import**.
3. Ostavi **Root Directory** na korijenu repozitorija. Ako Vercel traži **Framework Preset**, izaberi **Other**. Polja **Build Command** i **Install Command** ostavi prazna. Datoteka `vercel.json` određuje da se objavljuje mapa `public`.
4. Klikni **Deploy**. Otvori dobijeni produkcijski link u privatnom prozoru preglednika da vidiš može li mu klijentica pristupiti bez prijave. Za direktan prikaz na bosanskom dodaj `/bs.html` na kraj adrese.

## Lokalni pregled i izmjene

Za brzi pregled otvori `public/index.html` ili `public/bs.html`. Za testiranje preko lokalnog servera pokreni sljedeću komandu iz korijena projekta i otvori [lokalni pregled](http://localhost:8000).

```sh
python3 -m http.server 8000 --directory public
```

Stilovi su u `public/site.css`, a interakcije u `public/site.js`. Fotografije i logotipi su u `public/media`. Sajt koristi Helvetica Neue ili Helveticu ako je dostupna, uz lokalnu zamjenu Inter Tight i priloženu licencu.

Za zajedničke izmjene na više stranica uredi `src/content.mjs` i predloške u `src/build.mjs`. Pokreni sljedeću komandu uz instaliran Node.js i prenesi izmijenjene datoteke iz obje mape na GitHub.

```sh
node src/build.mjs
```

Komanda ponovo generiše 14 HTML datoteka u mapi `public` i zamjenjuje direktne izmjene u njima. Već generisane stranice su spremne za objavu bez tog koraka.

## Prije slanja

Kontakt otvara nacrt poruke na Ajlin e-mail ili WhatsApp. Video se učitava s YouTubea. Pojedini vodiči, intervjui i izvori otvaraju se na izvornim stranicama. Prije službenog lansiranja potvrdi s Ajlom tekst, rezultate projekata i korištenje fotografija i logotipa.
