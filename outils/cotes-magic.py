"""Magic price movers between two rarebox-data snapshots (« Les 10 cotes qui
bougent », n° 3, 04/01/2027). rarebox-data (github.com/novaoc/rarebox-data,
CC0) commits prices/mtg/latest.json every day: Scryfall's « usd » price, i.e.
TCGplayer's market price of the English edition (non-foil, or foil when the
version is foil only). Its sibling rarebox-price-history holds the daily
TCGplayer series per card and finish, used here to keep only cards that
actually sell. Both are reachable from the cloud container through git.

  git clone --filter=blob:none --no-checkout https://github.com/novaoc/rarebox-data.git rd
  git -C rd show <commit>:prices/mtg/latest.json > a.json   (and b.json)
  git clone --depth 1 --filter=blob:none --sparse https://github.com/novaoc/rarebox-price-history.git ph
  git -C ph sparse-checkout set data/mtg
  git -C rd show <commit b>:catalog/mtg/sets.json > sets.json
  python3 outils/cotes-magic.py a.json b.json ph/data/mtg <day a> <day b> <ECB day a> <ECB day b> sets.json

Edition 3: a = commit fd12f23 (16/12/2026 18:17 UTC), b = dd60b4e (01/01/2027
16:01 UTC), ECB days 2026-12-16 and 2026-12-31 (no rate on 01/01)."""
import datetime, json, os, sys

a, b, hist, da, db, ra_day, rb_day = sys.argv[1:8]
pa, pb = json.load(open(a))['prices'], json.load(open(b))['prices']
rates = json.load(open(os.path.join(os.path.dirname(__file__), '..', 'donnees', 'change', 'usd-eur.json')))['taux']
ra, rb = rates[ra_day], rates[rb_day]
epoch = lambda s: (datetime.date.fromisoformat(s) - datetime.date(1970, 1, 1)).days
Da, Db = epoch(da), epoch(db)
last = Db - 1          # the history repo ends the day before the second snapshot
cache = {}
# Not tournament cards: joke sets, tokens, gold-bordered reprints and other memorabilia.
SKIP = {'funny', 'memorabilia', 'token', 'minigame', 'vanguard', 'planechase', 'archenemy'}
series = {x['id']: x.get('series') for x in json.load(open(sys.argv[8]))} if len(sys.argv) > 8 else {}

def at(series, day):
    v = None
    for d, x in series:
        if d <= day:
            v = x
    return v

rows = []
for key, va in pa.items():
    vb = pb.get(key)
    if vb is None:
        continue
    ea, eb = round(va * ra, 2), round(vb * rb, 2)
    if ea < 10:                                   # a meaningful base price
        continue
    s, _, n = key.rpartition('-')
    if series.get(s) in SKIP:
        continue
    if s not in cache:
        p = os.path.join(hist, s + '.json')
        cache[s] = json.load(open(p))['cards'] if os.path.exists(p) else None
    card = (cache[s] or {}).get(n.lower())
    if not card:
        continue
    # The finish whose series matches the first snapshot.
    best = min(((abs(at(ser, Da) - va), ser) for ser in card.values() if at(ser, Da) and at(ser, last)), default=None, key=lambda t: t[0])
    if not best:
        continue
    ser = best[1]
    changes = sum(1 for d, _ in ser if Da - 30 < d <= last)
    if changes < 15:                              # sells often enough
        continue
    if abs(vb - at(ser, last)) / at(ser, last) > .10:   # no last-day jump
        continue
    rows.append(((eb - ea) / ea * 100, key, va, vb, ea, eb, changes))
rows.sort(key=lambda r: -abs(r[0]))
print(len(rows), 'cartes')
for r in rows[:15]:
    print('%+6.1f %%  %-12s %8.2f $ -> %8.2f $   %8.2f € -> %8.2f €   (%d changements)' % r)
