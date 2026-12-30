/* Kleiner WebGL2-Betrachter ohne Fremdbibliothek: weiches Tageslicht aus vielen Richtungen (Schattenatlas), Schnitthöhe, Raumhervorhebung. */
const VSH=`#version 300 es
layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec4 u;layout(location=3)in vec4 z;
uniform mat4 vp;uniform vec3 off;uniform float cut,grow,T,innen;out vec3 w,q,nn;flat out vec4 id;
void main(){vec3 a=p;if(u.w>.5&&a.y>0.)a.y*=grow;q=vec3(p.x,p.y-cut,p.z);vec3 m=n;bool weg=false;float A=z.w;bool mob=A>.5&&A<1.5;float bs=mob?(A-1.)*10.:0.;bool frei=(A>4.5&&A<5.5)||(mob&&bs>4.7);
 if(A>3.5&&A<4.5)weg=cut<=z.x+.012;if(A>7.5)weg=innen>.3||T<z.x+.3;else if(A>5.5)weg=innen<.5;if(mob&&bs>.01&&bs<4.7&&cut<=bs+.012)weg=true;if(!frei)a.y=min(a.y,cut);
 if(A>.5&&A<3.5){float e=clamp((T-z.x)/(A>2.5?.5:.6),0.,1.);weg=weg||e<=0.||(A>2.5&&e>=1.);float k=1.-e;
  if(A>2.5){float h=k*k,r=h*1.1*(fract(z.y*7.3)-.5);vec2 d=a.xz-z.yz;float c=cos(r),s=sin(r);a.xz=z.yz+vec2(d.x*c-d.y*s,d.x*s+d.y*c)+vec2(-.5,-.3)*h;a.y+=h*1.5;}
  else if(A>1.5)a.y*=1.-k*k*k;
  else{float b=1.-2.7*k*k*k+1.7*k*k;a.xz=z.yz+(a.xz-z.yz)*mix(.6,1.,b);a.y=a.y*mix(.4,1.,b)+k*k*1.5;}}
 w=a+off;nn=m;id=u;gl_Position=weg?vec4(2.,2.,2.,1.):vp*vec4(w,1);}`;
