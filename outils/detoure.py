#!/usr/bin/env python3
"""Cut a product photo out of its white studio ground.

    python3 outils/detoure.py [--tol 46] gabarits/assets/st-mg-play.jpg [more images...]

writes gabarits/assets/st-mg-play-detoure.png next to each original: the
product on a transparent ground, cropped to its bounds plus a small margin.

TanPib, 16/12/2026, on the sealed-products guide (type 21): « Je n'aime pas
les background blancs derrière les images, il faut mettre des images bien
incrustées ». Shop photos (TCGplayer, French shops) sit on pure white, so the
ground is what is near-white AND connected to the border: a flood fill from
the edges with a tolerance. The product's own whites (a white logo, a white
box face) are kept as long as a coloured edge separates them from the ground.

The edge is soft and clean: inside the ground's reach, alpha ramps with the
distance from white (so anti-aliased JPEG edges become partial alpha rather
than a light fringe), the colour of those edge pixels is un-mixed from the
white they were blended with, and the matte is pulled in by one pixel, which
removes the last light halo on a dark slide.

Tolerances used on 16/12/2026: the default for every Magic product of the
Star Trek and Commander guides and most item-* photos; --tol 8 for
item-pk-pokeballtin, item-yg-tin, item-mg-starter and item-op-learn (white
plastic or tin against the white ground); --tol 150 for item-yg-rarete (a
grey studio floor). Look at every cut-out on a dark ground before using it.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

# Distance from white (largest channel deficit, 0-255): below LO it is ground,
# above HI it is product; between, the edge ramp.
LO, HI = 10, 46


def shift_or(m):
    """One step of 4-neighbour dilation."""
    o = m.copy()
    o[1:] |= m[:-1]
    o[:-1] |= m[1:]
    o[:, 1:] |= m[:, :-1]
    o[:, :-1] |= m[:, 1:]
    return o


def ground(near):
    """Pixels of `near` connected to the image border (a flood fill)."""
    seed = np.zeros_like(near)
    seed[0], seed[-1], seed[:, 0], seed[:, -1] = near[0], near[-1], near[:, 0], near[:, -1]
    reach = seed
    while True:
        # Several dilations per check: the comparison is what costs.
        nxt = reach
        for _ in range(16):
            nxt = shift_or(nxt) & near
        if np.array_equal(nxt, reach):
            return reach
        reach = nxt


def cut(path, hi=HI):
    src = Image.open(path).convert('RGBA')
    # A photo that already has some transparency: lay it on white first, and
    # keep its own alpha in the result.
    own = np.asarray(src.getchannel('A')).astype(np.float32) / 255
    im = Image.new('RGBA', src.size, (255, 255, 255, 255))
    im.alpha_composite(src)
    rgb = np.asarray(im.convert('RGB')).astype(np.float32)
    d = (255 - rgb).max(axis=2)
    # The ground's reach: near-white up to HI, connected to the border.
    reach = ground(d < hi)
    a = np.ones(d.shape, np.float32)
    lo = min(LO, hi / 3)
    ramp = np.clip((d - lo) / (hi - lo), 0, 1)
    a[reach] = ramp[reach]
    # Pull the matte in by one pixel (min filter), then soften it slightly.
    am = Image.fromarray((a * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.6))
    a = np.minimum(np.asarray(am).astype(np.float32) / 255, own)
    # Un-mix the white from partially transparent pixels: obs = a*c + (1-a)*255.
    safe = np.maximum(a, .05)[..., None]
    col = np.where(a[..., None] < .999, (rgb - (1 - safe) * 255) / safe, rgb)
    col = np.clip(col, 0, 255)
    out = np.dstack([col, a * 255]).astype(np.uint8)
    # Crop to the product, with a margin for the shadow the page draws.
    ys, xs = np.where(a > .02)
    m = 6
    y0, y1 = max(ys.min() - m, 0), min(ys.max() + m + 1, a.shape[0])
    x0, x1 = max(xs.min() - m, 0), min(xs.max() + m + 1, a.shape[1])
    dest = path.with_name(path.stem + '-detoure.png')
    Image.fromarray(out[y0:y1, x0:x1], 'RGBA').save(dest, optimize=True)
    kept = (a > .5).mean()
    print(f'{dest}  {x1 - x0}x{y1 - y0}  product {kept:.0%} of the photo')


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    args, hi = sys.argv[1:], HI
    # --tol: a lower value for a product whose whites touch the ground (a
    # Poké Ball, a white tin), a higher one for a photo with a grey floor.
    if args[0] == '--tol':
        hi, args = float(args[1]), args[2:]
    for p in args:
        cut(Path(p), hi)
