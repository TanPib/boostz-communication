"""Daily curves for "Un mois après la sortie" (type 33), from the daily
TCGplayer records of a set (donnees/sets/<game>-<slug>-<date>.json).

  python3 outils/un-mois-apres.py pokemon delta-reign 138 141 136 ... > gabarits/un-mois-apres-donnees.js

Writes window.MOIS = {dates, cards: {number: [market price or null per date]}}.
Every date between the first and last record is listed, so a day without a
record stays a null: the chart leaves a gap there and draws nothing between.
TCGdex's Cardmarket figures were not usable for Règne Delta: until 02/12/2026
every illustration of a Pokémon carried the price of its regular print.
"""
import datetime, glob, json, os, sys

game, slug, nums = sys.argv[1], sys.argv[2], sys.argv[3:]
files = sorted(glob.glob(f'donnees/sets/{game}-{slug}-20*.json'))
recs = {}
for f in files:
    d = json.load(open(f))
    # Sealed products have no number; a number can carry several printings, and
    # the illustrations only exist in Holofoil, which wins when there are several.
    rec = {}
    for c in sorted(d['cartes'], key=lambda c: c.get('version') == 'Holofoil'):
        if c.get('numero') and c.get('market'):
            rec[c['numero'].split('/')[0]] = c['market']
    recs[d['date']] = rec
first, last = min(recs), max(recs)
day, dates = datetime.date.fromisoformat(first), []
while day.isoformat() <= last:
    dates.append(day.isoformat()); day += datetime.timedelta(days=1)
out = {'dates': dates, 'devise': 'USD', 'cards': {n: [recs.get(d, {}).get(n) for d in dates] for n in nums}}
print('window.MOIS = ' + json.dumps(out) + ';')
