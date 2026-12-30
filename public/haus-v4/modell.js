/* Projekt Taunus 2 – 3D-Grundrisse. Geometrie: GEO/PLAN aus dem Bauantrag (Meter), Möbel: Einrichtungsvorschlag. */
const MAT={wall:0,oak:1,wood:2,tile:3,marble:4,anth:5,white:6,metal:7,glass:8,boucle:9,leather:10,cognac:11,rug:12,linen:13,sand:14,leaf:15,deck:16,pave:17,slab:18,ceramic:19,screen:20,pot:21,grass:22,pillow:23,stone:24,fass:25,fassh:26,ziegel:27,pv:28,asphalt:29,pflaster:30,gehweg:31,nachbar:32,greige:33,salbei:34,travertin:35,rille:36,oliv:37,terra:38,licht:39,rasen:40,lack:41,decke:42,spiegel:43,fuge:44,pa:45,pb:46,pc:47,pd:48,haut:49,schirm:50,viola:51,rosa:52,silber:53,putzn:67,glasn:68,dachn:69,zieg:38};
function Mesh(){ // Dreiecksnetz mit Transformationsstapel
  const V=[],G=[]; let T=[0,0,1,0,0], room=255, fn=0, kind=0, Z=[0,0,0,0]; // Z: Startzeit, Drehpunkt x/z, Art (1 Möbel, 2 Wandfliese, 3 Diele)
  // kind 0 Bau, 1 Möbel
  const put=(b,x,y,z,nx,ny,nz,m)=>{const[c,s]=[T[2],T[3]];b.push(T[0]+x*c+z*s,y+T[4],T[1]-x*s+z*c,nx*c+nz*s,ny,-nx*s+nz*c,m,fn,room,kind,Z[0],Z[1],Z[2],Z[3])};
  const tri=(a,b,c,na,nb,nc,m)=>{const q=m===MAT.glass?G:V;put(q,...a,...na,m);put(q,...b,...nb,m);put(q,...c,...nc,m)};
  const quad=(a,b,c,d,n,m)=>{tri(a,b,c,n,n,n,m);tri(a,c,d,n,n,n,m)};
  const o={V,G,set(r,f){room=r;fn=f},kind(k){kind=k},teil(t,a){Z=[t,T[0],T[1],a]},hoch(y,cb){const S=Z;Z=Z[3]&&Z[3]<1.5?[Z[0],Z[1],Z[2],1+y/10]:[y,0,0,4];cb();Z=S},frei(cb){const S=Z;Z=Z[3]&&Z[3]<1.5?[Z[0],Z[1],Z[2],1.48]:[0,0,0,5];cb();Z=S},art(z){Z=z},nach(d,cb){const S=Z;if(S[3])Z=[S[0]+d,T[0],T[1],S[3]];cb();Z=S},
    at(x,z,deg,cb,y=0){const S=T,a=(deg||0)*Math.PI/180,c=Math.cos(a),s=Math.sin(a);T=[S[0]+x*S[2]+z*S[3],S[1]-x*S[3]+z*S[2],S[2]*c-S[3]*s,S[3]*c+S[2]*s,S[4]+y];cb();T=S},
    quad,tri,
    box(cx,cy,cz,w,h,d,m){const x=w/2,y=h/2,z=d/2,p=(a,b,c)=>[cx+a*x,cy+b*y,cz+c*z];
      quad(p(-1,1,1),p(1,1,1),p(1,1,-1),p(-1,1,-1),[0,1,0],m);quad(p(-1,-1,1),p(1,-1,1),p(1,1,1),p(-1,1,1),[0,0,1],m);quad(p(1,-1,-1),p(-1,-1,-1),p(-1,1,-1),p(1,1,-1),[0,0,-1],m);
      quad(p(1,-1,1),p(1,-1,-1),p(1,1,-1),p(1,1,1),[1,0,0],m);quad(p(-1,-1,-1),p(-1,-1,1),p(-1,1,1),p(-1,1,-1),[-1,0,0],m)},
    rb(cx,cy,cz,w,h,d,r,m,seg=1,warp){ // abgerundeter Quader
      r=Math.min(r,w/2,h/2,d/2);const H=[w/2-r,h/2-r,d/2-r],L=[];for(let i=0;i<=seg;i++)L.push(-1+i/seg);const U=[...L.map(t=>[-1,t]),...L.map(t=>[1,t+1])];
      for(let ax=0;ax<3;ax++)for(const sg of[-1,1]){const a=(ax+1)%3,b=(ax+2)%3,g=[];
        for(const[u0,u]of U)for(const[v0,v]of U){const D=[0,0,0];D[ax]=sg;D[a]=Math.tan(u*Math.PI/4);D[b]=Math.tan(v*Math.PI/4);const l=Math.hypot(...D),n=D.map(q=>q/l),p=[0,0,0];p[ax]=sg*H[ax]+n[ax]*r;p[a]=u0*H[a]+n[a]*r;p[b]=v0*H[b]+n[b]*r;let P=[cx+p[0],cy+p[1],cz+p[2]];if(warp)P=warp(P);g.push([P,n])}
        const N=U.length;for(let i=0;i<N-1;i++)for(let j=0;j<N-1;j++){const A=g[i*N+j],B=g[(i+1)*N+j],C=g[(i+1)*N+j+1],E=g[i*N+j+1];if(sg>0){tri(A[0],B[0],C[0],A[1],B[1],C[1],m);tri(A[0],C[0],E[0],A[1],C[1],E[1],m)}else{tri(A[0],C[0],B[0],A[1],C[1],B[1],m);tri(A[0],E[0],C[0],A[1],E[1],C[1],m)}}}},
    cyl(cx,y0,cz,r,h,m,n=20,r2=r){for(let i=0;i<n;i++){const a=i/n*6.28319,b=(i+1)/n*6.28319,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
      const A=[cx+r*ca,y0,cz+r*sa],B=[cx+r*cb,y0,cz+r*sb],C=[cx+r2*cb,y0+h,cz+r2*sb],D=[cx+r2*ca,y0+h,cz+r2*sa];tri(A,C,B,[ca,0,sa],[cb,0,sb],[cb,0,sb],m);tri(A,D,C,[ca,0,sa],[ca,0,sa],[cb,0,sb],m);tri([cx,y0+h,cz],C,D,[0,1,0],[0,1,0],[0,1,0],m)}},
    tube(ax,cx,cy,cz,r,len,m,n=16){for(let i=0;i<n;i++){const q=t=>{const a=t/n*6.28319;return[Math.cos(a),Math.sin(a)]},[c,s]=q(i),[C,S]=q(i+1),h=len/2;
      const P=(e,u,v)=>ax==='x'?[cx+e*h,cy+u*r,cz+v*r]:[cx+u*r,cy+v*r,cz+e*h],N=(u,v)=>ax==='x'?[0,u,v]:[u,v,0],E=e=>ax==='x'?[e,0,0]:[0,0,e];
      tri(P(-1,c,s),P(1,c,s),P(1,C,S),N(c,s),N(c,s),N(C,S),m);tri(P(-1,c,s),P(1,C,S),P(-1,C,S),N(c,s),N(C,S),N(C,S),m);for(const e of[-1,1])tri(P(e,0,0),P(e,c,s),P(e,C,S),E(e),E(e),E(e),m)}},
    ball(cx,cy,cz,rx,ry,rz,m,n=10){const P=(i,j)=>{const a=i/n*6.28319,b=j/(n/2)*Math.PI;return[Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a)]},W=p=>[cx+p[0]*rx,cy+p[1]*ry,cz+p[2]*rz],Q=p=>{const v=[p[0]/rx,p[1]/ry,p[2]/rz],l=Math.hypot(...v);return v.map(t=>t/l)};
      for(let i=0;i<n;i++)for(let j=0;j<n/2;j++){const a=P(i,j),b=P(i+1,j),c=P(i+1,j+1),d=P(i,j+1);tri(W(a),W(b),W(c),Q(a),Q(b),Q(c),m);tri(W(a),W(c),W(d),Q(a),Q(c),Q(d),m)}},
    tuft(w,h,put3,m,nx,ny){ // gestepptes Polster, put3(u,v,d)->Punkt
      const U=nx*6,Vv=ny*6,g=[];const f=(u,v)=>{const a=u*nx,b=v*ny;return .034*Math.pow(Math.abs(Math.cos(Math.PI*(a+b)/1)*Math.cos(Math.PI*(a-b)/1)),.35)};
      for(let i=0;i<=U;i++)for(let j=0;j<=Vv;j++){const u=i/U,v=j/Vv,e=.004,p=put3(u,v,f(u,v)),pu=put3(u+e,v,f(u+e,v)),pv=put3(u,v+e,f(u,v+e));const a=pu.map((q,k)=>q-p[k]),b=pv.map((q,k)=>q-p[k]);let n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];const l=Math.hypot(...n);g.push([p,n.map(q=>q/l)])}
      for(let i=0;i<U;i++)for(let j=0;j<Vv;j++){const k=i*(Vv+1)+j,A=g[k],B=g[k+Vv+1],C=g[k+Vv+2],D=g[k+1];tri(A[0],B[0],C[0],A[1],B[1],C[1],m);tri(A[0],C[0],D[0],A[1],C[1],D[1],m)}}
  };return o}
