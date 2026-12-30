/* Dieburger Straße – 3D-Haus. Geometrie: GEO/PLAN aus dem Bauantrag (Meter), Möbel: Einrichtungsvorschlag. */
const MAT={wall:0,oak:1,wood:2,tile:3,marble:4,anth:5,white:6,metal:7,glass:8,boucle:9,leather:10,cognac:11,rug:12,linen:13,sand:14,leaf:15,deck:16,pave:17,slab:18,ceramic:19,screen:20,pot:21,grass:22,pillow:23,stone:24,fass:25,fassh:26,ziegel:27,pv:28,asphalt:29,pflaster:30,gehweg:31,nachbar:32,greige:33,salbei:34,travertin:35,rille:36,oliv:37,terra:38,licht:39,rasen:40,lack:41,decke:42,spiegel:43,fuge:44,pa:45,pb:46,pc:47,pd:48,haut:49,schirm:50,viola:51,rosa:52,silber:53,corten:54,pvb:55,blech:56,wasser:57,wiese:58,luft:59,dachl:60,wolke:61,scheibe:62,ocker:63,creme:64,band:65,haar:66,putzn:67,glasn:68,dachn:69,zieg:65};
function Mesh(){ // Dreiecksnetz mit Transformationsstapel
  const V=[],G=[]; let T=[0,0,1,0,0], room=255, fn=0, kind=0, Z=[0,0,0,0]; // Z: Startzeit, Drehpunkt x/z, Art (1 Möbel, 2 Wandfliese, 3 Diele)
  // kind 0 Bau, 1 Möbel
  const put=(b,x,y,z,nx,ny,nz,m)=>{const[c,s]=[T[2],T[3]];b.push(T[0]+x*c+z*s,y+T[4],T[1]-x*s+z*c,nx*c+nz*s,ny,-nx*s+nz*c,m,fn,room,kind,Z[0],Z[1],Z[2],Z[3])};
  const tri=(a,b,c,na,nb,nc,m)=>{const q=m===MAT.glass||m===MAT.scheibe||m===MAT.wolke?G:V;put(q,...a,...na,m);put(q,...b,...nb,m);put(q,...c,...nc,m)};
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
const FRONT={WE01:M.white,WE02:M.salbei,WE03:M.white,WE04:M.greige,WE05:M.salbei,WE06:M.white,WE07:M.greige,WE08:M.salbei,WE09:M.white};let AKT='WE01';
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

const RANG={kueche:0,hoch:0,dusche:1,wasch:1,wc:1,schrank:2,regal:2,tv:3,teppich:3.5,bett:4,nacht:5,chester:6,sofa:6,ecke:6,rtisch:7,sessel:8,chaise:8,tisch:9,schreib:10,dreh:11,bank:12,liege:13,garten:13.5,kuebel:14,pflanze:14.5};
const FILM={boden0:.7,boden:3.6,ende:13.6}; // Sekunden
function wisch(k){const B=[1e9,1e9,-1e9,-1e9];for(const q of[...GEO[k].base,...GEO[k].out])for(const p of q.p){B[0]=Math.min(B[0],p[0]);B[1]=Math.min(B[1],p[1]);B[2]=Math.max(B[2],p[0]);B[3]=Math.max(B[3],p[1])}const l=(B[2]-B[0])+.6*(B[3]-B[1]);return[B[0],B[1],1/l,.6/l]}
function dieleZeit(w,cx,cz,r){return FILM.boden0+FILM.boden*((cx-w[0])*w[2]+(cz-w[1])*w[3])+.3*((r*.37)%1)}
function flaechen(b){return{
  flach(q,y,m,u=1){for(const t of q.t)b.tri(...(u>0?[0,2,1]:[0,1,2]).map(i=>[q.p[t[i]][0],typeof y==='function'?y(q.p[t[i]]):y,q.p[t[i]][1]]),[0,u,0],[0,u,0],[0,u,0],m)},
  mantel(r,y0,y1,m,s){r.forEach((a,i)=>{const c=r[(i+1)%r.length],l=Math.hypot(c[0]-a[0],c[1]-a[1]);if(l<1e-4)return;const n=[(c[1]-a[1])/l*s,0,-(c[0]-a[0])/l*s],mm=typeof m==='function'?m((a[0]+c[0])/2+n[0]*.12,(a[1]+c[1])/2+n[2]*.12):m;b.quad([a[0],y0,a[1]],[a[0],y1,a[1]],[c[0],y1,c[1]],[c[0],y0,c[1]],n,mm)})}}}
function linie(b,p,q,cb){const l=Math.hypot(q[0]-p[0],q[1]-p[1]);b.at((p[0]+q[0])/2,(p[1]+q[1])/2,Math.atan2(-(q[1]-p[1]),q[0]-p[0])*180/Math.PI,()=>cb(l))} // außen = +z
function platte(b,P,d,mo,ms,mu){const U=P.map(p=>[p[0],p[1]-d,p[2]]),x=v=>v,kr=(a,c)=>[a[1]*c[2]-a[2]*c[1],a[2]*c[0]-a[0]*c[2],a[0]*c[1]-a[1]*c[0]],nn=(a,c,e)=>{let n=kr(c.map((v,i)=>v-a[i]),e.map((v,i)=>v-a[i]));const l=Math.hypot(...n)||1;return n.map(v=>v/l)};let n=nn(P[0],P[1],P[2]);if(n[1]<0)n=n.map(v=>-v);const z=[0,0,0].map((_,i)=>P.reduce((s,p)=>s+p[i],0)/P.length);
  b.quad(...P,n,mo);b.quad(...U,n.map(v=>-v),mu??ms);P.forEach((p,i)=>{const j=(i+1)%P.length;let m=nn(p,P[j],U[i]);const c=[(p[0]+P[j][0])/2-z[0],0,(p[2]+P[j][2])/2-z[2]];if(m[0]*c[0]+m[2]*c[2]<0)m=m.map(v=>-v);b.quad(p,P[j],U[j],U[i],m,ms)})}
function stab(b,p,q,w,h,m){const d=q.map((v,i)=>v-p[i]),l=Math.hypot(...d),e=d.map(v=>v/l);let s=[-e[2],0,e[0]];const sl=Math.hypot(...s)||1;s=s.map(v=>v/sl);const u=[s[1]*e[2]-s[2]*e[1],s[2]*e[0]-s[0]*e[2],s[0]*e[1]-s[1]*e[0]],P=(o,a,c)=>o.map((v,i)=>v+s[i]*a*w/2+u[i]*c*h/2),ne=v=>v.map(t=>-t);
  b.quad(P(p,-1,1),P(q,-1,1),P(q,1,1),P(p,1,1),u,m);b.quad(P(p,-1,-1),P(q,-1,-1),P(q,1,-1),P(p,1,-1),ne(u),m);b.quad(P(p,1,-1),P(q,1,-1),P(q,1,1),P(p,1,1),s,m);b.quad(P(p,-1,-1),P(q,-1,-1),P(q,-1,1),P(p,-1,1),ne(s),m)}
function glied(b,p,q,r,s,m){const d=q.map((v,i)=>v-p[i]),l=Math.hypot(...d)||1,e=d.map(v=>v/l);let u=Math.abs(e[1])>.9?[1,0,0]:[-e[2],0,e[0]];const k=u[0]*e[0]+u[1]*e[1]+u[2]*e[2];u=u.map((v,i)=>v-k*e[i]);const ul=Math.hypot(...u);u=u.map(v=>v/ul);const w=[e[1]*u[2]-e[2]*u[1],e[2]*u[0]-e[0]*u[2],e[0]*u[1]-e[1]*u[0]],N=10,P=(o,a,R)=>o.map((v,i)=>v+(u[i]*Math.cos(a)+w[i]*Math.sin(a))*R);for(let i=0;i<N;i++){const a=i/N*6.2832,c=(i+1)/N*6.2832,g=(a+c)/2;b.quad(P(p,a,r),P(p,c,r),P(q,c,s),P(q,a,s),u.map((v,i)=>v*Math.cos(g)+w[i]*Math.sin(g)),m)}b.ball(...p,r,r,r,m,8);b.ball(...q,s,s,s,m,8)}
function mensch(b,x,y,z,d,pose,ob,un,h=1.74){const f=h/1.74;b.at(x,z,d,()=>{const G=(p,q,r,s,m)=>glied(b,p.map((v,i)=>v*f+(i===1?y:0)),q.map((v,i)=>v*f+(i===1?y:0)),r*f,s*f,m),geht=pose==='geht',si=pose==='sitzt',v=pose==='lehnt'?.16:.02;
  if(si)for(const s of[-1,1]){G([s*.09,.56,.02],[s*.1,.55,.42],.085,.06,un);G([s*.1,.55,.42],[s*.1,.09,.46],.058,.042,un);G([s*.1,.04,.44],[s*.1,.035,.6],.036,.03,M.haut)}
  if(!si)for(const s of[-1,1]){const t=geht?s*.2:s*.03,kn=geht?t*.62+.05:t+.01;G([s*.085,.9,0],[s*.09,.48,kn],.083,.058,un);G([s*.09,.48,kn],[s*.09,.09,geht?t-.02*s:t],.057,.04,un);G([s*.09,.04,(geht?t-.02*s:t)-.03],[s*.1,.035,(geht?t:t)+.12],.036,.03,M.haut)}
  const Y0=y;if(si)y-=.36*f;G([0,.92,0],[0,1.14,v*.4],.125,.118,ob);G([0,1.14,v*.4],[0,1.4,v],.122,.135,ob);G([-.13,1.4,v],[.13,1.4,v],.07,.07,ob);G([0,1.42,v],[0,1.54,v+.02],.05,.048,M.haut);b.ball(0,(1.645)*f+y,(v+.03)*f,.088*f,.112*f,.1*f,M.haut,12);b.ball(0,(1.675)*f+y,(v+.005)*f,.095*f,.105*f,.1*f,h>1.75?M.rille:M.haar,12);
  for(const s of[-1,1]){let e,a;if(pose==='lehnt'){e=[s*.24,1.17,v+.12];a=[s*.13,1.04,v+.33]}else if(pose==='winkt'){e=[s*.32,1.5,.05];a=[s*.42,1.74,.08]}else if(si){e=[s*.24,1.12,.12];a=[s*.13,.99,.36]}else if(pose==='tasse'&&s>0){e=[.25,1.16,.06];a=[.12,1.3,.25]}else{const t=geht?-s*.17:.03;e=[s*.23,1.14,t*.55];a=[s*.22,.88,t+.07]}G([s*.185,1.39,v],e,.052,.043,ob);G(e,a,.041,.03,M.haut)}
  if(pose==='tasse')b.cyl(.12*f,1.3*f+y,.29*f,.035,.085,M.white,12)})}
function efeu(b,x,y,z,h,n){let s=n*7919+13;const R=()=>(s=(s*16807)%2147483647)/2147483647;b.at(x,z,0,()=>{b.cyl(.0,y,.17,.15,.2,M.greige,14,.17);for(let k=0;k<3;k++){const H=h*(1-.27*k),a0=R()*6.28,dr=R()<.5?1:-1,N=Math.round(H*24);let pr=null;for(let i=0;i<=N;i++){const t=i/N,yy=y+.18+t*(H-.18),a=a0+dr*t*H*2.1,r=.085+.015*Math.sin(i*1.7),q=[Math.cos(a)*r,yy,Math.sin(a)*r*(t<.12?1:1)+(1-Math.min(1,t*7))*.1];if(pr&&i%2===0){stab(b,pr,q,.008,.008,M.wood);pr=q}if(!pr)pr=q;for(let w9=0;w9<2;w9++)if(R()<.8-.25*t){const l=.044+.026*R(),b1=R()*6.28,u=[Math.cos(b1)*l,l*(R()-.3),Math.sin(b1)*l],v=[-Math.sin(b1)*l,l*.8,Math.cos(b1)*l],o=q.map((w,i)=>w+(i===1?0:q[i]*.35)),P=(f,g)=>o.map((w,i)=>w+u[i]*f+v[i]*g),m=Math.hypot(q[0],q[2])||1;b.quad(P(-1,-.4),P(0,-1),P(1,-.2),P(0,1.2),[q[0]/m*.85,.5,q[2]/m*.85],M.leaf);if(R()<.055)bluete(b,q[0]*1.45,yy,q[2]*1.45,.02,n%2?M.viola:M.rosa)}}}})}
function bluete(b,x,y,z,r,m){for(let i=0;i<5;i++){const a=i*1.2566;b.ball(x+Math.cos(a)*r*.75,y+r*.2*(i%2),z+Math.sin(a)*r*.75,r*.62,r*.5,r*.62,m,6)}b.ball(x,y+r*.25,z,r*.35,r*.3,r*.35,M.pillow,6)}
function zufall(n){let s=(Math.abs(Math.round(n))*7919+13)%2147483647;return()=>(s=(s*16807)%2147483647)/2147483647}
function ranke(b,l,n,m){const R=zufall(n),s=R()<.5?-1:1,z=.02,K=2;for(let k=0;k<K;k++){let x=s*(l/2-.03-.05*k),y=-.02,pr=[x,y,z];const N=16+R()*12|0;for(let i=1;i<=N;i++){y+=.052;x+=-s*(.012+.03*R())*(y>.8?2.4:1)*(R()<.75?1:-1);if(y>.93)y=.93+.03*R();const q=[x,y,z+.02*R()];stab(b,pr,q,.006,.006,M.wood);pr=q;for(let j=0;j<2;j++)if(R()<.72)blatt(b,q[0]+(R()-.5)*.07,q[1]+(R()-.5)*.05,q[2]+.02+.03*R(),.022+.014*R(),R);if(i>4&&R()<.13)bluete(b,q[0],q[1]+.02,q[2]+.05,.019,m[R()*m.length|0])}}}
function blatt(b,x,y,z,l,R){l*=1.22;const a=R()*6.28,u=[Math.cos(a)*l,(R()-.5)*l*.6,Math.sin(a)*l*.6],v=[-Math.sin(a)*l*.6,l*.9,l*.35];const P=(f,g)=>[x+u[0]*f+v[0]*g,y+u[1]*f+v[1]*g,z+u[2]*f+v[2]*g];b.quad(P(-1,-.3),P(0,-1),P(1,-.1),P(0,1.1),[u[0]*2,.55,.8],M.leaf)}
function blumenkasten(b,l,n,m){const R=zufall(n);b.box(0,.7,.1,l,.15,.15,M.greige);for(let i=0;i<l*85;i++)blatt(b,(R()-.5)*l,.78+R()*.13-(R()<.25?.14:0),.1+(R()-.35)*.16,.026+.016*R(),R);for(let i=0;i<l*9;i++)bluete(b,(R()-.5)*l*.92,.86+R()*.08,.1+(R()-.3)*.13,.02,m[R()*m.length|0])}
function haengetopf(b,x,y,z,n,m){const R=zufall(n);b.at(x,z,0,()=>{for(let i=0;i<3;i++){const a=i*2.094;stab(b,[Math.cos(a)*.11,y-.52,Math.sin(a)*.11],[0,y,0],.005,.005,M.metal)}b.cyl(0,y-.66,0,.085,.15,M.travertin,18,.125);for(let k=0;k<11;k++){const a=k*.571,L=.12+.42*R();for(let i=0;i<=L*26;i++){const t=i/26,r=.1+.07*Math.sin(Math.min(1.5,t*9));blatt(b,Math.cos(a)*r+(R()-.5)*.03,y-.5-t,Math.sin(a)*r+(R()-.5)*.03,.024+.012*R(),R);if(R()<.11)bluete(b,Math.cos(a)*(r+.03),y-.49-t,Math.sin(a)*(r+.03),.019,m[R()*m.length|0])}}})}
function sonnenschirm(b,x,y,z){b.cyl(x,y,z,.24,.06,M.stone,20);b.cyl(x,y,z,.02,2.45,M.wood,8);const N=8,r=1.05,yt=y+2.42,yr=y+2.06;for(let i=0;i<N;i++){const a=i/N*6.2832,c=(i+1)/N*6.2832,g=(a+c)/2,A=[x+Math.cos(a)*r,yr,z+Math.sin(a)*r],C=[x+Math.cos(c)*r,yr,z+Math.sin(c)*r],n=[Math.cos(g)*.33,.94,Math.sin(g)*.33];b.tri([x,yt,z],A,C,n,n,n,M.schirm);b.quad(A,C,[C[0],yr-.14,C[2]],[A[0],yr-.14,A[2]],[Math.cos(g),0,Math.sin(g)],M.schirm)}}
function baumAlt(b,x,z,h,r){b.at(x,z,0,()=>{b.cyl(0,0,0,.14,h*.55,M.wood,8,.07);let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<1500;i++){const a=R()*6.283,t=R(),e=Math.sqrt(.35+.65*R()),k=r*Math.sin(Math.PI*(.12+.82*t))*e*(.86+.2*Math.sin(a*3+t*7)),X=Math.cos(a)*k,Z=Math.sin(a)*k,Y=h*(.36+.62*t),l=.16+.12*R(),p=R()*6.28,q=R()*1.4-.5,u=[Math.cos(p)*l,q*l*.6,Math.sin(p)*l],v=[-Math.sin(p)*l,l*.5,Math.cos(p)*l],P=(f,g)=>[X+u[0]*f+v[0]*g,Y+u[1]*f+v[1]*g,Z+u[2]*f+v[2]*g],m=Math.hypot(X,.6*r,Z);b.quad(P(-1,-.5),P(0,-1),P(1,.4),P(-.2,1),[X/m,.6*r/m,Z/m],M.leaf)}})}
function auto(b,x,z,d,m){b.at(x,z,d,()=>{b.rb(0,.56,0,1.82,.62,4.3,.2,m,4,([X,y,Z])=>[X*(1-.1*Math.pow(Math.abs(Z)/2.15,4)),y-(Z>.9?(Z-.9)*.09*(y>.6?1:0):0),Z]);b.rb(0,1.08,-.42,1.62,.6,2.9,.2,M.screen,4,([X,y,Z])=>{const t=Math.max(0,(y-.82)/.56);return[X*(1-t*.2),y,(Z+.42)*(1-t*(Z>-.42?.34:.16))-.42-t*.06]});b.rb(0,1.375,-.62,1.26,.05,1.95,.024,m,2);for(const s of[-1,1])for(const t of[-1.32,1.36]){b.tube('x',s*.83,.34,t,.34,.2,M.screen,24);b.tube('x',s*.9,.34,t,.23,.08,M.stone,20);b.tube('x',s*.935,.34,t,.07,.02,M.metal,12)}for(const s of[-.66,.66]){b.rb(s,.66,2.07,.4,.09,.1,.03,M.licht,2);b.rb(s,.74,-2.1,.42,.08,.08,.03,M.terra,2)}b.box(0,.42,2.13,1.1,.16,.04,M.metal);for(const s of[-1,1])b.rb(s*.98,1.0,.72,.16,.12,.1,.03,m,2)})}
function rad(b,x,z,d){b.at(x,z,d,()=>{for(const t of[-.52,.52])for(let i=0;i<20;i++){const a=i/20*6.283,c=(i+1)/20*6.283;stab(b,[0,.34+.33*Math.sin(a),t+.33*Math.cos(a)],[0,.34+.33*Math.sin(c),t+.33*Math.cos(c)],.03,.03,M.screen)}for(const[p,q]of[[[0,.34,-.52],[0,.8,-.2]],[[0,.34,-.52],[0,.34,-.05]],[[0,.34,-.05],[0,.85,-.22]],[[0,.8,-.2],[0,.82,.35]],[[0,.34,-.05],[0,.78,.36]],[[0,.34,.52],[0,.98,.3]]])stab(b,p,q,.035,.035,M.oliv);b.box(0,.9,-.24,.13,.05,.26,M.metal);b.box(0,1,.3,.5,.03,.03,M.metal)})}
function standpunkt(k,i,netz){const c=standpunkt.c||(standpunkt.c={}),id=k+i;if(c[id])return c[id];const r=WE[k].rooms[i],out=r[3]===6,Q=(out?GEO[k].out:GEO[k].floors).filter(q=>q.id===r[0]).map(q=>q.p),drin=(x,z)=>Q.some(p=>{let a=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>z)!==(p[j][1]>z)&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])a=!a;return a}),P=Q.flat(),X=P.map(p=>p[0]),Z=P.map(p=>p[1]),x0=Math.min(...X),x1=Math.max(...X),z0=Math.min(...Z),z1=Math.max(...Z),H=[];
  const V=netz.V,S=netz.S;for(let o=0;o<V.length;o+=S){const y=V[o+1];if(y>1.05&&y<2.1&&V[o]>x0-.1&&V[o]<x1+.1&&V[o+2]>z0-.1&&V[o+2]<z1+.1&&drin(V[o],V[o+2]))H.push([V[o],V[o+2]])}
  const N=[];for(let x=x0+.2;x<x1;x+=.15)for(let z=z0+.2;z<z1;z+=.15)if(drin(x,z))N.push([x,z]);let mx=0,mz=0;for(const n of N){mx+=n[0]/N.length;mz+=n[1]/N.length}let best=null,bw=-1e9;const g=Math.min(.42,Math.min(x1-x0,z1-z0)*.3);for(const[x,z]of N){let f=1;for(let a=0;a<8;a++)if(!drin(x+Math.cos(a*.785)*g,z+Math.sin(a*.785)*g))f=0;let hd=9;for(const q of H)hd=Math.min(hd,Math.hypot(q[0]-x,q[1]-z));const w=Math.hypot(x-mx,z-mz)-(f?0:4)-(hd<.4?(0.4-hd)*12:0);if(w>bw){bw=w;best=[x,z]}}
  let s=[0,0,0];for(const n of N){const d=Math.hypot(n[0]-best[0],n[1]-best[1]);s[0]+=n[0]*d;s[1]+=n[1]*d;s[2]+=d}return c[id]={x:best[0],z:best[1],yaw:Math.atan2(best[0]-s[0]/s[2],best[1]-s[1]/s[2])}}
