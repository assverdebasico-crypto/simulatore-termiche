#!/usr/bin/env python3
"""Prepara i dati del terreno per il simulatore (Gallodoro / Monte Veneretta / Letojanni).

Input:  tile Copernicus DEM GLO-30 (COG) + estratto OpenStreetMap (Overpass JSON)
Output: heightmap binarie (vicino 30 m, lontano 250 m), copertura del suolo,
        texture del terreno, immagine mappa, JSON con siti, linee elettriche e paesi.
Uso:    python3 -I prep_terrain.py <dem_dir> <osm_json> <out_dir>
"""
import json, math, sys, os
import numpy as np
import rasterio
from scipy import ndimage
from PIL import Image, ImageDraw

DEM_DIR, OSM_PATH, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(1234)

# ---------------------------------------------------------------- geo
LAT0, LON0 = 37.87900, 15.30650          # origine locale = spiaggia di Letojanni
phi = math.radians(LAT0)
KY = 111132.954 - 559.822 * math.cos(2 * phi) + 1.175 * math.cos(4 * phi)
KX = 111412.84 * math.cos(phi) - 93.5 * math.cos(3 * phi) + 0.118 * math.cos(5 * phi)

def ll2xy(lat, lon):
    return (np.asarray(lon, dtype=np.float64) - LON0) * KX, (np.asarray(lat, dtype=np.float64) - LAT0) * KY

def xy2ll(x, y):
    return LAT0 + np.asarray(y, dtype=np.float64) / KY, LON0 + np.asarray(x, dtype=np.float64) / KX

# ---------------------------------------------------------------- DEM
tiles = []
for name in ['N37_00_E015_00', 'N37_00_E014_00', 'N38_00_E015_00']:
    p = f'{DEM_DIR}/Copernicus_DSM_COG_10_{name}_DEM.tif'
    with rasterio.open(p) as ds:
        tiles.append((ds.transform, ds.read(1).astype(np.float32), ds.bounds))

def sample_dem(lat, lon):
    lat = np.asarray(lat, dtype=np.float64); lon = np.asarray(lon, dtype=np.float64)
    out = np.full(lat.shape, np.nan, dtype=np.float32)
    for T, arr, b in tiles:
        m = (lon >= b.left) & (lon <= b.right) & (lat >= b.bottom) & (lat <= b.top) & np.isnan(out)
        if not m.any():
            continue
        col = (lon[m] - T.c) / T.a - 0.5
        row = (lat[m] - T.f) / T.e - 0.5
        out[m] = ndimage.map_coordinates(arr, [row, col], order=1, mode='nearest')
    return out

def fill_nan_nearest(a):
    bad = np.isnan(a)
    if not bad.any():
        return a
    idx = ndimage.distance_transform_edt(bad, return_distances=False, return_indices=True)
    return a[tuple(idx)]

def sea_mask_from(h, min_area):
    low = h <= 0.05
    lab, n = ndimage.label(low)
    if n == 0:
        return low
    sizes = ndimage.sum(low, lab, index=np.arange(1, n + 1))
    keep = np.zeros(n + 1, bool)
    keep[1:] = sizes >= min_area
    return keep[lab]

# ---------------------------------------------------------------- griglie
NEAR = dict(nx=592, ny=524, dx=30.0, x0=-9900.0, y0=-7200.0)
FAR = dict(nx=425, ny=298, dx=250.0, x0=-46000.0, y0=-36500.0)

def build_grid(g, depth_k, depth_c, depth_max, min_sea_area):
    xs = g['x0'] + np.arange(g['nx']) * g['dx']
    ys = g['y0'] + np.arange(g['ny']) * g['dx']
    XX, YY = np.meshgrid(xs, ys)                 # riga j = nord crescente
    LAT, LON = xy2ll(XX, YY)
    raw = sample_dem(LAT, LON)
    miss = np.isnan(raw)
    h = fill_nan_nearest(raw)
    if miss.any():
        hb = ndimage.gaussian_filter(h, 10)
        w = np.clip(ndimage.distance_transform_edt(miss) / 6.0, 0, 1)
        h = (h * (1 - w) + hb * w).astype(np.float32)
    sea = sea_mask_from(h, min_sea_area)
    d = ndimage.distance_transform_edt(sea) * g['dx']
    hs = h.copy()
    hs[sea] = -np.minimum(depth_c + depth_k * d[sea], depth_max)
    land = ~sea
    hs[land] = np.maximum(hs[land], 0.3)
    return hs.astype(np.float32), sea, XX, YY

print('griglia vicina...')
Hn, SEAn, XXn, YYn = build_grid(NEAR, 0.075, 1.2, 60.0, 2000)
print('  quota min/max', Hn.min(), Hn.max())
print('griglia lontana...')
Hf, SEAf, XXf, YYf = build_grid(FAR, 0.05, 4.0, 400.0, 200)
print('  quota min/max', Hf.min(), Hf.max())

import base64
def save_u16(path, h):
    v = np.clip(np.round((h + 500.0) * 10.0), 0, 65535).astype('<u2')
    open(path, 'w').write(base64.b64encode(v.tobytes()).decode())

save_u16(f'{OUT}/terrain_near.b64.txt', Hn)
save_u16(f'{OUT}/terrain_far.b64.txt', Hf)