const DFS=`#version 300 es
precision highp float;in vec3 w,q,nn;flat in vec4 id;out vec4 o;uniform vec4 kenn;
uniform int dk;uniform vec3 off;
float dach(vec2 p){return 99.;}
void main(){if(dk>0&&dk<9&&int(id.x+.5)!=26&&w.y-off.y>dach(q.xz))discard;o=kenn;}`;
const fsh=n=>`#version 300 es
precision highp float;precision highp sampler2DShadow;
#define N ${n}
uniform sampler2DShadow at;uniform vec4 L[N];uniform vec4 A[N*3];uniform vec3 eye;uniform vec4 hg;uniform vec3 fas;uniform float cut,fun,grid,innen,nacht,sicht,hell;uniform int KA;
uniform int dk;uniform vec3 off;uniform sampler2D dop;uniform float hid[96];
float dach(vec2 p){return 99.;}
uniform int room;uniform float KS;uniform int KN;uniform float T;uniform vec4 sw;uniform vec3 fz;
in vec3 w,q,nn;flat in vec4 id;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return ns(p)*.55+ns(p*2.1+7.)*.28+ns(p*4.3+3.)*.17;}
vec3 FC(float f){return f<1.5?vec3(.94,.81,.51):f<2.5?vec3(.92,.62,.45):f<3.5?vec3(.65,.745,.86):f<4.5?vec3(.55,.77,.77):f<5.5?vec3(.835,.82,.785):f<6.5?vec3(.70,.81,.58):vec3(.795,.66,.85);}
vec3 umwelt(vec3 r,vec2 s){float h=r.y,a=atan(r.x,r.z)*3.;vec3 c=mix(vec3(.90,.94,.97),vec3(.42,.59,.80),smoothstep(0.,.5,h));c=mix(c,vec3(.98),smoothstep(.45,.75,fb(vec2(a*1.6,h*7.)+s*.1))*.75*smoothstep(.02,.2,h));float d=.02+.05*step(.5,h1(vec2(floor(a*2.2),3.)))+.05*ns(vec2(a*9.,1.));c=mix(c,vec3(.50,.52,.50)*(.8+.3*h1(vec2(floor(a*2.2),7.))),1.-smoothstep(d-.012,d+.012,h));c=mix(c,vec3(.60,.60,.585),1.-smoothstep(-.05,-.01,h));return c;}
vec3 welt(vec3 r){float h=r.y,a=atan(r.x,r.z);vec2 q=r.xz/max(h+.12,.05);vec3 c=mix(vec3(.93,.95,.96),vec3(.32,.49,.73),smoothstep(-.02,.62,h));float wo=smoothstep(.46,.74,fb(q*.55+3.));c=mix(c,vec3(1.,.995,.985),wo*.88*smoothstep(.03,.22,h));
 float hz=.055+.10*fb(vec2(a*7.,2.))+.035*ns(vec2(a*21.,5.));vec3 bm=mix(vec3(.16,.215,.13),vec3(.33,.40,.25),fb(vec2(a*26.,h*34.)));float hs=.05+.13*step(.45,h1(vec2(floor(a*6.),11.)));vec3 hw=mix(vec3(.80,.77,.72),vec3(.66,.60,.55),h1(vec2(floor(a*6.),4.)));vec2 wf=fract(vec2(a*6.*4.,h*26.));hw*=1.-.45*step(.3,wf.x)*step(wf.x,.62)*step(.25,wf.y)*step(wf.y,.75);
 c=mix(c,hw,1.-smoothstep(hs-.004,hs+.004,h));c=mix(c,bm,(1.-smoothstep(hz-.012,hz+.012,h))*smoothstep(.35,.55,fb(vec2(a*4.3,9.))));c=mix(c,mix(vec3(.50,.50,.49),vec3(.62,.61,.59),fb(q*2.)),1.-smoothstep(-.03,.0,h));return c;}
/* Fensterglas: Spiegelung je Scheibe leicht verschieden, dunkler Raum dahinter */
vec4 scheibe(vec3 n,vec3 V,vec3 P,vec3 w){vec3 T=vec3(n.z,0.,-n.x);float u=dot(P,T);vec2 z=vec2(floor(u/.92),floor(P.y/2.9));vec3 g=normalize(n+T*((h1(z+3.)-.5)*.05+(ns(vec2(u*1.1,P.y*.8)+z)-.5)*.035)+vec3(0.,(h1(z+8.)-.5)*.035+(ns(vec2(u*.7,P.y*1.3)+7.)-.5)*.03,0.));
 vec3 r=reflect(-V,g);float co=max(dot(V,g),0.),F=.36+.64*pow(1.-co,3.);r=normalize(vec3(r.x,r.y+max(V.y,0.)*1.15+.10+.012*w.y,r.z));vec3 R=welt(r);R*=mix(vec3(1.),vec3(.50,.55,.60),smoothstep(.12,.72,r.y))*(.80+.34*fract(P.y/2.85));R=mix(R,vec3(.07,.085,.15)+.06*max(r.y,0.),nacht);
 vec3 s0=normalize(vec3(-.66,.88,.46));R+=vec3(1.,.95,.85)*pow(max(dot(r,s0),0.),420.)*1.5*(1.-nacht);
 float k=mix(.46,1.,nacht*.85);F*=mix(1.,.45,nacht);float a=1.-k*(1.-F);return vec4(clamp((R*F+vec3(.012,.02,.02))/max(a,.001),0.,1.),a);}
/* Fensterglas: klares Glas, dunkler Raum dahinter, leichte Spiegelung von Himmel und Nachbarschaft */
vec4 klarglas(vec3 n,vec3 V,vec3 P,vec3 w){vec3 T=normalize(vec3(n.z,0.,-n.x)+vec3(1e-5));float u=dot(P,T);vec2 z=vec2(floor(u/.92),floor(P.y/2.9));
 vec3 g=normalize(n+T*((h1(z+3.)-.5)*.02+(ns(vec2(u*.8,P.y*.5)+z)-.5)*.012)+vec3(0.,(h1(z+8.)-.5)*.014,0.));
 vec3 r=reflect(-V,g);float co=max(dot(V,g),0.),F=.25+.75*pow(1.-co,3.6);float h=r.y+max(V.y,0.)*1.0+.13,a=atan(r.x,r.z);
 vec3 sk=mix(vec3(.80,.85,.89),vec3(.27,.38,.52),smoothstep(.0,.55,h));vec2 q=r.xz/max(h+.2,.15);sk=mix(sk,vec3(.97,.97,.96),smoothstep(.42,.80,fb(q*.8+3.))*.75*smoothstep(.02,.2,h));
 float hz=.05+.07*fb(vec2(a*5.,2.));vec3 bo=mix(vec3(.17,.19,.16),vec3(.36,.35,.33),fb(vec2(a*9.,h*12.)));vec3 R=mix(bo,sk,smoothstep(hz-.05,hz+.06,h));
 float gl=smoothstep(.0,.05,fract((u*.62+P.y)*.21+h1(z)*.13)-.55)*(1.-smoothstep(.13,.20,fract((u*.62+P.y)*.21+h1(z)*.13)-.55));R+=sk*gl*.45;
 vec3 s0=normalize(vec3(-.66,.88,.46));R+=vec3(1.,.95,.85)*pow(max(dot(r,s0),0.),500.)*2.;
 R*=mix(.50,1.,nacht)*mix(.45,1.45,smoothstep(.05,.95,fract(P.y/2.9)))*(.88+.24*h1(z+5.));vec3 tief=vec3(.050,.066,.076);R=mix(R,vec3(.07,.085,.15)+.05*max(r.y,0.),nacht);F*=mix(1.,.42,nacht);
 float hv=fract(P.y/2.9),dz=h1(z+21.),k=mix(.30,mix(.90,.62,smoothstep(.25,.95,hv)),nacht);tief=mix(tief,vec3(.42,.25,.12),nacht);float al=1.-k*(1.-F);return vec4(clamp((R*F+tief*(1.-k)*(1.-F))/max(al,.001),0.,1.),al);}
float fp=0.,glanz=0.;vec3 spg=vec3(0.);
void main(){
 int m=int(id.x+.5);if(dk==9){int hi6=int(id.z+.5);if(hi6<96&&hid[hi6]>.5)discard;}if(dk>0&&dk<9&&int(id.x+.5)!=26&&w.y-off.y>dach(q.xz))discard;float zg=fract(52.9829*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584))));if(sicht<.99&&zg>sicht)discard;
 float sn=KA==1&&innen<.5?1.:0.;vec3 n=normalize(nn),P=vec3(q.x,q.y+cut,q.z);vec2 t=abs(n.y)>.6?P.xz:(abs(n.x)>.6?P.zy:P.xy);vec3 c=vec3(.93);float sp=0.;
 float wd=fwidth(t.x)+fwidth(t.y);float fine=1.-smoothstep(.004,.03,wd);
 if(m==0){c=vec3(.955,.95,.935);if(n.y>.5&&q.y>-.002)c=vec3(.34,.335,.32);}
 else if(m==1){float r=floor(t.y/.2),x=t.x+fract(r*.618034+.13)*2.4,k=floor(x/2.4),yy=fract(t.y/.2);float vv=h1(vec2(r,k+3.)),v2=h1(vec2(k+7.,r));c=mix(mix(vec3(.665,.560,.435),vec3(.745,.630,.490),vv),vec3(.665,.590,.480),v2*.55);float wa=fb(vec2(x*.7+vv*19.,t.y*5.+vv*31.)),g=fb(vec2(x*1.1+vv*19.,t.y*34.+wa*4.+vv*40.));c*=.90+.18*g;c*=.98+.035*abs(sin((t.y*17.+wa*3.+vv*3.)*3.1416));float e=min(yy,1.-yy)*.2,f=min(fract(x/2.4),1.-fract(x/2.4))*2.4;c*=1.-.34*(1.-smoothstep(.0,.0013+wd*.7,min(e,f)))*(.25+.75*fine);sp=.12;}
 else if(m==2){c=vec3(.825,.69,.525)*(.9+.2*fb(vec2(t.x*3.,t.y*40.)));sp=.08;}
 else if(m==3||m==24){c=m==3?vec3(.835,.805,.755):vec3(.62,.62,.61);if(m==3){vec2 g=abs(fract(t/.6)-.5);c*=.97+.06*fb(t*3.);c*=1.-.2*smoothstep(.492-wd,.498,max(g.x,g.y));sp=.2;}}
 else if(m==4){vec2 u=t*1.5+vec2(fb(t*1.3),fb(t*1.3+9.))*1.5;float a4=abs(fb(u)-.5),b4=abs(fb(u*2.3+4.)-.5);float vn=(1.-smoothstep(.0,.022,a4))*.42*smoothstep(.3,.65,ns(t*1.1+3.))+(1.-smoothstep(.0,.02,b4))*.13;c=mix(vec3(.965,.96,.95),vec3(.66,.645,.62),vn)*(.975+.04*fb(t*2.));sp=.25;}
 else if(m==44)c=fas*.6;
 else if(m==45)c=vec3(.83,.735,.66);
 else if(m==46)c=vec3(.655,.66,.60);
 else if(m==47)c=vec3(.735,.775,.675);
 else if(m==48)c=vec3(.84,.815,.74);
 else if(m==49)c=vec3(.80,.70,.61);
 else if(m==50)c=vec3(.775,.33,.25);
 else if(m==51)c=vec3(.66,.52,.80);
 else if(m==52)c=vec3(.93,.70,.74);
 else if(m==53){c=vec3(.80,.82,.845);sp=.5;}
 else if(m==43){c=vec3(.80,.85,.86);sp=.5;}
 else if(m==5){c=vec3(.235,.245,.26)*(.85+.35*fb(t*5.));sp=.15;}
 else if(m==6){c=vec3(.955,.955,.95);sp=.1;}
 else if(m==7){c=vec3(.170,.142,.122);sp=.25;}
 else if(m==9)c=vec3(.93,.905,.86)*(.9+.14*ns(t*90.)*fine+.05*(1.-fine));
 else if(m==10){c=vec3(.875,.82,.73);sp=.22;}
 else if(m==11){c=vec3(.50,.27,.145)*(.9+.2*fb(t*7.));sp=.28;}
 else if(m==12)c=vec3(.90,.88,.84)*(.93+.1*ns(t*vec2(60.,110.))*fine);
 else if(m==13)c=vec3(.955,.945,.925);
 else if(m==14)c=vec3(.76,.70,.61);
 else if(m==15)c=mix(vec3(.31,.47,.23),vec3(.50,.64,.34),ns(P.xz*23.+P.y*9.));
 else if(m==16){float r=floor(t.y/.14);c=vec3(.66,.46,.345)*(.88+.18*h1(vec2(r,1.))+.08*fb(vec2(t.x*3.,t.y*50.)));float e=min(fract(t.y/.14),1.-fract(t.y/.14))*.14;c*=1.-.5*(1.-smoothstep(.002,.006+wd,e))*(.4+.6*fine);}
 else if(m==17){vec2 g=t/.4;g.x+=.5*mod(floor(g.y),2.);vec2 f=abs(fract(g)-.5);c=vec3(.70,.69,.665)*(.93+.12*h1(floor(g)));c*=1.-.3*smoothstep(.475-wd,.49,max(f.x,f.y));}
 else if(m==18)c=vec3(.83,.83,.81);
 else if(m==19){c=vec3(.965);sp=.35;}
 else if(m==20){c=vec3(.055,.06,.07);sp=.45;}
 else if(m==21)c=vec3(.87,.66,.25);

 else if(m==25||m==26){c=m==25?fas:fas*1.012;c*=.965+.05*fb(t*vec2(22.,22.))*fine+.02*fb(t*.8);if(P.y>1.8e5)c*=.9;}
 else if(m==27){vec2 g=vec2(P.z/.3,P.y/.235);float r=floor(g.y);g.x+=.5*mod(r,2.);vec2 f=fract(g);float wv=.5+.5*cos((f.x-.5)*6.283);c=vec3(.225,.23,.24)*(.82+.3*h1(floor(g))*.5+.28*wv);float k2=1.-smoothstep(.03,.2,wd);c*=mix(1.,.55+.45*smoothstep(.0,.16,f.y),k2);sp=.16;}
 else if(m==28){c=vec3(.10,.145,.27)*(.9+.2*fb(P.xz*vec2(.8,1.1)))+vec3(.03,.045,.08)*max(0.,n.x);sp=.75;}
 else if(m==29)c=vec3(.40,.405,.41)*(.88+.16*fb(P.xz*3.)+.08*ns(P.xz*60.)*fine);
 else if(m==30||m==31){vec2 g=m==30?P.xz/vec2(.24,.16):P.xz/vec2(.5,.5);g.x+=.5*mod(floor(g.y),2.);vec2 f=abs(fract(g)-.5);c=(m==30?vec3(.70,.67,.62):vec3(.72,.715,.70))*(.9+.16*h1(floor(g)));c*=1.-.28*smoothstep(.44,.5,max(f.x,f.y))*(1.-smoothstep(.04,.25,wd));}
 else if(m==32)c=vec3(.86,.855,.84);
 else if(m==33)c=vec3(.80,.765,.70);
 else if(m==34)c=vec3(.655,.69,.585);
 else if(m==35){c=vec3(.875,.825,.745)*(.93+.1*fb(vec2(t.x*2.,t.y*16.))+.03*ns(t*50.)*fine);sp=.1;}
 else if(m==36){float a2=abs(n.y)>.6?0.:atan(n.z,n.x)*3.+t.x*52.;c=vec3(.80,.655,.49)*(.9+.12*fb(vec2(t.x*4.,t.y*3.)));if(abs(n.y)<.6)c*=.74+.3*abs(cos(P.x*60.+P.z*60.));}
 else if(m==37)c=vec3(.49,.515,.385)*(.92+.12*ns(t*80.)*fine);
 else if(m==38)c=vec3(.74,.42,.29)*(.93+.1*ns(t*80.)*fine);
 else if(m==39)c=vec3(1.,.93,.78);
 else if(m==41){c=vec3(.62,.64,.65);sp=.6;}
 else if(m==42)c=vec3(.96,.955,.945);
 else if(m==22)c=vec3(.62,.70,.50);
 else if(m==54){float a5=fb(t*vec2(3.1,2.3)+P.y*.7),b5=ns(t*vec2(34.,31.));c=mix(vec3(.52,.265,.18),vec3(.70,.375,.255),a5);c*=.92+.13*b5*fine+.05*fb(t*vec2(14.,2.));sp=.05;}
 else if(m==55){vec2 g=abs(fract(t/vec2(.163,.163))-.5);float r5=smoothstep(.462-wd*2.,.478,max(g.x,g.y));c=mix(vec3(.12,.15,.235)*(.93+.14*h1(floor(t/.163))),vec3(.30,.34,.42),r5*(1.-smoothstep(.06,.3,wd)*.6));sp=.6;}
 else if(m==56){float s6=abs(fract(P.z/.52)-.5)*.52;float a6=fb(P.xz*vec2(1.7,2.2));c=mix(vec3(.565,.355,.235),vec3(.665,.435,.29),a6);c*=1.-.42*(1.-smoothstep(.010,.016+wd*.7,.26-s6))*(1.-smoothstep(.1,.5,wd));sp=.12;}
 else if(m==57){float n7=fb(P.xz*2.2)+.5*fb(P.xz*5.1);c=mix(vec3(.36,.66,.70),vec3(.62,.83,.84),n7*.8);sp=.9;}
 else if(m==58){c=mix(vec3(.47,.59,.33),vec3(.60,.69,.43),fb(P.xz*1.1))*(.88+.22*ns(P.xz*38.)*fine);}
 else if(m==23)c=vec3(.90,.90,.895);
 else if(m==40){c=mix(vec3(.43,.55,.30),vec3(.57,.66,.40),fb(P.xz*1.1))*(.88+.22*ns(P.xz*38.)*fine);}
 else if(m==67){c=vec3(.835,.815,.785)*(.985+.03*fb(t*.9));c*=1.-.10*(1.-smoothstep(.0,1.4,P.y));}
 else if(m==70)c=vec3(.66,.68,.70);
 else if(m==71)c=vec3(.93,.93,.925);
 else if(m==72)c=vec3(.27,.29,.315);
 else if(m==73)c=vec3(.10,.115,.13);
 else if(m==74)c=vec3(.55,.09,.08);
 else if(m==75)c=vec3(.47,.475,.48);
 else if(m==76)c=mix(vec3(.33,.42,.32),vec3(.52,.60,.49),ns(P.xz*31.+P.y*17.));
 else if(m==77)c=vec3(.40,.36,.32);
 else if(m==79){float k=h1(floor(vec2(P.z+P.x,P.y)*70.)),g=ns(vec2(P.z+P.x,P.y)*9.);c=mix(mix(vec3(.60,.475,.43),vec3(.88,.75,.70),k),vec3(.75,.615,.57),1.-fine*.8)*(.95+.1*g);}
 else if(m==78){c=vec3(.60,.73,.32);sp=.35;}
 else if(m==68){vec3 E=normalize(eye-w);vec3 rf=reflect(-E,normalize(nn));vec3 hm=umwelt(rf,P.xz);float fr=.10+.9*pow(1.-max(dot(E,normalize(nn)),0.),3.);vec2 z8=floor(vec2(t.x/1.5,P.y/2.8));float vh=h1(z8+id.z);vec3 dr=mix(vec3(.13,.15,.165),vec3(.62,.60,.56),step(.52,vh)*step(.30,abs(fract(t.x/1.5)-.5)));dr=mix(dr,vec3(1.,.80,.48),nacht*step(.45,vh));c=mix(dr,hm,clamp(fr,0.,.85)*(1.-.7*nacht));sp=.4;}
 else if(m==69){c=texture(dop,(P.xz-vec2(-50.,-63.))/140.).rgb;c=mix(c,vec3(.55,.51,.48),.12);float ge=1.-smoothstep(.94,.985,abs(n.y));float rz=fract(P.y/.2),sz=fract((abs(n.x)>abs(n.z)?P.z:P.x)/.3);c*=1.-ge*(1.-smoothstep(.03,.2,wd))*(.13*(1.-smoothstep(.0,.25,rz))+.07*(1.-smoothstep(.0,.2,sz)));}
 else if(m==59||m==60){vec4 lb=texture(dop,(P.xz-vec2(-50.,-63.))/140.);c=mix(lb.rgb,vec3(.70,.69,.665),.8*(1.-smoothstep(.83,.97,lb.a)));fp=1.-smoothstep(.83,.97,lb.a);}
 else if(m==63){vec2 g=vec2(t.x/.25,t.y/.075);g.x+=.5*mod(floor(g.y),2.);vec2 f=abs(fract(g)-.5);c=vec3(.80,.685,.505)*(.92+.14*h1(floor(g)));c*=1.-.18*smoothstep(.42,.5,max(f.x,f.y))*fine;}
 else if(m==64)c=vec3(.90,.85,.70);
 else if(m==65)c=vec3(.66,.565,.52)*(.93+.1*ns(t*60.)*fine);
 else if(m==66)c=vec3(.40,.27,.18);
 if(T<90.&&n.y>.6&&q.y+cut<.02&&(m==1||m==3||m==16||m==17)){vec2 e;float r=0.;if(m==1){r=floor(P.z/.2);float o1=fract(r*.618034+.13)*2.4;e=vec2((floor((P.x+o1)/2.4)+.5)*2.4-o1,(r+.5)*.2);}else if(m==3)e=(floor(P.xz/.6)+.5)*.6;else e=vec2(P.x,(floor(P.z/.14)+.5)*.14);
  float tz=fz.x+fz.y*dot(e-sw.xy,sw.zw)+.3*fract(r*.37)+(m==1?.5:m==3?.9:.6);if(T<tz&&q.y+cut<.0099){c=vec3(.66,.655,.635)*(.86+.2*fb(P.xz*1.3)+.07*fb(P.xz*9.));sp=.05;}}
 bool bod=m==1||m==3||m==16||m==17;if(bod&&id.y>.5)c=mix(c,FC(id.y)*(.88+.16*dot(c,vec3(.33))),fun*.82);else if(fun>0.&&!bod&&m!=0)c=mix(c,vec3(dot(c,vec3(.33)))*.35+.6,fun*.7);
 vec3 V=normalize(eye-w);if(dot(n,V)<0.&&m==8)n=-n;if(m==61){vec2 d6=max(abs(P.xz-vec2(26.7,7.))-vec2(27.,7.),0.);float r6=length(d6);for(int k6=0;k6<4;k6++){vec2 g6=P.xz-V.xz*(w.y-float(k6)*4.)/max(V.y,.05);r6=min(r6,length(max(abs(g6-vec2(26.7,7.))-vec2(27.,7.),0.)));}vec2 u6=P.xz*.045+P.y*.37;float f6=fb(u6)*.62+fb(u6*2.7+3.)*.38;float a6=smoothstep(.40,.64,f6)*smoothstep(3.,17.,r6)*smoothstep(.18,.5,V.y)*(1.-smoothstep(52.,72.,length(P.xz-vec2(20.,7.))))*.55;o=vec4(mix(vec3(1.),vec3(.36,.38,.46),nacht),a6);return;}
 if(m>=70&&m<=74){vec3 gn=dot(n,V)<0.?-n:n;vec3 rl=reflect(-V,gn);float fl=pow(1.-max(dot(V,gn),0.),4.);glanz=m==73?.34+.66*fl:m==74?.12+.5*fl:.17+.75*fl;spg=mix(welt(rl),vec3(.08,.09,.15),nacht);}
 if(m==62&&innen<.5&&KA==1){o=klarglas(n,V,P,w);return;}if(m==62){vec3 g3=n;if(innen<.5)g3=normalize(n+.012*vec3(ns(P.zy*1.3)-.5,ns(P.xy*1.1)-.5,ns(P.zy*1.7+4.)-.5));vec3 rf=reflect(-V,g3);float fr=.07+.93*pow(1.-max(dot(V,g3),0.),4.5);vec3 him=umwelt(rf,P.xz);float bm=smoothstep(.10,.0,rf.y-.16-.13*fb(vec2(atan(rf.x,rf.z)*5.,1.))-.05*ns(vec2(atan(rf.x,rf.z)*40.,rf.y*30.)));if(KA==1)him=mix(him,vec3(.33,.37,.36)*(.75+.5*ns(vec2(atan(rf.x,rf.z)*60.,rf.y*50.))),bm*.55);him=mix(him,vec3(.07,.085,.14)+.05*max(rf.y,0.),nacht);float a7=innen>.5?.05+.3*fr:KA==1?clamp(.34+fr*.9,0.,.94)*(1.-.72*nacht):clamp(.10+fr*.8,0.,.8);o=vec4(mix(vec3(.10,.125,.13),him,KA==1?clamp(.34+fr,0.,1.):.6),a7);return;}
 if(m==8){vec3 rf=reflect(-V,n);float fr=.05+.95*pow(1.-max(dot(V,n),0.),4.5);vec3 him=mix(welt(rf),vec3(.10,.12,.2),nacht);o=vec4(mix(vec3(.60,.74,.71)*(1.-.7*nacht),him,clamp(.35+fr*1.2,0.,1.)),innen>.5?.08+.3*fr:clamp(.15+fr*.8,0.,.85)*(1.-.6*nacht));return;}
 bool hohl=dot(normalize(cross(dFdx(w),dFdy(w))),V)*dot(n,V)<0.&&dot(n,V)<0.;
 if(dot(n,V)<0.&&(m==0||m==25)&&abs(n.y)<.5&&innen<.5){o=vec4(vec3(.36,.355,.34)*mix(1.,.4,nacht),1.);return;}if(dot(n,V)<0.)n=-n;if(m==25||m==26){vec3 k3=P*38.;float n0=ns(k3.xy+k3.z)+.6*ns(k3.yz*2.1+k3.x);n=normalize(n+.10*fine*vec3(dFdx(n0),dFdy(n0),dFdx(n0)-dFdy(n0)));}if(dk==9){float L9=dot(c,vec3(.3,.55,.15));c=mix(vec3(L9),c,m==15?.62:.74);if(m==59||m==69)c=c*1.06*(.95+.10*ns(P.xz*(m==69?14.:26.))*fine);c=mix(c,vec3(.66,.65,.63),.06);sp*=.25;}
 if(m==1||m==2||m==9||m==11||m==12||m==13||m==14||m==33||m==34||m==35||m==36||m==37||m==38||m==65){float g9=dot(c,vec3(.3,.59,.11));g9=m==34||m==33?.90:m==1?g9:m==2||m==36?.86+.12*(g9-.7):m==38?.47:m==37?.60:m==9?.865+.05*(ns(t*150.)-.5)*fine+.035*(ns(t*47.)-.5):m==12?.90+.06*(ns(t*vec2(70.,120.))-.5)*fine:g9;c=m==38?vec3(.50,.53,.565):m==37?vec3(.575,.588,.605)*(.96+.08*ns(t*90.)*fine):mix(vec3(g9),c,m==1?1.:m==2||m==36?.10:.03);}if(innen>.5&&(m==0||m==42||m==23||m==10||m==19||m==6))c=mix(vec3(dot(c,vec3(.3,.59,.11))*1.02),c,.12);vec3 s=vec3(0),b=w+n*(KA==1&&innen<.5?.07:.022);float ig=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));float an=ig*6.283;vec2 j=vec2(cos(an),sin(an));
 for(int i=0;i<N;i++){float d=dot(n,L[i].xyz);if(d<=0.)continue;vec4 p4=vec4(b,1);vec3 u=vec3(dot(A[i*3],p4),dot(A[i*3+1],p4),dot(A[i*3+2],p4));float vis=1.;if(u.x>.004&&u.x<.996&&u.y>.004&&u.y<.996&&u.z<1.){vec2 ka=vec2(float(i%KN),float(i/KN));float z=u.z-(KA==1&&innen<.5?.0022:.0016);vec2 e=j*grid,c0=(ka+u.xy)*KS;vis=texture(at,vec3(c0+e,z))*.5+texture(at,vec3(c0-e,z))*.5;}
  float W=L[i].w;vec3 col=W>0.?mix(vec3(1.,.95,.85),vec3(.26,.27,.36),nacht):mix(vec3(.90,.955,1.0),vec3(.27,.29,.40),nacht);s+=col*abs(W)*d*vis*(sn>0.?(W>0.?1.42:.90):innen>.5?(W>0.?mix(n.y>.6&&m<22?4.6:m>24&&m<33||m>53&&m<76?2.6:3.0,.6,nacht):1.12):1.);if(sp>0.&&W>0.){vec3 H=normalize(L[i].xyz+V);s+=vec3(sp*vis*abs(W)*pow(max(dot(n,H),0.),50.)*1.6);}}
 if(sn>0.&&(m==25||m==26))s*=1.+.22*n.y;s+=(sn>0.?.86:1.)*(vec3(.235,.225,.21)+vec3(.09,.075,.055)*max(0.,.6-n.y))*mix(1.,.28,nacht);if(innen>.5){float ec=1.;s=mix(s,vec3(1.32,1.285,1.22)*(1.+.05*n.x+.08*n.y)*mix(1.,.62,nacht)*mix(vec3(1.),vec3(1.06,.92,.74),nacht),m==42?.60:.27)*mix(1.12,1.,nacht);}if(m==39)s=vec3(1.25);if(fp>0.)s=mix(s,vec3(1.02)*mix(1.,.24,nacht),fp);if(nacht>0.&&(m==25||m==26))s+=vec3(.42,.34,.21)*nacht*exp(-max(w.y,0.)*.75);if(m==39);else if(hell>0.&&innen<.5&&m!=25&&m!=26&&id.x<43.)s+=(m==15?.18:1.)*vec3(1.75,1.12,.52)*hell*nacht*(.8+.35*n.y);
 if(innen>.5)s=mix(vec3(dot(s,vec3(.3,.59,.11))),s,mix(.22,.8,nacht));if(innen>.5&&(m==1||m==3||m==4||m==2)&&n.y>.6){float gf=pow(1.-max(dot(V,n),0.),3.);glanz=(m==4?.10:.05)+.42*gf;spg=mix(vec3(.93,.94,.955),vec3(.16,.16,.2),nacht);}vec3 r=c*c*s*1.08;r=r*(1.+r*.10)/(1.+r*.22);r=pow(max(r,0.),vec3(.5));if(glanz>0.)r=mix(r,spg,glanz);
 r+=vec3(.10,.085,.04)*max(hell-1.,0.);if(sicht<0.)r=r;if(room>=0&&int(id.z+.5)!=room&&!(m==0&&n.y>.5))r=mix(r,vec3(dot(r,vec3(.3,.5,.2)))*.45+.50,.62);
 if(dk==9)r=mix(r,hg.xyz,smoothstep(47.,65.,length(P.xz-vec2(20.0,7.0))));o=vec4(r,1);}`;
