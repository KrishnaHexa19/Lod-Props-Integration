import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { KTX2Loader } from "three/examples/jsm/loaders/KTX2Loader.js";

const PROPS_BASE_URL = "/assets/props";
const BASIS_TRANSCODER_PATH = "/basis/";

class PropsManager {
  private cache = new Map<string, THREE.Object3D>();
  private gltfLoader: GLTFLoader | null = null;

  /** Call once before loading any props. Sets up KTX2 + GLTF loaders. */
  private async initLoaders(renderer: THREE.WebGLRenderer) {
    if (this.gltfLoader) return; // Already initialized

    const ktx2Loader = new KTX2Loader();
    ktx2Loader.setTranscoderPath(BASIS_TRANSCODER_PATH);
    await ktx2Loader.detectSupport(renderer); // Picks the best GPU texture format

    this.gltfLoader = new GLTFLoader();
    this.gltfLoader.setKTX2Loader(ktx2Loader); // Enables KTX2 texture support in GLBs
  }

  /**
   * Loads a GLB from `public/assets/props/<propName>.glb`.
   * Supports KTX2 compressed textures embedded in the GLB.
   * Loaded props are cached — the same object is returned on repeat calls.
   *
   * Pass `clone: true` if you need to move/transform the prop independently.
   */
  async loadProp(
    propName: string,
    renderer: THREE.WebGLRenderer,
    { clone = false }: { clone?: boolean } = {}
  ): Promise<THREE.Object3D> {
    await this.initLoaders(renderer);

    const url = `${PROPS_BASE_URL}/${propName}.glb`;

    // Return from cache if already loaded
    if (!this.cache.has(url)) {
      const gltf = await this.gltfLoader!.loadAsync(url);
      const scene = gltf.scene ?? gltf.scenes?.[0];
      if (!scene) throw new Error(`No scene found in GLB: ${propName}`);
      this.cache.set(url, scene);
    }

    const prop = this.cache.get(url)!;
    return clone ? prop.clone(true) : prop;
  }

  /** Clears the prop cache (e.g. on scene teardown). */
  clearCache() {
    this.cache.clear();
  }
}

export const propsManager = new PropsManager();