# ---------------------------------------------------------------- pendenza / esposizione
gy, gx = np.gradient(Hn.astype(np.float64), NEAR['dx'])
slope = np.degrees(np.arctan(np.hypot(gx, gy))).astype(np.float32)
aspect = (np.degrees(np.arctan2(-gx, -gy)) % 360).astype(np.float32)  # direzione verso valle, 0=N orario

# ---------------------------------------------------------------- OSM
osm = json.load(open(OSM_PATH))['elements']

def way_xy(e):
    g = e.get('geometry') or []
    lat = np.array([p['lat'] for p in g if p]); lon = np.array([p['lon'] for p in g if p])
    return ll2xy(lat, lon)

def join_rings(segs):
    """unisce segmenti (liste di (x,y)) in anelli chiusi"""
    segs = [list(s) for s in segs if len(s) >= 2]
    rings = []
    while segs:
        cur = segs.pop(0)
        changed = True
        while changed and cur[0] != cur[-1]:
            changed = False
            for i, s in enumerate(segs):
                if s[0] == cur[-1]:
                    cur += s[1:]; segs.pop(i); changed = True; break
                if s[-1] == cur[-1]:
                    cur += s[::-1][1:]; segs.pop(i); changed = True; break
                if s[-1] == cur[0]:
                    cur = s[:-1] + cur; segs.pop(i); changed = True; break
                if s[0] == cur[0]:
                    cur = s[::-1][:-1] + cur; segs.pop(i); changed = True; break
        if len(cur) >= 4:
            rings.append(cur)
    return rings

def polys_of(e):
    """ritorna lista di (outer_rings, inner_rings) in coordinate lat/lon"""
    if e['type'] == 'way':
        g = e.get('geometry') or []
        pts = [(p['lat'], p['lon']) for p in g if p]
        if len(pts) >= 4 and pts[0] == pts[-1]:
            return [pts], []
        return [], []
    if e['type'] == 'relation':
        outer, inner = [], []
        for m in e.get('members', []):
            if m.get('type') != 'way' or not m.get('geometry'):
                continue
            pts = [(p['lat'], p['lon']) for p in m['geometry'] if p]
            (inner if m.get('role') == 'inner' else outer).append(pts)
        return join_rings(outer), join_rings(inner)
    return [], []

# classi di copertura del suolo
SEA, BEACH, TOWN, CROP, GRASS, SCRUB, WOOD, ROCK, GRAVEL, ROAD, RAIL, PITCH = range(12)
UNSET = 255

def osm_class(t):
    lu, nat = t.get('landuse'), t.get('natural')
    if nat in ('beach', 'sand', 'shingle'): return BEACH, 90
    if nat in ('bare_rock', 'scree') or lu == 'quarry': return ROCK, 80
    if nat == 'water' or lu in ('reservoir', 'basin'): return GRAVEL, 70
    if lu in ('residential', 'commercial', 'industrial', 'retail', 'construction', 'education',
              'religious', 'cemetery', 'railway', 'churchyard', 'garages'): return TOWN, 60
    if lu in ('orchard', 'farmland', 'vineyard', 'greenhouse_horticulture', 'allotments',
              'farmyard', 'plant_nursery'): return CROP, 50
    if lu in ('meadow', 'grass') or nat == 'grassland': return GRASS, 40
    if nat in ('scrub', 'heath'): return SCRUB, 30
    if lu == 'forest' or nat == 'wood': return WOOD, 20
    return None, 0

# ---------------------------------------------------------------- texture vicina
W_N = 4096
EXT_X = (NEAR['nx'] - 1) * NEAR['dx']; EXT_Y = (NEAR['ny'] - 1) * NEAR['dx']
H_N = int(round(W_N * EXT_Y / EXT_X))
print('texture vicina', W_N, 'x', H_N, ' m/px', EXT_X / W_N)

def to_px(x, y, g, W, H):
    ex = (g['nx'] - 1) * g['dx']; ey = (g['ny'] - 1) * g['dx']
    px = (np.asarray(x) - g['x0']) / ex * W
    py = (g['y0'] + ey - np.asarray(y)) / ey * H
    return px, py

def pixel_grid_coords(g, W, H):
    """coordinate di griglia (frazionarie) dei centri pixel"""
    ex = (g['nx'] - 1) * g['dx']; ey = (g['ny'] - 1) * g['dx']
    px = (np.arange(W, dtype=np.float32) + 0.5) / W * ex / g['dx']
    py = (g['ny'] - 1) - (np.arange(H, dtype=np.float32) + 0.5) / H * ey / g['dx']
    return np.meshgrid(px, py)

def up(field, gi, gj, order=1):
    return ndimage.map_coordinates(field.astype(np.float32), [gj, gi], order=order, mode='nearest').astype(np.float32)

def noise(shape, cell_px, seed=None):
    r = np.random.default_rng(seed) if seed is not None else rng
    gh, gw = max(2, int(shape[0] / cell_px) + 2), max(2, int(shape[1] / cell_px) + 2)
    small = Image.fromarray(r.random((gh, gw)).astype(np.float32), mode='F')
    big = small.resize((int(gw * cell_px), int(gh * cell_px)), Image.BICUBIC)
    a = np.asarray(big, dtype=np.float32)[:shape[0], :shape[1]]
    return np.clip(a, 0, 1)

def fbm(shape, cells, weights, seed):
    out = np.zeros(shape, np.float32); tw = 0
    for i, (c, w) in enumerate(zip(cells, weights)):
        out += noise(shape, c, seed + i) * w; tw += w
    return out / tw