const M=MAT;
const F={ // Möbel: Rücken bei -z, Front nach +z, Ursprung in der Mitte
 chester(b,w=2.05,m=M.leather){const d=.92,h=.74;b.rb(0,.2,0,w-.06,.2,d-.06,.03,m);for(const x of[-1,1])for(const z of[-1,1])b.cyl(x*(w/2-.12),0,z*(d/2-.12),.03,.1,M.wood,8);
  const n=w>1.8?3:2,iw=w-.5;for(let i=0;i<n;i++)b.rb(-iw/2+iw/n*(i+.5),.37,.1,iw/n-.012,.17,d-.3,.055,m,2);
  b.rb(0,.42,-d/2+.12,w-.1,.52,.18,.05,m);b.tube('x',0,h-.09,-d/2+.13,.115,w-.2,m,18);
  b.tuft(iw,.32,(u,v,q)=>[-iw/2+u*iw,.42+v*.27,-d/2+.2+q],m,w>1.8?7:5,2);
  for(const s of[-1,1]){b.rb(s*(w/2-.13),.4,.02,.17,.5,d-.08,.05,m);b.tube('z',s*(w/2-.13),h-.09,.02,.115,d-.06,m,18);b.tuft(.6,.3,(u,v,q)=>s>0?[w/2-.215-q,.42+v*.25,-.3+u*.62]:[-w/2+.215+q,.42+v*.25,.32-u*.62],m,2,2)}
  b.rb(-w/2+.45,.56,.0,.4,.36,.13,.06,M.pillow,2);b.rb(w/2-.45,.56,.0,.4,.36,.13,.06,M.sand,2)},
 sessel(b,m=M.boucle){b.rb(0,.25,.03,.72,.3,.68,.12,m,3);b.rb(0,.47,-.29,.8,.55,.22,.1,m,3);for(const s of[-1,1])b.rb(s*.36,.38,0,.2,.42,.7,.09,m,3);b.rb(0,.43,.06,.5,.14,.54,.06,m,2)},
 chaise(b,m=M.boucle){const c=[[-.8,.92],[-.62,.72],[-.42,.45],[-.2,.36],[.1,.42],[.4,.44],[.7,.34],[.86,.24]],w=.32;for(let i=0;i<c.length-1;i++){const[z,y]=c[i],[Z,Y]=c[i+1],l=Math.hypot(Z-z,Y-y),n=[0,(Z-z)/l,-(Y-y)/l],p=(x,q,t)=>[x*w,q?Y:y,q?Z:z].map((v,k)=>v-(t?n[k]*.16:0));b.quad(p(-1,1),p(1,1),p(1,0),p(-1,0),n,m);b.quad(p(1,0),p(1,1),p(1,1,1),p(1,0,1),[1,0,0],m);b.quad(p(-1,1),p(-1,0),p(-1,0,1),p(-1,1,1),[-1,0,0],m)}
  b.rb(0,.13,.05,.5,.24,1.1,.05,m);b.rb(0,.13,.86,.64,.24,.12,.05,m,2);b.rb(0,.9,-.76,.5,.1,.2,.05,M.sand,2)},
 rtisch(b,r=.42){b.cyl(0,.32,0,r,.045,M.wood,36);b.cyl(0,0,0,r*.5,.32,M.wood,24);b.cyl(-.1,.365,.05,.055,.13,M.ceramic,14,.04);b.box(.14,.38,-.05,.24,.03,.17,M.linen);b.box(.14,.405,-.05,.2,.022,.15,M.anth);for(let i=0;i<7;i++){const a=i*.9;b.ball(-.1+Math.cos(a)*.06,.56+.03*(i%3),.05+Math.sin(a)*.06,.035,.07,.035,M.leaf,6)}},
 stuhl(b){b.rb(0,.45,0,.44,.035,.43,.015,M.wood);b.rb(0,.76,-.2,.42,.2,.03,.014,M.wood);for(const x of[-.19,.19]){b.cyl(x,0,.18,.016,.44,M.wood,6);b.cyl(x,0,-.2,.016,.84,M.wood,6)}b.rb(0,.475,.01,.38,.03,.36,.014,M.sand)},
 tisch(b,w,d,seats){b.rb(0,.735,0,w,.035,d,.012,M.wood);for(const x of[-1,1])for(const z of[-1,1])b.cyl(x*(w/2-.07),0,z*(d/2-.07),.026,.72,M.wood,8);
  seats.forEach(([x,z,r],i)=>b.at(x,z,r,()=>b.nach(.22+i*.14,()=>F.stuhl(b))));b.cyl(0,.752,0,.09,.05,M.ceramic,16,.12);for(let i=0;i<4;i++)b.ball(Math.cos(i*1.57)*.05,.815,Math.sin(i*1.57)*.05,.035,.032,.035,i%2?M.leaf:M.pot,8)},
 bett(b,w=1.8,l=2){b.rb(0,.2,0,w,.14,l,.02,M.wood);b.rb(0,.5,-l/2+.03,w+.06,1,.06,.02,M.wood);for(const x of[-1,1])for(const z of[-1,1])b.box(x*(w/2-.08),.065,z*(l/2-.08),.07,.13,.07,M.wood);
  b.rb(0,.38,.03,w-.08,.24,l-.1,.07,M.linen,2);b.rb(0,.47,.27,w+.02,.16,l-.62,.07,M.pillow,3);b.rb(0,.53,l/2-.55,w+.05,.07,.5,.035,M.sand,2);
  const n=w>1.2?2:1;for(let i=0;i<n;i++){const x=n>1?(i-.5)*w*.48:0;b.nach(.3+i*.1,()=>b.rb(x,.58,-l/2+.3,Math.min(.72,w*.42+.1),.15,.42,.07,M.linen,3));b.nach(.45+i*.1,()=>b.rb(x,.62,-l/2+.5,Math.min(.55,w*.36),.14,.3,.065,M.sand,3))}},
 nacht(b){b.rb(0,.25,0,.42,.32,.38,.012,M.wood);b.cyl(0,.41,0,.05,.12,M.ceramic,12,.07);b.cyl(0,.53,0,.1,.14,M.linen,16,.07)},
 schrank(b,w,d=.6,h=2.25){b.box(0,h/2,0,w,h,d,M.white);const n=Math.max(2,Math.round(w/.5));for(let i=1;i<n;i++)b.box(-w/2+w/n*i,h/2,d/2+.001,.008,h-.04,.004,M.stone);for(let i=0;i<n;i++)b.box(-w/2+w/n*(i+(i%2?.12:.88)),1.05,d/2+.012,.012,.22,.02,M.metal)},
 schreib(b,w,d=.6){b.rb(0,.735,0,w,.035,d,.01,M.wood);for(const x of[-1,1])for(const z of[-1,1])b.box(x*(w/2-.04),.36,z*(d/2-.04),.035,.72,.035,M.metal);b.box(0,.76,-.02,.33,.012,.23,M.stone);b.at(0,-.13,0,()=>b.box(0,.87,0,.33,.22,.01,M.screen));b.cyl(w/2-.15,.752,-d/2+.15,.05,.12,M.ceramic,12,.06);b.ball(w/2-.15,.95,-d/2+.15,.09,.1,.09,M.leaf,8)},
 dreh(b){b.rb(0,.46,0,.46,.08,.46,.035,M.boucle,2);b.rb(0,.76,-.2,.42,.42,.07,.03,M.boucle,2);b.cyl(0,.08,0,.025,.36,M.metal,8);for(let i=0;i<5;i++)b.at(0,0,i*72,()=>b.box(0,.06,.14,.035,.03,.28,M.metal))},
 tv(b,w=1.5){b.rb(0,.24,0,w,.36,.36,.012,M.wood);b.box(0,.24,.181,.006,.32,.004,M.stone);b.rb(0,.83,-.12,w*.78,.66,.035,.01,M.screen);b.box(0,.46,-.1,.3,.1,.1,M.metal)},
 regal(b,w,h=1.9,d=.32){for(const x of[-1,1])b.box(x*(w/2-.012),h/2,0,.024,h,d,M.wood);for(let y=.05;y<h;y+=.37)b.box(0,y,0,w,.024,d,M.wood);b.box(0,h/2,-d/2+.006,w,h,.012,M.white);let x=-w/2+.06,i=0;for(let y=.07;y<h-.2;y+=.37){for(x=-w/2+.06;x<w/2-.25;x+=.045+.02*(i%3)){i++;if(i%9<6)b.box(x,y+.12,0,.035,.2+.03*(i%4),.2,[M.sand,M.linen,M.anth,M.wood,M.stone][i%5])}}},
 kueche(b,w,o={}){const d=.6;b.box(0,.05,-.03,w,.1,d-.08,M.metal);b.box(0,.485,0,w,.77,d,M.white);const n=Math.max(1,Math.round(w/.6));for(let i=1;i<n;i++)b.box(-w/2+w/n*i,.49,d/2+.001,.008,.75,.004,M.stone);b.box(0,.862,d/2-.002,w,.02,.012,M.stone);
  b.box(0,.89,.005,w+.01,.04,d+.03,M.marble);if(o.back!==0)b.box(0,1.4,-d/2+.012,w,1.0,.02,M.marble);
  if(o.sink!=null){b.box(o.sink,.912,0,.5,.006,.38,M.metal);b.box(o.sink,.9165,0,.44,.004,.32,M.stone);b.cyl(o.sink,.91,-.2,.014,.28,M.metal,8);b.box(o.sink,1.18,-.12,.024,.02,.18,M.metal)}
  if(o.hob!=null){b.box(o.hob,.914,0,.58,.008,.5,M.screen);b.box(o.hob,.5,d/2+.004,.56,.55,.012,M.screen);b.box(o.hob,.72,d/2+.03,.46,.016,.02,M.stone)}
  if(o.deco!=null){b.cyl(o.deco,.91,-.05,.1,.06,M.ceramic,16,.13);for(let i=0;i<4;i++)b.ball(o.deco+Math.cos(i*1.6)*.055,.985,-.05+Math.sin(i*1.6)*.055,.04,.036,.04,M.pot,8);b.box(o.deco+.26,1.05,-.25,.2,.28,.018,M.wood)}},
 hoch(b,w=.6,d=.62){b.box(0,1.1,0,w,2.2,d,M.white);b.box(0,1.2,d/2+.002,w-.06,.005,.004,M.stone);b.box(-w/2+.06,1.0,d/2+.014,.014,.5,.02,M.metal);b.box(0,.05,d/2+.001,w,.1,.004,M.metal)},
 wc(b){b.rb(0,.55,-.2,.5,1.1,.14,.01,M.marble);b.rb(0,.32,.12,.36,.24,.5,.1,M.ceramic,3);b.rb(0,.445,.13,.37,.03,.5,.014,M.ceramic,2);b.box(0,.98,-.125,.22,.14,.012,M.metal)},
 wasch(b,w=.8){b.rb(0,.6,0,w,.42,.46,.01,M.wood);b.box(0,.6,.232,w,.006,.004,M.anth);b.rb(0,.84,0,w+.02,.05,.48,.012,M.ceramic);b.rb(0,.872,.03,w*.6,.016,.28,.008,M.stone);b.cyl(0,.86,-.16,.014,.17,M.metal,8);b.box(0,1.03,-.1,.022,.018,.14,M.metal)},
 dusche(b,w,d,g){b.box(0,.012,0,w,.024,d,M.anth);b.box(0,.026,0,.1,.006,.1,M.metal);for(const s of g){if(s==='z+'||s==='z-')b.box(0,1.05,(s==='z+'?1:-1)*d/2,w,2.05,.012,M.glass);else b.box((s==='x+'?1:-1)*w/2,1.05,0,.012,2.05,d,M.glass)}
  for(const s of g){const z=s[0]==='z',q=s[1]==='+'?1:-1;if(z)b.box(0,.03,q*d/2,w,.03,.025,M.metal);else b.box(q*w/2,.03,0,.025,.03,d,M.metal)}},
 pflanze(b,s=1){b.cyl(0,0,0,.13*s,.3*s,M.ceramic,18,.17*s);b.cyl(0,.3*s,0,.012,.5*s,M.wood,6);for(let i=0;i<26;i++){const a=i*2.4,e=.25+((i*37)%50)/60,R=(.12+((i*17)%30)/110)*s,y=(.62+((i*29)%60)/85)*s,c=Math.cos(a),q=Math.sin(a),l=.17*s,w=.055*s,t=[-q*w,0,c*w],p=(k,u)=>[c*(R*.3+l*k),y+e*l*k*(1.2-k)*1.5,q*(R*.3+l*k)].map((v,j)=>v+t[j]*u),n=[c*-.35,.93,q*-.35];b.quad(p(0,-.2),p(.55,-1),p(.55,1),p(0,.2),n,M.leaf);b.tri(p(.55,-1),p(1.15,0),p(.55,1),n,n,n,M.leaf)}},
 teppich(b,w,d){b.rb(0,.013,0,w,.022,d,.01,M.rug)},
 liege(b){b.at(0,.0,0,()=>{for(const x of[-.28,.28])b.box(x,.27,.1,.03,.035,1.75,M.metal);for(const z of[-.6,.85])for(const x of[-.28,.28])b.box(x,.13,z,.03,.26,.03,M.metal);b.rb(0,.33,.32,.62,.09,1.3,.035,M.linen,2);
   b.rb(0,.0,0,.62,.09,.72,.035,M.linen,2,([x,y,z])=>[x,.52-z*.62+y*.78,-.6+z*.78+y*.62-.02]);b.rb(0,.0,0,.4,.07,.2,.03,M.sand,2,([x,y,z])=>[x,.71-z*.62+y*.78,-.76+z*.78+y*.62])})},
 garten(b,w=.8){b.rb(0,.72,0,w,.03,.75,.01,M.wood);for(const x of[-1,1])for(const z of[-1,1])b.box(x*(w/2-.05),.35,z*.32,.035,.7,.035,M.metal);b.cyl(0,.735,0,.05,.12,M.ceramic,12,.06);b.ball(0,.93,0,.1,.1,.1,M.leaf,8);for(const s of[-1,1])b.at(0,s*.62,s>0?180:0,()=>b.nach(.3+s*.08,()=>{b.rb(0,.42,0,.5,.07,.48,.03,M.linen,2);b.rb(0,.66,-.23,.5,.4,.05,.02,M.metal);for(const x of[-.22,.22])for(const z of[-.2,.2])b.box(x,.2,z,.025,.4,.025,M.metal)}))},
 kuebel(b,s=1){b.rb(0,.2*s,0,.36*s,.4*s,.36*s,.02,M.anth);for(let i=0;i<9;i++)b.ball(Math.cos(i*2.4)*.1*s,(.5+.09*(i%4))*s,Math.sin(i*2.4)*.1*s,.12*s,.13*s,.12*s,M.leaf,8)},
 bank(b,w=.9){b.rb(0,.42,0,w,.05,.34,.015,M.wood);for(const x of[-1,1])b.box(x*(w/2-.06),.2,0,.04,.4,.3,M.metal)}
};
/* Einrichtung 2026: warme Weiß- und Greigetöne, Salbei, helle Eiche geriffelt, Travertin, runde Formen */
const FRONT={WE01:M.white,WE02:M.white,WE03:M.salbei,WE04:M.greige,WE05:M.white,WE06:M.salbei,WE07:M.greige};let AKT='WE01';
Object.assign(F,{
 sofa(b,w=2.1,m=M.boucle){const d=.95;b.rb(0,.23,.02,w-.05,.3,d-.05,.12,m,3);b.rb(0,.5,-d/2+.15,w,.52,.27,.13,m,4);for(const s of[-1,1])b.rb(s*(w/2-.13),.42,.0,.26,.38,d-.06,.12,m,4);const n=2,i=w-.5;for(let q=0;q<n;q++)b.rb(-i/2+i/n*(q+.5),.41,.12,i/n-.01,.17,d-.34,.07,m,3);b.nach(.25,()=>{b.rb(-w/2+.48,.6,-.08,.44,.42,.15,.07,M.terra,3);b.rb(-w/2+.75,.57,.02,.36,.34,.13,.06,M.pillow,3);b.rb(w/2-.5,.6,-.08,.44,.42,.15,.07,m===M.oliv?M.pillow:M.greige,3)});bild(b,w*.5,1.62,-d/2-.02)},
 ecke(b,w=2.4,t=1.5,m=M.boucle){const d=.9,z0=-t/2;b.rb(0,.22,z0+d/2,w,.3,d,.1,m,3);b.rb(-w/2+.46,.22,0,.92,.3,t,.1,m,3);b.rb(0,.5,z0+.14,w,.5,.26,.12,m,4);b.rb(w/2-.13,.42,z0+d/2,.25,.36,d-.04,.11,m,4);b.rb(-w/2+.13,.42,z0+t*.36,.25,.36,t*.7,.11,m,4);
  b.rb(-w/2+.6,.41,z0+.27+(t-.3)/2,.74,.16,t-.32,.07,m,3);const r=w-1.22;b.rb(-w/2+.98+r/2,.41,z0+.57,r-.02,.16,d-.32,.07,m,3);b.nach(.25,()=>{b.rb(-w/2+.62,.62,z0+.36,.46,.44,.16,.07,M.terra,3);b.rb(-w/2+1.02,.6,z0+.36,.42,.4,.15,.07,M.pillow,3);b.rb(w/2-.42,.6,z0+.36,.42,.4,.15,.07,M.greige,3)});b.rb(-w/2+.62,.5,t/2-.4,.8,.035,.42,.016,M.sand,2);bild(b,w*.45,1.62,z0-.02)},
 rtisch(b,r=.42){b.cyl(0,.3,0,r,.05,M.travertin,40);b.cyl(0,0,0,r*.55,.3,M.travertin,30);b.cyl(r*.75,.0,r*.7,r*.42,.42,M.rille,30);b.cyl(-.1,.35,.05,.06,.12,M.ceramic,16,.04);b.box(.13,.365,-.08,.24,.03,.17,M.linen);b.box(.13,.39,-.08,.2,.022,.15,M.oliv);for(let i=0;i<9;i++){const a=i*.9;b.ball(-.1+Math.cos(a)*.07,.55+.04*(i%3),.05+Math.sin(a)*.07,.022,.06,.022,i%3?M.leaf:M.sand,6)}},
 stuhl(b){b.rb(0,.45,0,.47,.08,.46,.035,M.boucle,2);b.rb(0,.68,-.2,.48,.3,.07,.034,M.boucle,3);for(const s of[-1,1]){b.rb(s*.215,.62,-.08,.06,.16,.24,.028,M.boucle,2);b.cyl(s*.18,0,.17,.017,.42,M.wood,8);b.cyl(s*.18,0,-.18,.017,.42,M.wood,8)}},
 tisch(b,w,d,seats){if(w>1.2){b.rb(0,.73,0,w,.045,d,.02,M.wood,2);for(const s of[-1,1])b.cyl(s*(w/2-.32),0,0,.17,.71,M.rille,28)}else{b.cyl(0,.71,0,w*.54,.04,M.wood,44);b.cyl(0,0,0,.2,.71,M.rille,28)}
  seats.forEach(([x,z,r],i)=>b.at(x,z,r,()=>b.nach(.22+i*.14,()=>F.stuhl(b))));b.cyl(0,.752,0,.1,.05,M.travertin,18,.14);for(let i=0;i<4;i++)b.ball(Math.cos(i*1.57)*.055,.82,Math.sin(i*1.57)*.055,.038,.036,.038,i%2?M.leaf:M.terra,8);
  b.hoch(1.55,()=>{b.cyl(0,1.6,0,.22,.16,M.linen,28,.09);b.cyl(0,1.76,0,.006,.9,M.metal,6)})},
 bett(b,w=1.8,l=2){b.rb(0,.19,0,w+.04,.18,l,.05,M.greige,2);const n=Math.round(w/.2);for(let i=0;i<n;i++)b.rb(-w/2+w/n*(i+.5),.58,-l/2+.05,w/n-.004,1.1,.11,.045,M.greige,2);
  b.rb(0,.38,.05,w-.08,.24,l-.12,.08,M.linen,2);b.rb(0,.47,.27,w+.03,.17,l-.62,.08,M.pillow,3);b.rb(0,.54,l/2-.5,w+.06,.07,.46,.035,M.oliv,2);
  const q=w>1.2?2:1;for(let i=0;i<q;i++){const x=q>1?(i-.5)*w*.48:0;b.nach(.3+i*.1,()=>b.rb(x,.6,-l/2+.32,Math.min(.74,w*.42+.1),.17,.44,.08,M.linen,3));b.nach(.45+i*.1,()=>b.rb(x,.63,-l/2+.52,Math.min(.52,w*.36),.15,.32,.07,q>1?M.greige:M.terra,3))}if(q>1)b.nach(.6,()=>b.rb(0,.62,-l/2+.66,.5,.14,.26,.065,M.terra,3));bild(b,w*.42,1.75,-l/2-.03)},
 nacht(b){b.cyl(0,0,0,.2,.46,M.rille,26);b.cyl(0,.46,0,.21,.03,M.travertin,26);b.cyl(0,.49,.0,.055,.1,M.ceramic,14,.03);b.ball(0,.68,0,.11,.1,.11,M.licht,14)},
 schrank(b,w,d=.6,h=2.4){b.box(0,h/2,0,w,h,d,M.greige);const n=Math.max(2,Math.round(w/.5));for(let i=1;i<n;i++)b.box(-w/2+w/n*i,h/2,d/2+.001,.006,h-.04,.004,M.anth);for(let i=0;i<n;i+=2)b.box(-w/2+w/n*(i+1),1.1,d/2+.012,.05,.9,.022,M.wood)},
 tv(b,w=1.5){b.rb(0,.27,0,w,.34,.36,.03,M.rille,2);b.rb(0,.45,0,w+.02,.025,.38,.01,M.wood);b.rb(0,.92,-.13,w*.78,.68,.03,.01,M.screen);b.cyl(w/2-.17,.463,.02,.06,.16,M.travertin,14,.04);for(let i=0;i<6;i++)b.ball(w/2-.17+Math.cos(i)*.05,.72+.03*(i%3),.02+Math.sin(i)*.05,.02,.08,.02,M.sand,6)},
 kueche(b,w,o={}){const d=.6,f=FRONT[AKT];b.box(0,.05,-.03,w,.1,d-.08,M.metal);b.box(0,.485,0,w,.77,d,f);const n=Math.max(1,Math.round(w/.6));for(let i=1;i<n;i++)b.box(-w/2+w/n*i,.49,d/2+.001,.006,.75,.004,M.anth);b.box(0,.862,d/2-.002,w,.02,.012,M.wood);
  b.box(0,.89,.005,w+.01,.04,d+.03,M.marble);if(o.back!==0)b.box(0,1.2,-d/2+.012,w,.58,.02,M.marble);
  if(o.back!==0&&w>1.5)b.hoch(1.48,()=>{b.box(0,1.86,-d/2+.18,w,.72,.35,f);for(let i=1;i<n;i++)b.box(-w/2+w/n*i,1.86,-d/2+.357,.006,.7,.004,M.anth);b.box(0,1.495,-d/2+.18,w-.04,.012,.3,M.licht)});
  if(o.sink!=null){b.box(o.sink,.912,0,.5,.006,.38,M.metal);b.box(o.sink,.9165,0,.44,.004,.32,M.anth);b.cyl(o.sink,.91,-.2,.014,.28,M.metal,8);b.box(o.sink,1.18,-.12,.024,.02,.18,M.metal)}
  if(o.hob!=null){b.box(o.hob,.914,0,.58,.008,.5,M.screen);b.box(o.hob,.5,d/2+.004,.56,.55,.012,M.screen);b.box(o.hob,.72,d/2+.03,.46,.016,.02,M.stone)}
  if(o.deco!=null){b.cyl(o.deco,.91,-.05,.1,.06,M.travertin,16,.13);for(let i=0;i<4;i++)b.ball(o.deco+Math.cos(i*1.6)*.055,.985,-.05+Math.sin(i*1.6)*.055,.04,.036,.04,M.pot,8);b.box(o.deco+.26,1.05,-.25,.2,.28,.018,M.wood)}},
 hoch(b,w=.6,d=.62){const f=FRONT[AKT];b.box(0,1.12,0,w,2.24,d,f);b.box(0,1.2,d/2+.002,w-.03,.005,.004,M.anth);b.box(-w/2+.06,1.0,d/2+.014,.014,.6,.02,M.metal);b.box(0,.05,d/2+.001,w,.1,.004,M.metal)},
 wasch(b,w=.8){b.rb(0,.6,0,w,.4,.46,.03,M.rille,2);b.box(0,.815,0,w+.03,.03,.49,M.travertin);b.cyl(0,.83,.01,.17,.11,M.ceramic,30,.2);b.cyl(0,.935,.01,.17,.004,M.stone,30);b.cyl(0,.83,-.19,.014,.26,M.metal,8);b.box(0,1.09,-.12,.022,.018,.14,M.metal);b.hoch(1.12,()=>{b.at(0,-.215,0,()=>{b.tube('z',0,1.55,0,.36,.02,M.licht,40);b.tube('z',0,1.55,.012,.33,.02,M.spiegel||M.stone,40)})})},
 dusche(b,w,d,g){b.box(0,.012,0,w,.024,d,M.travertin);b.box(0,.026,0,Math.min(w,d)*.7,.006,.06,M.metal);for(const s of g){const z=s[0]==='z',q=s[1]==='+'?1:-1;if(z){b.box(0,1.05,q*d/2,w,2.05,.012,M.glass);b.box(0,.03,q*d/2,w,.03,.025,M.metal);b.hoch(1.95,()=>b.box(0,2.09,q*d/2,w,.03,.025,M.metal))}else{b.box(q*w/2,1.05,0,.012,2.05,d,M.glass);b.box(q*w/2,.03,0,.025,.03,d,M.metal);b.hoch(1.95,()=>b.box(q*w/2,2.09,0,.025,.03,d,M.metal))}}b.hoch(1.9,()=>{b.cyl(0,2.1,-d/4,.14,.012,M.metal,24);b.box(0,2.15,-d/4-.2,.02,.02,.4,M.metal)})},
 pflanze(b,s=1){b.cyl(0,0,0,.14*s,.32*s,M.travertin,22,.19*s);b.cyl(0,.32*s,0,.012,.55*s,M.wood,6);const n=44;for(let i=0;i<n;i++){const a=i*2.4,y=(.5+.75*i/n)*s,e=.35+.5*i/n,l=(.3-.12*i/n)*s,w=.065*s,c=Math.cos(a),q=Math.sin(a),t=[-q*w,0,c*w],p=(k,u)=>[c*l*k*1.05,y+e*l*k*(1.35-k),q*l*k*1.05].map((v,j)=>v+t[j]*u),N=[c*-.35,.93,q*-.35];b.quad(p(.1,-.15),p(.55,-1),p(.55,1),p(.1,.15),N,M.leaf);b.tri(p(.55,-1),p(1.15,0),p(.55,1),N,N,N,M.leaf)}},
 garten(b,w=.8){b.cyl(0,.7,0,w*.45,.03,M.metal,32);b.cyl(0,.02,0,.03,.68,M.metal,10);b.cyl(0,0,0,.2,.02,M.metal,24);b.cyl(0,.73,0,.05,.1,M.travertin,12,.06);b.ball(0,.9,0,.09,.09,.09,M.leaf,8);for(const s of[-1,1])b.at(0,s*.66,s>0?180:0,()=>b.nach(.3+s*.08,()=>{b.rb(0,.42,0,.48,.07,.46,.03,M.sand,2);b.rb(0,.66,-.22,.5,.3,.05,.024,M.sand,2);for(const x of[-.22,.22])for(const z of[-.2,.2])b.box(x,.2,z,.02,.4,.02,M.metal);for(const x of[-.24,.24])b.box(x,.6,0,.025,.02,.42,M.metal)}))},
 kuebel(b,s=1){b.rb(0,.2*s,0,.38*s,.4*s,.38*s,.02,M.metal);for(let i=0;i<34;i++){const a=i*2.4,r=.1+.012*(i%9),c=Math.cos(a),q=Math.sin(a),h=(.35+.02*(i*7%13))*s,p=[-q*.012,0,c*.012];b.tri([p[0],.38*s,p[2]],[-p[0],.38*s,-p[2]],[c*r*s*1.6,.38*s+h,q*r*s*1.6],[c*.3,.9,q*.3],[c*.3,.9,q*.3],[c*.3,.9,q*.3],M.leaf);if(i%4===0)b.ball(c*r*s*1.5,.38*s+h,q*r*s*1.5,.022,.05,.022,i%8?M.pillow:M.lila||M.sand,6)}}
});
function bild(b,w,y,z){b.hoch(y-.36,()=>{b.box(0,y,z,w,.62,.03,M.wood);b.box(0,y,z+.017,w-.05,.57,.01,M.pillow);b.at(-w*.12,z+.024,0,()=>{b.tube('z',0,y+.07,0,Math.min(.17,w*.22),.006,M.terra,28)});b.box(w*.08,y-.12,z+.024,w*.5,.2,.006,M.oliv);b.box(-w*.12,y-.19,z+.028,w*.45,.09,.006,M.sand)})}

