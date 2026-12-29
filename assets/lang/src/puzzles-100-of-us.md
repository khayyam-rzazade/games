# Logicers: the puzzles of 100 of Us, in English (every puzzle of the stock, keyed on the puzzle; written by claude/logicers-data/scripts/puzzles_doc.py from data/100-of-us.js)

100 of Us has 375 puzzles and started on 3 Oct 2026. Day d plays puzzle (d − 1) mod 375 + 1, so after day 375 the stock comes round again; a line here is one field of one puzzle, and the build lays the language's words over the English puzzle on every day that plays it. Everything not listed (numbers, answers, sources, pictures, the door's order) stays as it is. A puzzle no language has yet shows in English on its day, with one quiet line under the game's name.

## How to read and translate this doc

- A string is one line: `` - `key` — the words ``. The key never changes; only the words after the dash. One string per line, never two lines. Lines starting with ↳ are notes for you, never shown.
- The key names the puzzle by its id, not by a day: `p.100-of-us.<id>.<field>`. A puzzle comes back every 375 days, and your line comes back with it, for ever. Never write a day number in a key.
- Write your file as `assets/lang/src/puzzles-100-of-us-<code>.md` (it, tr, es, pt, fr), with the same headings and keys, only your words after the dash. Write only the puzzles marked **to do** for your language; the ones marked **done** are already translated (their lines are in your file, from the earlier batch): do not redo them and do not change them.
- The voice and the level are the site's: "tu" in Italian, "sen" in Turkish, "tú" in Spanish, "você" in Portuguese, "tu" in French; a 12-year-old can read every line; nothing negative; written for the language rather than translated word for word. A fact — a year, a figure, a rate, a price, a name — is never changed, only said in the language. Numbers are written the language's way (decimal comma, the thousands sign) with the same value.
- Keep `<b>`, `<a href>` and `&nbsp;` where the English has them; keep a `{placeholder}` exactly as written.
- Your doubts go at the end of your file, in a last section `## U. Doubts for Khayyam`: one bullet per line you were unsure about — the key without backticks, the line as you wrote it, a second option, a few words on why. The build reads nothing in that section.

## The rules of 100 of Us for the translator