def rasterize_osm(W, H, g, extra_lines=True):
    cls = Image.new('L', (W, H), UNSET)
    dr = ImageDraw.Draw(cls)
    polys = []
    for e in osm:
        t = e.get('tags') or {}
        c, prio = osm_class(t)
        if c is None:
            continue
        outer, inner = polys_of(e)
        if not outer:
            continue
        polys.append((prio, c, outer, inner))
    polys.sort(key=lambda p: p[0])
    for prio, c, outer, inner in polys:
        for ring in outer:
            x, y = ll2xy([p[0] for p in ring], [p[1] for p in ring])
            px, py = to_px(x, y, g, W, H)
            if len(px) >= 3:
                dr.polygon(list(zip(px.tolist(), py.tolist())), fill=c)
        for ring in inner:
            x, y = ll2xy([p[0] for p in ring], [p[1] for p in ring])
            px, py = to_px(x, y, g, W, H)
            if len(px) >= 3:
                dr.polygon(list(zip(px.tolist(), py.tolist())), fill=UNSET)
    if extra_lines:
        mpp = ((g['nx'] - 1) * g['dx']) / W
        for e in osm:
            t = e.get('tags') or {}
            if e['type'] != 'way':
                continue
            if t.get('natural') == 'cliff':
                x, y = way_xy(e); px, py = to_px(x, y, g, W, H)
                dr.line(list(zip(px.tolist(), py.tolist())), fill=ROCK, width=max(1, int(round(9 / mpp))))
            hw = t.get('highway')
            if hw and t.get('tunnel') not in ('yes', 'building_passage'):
                wm = {'motorway': 22, 'trunk': 14, 'primary': 10, 'secondary': 8, 'tertiary': 6,
                      'motorway_link': 8, 'trunk_link': 7}.get(hw, 0)
                if wm:
                    x, y = way_xy(e); px, py = to_px(x, y, g, W, H)
                    dr.line(list(zip(px.tolist(), py.tolist())), fill=ROAD, width=max(1, int(round(wm / mpp))))
            if t.get('railway') == 'rail' and t.get('tunnel') != 'yes':
                x, y = way_xy(e); px, py = to_px(x, y, g, W, H)
                dr.line(list(zip(px.tolist(), py.tolist())), fill=RAIL, width=max(1, int(round(6 / mpp))))
            if t.get('sport') == 'free_flying':
                x, y = way_xy(e); px, py = to_px(x, y, g, W, H)
                if len(px) >= 3:
                    dr.polygon(list(zip(px.tolist(), py.tolist())), fill=PITCH)
    return np.asarray(cls, dtype=np.uint8).copy()

def classify_rules(cls, elev, slp, south, n_big, n_mid, far=False, etna_d=None):
    unset = cls == UNSET
    sl = slp + (n_mid - 0.5) * 8.0
    rock = (sl > 41) | ((sl > 33) & (south > 0.25) & (n_big > 0.55))
    grass = (elev > 880 + (n_big - 0.5) * 160) & (sl < 22)
    if far and etna_d is not None:
        on_etna = etna_d < 22000 + n_big * 9000
        grass &= ~on_etna
        rock |= on_etna & (elev > 1750 + (n_big - 0.5) * 400)
        rock |= on_etna & (elev > 1100) & (n_mid > 0.62)
        etna_crop = on_etna & (elev < 1000 + (n_big - 0.5) * 200) & (sl < 25)
    crop = (elev < 470 + (n_big - 0.5) * 180) & (sl < 21 + (n_big - 0.5) * 8)
    wood = (south < -0.25) & (elev > 280) & (n_big > 0.33)
    if far:
        wood |= (elev > 900) & (elev < 1900) & (n_big > 0.38)
    out = np.full(cls.shape, SCRUB, np.uint8)
    out[wood] = WOOD
    out[crop] = CROP
    if far and etna_d is not None:
        out[etna_crop] = CROP
    out[grass] = GRASS
    out[rock] = ROCK
    cls[unset] = out[unset]
    return cls

def voronoi_cells(shape, cell_px, seed):
    r = np.random.default_rng(seed)
    H, W = shape
    gh, gw = int(H / cell_px) + 2, int(W / cell_px) + 2
    sy = ((np.arange(gh)[:, None] + r.random((gh, gw))) * cell_px).astype(int).clip(0, H - 1)
    sx = ((np.arange(gw)[None, :] + r.random((gh, gw))) * cell_px).astype(int).clip(0, W - 1)
    seeds = np.zeros(shape, bool)
    ids = np.full(shape, -1, np.int64)
    seeds[sy, sx] = True
    ids[sy, sx] = np.arange(gh * gw).reshape(gh, gw)
    ii, jj = ndimage.distance_transform_edt(~seeds, return_distances=False, return_indices=True)
    cell = ids[ii, jj]
    edge = (cell != np.roll(cell, 1, 0)) | (cell != np.roll(cell, 1, 1))
    return cell, edge