function modul(b,P){platte(b,P,.035,M.pv,M.silber,M.metal);const L=(p,q,t)=>p.map((v,i)=>v+(q[i]-v)*t),hh=p=>[p[0],p[1]+.006,p[2]],S=(p,q,w)=>stab(b,hh(p),hh(q),w,.014,M.silber);for(let i=0;i<4;i++)S(P[i],P[(i+1)%4],.045);for(let i=1;i<6;i++)S(L(P[0],P[1],i/6),L(P[3],P[2],i/6),.009);for(let i=1;i<10;i++)S(L(P[0],P[3],i/10),L(P[1],P[2],i/10),i===5?.022:.009)}
function haengegruen(b,p,q,ox,oz,n,o={}){const R=zufall(n),D=q.map((v,i)=>v-p[i]),l=Math.hypot(...D),N=Math.round(l*(o.d||13)),mx=o.l||.6,f=R()*6;for(let k=0;k<=N;k++){const t=(k+R()*.6)/(N+.6),w=.5+.5*Math.sin(t*l*2.3+f),H=mx*(.22+.78*w*(.6+.4*R())),x=p[0]+D[0]*t,y=p[1]+D[1]*t,z=p[2]+D[2]*t;for(let i=0,m=Math.round(H/.045);i<=m;i++){const s=i*.045,a=.035+.05*Math.min(1,s*5)+.02*Math.sin(s*9+k),g=(R()-.5)*.06;blatt(b,x+ox*a+oz*g,y-s+(R()-.5)*.02,z+oz*a+ox*g,(.030+.016*R())*(1-.35*i/(m+1)),R);if(o.m&&R()<.035)bluete(b,x+ox*(a+.03)+oz*g,y-s,z+oz*(a+.03)+ox*g,.022,o.m[R()*o.m.length|0])}}}
function schale(b,p,q,ox,oz,n,mx,m){const c=v=>[v[0]+ox*.08,v[1]-.07,v[2]+oz*.08],R=zufall(n+3),D=q.map((v,i)=>v-p[i]),l=Math.hypot(...D);stab(b,c(p),c(q),.15,.13,M.metal);for(let i=0;i<l*70;i++){const t=R(),a=.02+R()*.13;blatt(b,p[0]+D[0]*t+ox*a,p[1]+R()*.11,p[2]+D[2]*t+oz*a,.032+.016*R(),R)}for(let i=0;i<l*7;i++){const t=R(),a=.04+R()*.1;bluete(b,p[0]+D[0]*t+ox*a,p[1]+.07+R()*.07,p[2]+D[2]*t+oz*a,.024,m[R()*m.length|0])}haengegruen(b,[p[0]+ox*.09,p[1],p[2]+oz*.09],[q[0]+ox*.09,q[1],q[2]+oz*.09],ox,oz,n,{l:mx,m})}
const sinn=r=>{let a=0;r.forEach((q,i)=>{const n=r[(i+1)%r.length];a+=q[0]*n[1]-n[0]*q[1]});return a>0?1:-1};

