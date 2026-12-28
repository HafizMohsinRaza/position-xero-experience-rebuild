import * as T from "three";
import { heroShader } from "./heroShader";
import { buildWall } from "./wall";
const fragmentShader = `
uniform vec2 resolution;
uniform float phase,glass,aspect;
varying vec3 norm;
float rand(vec2 p){
 vec3 v=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
 v+=dot(v,v.yzx+19.19);
 return fract((v.x+v.y)*v.z);
}
${heroShader}
float block(vec2 p,vec2 s){return 1.-smoothstep(-.004,.004,max(abs(p.x)-s.x,abs(p.y)-s.y));}
float logo(vec2 p){
vec2 q=p-vec2(.53,.5);
float x=block(q,vec2(.53,.5))*step(abs(abs(q.x)-abs(q.y)*1.12),.39);
q.x-=1.18;
float e=max(block(q+vec2(.37,0),vec2(.145,.5)),max(block(vec2(q.x,abs(q.y)-.385),vec2(.51,.115)),block(q+vec2(.035,0),vec2(.475,.102))));
q.x-=1.19;
float r=max(block(q-vec2(0,.18),vec2(.52,.32))*(1.-block(q-vec2(.05,.18),vec2(.205,.098))),max(block(q+vec2(.37,0),vec2(.15,.5)),block(vec2(q.x+q.y*.82-.03,q.y+.29),vec2(.19,.21))));
q.x-=1.18;
float o=block(q,vec2(.515,.5))*(1.-block(q,vec2(.24,.269)));
return max(max(x,e),max(r,o));}
void main(){
vec2 uv=gl_FragCoord.xy/resolution;
vec2 p=(uv-.5)*vec2(aspect,1.);
float noise=rand(gl_FragCoord.xy+rand(gl_FragCoord.yx)*37.)-.5;
if(phase<2.85){gl_FragColor=vec4(hero(p,noise),1.);return;}
vec2 q=p;
if(glass>.5){
q+=min(aspect,1.)*(.003*sin(q.yx*19.+phase)+noise*.027*vec2(1.,.64))+normalize(norm).xy*.12;
}
vec2 bend=q*vec2(1.-.08*q.x*q.x,1.-.37*q.x*q.x);
vec2 grid=abs(fract(bend*32.+.5)-.5);
float line=1.-smoothstep(.006,.06,min(grid.x,grid.y));
vec2 tile=fract(bend*vec2(.42,1.45)+vec2(.82,.5+phase*.08));
float ink=logo(tile*vec2(4.62,1.35)-vec2(0,.17));
float val=line*.067+ink*(.1+noise*.063)*smoothstep(.1,.75,abs(q.x));
if(glass>.5){
val+=pow(abs(sin(q.x*18.+q.y*2.+phase+sin(q.y*12.)*.32)),8.)*.3+noise*.18+.38*pow(1.-abs(normalize(norm).z),2.);
val+=ink*.14;}
vec3 c=vec3(val)+vec3(.005,.01,.016)*max(0.,-p.y*3.);
c+=vec3(.0,.21,.25)*smoothstep(.1,1.6,phase)*(1.-smoothstep(2.,4.,phase))*exp(-6.*length(p));
if(aspect<1.5)c=c*.42+vec3(0.,.66,.74)*exp(-6.*length(p+vec2(.1,0.)))*(.35+glass);
float gallery=smoothstep(2.7,3.5,phase)*(1.-smoothstep(10.8,11.3,phase));
if(gallery>0.){
  vec3 tint=.5+.5*cos(vec3(0.,2.,4.)+phase*2.3);
  float sparkle=rand(floor((q+sin(q.yx*38.)*.014)*21.));
  float band=pow(abs(sin(q.y*21.+phase+sin(q.x*30.)*.18)),6.);
  vec3 reflection=mix(tint,vec3(.9),step(.54,sparkle))*sparkle*band;
  c=mix(c,c*.34+glass*(reflection*.72+noise*.07+.036)+tint*.052*exp(-length(p)*3.),gallery);
  if(aspect<.85){
    float finalPanel=smoothstep(9.,10.55,phase);
    vec3 blue=vec3(.035,.35,.57)*(.62+glass*.91)*exp(-2.6*length(p));
    c=mix(c,c*.53+blue+noise*.05,finalPanel);
  }
}
if(phase<3.35)c=mix(hero(p,noise),c,smoothstep(2.85,3.35,phase));
gl_FragColor=vec4(c,1.);
}`;
export function createScene(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", { antialias: true });
  if (!context) return;
  const renderer = new T.WebGLRenderer({ canvas, context });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(45, 1, 0.1, 50);
  const size = new T.Vector2();
  const typeWall = buildWall();
  const shared = {
    motion: { value: 1 },
    age: { value: 0 },
    pull: { value: 0 },
    span: { value: 1 },
    pointer: { value: new T.Vector2() },
    typeWall: { value: typeWall },
    resolution: { value: size },
    aspect: { value: 1 },
    phase: { value: 0 },
  };
  function surface(glass: number) {
    return new T.ShaderMaterial({
      uniforms: { ...shared, glass: { value: glass } },
      vertexShader: `varying vec3 norm;void main(){norm=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader,
    });
  }
  const wall = new T.Mesh(new T.PlaneGeometry(40, 40), surface(0));
  wall.position.z = -4;
  const shape = new T.Shape();
  [
    [-0.5, 0.435],
    [-0.155, 0.435],
    [0, 0.302],
    [0.155, 0.435],
    [0.5, 0.435],
    [0.5, 0.14],
    [0.344, 0],
    [0.5, -0.14],
    [0.5, -0.435],
    [0.155, -0.435],
    [0, -0.302],
    [-0.155, -0.435],
    [-0.5, -0.435],
    [-0.5, -0.14],
    [-0.344, 0],
    [-0.5, 0.14],
  ].forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y)));
  shape.closePath();
  const geometry = new T.ExtrudeGeometry(shape, {
    depth: 0.095,
    bevelSize: 0.007,
    bevelThickness: 0.008,
    bevelSegments: 4,
  });
  geometry.center();
  const crystal = new T.Mesh(geometry, surface(1));
  const diagonal = new T.Vector3(1, 1, 0).normalize();
  const roll = new T.Quaternion();
  scene.add(wall, crystal);
  let quality = 1;
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6, 1800 / w) * quality);
    renderer.setSize(w, h, false);
    renderer.getDrawingBufferSize(size);
    camera.aspect = shared.aspect.value = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  return {
    resize,
    draw(
      t: number,
      x: number,
      y: number,
      movingSlowly: boolean,
      age: number,
      reduced: boolean,
    ) {
      shared.motion.value = reduced ? 0 : 1;
      // Reduce fragment load only during sequences of slow frames.
      const requested = movingSlowly || age < 4 ? 0.62 : 1;
      if (quality !== requested) {
        quality = requested;
        resize();
      }
      shared.phase.value = t;
      shared.age.value = age;
      shared.pointer.value.set(x, y);
      const pull = (shared.pull.value =
        1 - T.MathUtils.smootherstep(age, 2.65, 6.35));
      const u = T.MathUtils.smoothstep(t, 0.12, 0.64);
      const arc = reduced
        ? 0
        : Math.PI * 2 * T.MathUtils.smootherstep(t, 0, 1.36);
      const leave = 1 - T.MathUtils.smoothstep(t, 2.42, 3.55);
      const tilt = T.MathUtils.smoothstep(t, 0.12, 1.36) * leave;
      const a = camera.aspect,
        s =
          a > 2
            ? 0.82
            : Math.min(a * (a < 0.85 ? 0.915 : a < 1.5 ? 0.57 : 0.545), 1.22);
      const phone = a < 0.86;
      const resting = phone ? 0.917 * a : Math.min(0.766, a * 0.68);
      const finalScale = T.MathUtils.lerp(s, resting, leave);
      shared.span.value =
        (phone ? a * 0.63 : Math.min(1.06, a * 0.9)) * (1 + pull * 0.99);
      camera.position.set(
        x * 0.025 + Math.sin(arc) * 0.105,
        y * 0.02 + (1 - Math.cos(arc)) * 0.045,
        1.207 + 0.054 * finalScale + Math.min(t, 4) * 0.04 - 0.52 * pull,
      );
      camera.lookAt(0, 0, 0);
      crystal.visible = t < 11.2;
      crystal.position.x =
        a < 0.85 ? 0.09 * T.MathUtils.smoothstep(t, 10, 10.8) : 0;
      crystal.scale.setScalar(
        finalScale *
          (1 - (phone ? 0.04 : 0.123) * u * leave) *
          (a < 0.85 ? 1 + 0.56 * T.MathUtils.smoothstep(t, 9, 10.6) : 1),
      );
      crystal.position.y = a < 0.85 ? -0.012 : -0.024;
      crystal.rotation.set(
        y * 0.04,
        x * 0.04 + Math.sin(Math.max(t - 1.8, 0) * 1.3) * 0.32 * (1 - leave),
        0.08 * u * leave,
      );
      crystal.quaternion.multiply(
        roll.setFromAxisAngle(diagonal, 0.38 * u * leave + 1.17 * tilt),
      );
      renderer.render(scene, camera);
    },
    dispose() {
      typeWall.dispose();
      for (const m of [wall, crystal]) {
        m.geometry.dispose();
        m.material.dispose();
      }
      renderer.dispose();
    },
  };
}
