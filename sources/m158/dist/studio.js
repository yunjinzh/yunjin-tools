/**
 * A prefiltered synthetic studio for consistent reflections in glazed ceramic,
 * painted timber and burnished metal. The paper backdrop is rendered separately.
 */
export function setStudioReflections(THREE, scene, renderer) {
  const width = 128;
  const height = 64;
  const rgb = new Uint16Array(width * height * 4);
  const lamps = [
    { dir: [-0.66, 0.67, 0.35], shape: 32, color: [8.0, 6.0, 3.8] },
    { dir: [0.22, 0.54, -0.81], shape: 13, color: [1.0, 1.12, 1.27] },
    { dir: [-0.88, 0.07, -0.47], shape: 63, color: [1.8, 1.48, 1.2] }
  ];
  const hf = THREE.DataUtils.toHalfFloat;
  for (let j = 0; j < height; j++) {
    const latitude = (j + 0.5) / height * Math.PI - Math.PI / 2;
    const y = Math.sin(latitude);
    for (let i = 0; i < width; i++) {
      const phi = (i + 0.5) / width * 2 * Math.PI - Math.PI;
      const x = Math.cos(latitude) * Math.cos(phi);
      const z = Math.cos(latitude) * Math.sin(phi);
      const upper = Math.max(0, y);
      const lower = Math.max(0, -y);
      const col = [0.16 + upper * 0.57 + lower * 0.42, 0.14 + upper * 0.58 + lower * 0.32, 0.12 + upper * 0.64 + lower * 0.22];
      for (const light of lamps) {
        const dot = Math.max(0, x*light.dir[0] + y*light.dir[1] + z*light.dir[2]);
        const intensity = Math.pow(dot, light.shape);
        for(let k = 0; k < 3; k++) col[k] += intensity * light.color[k];
      }
      const n = (i + j*width)*4;
      for(let k = 0; k < 3; k++) rgb[n+k] = hf(col[k]);
      rgb[n+3] = hf(1);
    }
  }
  const tex = new THREE.DataTexture(rgb, width, height, THREE.RGBAFormat, THREE.HalfFloatType);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.needsUpdate = true;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromEquirectangular(tex);
  pmrem.dispose();
  tex.dispose();
  scene.environment = rt.texture;
  scene.environmentIntensity = 0.34;
  return rt;
}
