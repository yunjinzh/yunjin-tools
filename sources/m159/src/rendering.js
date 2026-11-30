import * as THREE from 'three';
import { CSM } from 'three/addons/csm/CSM.js';
import { Sky } from 'three/addons/objects/Sky.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { FXAAShader } from 'three/addons/shaders/FXAAShader.js';

// A stable outdoor lighting rig, with near shadows devoted to the woodwork.
export function createPalaceLighting(renderer,scene,camera,width,height){
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=.94;
  renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  // The normal/AO pass must not redraw all cascades a second time.
  renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
  const csm=new CSM({camera,parent:scene,cascades:3,maxFar:3200,mode:'custom',
    customSplitsCallback:(_,near,far,out)=>out.push(90/far,420/far,1),
    shadowMapSize:2048,shadowBias:-0.000003,lightIntensity:2.5,
    lightNear:1,lightFar:6000,lightMargin:750,
    lightDirection:new THREE.Vector3(-.5,-.8,-.3).normalize()});
  csm.fade=true;csm.updateFrustums();
  csm.lights.forEach((light,i)=>{light.shadow.normalBias=[.025,.055,.14][i];light.shadow.radius=2;});
  const ambient=new THREE.HemisphereLight('#d4e4f0','#a7997e',.30);scene.add(ambient);
  const sky=new Sky();sky.scale.setScalar(1500);
  sky.material.uniforms.turbidity.value=3.2;
  sky.material.uniforms.rayleigh.value=1.5;
  sky.material.uniforms.mieCoefficient.value=.004;
  sky.material.uniforms.mieDirectionalG.value=.82;
  const envScene=new THREE.Scene();envScene.add(sky);
  const pmrem=new THREE.PMREMGenerator(renderer);let environment;
  const composer=new EffectComposer(renderer);
  composer.renderTarget1.samples=2;composer.renderTarget2.samples=2;
  composer.addPass(new RenderPass(scene,camera));
  const ao=new GTAOPass(scene,camera,width,height,undefined,
    {radius:1.1,thickness:.7,distanceExponent:1.5,distanceFallOff:1,samples:16},
    {radius:5,samples:16});
  ao.normalMaterial.side=THREE.DoubleSide;
  ao.blendIntensity=.65;composer.addPass(ao);composer.addPass(new OutputPass());
  const fxaa=new ShaderPass(FXAAShader);composer.addPass(fxaa);
  const registered=new Set();let highQuality=true;
  const lastCamera=new THREE.Matrix4(),lastProjection=new THREE.Matrix4();
  function registerMaterial(m){
    if(registered.has(m))return;registered.add(m);
    renderer.shadowMap.needsUpdate=true;
    for(const key of ['map','normalMap','roughnessMap','metalnessMap','aoMap'])if(m[key]){
      m[key].anisotropy=Math.min(16,renderer.capabilities.getMaxAnisotropy());
      m[key].minFilter=THREE.LinearMipmapLinearFilter;m[key].magFilter=THREE.LinearFilter;
      m[key].generateMipmaps=true;m[key].needsUpdate=true;
    }
    m.envMapIntensity=.28;
    // Geometric and normal-map variance already feed Three's specular AA.
    if(m.roughness<.3)m.roughness=.3;
    csm.setupMaterial(m);
  }
  function setSun(time,refreshEnvironment=false){
    const phase=(time-6)/12*Math.PI;
    const dir=new THREE.Vector3(Math.cos(phase)*1.05,Math.max(.12,Math.sin(phase)),.42).normalize();
    csm.lightDirection.copy(dir).negate();
    renderer.shadowMap.needsUpdate=true;
    csm.lights.forEach(l=>{l.intensity=2.0+Math.sin(phase)*1.15;l.color.set(time>16.6?'#ffdbb0':'#fff1dc');});
    ambient.intensity=time>17?.22:.30;
    sky.material.uniforms.sunPosition.value.copy(dir);
    if(refreshEnvironment||!environment){
      environment?.dispose();environment=pmrem.fromScene(envScene,.025,.5,4000);
      scene.environment=environment.texture;scene.environmentIntensity=.28;
      scene.background=environment.texture;scene.backgroundIntensity=.7;scene.backgroundBlurriness=.015;
    }
  }
  function resize(w,h){composer.setSize(w,h);const ratio=renderer.getPixelRatio();fxaa.material.uniforms.resolution.value.set(1/(w*ratio),1/(h*ratio));csm.updateFrustums();}
  resize(width,height);setSun(15,true);
  return {csm,registerMaterial,setSun,resize,
    setQuality(value){highQuality=value;ao.enabled=value;},
    render(){
      camera.updateMatrixWorld();
      if(!lastCamera.equals(camera.matrixWorld)||!lastProjection.equals(camera.projectionMatrix)){
        renderer.shadowMap.needsUpdate=true;
        lastCamera.copy(camera.matrixWorld);lastProjection.copy(camera.projectionMatrix);
      }
      csm.update();composer.render();
    },
    get quality(){return highQuality;}
  };
}
