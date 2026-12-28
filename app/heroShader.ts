// Screen-space optical field shared by the curved wall and the faceted front mesh.
export const heroShader = `
uniform float age, pull, span, motion;
uniform vec2 pointer;
uniform sampler2D typeWall;
float ease(float a,float b,float x){return smoothstep(a,b,x);}
float boxDistance(vec2 p,vec2 extent){
 vec2 d=abs(p)-extent;return max(d.x,d.y);
}
float word(vec2 p){
 // In units of one capital height, centered on the middle of the word.
 vec2 a=abs(vec2(p.x+1.705,p.y));
 float dx=max(boxDistance(a,vec2(.565,.5)),max(.17-a.x-.5+a.y,.17-a.y-.565+a.x));
 vec2 e=p+vec2(.565,0.);
 float de=min(boxDistance(e+vec2(.37,0.),vec2(.14,.5)),min(boxDistance(vec2(e.x,abs(e.y)-.376),vec2(.51,.124)),boxDistance(e+vec2(.06,0.),vec2(.45,.106))));
 vec2 r=p-vec2(.59,0.);
 float dr=max(boxDistance(r-vec2(0,.185),vec2(.49,.315)),-boxDistance(r-vec2(.02,.193),vec2(.212,.079)));
 dr=min(dr,min(boxDistance(r+vec2(.352,.0),vec2(.138,.5)),boxDistance(vec2(r.x+r.y*.71-.025,r.y+.278),vec2(.163,.222))));
 vec2 o=p-vec2(1.772,0.);
 float dO=max(boxDistance(o,vec2(.50,.50)),-boxDistance(o,vec2(.269,.272)));
 return min(min(dx,de),min(dr,dO));
}
float lattice(vec2 point,float width){
 vec2 d=abs(fract(point+.5)-.5);
 return 1.-smoothstep(0.,width,min(d.x,d.y));
}
vec3 hero(vec2 p,float grain){
 float mobile=1.-step(.86,aspect);
 float turn=ease(.25,.65,phase);
 float ripple=1.-ease(2.33,4.18,age);
 float radius=length(p);
 float time=age*.65;
 vec3 n=normalize(norm);
 float edge=1.-abs(n.z);
 vec2 v=p;
 // The expanding wave refracts both the wall and the front face.
 if(ripple>0.){
   float wave=radius-.94*ease(1.54,4.1,age);
   float rim=exp(-abs(wave)*10.);
   float theta=atan(p.y,p.x)+time;
   v+=ripple*(p/(radius+.03))*(.34*rim*sin(23.*wave+.42*sin(theta*3.))+.15*rim);
   v+=ripple*rim*vec2(cos(theta*3.),sin(theta*4.))*.09;
   v+=ripple*exp(-radius*5.)*.37*vec2(sin(2.*theta+radius*14.),cos(3.*theta-radius*12.));
 }
 // A reversible lens travels from the centre to the viewport corners.
 float sweep=ease(.025,.61,phase);
 float travel=radius-.52*length(vec2(aspect,1.))*sweep;
 float crest=motion*exp(-abs(travel)*16.)*sin(sweep*3.14159);
 vec2 radial=p/max(radius,.001);
 v+=crest*(radial*.062+vec2(-radial.y,radial.x)*.039);
 vec2 pointerShift=pointer*vec2(.051,-.038);
 vec2 q=v-pointerShift;
 float bend=1.+(.51+1.57*mobile)*q.x*q.x;
 vec2 screen=vec2(atan(q.x*.87)/.87,q.y/bend);
 screen*=1.-pull*.38;
 vec2 wall=screen*4.95;
 vec2 local=abs(fract(wall+.5)-.5);
 float seam=smoothstep(.007,.026,min(local.x,local.y));
 float grid=lattice(screen*(37.+mobile*26.),.044);
 vec2 crossPos=abs(fract(screen*5.37+.5)-.5);
 float tick=(1.-smoothstep(.002,.005,min(crossPos.x,crossPos.y)))*(1.-smoothstep(.023,.031,max(crossPos.x,crossPos.y)));
 float led=.48+.52*lattice(screen*265.,.29);
 float panel=seam*led;
 float drift=time+phase*.74;
 vec2 uv=screen+vec2(sin(drift*.73)*.11,cos(drift*.9)*.06);
 if(glass>.5){
   float cell=rand(floor((v+grain*.002)*34.));
   uv+=.012*vec2(sin(v.y*34.+cell*1.7),cos(v.x*42.))+grain*.026+n.xy*.18;
   panel=.9+.19*grain+.065*(cell-.5);
 }
 float portraitLight=exp(-2.7*length(uv+vec2(.13*sin(drift),.02)));
 float bars=pow(.5+.5*cos(uv.x*29.+sin(uv.y*7.+drift)*1.6+drift*2.),3.);
 float stripe=1.-ease(.0,.046,abs(sin(uv.x*8.+uv.y*2.7+drift*1.5))-.36);
 vec3 cold=mix(vec3(.0,.18,.49),vec3(.008,.68,.72),.5+.5*sin(uv.x*6.+drift));
 cold*=portraitLight*(.41+.62*bars+.22*stripe);
 float monochrome=ease(.46,.75,sin(drift*1.28+.15));
 vec3 video=mix(cold,vec3(.02+bars*.48+.31*stripe)*(1.+.52*mobile),monochrome);
 vec2 printUV=vec2(screen.x*1.15+phase*.12+time*.045,screen.y*2.04)*(1.+mobile);
 float letters=texture2D(typeWall,fract(printUV)).r;
 vec3 bg=video*panel*mix(.44,1.,glass);
 bg*=mix(1.,.2+1.5*abs(screen.x),1.-glass);
 bg+=vec3(.072,.075,.082)*grid*(1.-.45*mobile)+vec3(.21)*tick;
 float textLight=ease(.47,1.17,phase)*(.042+.19*exp(-6.*length(p-vec2(.14,.02))));
 bg=mix(bg,vec3(.012+letters*textLight)*panel+vec3(grid*.08+tick*.19)+cold*(.09+.17*(1.-textLight)),turn);
 if(glass>.5){
   float cut=lattice(uv*5.,.048);
   bg*=1.-cut*.86;
   vec3 r=reflect(normalize(vec3(p,-1.22)),n);
   vec2 reflected=vec2(r.x*.72+r.y*.63,r.x*.63-r.y*.72);
   vec2 hexa=reflected+vec2(.12*drift,-.05*time);
   float glint=pow(max(0.,dot(r,normalize(vec3(-.39,.77,.51)))),12.);
   float light=exp(-9.*length(p-vec2(.05*sin(drift),.06)));
   float pattern=texture2D(typeWall,fract(hexa*vec2(.8,1.6))).r;
   float facets=sin(87.*v.x+sin(v.y*66.+drift)*2.)+sin(53.*v.y-32.*v.x);
   vec3 spectrum=.55+.45*cos(43.*r.x+37.*r.y+facets*1.6+drift+vec3(0.,2.,4.));
   vec3 sheen=(.034+.31*light+.22*pattern+.35*glint+.045*facets)*(.18+.82*spectrum);
   sheen+=vec3(.08,.12,.25)*ease(-.06,.23,v.y);
   sheen+=vec3(.28,.69,.84)*light*(1.-ease(.72,1.35,phase));
   vec2 windowUV=vec2(v.x*.76+v.y,v.x*.76-v.y)*14.;
   sheen*=1.-.62*lattice(windowUV+grain*.05,.058);
   bg=mix(bg,sheen*(.41+.41*abs(n.z))+.073*video,turn);
   bg+=.058*grain+(.05+.33*abs(n.xy).x)*edge;
   bg+=spectrum*pow(edge,3.)*.33;
 }
 float h=span/4.54;
 vec2 z=(v-pointerShift-vec2(0.,h*.225+.012*mobile))/h;
 z.y*=1.-.042*pull*z.x*z.x;
 if(glass>.5){
   vec2 facet=floor((v+grain*.002+pointer*.012)*vec2(82.,111.));
   vec2 scatter=vec2(rand(facet),rand(facet+7.))-.5;
   float wave=sin(128.*v.y+sin(28.*v.x)+time)*.009+sin(285.*v.y-time)*.007;
   z*=.935;
   z+=vec2(wave,.008*cos(95.*v.x+time+sin(v.y*52.)))+scatter*vec2(.043,.028)+grain*vec2(.018,.012)*(1.-ripple)+n.xy*.45;
 }
 float d=word(z);
 float aa=.65/(resolution.y*h);
 float glow=exp(-max(d,0.)*21.);
 float intensity=(1.-smoothstep(-aa,aa,d))*1.5+glow*.117;
 if(glass>.5)intensity+=glow*.21;
 bg+=vec3(intensity)*(1.-ease(.145,.28,phase));
 if(ripple>0.){
   float opening=ease(1.55,4.05,age);
   float reveal=1.-smoothstep(.0,.11,radius-(opening*1.18-.09));
   bg*=reveal;
   float ring=exp(-abs(radius-opening*.74)*54.);
   float caustic=sin(radius*137.+sin(atan(p.y,p.x)*4.+time)*1.1);
   bg+=vec3(ring*ripple*(.27+.23*caustic)*reveal);
 }
 bg+=vec3(.09,.73,.94)*crest*(.09+.13*exp(-abs(travel)*140.));
 return bg;
}
`;
