// Что внутри скачанных моделей: размеры, полигоны, автор.
import { NodeIO, getBounds } from '@gltf-transform/core'
import { ALL_EXTENSIONS } from '@gltf-transform/extensions'
import fs from 'node:fs'
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS)
for (const f of fs.readdirSync('raw/objaverse').filter((f) => f.endsWith('.glb'))) try {
  const d = await io.read('raw/objaverse/' + f), s = d.getRoot().listScenes()[0], b = getBounds(s)
  let tri = 0; for (const m of d.getRoot().listMeshes()) for (const p of m.listPrimitives()) tri += (p.getIndices()?.getCount() ?? p.getAttribute('POSITION').getCount()) / 3
  const ex = d.getRoot().getAsset().extras || {}
  console.log(f.slice(0, 8), 'tris', tri | 0, 'size', b.max.map((v, i) => +(v - b.min[i]).toFixed(2)).join('x'), 'tex', d.getRoot().listTextures().map((t) => t.getSize()?.join('x')).slice(0, 4).join(','), '|', ex.title, '|', ex.author, '|', ex.license)
} catch (e) { console.log(f.slice(0, 8), 'ERR', e.message.slice(0, 80)) }