/* Dieburger Straße nach Baugenehmigungsplanung 14.10.2026. Meter, x = Hofrichtung, z = von einem Nachbarhaus zum anderen, y über FFB EG 141,25 m ü. NN */
const HOEHE={WE01:0,WE02:3.2,WE03:3.2,WE04:6,WE05:6,WE06:8.8,WE07:8.8,WE08:0,WE08O:3.17,WE09:0,WE09O:3.17,TH0:.22,TH1:3.2,TH2:6,TH3:8.8,HT:0};
const WANDH={WE01:2.8,WE02:2.4,WE03:2.4,WE04:2.4,WE05:2.4,WE06:2.3,WE07:2.3,WE08:2.77,WE08O:2.72,WE09:2.77,WE09O:2.72,TH0:2.58,TH1:2.4,TH2:2.4,TH3:2.3,HT:2.77};
const DACHN=.6745,dachY=x=>8.28+DACHN*Math.min(x,10.5-x),pult=z=>5.65+(z-2.52)*.0679;
/* Oberkante der Wände, wo Dachschrägen sie begrenzen */
const oben=(k,x,z)=>{const H=WANDH[k];if(k==='WE04'||k==='WE05'){if(z<2.4||z>11.61)return Math.min(H,dachY(Math.max(0,Math.min(10.5,x)))-6-.06);return H}
 if(k==='WE06'||k==='WE07'){if(z<2.29||z>11.72)return Math.max(.02,Math.min(H,dachY(x)-8.8-.37));return H}
 if(k==='TH3')return x>0&&(z<5.63||z>8.42)?H:Math.min(H,.48+DACHN*(x+1.015));
 if(k==='TH0'){if(x<3.0&&z>5.8&&z<8.15&&x>.4)return x<1.86&&z>7.05?1.35:1.0;return H}
 if(k==='WE08O'||k==='WE09O')return pult(z)-3.17-.36;return H};