PALETTE = {
    'sand': (0.71, 0.67, 0.60), 'seabed': (0.60, 0.57, 0.49), 'posidonia': (0.16, 0.22, 0.16),
    'roof_t': (0.66, 0.39, 0.28), 'roof_c': (0.86, 0.83, 0.77), 'roof_g': (0.58, 0.57, 0.55),
    'pave': (0.47, 0.46, 0.45), 'garden': (0.31, 0.37, 0.21),
    'soil': (0.53, 0.46, 0.33), 'olive': (0.29, 0.34, 0.22), 'citrus': (0.18, 0.28, 0.13),
    'grass': (0.55, 0.55, 0.33), 'scrub_d': (0.23, 0.27, 0.15), 'scrub_m': (0.40, 0.40, 0.26),
    'scrub_l': (0.58, 0.53, 0.43), 'wood_d': (0.16, 0.22, 0.11), 'wood_l': (0.25, 0.31, 0.16),
    'lime': (0.57, 0.55, 0.51), 'phyll': (0.46, 0.42, 0.38), 'gravel': (0.74, 0.72, 0.67),
    'road': (0.31, 0.31, 0.32), 'rail': (0.42, 0.38, 0.34), 'pitch': (0.58, 0.56, 0.40),
    'volc': (0.24, 0.22, 0.21),
}

def P(name):
    return np.array(PALETTE[name], np.float32)

def mixc(a, b, t):
    t = t[..., None]
    return a * (1 - t) + b * t

FAR_COL = {SEA: (0.30, 0.35, 0.36), BEACH: (0.68, 0.64, 0.57), TOWN: (0.60, 0.55, 0.50), CROP: (0.39, 0.41, 0.26),
           GRASS: (0.50, 0.51, 0.32), SCRUB: (0.34, 0.36, 0.22), WOOD: (0.20, 0.26, 0.13), ROCK: (0.52, 0.49, 0.45),
           GRAVEL: (0.70, 0.68, 0.64), ROAD: (0.35, 0.35, 0.36), RAIL: (0.40, 0.37, 0.34), PITCH: (0.55, 0.53, 0.40)}

def colorize_far(cls, elev, shape, seed, etna_d):
    n1 = noise(shape, 3, seed + 1); n2 = noise(shape, 12, seed + 2)
    col = np.zeros(shape + (3,), np.float32)
    for c, rgb in FAR_COL.items():
        col[cls == c] = rgb
    volc = (cls == ROCK) & (etna_d < 26000)
    col[volc] = (0.22, 0.20, 0.19)
    col *= (0.9 + 0.12 * n1 + 0.08 * n2)[..., None]
    return col

def colorize(cls, elev, slp, depth, shape, seed, far=False, mpp=4.3):
    Hh, Ww = shape
    s = lambda m: max(1.0, m / mpp)        # celle di rumore in metri -> pixel
    n_f1 = noise(shape, s(5), seed + 1)
    n_f2 = noise(shape, s(9), seed + 2)
    n_m = noise(shape, s(35), seed + 3)
    n_b = fbm(shape, [s(220), s(80)], [0.65, 0.35], seed + 4)
    col = np.zeros((Hh, Ww, 3), np.float32)

    def put(mask, rgb):
        col[mask] = rgb[mask] if rgb.ndim == 3 else rgb

    # mare (fondale visto attraverso l'acqua)
    m = cls == SEA
    pos = np.clip((n_b - 0.48) * 5, 0, 1) * np.clip((depth - 5) / 10, 0, 1) * (0.75 + 0.25 * n_f2)
    base = mixc(np.broadcast_to(P('seabed'), col.shape) * (0.93 + 0.1 * n_m)[..., None],
                np.broadcast_to(P('posidonia'), col.shape), pos)
    put(m, base)
    # spiaggia
    m = cls == BEACH
    put(m, np.broadcast_to(P('sand'), col.shape) * (0.92 + 0.16 * n_f1)[..., None])
    # paese: isolati (voronoi grande) separati da strade, tetti (voronoi piccolo) di colori diversi
    m = cls == TOWN
    if m.any():
        ys_, xs_ = np.nonzero(m)
        y0b, y1b, x0b, x1b = ys_.min(), ys_.max() + 1, xs_.min(), xs_.max() + 1
        sub = (y1b - y0b, x1b - x0b)
        blk, blk_edge = voronoi_cells(sub, max(3.0, 30 / mpp), seed + 21)
        rf, _ = voronoi_cells(sub, max(1.6, 9 / mpp), seed + 22)
        hr = (rf * 2654435761 % 1000) / 1000.0
        hb = (blk * 40503 % 1000) / 1000.0
        rc = np.where((hr < 0.5)[..., None], P('roof_t'), np.where((hr < 0.82)[..., None], P('roof_c'), P('roof_g')))
        rc = rc * (0.88 + 0.24 * ((rf * 97 % 100) / 100.0))[..., None]
        green = (hb > 0.86)
        tile = np.where(blk_edge[..., None], P('pave') * 0.85, np.where(green[..., None], P('garden'), rc))
        cur = col[y0b:y1b, x0b:x1b]
        mm = m[y0b:y1b, x0b:x1b]
        cur[mm] = tile[mm]
    # coltivi (oliveti/agrumeti terrazzati)
    m = cls == CROP
    tree = n_f1 > 0.6
    treec = mixc(np.broadcast_to(P('olive'), col.shape), np.broadcast_to(P('citrus'), col.shape), (n_m > 0.6).astype(np.float32))
    ground = np.broadcast_to(P('soil'), col.shape) * 0.55 + np.broadcast_to(P('grass'), col.shape) * 0.45
    c = np.where(tree[..., None], treec, ground)
    terr = np.clip(slp / 12.0, 0, 1) * (np.mod(elev, 4.0) < 0.7)
    c = c * (1 - 0.22 * terr)[..., None]
    put(m, c)
    # prato / pascolo
    m = cls == GRASS
    put(m, np.broadcast_to(P('grass'), col.shape) * (0.88 + 0.22 * n_f2)[..., None]
        * np.where((n_f1 > 0.75)[..., None], 0.7, 1.0))
    # macchia
    m = cls == SCRUB
    sm = np.clip((n_f1 - 0.35) * 2.2, 0, 1) * 0.75 + n_f2 * 0.25
    c = mixc(np.broadcast_to(P('scrub_m'), col.shape), np.broadcast_to(P('scrub_d'), col.shape), sm)
    c = mixc(c, np.broadcast_to(P('scrub_l'), col.shape), np.clip((n_m - 0.62) * 4, 0, 1) * np.clip((slp - 15) / 20, 0.2, 1))
    put(m, c)
    # bosco
    m = cls == WOOD
    put(m, mixc(np.broadcast_to(P('wood_d'), col.shape), np.broadcast_to(P('wood_l'), col.shape), n_f1 * 0.6 + n_f2 * 0.4))
    # roccia (calcare chiaro / filladi brune) con ciuffi di vegetazione
    m = cls == ROCK
    rk = mixc(np.broadcast_to(P('lime'), col.shape), np.broadcast_to(P('phyll'), col.shape), np.clip((n_b - 0.45) * 3, 0, 1))
    if far:
        rk = mixc(rk, np.broadcast_to(P('volc'), col.shape), np.clip((elev - 1500) / 500, 0, 1))
    rk = rk * (0.85 + 0.25 * n_f2)[..., None]
    rk = mixc(rk, np.broadcast_to(P('scrub_d'), col.shape), ((n_f1 > 0.58) & (slp < 50)).astype(np.float32) * 0.85)
    put(m, rk)
    # greti / fiumare
    m = cls == GRAVEL
    put(m, mixc(np.broadcast_to(P('gravel'), col.shape), np.broadcast_to(P('scrub_m'), col.shape), (n_f1 > 0.8).astype(np.float32)))
    put(cls == ROAD, np.broadcast_to(P('road'), col.shape))
    put(cls == RAIL, np.broadcast_to(P('rail'), col.shape))
    put(cls == PITCH, np.broadcast_to(P('pitch'), col.shape) * (0.9 + 0.2 * n_f2)[..., None])
    return col