/* Raumliste: [Polygon-ID, Name, m² lt. Bauantrag, Funktion, Label-x, Label-z] · Funktion 1 Wohnen 2 Kochen 3 Schlafen 4 Bad 5 Flur 6 Freisitz 7 Arbeiten/Abstellen
   Möbel: [Raumindex, x, z, Drehung, Möbel, ...Parameter] */
const WE={
WE01:{n:'Wohnung 01',lage:'Hauptgebäude, Erdgeschoss',zi:2,wf:45.90,cam:[-24,54],rooms:[[7,'Wohnen/Essen',17.11,1,7.75,9.55],[16,'Schlafen',13.44,3,3.1,11.7],[12,'Küche',4.62,2,6.6,7.35],[13,'Diele',2.39,5,8.95,7.1],[8,'Bad',3.62,4,6.75,5.65],[18,'Terrasse',9.43,6,11.25,10.0]],
 dusche:[5.66,6.5,4.0,4.95],
 fu:[[0,6.12,10.95,90,'teppich',0,0],[0,7.0,10.75,0,'teppich',2.3,1.9],[0,6.12,10.75,90,'sofa',2.0],[0,7.2,10.7,0,'rtisch',.4],[0,8.3,11.55,215,'sessel'],[0,7.55,8.33,0,'tv',1.5],[0,9.05,9.95,0,'tisch',.8,.8,[[0,-.55,0],[0,.55,180]]],[0,6.0,12.0,0,'pflanze',.95],
  [1,3.0,10.6,0,'teppich',2.7,1.7],[1,3.0,10.27,0,'bett',1.8,2.0],[1,1.85,9.47,0,'nacht'],[1,4.15,9.47,0,'nacht'],[1,5.12,11.35,-90,'schrank',1.8,.6],
  [2,7.3,6.52,0,'kueche',1.65,{sink:-.35}],[2,7.83,7.42,-90,'kueche',1.12,{hob:.1}],
  [4,6.08,4.48,0,'dusche',.84,.92,['z+']],[4,7.1,5.36,0,'wasch',.75],[4,7.95,5.42,0,'wc'],[3,8.5,7.0,90,'bank',.8],
  [5,11.35,11.2,0,'garten',.8],[5,10.45,12.2,0,'kuebel'],[5,10.5,8.1,0,'kuebel',.8]]},
WE02:{n:'Wohnung 02',lage:'Hauptgebäude, Erdgeschoss',zi:3,wf:64.36,cam:[-18,56],rooms:[[19,'Wohnen/Essen',17.35,1,3.9,3.45],[1,'Küche',7.29,2,7.4,2.45],[14,'Schlafen 1',17.26,3,4.3,6.4],[6,'Schlafen 2',10.79,3,13.7,2.5],[0,'Bad',4.15,4,10.55,2.15],[15,'Diele',4.61,5,10.4,3.5],[10,'Terrasse',5.81,6,14.4,5.7]],
 dusche:[11.4,12.22,1.2,2.62],
 fu:[[0,2.7,2.75,0,'teppich',2.6,2.0],[0,2.6,1.72,0,'chester',2.05],[0,2.65,2.85,0,'rtisch',.42],[0,4.35,2.05,300,'sessel'],[0,2.7,4.5,180,'tv',1.6],[0,6.05,3.05,0,'tisch',.8,.8,[[-.55,0,90],[.55,0,-90]]],[0,5.05,1.45,0,'pflanze',1.05],
  [1,7.45,1.5,0,'kueche',3.3,{sink:.35,hob:-.75,deco:-1.4}],[1,8.77,2.25,-90,'kueche',.9,{}],[1,6.02,1.55,0,'hoch',.6],
  [2,3.0,7.4,0,'teppich',2.7,1.7],[2,3.0,7.86,180,'bett',1.8,2.0],[2,1.85,8.68,180,'nacht'],[2,4.15,8.68,180,'nacht'],[2,2.75,5.17,0,'schrank',3.1,.6],
  [3,15.25,2.5,0,'bett',1.0,2.0],[3,12.68,2.3,90,'schrank',1.6,.58],[3,14.1,4.12,180,'schreib',1.2,.58],[3,14.1,3.6,0,'dreh'],
  [4,11.8,1.95,0,'dusche',.82,1.28,['x-']],[4,10.6,1.52,0,'wasch',.9],[4,9.52,2.0,90,'wc'],[5,9.65,3.96,180,'bank',.0],
  [6,15.2,5.45,0,'garten',.7],[6,16.0,6.2,0,'kuebel',.8],[6,12.75,6.25,0,'kuebel',.8]]},
WE03:{n:'Wohnung 03',lage:'Hauptgebäude, 1. Obergeschoss',zi:3,wf:52.00,cam:[-24,54],rooms:[[12,'Wohnen/Essen/Kochen',15.49,1,7.55,6.95],[15,'Schlafen',15.28,3,3.1,11.7],[9,'Arbeitszimmer',9.05,7,7.8,10.35],[18,'Diele',1.32,5,9.05,5.75],[8,'Bad',5.52,4,7.1,5.1],[16,'Balkon',10.68,6,11.25,10.0]],
 dusche:[5.6,6.45,3.9,5.5],
 fu:[[0,6.95,5.9,0,'kueche',2.55,{sink:-.3,hob:.55,deco:-.98}],[0,6.05,7.35,0,'tisch',.8,.8,[[.0,-.55,0],[0,.55,180]]],[0,8.3,8.4,0,'teppich',2.3,1.6],[0,8.4,8.95,180,'sofa',2.0,M.oliv],[0,8.3,7.95,0,'rtisch',.38],[0,9.3,6.65,0,'pflanze',.9],[0,6.35,8.65,25,'pflanze',.0],
  [1,3.0,10.4,0,'teppich',2.7,1.7],[1,3.0,10.1,0,'bett',1.8,2.0],[1,1.85,9.3,0,'nacht'],[1,4.15,9.3,0,'nacht'],[1,5.47,11.35,-90,'schrank',1.8,.6],
  [2,8.5,11.95,180,'schreib',1.6,.62],[2,8.5,11.35,0,'dreh'],[2,6.15,11.5,90,'regal',1.4],[2,9.1,10.2,290,'sessel'],
  [4,6.03,4.75,0,'dusche',.8,1.35,['x+']],[4,7.2,4.45,0,'wasch',.95],[4,8.35,4.45,0,'wc'],
  [5,11.35,11.2,0,'garten',.8],[5,10.45,12.2,0,'kuebel'],[5,10.5,7.4,0,'kuebel',.8]]},
WE04:{n:'Wohnung 04',lage:'Hauptgebäude, 1. Obergeschoss',zi:3,wf:63.52,cam:[-18,56],rooms:[[17,'Wohnen/Essen',17.62,1,3.9,3.45],[11,'Küche',7.61,2,7.8,2.45],[13,'Schlafen 1',16.46,3,4.3,6.4],[7,'Schlafen 2',9.92,3,13.95,2.7],[6,'Bad',4.18,4,10.85,2.15],[14,'Diele',4.80,5,10.6,3.5],[10,'Balkon',5.86,6,14.4,5.7]],
 dusche:[11.68,12.5,1.2,2.62],
 fu:[[0,2.7,2.75,0,'teppich',2.6,2.0],[0,2.4,1.98,0,'ecke',2.3,1.3],[0,2.95,2.9,0,'rtisch',.4],[0,4.3,2.15,300,'chaise'],[0,2.7,4.5,180,'tv',1.6],[0,6.15,3.05,0,'tisch',.8,.8,[[-.55,0,90],[.55,0,-90]]],[0,1.5,1.45,0,'pflanze',.0],
  [1,8.05,1.5,0,'kueche',2.55,{sink:.3,hob:-.7}],[1,9.07,2.25,-90,'kueche',.9,{}],[1,6.17,1.52,0,'hoch',1.0],
  [2,3.0,7.3,0,'teppich',2.7,1.7],[2,3.0,7.68,180,'bett',1.8,2.0],[2,1.85,8.5,180,'nacht'],[2,4.15,8.5,180,'nacht'],[2,2.75,5.17,0,'schrank',3.1,.6],
  [3,15.25,2.5,0,'bett',1.0,2.0],[3,12.98,2.25,90,'schrank',1.7,.6],[3,14.45,1.72,0,'nacht'],[3,13.4,4.05,0,'pflanze',.0],
  [4,12.08,1.95,0,'dusche',.82,1.28,['x-']],[4,10.85,1.52,0,'wasch',.9],[4,9.8,2.0,90,'wc'],
  [6,15.2,5.45,0,'garten',.7],[6,16.0,6.2,0,'kuebel',.8],[6,12.75,6.25,0,'kuebel',.8]]},
WE05:{n:'Wohnung 05',lage:'Hauptgebäude, Dachgeschoss',zi:4,wf:88.58,cam:[-20,56],rooms:[[0,'Wohnen/Essen/Kochen',29.24,1,3.9,4.75],[1,'Schlafen 1',18.29,3,7.6,11.6],[6,'Schlafen 2',11.75,3,3.15,10.6],[7,'Schlafen 3',9.96,3,7.2,6.4],[2,'Bad',4.63,4,6.55,2.35],[4,'Abstellen',1.66,7,7.35,3.55],[8,'Flur',1.33,5,6.0,3.5],[3,'Diele',4.87,5,7.6,7.75],[5,'Balkon',13.70,6,11.3,9.6]],
 dusche:[7.4,8.25,1.2,2.85],
 fu:[[0,3.95,1.45,0,'kueche',2.55,{sink:-.55,hob:.45,deco:-1.05}],[0,5.06,2.22,-90,'kueche',.9,{}],[0,2.4,3.75,0,'tisch',1.5,.85,[[-.4,-.6,0],[.4,-.6,0],[-.4,.6,180],[.4,.6,180]]],[0,2.75,6.6,0,'teppich',2.8,2.4],[0,2.75,7.75,180,'chester',2.1,11],[0,2.6,6.55,0,'rtisch',.45],[0,1.95,5.5,20,'chaise'],[0,3.6,5.55,330,'sessel'],[0,5.15,6.3,-90,'tv',1.5],[0,1.4,2.75,0,'pflanze',1.1],
  [1,5.9,10.45,90,'teppich',2.6,1.9],[1,5.7,10.45,90,'bett',1.8,2.0],[1,4.9,9.3,90,'nacht'],[1,4.9,11.6,90,'nacht'],[1,8.4,8.8,0,'schrank',2.4,.6],[1,9.05,10.85,180,'schreib',1.2,.55],[1,9.05,10.3,0,'dreh'],
  [2,2.05,8.96,90,'bett',.95,1.95],[2,4.15,10.8,-90,'schrank',2.2,.6],[2,1.75,10.78,180,'schreib',1.2,.55],[2,1.75,10.2,0,'dreh'],
  [3,6.55,4.75,90,'bett',.95,1.95],[3,5.85,5.85,90,'regal',1.0],[3,9.4,6.42,-90,'schreib',1.15,.58],[3,8.8,6.42,90,'dreh'],
  [4,7.84,2.05,0,'dusche',.8,1.55,['x-']],[4,6.02,1.42,0,'wasch',.75],[4,6.95,1.45,0,'wc'],[5,8.02,3.5,-90,'regal',1.0,1.9,.3],
  [8,11.35,11.1,0,'garten',.9],[8,10.45,12.2,0,'kuebel'],[8,12.1,5.75,0,'kuebel'],[8,12.1,8.65,0,'kuebel',.8]]},
WE06:{n:'Wohnung 06',lage:'Nebengebäude, Erdgeschoss',zi:3,wf:67.33,cam:[22,56],rooms:[[20,'Wohnen/Essen',17.16,1,21.6,7.3],[17,'Küche',8.23,2,25.1,5.5],[2,'Schlafen 1',13.42,3,21.0,11.6],[9,'Schlafen 2',10.47,3,21.35,3.15],[3,'Bad',4.99,4,24.55,2.6],[4,'Abstellen',3.67,7,26.0,3.3],[11,'Diele',5.17,5,21.9,8.65],[5,'Terrasse',8.45,6,17.4,3.0]],
 dusche:[23.4,25.1,1.1,2.1],rot:3,
 fu:[[0,20.8,5.55,3,'teppich',2.5,2.0],[0,20.5,4.95,3,'ecke',2.35,1.45],[0,21.0,5.7,0,'rtisch',.4],[0,22.45,4.95,300,'sessel'],[0,20.3,7.55,183,'tv',1.5],[0,22.95,6.3,3,'tisch',.8,.8,[[0,-.55,0],[0,.55,180]]],[0,19.55,4.5,0,'pflanze',.0],
  [1,25.36,6.62,183,'kueche',2.98,{sink:.35,hob:-.6,back:1}],[1,26.52,5.6,-87,'kueche',1.35,{deco:.2}],
  [2,22.4,10.95,3,'teppich',1.8,2.6],[2,22.75,10.95,-87,'bett',1.8,2.0],[2,23.55,9.82,-87,'nacht'],[2,23.65,12.1,-87,'nacht'],[2,19.75,10.95,93,'schrank',2.0,.6],
  [3,22.2,1.95,93,'bett',1.0,2.0],[3,19.95,1.82,3,'schrank',1.5,.58],[3,20.1,3.62,183,'schreib',1.4,.58],[3,20.1,3.05,0,'dreh'],
  [4,24.35,1.65,3,'dusche',1.5,.88,['z+']],[4,23.8,2.6,93,'wc'],[4,23.8,3.45,93,'wasch',.8],[5,26.5,2.5,-87,'regal',2.0,1.9,.34],[5,25.72,1.4,3,'regal',.0],
  [6,23.25,8.6,-87,'bank',.8],[7,17.1,2.3,0,'garten',.8],[7,16.7,1.65,0,'kuebel'],[7,16.7,4.4,0,'kuebel',.9]]},
WE07:{n:'Wohnung 07',lage:'Nebengebäude, 1. Obergeschoss',zi:3,wf:53.30,cam:[22,56],rooms:[[1,'Wohnen/Essen',16.74,1,21.4,7.0],[4,'Küche',4.72,2,24.05,6.15],[0,'Schlafen',13.42,3,20.95,12.05],[3,'Arbeitszimmer',10.08,7,21.9,2.9],[2,'Bad',4.11,4,22.0,8.55],[5,'Terrasse',8.46,6,17.4,3.0]],
 dusche:[20.6,21.45,7.9,9.4],rot:3,
 fu:[[0,20.55,5.75,3,'teppich',2.3,2.0],[0,20.3,5.15,3,'ecke',2.0,1.2,M.oliv],[0,20.75,6.05,0,'rtisch',.36],[0,21.9,5.35,300,'sessel'],[0,22.5,6.7,3,'tisch',.8,.8,[[0,-.55,0],[0,.55,180]]],[0,19.75,8.8,0,'pflanze',.9],
  [1,24.62,6.1,-87,'kueche',2.7,{sink:.7,hob:-.5}],
  [2,22.0,10.9,3,'teppich',2.6,1.7],[2,22.0,10.62,3,'bett',1.8,2.0],[2,20.86,9.78,3,'nacht'],[2,23.15,9.68,3,'nacht'],[2,19.85,11.4,93,'schrank',1.8,.6],
  [3,19.9,1.85,3,'schreib',1.5,.6],[3,19.95,2.45,180,'dreh'],[3,22.0,1.62,3,'regal',2.0],[3,22.7,3.4,300,'sessel'],
  [4,21.05,8.6,3,'dusche',.78,1.22,['x+']],[4,22.3,9.05,183,'wasch',.75],[4,23.3,8.5,-87,'wc'],
  [5,17.5,3.0,0,'garten',.8],[5,16.7,1.65,0,'kuebel'],[5,18.2,1.75,0,'kuebel',.9]]}
};
const RANG={kueche:0,hoch:0,dusche:1,wasch:1,wc:1,schrank:2,regal:2,tv:3,teppich:3.5,bett:4,nacht:5,chester:6,sofa:6,ecke:6,rtisch:7,sessel:8,chaise:8,tisch:9,schreib:10,dreh:11,bank:12,liege:13,garten:13.5,kuebel:14,pflanze:14.5};
const FILM={boden0:.7,boden:3.6,ende:13.6}; // Sekunden
function wisch(k){const B=[1e9,1e9,-1e9,-1e9];for(const q of[...GEO[k].base,...GEO[k].out])for(const p of q.p){B[0]=Math.min(B[0],p[0]);B[1]=Math.min(B[1],p[1]);B[2]=Math.max(B[2],p[0]);B[3]=Math.max(B[3],p[1])}const l=(B[2]-B[0])+.6*(B[3]-B[1]);return[B[0],B[1],1/l,.6/l]}
function dieleZeit(w,cx,cz,r){return FILM.boden0+FILM.boden*((cx-w[0])*w[2]+(cz-w[1])*w[3])+.3*((r*.37)%1)}
const HOEHE={WE01:.86,WE02:.86,WE03:4.18,WE04:4.18,WE05:7,WE06:0,WE07:2.79},WANDH={WE01:3.1,WE02:3.1,WE03:2.6,WE04:2.6,WE05:4.65,WE06:2.57,WE07:4.1};
const AUSSEN=k=>k==='WE07'?1.2:-.02;
// Laubengang und Podeste laut Grundriss: durchgehender Belag vor allen Eingängen [x0,z0,x1,z1,Höhe]
const GANG={WE01:[10.12,4.95,12.46,12.585,-.024],WE02:[10.12,4.95,12.46,6.505,-.024],WE03:[10.12,4.95,12.46,12.585,-.024],WE04:[10.12,4.95,12.46,6.505,-.024],WE05:[10.12,5.37,12.46,12.585,-.024],WE07:[16.28,6.72,18.95,7.8,-.03]};
const innenP=(P,R)=>{let c=false;for(const r of R)for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a[1]>P[1])!==(b[1]>P[1])&&P[0]<(b[0]-a[0])*(P[1]-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const UMR={};for(const f of['EG','OG','DG'])UMR[f]=Object.keys(GEO).filter(k=>GEO[k].f===f).map(k=>GEO[k].base.map(b=>b.r));
const aussen=(f,x,z)=>{if(f==='EG'&&x>5.6&&x<10.05&&z>3.9&&z<6.6)return false;if(f==='EG'&&x>23.4&&x<26.8+.0588*(z-.8)&&z>6.9&&z<12.75)return false;for(const B of UMR[f])for(const r of B)if(innenP([x,z],r))return false;return true};
const DREH=(k,s)=>{const ng=k==='WE06'||k==='WE07';return({W:ng?272.7:269.53,E:89.6,S:ng?-1.3:(k==='WE02'||k==='WE04')?-2.3:-.8,N:ng?178.7:180})[s]};
const EING={WE01:'E',WE02:'S',WE03:'E',WE04:'S',WE05:'E',WE06:'W',WE07:'W'};
function flaechen(b){return{
  flach(q,y,m,u=1){for(const t of q.t)b.tri(...(u>0?[0,2,1]:[0,1,2]).map(i=>[q.p[t[i]][0],typeof y==='function'?y(q.p[t[i]]):y,q.p[t[i]][1]]),[0,u,0],[0,u,0],[0,u,0],m)},
  mantel(r,y0,y1,m,s){r.forEach((a,i)=>{const c=r[(i+1)%r.length],l=Math.hypot(c[0]-a[0],c[1]-a[1]);if(l<1e-4)return;const n=[(c[1]-a[1])/l*s,0,-(c[0]-a[0])/l*s],mm=typeof m==='function'?m((a[0]+c[0])/2+n[0]*.12,(a[1]+c[1])/2+n[2]*.12):m;b.quad([a[0],y0,a[1]],[a[0],y1,a[1]],[c[0],y1,c[1]],[c[0],y0,c[1]],n,mm)})}}}
const sinn=r=>{let a=0;r.forEach((q,i)=>{const n=r[(i+1)%r.length];a+=q[0]*n[1]-n[0]*q[1]});return a>0?1:-1};
/* Fassadenlinien Hauptgebäude (Außenkante Putz) */
const NW=[.679,.78],SW=[.575,12.735],SE=[10.125,12.85],NE=[10.13,4.95];
function linie(b,p,q,cb){const l=Math.hypot(q[0]-p[0],q[1]-p[1]);b.at((p[0]+q[0])/2,(p[1]+q[1])/2,Math.atan2(-(q[1]-p[1]),q[0]-p[0])*180/Math.PI,()=>cb(l))} // außen = +z
const FB=.02,FT=.008; // feine Schattenfuge, bündig in der Putzfläche
function eckquader(b,p,q,n,h,anf,ende){const s=h/n;linie(b,p,q,l=>{for(let i=0;i<n;i++){const w=i%2?.56:.75,v=i%2?.75:.56,y=i*s;for(const[e,on]of[[-1,anf],[1,ende]])if(on)b.hoch(y,()=>{const wo=Math.max(w,i?v:0);b.box(e*(l/2-w),y+s/2,.009,FB,s,FT,M.fuge);if(i)b.box(e*(l/2-wo/2),y,.009,wo+FB,FB,FT,M.fuge)})}})}
function gesims(b,p,q,y,e0=0,e1=0){linie(b,p,q,l=>{for(const d of[.03,.17])b.hoch(Math.max(0,y-d-.02),()=>b.box(0,y-d,.009,l,FB,FT,M.fuge))})}
function baue(k){if(HAUS[k])return HAUS[k]();AKT=k;const b=Mesh(),g=GEO[k],p=PLAN[k],w=WE[k],H=WANDH[k],f=g.f,{flach,mantel}=flaechen(b),A=AUSSEN(k),wf=(x,z)=>aussen(f,x,z)?M.fass:M.wall;
  b.set(255,0);for(const q of g.base){flach(q,0,M.oak);flach(q,-.22,M.decke,-1);q.r.forEach((r,i)=>mantel(r,-.22,0,(x,z)=>aussen(f,x,z)?M.fass:M.slab,sinn(r)*(i?-1:1)))}
  for(const q of g.walls){flach(q,H,M.wall);q.r.forEach((r,i)=>mantel(r,0,H,wf,sinn(r)*(i?-1:1)))}
  for(const q of g.dach){flach(q,H,M.slab);q.r.forEach((r,i)=>mantel(r,0,H,wf,sinn(r)*(i?-1:1)))}
  w.rooms.forEach((r,i)=>{b.set(i,r[3]);for(const q of g.floors)if(q.id===r[0]){flach(q,.004,r[3]===4?M.tile:M.oak);if(k!=='WE05'&&k!=='WE07'){b.art([0,0,0,6]);flach(q,H-.1,M.decke,-1);b.art([0,0,0,0])}}
    if(r[3]===6)b.frei(()=>{for(const q of g.out)if(q.id===r[0]){flach(q,A,k==='WE06'?M.pave:M.deck);if(k!=='WE06'&&k!=='WE07')q.r.forEach(z=>mantel(z,A-.24,A,M.metal,sinn(z)));if(k!=='WE06')flach(q,A-.24,M.metal,-1)}})});
  if(GANG[k])b.frei(()=>{const[x,z,X,Z,y]=GANG[k],r=[[x,z],[X,z],[X,Z],[x,Z]],q={p:r,t:[[0,1,2],[0,2,3]],r:[r]};b.set(255,0);flach(q,y,M.deck);flach(q,y-.21,M.metal,-1);mantel(r,y-.21,y,M.metal,sinn(r))});
  const bi=w.rooms.findIndex(r=>r[3]===4),D=w.dusche;b.set(bi,0);const th=Math.min(H-.1,k==='WE05'?2.4:2.5);
  for(const[x,z,X,Z,nx,nz]of g.tiles){const l=Math.hypot(X-x,Z-z),n=Math.max(1,Math.round(l/.3));for(let i=0;i<n;i++){const t=(i+.5)/n,px=x+(X-x)*t,pz=z+(Z-z)*t,a=px>D[0]-.12&&px<D[1]+.05&&pz>D[2]-.2&&pz<D[3]+.12;b.teil(4.0+.9*((px*.7+pz*.3)%1),2);b.at(px+nx*.008,pz+nz*.008,Math.atan2(-(Z-z),X-x)*180/Math.PI,()=>b.box(0,th/2,0,l/n+.001,th,.016,a?M.anth:M.marble))}}
  b.teil(0,0);b.set(255,0);
  for(const[x,X,z,Z,brh,s]of p.win){const ns=s==='N'||s==='S',cx=(x+X)/2,cz=(z+Z)/2,l=ns?X-x:Z-z,t=ns?Z-z:X-x,sk=x<11?(s==='S'&&z>12?-.81:s==='W'&&x<2?-.47:0):s==='S'&&z>12?-1.3:0,top=k==='WE07'?(s==='W'?1.27:s==='N'||(s==='S'&&x>24)?1.9:2.1):k==='WE06'?(brh===.85?2.3:2.02):2.02;b.at(cx,cz,DREH(k,s)+sk,()=>{ // Außen = +z
    if(brh)wandstueck(b,l,0,brh,t);wandstueck(b,l,top,H,t);
    const y=brh||.02,h=top-y,zz=.05,q=Math.max(1,Math.round(l/.8));
    b.box(0,y+.03,zz,l,.06,.075,M.metal);b.hoch(top-.07,()=>b.box(0,top-.03,zz,l,.06,.075,M.metal));for(const e of[-1,1])b.box(e*(l/2-.03),y+h/2,zz,.06,h,.075,M.metal);for(let i=1;i<q;i++)b.box(-l/2+l/q*i,y+h/2,zz,.1,h,.065,M.metal);b.box(0,y+h/2,zz,l-.08,h-.08,.016,M.glass);
    {const d=t/2-zz-.035,m=t/2-d/2+.002;for(const e of[-1,1])b.box(e*(l/2-.002),(y+top)/2,m,.014,top-y,d,M.fass);b.hoch(top-.02,()=>b.box(0,top-.002,m,l,.014,d,M.fass))}
    if(brh){b.box(0,brh+.01,-t/4,l,.02,t/2-.04,M.travertin);b.box(0,brh+.0,t/2+.0,l+.06,.03,.16,M.metal)}
    if(k!=='WE07'||s!=='W'){const fr=(X,Y,W2,H2)=>b.hoch(Y-H2/2,()=>b.box(X,Y,t/2+.009,W2,H2,FT,M.fuge));if(H>top+.14){fr(0,top+.12,l+.24+FB,FB);for(const e of[-1,1])b.box(e*(l/2+.12),(y+top+.12)/2,t/2+.009,FB,top+.12-y,FT,M.fuge)}}
    if(!brh&&(s==='W'||(s==='S'))&&k!=='WE06')gelaender(b,-l/2-.02,l/2+.02,t/2+.05,0,.9)})}
  let td=4.7;for(const[x,z,X,Z,ox,oz,e]of p.door){const l=Math.hypot(X-x,Z-z)-.02;td+=.12;const zu=e?[(X-x)/(l+.02),(Z-z)/(l+.02)]:[ox,oz];b.at(x+zu[0]*l/2,z+zu[1]*l/2,Math.atan2(-zu[1],zu[0])*180/Math.PI,()=>{if(!e)b.teil(td,1);b.rb(0,1.03,0,l,2.05,.045,.006,e?M.metal:M.white);for(const s of[-1,1])b.box(l/2-.1,1.04,s*.05,.13,.02,.02,M.metal);if(e)for(const s of[-1,1])b.box(0,1.25,s*.024,l*.32,1.1,.004,M.screen)});b.teil(0,0)}
  for(const[i,[x,X,z,Z]]of p.open.entries()){if(k==='WE07'&&i===0){sturz(b,k,18.66,19.1,3.47,4.29,0,1.2,'W');continue}const e=i===0||(k==='WE07'&&i===1);sturz(b,k,x,X,z,Z,2.08,H,e?EING[k]:null)}
  for(const[x,X,z,Z]of p.side||[]){b.box((x+X)/2,1.03,(z+Z)/2,X-x,2.05,.014,M.glass);b.box((x+X)/2,.03,(z+Z)/2,X-x,.06,.06,M.metal);b.box(X-.03,1.03,(z+Z)/2,.06,2.05,.06,M.metal);b.box(x,1.03,(z+Z)/2,.06,2.05,.06,M.metal)}
  b.frei(()=>{for(const[x,z,X,Z]of p.rail)linie(b,[x,z],[X,Z],l=>gelaender(b,-l/2,l/2,0,A,1,.24))});
  if(k==='WE05')b.set(255,0);
  if(k==='WE07'){b.set(3,0);for(let i=0;i<7;i++)b.at(20.05,3.86,3,()=>{b.box(.78-i*.26,(i+1)*.174-.02,0,.27,.04,.86,M.wood);b.box(.78-i*.26,(i+1)*.087-.02,0,.02,(i+1)*.174-.04,.8,M.white)})}
  b.set(255,0);
  // Putzgliederung aus den Ansichten: Eckquader und Gesimse
  const zt=k==='WE02'||k==='WE01'?9.05:8.97,xw=z=>.679+(z-.78)*(-.098/11.92),T=[xw(zt),zt];
  if(k==='WE02'){eckquader(b,NW,T,7,3.32,1,0);gesims(b,NW,T,0,0,0)}if(k==='WE01'){eckquader(b,T,SW,7,3.32,0,1);eckquader(b,SW,SE,7,3.32,1,1);eckquader(b,SE,[10.13,8],7,3.32,1,0);gesims(b,T,SW,0,0,0);gesims(b,SW,SE,0,0,0)}
  if(k==='WE04'){eckquader(b,NW,T,6,2.82,1,0);gesims(b,NW,T,0,.75,0)}if(k==='WE03'){eckquader(b,T,SW,6,2.82,0,1);eckquader(b,SW,SE,6,2.82,1,1);eckquader(b,SE,[10.13,8],6,2.82,1,0);gesims(b,T,SW,0,0,.75);gesims(b,SW,SE,0)}
  if(k==='WE05'){gesims(b,NW,SW,0,.75,.75);gesims(b,SW,SE,0)}
  // fliegende Dielen: gleiche Teilung wie im Bodenmuster, nur während der Animation sichtbar
  const ws=wisch(k),PB=.2,PL=1.52,ring=[];w.rooms.forEach((r,i)=>{if(r[3]!==4&&r[3]!==6)for(const q of g.floors)if(q.id===r[0])ring.push([i,q.ring])});
  for(const[i,R]of ring){b.set(i,0);const zs=R.map(p=>p[1]);for(let r=Math.floor(Math.min(...zs)/PB);r<=Math.max(...zs)/PB;r++){const cz=(r+.5)*PB,off=(((r*.618034+.13)%1+1)%1)*PL,xs=[];R.forEach((p,j)=>{const q=R[(j+1)%R.length];if((p[1]>cz)!==(q[1]>cz))xs.push(p[0]+(cz-p[1])/(q[1]-p[1])*(q[0]-p[0]))});xs.sort((a,b)=>a-b);
    for(let s=0;s+1<xs.length;s+=2)for(let n=Math.floor((xs[s]+off)/PL);n*PL-off<xs[s+1];n++){const a=Math.max(xs[s],n*PL-off),e=Math.min(xs[s+1],(n+1)*PL-off);if(e-a<.05)continue;const cx=(n+.5)*PL-off;b.at((a+e)/2,cz,0,()=>{b.teil(dieleZeit(ws,cx,cz,r),3);b.box(0,.0,0,e-a-.004,.024,PB-.004,M.oak)})}}}
  b.kind(1);
  const L=w.fu.filter(q=>q[5]!==0||q[4]==='kueche').map((q,i)=>[q,RANG[q[4]]+i*.001]).sort((a,b)=>a[1]-b[1]);
  L.forEach(([[r,x,z,d,f,...a]],i)=>{const t=5.6+(FILM.ende-1.4-5.6)*i/L.length,o=w.rooms[r][3]===6;b.set(r,0);b.at(x,z,d,()=>{b.teil(t,1);const q=()=>F[f](b,...a);o?b.frei(q):q()},o?AUSSEN(k):.004)});
  vorhang(b,k);
  return b}
/* Gebäudehülle nach Ansichten West/Süd/Ost/Nord und Schnitt AA/BB. Höhen in m über ±0,00 = 141,19 m ü. NN */
function wandstueck(b,l,y0,y1,t){if(y1-y0<.02)return;b.hoch(y0,()=>{b.box(0,(y0+y1)/2,-.0115,l+.12,y1-y0,t-.021,M.wall);b.box(0,(y0+y1)/2,t/2+.0005,l+.12,y1-y0,.01,M.fass)})}
function sturz(b,k,x,X,z,Z,y0,y1,s){const w=X-x,d=Z-z,cx=(x+X)/2,cz=(z+Z)/2;if(!s){b.hoch(y0,()=>b.box(cx,(y0+y1)/2,cz,w,y1-y0,d,M.wall));return}const ns=s==='N'||s==='S';b.at(cx,cz,DREH(k,s),()=>wandstueck(b,ns?w:d,y0,y1,ns?d:w))}
function gelaender(b,x0,x1,z,y,h,unten=0){const l=x1-x0,c=Math.max(1,Math.round(l/.115)),m=(x0+x1)/2;b.box(m,y+h-.02,z,l,.04,.05,M.metal);b.box(m,y+.06-unten*.2,z,l,.03,.03,M.metal);if(unten)b.box(m,y-.12,z,l,.24,.03,M.metal);for(let i=0;i<=c;i++)b.box(x0+l/c*i,y+h/2,z,.014,h-.06,.014,M.metal);for(let i=0,n=Math.max(1,Math.round(l/1.6));i<=n;i++)b.box(x0+l/n*i,y+h/2-unten/2,z,.04,h+unten,.04,M.metal)}
function platte(b,P,d,mo,ms,mu){const U=P.map(p=>[p[0],p[1]-d,p[2]]),x=v=>v,kr=(a,c)=>[a[1]*c[2]-a[2]*c[1],a[2]*c[0]-a[0]*c[2],a[0]*c[1]-a[1]*c[0]],nn=(a,c,e)=>{let n=kr(c.map((v,i)=>v-a[i]),e.map((v,i)=>v-a[i]));const l=Math.hypot(...n)||1;return n.map(v=>v/l)};let n=nn(P[0],P[1],P[2]);if(n[1]<0)n=n.map(v=>-v);const z=[0,0,0].map((_,i)=>P.reduce((s,p)=>s+p[i],0)/P.length);
  b.quad(...P,n,mo);b.quad(...U,n.map(v=>-v),mu??ms);P.forEach((p,i)=>{const j=(i+1)%P.length;let m=nn(p,P[j],U[i]);const c=[(p[0]+P[j][0])/2-z[0],0,(p[2]+P[j][2])/2-z[2]];if(m[0]*c[0]+m[2]*c[2]<0)m=m.map(v=>-v);b.quad(p,P[j],U[j],U[i],m,ms)})}
function stab(b,p,q,w,h,m){const d=q.map((v,i)=>v-p[i]),l=Math.hypot(...d),e=d.map(v=>v/l);let s=[-e[2],0,e[0]];const sl=Math.hypot(...s)||1;s=s.map(v=>v/sl);const u=[s[1]*e[2]-s[2]*e[1],s[2]*e[0]-s[0]*e[2],s[0]*e[1]-s[1]*e[0]],P=(o,a,c)=>o.map((v,i)=>v+s[i]*a*w/2+u[i]*c*h/2),ne=v=>v.map(t=>-t);
  b.quad(P(p,-1,1),P(q,-1,1),P(q,1,1),P(p,1,1),u,m);b.quad(P(p,-1,-1),P(q,-1,-1),P(q,1,-1),P(p,1,-1),ne(u),m);b.quad(P(p,1,-1),P(q,1,-1),P(q,1,1),P(p,1,1),s,m);b.quad(P(p,-1,-1),P(q,-1,-1),P(q,-1,1),P(p,-1,1),ne(s),m)}
const HGX=5.38,HGT=.949,NGX=z=>21.10+(z-1.13)*.051;
const HAUS={
 // Dach Hauptgebäude: First +11,65 (152,84), DN 43,5°, Gauben OK +9,47 (150,66), Brandwand +11,95 (153,14)
 D5(){const b=Mesh(),y=x=>11.65-Math.abs(x-HGX)*HGT,Z=M.ziegel,D=M.metal,U=M.decke;b.art([0,0,0,5]);
  const W=(x0,x1,z0,z1)=>platte(b,[[x0,y(x0),z0],[x1,y(x1),z0],[x1,y(x1),z1],[x0,y(x0),z1]],.3,Z,D,U);
  W(.32,HGX,1.1,2.02);W(3.17,HGX,2.02,11.54);W(.32,HGX,11.54,13.05);W(HGX,10.45,1.1,5.24);W(HGX,7.6,5.24,11.54);W(HGX,10.45,11.54,13.05);
  platte(b,[[.3,9.39,1.74],[3.3,9.67,1.74],[3.3,9.67,11.8],[.3,9.39,11.8]],.26,D,D,U);platte(b,[[7.45,9.67,4.98],[11.15,9.3,4.98],[11.15,9.3,11.82],[7.45,9.67,11.82]],.26,D,D,U);
  stab(b,[HGX,11.68,1.1],[HGX,11.68,13.05],.3,.07,Z);
  for(const[x0,x1]of[[.72,HGX],[HGX,10.05]]){const o=x=>y(x)+.3;platte(b,[[x0,o(x0),.78],[x1,o(x1),.78],[x1,o(x1),1.12],[x0,o(x0),1.12]],1.1,M.metal,M.fass,M.fass)}
  for(const[x,s]of[[.3,-1],[10.47,1]])for(const[z0,z1]of x<1?[[1.1,1.74],[11.8,13.05]]:[[1.1,4.98],[11.82,13.05]])b.tube('z',x,6.86,(z0+z1)/2,.07,z1-z0,D,12);
  // Ortgang hell wie Ansicht Süd
  for(const s of[-1,1]){const x=s<0?.4:10.36;stab(b,[x,y(x)-.4,12.9],[HGX,y(HGX)-.4,12.9],.12,.14,M.fassh)}
  // Gaubenwangen
  for(const z of[2.03,11.53]){const n=z<5?-1:1,a=.7,c=3.15;b.quad([a,y(a)-.2,z],[c,y(c)-.2,z],[c,9.45,z],[a,9.2,z],[0,0,n],M.fass);b.quad([a,y(a)-.36,z-n*.12],[c,y(c)-.36,z-n*.12],[c,9.45,z-n*.12],[a,9.2,z-n*.12],[0,0,-n],M.decke)}
  for(const z of[5.25,11.53]){const n=z<8?-1:1,a=7.62,c=10.12;b.quad([a,y(a)-.2,z],[c,y(c)-.2,z],[c,9.2,z],[a,9.45,z],[0,0,n],M.fass);b.quad([a,y(a)-.36,z-n*.12],[c,y(c)-.36,z-n*.12],[c,9.2,z-n*.12],[a,9.45,z-n*.12],[0,0,-n],M.decke)}
  // Photovoltaik: 24 Module (8,736 kWp, 48 m²), quer in 2 Reihen je Dachseite
  const mL=1.76,mB=1.13,c=1/Math.hypot(1,HGT);for(const s of[-1,1])for(let r=0;r<2;r++)for(let i=0;i<6;i++){const a=.12+r*(mB+.02),e=a+mB,X0=HGX+s*(a*c+.06),X1=HGX+s*(e*c+.06),z0=1.42+i*(mL+.02)+.35,z1=z0+mL,h=.12;modul(b,[[X0,y(X0)+h,z0],[X1,y(X1)+h,z0],[X1,y(X1)+h,z1],[X0,y(X0)+h,z1]])}
  return b},
 // Dach Nebengebäude: First +6,90 (148,09), Gauben OK +5,26 (146,45)
 D7(){const b=Mesh(),S=.875,y=(x,z)=>6.9-Math.abs(x-NGX(z))*S,Z=M.ziegel,D=M.metal,U=M.decke;b.art([0,0,0,5]);const xw=z=>NGX(z)-3.07,xo=z=>NGX(z)+3.05,E=(f0,f1,z0,z1)=>{const P=[[f0(z0),0,z0],[f1(z0),0,z0],[f1(z1),0,z1],[f0(z1),0,z1]];P.forEach(p=>p[1]=y(p[0],p[2]));platte(b,P,.25,Z,D,U)};
  E(xw,NGX,.98,3.44);E(z=>20,NGX,3.44,4.3);E(xw,NGX,4.3,6.2);E(z=>19.72,NGX,6.2,8.27);E(xw,NGX,8.27,13.3);E(NGX,xo,.98,3.82);E(NGX,z=>23.35,3.82,8.42);E(NGX,xo,8.42,13.3);
  // Klapp-Dachfenster als Terrassenausgang
  {const P=[[18.72,0,3.46],[20.0,0,3.46],[20.0,0,4.28],[18.72,0,4.28]];P.forEach(p=>p[1]=y(p[0],p[2])+.03);b.quad(...P,[-.66,.75,0],M.glass);for(const i of[0,1,2,3])stab(b,P[i],P[(i+1)%4],.07,.07,D);b.box(18.72,4.53,3.87,.04,.55,.8,M.glass)}
  platte(b,[[18.3,5.12,6.2],[19.73,5.3,6.2],[19.73,5.3,8.27],[18.3,5.12,8.27]],.17,D,U,U);for(const[p,q]of[[[18.29,5.04,6.18],[18.29,5.04,8.29]],[[18.29,5.04,6.18],[19.6,5.2,6.18]],[[18.29,5.04,8.29],[19.6,5.2,8.29]]])stab(b,p,q,.03,.19,D);
  platte(b,[[23.2,5.45,3.78],[25.68,5.13,3.72],[25.84,5.13,8.36],[23.4,5.45,8.46]],.2,D,U,U);for(const[p,q]of[[[25.69,5.03,3.7],[25.85,5.03,8.38]],[[23.15,5.36,3.76],[25.69,5.03,3.7]],[[23.3,5.36,8.47],[25.85,5.03,8.38]]])stab(b,p,q,.03,.22,D);
  const wange=(a,c,z,n,oa,oc)=>{b.quad([a,y(a,z)-.2,z],[c,y(c,z)-.2,z],[c,oc,z],[a,oa,z],[0,0,n],M.fass);const q=z-n*.1;b.quad([a,y(a,z)-.31,q],[c,y(c,z)-.31,q],[c,oc,q],[a,oa,q],[0,0,-n],M.decke)};
  wange(18.42,19.74,6.22,-1,5.0,5.2);wange(18.42,19.74,8.25,1,5.0,5.2);wange(23.33,25.4,3.84,-1,5.33,5.05);wange(23.33,25.38,8.4,1,5.33,5.05);
  {const c=1/Math.hypot(1,S),mL=1.76,mB=1.13;for(const s of[-1,1])for(const z0 of[1.3,8.75,10.53])for(let r=0;r<3;r++){const e=k=>.16+r*(mB+.02)+k*mB,z1=z0+mL,P=(k,z)=>{const X=NGX(z)+s*e(k)*c;return[X,y(X,z)+.11,z]};modul(b,[P(0,z0),P(1,z0),P(1,z1),P(0,z1)])}}
  stab(b,[NGX(.98),6.93,.98],[NGX(13.3),6.93,13.3],.28,.07,Z);
  for(const s of[-1,1]){const x=z=>NGX(z)+s*2.95,z=13.16;stab(b,[x(z),y(x(z),z)-.34,z],[NGX(z),6.56,z],.1,.12,M.fassh)}
  for(const[f,ab]of[[xw,[[.98,3.4],[4.34,6.2],[8.27,13.3]]],[xo,[[.98,3.8],[8.44,13.3]]]])for(const[z0,z1]of ab)stab(b,[f(z0),y(f(z0),z0)-.1,z0],[f(z1),y(f(z1),z1)-.1,z1],.13,.12,D);return b},
 // Flachdach über WE 04
 D4(){const b=Mesh();b.art([0,0,0,5]);platte(b,[[9.95,7.22,.86],[16.5,7.22,1.1],[16.5,7.16,5.32],[9.95,7.16,5.02]],.44,M.kies||M.stone,M.metal,M.decke);b.box(13.2,7.24,1.0,6.6,.1,.16,M.metal);return b},
 // Flachdach über WE 06 / Garage, Attika +2,90 (144,09)
 D6(){const b=Mesh();b.art([0,0,0,5]);const xo=z=>27.04+(z-.8)*.0588;platte(b,[[23.6,2.76,.75],[xo(.75)-.05,2.76,.78],[xo(12.9)-.05,2.76,12.95],[24.2,2.76,12.95]],.2,M.stone,M.fass,M.decke);
  stab(b,[xo(.8)-.1,2.78,.8],[xo(13)-.1,2.78,13],.2,.24,M.fass);stab(b,[24.25,2.78,12.93],[xo(13)-.1,2.78,12.95],.2,.24,M.fass);stab(b,[23.6,2.78,.86],[xo(.86),2.78,.8],.2,.24,M.fass);
  for(const[p,q]of[[[xo(.8)-.1,2.91,.8],[xo(13)-.1,2.91,13]],[[24.25,2.91,12.93],[xo(13)-.1,2.91,12.95]],[[23.6,2.91,.86],[xo(.86),2.91,.8]]])stab(b,p,q,.26,.03,M.metal);return b},
 // Terrassendecke WE 07 über Hofdurchgang, OK +4,01 (145,20)
 T7(){const b=Mesh();b.art([0,0,0,5]);platte(b,[[16.28,3.98,.98],[18.6,3.98,1.1],[18.75,3.98,4.95],[16.28,3.98,4.85]],.16,M.stone,M.fassh,M.decke);b.box(17.5,3.62,4.78,2.5,.5,.24,M.fassh);b.box(17.4,3.62,1.18,2.3,.5,.24,M.fassh);b.box(18.56,1.8,4.82,.17,3.5,.17,M.metal);b.box(18.45,1.8,1.49,.17,3.5,.17,M.metal);
  b.box(17.45,5.0,1.03,2.4,2.0,.05,M.metal);for(let i=0;i<20;i++)b.box(16.32+i*.119,5.0,1.065,.1,1.94,.02,M.wood);b.box(17.42,1.9,1.05,2.2,3.7,.2,M.fass);return b},
 // Podeste, Stahltreppen, Steg
 P0(){return podest(.86)},P1(){return podest(4.18)},P2(){return podest(7)},
 L0(){const b=Mesh();b.art([0,0,0,5]);lauf(b,13.49,0,-1,5,.172,6.72,7.78);lauf(b,12.45,.86,1,9,.1844,7.98,9.08);wendepodest(b,14.53,2.52);lauf(b,14.53,2.52,-1,9,.1844,6.72,7.8);
  // Steg zu WE 07, 2 Stg. 13,5/26
  b.box(15.82,2.64,7.26,.28,.04,1.08,M.gitter||M.stone);for(const z of[6.74,7.78]){stab(b,[15.67,2.42,z],[16.2,2.68,z],.05,.22,M.metal);stab(b,[16.2,2.68,z],[18.82,2.68,z],.05,.22,M.metal);b.at(17.5,z,0,()=>gelaender(b,-1.3,1.32,0,2.79,1));stab(b,[15.67,3.5,z],[16.2,3.77,z],.045,.04,M.metal);for(let i=0;i<5;i++)b.box(15.7+i*.11,3.05+i*.05,z,.014,.9,.014,M.metal)}b.box(17.51,2.765,7.26,2.62,.05,1.04,M.deck);return b},
 L1(){const b=Mesh();b.art([0,0,0,5]);lauf(b,12.45,4.18,1,8,.1763,7.98,9.08);wendepodest(b,14.27,5.59);lauf(b,14.27,5.59,-1,8,.1763,6.72,7.8);return b},
 // Sockel, Kellertür, Garage, Erdgeschoss allgemein
 EA(){const b=Mesh();b.art([0,0,0,5]);const P=[NW,SW,SE,[10.13,4.97],[16.29,5.2],[16.29,1.1],[9.2,.86]];P.forEach((p,i)=>{const q=P[(i+1)%P.length];linie(b,p,q,l=>{b.box(0,.32,-.03,l,.7,.06,M.stone);b.box(0,.665,-.022,l,.012,.05,M.fuge)})});
  for(const x of[3.2,6.75])b.box(x,.34,12.76+x*.013,.52,.3,.05,M.metal);
  // Kellertür im Podestbereich
  b.at(9.9,5.47,90,()=>{b.box(0,.86+1.02,.1,1.0,2.04,.06,M.metal);b.box(0,3.45,0,1.25,1.05,.46,M.fass)});
  // Garage
  const xo=z=>27.04+(z-.8)*.0588;platte(b,[[23.9,.02,7.2],[26.95,.02,7.2],[27.4,.02,12.95],[24.2,.02,12.95]],.05,M.stone,M.stone);
  b.at(25.7,12.93,-1.3,()=>{b.box(0,1.06,-.05,2.42,2.08,.05,M.stone);for(let i=0;i<13;i++)b.box(0,.1+i*.16,-.02,2.4,.012,.02,M.anth);b.box(0,2.42,-.12,2.9,.64,.34,M.fass);b.box(0,2.12,.06,2.6,.05,.06,M.fassh)});b.box(24.32,1.3,12.8,.3,2.6,.42,M.fass);
  {const z0=7.3,z1=13.05,l=z1-z0;b.at((xo(z0)+xo(z1))/2-.22,(z0+z1)/2,93.4,()=>{b.box(0,1.33,0,l,2.66,.4,M.fass)})}
  return b},
 UM(){return umgebung()},
 M0(){const b=Mesh();b.art([0,0,0,5]);mensch(b,5.6,-.02,14.0,75,'geht',M.pa,M.pd,1.70);mensch(b,6.35,-.02,14.35,80,'geht',M.pc,M.pb,1.80);mensch(b,6.0,-.02,14.2,80,'geht',M.schirm,M.pb,1.12);mensch(b,19.6,-.02,14.2,-95,'geht',M.pb,M.pd,1.76);mensch(b,-.9,-.02,6.2,180,'geht',M.pd,M.pb,1.74);
  mensch(b,11.0,.88,11.55,60,'steht',M.pb,M.pd,1.68);mensch(b,11.75,.88,11.9,-70,'tasse',M.pa,M.pb,1.78);kasten(b,12.3,.88,10.9,1.3);mensch(b,15.1,2.52,7.35,-90,'geht',M.pc,M.pb,1.74);haengetopf(b,12.2,4.0,10.6,5,[M.viola,M.viola,M.white]);strasse(b,[['WE01',[2,0,1,3,0]],['WE02',[0,1,2]]]);schale(b,[12.47,0.88+.98,9.55],[12.47,0.88+.98,10.75],1,0,61,0.62,[M.viola,M.white,M.viola]);schale(b,[12.47,0.88+.98,11.35],[12.47,0.88+.98,12.4],1,0,63,0.62*.85,[M.rosa,M.white,M.viola]);schale(b,[10.75,0.88+.98,12.62],[11.95,0.88+.98,12.62],0,1,65,0.62*.9,[M.viola,M.white,M.viola]);handlauf(b,[12.45,1.975,9.12],[14.53,3.45,9.12],71,[M.viola,M.white,M.viola]);handlauf(b,[14.55,3.53,9.12],[15.62,3.53,9.12],73,[M.viola,M.white,M.viola]);haengegruen(b,[14.6,2.42,9.13],[15.65,2.42,9.13],0,1,75,{l:.7,m:[M.viola,M.white,M.viola]});haengegruen(b,[15.72,2.42,9.0],[15.72,2.42,7.9],1,0,77,{l:.6,m:[M.viola,M.white,M.viola]});return b},
 M1(){const b=Mesh();b.art([0,0,0,5]);mensch(b,12.02,4.2,11.6,90,'lehnt',M.pc,M.pd,1.76);kasten(b,12.3,4.2,10.2,1.5);mensch(b,14.6,4.2,6.05,40,'tasse',M.pa,M.pb,1.70);mensch(b,17.0,4.02,3.6,160,'steht',M.pd,M.pb,1.72);haengetopf(b,12.2,6.82,8.1,9,[M.viola,M.rosa,M.white]);haengetopf(b,12.2,6.82,12.1,23,[M.viola,M.viola]);strasse(b,[['WE03',[1,0,2,0,1]],['WE04',[2,0,1]]]);schale(b,[12.47,4.2+.98,9.55],[12.47,4.2+.98,10.75],1,0,81,0.7,[M.viola,M.white,M.viola]);schale(b,[12.47,4.2+.98,11.35],[12.47,4.2+.98,12.4],1,0,83,0.7*.85,[M.rosa,M.white,M.viola]);schale(b,[10.75,4.2+.98,12.62],[11.95,4.2+.98,12.62],0,1,85,0.7*.9,[M.viola,M.white,M.viola]);handlauf(b,[12.45,5.29,9.12],[14.27,6.52,9.12],91,[M.viola,M.white,M.viola]);handlauf(b,[14.3,6.59,9.12],[15.62,6.59,9.12],93,[M.viola,M.white,M.viola]);haengegruen(b,[14.4,5.48,9.13],[15.65,5.48,9.13],0,1,95,{l:.8,m:[M.viola,M.white,M.viola]});haengegruen(b,[15.72,5.48,9.0],[15.72,5.48,7.9],1,0,97,{l:.65,m:[M.viola,M.white,M.viola]});return b},
 M2(){const b=Mesh();b.art([0,0,0,5]);const y=7.02;efeu(b,12.3,y,12.35,.95,41);strasse(b,[['WE05',[2,0,1,1,0]]]);sonnenschirm(b,11.98,y,11.35);mensch(b,12.0,y,8.35,90,'lehnt',M.pa,M.pb,1.72);mensch(b,11.35,y,8.0,75,'tasse',M.pb,M.pd,1.80);kasten(b,12.3,y,9.9,1.4);schale(b,[12.47,7.02+.98,9.55],[12.47,7.02+.98,10.75],1,0,101,0.66,[M.viola,M.white,M.viola]);schale(b,[12.47,7.02+.98,11.35],[12.47,7.02+.98,12.4],1,0,103,0.66*.85,[M.rosa,M.white,M.viola]);schale(b,[10.75,7.02+.98,12.62],[11.95,7.02+.98,12.62],0,1,105,0.66*.9,[M.viola,M.white,M.viola]);return b}
};
function podest(y){const b=Mesh();b.art([0,0,0,5]);const D=M.metal,T=M.deck;const z0=y===7?7.3:y<1?4.95:4.95,z1=y===7?8.3:y<1?7.72:6.45;
  // Belag liegt bei den Wohnungen (GANG), hier nur die Stahlträger
  for(const z of y===7?[5.4,7.3,9.1,12.5]:[5.05,6.6,9.12,12.5]){b.box(11.28,y-.16,z,2.3,.2,.1,D)}for(const x of[10.22,12.4])b.box(x,y-.16,y===7?8.95:8.8,.08,.22,y===7?7.2:7.55,D);
  b.at(12.42,9.12,0,()=>{});if(y<7)for(const z of y<1?[7.8]:[]) ;
  const o=y<1?-.86:y===7?-2.82:-3.32;for(const z of[5.2,9.13,12.5])b.box(12.36,y-.03+o/2,z,.12,-o-.0,.12,D);
  if(y===7)for(const[z,t]of[[5.2,1.5],[9.13,2.05],[12.5,1.75]])efeu(b,12.36,4.22,z,t,z*7|0);if(y>1&&y<7)for(const[z,t]of[[5.2,2.2],[9.13,1.35],[12.5,2.35]])efeu(b,12.36,.9,z,t,z*11|0);if(y<1)efeu(b,12.5,0,12.62,.85,37);return b}
function lauf(b,x,y,s,n,h,z0,z1){const g=.26,m=(z0+z1)/2,w=z1-z0;for(let i=1;i<n;i++)b.box(x+s*(i-.5)*g,y+i*h-.02,m,.28,.04,w-.08,M.gitter||M.stone);const L=(n-1)*g,X=x+s*L,Y=y+(n-1)*h;for(const z of[z0,z1]){stab(b,[x,y-.02,z],[X+s*.05,Y+.05,z],.05,.24,M.metal);stab(b,[x,y+h+.93,z],[X,Y+h+.93,z],.05,.04,M.metal);const c=Math.round(L/.115);for(let i=0;i<=c;i++){const t=i/c;b.box(x+s*L*t,y+(Y-y)*t+h*.5+.48,z,.014,.92,.014,M.metal)}}}
function wendepodest(b,x,y){const x1=15.67,m=(x+x1)/2,l=x1-x;b.box(m,y-.02,7.9,l,.04,2.36,M.gitter||M.stone);for(const z of[6.74,9.06])b.box(m,y-.15,z,l,.24,.06,M.metal);for(const q of[x+.03,x1-.03])b.box(q,y-.15,7.9,.06,.24,2.36,M.metal);b.at(m,9.07,0,()=>gelaender(b,-l/2,l/2,0,y,1));b.at(x1,8.45,90,()=>gelaender(b,-.62,.65,0,y,1));if(y>5){b.at(m,6.73,0,()=>gelaender(b,-l/2,l/2,0,y,1));b.at(x1,7.27,90,()=>gelaender(b,-.53,.53,0,y,1))}else b.at(m,6.73,0,()=>gelaender(b,-l/2,l/2,0,y,1))}
function glied(b,p,q,r,s,m){const d=q.map((v,i)=>v-p[i]),l=Math.hypot(...d)||1,e=d.map(v=>v/l);let u=Math.abs(e[1])>.9?[1,0,0]:[-e[2],0,e[0]];const k=u[0]*e[0]+u[1]*e[1]+u[2]*e[2];u=u.map((v,i)=>v-k*e[i]);const ul=Math.hypot(...u);u=u.map(v=>v/ul);const w=[e[1]*u[2]-e[2]*u[1],e[2]*u[0]-e[0]*u[2],e[0]*u[1]-e[1]*u[0]],N=10,P=(o,a,R)=>o.map((v,i)=>v+(u[i]*Math.cos(a)+w[i]*Math.sin(a))*R);for(let i=0;i<N;i++){const a=i/N*6.2832,c=(i+1)/N*6.2832,g=(a+c)/2;b.quad(P(p,a,r),P(p,c,r),P(q,c,s),P(q,a,s),u.map((v,i)=>v*Math.cos(g)+w[i]*Math.sin(g)),m)}b.ball(...p,r,r,r,m,8);b.ball(...q,s,s,s,m,8)}
/* Staffagefiguren, bewusst vereinfacht: keine Gesichter, matte Pastelltöne. d = Blickrichtung in Grad, 0 = Süden */
function mensch(b,x,y,z,d,pose,ob,un,h=1.74){const f=h/1.74;b.at(x,z,d,()=>{const G=(p,q,r,s,m)=>glied(b,p.map((v,i)=>v*f+(i===1?y:0)),q.map((v,i)=>v*f+(i===1?y:0)),r*f,s*f,m),geht=pose==='geht',v=pose==='lehnt'?.16:.02;
  for(const s of[-1,1]){const t=geht?s*.2:s*.03,kn=geht?t*.62+.05:t+.01;G([s*.085,.9,0],[s*.09,.48,kn],.083,.058,un);G([s*.09,.48,kn],[s*.09,.09,geht?t-.02*s:t],.057,.04,un);G([s*.09,.04,(geht?t-.02*s:t)-.03],[s*.1,.035,(geht?t:t)+.12],.036,.03,M.haut)}
  G([0,.92,0],[0,1.14,v*.4],.125,.118,ob);G([0,1.14,v*.4],[0,1.4,v],.122,.135,ob);G([-.13,1.4,v],[.13,1.4,v],.07,.07,ob);G([0,1.42,v],[0,1.54,v+.02],.05,.048,M.haut);b.ball(0,(1.645)*f+y,(v+.03)*f,.088*f,.112*f,.1*f,M.haut,12);b.ball(0,(1.675)*f+y,(v+.005)*f,.095*f,.105*f,.1*f,h>1.75?M.rille:M.wood,12);
  for(const s of[-1,1]){let e,a;if(pose==='lehnt'){e=[s*.24,1.17,v+.12];a=[s*.13,1.04,v+.33]}else if(pose==='tasse'&&s>0){e=[.25,1.16,.06];a=[.12,1.3,.25]}else{const t=geht?-s*.17:.03;e=[s*.23,1.14,t*.55];a=[s*.22,.88,t+.07]}G([s*.185,1.39,v],e,.052,.043,ob);G(e,a,.041,.03,M.haut)}
  if(pose==='tasse')b.cyl(.12*f,1.3*f+y,.29*f,.035,.085,M.white,12)})}
function efeu(b,x,y,z,h,n){let s=n*7919+13;const R=()=>(s=(s*16807)%2147483647)/2147483647;b.at(x,z,0,()=>{b.cyl(.0,y,.17,.15,.2,M.greige,14,.17);for(let k=0;k<3;k++){const H=h*(1-.27*k),a0=R()*6.28,dr=R()<.5?1:-1,N=Math.round(H*24);let pr=null;for(let i=0;i<=N;i++){const t=i/N,yy=y+.18+t*(H-.18),a=a0+dr*t*H*2.1,r=.085+.015*Math.sin(i*1.7),q=[Math.cos(a)*r,yy,Math.sin(a)*r*(t<.12?1:1)+(1-Math.min(1,t*7))*.1];if(pr&&i%2===0){stab(b,pr,q,.008,.008,M.wood);pr=q}if(!pr)pr=q;for(let w9=0;w9<2;w9++)if(R()<.8-.25*t){const l=.044+.026*R(),b1=R()*6.28,u=[Math.cos(b1)*l,l*(R()-.3),Math.sin(b1)*l],v=[-Math.sin(b1)*l,l*.8,Math.cos(b1)*l],o=q.map((w,i)=>w+(i===1?0:q[i]*.35)),P=(f,g)=>o.map((w,i)=>w+u[i]*f+v[i]*g),m=Math.hypot(q[0],q[2])||1;b.quad(P(-1,-.4),P(0,-1),P(1,-.2),P(0,1.2),[q[0]/m*.85,.5,q[2]/m*.85],M.leaf);if(R()<.055)bluete(b,q[0]*1.45,yy,q[2]*1.45,.02,n%2?M.viola:M.rosa)}}}})}
function bluete(b,x,y,z,r,m){for(let i=0;i<5;i++){const a=i*1.2566;b.ball(x+Math.cos(a)*r*.75,y+r*.2*(i%2),z+Math.sin(a)*r*.75,r*.62,r*.5,r*.62,m,6)}b.ball(x,y+r*.25,z,r*.35,r*.3,r*.35,M.pillow,6)}
function zufall(n){let s=(n*7919+13)%2147483647;return()=>(s=(s*16807)%2147483647)/2147483647}
/* leichte Ranke am französischen Balkon: lokales System der Fassade, außen = +z */
function ranke(b,l,n,m){const R=zufall(n),s=R()<.5?-1:1,z=.02,K=2;for(let k=0;k<K;k++){let x=s*(l/2-.03-.05*k),y=-.02,pr=[x,y,z];const N=16+R()*12|0;for(let i=1;i<=N;i++){y+=.052;x+=-s*(.012+.03*R())*(y>.8?2.4:1)*(R()<.75?1:-1);if(y>.93)y=.93+.03*R();const q=[x,y,z+.02*R()];stab(b,pr,q,.006,.006,M.wood);pr=q;for(let j=0;j<2;j++)if(R()<.72)blatt(b,q[0]+(R()-.5)*.07,q[1]+(R()-.5)*.05,q[2]+.02+.03*R(),.022+.014*R(),R);if(i>4&&R()<.13)bluete(b,q[0],q[1]+.02,q[2]+.05,.019,m[R()*m.length|0])}}}
function blatt(b,x,y,z,l,R){l*=1.22;const a=R()*6.28,u=[Math.cos(a)*l,(R()-.5)*l*.6,Math.sin(a)*l*.6],v=[-Math.sin(a)*l*.6,l*.9,l*.35];const P=(f,g)=>[x+u[0]*f+v[0]*g,y+u[1]*f+v[1]*g,z+u[2]*f+v[2]*g];b.quad(P(-1,-.3),P(0,-1),P(1,-.1),P(0,1.1),[u[0]*2,.55,.8],M.leaf)}
function blumenkasten(b,l,n,m){const R=zufall(n);b.box(0,.7,.1,l,.15,.15,M.greige);for(let i=0;i<l*85;i++)blatt(b,(R()-.5)*l,.78+R()*.13-(R()<.25?.14:0),.1+(R()-.35)*.16,.026+.016*R(),R);for(let i=0;i<l*9;i++)bluete(b,(R()-.5)*l*.92,.86+R()*.08,.1+(R()-.3)*.13,.02,m[R()*m.length|0])}
function haengetopf(b,x,y,z,n,m){const R=zufall(n);b.at(x,z,0,()=>{for(let i=0;i<3;i++){const a=i*2.094;stab(b,[Math.cos(a)*.11,y-.52,Math.sin(a)*.11],[0,y,0],.005,.005,M.metal)}b.cyl(0,y-.66,0,.085,.15,M.travertin,18,.125);for(let k=0;k<11;k++){const a=k*.571,L=.12+.42*R();for(let i=0;i<=L*26;i++){const t=i/26,r=.1+.07*Math.sin(Math.min(1.5,t*9));blatt(b,Math.cos(a)*r+(R()-.5)*.03,y-.5-t,Math.sin(a)*r+(R()-.5)*.03,.024+.012*R(),R);if(R()<.11)bluete(b,Math.cos(a)*(r+.03),y-.49-t,Math.sin(a)*(r+.03),.019,m[R()*m.length|0])}}})}
/* punktuell bepflanzte Straßenfenster je Geschoss */
function strasse(b,ks){for(const[k,wahl]of ks)PLAN[k].win.filter(w=>(w[5]==='W'&&w[0]<2||w[5]==='S'&&w[2]>12)&&!w[4]).forEach(([x,X,z,Z,brh,s],i)=>{const a=wahl[i];if(!a)return;const ns=s==='S',l=ns?X-x:Z-z,t=ns?Z-z:X-x;b.at((x+X)/2,(z+Z)/2,s==='S'?-.81:270-.47,()=>b.at(0,t/2+.09,0,()=>a===1?ranke(b,l+.04,i*13+k.charCodeAt(3)*7,[M.rosa,M.white,M.rosa]):a===2?blumenkasten(b,Math.min(l,1.0)-.1,i*5+k.charCodeAt(3),[M.white,M.rosa,M.schirm]):ranke(b,l+.04,i*17+k.charCodeAt(3)*3,[M.schirm,M.rosa,M.white])),HOEHE[k])})}
function kasten(b,x,y,z,l){let s=Math.round(z*977);const R=()=>(s=(s*16807)%2147483647)/2147483647;b.box(x-.12,y+.98,z,.17,.17,l,M.greige);for(let i=0;i<l*70;i++){const X=x-.12+(R()-.5)*.22,Z=z+(R()-.5)*l,Y=y+1.05+R()*.24,a=R()*6.28,w=.04+.03*R(),m=R()<.1?M.schirm:R()<.12?M.white:M.leaf;b.quad([X-Math.cos(a)*w,Y,Z-Math.sin(a)*w],[X,Y-w,Z],[X+Math.cos(a)*w,Y,Z+Math.sin(a)*w],[X,Y+w*1.4,Z],[Math.cos(a+1.57)*.6,.75,Math.sin(a+1.57)*.6],m)}}
function sonnenschirm(b,x,y,z){b.cyl(x,y,z,.24,.06,M.stone,20);b.cyl(x,y,z,.02,2.45,M.wood,8);const N=8,r=1.05,yt=y+2.42,yr=y+2.06;for(let i=0;i<N;i++){const a=i/N*6.2832,c=(i+1)/N*6.2832,g=(a+c)/2,A=[x+Math.cos(a)*r,yr,z+Math.sin(a)*r],C=[x+Math.cos(c)*r,yr,z+Math.sin(c)*r],n=[Math.cos(g)*.33,.94,Math.sin(g)*.33];b.tri([x,yt,z],A,C,n,n,n,M.schirm);b.quad(A,C,[C[0],yr-.14,C[2]],[A[0],yr-.14,A[2]],[Math.cos(g),0,Math.sin(g)],M.schirm)}}
function baum(b,x,z,h,r){b.at(x,z,0,()=>{b.cyl(0,0,0,.14,h*.55,M.wood,8,.07);let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<1500;i++){const a=R()*6.283,t=R(),e=Math.sqrt(.35+.65*R()),k=r*Math.sin(Math.PI*(.12+.82*t))*e*(.86+.2*Math.sin(a*3+t*7)),X=Math.cos(a)*k,Z=Math.sin(a)*k,Y=h*(.36+.62*t),l=.16+.12*R(),p=R()*6.28,q=R()*1.4-.5,u=[Math.cos(p)*l,q*l*.6,Math.sin(p)*l],v=[-Math.sin(p)*l,l*.5,Math.cos(p)*l],P=(f,g)=>[X+u[0]*f+v[0]*g,Y+u[1]*f+v[1]*g,Z+u[2]*f+v[2]*g],m=Math.hypot(X,.6*r,Z);b.quad(P(-1,-.5),P(0,-1),P(1,.4),P(-.2,1),[X/m,.6*r/m,Z/m],M.leaf)}})}
function auto(b,x,z,d,m){b.at(x,z,d,()=>{b.rb(0,.56,0,1.82,.62,4.3,.2,m,4,([X,y,Z])=>[X*(1-.1*Math.pow(Math.abs(Z)/2.15,4)),y-(Z>.9?(Z-.9)*.09*(y>.6?1:0):0),Z]);b.rb(0,1.08,-.42,1.62,.6,2.9,.2,M.screen,4,([X,y,Z])=>{const t=Math.max(0,(y-.82)/.56);return[X*(1-t*.2),y,(Z+.42)*(1-t*(Z>-.42?.34:.16))-.42-t*.06]});b.rb(0,1.375,-.62,1.26,.05,1.95,.024,m,2);for(const s of[-1,1])for(const t of[-1.32,1.36]){b.tube('x',s*.83,.34,t,.34,.2,M.screen,24);b.tube('x',s*.9,.34,t,.23,.08,M.stone,20);b.tube('x',s*.935,.34,t,.07,.02,M.metal,12)}for(const s of[-.66,.66]){b.rb(s,.66,2.07,.4,.09,.1,.03,M.licht,2);b.rb(s,.74,-2.1,.42,.08,.08,.03,M.terra,2)}b.box(0,.42,2.13,1.1,.16,.04,M.metal);for(const s of[-1,1])b.rb(s*.98,1.0,.72,.16,.12,.1,.03,m,2)})}
/* Nachbarhaus der Umgebung: vereinfachte, frei gestaltete Fassade. Lage und Höhe wie bisher, Farben und Fenster sind Annahmen. */
function nachbarhaus(b,x,X,z,Z,t,f,ax,o={}){const w=ax!=='x',m=w?(x+X)/2:(z+Z)/2,W=o.w||M.putzn,D=M.dachn,R=zufall(Math.round(Math.abs(x*37+z*53))+11),sp=f>t+.05;
  b.box((x+X)/2,t/2-.05,(z+Z)/2,X-x,t+.1,Z-z,W);b.box((x+X)/2,.17,(z+Z)/2,X-x+.06,.42,Z-z+.06,M.stone);
  if(!sp){b.box((x+X)/2,t+.06,(z+Z)/2,X-x-.3,.1,Z-z-.3,D);for(const[p,q,l,d]of[[(x+X)/2,z,X-x+.12,.22],[(x+X)/2,Z,X-x+.12,.22],[x,(z+Z)/2,.22,Z-z+.12],[X,(z+Z)/2,.22,Z-z+.12]])b.box(p,t+.1,q,l,.26,d,M.silber)}
  else{for(const s of[-1,1]){const e=s<0?(w?x:z):(w?X:Z),v=.4,k=(f-t)/Math.abs(m-e),u=e+s*v,y=t-v*k,P=w?[[u,y,z-.22],[m,f,z-.22],[m,f,Z+.22],[u,y,Z+.22]]:[[x-.22,y,u],[x-.22,f,m],[X+.22,f,m],[X+.22,y,u]];platte(b,P,.2,D,M.stone,M.white);
      w?b.tube('z',u+s*.05,y-.08,(z+Z)/2,.075,Z-z+.44,M.silber,8):b.tube('x',(x+X)/2,y-.08,u+s*.05,.075,X-x+.44,M.silber,8);
      const fx=w?e+s*.07:x+.12,fz=w?z+.12:e+s*.07;b.box(fx,(t-.1)/2,fz,.08,t-.1,.08,M.silber);
      const len=w?Z-z:X-x;if(o.dach!==0&&f-t>2)for(let i=0,c=Math.floor(len/4.2);i<c;i++){if(R()<.35)continue;const g=(w?z:x)+len*(i+.5)/c,a=.36,h=.62,A=e+(m-e)*a,B=e+(m-e)*h,ya=t+(f-t)*a+.06,yb=t+(f-t)*h+.06,r=.42,Q=w?[[A,ya,g-r],[B,yb,g-r],[B,yb,g+r],[A,ya,g+r]]:[[g-r,ya,A],[g-r,yb,B],[g+r,yb,B],[g+r,ya,A]];platte(b,Q,.08,M.glasn,M.metal,M.metal)}}
    for(const q of w?[z,Z]:[x,X]){const s=q===(w?z:x)?-1:1,n=w?[0,0,s]:[s,0,0];w?b.tri([x,t,q],[X,t,q],[m,f-.1,q],n,n,n,W):b.tri([q,t,z],[q,t,Z],[q,f-.1,m],n,n,n,W)}
    const kl=(w?z:x)+(w?Z-z:X-x)*(.25+.5*R()),kx=w?m+.5:kl,kz=w?kl:m+.5;b.box(kx,f+.15,kz,.62,1.5,.62,o.ks||M.zieg);b.box(kx,f+.94,kz,.74,.1,.74,M.stone)}
  if(o.fen===0||t<=2.6)return;
  const nah=o.nah||[],fenster=(se,s,u,y,fw,fh,lad)=>{const p=se?(s<0?z:Z):(s<0?x:X),B=(d,du,dy,bw,bh,bt,mm)=>se?b.box(u+du,y+dy,p+s*d,bw,bh,bt,mm):b.box(p+s*d,y+dy,u+du,bt,bh,bw,mm);
      B(.012,0,0,fw+.2,fh+.2,.05,M.fassh);B(.03,0,0,fw,fh,.05,M.white);const c=fw>.95?2:1,gw=(fw-.08*(c+1))/c;for(let i=0;i<c;i++)B(.045,-fw/2+.08+gw/2+i*(gw+.08),0,gw,fh-.16,.03,M.glasn);B(.09,0,-fh/2-.08,fw+.24,.06,.22,M.stone);
      if(lad==='r')B(.052,0,fh/2-.17-fh*.12,fw-.06,.3+fh*.24,.04,M.pillow);else if(lad==='l')for(const k of[-1,1])B(.05,k*(fw/2+.29),0,.44,fh+.06,.05,o.lm||M.oliv)};
  const lad=o.lad||(R()<.35?'l':'r');for(const se of[0,1]){const l=se?X-x:Z-z,giebel=sp&&(w?se:!se),c=Math.max(1,Math.floor(l/(lad==='l'?3.0:2.7)));for(const s of[-1,1]){const nm=se?(s<0?'N':'S'):(s<0?'W':'O');if((o.zu||'').includes(nm))continue;
      for(let j=0,E=Math.max(1,Math.floor((t+.2)/2.75));j<E;j++)for(let i=0;i<c;i++){const u=(se?x:z)+l*(i+.5)/c,y=1.62+j*2.75;if(y+.72>t)continue;if(!j&&o.tuer===nm&&i===(c>>1)){const p=se?(s<0?z:Z):(s<0?x:X),T=(d,dy,bw,bh,bt,mm)=>se?b.box(u,dy,p+s*d,bw,bh,bt,mm):b.box(p+s*d,dy,u,bt,bh,bw,mm);T(.02,1.2,1.25,2.35,.06,M.fassh);T(.045,1.15,1.05,2.2,.06,M.wood);T(.07,1.6,.5,.9,.04,M.glasn);T(.35,.1,1.5,.2,.7,M.stone);T(.4,2.62,1.7,.08,.9,M.metal);continue}fenster(se,s,u,y,R()<.2?.8:1.12,1.4,lad==='l'?'l':R()<.45?'r':0)}
      if(giebel&&f-t>2.2)for(const k of f-t>3.2&&l>7?[-1.15,1.15]:[0])fenster(se,s,m+k,t+.85,.85,1.15,0)}}}
