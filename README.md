# Tělo a pohyb

Fakt dne. Jeden ověřený výrok o těle a pohybu, stejný pro všechny v daný kalendářní den v Česku.

Start archivu je 30. 11. 2026. Pořadí v `data/facts.js` (`order`) je jen prodlužovací: den `D` od startu ukazuje `order[D]`, dokud banka stačí. Nové výroky patří na konec, minulé dny se neposouvají.

## Obrázky

Obrázek je volitelný. Karta ho ukáže na líci, nad výrokem, jen když soubor existuje:

- `images/<id>.webp`, nebo
- `images/<id>.jpg`

`<id>` je přesně položka z pole `order` v `data/facts.js`, například `images/rust-posilovani.webp`. Když soubor chybí, karta je jen text a má tak zůstat čitelná. Nic se nenačítá z cizích serverů.

Stránka je čisté HTML, CSS a JS pro GitHub Pages z kořene větve `main`.