def ao_from(h, dx):
    lap = ndimage.gaussian_filter(h.astype(np.float64), 2.0) - ndimage.gaussian_filter(h.astype(np.float64), 6.0)
    return np.clip(1.0 + lap / 140.0, 0.9, 1.04).astype(np.float32)

def build_texture(g, Hg, SEAg, slope_g, aspect_g, W, seed, far=False, with_osm=True, place_discs=None, town_fn=None):
    ex = (g['nx'] - 1) * g['dx']; ey = (g['ny'] - 1) * g['dx']
    H = int(round(W * ey / ex))
    mpp = ex / W
    gi, gj = pixel_grid_coords(g, W, H)
    elev = up(Hg, gi, gj)
    slp = up(slope_g, gi, gj)
    asp_s = up(np.cos(np.radians(aspect_g)) * -1.0, gi, gj)     # +1 = esposto a sud
    sea = up(SEAg.astype(np.float32), gi, gj) > 0.5
    depth = np.where(sea, -elev, 0)
    cls = rasterize_osm(W, H, g) if with_osm else np.full((H, W), UNSET, np.uint8)
    if place_discs:
        img = Image.fromarray(cls); dr = ImageDraw.Draw(img)
        for (x, y, r) in place_discs:
            px, py = to_px(x, y, g, W, H); rp = r / mpp
            dr.ellipse([px - rp, py - rp, px + rp, py + rp], fill=TOWN)
        cls = np.asarray(img, dtype=np.uint8).copy()
    n_big = fbm((H, W), [max(2, 300 / mpp), max(2, 90 / mpp)], [0.7, 0.3], seed + 10)
    n_mid = noise((H, W), max(2, 40 / mpp), seed + 11)
    etna_d = None
    if far:
        ex_, ey_ = ll2xy(37.7510, 14.9934)
        gx_ = g['x0'] + gi * g['dx']; gy_ = g['y0'] + gj * g['dx']
        etna_d = np.hypot(gx_ - ex_, gy_ - ey_)
    if town_fn is not None:
        cls = town_fn(cls, elev, slp, sea, gi, gj, mpp, (H, W))
    cls = classify_rules(cls, elev, slp, asp_s, n_big, n_mid, far=far, etna_d=etna_d)
    # costa: spiaggia sottile dove la terra e' bassa vicino al mare
    land = ~sea
    near_sea = ndimage.binary_dilation(sea, iterations=max(1, int(round(18 / mpp)))) & land
    cls[near_sea & (elev < 4.5) & (cls != TOWN) & (cls != ROAD)] = BEACH
    cls[sea] = SEA
    if far:
        col = colorize_far(cls, elev, (H, W), seed, etna_d)
    else:
        col = colorize(cls, elev, slp, depth, (H, W), seed, far=far, mpp=mpp)
    ao = up(ao_from(Hg, g['dx']), gi, gj)
    col *= ao[..., None]
    # rendi coerenti i colori a scala grande (variazione lenta)
    col *= (0.93 + 0.14 * n_big)[..., None]
    return np.clip(col, 0, 1), cls, (W, H)