const variabel=k=>['WE04','WE05','WE06','WE07','TH3','TH0','WE08O','WE09O'].includes(k);
const AUSSEN=k=>k==='WE01'||k==='WE08'||k==='WE09'?.03:-.02;
const innenP=(P,R)=>{let c=false;for(const r of R)for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a[1]>P[1])!==(b[1]>P[1])&&P[0]<(b[0]-a[0])*(P[1]-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const UMR={};for(const f of['EG','OG','O2','DG'])UMR[f]=Object.keys(GEO).filter(k=>GEO[k].f===f).map(k=>[GEO[k].base.map(b=>b.r[0]),GEO[k].floors.map(q=>q.ring)]).flat();
const aussen=(f,x,z)=>{for(const B of UMR[f])for(const r of B)if(innenP([x,z],[r]))return false;return true};
const DREH=(k,s)=>({W:270,E:90,S:0,N:180})[s];
const WE={};
const EINH={WE01:['WE01'],WE02:['WE02'],WE03:['WE03'],WE04:['WE04'],WE05:['WE05'],WE06:['WE06'],WE07:['WE07'],WE08:['WE08','WE08O'],WE09:['WE09','WE09O']};
{const D=(k,n,lage,zi,wf,fu)=>{WE[k]={n,lage,zi,wf,rooms:RAUM[k],fu,cam:[0,55]}};
 const V='Haus an der Straße, ',H='Haus im Hof, ';
 const og=(b,bal)=>[['Wohnen/Essen',4.3,1.85,0,'teppich',2.5,2.0],['Wohnen/Essen',4.2,.9,0,'sofa',2.1,bal],['Wohnen/Essen',4.45,2.0,0,'rtisch',.4],['Wohnen/Essen',5.5,2.2,-70,'sessel'],['Wohnen/Essen',1.55,1.25,90,'tisch',1.4,.8,[[-.35,.58,180],[.35,.58,180],[-.35,-.58,0],[.35,-.58,0]]],['Wohnen/Essen',2.8,3.58,180,'tv',1.5],['Wohnen/Essen',.72,3.45,0,'pflanze',.8],
  ['Küche',1.72,5.23,180,'kueche',2.65,{sink:-.6,hob:.45,deco:-1.05}],['Küche',2.75,4.4,-90,'kueche',.95,{back:0}],['Küche',.7,4.4,90,'kueche',.95,{back:0}],
  ['Schlafen',9.5,5.2,0,'teppich',2.7,1.8],['Schlafen',9.5,5.78,180,'bett',1.8,2.0],['Schlafen',8.32,6.55,180,'nacht'],['Schlafen',10.68,6.55,180,'nacht'],['Schlafen',9.0,3.22,0,'schrank',2.2,.6,2.3],
  ['Kind',6.5,1.5,90,'schrank',2.2,.6,2.3],['Kind',9.05,.93,-90,'bett',1.0,2.0],['Kind',9.8,2.2,-90,'schreib',.95,.55],['Kind',9.25,2.2,90,'dreh'],['Kind',8.2,1.95,0,'teppich',1.4,1.0],
  ['Bad',5.45,6.42,0,'dusche',1.15,.85,['x+']],['Bad',7.18,5.45,-90,'wasch',.75],['Bad',7.08,6.42,-90,'wc'],['Abstellraum',5.64,5.5,180,'wm'],['Abstellraum',4.76,5.35,90,'regal',.95,1.9,.3],
  ['Balkon',13.05,5.3,0,'garten',.85],['Balkon',12.2,6.72,0,'kuebel',.9],['Balkon',13.78,4.05,0,'kuebel',.9]];
 const dg=bal=>[['Wohnen/Essen',1.75,3.75,0,'teppich',2.3,1.9],['Wohnen/Essen',1.6,2.95,0,'sofa',1.95,bal],['Wohnen/Essen',1.75,3.95,0,'rtisch',.36],['Wohnen/Essen',2.98,4.0,-80,'sessel'],['Wohnen/Essen',4.35,3.2,0,'tisch',.85,.85,[[-.6,0,90],[.6,0,-90],[0,.6,180]]],['Wohnen/Essen',1.25,5.1,180,'tv',1.5],['Wohnen/Essen',2.45,5.0,0,'pflanze',.8],
  ['Küche',4.25,.69,0,'kueche',1.5,{sink:.2}],['Küche',5.56,.69,0,'kueche',1.1,{hob:-.1}],['Küche',3.74,1.62,90,'kueche',1.2,{back:0,deco:0}],
  ['Schlafen',8.4,3.9,0,'teppich',2.7,1.7],['Schlafen',8.4,3.5,0,'bett',1.8,2.0],['Schlafen',7.25,2.68,0,'nacht'],['Schlafen',9.6,2.68,0,'nacht'],['Schlafen',9.6,6.55,180,'schrank',3.2,.6,2.2],
  ['Bad',7.05,6.38,0,'dusche',1.15,.92,['x-']],['Bad',5.4,5.4,90,'wasch',.75],['Bad',5.45,6.38,90,'wc'],['Abstellraum',6.6,.74,0,'wm'],['Balkon',13.0,5.75,0,'garten',.8],['Balkon',13.75,4.95,0,'kuebel',.9]];
 const sp=L=>L.map(([r,x,z,d,f,...a])=>[r,x,14-z,180-d,f,...(f==='kueche'?[a[0],Object.fromEntries(Object.entries(a[1]).map(([q,v])=>[q,q==='back'?v:-v]))]:f==='dusche'?a:a)]);
 D('WE01','Wohnung 01',V+'Erdgeschoss',3,68.46,[['Wohnen/Essen',4.1,12.0,0,'teppich',2.3,2.4],['Wohnen/Essen',5.2,11.8,-90,'sofa',2.1],['Wohnen/Essen',4.1,12.0,0,'rtisch',.42],['Wohnen/Essen',3.9,13.15,190,'sessel'],['Wohnen/Essen',1.35,12.2,90,'tisch',1.5,.85,[[-.4,.6,180],[.4,.6,180],[-.4,-.6,0],[.4,-.6,0]]],['Wohnen/Essen',2.95,10.38,0,'tv',1.2],['Wohnen/Essen',.75,10.4,0,'pflanze',.8],
  ['Küche',1.8,8.78,0,'kueche',2.8,{sink:-.5,hob:.55,deco:1.15}],['Küche',.69,9.55,90,'kueche',.85,{back:0}],['Küche',2.9,9.42,-90,'hoch',.6],
  ['Schlafen',8.35,12.0,0,'teppich',2.6,1.8],['Schlafen',8.35,12.58,180,'bett',1.8,2.0],['Schlafen',7.18,13.35,180,'nacht'],['Schlafen',9.52,13.35,180,'nacht'],['Schlafen',6.16,12.0,90,'schrank',3.0,.6],
  ['Kind',8.3,4.4,90,'bett',1.0,2.0],['Kind',8.0,6.68,180,'schreib',1.35,.55],['Kind',8.0,6.1,0,'dreh'],['Kind',9.0,5.5,0,'teppich',1.4,1.0],
  ['Bad',5.45,6.45,0,'dusche',1.2,1.15,['x+']],['Bad',4.98,7.75,90,'wc'],['Bad',6.86,7.2,-90,'wasch',.85],['Abstellraum',7.85,7.3,0,'regal',1.1,1.9,.3],['Abstellraum',7.6,8.05,180,'wm'],
  ['Terrasse',11.2,11.8,0,'garten',.7]]);
 D('WE03','Wohnung 03',V+'1. Obergeschoss',3,62.94,og(3,M.boucle));D('WE05','Wohnung 05',V+'2. Obergeschoss',3,62.93,og(5,M.oliv));
 D('WE02','Wohnung 02',V+'1. Obergeschoss',3,63.22,sp(og(2,M.oliv)));D('WE04','Wohnung 04',V+'2. Obergeschoss',3,63.22,sp(og(4,M.terra)));
 D('WE07','Wohnung 07',V+'Dachgeschoss',2,49.06,dg(M.boucle));D('WE06','Wohnung 06',V+'Dachgeschoss',2,48.78,sp(dg(M.terra)));
 D('WE08','Wohnung 08',H+'Erd- und Obergeschoss',3,90.18,[['Wohnen/Essen',24.75,11.9,0,'teppich',2.6,2.1],['Wohnen/Essen',24.7,10.95,0,'sofafrei',2.1],['Wohnen/Essen',24.75,12.1,0,'rtisch',.42],['Wohnen/Essen',26.15,12.0,-90,'sessel'],['Wohnen/Essen',24.75,13.28,180,'tv',1.8],['Wohnen/Essen',28.0,12.4,90,'tisch',1.5,.85,[[-.4,.6,180],[.4,.6,180],[-.4,-.6,0],[.4,-.6,0]]],['Wohnen/Essen',23.75,8.95,0,'pflanze',.9],
  ['Küche',31.2,13.18,180,'kueche',3.6,{sink:.6,hob:-.6,deco:1.4}],['WC',23.75,7.02,0,'wc'],['WC',24.45,7.0,0,'wasch',.6],['Abstellraum',29.0,8.45,0,'regal',1.4],['Terrasse',34.2,12.7,0,'garten',.75],['Terrasse',34.6,11.65,0,'kuebel',.8]]);
 D('WE08O','Wohnung 08',H+'Obergeschoss',0,0,[['Schlafen',25.35,4.5,0,'teppich',2.7,1.8],['Schlafen',25.35,3.98,0,'bett',1.8,2.0],['Schlafen',24.2,3.12,0,'nacht'],['Schlafen',26.5,3.12,0,'nacht'],['Schlafen',27.7,4.4,-90,'schrank',2.6,.6],
  ['Kind',25.6,10.45,90,'bett',1.0,2.0],['Kind',23.7,10.7,180,'schreib',1.2,.55],['Kind',23.7,10.15,0,'dreh'],['Kind',27.7,9.9,-90,'schrank',1.9,.6],['Bad',22.85,6.42,0,'wc'],['Bad',23.6,6.34,0,'wasch',.65],['Bad',23.2,8.27,0,'dusche',1.5,.8,['z-']],
  ['Balkon',20.8,4.2,0,'garten',.9],['Balkon',20.1,8.3,0,'kuebel'],['Balkon',20.1,2.95,0,'kuebel']]);
 D('WE09','Wohnung 09',H+'Erd- und Obergeschoss',4,123.61,[['Wohnen/Essen',34.2,5.1,0,'teppich',2.7,2.0],['Wohnen/Essen',34.3,6.35,180,'sofafrei',2.2,M.oliv],['Wohnen/Essen',34.2,5.1,0,'rtisch',.45],['Wohnen/Essen',32.75,4.75,90,'sessel'],['Wohnen/Essen',34.1,3.73,0,'tv',1.9],['Wohnen/Essen',34.35,9.6,90,'tisch',1.9,.9,[[-.6,.62,180],[0,.62,180],[.6,.62,180],[-.6,-.62,0],[0,-.62,0],[.6,-.62,0]]],['Wohnen/Essen',35.4,3.95,0,'pflanze',.95],
  ['Küche',30.42,9.05,90,'kueche',2.6,{sink:.2,deco:-.9}],['Küche',31.25,10.68,180,'kueche',2.2,{back:1}],['Küche',32.05,8.9,-90,'kueche',1.2,{hob:0,back:0}],['WC',29.05,3.9,-90,'wc'],['WC',29.12,4.72,-90,'wasch',.5],['Abstellraum',29.85,4.3,90,'regal',1.4],['Abstellraum',31.7,4.3,-90,'regal',1.4],
  ['Wintergarten',37.55,8.9,0,'tisch',1.7,.9,[[-.4,.62,180],[.4,.62,180],[-.4,-.62,0],[.4,-.62,0]]],['Wintergarten',37.3,5.0,60,'sessel'],['Wintergarten',37.9,6.3,140,'sessel'],['Wintergarten',37.4,5.75,0,'rtisch',.34],['Wintergarten',38.3,4.0,0,'pflanze',1.1],['Wintergarten',36.7,3.8,0,'pflanze',.85],
  ['Terrasse',40.2,7.6,0,'garten',.95],['Terrasse',39.4,10.4,0,'kuebel'],['Terrasse',39.4,3.6,0,'kuebel']]);
 D('WE09O','Wohnung 09',H+'Obergeschoss',0,0,[['Schlafen',33.95,9.4,0,'teppich',2.7,1.8],['Schlafen',33.95,9.95,180,'bett',1.8,2.0],['Schlafen',32.78,10.72,180,'nacht'],['Schlafen',35.15,10.72,180,'nacht'],['Schlafen',34.6,6.92,0,'schrank',2.2,.6],
  ['Kind 1',33.25,3.45,90,'bett',1.0,2.0],['Kind 1',35.5,4.1,-90,'schreib',1.1,.55],['Kind 1',34.95,4.1,90,'dreh'],['Kind 1',34.6,6.08,180,'schrank',2.2,.6],['Kind 2',28.86,8.78,0,'bett',1.0,2.0],['Kind 2',28.62,10.4,90,'schreib',1.1,.55],['Kind 2',29.15,10.4,-90,'dreh'],['Kind 2',31.73,10.0,-90,'schrank',1.8,.6],['Kind 2',30.4,9.4,0,'teppich',1.5,1.1],
  ['Bad',28.78,3.98,0,'dusche',.9,1.9,['x+']],['Bad',30.3,3.2,0,'wasch',1.3],['Bad',29.95,4.68,180,'wc']]);
 const HB=[M.pa,M.pc,M.oliv,M.terra,M.pillow,M.pd],HU=[M.pb,M.pd,M.anth,M.pa];let nr=0;
 for(const k in WE){const L=WE[k].fu,neu=[],ort=(q,lx,lz)=>{const a=q[3]*Math.PI/180;return[q[1]+lx*Math.cos(a)+lz*Math.sin(a),q[2]-lx*Math.sin(a)+lz*Math.cos(a)]},P=(r,p,d,pose,h)=>{nr++;neu.push([r,p[0],p[1],d,'person',pose,HB[nr%6],HU[nr%4],h])};let ku=0,ti=0;
  for(const q of L){const f=q[4];if(f==='sofa'||f==='sofafrei'){P(q[0],ort(q,-.42,.12),q[3],'sitzt',1.7);if(WE[k].zi>2||f==='sofafrei')P(q[0],ort(q,.28,.12),q[3]-8,'sitzt',1.12)}
   if(f==='kueche'&&!ku&&q[5]>1.4){ku=1;P(q[0],ort(q,-.2,.62),q[3]+180,'lehnt',1.68)}
   if(f==='tisch'&&!ti&&q[7]){ti=1;const g=q[7][0],o=ort(q,g[0],g[1]);P(q[0],o,q[3]+g[2],'sitzt',1.76)}
   if(f==='teppich'&&/^Kind/.test(q[0]))P(q[0],ort(q,.1,.05),35,nr%2?'winkt':'steht',1.08+.12*(nr%3));
   if(f==='schreib'&&q[0]==='Kind 1')P(q[0],ort(q,0,.62),q[3]+180,'sitzt',1.4)}
  L.push(...neu)}
 for(const k in WE)WE[k].fu=WE[k].fu.map(([r,...q])=>{const i=WE[k].rooms.findIndex(a=>a[1]===r);if(i<0)console.log('RAUM FEHLT',k,r);return[i,...q]});
 for(const k of['TH0','TH1','TH2','TH3','HT'])WE[k]={n:'Treppenhaus',lage:'',zi:0,wf:0,rooms:RAUM[k],fu:k==='HT'?[]:[]}}
RANG.person=15;F.person=(b,pose,ob,un,h)=>mensch(b,0,0,0,0,pose,ob,un,h);RANG.wm=2;RANG.sofafrei=6;F.sofafrei=(b,...a)=>{const B=bild;bild=()=>{};F.sofa(b,...a);bild=B};
F.wm=(b)=>{b.rb(0,.43,0,.6,.85,.58,.015,M.white);b.tube('z',0,.42,.295,.19,.02,M.screen,28);b.tube('z',0,.42,.3,.22,.012,M.stone,28);b.box(0,.79,.295,.54,.06,.004,M.stone)};

function wandstueck(b,l,y0,y1,t){if(y1-y0<.02)return;b.hoch(Math.max(0,y0),()=>{b.box(0,(y0+y1)/2,-.006,l+.004,y1-y0,t-.012,M.wall);b.box(0,(y0+y1)/2,t/2-.005,l+.004,y1-y0,.01,M.fass)})}
/* Glasgeländer nach Ansichten, dunkle schlanke Pfosten */
function glasgel(b,p,q,y=0,h=1.0,pf=1){linie(b,p,q,l=>{b.box(0,y+h/2+.03,0,l-.02,h-.08,.014,M.glass);b.box(0,y+h,0,l,.035,.045,M.metal);b.box(0,y+.03,0,l,.03,.04,M.metal);if(pf)for(let i=0,n=Math.max(1,Math.round(l/1.15));i<=n;i++)b.box(-l/2+l/n*i,y+h/2,0,.03,h,.03,M.metal)})}
function fensterbau(b,k,[x,X,z,Z,brh,top,s]){const ns=s==='N'||s==='S',l=ns?X-x:Z-z,t=ns?Z-z:X-x,th=k[0]==='T',str=s==='W'&&x<2&&!th,H=th&&k==='TH3'?oben(k,x+.1,z):k.length>4?oben(k,x,Z)+.03:(k==='WE04'||k==='WE05')?oben(k,s==='W'?x+.01:X-.01,(z+Z)/2):oben(k,(x+X)/2,(z+Z)/2);b.at((x+X)/2,(z+Z)/2,DREH(k,s),()=>{
  if(k==='WE09'&&s==='E'&&l>4){wandstueck(b,l,Math.min(top,H),H,t);b.box(0,.012,0,l,.024,t,M.wood);b.hoch(top-.05,()=>b.box(0,top-.03,0,l,.06,.2,M.wood));
   // Schiebeelemente, links und rechts zusammengeschoben, Holzrahmen
   for(const e of[-1,1])for(let i=0;i<3;i++){const w=.44,x0=e*(l/2-w/2-.02-i*.05),z=-.075+i*.075,hh=top-.09;for(const q of[-1,1])b.box(x0+q*(w/2-.035),.03+hh/2,z,.07,hh,.055,M.wood);b.box(x0,.075,z,w,.09,.055,M.wood);b.hoch(top-.12,()=>b.box(x0,top-.1,z,w,.08,.055,M.wood));b.box(x0,.03+hh/2,z,w-.13,hh-.14,.012,M.glass)}return}
  if(th&&k!=='TH1')wandstueck(b,l,-.4,brh,t);else if(brh>.02)wandstueck(b,l,0,brh,t);
  wandstueck(b,l,Math.min(top,H),H,t);const y=brh>.02||th?brh:.02,h=Math.min(top,th?99:H)-y,T=y+h,zz=t/2-.13,q=l>2.6?Math.round(l/1.1):l>1.6?2:1;
  b.box(0,y+.03,zz,l,.06,.075,M.metal);b.hoch(Math.max(0,T-.07),()=>b.box(0,T-.03,zz,l,.06,.075,M.metal));for(const e of[-1,1])b.box(e*(l/2-.03),y+h/2,zz,.06,h,.075,M.metal);for(let i=1;i<q;i++)b.box(-l/2+l/q*i,y+h/2,zz,.09,h,.07,M.metal);b.box(0,y+h/2,zz,l-.08,h-.08,.016,M.scheibe);
  if(brh>.02&&!th)b.box(0,brh+.01,-t/4+.02,l,.02,t/2-.06,M.travertin);if(brh>.02)b.box(0,brh,t/2+.01,l+.04,.03,.1,M.metal);
  if(str&&k!=='WE01'){const w=.1,m=M.travertin,g=t/2+.006;for(const e of[-1,1])b.box(e*(l/2+w/2),y+h/2,g,w,h+2*w-(brh?0:w)*1,.014,m);b.hoch(T,()=>b.box(0,T+w/2,g,l+2*w,w,.014,m));if(brh)b.box(0,y-w/2,g,l+2*w,w,.014,m)}
  const frei=(str&&k!=='WE01'&&((k==='WE03'||k==='WE05')&&z<1.5||(k==='WE02'||k==='WE04')&&z>12))||((k==='WE09O')&&brh<.02)||(k==='WE08O'&&z>8.8);
  if(frei){b.box(0,.52,t/2+.03,l+.1,1.0,.014,M.glass);b.box(0,1.03,t/2+.03,l+.1,.02,.03,M.metal);for(const e of[-1,1])for(const u of[.2,.85])b.box(e*(l/2+.02),u,t/2+.02,.05,.05,.05,M.metal)}})}
function baue(k){if(HAUS[k])return HAUS[k]();AKT=k.slice(0,4);const b=Mesh(),g=GEO[k],p=PLAN[k],w=WE[k],H=WANDH[k],f=g.f,{flach,mantel}=flaechen(b),A=AUSSEN(k),va=variabel(k),th=k[0]==='T',eg=f==='EG',D0=k==='TH0'?-.24:eg?-.12:-.4;
  const wf=(x,z)=>aussen(f,x,z)?M.fass:M.wall,Y=(x,z)=>oben(k,x,z);
  // Wände mit veränderlicher Oberkante
  const mantelT=(r,y0,s)=>r.forEach((a,i)=>{const c=r[(i+1)%r.length],l=Math.hypot(c[0]-a[0],c[1]-a[1]);if(l<1e-4)return;const n=[(c[1]-a[1])/l*s,0,-(c[0]-a[0])/l*s],mx=(a[0]+c[0])/2+n[0]*.12,mz=(a[1]+c[1])/2+n[2]*.12,m=wf(mx,mz),N=va?Math.max(1,Math.ceil(l/.35)):1;for(let j=0;j<N;j++){const u=[a[0]+(c[0]-a[0])*j/N,a[1]+(c[1]-a[1])*j/N],v=[a[0]+(c[0]-a[0])*(j+1)/N,a[1]+(c[1]-a[1])*(j+1)/N],e=1e-3,in_=(q)=>[q[0]-n[0]*.02,q[1]-n[2]*.02];let h1=Y(...in_(u)),h2=Y(...in_(v));if(Math.abs(h1-h2)>.3)h1=h2=Math.min(h1,h2);if(Math.max(h1,h2)<=y0+.01)continue;b.quad([u[0],y0,u[1]],[u[0],h1,u[1]],[v[0],h2,v[1]],[v[0],y0,v[1]],n,m)}});
  const teile=(P,d,cb)=>{const L=(a,c)=>Math.hypot(a[0]-c[0],a[1]-c[1]),e=[L(P[0],P[1]),L(P[1],P[2]),L(P[2],P[0])],i=e.indexOf(Math.max(...e));if(!d||e[i]<.5){cb(P);return}const a=P[i],c=P[(i+1)%3],o=P[(i+2)%3],m=[(a[0]+c[0])/2,(a[1]+c[1])/2];teile([a,m,o],d-1,cb);teile([m,c,o],d-1,cb)};
  const flachT=(q,h,m,u=1)=>{for(const t of q.t)teile(t.map(i=>q.p[i]),va?9:0,P=>{const hh=P.map(p=>h(p[0]+((P[0][0]+P[1][0]+P[2][0])/3-p[0])*.004,p[1]+((P[0][1]+P[1][1]+P[2][1])/3-p[1])*.004)),mi=Math.min(...hh),ma=Math.max(...hh);if(ma-mi>.4)hh.fill(mi);const A3=P.map((p,i)=>[p[0],hh[i],p[1]]),e1=A3[1].map((v,i)=>v-A3[0][i]),e2=A3[2].map((v,i)=>v-A3[0][i]);let nn=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]];const nl=Math.hypot(...nn)||1,sg=nn[1]*u<0?-1:1;nn=nn.map(v=>v/nl*sg);b.tri(...(u>0?[0,2,1]:[0,1,2]).map(i=>[P[i][0],hh[i],P[i][1]]),nn,nn,nn,m)})};
  b.set(255,0);for(const q of g.base){flach(q,0,th||k==='HT'?M.stone:M.oak);flach(q,D0,eg?M.stone:M.decke,-1);q.r.forEach((r,i)=>mantel(r,D0,0,(x,z)=>aussen(f,x,z)?M.fass:M.slab,sinn(r)*(i?-1:1)))}
  for(const q of g.walls){flachT(q,Y,M.wall);q.r.forEach((r,i)=>mantelT(r,0,sinn(r)*(i?-1:1)))}
  // Böden und Decken je Raum
  w.rooms.forEach((r,i)=>{b.set(i,r[3]);const dk=b.art;for(const q of g.floors)if(q.id===r[0]&&!(r[1]==='Treppe'&&k.length>4)&&!(th&&k!=='TH0')){flach(q,.004,r[3]===4?M.tile:th||k==='HT'?M.stone:M.oak);if(!th&&r[1]!=='Treppe'){b.art([0,0,0,6]);const sr=k==='WE06'||k==='WE07';flachT(q,(x,z)=>Y(x,z)-.012,M.decke,-1);if(va)flachT(q,(x,z)=>Y(x,z)+.012,M.decke,-1);b.art([0,0,0,0])}}
    if(r[3]===6)b.frei(()=>{for(const q of g.out)if(q.id===r[0]){const oe=r[1]==='Öko-Balkon',ho=r[1]==='Wintergarten';flach(q,A,ho?M.tile:oe?M.anth:M.deck);if(!eg){const d=oe?.12:.36,m=oe?M.metal:M.fass;q.r.forEach(z=>mantel(z,A-d,A,m,sinn(z)));flach(q,A-d,oe?M.metal:M.fass,-1)}else q.r.forEach(z=>mantel(z,-.05,A,M.stone,sinn(z)))}})});
  const bi=w.rooms.findIndex(r=>r[3]===4);b.set(255,0);
  // Fliesen in Bädern: 1,2 m hoch, Dusche raumhoch
  if(bi>=0)for(const q of g.floors)if(q.id===w.rooms[bi][0]){b.set(bi,0);const R=q.ring,s=sinn(R),du=w.fu.find(u=>u[4]==='dusche');R.forEach((a,i)=>{const c=R[(i+1)%R.length],l=Math.hypot(c[0]-a[0],c[1]-a[1]);if(l<.06)return;const n=[-(c[1]-a[1])/l*s,(c[0]-a[0])/l*s],N=Math.ceil(l/.3);for(let j=0;j<N;j++){const t=(j+.5)/N,x=a[0]+(c[0]-a[0])*t,z=a[1]+(c[1]-a[1])*t;if([...p.win,...p.door].some(o=>x>o[0]-.06&&x<o[1]+.06&&z>o[2]-.06&&z<o[3]+.06))continue;const d=du&&Math.abs(x-du[1])<du[5]/2+.12&&Math.abs(z-du[2])<du[6]/2+.12,h=Math.min(Y(x,z)-.06,d?2.3:1.2);b.teil(4+.9*((x*.7+z*.3)%1),2);b.at(x+n[0]*.008,z+n[1]*.008,Math.atan2(-(c[1]-a[1]),c[0]-a[0])*180/Math.PI,()=>b.box(0,h/2,0,l/N+.001,h,.016,d?M.anth:M.marble))}})}
  b.teil(0,0);b.set(255,0);
  for(const o of p.win)fensterbau(b,k,o);
  let td=4.7;for(const[x,X,z,Z,ax,an,au,e]of p.door){td+=.12;const l=(ax==='x'?X-x:Z-z),t=(ax==='x'?Z-z:X-x),cx=(x+X)/2,cz=(z+Z)/2,h=e?2.12:2.05,hy=th&&k!=='TH0'?0:0;
    // Sturz und Zarge
    b.at(cx,cz,ax==='x'?0:90,()=>{const o1=oben(k,cx,cz);if(o1>h)b.hoch(h,()=>b.box(0,(h+o1)/2,0,l+.002,o1-h,t-.002,e&&eg?M.fass:M.wall));for(const s of[-1,1])b.box(s*(l/2-.02),h/2,0,.04,h,Math.min(t,.14),e?M.metal:M.white)});
    // Türblatt steht offen (90 Grad) bei Innentüren, Eingänge geschlossen
    const L=l-.08,hx=ax==='x'?(an==='a'?x+.04:X-.04):cx,hz=ax==='x'?cz:(an==='a'?z+.04:Z-.04);
    if(e){b.at(cx,cz,ax==='x'?0:90,()=>{b.box(0,h/2,0,L,h-.02,.06,M.metal);b.box(L*.28,1.25,.0,.12,1.3,.066,M.glass);b.box(-L/2+.1,1.05,.05,.03,.5,.03,M.stone);b.box(-L/2+.1,1.05,-.05,.03,.5,.03,M.stone)})}
    else b.at(hx,hz,ax==='x'?(au>0?-90:90):(au>0?0:180),()=>{b.teil(td,1);b.rb(L/2,1.02,0,L,2.02,.04,.006,M.white);for(const s of[-1,1])b.box(L-.08,1.03,s*.045,.13,.02,.02,M.metal)});b.teil(0,0)}
  for(const[x,X,z,Z,h]of p.open){const o1=oben(k,(x+X)/2,(z+Z)/2);if(o1>h)b.hoch(h,()=>b.box((x+X)/2,(h+o1)/2,(z+Z)/2,X-x,o1-h,Z-z,k==='HT'?M.fass:M.wall))}
  // Geländer, Treppen, Sonderbauteile
  b.frei(()=>EXTRA[k]&&EXTRA[k](b));if(EXI[k])EXI[k](b);
  if(!w.fu.length)return b;
  const ws=wisch(k),PB=.2,PL=1.52,ring=[];w.rooms.forEach((r,i)=>{if(r[3]!==4&&r[3]!==6)for(const q of g.floors)if(q.id===r[0])ring.push([i,q.ring])});
  for(const[i,R]of ring){b.set(i,0);const zs=R.map(p=>p[1]);for(let r=Math.floor(Math.min(...zs)/PB);r<=Math.max(...zs)/PB;r++){const cz=(r+.5)*PB,off=(((r*.618034+.13)%1+1)%1)*PL,xs=[];R.forEach((p,j)=>{const q=R[(j+1)%R.length];if((p[1]>cz)!==(q[1]>cz))xs.push(p[0]+(cz-p[1])/(q[1]-p[1])*(q[0]-p[0]))});xs.sort((a,b)=>a-b);
    for(let s=0;s+1<xs.length;s+=2)for(let n=Math.floor((xs[s]+off)/PL);n*PL-off<xs[s+1];n++){const a=Math.max(xs[s],n*PL-off),e=Math.min(xs[s+1],(n+1)*PL-off);if(e-a<.05)continue;const cx=(n+.5)*PL-off;b.at((a+e)/2,cz,0,()=>{b.teil(dieleZeit(ws,cx,cz,r),3);b.box(0,.0,0,e-a-.004,.024,PB-.004,M.oak)})}}}
  b.kind(1);
  const L=w.fu.map((q,i)=>[q,RANG[q[4]]+i*.001]).sort((a,b)=>a[1]-b[1]);
  L.forEach(([[r,x,z,d,f,...a]],i)=>{const t=5.6+(FILM.ende-1.4-5.6)*i/L.length,o=w.rooms[r][3]===6;b.set(r,0);b.at(x,z,d,()=>{b.teil(t,1);const q=()=>F[f](b,...a);o?b.frei(q):q()},o?A:.004)});
  vorhang(b,k);return b}
