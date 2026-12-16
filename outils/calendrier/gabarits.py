# Renders the base template of every post type into a light strip for the calendar.
import json, os, subprocess, glob, re
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'gabarits')
import sys
OUT = sys.argv[1] + '/m'  # python3 outils/calendrier/gabarits.py <calendar dir>
T = {1:'analyse-de-carte.html', 2:'cotes-qui-bougent.html', 3:'chance-reel-stickers.html',4:'top-hyperia-city.html',5:'meme-carte-langues.html',
8:'combattant-reel.html',11:'annonce-stickers-reel.html',12:'fonction-echange-reel.html',13:'mythe-ou-realite.html',14:'tu-preferes.html',
15:'sortie-regne-delta.html',16:'black-friday-reel.html',17:'lexique.html',18:'protege-collection.html',19:'contrefacon-reel.html',
20:'erreurs-impression-reel.html',21:'produits-scelles.html',22:'histoire-carte.html',23:'zoom-artiste.html',25:'raretes.html',
26:'classeur-theme-reel.html',27:'plus-cher-reel.html',28:'types-collectionneurs-reel.html',29:'agenda-tcg.html',30:'zoom-mystere-reel.html',
31:'details-caches.html',32:'mur-des-prix.html',33:'un-mois-apres.html',34:'brut-ou-gradee.html',35:'radar-scelles.html',9:'store.html'}
res = {}
for n, page in sorted(T.items()):
    reel = '-reel' in page
    base = page[:-5]
    try:
        if reel:
            subprocess.run(['node','rendu.mjs',page,'plans','2,6,11,17'],cwd=G,check=True,capture_output=True,timeout=300)
            shots = [f'{G}/sortie/{base}/plans/t{t}.png' for t in (2,6,11,17)]
        else:
            subprocess.run(['node','rendu.mjs',page,'images'],cwd=G,check=True,capture_output=True,timeout=300)
            shots = sorted(glob.glob(f'{G}/sortie/{base}/*.png'), key=lambda p: int(re.match(r'(\d+)', os.path.basename(p)).group(1)) if re.match(r'\d+', os.path.basename(p)) else 99)[:6]
        shots = [s for s in shots if os.path.exists(s)]
        if not shots: raise Exception('no output')
        ins = sum([['-i', s] for s in shots], [])
        h = 853 if reel else 600
        ch = ''.join(f'[{i}:v]scale=480:{h}:force_original_aspect_ratio=increase,crop=480:{h}[s{i}];' for i in range(len(shots)))
        ch += (''.join(f'[s{i}]' for i in range(len(shots))) + f'vstack=inputs={len(shots)}[o]') if len(shots) > 1 else '[s0]null[o]'
        subprocess.run(['ffmpeg','-y',*ins,'-filter_complex',ch,'-map','[o]','-q:v','6',f'{OUT}/tpl-{n}.jpg'],check=True,capture_output=True)
        res[n] = dict(page=page, n=len(shots), reel=reel, img=f'm/tpl-{n}.jpg')
        print(n, page, len(shots), flush=True)
    except Exception as e:
        print('FAIL', n, page, e, flush=True)
json.dump(res, open(sys.argv[1] + '/gabarits.json', 'w'), indent=1)
