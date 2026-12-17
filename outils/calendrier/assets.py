#!/usr/bin/env python3
"""Keep the calendar artifact's light media in its asset store.

A published artifact version holds at most 512 files, and the calendar's
light media (m/<id>-cover.jpg, -slides.jpg, -video.mp4, -story.mp4 and the
template strips m/tpl-<n>.jpg) passed that on 17/12/2026. They now live in
the artifact's asset store; the page reads media.json, which maps each
'm/<name>' a posts doc names to its '/_blob/<id>' URL.

donnees/calendrier/assets.json remembers, for every media file, its asset
URL and the md5 of what was uploaded, so only new or changed files go up.

  python3 outils/calendrier/assets.py a-envoyer <build dir>
      prints the files of <build dir>/m that are new or changed, and copies
      them to ./calmedia-envoi/ (the Artifact tool uploads 25 files per call
      only from inside the working directory)
  python3 outils/calendrier/assets.py enregistrer <build dir> <upload log>...
      reads the Artifact tool's upload results (lines '"…/<name>" (… bytes,
      …) → "/_blob/<id>"'), records them in assets.json, then writes
      <build dir>/media.json for the page
"""
import hashlib
import json
import os
import re
import shutil
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MAP = os.path.join(ROOT, 'donnees', 'calendrier', 'assets.json')
RESULT = re.compile(r'/([\w.-]+)\\?" \(\d+ bytes, [\w/+.-]+\) → \\?"(/_blob/[0-9a-f]{32})\\?"')


def md5(path):
    with open(path, 'rb') as f:
        return hashlib.md5(f.read()).hexdigest()


def load():
    if os.path.exists(MAP):
        with open(MAP) as f:
            return json.load(f)
    return {}


def save(amap):
    with open(MAP, 'w') as f:
        json.dump(dict(sorted(amap.items())), f, indent=0, ensure_ascii=False)
        f.write('\n')


def write_media(build, amap):
    present = set(os.listdir(os.path.join(build, 'm')))
    media = {'m/' + k: v['url'] for k, v in sorted(amap.items()) if k in present}
    with open(os.path.join(build, 'media.json'), 'w') as f:
        json.dump(media, f, separators=(',', ':'))
    missing = sorted(present - set(amap))
    print(f'media.json: {len(media)} entries' + (f', {len(missing)} not uploaded yet: {missing}' if missing else ''))


def a_envoyer(build):
    amap = load()
    out = os.path.join(os.getcwd(), 'calmedia-envoi')
    shutil.rmtree(out, ignore_errors=True)
    os.makedirs(out)
    todo = []
    for name in sorted(os.listdir(os.path.join(build, 'm'))):
        src = os.path.join(build, 'm', name)
        if name not in amap or amap[name]['md5'] != md5(src):
            todo.append(name)
            shutil.copy(src, os.path.join(out, name))
    print(json.dumps([os.path.join(out, n) for n in todo]))
    print(f'{len(todo)} file(s) to upload', file=sys.stderr)


def enregistrer(build, logs):
    amap = load()
    seen = 0
    for log in logs:
        with open(log, errors='ignore') as f:
            for name, url in RESULT.findall(f.read()):
                src = os.path.join(build, 'm', name)
                if os.path.exists(src):
                    amap[name] = {'url': url, 'md5': md5(src)}
                    seen += 1
    save(amap)
    print(f'{seen} upload result(s) recorded')
    write_media(build, amap)


if __name__ == '__main__':
    if len(sys.argv) >= 3 and sys.argv[1] == 'a-envoyer':
        a_envoyer(sys.argv[2])
    elif len(sys.argv) >= 3 and sys.argv[1] == 'enregistrer':
        enregistrer(sys.argv[2], sys.argv[3:])
    else:
        sys.exit(__doc__)
