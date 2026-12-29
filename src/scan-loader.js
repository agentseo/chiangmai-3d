// Отдельный чанк загрузки GLB (meshopt): подгружается лениво только рядом с Ват Чианг Ман.
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'

export async function loadGlb(url) {
  const gl = new GLTFLoader()
  gl.setMeshoptDecoder(MeshoptDecoder)
  return gl.loadAsync(url)
}