function vorhang(b,k){b.art([12.5,0,0,1]);for(const[x,X,z,Z,brh,top,s]of PLAN[k].win){const r=WE[k].rooms.find(q=>q[3]===4);const cx=(x+X)/2,cz=(z+Z)/2,d={W:[.4,0],E:[-.4,0],N:[0,.4],S:[0,-.4]}[s],R=GEO[k].floors.find(q=>innenP([cx+d[0],cz+d[1]],[q.ring])),n=R&&WE[k].rooms.find(q=>q[0]===R.id);if(!n||n[3]===4||n[3]===2||n[3]===5||brh>1.2)continue;const ns=s==='S'||s==='N',l=ns?X-x:Z-z,t=ns?Z-z:X-x;if(l>4)continue;b.at(cx,cz,DREH(k,s),()=>{b.teil(12.4,1);const zz=-t/2-.09,y0=brh>.02?brh-.05:.03,o=Math.min(top+.12,WANDH[k]-.08);for(const e of[-1,1])for(let i=0;i<6;i++){const w=.045,u=e*(l/2+.07-i*w),v=u-e*w,d=.028*(i%2?1:-1);b.quad([u,y0,zz+d],[v,y0,zz-d],[v,o,zz-d],[u,o,zz+d],[-d*2*e/w*.5,0,-.8].map(q=>q/Math.hypot(d/w,.8)),M.linen)}b.box(0,o+.02,zz,l+.25,.025,.025,M.metal)})}b.art([0,0,0,0])}

/* Treppen: Läufe mit Stufen als Platten, Wange, Handlauf */
function lauf(b,x,z,dx,dz,n,br,y,h,g=.27,m=M.stone,gel=0){for(let i=0;i<n;i++){const u=(i+.5)*g;b.box(x+dx*u,y+(i+1)*h-.03,z+dz*u,dx?g+.02:br,.06,dx?br:g+.02,m);b.box(x+dx*(u-g/2),y+(i+.5)*h,z+dz*(u-g/2),dx?.02:br,h,dx?br:.02,M.wall)}
  if(gel){const s=gel,ox=dx?0:s*br/2,oz=dx?s*br/2:0,E=n*g;stab(b,[x+ox,y+h+.9,z+oz],[x+dx*E+ox,y+n*h+.9,z+dz*E+oz],.04,.04,M.metal);for(let i=0;i<=n*2;i++){const u=i*g/2;b.box(x+dx*u+ox,y+u/g*h+.5,z+dz*u+oz,.014,.88,.014,M.metal)}}}
function wendel(b,cx,cz,r0,r1,a0,a1,n,y,h,m){for(let i=0;i<n;i++){const a=a0+(a1-a0)*(i+.5)/n,w=Math.abs(a1-a0)/n*Math.PI/180;b.at(cx,cz,a,()=>{b.box((r0+r1)/2,y+(i+1)*h-.03,0,r1-r0,.06,w*r1*1.02,m)})}}
const EXI={
 TH0(b){lauf(b,3.72,6.0,0,1,5,1.2,0,.1656,.23,M.stone);b.box(3.72,5*.1656-.05,7.68,1.2,.1,1.05,M.stone);lauf(b,3.1,7.68,-1,0,7,1.02,5*.1656,.1656,.27,M.stone,-1);b.box(.78,12*.1656-.06,7.0,.84,.12,2.3,M.stone);lauf(b,1.21,6.37,1,0,6,1.02,12*.1656,.1656,.27,M.stone);b.box(.62,.95,4.6,.6,1.9,.7,M.white);b.box(1.45,.8,4.2,.65,1.6,.65,M.white);b.box(2.3,1.3,4.05,.9,1.4,.22,M.greige);},
 TH1(b){thlauf(b,0)},TH2(b){thlauf(b,1)},
 TH3(b){b.box(2.4,.5,7.02,.04,1.0,2.3,M.metal)},
 HT(b){b.box(27.4,.9,7.7,.6,1.8,.55,M.white);b.box(29.4,.6,7.3,.6,1.2,.6,M.white);},
 WE08(b){const h=3.17/18;b.set(5,0);b.teil(7,1);lauf(b,27.53,10.36,0,-1,9,1.0,0,h,.275,M.wood,-1);b.teil(0,0);b.cyl(27.5,0,10.36,.15,2.77,M.stone,24)},
 WE09(b){const h=3.17/18;b.set(5,0);b.teil(7,1);lauf(b,32.1,7.05,-1,0,7,1.0,0,h,.287,M.wood,-1);b.teil(0,0);b.cyl(32.12,0,6.98,.15,2.77,M.stone,24)}
};
function thlauf(b,o){const h=.175;lauf(b,3.1,7.68,-1,0,8,1.02,0,h,.236,M.stone,-1);const xe=o?.46:1.21;b.box((-.65+1.21)/2,1.4-.06,7.02,1.86,.12,2.32,M.stone);lauf(b,xe,6.37,1,0,8,1.02,1.4,h,.236,M.stone)}
const h8=3.17/18;
const EXTRA={
 WE01(b){b.box(11.2,.02,13.5,1.3,.02,.95,M.wiese);for(const z of[13.2,13.7])b.at(11.2,z,0,()=>F.kuebel(b,.7),.02)},
 WE02(b){balkon(b,7.05,10.47,0)},WE03(b){balkon(b,3.64,7.05,1)},WE04(b){balkon(b,7.05,10.47,0,1)},WE05(b){balkon(b,3.64,7.05,1)},
 WE06(b){balkon(b,7.0,9.37,0);giebel(b,13.635,14,1)},WE07(b){balkon(b,4.64,7.0,1);giebel(b,0,.365,-1)},
 WE08O(b){glasgel(b,[22.0,2.58],[19.8,2.58]);glasgel(b,[19.8,2.58],[19.8,8.68]);glasgel(b,[19.8,8.68],[22.0,8.68]);schale(b,[19.76,.95,3.0],[19.76,.95,4.8],-1,0,11,.45,[M.viola,M.white,M.rosa]);schale(b,[19.76,.95,6.4],[19.76,.95,8.2],-1,0,12,.45,[M.rosa,M.white,M.viola]);
  // letzte Stufen der Treppe
  wendel(b,27.0,7.86,.08,1.02,0,90,4,-9*h8,h8,M.wood);for(let i=0;i<5;i++)b.box(27.0-(i+.5)*.25,-(4-i)*h8-.03,7.36,.27,.06,.95,M.wood);b.box(27.5,-1.62,8.2,1.0,.06,.8,M.wood);gel(b,[25.78,6.9],[25.78,6.95])},
 WE09O(b){wendel(b,29.95,6.45,.08,1.1,270,90,8,-11*h8,h8,M.wood);for(let i=0;i<3;i++)b.box(29.35+(i+.5)*.27,-(2-i)*h8-.03,5.85,.29,.06,1.05,M.wood);for(let i=0;i<4;i++)b.box(30.95-(i+.5)*.287,-(14-i)*h8-.03,7.05,.3,.06,1.0,M.wood);gel(b,[30.0,6.42],[31.0,6.42]);gel(b,[31.0,6.42],[31.0,7.55])},
 WE09(b){wintergarten(b)}
};
function gel(b,p,q){linie(b,p,q,l=>{if(l<.1)return;b.box(0,.98,0,l,.04,.04,M.wood);for(let i=0,n=Math.round(l/.11);i<=n;i++)b.box(-l/2+l/n*i,.49,0,.014,.96,.014,M.metal)})}
/* hintere Balkone: weiße auskragende Platte, Glas */
function balkon(b,z0,z1,nord,schirm){const X=14.1,a=nord?z0+.03:z0+.0,c=nord?z1:z1-.03;glasgel(b,[X,a],[X,c]);if(nord)glasgel(b,[11.88,a],[X,a]);else glasgel(b,[X,c],[11.88,c]);if(!nord)glasgel(b,[11.88,a],[X,a],0,1.0);
  const L=c-a,N=L>3?2:1,w=Math.min(1.66,L/N-.06);for(let i=0;i<N;i++){const z=a+L*(i+.5)/N;solarfeld(b,X+.035,.05,.98,z-w/2,z+w/2)}
  const zs=nord?a+.45:c-.45;b.at(13.72,zs,0,()=>F.kuebel(b,.7))}
