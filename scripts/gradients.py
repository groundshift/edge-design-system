"""Makes the Edge Classic gradient images. The guide is "Make a new gradient" in DESIGN.md.

    pip install numpy scipy pillow
    python3 gradients.py                    every gradient, as .jpg and .webp
    python3 gradients.py ember              only ember
    python3 gradients.py ember --try        a sheet of nine seeds to choose from
    python3 gradients.py ember --seed 4     ember with another seed
    python3 gradients.py --out some/folder  write somewhere else

Points of colour are blended in OKLab on a warped plane, then given uneven
light and film grain. A seed always gives the same picture.
"""

import argparse
from concurrent.futures import ProcessPoolExecutor
from functools import partial
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import zoom, gaussian_filter


def lin(c):
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def srgb(c):
    c = np.clip(c, 0, 1)
    return np.where(c <= 0.0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - 0.055)


M1 = np.array(
    [
        [0.4122214708, 0.5363325363, 0.0514459929],
        [0.2119034982, 0.6806995451, 0.1073969566],
        [0.0883024619, 0.2817188376, 0.6299787005],
    ]
)
M2 = np.array(
    [
        [0.2104542553, 0.793617785, -0.0040720468],
        [1.9779984951, -2.428592205, 0.4505937099],
        [0.0259040371, 0.7827717662, -0.808675766],
    ]
)


def lab(h):
    h = h.lstrip("#")
    return M2 @ np.cbrt(
        M1 @ lin(np.array([int(h[i : i + 2], 16) / 255 for i in (0, 2, 4)]))
    )


def rgb(L):
    return srgb(((L @ np.linalg.inv(M2).T) ** 3) @ np.linalg.inv(M1).T)


def noise(r, H, W, n):
    m = max(2, round(n * H / W)) + 3
    g = r.standard_normal((m, n + 3))
    z = zoom(g, (H / (m - 3) * 1.0, W / n), order=3)[:H, :W]
    return z / (np.abs(z).max() + 1e-9)


def plane(s, W, H, warp):
    r = np.random.default_rng(s)
    y, x = np.mgrid[0:H, 0:W]
    x = x / W
    y = y / H
    wx = noise(r, H, W, 2) + 0.35 * noise(r, H, W, 5)
    wy = noise(r, H, W, 2) + 0.35 * noise(r, H, W, 5)
    return r, x + warp * wx, y + warp * wy


def mesh(pts, s, W, H, warp=0.16, light=0.05):
    r, x, y = plane(s, W, H, warp)
    num = 0
    den = 1e-9
    for px, py, c, sx, sy, a, w in pts:
        a = np.deg2rad(a)
        dx = (x - px) * np.cos(a) + (y - py) * np.sin(a)
        dy = -(x - px) * np.sin(a) + (y - py) * np.cos(a)
        k = w / (1 + ((dx / sx) ** 2 + (dy / sy) ** 2)) ** 2.2
        num = num + k[..., None] * lab(c)
        den = den + k
    L = num / den[..., None]
    L[..., 0] *= 1 + light * 2 * noise(r, H, W, 4)
    return r, L


def folds(stops, s, W, H, warp=0.1, shear=0.35, light=0.05, pale=None):
    r, x, y = plane(s, W, H, warp)
    u = np.clip(x + shear * (y - 0.5), stops[0][0], stops[-1][0])
    P = np.array([a for a, _ in stops])
    C = np.array([lab(c) for _, c in stops])
    i = np.clip(np.searchsorted(P, u) - 1, 0, len(P) - 2)
    t = (u - P[i]) / (P[i + 1] - P[i])
    t = t * t * (3 - 2 * t)
    L = C[i] * (1 - t[..., None]) + C[i + 1] * t[..., None]
    if pale:
        k = (
            np.clip((y - 0.45) / 0.75 + 0.25 * noise(r, H, W, 3), 0, 1)[..., None]
            ** 1.4
        )
        L = L * (1 - k * 0.75) + lab(pale) * k * 0.75
    L[..., 0] *= 1 + light * 2 * noise(r, H, W, 5)
    return r, L


def finish(r, L, grain):
    H, W = L.shape[:2]
    c = rgb(L)
    lum = c.mean(-1)
    g = gaussian_filter(r.standard_normal((H, W)), 0.65 * W / 1600)
    g /= g.std()
    q = gaussian_filter(
        r.standard_normal((H, W, 3)), (0.65 * W / 1600, 0.65 * W / 1600, 0)
    )
    q /= q.std()
    amp = grain * (0.18 + 1.35 * np.sqrt(np.clip(lum, 0, 1)) * (1 - 0.45 * lum))
    c = c + amp[..., None] * (0.85 * g[..., None] + 0.35 * q)
    return Image.fromarray((np.clip(c, 0, 1) * 255 + 0.5).astype("uint8"))