const v3={s:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],x:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],d:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],n:a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)}};
function Betrachter(cv,opt={}){
 const gl=cv.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:false,preserveDrawingBuffer:!!opt.still});if(!gl)return null;
 const mobil=!opt.still&&Math.min(innerWidth,innerHeight)<600,SUN=mobil?3:6,SKY=mobil?13:opt.sky||30,N=SUN+SKY,K=Math.ceil(Math.sqrt(N)),AT=Math.min(mobil?2560:opt.atlas||4096,gl.getParameter(gl.MAX_TEXTURE_SIZE)),TS=Math.floor(AT/K);
 const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const q=gl.createShader(t);gl.shaderSource(q,s);gl.compileShader(q);if(!gl.getShaderParameter(q,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(q));gl.attachShader(p,q)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={},c=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<c;i++){const n=gl.getActiveUniform(p,i).name;u[n.replace('[0]','')]=gl.getUniformLocation(p,n)}return{p,u}};
 const R=prog(VSH,fsh(N)),S=prog(VSH,DFS);
 const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,AT,AT);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]])gl.texParameteri(gl.TEXTURE_2D,a,b);
 const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,tex,0);gl.drawBuffers([gl.NONE]);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 const dtx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,dtx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([176,178,172,255]));const nc={};
 function netz(k){if(nc[k])return nc[k];const b=baue(k),nv=b.V.length/14,ng=b.G.length/14,buf=new ArrayBuffer((nv+ng)*44),f=new Float32Array(buf),u=new Uint8Array(buf);let bb=[1e9,1e9,1e9,-1e9,-1e9,-1e9];
  [b.V,b.G].forEach((A,s)=>{const o=s?nv:0;for(let i=0,e=A.length/14;i<e;i++){const q=(o+i)*11;for(let j=0;j<6;j++)f[q+j]=A[i*14+j];for(let j=0;j<4;j++){u[(o+i)*44+24+j]=A[i*14+6+j];f[q+7+j]=A[i*14+10+j]}for(let j=0;j<3;j++){const v=A[i*14+j];if(v<bb[j])bb[j]=v;if(v>bb[j+3])bb[j+3]=v}}});
  const va=gl.createVertexArray();gl.bindVertexArray(va);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,buf,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,44,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,44,12);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,4,gl.UNSIGNED_BYTE,false,44,24);gl.enableVertexAttribArray(3);gl.vertexAttribPointer(3,4,gl.FLOAT,false,44,28);gl.bindVertexArray(null);
  const roh=[];if(GEO[k])for(let i=0;i<b.V.length;i+=42){const ty=b.V[i+13];if(!(ty>=1&&ty<1.5))continue;for(let e=0;e<3;e++){const a=i+e*14,c=i+(e+1)%3*14,l=Math.min(12,Math.ceil(Math.hypot(b.V[a]-b.V[c],b.V[a+1]-b.V[c+1],b.V[a+2]-b.V[c+2])/.3));if(b.V[a+1]<1.05&&b.V[c+1]<1.05)continue;for(let j=0;j<l;j++){const y=b.V[a+1]+(b.V[c+1]-b.V[a+1])*j/l;if(y>1.05&&y<2.1)roh.push(b.V[a]+(b.V[c]-b.V[a])*j/l,y,b.V[a+2]+(b.V[c+2]-b.V[a+2])*j/l)}}}
  return nc[k]={roh,va,nv,ng,bb,frei:!GEO[k]}}
 let list=[],Lv=new Float32Array(N*4),Av=new Float32Array(N*12),seed=0,schatten=true;
 const st={yaw:-.35,pitch:.98,dist:26,tx:5,ty:0,tz:7,cut:1.3,grow:1,fun:0,room:-1,fov:.44,px:0,py:0,oy:0,T:99,innen:0,ex:0,ey:0,ez:0,nacht:0,hi:'',fas:[1.05,1.045,1.03],bg:[1,1,1,0]};
 function lichter(){Lv=new Float32Array(N*4);const s0=v3.n([-.66,.88,.46]);for(let i=0;i<SUN;i++){const a=i*2.4+seed,r=.075*Math.sqrt((i+.5)/SUN),d=v3.n([s0[0]+Math.cos(a)*r,s0[1],s0[2]+Math.sin(a)*r]);Lv.set([...d,.50/SUN],i*4)}
  for(let i=0;i<SKY;i++){const y=.10+.9*((i+.5)/SKY),r=Math.sqrt(1-y*y),a=i*2.399963+seed*1.7;Lv.set([r*Math.cos(a),y,r*Math.sin(a),-1.02/SKY],(SUN+i)*4)}}
 const mul=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o};
 function schattenAtlas(){let B=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(const m of list)if(m.k!=='UM'&&!m.kein)for(let j=0;j<3;j++){B[j]=Math.min(B[j],m.n.bb[j]+m.off[j]);B[j+3]=Math.max(B[j+3],(j===1?Math.min(m.n.bb[4],m.frei?99:Math.max(m.cut??st.cut,1.3)):m.n.bb[j+3])+m.off[j])}
  if(list.some(m=>m.k==='UM'&&!m.kein)){B[0]-=2.;B[2]-=2.5;B[3]+=1.;B[5]+=2.5;B[1]=-.2}gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,AT,AT);gl.disable(gl.SCISSOR_TEST);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.clearDepth(1);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(S.p);gl.uniform1f(S.u.innen,st.innen>.5?.4:0);gl.uniform1f(S.u.grow,st.grow);gl.uniform1f(S.u.T,st.T);
  for(let i=0;i<N;i++){const d=[Lv[i*4],Lv[i*4+1],Lv[i*4+2]],x=v3.n(v3.x(Math.abs(d[1])>.98?[1,0,0]:[0,1,0],d)),y=v3.x(d,x);let lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(let c=0;c<8;c++){const p=[B[c&1?3:0],B[c&2?4:1],B[c&4?5:2]];[x,y,d].forEach((a,k)=>{const v=v3.d(a,p);lo[k]=Math.min(lo[k],v);hi[k]=Math.max(hi[k],v)})}
   for(let k=0;k<3;k++){lo[k]-=.15;hi[k]+=.15}if(i<SUN&&list.some(m=>m.kein))hi[2]+=16;const e=hi.map((h,k)=>2/(h-lo[k])),t=hi.map((h,k)=>-(h+lo[k])/(h-lo[k]));
   const M4=new Float32Array([x[0]*e[0],y[0]*e[1],-d[0]*e[2],0,x[1]*e[0],y[1]*e[1],-d[1]*e[2],0,x[2]*e[0],y[2]*e[1],-d[2]*e[2],0,t[0],t[1],-t[2],1]);
   const cx=i%K,cy=Math.floor(i/K),sc=TS/AT;gl.viewport(cx*TS,cy*TS,TS,TS);gl.uniformMatrix4fv(S.u.vp,false,M4);for(const m of list){if((m.a??1)<.5||(m.kein&&!(i<SUN&&m.k!=='UM')))continue;gl.uniform3fv(S.u.off,m.off);gl.uniform1f(S.u.cut,m.cut??st.cut);gl.uniform1i(S.u.dk,0);gl.bindVertexArray(m.n.va);gl.drawArrays(gl.TRIANGLES,0,m.n.nv)}
   const row=(r,s,o)=>[M4[r]*s,M4[4+r]*s,M4[8+r]*s,M4[12+r]*s+o];Av.set(row(0,.5,.5),i*12);Av.set(row(1,.5,.5),i*12+4);Av.set(row(2,.5,.5),i*12+8)}
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);schatten=false}
 let VP,eye,idf,idt;
 // Nachbarhäuser, die den Blick auf den Neubau verstellen, werden ausgeblendet
 const HI=new Float32Array(96);function verdeckt(){HI.fill(0);if(st.innen||st.pitch>.85||!UMBAU.length)return HI;const Z=[];for(const x of[-1.3,10,22,36,52])for(const z of[.5,7,13.5])for(const y of x<11?[1,6,11]:x<40?[1,5.5]:[.3])Z.push([x,y,z]);
  UMBAU.forEach(([x,X,z,Zz,h],i)=>{let n=0;const lo=[x,0,z],hi=[X,h*.93,Zz];for(const p of Z){let a=0,e=1;for(let k=0;k<3;k++){const d=p[k]-eye[k];if(Math.abs(d)<1e-6){if(eye[k]<lo[k]||eye[k]>hi[k]){a=2;break}continue}let u=(lo[k]-eye[k])/d,v=(hi[k]-eye[k])/d;if(u>v)[u,v]=[v,u];a=Math.max(a,u);e=Math.min(e,v)}if(a<e&&a<.98)n++}const drin=eye[0]>x-3&&eye[0]<X+3&&eye[2]>z-3&&eye[2]<Zz+3&&eye[1]<h+3;if(i&&n>(st.pitch>.38?9:0)||drin)HI[i]=1});return HI}
 function kamera(){const a=cv.width/cv.height;if(st.innen){const cp=Math.cos(st.pitch),f=[Math.sin(st.yaw)*cp,Math.sin(st.pitch),Math.cos(st.yaw)*cp],x=[Math.cos(st.yaw),0,-Math.sin(st.yaw)],y=v3.x(f,x);eye=[st.ex,st.ey,st.ez];const V=new Float32Array([x[0],y[0],f[0],0,x[1],y[1],f[1],0,x[2],y[2],f[2],0,-v3.d(x,eye),-v3.d(y,eye),-v3.d(f,eye),1]),n=.14,F=80,g=1/Math.tan((a<1?1.45:1.12)/2);VP=mul(new Float32Array([g/a,0,0,0,0,g,0,0,0,0,(F+n)/(n-F),-1,0,0,2*F*n/(n-F),0]),V);return}const cp=Math.cos(st.pitch),sp=Math.sin(st.pitch),f=[Math.sin(st.yaw)*cp,sp,Math.cos(st.yaw)*cp];eye=[st.tx+f[0]*st.dist,st.ty+f[1]*st.dist,st.tz+f[2]*st.dist];const z=f,x=[Math.cos(st.yaw),0,-Math.sin(st.yaw)],y=v3.x(z,x);
  const V=new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-v3.d(x,eye),-v3.d(y,eye),-v3.d(z,eye),1]),n=Math.max(.4,st.dist*.3),F=st.dist+75,g=1/Math.tan(st.fov/2),P=new Float32Array([g/a,0,0,0,0,g,0,0,st.px,st.py,(F+n)/(n-F),-1,0,0,2*F*n/(n-F),0]);VP=mul(P,V)}
 function male(){if(!list.length)return;if(schatten)schattenAtlas();kamera();gl.viewport(0,0,cv.width,cv.height);gl.clearColor(...st.bg);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(R.p);
  gl.uniformMatrix4fv(R.u.vp,false,VP);gl.uniform4fv(R.u.L,Lv);gl.uniform4fv(R.u.A,Av);gl.uniform3fv(R.u.eye,eye);gl.uniform1i(R.u.KN,K);gl.uniform1f(R.u.KS,TS/AT);gl.uniform1f(R.u.innen,st.innen);gl.uniform1f(R.u.nacht,st.nacht);gl.uniform4fv(R.u.hg,st.bg);gl.uniform3fv(R.u.fas,st.fas);gl.uniform1i(R.u.KA,list.length>1?1:0);gl.uniform1f(R.u.grow,st.grow);gl.uniform1f(R.u.T,st.T);gl.uniform4fv(R.u.sw,list.length<=3&&GEO[list[0].k]?wisch(list[0].k):[0,0,0,0]);gl.uniform3f(R.u.fz,FILM.boden0,FILM.boden,0);gl.uniform1f(R.u.fun,st.fun);gl.uniform1f(R.u.grid,.8/AT);gl.uniform1i(R.u.room,st.room);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(R.u.at,0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,dtx);gl.uniform1i(R.u.dop,1);gl.activeTexture(gl.TEXTURE0);
  gl.disable(gl.BLEND);for(const m of list){if((m.a??1)<.02)continue;if(m.k==='UM')gl.uniform1fv(R.u.hid,verdeckt());gl.uniform3fv(R.u.off,m.off);gl.uniform1f(R.u.cut,m.cut??st.cut);gl.uniform1i(R.u.dk,m.k==='UM'?9:0);gl.uniform1f(R.u.sicht,m.a??1);gl.uniform1i(R.u.room,st.room<0||!st.rteil||m.k===st.rteil?st.room:250);gl.uniform1f(R.u.hell,(GEO[m.k]?1:0)+(st.hi&&(m.k===st.hi||EIGNER[m.k]===st.hi)?1:0));gl.bindVertexArray(m.n.va);gl.drawArrays(gl.TRIANGLES,0,m.n.nv)}
  gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);for(const m of list){if((m.a??1)<.02)continue;gl.uniform3fv(R.u.off,m.off);gl.uniform1f(R.u.cut,m.cut??st.cut);gl.uniform1i(R.u.dk,m.k==='UM'?9:0);gl.uniform1f(R.u.sicht,m.a??1);gl.uniform1i(R.u.room,st.room<0||!st.rteil||m.k===st.rteil?st.room:250);gl.uniform1f(R.u.hell,(GEO[m.k]?1:0)+(st.hi&&(m.k===st.hi||EIGNER[m.k]===st.hi)?1:0));gl.bindVertexArray(m.n.va);gl.drawArrays(gl.TRIANGLES,m.n.nv,m.n.ng)}gl.depthMask(true)}
 lichter();
 return{st,netz,male,luftbild(src){return new Promise(ok=>{const im=new Image();im.onload=()=>{gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,dtx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const e=gl.getExtension('EXT_texture_filter_anisotropic');if(e)gl.texParameterf(gl.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,8);gl.activeTexture(gl.TEXTURE0);ok(1)};im.onerror=()=>ok(0);im.src=src})},N,gl,zeige(keys,off){list=keys.map((k,i)=>{const n=netz(k);return{k,n,frei:n.frei,off:off?off(k):[0,0,0]}});schatten=true},nur(k){for(const m of list)m.kein=k&&m.k!==k&&m.k[0]!=='G';schatten=true},versatz(off,s=true){for(const m of list)m.off=off(m.k);if(s)schatten=true},kasten(k,cut){const b=netz(k).bb;return[b[0],0,b[2],b[3],Math.min(cut,b[4]),b[5]]},punkte(k){return{V:netz(k).roh,S:3}},neu(){schatten=true},liste(){return list},wer(x,y){kamera();if(!idf){idf=gl.createFramebuffer();idt=gl.createTexture();const d=gl.createRenderbuffer();gl.bindTexture(gl.TEXTURE_2D,idt);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,512,512,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.bindRenderbuffer(gl.RENDERBUFFER,d);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,512,512);gl.bindFramebuffer(gl.FRAMEBUFFER,idf);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,idt,0);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,d)}gl.bindFramebuffer(gl.FRAMEBUFFER,idf);gl.viewport(0,0,512,512);const px=Math.floor(x/cv.clientWidth*512),py=Math.floor((1-y/cv.clientHeight)*512);gl.enable(gl.SCISSOR_TEST);gl.scissor(px,py,1,1);gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(S.p);gl.uniformMatrix4fv(S.u.vp,false,VP);gl.uniform1f(S.u.T,99);gl.uniform1f(S.u.grow,1);gl.uniform1f(S.u.innen,0);list.forEach((m,i)=>{if((m.a??1)<.5)return;gl.uniform3fv(S.u.off,m.off);gl.uniform1f(S.u.cut,m.cut??st.cut);gl.uniform1i(S.u.dk,0);gl.uniform4f(S.u.kenn,(i+1)/255,0,0,1);gl.bindVertexArray(m.n.va);gl.drawArrays(gl.TRIANGLES,0,m.n.nv+m.n.ng)});const o=new Uint8Array(4);gl.readPixels(px,py,1,1,gl.RGBA,gl.UNSIGNED_BYTE,o);gl.disable(gl.SCISSOR_TEST);gl.bindFramebuffer(gl.FRAMEBUFFER,null);return o[0]?list[o[0]-1].k:''},saat(s){seed=s;lichter();schatten=true},
  ort(x,y,z){const c=[0,1,3].map(r=>VP[r]*x+VP[4+r]*y+VP[8+r]*z+VP[12+r]);return[(c[0]/c[2]*.5+.5)*cv.clientWidth,(.5-c[1]/c[2]*.5)*cv.clientHeight]},
  box(){const B=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(const m of list)if(m.k!=='UM')for(let j=0;j<3;j++){B[j]=Math.min(B[j],m.n.bb[j]+m.off[j]);B[j+3]=Math.max(B[j+3],(j===1&&!m.frei?Math.min(m.cut??st.cut,m.n.bb[4]):m.n.bb[j+3])+m.off[j])}return B},
  passe(yaw,pitch,rand=1.06,kast){ // Zielkamera, die das Modell formatfüllend zeigt
   const B=kast||this.box(),sv={...st},c=[(B[0]+B[3])/2,(B[1]+B[4])/2,(B[2]+B[5])/2];Object.assign(st,{yaw,pitch,tx:c[0],ty:c[1],tz:c[2],dist:40});for(let it=0;it<7;it++){kamera();let a=[9,9],b=[-9,-9];for(let q=0;q<8;q++){const p=[B[q&1?3:0],B[q&2?4:1],B[q&4?5:2]],r=[0,1,3].map(r=>VP[r]*p[0]+VP[4+r]*p[1]+VP[8+r]*p[2]+VP[12+r]);const X=r[0]/r[2]-0,Y=r[1]/r[2];a=[Math.min(a[0],X),Math.min(a[1],Y)];b=[Math.max(b[0],X),Math.max(b[1],Y)]}
     const g=Math.tan(st.fov/2)*st.dist,as=cv.width/cv.height,mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2-st.oy,x=[Math.cos(yaw),0,-Math.sin(yaw)],z=[Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)],y=v3.x(z,x);st.tx+=(x[0]*mx*as+y[0]*my)*g;st.ty+=y[1]*my*g;st.tz+=(x[2]*mx*as+y[2]*my)*g;st.dist*=Math.max((b[0]-a[0])/2*Math.min(rand,1.07),(b[1]-a[1])/2*rand)}
   const z={yaw,pitch,tx:st.tx,ty:st.ty,tz:st.tz,dist:st.dist};Object.assign(st,sv);return z}}}