NEAR_PLACES = []
for e in osm:
    t = e.get('tags') or {}
    if e['type'] == 'node' and t.get('place') in ('town', 'village', 'hamlet', 'suburb'):
        x, y = ll2xy(e['lat'], e['lon'])
        NEAR_PLACES.append((float(x), float(y), t['place'], t.get('name', '')))

def near_towns(cls, elev, slp, sea, gi, gj, mpp, shape):
    H, W = shape
    X = NEAR['x0'] + gi * NEAR['dx']; Y = NEAR['y0'] + gj * NEAR['dx']
    nz = fbm(shape, [max(2, 120 / mpp), max(2, 40 / mpp)], [0.6, 0.4], 77)
    town = np.zeros(shape, bool)
    land = ~sea
    coastal_ref = np.zeros(shape, bool)
    for (px, py, kind, name) in NEAR_PLACES:
        R = {'town': 520, 'village': 260, 'suburb': 260, 'hamlet': 110}[kind]
        x0, x1 = px - 2 * R - 1700, px + 2 * R + 1700
        y0, y1 = py - 2 * R - 1700, py + 2 * R + 1700
        c0 = int(max(0, (x0 - NEAR['x0']) / (EXT_X / W))); c1 = int(min(W, (x1 - NEAR['x0']) / (EXT_X / W)))
        r0 = int(max(0, (NEAR['y0'] + EXT_Y - y1) / (EXT_Y / H))); r1 = int(min(H, (NEAR['y0'] + EXT_Y - y0) / (EXT_Y / H)))
        if c1 <= c0 or r1 <= r0:
            continue
        sl_ = (slice(r0, r1), slice(c0, c1))
        d = np.hypot(X[sl_] - px, Y[sl_] - py)
        hc = float(h_at_quick(px, py))
        core = (d < R * (0.75 + 0.6 * nz[sl_])) & (slp[sl_] < 32) & (np.abs(elev[sl_] - hc) < 70 + R * 0.25)
        town[sl_] |= core
        if kind in ('town', 'village', 'suburb') and hc < 80:
            coastal_ref[sl_] |= d < 1700
    # fascia urbana costiera (Letojanni, Mazzeo, S. Alessio, Giardini)
    dsea = ndimage.distance_transform_edt(~sea) * mpp
    strip = coastal_ref & land & (dsea < 260 + 120 * nz) & (elev < 32) & (slp < 12) & (nz > 0.32)
    town |= strip
    town &= land
    keep = (cls == UNSET) | (cls == GRASS) | (cls == CROP) | (cls == SCRUB)
    cls[town & keep] = TOWN
    return cls

def h_at_quick(x, y):
    gi_ = (x - NEAR['x0']) / NEAR['dx']; gj_ = (y - NEAR['y0']) / NEAR['dx']
    return ndimage.map_coordinates(Hn, [[gj_], [gi_]], order=1, mode='nearest')[0]

print('texture vicina...')
tex_n, cls_n, (W_N, H_N) = build_texture(NEAR, Hn, SEAn, slope, aspect, W_N, 100, town_fn=near_towns)
img = Image.fromarray((tex_n * 255 + 0.5).astype(np.uint8))
img.save(f'{OUT}/terrain_near_4k.webp', quality=86, method=4)
img.resize((2048, int(round(2048 * H_N / W_N))), Image.LANCZOS).save(f'{OUT}/terrain_near_2k.webp', quality=88, method=4)

# copertura del suolo sulla griglia vicina (per la fisica delle termiche)
gx_px = ((np.arange(NEAR['nx'])) * NEAR['dx'] / EXT_X * W_N).clip(0, W_N - 1).astype(int)
gy_px = ((EXT_Y - np.arange(NEAR['ny']) * NEAR['dx']) / EXT_Y * H_N).clip(0, H_N - 1).astype(int)
lc = cls_n[np.ix_(gy_px, gx_px)].astype(np.uint8)
open(f'{OUT}/landcover_near.b64.txt', 'w').write(base64.b64encode(lc.tobytes()).decode())
print('copertura:', {k: int((lc == v).sum()) for k, v in
      dict(sea=SEA, beach=BEACH, town=TOWN, crop=CROP, grass=GRASS, scrub=SCRUB, wood=WOOD, rock=ROCK, gravel=GRAVEL, road=ROAD).items()})

# ---------------------------------------------------------------- texture lontana
print('texture lontana...')
gyf, gxf = np.gradient(Hf.astype(np.float64), FAR['dx'])
slope_f = np.degrees(np.arctan(np.hypot(gxf, gyf))).astype(np.float32)
aspect_f = (np.degrees(np.arctan2(-gxf, -gyf)) % 360).astype(np.float32)
discs = []
for e in osm:
    t = e.get('tags') or {}
    if e['type'] == 'node' and t.get('place') in ('city', 'town', 'village'):
        x, y = ll2xy(e['lat'], e['lon'])
        r = {'city': 1500, 'town': 700, 'village': 260}[t['place']]
        discs.append((float(x), float(y), r))
tex_f, cls_f, (W_F, H_F) = build_texture(FAR, Hf, SEAf, slope_f, aspect_f, 2048, 300, far=True, with_osm=False, place_discs=discs)
Image.fromarray((tex_f * 255 + 0.5).astype(np.uint8)).save(f'{OUT}/terrain_far.webp', quality=86, method=4)

