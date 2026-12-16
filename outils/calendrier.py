"""Builds the data and light media of the posts calendar artifact
(https://claude.ai/artifact/UezgnC3deSVZjPSs1Xb5WP, see CLAUDE.md).

  python3 outils/calendrier.py <out dir> [--media]

Reads PLANNING.md (every row of the calendar table), the menu and the
history of TYPES.md, and the files of each post in images/ and videos/.
Writes <out>/posts/<id>.json and <out>/types/<n>.json, the documents of
the artifact's `posts` and `types` collections, and with --media the light
copies the page shows, under <out>/m/: a carousel's slides stacked into one
JPEG strip (480 px wide, so a 12-slide post is one file instead of twelve:
a version holds at most 511 files), a Reel and its story at 360 px wide.
Captions are not here: the page reads them live from Metricool, and the
documents keep the ones Claude saved there (`legendes`) as a fallback.

Several posts a day (asked on 16/12/2026: at least two a day): the first row
of a date in PLANNING.md is the document <date>, the next ones <date>-2,
<date>-3, so add a new row after the existing ones of its day to keep the ids
(TanPib's reviews live in avis/<id>). When a day holds two posts, put the
second one's slug in its état cell in backticks (`meme-carte-langues`): its
media are then the files named <date>-<slug>, the others go to the first.
An état starting with « à valider » makes the post `a_valider`: produced,
shown in the artifact for TanPib to review, not yet in Metricool. A saved
JSON may carry `id`, `version_le` (ISO time of a new version after his
« Retours à intégrer », which puts the post back to validate) and
`version_note` (what that version changed), and `rafraichir` ({avant: ISO date,
quoi: what to check again}) for a post whose figures or dates must be
checked again just before it goes out (asked on 16/12/2026).
"""
import datetime, glob, json, os, re, subprocess, sys

OUT = sys.argv[1]
MEDIA = '--media' in sys.argv
TODAY = datetime.date.today().isoformat()

# Families group the 35 types by what a post does for the reader; the
# design workshop in the artifact proposes one visual signature per family.
FAMILLES = {
    'marche': ('Cotes et marché', [1, 2, 4, 5, 32, 33, 34, 35, 36, 39, 40]),
    'sorties': ('Sorties et agenda', [15, 29]),
    'culture': ('Culture et histoires', [13, 20, 22, 23, 30, 31, 38]),
    'pratique': ('Guides pratiques', [12, 17, 18, 19, 21, 25]),
    'jeux': ('Jeux et défis', [3, 6, 8, 14, 27, 28, 37]),
    'collection': ('Collection et plaisir', [7, 24, 26]),
    'marque': ('BoostZ et temps forts', [9, 10, 11, 16]),
}
FAM_OF = {n: k for k, (_, ns) in FAMILLES.items() for n in ns}
GAMES = ['Pokémon', 'One Piece', 'Lorcana', 'Yu-Gi-Oh!', 'Magic', 'Star Wars Unlimited', 'Dragon Ball', 'Warcraft']


def cells(line):
    return [c.strip() for c in line.strip().strip('|').split('|')]


def plain(s):
    return re.sub(r'\*\*|`|\\\*', '', s).strip()


def year_of(day, month, explicit):
    if explicit:
        return int(explicit)
    return 2026 if month >= 10 else 2027


# --- types (TYPES.md menu) -------------------------------------------------
types = {}
for line in open('TYPES.md', encoding='utf-8'):
    c = cells(line)
    if len(c) == 6 and c[0].isdigit():
        n = int(c[0])
        types[n] = dict(num=n, nom=plain(c[1]), format=plain(c[2]), tendance=c[3], etat=plain(c[4]),
                        famille=FAM_OF.get(n, 'marque'), familleNom=FAMILLES[FAM_OF.get(n, 'marque')][0])

# --- published posts (TYPES.md history) ------------------------------------
published = set()
hist = open('TYPES.md', encoding='utf-8').read().split('## Historique', 1)[1]
for line in hist.splitlines():
    m = re.match(r'^\| \w+\.? (\d\d)/(\d\d)/(\d{4})', line)
    if m:
        published.add(f'{m.group(3)}-{m.group(2)}-{m.group(1)}')


# --- media of a date -------------------------------------------------------
def version(path):
    m = re.search(r'-v(\d+)\.', path)
    return int(m.group(1)) if m else 1


def media_of(k, slug=None, others=()):
    keep = lambda p: (slug is None or os.path.basename(p).startswith(f'{k}-{slug}') or os.path.basename(p).startswith(f'{k}-story-{slug}')) \
        and not any(os.path.basename(p).startswith(f'{k}-{o}') or os.path.basename(p).startswith(f'{k}-story-{o}') for o in others)
    dirs = [d for d in glob.glob(f'images/{k}-*') if os.path.isdir(d) and keep(d)
            and any(f[0].isdigit() and f.endswith('.jpg') for f in os.listdir(d))]
    slides = []
    if dirs:
        d = sorted(dirs, key=lambda d: (version(d + '.'), d))[-1]
        slides = sorted([os.path.join(d, f) for f in os.listdir(d) if f[0].isdigit() and f.endswith('.jpg')],
                        key=lambda p: int(re.match(r'(\d+)', os.path.basename(p)).group(1)))
    vids = [v for v in glob.glob(f'videos/{k}-*.mp4') if '-story-' not in v and '-tiktok' not in v and keep(v)]
    stories = [v for v in glob.glob(f'videos/{k}-story-*.mp4') if keep(v)]
    covers = [c for c in glob.glob(f'images/couvertures/{k}-*.jpg') if '-tiktok' not in c and keep(c)]
    pick = lambda xs: sorted(xs, key=lambda p: (version(p), p))[-1] if xs else None
    return slides, pick(vids), pick(stories), pick(covers)