/* Giebelwand Dachgeschoss bis unter die Dachfläche */
function giebel(b,z0,z1,s){const y=x=>dachY(x)-8.8-.07,N=20,P=[];for(let i=0;i<=N;i++)P.push(10.5*i/N);b.art([0,0,0,0]);for(let i=0;i<N;i++){const a=P[i],c=P[i+1],u=-.42,f=(z,n)=>b.quad([a,u,z],[a,Math.max(u,y(a)),z],[c,Math.max(u,y(c)),z],[c,u,z],[0,0,n],n===s?M.fass:M.wall);f(z0,-1);f(z1,1);b.quad([a,y(a),z0],[c,y(c),z0],[c,y(c),z1],[a,y(a),z1],[0,1,0],M.wall)}
  // Decke unter den Dachflächen neben den Gauben
  for(const[x0,x1]of[[1.35,2.9],[7.6,9.15]]){const q=s<0?[z1,2.42]:[11.59,z0];b.box((x0+x1)/2,-.2,(q[0]+q[1])/2,x1-x0,.39,q[1]-q[0],M.slab)}
  b.art([0,0,0,5])}
function wintergarten(b){const x0=36.18,x1=38.95,z0=3.1,z1=10.92,H=2.95,D=M.metal;b.art([2.7,0,0,4]);platte(b,[[x0,3.02,z0-.05],[x1+.06,2.98,z0-.05],[x1+.06,2.98,z1+.05],[x0,3.02,z1+.05]],.3,M.stone,M.fass,M.decke);b.art([0,0,0,5]);
  for(const z of[z0+.13,z1-.13])b.box(x1-.12,1.35,z,.26,2.7,.26,M.fass);for(let i=1;i<7;i++)b.box(x1-.08,1.35,z0+(z1-z0)/7*i,.07,2.7,.07,D);b.box(x1-.08,.04,(z0+z1)/2,.09,.08,z1-z0,D);b.box(x1-.08,1.36,(z0+z1)/2,.016,2.6,z1-z0-.4,M.glass);
  for(const z of[z0+.05,z1-.05]){b.box((x0+x1)/2,1.36,z,x1-x0-.3,2.6,.016,M.glass);for(let i=1;i<3;i++)b.box(x0+(x1-x0)/3*i,1.35,z,.06,2.7,.06,D);b.box((x0+x1)/2,.04,z,x1-x0-.2,.08,.08,D)}}

/* Cortenstahl-Gestell an der Straße. Achsen und Felder nach Ansicht West */
const GZ=[2.10,3.86,5.39,7.07,8.66,10.40,11.90];
// je Geschoss und Feld: [Mitte Rankpflanze, Mitte Photovoltaik] als Anteil der Feldbreite, 0 = keine
const FELD=[[[.60,0],[.60,.26],[.84,.36],[.5,0],[.33,.72],[.28,0]],[[.30,0],[.12,.55],[.5,0],[.15,.63],[.83,.40],[0,0]],[[.55,0],[.63,.22],[.84,.36],[.5,0],[.33,.72],[.32,0]]];
function gestell(n){const b=Mesh();b.art([0,0,0,5]);const C=M.corten,h=n===2?2.64:2.8,u=-.24,q=.12,vx=j=>j<4?-1.36:-1.08;
  const pf=(x,z)=>b.box(x,(u+h-(n===2?.12:.24))/2,z,q,h-(n===2?0:.24)-u-(n===2?.12:0)+.002,q,C);
  for(let j=0;j<=6;j++){pf(j<=4?-1.36:-1.08,GZ[j]);if(j===4)pf(-1.08,GZ[j]+.0);if(j<=2)pf(-.06,GZ[j]===5.39?5.36:GZ[j]);if(j>=4)pf(-.06,j===4?8.74:GZ[j])}
  const riegel=y=>{b.box(-1.36,y,(GZ[0]+GZ[4])/2,q,q,GZ[4]-GZ[0]+q,C);b.box(-1.08,y,(GZ[4]+GZ[6])/2,q,q,GZ[6]-GZ[4]+q,C);b.box(-.06,y,(GZ[0]+5.36)/2,q,q,5.36-GZ[0]+q,C);b.box(-.06,y,(8.74+GZ[6])/2,q,q,GZ[6]-8.74+q,C);for(const[z,x]of[[GZ[0],-1.36],[GZ[1],-1.36],[5.36,-1.36],[8.74,-1.08],[GZ[5],-1.08],[GZ[6],-1.08]])b.box((x-.06)/2,y,z,-.06-x,q,q,C);b.box(-1.2,y,GZ[3],.26,q,q,C);b.box(-1.2,y,GZ[4],.26,q,q,C)};
  riegel(u+q/2);if(n===2)riegel(h-q/2);
  for(let j=0;j<6;j++){const z0=GZ[j]+q/2,z1=GZ[j+1]-q/2,l=z1-z0,x=vx(j),[r,v]=FELD[n][j],y1=h-(n===2?q:.24);
    if(j<2||j>3){linie(b,[x,z1],[x,z0],l=>{b.box(0,.5,-.02,l,.98,.014,M.glass);b.box(0,1.0,-.02,l,.025,.035,M.metal)})}
    if(v){const m=z0+l*v,w=j===2||j===3?1.0:.72,a=Math.max(z0,m-w/2),c=Math.min(z1,m+w/2);solarfeld(b,x+(j<2||j>3?.09:.0),(j<2||j>3?0:u+q)+.02,y1-.02,a,c)}
    if(r)kletter(b,x+(j<2||j>3?.32:.16),(j<2||j>3?-.02:u+q),z0+l*r,y1-.05,n*10+j)}
  if(n<2)for(const[z0,z1]of[[.02,2.02],[11.98,13.98]])b.box(-.03,-.1,(z0+z1)/2,.07,.2,z1-z0,M.band);
  // seitliche Absturzsicherung
  for(const[z,x]of[[GZ[0],-1.36],[5.36,-1.36],[8.74,-1.08],[GZ[6],-1.08]])b.box((x-.06)/2,.5,z,-.06-x-.1,.98,.014,M.glass);return b}
function solarfeld(b,x,y0,y1,z0,z1){b.box(x,(y0+y1)/2,(z0+z1)/2,.03,y1-y0,z1-z0,M.pvb);for(const z of[z0,z1])b.box(x,(y0+y1)/2,z,.045,y1-y0,.025,M.metal);for(const y of[y0,y1])b.box(x,y,(z0+z1)/2,.045,.025,z1-z0,M.metal)}
/* Rankpflanze im Kübel an Edelstahlseilen */
function kletter(b,x,y,z,h,n){const R=zufall(n*31+5);b.rb(x,y+.17,z,.28,.34,.46,.015,M.greige,1);for(const o of[-.1,0,.1])b.box(x-.02,(y+.3+h)/2,z+o,.006,h-y-.3,.006,M.stone);
  for(let s=0;s<3;s++){let pr=null;const f=R()*6,N=Math.round((h-y-.3)/.09);for(let i=0;i<=N;i++){const yy=y+.32+i*.09,q=[x-.03+.04*Math.sin(i*.6+f),yy,z+(s-1)*.09+.07*Math.sin(i*.42+f)];if(pr)stab(b,pr,q,.012,.012,M.wood);pr=q;const d=Math.max(.35,1-.55*i/N)*(i>N-3?.6:1),br=.16+.05*Math.sin(i*.8+s);for(let j=0;j<6;j++)if(R()<d)blatt(b,q[0]+(R()-.5)*.18,yy+(R()-.5)*.09,q[2]+(R()-.5)*br*2,.042+.022*R(),R);if(R()<.05)bluete(b,q[0]-.07,yy,q[2]+(R()-.5)*.2,.022,[M.white,M.rosa,M.viola][n%3])}}
  for(let i=0;i<26;i++)blatt(b,x+(R()-.5)*.28,y+.36+R()*.08,z+(R()-.5)*.44,.04+.02*R(),R)}

const LUECKE=7.4;
function verbinder(x0,x1,z0,z1,lx,oz){const b=Mesh(),m=M.corten;b.art([0,0,0,5]);const st=(x,z)=>{for(let y=.02;y<LUECKE-.3;y+=.34)b.box(x,y+.1,z,.035,.2,.035,m)},wl=(a,c,z,ax)=>{for(let u=a;u<c;u+=.4){const w=Math.min(.24,c-u);ax?b.box(z,1.24,u+w/2,.035,.02,w,m):b.box(u+w/2,1.24,z,w,.02,.035,m)}};
 for(const x of[x0,x1])for(const z of[z0,z1]){st(x,z);b.ball(x,1.26,z,.07,.07,.07,m,8);b.ball(x,LUECKE-.12,z,.07,.07,.07,m,8)}wl(x0,x1,z0);wl(x0,x1,z1);wl(z0,z1,x0,1);wl(z0,z1,x1,1);return b}