# ---------------------------------------------------------------- mappa (rilievo ombreggiato + curve di livello)
print('mappa...')
MW = 2048
MH = int(round(MW * H_N / W_N))
base = np.asarray(img.resize((MW, MH), Image.LANCZOS), dtype=np.float32) / 255.0
gi, gj = pixel_grid_coords(NEAR, MW, MH)
hm = up(Hn, gi, gj)
seam = up(SEAn.astype(np.float32), gi, gj) > 0.5
mpp_m = EXT_X / MW
gyy, gxx = np.gradient(hm.astype(np.float64), mpp_m)
gyy = -gyy                                   # le righe immagine crescono verso sud
az, alt = math.radians(315), math.radians(42)
nx_, ny_, nz_ = -gxx, -gyy, np.ones_like(gxx)
nl = np.sqrt(nx_ ** 2 + ny_ ** 2 + nz_ ** 2)
lx, ly, lz = math.sin(az) * math.cos(alt), math.cos(az) * math.cos(alt), math.sin(alt)
shade = np.clip((nx_ * lx + ny_ * ly + nz_ * lz) / nl, 0, 1).astype(np.float32)
mp = base * (0.45 + 0.75 * shade)[..., None]
lev = np.floor(hm / 50.0)
edge = (np.abs(np.diff(lev, axis=0, prepend=lev[:1])) + np.abs(np.diff(lev, axis=1, prepend=lev[:, :1]))) > 0
major = (np.abs(np.diff(np.floor(hm / 250.0), axis=0, prepend=np.floor(hm[:1] / 250.0))) +
         np.abs(np.diff(np.floor(hm / 250.0), axis=1, prepend=np.floor(hm[:, :1] / 250.0)))) > 0
mp[edge & ~seam] *= 0.78
mp[major & ~seam] *= 0.62
depth_m = np.clip(-hm / 60.0, 0, 1)
seacol = np.array([0.30, 0.62, 0.72], np.float32) * (1 - depth_m[..., None]) + np.array([0.10, 0.30, 0.52], np.float32) * depth_m[..., None]
mp[seam] = seacol[seam]
Image.fromarray((np.clip(mp, 0, 1) * 255 + 0.5).astype(np.uint8)).save(f'{OUT}/map_near.webp', quality=88, method=4)

# ---------------------------------------------------------------- linee elettriche, paesi, siti
def h_at(x, y):
    """quota dal grid vicino (bilineare) o lontano"""
    gi_ = (np.asarray(x) - NEAR['x0']) / NEAR['dx']; gj_ = (np.asarray(y) - NEAR['y0']) / NEAR['dx']
    inside = (gi_ >= 0) & (gi_ <= NEAR['nx'] - 1) & (gj_ >= 0) & (gj_ <= NEAR['ny'] - 1)
    hn = ndimage.map_coordinates(Hn, [np.atleast_1d(gj_), np.atleast_1d(gi_)], order=1, mode='nearest')
    gi2 = (np.asarray(x) - FAR['x0']) / FAR['dx']; gj2 = (np.asarray(y) - FAR['y0']) / FAR['dx']
    hf = ndimage.map_coordinates(Hf, [np.atleast_1d(gj2), np.atleast_1d(gi2)], order=1, mode='nearest')
    return np.where(np.atleast_1d(inside), hn, hf)

xmin, xmax = NEAR['x0'] - 1000, NEAR['x0'] + EXT_X + 1000
ymin, ymax = NEAR['y0'] - 1000, NEAR['y0'] + EXT_Y + 1000
lines = []
for e in osm:
    t = e.get('tags') or {}
    if e['type'] != 'way' or t.get('power') not in ('line', 'minor_line'):
        continue
    if t.get('location') in ('underground', 'underwater'):
        continue
    x, y = way_xy(e)
    if len(x) < 2:
        continue
    if x.max() < xmin or x.min() > xmax or y.max() < ymin or y.min() > ymax:
        continue
    v = t.get('voltage', '')
    try:
        kv = max(int(s) for s in v.split(';')) / 1000.0 if v else None
    except ValueError:
        kv = None
    kind = 'hv' if t['power'] == 'line' else 'mv'
    tower = 30.0 if (kind == 'hv' and (kv or 150) >= 100) else (22.0 if kind == 'hv' else 10.0)
    hg = h_at(x, y)
    lines.append(dict(kind=kind, kv=kv, name=t.get('name', ''), tower=tower,
                      pts=[[round(float(a), 1), round(float(b), 1), round(float(c), 1)] for a, b, c in zip(x, y, hg)]))
print('linee elettriche:', len(lines))

places = []
for e in osm:
    t = e.get('tags') or {}
    if e['type'] == 'node' and t.get('place') in ('city', 'town', 'village') and t.get('name'):
        x, y = ll2xy(e['lat'], e['lon'])
        if FAR['x0'] < x < FAR['x0'] + (FAR['nx'] - 1) * FAR['dx'] and FAR['y0'] < y < FAR['y0'] + (FAR['ny'] - 1) * FAR['dx']:
            places.append(dict(name=t['name'], type=t['place'], x=round(float(x), 1), y=round(float(y), 1),
                               h=round(float(h_at(x, y)[0]), 1)))
