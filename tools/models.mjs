// Упрощение открытых 3D-сканов для браузера: raw/objaverse/*.glb -> raw/models/*.glb (в web/ их кладёт tools/bake.mjs)
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'
import { weld, simplify, dedup, prune, textureCompress, quantize, flatten, join } from '@gltf-transform/functions'
import { MeshoptSimplifier } from 'meshoptimizer'; import sharp from 'sharp'; import fs from 'node:fs'
const list = { chiangman: ['35b45a11afca408abe7c03058df4bdf5', 60000, 1024], hokham: ['ddc29af94ccc4f7dbd57497d215a1698', 50000, 1024], templepacha: ['72c093b4bae9444b984d5af00341d8c6', 40000, 512], chulamani: ['4aad7852a0b9496b8d24cb2d31b2ebda', 30000, 1024], guard: ['6f71bf92bf4d4d43b2dec7f1ba218dfa', 9000, 512], lion: ['535bcbb6be3848c59e3c6ff2700bca0b', 6000, 512], thaihouse: ['202e9026080e4e02bf1ed6a5b2aef770', 20000, 512], palm: ['26e787f2ff2e4c0fb004c3b0210805a3', 12000, 512], scooter: ['5e9b5072b2224ba982366490ad5f31d9', 3600, 256] }
await MeshoptSimplifier.ready; fs.mkdirSync('raw/models', { recursive: true })
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS), only = process.argv.slice(2)
for (const [n, [id, tris, tex]] of Object.entries(list)) {
  if (only.length && !only.includes(n)) continue
  const d = await io.read(`raw/objaverse/${id}.glb`); let t = 0
  for (const m of d.getRoot().listMeshes()) for (const p of m.listPrimitives()) t += (p.getIndices()?.getCount() ?? p.getAttribute('POSITION').getCount()) / 3
  await d.transform(dedup(), weld(), ...(t > tris * 1.1 ? [simplify({ simplifier: MeshoptSimplifier, ratio: tris / t, error: 0.02, lockBorder: false })] : []), textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [tex, tex], quality: 82 }), prune(), quantize())
  let a = 0; for (const m of d.getRoot().listMeshes()) for (const p of m.listPrimitives()) a += p.getIndices().getCount() / 3
  await io.write(`raw/models/${n}.glb`, d); console.log(n, t | 0, '->', a | 0, (fs.statSync(`raw/models/${n}.glb`).size / 1024 | 0) + ' KB')
}
