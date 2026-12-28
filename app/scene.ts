import * as T from 'three'
const fragmentShader=`
uniform vec2 resolution;
uniform float phase,glass,aspect,zoom;
varying vec3 norm;
float rand(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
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
float noise=rand(gl_FragCoord.xy)-.5;
vec2 q=p;
if(glass>.5){
q+=.012*sin(q.yx*19.+phase)+noise*.052*vec2(1.,.64)+norm.xy*.12;
}
vec2 bend=q*vec2(1.-.08*q.x*q.x,1.-.21*q.x*q.x);
vec2 grid=abs(fract(bend*32.+.5)-.5);
float line=1.-smoothstep(.006,.06,min(grid.x,grid.y));
vec2 tile=fract(bend*vec2(.64,2.1)+vec2(.5,phase*.08));
float ink=logo(tile*vec2(4.62,1.35)-vec2(0,.17));
float val=line*.086+ink*(.14+noise*.055);
if(glass>.5){
val+=pow(abs(sin(q.x*12.+q.y*3.+phase+sin(q.y*10.)*.5)),8.)*.27+noise*.16+.38*pow(1.-abs(norm.z),2.);
val+=ink*.27;}
vec2 z=(q-vec2(0.,aspect<.85?.03:.061))*4.61/min(aspect*(aspect<.85?.69:.775),1.65)+vec2(2.3,.5);
float mark=logo(z)*zoom;
val+=mark*1.35;
vec3 c=vec3(val)+vec3(.005,.01,.016)*max(0.,-p.y*3.);
c+=vec3(.0,.21,.25)*smoothstep(.1,1.6,phase)*(1.-smoothstep(2.,4.,phase))*exp(-6.*length(p));
if(aspect<1.5)c=mix(c*.42+vec3(0.,.49,.56)*exp(-7.*length(p+vec2(.17,0.)))*(.35+glass),vec3(1.),clamp(mark,0.,1.));
gl_FragColor=vec4(c,1.);
}`
export function createScene(canvas:HTMLCanvasElement){
const context=canvas.getContext('webgl2',{antialias:true})
if(!context)return
const renderer=new T.WebGLRenderer({canvas,context})
const scene=new T.Scene(),camera=new T.PerspectiveCamera(45,1,.1,50)
const size=new T.Vector2()
const shared={resolution:{value:size},aspect:{value:1},phase:{value:0},zoom:{value:1}}
function surface(glass:number){return new T.ShaderMaterial({uniforms:{...shared,glass:{value:glass}},vertexShader:`varying vec3 norm;void main(){norm=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader})}
const wall=new T.Mesh(new T.PlaneGeometry(40,40),surface(0))
wall.position.z=-4
const shape=new T.Shape()
;[[-.5,.435],[-.155,.435],[0,.302],[.155,.435],[.5,.435],[.5,.14],[.344,0],[.5,-.14],[.5,-.435],[.155,-.435],[0,-.302],[-.155,-.435],[-.5,-.435],[-.5,-.14],[-.344,0],[-.5,.14]].forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y))
shape.closePath()
const geometry=new T.ExtrudeGeometry(shape,{depth:.095,bevelSize:.007,bevelThickness:.008,bevelSegments:4})
geometry.center()
const crystal=new T.Mesh(geometry,surface(1))
scene.add(wall,crystal)
function resize(){
const w=canvas.clientWidth,h=canvas.clientHeight
renderer.setPixelRatio(Math.min(devicePixelRatio,1.6,1800/w))
renderer.setSize(w,h,false);renderer.getDrawingBufferSize(size)
camera.aspect=shared.aspect.value=w/h;camera.updateProjectionMatrix()
}
resize()
return {resize,draw(t:number,x:number,y:number){
shared.phase.value=t;shared.zoom.value=1-T.MathUtils.smoothstep(t,2.2,3.8)
const a=camera.aspect,s=Math.min(a*(a<.85?.915:a<1.5?.57:.54),1.22)
camera.position.set(x*.025,y*.02,1.207+.054*s+Math.min(t,4)*.04)
camera.lookAt(0,0,0)
crystal.visible=t<10
crystal.scale.setScalar(s)
crystal.position.y=a<.85?-.012:-.024
crystal.rotation.set(y*.13,x*.21+Math.max(t-1.8,0)*.52,0)
renderer.render(scene,camera)
},dispose(){for(const m of [wall,crystal]){m.geometry.dispose();m.material.dispose()}renderer.dispose()}}
}
