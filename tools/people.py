# Прохожие из Microsoft Rocketbox (MIT): упрощает сетку, сводит скелет к 22 костям, снимает цикл шага.
# blender -b --python tools/people.py -- Female_Adult_08 …   → raw/rocketbox/<имя>.json, дальше tools/people.mjs
import bpy, json, sys
from mathutils import Matrix, Vector
FRAMES = 24
BONES = ['Pelvis', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head'] + [s + ' ' + b for s in 'LR' for b in ('Clavicle', 'UpperArm', 'Forearm', 'Hand', 'Thigh', 'Calf', 'Foot', 'Toe0')]
KEEP = {'body': 0.235, 'head': 0.22, 'opacity': 0.62}  # какая доля треугольников остаётся: у волос меньше всего лишнего
C = Matrix(((1, 0, 0, 0), (0, 0, 1, 0), (0, -1, 0, 0), (0, 0, 0, 1)))  # вверх — y, взгляд — +z
short = lambda n: n.replace('Bip01 ', '')
def load(path):
    was = set(bpy.data.objects); bpy.ops.import_scene.fbx(filepath=path); return [o for o in bpy.data.objects if o not in was]
def home(b):  # ближайшая оставленная кость: пальцы → кисть, мимика → голова
    while b and short(b.name) not in BONES: b = b.parent
    return BONES.index(short(b.name)) if b else 0
GRIP = (0.16, 1.17, 0.2)  # где левая ладонь держит зонт у человека ростом 1.8: в городе x — влево, y — вверх, z — вперёд (src/life.js, UMB)
def turn(a0, n0, a1, n1):  # поворот, который ведёт ось a0 в a1, а нормаль n0 — в n1
    def base(a, n): a = a.normalized(); n = (n - a * n.dot(a)).normalized(); return Matrix((a, n, a.cross(n))).transposed()
    return base(a1, n1) @ base(a0, n0).inverted()
def hold(P, q, tall):  # плечо, предплечье и кисть левой руки: локоть вниз, ладонь к зонту
    k = tall / 1.8; g = Vector((GRIP[0] + 0.035, -GRIP[2], GRIP[1])) * k; h = Vector((-0.1, -0.75, 0.65)).normalized(); T = g - h * 0.085 * k
    a, b, c = q; l1 = (b - a).length; l2 = (c - b).length; d = T - P; L = min(d.length, (l1 + l2) * 0.98); u = d.normalized(); T = P + u * L
    x = (l1 * l1 - l2 * l2 + L * L) / (2 * L); pole = Vector((0.25, 0.35, -1)); pole = (pole - u * pole.dot(u)).normalized(); E = P + u * x + pole * max(0, l1 * l1 - x * x) ** 0.5
    n = (E - P).cross(T - E).normalized(); z = Vector((0, 0, -1)); return [(P, turn(b - a, z, E - P, n)), (E, turn(c - b, z, T - E, n)), (T, turn(c - b, z, h, Vector((-1, 0, 0))))]
def build(name):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    new = load(f'raw/rocketbox/{name}.fbx'); mesh = next(o for o in new if o.type == 'MESH'); arm = mesh.parent
    walk = next(o for o in load(f"raw/rocketbox/{'f' if name[0] == 'F' else 'm'}_walk_neutral_01.max.fbx") if o.type == 'ARMATURE')
    rest = [arm.matrix_world @ arm.data.bones['Bip01 ' + b].matrix_local for b in BONES]; up = []
    for b in BONES:
        p = arm.data.bones['Bip01 ' + b].parent
        while p and short(p.name) not in BONES: p = p.parent
        up.append(BONES.index(short(p.name)) if p else -1)
    rot = lambda m: m.to_quaternion().to_matrix()
    # Поза: поворот кости из записи, длины костей — свои у каждой модели
    a, b = [int(v) for v in walk.animation_data.action.frame_range]; pos = lambda f, n: at(f, n).translation
    def at(f, n): return walk.matrix_world @ walk.pose.bones['Bip01 ' + n].matrix
    bpy.context.scene.frame_set(a); p0 = at(a, 'Pelvis').translation.copy(); leg0 = (at(a, 'L Thigh').translation - at(a, 'L Calf').translation).length + (at(a, 'L Calf').translation - at(a, 'L Foot').translation).length
    bpy.context.scene.frame_set(b); p1 = at(b, 'Pelvis').translation.copy()
    q = [r.translation for r in rest]; i = BONES.index; leg = (q[i('L Thigh')] - q[i('L Calf')]).length + (q[i('L Calf')] - q[i('L Foot')]).length; k = leg / leg0
    frames = []; z = [(mesh.matrix_world @ v.co).z for v in mesh.data.vertices]; tall = max(z) - min(z)
    for f in range(FRAMES):
        t = f / FRAMES; x = a + (b - a) * t; bpy.context.scene.frame_set(int(x), subframe=x - int(x)); out = []; glob = []
        for j, n in enumerate(BONES):
            R = rot(at(x, n)); D = R @ rot(rest[j]).inverted()
            if up[j] < 0:
                # С корня снимаем только ровное движение вперёд, покачивание таза остаётся: иначе ступни скользят
                p = at(x, n).translation - p0 - (p1 - p0) * t; P = Vector((p.x * k, p.y * k, at(x, n).translation.z * k))
            else: g, d = glob[up[j]]; P = g + d @ (q[j] - q[up[j]])
            glob.append((P, D)); M = Matrix.Translation(P) @ D.to_4x4() @ Matrix.Translation(-q[j]); M = C @ M @ C.inverted(); out.append([v for r in M[:3] for v in r])
        s = i('L UpperArm')
        for j, (P, D) in zip(range(s, s + 3), hold(glob[s][0], q[s:s + 3], tall)): M = C @ (Matrix.Translation(P) @ D.to_4x4() @ Matrix.Translation(-q[j])) @ C.inverted(); out.append([v for r in M[:3] for v in r])
        frames.append(out)
    arm.animation_data_clear(); bpy.context.view_layer.objects.active = mesh
    for m in list(mesh.modifiers): mesh.modifiers.remove(m)
    parts = []; W = mesh.matrix_world.copy(); bone = {g.index: home(arm.data.bones.get(g.name)) for g in mesh.vertex_groups}
    bpy.ops.object.select_all(action='DESELECT'); mesh.select_set(True); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.separate(type='MATERIAL'); bpy.ops.object.mode_set(mode='OBJECT')
    for o in [o for o in bpy.data.objects if o.type == 'MESH']:
        kind = o.data.materials[o.data.polygons[0].material_index].name.split('_')[-1]
        d = o.modifiers.new('d', 'DECIMATE'); d.ratio = KEEP[kind]; d.use_collapse_triangulate = True
        e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); me = e.data; me.calc_loop_triangles(); uv = me.uv_layers.active.data; N = (C @ W).to_3x3().inverted().transposed()
        seen = {}; V = []; I = []
        for t in me.loop_triangles:
            for l, v in zip(t.loops, t.vertices):
                u = uv[l].uv; key = (v, round(u.x, 4), round(u.y, 4))
                if key not in seen:
                    s = {}
                    for g in me.vertices[v].groups: h = bone[g.group]; s[h] = s.get(h, 0) + g.weight
                    w = (sorted(s.items(), key=lambda z: -z[1]) + [(0, 0), (0, 0)])[:2]; z = w[0][1] + w[1][1] or 1
                    seen[key] = len(V); V.append([*(C @ W @ me.vertices[v].co), *(N @ me.vertices[v].normal).normalized(), u.x, u.y, w[0][0], w[1][0], w[0][1] / z])
                I.append(seen[key])
        parts.append({'kind': kind, 'tex': o.data.materials[o.data.polygons[0].material_index].name, 'v': V, 'i': I})
    json.dump({'name': name, 'bones': BONES, 'stride': (p1 - p0).length * k, 'frames': frames, 'parts': parts}, open(f'raw/rocketbox/{name}.json', 'w'))
    print('READY', name, 'треугольников', sum(len(p['i']) // 3 for p in parts), 'вершин', sum(len(p['v']) for p in parts), 'шаг %.2f' % ((p1 - p0).length * k))
for n in sys.argv[sys.argv.index('--') + 1:]: build(n)