def run(*cmd):
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def light(k, slides, video, story, cover):
    """Writes the light copies of one post and returns their published paths."""
    out, m = {}, os.path.join(OUT, 'm')
    os.makedirs(m, exist_ok=True)
    if slides:
        dst = os.path.join(m, f'{k}-slides.jpg')
        if MEDIA and not os.path.exists(dst):
            inputs = sum([['-i', s] for s in slides], [])
            chain = ''.join(f'[{i}:v]scale=480:600:force_original_aspect_ratio=increase,crop=480:600[s{i}];' for i in range(len(slides)))
            chain += ''.join(f'[s{i}]' for i in range(len(slides))) + f'vstack=inputs={len(slides)}[o]' if len(slides) > 1 else '[s0]null[o]'
            run('ffmpeg', '-y', *inputs, '-filter_complex', chain, '-map', '[o]', '-q:v', '6', dst)
        out['slides'] = f'm/{k}-slides.jpg'
        out['n'] = len(slides)
    for key, src in (('video', video), ('story', story)):
        if src:
            dst = os.path.join(m, f'{k}-{key}.mp4')
            if MEDIA and not os.path.exists(dst):
                run('ffmpeg', '-y', '-i', src, '-vf', 'scale=360:-2', '-c:v', 'libx264', '-crf', '32', '-preset', 'veryfast',
                    '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-c:a', 'aac', '-b:a', '64k', dst)
            out[key] = f'm/{k}-{key}.mp4'
    first = cover or (slides[0] if slides else None)
    if first:
        dst = os.path.join(m, f'{k}-cover.jpg')
        if MEDIA and not os.path.exists(dst):
            run('ffmpeg', '-y', '-i', first, '-vf', 'scale=360:-2', '-q:v', '5', dst)
        out['cover'] = f'm/{k}-cover.jpg'
    return out


# --- posts (PLANNING.md calendar) ------------------------------------------
rows = []
for line in open('PLANNING.md', encoding='utf-8'):
    m = re.match(r'^\| (\\?\*)?(\w+)\.? (\d\d)/(\d\d)(?:/(\d{4}))?(?:, (\d\d) h)?', line)
    if not m:
        continue
    c = cells(line)
    day, month = int(m.group(3)), int(m.group(4))
    k = f'{year_of(day, month, m.group(5)):04d}-{month:02d}-{day:02d}'
    slug = re.search(r'`([a-z0-9-]+)`', c[5])
    rows.append((k, m, c, slug.group(1) if slug else None))

posts = {}
for k, m, c, slug in rows:
    same = [r for r in rows if r[0] == k]
    pid = k if same.index((k, m, c, slug)) == 0 else f'{k}-{same.index((k, m, c, slug)) + 1}'
    others = [r[3] for r in same if r[3] and r[3] != slug]
    num = int(re.match(r'(\d+)', c[2]).group(1))
    jeu = plain(c[4])
    jeux = GAMES[:] if jeu == 'les 8' else ['Plusieurs'] if jeu == 'plusieurs' else [j.strip() for j in jeu.split(',')]
    etat = plain(re.sub(r'\s*\(\)', '', re.sub(r'`[a-z0-9-]+`(, )?', '', c[5])))
    if etat.lower().startswith(('à valider', '🟡')):
        statut = 'a_valider'
    elif k < TODAY and (k in published or etat.startswith('✅')):
        statut = 'publie'
    elif etat.startswith('✅'):
        statut = 'programme'
    else:
        statut = 'a_produire'
    # A post still being produced or controlled shows no media: TanPib only sees controlled posts.
    slides, video, story, cover = media_of(k, slug, others) if statut != 'a_produire' else ([], None, None, None)
    t = types.get(num, dict(nom=re.sub(r'^\d+\s*', '', c[2]), famille='marque', familleNom=FAMILLES['marque'][0]))
    posts[pid] = dict(date=k, heure=(m.group(6) + ':00') if m.group(6) else ('18:00' if '18 h' in c[0] else '10:00'),
                      fixe=bool(m.group(1)), format='Reel' if c[1].lower().startswith('reel') else 'Carrousel',
                      typeNum=num, typeNom=t['nom'], famille=t['famille'], sujet=plain(c[3]), jeux=jeux,
                      statut=statut, etat=etat, media=light(pid, slides, video, story, cover), maj=TODAY)

# Captions Claude read in Metricool (one JSON per date, `reseaux` as in the
# page): kept in the document as a fallback when the page cannot reach Metricool.
for f in sys.argv[2:]:
    if f.endswith('.json') and os.path.exists(f):
        saved = json.load(open(f, encoding='utf-8'))
        k = saved.get('id') or saved.get('date')
        if k not in posts:
            continue
        for src, dst in (('reseaux', 'legendes'), ('note', 'note'), ('version_le', 'version_le'), ('version_note', 'version_note'), ('rafraichir', 'rafraichir'), ('urgent', 'urgent'), ('controle', 'controle')):
            if saved.get(src):
                posts[k][dst] = saved[src]

os.makedirs(os.path.join(OUT, 'posts'), exist_ok=True)
os.makedirs(os.path.join(OUT, 'types'), exist_ok=True)
for k, p in posts.items():
    json.dump(p, open(os.path.join(OUT, 'posts', k + '.json'), 'w', encoding='utf-8'), ensure_ascii=False)
for n, t in types.items():
    json.dump(t, open(os.path.join(OUT, 'types', f'{n}.json'), 'w', encoding='utf-8'), ensure_ascii=False)
print(len(posts), 'posts,', len(types), 'types,', sum(1 for p in posts.values() if p['media']), 'with media')
