# Рельеф поверхностей из наборов ambientCG (CC0), тех же, что дали цвет в web/tex:
#   python3 tools/relief.py <папка с *_1K-JPG.zip>   → web/tex/relief.jpg
# Кирпич — из нашей же web/tex/brick.jpg: набор-источник не известен, поэтому высота взята по цвету (красное — кирпич, серое — шов).
# Семь квадратов друг под другом: красный и зелёный — наклон поверхности вправо и вверх, синий — шероховатость.
import sys, io, os, zipfile
import numpy as np
from PIL import Image
D, N = sys.argv[1], 512
# набор и сила наклона
SETS = [('Asphalt033', 1.6), ('PavingStones092', 1.2), ('RoofingTiles013A', 1), ('RoofingTiles012A', 1), ('CorrugatedSteel007A', 1), ('Plaster003', 1.4)]
out = []
for name, k in SETS:
    z = zipfile.ZipFile(f'{D}/{name}.zip')
    im = lambda m, c: np.asarray(Image.open(io.BytesIO(z.read(next(x for x in z.namelist() if x.endswith(f'_{m}.jpg'))))).convert(c).resize((N, N), Image.LANCZOS), np.float32) / 255
    n = im('NormalGL', 'RGB') * 2 - 1
    s = n[..., :2] / np.maximum(n[..., 2:], .25) * k
    s -= s.mean((0, 1))
    q = im('Roughness', 'L')
    print(name, 'наклон', np.abs(s).mean().round(3), 'шероховатость', q.mean().round(2), q.std().round(3))
    out.append(np.dstack([np.clip(s * .4 + .5, 0, 1), q]))
T = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../web/tex/')
b = np.asarray(Image.open(T + 'brick.jpg').convert('RGB').resize((N, N)), np.float32) / 255
h = np.clip((b[..., 0] - b[..., 2]) / (b[..., 0] + .05) * 2.2 - .35, 0, 1)
for ax in (0, 1):
    for _ in range(2): h = (np.roll(h, 1, ax) + 2 * h + np.roll(h, -1, ax)) / 4
s = np.dstack([np.roll(h, 1, 1) - np.roll(h, -1, 1), np.roll(h, -1, 0) - np.roll(h, 1, 0)]) * 1.6
print('brick наклон', np.abs(s).mean().round(3))
out.append(np.dstack([np.clip(s * .4 + .5, 0, 1), .95 - .15 * h]))
f = T + 'relief.jpg'
Image.fromarray((np.vstack(out) * 255 + .5).astype('u1')).save(f, quality=82, subsampling=0, optimize=True)
print(os.path.getsize(f) // 1024, 'КБ')