/* Straßenbaum mit dichterer, unregelmäßiger Krone */
function strauch(b,x,z,r,h){const R=zufall(Math.round(Math.abs(x*29+z*41))+5);for(let i=0;i<260*r;i++){const a=R()*6.283,u=R(),s=Math.sqrt(1-u*u)*r*(.8+.25*R());blatt(b,x+Math.cos(a)*s,.08+u*h,z+Math.sin(a)*s,.09+.06*R(),R)}}
function umgebung(){const b=Mesh();b.art([0,0,0,5]);const fl=(x,X,z,Z,y,m)=>b.quad([x,y,z],[X,y,z],[X,y,Z],[x,y,Z],[0,1,0],m);
  fl(-34,62,-30,46,-.16,M.asphalt);fl(-2.1,62,-30,15.2,-.02,M.gehweg);fl(9.6,28,.7,12.9,.0,M.pflaster);fl(-2.1,-1.95,-30,15.2,.0,M.stone);fl(-2.1,62,15.05,15.2,.0,M.stone);
  for(let i=0;i<9;i++)fl(-7.2,-7.05,-28+i*6,-25+i*6,-.15,M.fassh);for(let i=0;i<10;i++)fl(-1+i*6,2+i*6,18.6,18.75,-.15,M.fassh);
  let hn=0;const sattel=(x,X,z,Z,t,f,o)=>{b.set(++hn,0);nachbarhaus(b,x,X,z,Z,t,f,'z',{tuer:'W',...o})},flach=(x,X,z,Z,t,o)=>{b.set(++hn,0);nachbarhaus(b,x,X,z,Z,t,t,'z',o)};
  // Lage und Größe der Nachbarbauten vereinfacht wie bisher, Fassaden und Farben frei gestaltet
  sattel(.95,9.55,-11,.72,7.3,9.3,{zu:'S',lad:'r'});flach(9.7,18.3,-8.7,.7,4,{zu:'WS',fen:1});sattel(18.4,24,-10,.9,4.76,6.9,{zu:'WS',tuer:0});flach(24.4,27.6,-8.8,.8,2.9,{fen:0});sattel(31,38.6,-2,13,4.5,8.6,{lad:'l',tuer:'S'});flach(28.7,30.9,4,12,2.6,{fen:0});sattel(1,9.6,-24,-11.2,7.3,10.6,{lad:'l'});
  sattel(40.6,49,-4,10,5.6,9.4,{});sattel(13,23,-24,-14,5.4,9,{tuer:0});sattel(28,37,-22,-10,5.6,9.2,{tuer:0});b.set(255,0);
  fl(9.7,31,-14,-8.8,.0,M.rasen);fl(24.2,31,-10,4,.0,M.rasen);fl(38.7,40.5,-10,12.6,.0,M.rasen);fl(31,38.6,-10,-2,.0,M.rasen);
  // gegenüberliegende Straßenseiten: Gehweg, Grün, Bäume
  fl(-34,-12.4,-30,20.6,-.02,M.gehweg);fl(-34,62,22.6,46,-.02,M.gehweg);fl(-34,-15,-30,20.6,.0,M.rasen);fl(-34,62,25.2,46,.0,M.rasen);fl(-12.55,-12.4,-30,20.6,.0,M.stone);fl(-34,62,22.6,22.75,.0,M.stone);
  for(const[x,z,h,r]of[[-16.5,-12,6.2,2.2],[-17.5,-2,5.6,2],[-16.8,9,6,2.2],[4,28.5,5.4,2],[18,28,5.8,2.1],[33,28.5,6,2.2],[46,28,5.6,2],[-19,27,6.5,2.4]])baum(b,x,z,h,r);
  for(const[x,z,r,h]of[[-15.8,-7,1.1,1],[-15.8,3.5,1.1,1],[11,26.6,1.1,.9],[25.5,26.6,1.2,1],[40,26.4,1.1,1],[27,-1,.9,1],[40,2,1,1.2],[39.6,8,.9,1.1],[13,-11.4,1.2,1.3],[20.5,-12,1.1,1.2]])strauch(b,x,z,r,h);
  for(const[x,z,d,m]of[[-3.3,-7,0,M.silber],[-3.3,-13.5,0,M.anth],[-11.2,2,180,M.pillow],[-11.2,-9,180,M.lack],[28,16.6,90,M.silber],[36,16.6,90,M.anth],[12,21.4,-90,M.lack]])auto(b,x,z,d,m);
  auto(b,16.15,10.35,180,M.lack);baum(b,29.4,-5.5,7,2.1);baum(b,34,-7,8.5,2.6);baum(b,13.5,-11,6.5,1.9);
  // Müllplatz und Fahrräder am Hof (Lage nach Grundriss EG)
  b.box(14.3,.62,10.2,.05,1.24,2.4,M.metal);for(let i=0;i<4;i++){b.rb(14.0-.0,.55,9.2+i*.62,.55,1.05,.54,.05,[M.anth,M.terra,M.oliv,M.anth][i],1);b.rb(13.98,1.1,9.2+i*.62,.6,.07,.58,.03,M.metal,1)}
  for(const[x,z]of[[13.05,11.7],[13.65,11.9]])rad(b,x,z,0);for(const[x,z]of[[16.75,5.5],[17.35,5.5]])rad(b,x,z,0);
  for(const[x,z]of[[10.7,13.6],[19.2,13.7],[23.6,13.7]])b.at(x,z,0,()=>F.kuebel(b,1.25));return b}
