# Tělo a pohyb

Fakt dne. Jeden ověřený výrok o těle a pohybu, stejný pro všechny v daný kalendářní den v Česku.

Start archivu je 30. 11. 2026. Den `D` od startu ukazuje `order[D]` v `data/facts.js`, dokud banka stačí. Nové výroky patří na konec, minulé dny se neposouvají.

30. 11. 2026 je natvrdo `rust-posilovani` a 1. 12. 2026 natvrdo `chrupavka`. Oba jsou o posilování, protože už byly zveřejněné. Od 2. 12. 2026 nesmí dva sousední dny sdílet pole `topic`. Stejná kontrola je ve `scripts/rewrite_facts.py`. Poslední den kola nesmí mít téma Posilování, protože po něm znovu přijde 30. listopad.

## Obrázky

Obrázek je volitelný. Karta ho ukáže na líci, nad výrokem, jen když soubor existuje:

- `images/<id>.webp`, nebo
- `images/<id>.jpg`

`<id>` je přesně položka z pole `order` v `data/facts.js`, například `images/rust-posilovani.webp`. Když soubor chybí, karta je jen text a má tak zůstat čitelná. Nic se nenačítá z cizích serverů.

Stránka je čisté HTML, CSS a JS pro GitHub Pages z kořene větve `main`.
