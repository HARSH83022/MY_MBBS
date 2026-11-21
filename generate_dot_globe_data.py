import json
import urllib.request
import math
from PIL import Image, ImageDraw

print("Downloading GeoJSON...")
url = 'https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson'
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
with urllib.request.urlopen(req, timeout=25) as resp:
    geojson = json.loads(resp.read().decode('utf-8'))

W, H = 4096, 2048
mask = Image.new('L', (W, H), 0)
draw = ImageDraw.Draw(mask)

def project(lng, lat):
    x = int((lng + 180.0) / 360.0 * W)
    y = int((90.0 - lat) / 180.0 * H)
    return min(max(x, 0), W - 1), min(max(y, 0), H - 1)

print("Rasterizing land polygons...")
for feature in geojson['features']:
    geom = feature.get('geometry', {})
    gtype = geom.get('type')
    coords = geom.get('coordinates', [])
    polys = [coords] if gtype == 'Polygon' else coords if gtype == 'MultiPolygon' else []
    for poly in polys:
        if not poly or not poly[0]:
            continue
        pts = [project(p[0], p[1]) for p in poly[0]]
        if len(pts) >= 3:
            draw.polygon(pts, fill=255)

print("Sampling uniform spherical dot grid...")
d_lat = 1.4 # Degrees between parallels
lat_steps = int(150 / d_lat) # -70 to +80

land_dots = []

for i in range(lat_steps):
    lat = -70.0 + i * d_lat
    lat_rad = math.radians(lat)
    cos_lat = math.cos(lat_rad)
    if cos_lat <= 0.05:
        continue
    
    # Uniform spacing along parallel
    circumference_ratio = cos_lat
    n_lng = max(int(round((360.0 / d_lat) * circumference_ratio)), 8)
    d_lng = 360.0 / n_lng

    for j in range(n_lng):
        lng = -180.0 + j * d_lng
        px, py = project(lng, lat)
        if mask.getpixel((px, py)) > 128:
            land_dots.append([round(lat, 2), round(lng, 2)])

print(f"Total land dots sampled: {len(land_dots)}")

# Extract simplified world coastlines/borders for vector lines
world_outlines = []
for feature in geojson['features']:
    geom = feature.get('geometry', {})
    gtype = geom.get('type')
    coords = geom.get('coordinates', [])
    polys = [coords] if gtype == 'Polygon' else coords if gtype == 'MultiPolygon' else []
    for poly in polys:
        if not poly or not poly[0]:
            continue
        ring = poly[0]
        if len(ring) < 4:
            continue
        # Simplify: sample every 2nd or 3rd point
        step = max(1, len(ring) // 60)
        simplified = [[round(p[1], 2), round(p[0], 2)] for p in ring[::step]]
        world_outlines.append(simplified)

# Extract focus destination detailed boundaries
target_map = {
    'India': 'india',
    'Russia': 'russia',
    'Georgia': 'georgia',
    'Kazakhstan': 'kazakhstan',
    'Philippines': 'philippines',
    'Uzbekistan': 'uzbekistan'
}
focus_destinations = {}
for feature in geojson['features']:
    props = feature.get('properties', {})
    name = props.get('name', '')
    if name in target_map:
        key = target_map[name]
        focus_destinations[key] = feature.get('geometry', {})

# Tag land dots with destination country IDs for unified single-mesh dot coloring
def point_in_poly(x, y, ring):
    inside = False
    n = len(ring)
    for i in range(n):
        j = (i - 1) % n
        xi, yi = ring[i][0], ring[i][1]
        xj, yj = ring[j][0], ring[j][1]
        intersect = ((yi > y) != (yj > y)) and (x < (xj - xi) * (y - yi) / (yj - yi) + xi)
        if intersect:
            inside = not inside
    return inside

tagged_dots = []
for lat, lng in land_dots:
    matched = None
    for key, geom in focus_destinations.items():
        gtype = geom.get('type')
        coords = geom.get('coordinates', [])
        polys = [coords] if gtype == 'Polygon' else coords if gtype == 'MultiPolygon' else []
        in_country = False
        for poly in polys:
            if poly and poly[0] and point_in_poly(lng, lat, poly[0]):
                in_country = True
                break
        if in_country:
            matched = key
            break
    if matched:
        tagged_dots.append([lat, lng, matched])
    else:
        tagged_dots.append([lat, lng])

import os
os.makedirs('public/data', exist_ok=True)

with open('public/data/world-land-dots.json', 'w', encoding='utf-8') as f:
    json.dump(tagged_dots, f)

with open('public/data/world-outlines.json', 'w', encoding='utf-8') as f:
    json.dump(world_outlines, f)

with open('public/data/focus-destinations.json', 'w', encoding='utf-8') as f:
    json.dump(focus_destinations, f)

print(f"Saved world-land-dots.json ({os.path.getsize('public/data/world-land-dots.json')} bytes)")
print(f"Saved world-outlines.json ({os.path.getsize('public/data/world-outlines.json')} bytes)")
print(f"Saved focus-destinations.json ({os.path.getsize('public/data/focus-destinations.json')} bytes)")