function schrift(w,x,y,z,h){const b=Mesh();b.art([0,0,0,5]);const n=[0,1,0];for(const[p,t]of TEXT[w].t)for(let i=0;i<t.length;i+=3){const P=[0,1,2].map(j=>[x+p[t[i+j]*2]*h,y,z+p[t[i+j]*2+1]*h]);b.tri(...P,n,n,n,M.corten)}return b}
const HAUS={
 VB8(){return verbinder(22.06,28.16,2.585,11.36)},VB9(){return verbinder(28.16,36.18,2.585,11.36)},
 T8E(){return schrift('ERDGESCHOSS',23.0,.02,15.05,1.0)},T8O(){return schrift('OBERGESCHOSS',20.0,.02,12.5,.98)},
 T9E(){return schrift('ERDGESCHOSS',28.2,.02,12.6,1.05)},T9O(){return schrift('OBERGESCHOSS',28.2,.02,12.55,.93)},
 G1(){return gestell(0)},G2(){return gestell(1)},G3(){return gestell(2)},
 // Dach Vorderhaus: Satteldach 34°, First +11,83, Gauben mit Flachdach Attika +11,44, Brandwand +12,13
 DV(){const b=Mesh();b.art([0,0,0,5]);const D=M.blech,U=M.decke,y=dachY;
  const W1=(x0,x1,z0,z1,d)=>platte(b,[[x0,y(x0),z0],[x1,y(x1),z0],[x1,y(x1),z1],[x0,y(x0),z1]],d,D,U,U),W=(x0,x1,z0,z1)=>{if(x0<0){W1(x0,.68,z0,z1,.045);W1(.68,x1,z0,z1,.3)}else if(x1>10.5){W1(x0,9.82,z0,z1,.3);W1(9.82,x1,z0,z1,.045)}else W1(x0,x1,z0,z1,.3)};
  for(const[z0,z1]of[[.3,2.365],[11.645,14.03]]){W(-.03,5.25,z0,z1);W(5.25,10.53,z0,z1)}for(const[x0,x1]of[[-.03,5.25],[5.25,10.53]])platte(b,[[x0,y(x0)+.01,14.03],[x1,y(x1)+.01,14.03],[x1,y(x1)+.01,14.06],[x0,y(x0)+.01,14.06]],.24,D,D,D);W(4.55,5.25,2.41,11.6);W(5.25,5.95,2.41,11.6);
  // Gaubendächer
  const fl=(x0,x1,z0,z1)=>platte(b,[[x0,11.4,z0],[x1,11.4,z0],[x1,11.4,z1],[x0,11.4,z1]],.29,M.stone,M.fass,U);
  fl(0,4.68,2.36,5.6);fl(0,4.68,8.5,11.65);fl(1.6,4.68,5.6,8.5);fl(5.82,10.5,2.36,11.65);fl(10.5,11.85,4.65,9.36);
  const at=(p,q)=>linie(b,p,q,l=>{b.box(0,11.28,.012,l+.06,.35,.05,M.fass);b.box(0,11.455,-.05,l+.08,.03,.18,M.metal)});
  at([0,2.36],[0,5.6]);at([0,8.5],[0,11.65]);at([10.5,4.65],[10.5,2.36]);at([10.5,11.65],[10.5,9.36]);at([11.85,9.36],[11.85,4.65]);at([11.85,4.65],[10.5,4.65]);at([10.5,9.36],[11.85,9.36]);
  for(const[z,s]of[[2.36,-1],[11.65,1]])for(const[a,c]of[[0,4.66],[5.84,10.5]]){const N=8,e=.25;b.quad([a,Math.min(y(a),11.4)-e,z],[a,11.4,z],[c,11.4,z],[c,Math.min(y(c),11.4)-e,z],[0,0,s],M.fass);b.box((a+c)/2,11.455,z-s*.05,c-a,.03,.18,M.metal)}
  // Treppenhaus: Schleppdach 34° ab Traufe +9,63
  const t=x=>9.63+DACHN*(x+1.015);platte(b,[[-1.06,t(-1.06),5.4],[-.02,t(-.02),5.4],[-.02,t(-.02),8.7],[-1.06,t(-1.06),8.7]],.3,D,D,U);platte(b,[[0,t(0),5.64],[1.63,t(1.63),5.64],[1.63,t(1.63),8.46],[0,t(0),8.46]],.3,D,M.fass,U);
  for(const[z,s]of[[5.6,1],[8.5,-1]])b.quad([-.0,t(0)-.05,z],[-.0,11.4,z],[1.63,11.4,z],[1.63,t(1.63)-.05,z],[0,0,s],M.fass);
  // Brandwand zum Nachbarhaus
  for(const[x0,x1]of[[0,5.25],[5.25,10.5]])platte(b,[[x0,y(x0)+.3,0],[x1,y(x1)+.3,0],[x1,y(x1)+.3,.32],[x0,y(x0)+.3,.32]],.75,D,D,D);
  stab(b,[5.25,11.85,.3],[5.25,11.85,14.03],.3,.07,D);
  // Traufkante weiß, Rinnen
  for(const[x,s]of[[0,-1],[10.5,1]])for(const[z0,z1]of[[0,2.36],[11.65,14]]){b.box(x+s*.01,8.12,(z0+z1)/2,.05,.3,z1-z0,M.fass);b.tube('z',x+s*.09,8.2,(z0+z1)/2,.06,z1-z0,M.metal,12)}
  // Dachausstieg / RWA
  b.box(2.6,11.5,7.05,1.2,.22,1.2,M.metal);b.box(2.6,11.63,7.05,1.05,.03,1.05,M.glass);b.box(2.6,11.6,7.05,1.05,.02,1.05,M.screen);
  // Photovoltaik (Lage nach Freiflächenplan, Anzahl nach Berechnung noch offen)
  const mL=1.76,mB=1.13,feld=(x0,z0,nx,nz)=>{for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const a=x0+i*1.32,c=z0+j*(mL+.03),y0=11.5,y1=11.5+.2;modul(b,[[a,y1,c],[a+1.11,y0,c],[a+1.11,y0,c+mL],[a,y1,c+mL]]);}};
  // Angebot 14.12.2026: 32 Module auf dem Flachdach
  const mo=(x,z,w,l)=>modul(b,[[x,11.62,z],[x+w,11.5,z],[x+w,11.5,z+l],[x,11.62,z+l]]);
  for(let i=0;i<4;i++)for(let j=0;j<5;j++)mo(5.98+i*1.15,2.5+j*1.8,1.12,1.76);
  for(let i=0;i<4;i++){mo(.12+i*1.14,2.52,1.12,1.76);mo(.12+i*1.14,9.73,1.12,1.76)}
  for(let i=0;i<2;i++){mo(.5+i*1.8,4.34,1.76,1.12);mo(.5+i*1.8,8.56,1.76,1.12)}
  return b},
 // Pultdach Hofhaus 5°, First +6,25 Süd, Traufe +5,65 Nord
 DH(){const b=Mesh();b.art([0,0,0,5]);const y=pult,x0=22.05,x1=36.19;platte(b,[[x0,y(2.51),2.51],[x1,y(2.51),2.51],[x1,y(11.37),11.37],[x0,y(11.37),11.37]],.36,M.stone,M.fass,M.decke);
  for(const[p,q]of[[[x0,2.46],[x0,11.42]],[[x0,11.42],[x1,11.42]],[[x1,11.42],[x1,2.46]],[[x1,2.46],[x0,2.46]]])stab(b,[p[0],y(p[1])+.02,p[1]],[q[0],y(q[1])+.02,q[1]],.16,.05,M.metal);
  // Belegung nach TGA-Vorplanung 09.12.2026: 41 Module
  for(let i=0;i<7;i++)for(let j=0;j<6;j++){if(i===6&&j===0)continue;const a=22.85+i*1.8,c=3.35+j*1.2,d=.09;modul(b,[[a,y(c)+d,c],[a+1.762,y(c)+d,c],[a+1.762,y(c+1.134)+d,c+1.134],[a,y(c+1.134)+d,c+1.134]])}return b},
 // Flachdächer: begrünt über Küche WE 08, Garage
 DF(){const b=Mesh();b.art([0,0,0,5]);const pl=(x0,x1,z0,z1,m)=>{platte(b,[[x0,2.88,z0],[x1,2.88,z0],[x1,2.88,z1],[x0,2.88,z1]],.1,m,M.fass,M.decke);for(const[x,X,z,Z]of[[x0,x1,z1-.3,z1],[x0,x1,z0,z0+.02],[x0,x0+.3,z0,z1],[x1-.3,x1,z0,z1]]){if(Z-z<.05)continue;b.box((x+X)/2,2.89,(z+Z)/2,X-x,.22,Z-z,M.fass);b.box((x+X)/2,3.01,(z+Z)/2,X-x+.04,.025,Z-z+.04,M.metal)}};
  pl(22.96,33.45,11.36,13.87,M.wiese);pl(29.73,36.18,.13,2.52,M.stone);b.box(32.95,2.89,.28,6.45,.22,.3,M.fass);b.box(32.95,3.01,.28,6.49,.025,.34,M.metal);
  const R=zufall(5);for(let i=0;i<900;i++)blatt(b,23.4+R()*9.7,2.95+R()*.06,11.45+R()*2.05,.03+.03*R(),R);for(let i=0;i<60;i++)bluete(b,23.4+R()*9.7,3.0+R()*.05,11.45+R()*2.05,.02,[M.white,M.viola,M.rosa][i%3]);return b},
 // Erdgeschoss allgemein: Stützen der Durchfahrt, Fahrräder, Garagentor, Sockel
 EA(){const b=Mesh();b.art([0,0,0,5]);for(const x of[1.0,9.5])b.box(x,1.4,.135,.5,2.8,.25,M.fass);b.box(5.25,2.62,.135,10.5,.36,.25,M.fass);
  // Fahrrad-Doppelparker in der Nische
  for(const x of[4.98,5.52,6.06,6.6])rad(b,x,4.45,0);for(const y of[1.25])for(const x of[4.98,5.52,6.06,6.6]){b.at(x,4.45,0,()=>rad(b,0,0,0),y)}for(const x of[4.78,6.84])for(const z of[3.6,5.35])b.box(x,1.1,z,.05,2.2,.05,M.metal);b.box(5.8,1.23,4.45,2.05,.04,1.85,M.metal);
  b.box(29.84,1.15,1.7,.05,2.28,2.25,M.stone);for(let i=0;i<9;i++)b.box(29.81,.18+i*.25,1.7,.02,.015,2.22,M.anth);
  // Briefkästen
  for(let i=0;i<7;i++)b.box(2.55+.0,1.0+i*.0,3.43,.0,.0,.0,M.metal);b.box(1.9,1.35,3.42,1.15,.75,.08,M.metal);for(let i=0;i<4;i++)for(let j=0;j<2;j++)b.box(1.48+i*.28,1.18+j*.34,3.375,.25,.3,.012,M.stone);
  return b},
 HO(){return hof()},UM(){return umgebung()},
 M0(){const b=Mesh();b.art([0,0,0,5]);const G=(...a)=>mensch(b,...a);G(-2.6,.0,10.4,8,'geht',M.pa,M.pd,1.70);G(-2.2,.0,9.75,8,'geht',M.pc,M.pb,1.80);G(-2.5,.0,10.05,8,'geht',M.schirm,M.pb,1.10);G(1.2,.05,1.9,95,'geht',M.pd,M.pb,1.76);G(13.1,.0,8.2,-60,'geht',M.pb,M.pd,1.72);G(41.0,.05,9.9,160,'tasse',M.pa,M.pb,1.70);G(42.9,-.42,6.0,60,'steht',M.haut,M.terra,1.22);G(43.7,-.42,7.0,200,'winkt',M.viola,M.viola,1.16);G(44.6,-.42,5.7,-70,'winkt',M.viola,M.viola,1.02);G(39.75,.05,7.62,-90,'sitzt',M.pc,M.pd,1.78);G(12.9,0,6.9,170,'geht',M.pc,M.pb,1.76);G(12.45,0,7.2,170,'geht',M.schirm,M.pb,1.14);G(34.2,.0,13.35,180,'sitzt',M.oliv,M.pb,1.68);b.at(40.15,5.0,90,()=>F.liege(b));b.at(40.15,3.95,90,()=>F.liege(b));return b},
 M1(){const b=Mesh();b.art([0,0,0,5]);mensch(b,13.6,0,4.7,90,'lehnt',M.pc,M.pd,1.76);sonnenschirm(b,20.9,-.03,6.5);mensch(b,20.2,-.03,5.4,-90,'lehnt',M.pa,M.pb,1.70);mensch(b,20.25,-.03,4.95,-80,'steht',M.terra,M.pb,1.12);mensch(b,-.66,0,10.9,-90,'lehnt',M.pc,M.pb,1.78);mensch(b,-.6,0,11.35,-95,'steht',M.pillow,M.pd,1.1);return b},
 M2(){const b=Mesh();b.art([0,0,0,5]);mensch(b,-.62,0,4.3,-90,'tasse',M.pb,M.pd,1.72);sonnenschirm(b,12.75,0,9.35);mensch(b,13.55,0,8.0,80,'tasse',M.pa,M.pb,1.70);mensch(b,-.7,0,9.5,-90,'lehnt',M.oliv,M.pd,1.68);mensch(b,13.6,0,5.9,95,'steht',M.schirm,M.pb,1.15);return b},
 M3(){const b=Mesh();b.art([0,0,0,5]);mensch(b,13.6,0,8.0,90,'lehnt',M.pd,M.pb,1.78);mensch(b,-.7,0,4.45,-90,'tasse',M.pc,M.pb,1.80);mensch(b,-.75,0,4.0,-70,'lehnt',M.terra,M.pd,1.67);return b}
};
Object.assign(HOEHE,{G1:3.2,G2:6,G3:8.8,M1:3.2,M2:6,M3:8.8});
const fl2=(b,x,X,z,Z,y,m)=>b.quad([x,y,z],[X,y,z],[X,y,Z],[x,y,Z],[0,1,0],m);
function hof(){const b=Mesh();b.art([0,0,0,5]);
  fl2(b,-1.45,22.96,-.02,3.45,.0,M.pflaster);fl2(b,10.5,28.0,3.45,13.9,.0,M.pflaster);fl2(b,22.96,29.73,-.02,6.35,.004,M.pflaster);fl2(b,-1.45,0,3.45,14,.0,M.gehweg);
  // Stellplätze 1 bis 6: Markierung aus hellem Stein
  const st=(x,X,z,Z)=>{fl2(b,x,X,z,Z,.012,M.gehweg);for(const[a,c,d,e]of[[x,x+.06,z,Z],[X-.06,X,z,Z]])fl2(b,a,c,d,e,.018,M.fassh)};
  st(11.98,14.42,8.7,13.75);st(14.46,16.95,8.7,13.75);st(16.95,19.42,8.7,13.75);st(19.62,22.1,8.7,13.75);
  for(const[x,X,z,Z]of[[23.0,28.0,2.8,5.3],[24.62,29.62,.3,2.78]]){fl2(b,x,X,z,Z,.012,M.gehweg);for(const[d,e]of[[z,z+.06],[Z-.06,Z]])fl2(b,x,X,d,e,.018,M.fassh)}
  auto(b,15.7,11.2,180,M.lack);auto(b,20.86,11.15,0,M.greige);auto(b,25.5,4.05,90,M.pillow);
  // Mülltonnen an der Grenze zum Nachbarhaus, Holzverkleidung
  for(let i=0;i<6;i++)b.rb(14.75+i*.66,.55,.4,.56,1.05,.55,.05,[M.anth,M.anth,M.oliv,M.oliv,M.terra,M.anth][i],1);for(let i=0;i<6;i++)b.rb(14.75+i*.66,1.1,.42,.6,.07,.58,.03,M.metal,1);
  for(const z of[4.1,5.9])rad(b,10.82,z,0);rad(b,22.55,7.5,0);for(const z of[1.85,2.35,2.85])rad(b,37.2,z,90);
  // Grün am Hofhaus
  fl2(b,22.25,22.96,8.7,13.88,.02,M.wiese);const R=zufall(77);for(let i=0;i<500;i++)blatt(b,22.3+R()*.6,.05+R()*.35,8.8+R()*3.0,.05+.03*R(),R);for(let i=0;i<40;i++)bluete(b,22.3+R()*.6,.25+R()*.2,8.8+R()*3.0,.026,[M.white,M.viola,M.rosa][i%3]);
  // Garten mit Pool
  fl2(b,36.18,52.3,.05,13.72,-.004,M.wiese);b.quad([33.45,-.002,11.36],[36.2,-.002,11.36],[36.2,-.002,13.85],[33.45,-.002,13.85],[0,1,0],M.wiese);
  for(let i=0;i<420;i++)blatt(b,35.75+R()*.4,.1+R()*1.1,11.5+R()*2.25,.07+.04*R(),R);
  // Hecke entlang der Grenzen
  const hk=(x0,x1,z0,z1,h)=>{b.box((x0+x1)/2,h*.45,(z0+z1)/2,(x1-x0)*.8,h*.9,(z1-z0)*.8,M.leaf);const A=((x1-x0)+(z1-z0))*170;for(let i=0;i<A;i++){const s=R();let x=x0+R()*(x1-x0),z=z0+R()*(z1-z0),y=R()*h;if(s<.35)y=h*(.92+.1*R());else if(x1-x0>z1-z0)z=R()<.5?z0:z1;else x=R()<.5?x0:x1;blatt(b,x,y,z,.07+.04*R(),R)}};
  hk(40,51.7,.12,.6,1.5);hk(51.5,52.1,.6,13.4,1.6);
  baum(b,50.0,2.6,6.4,1.5);baum(b,50.4,6.0,5.6,1.4);baum(b,47.6,11.7,3.4,1.0);
  // Holzdeck, Pool
  const P=[41.45,46.2,4.76,8.1];for(const[x,X,z,Z]of[[P[0]-.22,P[1]+.22,P[2]-.22,P[2]],[P[0]-.22,P[1]+.22,P[3],P[3]+.22],[P[0]-.22,P[0],P[2],P[3]],[P[1],P[1]+.22,P[2],P[3]]])b.box((x+X)/2,.03,(z+Z)/2,X-x,.07,Z-z,M.travertin);fl2(b,P[0],P[1],P[2],P[3],.045,M.wasser);
  for(const[x,z]of[[-.45,13.4],[11.0,13.75]])b.at(x,z,0,()=>F.kuebel(b,1.2));return b}