function rad(b,x,z,d){b.at(x,z,d,()=>{for(const t of[-.52,.52])for(let i=0;i<20;i++){const a=i/20*6.283,c=(i+1)/20*6.283;stab(b,[0,.34+.33*Math.sin(a),t+.33*Math.cos(a)],[0,.34+.33*Math.sin(c),t+.33*Math.cos(c)],.03,.03,M.screen)}for(const[p,q]of[[[0,.34,-.52],[0,.8,-.2]],[[0,.34,-.52],[0,.34,-.05]],[[0,.34,-.05],[0,.85,-.22]],[[0,.8,-.2],[0,.82,.35]],[[0,.34,-.05],[0,.78,.36]],[[0,.34,.52],[0,.98,.3]]])stab(b,p,q,.035,.035,M.oliv);b.box(0,.9,-.24,.13,.05,.26,M.metal);b.box(0,1,.3,.5,.03,.03,M.metal)})}
function vorhang(b,k){b.art([12.5,0,0,1]);for(const[x,X,z,Z,brh,s]of PLAN[k].win){if(s==='N'||k==='WE07'&&s==='W')continue;const ns=s==='S',l=ns?X-x:Z-z,t=ns?Z-z:X-x;if(k==='WE07'&&x>24)continue;b.at((x+X)/2,(z+Z)/2,DREH(k,s),()=>{b.teil(12.4,1);const zz=-t/2-.09,y0=brh?brh-.05:.03;for(const e of[-1,1])for(let i=0;i<8;i++){const w=.05,u=e*(l/2+.12-i*w),v=u-e*w,d=.03*(i%2?1:-1);b.quad([u,y0,zz+d],[v,y0,zz-d],[v,2.32,zz-d],[u,2.32,zz+d],[-d*2*e/w*.5,0,-.8].map(q=>q/Math.hypot(d/w,.8)),M.linen)}b.box(0,2.34,zz,l+.4,.03,.03,M.metal)})}b.art([0,0,0,0])}
/* Lage der Bauteile: Geschoss, Seite */
const TEILE={UM:[0,0],EA:[0,0],P0:[0,0],L0:[0,0],P1:[1,0],L1:[1,0],P2:[2,0],M0:[0,0],M1:[1,0],M2:[2,0],D4:[2,0],D5:[3,0],WE01:[0,0],WE02:[0,0],WE03:[1,0],WE04:[1,0],WE05:[2,0],WE06:[0,1],D6:[1,1],T7:[1,1],WE07:[1,1],D7:[2,1]};
/* Standpunkte für die Innenansicht: freie Stelle im Raum mit weitem Blick */
function standpunkt(k,i,netz){const c=standpunkt.c||(standpunkt.c={}),id=k+i;if(c[id])return c[id];const r=WE[k].rooms[i],out=r[3]===6,Q=(out?GEO[k].out:GEO[k].floors).filter(q=>q.id===r[0]).map(q=>q.p),drin=(x,z)=>Q.some(p=>{let a=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>z)!==(p[j][1]>z)&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])a=!a;return a}),P=Q.flat(),X=P.map(p=>p[0]),Z=P.map(p=>p[1]),x0=Math.min(...X),x1=Math.max(...X),z0=Math.min(...Z),z1=Math.max(...Z),H=[];
  const V=netz.V,S=netz.S;for(let o=0;o<V.length;o+=S){const y=V[o+1];if(y>1.05&&y<2.1&&V[o]>x0-.1&&V[o]<x1+.1&&V[o+2]>z0-.1&&V[o+2]<z1+.1&&drin(V[o],V[o+2]))H.push([V[o],V[o+2]])}
  const N=[];for(let x=x0+.2;x<x1;x+=.15)for(let z=z0+.2;z<z1;z+=.15)if(drin(x,z))N.push([x,z]);let mx=0,mz=0;for(const n of N){mx+=n[0]/N.length;mz+=n[1]/N.length}let best=null,bw=-1e9;const g=Math.min(.42,Math.min(x1-x0,z1-z0)*.3);for(const[x,z]of N){let f=1;for(let a=0;a<8;a++)if(!drin(x+Math.cos(a*.785)*g,z+Math.sin(a*.785)*g))f=0;let hd=9;for(const q of H)hd=Math.min(hd,Math.hypot(q[0]-x,q[1]-z));const w=Math.hypot(x-mx,z-mz)-(f?0:4)-(hd<.4?(0.4-hd)*12:0);if(w>bw){bw=w;best=[x,z]}}
  let s=[0,0,0];for(const n of N){const d=Math.hypot(n[0]-best[0],n[1]-best[1]);s[0]+=n[0]*d;s[1]+=n[1]*d;s[2]+=d}return c[id]={x:best[0],z:best[1],yaw:Math.atan2(best[0]-s[0]/s[2],best[1]-s[1]/s[2])}}