K = "#17100F"
# The recipes. Each is (mesh, points, options) or (folds, stops, options).
#   mesh   patches of colour. A point is (x, y, colour, width, height, angle, weight).
#          x and y run from 0 to 1, from the top left, and can sit just outside.
#   folds  soft bands, like cloth. A stop is (position from left to right, colour).
# Options: s = seed, warp = how far shapes bend, light = how uneven the light is.
S = {
    "ember": (
        mesh,
        [
            (0.05, 0.0, K, 0.5, 0.45, 0, 1.6),
            (0.55, -0.05, "#1B140C", 0.5, 0.35, 0, 1.2),
            (1.0, 0.12, "#5B451F", 0.22, 0.28, 30, 0.8),
            (0.78, 0.72, "#C04A1E", 0.34, 0.26, -18, 1.5),
            (0.9, 0.98, "#F0703A", 0.26, 0.16, -10, 1.0),
            (0.42, 1.08, "#5A1E12", 0.3, 0.25, 0, 0.9),
            (0.0, 0.9, "#1E1518", 0.35, 0.4, 0, 1.3),
        ],
        dict(s=9),
    ),
    "dusk": (
        mesh,
        [
            (0.95, 0.05, "#0E0B0C", 0.5, 0.5, 0, 1.7),
            (0.1, 0.02, "#8A3D26", 0.3, 0.18, -15, 1.0),
            (0.0, 0.42, "#C4735A", 0.28, 0.24, -15, 1.3),
            (0.1, 1.0, "#A8607E", 0.26, 0.24, 0, 1.1),
            (0.42, 0.86, "#553467", 0.26, 0.26, -20, 1.1),
            (0.8, 1.0, "#15203A", 0.3, 0.35, 0, 1.4),
            (0.5, 0.4, "#4A2320", 0.25, 0.25, -25, 0.6),
        ],
        dict(s=8),
    ),
    "aurora": (
        folds,
        [
            (-0.15, "#C06A42"),
            (0.12, "#D4794E"),
            (0.26, "#C9A9B0"),
            (0.33, "#7E83CF"),
            (0.43, "#4A54A6"),
            (0.52, "#A8A2D0"),
            (0.6, "#D9BDC4"),
            (0.7, "#6E74BC"),
            (0.8, "#C7A3AC"),
            (0.92, "#D29A7C"),
            (1.15, "#C97A52"),
        ],
        dict(s=14, warp=0.09, shear=0.3, pale="#DDC2CC"),
    ),
    "tide": (
        mesh,
        [
            (0.2, -0.05, K, 0.8, 0.4, 0, 2.2),
            (0.8, 0.0, K, 0.8, 0.4, 0, 2.0),
            (0.3, 0.5, "#121A27", 0.7, 0.18, 3, 1.1),
            (0.8, 0.62, "#0E2C44", 0.6, 0.15, -5, 1.0),
            (0.25, 0.84, "#0B4A69", 0.5, 0.12, 5, 1.0),
            (0.75, 0.9, "#2C6E8E", 0.5, 0.1, -4, 0.9),
            (0.4, 1.06, "#A9B6C4", 0.6, 0.09, 3, 0.9),
        ],
        dict(s=12, warp=0.09, light=0.04),
    ),
    "moss": (
        mesh,
        [
            (0.1, 0.2, "#12160A", 0.45, 0.5, 0, 1.7),
            (0.05, 1.0, "#1F1B0B", 0.35, 0.35, 0, 1.1),
            (0.5, 0.0, "#2B2511", 0.35, 0.25, 0, 0.9),
            (0.62, 0.6, "#33200D", 0.22, 0.35, 25, 0.8),
            (0.98, 0.42, "#A34C1E", 0.24, 0.32, 25, 1.4),
            (0.92, 0.95, "#D88F66", 0.26, 0.2, -20, 1.6),
            (0.56, 1.05, "#7A3817", 0.25, 0.2, 0, 1.0),
        ],
        dict(s=9),
    ),
}


def make(name, W, H, seed=None, grain=0.034):
    kind, points, options = S[name]
    options = dict(options)
    s = options.pop("s")
    r, L = kind(points, s if seed is None else seed, W, H, **options)
    return finish(r, L, grain)


def report(image):
    """How much of the picture is nearly black, and how much carries white text."""
    c = lin(np.asarray(image.resize((192, 108))) / 255) @ [0.2126, 0.7152, 0.0722]
    return f"nearly black {(c < 0.02).mean():.0%}, white text readable on {(1.05 / (c + 0.05) >= 4.5).mean():.0%}"


def save(name, out, seed=None):
    big = make(name, 2560, 1440, seed)
    big.save(out / f"{name}.jpg", quality=90, subsampling=0)
    make(name, 1920, 1080, seed).save(out / f"{name}.webp", quality=78, method=6)
    return f"{name}: {report(big)}"


def seeds(name, out):
    sheet = Image.new("RGB", (3 * 640, 3 * 360))
    for i in range(9):
        image = make(name, 640, 360, i + 1)
        ImageDraw.Draw(image).text((12, 10), f"seed {i + 1}", fill="white")
        sheet.paste(image, (i % 3 * 640, i // 3 * 360))
    sheet.save(out / f"{name}-seeds.png")
    return f"{name}: look at {out / f'{name}-seeds.png'}"


if __name__ == "__main__":
    repo = Path(__file__).resolve().parent.parent / "public" / "gradients"
    cli = argparse.ArgumentParser()
    cli.add_argument("names", nargs="*", help=", ".join(S))
    cli.add_argument("--try", dest="sheet", action="store_true")
    cli.add_argument("--seed", type=int)
    cli.add_argument("--out", type=Path)
    a = cli.parse_args()
    if unknown := set(a.names) - set(S):
        cli.error(f"no recipe called {', '.join(unknown)}")
    # Sheets are scratch, so they never land among the published images.
    out = a.out or (repo if repo.exists() and not a.sheet else Path("gradients"))
    out.mkdir(parents=True, exist_ok=True)
    job = partial(seeds, out=out) if a.sheet else partial(save, out=out, seed=a.seed)
    with ProcessPoolExecutor(3) as pool:
        for line in pool.map(job, a.names or S):
            print(line)