/* Umgebung: Lage aus dem Freiflächenplan (Kataster), Höhen aus Anlage 1 (LoD2 Geoportal Hessen, Vermessung). Ohne nachgewiesene Höhe: vereinfachte Annahme */
const UMBAU=[];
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
function umgebung(){UMBAU.length=0;const b=Mesh();b.art([0,0,0,5]);const N=M.nachbar,DA=M.dachl;
  const X0=-44,X1=84,Z0=-52,Z1=64,gr=(x,X,z,Z,y,m)=>fl2(b,x,X,z,Z,y,m);gr(X0,X1,Z0,-.02,-.05,M.luft);gr(X0,X1,14.0,Z1,-.05,M.luft);gr(X0,-1.45,-.02,14,-.05,M.luft);gr(53.4,X1,-.02,14,-.05,M.luft);gr(-1.45,53.4,-.02,14,-.06,M.gehweg);
  const NAH=new Set(),haus=(x,X,z,Z,t,f,ax='z',m1=N,fen=1)=>{UMBAU.push([x,X,z,Z,Math.max(t,f)]);b.set(UMBAU.length-1,0);nachbarhaus(b,x,X,z,Z,t,f,ax,{w:m1===N||m1===M.creme?M.putzn:m1,fen,tuer:x>-3&&x<2?'W':0,lad:m1===M.ocker?'r':0})};
  haus(-.35,9.63,-12.6,-.12,8.28,11.83,'z',M.ocker);b.set(0,0);b.box(4.6,9.9,-6.4,7.2,2.3,11.2,M.stone);b.box(4.6,11.1,-6.4,7.4,.1,11.4,DA);for(const z of[-10.2,-6.4,-2.6]){b.box(.985,9.9,z,.05,1.3,1.7,M.white);b.box(.97,9.9,z,.06,1.14,1.5,M.glasn)}; // Nachbarhaus links
  haus(-.1,10.1,17.7,26.5,8.04,11.87,'z',M.creme);haus(12.9,18.8,21.3,26.4,3.4,3.4);haus(18.5,29.6,13.95,21.2,6.52,7.4,'x');haus(18.9,36.1,21.2,26.3,5.2,7.6,'x'); // Nachbarhaus rechts
  haus(40.4,50.4,13.95,26.1,5.89,10.16);haus(34.4,43.4,26.3,38.7,5.2,8.8);haus(33.6,46.1,-3.7,-.14,2.9,2.9);
  haus(-1.0,10.5,-34.0,-12.75,7.4,11.2);haus(20,25.3,-22.7,-12.6,3.4,3.4);haus(25.5,30.0,-34,-12.5,4.6,4.6);haus(30,33.5,-34,-20,4.6,4.6);haus(10.6,20,-17,-12.6,2.9,2.9);haus(51.8,63.1,13.8,26,5.4,9.0);haus(51.8,63.6,26.4,38.4,5.2,8.8);haus(64.9,70.6,7.6,13.5,2.8,2.8);haus(50.8,56.5,-12,-7.8,2.8,2.8);haus(26.2,49.6,38.7,44.3,3.4,3.4);
  // weitere Bestandsbauten nach Luftbild, Höhen vereinfacht
  haus(-.1,9.5,28.6,37.4,6.2,9.6,'z',M.creme);haus(12.6,30,31.5,37.5,4.4,7.0,'x');haus(.5,13.7,37.6,49.2,6.4,10,'z');haus(43.6,51,26.2,37,3.8,3.8);haus(47.5,70,37.8,48.2,6,9.6,'x');
  haus(-23.6,-11.6,4.8,14.7,4.2,4.2,'z',M.creme);haus(-21.6,-10.8,18.2,36.4,6.4,9.8);haus(-34,-21.8,27,37,3.4,3.4);haus(-21,-9.6,42.4,52,6,9.4,'x',M.creme);haus(-36,-22.6,-30.6,-24.4,3.0,4.4,'x');haus(-27.6,-15.2,-50,-33.8,6.6,6.6);haus(45,59.5,-33,-18,6,9.8);haus(66.5,76,-33,-22.5,6,6);
  b.set(255,0);b.box(30.7,.9,13.98,-.01,1.8,.1,N);b.box(43.5,.8,-.08,15,1.6,.08,N);
  for(const[x,z,h,r]of[[-19,-19.2,5,2.0],[-23,-9.5,4.4,1.8],[-21,3.2,4,1.6],[-24.5,.5,4.2,1.7],[-36,-7,4.6,2],[-36,2.4,4.4,1.9],[-35,25.5,6,2.8],[-27,23.5,4.6,1.9],[45,-9,6.5,2.3],[41,-4.6,6,2.3],[48.5,-6.5,5.5,2.2],[66,1,6,2.8],[59,-10,4.5,1.7],[34.5,-9.6,4,1.4],[25.5,-4.5,3.6,1.4],[41.3,-17,3.4,1.6],[17,-22,4,1.6]])baum(b,x,z,h,r);
  b.set(255,0);
  // Fahrbahn und Gehwege über dem Luftbild, Lage nach Luftbild
  gr(-10.1,-3.1,Z0,Z1,-.04,M.asphalt);gr(-3.1,-1.45,Z0,Z1,-.02,M.gehweg);gr(-3.2,-3.05,Z0,Z1,-.01,M.stone);for(let z=Z0+2;z<Z1-3;z+=6)gr(-6.65,-6.53,z,z+3,-.03,M.fassh);
  // geparkte Fahrzeuge und Grün, Anordnung frei gewählt
  for(const[x,z,d,m]of[[-3.4,-15.5,0,M.silber],[-3.4,-22,0,M.anth],[-3.4,20.5,0,M.lack],[-3.4,31,180,M.pillow],[-8.4,-8,180,M.anth],[31,-15,0,M.greige]])auto(b,x,z,d,m);
  for(const[x,z,r,h]of[[-19.5,-15,1.1,1.0],[-21,-6,1.2,1.1],[-22.5,.5,1.2,1.1],[13,-9.5,.9,1],[17,-7.4,.8,.9],[21,-9,1,1.1],[37,-8,1,1.2],[44,-14,1.1,1.2],[56,2,1.2,1.3],[58,6,1,1.1],[55.5,10.5,1.1,1.2]])strauch(b,x,z,r,h);
  return b}
/* Lage der Bauteile: [Geschoss, 1 = Hofhaus] */
const TEILE={UM:[0,0],HO:[0,0],EA:[0,0],TH0:[0,0],HT:[0,1],WE01:[0,0],WE08:[0,1],WE09:[0,1],M0:[0,0],WE02:[1,0],WE03:[1,0],TH1:[1,0],G1:[1,0],M1:[1,0],WE08O:[1,1],WE09O:[1,1],DF:[1,1],WE04:[2,0],WE05:[2,0],TH2:[2,0],G2:[2,0],M2:[2,0],DH:[2,1],WE06:[3,0],WE07:[3,0],TH3:[3,0],G3:[3,0],M3:[3,0],DV:[4,0]};
const EIGNER={WE08O:'WE08',WE09O:'WE09',DF:'WE08',DH:'WE09'};

function baum(b,x,z,h,r){b.at(x,z,0,()=>{b.cyl(0,0,0,.09+.012*h,h*.5,M.wood,10,.05);const R=zufall(Math.round(x*31+z*17+99));for(let i=0;i<6;i++){const a=i*1.05,q=[Math.cos(a)*r*.5,h*(.6+.05*(i%3)),Math.sin(a)*r*.5];stab(b,[0,h*.4,0],q,.05,.05,M.wood)}
 const K=[];for(let i=0;i<11;i++){const a=R()*6.28,e=R();K.push([Math.cos(a)*r*.62*e,h*(.52+.36*R()),Math.sin(a)*r*.62*e,r*(.42+.22*R())])}
 for(let i=0;i<2600;i++){const k=K[i%11],a=R()*6.283,u=R()*2-1,s=Math.sqrt(1-u*u),q=k[3]*(.8+.25*R()),n=[s*Math.cos(a),u,s*Math.sin(a)],X=k[0]+n[0]*q,Y=k[1]+n[1]*q*.85,Z=k[2]+n[2]*q,l=.075+.06*R(),p=R()*6.28,U=[Math.cos(p)*l,(R()-.5)*l,Math.sin(p)*l],W=[-Math.sin(p)*l,l*.6,Math.cos(p)*l],P=(f,g)=>[X+U[0]*f+W[0]*g,Y+U[1]*f+W[1]*g,Z+U[2]*f+W[2]*g],m=Math.hypot(n[0],n[1]+.5,n[2]);b.quad(P(-1,-.5),P(0,-1),P(1,.4),P(-.2,1),[n[0]/m,(n[1]+.5)/m,n[2]/m],M.leaf)}})}