peaks = []
for e in osm:
    t = e.get('tags') or {}
    if e['type'] == 'node' and t.get('natural') == 'peak' and t.get('name'):
        x, y = ll2xy(e['lat'], e['lon'])
        if FAR['x0'] < x < FAR['x0'] + (FAR['nx'] - 1) * FAR['dx'] and FAR['y0'] < y < FAR['y0'] + (FAR['ny'] - 1) * FAR['dx']:
            ele = t.get('ele')
            try:
                ele = float(str(ele).replace(',', '.').split()[0]) if ele else None
            except ValueError:
                ele = None
            peaks.append(dict(name=t['name'], x=round(float(x), 1), y=round(float(y), 1),
                              h=round(float(h_at(x, y)[0]), 1), ele=ele))

def dms(d, m, s):
    return d + m / 60 + s / 3600

def launch_dir(lat, lon, prefer):
    """direzione di decollo: esposizione media del pendio vicino (gradi), vincolata al settore preferito"""
    x, y = ll2xy(lat, lon)
    i = int(round((x - NEAR['x0']) / NEAR['dx'])); j = int(round((y - NEAR['y0']) / NEAR['dx']))
    sx = -gx[j - 2:j + 3, i - 2:i + 3].mean(); sy = -gy[j - 2:j + 3, i - 2:i + 3].mean()
    a = math.degrees(math.atan2(sx, sy)) % 360
    d = (a - prefer + 540) % 360 - 180
    if abs(d) > 60:
        a = prefer
    return round(a, 1), round(float(slope[j, i]), 1)

sites = {'origin': {'lat': LAT0, 'lon': LON0, 'kx': KX, 'ky': KY}, 'takeoffs': [], 'landings': []}
for tid, name, lat, lon, alt_ref, dirs, prefer in [
        ('gallodoro', 'Gallodoro', dms(37, 53, 48), dms(15, 18, 29), 470, 'NE · E · SE', 110),
        ('veneretta', 'Monte Veneretta', dms(37, 52, 10.6), dms(15, 16, 3.4), 800, 'NE · E · SO', 80)]:
    x, y = ll2xy(lat, lon)
    hd, sl = launch_dir(lat, lon, prefer)
    sites['takeoffs'].append(dict(id=tid, name=name, lat=round(lat, 6), lon=round(lon, 6), x=round(float(x), 1),
                                  y=round(float(y), 1), h=round(float(h_at(x, y)[0]), 1), alt_ref=alt_ref,
                                  dirs=dirs, heading=hd, slope=sl))

def beach_polygon_near(lat, lon, maxd=400):
    best = None
    x0, y0 = ll2xy(lat, lon)
    for e in osm:
        t = e.get('tags') or {}
        if t.get('natural') not in ('beach', 'shingle', 'sand'):
            continue
        outer, _ = polys_of(e)
        for ring in outer:
            x, y = ll2xy([p[0] for p in ring], [p[1] for p in ring])
            d = np.min(np.hypot(x - x0, y - y0))
            if d < maxd and (best is None or d < best[0]):
                best = (d, [[round(float(a), 1), round(float(b), 1)] for a, b in zip(x, y)])
    return best[1] if best else None

for lid, name, lat, lon in [('letojanni', 'Spiaggia di Letojanni', dms(37, 52, 44), dms(15, 18, 22)),
                            ('taormina', 'Spiaggia stazione Taormina-Giardini', dms(37, 50, 36.7), dms(15, 16, 52.6))]:
    x, y = ll2xy(lat, lon)
    poly = beach_polygon_near(lat, lon)
    sites['landings'].append(dict(id=lid, name=name, lat=round(lat, 6), lon=round(lon, 6), x=round(float(x), 1),
                                  y=round(float(y), 1), h=round(float(h_at(x, y)[0]), 1), polygon=poly))

meta = {
    'version': 1,
    'origin': sites['origin'],
    'near': dict(NEAR, file='terrain_near.b64.txt', landcover='landcover_near.b64.txt', tex4k='terrain_near_4k.webp',
                 tex2k='terrain_near_2k.webp', map='map_near.webp', texW=W_N, texH=H_N),
    'far': dict(FAR, file='terrain_far.b64.txt', tex='terrain_far.webp', texW=W_F, texH=H_F),
    'encoding': 'uint16 LE, h = v/10 - 500 m; righe da sud a nord, colonne da ovest a est',
    'classes': ['mare', 'spiaggia', 'paese', 'coltivi', 'prato', 'macchia', 'bosco', 'roccia', 'greto', 'strada', 'ferrovia', 'decollo'],
    'credits': ['Copernicus DEM GLO-30 © DLR e.V. 2010-2014 e © Airbus Defence and Space GmbH 2014-2018, fornito nell\'ambito di COPERNICUS dall\'Unione Europea e dall\'ESA',
                'Dati cartografici © OpenStreetMap contributors (ODbL)'],
}
json.dump(meta, open(f'{OUT}/terrain.json', 'w'), ensure_ascii=False, indent=1)
json.dump(sites, open(f'{OUT}/sites.json', 'w'), ensure_ascii=False, indent=1)
json.dump(dict(lines=lines, places=places, peaks=peaks), open(f'{OUT}/features.json', 'w'), ensure_ascii=False)
print(json.dumps(sites['takeoffs'], ensure_ascii=False, indent=1))
print('landing polygons:', [(l['id'], None if not l['polygon'] else len(l['polygon'])) for l in sites['landings']])
print('fatto')