One question a day about the world's people, from the World Bank's open data. **What is a fact:** the number in the question (100, 3 dollars, a year) and the answer stay exactly; translate the words around them. **What carries the clue:** nothing hidden here: the question is the puzzle. **What is a name:** "World Bank" and the link stay. `q` is the question (keep "Of 100 people in the world, how many…" as the language's natural question), `sentence` the one line under the answer, `stamp` the short words on the album's stamp (2–5 words, lower case, no full stop).

## Where each language stands

- it (Italian): 375 of 375 puzzles done
- tr (Turkish): 375 of 375 puzzles done
- es (Spanish): 375 of 375 puzzles done
- pt (Brazilian Portuguese): 375 of 375 puzzles done
- fr (French): 375 of 375 puzzles done

## The 375 puzzles of 100 of Us, in play order

Each heading: the puzzle's number in the stock, its id (the middle part of its keys), the first days that play it, and which languages have it.

#### 1/375 · `live-india` · day 1 (3 Oct 2026), 376 (13 Oct 2027), 751 (22 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.live-india.q` — Of 100 people in the world, how many live in India?
- `p.100-of-us.live-india.sentence` — No country has more people.
- `p.100-of-us.live-india.stamp` — live in India

#### 2/375 · `live-high-income` · day 2 (4 Oct 2026), 377 (14 Oct 2027), 752 (23 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.live-high-income.q` — Of 100 people in the world, how many live in a high-income country?
- `p.100-of-us.live-high-income.sentence` — High-income is the World Bank's richest group of countries.
- `p.100-of-us.live-high-income.stamp` — live in a high-income country

#### 3/375 · `live-africa` · day 3 (5 Oct 2026), 378 (15 Oct 2027), 753 (24 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.live-africa.q` — Of 100 people in the world, how many live in Africa?
- `p.100-of-us.live-africa.sentence` — That is the whole continent, from Morocco to South Africa.
- `p.100-of-us.live-africa.stamp` — live in Africa

#### 4/375 · `live-eu` · day 4 (6 Oct 2026), 379 (16 Oct 2027), 754 (25 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.live-eu.q` — Of 100 people in the world, how many live in the European Union?
- `p.100-of-us.live-eu.sentence` — That is all 27 member countries together.
- `p.100-of-us.live-eu.stamp` — live in the European Union

#### 5/375 · `live-asia` · day 5 (7 Oct 2026), 380 (17 Oct 2027), 755 (26 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.live-asia.q` — Of 100 people in the world, how many live in Asia?
- `p.100-of-us.live-asia.sentence` — More people live in Asia than on all the other continents together.
- `p.100-of-us.live-asia.stamp` — live in Asia

#### 6/375 · `live-india-china` · day 6 (8 Oct 2026), 381 (18 Oct 2027), 756 (27 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.live-india-china.q` — Of 100 people in the world, how many live in India or China?
- `p.100-of-us.live-india-china.sentence` — More than one in three people live in just these two countries.
- `p.100-of-us.live-india-china.stamp` — live in India or China

#### 7/375 · `live-americas` · day 7 (9 Oct 2026), 382 (19 Oct 2027), 757 (28 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.live-americas.q` — Of 100 people in the world, how many live in the Americas?
- `p.100-of-us.live-americas.sentence` — That is North, Central and South America, with the Caribbean.
- `p.100-of-us.live-americas.stamp` — live in the Americas

#### 8/375 · `live-low-income` · day 8 (10 Oct 2026), 383 (20 Oct 2027), 758 (29 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.live-low-income.q` — Of 100 people in the world, how many live in a low-income country?
- `p.100-of-us.live-low-income.sentence` — Low-income is the World Bank's poorest group of countries.
- `p.100-of-us.live-low-income.stamp` — live in a low-income country

#### 9/375 · `live-europe` · day 9 (11 Oct 2026), 384 (21 Oct 2027), 759 (30 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.live-europe.q` — Of 100 people in the world, how many live in Europe?
- `p.100-of-us.live-europe.sentence` — Russia is counted as part of Europe here.
- `p.100-of-us.live-europe.stamp` — live in Europe

#### 10/375 · `live-china` · day 10 (12 Oct 2026), 385 (22 Oct 2027), 760 (31 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.live-china.q` — Of 100 people in the world, how many live in China?
- `p.100-of-us.live-china.sentence` — Only India has more people.
- `p.100-of-us.live-china.stamp` — live in China

#### 11/375 · `live-middle-income` · day 11 (13 Oct 2026), 386 (23 Oct 2027), 761 (1 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.live-middle-income.q` — Of 100 people in the world, how many live in a middle-income country?
- `p.100-of-us.live-middle-income.sentence` — Most people live in countries that are neither rich nor poor.
- `p.100-of-us.live-middle-income.stamp` — live in a middle-income country

#### 12/375 · `live-ten-biggest` · day 12 (14 Oct 2026), 387 (24 Oct 2027), 762 (2 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.live-ten-biggest.q` — Of 100 people in the world, how many live in the ten countries with the most people?
- `p.100-of-us.live-ten-biggest.sentence` — The other 43 are spread over more than 200 countries and territories.
- `p.100-of-us.live-ten-biggest.stamp` — live in the ten biggest countries

#### 13/375 · `home-electricity` · day 13 (15 Oct 2026), 388 (25 Oct 2027), 763 (3 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-electricity.q` — Of 100 people in the world, how many have electricity at home?
- `p.100-of-us.home-electricity.sentence` — So about 8 in 100 still live without it.
- `p.100-of-us.home-electricity.stamp` — have electricity at home

#### 14/375 · `people-children` · day 14 (16 Oct 2026), 389 (26 Oct 2027), 764 (4 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-children.q` — Of 100 people in the world, how many are children under 15?
- `p.100-of-us.people-children.sentence` — That counts everyone from newborn babies to 14-year-olds.
- `p.100-of-us.people-children.stamp` — are children under 15

#### 15/375 · `home-internet` · day 15 (17 Oct 2026), 390 (27 Oct 2027), 765 (5 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-internet.q` — Of 100 people in the world, how many use the internet?
- `p.100-of-us.home-internet.sentence` — The other 26 have not been online in the last three months.
- `p.100-of-us.home-internet.stamp` — use the internet

#### 16/375 · `work-farming` · day 16 (18 Oct 2026), 391 (28 Oct 2027), 766 (6 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-farming.q` — Of 100 workers in the world, how many work in farming?
- `p.100-of-us.work-farming.sentence` — Farming here also covers forestry and fishing.
- `p.100-of-us.work-farming.stamp` — workers work in farming

#### 17/375 · `school-read` · day 17 (19 Oct 2026), 392 (29 Oct 2027), 767 (7 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.school-read.q` — Of 100 adults in the world, how many can read and write?
- `p.100-of-us.school-read.sentence` — Adults here means everyone aged 15 or older.
- `p.100-of-us.school-read.stamp` — adults can read and write

#### 18/375 · `people-parliament` · day 18 (20 Oct 2026), 393 (30 Oct 2027), 768 (8 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-parliament.q` — Of 100 members of parliament in the world, how many are women?
- `p.100-of-us.people-parliament.sentence` — So men hold about 73 of every 100 seats.
- `p.100-of-us.people-parliament.stamp` — members of parliament are women

#### 19/375 · `home-city` · day 19 (21 Oct 2026), 394 (31 Oct 2027), 769 (9 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-city.q` — Of 100 people in the world, how many live in a town or city?
- `p.100-of-us.home-city.sentence` — The other 42 live in the countryside.
- `p.100-of-us.home-city.stamp` — live in a town or city

#### 20/375 · `health-measles` · day 20 (22 Oct 2026), 395 (1 Nov 2027), 770 (10 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.health-measles.q` — Of 100 one-year-olds in the world, how many are vaccinated against measles?
- `p.100-of-us.health-measles.sentence` — So about 16 in 100 start life without that protection.
- `p.100-of-us.health-measles.stamp` — one-year-olds are vaccinated against measles

#### 21/375 · `home-water` · day 21 (23 Oct 2026), 396 (2 Nov 2027), 771 (11 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-water.q` — Of 100 people in the world, how many have safe drinking water at home?
- `p.100-of-us.home-water.sentence` — Safe means: at home, there when needed, and free of contamination.
- `p.100-of-us.home-water.stamp` — have safe drinking water at home

#### 22/375 · `money-poverty` · day 22 (24 Oct 2026), 397 (3 Nov 2027), 772 (12 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.money-poverty.q` — Of 100 people in the world, how many live on less than 3 dollars a day?
- `p.100-of-us.money-poverty.sentence` — The 3 dollars are adjusted for what money can buy in each country.
- `p.100-of-us.money-poverty.stamp` — live on less than 3 dollars a day

#### 23/375 · `people-65` · day 23 (25 Oct 2026), 398 (4 Nov 2027), 773 (13 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-65.q` — Of 100 people in the world, how many are 65 or older?
- `p.100-of-us.people-65.sentence` — The other 90 are younger than 65.
- `p.100-of-us.people-65.stamp` — are 65 or older

#### 24/375 · `work-women` · day 24 (26 Oct 2026), 399 (5 Nov 2027), 774 (14 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-women.q` — Of 100 people in the world's workforce, how many are women?
- `p.100-of-us.work-women.sentence` — The workforce counts everyone who has a job or is looking for one.
- `p.100-of-us.work-women.stamp` — workers are women

#### 25/375 · `home-toilet` · day 25 (27 Oct 2026), 400 (6 Nov 2027), 775 (15 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-toilet.q` — Of 100 people in the world, how many have a safe toilet at home?
- `p.100-of-us.home-toilet.sentence` — Safe means a toilet not shared with other homes, where the waste is safely disposed of or treated.
- `p.100-of-us.home-toilet.stamp` — have a safe toilet at home

#### 26/375 · `money-account` · day 26 (28 Oct 2026), 401 (7 Nov 2027), 776 (16 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.money-account.q` — Of 100 adults in the world, how many have a bank or mobile-money account?
- `p.100-of-us.money-account.sentence` — A mobile-money account lives on a phone, with no bank branch needed.
- `p.100-of-us.money-account.stamp` — adults have a bank or mobile-money account

#### 27/375 · `health-hunger` · day 27 (29 Oct 2026), 402 (8 Nov 2027), 777 (17 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.health-hunger.q` — Of 100 people in the world, how many do not get enough food?
- `p.100-of-us.health-hunger.sentence` — Not enough means too few calories for a normal, active life.
- `p.100-of-us.health-hunger.stamp` — do not get enough food

#### 28/375 · `work-services` · day 28 (30 Oct 2026), 403 (9 Nov 2027), 778 (18 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-services.q` — Of 100 workers in the world, how many work in services, such as shops, schools and offices?
- `p.100-of-us.work-services.sentence` — Services cover trade, transport, hotels, teaching, health care and office work.
- `p.100-of-us.work-services.stamp` — workers work in services

#### 29/375 · `home-cooking` · day 29 (31 Oct 2026), 404 (10 Nov 2027), 779 (19 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-cooking.q` — Of 100 people in the world, how many cook with clean fuel, such as gas or electricity?
- `p.100-of-us.home-cooking.sentence` — The other 26 cook with fuels like wood, charcoal or coal.
- `p.100-of-us.home-cooking.stamp` — cook with clean fuel

#### 30/375 · `people-women` · day 30 (1 Nov 2026), 405 (11 Nov 2027), 780 (20 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-women.q` — Of 100 people in the world, how many are women or girls?
- `p.100-of-us.people-women.sentence` — So about 50 are men or boys.
- `p.100-of-us.people-women.stamp` — are women or girls

#### 31/375 · `health-births` · day 31 (2 Nov 2026), 406 (12 Nov 2027), 781 (21 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.health-births.q` — Of 100 births in the world, how many are attended by a trained health worker?
- `p.100-of-us.health-births.sentence` — Trained means a doctor, a nurse or a midwife.
- `p.100-of-us.health-births.stamp` — births are attended by a trained health worker

#### 32/375 · `work-industry` · day 32 (3 Nov 2026), 407 (13 Nov 2027), 782 (22 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-industry.q` — Of 100 workers in the world, how many work in industry, such as factories and construction?
- `p.100-of-us.work-industry.sentence` — Industry means mining, factories, construction, and energy and water supply.
- `p.100-of-us.work-industry.stamp` — workers work in industry

#### 33/375 · `home-slum` · day 33 (4 Nov 2026), 408 (14 Nov 2027), 783 (23 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-slum.q` — Of 100 people in the world's towns and cities, how many live in a slum?
- `p.100-of-us.home-slum.sentence` — A slum home lacks at least one basic thing, such as clean water, a toilet, enough space or solid walls.
- `p.100-of-us.home-slum.stamp` — city dwellers live in a slum

#### 34/375 · `health-tobacco` · day 34 (5 Nov 2026), 409 (15 Nov 2027), 784 (24 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.health-tobacco.q` — Of 100 adults in the world, how many use tobacco?
- `p.100-of-us.health-tobacco.sentence` — Adults here means everyone aged 15 or older. Tobacco is more than cigarettes.
- `p.100-of-us.health-tobacco.stamp` — adults use tobacco

#### 35/375 · `work-self` · day 35 (6 Nov 2026), 410 (16 Nov 2027), 785 (25 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-self.q` — Of 100 workers in the world, how many work for themselves?
- `p.100-of-us.work-self.sentence` — That includes people who help in a family business or farm without a wage.
- `p.100-of-us.work-self.stamp` — workers work for themselves

#### 36/375 · `people-parliament-fra` · day 36 (7 Nov 2026), 411 (17 Nov 2027), 786 (26 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-parliament-fra.q` — Of 100 members of parliament in France, how many are women?
- `p.100-of-us.people-parliament-fra.sentence` — So men hold about 64 of every 100 seats in its lower or only house.
- `p.100-of-us.people-parliament-fra.stamp` — members of parliament in France are women

#### 37/375 · `home-internet-bra` · day 37 (8 Nov 2026), 412 (18 Nov 2027), 787 (27 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-internet-bra.q` — Of 100 people in Brazil, how many use the internet?
- `p.100-of-us.home-internet-bra.sentence` — The other 16 have not been online in the last three months.
- `p.100-of-us.home-internet-bra.stamp` — in Brazil use the internet

#### 38/375 · `people-65-rus` · day 38 (9 Nov 2026), 413 (19 Nov 2027), 788 (28 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-65-rus.q` — Of 100 people in Russia, how many are 65 or older?
- `p.100-of-us.people-65-rus.sentence` — The other 82 are younger than 65.
- `p.100-of-us.people-65-rus.stamp` — in Russia are 65 or older

#### 39/375 · `home-city-jpn` · day 39 (10 Nov 2026), 414 (20 Nov 2027), 789 (29 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-city-jpn.q` — Of 100 people in Japan, how many live in a town or city?
- `p.100-of-us.home-city-jpn.sentence` — The other 8 live in the countryside.
- `p.100-of-us.home-city-jpn.stamp` — in Japan live in a town or city

#### 40/375 · `money-account-tur` · day 40 (11 Nov 2026), 415 (21 Nov 2027), 790 (30 Nov 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.money-account-tur.q` — Of 100 adults in Turkey, how many have a bank or mobile-money account?
- `p.100-of-us.money-account-tur.sentence` — A mobile-money account lives on a phone, with no bank branch needed.
- `p.100-of-us.money-account-tur.stamp` — adults in Turkey have a bank or mobile-money account

#### 41/375 · `people-children-ken` · day 41 (12 Nov 2026), 416 (22 Nov 2027), 791 (1 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-children-ken.q` — Of 100 people in Kenya, how many are children under 15?
- `p.100-of-us.people-children-ken.sentence` — That counts everyone from newborn babies to 14-year-olds.
- `p.100-of-us.people-children-ken.stamp` — in Kenya are children under 15

#### 42/375 · `work-farming-chn` · day 42 (13 Nov 2026), 417 (23 Nov 2027), 792 (2 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-farming-chn.q` — Of 100 workers in China, how many work in farming?
- `p.100-of-us.work-farming-chn.sentence` — Farming here also covers forestry and fishing.
- `p.100-of-us.work-farming-chn.stamp` — workers in China work in farming

#### 43/375 · `home-cooking-ind` · day 43 (14 Nov 2026), 418 (24 Nov 2027), 793 (3 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-cooking-ind.q` — Of 100 people in India, how many cook with clean fuel, such as gas or electricity?
- `p.100-of-us.home-cooking-ind.sentence` — The other 23 cook with fuels like wood, charcoal or coal.
- `p.100-of-us.home-cooking-ind.stamp` — in India cook with clean fuel

#### 44/375 · `health-measles-phl` · day 44 (15 Nov 2026), 419 (25 Nov 2027), 794 (4 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.health-measles-phl.q` — Of 100 one-year-olds in the Philippines, how many are vaccinated against measles?
- `p.100-of-us.health-measles-phl.sentence` — So about 20 in 100 start life without that protection.
- `p.100-of-us.health-measles-phl.stamp` — one-year-olds in the Philippines are vaccinated against measles

#### 45/375 · `home-electricity-uga` · day 45 (16 Nov 2026), 420 (26 Nov 2027), 795 (5 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-electricity-uga.q` — Of 100 people in Uganda, how many have electricity at home?
- `p.100-of-us.home-electricity-uga.sentence` — So about 45 in 100 still live without it.
- `p.100-of-us.home-electricity-uga.stamp` — in Uganda have electricity at home

#### 46/375 · `school-read-bgd` · day 46 (17 Nov 2026), 421 (27 Nov 2027), 796 (6 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.school-read-bgd.q` — Of 100 adults in Bangladesh, how many can read and write?
- `p.100-of-us.school-read-bgd.sentence` — Adults here means everyone aged 15 or older.
- `p.100-of-us.school-read-bgd.stamp` — adults in Bangladesh can read and write

#### 47/375 · `work-women-jpn` · day 47 (18 Nov 2026), 422 (28 Nov 2027), 797 (7 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-women-jpn.q` — Of 100 people in Japan's workforce, how many are women?
- `p.100-of-us.work-women-jpn.sentence` — The workforce counts everyone who has a job or is looking for one.
- `p.100-of-us.work-women-jpn.stamp` — workers in Japan are women

#### 48/375 · `home-water-eth` · day 48 (19 Nov 2026), 423 (29 Nov 2027), 798 (8 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-water-eth.q` — Of 100 people in Ethiopia, how many have safe drinking water at home?
- `p.100-of-us.home-water-eth.sentence` — Safe means: at home, there when needed, and free of contamination.
- `p.100-of-us.home-water-eth.stamp` — in Ethiopia have safe drinking water at home

#### 49/375 · `people-parliament-bra` · day 49 (20 Nov 2026), 424 (30 Nov 2027), 799 (9 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-parliament-bra.q` — Of 100 members of parliament in Brazil, how many are women?
- `p.100-of-us.people-parliament-bra.sentence` — So men hold about 82 of every 100 seats in its lower or only house.
- `p.100-of-us.people-parliament-bra.stamp` — members of parliament in Brazil are women

#### 50/375 · `home-toilet-chn` · day 50 (21 Nov 2026), 425 (1 Dec 2027), 800 (10 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-toilet-chn.q` — Of 100 people in China, how many have a safe toilet at home?
- `p.100-of-us.home-toilet-chn.sentence` — Safe means a toilet not shared with other homes, where the waste is safely disposed of or treated.
- `p.100-of-us.home-toilet-chn.stamp` — in China have a safe toilet at home

#### 51/375 · `money-account-ken` · day 51 (22 Nov 2026), 426 (2 Dec 2027), 801 (11 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.money-account-ken.q` — Of 100 adults in Kenya, how many have a bank or mobile-money account?
- `p.100-of-us.money-account-ken.sentence` — A mobile-money account lives on a phone, with no bank branch needed.
- `p.100-of-us.money-account-ken.stamp` — adults in Kenya have a bank or mobile-money account

#### 52/375 · `home-internet-egy` · day 52 (23 Nov 2026), 427 (3 Dec 2027), 802 (12 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-internet-egy.q` — Of 100 people in Egypt, how many use the internet?
- `p.100-of-us.home-internet-egy.sentence` — The other 25 have not been online in the last three months.
- `p.100-of-us.home-internet-egy.stamp` — in Egypt use the internet

#### 53/375 · `people-65-can` · day 53 (24 Nov 2026), 428 (4 Dec 2027), 803 (13 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-65-can.q` — Of 100 people in Canada, how many are 65 or older?
- `p.100-of-us.people-65-can.sentence` — The other 80 are younger than 65.
- `p.100-of-us.people-65-can.stamp` — in Canada are 65 or older

#### 54/375 · `home-city-vnm` · day 54 (25 Nov 2026), 429 (5 Dec 2027), 804 (14 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-city-vnm.q` — Of 100 people in Vietnam, how many live in a town or city?
- `p.100-of-us.home-city-vnm.sentence` — The other 61 live in the countryside.
- `p.100-of-us.home-city-vnm.stamp` — in Vietnam live in a town or city

#### 55/375 · `work-farming-idn` · day 55 (26 Nov 2026), 430 (6 Dec 2027), 805 (15 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-farming-idn.q` — Of 100 workers in Indonesia, how many work in farming?
- `p.100-of-us.work-farming-idn.sentence` — Farming here also covers forestry and fishing.
- `p.100-of-us.work-farming-idn.stamp` — workers in Indonesia work in farming

#### 56/375 · `people-children-bra` · day 56 (27 Nov 2026), 431 (7 Dec 2027), 806 (16 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-children-bra.q` — Of 100 people in Brazil, how many are children under 15?
- `p.100-of-us.people-children-bra.sentence` — That counts everyone from newborn babies to 14-year-olds.
- `p.100-of-us.people-children-bra.stamp` — in Brazil are children under 15

#### 57/375 · `home-cooking-ken` · day 57 (28 Nov 2026), 432 (8 Dec 2027), 807 (17 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-cooking-ken.q` — Of 100 people in Kenya, how many cook with clean fuel, such as gas or electricity?
- `p.100-of-us.home-cooking-ken.sentence` — The other 68 cook with fuels like wood, charcoal or coal.
- `p.100-of-us.home-cooking-ken.stamp` — in Kenya cook with clean fuel

#### 58/375 · `people-parliament-jpn` · day 58 (29 Nov 2026), 433 (9 Dec 2027), 808 (18 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-parliament-jpn.q` — Of 100 members of parliament in Japan, how many are women?
- `p.100-of-us.people-parliament-jpn.sentence` — So men hold about 84 of every 100 seats in its lower or only house.
- `p.100-of-us.people-parliament-jpn.stamp` — members of parliament in Japan are women

#### 59/375 · `home-electricity-nga` · day 59 (30 Nov 2026), 434 (10 Dec 2027), 809 (19 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-electricity-nga.q` — Of 100 people in Nigeria, how many have electricity at home?
- `p.100-of-us.home-electricity-nga.sentence` — So about 37 in 100 still live without it.
- `p.100-of-us.home-electricity-nga.stamp` — in Nigeria have electricity at home

#### 60/375 · `health-measles-afg` · day 60 (1 Dec 2026), 435 (11 Dec 2027), 810 (20 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.health-measles-afg.q` — Of 100 one-year-olds in Afghanistan, how many are vaccinated against measles?
- `p.100-of-us.health-measles-afg.sentence` — So about 45 in 100 start life without that protection.
- `p.100-of-us.health-measles-afg.stamp` — one-year-olds in Afghanistan are vaccinated against measles

#### 61/375 · `home-internet-mex` · day 61 (2 Dec 2026), 436 (12 Dec 2027), 811 (21 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-internet-mex.q` — Of 100 people in Mexico, how many use the internet?
- `p.100-of-us.home-internet-mex.sentence` — The other 17 have not been online in the last three months.
- `p.100-of-us.home-internet-mex.stamp` — in Mexico use the internet

#### 62/375 · `people-65-usa` · day 62 (3 Dec 2026), 437 (13 Dec 2027), 812 (22 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-65-usa.q` — Of 100 people in the United States, how many are 65 or older?
- `p.100-of-us.people-65-usa.sentence` — The other 82 are younger than 65.
- `p.100-of-us.people-65-usa.stamp` — in the United States are 65 or older

#### 63/375 · `money-account-ind` · day 63 (4 Dec 2026), 438 (14 Dec 2027), 813 (23 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.money-account-ind.q` — Of 100 adults in India, how many have a bank or mobile-money account?
- `p.100-of-us.money-account-ind.sentence` — A mobile-money account lives on a phone, with no bank branch needed.
- `p.100-of-us.money-account-ind.stamp` — adults in India have a bank or mobile-money account

#### 64/375 · `home-city-bgd` · day 64 (5 Dec 2026), 439 (15 Dec 2027), 814 (24 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-city-bgd.q` — Of 100 people in Bangladesh, how many live in a town or city?
- `p.100-of-us.home-city-bgd.sentence` — The other 67 live in the countryside.
- `p.100-of-us.home-city-bgd.stamp` — in Bangladesh live in a town or city

#### 65/375 · `work-farming-bra` · day 65 (6 Dec 2026), 440 (16 Dec 2027), 815 (25 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-farming-bra.q` — Of 100 workers in Brazil, how many work in farming?
- `p.100-of-us.work-farming-bra.sentence` — Farming here also covers forestry and fishing.
- `p.100-of-us.work-farming-bra.stamp` — workers in Brazil work in farming

#### 66/375 · `home-water-pak` · day 66 (7 Dec 2026), 441 (17 Dec 2027), 816 (26 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-water-pak.q` — Of 100 people in Pakistan, how many have safe drinking water at home?
- `p.100-of-us.home-water-pak.sentence` — Safe means: at home, there when needed, and free of contamination.
- `p.100-of-us.home-water-pak.stamp` — in Pakistan have safe drinking water at home

#### 67/375 · `people-parliament-gbr` · day 67 (8 Dec 2026), 442 (18 Dec 2027), 817 (27 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-parliament-gbr.q` — Of 100 members of parliament in the United Kingdom, how many are women?
- `p.100-of-us.people-parliament-gbr.sentence` — So men hold about 60 of every 100 seats in its lower or only house.
- `p.100-of-us.people-parliament-gbr.stamp` — members of parliament in the United Kingdom are women

#### 68/375 · `home-cooking-nga` · day 68 (9 Dec 2026), 443 (19 Dec 2027), 818 (28 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-cooking-nga.q` — Of 100 people in Nigeria, how many cook with clean fuel, such as gas or electricity?
- `p.100-of-us.home-cooking-nga.sentence` — The other 74 cook with fuels like wood, charcoal or coal.
- `p.100-of-us.home-cooking-nga.stamp` — in Nigeria cook with clean fuel

#### 69/375 · `people-children-deu` · day 69 (10 Dec 2026), 444 (20 Dec 2027), 819 (29 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-children-deu.q` — Of 100 people in Germany, how many are children under 15?
- `p.100-of-us.people-children-deu.sentence` — That counts everyone from newborn babies to 14-year-olds.
- `p.100-of-us.people-children-deu.stamp` — in Germany are children under 15

#### 70/375 · `home-electricity-eth` · day 70 (11 Dec 2026), 445 (21 Dec 2027), 820 (30 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-electricity-eth.q` — Of 100 people in Ethiopia, how many have electricity at home?
- `p.100-of-us.home-electricity-eth.sentence` — So about 43 in 100 still live without it.
- `p.100-of-us.home-electricity-eth.stamp` — in Ethiopia have electricity at home

#### 71/375 · `people-65-chn` · day 71 (12 Dec 2026), 446 (22 Dec 2027), 821 (31 Dec 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-65-chn.q` — Of 100 people in China, how many are 65 or older?
- `p.100-of-us.people-65-chn.sentence` — The other 85 are younger than 65.
- `p.100-of-us.people-65-chn.stamp` — in China are 65 or older

#### 72/375 · `home-internet-zaf` · day 72 (13 Dec 2026), 447 (23 Dec 2027), 822 (1 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-internet-zaf.q` — Of 100 people in South Africa, how many use the internet?
- `p.100-of-us.home-internet-zaf.sentence` — The other 22 have not been online in the last three months.
- `p.100-of-us.home-internet-zaf.stamp` — in South Africa use the internet

#### 73/375 · `school-read-ind` · day 73 (14 Dec 2026), 448 (24 Dec 2027), 823 (2 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.school-read-ind.q` — Of 100 adults in India, how many can read and write?
- `p.100-of-us.school-read-ind.sentence` — Adults here means everyone aged 15 or older.
- `p.100-of-us.school-read-ind.stamp` — adults in India can read and write

#### 74/375 · `money-account-bra` · day 74 (15 Dec 2026), 449 (25 Dec 2027), 824 (3 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.money-account-bra.q` — Of 100 adults in Brazil, how many have a bank or mobile-money account?
- `p.100-of-us.money-account-bra.sentence` — A mobile-money account lives on a phone, with no bank branch needed.
- `p.100-of-us.money-account-bra.stamp` — adults in Brazil have a bank or mobile-money account

#### 75/375 · `home-city-ken` · day 75 (16 Dec 2026), 450 (26 Dec 2027), 825 (4 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-city-ken.q` — Of 100 people in Kenya, how many live in a town or city?
- `p.100-of-us.home-city-ken.sentence` — The other 68 live in the countryside.
- `p.100-of-us.home-city-ken.stamp` — in Kenya live in a town or city

#### 76/375 · `work-farming-vnm` · day 76 (17 Dec 2026), 451 (27 Dec 2027), 826 (5 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-farming-vnm.q` — Of 100 workers in Vietnam, how many work in farming?
- `p.100-of-us.work-farming-vnm.sentence` — Farming here also covers forestry and fishing.
- `p.100-of-us.work-farming-vnm.stamp` — workers in Vietnam work in farming

#### 77/375 · `people-parliament-ind` · day 77 (18 Dec 2026), 452 (28 Dec 2027), 827 (6 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-parliament-ind.q` — Of 100 members of parliament in India, how many are women?
- `p.100-of-us.people-parliament-ind.sentence` — So men hold about 86 of every 100 seats in its lower or only house.
- `p.100-of-us.people-parliament-ind.stamp` — members of parliament in India are women

#### 78/375 · `health-measles-mdg` · day 78 (19 Dec 2026), 453 (29 Dec 2027), 828 (7 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.health-measles-mdg.q` — Of 100 one-year-olds in Madagascar, how many are vaccinated against measles?
- `p.100-of-us.health-measles-mdg.sentence` — So about 54 in 100 start life without that protection.
- `p.100-of-us.health-measles-mdg.stamp` — one-year-olds in Madagascar are vaccinated against measles

#### 79/375 · `home-toilet-bra` · day 79 (20 Dec 2026), 454 (30 Dec 2027), 829 (8 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-toilet-bra.q` — Of 100 people in Brazil, how many have a safe toilet at home?
- `p.100-of-us.home-toilet-bra.sentence` — Safe means a toilet not shared with other homes, where the waste is safely disposed of or treated.
- `p.100-of-us.home-toilet-bra.stamp` — in Brazil have a safe toilet at home

#### 80/375 · `people-65-jpn` · day 80 (21 Dec 2026), 455 (31 Dec 2027), 830 (9 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-65-jpn.q` — Of 100 people in Japan, how many are 65 or older?
- `p.100-of-us.people-65-jpn.sentence` — The other 70 are younger than 65.
- `p.100-of-us.people-65-jpn.stamp` — in Japan are 65 or older

#### 81/375 · `home-cooking-phl` · day 81 (22 Dec 2026), 456 (1 Jan 2028), 831 (10 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-cooking-phl.q` — Of 100 people in the Philippines, how many cook with clean fuel, such as gas or electricity?
- `p.100-of-us.home-cooking-phl.sentence` — The other 40 cook with fuels like wood, charcoal or coal.
- `p.100-of-us.home-cooking-phl.stamp` — in the Philippines cook with clean fuel

#### 82/375 · `people-children-ind` · day 82 (23 Dec 2026), 457 (2 Jan 2028), 832 (11 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-children-ind.q` — Of 100 people in India, how many are children under 15?
- `p.100-of-us.people-children-ind.sentence` — That counts everyone from newborn babies to 14-year-olds.
- `p.100-of-us.people-children-ind.stamp` — in India are children under 15

#### 83/375 · `home-internet-idn` · day 83 (24 Dec 2026), 458 (3 Jan 2028), 833 (12 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-internet-idn.q` — Of 100 people in Indonesia, how many use the internet?
- `p.100-of-us.home-internet-idn.sentence` — The other 27 have not been online in the last three months.
- `p.100-of-us.home-internet-idn.stamp` — in Indonesia use the internet

#### 84/375 · `work-women-egy` · day 84 (25 Dec 2026), 459 (4 Jan 2028), 834 (13 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-women-egy.q` — Of 100 people in Egypt's workforce, how many are women?
- `p.100-of-us.work-women-egy.sentence` — The workforce counts everyone who has a job or is looking for one.
- `p.100-of-us.work-women-egy.stamp` — workers in Egypt are women

#### 85/375 · `home-electricity-mdg` · day 85 (26 Dec 2026), 460 (5 Jan 2028), 835 (14 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-electricity-mdg.q` — Of 100 people in Madagascar, how many have electricity at home?
- `p.100-of-us.home-electricity-mdg.sentence` — So about 57 in 100 still live without it.
- `p.100-of-us.home-electricity-mdg.stamp` — in Madagascar have electricity at home

#### 86/375 · `people-parliament-can` · day 86 (27 Dec 2026), 461 (6 Jan 2028), 836 (15 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-parliament-can.q` — Of 100 members of parliament in Canada, how many are women?
- `p.100-of-us.people-parliament-can.sentence` — So men hold about 70 of every 100 seats in its lower or only house.
- `p.100-of-us.people-parliament-can.stamp` — members of parliament in Canada are women

#### 87/375 · `home-city-nga` · day 87 (28 Dec 2026), 462 (7 Jan 2028), 837 (16 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-city-nga.q` — Of 100 people in Nigeria, how many live in a town or city?
- `p.100-of-us.home-city-nga.sentence` — The other 36 live in the countryside.
- `p.100-of-us.home-city-nga.stamp` — in Nigeria live in a town or city

#### 88/375 · `work-farming-eth` · day 88 (29 Dec 2026), 463 (8 Jan 2028), 838 (17 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-farming-eth.q` — Of 100 workers in Ethiopia, how many work in farming?
- `p.100-of-us.work-farming-eth.sentence` — Farming here also covers forestry and fishing.
- `p.100-of-us.work-farming-eth.stamp` — workers in Ethiopia work in farming

#### 89/375 · `home-water-bgd` · day 89 (30 Dec 2026), 464 (9 Jan 2028), 839 (18 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-water-bgd.q` — Of 100 people in Bangladesh, how many have safe drinking water at home?
- `p.100-of-us.home-water-bgd.sentence` — Safe means: at home, there when needed, and free of contamination.
- `p.100-of-us.home-water-bgd.stamp` — in Bangladesh have safe drinking water at home

#### 90/375 · `people-65-bra` · day 90 (31 Dec 2026), 465 (10 Jan 2028), 840 (19 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-65-bra.q` — Of 100 people in Brazil, how many are 65 or older?
- `p.100-of-us.people-65-bra.sentence` — The other 89 are younger than 65.
- `p.100-of-us.people-65-bra.stamp` — in Brazil are 65 or older

#### 91/375 · `money-account-pak` · day 91 (1 Jan 2027), 466 (11 Jan 2028), 841 (20 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.money-account-pak.q` — Of 100 adults in Pakistan, how many have a bank or mobile-money account?
- `p.100-of-us.money-account-pak.sentence` — A mobile-money account lives on a phone, with no bank branch needed.
- `p.100-of-us.money-account-pak.stamp` — adults in Pakistan have a bank or mobile-money account

#### 92/375 · `home-internet-ind` · day 92 (2 Jan 2027), 467 (12 Jan 2028), 842 (21 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-internet-ind.q` — Of 100 people in India, how many use the internet?
- `p.100-of-us.home-internet-ind.sentence` — The other 30 have not been online in the last three months.
- `p.100-of-us.home-internet-ind.stamp` — in India use the internet

#### 93/375 · `people-children-eth` · day 93 (3 Jan 2027), 468 (13 Jan 2028), 843 (22 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-children-eth.q` — Of 100 people in Ethiopia, how many are children under 15?
- `p.100-of-us.people-children-eth.sentence` — That counts everyone from newborn babies to 14-year-olds.
- `p.100-of-us.people-children-eth.stamp` — in Ethiopia are children under 15

#### 94/375 · `home-cooking-bgd` · day 94 (4 Jan 2027), 469 (14 Jan 2028), 844 (23 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-cooking-bgd.q` — Of 100 people in Bangladesh, how many cook with clean fuel, such as gas or electricity?
- `p.100-of-us.home-cooking-bgd.sentence` — The other 72 cook with fuels like wood, charcoal or coal.
- `p.100-of-us.home-cooking-bgd.stamp` — in Bangladesh cook with clean fuel

#### 95/375 · `health-measles-pak` · day 95 (5 Jan 2027), 470 (15 Jan 2028), 845 (24 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.health-measles-pak.q` — Of 100 one-year-olds in Pakistan, how many are vaccinated against measles?
- `p.100-of-us.health-measles-pak.sentence` — So about 14 in 100 start life without that protection.
- `p.100-of-us.health-measles-pak.stamp` — one-year-olds in Pakistan are vaccinated against measles

#### 96/375 · `home-electricity-mmr` · day 96 (6 Jan 2027), 471 (16 Jan 2028), 846 (25 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-electricity-mmr.q` — Of 100 people in Myanmar, how many have electricity at home?
- `p.100-of-us.home-electricity-mmr.sentence` — So about 20 in 100 still live without it.
- `p.100-of-us.home-electricity-mmr.stamp` — in Myanmar have electricity at home

#### 97/375 · `people-parliament-nzl` · day 97 (7 Jan 2027), 472 (17 Jan 2028), 847 (26 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-parliament-nzl.q` — Of 100 members of parliament in New Zealand, how many are women?
- `p.100-of-us.people-parliament-nzl.sentence` — So men hold about 54 of every 100 seats in its lower or only house.
- `p.100-of-us.people-parliament-nzl.stamp` — members of parliament in New Zealand are women

#### 98/375 · `home-city-egy` · day 98 (8 Jan 2027), 473 (18 Jan 2028), 848 (27 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-city-egy.q` — Of 100 people in Egypt, how many live in a town or city?
- `p.100-of-us.home-city-egy.sentence` — The other 57 live in the countryside.
- `p.100-of-us.home-city-egy.stamp` — in Egypt live in a town or city

#### 99/375 · `people-65-ind` · day 99 (9 Jan 2027), 474 (19 Jan 2028), 849 (28 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-65-ind.q` — Of 100 people in India, how many are 65 or older?
- `p.100-of-us.people-65-ind.sentence` — The other 93 are younger than 65.
- `p.100-of-us.people-65-ind.stamp` — in India are 65 or older

#### 100/375 · `work-farming-ken` · day 100 (10 Jan 2027), 475 (20 Jan 2028), 850 (29 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-farming-ken.q` — Of 100 workers in Kenya, how many work in farming?
- `p.100-of-us.work-farming-ken.sentence` — Farming here also covers forestry and fishing.
- `p.100-of-us.work-farming-ken.stamp` — workers in Kenya work in farming

#### 101/375 · `school-read-pak` · day 101 (11 Jan 2027), 476 (21 Jan 2028), 851 (30 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.school-read-pak.q` — Of 100 adults in Pakistan, how many can read and write?
- `p.100-of-us.school-read-pak.sentence` — Adults here means everyone aged 15 or older.
- `p.100-of-us.school-read-pak.stamp` — adults in Pakistan can read and write

#### 102/375 · `home-internet-vnm` · day 102 (12 Jan 2027), 477 (22 Jan 2028), 852 (31 Jan 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-internet-vnm.q` — Of 100 people in Vietnam, how many use the internet?
- `p.100-of-us.home-internet-vnm.sentence` — The other 16 have not been online in the last three months.
- `p.100-of-us.home-internet-vnm.stamp` — in Vietnam use the internet

#### 103/375 · `money-account-nga` · day 103 (13 Jan 2027), 478 (23 Jan 2028), 853 (1 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.money-account-nga.q` — Of 100 adults in Nigeria, how many have a bank or mobile-money account?
- `p.100-of-us.money-account-nga.sentence` — A mobile-money account lives on a phone, with no bank branch needed.
- `p.100-of-us.money-account-nga.stamp` — adults in Nigeria have a bank or mobile-money account

#### 104/375 · `home-water-mex` · day 104 (14 Jan 2027), 479 (24 Jan 2028), 854 (2 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-water-mex.q` — Of 100 people in Mexico, how many have safe drinking water at home?
- `p.100-of-us.home-water-mex.sentence` — Safe means: at home, there when needed, and free of contamination.
- `p.100-of-us.home-water-mex.stamp` — in Mexico have safe drinking water at home

#### 105/375 · `people-children-chn` · day 105 (15 Jan 2027), 480 (25 Jan 2028), 855 (3 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-children-chn.q` — Of 100 people in China, how many are children under 15?
- `p.100-of-us.people-children-chn.sentence` — That counts everyone from newborn babies to 14-year-olds.
- `p.100-of-us.people-children-chn.stamp` — in China are children under 15

#### 106/375 · `home-cooking-mmr` · day 106 (16 Jan 2027), 481 (26 Jan 2028), 856 (4 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-cooking-mmr.q` — Of 100 people in Myanmar, how many cook with clean fuel, such as gas or electricity?
- `p.100-of-us.home-cooking-mmr.sentence` — The other 46 cook with fuels like wood, charcoal or coal.
- `p.100-of-us.home-cooking-mmr.stamp` — in Myanmar cook with clean fuel

#### 107/375 · `people-parliament-esp` · day 107 (17 Jan 2027), 482 (27 Jan 2028), 857 (5 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-parliament-esp.q` — Of 100 members of parliament in Spain, how many are women?
- `p.100-of-us.people-parliament-esp.sentence` — So men hold about 56 of every 100 seats in its lower or only house.
- `p.100-of-us.people-parliament-esp.stamp` — members of parliament in Spain are women

#### 108/375 · `home-toilet-nga` · day 108 (18 Jan 2027), 483 (28 Jan 2028), 858 (6 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-toilet-nga.q` — Of 100 people in Nigeria, how many have a safe toilet at home?
- `p.100-of-us.home-toilet-nga.sentence` — Safe means a toilet not shared with other homes, where the waste is safely disposed of or treated.
- `p.100-of-us.home-toilet-nga.stamp` — in Nigeria have a safe toilet at home

#### 109/375 · `work-farming-pak` · day 109 (19 Jan 2027), 484 (29 Jan 2028), 859 (7 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-farming-pak.q` — Of 100 workers in Pakistan, how many work in farming?
- `p.100-of-us.work-farming-pak.sentence` — Farming here also covers forestry and fishing.
- `p.100-of-us.work-farming-pak.stamp` — workers in Pakistan work in farming

#### 110/375 · `home-city-chn` · day 110 (20 Jan 2027), 485 (30 Jan 2028), 860 (8 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-city-chn.q` — Of 100 people in China, how many live in a town or city?
- `p.100-of-us.home-city-chn.sentence` — The other 34 live in the countryside.
- `p.100-of-us.home-city-chn.stamp` — in China live in a town or city

#### 111/375 · `people-65-deu` · day 111 (21 Jan 2027), 486 (31 Jan 2028), 861 (9 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-65-deu.q` — Of 100 people in Germany, how many are 65 or older?
- `p.100-of-us.people-65-deu.sentence` — The other 76 are younger than 65.
- `p.100-of-us.people-65-deu.stamp` — in Germany are 65 or older

#### 112/375 · `home-electricity-hti` · day 112 (22 Jan 2027), 487 (1 Feb 2028), 862 (10 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-electricity-hti.q` — Of 100 people in Haiti, how many have electricity at home?
- `p.100-of-us.home-electricity-hti.sentence` — So about 46 in 100 still live without it.
- `p.100-of-us.home-electricity-hti.stamp` — in Haiti have electricity at home

#### 113/375 · `money-account-mex` · day 113 (23 Jan 2027), 488 (2 Feb 2028), 863 (11 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.money-account-mex.q` — Of 100 adults in Mexico, how many have a bank or mobile-money account?
- `p.100-of-us.money-account-mex.sentence` — A mobile-money account lives on a phone, with no bank branch needed.
- `p.100-of-us.money-account-mex.stamp` — adults in Mexico have a bank or mobile-money account

#### 114/375 · `home-internet-nga` · day 114 (24 Jan 2027), 489 (3 Feb 2028), 864 (12 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-internet-nga.q` — Of 100 people in Nigeria, how many use the internet?
- `p.100-of-us.home-internet-nga.sentence` — The other 59 have not been online in the last three months.
- `p.100-of-us.home-internet-nga.stamp` — in Nigeria use the internet

#### 115/375 · `health-measles-eth` · day 115 (25 Jan 2027), 490 (4 Feb 2028), 865 (13 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.health-measles-eth.q` — Of 100 one-year-olds in Ethiopia, how many are vaccinated against measles?
- `p.100-of-us.health-measles-eth.sentence` — So about 28 in 100 start life without that protection.
- `p.100-of-us.health-measles-eth.stamp` — one-year-olds in Ethiopia are vaccinated against measles

#### 116/375 · `people-parliament-zaf` · day 116 (26 Jan 2027), 491 (5 Feb 2028), 866 (14 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-parliament-zaf.q` — Of 100 members of parliament in South Africa, how many are women?
- `p.100-of-us.people-parliament-zaf.sentence` — So men hold about 55 of every 100 seats in its lower or only house.
- `p.100-of-us.people-parliament-zaf.stamp` — members of parliament in South Africa are women

#### 117/375 · `home-cooking-idn` · day 117 (27 Jan 2027), 492 (6 Feb 2028), 867 (15 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-cooking-idn.q` — Of 100 people in Indonesia, how many cook with clean fuel, such as gas or electricity?
- `p.100-of-us.home-cooking-idn.sentence` — The other 9 cook with fuels like wood, charcoal or coal.
- `p.100-of-us.home-cooking-idn.stamp` — in Indonesia cook with clean fuel

#### 118/375 · `people-children-pak` · day 118 (28 Jan 2027), 493 (7 Feb 2028), 868 (16 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-children-pak.q` — Of 100 people in Pakistan, how many are children under 15?
- `p.100-of-us.people-children-pak.sentence` — That counts everyone from newborn babies to 14-year-olds.
- `p.100-of-us.people-children-pak.stamp` — in Pakistan are children under 15

#### 119/375 · `home-city-deu` · day 119 (29 Jan 2027), 494 (8 Feb 2028), 869 (17 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-city-deu.q` — Of 100 people in Germany, how many live in a town or city?
- `p.100-of-us.home-city-deu.sentence` — The other 18 live in the countryside.
- `p.100-of-us.home-city-deu.stamp` — in Germany live in a town or city

#### 120/375 · `people-65-kor` · day 120 (30 Jan 2027), 495 (9 Feb 2028), 870 (18 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-65-kor.q` — Of 100 people in South Korea, how many are 65 or older?
- `p.100-of-us.people-65-kor.sentence` — The other 80 are younger than 65.
- `p.100-of-us.people-65-kor.stamp` — in South Korea are 65 or older

#### 121/375 · `home-water-nga` · day 121 (31 Jan 2027), 496 (10 Feb 2028), 871 (19 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-water-nga.q` — Of 100 people in Nigeria, how many have safe drinking water at home?
- `p.100-of-us.home-water-nga.sentence` — Safe means: at home, there when needed, and free of contamination.
- `p.100-of-us.home-water-nga.stamp` — in Nigeria have safe drinking water at home

#### 122/375 · `work-farming-ind` · day 122 (1 Feb 2027), 497 (11 Feb 2028), 872 (20 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-farming-ind.q` — Of 100 workers in India, how many work in farming?
- `p.100-of-us.work-farming-ind.sentence` — Farming here also covers forestry and fishing.
- `p.100-of-us.work-farming-ind.stamp` — workers in India work in farming

#### 123/375 · `home-electricity-moz` · day 123 (2 Feb 2027), 498 (12 Feb 2028), 873 (21 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-electricity-moz.q` — Of 100 people in Mozambique, how many have electricity at home?
- `p.100-of-us.home-electricity-moz.sentence` — So about 63 in 100 still live without it.
- `p.100-of-us.home-electricity-moz.stamp` — in Mozambique have electricity at home

#### 124/375 · `money-account-vnm` · day 124 (3 Feb 2027), 499 (13 Feb 2028), 874 (22 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.money-account-vnm.q` — Of 100 adults in Vietnam, how many have a bank or mobile-money account?
- `p.100-of-us.money-account-vnm.sentence` — A mobile-money account lives on a phone, with no bank branch needed.
- `p.100-of-us.money-account-vnm.stamp` — adults in Vietnam have a bank or mobile-money account

#### 125/375 · `home-internet-pak` · day 125 (4 Feb 2027), 500 (14 Feb 2028), 875 (23 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-internet-pak.q` — Of 100 people in Pakistan, how many use the internet?
- `p.100-of-us.home-internet-pak.sentence` — The other 43 have not been online in the last three months.
- `p.100-of-us.home-internet-pak.stamp` — in Pakistan use the internet

#### 126/375 · `work-women-ind` · day 126 (5 Feb 2027), 501 (15 Feb 2028), 876 (24 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-women-ind.q` — Of 100 people in India's workforce, how many are women?
- `p.100-of-us.work-women-ind.sentence` — The workforce counts everyone who has a job or is looking for one.
- `p.100-of-us.work-women-ind.stamp` — workers in India are women

#### 127/375 · `people-parliament-swe` · day 127 (6 Feb 2027), 502 (16 Feb 2028), 877 (25 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-parliament-swe.q` — Of 100 members of parliament in Sweden, how many are women?
- `p.100-of-us.people-parliament-swe.sentence` — So men hold about 55 of every 100 seats in its lower or only house.
- `p.100-of-us.people-parliament-swe.stamp` — members of parliament in Sweden are women

#### 128/375 · `school-read-egy` · day 128 (7 Feb 2027), 503 (17 Feb 2028), 878 (26 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.school-read-egy.q` — Of 100 adults in Egypt, how many can read and write?
- `p.100-of-us.school-read-egy.sentence` — Adults here means everyone aged 15 or older.
- `p.100-of-us.school-read-egy.stamp` — adults in Egypt can read and write

#### 129/375 · `home-city-eth` · day 129 (8 Feb 2027), 504 (18 Feb 2028), 879 (27 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-city-eth.q` — Of 100 people in Ethiopia, how many live in a town or city?
- `p.100-of-us.home-city-eth.sentence` — The other 76 live in the countryside.
- `p.100-of-us.home-city-eth.stamp` — in Ethiopia live in a town or city

#### 130/375 · `people-65-gbr` · day 130 (9 Feb 2027), 505 (19 Feb 2028), 880 (28 Feb 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-65-gbr.q` — Of 100 people in the United Kingdom, how many are 65 or older?
- `p.100-of-us.people-65-gbr.sentence` — The other 80 are younger than 65.
- `p.100-of-us.people-65-gbr.stamp` — in the United Kingdom are 65 or older

#### 131/375 · `home-cooking-pak` · day 131 (10 Feb 2027), 506 (20 Feb 2028), 881 (1 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-cooking-pak.q` — Of 100 people in Pakistan, how many cook with clean fuel, such as gas or electricity?
- `p.100-of-us.home-cooking-pak.sentence` — The other 45 cook with fuels like wood, charcoal or coal.
- `p.100-of-us.home-cooking-pak.stamp` — in Pakistan cook with clean fuel

#### 132/375 · `people-children-nga` · day 132 (11 Feb 2027), 507 (21 Feb 2028), 882 (2 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-children-nga.q` — Of 100 people in Nigeria, how many are children under 15?
- `p.100-of-us.people-children-nga.sentence` — That counts everyone from newborn babies to 14-year-olds.
- `p.100-of-us.people-children-nga.stamp` — in Nigeria are children under 15

#### 133/375 · `home-toilet-ind` · day 133 (12 Feb 2027), 508 (22 Feb 2028), 883 (3 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-toilet-ind.q` — Of 100 people in India, how many have a safe toilet at home?
- `p.100-of-us.home-toilet-ind.sentence` — Safe means a toilet not shared with other homes, where the waste is safely disposed of or treated.
- `p.100-of-us.home-toilet-ind.stamp` — in India have a safe toilet at home

#### 134/375 · `money-account-bgd` · day 134 (13 Feb 2027), 509 (23 Feb 2028), 884 (4 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.money-account-bgd.q` — Of 100 adults in Bangladesh, how many have a bank or mobile-money account?
- `p.100-of-us.money-account-bgd.sentence` — A mobile-money account lives on a phone, with no bank branch needed.
- `p.100-of-us.money-account-bgd.stamp` — adults in Bangladesh have a bank or mobile-money account

#### 135/375 · `home-electricity-tza` · day 135 (14 Feb 2027), 510 (24 Feb 2028), 885 (5 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-electricity-tza.q` — Of 100 people in Tanzania, how many have electricity at home?
- `p.100-of-us.home-electricity-tza.sentence` — So about 48 in 100 still live without it.
- `p.100-of-us.home-electricity-tza.stamp` — in Tanzania have electricity at home

#### 136/375 · `work-farming-egy` · day 136 (15 Feb 2027), 511 (25 Feb 2028), 886 (6 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-farming-egy.q` — Of 100 workers in Egypt, how many work in farming?
- `p.100-of-us.work-farming-egy.sentence` — Farming here also covers forestry and fishing.
- `p.100-of-us.work-farming-egy.stamp` — workers in Egypt work in farming

#### 137/375 · `home-internet-eth` · day 137 (16 Feb 2027), 512 (26 Feb 2028), 887 (7 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-internet-eth.q` — Of 100 people in Ethiopia, how many use the internet?
- `p.100-of-us.home-internet-eth.sentence` — The other 78 have not been online in the last three months.
- `p.100-of-us.home-internet-eth.stamp` — in Ethiopia use the internet

#### 138/375 · `people-parliament-mex` · day 138 (17 Feb 2027), 513 (27 Feb 2028), 888 (8 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-parliament-mex.q` — Of 100 members of parliament in Mexico, how many are women?
- `p.100-of-us.people-parliament-mex.sentence` — So men hold about 50 of every 100 seats in its lower or only house.
- `p.100-of-us.people-parliament-mex.stamp` — members of parliament in Mexico are women

#### 139/375 · `health-measles-nga` · day 139 (18 Feb 2027), 514 (28 Feb 2028), 889 (9 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.health-measles-nga.q` — Of 100 one-year-olds in Nigeria, how many are vaccinated against measles?
- `p.100-of-us.health-measles-nga.sentence` — So about 43 in 100 start life without that protection.
- `p.100-of-us.health-measles-nga.stamp` — one-year-olds in Nigeria are vaccinated against measles

#### 140/375 · `home-city-ind` · day 140 (19 Feb 2027), 515 (29 Feb 2028), 890 (10 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-city-ind.q` — Of 100 people in India, how many live in a town or city?
- `p.100-of-us.home-city-ind.sentence` — The other 64 live in the countryside.
- `p.100-of-us.home-city-ind.stamp` — in India live in a town or city

#### 141/375 · `people-65-fra` · day 141 (20 Feb 2027), 516 (1 Mar 2028), 891 (11 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-65-fra.q` — Of 100 people in France, how many are 65 or older?
- `p.100-of-us.people-65-fra.sentence` — The other 77 are younger than 65.
- `p.100-of-us.people-65-fra.stamp` — in France are 65 or older

#### 142/375 · `home-water-bra` · day 142 (21 Feb 2027), 517 (2 Mar 2028), 892 (12 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-water-bra.q` — Of 100 people in Brazil, how many have safe drinking water at home?
- `p.100-of-us.home-water-bra.sentence` — Safe means: at home, there when needed, and free of contamination.
- `p.100-of-us.home-water-bra.stamp` — in Brazil have safe drinking water at home

#### 143/375 · `money-account-idn` · day 143 (22 Feb 2027), 518 (3 Mar 2028), 893 (13 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.money-account-idn.q` — Of 100 adults in Indonesia, how many have a bank or mobile-money account?
- `p.100-of-us.money-account-idn.sentence` — A mobile-money account lives on a phone, with no bank branch needed.
- `p.100-of-us.money-account-idn.stamp` — adults in Indonesia have a bank or mobile-money account

#### 144/375 · `home-cooking-eth` · day 144 (23 Feb 2027), 519 (4 Mar 2028), 894 (14 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-cooking-eth.q` — Of 100 people in Ethiopia, how many cook with clean fuel, such as gas or electricity?
- `p.100-of-us.home-cooking-eth.sentence` — The other 93 cook with fuels like wood, charcoal or coal.
- `p.100-of-us.home-cooking-eth.stamp` — in Ethiopia cook with clean fuel

#### 145/375 · `people-children-jpn` · day 145 (24 Feb 2027), 520 (5 Mar 2028), 895 (15 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-children-jpn.q` — Of 100 people in Japan, how many are children under 15?
- `p.100-of-us.people-children-jpn.sentence` — That counts everyone from newborn babies to 14-year-olds.
- `p.100-of-us.people-children-jpn.stamp` — in Japan are children under 15

#### 146/375 · `work-farming-bgd` · day 146 (25 Feb 2027), 521 (6 Mar 2028), 896 (16 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-farming-bgd.q` — Of 100 workers in Bangladesh, how many work in farming?
- `p.100-of-us.work-farming-bgd.sentence` — Farming here also covers forestry and fishing.
- `p.100-of-us.work-farming-bgd.stamp` — workers in Bangladesh work in farming

#### 147/375 · `home-electricity-ken` · day 147 (26 Feb 2027), 522 (7 Mar 2028), 897 (17 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-electricity-ken.q` — Of 100 people in Kenya, how many have electricity at home?
- `p.100-of-us.home-electricity-ken.sentence` — So about 23 in 100 still live without it.
- `p.100-of-us.home-electricity-ken.stamp` — in Kenya have electricity at home

#### 148/375 · `people-parliament-rwa` · day 148 (27 Feb 2027), 523 (8 Mar 2028), 898 (18 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-parliament-rwa.q` — Of 100 members of parliament in Rwanda, how many are women?
- `p.100-of-us.people-parliament-rwa.sentence` — So men hold about 36 of every 100 seats in its lower or only house.
- `p.100-of-us.people-parliament-rwa.stamp` — members of parliament in Rwanda are women

#### 149/375 · `home-city-pak` · day 149 (28 Feb 2027), 524 (9 Mar 2028), 899 (19 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-city-pak.q` — Of 100 people in Pakistan, how many live in a town or city?
- `p.100-of-us.home-city-pak.sentence` — The other 60 live in the countryside.
- `p.100-of-us.home-city-pak.stamp` — in Pakistan live in a town or city

#### 150/375 · `people-65-ita` · day 150 (1 Mar 2027), 525 (10 Mar 2028), 900 (20 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-65-ita.q` — Of 100 people in Italy, how many are 65 or older?
- `p.100-of-us.people-65-ita.sentence` — The other 75 are younger than 65.
- `p.100-of-us.people-65-ita.stamp` — in Italy are 65 or older

#### 151/375 · `home-internet-ken` · day 151 (2 Mar 2027), 526 (11 Mar 2028), 901 (21 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-internet-ken.q` — Of 100 people in Kenya, how many use the internet?
- `p.100-of-us.home-internet-ken.sentence` — The other 65 have not been online in the last three months.
- `p.100-of-us.home-internet-ken.stamp` — in Kenya use the internet

#### 152/375 · `health-diabetes-pak` · day 152 (3 Mar 2027), 527 (12 Mar 2028), 902 (22 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.health-diabetes-pak.q` — Of 100 adults in Pakistan, how many have diabetes?
- `p.100-of-us.health-diabetes-pak.sentence` — In the whole world it is about 11.
- `p.100-of-us.health-diabetes-pak.stamp` — adults in Pakistan have diabetes

#### 153/375 · `school-degree-tur` · day 153 (4 Mar 2027), 528 (13 Mar 2028), 903 (23 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.school-degree-tur.q` — Of 100 people in Turkey aged 25 or older, how many have a university degree?
- `p.100-of-us.school-degree-tur.sentence` — So about 76 do not.
- `p.100-of-us.school-degree-tur.stamp` — people in Turkey aged 25 or older have a university degree

#### 154/375 · `live-over-100-million` · day 154 (5 Mar 2027), 529 (14 Mar 2028), 904 (24 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.live-over-100-million.q` — Of 100 people in the world, how many live in a country with more than 100 million people?
- `p.100-of-us.live-over-100-million.sentence` — There are only 16 such countries.
- `p.100-of-us.live-over-100-million.stamp` — live in a country with more than 100 million people

#### 155/375 · `work-women-active-ita` · day 155 (6 Mar 2027), 530 (15 Mar 2028), 905 (25 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-women-active-ita.q` — Of 100 women in Italy, how many have a job or are looking for one?
- `p.100-of-us.work-women-active-ita.sentence` — Women aged 15 or older. In the whole world it is about 49.
- `p.100-of-us.work-women-active-ita.stamp` — women in Italy have a job or are looking for one

#### 156/375 · `home-big-city-usa` · day 156 (7 Mar 2027), 531 (16 Mar 2028), 906 (26 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-big-city-usa.q` — Of 100 people in the United States, how many live in a city of more than a million people?
- `p.100-of-us.home-big-city-usa.sentence` — The towns around a city are counted with it.
- `p.100-of-us.home-big-city-usa.stamp` — people in the United States live in a city of more than a million

#### 157/375 · `teach-primary-ind` · day 157 (8 Mar 2027), 532 (17 Mar 2028), 907 (27 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.teach-primary-ind.q` — Of 100 primary-school teachers in India, how many are women?
- `p.100-of-us.teach-primary-ind.sentence` — So about 41 are men.
- `p.100-of-us.teach-primary-ind.stamp` — primary-school teachers in India are women

#### 158/375 · `people-65-tha` · day 158 (9 Mar 2027), 533 (18 Mar 2028), 908 (28 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-65-tha.q` — Of 100 people in Thailand, how many are 65 or older?
- `p.100-of-us.people-65-tha.sentence` — The other 84 are younger than 65.
- `p.100-of-us.people-65-tha.stamp` — in Thailand are 65 or older

#### 159/375 · `youth-neither-deu` · day 159 (10 Mar 2027), 534 (19 Mar 2028), 909 (29 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.youth-neither-deu.q` — Of 100 young people in Germany, how many are not at school, at work or in training?
- `p.100-of-us.youth-neither-deu.sentence` — Young means from 15 to 24.
- `p.100-of-us.youth-neither-deu.stamp` — young people in Germany are not at school, at work or in training

#### 160/375 · `work-industry-vnm` · day 160 (11 Mar 2027), 535 (20 Mar 2028), 910 (30 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-industry-vnm.q` — Of 100 workers in Vietnam, how many work in industry, such as factories and construction?
- `p.100-of-us.work-industry-vnm.sentence` — Industry means mining, factories, construction, and energy and water supply.
- `p.100-of-us.work-industry-vnm.stamp` — workers in Vietnam work in industry

#### 161/375 · `home-soap` · day 161 (12 Mar 2027), 536 (21 Mar 2028), 911 (31 Mar 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-soap.q` — Of 100 people in the world, how many have soap and water at home to wash their hands?
- `p.100-of-us.home-soap.sentence` — So about 22 do not.
- `p.100-of-us.home-soap.stamp` — people in the world have soap and water at home

#### 162/375 · `health-tobacco-men-ind` · day 162 (13 Mar 2027), 537 (22 Mar 2028), 912 (1 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.health-tobacco-men-ind.q` — Of 100 men in India, how many use tobacco?
- `p.100-of-us.health-tobacco-men-ind.sentence` — In the whole world it is about 33.
- `p.100-of-us.health-tobacco-men-ind.stamp` — men in India use tobacco

#### 163/375 · `people-ministers-zaf` · day 163 (14 Mar 2027), 538 (23 Mar 2028), 913 (2 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-ministers-zaf.q` — Of 100 government ministers in South Africa, how many are women?
- `p.100-of-us.people-ministers-zaf.sentence` — Counted in 2025. In the whole world it is about 22.
- `p.100-of-us.people-ministers-zaf.stamp` — government ministers in South Africa are women

#### 164/375 · `work-boss-ita` · day 164 (15 Mar 2027), 539 (24 Mar 2028), 914 (3 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-boss-ita.q` — Of 100 companies in Italy, how many have a woman as the top boss?
- `p.100-of-us.work-boss-ita.sentence` — Companies with at least five workers. In the whole world it is about 20.
- `p.100-of-us.work-boss-ita.stamp` — companies in Italy have a woman as the top boss

#### 165/375 · `work-short-week-nld` · day 165 (16 Mar 2027), 540 (25 Mar 2028), 915 (4 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-short-week-nld.q` — Of 100 workers in the Netherlands, how many work less than 35 hours a week?
- `p.100-of-us.work-short-week-nld.sentence` — The other 38 work 35 hours or more.
- `p.100-of-us.work-short-week-nld.stamp` — workers in the Netherlands work less than 35 hours a week

#### 166/375 · `work-women-active-irn` · day 166 (17 Mar 2027), 541 (26 Mar 2028), 916 (5 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-women-active-irn.q` — Of 100 women in Iran, how many have a job or are looking for one?
- `p.100-of-us.work-women-active-irn.sentence` — Women aged 15 or older. In the whole world it is about 49.
- `p.100-of-us.work-women-active-irn.stamp` — women in Iran have a job or are looking for one

#### 167/375 · `people-children-cod` · day 167 (18 Mar 2027), 542 (27 Mar 2028), 917 (6 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-children-cod.q` — Of 100 people in the Democratic Republic of the Congo, how many are children under 15?
- `p.100-of-us.people-children-cod.sentence` — That counts everyone from newborn babies to 14-year-olds.
- `p.100-of-us.people-children-cod.stamp` — in the Democratic Republic of the Congo are children under 15

#### 168/375 · `teach-university-gha` · day 168 (19 Mar 2027), 543 (28 Mar 2028), 918 (7 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.teach-university-gha.q` — Of 100 university teachers in Ghana, how many are women?
- `p.100-of-us.teach-university-gha.sentence` — So about 75 are men.
- `p.100-of-us.teach-university-gha.stamp` — university teachers in Ghana are women

#### 169/375 · `people-65-mex` · day 169 (20 Mar 2027), 544 (29 Mar 2028), 919 (8 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-65-mex.q` — Of 100 people in Mexico, how many are 65 or older?
- `p.100-of-us.people-65-mex.sentence` — The other 91 are younger than 65.
- `p.100-of-us.people-65-mex.stamp` — in Mexico are 65 or older

#### 170/375 · `home-city-pol` · day 170 (21 Mar 2027), 545 (30 Mar 2028), 920 (9 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-city-pol.q` — Of 100 people in Poland, how many live in a town or city?
- `p.100-of-us.home-city-pol.sentence` — The other 40 live in the countryside.
- `p.100-of-us.home-city-pol.stamp` — in Poland live in a town or city

#### 171/375 · `people-parliament-tur` · day 171 (22 Mar 2027), 546 (31 Mar 2028), 921 (10 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-parliament-tur.q` — Of 100 members of parliament in Turkey, how many are women?
- `p.100-of-us.people-parliament-tur.sentence` — So men hold about 80 of every 100 seats in its lower or only house.
- `p.100-of-us.people-parliament-tur.stamp` — members of parliament in Turkey are women

#### 172/375 · `teach-secondary-mex` · day 172 (23 Mar 2027), 547 (1 Apr 2028), 922 (11 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.teach-secondary-mex.q` — Of 100 secondary-school teachers in Mexico, how many are women?
- `p.100-of-us.teach-secondary-mex.sentence` — So about 46 are men.
- `p.100-of-us.teach-secondary-mex.stamp` — secondary-school teachers in Mexico are women

#### 173/375 · `work-women-usa` · day 173 (24 Mar 2027), 548 (2 Apr 2028), 923 (12 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-women-usa.q` — Of 100 people in the workforce of the United States, how many are women?
- `p.100-of-us.work-women-usa.sentence` — The workforce counts everyone who has a job or is looking for one.
- `p.100-of-us.work-women-usa.stamp` — workers in the United States are women

#### 174/375 · `people-born-abroad-sau` · day 174 (25 Mar 2027), 549 (3 Apr 2028), 924 (13 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-born-abroad-sau.q` — Of 100 people in Saudi Arabia, how many were born in another country?
- `p.100-of-us.people-born-abroad-sau.sentence` — In the whole world it is only about 4.
- `p.100-of-us.people-born-abroad-sau.stamp` — people in Saudi Arabia were born in another country

#### 175/375 · `home-largest-city-bra` · day 175 (26 Mar 2027), 550 (4 Apr 2028), 925 (14 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-largest-city-bra.q` — Of 100 people who live in towns and cities in Brazil, how many live in São Paulo?
- `p.100-of-us.home-largest-city-bra.sentence` — The towns around São Paulo are counted with it.
- `p.100-of-us.home-largest-city-bra.stamp` — city people in Brazil live in São Paulo

#### 176/375 · `teach-primary` · day 176 (27 Mar 2027), 551 (5 Apr 2028), 926 (15 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.teach-primary.q` — Of 100 primary-school teachers in the world, how many are women?
- `p.100-of-us.teach-primary.sentence` — So about 30 are men.
- `p.100-of-us.teach-primary.stamp` — primary-school teachers in the world are women

#### 177/375 · `money-account-ita` · day 177 (28 Mar 2027), 552 (6 Apr 2028), 927 (16 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.money-account-ita.q` — Of 100 adults in Italy, how many have a bank or mobile-money account?
- `p.100-of-us.money-account-ita.sentence` — A mobile-money account lives on a phone, with no bank branch needed.
- `p.100-of-us.money-account-ita.stamp` — adults in Italy have a bank or mobile-money account

#### 178/375 · `work-self-usa` · day 178 (29 Mar 2027), 553 (7 Apr 2028), 928 (17 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-self-usa.q` — Of 100 workers in the United States, how many work for themselves?
- `p.100-of-us.work-self-usa.sentence` — That includes people who help in a family business or farm without a wage.
- `p.100-of-us.work-self-usa.stamp` — workers in the United States work for themselves

#### 179/375 · `health-tobacco-men-chn` · day 179 (30 Mar 2027), 554 (8 Apr 2028), 929 (18 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.health-tobacco-men-chn.q` — Of 100 men in China, how many use tobacco?
- `p.100-of-us.health-tobacco-men-chn.sentence` — In the whole world it is about 33.
- `p.100-of-us.health-tobacco-men-chn.stamp` — men in China use tobacco

#### 180/375 · `people-ministers-mex` · day 180 (31 Mar 2027), 555 (9 Apr 2028), 930 (19 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-ministers-mex.q` — Of 100 government ministers in Mexico, how many are women?
- `p.100-of-us.people-ministers-mex.sentence` — Counted in 2025. In the whole world it is about 22.
- `p.100-of-us.people-ministers-mex.stamp` — government ministers in Mexico are women

#### 181/375 · `live-south-of-sahara` · day 181 (1 Apr 2027), 556 (10 Apr 2028), 931 (20 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.live-south-of-sahara.q` — Of 100 people in the world, how many live in Africa south of the Sahara?
- `p.100-of-us.live-south-of-sahara.sentence` — Nigeria has the most people there.
- `p.100-of-us.live-south-of-sahara.stamp` — live in Africa south of the Sahara

#### 182/375 · `people-children-kor` · day 182 (2 Apr 2027), 557 (11 Apr 2028), 932 (21 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-children-kor.q` — Of 100 people in South Korea, how many are children under 15?
- `p.100-of-us.people-children-kor.sentence` — That counts everyone from newborn babies to 14-year-olds.
- `p.100-of-us.people-children-kor.stamp` — in South Korea are children under 15

#### 183/375 · `work-women-tur` · day 183 (3 Apr 2027), 558 (12 Apr 2028), 933 (22 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-women-tur.q` — Of 100 people in Turkey's workforce, how many are women?
- `p.100-of-us.work-women-tur.sentence` — The workforce counts everyone who has a job or is looking for one.
- `p.100-of-us.work-women-tur.stamp` — workers in Turkey are women

#### 184/375 · `work-boss-deu` · day 184 (4 Apr 2027), 559 (13 Apr 2028), 934 (23 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-boss-deu.q` — Of 100 companies in Germany, how many have a woman as the top boss?
- `p.100-of-us.work-boss-deu.sentence` — Companies with at least five workers. In the whole world it is about 20.
- `p.100-of-us.work-boss-deu.stamp` — companies in Germany have a woman as the top boss

#### 185/375 · `teach-primary-ita` · day 185 (5 Apr 2027), 560 (14 Apr 2028), 935 (24 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.teach-primary-ita.q` — Of 100 primary-school teachers in Italy, how many are women?
- `p.100-of-us.teach-primary-ita.sentence` — So about 6 are men.
- `p.100-of-us.teach-primary-ita.stamp` — primary-school teachers in Italy are women

#### 186/375 · `home-cooking-lka` · day 186 (6 Apr 2027), 561 (15 Apr 2028), 936 (25 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-cooking-lka.q` — Of 100 people in Sri Lanka, how many cook with clean fuel, such as gas or electricity?
- `p.100-of-us.home-cooking-lka.sentence` — The other 69 cook with fuels like wood, charcoal or coal.
- `p.100-of-us.home-cooking-lka.stamp` — in Sri Lanka cook with clean fuel

#### 187/375 · `home-largest-city-fra` · day 187 (7 Apr 2027), 562 (16 Apr 2028), 937 (26 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-largest-city-fra.q` — Of 100 people who live in towns and cities in France, how many live in Paris?
- `p.100-of-us.home-largest-city-fra.sentence` — The towns around Paris are counted with it.
- `p.100-of-us.home-largest-city-fra.stamp` — city people in France live in Paris

#### 188/375 · `babies-china` · day 188 (8 Apr 2027), 563 (17 Apr 2028), 938 (27 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.babies-china.q` — Of 100 babies born in the world, how many are born in China?
- `p.100-of-us.babies-china.sentence` — About 17 of 100 people live there.
- `p.100-of-us.babies-china.stamp` — babies are born in China

#### 189/375 · `work-services-chn` · day 189 (9 Apr 2027), 564 (18 Apr 2028), 939 (28 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-services-chn.q` — Of 100 workers in China, how many work in services, such as shops, schools and offices?
- `p.100-of-us.work-services-chn.sentence` — Services cover trade, transport, hotels, teaching, health care and office work.
- `p.100-of-us.work-services-chn.stamp` — workers in China work in services

#### 190/375 · `money-830-ind` · day 190 (10 Apr 2027), 565 (19 Apr 2028), 940 (29 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.money-830-ind.q` — Of 100 people in India, how many live on less than 8.30 dollars a day?
- `p.100-of-us.money-830-ind.sentence` — The dollars are adjusted for what money can buy there.
- `p.100-of-us.money-830-ind.stamp` — people in India live on less than 8.30 dollars a day

#### 191/375 · `home-soap-nga` · day 191 (11 Apr 2027), 566 (20 Apr 2028), 941 (30 Apr 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-soap-nga.q` — Of 100 people in Nigeria, how many have soap and water at home to wash their hands?
- `p.100-of-us.home-soap-nga.sentence` — So about 69 do not.
- `p.100-of-us.home-soap-nga.stamp` — people in Nigeria have soap and water at home

#### 192/375 · `long-girls-jpn` · day 192 (12 Apr 2027), 567 (21 Apr 2028), 942 (1 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.long-girls-jpn.q` — Of 100 girls born today in Japan, how many will live to 65?
- `p.100-of-us.long-girls-jpn.sentence` — Counted with today’s risks. In the whole world it is about 83.
- `p.100-of-us.long-girls-jpn.stamp` — girls born in Japan will live to 65

#### 193/375 · `long-boys-rus` · day 193 (13 Apr 2027), 568 (22 Apr 2028), 943 (2 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.long-boys-rus.q` — Of 100 boys born today in Russia, how many will live to 65?
- `p.100-of-us.long-boys-rus.sentence` — Counted with today’s risks. In the whole world it is about 74.
- `p.100-of-us.long-boys-rus.stamp` — boys born in Russia will live to 65

#### 194/375 · `work-self-ind` · day 194 (14 Apr 2027), 569 (23 Apr 2028), 944 (3 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-self-ind.q` — Of 100 workers in India, how many work for themselves?
- `p.100-of-us.work-self-ind.sentence` — That includes people who help in a family business or farm without a wage.
- `p.100-of-us.work-self-ind.stamp` — workers in India work for themselves

#### 195/375 · `live-monarchy` · day 195 (15 Apr 2027), 570 (24 Apr 2028), 945 (4 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.live-monarchy.q` — Of 100 people in the world, how many live in a country with a king, a queen or another monarch?
- `p.100-of-us.live-monarchy.sentence` — Japan has an emperor, and Canada shares the British king.
- `p.100-of-us.live-monarchy.stamp` — live in a country with a monarch

#### 196/375 · `work-short-week-gbr` · day 196 (16 Apr 2027), 571 (25 Apr 2028), 946 (5 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-short-week-gbr.q` — Of 100 workers in the United Kingdom, how many work less than 35 hours a week?
- `p.100-of-us.work-short-week-gbr.sentence` — The other 58 work 35 hours or more.
- `p.100-of-us.work-short-week-gbr.stamp` — workers in the United Kingdom work less than 35 hours a week

#### 197/375 · `health-tobacco-women` · day 197 (17 Apr 2027), 572 (26 Apr 2028), 947 (6 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.health-tobacco-women.q` — Of 100 women in the world, how many use tobacco?
- `p.100-of-us.health-tobacco-women.sentence` — Cigarettes, water pipes and chewing tobacco all count.
- `p.100-of-us.health-tobacco-women.stamp` — women in the world use tobacco

#### 198/375 · `home-largest-city-jpn` · day 198 (18 Apr 2027), 573 (27 Apr 2028), 948 (7 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-largest-city-jpn.q` — Of 100 people who live in towns and cities in Japan, how many live in Tokyo?
- `p.100-of-us.home-largest-city-jpn.sentence` — The towns around Tokyo are counted with it.
- `p.100-of-us.home-largest-city-jpn.stamp` — city people in Japan live in Tokyo

#### 199/375 · `teach-primary-tur` · day 199 (19 Apr 2027), 574 (28 Apr 2028), 949 (8 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.teach-primary-tur.q` — Of 100 primary-school teachers in Turkey, how many are women?
- `p.100-of-us.teach-primary-tur.sentence` — So about 34 are men.
- `p.100-of-us.teach-primary-tur.stamp` — primary-school teachers in Turkey are women

#### 200/375 · `home-city-lka` · day 200 (20 Apr 2027), 575 (29 Apr 2028), 950 (9 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-city-lka.q` — Of 100 people in Sri Lanka, how many live in a town or city?
- `p.100-of-us.home-city-lka.sentence` — The other 80 live in the countryside.
- `p.100-of-us.home-city-lka.stamp` — in Sri Lanka live in a town or city

#### 201/375 · `school-degree-irl` · day 201 (21 Apr 2027), 576 (30 Apr 2028), 951 (10 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.school-degree-irl.q` — Of 100 people in Ireland aged 25 or older, how many have a university degree?
- `p.100-of-us.school-degree-irl.sentence` — So about 58 do not.
- `p.100-of-us.school-degree-irl.stamp` — people in Ireland aged 25 or older have a university degree

#### 202/375 · `people-born-abroad-sgp` · day 202 (22 Apr 2027), 577 (1 May 2028), 952 (11 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-born-abroad-sgp.q` — Of 100 people in Singapore, how many were born in another country?
- `p.100-of-us.people-born-abroad-sgp.sentence` — In the whole world it is only about 4.
- `p.100-of-us.people-born-abroad-sgp.stamp` — people in Singapore were born in another country

#### 203/375 · `long-boys` · day 203 (23 Apr 2027), 578 (2 May 2028), 953 (12 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.long-boys.q` — Of 100 boys born today in the world, how many will live to 65?
- `p.100-of-us.long-boys.sentence` — Counted with today’s risks at every age.
- `p.100-of-us.long-boys.stamp` — boys born in the world will live to 65

#### 204/375 · `work-women-active-isl` · day 204 (24 Apr 2027), 579 (3 May 2028), 954 (13 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-women-active-isl.q` — Of 100 women in Iceland, how many have a job or are looking for one?
- `p.100-of-us.work-women-active-isl.sentence` — Women aged 15 or older. In the whole world it is about 49.
- `p.100-of-us.work-women-active-isl.stamp` — women in Iceland have a job or are looking for one

#### 205/375 · `work-industry-tur` · day 205 (25 Apr 2027), 580 (4 May 2028), 955 (14 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-industry-tur.q` — Of 100 workers in Turkey, how many work in industry, such as factories and construction?
- `p.100-of-us.work-industry-tur.sentence` — Industry means mining, factories, construction, and energy and water supply.
- `p.100-of-us.work-industry-tur.stamp` — workers in Turkey work in industry

#### 206/375 · `people-65-egy` · day 206 (26 Apr 2027), 581 (5 May 2028), 956 (15 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-65-egy.q` — Of 100 people in Egypt, how many are 65 or older?
- `p.100-of-us.people-65-egy.sentence` — The other 95 are younger than 65.
- `p.100-of-us.people-65-egy.stamp` — in Egypt are 65 or older

#### 207/375 · `health-food-per` · day 207 (27 Apr 2027), 582 (6 May 2028), 957 (16 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.health-food-per.q` — Of 100 people in Peru, how many cannot always count on enough good food?
- `p.100-of-us.health-food-per.sentence` — At some time in the year there was too little money for it.
- `p.100-of-us.health-food-per.stamp` — people in Peru cannot always count on enough good food

#### 208/375 · `work-managers-phl` · day 208 (28 Apr 2027), 583 (7 May 2028), 958 (17 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-managers-phl.q` — Of 100 managers in the Philippines, how many are women?
- `p.100-of-us.work-managers-phl.sentence` — Managers in the middle and at the top.
- `p.100-of-us.work-managers-phl.stamp` — managers in the Philippines are women

#### 209/375 · `work-short-week-usa` · day 209 (29 Apr 2027), 584 (8 May 2028), 959 (18 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-short-week-usa.q` — Of 100 workers in the United States, how many work less than 35 hours a week?
- `p.100-of-us.work-short-week-usa.sentence` — The other 73 work 35 hours or more.
- `p.100-of-us.work-short-week-usa.stamp` — workers in the United States work less than 35 hours a week

#### 210/375 · `teach-primary-chn` · day 210 (30 Apr 2027), 585 (9 May 2028), 960 (19 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.teach-primary-chn.q` — Of 100 primary-school teachers in China, how many are women?
- `p.100-of-us.teach-primary-chn.sentence` — So about 25 are men.
- `p.100-of-us.teach-primary-chn.stamp` — primary-school teachers in China are women

#### 211/375 · `people-children-tur` · day 211 (1 May 2027), 586 (10 May 2028), 961 (20 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-children-tur.q` — Of 100 people in Turkey, how many are children under 15?
- `p.100-of-us.people-children-tur.sentence` — That counts everyone from newborn babies to 14-year-olds.
- `p.100-of-us.people-children-tur.stamp` — in Turkey are children under 15

#### 212/375 · `live-three-biggest` · day 212 (2 May 2027), 587 (11 May 2028), 962 (21 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.live-three-biggest.q` — Of 100 people in the world, how many live in India, China or the United States?
- `p.100-of-us.live-three-biggest.sentence` — The three countries with the most people.
- `p.100-of-us.live-three-biggest.stamp` — live in India, China or the United States

#### 213/375 · `work-industry-gbr` · day 213 (3 May 2027), 588 (12 May 2028), 963 (22 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-industry-gbr.q` — Of 100 workers in the United Kingdom, how many work in industry, such as factories and construction?
- `p.100-of-us.work-industry-gbr.sentence` — Industry means mining, factories, construction, and energy and water supply.
- `p.100-of-us.work-industry-gbr.stamp` — workers in the United Kingdom work in industry

#### 214/375 · `home-largest-city-tur` · day 214 (4 May 2027), 589 (13 May 2028), 964 (23 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-largest-city-tur.q` — Of 100 people who live in towns and cities in Turkey, how many live in Istanbul?
- `p.100-of-us.home-largest-city-tur.sentence` — The towns around Istanbul are counted with it.
- `p.100-of-us.home-largest-city-tur.stamp` — city people in Turkey live in Istanbul

#### 215/375 · `people-born-abroad-qat` · day 215 (5 May 2027), 590 (14 May 2028), 965 (24 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-born-abroad-qat.q` — Of 100 people in Qatar, how many were born in another country?
- `p.100-of-us.people-born-abroad-qat.sentence` — In the whole world it is only about 4.
- `p.100-of-us.people-born-abroad-qat.stamp` — people in Qatar were born in another country

#### 216/375 · `work-youth-jobless-swe` · day 216 (6 May 2027), 591 (15 May 2028), 966 (25 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-youth-jobless-swe.q` — Of 100 young people in Sweden who want to work, how many have no job?
- `p.100-of-us.work-youth-jobless-swe.sentence` — Young means from 15 to 24. In the whole world it is about 13.
- `p.100-of-us.work-youth-jobless-swe.stamp` — young people in Sweden who want to work have no job

#### 217/375 · `children-africa` · day 217 (7 May 2027), 592 (16 May 2028), 967 (26 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.children-africa.q` — Of 100 children under 15 in the world, how many live in Africa?
- `p.100-of-us.children-africa.sentence` — Only about 19 of 100 people live there.
- `p.100-of-us.children-africa.stamp` — children under 15 live in Africa

#### 218/375 · `health-tobacco-men-bra` · day 218 (8 May 2027), 593 (17 May 2028), 968 (27 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.health-tobacco-men-bra.q` — Of 100 men in Brazil, how many use tobacco?
- `p.100-of-us.health-tobacco-men-bra.sentence` — In the whole world it is about 33.
- `p.100-of-us.health-tobacco-men-bra.stamp` — men in Brazil use tobacco

#### 219/375 · `long-boys-tur` · day 219 (9 May 2027), 594 (18 May 2028), 969 (28 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.long-boys-tur.q` — Of 100 boys born today in Turkey, how many will live to 65?
- `p.100-of-us.long-boys-tur.sentence` — Counted with today’s risks. In the whole world it is about 74.
- `p.100-of-us.long-boys-tur.stamp` — boys born in Turkey will live to 65

#### 220/375 · `work-self-ita` · day 220 (10 May 2027), 595 (19 May 2028), 970 (29 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-self-ita.q` — Of 100 workers in Italy, how many work for themselves?
- `p.100-of-us.work-self-ita.sentence` — That includes people who help in a family business or farm without a wage.
- `p.100-of-us.work-self-ita.stamp` — workers in Italy work for themselves

#### 221/375 · `home-big-city` · day 221 (11 May 2027), 596 (20 May 2028), 971 (30 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-big-city.q` — Of 100 people in the world, how many live in a city of more than a million people?
- `p.100-of-us.home-big-city.sentence` — The towns around a city are counted with it.
- `p.100-of-us.home-big-city.stamp` — people in the world live in a city of more than a million

#### 222/375 · `school-finished-ita` · day 222 (12 May 2027), 597 (21 May 2028), 972 (31 May 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.school-finished-ita.q` — Of 100 people in Italy aged 25 or older, how many finished secondary school?
- `p.100-of-us.school-finished-ita.sentence` — That is school up to about the age of 18.
- `p.100-of-us.school-finished-ita.stamp` — people in Italy aged 25 or older finished secondary school

#### 223/375 · `school-degree-fra` · day 223 (13 May 2027), 598 (22 May 2028), 973 (1 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.school-degree-fra.q` — Of 100 people in France aged 25 or older, how many have a university degree?
- `p.100-of-us.school-degree-fra.sentence` — So about 75 do not.
- `p.100-of-us.school-degree-fra.stamp` — people in France aged 25 or older have a university degree

#### 224/375 · `death-illness-nga` · day 224 (14 May 2027), 599 (23 May 2028), 974 (2 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.death-illness-nga.q` — Of 100 deaths in Nigeria, how many come from illnesses you cannot catch, such as heart disease?
- `p.100-of-us.death-illness-nga.sentence` — In the whole world it is about 74.
- `p.100-of-us.death-illness-nga.stamp` — deaths in Nigeria come from illnesses you cannot catch

#### 225/375 · `live-latin-america` · day 225 (15 May 2027), 600 (24 May 2028), 975 (3 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.live-latin-america.q` — Of 100 people in the world, how many live in Latin America or the Caribbean?
- `p.100-of-us.live-latin-america.sentence` — Brazil has the most people there, then Mexico.
- `p.100-of-us.live-latin-america.stamp` — live in Latin America or the Caribbean

#### 226/375 · `money-830-col` · day 226 (16 May 2027), 601 (25 May 2028), 976 (4 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.money-830-col.q` — Of 100 people in Colombia, how many live on less than 8.30 dollars a day?
- `p.100-of-us.money-830-col.sentence` — The dollars are adjusted for what money can buy there.
- `p.100-of-us.money-830-col.stamp` — people in Colombia live on less than 8.30 dollars a day

#### 227/375 · `health-tobacco-men-tur` · day 227 (17 May 2027), 602 (26 May 2028), 977 (5 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.health-tobacco-men-tur.q` — Of 100 men in Turkey, how many use tobacco?
- `p.100-of-us.health-tobacco-men-tur.sentence` — In the whole world it is about 33.
- `p.100-of-us.health-tobacco-men-tur.stamp` — men in Turkey use tobacco

#### 228/375 · `people-born-abroad-usa` · day 228 (18 May 2027), 603 (27 May 2028), 978 (6 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-born-abroad-usa.q` — Of 100 people in the United States, how many were born in another country?
- `p.100-of-us.people-born-abroad-usa.sentence` — In the whole world it is only about 4.
- `p.100-of-us.people-born-abroad-usa.stamp` — people in the United States were born in another country

#### 229/375 · `old-china` · day 229 (19 May 2027), 604 (28 May 2028), 979 (7 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.old-china.q` — Of 100 people in the world aged 65 or older, how many live in China?
- `p.100-of-us.old-china.sentence` — About 17 of 100 people of all ages live there.
- `p.100-of-us.old-china.stamp` — people aged 65 or older live in China

#### 230/375 · `teach-primary-sen` · day 230 (20 May 2027), 605 (29 May 2028), 980 (8 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.teach-primary-sen.q` — Of 100 primary-school teachers in Senegal, how many are women?
- `p.100-of-us.teach-primary-sen.sentence` — So about 64 are men.
- `p.100-of-us.teach-primary-sen.stamp` — primary-school teachers in Senegal are women

#### 231/375 · `people-ministers-fin` · day 231 (21 May 2027), 606 (30 May 2028), 981 (9 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-ministers-fin.q` — Of 100 government ministers in Finland, how many are women?
- `p.100-of-us.people-ministers-fin.sentence` — Counted in 2025. In the whole world it is about 22.
- `p.100-of-us.people-ministers-fin.stamp` — government ministers in Finland are women

#### 232/375 · `live-spanish` · day 232 (22 May 2027), 607 (31 May 2028), 982 (10 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.live-spanish.q` — Of 100 people in the world, how many live in a country where Spanish is an official language?
- `p.100-of-us.live-spanish.sentence` — Mexico has the most people of these countries.
- `p.100-of-us.live-spanish.stamp` — live where Spanish is an official language

#### 233/375 · `work-women-active-tur` · day 233 (23 May 2027), 608 (1 Jun 2028), 983 (11 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-women-active-tur.q` — Of 100 women in Turkey, how many have a job or are looking for one?
- `p.100-of-us.work-women-active-tur.sentence` — Women aged 15 or older. In the whole world it is about 49.
- `p.100-of-us.work-women-active-tur.stamp` — women in Turkey have a job or are looking for one

#### 234/375 · `money-account-phl` · day 234 (24 May 2027), 609 (2 Jun 2028), 984 (12 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.money-account-phl.q` — Of 100 adults in the Philippines, how many have a bank or mobile-money account?
- `p.100-of-us.money-account-phl.sentence` — A mobile-money account lives on a phone, with no bank branch needed.
- `p.100-of-us.money-account-phl.stamp` — adults in the Philippines have a bank or mobile-money account

#### 235/375 · `work-youth-jobless` · day 235 (25 May 2027), 610 (3 Jun 2028), 985 (13 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-youth-jobless.q` — Of 100 young people in the world who want to work, how many have no job?
- `p.100-of-us.work-youth-jobless.sentence` — Young means from 15 to 24.
- `p.100-of-us.work-youth-jobless.stamp` — young people in the world who want to work have no job

#### 236/375 · `school-degree-bra` · day 236 (26 May 2027), 611 (4 Jun 2028), 986 (14 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.school-degree-bra.q` — Of 100 people in Brazil aged 25 or older, how many have a university degree?
- `p.100-of-us.school-degree-bra.sentence` — So about 83 do not.
- `p.100-of-us.school-degree-bra.stamp` — people in Brazil aged 25 or older have a university degree

#### 237/375 · `internet-china` · day 237 (27 May 2027), 612 (5 Jun 2028), 987 (15 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.internet-china.q` — Of 100 people in the world who use the internet, how many live in China?
- `p.100-of-us.internet-china.sentence` — No country has more internet users.
- `p.100-of-us.internet-china.stamp` — internet users live in China

#### 238/375 · `school-finished-usa` · day 238 (28 May 2027), 613 (6 Jun 2028), 988 (16 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.school-finished-usa.q` — Of 100 people in the United States aged 25 or older, how many finished secondary school?
- `p.100-of-us.school-finished-usa.sentence` — That is school up to about the age of 18.
- `p.100-of-us.school-finished-usa.stamp` — people in the United States aged 25 or older finished secondary school

#### 239/375 · `long-girls-nga` · day 239 (29 May 2027), 614 (7 Jun 2028), 989 (17 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.long-girls-nga.q` — Of 100 girls born today in Nigeria, how many will live to 65?
- `p.100-of-us.long-girls-nga.sentence` — Counted with today’s risks. In the whole world it is about 83.
- `p.100-of-us.long-girls-nga.stamp` — girls born in Nigeria will live to 65

#### 240/375 · `dark-south-of-sahara` · day 240 (30 May 2027), 615 (8 Jun 2028), 990 (18 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.dark-south-of-sahara.q` — Of 100 people in the world without electricity at home, how many live in Africa south of the Sahara?
- `p.100-of-us.dark-south-of-sahara.sentence` — Only about 16 of 100 people live there.
- `p.100-of-us.dark-south-of-sahara.stamp` — people without electricity live in Africa south of the Sahara

#### 241/375 · `home-largest-city-per` · day 241 (31 May 2027), 616 (9 Jun 2028), 991 (19 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-largest-city-per.q` — Of 100 people who live in towns and cities in Peru, how many live in Lima?
- `p.100-of-us.home-largest-city-per.sentence` — The towns around Lima are counted with it.
- `p.100-of-us.home-largest-city-per.stamp` — city people in Peru live in Lima

#### 242/375 · `school-read-eth` · day 242 (1 Jun 2027), 617 (10 Jun 2028), 992 (20 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.school-read-eth.q` — Of 100 adults in Ethiopia, how many can read and write?
- `p.100-of-us.school-read-eth.sentence` — Adults here means everyone aged 15 or older.
- `p.100-of-us.school-read-eth.stamp` — adults in Ethiopia can read and write

#### 243/375 · `people-born-abroad-aus` · day 243 (2 Jun 2027), 618 (11 Jun 2028), 993 (21 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-born-abroad-aus.q` — Of 100 people in Australia, how many were born in another country?
- `p.100-of-us.people-born-abroad-aus.sentence` — In the whole world it is only about 4.
- `p.100-of-us.people-born-abroad-aus.stamp` — people in Australia were born in another country

#### 244/375 · `work-managers-jpn` · day 244 (3 Jun 2027), 619 (12 Jun 2028), 994 (22 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-managers-jpn.q` — Of 100 managers in Japan, how many are women?
- `p.100-of-us.work-managers-jpn.sentence` — Managers in the middle and at the top.
- `p.100-of-us.work-managers-jpn.stamp` — managers in Japan are women

#### 245/375 · `people-ministers-tur` · day 245 (4 Jun 2027), 620 (13 Jun 2028), 995 (23 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-ministers-tur.q` — Of 100 government ministers in Turkey, how many are women?
- `p.100-of-us.people-ministers-tur.sentence` — Counted in 2025. In the whole world it is about 22.
- `p.100-of-us.people-ministers-tur.stamp` — government ministers in Turkey are women

#### 246/375 · `youth-neither-bra` · day 246 (5 Jun 2027), 621 (14 Jun 2028), 996 (24 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.youth-neither-bra.q` — Of 100 young people in Brazil, how many are not at school, at work or in training?
- `p.100-of-us.youth-neither-bra.sentence` — Young means from 15 to 24.
- `p.100-of-us.youth-neither-bra.stamp` — young people in Brazil are not at school, at work or in training

#### 247/375 · `home-internet-tur` · day 247 (6 Jun 2027), 622 (15 Jun 2028), 997 (25 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-internet-tur.q` — Of 100 people in Turkey, how many use the internet?
- `p.100-of-us.home-internet-tur.sentence` — The other 10 have not been online in the last three months.
- `p.100-of-us.home-internet-tur.stamp` — in Turkey use the internet

#### 248/375 · `money-830-bra` · day 248 (7 Jun 2027), 623 (16 Jun 2028), 998 (26 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.money-830-bra.q` — Of 100 people in Brazil, how many live on less than 8.30 dollars a day?
- `p.100-of-us.money-830-bra.sentence` — The dollars are adjusted for what money can buy there.
- `p.100-of-us.money-830-bra.stamp` — people in Brazil live on less than 8.30 dollars a day

#### 249/375 · `long-boys-usa` · day 249 (8 Jun 2027), 624 (17 Jun 2028), 999 (27 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.long-boys-usa.q` — Of 100 boys born today in the United States, how many will live to 65?
- `p.100-of-us.long-boys-usa.sentence` — Counted with today’s risks. In the whole world it is about 74.
- `p.100-of-us.long-boys-usa.stamp` — boys born in the United States will live to 65

#### 250/375 · `work-services-ind` · day 250 (9 Jun 2027), 625 (18 Jun 2028), 1000 (28 Jun 2029) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-services-ind.q` — Of 100 workers in India, how many work in services, such as shops, schools and offices?
- `p.100-of-us.work-services-ind.sentence` — Services cover trade, transport, hotels, teaching, health care and office work.
- `p.100-of-us.work-services-ind.stamp` — workers in India work in services

#### 251/375 · `work-farming-tha` · day 251 (10 Jun 2027), 626 (19 Jun 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-farming-tha.q` — Of 100 workers in Thailand, how many work in farming?
- `p.100-of-us.work-farming-tha.sentence` — Farming here also covers forestry and fishing.
- `p.100-of-us.work-farming-tha.stamp` — workers in Thailand work in farming

#### 252/375 · `work-managers-ita` · day 252 (11 Jun 2027), 627 (20 Jun 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-managers-ita.q` — Of 100 managers in Italy, how many are women?
- `p.100-of-us.work-managers-ita.sentence` — Managers in the middle and at the top.
- `p.100-of-us.work-managers-ita.stamp` — managers in Italy are women

#### 253/375 · `work-short-week-deu` · day 253 (12 Jun 2027), 628 (21 Jun 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-short-week-deu.q` — Of 100 workers in Germany, how many work less than 35 hours a week?
- `p.100-of-us.work-short-week-deu.sentence` — The other 56 work 35 hours or more.
- `p.100-of-us.work-short-week-deu.stamp` — workers in Germany work less than 35 hours a week

#### 254/375 · `home-city-usa` · day 254 (13 Jun 2027), 629 (22 Jun 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-city-usa.q` — Of 100 people in the United States, how many live in a town or city?
- `p.100-of-us.home-city-usa.sentence` — The other 20 live in the countryside.
- `p.100-of-us.home-city-usa.stamp` — in the United States live in a town or city

#### 255/375 · `people-children-fra` · day 255 (14 Jun 2027), 630 (23 Jun 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-children-fra.q` — Of 100 people in France, how many are children under 15?
- `p.100-of-us.people-children-fra.sentence` — That counts everyone from newborn babies to 14-year-olds.
- `p.100-of-us.people-children-fra.stamp` — in France are children under 15

#### 256/375 · `work-youth-jobless-zaf` · day 256 (15 Jun 2027), 631 (24 Jun 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-youth-jobless-zaf.q` — Of 100 young people in South Africa who want to work, how many have no job?
- `p.100-of-us.work-youth-jobless-zaf.sentence` — Young means from 15 to 24. In the whole world it is about 13.
- `p.100-of-us.work-youth-jobless-zaf.stamp` — young people in South Africa who want to work have no job

#### 257/375 · `poor-south-of-sahara` · day 257 (16 Jun 2027), 632 (25 Jun 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.poor-south-of-sahara.q` — Of 100 people in the world who live on less than 3 dollars a day, how many live in Africa south of the Sahara?
- `p.100-of-us.poor-south-of-sahara.sentence` — The dollars are adjusted for what money can buy in each country.
- `p.100-of-us.poor-south-of-sahara.stamp` — people with less than 3 dollars a day live in Africa south of the Sahara

#### 258/375 · `teach-university-gbr` · day 258 (17 Jun 2027), 633 (26 Jun 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.teach-university-gbr.q` — Of 100 university teachers in the United Kingdom, how many are women?
- `p.100-of-us.teach-university-gbr.sentence` — So about 52 are men.
- `p.100-of-us.teach-university-gbr.stamp` — university teachers in the United Kingdom are women

#### 259/375 · `school-finished-tur` · day 259 (18 Jun 2027), 634 (27 Jun 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.school-finished-tur.q` — Of 100 people in Turkey aged 25 or older, how many finished secondary school?
- `p.100-of-us.school-finished-tur.sentence` — That is school up to about the age of 18.
- `p.100-of-us.school-finished-tur.stamp` — people in Turkey aged 25 or older finished secondary school

#### 260/375 · `home-big-city-ind` · day 260 (19 Jun 2027), 635 (28 Jun 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-big-city-ind.q` — Of 100 people in India, how many live in a city of more than a million people?
- `p.100-of-us.home-big-city-ind.sentence` — The towns around a city are counted with it.
- `p.100-of-us.home-big-city-ind.stamp` — people in India live in a city of more than a million

#### 261/375 · `teach-secondary` · day 261 (20 Jun 2027), 636 (29 Jun 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.teach-secondary.q` — Of 100 secondary-school teachers in the world, how many are women?
- `p.100-of-us.teach-secondary.sentence` — So about 44 are men.
- `p.100-of-us.teach-secondary.stamp` — secondary-school teachers in the world are women

#### 262/375 · `countryside-india` · day 262 (21 Jun 2027), 637 (30 Jun 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.countryside-india.q` — Of 100 people in the world who live in the countryside, how many live in India?
- `p.100-of-us.countryside-india.sentence` — In India itself, about 64 of 100 people live in the countryside.
- `p.100-of-us.countryside-india.stamp` — people in the countryside live in India

#### 263/375 · `home-soap-eth` · day 263 (22 Jun 2027), 638 (1 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-soap-eth.q` — Of 100 people in Ethiopia, how many have soap and water at home to wash their hands?
- `p.100-of-us.home-soap-eth.sentence` — So about 94 do not.
- `p.100-of-us.home-soap-eth.stamp` — people in Ethiopia have soap and water at home

#### 264/375 · `health-food-ken` · day 264 (23 Jun 2027), 639 (2 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.health-food-ken.q` — Of 100 people in Kenya, how many cannot always count on enough good food?
- `p.100-of-us.health-food-ken.sentence` — At some time in the year there was too little money for it.
- `p.100-of-us.health-food-ken.stamp` — people in Kenya cannot always count on enough good food

#### 265/375 · `work-farming-tur` · day 265 (24 Jun 2027), 640 (3 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-farming-tur.q` — Of 100 workers in Turkey, how many work in farming?
- `p.100-of-us.work-farming-tur.sentence` — Farming here also covers forestry and fishing.
- `p.100-of-us.work-farming-tur.stamp` — workers in Turkey work in farming

#### 266/375 · `health-tobacco-women-fra` · day 266 (25 Jun 2027), 641 (4 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.health-tobacco-women-fra.q` — Of 100 women in France, how many use tobacco?
- `p.100-of-us.health-tobacco-women-fra.sentence` — In the whole world it is about 7.
- `p.100-of-us.health-tobacco-women-fra.stamp` — women in France use tobacco

#### 267/375 · `live-no-coast` · day 267 (26 Jun 2027), 642 (5 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.live-no-coast.q` — Of 100 people in the world, how many live in a country without a sea coast?
- `p.100-of-us.live-no-coast.sentence` — Ethiopia has the most people of these countries.
- `p.100-of-us.live-no-coast.stamp` — live in a country without a sea coast

#### 268/375 · `work-short-week-tur` · day 268 (27 Jun 2027), 643 (6 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-short-week-tur.q` — Of 100 workers in Turkey, how many work less than 35 hours a week?
- `p.100-of-us.work-short-week-tur.sentence` — The other 76 work 35 hours or more.
- `p.100-of-us.work-short-week-tur.stamp` — workers in Turkey work less than 35 hours a week

#### 269/375 · `home-largest-city-gbr` · day 269 (28 Jun 2027), 644 (7 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-largest-city-gbr.q` — Of 100 people who live in towns and cities in the United Kingdom, how many live in London?
- `p.100-of-us.home-largest-city-gbr.sentence` — The towns around London are counted with it.
- `p.100-of-us.home-largest-city-gbr.stamp` — city people in the United Kingdom live in London

#### 270/375 · `home-internet-bgd` · day 270 (29 Jun 2027), 645 (8 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-internet-bgd.q` — Of 100 people in Bangladesh, how many use the internet?
- `p.100-of-us.home-internet-bgd.sentence` — The other 47 have not been online in the last three months.
- `p.100-of-us.home-internet-bgd.stamp` — in Bangladesh use the internet

#### 271/375 · `work-managers-ind` · day 271 (30 Jun 2027), 646 (9 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-managers-ind.q` — Of 100 managers in India, how many are women?
- `p.100-of-us.work-managers-ind.sentence` — Managers in the middle and at the top.
- `p.100-of-us.work-managers-ind.stamp` — managers in India are women

#### 272/375 · `health-food-usa` · day 272 (1 Jul 2027), 647 (10 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.health-food-usa.q` — Of 100 people in the United States, how many cannot always count on enough good food?
- `p.100-of-us.health-food-usa.sentence` — At some time in the year there was too little money for it.
- `p.100-of-us.health-food-usa.stamp` — people in the United States cannot always count on enough good food

#### 273/375 · `home-city-ita` · day 273 (2 Jul 2027), 648 (11 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-city-ita.q` — Of 100 people in Italy, how many live in a town or city?
- `p.100-of-us.home-city-ita.sentence` — The other 30 live in the countryside.
- `p.100-of-us.home-city-ita.stamp` — in Italy live in a town or city

#### 274/375 · `health-diabetes-egy` · day 274 (3 Jul 2027), 649 (12 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.health-diabetes-egy.q` — Of 100 adults in Egypt, how many have diabetes?
- `p.100-of-us.health-diabetes-egy.sentence` — In the whole world it is about 11.
- `p.100-of-us.health-diabetes-egy.stamp` — adults in Egypt have diabetes

#### 275/375 · `school-finished-gbr` · day 275 (4 Jul 2027), 650 (13 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.school-finished-gbr.q` — Of 100 people in the United Kingdom aged 25 or older, how many finished secondary school?
- `p.100-of-us.school-finished-gbr.sentence` — That is school up to about the age of 18.
- `p.100-of-us.school-finished-gbr.stamp` — people in the United Kingdom aged 25 or older finished secondary school

#### 276/375 · `youth-neither-ind` · day 276 (5 Jul 2027), 651 (14 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.youth-neither-ind.q` — Of 100 young people in India, how many are not at school, at work or in training?
- `p.100-of-us.youth-neither-ind.sentence` — Young means from 15 to 24.
- `p.100-of-us.youth-neither-ind.stamp` — young people in India are not at school, at work or in training

#### 277/375 · `work-managers-usa` · day 277 (6 Jul 2027), 652 (15 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-managers-usa.q` — Of 100 managers in the United States, how many are women?
- `p.100-of-us.work-managers-usa.sentence` — Managers in the middle and at the top.
- `p.100-of-us.work-managers-usa.stamp` — managers in the United States are women

#### 278/375 · `home-big-city-tur` · day 278 (7 Jul 2027), 653 (16 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-big-city-tur.q` — Of 100 people in Turkey, how many live in a city of more than a million people?
- `p.100-of-us.home-big-city-tur.sentence` — The towns around a city are counted with it.
- `p.100-of-us.home-big-city-tur.stamp` — people in Turkey live in a city of more than a million

#### 279/375 · `health-tobacco-men` · day 279 (8 Jul 2027), 654 (17 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.health-tobacco-men.q` — Of 100 men in the world, how many use tobacco?
- `p.100-of-us.health-tobacco-men.sentence` — Cigarettes, water pipes and chewing tobacco all count.
- `p.100-of-us.health-tobacco-men.stamp` — men in the world use tobacco

#### 280/375 · `people-children-ita` · day 280 (9 Jul 2027), 655 (18 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-children-ita.q` — Of 100 people in Italy, how many are children under 15?
- `p.100-of-us.people-children-ita.sentence` — That counts everyone from newborn babies to 14-year-olds.
- `p.100-of-us.people-children-ita.stamp` — in Italy are children under 15

#### 281/375 · `work-women-active-mdg` · day 281 (10 Jul 2027), 656 (19 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-women-active-mdg.q` — Of 100 women in Madagascar, how many have a job or are looking for one?
- `p.100-of-us.work-women-active-mdg.sentence` — Women aged 15 or older. In the whole world it is about 49.
- `p.100-of-us.work-women-active-mdg.stamp` — women in Madagascar have a job or are looking for one

#### 282/375 · `home-internet-ita` · day 282 (11 Jul 2027), 657 (20 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-internet-ita.q` — Of 100 people in Italy, how many use the internet?
- `p.100-of-us.home-internet-ita.sentence` — The other 10 have not been online in the last three months.
- `p.100-of-us.home-internet-ita.stamp` — in Italy use the internet

#### 283/375 · `teach-university-phl` · day 283 (12 Jul 2027), 658 (21 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.teach-university-phl.q` — Of 100 university teachers in the Philippines, how many are women?
- `p.100-of-us.teach-university-phl.sentence` — So about 49 are men.
- `p.100-of-us.teach-university-phl.stamp` — university teachers in the Philippines are women

#### 284/375 · `internet-india` · day 284 (13 Jul 2027), 659 (22 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.internet-india.q` — Of 100 people in the world who use the internet, how many live in India?
- `p.100-of-us.internet-india.sentence` — Only China has more internet users.
- `p.100-of-us.internet-india.stamp` — internet users live in India

#### 285/375 · `home-largest-city-tha` · day 285 (14 Jul 2027), 660 (23 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-largest-city-tha.q` — Of 100 people who live in towns and cities in Thailand, how many live in Bangkok?
- `p.100-of-us.home-largest-city-tha.sentence` — The towns around Bangkok are counted with it.
- `p.100-of-us.home-largest-city-tha.stamp` — city people in Thailand live in Bangkok

#### 286/375 · `long-girls` · day 286 (15 Jul 2027), 661 (24 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.long-girls.q` — Of 100 girls born today in the world, how many will live to 65?
- `p.100-of-us.long-girls.sentence` — Counted with today’s risks at every age.
- `p.100-of-us.long-girls.stamp` — girls born in the world will live to 65

#### 287/375 · `babies-africa` · day 287 (16 Jul 2027), 662 (25 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.babies-africa.q` — Of 100 babies born in the world, how many are born in Africa?
- `p.100-of-us.babies-africa.sentence` — Only about 19 of 100 people live there.
- `p.100-of-us.babies-africa.stamp` — babies are born in Africa

#### 288/375 · `money-830` · day 288 (17 Jul 2027), 663 (26 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.money-830.q` — Of 100 people in the world, how many live on less than 8.30 dollars a day?
- `p.100-of-us.money-830.sentence` — The dollars are adjusted for what money can buy in each country.
- `p.100-of-us.money-830.stamp` — people in the world live on less than 8.30 dollars a day

#### 289/375 · `school-degree-ita` · day 289 (18 Jul 2027), 664 (27 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.school-degree-ita.q` — Of 100 people in Italy aged 25 or older, how many have a university degree?
- `p.100-of-us.school-degree-ita.sentence` — So about 82 do not.
- `p.100-of-us.school-degree-ita.stamp` — people in Italy aged 25 or older have a university degree

#### 290/375 · `home-big-city-aus` · day 290 (19 Jul 2027), 665 (28 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-big-city-aus.q` — Of 100 people in Australia, how many live in a city of more than a million people?
- `p.100-of-us.home-big-city-aus.sentence` — The towns around a city are counted with it.
- `p.100-of-us.home-big-city-aus.stamp` — people in Australia live in a city of more than a million

#### 291/375 · `work-boss-bra` · day 291 (20 Jul 2027), 666 (29 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-boss-bra.q` — Of 100 companies in Brazil, how many have a woman as the top boss?
- `p.100-of-us.work-boss-bra.sentence` — Companies with at least five workers. In the whole world it is about 20.
- `p.100-of-us.work-boss-bra.stamp` — companies in Brazil have a woman as the top boss

#### 292/375 · `live-g7` · day 292 (21 Jul 2027), 667 (30 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.live-g7.q` — Of 100 people in the world, how many live in one of the G7 countries?
- `p.100-of-us.live-g7.sentence` — The United States, Canada, the United Kingdom, France, Germany, Italy and Japan.
- `p.100-of-us.live-g7.stamp` — live in a G7 country

#### 293/375 · `people-parliament-usa` · day 293 (22 Jul 2027), 668 (31 Jul 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-parliament-usa.q` — Of 100 members of parliament in the United States, how many are women?
- `p.100-of-us.people-parliament-usa.sentence` — So men hold about 71 of every 100 seats in its lower or only house.
- `p.100-of-us.people-parliament-usa.stamp` — members of parliament in the United States are women

#### 294/375 · `home-internet-phl` · day 294 (23 Jul 2027), 669 (1 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-internet-phl.q` — Of 100 people in the Philippines, how many use the internet?
- `p.100-of-us.home-internet-phl.sentence` — The other 33 have not been online in the last three months.
- `p.100-of-us.home-internet-phl.stamp` — in the Philippines use the internet

#### 295/375 · `work-youth-jobless-esp` · day 295 (24 Jul 2027), 670 (2 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-youth-jobless-esp.q` — Of 100 young people in Spain who want to work, how many have no job?
- `p.100-of-us.work-youth-jobless-esp.sentence` — Young means from 15 to 24. In the whole world it is about 13.
- `p.100-of-us.work-youth-jobless-esp.stamp` — young people in Spain who want to work have no job

#### 296/375 · `work-farming-pol` · day 296 (25 Jul 2027), 671 (3 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-farming-pol.q` — Of 100 workers in Poland, how many work in farming?
- `p.100-of-us.work-farming-pol.sentence` — Farming here also covers forestry and fishing.
- `p.100-of-us.work-farming-pol.stamp` — workers in Poland work in farming

#### 297/375 · `old-europe` · day 297 (26 Jul 2027), 672 (4 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.old-europe.q` — Of 100 people in the world aged 65 or older, how many live in Europe?
- `p.100-of-us.old-europe.sentence` — Only about 9 of 100 people of all ages live there.
- `p.100-of-us.old-europe.stamp` — people aged 65 or older live in Europe

#### 298/375 · `people-born-abroad-swe` · day 298 (27 Jul 2027), 673 (5 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-born-abroad-swe.q` — Of 100 people in Sweden, how many were born in another country?
- `p.100-of-us.people-born-abroad-swe.sentence` — In the whole world it is only about 4.
- `p.100-of-us.people-born-abroad-swe.stamp` — people in Sweden were born in another country

#### 299/375 · `death-injury-tur` · day 299 (28 Jul 2027), 674 (6 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.death-injury-tur.q` — Of 100 deaths in Turkey, how many come from an injury, such as a road accident or a fall?
- `p.100-of-us.death-injury-tur.sentence` — In the whole world it is about 8.
- `p.100-of-us.death-injury-tur.stamp` — deaths in Turkey come from an injury

#### 300/375 · `school-read-tza` · day 300 (29 Jul 2027), 675 (7 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.school-read-tza.q` — Of 100 adults in Tanzania, how many can read and write?
- `p.100-of-us.school-read-tza.sentence` — Adults here means everyone aged 15 or older.
- `p.100-of-us.school-read-tza.stamp` — adults in Tanzania can read and write

#### 301/375 · `work-women-active` · day 301 (30 Jul 2027), 676 (8 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-women-active.q` — Of 100 women in the world, how many have a job or are looking for one?
- `p.100-of-us.work-women-active.sentence` — Women aged 15 or older. For men it is about 73.
- `p.100-of-us.work-women-active.stamp` — women in the world have a job or are looking for one

#### 302/375 · `work-youth-jobless-deu` · day 302 (31 Jul 2027), 677 (9 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-youth-jobless-deu.q` — Of 100 young people in Germany who want to work, how many have no job?
- `p.100-of-us.work-youth-jobless-deu.sentence` — Young means from 15 to 24. In the whole world it is about 13.
- `p.100-of-us.work-youth-jobless-deu.stamp` — young people in Germany who want to work have no job

#### 303/375 · `work-services-usa` · day 303 (1 Aug 2027), 678 (10 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-services-usa.q` — Of 100 workers in the United States, how many work in services, such as shops, schools and offices?
- `p.100-of-us.work-services-usa.sentence` — Services cover trade, transport, hotels, teaching, health care and office work.
- `p.100-of-us.work-services-usa.stamp` — workers in the United States work in services

#### 304/375 · `city-china` · day 304 (2 Aug 2027), 679 (11 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.city-china.q` — Of 100 people in the world who live in towns and cities, how many live in China?
- `p.100-of-us.city-china.sentence` — No country has more city people.
- `p.100-of-us.city-china.stamp` — city people live in China

#### 305/375 · `school-degree-ind` · day 305 (3 Aug 2027), 680 (12 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.school-degree-ind.q` — Of 100 people in India aged 25 or older, how many have a university degree?
- `p.100-of-us.school-degree-ind.sentence` — So about 85 do not.
- `p.100-of-us.school-degree-ind.stamp` — people in India aged 25 or older have a university degree

#### 306/375 · `teach-secondary-rus` · day 306 (4 Aug 2027), 681 (13 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.teach-secondary-rus.q` — Of 100 secondary-school teachers in Russia, how many are women?
- `p.100-of-us.teach-secondary-rus.sentence` — So about 15 are men.
- `p.100-of-us.teach-secondary-rus.stamp` — secondary-school teachers in Russia are women

#### 307/375 · `live-commonwealth` · day 307 (5 Aug 2027), 682 (14 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.live-commonwealth.q` — Of 100 people in the world, how many live in a country of the Commonwealth?
- `p.100-of-us.live-commonwealth.sentence` — It has 56 countries, most of them once ruled by Britain. India is the biggest.
- `p.100-of-us.live-commonwealth.stamp` — live in the Commonwealth

#### 308/375 · `work-self-grc` · day 308 (6 Aug 2027), 683 (15 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-self-grc.q` — Of 100 workers in Greece, how many work for themselves?
- `p.100-of-us.work-self-grc.sentence` — That includes people who help in a family business or farm without a wage.
- `p.100-of-us.work-self-grc.stamp` — workers in Greece work for themselves

#### 309/375 · `teach-university-ita` · day 309 (7 Aug 2027), 684 (16 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.teach-university-ita.q` — Of 100 university teachers in Italy, how many are women?
- `p.100-of-us.teach-university-ita.sentence` — So about 60 are men.
- `p.100-of-us.teach-university-ita.stamp` — university teachers in Italy are women

#### 310/375 · `long-girls-rus` · day 310 (8 Aug 2027), 685 (17 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.long-girls-rus.q` — Of 100 girls born today in Russia, how many will live to 65?
- `p.100-of-us.long-girls-rus.sentence` — Counted with today’s risks. In the whole world it is about 83.
- `p.100-of-us.long-girls-rus.stamp` — girls born in Russia will live to 65

#### 311/375 · `work-boss-kor` · day 311 (9 Aug 2027), 686 (18 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-boss-kor.q` — Of 100 companies in South Korea, how many have a woman as the top boss?
- `p.100-of-us.work-boss-kor.sentence` — Companies with at least five workers. In the whole world it is about 20.
- `p.100-of-us.work-boss-kor.stamp` — companies in South Korea have a woman as the top boss

#### 312/375 · `work-women-active-ind` · day 312 (10 Aug 2027), 687 (19 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-women-active-ind.q` — Of 100 women in India, how many have a job or are looking for one?
- `p.100-of-us.work-women-active-ind.sentence` — Women aged 15 or older. In the whole world it is about 49.
- `p.100-of-us.work-women-active-ind.stamp` — women in India have a job or are looking for one

#### 313/375 · `school-read-sen` · day 313 (11 Aug 2027), 688 (20 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.school-read-sen.q` — Of 100 adults in Senegal, how many can read and write?
- `p.100-of-us.school-read-sen.sentence` — Adults here means everyone aged 15 or older.
- `p.100-of-us.school-read-sen.stamp` — adults in Senegal can read and write

#### 314/375 · `death-illness-egy` · day 314 (12 Aug 2027), 689 (21 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.death-illness-egy.q` — Of 100 deaths in Egypt, how many come from illnesses you cannot catch, such as heart disease?
- `p.100-of-us.death-illness-egy.sentence` — In the whole world it is about 74.
- `p.100-of-us.death-illness-egy.stamp` — deaths in Egypt come from illnesses you cannot catch

#### 315/375 · `home-internet-cod` · day 315 (13 Aug 2027), 690 (22 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-internet-cod.q` — Of 100 people in the Democratic Republic of the Congo, how many use the internet?
- `p.100-of-us.home-internet-cod.sentence` — The other 80 have not been online in the last three months.
- `p.100-of-us.home-internet-cod.stamp` — in the Democratic Republic of the Congo use the internet

#### 316/375 · `school-degree-usa` · day 316 (14 Aug 2027), 691 (23 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.school-degree-usa.q` — Of 100 people in the United States aged 25 or older, how many have a university degree?
- `p.100-of-us.school-degree-usa.sentence` — So about 61 do not.
- `p.100-of-us.school-degree-usa.stamp` — people in the United States aged 25 or older have a university degree

#### 317/375 · `health-tobacco-men-idn` · day 317 (15 Aug 2027), 692 (24 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.health-tobacco-men-idn.q` — Of 100 men in Indonesia, how many use tobacco?
- `p.100-of-us.health-tobacco-men-idn.sentence` — In the whole world it is about 33.
- `p.100-of-us.health-tobacco-men-idn.stamp` — men in Indonesia use tobacco

#### 318/375 · `home-largest-city-egy` · day 318 (16 Aug 2027), 693 (25 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-largest-city-egy.q` — Of 100 people who live in towns and cities in Egypt, how many live in Cairo?
- `p.100-of-us.home-largest-city-egy.sentence` — The towns around Cairo are counted with it.
- `p.100-of-us.home-largest-city-egy.stamp` — city people in Egypt live in Cairo

#### 319/375 · `live-mediterranean` · day 319 (17 Aug 2027), 694 (26 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.live-mediterranean.q` — Of 100 people in the world, how many live in a country on the Mediterranean Sea?
- `p.100-of-us.live-mediterranean.sentence` — Egypt, Turkey and France have the most people of these countries.
- `p.100-of-us.live-mediterranean.stamp` — live in a country on the Mediterranean

#### 320/375 · `people-parliament-ita` · day 320 (18 Aug 2027), 695 (27 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-parliament-ita.q` — Of 100 members of parliament in Italy, how many are women?
- `p.100-of-us.people-parliament-ita.sentence` — So men hold about 67 of every 100 seats in its lower or only house.
- `p.100-of-us.people-parliament-ita.stamp` — members of parliament in Italy are women

#### 321/375 · `work-boss-tha` · day 321 (19 Aug 2027), 696 (28 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-boss-tha.q` — Of 100 companies in Thailand, how many have a woman as the top boss?
- `p.100-of-us.work-boss-tha.sentence` — Companies with at least five workers. In the whole world it is about 20.
- `p.100-of-us.work-boss-tha.stamp` — companies in Thailand have a woman as the top boss

#### 322/375 · `home-cooking-mex` · day 322 (20 Aug 2027), 697 (29 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-cooking-mex.q` — Of 100 people in Mexico, how many cook with clean fuel, such as gas or electricity?
- `p.100-of-us.home-cooking-mex.sentence` — The other 12 cook with fuels like wood, charcoal or coal.
- `p.100-of-us.home-cooking-mex.stamp` — in Mexico cook with clean fuel

#### 323/375 · `people-65-grc` · day 323 (21 Aug 2027), 698 (30 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-65-grc.q` — Of 100 people in Greece, how many are 65 or older?
- `p.100-of-us.people-65-grc.sentence` — The other 76 are younger than 65.
- `p.100-of-us.people-65-grc.stamp` — in Greece are 65 or older

#### 324/375 · `health-diabetes` · day 324 (22 Aug 2027), 699 (31 Aug 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.health-diabetes.q` — Of 100 adults in the world, how many have diabetes?
- `p.100-of-us.health-diabetes.sentence` — With diabetes there is too much sugar in the blood.
- `p.100-of-us.health-diabetes.stamp` — adults in the world have diabetes

#### 325/375 · `children-india` · day 325 (23 Aug 2027), 700 (1 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.children-india.q` — Of 100 children under 15 in the world, how many live in India?
- `p.100-of-us.children-india.sentence` — No country has more children.
- `p.100-of-us.children-india.stamp` — children under 15 live in India

#### 326/375 · `school-finished-vnm` · day 326 (24 Aug 2027), 701 (2 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.school-finished-vnm.q` — Of 100 people in Vietnam aged 25 or older, how many finished secondary school?
- `p.100-of-us.school-finished-vnm.sentence` — That is school up to about the age of 18.
- `p.100-of-us.school-finished-vnm.stamp` — people in Vietnam aged 25 or older finished secondary school

#### 327/375 · `long-boys-zaf` · day 327 (25 Aug 2027), 702 (3 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.long-boys-zaf.q` — Of 100 boys born today in South Africa, how many will live to 65?
- `p.100-of-us.long-boys-zaf.sentence` — Counted with today’s risks. In the whole world it is about 74.
- `p.100-of-us.long-boys-zaf.stamp` — boys born in South Africa will live to 65

#### 328/375 · `work-boss` · day 328 (26 Aug 2027), 703 (4 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-boss.q` — Of 100 companies in the world, how many have a woman as the top boss?
- `p.100-of-us.work-boss.sentence` — Companies with at least five workers.
- `p.100-of-us.work-boss.stamp` — companies in the world have a woman as the top boss

#### 329/375 · `people-ministers-jpn` · day 329 (27 Aug 2027), 704 (5 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-ministers-jpn.q` — Of 100 government ministers in Japan, how many are women?
- `p.100-of-us.people-ministers-jpn.sentence` — Counted in 2025. In the whole world it is about 22.
- `p.100-of-us.people-ministers-jpn.stamp` — government ministers in Japan are women

#### 330/375 · `home-soap-ind` · day 330 (28 Aug 2027), 705 (6 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-soap-ind.q` — Of 100 people in India, how many have soap and water at home to wash their hands?
- `p.100-of-us.home-soap-ind.sentence` — So about 10 do not.
- `p.100-of-us.home-soap-ind.stamp` — people in India have soap and water at home

#### 331/375 · `death-injury-mex` · day 331 (29 Aug 2027), 706 (7 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.death-injury-mex.q` — Of 100 deaths in Mexico, how many come from an injury, such as a road accident or a fall?
- `p.100-of-us.death-injury-mex.sentence` — In the whole world it is about 8.
- `p.100-of-us.death-injury-mex.stamp` — deaths in Mexico come from an injury

#### 332/375 · `money-account-egy` · day 332 (30 Aug 2027), 707 (8 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.money-account-egy.q` — Of 100 adults in Egypt, how many have a bank or mobile-money account?
- `p.100-of-us.money-account-egy.sentence` — A mobile-money account lives on a phone, with no bank branch needed.
- `p.100-of-us.money-account-egy.stamp` — adults in Egypt have a bank or mobile-money account

#### 333/375 · `home-largest-city-arg` · day 333 (31 Aug 2027), 708 (9 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-largest-city-arg.q` — Of 100 people who live in towns and cities in Argentina, how many live in Buenos Aires?
- `p.100-of-us.home-largest-city-arg.sentence` — The towns around Buenos Aires are counted with it.
- `p.100-of-us.home-largest-city-arg.stamp` — city people in Argentina live in Buenos Aires

#### 334/375 · `teach-university-rus` · day 334 (1 Sep 2027), 709 (10 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.teach-university-rus.q` — Of 100 university teachers in Russia, how many are women?
- `p.100-of-us.teach-university-rus.sentence` — So about 34 are men.
- `p.100-of-us.teach-university-rus.stamp` — university teachers in Russia are women

#### 335/375 · `youth-neither-ita` · day 335 (2 Sep 2027), 710 (11 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.youth-neither-ita.q` — Of 100 young people in Italy, how many are not at school, at work or in training?
- `p.100-of-us.youth-neither-ita.sentence` — Young means from 15 to 24.
- `p.100-of-us.youth-neither-ita.stamp` — young people in Italy are not at school, at work or in training

#### 336/375 · `money-830-chn` · day 336 (3 Sep 2027), 711 (12 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.money-830-chn.q` — Of 100 people in China, how many live on less than 8.30 dollars a day?
- `p.100-of-us.money-830-chn.sentence` — The dollars are adjusted for what money can buy there.
- `p.100-of-us.money-830-chn.stamp` — people in China live on less than 8.30 dollars a day

#### 337/375 · `people-65-tur` · day 337 (4 Sep 2027), 712 (13 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-65-tur.q` — Of 100 people in Turkey, how many are 65 or older?
- `p.100-of-us.people-65-tur.sentence` — The other 89 are younger than 65.
- `p.100-of-us.people-65-tur.stamp` — in Turkey are 65 or older

#### 338/375 · `home-big-city-jpn` · day 338 (5 Sep 2027), 713 (14 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-big-city-jpn.q` — Of 100 people in Japan, how many live in a city of more than a million people?
- `p.100-of-us.home-big-city-jpn.sentence` — The towns around a city are counted with it.
- `p.100-of-us.home-big-city-jpn.stamp` — people in Japan live in a city of more than a million

#### 339/375 · `death-illness` · day 339 (6 Sep 2027), 714 (15 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.death-illness.q` — Of 100 deaths in the world, how many come from illnesses you cannot catch, such as heart disease?
- `p.100-of-us.death-illness.sentence` — Heart disease comes first, then cancer.
- `p.100-of-us.death-illness.stamp` — deaths in the world come from illnesses you cannot catch

#### 340/375 · `live-drive-left` · day 340 (7 Sep 2027), 715 (16 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.live-drive-left.q` — Of 100 people in the world, how many live in a country where cars drive on the left?
- `p.100-of-us.live-drive-left.sentence` — India, Indonesia, Pakistan and Japan are among them.
- `p.100-of-us.live-drive-left.stamp` — live where cars drive on the left

#### 341/375 · `teach-primary-bra` · day 341 (8 Sep 2027), 716 (17 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.teach-primary-bra.q` — Of 100 primary-school teachers in Brazil, how many are women?
- `p.100-of-us.teach-primary-bra.sentence` — So about 11 are men.
- `p.100-of-us.teach-primary-bra.stamp` — primary-school teachers in Brazil are women

#### 342/375 · `work-women-active-vnm` · day 342 (9 Sep 2027), 717 (18 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-women-active-vnm.q` — Of 100 women in Vietnam, how many have a job or are looking for one?
- `p.100-of-us.work-women-active-vnm.sentence` — Women aged 15 or older. In the whole world it is about 49.
- `p.100-of-us.work-women-active-vnm.stamp` — women in Vietnam have a job or are looking for one

#### 343/375 · `people-ministers-ita` · day 343 (10 Sep 2027), 718 (19 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-ministers-ita.q` — Of 100 government ministers in Italy, how many are women?
- `p.100-of-us.people-ministers-ita.sentence` — Counted in 2025. In the whole world it is about 22.
- `p.100-of-us.people-ministers-ita.stamp` — government ministers in Italy are women

#### 344/375 · `health-diabetes-usa` · day 344 (11 Sep 2027), 719 (20 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.health-diabetes-usa.q` — Of 100 adults in the United States, how many have diabetes?
- `p.100-of-us.health-diabetes-usa.sentence` — In the whole world it is about 11.
- `p.100-of-us.health-diabetes-usa.stamp` — adults in the United States have diabetes

#### 345/375 · `home-largest-city-mex` · day 345 (12 Sep 2027), 720 (21 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-largest-city-mex.q` — Of 100 people who live in towns and cities in Mexico, how many live in Mexico City?
- `p.100-of-us.home-largest-city-mex.sentence` — The towns around Mexico City are counted with it.
- `p.100-of-us.home-largest-city-mex.stamp` — city people in Mexico live in Mexico City

#### 346/375 · `people-parliament-sen` · day 346 (13 Sep 2027), 721 (22 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-parliament-sen.q` — Of 100 members of parliament in Senegal, how many are women?
- `p.100-of-us.people-parliament-sen.sentence` — So men hold about 59 of every 100 seats in its lower or only house.
- `p.100-of-us.people-parliament-sen.stamp` — members of parliament in Senegal are women

#### 347/375 · `work-youth-jobless-ind` · day 347 (14 Sep 2027), 722 (23 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-youth-jobless-ind.q` — Of 100 young people in India who want to work, how many have no job?
- `p.100-of-us.work-youth-jobless-ind.sentence` — Young means from 15 to 24. In the whole world it is about 13.
- `p.100-of-us.work-youth-jobless-ind.stamp` — young people in India who want to work have no job

#### 348/375 · `health-food` · day 348 (15 Sep 2027), 723 (24 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.health-food.q` — Of 100 people in the world, how many cannot always count on enough good food?
- `p.100-of-us.health-food.sentence` — At some time in the year there was too little money for it.
- `p.100-of-us.health-food.stamp` — people in the world cannot always count on enough good food

#### 349/375 · `long-boys-ita` · day 349 (16 Sep 2027), 724 (25 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.long-boys-ita.q` — Of 100 boys born today in Italy, how many will live to 65?
- `p.100-of-us.long-boys-ita.sentence` — Counted with today’s risks. In the whole world it is about 74.
- `p.100-of-us.long-boys-ita.stamp` — boys born in Italy will live to 65

#### 350/375 · `school-degree-chn` · day 350 (17 Sep 2027), 725 (26 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.school-degree-chn.q` — Of 100 people in China aged 25 or older, how many have a university degree?
- `p.100-of-us.school-degree-chn.sentence` — So about 92 do not.
- `p.100-of-us.school-degree-chn.stamp` — people in China aged 25 or older have a university degree

#### 351/375 · `school-finished-prt` · day 351 (18 Sep 2027), 726 (27 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.school-finished-prt.q` — Of 100 people in Portugal aged 25 or older, how many finished secondary school?
- `p.100-of-us.school-finished-prt.sentence` — That is school up to about the age of 18.
- `p.100-of-us.school-finished-prt.stamp` — people in Portugal aged 25 or older finished secondary school

#### 352/375 · `work-women-sau` · day 352 (19 Sep 2027), 727 (28 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-women-sau.q` — Of 100 people in Saudi Arabia's workforce, how many are women?
- `p.100-of-us.work-women-sau.sentence` — The workforce counts everyone who has a job or is looking for one.
- `p.100-of-us.work-women-sau.stamp` — workers in Saudi Arabia are women

#### 353/375 · `work-self-bra` · day 353 (20 Sep 2027), 728 (29 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-self-bra.q` — Of 100 workers in Brazil, how many work for themselves?
- `p.100-of-us.work-self-bra.sentence` — That includes people who help in a family business or farm without a wage.
- `p.100-of-us.work-self-bra.stamp` — workers in Brazil work for themselves

#### 354/375 · `home-city-tur` · day 354 (21 Sep 2027), 729 (30 Sep 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-city-tur.q` — Of 100 people in Turkey, how many live in a town or city?
- `p.100-of-us.home-city-tur.sentence` — The other 11 live in the countryside.
- `p.100-of-us.home-city-tur.stamp` — in Turkey live in a town or city

#### 355/375 · `youth-neither-zaf` · day 355 (22 Sep 2027), 730 (1 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.youth-neither-zaf.q` — Of 100 young people in South Africa, how many are not at school, at work or in training?
- `p.100-of-us.youth-neither-zaf.sentence` — Young means from 15 to 24.
- `p.100-of-us.youth-neither-zaf.stamp` — young people in South Africa are not at school, at work or in training

#### 356/375 · `home-largest-city-kor` · day 356 (23 Sep 2027), 731 (2 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-largest-city-kor.q` — Of 100 people who live in towns and cities in South Korea, how many live in Seoul?
- `p.100-of-us.home-largest-city-kor.sentence` — The towns around Seoul are counted with it.
- `p.100-of-us.home-largest-city-kor.stamp` — city people in South Korea live in Seoul

#### 357/375 · `long-boys-mex` · day 357 (24 Sep 2027), 732 (3 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.long-boys-mex.q` — Of 100 boys born today in Mexico, how many will live to 65?
- `p.100-of-us.long-boys-mex.sentence` — Counted with today’s risks. In the whole world it is about 74.
- `p.100-of-us.long-boys-mex.stamp` — boys born in Mexico will live to 65

#### 358/375 · `home-cooking-gha` · day 358 (25 Sep 2027), 733 (4 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-cooking-gha.q` — Of 100 people in Ghana, how many cook with clean fuel, such as gas or electricity?
- `p.100-of-us.home-cooking-gha.sentence` — The other 65 cook with fuels like wood, charcoal or coal.
- `p.100-of-us.home-cooking-gha.stamp` — in Ghana cook with clean fuel

#### 359/375 · `people-parliament-chn` · day 359 (26 Sep 2027), 734 (5 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-parliament-chn.q` — Of 100 members of parliament in China, how many are women?
- `p.100-of-us.people-parliament-chn.sentence` — So men hold about 73 of every 100 seats in its lower or only house.
- `p.100-of-us.people-parliament-chn.stamp` — members of parliament in China are women

#### 360/375 · `work-managers-swe` · day 360 (27 Sep 2027), 735 (6 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-managers-swe.q` — Of 100 managers in Sweden, how many are women?
- `p.100-of-us.work-managers-swe.sentence` — Managers in the middle and at the top.
- `p.100-of-us.work-managers-swe.stamp` — managers in Sweden are women

#### 361/375 · `teach-secondary-mar` · day 361 (28 Sep 2027), 736 (7 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.teach-secondary-mar.q` — Of 100 secondary-school teachers in Morocco, how many are women?
- `p.100-of-us.teach-secondary-mar.sentence` — So about 60 are men.
- `p.100-of-us.teach-secondary-mar.stamp` — secondary-school teachers in Morocco are women

#### 362/375 · `work-farming-mdg` · day 362 (29 Sep 2027), 737 (8 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-farming-mdg.q` — Of 100 workers in Madagascar, how many work in farming?
- `p.100-of-us.work-farming-mdg.sentence` — Farming here also covers forestry and fishing.
- `p.100-of-us.work-farming-mdg.stamp` — workers in Madagascar work in farming

#### 363/375 · `long-girls-ind` · day 363 (30 Sep 2027), 738 (9 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.long-girls-ind.q` — Of 100 girls born today in India, how many will live to 65?
- `p.100-of-us.long-girls-ind.sentence` — Counted with today’s risks. In the whole world it is about 83.
- `p.100-of-us.long-girls-ind.stamp` — girls born in India will live to 65

#### 364/375 · `people-born-abroad-che` · day 364 (1 Oct 2027), 739 (10 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-born-abroad-che.q` — Of 100 people in Switzerland, how many were born in another country?
- `p.100-of-us.people-born-abroad-che.sentence` — In the whole world it is only about 4.
- `p.100-of-us.people-born-abroad-che.stamp` — people in Switzerland were born in another country

#### 365/375 · `home-largest-city-grc` · day 365 (2 Oct 2027), 740 (11 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-largest-city-grc.q` — Of 100 people who live in towns and cities in Greece, how many live in Athens?
- `p.100-of-us.home-largest-city-grc.sentence` — The towns around Athens are counted with it.
- `p.100-of-us.home-largest-city-grc.stamp` — city people in Greece live in Athens

#### 366/375 · `live-under-50-million` · day 366 (3 Oct 2027), 741 (12 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.live-under-50-million.q` — Of 100 people in the world, how many live in a country with fewer than 50 million people?
- `p.100-of-us.live-under-50-million.sentence` — Most countries are that small.
- `p.100-of-us.live-under-50-million.stamp` — live in a country with fewer than 50 million people

#### 367/375 · `work-boss-jpn` · day 367 (4 Oct 2027), 742 (13 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-boss-jpn.q` — Of 100 companies in Japan, how many have a woman as the top boss?
- `p.100-of-us.work-boss-jpn.sentence` — Companies with at least five workers. In the whole world it is about 20.
- `p.100-of-us.work-boss-jpn.stamp` — companies in Japan have a woman as the top boss

#### 368/375 · `people-ministers` · day 368 (5 Oct 2027), 743 (14 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-ministers.q` — Of 100 government ministers in the world, how many are women?
- `p.100-of-us.people-ministers.sentence` — Counted in 2025.
- `p.100-of-us.people-ministers.stamp` — government ministers in the world are women

#### 369/375 · `money-420` · day 369 (6 Oct 2027), 744 (15 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.money-420.q` — Of 100 people in the world, how many live on less than 4.20 dollars a day?
- `p.100-of-us.money-420.sentence` — The dollars are adjusted for what money can buy in each country.
- `p.100-of-us.money-420.stamp` — people in the world live on less than 4.20 dollars a day

#### 370/375 · `home-big-city-gbr` · day 370 (7 Oct 2027), 745 (16 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.home-big-city-gbr.q` — Of 100 people in the United Kingdom, how many live in a city of more than a million people?
- `p.100-of-us.home-big-city-gbr.sentence` — The towns around a city are counted with it.
- `p.100-of-us.home-big-city-gbr.stamp` — people in the United Kingdom live in a city of more than a million

#### 371/375 · `money-830-phl` · day 371 (8 Oct 2027), 746 (17 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.money-830-phl.q` — Of 100 people in the Philippines, how many live on less than 8.30 dollars a day?
- `p.100-of-us.money-830-phl.sentence` — The dollars are adjusted for what money can buy there.
- `p.100-of-us.money-830-phl.stamp` — people in the Philippines live on less than 8.30 dollars a day

#### 372/375 · `work-self-nga` · day 372 (9 Oct 2027), 747 (18 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.work-self-nga.q` — Of 100 workers in Nigeria, how many work for themselves?
- `p.100-of-us.work-self-nga.sentence` — That includes people who help in a family business or farm without a wage.
- `p.100-of-us.work-self-nga.stamp` — workers in Nigeria work for themselves

#### 373/375 · `youth-neither-tur` · day 373 (10 Oct 2027), 748 (19 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.youth-neither-tur.q` — Of 100 young people in Turkey, how many are not at school, at work or in training?
- `p.100-of-us.youth-neither-tur.sentence` — Young means from 15 to 24.
- `p.100-of-us.youth-neither-tur.stamp` — young people in Turkey are not at school, at work or in training

#### 374/375 · `death-injury` · day 374 (11 Oct 2027), 749 (20 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.death-injury.q` — Of 100 deaths in the world, how many come from an injury, such as a road accident or a fall?
- `p.100-of-us.death-injury.sentence` — Violence is counted here too.
- `p.100-of-us.death-injury.stamp` — deaths in the world come from an injury

#### 375/375 · `people-born-abroad-ita` · day 375 (12 Oct 2027), 750 (21 Oct 2028) · every 375 days · done: it, tr, es, pt, fr · to do: nothing

- `p.100-of-us.people-born-abroad-ita.q` — Of 100 people in Italy, how many were born in another country?
- `p.100-of-us.people-born-abroad-ita.sentence` — In the whole world it is only about 4.
- `p.100-of-us.people-born-abroad-ita.stamp` — people in Italy were born in another country