const EIGNER={D5:'WE05',D7:'WE07',D4:'WE04',D6:'WE06',T7:'WE07'};
/* PV-Modul: silberner Rahmen und 6 x 10 Zellen mit feinen hellen Stegen */
function modul(b,P){platte(b,P,.035,M.pv,M.silber,M.metal);const L=(p,q,t)=>p.map((v,i)=>v+(q[i]-v)*t),hh=p=>[p[0],p[1]+.006,p[2]],S=(p,q,w)=>stab(b,hh(p),hh(q),w,.014,M.silber);for(let i=0;i<4;i++)S(P[i],P[(i+1)%4],.045);for(let i=1;i<6;i++)S(L(P[0],P[1],i/6),L(P[3],P[2],i/6),.009);for(let i=1;i<10;i++)S(L(P[0],P[3],i/10),L(P[1],P[2],i/10),i===5?.022:.009)}
/* herabhängendes Grün entlang einer Kante p-q, [ox,oz] = nach außen; ruhige Bögen statt gleicher Länge */
function haengegruen(b,p,q,ox,oz,n,o={}){const R=zufall(n),D=q.map((v,i)=>v-p[i]),l=Math.hypot(...D),N=Math.round(l*(o.d||13)),mx=o.l||.6,f=R()*6;for(let k=0;k<=N;k++){const t=(k+R()*.6)/(N+.6),w=.5+.5*Math.sin(t*l*2.3+f),H=mx*(.22+.78*w*(.6+.4*R())),x=p[0]+D[0]*t,y=p[1]+D[1]*t,z=p[2]+D[2]*t;for(let i=0,m=Math.round(H/.045);i<=m;i++){const s=i*.045,a=.035+.05*Math.min(1,s*5)+.02*Math.sin(s*9+k),g=(R()-.5)*.06;blatt(b,x+ox*a+oz*g,y-s+(R()-.5)*.02,z+oz*a+ox*g,(.030+.016*R())*(1-.35*i/(m+1)),R);if(o.m&&R()<.035)bluete(b,x+ox*(a+.03)+oz*g,y-s,z+oz*(a+.03)+ox*g,.022,o.m[R()*o.m.length|0])}}}
/* bepflanzter Kasten außen am Geländer: schmale dunkle Schale, oben Blätter und Blüten, darunter hängende Triebe */
function schale(b,p,q,ox,oz,n,mx,m){const c=v=>[v[0]+ox*.08,v[1]-.07,v[2]+oz*.08],R=zufall(n+3),D=q.map((v,i)=>v-p[i]),l=Math.hypot(...D);stab(b,c(p),c(q),.15,.13,M.metal);for(let i=0;i<l*70;i++){const t=R(),a=.02+R()*.13;blatt(b,p[0]+D[0]*t+ox*a,p[1]+R()*.11,p[2]+D[2]*t+oz*a,.032+.016*R(),R)}for(let i=0;i<l*7;i++){const t=R(),a=.04+R()*.1;bluete(b,p[0]+D[0]*t+ox*a,p[1]+.07+R()*.07,p[2]+D[2]*t+oz*a,.024,m[R()*m.length|0])}haengegruen(b,[p[0]+ox*.09,p[1],p[2]+oz*.09],[q[0]+ox*.09,q[1],q[2]+oz*.09],ox,oz,n,{l:mx,m})}
/* Ranke, die sich um einen Handlauf legt */
function handlauf(b,p,q,n,m){const R=zufall(n),D=q.map((v,i)=>v-p[i]),l=Math.hypot(...D),N=Math.round(l*46);for(let i=0;i<=N;i++){const t=i/N,a=t*l*7,r=.045+.02*R();if(Math.sin(t*l*1.9+n)<-.72)continue;blatt(b,p[0]+D[0]*t+(R()-.5)*.03,p[1]+D[1]*t+Math.sin(a)*r-.01,p[2]+D[2]*t+Math.cos(a)*r,.034+.016*R(),R);if(R()<.05)bluete(b,p[0]+D[0]*t,p[1]+D[1]*t+.05,p[2]+D[2]*t+.05,.022,m[R()*m.length|0])}haengegruen(b,[p[0],p[1]-.03,p[2]+.03],[q[0],q[1]-.03,q[2]+.03],0,1,n+5,{l:.42,d:6,m})}
