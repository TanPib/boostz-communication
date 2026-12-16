"""USD → EUR reference rates of the European Central Bank, for the posts.

  python3 outils/change.py            update donnees/change/usd-eur.json
  python3 outils/change.py 2026-12-05 print the rate that applies to a date
  python3 outils/change.py js         write gabarits/change-donnees.js for the templates

Prices are shown in euros first (asked by TanPib on 16/12/2026). Cardmarket
gives euros; a TCGplayer price (US market, dollars) is converted at the ECB
reference rate of the day it was recorded, and the slide says so. Frankfurter
(api.frankfurter.app, keyless) serves the ECB rates; it is blocked from the
cloud container, so the Change workflow runs this script on GitHub every day.
The ECB publishes no rate on weekends and TARGET holidays: a date without one
takes the last rate published before it, as the ECB itself recommends.
"""
import datetime, json, os, sys, urllib.request

PATH = 'donnees/change/usd-eur.json'
START = '2026-09-01'


def load():
    return json.load(open(PATH)) if os.path.exists(PATH) else {'source': 'BCE, taux de référence, via api.frankfurter.app', 'taux': {}}


def update():
    data = load()
    today = datetime.date.today().isoformat()
    url = f'https://api.frankfurter.app/{START}..{today}?from=USD&to=EUR'
    with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'boostz-communication'}), timeout=60) as r:
        series = json.load(r)['rates']
    data['taux'].update({d: v['EUR'] for d, v in series.items()})
    data['taux'] = dict(sorted(data['taux'].items()))
    os.makedirs(os.path.dirname(PATH), exist_ok=True)
    json.dump(data, open(PATH, 'w'), indent=0)
    print(len(data['taux']), 'rates, last', max(data['taux']))


def rate(day):
    taux = load()['taux']
    past = [d for d in taux if d <= day]
    if not past:
        raise SystemExit(f'no ECB rate on or before {day}')
    return max(past), taux[max(past)]


def js(out='gabarits/change-donnees.js'):
    # The templates read the rates as window.CHANGE (eurDu() in stickers.js).
    open(out, 'w').write('window.CHANGE = ' + json.dumps(load()) + ';\n')
    print('wrote', out)


if __name__ == '__main__':
    if sys.argv[1:] == ['js']:
        js()
    elif len(sys.argv) > 1:
        print(*rate(sys.argv[1]))
    else:
        update()
