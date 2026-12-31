var{sqrt:iU,abs:sU,min:Bs,max:Qn,floor:Nn,round:ps,hypot:rU,PI:$_}=Math;function Kn(i,e,t){let s=new Float64Array(e*t),r=Qn(e,t),a=new Float64Array(r),o=new Int32Array(r),c=new Float64Array(r+1);for(let u=0;u<s.length;u++)s[u]=i[u]?0:1e12;let l=(u,p,m)=>{for(let x=0;x<u;x++)a[x]=s[p+x*m];let U=0;o[0]=0,c[0]=-1e12,c[1]=1e12;for(let x=1;x<u;x++){let d;do{let f=o[U];d=(a[x]+x*x-a[f]-f*f)/(2*x-2*f)}while(d<=c[U]&&--U>-1);U++,o[U]=x,c[U]=d,c[U+1]=1e12}U=0;for(let x=0;x<u;x++){for(;c[U+1]<x;)U++;s[p+x*m]=(x-o[U])**2+a[o[U]]}};for(let u=0;u<e;u++)l(t,u,e);for(let u=0;u<t;u++)l(e,u*e,1);let h=new Float32Array(e*t);for(let u=0;u<h.length;u++)h[u]=iU(s[u]);return h}function Qc(i,e,t){let n=Uint8Array.from(i),s=[];for(let r=0;r<t;r++)for(let a=0;a<e;a++){let o=r*e+a;n[o]&&(!a||!r||a===e-1||r===t-1?n[o]=0:s.push(o))}for(let r=!0;r;){r=!1;for(let a of[0,1]){let o=[];for(let c of s){let l=n[c-e],h=n[c-e+1],u=n[c+1],p=n[c+e+1],m=n[c+e],U=n[c+e-1],x=n[c-1],d=n[c-e-1],f=l+h+u+p+m+U+x+d;f<2||f>6||(!l&&h)+(!h&&u)+(!u&&p)+(!p&&m)+(!m&&U)+(!U&&x)+(!x&&d)+(!d&&l)!==1||(a?l*u*x||l*m*x:l*u*m||u*m*x)||o.push(c)}if(o.length){r=!0;for(let c of o)n[c]=0;s=s.filter(c=>n[c])}}}return n}var wa=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[-1,-1],[1,-1]];function aU(i,e){let t=new Set(i),n=[],s=i.filter(r=>wa.reduce((a,[o,c])=>a+t.has(r+o+c*e),0)===1);for(let r of[...s,...i]){if(!t.has(r))continue;let a=[r];for(;a.length;){let o=a.pop();if(t.delete(o)){n.push(o);for(let c=7;c>=0;c--){let l=o+wa[c][0]+wa[c][1]*e;t.has(l)&&a.push(l)}}}}return n}function oU(i,e,t,n){let s=new Float32Array(i.length);return i.forEach((r,a)=>{let o=r%t,c=Nn(r/t),l=0,h=0,u=0;for(let p=-n;p<=n;p++)for(let m=-n;m<=n;m++)m*m+p*p<=n*n&&e[(c+p)*t+o+m]&&(l+=m*m,h+=p*p,u+=m*p);s[a]=.5*Math.atan2(2*u,l-h)}),s}function eh(i,e,t,n,{ready:s=!1}={}){let r=s?i:Qc(i,e,t),a=[];for(let y=0;y<r.length;y++)r[y]&&a.push(y);let o=Qn(3,ps(n*.03)),c=o+1,l=a.filter(y=>{let g=y%e,M=Nn(y/e);return g>=c&&M>=c&&g<e-c&&M<t-c}),h=oU(l,r,e,o),u=new Int32Array(e*t).fill(-1);l.forEach((y,g)=>{u[y]=g});let p=new Int32Array(e*t),m=(y,g,M)=>{let F=++m.n,N=[y];p[y]=F;for(let D=0;D<M&&N.length;D++){let $=[];for(let S of N)for(let[E,R]of wa){let C=S+E+R*e;if(C===g)return!0;r[C]&&p[C]!==F&&(p[C]=F,$.push(C))}N=$}return!1};m.n=0;let U=new Float32Array(l.length).fill(.42),x=ps(n*.42);l.forEach((y,g)=>{let M=y%e,F=Nn(y/e),N=-Math.sin(h[g]),D=Math.cos(h[g]);for(let $ of[1,-1])for(let S=5;S<x;S++){let E=ps(M+N*$*S),R=ps(F+D*$*S);if(E<1||R<1||E>e-2||R>t-2)break;let C=-1;for(let[w,I]of[[0,0],[1,0],[0,1]])C=Qn(C,u[(R+I)*e+E+w]);if(C>=0){let w=sU(Math.cos(h[C]-h[g]));w>.86&&!m(y,l[C],S*(w>.985?3.4:7))&&(U[g]=Bs(U[g],S/n));break}}});let d=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]].map(([y,g])=>y+g*e),f=new Uint8Array(e*t);for(let y of l){let g=0;for(let M=0;M<8;M++)g+=!r[y+d[M]]&&r[y+d[M+1&7]];if(g>2){f[y]=1;for(let M of d)f[y+M]=1}}let _=new Int16Array(l.length).fill(-1),b=[],v=[];l.forEach((y,g)=>{if(f[y]||_[g]>=0)return;let M=[g],F=[];for(_[g]=999;M.length;){let D=M.pop();F.push(D);for(let $ of d){let S=u[l[D]+$];S>=0&&_[S]<0&&!f[l[S]]&&(_[S]=999,M.push(S))}}if(F.length<n*.05){for(let D of F)_[D]=-2;return}let N=F.map(D=>U[D]).sort((D,$)=>D-$);for(let D of F)_[D]=b.length,v.push(D);b.push({gap:N[N.length>>2],n:F.length})});for(let y=0;y<v.length;y++)for(let g of d){let M=u[l[v[y]]+g];M>=0&&_[M]<0&&(_[M]=_[v[y]],b[_[M]].n++,v.push(M))}_.some(y=>y<0)&&(b.push({gap:.42,n:0}),l.forEach((y,g)=>{_[g]<0&&(_[g]=b.length-1,b.at(-1).n++)}));let T=0;for(let y of l)T+=r[y+1]+r[y+e]+(r[y+e+1]&&!r[y+1]&&!r[y+e]?1.414:0)+(r[y+e-1]&&!r[y-1]&&!r[y+e]?1.414:0);return{w:e,h:t,px:n,on:r,ink:l,dir:h,at:u,len:T/n,lane:_,lanes:b.map(y=>({gap:y.gap,len:y.n/l.length*T/n}))}}function Rr(i,e,t){let n=aU(i,e),s=Qn(1,ps(n.length*1.13/t)),r=new Float32Array(s),a=new Float32Array(s),o=Qn(4,t),c=Math.ceil(e/o)+1,l=Math.ceil((n.reduce((p,m)=>Qn(p,m),0)/e+1)/o)+1,h=new Int32Array(c*l),u=new Int32Array(s);for(let p=0;p<s;p++){let m=n[Bs(n.length-1,Nn((p+.5)/s*n.length))];r[p]=m%e,a[p]=Nn(m/e)}for(let p=0;p<30;p++){h.fill(-1);for(let v=0;v<s;v++){let T=Nn(a[v]/o)*c+Nn(r[v]/o);u[v]=h[T],h[T]=v}let m=new Float64Array(s),U=new Float64Array(s),x=new Uint32Array(s),d=new Int32Array(n.length);n.forEach((v,T)=>{let y=v%e,g=Nn(v/e),M=Nn(y/o),F=Nn(g/o),N=-1,D=1e12;for(let $=1;$<5&&N<0;$++)for(let S=Qn(0,F-$);S<=Bs(l-1,F+$);S++)for(let E=Qn(0,M-$);E<=Bs(c-1,M+$);E++)for(let R=h[S*c+E];R>=0;R=u[R]){let C=(r[R]-y)**2+(a[R]-g)**2;C<D&&(D=C,N=R)}d[T]=N,N>=0&&(m[N]+=y,U[N]+=g,x[N]++)});let f=new Float64Array(s).fill(1e12),_=new Float32Array(s),b=new Float32Array(s);n.forEach((v,T)=>{let y=d[T];if(y<0)return;let g=v%e,M=Nn(v/e),F=(m[y]/x[y]-g)**2+(U[y]/x[y]-M)**2;F<f[y]&&(f[y]=F,_[y]=g,b[y]=M)});for(let v=0;v<s;v++)x[v]&&(r[v]=_[v],a[v]=b[v])}return Array.from({length:s},(p,m)=>[r[m],a[m]])}function th(i,e,{pitch:t,step:n}){let{w:s,h:r,px:a,on:o,ink:c,at:l,dir:h,lane:u}=i,p=[...new Set(e)],m=Qn(...e),U=m>1?Kn(o,s,r):null,x=[],d=M=>e[u[M]],f=null;if(m>1&&p.length>1){f=new Int32Array(s*r).fill(-1);let M=c.slice();c.forEach((F,N)=>{f[F]=N});for(let F=Math.ceil((m-1)/2*t*a*1.45)+2;F>0&&M.length;F--){let N=[];for(let D of M){let $=D%s,S=Nn(D/s);if(!($<1||S<1||$>s-2||S>r-2))for(let E of[1,-1,s,-s])f[D+E]<0&&(f[D+E]=f[D],N.push(D+E))}M=N}}for(let M of p)for(let F=(M-1)/2;F>-.01;F--){let N=F*t*a,D=N<.5?f?c.filter(($,S)=>d(S)===M):c:[];if(N>=.5)for(let $=1;$<r-1;$++)for(let S=1;S<s-1;S++){let E=$*s+S;U[E]>=N&&(U[E-1]<N||U[E+1]<N||U[E-s]<N||U[E+s]<N)&&(!f||f[E]>=0&&d(f[E])===M)&&D.push(E)}if(D.length)for(let $ of Rr(D,s,n*a))x.push([...$,F])}let _=[],b=t*a*.8,v=b,T=new Map,y=(M,F)=>Nn(M/v)*4096+Nn(F/v);for(let M of x.sort((F,N)=>N[2]-F[2])){let F=!1;for(let N=-1;N<2&&!F;N++)for(let D=-1;D<2&&!F;D++)for(let $ of T.get(y(M[0]+N*v,M[1]+D*v))||[])if(rU(M[0]-$[0],M[1]-$[1])<b){F=!0;break}if(!F){_.push(M);let N=y(M[0],M[1]);T.has(N)?T.get(N).push(M):T.set(N,[M])}}let g=Qn(6,((m-1)/2+.7)*t*a);return _.map(([M,F])=>{let N=-1,D=1e12,$=Math.ceil(g),S=ps(M),E=ps(F);for(let R=Qn(0,E-$);R<=Bs(r-1,E+$);R++)for(let C=Qn(0,S-$);C<=Bs(s-1,S+$);C++){let w=l[R*s+C];if(w>=0){let I=(C-M)**2+(R-F)**2;I<D&&(D=I,N=w)}}return[M/a,F/a,N<0?0:h[N]]})}var{max:nh,min:ih,floor:Kc,round:sh,hypot:cU,PI:rh}=Math,lU="❤♥♡❥",fU="★☆",hU=/(?:❤\ufe0f?\u200d(?:🔥|🩹)|[❣💓💕💖💗💘💙💚💛💜💝💞💟🧡🤍🤎🖤🩷🩵🩶]|[❤♥](?=\ufe0f))\ufe0f?/gu,uU=/[⭐🌟]\ufe0f?/gu,dU=i=>i.replace(/([A-Za-z\u00c0-\u024f\d])[\u2018\u2019\u02bc]/g,"$1'"),W_=i=>dU(i.replace(hU,"❤").replace(uU,"★")),ah=i=>i?lU.includes(i)?1:fU.includes(i)?2:0:0,Us={red:[1,.7,.16,.86],lantern:[1,.66,.14,.9],pasture:[1,.42,.06,.9],brand:[1,.74,.22,.86]},Ta={...Us,lantern:[.93,.07,.1,.94],pasture:[.92,.07,.1,.94]};function oh(i,e){if(i.beginPath(),e===1)i.moveTo(.5,.05),i.bezierCurveTo(.24,-.16,.03,-.32,.03,-.555),i.bezierCurveTo(.03,-.72,.145,-.83,.275,-.83),i.bezierCurveTo(.375,-.83,.455,-.775,.5,-.63),i.bezierCurveTo(.545,-.775,.625,-.83,.725,-.83),i.bezierCurveTo(.855,-.83,.97,-.72,.97,-.555),i.bezierCurveTo(.97,-.32,.76,-.16,.5,.05);else for(let t=0;t<10;t++){let n=-rh/2+t*rh/5,s=t&1?.232:.505;i[t?"lineTo":"moveTo"](.5+Math.cos(n)*s,-.375+Math.sin(n)*s)}i.closePath(),i.fill()}function ch(i,e,t,n){let s=0;for(let o of i)s+=o;let r=Kn(i.map(o=>1-o),e,t),a=0;for(let o=1;o<r.length;o++)r[o]>r[a]&&(a=o);return{D:r,w:e,h:t,px:n,area:s/(n*n),deep:r[a],heart:a}}function lh({D:i,w:e,h:t,px:n,deep:s,heart:r},a,{pitch:o,step:c,edge:l=.44}){let h=[],u=o*a*.84,p=new Map,m=(x,d)=>Kc(x/u)*4096+Kc(d/u),U=(x,d)=>{for(let y=-1;y<2;y++)for(let g=-1;g<2;g++)for(let M of p.get(m(x+y*u,d+g*u))||[])if(cU(M[0]-x,M[1]-d)<u)return;let f=ih(e-3,nh(2,sh(x))),_=ih(t-3,nh(2,sh(d))),b=_*e+f,v=[x,d,Math.atan2(i[b+2]-i[b-2],i[b-2*e]-i[b+2*e])];h.push(v);let T=m(x,d);p.has(T)?p.get(T).push(v):p.set(T,[v])};for(let x=l*a;x<=s;x+=o*a){let d=[];for(let f=1;f<t-1;f++)for(let _=1;_<e-1;_++){let b=f*e+_;i[b]>=x&&(i[b-1]<x||i[b+1]<x||i[b-e]<x||i[b+e]<x)&&d.push(b)}if(d.length)for(let[f,_]of Rr(d,e,c*a))U(f,_)}return U(r%e,Kc(r/e)),h.map(([x,d,f])=>[x/n,d/n,f])}var{sin:Jc,cos:Zc,PI:$t,hypot:Cr,max:xs,min:gi,round:ph,floor:fh,abs:ms}=Math,Lr=$t*2,kn=(i,e,t,n,s,r,a=36)=>Array.from({length:a+1},(o,c)=>{let l=s+(r-s)*c/a;return[i+Zc(l)*t,e+Jc(l)*n]}),Uh=(i,e,t,n,s,r,a=48)=>Array.from({length:a+1},(o,c)=>{let l=c/a,h=s+r*Lr*l,u=t+(n-t)*l;return[i+Zc(h)*u,e+Jc(h)*u]}),pU=i=>i.map(e=>e.map(([t,n])=>[-t,n])),Aa=(i,e,t=0,n=1)=>i.map(s=>s.map(([r,a])=>[r*n+e,a*n+t])),gs=i=>[...i,...pU(i)],hh=(i,e=24)=>{let t=[];for(let n=0;n+3<i.length;n+=3)for(let s=n?1:0;s<=e;s++){let r=s/e,a=1-r,[o,c,l,h]=i.slice(n,n+4);t.push([0,1].map(u=>a*a*a*o[u]+3*a*a*r*c[u]+3*a*r*r*l[u]+r*r*r*h[u]))}return t},uh=(i,e,t=1)=>{let n=xs(3,ph(1.04/(5.8*e))),s=.52/n,r=[];for(let a=0;a<n;a++)for(let o of[s-e*.1,s-e*1.6])o>e*.6&&r.push(kn((2*a+1-n)*s,0,o,o,$t,Lr,24));return r.map(a=>a.map(([o,c])=>[o,i+c*t]))},Xc=(i,e,t)=>Aa([kn(-.56,-.25,.27,.27,$t*.92,$t*1.72,14),kn(0,-.44,.43,.43,$t*1.13,$t*1.87,20),kn(.58,-.25,.3,.28,$t*1.3,$t*2.08,14),Uh(.02,-.42,.22,.05,$t*.5,1.1,30),[[-1.3,0],[1.05,0]],[[-.55,.24],[1.45,.24]]],i,e,t),dh=(i,e,t,n)=>Aa([Uh(0,-.3,.08,.3,n>0?$t-.3:.3,n*1.25),[[n*.15,0],[n*1.7,0]]],i,e,t),UU=(i,e,t,n,s,r,a)=>{let c=(l,h)=>{let u=s+r*Lr*l,p=t+(n-t)*l**.86-h;return[i+Zc(u)*p,e+Jc(u)*p]};return[Array.from({length:81},(l,h)=>c(h/80,0)),Array.from({length:Math.round(80*.62)+1},(l,h)=>c(h/80,a*(1-(h/80/.62)**3*.35)))]},mU=(i,e,t,n)=>{let s=xs(.15,n*.92/t);return Aa([...gs([...UU(.66,-.26,.52,.13,$t*1.1,1.3,s),hh([[.38,.12],[.5,.08],[.68,.14],[.84,.32],[.68,.4],[.5,.38],[.37,.28]]),kn(.165,.15,.085,.1,$t*.95,$t*2.05,12),kn(.19,-.13,.105,.1,$t*1,$t*2.1,12)]),hh([[-.3,-.08],[-.44,.1],[-.4,.44],[-.21,.6],[-.1,.68],[.1,.68],[.21,.6],[.4,.44],[.44,.1],[.3,-.08]]),kn(0,-.19,.12,.12,$t*.98,$t*2.02,12),kn(0,.36,.105,.085,$t*.1,$t*.9,12)],i,e,t)},gU=(i,e,t,n)=>Aa([kn(0,0,.5,.42,0,Lr,40).slice(0,-1),...t>n*6.2?gs([kn(0,0,.2,.42,-$t*.42,$t*.42,24)]):[],[[-.24,-.6],[.24,-.6]],[[0,-.76],[0,-1.6]],[[-.22,.6],[.22,.6]],[[-.16,.76],[-.16,1.12]],[[0,.76],[0,1.28]],[[.16,.76],[.16,1.12]]],i,e,t),Nr={lantern:{fits:i=>i<=4,box:(i,e)=>i>1.5?{y:-.07,w:.76,h:e===1?.62:.46}:i>.9?{y:.03,w:.68,h:.5}:{y:.015,w:.58,h:.31},draw:(i,e,t)=>{let n=e>1.5,s=Nr.lantern.box(e).y,r=n?.455:e>.9?.45:.4,a=n?.47:e>.9?.385:.232,o=r*.42,c=s-a,l=s+a,h=[];for(let x of[0,t])h.push(kn(0,s,r-x,a-x,0,Lr,90).slice(0,-1));for(let[x,d]of[[c,-1],[l,1]])for(let f of[1.1,2.1])h.push([[-o*(f>2?.82:1),x+d*t*f],[o*(f>2?.82:1),x+d*t*f]]);let u=x=>{let d=kn(0,s,r*x,a-t,-$t/2,$t/2,60),f=xs(ms(i.y0-s),ms(i.y1-s))+t*1.1;return[d.filter(_=>_[1]<s-f),d.filter(_=>_[1]>s+f)].filter(_=>_.length>3)};for(let x of[.38,.72])h.push(...gs(u(x)));let p=e/2,m=l+t*3.2,U=n?.3:gi(.12,p-m-.02);if(U>.03)for(let x=-3;x<=3;x++)h.push([[x*t*1.25,m],[x*t*1.25*1.12,m+U*(1-ms(x)*.07)]]);return h.push([[0,c-t*3.2],[0,-p-.05]]),h},glow:(i,e,t,n,s)=>{let r=e>1.5,a=Nr.lantern.box(e).y,o=r?.455:e>.9?.45:.4,c=r?.47:e>.9?.385:.232,l=t*1.55,h=[],u=n;for(let p=1;p<40;p++){let m=o+l*(p+.25),U=c+l*(p+.25),x=kn(0,a,m,U,-$t/2,$t*1.5,220),d=[],f=[];for(let b of x)ms(b[0])<.53&&ms(b[1])<e/2+.02&&!(ms(b[0])<o*.42+t*1.7&&ms(b[1]-a)>c*.8)?f.push(b):(f.length>6&&d.push(f),f=[]);if(f.length>6&&d.push(f),!d.length)break;let _=d.reduce((b,v)=>b+v.length*Cr(v[1][0]-v[0][0],v[1][1]-v[0][1]),0)/s;if(_>u)break;u-=_,h.push(...d)}return h}},cloud:{fits:()=>!0,box:i=>i>1.5?{y:.045,w:.84,h:1.14}:i>.9?{y:.05,w:.9,h:.64}:{y:.03,w:.9,h:.34},draw:(i,e,t)=>{let n=e>1.5,s=n?.2:e>.9?.13:.085,r=i.y0-(n?.085:.05),a=xs(i.y1+(n?.1:.05),e/2-(n?.31:e>.9?.17:.115)),o=[...Xc(0,r,s),...uh(a+t*2.95,t),[[-.54,a+t*3.9],[.54,a+t*3.9]]],c=s*1.45+.02;return .5-c>.1&&o.push(...gs(dh(.5-(.5-c)*.75,r,gi(s*.8,(.5-c)*.55),1))),o}},seal:{fits:()=>!0,box:()=>({y:0,w:.8,h:.5}),draw:(i,e,t)=>{let n=e>1.5,s=e<.9,r=[],a=b=>r.push([[-.54,b],[.54,b]]);t=xs(t,n?.027:s?.0135:.02);let o=e/2-t*.9,c=gi(o+i.y0,o-i.y1-(i.titled?s?.09:.12:0)),l=c>t*6.6,h=o-t*(l?5.1:1.15);for(let b of[-1,1])a(b*o),a(b*h),l&&r.push(...uh(b*(o-t),t,b));let u=-h,p=i.y0-u,m=h-i.y1,U=.5-xs(i.x1,-i.x0),x=s?gi(.23,(U-t*3)*.78):gi(.27,p*.37),d=s?.5-U*.5-.01:.27,f=gi(.18,p*.42),_=gi(.21,m*.36);if(x>(s?t*5:.2)){let b=s?-x*.3:u+x*1.35,v=gU(d,b,x,t).map(T=>T.filter(y=>y[1]>u)).filter(T=>T.length>1);r.push(...gs([...v,[[d,u+t*.9],[d,b-x*.8]]]))}else!s&&f>t*2.4&&r.push(...gs(Xc(.34,i.y0-p*.36,f*.72)));return!s&&!i.titled&&_>t*2.4&&r.push(...Xc(0,i.y1+m*.5+_*.36,_)),r}},ram:{fits:()=>!0,box:i=>i>1.5?{y:.13,w:.84,h:1}:i>.9?{y:.105,w:.8,h:.62}:{y:.065,w:.8,h:.25},draw:(i,e,t)=>{let n=e>1.5,s=i.y0+e/2,r=gi(n?.3:e>.9?.2:.14,(s-t*2)/1.56),a=i.y0-t*1.2-r*.72,o=[...mU(0,a,r,t)],c=i.y0-(n?.075:.045),l=n?.12:e>.9?.09:.065;return o.push(...gs(dh(r*.95+l*.3,c,l,1))),o}}};function Ia(i,e,t=.86){let n=[],s=new Map,r=(o,c)=>fh(o)*4096+fh(c),a=(o,c)=>{for(let l=-1;l<2;l++)for(let h=-1;h<2;h++)for(let u of s.get(r(o+l,c+h))||[])if(Cr(u[0]-o,u[1]-c)<t)return!1;return!0};for(let o of i){if(o.length<2)continue;let c=0;for(let x=1;x<o.length;x++)c+=Cr(o[x][0]-o[x-1][0],o[x][1]-o[x-1][1]);let l=Cr(o[0][0]-o.at(-1)[0],o[0][1]-o.at(-1)[1]),h=l<e*2&&c>e*6,u=xs(2,ph((h?c+l:c)/e)+(h?0:1)),p=h?(c+l)/u:c/(u-1),m=1,U=0;for(let x=0;x<u;x++){let d=gi(x*p,c),f;for(;(f=Cr(o[m][0]-o[m-1][0],o[m][1]-o[m-1][1]))+U<d-1e-6&&m<o.length-1;)U+=f,m++;let _=f?gi(1,(d-U)/f):0,b=o[m-1][0]+(o[m][0]-o[m-1][0])*_,v=o[m-1][1]+(o[m][1]-o[m-1][1])*_;if(!a(b,v))continue;let T=[b,v,Math.atan2(o[m][1]-o[m-1][1],o[m][0]-o[m-1][0])],y=r(b,v);n.push(T),s.has(y)?s.get(y).push(T):s.set(y,[T])}}return n}var{min:vs,max:sn,abs:q_,floor:ys,round:el,sqrt:gh,hypot:xU,ceil:vU}=Math,jc=.95,xh=1.14,Ra=.46,_s=(i,e)=>{let t=(i[0]+e[0])/2,n=i[0]-e[0],s=i[1]-e[1],r=i[2]-e[2];return gh((2+t/256)*n*n+4*s*s+(2+(255-t)/256)*r*r)},mh=i=>i[0]*.3+i[1]*.59+i[2]*.11;function _U(i,e,t=440){let n=i.naturalWidth||i.videoWidth||i.width||512,s=i.naturalHeight||i.videoHeight||i.height||512,r=t/sn(n,s),a=4,o=sn(8,el(n*r))+a*2,c=sn(8,el(s*r))+a*2,l=o*c;e.width=o,e.height=c;let h=e.getContext("2d",{willReadFrequently:!0});h.clearRect(0,0,o,c),h.imageSmoothingQuality="high",h.drawImage(i,a,a,o-a*2,c-a*2);let u=h.getImageData(0,0,o,c).data,p=new Uint8Array(l),m=S=>[u[S*4],u[S*4+1],u[S*4+2]],U=(S,E)=>S>=a&&E>=a&&S<o-a&&E<c-a,x=[],d=0;for(let S=a;S<c-a;S++)for(let E=a;E<o-a;E++){let R=S*o+E;(E===a+1||S===a+1||E===o-a-2||S===c-a-2)&&x.push(R),u[R*4+3]<40&&d++}let f=x.filter(S=>u[S*4+3]<40).length>x.length*.4||d>l*.12,_=null;for(let S=0;S<l;S++)p[S]=u[S*4+3]>120&&U(S%o,ys(S/o))?1:0;if(!f){let S=[0,1,2].map(E=>x.map(R=>u[R*4+E]).sort((R,C)=>R-C)[x.length>>1]);x.filter(E=>_s(m(E),S)<60).length>x.length*.7&&(_=S)}let b=S=>_s(m(S),_)<74,v=(S,E)=>{let R=[],C=S.filter(w=>E(w));for(let w of C)p[w]=0;for(;C.length;){let w=C.pop();R.push(w);for(let I of[w-1,w+1,w-o,w+o])p[I]&&E(I)&&(p[I]=0,C.push(I))}return R};if(_){v(x,b);for(let P=a;P<c-a;P++)for(let z of[a,a+1,o-a-2,o-a-1])p[P*o+z]=0;for(let P=a;P<o-a;P++)for(let z of[a,a+1,c-a-2,c-a-1])p[z*o+P]=0;let S=new Uint8Array(l),E=new Uint8Array(l);for(let P=0;P<l;P++)p[P]&&((b(P)?S:E)[P]=1);let R=P=>P.map(z=>1-z),C=Kn(R(E),o,c).reduce((P,z)=>sn(P,z),0),w=Kn(R(S),o,c),I=new Uint8Array(l);for(let P=0;P<l;P++)if(S[P]&&!I[P]){let z=[P],X=[];I[P]=1;let B=0;for(;z.length;){let ee=z.pop();X.push(ee),B=sn(B,w[ee]);for(let W of[ee-1,ee+1,ee-o,ee+o])S[W]&&!I[W]&&(I[W]=1,z.push(W))}if(B>C*.62)for(let ee of X)p[ee]=0}}let T=new Map,y=0;for(let S=0;S<l;S++)if(p[S]){y++;let E=u[S*4]>>4<<8|u[S*4+1]>>4<<4|u[S*4+2]>>4,R=T.get(E)||[0,0,0,0];for(let C=0;C<3;C++)R[C]+=u[S*4+C];R[3]++,T.set(E,R)}if(y<40)return null;let g=[];for(let[S,E,R,C]of[...T.values()].sort((w,I)=>I[3]-w[3])){let w=[S/C,E/C,R/C];C>y*.006&&g.length<7&&g.every(I=>_s(I,w)>96)&&g.push(w)}g.length||g.push([200,200,200]);let M=new Uint8Array(l);for(let S=0;S<l;S++)if(p[S]){let E=m(S),R=0,C=1e9;g.forEach((w,I)=>{let P=_s(w,E);P<C&&(C=P,R=I)}),M[S]=R+1}for(let S=0;S<2;S++){let E=Uint8Array.from(M),R=new Uint8Array(9);for(let C=1;C<c-1;C++)for(let w=1;w<o-1;w++){let I=C*o+w;if(!M[I])continue;R.fill(0);let P=M[I];for(let z=-1;z<2;z++)for(let X=-1;X<2;X++)R[M[I+X+z*o]]++;for(let z=1;z<9;z++)R[z]>R[P]&&(P=z);E[I]=P}M=E}let F=o,N=0,D=c,$=0;for(let S=0;S<l;S++)if(M[S]){let E=S%o,R=ys(S/o);F=vs(F,E),N=sn(N,E),D=vs(D,R),$=sn($,R)}return{w:o,h:c,cls:M,cols:g,d:u,box:{x0:F,x1:N+1,y0:D,y1:$+1},ink:y}}function yU(i,e,t,n){let s=e*t,r=new Uint8Array(s);for(let U=0;U<s;U++)r[U]=1-i[U];let a=Kn(r,e,t),o=.92*n,c=new Uint8Array(s),l=[],h=!1;for(let U=0;U<s;U++)a[U]>=o&&(c[U]=1,h=!0);let u=new Uint8Array(s);if(h){let U=Kn(c,e,t);for(let x=0;x<s;x++)i[x]&&U[x]<=o+.5&&(u[x]=1)}if(h){let U=new Uint8Array(s),x=0;for(let b=0;b<s;b++)U[b]=1-u[b];let d=Kn(U,e,t);for(let b=0;b<s;b++)x=sn(x,d[b]);let f=sn(1,ys((x-Ra*n)/(jc*n))+1),_=Array.from({length:f},()=>[]);for(let b=1;b<t-1;b++)for(let v=1;v<e-1;v++){let T=b*e+v,y=d[T];if(y<Ra*n)continue;let g=ys((y-Ra*n)/(jc*n)),M=(Ra+g*jc)*n;(d[T-1]<M||d[T+1]<M||d[T-e]<M||d[T+e]<M)&&_[vs(g,f-1)].push(T)}_.forEach((b,v)=>{b.length&&l.push(Object.assign(b,{ring:v}))})}let p=new Uint8Array(s),m=0;for(let U=0;U<s;U++)i[U]&&!u[U]&&(p[U]=1,m++);if(m>n){let U=Qc(p,e,t),x=new Uint8Array(s),d=[];for(let f=0;f<s;f++)if(U[f]&&!x[f]){let _=[f],b=[];for(x[f]=1;_.length;){let v=_.pop();b.push(v);for(let T=-1;T<2;T++)for(let y=-1;y<2;y++){let g=v+y+T*e;U[g]&&!x[g]&&(x[g]=1,_.push(g))}}b.length>n*(h?1.5:.5)&&d.push(...b)}d.length&&l.push(Object.assign(d,{fine:!0}))}return l}var bU=(i,e)=>i.reduce((t,n)=>t+sn(1,el(n.length*1.13/(xh*e))),0);function vh(i,{canvas:e,box:t,W:[n,s,r=s],most:a,ground:o=null}){let c=_U(i,e);if(!c)return null;let{w:l,h,cls:u,cols:p,d:m,box:U}=c,x=U.x1-U.x0,d=U.y1-U.y0,f=vs(t.w/x,t.h/d),_=p.map((Q,se)=>u.map(ae=>ae===se+1?1:0)).filter(Q=>Q.some(Boolean)),b=[...new Set(u)].filter(Boolean).sort((Q,se)=>Q-se),v=_.map(Q=>Q.reduce((se,ae)=>se+ae,0)),T=v.indexOf(sn(...v)),y=Q=>{let se=l,ae=0,Z=h,Me=0;for(let Ae=0;Ae<Q.length;Ae++)if(Q[Ae]){let xe=Ae%l,Te=ys(Ae/l);se=vs(se,xe),ae=sn(ae,xe),Z=vs(Z,Te),Me=sn(Me,Te)}return[ae-se+1,Me-Z+1]},[g,M]=y(_[T]),N=u.map(Q=>Q&&Q!==b[T]?1:0).reduce((Q,se)=>Q+se,0),D=()=>{let Q=_[T],se=.52*I,ae=Kn(Q.map(Ae=>1-Ae),l,h),Z=Kn(ae.map(Ae=>Ae>=se?1:0),l,h),Me=0;for(let Ae=0;Ae<Q.length;Ae++)Q[Ae]&&Z[Ae]>se+.7&&Me++;return Me/N},$=v[T]>c.ink*.42&&g>x*.96&&M>d*.96&&N>c.ink*.04?b[T]:0,S=$?Kn(u.map(Q=>Q?0:1),l,h):null,E=!1,R=Q=>!u[Q]||E&&u[Q]===$&&S[Q]>1.95*I,C=s,w,I;for(let Q=0;Q<9;Q++){I=1/(f*C),w=_.map((Ae,xe)=>yU(E&&b[xe]===$?Ae.map((Te,Re)=>Te&&S[Re]<=1.95*I?1:0):Ae,l,h,I));let se=w.reduce((Ae,xe)=>Ae+bU(xe,I),0),ae=w.flat();if(ae.reduce((Ae,xe)=>Ae+(xe.fine?xe.length:0),0)/sn(1,ae.reduce((Ae,xe)=>Ae+xe.length,0))>.6&&C>r){C=r;continue}let Me=a(C);if(se<=Me||C<=n){if($&&!E&&D()>.06){E=!0,C=s,Q=0;continue}break}C=sn(n,C*vs(.97,sn(.62,gh(sn(1,Me)/se))))}let P=(U.x0+U.x1)/2,z=(U.y0+U.y1)/2,X=[],B=.8*I,ee=new Map,W=(Q,se)=>ys(Q/B)*4096+ys(se/B);return w.forEach((Q,se)=>{let ae=b[se],Z=new Uint8Array(l*h);for(let Me of Q){Z.fill(0);for(let Ae of Me)Z[Ae]=1;for(let[Ae,xe]of Rr(Me,l,xh*I)){let Te=!1;for(let ke=-1;ke<2&&!Te;ke++)for(let at=-1;at<2&&!Te;at++)for(let nt of ee.get(W(Ae+ke*B,xe+at*B))||[])if(xU(nt[0]-Ae,nt[1]-xe)<B){Te=!0;break}if(Te)continue;let Re=[Ae,xe];ee.has(W(Ae,xe))?ee.get(W(Ae,xe)).push(Re):ee.set(W(Ae,xe),[Re]);let we=sn(2,vU(1.1*I)),st=0,Qe=0,gt=0,ot=0,rt=[0,0,0,0];for(let ke=-we;ke<=we;ke++)for(let at=-we;at<=we;at++){let nt=Ae+at,q=xe+ke;if(nt<0||q<0||nt>=l||q>=h||at*at+ke*ke>we*we)continue;let Ee=q*l+nt;if(R(Ee)&&ot++,Z[Ee]&&(st+=at*at,Qe+=ke*ke,gt+=at*ke),u[Ee]===ae&&at*at+ke*ke<we*we*.4&&_s([m[Ee*4],m[Ee*4+1],m[Ee*4+2]],p[ae-1])<90){for(let Fe=0;Fe<3;Fe++)rt[Fe]+=m[Ee*4+Fe];rt[3]++}}let He=rt[3]?[rt[0]/rt[3],rt[1]/rt[3],rt[2]/rt[3]]:p[ae-1];E&&ae!==$&&o&&_s(He,o)<200&&(He=He.map((ke,at)=>ke*.38+p[$-1][at]*.62)),X.push([(Ae+.5-P)/I,(xe+.5-z)/I,.5*Math.atan2(2*gt,st-Qe),...o&&(Me.fine||!Me.ring)&&ot>we*we*.35&&(_s(He,o)<110||mh(He)<64&&mh(o)<(Me.fine?110:64))?[255,251,242]:He])}}}),{W:C,pts:X.slice(0,a(n)),size:{w:x/I,h:d/I},colors:p.length,fine:w.flat().filter(Q=>Q.fine).reduce((Q,se)=>Q+se.length,0)/sn(1,w.flat().reduce((Q,se)=>Q+se.length,0))}}var Gs=/^[❤♥♡❥★☆\u2E80-\u30FF\u3400-\u9FFF\uF900-\uFAFF\uAC00-\uD7AF\uFF00-\uFFEF]+$/,Fr=/[❤♥♡❥★☆\u2E80-\u30FF\u3400-\u9FFF\uF900-\uFAFF\uAC00-\uD7AF\uFF00-\uFFEF]/,MU="年(?![会终年夜货度])|届|周年|周|岁|月|日|号|点|万|亿|个|家|楼|层|天|班|栋|幢|室|只|小时|米(?![面饭粉线])|名(?!字)|位(?!数)|折(?!扣)|元(?!旦)|组(?![合织成长])|期(?![待望末中间])|%",SU=new RegExp(`(?:(?:第|[A-Za-z]-?)?\\d+(?:[-./:：]\\d+)*(?:${MU})*)+|${Fr.source}+|[^\\d${Fr.source.slice(1)}+\\d*`,"g"),EU="（(【《“‘「『[",wU="）)】》”’」』]",tl=/([（(【《“‘「『[][^（(【《“‘「『[）)】》”’」』\]]{1,8}[）)】》”’」』\]])/,_h="，、。；：！？～~!?,.;:…·❤♥♡❥★☆",Ca="的了们啦吧呀啊呢吗嘛哦哟喽呗咯❤♥♡❥★☆",TU=/^(?:[总哥姐叔姨伯婶嫂舅姑爷奶妈爸师董工]|董事长|总经理|老板娘?|经理|校长|院长|主任|老师|医生|师傅|同学|先生|女士|小姐)$/,Sh=/^(恭祝|敬祝|预祝|谨祝|同祝|祝福|祝愿|祝|愿|贺)(?![您你我他她它大各全])/,yh=/(给[您你]拜年(?![了啦])|拜个?早年|没病没灾|福气满满|桃李满天下|快高长大|业绩长虹|亲朋好友|身体硬朗|再创辉煌|财源滚滚|喜气羊羊|羊羊得意|三羊开泰|[我您你][❤♥♡❥][我您你他她]们?|董事长|总经理|老板娘|全体同事|全体员工|全体同仁|全体家人|全体成员|全家人|一家人|一年来|多年来|一直以来|新老客户|客户朋友|合作伙伴|父老乡亲|街坊邻居|羊年|新年好(?!运)|过年好|早上好|爸爸妈妈|爷爷奶奶|外公外婆|姥姥姥爷|公公婆婆|叔叔阿姨|哥哥姐姐|弟弟妹妹|爸妈|老爷子|老人家|二姨夫|红包拿来|[大二三四五六七小](?:[舅姨叔伯婶]|姑(?!娘))[夫父母妈子]?)/,AU=i=>{try{return[...new Intl.Segmenter("zh",{granularity:"word"}).segment(i)].map(e=>e.segment)}catch{return i.match(/[\s\S]{1,2}/gu)||[]}},An=i=>[...i].length,Ln=(i,e,t)=>[...i].slice(e,t).join(""),nl="❤♥♡❥★☆",Eh=/^[妈爸爷奶哥姐弟妹]$/,il=i=>!Ca.includes(Ln(i,2,3))&&!nl.includes(Ln(i,1,2))&&!/^有/.test(i),IU=new RegExp("((?:羊年|新年|新春)大吉(?!大利)|家和万事兴|新年快乐|新春快乐|春节快乐|羊年快乐|元旦快乐|节日快乐|生日快乐|恭喜发财|恭贺新禧|大吉大利|羊年吉祥|身体健康|身体安康|身体倍棒|健康长寿|健康平安|平安健康|平安喜乐|平安顺遂|平安幸福|平平安安|健健康康|顺顺利利|和和美美|团团圆圆|红红火火|快快乐乐|开开心心|幸福美满|幸福安康|幸福快乐|阖家欢乐|阖家幸福|阖家安康|合家欢乐|合家幸福|全家幸福|家庭和睦|万事如意|万事顺意|万事胜意|万事顺利|事事如意|事事顺心|事事顺利|心想事成|吉祥如意|吉星高照|步步高升|蒸蒸日上|生意兴隆|生意红火|财源广进|财源滚滚|招财进宝|日进斗金|财运亨通|开工大吉|开业大吉|开门大吉|大展宏图|鸿图大展|宏图大展|鸿运当头|马到成功|旗开得胜|一帆风顺|一路平安|一路顺风|出入平安|岁岁平安|年年有余|岁岁年年|五福临门|福如东海|寿比南山|福寿安康|福寿双全|长命百岁|笑口常开|龙马精神|三羊开泰|喜气洋洋|喜气羊羊|羊羊得意|学业有成|学业进步|学习进步|金榜题名|逢考必过|前程似锦|事业有成|工作顺利|天天开心|天天向上|好运连连|福气满满|元气满满|永远年轻|青春永驻|越来越好|越来越美|越来越旺|早日脱单|早生贵子|百年好合|白头偕老|永结同心|花好月圆|国泰民安|风调雨顺|快高长大|聪明伶俐|茁壮成长|心花怒放|如鱼得水|十全十美|八方来财|六六大顺|四季平安|四季发财|一本万利|金玉满堂|紫气东来|迎春接福|辞旧迎新|诸事顺遂|得偿所愿|万象更新|吉庆有余|前途无量|客似云来|高朋满座|大富大贵|富贵吉祥|荣华富贵|再创辉煌|温柔以待|如期而至|不醉不归|今晚吃鸡|红包拿来)");function RU(i){let e=i.split(IU);return e.length===1||e.some((t,n)=>n&&!(n&1)&&Ca.includes([...t][0])&&t)?bh(i):e.flatMap((t,n)=>t?n&1?[{s:t,half:An(t)===5||il(t)}]:bh(t):[])}function bh(i){let e=i.split(yh).filter(Boolean).flatMap(U=>U.match(yh)?.[0]===U?[U]:AU(U)),t=[];for(let U of e)t.length&&(Ca.includes(U)||TU.test(U)&&An(t.at(-1))===1)?t[t.length-1]+=U:t.push(U);let n=An(i),s=new Set,r=0;for(let U of t)s.add(r+=An(U));let a=U=>{let x=Ln(i,U,U+4);return{s:x,half:(s.has(U+2)||e.includes(x))&&il(x)}},o=U=>{let x=[];for(let d=0;d<U.length;d++){let f=U[d];for(;An(f)===1&&d+1<U.length;)f+=U[++d];x.push(f)}return x.length>1&&An(x.at(-1))===1&&x.splice(-2,2,x.at(-2)+x.at(-1)),x.map(d=>({s:d,half:An(d)===4&&e.includes(d)||An(d)===5&&Ca.includes(Ln(d,4))&&e.includes(Ln(d,0,4))}))},c=(U,x)=>{let d=[],f=0;for(let _ of t)f>=U&&f+An(_)<=x&&d.push(_),f+=An(_);return d},l=t.slice(-3).map(U=>[...U]),h=l.length===3&&l.every(U=>U.length===2)&&[0,1].some(U=>l.every(x=>x[U]===l[0][U]));if(n<5||!s.has(n-4)||h)return o(t);let u=n-4,p=i.match(Sh)?.[0]||"",m=An(p)>u?0:An(p);return u===m||Eh.test(Ln(i,0,u))?[{s:Ln(i,0,u)},a(u)]:u===1?o(t):u-m===4&&s.has(m)?[...m?[{s:p}]:[],a(m),a(u)]:[...o(c(0,u)),a(u)]}var Mh=i=>(i.match(SU)||[]).flatMap(e=>Gs.test(e)?RU(e):[{s:e}]),CU=i=>{let e=[];for(let t of i.split(tl).filter(Boolean)){if(t.match(tl)?.[0]!==t){let r=e.at(-1)?.shut&&t.match(/^(?:班|店|队|组|号楼?|期|栋|室|部)/)?.[0];if(r&&(e.at(-1).s+=r,t=t.slice(r.length),!t))continue;let a=Mh(t);e.at(-1)?.shut&&An(a[0].s)===1&&(e.at(-1).s+=a.shift().s),e.push(...a);continue}let n=[...t],s=n.length<8?[{s:t}]:Mh(n.slice(1,-1).join("")).map(r=>({s:r.s}));n.length>7&&(s[0].s=n[0]+s[0].s,s.at(-1).s+=n.at(-1)),s.at(-1).shut=!0,e.push(...s)}return e},NU=i=>i.every((e,t)=>!(t&&wU.includes([...e][0]))&&!(t<i.length-1&&EU.includes([...e].at(-1))));function LU(i,e){let t=[],n=(s,r)=>{if(r.length>e)return;if(s===i.length){t.push(r);return}let a="";for(let o=s;o<i.length;o++)a+=i[o].s,(An(a)>1||!s&&(Sh.test(a)||Eh.test(a)))&&n(o+1,[...r,a]),o===s&&i[o].half&&n(o+1,[...r,Ln(a,0,2),Ln(a,2)])};return n(0,[]),t}var wh=i=>i.reduce((e,t)=>e*(/.(?:恭祝|敬祝|祝[您你大]|给[您你])/.test(t)?.88:1),1);function Hs(i,e=4){let t=i.split(`
`).map(a=>a.trim()).filter(Boolean);if(t.length===1&&/\s/.test(t[0])){let a=t[0].split(/\s+/);a.length<=6&&a.every(o=>Gs.test(o))&&t.splice(0,1,...a)}if(t.length===1&&Gs.test(t[0])&&/[，、。；：！？].*[^，、。；：！？❤♥♡❥★☆]/.test(t[0])&&t.splice(0,1,...t[0].match(/[^，、。；：！？]+[，、。；：！？]*/g).map((a,o,c)=>o<c.length-1?a.replace(/[，、。；：]+$/,""):a)),t.length>1){let a=[[]];for(let o of t.slice(0,6)){let c=Hs(o,3).slice(0,5);a=a.flatMap(l=>c.map(h=>[...l,...h])).filter(l=>l.length<=7).slice(0,160)}return a}let n=t[0]||"",s=[];if(!n)return[[n]];if(!/\s/.test(n)&&Fr.test(n)){let a=0,o=[...n],c=o.length;for(;c>a&&_h.includes(o[c-1]);)c--;for(;a<c&&_h.includes(o[a]);)a++;let l=o.slice(0,a).join(""),h=o.slice(c).join(""),u=o.slice(a,c).join(""),p=d=>d.map((f,_)=>(_?"":l)+f+(_===d.length-1?h:""));if(!u)return[[n]];let m=d=>{d.length<=e&&NU(d)&&!s.some(f=>f.join(`
`)===p(d).join(`
`))&&s.push(p(d))},U=An(u);m([u]);let x=h&&[...h].every(d=>nl.includes(d))?h:"";if(Gs.test(u)&&U<5)return U===4&&il(u)&&!tl.test(u)&&m([Ln(u,0,2),Ln(u,2)]),U>1&&!l&&!x&&m([...u]),U===4&&nl.includes([...u][1])&&m([Ln(u,0,1),Ln(u,1,2),Ln(u,2)]),x&&!l&&s.push([u,x]),s;for(let d of LU(CU(u),Math.min(e,5)))m(d);return s}let r=n.split(/\s+/);if(r.length<=9){let a=(o,c)=>{if(!(c.length>e)){if(o===r.length){s.push(c);return}for(let l=o+1;l<=r.length;l++)a(l,[...c,r.slice(o,l).join(" ")])}};if(a(0,[]),Fr.test(n))for(let o of[...s]){let c=[[]];for(let l of o){let h=!/\s/.test(l)&&[...l].length>4&&Fr.test(l)?Hs(l,3):[[l]];c=c.flatMap(u=>h.map(p=>[...u,...p])).filter(u=>u.length<=e).slice(0,160)}s.push(...c.filter(l=>l.length>o.length))}}else for(let a=1;a<=7;a++){let o=n.length/a,c=[],l="";for(let h of r)l&&l.length+h.length/2>o&&c.length<a-1?(c.push(l),l=h):l=l?l+" "+h:h;c.push(l),s.push(c)}return s}var FU='"Noto Sans SC Local","PingFang SC","Microsoft YaHei","Noto Sans CJK SC","Noto Sans SC","Heiti SC","Segoe UI Black","Arial Black",sans-serif';var Ih=.17;function Th(i,e,t,n,{maxLines:s=5,asIs:r=!1}={}){let a=null,o=n>t*1.1;for(let c of r?[i.split(`
`)]:Hs(i,s).sort((l,h)=>l.length-h.length)){let l=c.map(e),h=Math.max(...l.map(f=>f.w),.001),u=f=>f.reduce((_,b,v)=>_+b*(l[v].a+l[v].d)+(v?Math.min(b,f[v-1])*Ih:0),0),p=l.map(()=>Math.min(t/h,n/Math.max(.001,u(l.map(()=>1)))));o&&c.length>1&&(p=l.map((f,_)=>Math.min(t/Math.max(.001,f.w),p[_]*1.7)));let m=u(p)/n;m>1&&(p=p.map(f=>f/m));let U=Math.min(...p),x=p.reduce((f,_,b)=>f+_*_*l[b].w,0)/(t*n),d=U*(1+.3*x)*(r?1:wh(c));(!a||d>a.score*1.1)&&(a={score:d,lines:c,sizes:p,m:l,h:u(p)})}return a}var hn=256,Ri=.22,Rh=.78,qs=.86,Wi=1.14,sl=i=>(i-1)*qs+Rh,Na=new Map;function PU(i,{canvas:e,font:t=FU,stretch:n=1,weight:s=100}){let r=i+n+t+s,a=Na.get(r);if(a)return a;let o=Math.ceil(hn*(1+Ri*2)),c=Math.ceil(hn*n*(1.1+Ri*2)),l=Math.round(hn*n*(.9+Ri));e.width=o,e.height=c;let h=e.getContext("2d",{willReadFrequently:!0});h.font=`${s} ${hn}px ${t}`;let u=ah(i),p=u?1:h.measureText(i).width/hn;h.setTransform(1,0,0,n,0,l),h.fillStyle="#fff",u?(h.setTransform(hn,0,0,hn*n,hn*Ri,l),oh(h,u)):h.fillText(i,hn*Ri,0);let m=h.getImageData(0,0,o,c).data,U=new Uint8Array(o*c),x=o,d=0,f=c,_=0;for(let T=0;T<U.length;T++)if(m[T*4+3]>100){U[T]=1;let y=T%o,g=Math.floor(T/o);x=Math.min(x,y),d=Math.max(d,y),f=Math.min(f,g),_=Math.max(_,g)}let b=d>x&&!u?eh(U,o,c,hn):null,v={ch:i,adv:p,sk:b,kind:u,full:u?ch(U,o,c,hn):null,ox:hn*Ri,oy:l,a:d>x?(l-f)/hn:0,d:d>x?(_-l)/hn:0,l:d>x?x/hn-Ri:0,r:d>x?d/hn-Ri:0};return Na.size>400&&Na.clear(),Na.set(r,v),v}var OU=i=>Gs.test(i)?.1:.075;function Ah(i,e){let t=[...i].map(o=>PU(o,e)),n=0,s=t.map(o=>{let c=n;return n+=o.adv+OU(o.ch),c}),r=t[0].l,a=s.at(-1)+t.at(-1).r;return{G:t,at:s,l:r,w:Math.max(.05,a-r),a:Math.max(...t.map(o=>o.a),.05),d:Math.max(...t.map(o=>o.d),0)}}var Pa=(i,e)=>e<-.35||e<=.35&&i<0?Math.atan2(-i,-e):Math.atan2(i,e),La=(i,e)=>{let t=Math.max(1,Math.round((.125*e-Rh)/qs)+1);return i.sk.lanes.map(n=>{let s=t;for(;s>1&&n.gap*e-sl(s)<Math.max(1.2,sl(s)*.68);)s--;return s})},zU=(i,e)=>{let t=La(i,e),n=Math.min(...t);return n+(i.sk.lanes.reduce((s,r,a)=>s+(t[a]>n?r.len:0),0)>i.sk.len*.5?1:0)};function rl(i,{ratio:e=.74,count:t=1500,rng:n,canvas:s,font:r,stretch:a=1.12,most:o=a,tall:c=[58,150],trim:l=0,detail:h}){let u={canvas:s,font:r,stretch:a},p=Th(i,E=>Ah(E,u),e,1),m=Math.round(Math.min(o,a/p.h)*20)/20;m>a&&(u={...u,stretch:m},p=Th(p.lines.join(`
`),E=>Ah(E,u),e,1,{asIs:!0}));let U=p.m.flatMap((E,R)=>E.G.map((C,w)=>({g:C,i:R,k:w,s:p.sizes[R]}))),x=U.filter(E=>E.g.sk),d=U.filter(E=>E.g.full),f=new Set(x.map(E=>E.g.ch)).size;for(let E of x){let R=x.filter(C=>C.i===E.i);E.mean=R.reduce((C,w)=>C+w.g.sk.len,0)/R.length}let _=E=>{let R=x.map(z=>zU(z.g,z.s*E)),C=Math.min(...R),w=new Set(x.filter((z,X)=>R[X]===1).map(z=>z.i)),I=d.reduce((z,X)=>z+X.g.full.area*(X.s*E)**2/(qs*Wi)*.92,0),P=0;return x.forEach((z,X)=>{R[X]=w.has(z.i)&&z.g.sk.len>z.mean*.55?1:Math.min(R[X],C+1);let B=La(z.g,z.s*E);I+=z.g.sk.lanes.reduce((ee,W,Q)=>ee+W.len*Math.min(R[X],B[Q]),0)*z.s*E/Wi*.98,P+=Math.min(1,sl(R[X])/(z.s*E)/.112)/x.length}),{score:P-.004*(E-c[0])-Math.max(0,I/Math.max(t*.3,t-l*E)-1)*9,H:E,r:R,n:I,bold:P}},b=({H:E,r:R})=>{let C=[],w=[],I=[],P=-(p.h*E)/2,z=0;return p.m.forEach((X,B)=>{let ee=p.sizes[B]*E;P+=(B?Math.min(p.sizes[B-1],p.sizes[B])*Ih*E:0)+X.a*ee,X.G.forEach((W,Q)=>{if(!W.sk&&!W.full)return;let se=W.full?0:R[z++];for(let[ae,Z,Me]of W.full?lh(W.full,hn/ee,{pitch:qs,step:Wi}):th(W.sk,La(W,ee).map(Ae=>Math.min(Ae,se)),{pitch:qs/ee,step:Wi/ee}))I.push(W.kind),C.push((X.at[Q]-X.l-X.w/2+ae-Ri)*ee,P+(Z-W.oy/hn)*ee),w.push(Pa(Math.cos(Me),Math.sin(Me)))}),P+=X.d*ee}),{P:C,D:w,tone:I}},v=null;for(let E=c[0];E<=c[1];E*=1.02){let R=_(E);(!v||R.score>v.score)&&(v=R)}let T=b(v);for(let E=0;T.P.length/2>t&&E<80;E++)v=_(v.H*Math.min(.985,Math.max(.9,t/(T.P.length/2)))),T=b(v);let{H:y,r:g}=v,{P:M,D:F,tone:N}=T,D=M.length/2,$=Float32Array.from(M),S=Float32Array.from(F);return D>t&&(D=t),{pts:$.slice(0,D*2),dir:S.slice(0,D),n:D,tone:d.length?Uint8Array.from(N.slice(0,D)):null,gap:qs*.96,lines:p.lines,bbox:al($),text:i,H:y,rows:g,cut:M.length/2-D,detail:h&&{...v,chars:x.map((E,R)=>[E.g.ch,+(E.s*y).toFixed(1),g[R],+E.g.sk.len.toFixed(1),La(E.g,E.s*y).map(C=>Math.min(C,g[R])).join("")].join(" "))}}}function DU(i,{w:e,h:t,px:n=8,canvas:s}){let r=i.naturalWidth||i.width,a=i.naturalHeight||i.height,o=Math.min(e*n/r,t*n/a),c=Math.max(8,Math.round(r*o)),l=Math.max(8,Math.round(a*o));s.width=c,s.height=l;let h=s.getContext("2d",{willReadFrequently:!0});h.clearRect(0,0,c,l),h.drawImage(i,0,0,c,l);let u=h.getImageData(0,0,c,l).data,p=c*l,m=new Uint8Array(p),U=b=>[u[b*4],u[b*4+1],u[b*4+2],u[b*4+3]],x=[0,c-1,(l-1)*c,p-1].map(U),d=x.filter(b=>b[3]<40).length>=2,f=x[0],_=0;for(let b=0;b<p;b++){let v=U(b),T=Math.abs(v[0]-f[0])+Math.abs(v[1]-f[1])+Math.abs(v[2]-f[2]);m[b]=v[3]>110&&(d||T>90)?1:0,_+=m[b]}return{w:c,h:l,px:n,bits:m,rgb:u,fill:_/p}}function kU(i,e,t,n=14){let{w:s,h:r,px:a,bits:o}=i,c=[];for(let _=0;_<o.length;_++)o[_]&&c.push(_);let l=new Float32Array(e),h=new Float32Array(e);if(!c.length||!e)return{pts:new Float32Array(0),gap:1,n:0};for(let _=0;_<e;_++){let b=c[Math.floor(t()*c.length)];l[_]=b%s+t(),h[_]=Math.floor(b/s)+t()}let u=Math.max(3,Math.sqrt(c.length/e)*1.2),p=Math.ceil(s/u),m=Math.ceil(r/u),U=new Int32Array(p*m),x=new Int32Array(e),d=c.length>6e4?2:1;for(let _=0;_<n;_++){U.fill(-1);for(let y=0;y<e;y++){let g=Math.min(m-1,Math.max(0,Math.floor(h[y]/u)))*p+Math.min(p-1,Math.max(0,Math.floor(l[y]/u)));x[y]=U[g],U[g]=y}let b=new Float64Array(e),v=new Float64Array(e),T=new Uint32Array(e);for(let y=_%d;y<c.length;y+=d){let g=c[y],M=g%s,F=Math.floor(g/s),N=Math.floor(M/u),D=Math.floor(F/u),$=-1,S=1e9;for(let E=1;E<6&&$<0;E++)for(let R=Math.max(0,D-E);R<=Math.min(m-1,D+E);R++)for(let C=Math.max(0,N-E);C<=Math.min(p-1,N+E);C++)for(let w=U[R*p+C];w>=0;w=x[w]){let I=(l[w]-M)**2+(h[w]-F)**2;I<S&&(S=I,$=w)}$>=0&&(b[$]+=M+.5,v[$]+=F+.5,T[$]++)}for(let y=0;y<e;y++)T[y]&&(l[y]=b[y]/T[y],h[y]=v[y]/T[y])}let f=new Float32Array(e*2);for(let _=0;_<e;_++)f[_*2]=l[_]/a-s/a/2,f[_*2+1]=h[_]/a-r/a/2;return{pts:f,n:e,gap:Math.sqrt(c.length/e)/a}}var Fa=i=>Math.min(1,Math.sqrt(i/1650));function Oa(i,{style:e="cloud",tall:t,count:n,spare:s=24,H:r=[46,150],up:a=0,...o}){let c=Nr[e],l=c.box(t,[...i].length),h={...l,y:l.y-a/2,h:l.h-a},u=1/h.h,p=rl(i,{...o,count:n-s,ratio:h.w/h.h,tall:[r[0]*Fa(n)*h.h,r[1]*h.h],trim:(e==="lantern"?9:5)/h.h});return Ch(p,c,h,p.H*u,t,n-s)}function Ch(i,e,t,n,s,r){let a=t.y*n-(i.bbox.z0+i.bbox.z1)/2,o=[],c=[...i.dir||new Float32Array(i.n)];for(let U=0;U<i.n;U++)o.push(i.pts[U*2],i.pts[U*2+1]+a);let l={x0:i.bbox.x0/n,x1:i.bbox.x1/n,y0:(i.bbox.z0+a)/n,y1:(i.bbox.z1+a)/n,titled:i.bbox.titled},h=Ia(e.draw(l,s,2.05/n).map(U=>U.map(([x,d])=>[x*n,d*n])),Wi);h.length>r-i.n&&(h=Ia(e.draw(l,s,2.05/n).map(U=>U.map(([x,d])=>[x*n,d*n])),Wi*Math.min(1.6,h.length/Math.max(1,r-i.n))+.05).slice(0,Math.max(0,r-i.n)));for(let[U,x,d]of h)o.push(U,x),c.push(Pa(Math.cos(d),Math.sin(d)));let u=o.length/2,p=e.glow?Ia(e.glow(l,s,2.05/n,(r-u)*.96,Wi*1.12/n).map(U=>U.map(([x,d])=>[x*n,d*n])),Wi*1.12).slice(0,r-u):[];for(let[U,x,d]of p)o.push(U,x),c.push(Pa(Math.cos(d),Math.sin(d)));let m=o.length/2;return{...i,pts:Float32Array.from(o),dir:Float32Array.from(c),n:m,words:i.n,k:new Uint8Array(m).fill(1,i.n).fill(2,u),bbox:{x0:i.bbox.x0,x1:i.bbox.x1,z0:i.bbox.z0+a,z1:i.bbox.z1+a},card:{w:n,h:n*s}}}function Nh(i,{tall:e,count:t,spare:n=24,canvas:s,W:r,titled:a=!1,ground:o}){let c=e>1.5,l=e>.9,h=a?c?.08:l?.07:.045:0,u=(i.naturalWidth||i.width||1)/(i.naturalHeight||i.height||1)>2,p={y:(c?-.02:0)-h,w:c?u?.9:.8:l&&u?.84:.7,h:(c?.88:l?.58:.4)-h*1.6},m=vh(i,{canvas:s,box:p,W:r||(c?[34*Fa(t),128,62]:l?[44*Fa(t),150,76]:[54*Fa(t),210,106]),most:_=>Math.round(t-n-(c?11.5:9.6)*_),ground:o});if(!m||!m.pts.length)return null;let U=m.pts.length,x=new Float32Array(U*2),d=new Float32Array(U),f=new Float32Array(U*3);return m.pts.forEach(([_,b,v,T,y,g],M)=>{x[M*2]=_,x[M*2+1]=b,d[M]=Pa(Math.cos(v),Math.sin(v)),f.set([T/255,y/255,g/255],M*3)}),{...Ch({pts:x,dir:d,n:U,bbox:{...al(x),titled:a}},Nr.seal,p,m.W,e,t-n),rgb:f,colors:m.colors,fine:m.fine,caption:.5+(p.y+Math.min(p.h,m.size.h/m.W)/2+(c?.17:l?.1:.062))/e}}function Lh(i,e){let t,n=$U((r,a,o)=>t=DU(i,{w:r,h:a,px:o,canvas:e.canvas}),e),s=new Float32Array(n.n*3);for(let r=0;r<n.n;r++){let a=Math.min(t.w-1,Math.max(0,Math.round((n.pts[r*2]+t.w/t.px/2)*t.px))),o=Math.min(t.h-1,Math.max(0,Math.round((n.pts[r*2+1]+t.h/t.px/2)*t.px))),c=(o*t.w+a)*4;for(let l=0;l<3;l++)s[r*3+l]=t.rgb[c+l]/255}return{...n,rgb:s}}function $U(i,{box:e,count:t,rng:n,minGap:s=.93,maxGap:r=1.05}){let a=U=>{let x=e.w*U,d=e.h*U;return i(x,d,Math.min(8,900/x))},o=U=>{let x=0;for(let d of U.bits)x+=d;return x/(U.px*U.px)},c=a(1),l=o(c),h=1,u=.66*t*s*s;if(l>0&&l<u&&(h=Math.min(2,Math.sqrt(u/l)),c=a(h),l=o(c)),l/(s*s)>t){let U=Math.min(1,Math.sqrt(t*r*r/l));U<1&&(h*=U,c=a(h),l=o(c))}let p=Math.min(t,Math.max(1,Math.round(l/(s*s)))),m=kU(c,p,n);return{...m,lines:c.lines,bbox:al(m.pts)}}function al(i){let e=1e9,t=-1e9,n=1e9,s=-1e9;for(let r=0;r<i.length;r+=2)e=Math.min(e,i[r]),t=Math.max(t,i[r]),n=Math.min(n,i[r+1]),s=Math.max(s,i[r+1]);return i.length?{x0:e,x1:t,z0:n,z1:s}:{x0:-1,x1:1,z0:-1,z1:1}}function Pr(i,e,t,n,s=60){let r=i.length,a=t.n,o=t.pts,c=(t.bbox.x0+t.bbox.x1)/2,l=(t.bbox.z0+t.bbox.z1)/2,h=Array.from({length:r},(x,d)=>d);if(a<r){let x=d=>Math.max(Math.abs(i[d]-c)*.5,Math.abs(e[d]-l));h.sort((d,f)=>x(d)-x(f)),h=h.slice(0,a)}let u=(x,d)=>{let f=Math.floor((x+300)/6);return f*1e3+(f&1?-d:d)},p=Array.from({length:a},(x,d)=>d);h.sort((x,d)=>u(i[x],e[x])-u(i[d],e[d])),p.sort((x,d)=>u(o[x*2],o[x*2+1])-u(o[d*2],o[d*2+1]));let m=new Int32Array(a);for(let x=0;x<a;x++)m[p[x]]=h[x];let U=(x,d)=>(i[d]-o[x*2])**2+(e[d]-o[x*2+1])**2;for(let x=0;x<a*s;x++){let d=Math.floor(n()*a),f=Math.floor(n()*a);if(U(d,m[d])+U(f,m[f])>U(d,m[f])+U(f,m[d])){let _=m[d];m[d]=m[f],m[f]=_}}return m}var au=0,zl=1,ou=2;var sa=1,cu=2,gr=3,ts=0,pn=1,Jt=2,Ns=0,xr=1,Ls=2,Dl=3,kl=4,Fs=5;var Ps=100,lu=101,fu=102,hu=103,uu=104,du=200,Os=201,pu=202,Uu=203,$l=204,ns=205,mu=206,gu=207,xu=208,vu=209,_u=210,yu=211,bu=212,Mu=213,Su=214,uo=0,po=1,Uo=2,cr=3,mo=4,go=5,xo=6,vo=7,Yl=0,Eu=1,wu=2,Si=0,Vl=1,Wl=2,Bl=3,Gl=4,Hl=5,ql=6,Ql=7;var Kl=300,Di=301,is=302,ra=303,aa=304,Qi=1e3,Jn=1001,_o=1002,Qt=1003,Bo=1004;var Xl=1005;var rn=1006,Tu=1007;var li=1008;var Bn=1009,Jl=1010,Zl=1011,vr=1012,Go=1013,fi=1014,ti=1015,Gn=1016,Ho=1017,qo=1018,zs=1020,jl=35902,ef=35899,tf=1021,nf=1022,Cn=1023,yi=1026,Ei=1027,sf=1028,Qo=1029,ss=1030,Ko=1031;var Xo=1033,oa=33776,ca=33777,la=33778,fa=33779,Jo=35840,Zo=35841,jo=35842,ec=35843,tc=36196,nc=37492,ic=37496,sc=37488,rc=37489,ha=37490,ac=37491,oc=37808,cc=37809,lc=37810,fc=37811,hc=37812,uc=37813,dc=37814,pc=37815,Uc=37816,mc=37817,gc=37818,xc=37819,vc=37820,_c=37821,yc=36492,bc=36494,Mc=36495,Sc=36283,Ec=36284,ua=36285,wc=36286;var $r=2300,yo=2301,fo=2302,Rl=2303,Cl=2400,Nl=2401,Ll=2402;var Au=3200;var rf=0,Iu=1,ki="",In="srgb",Ts="srgb-linear",Yr="linear",Lt="srgb";var ho=7680;var Ru=519,Cu=512,Nu=513,Lu=514,af=515,Fu=516,Pu=517,of=518,cf=519,Ou=35044,rs=35048;var lf="300 es",Zn=2e3,Vr=2001;function YU(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var VU={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(VU.Float16Array=Float16Array);function WU(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zu(){let i=Wr("canvas");return i.style.display="block",i}var Fh={},lr=null;function ff(...i){let e="THREE."+i.shift();lr?lr("log",e,...i):console.log(e,...i)}function Du(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ft(...i){i=Du(i);let e="THREE."+i.shift();if(lr)lr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ct(...i){i=Du(i);let e="THREE."+i.shift();if(lr)lr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function _i(...i){let e=i.join(" ");e in Fh||(Fh[e]=!0,ft(...i))}function ku(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var $u={[uo]:uo,[Uo]:xo,[mo]:mo,[cr]:go,[po]:po,[xo]:Uo,[vo]:vo,[go]:cr},bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ol=Math.PI/180,bo=180/Math.PI;function da(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function Tt(i,e,t){return Math.max(e,Math.min(t,i))}function BU(i,e){return(i%e+e)%e}function cl(i,e,t){return(1-t)*i+t*e}function Tc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function hf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function GU(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=hf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function HU(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=hf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var mf=class mf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mf.prototype.isVector2=!0;var dt=mf,Mi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],p=r[a+0],m=r[a+1],U=r[a+2],x=r[a+3];if(u!==x||c!==p||l!==m||h!==U){let d=c*p+l*m+h*U+u*x;d<0&&(p=-p,m=-m,U=-U,x=-x,d=-d);let f=1-o;if(d<.9995){let _=Math.acos(d),b=Math.sin(_);f=Math.sin(f*_)/b,o=Math.sin(o*_)/b,c=c*f+p*o,l=l*f+m*o,h=h*f+U*o,u=u*f+x*o}else{c=c*f+p*o,l=l*f+m*o,h=h*f+U*o,u=u*f+x*o;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],p=r[a+1],m=r[a+2],U=r[a+3];return e[t]=o*U+h*u+c*m-l*p,e[t+1]=c*U+h*p+l*u-o*m,e[t+2]=l*U+h*m+o*p-c*u,e[t+3]=h*U-o*u-c*p-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),p=c(n/2),m=c(s/2),U=c(r/2);switch(a){case"XYZ":this._x=p*h*u+l*m*U,this._y=l*m*u-p*h*U,this._z=l*h*U+p*m*u,this._w=l*h*u-p*m*U;break;case"YXZ":this._x=p*h*u+l*m*U,this._y=l*m*u-p*h*U,this._z=l*h*U-p*m*u,this._w=l*h*u+p*m*U;break;case"ZXY":this._x=p*h*u-l*m*U,this._y=l*m*u+p*h*U,this._z=l*h*U+p*m*u,this._w=l*h*u-p*m*U;break;case"ZYX":this._x=p*h*u-l*m*U,this._y=l*m*u+p*h*U,this._z=l*h*U-p*m*u,this._w=l*h*u+p*m*U;break;case"YZX":this._x=p*h*u+l*m*U,this._y=l*m*u+p*h*U,this._z=l*h*U-p*m*u,this._w=l*h*u-p*m*U;break;case"XZY":this._x=p*h*u-l*m*U,this._y=l*m*u-p*h*U,this._z=l*h*U+p*m*u,this._w=l*h*u+p*m*U;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],p=n+o+u;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gf=class gf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ph.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ll.copy(this).projectOnVector(e),this.sub(ll)}reflect(e){return this.sub(ll.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gf.prototype.isVector3=!0;var oe=gf,ll=new oe,Ph=new Mi,xf=class xf{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],p=n[2],m=n[5],U=n[8],x=s[0],d=s[3],f=s[6],_=s[1],b=s[4],v=s[7],T=s[2],y=s[5],g=s[8];return r[0]=a*x+o*_+c*T,r[3]=a*d+o*b+c*y,r[6]=a*f+o*v+c*g,r[1]=l*x+h*_+u*T,r[4]=l*d+h*b+u*y,r[7]=l*f+h*v+u*g,r[2]=p*x+m*_+U*T,r[5]=p*d+m*b+U*y,r[8]=p*f+m*v+U*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,p=o*c-h*r,m=l*r-a*c,U=t*u+n*p+s*m;if(U===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/U;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=p*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=m*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fl.makeScale(e,t)),this}rotate(e){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fl.makeRotation(-e)),this}translate(e,t){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};xf.prototype.isMatrix3=!0;var pt=xf,fl=new pt,Oh=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zh=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qU(){let i={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Lt&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Lt&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?Yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ts]:{primaries:e,whitePoint:n,transfer:Yr,toXYZ:Oh,fromXYZ:zh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:Oh,fromXYZ:zh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),i}var wt=qU();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qs,Mo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qs===void 0&&(Qs=Wr("canvas")),Qs.width=e.width,Qs.height=e.height;let s=Qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Qs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Oi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Oi(t[n]/255)*255):t[n]=Oi(t[n]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},QU=0,fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:QU++}),this.uuid=da(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(hl(s[a].image)):r.push(hl(s[a]))}else r=hl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function hl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}var KU=0,ul=new oe,Pn=class i extends bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=rn,a=li,o=Cn,c=Bn,l=i.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:KU++}),this.uuid=da(),this.name="",this.source=new fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ul).x}get height(){return this.source.getSize(ul).y}get depth(){return this.source.getSize(ul).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ft(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qi:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case _o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qi:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case _o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Kl;Pn.DEFAULT_ANISOTROPY=1;var vf=class vf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Tt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],p=c[1],m=c[5],U=c[9],x=c[2],d=c[6],f=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-x)<.01&&Math.abs(U-d)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+x)<.1&&Math.abs(U+d)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,v=(m+1)/2,T=(f+1)/2,y=(h+p)/4,g=(u+x)/4,M=(U+d)/4;return b>v&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=y/n,r=g/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=y/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=g/r,s=M/r),this.set(n,s,r,t),this}let _=Math.sqrt((d-U)*(d-U)+(u-x)*(u-x)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(d-U)/_,this.y=(u-x)/_,this.z=(p-h)/_,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vf.prototype.isVector4=!0;var St=vf,So=class extends bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends So{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Br=class extends Pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var hr=class extends Pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Wo=class Wo{constructor(e,t,n,s,r,a,o,c,l,h,u,p,m,U,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,p,m,U,x,d)}set(e,t,n,s,r,a,o,c,l,h,u,p,m,U,x,d){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=p,f[3]=m,f[7]=U,f[11]=x,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),a=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=a*h,m=a*u,U=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=m+U*l,t[5]=p-x*l,t[9]=-o*c,t[2]=x-p*l,t[6]=U+m*l,t[10]=a*c}else if(e.order==="YXZ"){let p=c*h,m=c*u,U=l*h,x=l*u;t[0]=p+x*o,t[4]=U*o-m,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=m*o-U,t[6]=x+p*o,t[10]=a*c}else if(e.order==="ZXY"){let p=c*h,m=c*u,U=l*h,x=l*u;t[0]=p-x*o,t[4]=-a*u,t[8]=U+m*o,t[1]=m+U*o,t[5]=a*h,t[9]=x-p*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let p=a*h,m=a*u,U=o*h,x=o*u;t[0]=c*h,t[4]=U*l-m,t[8]=p*l+x,t[1]=c*u,t[5]=x*l+p,t[9]=m*l-U,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let p=a*c,m=a*l,U=o*c,x=o*l;t[0]=c*h,t[4]=x-p*u,t[8]=U*u+m,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=m*u+U,t[10]=p-x*u}else if(e.order==="XZY"){let p=a*c,m=a*l,U=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=p*u+x,t[5]=a*h,t[9]=m*u-U,t[2]=U*u-m,t[6]=o*h,t[10]=x*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(XU,e,JU)}lookAt(e,t,n){let s=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),Bi.crossVectors(n,$n),Bi.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),Bi.crossVectors(n,$n)),Bi.normalize(),za.crossVectors($n,Bi),s[0]=Bi.x,s[4]=za.x,s[8]=$n.x,s[1]=Bi.y,s[5]=za.y,s[9]=$n.y,s[2]=Bi.z,s[6]=za.z,s[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],p=n[9],m=n[13],U=n[2],x=n[6],d=n[10],f=n[14],_=n[3],b=n[7],v=n[11],T=n[15],y=s[0],g=s[4],M=s[8],F=s[12],N=s[1],D=s[5],$=s[9],S=s[13],E=s[2],R=s[6],C=s[10],w=s[14],I=s[3],P=s[7],z=s[11],X=s[15];return r[0]=a*y+o*N+c*E+l*I,r[4]=a*g+o*D+c*R+l*P,r[8]=a*M+o*$+c*C+l*z,r[12]=a*F+o*S+c*w+l*X,r[1]=h*y+u*N+p*E+m*I,r[5]=h*g+u*D+p*R+m*P,r[9]=h*M+u*$+p*C+m*z,r[13]=h*F+u*S+p*w+m*X,r[2]=U*y+x*N+d*E+f*I,r[6]=U*g+x*D+d*R+f*P,r[10]=U*M+x*$+d*C+f*z,r[14]=U*F+x*S+d*w+f*X,r[3]=_*y+b*N+v*E+T*I,r[7]=_*g+b*D+v*R+T*P,r[11]=_*M+b*$+v*C+T*z,r[15]=_*F+b*S+v*w+T*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],p=e[10],m=e[14],U=e[3],x=e[7],d=e[11],f=e[15],_=c*m-l*p,b=o*m-l*u,v=o*p-c*u,T=a*m-l*h,y=a*p-c*h,g=a*u-o*h;return t*(x*_-d*b+f*v)-n*(U*_-d*T+f*y)+s*(U*b-x*T+f*g)-r*(U*v-x*y+d*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],p=e[10],m=e[11],U=e[12],x=e[13],d=e[14],f=e[15],_=t*o-n*a,b=t*c-s*a,v=t*l-r*a,T=n*c-s*o,y=n*l-r*o,g=s*l-r*c,M=h*x-u*U,F=h*d-p*U,N=h*f-m*U,D=u*d-p*x,$=u*f-m*x,S=p*f-m*d,E=_*S-b*$+v*D+T*N-y*F+g*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=(o*S-c*$+l*D)*R,e[1]=(s*$-n*S-r*D)*R,e[2]=(x*g-d*y+f*T)*R,e[3]=(p*y-u*g-m*T)*R,e[4]=(c*N-a*S-l*F)*R,e[5]=(t*S-s*N+r*F)*R,e[6]=(d*v-U*g-f*b)*R,e[7]=(h*g-p*v+m*b)*R,e[8]=(a*$-o*N+l*M)*R,e[9]=(n*N-t*$-r*M)*R,e[10]=(U*y-x*v+f*_)*R,e[11]=(u*v-h*y-m*_)*R,e[12]=(o*F-a*D-c*M)*R,e[13]=(t*D-n*F+s*M)*R,e[14]=(x*b-U*T-d*_)*R,e[15]=(h*T-u*b+p*_)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,p=r*l,m=r*h,U=r*u,x=a*h,d=a*u,f=o*u,_=c*l,b=c*h,v=c*u,T=n.x,y=n.y,g=n.z;return s[0]=(1-(x+f))*T,s[1]=(m+v)*T,s[2]=(U-b)*T,s[3]=0,s[4]=(m-v)*y,s[5]=(1-(p+f))*y,s[6]=(d+_)*y,s[7]=0,s[8]=(U+b)*g,s[9]=(d-_)*g,s[10]=(1-(p+x))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),c=Ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ii.copy(this);let l=1/a,h=1/o,u=1/c;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,t.setFromRotationMatrix(ii),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Zn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),p=(t+e)/(t-e),m=(n+s)/(n-s),U,x;if(c)U=r/(a-r),x=a*r/(a-r);else if(o===Zn)U=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Vr)U=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=U,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Zn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),p=-(t+e)/(t-e),m=-(n+s)/(n-s),U,x;if(c)U=1/(a-r),x=a/(a-r);else if(o===Zn)U=-2/(a-r),x=-(a+r)/(a-r);else if(o===Vr)U=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=U,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Wo.prototype.isMatrix4=!0;var Vt=Wo,Ks=new oe,ii=new Vt,XU=new oe(0,0,0),JU=new oe(1,1,1),Bi=new oe,za=new oe,$n=new oe,Dh=new Vt,kh=new Mi,Ki=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Dh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kh.setFromEuler(this),this.setFromQuaternion(kh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ki.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ZU=0,$h=new oe,Xs=new Mi,Ci=new Vt,Da=new oe,Or=new oe,jU=new oe,em=new Mi,Yh=new oe(1,0,0),Vh=new oe(0,1,0),Wh=new oe(0,0,1),Bh={type:"added"},tm={type:"removed"},Js={type:"childadded",child:null},dl={type:"childremoved",child:null},pl=!0,Ul=!0,ci=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ZU++}),this.uuid=da(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new oe,t=new Ki,n=new Mi,s=new oe(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new pt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=pl,this.matrixWorldAutoUpdate=Ul,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(Yh,e)}rotateY(e){return this.rotateOnAxis(Vh,e)}rotateZ(e){return this.rotateOnAxis(Wh,e)}translateOnAxis(e,t){return $h.copy(e).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yh,e)}translateY(e){return this.translateOnAxis(Vh,e)}translateZ(e){return this.translateOnAxis(Wh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Da.copy(e):Da.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Or,Da,this.up):Ci.lookAt(Da,Or,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(Ci),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bh),Js.child=e,this.dispatchEvent(Js),Js.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tm),dl.child=e,this.dispatchEvent(dl),dl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bh),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e,jU),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,em,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),p=a(e.skeletons),m=a(e.animations),U=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),U.length>0&&(n.nodes=U)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ul}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ul=e}};ci.DEFAULT_UP=new oe(0,1,0);var Fn=class extends ci{constructor(){super(),this.isGroup=!0,this.type="Group"}},nm={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new oe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new oe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new oe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new oe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let d=t.getJointPose(x,n),f=this._getHandJoint(l,x);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),m=.02,U=.005;l.inputState.pinching&&p>m+U?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=m-U&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},bs={h:0,s:0,l:0};function ml(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var vt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=In){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=BU(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ml(a,r,e+1/3),this.g=ml(a,r,e),this.b=ml(a,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=In){function n(r){r!==void 0&&parseFloat(r)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=In){let n=Yu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=In){return wt.workingToColorSpace(vn.copy(this),e),Math.round(Tt(vn.r*255,0,255))*65536+Math.round(Tt(vn.g*255,0,255))*256+Math.round(Tt(vn.b*255,0,255))}getHexString(e=In){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(vn.copy(this),t);let n=vn.r,s=vn.g,r=vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=In){wt.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,s=vn.b;return e!==In?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(bs),si.s===0&&(si.h=bs.h),bs.s===0&&(bs.h=si.h);let n=cl(si.h,bs.h,t),s=cl(si.s,bs.s,t),r=cl(si.l,bs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new vt;vt.NAMES=Yu;var As=class extends ci{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ri=new oe,Ni=new oe,gl=new oe,Li=new oe,Zs=new oe,js=new oe,Gh=new oe,xl=new oe,vl=new oe,_l=new oe,yl=new St,bl=new St,Ml=new St,Hr=class i{constructor(e=new oe,t=new oe,n=new oe){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ri.subVectors(e,t),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ri.subVectors(s,t),Ni.subVectors(n,t),gl.subVectors(e,t);let a=ri.dot(ri),o=ri.dot(Ni),c=ri.dot(gl),l=Ni.dot(Ni),h=Ni.dot(gl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,m=(l*c-o*h)*p,U=(a*h-o*c)*p;return r.set(1-m-U,U,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Li.x),c.addScaledVector(a,Li.y),c.addScaledVector(o,Li.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return yl.setScalar(0),bl.setScalar(0),Ml.setScalar(0),yl.fromBufferAttribute(e,t),bl.fromBufferAttribute(e,n),Ml.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(yl,r.x),a.addScaledVector(bl,r.y),a.addScaledVector(Ml,r.z),a}static isFrontFacing(e,t,n,s){return ri.subVectors(n,t),Ni.subVectors(e,t),ri.cross(Ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ri.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Zs.subVectors(s,n),js.subVectors(r,n),xl.subVectors(e,n);let c=Zs.dot(xl),l=js.dot(xl);if(c<=0&&l<=0)return t.copy(n);vl.subVectors(e,s);let h=Zs.dot(vl),u=js.dot(vl);if(h>=0&&u<=h)return t.copy(s);let p=c*u-h*l;if(p<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Zs,a);_l.subVectors(e,r);let m=Zs.dot(_l),U=js.dot(_l);if(U>=0&&m<=U)return t.copy(r);let x=m*l-c*U;if(x<=0&&l>=0&&U<=0)return o=l/(l-U),t.copy(n).addScaledVector(js,o);let d=h*U-m*u;if(d<=0&&u-h>=0&&m-U>=0)return Gh.subVectors(r,s),o=(u-h)/(u-h+(m-U)),t.copy(s).addScaledVector(Gh,o);let f=1/(d+x+p);return a=x*f,o=p*f,t.copy(n).addScaledVector(Zs,a).addScaledVector(js,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xi=class{constructor(e=new oe(1/0,1/0,1/0),t=new oe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ka.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ka.copy(n.boundingBox)),ka.applyMatrix4(e.matrixWorld),this.union(ka)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(zr),$a.subVectors(this.max,zr),er.subVectors(e.a,zr),tr.subVectors(e.b,zr),nr.subVectors(e.c,zr),!Sl(im,er,tr,nr,$a)))return!1;Gi.subVectors(tr,er),Hi.subVectors(nr,tr),Ms.subVectors(er,nr);let t=[0,-Gi.z,Gi.y,0,-Hi.z,Hi.y,0,-Ms.z,Ms.y,Gi.z,0,-Gi.x,Hi.z,0,-Hi.x,Ms.z,0,-Ms.x,-Gi.y,Gi.x,0,-Hi.y,Hi.x,0,-Ms.y,Ms.x,0];return Sl(t,er,tr,nr,$a)?(Ya.crossVectors(Gi,Hi),t=[Ya.x,Ya.y,Ya.z],Sl(t,er,tr,nr,$a)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fi=[new oe,new oe,new oe,new oe,new oe,new oe,new oe,new oe],ai=new oe,ka=new Xi,er=new oe,tr=new oe,nr=new oe,Gi=new oe,Hi=new oe,Ms=new oe,zr=new oe,$a=new oe,Ya=new oe,Ss=new oe,im=[1,0,0,0,1,0,0,0,1];function Sl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ss.fromArray(i,r);let o=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),c=e.dot(Ss),l=t.dot(Ss),h=n.dot(Ss);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var jt=new oe,Va=new dt,sm=0,Rn=class extends bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ou,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=e!==void 0?hf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Va.fromBufferAttribute(this,t),Va.applyMatrix3(e),this.setXY(t,Va.x,Va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):GU(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):HU(e,this.array)}};var qr=class extends Rn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Qr=class extends Rn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pt=class extends Rn{constructor(e,t,n){super(new Float32Array(e),t,n)}},rm=new Xi,Dr=new oe,El=new oe,Vn=class{constructor(e=new oe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):rm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);let t=Dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Dr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(El.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(El)),this.expandByPoint(Dr.copy(e.center).sub(El))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},am=0,Xn=new Vt,wl=new ci,ir=new oe,Yn=new Xi,kr=new Xi,xi=new oe,Wa=new oe,Ba=new oe,Xt=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=da(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(YU(e)?Qr:qr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return wl.lookAt(e),wl.updateMatrix(),this.applyMatrix4(wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new oe(-1/0,-1/0,-1/0),new oe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wa.addVectors(this.boundingBox.min,Yn.min),Ba.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(Wa),this.boundingBox.expandByPoint(Ba)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new oe,1/0);return}if(e){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];kr.setFromBufferAttribute(o),this.morphTargetsRelative?(Wa.addVectors(Yn.min,kr.min),Ba.addVectors(Yn.max,kr.max),Yn.expandByPoint(Wa),Yn.expandByPoint(Ba)):(Yn.expandByPoint(kr.min),Yn.expandByPoint(kr.max))}Yn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)xi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)xi.fromBufferAttribute(o,l),c&&(ir.fromBufferAttribute(e,l),xi.add(ir)),s=Math.max(s,n.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new oe,c[F]=new oe;let h=new oe,u=new oe,p=new oe,m=new dt,U=new dt,x=new dt,d=new oe,f=new oe;function _(F,N,D){l[F]=l[N]=l[D]=1,h.fromBufferAttribute(n,F),u.fromBufferAttribute(n,N),p.fromBufferAttribute(n,D),m.fromBufferAttribute(r,F),U.fromBufferAttribute(r,N),x.fromBufferAttribute(r,D),u.sub(h),p.sub(h),U.sub(m),x.sub(m);let $=1/(U.x*x.y-x.x*U.y);isFinite($)&&(d.copy(u).multiplyScalar(x.y).addScaledVector(p,-U.y).multiplyScalar($),f.copy(p).multiplyScalar(U.x).addScaledVector(u,-x.x).multiplyScalar($),o[F].add(d),o[N].add(d),o[D].add(d),c[F].add(f),c[N].add(f),c[D].add(f))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let F=0,N=b.length;F<N;++F){let D=b[F],$=D.start,S=D.count;for(let E=$,R=Math.min(e.count,$+S);E<R;E+=3)_(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let v=new oe,T=new oe,y=new oe,g=new oe;function M(F){y.fromBufferAttribute(s,F),g.copy(y);let N=o[F];v.copy(N),v.sub(y.multiplyScalar(y.dot(N))).normalize(),v.lengthSq()===0&&(Math.abs(g.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(g,v).normalize()),T.crossVectors(g,N);let $=T.dot(c[F])<0?-1:1;a.setXYZW(F,v.x,v.y,v.z,$)}for(let F=0,N=n.count;F<N;++F)l[F]&&M(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Rn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new oe,r=new oe,a=new oe,o=new oe,c=new oe,l=new oe,h=new oe,u=new oe;if(e)for(let p=0,m=e.count;p<m;p+=3){let U=e.getX(p+0),x=e.getX(p+1),d=e.getX(p+2);s.fromBufferAttribute(t,U),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,d),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,U),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,d),o.add(h),c.add(h),l.add(h),n.setXYZ(U,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xi.fromBufferAttribute(e,t),xi.normalize(),e.setXYZ(t,xi.x,xi.y,xi.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,p=new l.constructor(c.length*h),m=0,U=0;for(let x=0,d=c.length;x<d;x++){o.isInterleavedBufferAttribute?m=c[x]*o.data.stride+o.offset:m=c[x]*h;for(let f=0;f<h;f++)p[U++]=l[m++]}return new Rn(p,h,u)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let p=l[h],m=e(p,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,p=l.length;u<p;u++){let m=l[u];h.push(m.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let p=0,m=u.length;p<m;p++)h.push(u[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Tl=new oe,om=new oe,cm=new pt,oi=class{constructor(e=new oe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Tl.subVectors(n,t).cross(om.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Tl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cm.getNormalMatrix(e),s=this.coplanarPoint(Tl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lm=0,Ji=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=da(),this.name="",this.type="Material",this.blending=xr,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$l,this.blendDst=ns,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ho,this.stencilZFail=ho,this.stencilZPass=ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ft(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new oi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Pi=new oe,Al=new oe,Ga=new oe,Ha=new oe,Kr=class{constructor(e=new oe,t=new oe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Al.copy(e).add(t).multiplyScalar(.5),Ga.copy(t).sub(e).normalize(),Ha.copy(this.origin).sub(Al);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ga),o=Ha.dot(this.direction),c=-Ha.dot(Ga),l=Ha.lengthSq(),h=Math.abs(1-a*a),u,p,m,U;if(h>0)if(u=a*c-o,p=a*o-c,U=r*h,u>=0)if(p>=-U)if(p<=U){let x=1/h;u*=x,p*=x,m=u*(u+a*p+2*o)+p*(a*u+p+2*c)+l}else p=r,u=Math.max(0,-(a*p+o)),m=-u*u+p*(p+2*c)+l;else p=-r,u=Math.max(0,-(a*p+o)),m=-u*u+p*(p+2*c)+l;else p<=-U?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+p*(p+2*c)+l):p<=U?(u=0,p=Math.min(Math.max(-r,-c),r),m=p*(p+2*c)+l):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+p*(p+2*c)+l);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),m=-u*u+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Al).addScaledVector(Ga,p),m}intersectSphere(e,t){if(e.radius<0)return null;Pi.subVectors(e.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-p.z)*u,c=(e.max.z-p.z)*u):(o=(e.max.z-p.z)*u,c=(e.min.z-p.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,p=e.y-a.y,m=e.z-a.z,U=t.x-a.x,x=t.y-a.y,d=t.z-a.z,f=n.x-a.x,_=n.y-a.y,b=n.z-a.z,v=Math.abs(c),T=Math.abs(l),y=Math.abs(h),g,M,F,N,D,$,S,E,R,C,w,I;if(v>=T&&v>=y?(F=c,$=u,R=U,I=f,c>=0?(g=l,M=h,N=p,D=m,S=x,E=d,C=_,w=b):(g=h,M=l,N=m,D=p,S=d,E=x,C=b,w=_)):T>=y?(F=l,$=p,R=x,I=_,l>=0?(g=h,M=c,N=m,D=u,S=d,E=U,C=b,w=f):(g=c,M=h,N=u,D=m,S=U,E=d,C=f,w=b)):(F=h,$=m,R=d,I=b,h>=0?(g=c,M=l,N=u,D=p,S=U,E=x,C=f,w=_):(g=l,M=c,N=p,D=u,S=x,E=U,C=_,w=f)),F===0)return null;let P=g/F,z=M/F,X=1/F,B=N-P*$,ee=D-z*$,W=S-P*R,Q=E-z*R,se=C-P*I,ae=w-z*I,Z=se*Q-ae*W,Me=B*ae-ee*se,Ae=W*ee-Q*B;if(s){if(Z<0||Me<0||Ae<0)return null}else if((Z<0||Me<0||Ae<0)&&(Z>0||Me>0||Ae>0))return null;let xe=Z+Me+Ae;if(xe===0)return null;let Te=X*(Z*$+Me*R+Ae*I);return(xe>0?Te<0:Te>0)?null:this.at(Te/xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dr=class extends Ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hh=new Vt,Es=new Kr,qa=new Vn,qh=new oe,Qa=new oe,Ka=new oe,Xa=new oe,Qh=new oe,Kh=new oe,Xh=new oe,Ja=new dt,Za=new dt,ja=new dt,Il=new St,eo=new St,Jh=new oe,to=new oe,Bt=class extends ci{constructor(e=new Xt,t=new dr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){eo.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(Il.fromBufferAttribute(a[l],t),o?eo.addScaledVector(Il,u):eo.addScaledVector(Il.sub(n),u))}n.add(eo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(r),Es.copy(e.ray).recast(e.near),!(qa.containsPoint(Es.origin)===!1&&(Es.intersectSphere(qa,qh)===null||Es.origin.distanceToSquared(qh)>(e.far-e.near)**2))&&(Hh.copy(r).invert(),Es.copy(e.ray).applyMatrix4(Hh),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let U=0,x=p.length;U<x;U++){let d=p[U],f=a[d.materialIndex],_=Math.max(d.start,m.start),b=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let v=_,T=b;v<T;v+=3){let y=o.getX(v),g=o.getX(v+1),M=o.getX(v+2);s=no(this,f,e,n,l,h,u,y,g,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let U=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let d=U,f=x;d<f;d+=3){let _=o.getX(d),b=o.getX(d+1),v=o.getX(d+2);s=no(this,a,e,n,l,h,u,_,b,v),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let U=0,x=p.length;U<x;U++){let d=p[U],f=a[d.materialIndex],_=Math.max(d.start,m.start),b=Math.min(c.count,Math.min(d.start+d.count,m.start+m.count));for(let v=_,T=b;v<T;v+=3){let y=v,g=v+1,M=v+2;s=no(this,f,e,n,l,h,u,y,g,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let U=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let d=U,f=x;d<f;d+=3){let _=d,b=d+1,v=d+2;s=no(this,a,e,n,l,h,u,_,b,v),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function fm(i,e,t,n,s,r,a,o){let c;if(e.side===pn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ts,o),c===null)return null;to.copy(o),to.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(to);return l<t.near||l>t.far?null:{distance:l,point:to.clone(),object:i}}function no(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Qa),i.getVertexAttribute("position",c,Ka),i.getVertexAttribute("position",l,Xa);let h=fm(i,e,t,n,Qa,Ka,Xa,Jh);if(h){let u=new oe;Hr.getBarycoord(Jh,Qa,Ka,Xa,u),s&&(i.getVertexAttribute("uv",o,Ja),i.getVertexAttribute("uv",c,Za),i.getVertexAttribute("uv",l,ja),h.uv=new dt().addScaledVector(Ja,u.x).addScaledVector(Za,u.y).addScaledVector(ja,u.z)),r&&(i.getVertexAttribute("uv1",o,Ja),i.getVertexAttribute("uv1",c,Za),i.getVertexAttribute("uv1",l,ja),h.uv1=new dt().addScaledVector(Ja,u.x).addScaledVector(Za,u.y).addScaledVector(ja,u.z)),a&&(i.getVertexAttribute("normal",o,Qh),i.getVertexAttribute("normal",c,Kh),i.getVertexAttribute("normal",l,Xh),h.normal=new oe().addScaledVector(Qh,u.x).addScaledVector(Kh,u.y).addScaledVector(Xh,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:c,c:l,normal:new oe,materialIndex:0};Hr.getNormal(Qa,Ka,Xa,p.normal),h.face=p,h.barycoord=u}return h}var pr=class extends Pn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Qt,h=Qt,u,p){super(null,a,o,c,l,h,s,r,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jn=class extends Rn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var ws=new Vn,hm=new dt(.5,.5),io=new oe,Is=class{constructor(e=new oi,t=new oi,n=new oi,s=new oi,r=new oi,a=new oi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],p=r[6],m=r[7],U=r[8],x=r[9],d=r[10],f=r[11],_=r[12],b=r[13],v=r[14],T=r[15];if(s[0].setComponents(l-a,m-h,f-U,T-_).normalize(),s[1].setComponents(l+a,m+h,f+U,T+_).normalize(),s[2].setComponents(l+o,m+u,f+x,T+b).normalize(),s[3].setComponents(l-o,m-u,f-x,T-b).normalize(),n)s[4].setComponents(c,p,d,v).normalize(),s[5].setComponents(l-c,m-p,f-d,T-v).normalize();else if(s[4].setComponents(l-c,m-p,f-d,T-v).normalize(),t===Zn)s[5].setComponents(l+c,m+p,f+d,T+v).normalize();else if(t===Vr)s[5].setComponents(c,p,d,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){ws.center.set(0,0,0);let t=hm.distanceTo(e.center);return ws.radius=.7071067811865476+t,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(io.x=s.normal.x>0?e.max.x:e.min.x,io.y=s.normal.y>0?e.max.y:e.min.y,io.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(io)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zh=new Vt,Eo=class i{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Zh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Is),n[s].setFromProjectionMatrix(Zh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Is),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var wo=class extends Ji{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jh=new Vt,Fl=new Kr,so=new Vn,ro=new oe,Rs=class extends ci{constructor(e=new Xt,t=new wo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(s),so.radius+=r,e.ray.intersectsSphere(so)===!1)return;jh.copy(s).invert(),Fl.copy(e.ray).applyMatrix4(jh);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let p=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let U=p,x=m;U<x;U++){let d=l.getX(U);ro.fromBufferAttribute(u,d),eu(ro,d,c,s,e,t,this)}}else{let p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let U=p,x=m;U<x;U++)ro.fromBufferAttribute(u,U),eu(ro,U,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function eu(i,e,t,n,s,r,a){let o=Fl.distanceSqToPoint(i);if(o<t){let c=new oe;Fl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Xr=class extends Pn{constructor(e=[],t=Di,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var zi=class extends Pn{constructor(e,t,n=fi,s,r,a,o=Qt,c=Qt,l,h=yi,u=1){if(h!==yi&&h!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Jr=class extends zi{constructor(e,t=fi,n=Di,s,r,a=Qt,o=Qt,c,l=yi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Zr=class extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ur=class i extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],p=0,m=0;U("z","y","x",-1,-1,n,t,e,a,r,0),U("z","y","x",1,-1,n,t,-e,a,r,1),U("x","z","y",1,1,e,n,t,s,a,2),U("x","z","y",1,-1,e,n,-t,s,a,3),U("x","y","z",1,-1,e,t,n,s,r,4),U("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(u,2));function U(x,d,f,_,b,v,T,y,g,M,F){let N=v/g,D=T/M,$=v/2,S=T/2,E=y/2,R=g+1,C=M+1,w=0,I=0,P=new oe;for(let z=0;z<C;z++){let X=z*D-S;for(let B=0;B<R;B++){let ee=B*N-$;P[x]=ee*_,P[d]=X*b,P[f]=E,l.push(P.x,P.y,P.z),P[x]=0,P[d]=0,P[f]=y>0?1:-1,h.push(P.x,P.y,P.z),u.push(B/g),u.push(1-z/M),w+=1}}for(let z=0;z<M;z++)for(let X=0;X<g;X++){let B=p+X+R*z,ee=p+X+R*(z+1),W=p+(X+1)+R*(z+1),Q=p+(X+1)+R*z;c.push(B,ee,Q),c.push(ee,W,Q),I+=6}o.addGroup(m,I,F),m+=I,p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Cs=class i extends Xt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],m=[],U=0,x=[],d=n/2,f=0;_(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Pt(u,3)),this.setAttribute("normal",new Pt(p,3)),this.setAttribute("uv",new Pt(m,2));function _(){let v=new oe,T=new oe,y=0,g=(t-e)/n;for(let M=0;M<=r;M++){let F=[],N=M/r,D=N*(t-e)+e;for(let $=0;$<=s;$++){let S=$/s,E=S*c+o,R=Math.sin(E),C=Math.cos(E);T.x=D*R,T.y=-N*n+d,T.z=D*C,u.push(T.x,T.y,T.z),v.set(R,g,C).normalize(),p.push(v.x,v.y,v.z),m.push(S,1-N),F.push(U++)}x.push(F)}for(let M=0;M<s;M++)for(let F=0;F<r;F++){let N=x[F][M],D=x[F+1][M],$=x[F+1][M+1],S=x[F][M+1];(e>0||F!==0)&&(h.push(N,D,S),y+=3),(t>0||F!==r-1)&&(h.push(D,$,S),y+=3)}l.addGroup(f,y,0),f+=y}function b(v){let T=U,y=new dt,g=new oe,M=0,F=v===!0?e:t,N=v===!0?1:-1;for(let $=1;$<=s;$++)u.push(0,d*N,0),p.push(0,N,0),m.push(.5,.5),U++;let D=U;for(let $=0;$<=s;$++){let E=$/s*c+o,R=Math.cos(E),C=Math.sin(E);g.x=F*C,g.y=d*N,g.z=F*R,u.push(g.x,g.y,g.z),p.push(0,N,0),y.x=R*.5+.5,y.y=C*.5*N+.5,m.push(y.x,y.y),U++}for(let $=0;$<s;$++){let S=T+$,E=D+$;v===!0?h.push(E,E+1,S):h.push(E+1,E,S),M+=3}l.addGroup(f,M,v===!0?1:2),f+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jr=class i extends Cs{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},To=class i extends Xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Pt(r,3)),this.setAttribute("normal",new Pt(r.slice(),3)),this.setAttribute("uv",new Pt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new oe,v=new oe,T=new oe;for(let y=0;y<t.length;y+=3)m(t[y+0],b),m(t[y+1],v),m(t[y+2],T),c(b,v,T,_)}function c(_,b,v,T){let y=T+1,g=[];for(let M=0;M<=y;M++){g[M]=[];let F=_.clone().lerp(v,M/y),N=b.clone().lerp(v,M/y),D=y-M;for(let $=0;$<=D;$++)$===0&&M===y?g[M][$]=F:g[M][$]=F.clone().lerp(N,$/D)}for(let M=0;M<y;M++)for(let F=0;F<2*(y-M)-1;F++){let N=Math.floor(F/2);F%2===0?(p(g[M][N+1]),p(g[M+1][N]),p(g[M][N])):(p(g[M][N+1]),p(g[M+1][N+1]),p(g[M+1][N]))}}function l(_){let b=new oe;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(_),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){let _=new oe;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let v=d(_)/2/Math.PI+.5,T=f(_)/Math.PI+.5;a.push(v,1-T)}U(),u()}function u(){for(let _=0;_<a.length;_+=6){let b=a[_+0],v=a[_+2],T=a[_+4],y=Math.max(b,v,T),g=Math.min(b,v,T);y>.9&&g<.1&&(b<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function m(_,b){let v=_*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function U(){let _=new oe,b=new oe,v=new oe,T=new oe,y=new dt,g=new dt,M=new dt;for(let F=0,N=0;F<r.length;F+=9,N+=6){_.set(r[F+0],r[F+1],r[F+2]),b.set(r[F+3],r[F+4],r[F+5]),v.set(r[F+6],r[F+7],r[F+8]),y.set(a[N+0],a[N+1]),g.set(a[N+2],a[N+3]),M.set(a[N+4],a[N+5]),T.copy(_).add(b).add(v).divideScalar(3);let D=d(T);x(y,N+0,_,D),x(g,N+2,b,D),x(M,N+4,v,D)}}function x(_,b,v,T){T<0&&_.x===1&&(a[b]=_.x-1),v.x===0&&v.z===0&&(a[b]=T/2/Math.PI+.5)}function d(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ea=class i extends To{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var yn=class i extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,p=t/c,m=[],U=[],x=[],d=[];for(let f=0;f<h;f++){let _=f*p-a;for(let b=0;b<l;b++){let v=b*u-r;U.push(v,-_,0),x.push(0,0,1),d.push(b/o),d.push(1-f/c)}}for(let f=0;f<c;f++)for(let _=0;_<o;_++){let b=_+l*f,v=_+l*(f+1),T=_+1+l*(f+1),y=_+1+l*f;m.push(b,v,y),m.push(v,T,y)}this.setIndex(m),this.setAttribute("position",new Pt(U,3)),this.setAttribute("normal",new Pt(x,3)),this.setAttribute("uv",new Pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ta=class i extends Xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new oe,p=new oe,m=[],U=[],x=[],d=[];for(let f=0;f<=n;f++){let _=[],b=f/n,v=a+b*o,T=e*Math.cos(v),y=Math.sqrt(e*e-T*T),g=0;f===0&&a===0?g=.5/t:f===n&&c===Math.PI&&(g=-.5/t);for(let M=0;M<=t;M++){let F=M/t,N=s+F*r;u.x=-y*Math.cos(N),u.y=T,u.z=y*Math.sin(N),U.push(u.x,u.y,u.z),p.copy(u).normalize(),x.push(p.x,p.y,p.z),d.push(F+g,1-b),_.push(l++)}h.push(_)}for(let f=0;f<n;f++)for(let _=0;_<t;_++){let b=h[f][_+1],v=h[f][_],T=h[f+1][_],y=h[f+1][_+1];(f!==0||a>0)&&m.push(b,v,y),(f!==n-1||c<Math.PI)&&m.push(v,T,y)}this.setIndex(m),this.setAttribute("position",new Pt(U,3)),this.setAttribute("normal",new Pt(x,3)),this.setAttribute("uv",new Pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(tu(s))s.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(tu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=Ds(i[t]);for(let s in n)e[s]=n[s]}return e}function tu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function um(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var Vu={clone:Ds,merge:bn},dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends Ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dm,this.fragmentShader=pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=um(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new oe().fromArray(s.value);break;case"v4":this.uniforms[n].value=new St().fromArray(s.value);break;case"m3":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ao=class extends Wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Io=class extends Ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ro=class extends Ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function sr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ao(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Co=class extends Zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cl,endingEnd:Cl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nl:r=e,o=2*t-n;break;case Ll:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Nl:a=e,c=2*n-t;break;case Ll:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,m=this._weightNext,U=(n-t)/(s-t),x=U*U,d=x*U,f=-p*d+2*p*x-p*U,_=(1+p)*d+(-1.5-2*p)*x+(-.5+p)*U+1,b=(-1-m)*d+(1.5+m)*x+.5*U,v=m*d-m*x;for(let T=0;T!==o;++T)r[T]=f*a[h+T]+_*a[l+T]+b*a[c+T]+v*a[u+T];return r}},No=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let p=0;p!==o;++p)r[p]=a[l+p]*u+a[c+p]*h;return r}},Lo=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fo=class extends Zi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let U=(n-t)/(s-t),x=1-U;for(let d=0;d!==o;++d)r[d]=a[l+d]*x+a[c+d]*U;return r}let p=o*2,m=e-1;for(let U=0;U!==o;++U){let x=a[l+U],d=a[c+U],f=m*p+U*2,_=u[f],b=u[f+1],v=e*p+U*2,T=h[v],y=h[v+1],g=mm(n,t,_,T,s);r[U]=Wu(g,x,b,y,d)}return r}};function Wu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Um(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function mm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Wu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Um(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sr(t,this.TimeBufferType),this.values=sr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sr(e.times,Array),values:sr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ao(e.settings)&&(n.settings={inTangents:sr(e.settings.inTangents,Array),outTangents:sr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $r:t=this.InterpolantFactoryMethodDiscrete;break;case yo:t=this.InterpolantFactoryMethodLinear;break;case fo:t=this.InterpolantFactoryMethodSmooth;break;case Rl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ft("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $r;case this.InterpolantFactoryMethodLinear:return yo;case this.InterpolantFactoryMethodSmooth:return fo;case this.InterpolantFactoryMethodBezier:return Rl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ao(this.settings)&&(nu(this.settings.inTangents,e),nu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ao(this.settings)&&(iu(this.settings.inTangents,e),iu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){ct("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ct("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&WU(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ct("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,p=u-n,m=u+n;for(let U=0;U!==n;++U){let x=t[u+U];if(x!==t[p+U]||x!==t[m+U]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,p=a*n;for(let m=0;m!==n;++m)t[p+m]=t[u+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ao(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function nu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function iu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=yo;var ji=class extends Wn{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=$r;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Po.prototype.ValueTypeName="color";var Oo=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Oo.prototype.ValueTypeName="number";var zo=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Mi.slerpFlat(r,0,a,l-o,a,l,c);return r}},na=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Wn{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=$r;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Do.prototype.ValueTypeName="vector";var ko=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=l.length;u<p;u+=2){let m=l[u],U=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return U}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bu=new ko,$o=class{constructor(e){this.manager=e!==void 0?e:Bu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};$o.DEFAULT_MATERIAL_NAME="__DEFAULT";var oo=new oe,co=new Mi,vi=new oe,ia=class extends ci{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(oo,co,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,co,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(oo,co,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oo,co,vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qi=new oe,su=new dt,ru=new dt,dn=class extends ia{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ol*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bo*2*Math.atan(Math.tan(ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,su,ru),t.subVectors(ru,su)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ol*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Yo=class extends ia{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ei=class extends Xt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var rr=-90,ar=1,mr=class extends ci{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(rr,ar,e,t);s.layers=this.layers,this.add(s);let r=new dn(rr,ar,e,t);r.layers=this.layers,this.add(r);let a=new dn(rr,ar,e,t);a.layers=this.layers,this.add(a);let o=new dn(rr,ar,e,t);o.layers=this.layers,this.add(o);let c=new dn(rr,ar,e,t);c.layers=this.layers,this.add(c);let l=new dn(rr,ar,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),U=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,p,m),e.xr.enabled=U,n.texture.needsPMREMUpdate=!0}},Vo=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var df="\\[\\]\\.:\\/",gm=new RegExp("["+df+"]","g"),pf="[^"+df+"]",xm="[^"+df.replace("\\.","")+"]",vm=/((?:WC+[\/:])*)/.source.replace("WC",pf),_m=/(WCOD+)?/.source.replace("WCOD",xm),ym=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pf),bm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pf),Mm=new RegExp("^"+vm+_m+ym+bm+"$"),Sm=["material","materials","bones","map"],lo=["__proto__","constructor","prototype"],Pl=class{constructor(e,t,n){let s=n||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gm,"")}static parseTrackName(e){let t=Mm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(lo.includes(n)||lo.includes(t.objectIndex)||lo.includes(s)||lo.includes(r)){ct("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ct("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=Pl;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ny=new Float32Array(1);var _f=class _f{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};_f.prototype.isMatrix2=!0;var Ol=_f;function Uf(i,e,t,n){let s=Em(n);switch(t){case tf:return i*e;case sf:return i*e/s.components*s.byteLength;case Qo:return i*e/s.components*s.byteLength;case ss:return i*e*2/s.components*s.byteLength;case Ko:return i*e*2/s.components*s.byteLength;case nf:return i*e*3/s.components*s.byteLength;case Cn:return i*e*4/s.components*s.byteLength;case Xo:return i*e*4/s.components*s.byteLength;case oa:case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case la:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:case ec:return Math.max(i,16)*Math.max(e,8)/4;case Jo:case jo:return Math.max(i,8)*Math.max(e,8)/2;case tc:case nc:case sc:case rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ic:case ha:case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _c:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yc:case bc:case Mc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Sc:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ua:case wc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Em(i){switch(i){case Bn:case Jl:return{byteLength:1,components:1};case vr:case Zl:case Gn:return{byteLength:2,components:1};case Ho:case qo:return{byteLength:2,components:4};case fi:case Go:case ti:return{byteLength:4,components:1};case jl:case ef:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ud(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Tm(i){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,p=h.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,h,u),c.onUploadCallback();let U;if(h instanceof Float32Array)U=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)U=i.HALF_FLOAT;else if(h instanceof Uint16Array)U=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)U=i.SHORT;else if(h instanceof Uint32Array)U=i.UNSIGNED_INT;else if(h instanceof Int32Array)U=i.INT;else if(h instanceof Int8Array)U=i.BYTE;else if(h instanceof Uint8Array)U=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)U=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:U,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:p}}function n(c,l,h){let u=l.array,p=l.updateRanges;if(i.bindBuffer(h,c),p.length===0)i.bufferSubData(h,0,u);else{p.sort(s);let m=0;for(let U=1;U<p.length;U++){let x=p[m],d=p[U];d.start<=x.start+x.count+1?x.count=Math.max(x.count,d.start+d.count-x.start):(++m,p[m]=d)}p.length=m+1;for(let U=0,x=p.length;U<x;U++){let d=p[U];i.bufferSubData(h,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var Am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Im=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Om=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,zm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$m=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ym=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Vm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Jm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Zm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",sg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,og=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,vg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,_g=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Eg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,wg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ig=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,zg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,i1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,f1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,h1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,u1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,d1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,p1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,U1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,g1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,y1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,b1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,M1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,S1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,E1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,w1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,F1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,P1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,O1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Y1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,V1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,B1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,H1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Q1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,K1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,X1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Z1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,e2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t2=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,n2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,i2=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,s2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,r2=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,a2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,_t={alphahash_fragment:Am,alphahash_pars_fragment:Im,alphamap_fragment:Rm,alphamap_pars_fragment:Cm,alphatest_fragment:Nm,alphatest_pars_fragment:Lm,aomap_fragment:Fm,aomap_pars_fragment:Pm,batching_pars_vertex:Om,batching_vertex:zm,begin_vertex:Dm,beginnormal_vertex:km,bsdfs:$m,iridescence_fragment:Ym,bumpmap_pars_fragment:Vm,clipping_planes_fragment:Wm,clipping_planes_pars_fragment:Bm,clipping_planes_pars_vertex:Gm,clipping_planes_vertex:Hm,color_fragment:qm,color_pars_fragment:Qm,color_pars_vertex:Km,color_vertex:Xm,common:Jm,defaultnormal_vertex:Zm,displacementmap_pars_vertex:jm,displacementmap_vertex:eg,emissivemap_fragment:tg,emissivemap_pars_fragment:ng,colorspace_fragment:ig,colorspace_pars_fragment:sg,envmap_fragment:rg,envmap_common_pars_fragment:ag,envmap_pars_fragment:og,envmap_pars_vertex:cg,envmap_physical_pars_fragment:vg,envmap_vertex:lg,fog_vertex:fg,fog_pars_vertex:hg,fog_fragment:ug,fog_pars_fragment:dg,gradientmap_pars_fragment:pg,lightmap_pars_fragment:Ug,lights_lambert_fragment:mg,lights_lambert_pars_fragment:gg,lights_pars_begin:xg,lights_toon_fragment:_g,lights_toon_pars_fragment:yg,lights_phong_fragment:bg,lights_phong_pars_fragment:Mg,lights_physical_fragment:Sg,lights_physical_pars_fragment:Eg,lights_fragment_begin:wg,lights_fragment_maps:Tg,lights_fragment_end:Ag,lightprobes_pars_fragment:Ig,logdepthbuf_fragment:Rg,logdepthbuf_pars_fragment:Cg,logdepthbuf_pars_vertex:Ng,logdepthbuf_vertex:Lg,map_fragment:Fg,map_pars_fragment:Pg,map_particle_fragment:Og,map_particle_pars_fragment:zg,metalnessmap_fragment:Dg,metalnessmap_pars_fragment:kg,morphinstance_vertex:$g,morphcolor_vertex:Yg,morphnormal_vertex:Vg,morphtarget_pars_vertex:Wg,morphtarget_vertex:Bg,normal_fragment_begin:Gg,normal_fragment_maps:Hg,normal_pars_fragment:qg,normal_pars_vertex:Qg,normal_vertex:Kg,normalmap_pars_fragment:Xg,clearcoat_normal_fragment_begin:Jg,clearcoat_normal_fragment_maps:Zg,clearcoat_pars_fragment:jg,iridescence_pars_fragment:e1,opaque_fragment:t1,packing:n1,premultiplied_alpha_fragment:i1,project_vertex:s1,dithering_fragment:r1,dithering_pars_fragment:a1,roughnessmap_fragment:o1,roughnessmap_pars_fragment:c1,shadowmap_pars_fragment:l1,shadowmap_pars_vertex:f1,shadowmap_vertex:h1,shadowmask_pars_fragment:u1,skinbase_vertex:d1,skinning_pars_vertex:p1,skinning_vertex:U1,skinnormal_vertex:m1,specularmap_fragment:g1,specularmap_pars_fragment:x1,tonemapping_fragment:v1,tonemapping_pars_fragment:_1,transmission_fragment:y1,transmission_pars_fragment:b1,uv_pars_fragment:M1,uv_pars_vertex:S1,uv_vertex:E1,worldpos_vertex:w1,background_vert:T1,background_frag:A1,backgroundCube_vert:I1,backgroundCube_frag:R1,cube_vert:C1,cube_frag:N1,depth_vert:L1,depth_frag:F1,distance_vert:P1,distance_frag:O1,equirect_vert:z1,equirect_frag:D1,linedashed_vert:k1,linedashed_frag:$1,meshbasic_vert:Y1,meshbasic_frag:V1,meshlambert_vert:W1,meshlambert_frag:B1,meshmatcap_vert:G1,meshmatcap_frag:H1,meshnormal_vert:q1,meshnormal_frag:Q1,meshphong_vert:K1,meshphong_frag:X1,meshphysical_vert:J1,meshphysical_frag:Z1,meshtoon_vert:j1,meshtoon_frag:e2,points_vert:t2,points_frag:n2,shadow_vert:i2,shadow_frag:s2,sprite_vert:r2,sprite_frag:a2},ma=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Xr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ur(5,5,5),r=new Wt({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Ns});r.uniforms.tEquirect.value=t;let a=new Bt(s,r),o=t.minFilter;return t.minFilter===li&&(t.minFilter=rn),new mr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Rc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new mr(1,10,null),this._boxMesh=new Bt(new Ur(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Di||e.mapping===is?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cc(i,e,t){return new ma(i,{minFilter:li,generateMipmaps:e,type:Gn,colorSpace:Ts,depthBuffer:t})}function yr(i,e,t){return new Wt({name:i,uniforms:e,vertexShader:_t.cube_vert,fragmentShader:t,side:pn,blending:Ns,depthTest:!1,depthWrite:!1})}function Gu(i){return yr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Hu(i){return yr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var o2=256,qu=256,c2=512,Mf=class{constructor(e){this._cubeMapGenerator=new Rc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Tc(6/r),16),o2),o=Math.min(2*a,qu),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Cc(a,!1,!1),n.texture.minFilter=rn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=l2());let p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(u.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Di||e.mapping===is?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Tc(s),qu),c2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function l2(){return yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var We={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},Ti={basic:{uniforms:bn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:bn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:bn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:bn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:bn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new vt(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:bn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:bn([We.points,We.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:bn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:bn([We.common,We.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:bn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:bn([We.sprite,We.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:bn([We.common,We.displacementmap,{referencePosition:{value:new oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:bn([We.lights,We.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Ti.physical={uniforms:bn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var Ac={r:0,b:0,g:0},f2=new Vt,dd=new pt;dd.set(-1,0,0,0,1,0,0,0,1);function h2(i,e,t,n,s,r){let a=new vt(0),o=s===!0?0:1,c,l,h=null,u=0,p=null,m=new WeakMap,U=null;function x(T){let y=T.isScene===!0?T.background:null;if(y&&y.isTexture){let g=y.mapping;(g===Di||g===is||g===ra||g===aa)&&T.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=d(T):y=e.get(y)}return y}function d(T){let y=T.background,g=m.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(T,g));let M=T.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==M){let F=y.image;if(!(F&&(y.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;U===null&&(U=new Mf(i)),g.renderTarget=U.fromTexture(y,M,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function f(T){let y=!1,g=x(T);g===null?b(a,o):g&&g.isColor&&(b(g,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(T,y){let g=x(y);g&&g.isCubeTexture?(l===void 0&&(l=new Bt(new Ur(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Ds(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,F,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(f2.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(dd),l.material.toneMapped=wt.getTransfer(g.colorSpace)!==Lt,(h!==g||u!==g.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,p=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new Bt(new yn(2,2),new Wt({name:"BackgroundMaterial",uniforms:Ds(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=wt.getTransfer(g.colorSpace)!==Lt,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,p=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function b(T,y){T.getRGB(Ac,uf(i)),t.buffers.color.setClear(Ac.r,Ac.g,Ac.b,y,r)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,U!==null&&(U.dispose(),U=null)}return{getClearColor:function(){return a},setClearColor:function(T,y=1){a.set(T),o=y,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,b(a,o)},render:f,addToRenderList:_,dispose:v}}function u2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(D,$,S,E,R){let C=!1,w=u(D,E,S,$);r!==w&&(r=w,l(r.object)),C=m(D,E,S,R),C&&U(D,E,S,R),R!==null&&e.update(R,i.ELEMENT_ARRAY_BUFFER),(C||a)&&(a=!1,v(D,$,S,E),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,$,S,E){let R=E.wireframe===!0,C=n[$.id];C===void 0&&(C={},n[$.id]=C);let w=D.isInstancedMesh===!0?D.id:0,I=C[w];I===void 0&&(I={},C[w]=I);let P=I[S.id];P===void 0&&(P={},I[S.id]=P);let z=P[R];return z===void 0&&(z=p(c()),P[R]=z),z}function p(D){let $=[],S=[],E=[];for(let R=0;R<t;R++)$[R]=0,S[R]=0,E[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:S,attributeDivisors:E,object:D,attributes:{},index:null}}function m(D,$,S,E){let R=r.attributes,C=$.attributes,w=0,I=S.getAttributes();for(let P in I)if(I[P].location>=0){let X=R[P],B=C[P];if(B===void 0&&(P==="instanceMatrix"&&D.instanceMatrix&&(B=D.instanceMatrix),P==="instanceColor"&&D.instanceColor&&(B=D.instanceColor)),X===void 0||X.attribute!==B||B&&X.data!==B.data)return!0;w++}return r.attributesNum!==w||r.index!==E}function U(D,$,S,E){let R={},C=$.attributes,w=0,I=S.getAttributes();for(let P in I)if(I[P].location>=0){let X=C[P];X===void 0&&(P==="instanceMatrix"&&D.instanceMatrix&&(X=D.instanceMatrix),P==="instanceColor"&&D.instanceColor&&(X=D.instanceColor));let B={};B.attribute=X,X&&X.data&&(B.data=X.data),R[P]=B,w++}r.attributes=R,r.attributesNum=w,r.index=E}function x(){let D=r.newAttributes;for(let $=0,S=D.length;$<S;$++)D[$]=0}function d(D){f(D,0)}function f(D,$){let S=r.newAttributes,E=r.enabledAttributes,R=r.attributeDivisors;S[D]=1,E[D]===0&&(i.enableVertexAttribArray(D),E[D]=1),R[D]!==$&&(i.vertexAttribDivisor(D,$),R[D]=$)}function _(){let D=r.newAttributes,$=r.enabledAttributes;for(let S=0,E=$.length;S<E;S++)$[S]!==D[S]&&(i.disableVertexAttribArray(S),$[S]=0)}function b(D,$,S,E,R,C,w){w===!0?i.vertexAttribIPointer(D,$,S,R,C):i.vertexAttribPointer(D,$,S,E,R,C)}function v(D,$,S,E){x();let R=E.attributes,C=S.getAttributes(),w=$.defaultAttributeValues;for(let I in C){let P=C[I];if(P.location>=0){let z=R[I];if(z===void 0&&(I==="instanceMatrix"&&D.instanceMatrix&&(z=D.instanceMatrix),I==="instanceColor"&&D.instanceColor&&(z=D.instanceColor)),z!==void 0){let X=z.normalized,B=z.itemSize,ee=e.get(z);if(ee===void 0)continue;let W=ee.buffer,Q=ee.type,se=ee.bytesPerElement,ae=Q===i.INT||Q===i.UNSIGNED_INT||z.gpuType===Go;if(z.isInterleavedBufferAttribute){let Z=z.data,Me=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,Ae=z.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let xe=0;xe<P.locationSize;xe++)f(P.location+xe,Z.meshPerAttribute);D.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let xe=0;xe<P.locationSize;xe++)d(P.location+xe);i.bindBuffer(i.ARRAY_BUFFER,W);for(let xe=0;xe<P.locationSize;xe++)b(P.location+xe,B/P.locationSize,Q,X,Me*se,(Ae+B/P.locationSize*xe)*se,ae)}else{if(z.isInstancedBufferAttribute){for(let Z=0;Z<P.locationSize;Z++)f(P.location+Z,z.meshPerAttribute);D.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let Z=0;Z<P.locationSize;Z++)d(P.location+Z);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Z=0;Z<P.locationSize;Z++)b(P.location+Z,B/P.locationSize,Q,X,B*se,B/P.locationSize*Z*se,ae)}}else if(w!==void 0){let X=w[I];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(P.location,X);break;case 3:i.vertexAttrib3fv(P.location,X);break;case 4:i.vertexAttrib4fv(P.location,X);break;default:i.vertexAttrib1fv(P.location,X)}}}}_()}function T(){F();for(let D in n){let $=n[D];for(let S in $){let E=$[S];for(let R in E){let C=E[R];for(let w in C)h(C[w].object),delete C[w];delete E[R]}}delete n[D]}}function y(D){if(n[D.id]===void 0)return;let $=n[D.id];for(let S in $){let E=$[S];for(let R in E){let C=E[R];for(let w in C)h(C[w].object),delete C[w];delete E[R]}}delete n[D.id]}function g(D){for(let $ in n){let S=n[$];for(let E in S){let R=S[E];if(R[D.id]===void 0)continue;let C=R[D.id];for(let w in C)h(C[w].object),delete C[w];delete R[D.id]}}}function M(D){for(let $ in n){let S=n[$],E=D.isInstancedMesh===!0?D.id:0,R=S[E];if(R!==void 0){for(let C in R){let w=R[C];for(let I in w)h(w[I].object),delete w[I];delete R[C]}delete S[E],Object.keys(S).length===0&&delete n[$]}}}function F(){N(),a=!0,r!==s&&(r=s,l(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:N,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:d,disableUnusedAttributes:_}}function d2(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let p=0;for(let m=0;m<h;m++)p+=l[m];t.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function p2(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Cn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let M=g===Gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Bn&&g!==ti&&!M&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(ft("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),U=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:U,maxTextureSize:x,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:v,maxSamples:T,samples:y}}function U2(i){let e=this,t=null,n=0,s=!1,r=!1,a=new oi,o=new pt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let m=u.length!==0||p||n!==0||s;return s=p,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,m){let U=u.clippingPlanes,x=u.clipIntersection,d=u.clipShadows,f=i.get(u);if(!s||U===null||U.length===0||r&&!d)r?h(null):l();else{let _=r?0:n,b=_*4,v=f.clippingState||null;c.value=v,v=h(U,p,b,m);for(let T=0;T!==b;++T)v[T]=t[T];f.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,p,m,U){let x=u!==null?u.length:0,d=null;if(x!==0){if(d=c.value,U!==!0||d===null){let f=m+x*4,_=p.matrixWorldInverse;o.getNormalMatrix(_),(d===null||d.length<f)&&(d=new Float32Array(f));for(let b=0,v=m;b!==x;++b,v+=4)a.copy(u[b]).applyMatrix4(_,o),a.normal.toArray(d,v),d[v+3]=a.constant}c.value=d,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,d}}var Qu=256,m2=3,g2=20,pd=256,Ud=16,x2=3,v2=new oe,_2=new vt,Nc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Rc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=v2}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,p=c.autoClearColor,m=c.autoClearDepth,U=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(_2));let d=new mr(n,s,h);return d.position.copy(o),d.update(c,e),c.autoClear=u,c.autoClearColor=p,c.autoClearDepth=m,c.autoClearStencil=U,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qu,Tc(e))}_fromTexture(e,t){e.mapping===Di||e.mapping===is?this._setSize(e.image.length===0?Qu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Cc(e,!1,!1),n=Math.log2(e)-m2;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=y2(),this._integrationMaterial=b2());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ud);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-x2)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(pd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=M2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function y2(){return yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function b2(){return yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ud}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function M2(){return yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${g2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function S2(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,m=!1){return p==null?null:m?a(p):r(p)}function r(p){if(p&&p.isTexture){let m=p.mapping;if(m===ra||m===aa)if(e.has(p)){let U=e.get(p).texture;return o(U,p.mapping)}else{let U=p.image;if(U&&U.height>0){let x=new ma(U.height);return x.fromEquirectangularTexture(i,p),e.set(p,x),p.addEventListener("dispose",l),o(x.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let m=p.mapping,U=m===ra||m===aa,x=m===Di||m===is;if(U||x){let d=t.get(p),f=d!==void 0?d.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==f)return n===null&&(n=new Nc(i)),d=U?n.fromEquirectangular(p,d):n.fromCubemap(p,d),d.texture.pmremVersion=p.pmremVersion,t.set(p,d),d.texture;if(d!==void 0)return d.texture;{let _=p.image;return U&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new Nc(i)),d=U?n.fromEquirectangular(p):n.fromCubemap(p),d.texture.pmremVersion=p.pmremVersion,t.set(p,d),p.addEventListener("dispose",h),d.texture):null}}}return p}function o(p,m){return m===ra?p.mapping=Di:m===aa&&(p.mapping=is),p}function c(p){let m=0,U=6;for(let x=0;x<U;x++)p[x]!==void 0&&m++;return m===U}function l(p){let m=p.target;m.removeEventListener("dispose",l);let U=e.get(m);U!==void 0&&(e.delete(m),U.dispose())}function h(p){let m=p.target;m.removeEventListener("dispose",h);let U=t.get(m);U!==void 0&&(t.delete(m),U.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function E2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_i("WebGLRenderer: "+n+" extension not supported."),s}}}function w2(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(U=>delete s[U]);function o(U){c(U.target)}function c(U){U.index!==null&&e.remove(U.index);for(let d in U.attributes)e.remove(U.attributes[d]);U.removeEventListener("dispose",o),delete s[U.id],a.unregister(U);let x=r.get(U);x&&(e.remove(x),r.delete(U)),n.releaseStatesOfGeometry(U),U.isInstancedBufferGeometry===!0&&delete U._maxInstanceCount,t.memory.geometries--}function l(U,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(U){let x=U.attributes;for(let d in x)e.update(x[d],i.ARRAY_BUFFER)}function u(U){let x=U.index,d=U.attributes.position,f=0;if(d===void 0)return;let _=x!==null?x.count:d.count-1,b=d.count>=65535?Qr:qr,v=new b(Math.ceil(_/3)*6,1),T=v.array;if(x!==null){let g=x.array;f=x.version;for(let M=0,F=0;M<_;M+=3){let N=g[M+0],D=g[M+1],$=g[M+2];T[F++]=N,T[F++]=D,T[F++]=D,T[F++]=$,T[F++]=$,T[F++]=N}}else{f=d.version;for(let g=0,M=0;g<_;g+=3){let F=g+0,N=g+1,D=g+2;T[M++]=F,T[M++]=N,T[M++]=N,T[M++]=D,T[M++]=D,T[M++]=F}}v.version=f;let y=r.get(U);y&&e.remove(y),r.set(U,v)}function p(U){let x=r.get(U);if(x){let d=U.index;d!==null&&x.version<d.version&&u(U)}else u(U);return r.get(U)}function m(){for(let U in s){let x=s[U].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:p,dispose:m}}function T2(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,p){i.drawElements(n,p,r,u*a),t.update(p,n,1)}function l(u,p,m){m!==0&&(i.drawElementsInstanced(n,p,r,u*a,m),t.update(p,n,m))}function h(u,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,m);let x=0;for(let d=0;d<m;d++)x+=p[d];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function A2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ct("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function I2(i,e,t){let n=new WeakMap,s=new St;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==u){let F=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",F)};p!==void 0&&p.texture.dispose();let m=o.morphAttributes.position!==void 0,U=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;m===!0&&(b=1),U===!0&&(b=2),x===!0&&(b=3);let v=o.attributes.position.count*b,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let y=new Float32Array(v*T*4*u),g=new Br(y,v,T,u);g.type=ti,g.needsUpdate=!0;let M=b*4;for(let N=0;N<u;N++){let D=d[N],$=f[N],S=_[N],E=v*T*4*N;for(let R=0;R<D.count;R++){let C=R*M;m===!0&&(s.fromBufferAttribute(D,R),y[E+C+0]=s.x,y[E+C+1]=s.y,y[E+C+2]=s.z,y[E+C+3]=0),U===!0&&(s.fromBufferAttribute($,R),y[E+C+4]=s.x,y[E+C+5]=s.y,y[E+C+6]=s.z,y[E+C+7]=0),x===!0&&(s.fromBufferAttribute(S,R),y[E+C+8]=s.x,y[E+C+9]=s.y,y[E+C+10]=s.z,y[E+C+11]=S.itemSize===4?s.w:1)}}p={count:u,texture:g,size:new dt(v,T)},n.set(o,p),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let U=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",U),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function R2(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,p=e.get(l,u);if(r.get(p)!==h&&(e.update(p),r.set(p,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return p}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var C2={[Vl]:"LINEAR_TONE_MAPPING",[Wl]:"REINHARD_TONE_MAPPING",[Bl]:"CINEON_TONE_MAPPING",[Gl]:"ACES_FILMIC_TONE_MAPPING",[ql]:"AGX_TONE_MAPPING",[Ql]:"NEUTRAL_TONE_MAPPING",[Hl]:"CUSTOM_TONE_MAPPING"};function N2(i,e,t,n,s,r){let a=new _n(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Xt;h.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Pt([0,2,0,0,2,0],2));let u=new Ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new Bt(h,u),m=new Yo(-1,1,1,-1,0,1),U=null,x=null,d=!1,f,_=null,b=[],v=!1,T=performance.now();this.setSize=function(y,g){a.setSize(y,g),o!==null&&o.setSize(y,g),c!==null&&c.setSize(y,g);for(let M=0;M<b.length;M++){let F=b[M];F.setSize&&F.setSize(y,g)}},this.setEffects=function(y){b=y,v=b.length>0&&b[0].isRenderPass===!0;let g=a.width,M=a.height;b.length>0&&o===null&&(o=new _n(g,M,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),c=new _n(g,M,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&b.some(N=>N.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&l===null&&(l=new zi(g,M),r===!0&&(l.format=Ei,l.type=zs)),a.dispose(),a.depthTexture=F?l:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let N=0;N<b.length;N++){let D=b[N];D.setSize&&D.setSize(g,M),F&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(y,g){if(d||y.toneMapping===Si&&b.length===0)return!1;if(_=g,g!==null){let M=g.width,F=g.height;(a.width!==M||a.height!==F)&&this.setSize(M,F)}return v===!1&&y.setRenderTarget(a),f=y.toneMapping,y.toneMapping=Si,!0},this.hasRenderPass=function(){return v},this.end=function(y){y.toneMapping=f,d=!0;let g=performance.now(),M=(g-T)/1e3;T=g;let F=a,N=o;for(let D=0;D<b.length;D++){let $=b[D];$.enabled!==!1&&($.render(y,N,F,M),$.needsSwap!==!1&&(F=N,N=N===o?c:o))}if(U!==y.outputColorSpace||x!==y.toneMapping){U=y.outputColorSpace,x=y.toneMapping,u.defines={},wt.getTransfer(U)===Lt&&(u.defines.SRGB_TRANSFER="");let D=C2[x];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=F.texture,y.setRenderTarget(_),y.render(p,m),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var md=new Pn,gd=new zi(1,1),xd=new Jr(1),vd=new Br,_d=new hr,yd=new Xr,Ku=[],Xu=[],Ju=new Float32Array(16),Zu=new Float32Array(9),ju=new Float32Array(4);function br(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ku[s];if(r===void 0&&(r=new Float32Array(s),Ku[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fc(i,e){let t=Xu[e];t===void 0&&(t=new Int32Array(e),Xu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function L2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function F2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function P2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function O2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function z2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;ju.set(n),i.uniformMatrix2fv(this.addr,!1,ju),on(t,n)}}function D2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;Zu.set(n),i.uniformMatrix3fv(this.addr,!1,Zu),on(t,n)}}function k2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;Ju.set(n),i.uniformMatrix4fv(this.addr,!1,Ju),on(t,n)}}function $2(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Y2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function V2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function W2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function B2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function G2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function H2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function q2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function Pc(i){return i.version===0&&(i.compareFunction=cf,i.needsUpdate=!0),i}function Q2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Pc(gd):r=md,t.setTexture2D(e||r,s)}function K2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_d,s)}function X2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Pc(xd):r=yd,t.setTextureCube(e||r,s)}function J2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||vd,s)}function Z2(i){switch(i){case 5126:return L2;case 35664:return F2;case 35665:return P2;case 35666:return O2;case 35674:return z2;case 35675:return D2;case 35676:return k2;case 5124:case 35670:return $2;case 35667:case 35671:return Y2;case 35668:case 35672:return V2;case 35669:case 35673:return W2;case 5125:return B2;case 36294:return G2;case 36295:return H2;case 36296:return q2;case 35678:case 36198:case 36298:case 36306:case 35682:return Q2;case 35679:case 36299:case 36307:return K2;case 35680:case 36300:case 36308:case 36293:return X2;case 36289:case 36303:case 36311:case 36292:return J2}}function j2(i,e){i.uniform1fv(this.addr,e)}function ex(i,e){let t=br(e,this.size,2);i.uniform2fv(this.addr,t)}function tx(i,e){let t=br(e,this.size,3);i.uniform3fv(this.addr,t)}function nx(i,e){let t=br(e,this.size,4);i.uniform4fv(this.addr,t)}function ix(i,e){let t=br(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sx(i,e){let t=br(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rx(i,e){let t=br(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ax(i,e){i.uniform1iv(this.addr,e)}function ox(i,e){i.uniform2iv(this.addr,e)}function cx(i,e){i.uniform3iv(this.addr,e)}function lx(i,e){i.uniform4iv(this.addr,e)}function fx(i,e){i.uniform1uiv(this.addr,e)}function hx(i,e){i.uniform2uiv(this.addr,e)}function ux(i,e){i.uniform3uiv(this.addr,e)}function dx(i,e){i.uniform4uiv(this.addr,e)}function px(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Pc(gd):a=md;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ux(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||_d,r[a])}function mx(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Pc(xd):a=yd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function gx(i,e,t){let n=this.cache,s=e.length,r=Fc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||vd,r[a])}function xx(i){switch(i){case 5126:return j2;case 35664:return ex;case 35665:return tx;case 35666:return nx;case 35674:return ix;case 35675:return sx;case 35676:return rx;case 5124:case 35670:return ax;case 35667:case 35671:return ox;case 35668:case 35672:return cx;case 35669:case 35673:return lx;case 5125:return fx;case 36294:return hx;case 36295:return ux;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}var Sf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Z2(t.type)}},Ef=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xx(t.type)}},wf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},yf=/(\w+)(\])?(\[|\.)?/g;function ed(i,e){i.seq.push(e),i.map[e.id]=e}function vx(i,e,t){let n=i.name,s=n.length;for(yf.lastIndex=0;;){let r=yf.exec(n),a=yf.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){ed(t,l===void 0?new Sf(o,i,e):new Ef(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new wf(o),ed(t,u)),t=u}}}var _r=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);vx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function td(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var _x=37297,yx=0;function bx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var nd=new pt;function Mx(i){wt._getMatrix(nd,wt.workingColorSpace,i);let e=`mat3( ${nd.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case Yr:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function id(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+bx(i.getShaderSource(e),o)}else return r}function Sx(i,e){let t=Mx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ex={[Vl]:"Linear",[Wl]:"Reinhard",[Bl]:"Cineon",[Gl]:"ACESFilmic",[ql]:"AgX",[Ql]:"Neutral",[Hl]:"Custom"};function wx(i,e){let t=Ex[e];return t===void 0?(ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ic=new oe;function Tx(){wt.getLuminanceCoefficients(Ic);let i=Ic.x.toFixed(4),e=Ic.y.toFixed(4),t=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ax(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function Ix(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ua(i){return i!==""}function sd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function rd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tf(i){return i.replace(Cx,Nx)}function Nx(i,e){let t=_t[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Tf(t)}var Lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ad(i){return i.replace(Lx,Fx)}function Fx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function od(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Px={[sa]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};function Ox(i){return Px[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zx={[is]:"ENVMAP_MODE_REFRACTION"};function Dx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":zx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kx={[Yl]:"ENVMAP_BLENDING_MULTIPLY",[Eu]:"ENVMAP_BLENDING_MIX",[wu]:"ENVMAP_BLENDING_ADD"};function $x(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":kx[i.combine]||"ENVMAP_BLENDING_NONE"}function Yx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Ox(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Dx(t),u=$x(t),p=Ax(t),m=Ix(r),U=s.createProgram(),x,d,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ua).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ua).join(`
`),d.length>0&&(d+=`
`)):(x=[od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),d=[od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?_t.tonemapping_pars_fragment:"",t.toneMapping!==Si?wx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,Sx("linearToOutputTexel",t.outputColorSpace),Tx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ua).join(`
`)),a=Tf(a),a=sd(a,t),a=rd(a,t),o=Tf(o),o=sd(o,t),o=rd(o,t),a=ad(a),o=ad(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",t.glslVersion===lf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=f+x+a,b=f+d+o,v=td(s,s.VERTEX_SHADER,_),T=td(s,s.FRAGMENT_SHADER,b);s.attachShader(U,v),s.attachShader(U,T),t.index0AttributeName!==void 0?s.bindAttribLocation(U,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(U,0,"position"),s.linkProgram(U);function y(N){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(U)||"",$=s.getShaderInfoLog(v)||"",S=s.getShaderInfoLog(T)||"",E=D.trim(),R=$.trim(),C=S.trim(),w=!0,I=!0;if(s.getProgramParameter(U,s.LINK_STATUS)===!1)if(w=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,U,v,T);else{let P=id(s,v,"vertex"),z=id(s,T,"fragment");ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(U,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+E+`
`+P+`
`+z)}else E!==""?ft("WebGLProgram: Program Info Log:",E):(R===""||C==="")&&(I=!1);I&&(N.diagnostics={runnable:w,programLog:E,vertexShader:{log:R,prefix:x},fragmentShader:{log:C,prefix:d}})}s.deleteShader(v),s.deleteShader(T),g=new _r(s,U),M=Rx(s,U)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(U,_x)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(U),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yx++,this.cacheKey=e,this.usedTimes=1,this.program=U,this.vertexShader=v,this.fragmentShader=T,this}var Vx=0,Af=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new If(e),t.set(e,n)),n}},If=class{constructor(e){this.id=Vx++,this.code=e,this.usedTimes=0}};function Wx(i){return i===ss||i===ha||i===ua}function Bx(i,e,t,n,s,r){let a=new Gr,o=new Af,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return c.add(g),g===0?"uv":`uv${g}`}function U(g,M,F,N,D,$){let S=N.fog,E=D.geometry,R=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?N.environment:null,C=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,w=e.get(g.envMap||R,C),I=p[g.type],P=n.precision;g.precision!==null&&(P=n.getMaxPrecision(g.precision),P!==g.precision&&ft("WebGLProgram.getParameters:",g.precision,"not supported, using",P,"instead."));let z=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,X=z!==void 0?z.length:0,B=0;E.morphAttributes.position!==void 0&&(B=1),E.morphAttributes.normal!==void 0&&(B=2),E.morphAttributes.color!==void 0&&(B=3);let ee,W,Q,se;if(I){let pe=Ti[I];ee=pe.vertexShader,W=pe.fragmentShader}else{ee=g.vertexShader,W=g.fragmentShader;let pe=o.getVertexShaderStage(g),Oe=o.getFragmentShaderStage(g);o.update(g,pe,Oe),Q=pe.id,se=Oe.id}let ae=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),Me=D.isInstancedMesh===!0,Ae=D.isBatchedMesh===!0,xe=!!g.map,Te=!!g.matcap,Re=!!w,we=Re&&w.isPMREMTexture===!0,st=!!g.aoMap,Qe=!!g.lightMap,gt=!!g.bumpMap&&g.wireframe===!1,ot=!!g.normalMap,rt=!!g.displacementMap,He=!!g.emissiveMap,ke=!!g.metalnessMap,at=!!g.roughnessMap,nt=g.anisotropy>0,q=g.clearcoat>0,Ee=g.diffuseRoughness>0,Fe=g.dispersion>0,Le=g.retroreflectivity>0,ye=g.iridescence>0,Ke=g.sheen>0,Ne=g.transmission>0,ze=nt&&!!g.anisotropyMap,O=q&&!!g.clearcoatMap,A=q&&!!g.clearcoatNormalMap,te=q&&!!g.clearcoatRoughnessMap,_e=Ee&&!!g.diffuseRoughnessMap,de=ye&&!!g.iridescenceMap,Se=ye&&!!g.iridescenceThicknessMap,k=Ke&&!!g.sheenColorMap,H=Ke&&!!g.sheenRoughnessMap,K=!!g.specularMap,ie=!!g.specularColorMap,me=!!g.specularIntensityMap,Y=Ne&&!!g.transmissionMap,ce=Ne&&!!g.thicknessMap,Ue=!!g.gradientMap,Ie=!!g.alphaMap,Ce=g.alphaTest>0,Pe=!!g.alphaHash,Ve=!!g.extensions,G=Si;g.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(G=i.toneMapping);let ue=we?w.isCompressedCubeTexture?w.image[0].mipmaps:w.mipmaps:null,be={shaderID:I,shaderType:g.type,shaderName:g.name,vertexShader:ee,fragmentShader:W,defines:g.defines,customVertexShaderID:Q,customFragmentShaderID:se,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:P,batching:Ae,batchingColor:Ae&&D._colorsTexture!==null,instancing:Me,instancingColor:Me&&D.instanceColor!==null,instancingMorph:Me&&D.morphTexture!==null,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:xe,matcap:Te,envMap:Re,envMapMode:Re&&w.mapping,envMapPMREM:we,envMapMaxLod:we?ue.length-1:null,envMapSize:we?ue[0].width:null,aoMap:st,lightMap:Qe,bumpMap:gt,normalMap:ot,displacementMap:rt,emissiveMap:He,normalMapObjectSpace:ot&&g.normalMapType===Iu,normalMapTangentSpace:ot&&g.normalMapType===rf,packedNormalMap:ot&&g.normalMapType===rf&&Wx(g.normalMap.format),metalnessMap:ke,roughnessMap:at,anisotropy:nt,anisotropyMap:ze,clearcoat:q,clearcoatMap:O,clearcoatNormalMap:A,clearcoatRoughnessMap:te,diffuseRoughness:Ee,diffuseRoughnessMap:_e,dispersion:Fe,retroreflection:Le,iridescence:ye,iridescenceMap:de,iridescenceThicknessMap:Se,sheen:Ke,sheenColorMap:k,sheenRoughnessMap:H,specularMap:K,specularColorMap:ie,specularIntensityMap:me,transmission:Ne,transmissionMap:Y,thicknessMap:ce,gradientMap:Ue,opaque:g.transparent===!1&&g.blending===xr&&g.alphaToCoverage===!1,alphaMap:Ie,alphaTest:Ce,alphaHash:Pe,combine:g.combine,mapUv:xe&&m(g.map.channel),aoMapUv:st&&m(g.aoMap.channel),lightMapUv:Qe&&m(g.lightMap.channel),bumpMapUv:gt&&m(g.bumpMap.channel),normalMapUv:ot&&m(g.normalMap.channel),displacementMapUv:rt&&m(g.displacementMap.channel),emissiveMapUv:He&&m(g.emissiveMap.channel),metalnessMapUv:ke&&m(g.metalnessMap.channel),roughnessMapUv:at&&m(g.roughnessMap.channel),anisotropyMapUv:ze&&m(g.anisotropyMap.channel),clearcoatMapUv:O&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:A&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:de&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:k&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:H&&m(g.sheenRoughnessMap.channel),specularMapUv:K&&m(g.specularMap.channel),specularColorMapUv:ie&&m(g.specularColorMap.channel),specularIntensityMapUv:me&&m(g.specularIntensityMap.channel),transmissionMapUv:Y&&m(g.transmissionMap.channel),thicknessMapUv:ce&&m(g.thicknessMap.channel),alphaMapUv:Ie&&m(g.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(ot||nt),vertexNormals:!!E.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!E.attributes.uv&&(xe||Ie),fog:!!S,useFog:g.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||E.attributes.normal===void 0&&ot===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Z,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:B,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:$.filter(pe=>pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:G,decodeVideoTexture:xe&&g.map.isVideoTexture===!0&&wt.getTransfer(g.map.colorSpace)===Lt,decodeVideoTextureEmissive:He&&g.emissiveMap.isVideoTexture===!0&&wt.getTransfer(g.emissiveMap.colorSpace)===Lt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Jt,flipSided:g.side===pn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ve&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&g.extensions.multiDraw===!0||Ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function x(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let F in g.defines)M.push(F),M.push(g.defines[F]);return g.isRawShaderMaterial===!1&&(d(M,g),f(M,g)),M.push(g.customProgramCacheKey),M.join()}function d(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function f(g,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function _(g){let M=p[g.type],F;if(M){let N=Ti[M];F=Vu.clone(N.uniforms)}else F=g.uniforms;return F}function b(g,M){let F=h.get(M);return F!==void 0?++F.usedTimes:(F=new Yx(i,M,g,s),l.push(F),h.set(M,F)),F}function v(g){if(--g.usedTimes===0){let M=l.indexOf(g);l[M]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function T(g){o.remove(g)}function y(){o.dispose()}return{getParameters:U,getProgramCacheKey:x,getUniforms:_,acquireProgram:b,releaseProgram:v,releaseShaderCache:T,programs:l,dispose:y}}function Gx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Hx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function cd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ld(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(p){let m=0;return p.isInstancedMesh&&(m+=2),p.isSkinnedMesh&&(m+=1),m}function o(p,m,U,x,d,f){let _=i[e];return _===void 0?(_={id:p.id,object:p,geometry:m,material:U,materialVariant:a(p),groupOrder:x,renderOrder:p.renderOrder,z:d,group:f},i[e]=_):(_.id=p.id,_.object=p,_.geometry=m,_.material=U,_.materialVariant=a(p),_.groupOrder=x,_.renderOrder=p.renderOrder,_.z=d,_.group=f),e++,_}function c(p,m,U,x,d,f,_){_.reversedDepth===!0&&(d=-d);let b=o(p,m,U,x,d,f);U.transmission>0?n.push(b):U.transparent===!0?s.push(b):t.push(b)}function l(p,m,U,x,d,f){let _=o(p,m,U,x,d,f);U.transmission>0?n.unshift(_):U.transparent===!0?s.unshift(_):t.unshift(_)}function h(p,m){t.length>1&&t.sort(p||Hx),n.length>1&&n.sort(m||cd),s.length>1&&s.sort(m||cd)}function u(){for(let p=e,m=i.length;p<m;p++){let U=i[p];if(U.id===null)break;U.id=null,U.object=null,U.geometry=null,U.material=null,U.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function qx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new ld,i.set(n,[a])):s>=r.length?(a=new ld,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Qx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new oe,color:new vt};break;case"SpotLight":t={position:new oe,direction:new oe,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new oe,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new oe,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new oe,halfWidth:new oe,halfHeight:new oe};break}return i[e.id]=t,t}}}function Kx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Xx=0;function Jx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Zx(i){let e=new Qx,t=Kx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new oe,r=new Vt,a=new Vt;function o(l){let h=0,u=0,p=0,m=0,U=0,x=0,d=0,f=0,_=0,b=0,v=0,T=0,y=0,g=0,M=0,F=0;l.sort(Jx);for(let D=0,$=l.length;D<$;D++){let S=l[D],E=S.color,R=S.intensity,C=S.distance,w=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===ss?w=S.shadow.map.texture:w=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)h+=E.r*R,u+=E.g*R,p+=E.b*R;else if(S.isSunLight){let I=e.get(S);if(I.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let P=S.shadow,z=t.get(S);z.shadowIntensity=P.intensity,z.shadowBias=P.bias,z.shadowNormalBias=P.normalBias,z.shadowRadius=P.radius,z.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),n.sunShadow[U]=z,n.sunShadowMap[U]=w;let X=P.getViewportCount();for(let B=0;B<X;B++)n.sunShadowMatrix[x+B]=P.getMatrix(B),n.sunShadowCascade[x+B]=P._cascadeData[B];x+=X,U++}n.sun[m]=I,m++}else if(S.isDirectionalLight){let I=e.get(S);if(I.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let P=S.shadow,z=t.get(S);z.shadowIntensity=P.intensity,z.shadowBias=P.bias,z.shadowNormalBias=P.normalBias,z.shadowRadius=P.radius,z.shadowMapSize=P.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=w,n.directionalShadowMatrix[d]=S.shadow.matrix,T++}n.directional[d]=I,d++}else if(S.isSpotLight){let I=e.get(S);I.position.setFromMatrixPosition(S.matrixWorld),I.color.copy(E).multiplyScalar(R),I.distance=C,I.coneCos=Math.cos(S.angle),I.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),I.decay=S.decay,n.spot[_]=I;let P=S.shadow;if(S.map&&(n.spotLightMap[M]=S.map,M++,P.updateMatrices(S),S.castShadow&&F++),n.spotLightMatrix[_]=P.matrix,S.castShadow){let z=t.get(S);z.shadowIntensity=P.intensity,z.shadowBias=P.bias,z.shadowNormalBias=P.normalBias,z.shadowRadius=P.radius,z.shadowMapSize=P.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=w,g++}_++}else if(S.isRectAreaLight){let I=e.get(S);I.color.copy(E).multiplyScalar(R),I.halfWidth.set(S.width*.5,0,0),I.halfHeight.set(0,S.height*.5,0),n.rectArea[b]=I,b++}else if(S.isPointLight){let I=e.get(S);if(I.color.copy(S.color).multiplyScalar(S.intensity),I.distance=S.distance,I.decay=S.decay,S.castShadow){let P=S.shadow,z=t.get(S);z.shadowIntensity=P.intensity,z.shadowBias=P.bias,z.shadowNormalBias=P.normalBias,z.shadowRadius=P.radius,z.shadowMapSize=P.mapSize,z.shadowCameraNear=P.camera.near,z.shadowCameraFar=P.camera.far,n.pointShadow[f]=z,n.pointShadowMap[f]=w,n.pointShadowMatrix[f]=S.shadow.matrix,y++}n.point[f]=I,f++}else if(S.isHemisphereLight){let I=e.get(S);I.skyColor.copy(S.color).multiplyScalar(R),I.groundColor.copy(S.groundColor).multiplyScalar(R),n.hemi[v]=I,v++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let N=n.hash;(N.sunLength!==m||N.directionalLength!==d||N.pointLength!==f||N.spotLength!==_||N.rectAreaLength!==b||N.hemiLength!==v||N.numSunShadows!==U||N.numDirectionalShadows!==T||N.numPointShadows!==y||N.numSpotShadows!==g||N.numSpotMaps!==M)&&(n.sun.length=m,n.directional.length=d,n.spot.length=_,n.rectArea.length=b,n.point.length=f,n.hemi.length=v,n.sunShadow.length=U,n.sunShadowMap.length=U,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-F,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=F,N.sunLength=m,N.directionalLength=d,N.pointLength=f,N.spotLength=_,N.rectAreaLength=b,N.hemiLength=v,N.numSunShadows=U,N.numDirectionalShadows=T,N.numPointShadows=y,N.numSpotShadows=g,N.numSpotMaps=M,n.version=Xx++)}function c(l,h){let u=0,p=0,m=0,U=0,x=0,d=0,f=h.matrixWorldInverse;for(let _=0,b=l.length;_<b;_++){let v=l[_];if(v.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(f),u++}else if(v.isDirectionalLight){let T=n.directional[p];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),p++}else if(v.isSpotLight){let T=n.spot[U];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),U++}else if(v.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(f),a.identity(),r.copy(v.matrixWorld),r.premultiply(f),a.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let T=n.point[m];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(f),m++}else if(v.isHemisphereLight){let T=n.hemi[d];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(f),d++}}}return{setup:o,setupView:c,state:n}}function fd(i){let e=new Zx(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function jx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new fd(i),e.set(s,[o])):r>=a.length?(o=new fd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var e5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t5=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,n5=[new oe(1,0,0),new oe(-1,0,0),new oe(0,1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1)],i5=[new oe(0,-1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1),new oe(0,-1,0),new oe(0,-1,0)],hd=new Vt,pa=new oe,bf=new oe;function s5(i,e,t){let n=new Is,s=new dt,r=new dt,a=new St,o=new Io,c=new Ro,l={},h=t.maxTextureSize,u={[ts]:pn,[pn]:ts,[Jt]:Jt},p=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:e5,fragmentShader:t5}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let U=new Xt;U.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Bt(U,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sa;let f=this.type;this.render=function(y,g,M){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||y.length===0)return;this.type===cu&&(ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sa);let F=i.getRenderTarget(),N=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),$=i.state;$.setBlending(Ns),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let S=f!==this.type;S&&g.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(R=>R.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,R=y.length;E<R;E++){let C=y[E],w=C.shadow;if(w===void 0){ft("WebGLShadowMap:",C,"has no shadow.");continue}if(w.autoUpdate===!1&&w.needsUpdate===!1)continue;s.copy(w.mapSize);let I=w.getFrameExtents();s.multiply(I),r.copy(w.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/I.x),s.x=r.x*I.x,w.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/I.y),s.y=r.y*I.y,w.mapSize.y=r.y));let P=i.state.buffers.depth.getReversed();if(w.camera._reversedDepth=P,w.map===null||S===!0){if(w.map!==null&&(w.map.depthTexture!==null&&(w.map.depthTexture.dispose(),w.map.depthTexture=null),w.map.dispose()),this.type===gr){if(C.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}w.map=new _n(s.x,s.y,{format:ss,type:Gn,minFilter:rn,magFilter:rn,generateMipmaps:!1}),w.map.texture.name=C.name+".shadowMap",w.map.depthTexture=new zi(s.x,s.y,ti),w.map.depthTexture.name=C.name+".shadowMapDepth",w.map.depthTexture.format=yi,w.map.depthTexture.compareFunction=null,w.map.depthTexture.minFilter=Qt,w.map.depthTexture.magFilter=Qt}else C.isPointLight?(w.map=new ma(s.x),w.map.depthTexture=new Jr(s.x,fi)):(w.map=new _n(s.x,s.y),w.map.depthTexture=new zi(s.x,s.y,fi)),w.map.depthTexture.name=C.name+".shadowMap",w.map.depthTexture.format=yi,this.type===sa?(w.map.depthTexture.compareFunction=P?of:af,w.map.depthTexture.minFilter=rn,w.map.depthTexture.magFilter=rn):(w.map.depthTexture.compareFunction=null,w.map.depthTexture.minFilter=Qt,w.map.depthTexture.magFilter=Qt);w.camera.updateProjectionMatrix()}w.map.isWebGLCubeRenderTarget!==!0&&(w.map.width!==s.x||w.map.height!==s.y)&&w.map.setSize(s.x,s.y);let z=w.map.isWebGLCubeRenderTarget?6:w.getViewportCount();C.isPointLight!==!0&&w.updateMatrices(C,M);let X=(w.camera.layers.mask&4294967294)!==0?w.camera.layers:M.layers;for(let B=0;B<z;B++){let ee=w.getCamera(B);if(C.isPointLight){let W=w.camera,Q=w.matrix,se=C.distance||W.far;se!==W.far&&(W.far=se,W.updateProjectionMatrix()),pa.setFromMatrixPosition(C.matrixWorld),W.position.copy(pa),bf.copy(W.position),bf.add(n5[B]),W.up.copy(i5[B]),W.lookAt(bf),W.updateMatrixWorld(),Q.makeTranslation(-pa.x,-pa.y,-pa.z),hd.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),w._frustum.setFromProjectionMatrix(hd,W.coordinateSystem,W.reversedDepth)}if(w.map.isWebGLCubeRenderTarget)i.setRenderTarget(w.map,B),i.clear();else{B===0&&(i.setRenderTarget(w.map),i.clear());let W=w.getViewport(B);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),$.viewport(a)}n=w.getFrustum(B),v(g,M,ee,C,X,this.type)}w.isPointLightShadow!==!0&&this.type===gr&&_(w,M),w.needsUpdate=!1}f=this.type,d.needsUpdate=!1,i.setRenderTarget(F,N,D)};function _(y,g){let M=e.update(x);p.defines.VSM_SAMPLES!==y.blurSamples&&(p.defines.VSM_SAMPLES=y.blurSamples,m.defines.VSM_SAMPLES=y.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),y.mapPass===null?y.mapPass=new _n(s.x,s.y,{format:ss,type:Gn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),p.uniforms.shadow_pass.value=y.map.depthTexture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(g,null,M,p,x,null),m.uniforms.shadow_pass.value=y.mapPass.texture,m.uniforms.resolution.value.set(y.map.width,y.map.height),m.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(g,null,M,m,x,null)}function b(y,g,M,F){let N=null,D=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(D!==void 0)N=D;else if(N=M.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let $=N.uuid,S=g.uuid,E=l[$];E===void 0&&(E={},l[$]=E);let R=E[S];R===void 0&&(R=N.clone(),E[S]=R,g.addEventListener("dispose",T)),N=R}if(N.visible=g.visible,N.wireframe=g.wireframe,F===gr?N.side=g.shadowSide!==null?g.shadowSide:g.side:N.side=g.shadowSide!==null?g.shadowSide:u[g.side],N.alphaMap=g.alphaMap,N.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,N.map=g.map,N.clipShadows=g.clipShadows,N.clippingPlanes=g.clippingPlanes,N.clipIntersection=g.clipIntersection,N.displacementMap=g.displacementMap,N.displacementScale=g.displacementScale,N.displacementBias=g.displacementBias,N.wireframeLinewidth=g.wireframeLinewidth,N.linewidth=g.linewidth,M.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let $=i.properties.get(N);$.light=M}return N}function v(y,g,M,F,N,D){if(y.visible===!1)return;if(y.layers.test(N)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&D===gr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);let E=e.update(y),R=y.material;if(Array.isArray(R)){let C=E.groups;for(let w=0,I=C.length;w<I;w++){let P=C[w],z=R[P.materialIndex];if(z&&z.visible){let X=b(y,z,F,D);y.onBeforeShadow(i,y,g,M,E,X,P),i.renderBufferDirect(M,null,E,X,y,P),y.onAfterShadow(i,y,g,M,E,X,P)}}}else if(R.visible){let C=b(y,R,F,D);y.onBeforeShadow(i,y,g,M,E,C,null),i.renderBufferDirect(M,null,E,C,y,null),y.onAfterShadow(i,y,g,M,E,C,null)}}let S=y.children;for(let E=0,R=S.length;E<R;E++)v(S[E],g,M,F,N,D)}function T(y){y.target.removeEventListener("dispose",T);for(let M in l){let F=l[M],N=y.target.uuid;N in F&&(F[N].dispose(),delete F[N])}}}function r5(i,e){function t(){let Y=!1,ce=new St,Ue=null,Ie=new St(0,0,0,0);return{setMask:function(Ce){Ue!==Ce&&!Y&&(i.colorMask(Ce,Ce,Ce,Ce),Ue=Ce)},setLocked:function(Ce){Y=Ce},setClear:function(Ce,Pe,Ve,G,ue){ue===!0&&(Ce*=G,Pe*=G,Ve*=G),ce.set(Ce,Pe,Ve,G),Ie.equals(ce)===!1&&(i.clearColor(Ce,Pe,Ve,G),Ie.copy(ce))},reset:function(){Y=!1,Ue=null,Ie.set(-1,0,0,0)}}}function n(){let Y=!1,ce=!1,Ue=null,Ie=null,Ce=null;return{setReversed:function(Pe){if(ce!==Pe){let Ve=e.get("EXT_clip_control");Pe?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),ce=Pe;let G=Ce;Ce=null,this.setClear(G)}},getReversed:function(){return ce},setTest:function(Pe){Pe?Z(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(Pe){Ue!==Pe&&!Y&&(i.depthMask(Pe),Ue=Pe)},setFunc:function(Pe){if(ce&&(Pe=$u[Pe]),Ie!==Pe){switch(Pe){case uo:i.depthFunc(i.NEVER);break;case po:i.depthFunc(i.ALWAYS);break;case Uo:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case mo:i.depthFunc(i.EQUAL);break;case go:i.depthFunc(i.GEQUAL);break;case xo:i.depthFunc(i.GREATER);break;case vo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=Pe}},setLocked:function(Pe){Y=Pe},setClear:function(Pe){Ce!==Pe&&(Ce=Pe,ce&&(Pe=1-Pe),i.clearDepth(Pe))},reset:function(){Y=!1,Ue=null,Ie=null,Ce=null,ce=!1}}}function s(){let Y=!1,ce=null,Ue=null,Ie=null,Ce=null,Pe=null,Ve=null,G=null,ue=null;return{setTest:function(be){Y||(be?Z(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(be){ce!==be&&!Y&&(i.stencilMask(be),ce=be)},setFunc:function(be,pe,Oe){(Ue!==be||Ie!==pe||Ce!==Oe)&&(i.stencilFunc(be,pe,Oe),Ue=be,Ie=pe,Ce=Oe)},setOp:function(be,pe,Oe){(Pe!==be||Ve!==pe||G!==Oe)&&(i.stencilOp(be,pe,Oe),Pe=be,Ve=pe,G=Oe)},setLocked:function(be){Y=be},setClear:function(be){ue!==be&&(i.clearStencil(be),ue=be)},reset:function(){Y=!1,ce=null,Ue=null,Ie=null,Ce=null,Pe=null,Ve=null,G=null,ue=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},u={},p={},m=new WeakMap,U=[],x=null,d=!1,f=null,_=null,b=null,v=null,T=null,y=null,g=null,M=new vt(0,0,0),F=0,N=!1,D=null,$=null,S=null,E=null,R=null,C=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),w=!1,I=0,P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(P)[1]),w=I>=1):P.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),w=I>=2);let z=null,X={},B=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),W=new St().fromArray(B),Q=new St().fromArray(ee);function se(Y,ce,Ue,Ie){let Ce=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(Y,Pe),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<Ue;Ve++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(ce+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Pe}let ae={};ae[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(cr),ot(!1),rt(zl),Z(i.CULL_FACE),Qe(Ns);function Z(Y){h[Y]!==!0&&(i.enable(Y),h[Y]=!0)}function Me(Y){h[Y]!==!1&&(i.disable(Y),h[Y]=!1)}function Ae(Y,ce){return Y===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===ce&&p[i.READ_FRAMEBUFFER]===ce?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ce),p[i.DRAW_FRAMEBUFFER]=ce,p[i.READ_FRAMEBUFFER]=ce,!0):p[Y]===ce?!1:(i.bindFramebuffer(Y,ce),p[Y]=ce,!0)}function xe(Y){return Y===i.FRAMEBUFFER&&(Y=i.DRAW_FRAMEBUFFER),p[Y]||null}function Te(Y,ce){let Ue=U,Ie=!1;if(Y){Ue=m.get(ce),Ue===void 0&&(Ue=[],m.set(ce,Ue));let Ce=Y.textures;if(Ue.length!==Ce.length||Ue[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,Ve=Ce.length;Pe<Ve;Pe++)Ue[Pe]=i.COLOR_ATTACHMENT0+Pe;Ue.length=Ce.length,Ie=!0}}else Ue[0]!==i.BACK&&(Ue[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(Ue)}function Re(Y){return x!==Y?(i.useProgram(Y),x=Y,!0):!1}let we={[Ps]:i.FUNC_ADD,[lu]:i.FUNC_SUBTRACT,[fu]:i.FUNC_REVERSE_SUBTRACT};we[hu]=i.MIN,we[uu]=i.MAX;let st={[du]:i.ZERO,[Os]:i.ONE,[pu]:i.SRC_COLOR,[$l]:i.SRC_ALPHA,[_u]:i.SRC_ALPHA_SATURATE,[xu]:i.DST_COLOR,[mu]:i.DST_ALPHA,[Uu]:i.ONE_MINUS_SRC_COLOR,[ns]:i.ONE_MINUS_SRC_ALPHA,[vu]:i.ONE_MINUS_DST_COLOR,[gu]:i.ONE_MINUS_DST_ALPHA,[yu]:i.CONSTANT_COLOR,[bu]:i.ONE_MINUS_CONSTANT_COLOR,[Mu]:i.CONSTANT_ALPHA,[Su]:i.ONE_MINUS_CONSTANT_ALPHA};function Qe(Y,ce,Ue,Ie,Ce,Pe,Ve,G,ue,be){if(Y===Ns){d===!0&&(Me(i.BLEND),d=!1);return}if(d===!1&&(Z(i.BLEND),d=!0),Y!==Fs){if(Y!==f||be!==N){if((_!==Ps||T!==Ps)&&(i.blendEquation(i.FUNC_ADD),_=Ps,T=Ps),be)switch(Y){case xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ls:i.blendFunc(i.ONE,i.ONE);break;case Dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ct("WebGLState: Invalid blending: ",Y);break}else switch(Y){case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dl:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kl:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",Y);break}b=null,v=null,y=null,g=null,M.set(0,0,0),F=0,f=Y,N=be}return}Ce=Ce||ce,Pe=Pe||Ue,Ve=Ve||Ie,(ce!==_||Ce!==T)&&(i.blendEquationSeparate(we[ce],we[Ce]),_=ce,T=Ce),(Ue!==b||Ie!==v||Pe!==y||Ve!==g)&&(i.blendFuncSeparate(st[Ue],st[Ie],st[Pe],st[Ve]),b=Ue,v=Ie,y=Pe,g=Ve),(G.equals(M)===!1||ue!==F)&&(i.blendColor(G.r,G.g,G.b,ue),M.copy(G),F=ue),f=Y,N=!1}function gt(Y,ce){Y.side===Jt?Me(i.CULL_FACE):Z(i.CULL_FACE);let Ue=Y.side===pn;ce&&(Ue=!Ue),ot(Ue),Y.blending===xr&&Y.transparent===!1?Qe(Ns):Qe(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Ie=Y.stencilWrite;o.setTest(Ie),Ie&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),ke(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(Y){D!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),D=Y)}function rt(Y){Y!==au?(Z(i.CULL_FACE),Y!==$&&(Y===zl?i.cullFace(i.BACK):Y===ou?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),$=Y}function He(Y){Y!==S&&(w&&i.lineWidth(Y),S=Y)}function ke(Y,ce,Ue){Y?(Z(i.POLYGON_OFFSET_FILL),(E!==ce||R!==Ue)&&(E=ce,R=Ue,a.getReversed()&&(ce=-ce,Ue=-Ue),i.polygonOffset(ce,Ue))):Me(i.POLYGON_OFFSET_FILL)}function at(Y){Y?Z(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function nt(Y){Y===void 0&&(Y=i.TEXTURE0+C-1),z!==Y&&(i.activeTexture(Y),z=Y)}function q(Y,ce,Ue){Ue===void 0&&(z===null?Ue=i.TEXTURE0+C-1:Ue=z);let Ie=X[Ue];Ie===void 0&&(Ie={type:void 0,texture:void 0},X[Ue]=Ie),(Ie.type!==Y||Ie.texture!==ce)&&(z!==Ue&&(i.activeTexture(Ue),z=Ue),i.bindTexture(Y,ce||ae[Y]),Ie.type=Y,Ie.texture=ce)}function Ee(){let Y=X[z];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function Fe(){try{i.compressedTexImage2D(...arguments)}catch(Y){ct("WebGLState:",Y)}}function Le(){try{i.compressedTexImage3D(...arguments)}catch(Y){ct("WebGLState:",Y)}}function ye(){try{i.texSubImage2D(...arguments)}catch(Y){ct("WebGLState:",Y)}}function Ke(){try{i.texSubImage3D(...arguments)}catch(Y){ct("WebGLState:",Y)}}function Ne(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){ct("WebGLState:",Y)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){ct("WebGLState:",Y)}}function O(){try{i.texStorage2D(...arguments)}catch(Y){ct("WebGLState:",Y)}}function A(){try{i.texStorage3D(...arguments)}catch(Y){ct("WebGLState:",Y)}}function te(){try{i.texImage2D(...arguments)}catch(Y){ct("WebGLState:",Y)}}function _e(){try{i.texImage3D(...arguments)}catch(Y){ct("WebGLState:",Y)}}function de(Y){return u[Y]!==void 0?u[Y]:i.getParameter(Y)}function Se(Y,ce){u[Y]!==ce&&(i.pixelStorei(Y,ce),u[Y]=ce)}function k(Y){W.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),W.copy(Y))}function H(Y){Q.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),Q.copy(Y))}function K(Y,ce){let Ue=l.get(ce);Ue===void 0&&(Ue=new WeakMap,l.set(ce,Ue));let Ie=Ue.get(Y);Ie===void 0&&(Ie=i.getUniformBlockIndex(ce,Y.name),i.uniformBlockBinding(ce,Ie,Ie),Ue.set(Y,Ie))}function ie(Y,ce,Ue){let Ce=l.get(ce).get(Y);c[Ce]!==Ue&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ce,Ue),c[Ce]=Ue)}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},z=null,X={},p={},c={},m=new WeakMap,U=[],x=null,d=!1,f=null,_=null,b=null,v=null,T=null,y=null,g=null,M=new vt(0,0,0),F=0,N=!1,D=null,$=null,S=null,E=null,R=null,W.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:Me,bindFramebuffer:Ae,getBoundFramebuffer:xe,drawBuffers:Te,useProgram:Re,setBlending:Qe,setMaterial:gt,setFlipSided:ot,setCullFace:rt,setLineWidth:He,setPolygonOffset:ke,setScissorTest:at,activeTexture:nt,bindTexture:q,unbindTexture:Ee,compressedTexImage2D:Fe,compressedTexImage3D:Le,texImage2D:te,texImage3D:_e,pixelStorei:Se,getParameter:de,updateUBOMapping:K,uniformBlockBinding:ie,texStorage2D:O,texStorage3D:A,texSubImage2D:ye,texSubImage3D:Ke,compressedTexSubImage2D:Ne,compressedTexSubImage3D:ze,scissor:k,viewport:H,reset:me}}function a5(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,h=new WeakMap,u=new Set,p,m=new WeakMap,U=new Set,x=new FinalizationRegistry(O=>U.delete(O)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(O,A){return d?new OffscreenCanvas(O,A):Wr("canvas")}function _(O,A,te){let _e=1,de=ze(O);if((de.width>te||de.height>te)&&(_e=te/Math.max(de.width,de.height)),_e<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let Se=Math.floor(_e*de.width),k=Math.floor(_e*de.height);p===void 0&&(p=f(Se,k));let H=A?f(Se,k):p;return H.width=Se,H.height=k,H.getContext("2d").drawImage(O,0,0,Se,k),ft("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Se+"x"+k+")."),H}else return"data"in O&&ft("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),O;return O}function b(O){return O.type===ti&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:O.generateMipmaps}function v(O){i.generateMipmap(O)}function T(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(O,A,te,_e,de,Se=!1){if(O!==null){if(i[O]!==void 0)return i[O];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let k;_e&&(k=e.get("EXT_texture_norm16"),k||ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=A;if(A===i.RED&&(te===i.FLOAT&&(H=i.R32F),te===i.HALF_FLOAT&&(H=i.R16F),te===i.UNSIGNED_BYTE&&(H=i.R8),te===i.UNSIGNED_SHORT&&k&&(H=k.R16_EXT),te===i.SHORT&&k&&(H=k.R16_SNORM_EXT)),A===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(H=i.R8UI),te===i.UNSIGNED_SHORT&&(H=i.R16UI),te===i.UNSIGNED_INT&&(H=i.R32UI),te===i.BYTE&&(H=i.R8I),te===i.SHORT&&(H=i.R16I),te===i.INT&&(H=i.R32I)),A===i.RG&&(te===i.FLOAT&&(H=i.RG32F),te===i.HALF_FLOAT&&(H=i.RG16F),te===i.UNSIGNED_BYTE&&(H=i.RG8),te===i.UNSIGNED_SHORT&&k&&(H=k.RG16_EXT),te===i.SHORT&&k&&(H=k.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(H=i.RG8UI),te===i.UNSIGNED_SHORT&&(H=i.RG16UI),te===i.UNSIGNED_INT&&(H=i.RG32UI),te===i.BYTE&&(H=i.RG8I),te===i.SHORT&&(H=i.RG16I),te===i.INT&&(H=i.RG32I)),A===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(H=i.RGB8UI),te===i.UNSIGNED_SHORT&&(H=i.RGB16UI),te===i.UNSIGNED_INT&&(H=i.RGB32UI),te===i.BYTE&&(H=i.RGB8I),te===i.SHORT&&(H=i.RGB16I),te===i.INT&&(H=i.RGB32I)),A===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),te===i.UNSIGNED_INT&&(H=i.RGBA32UI),te===i.BYTE&&(H=i.RGBA8I),te===i.SHORT&&(H=i.RGBA16I),te===i.INT&&(H=i.RGBA32I)),A===i.RGB&&(te===i.UNSIGNED_SHORT&&k&&(H=k.RGB16_EXT),te===i.SHORT&&k&&(H=k.RGB16_SNORM_EXT),te===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),te===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),A===i.RGBA){let K=Se?Yr:wt.getTransfer(de);te===i.FLOAT&&(H=i.RGBA32F),te===i.HALF_FLOAT&&(H=i.RGBA16F),te===i.UNSIGNED_BYTE&&(H=K===Lt?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT&&k&&(H=k.RGBA16_EXT),te===i.SHORT&&k&&(H=k.RGBA16_SNORM_EXT),te===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function g(O,A){let te;return O?A===null||A===fi||A===zs?te=i.DEPTH24_STENCIL8:A===ti?te=i.DEPTH32F_STENCIL8:A===vr&&(te=i.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===fi||A===zs?te=i.DEPTH_COMPONENT24:A===ti?te=i.DEPTH_COMPONENT32F:A===vr&&(te=i.DEPTH_COMPONENT16),te}function M(O,A){return b(O)===!0||O.isFramebufferTexture&&O.minFilter!==Qt&&O.minFilter!==rn?Math.log2(Math.max(A.width,A.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?A.mipmaps.length:1}function F(O){let A=new WeakRef(O);n.get(O).__ref=A,U.add(A),x.register(O,A,A)}function N(O){let A=n.get(O).__ref;A!==void 0&&(U.delete(A),x.unregister(A))}function D(O){S(O.target)}function $(O){E(O.target)}function S(O){O.removeEventListener("dispose",D),N(O),C(O),O.isVideoTexture&&h.delete(O),O.isHTMLTexture&&u.delete(O)}function E(O){O.removeEventListener("dispose",$),N(O),I(O)}function R(){for(let O of U){let A=O.deref();A!==void 0&&(A.isRenderTarget===!0?E(A):S(A))}U.clear(),u.clear()}function C(O){let A=n.get(O);if(A.__webglInit===void 0)return;let te=O.source,_e=m.get(te);if(_e){let de=_e[A.__cacheKey];de.usedTimes--,de.usedTimes===0&&w(O),Object.keys(_e).length===0&&m.delete(te)}n.remove(O)}function w(O){let A=n.get(O);i.deleteTexture(A.__webglTexture);let te=O.source,_e=m.get(te);delete _e[A.__cacheKey],a.memory.textures--}function I(O){let A=n.get(O);A.__depthDisposeCallback&&A.__depthDisposeCallback();let te=O.depthTexture;if(te&&te.renderTarget===O&&S(te),O.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(A.__webglFramebuffer[de]))for(let Se=0;Se<A.__webglFramebuffer[de].length;Se++)i.deleteFramebuffer(A.__webglFramebuffer[de][Se]);else i.deleteFramebuffer(A.__webglFramebuffer[de]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[de])}else{if(Array.isArray(A.__webglFramebuffer))for(let de=0;de<A.__webglFramebuffer.length;de++)i.deleteFramebuffer(A.__webglFramebuffer[de]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let de=0;de<A.__webglColorRenderbuffer.length;de++)A.__webglColorRenderbuffer[de]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[de]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let _e=O.textures;for(let de=0,Se=_e.length;de<Se;de++){let k=n.get(_e[de]);k.__webglTexture&&(i.deleteTexture(k.__webglTexture),a.memory.textures--),n.remove(_e[de])}n.remove(O)}let P=0;function z(){P=0}function X(){return P}function B(O){P=O}function ee(){let O=P;return O>=s.maxTextures&&ft("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,O}function W(O){let A=[];return A.push(O.wrapS),A.push(O.wrapT),A.push(O.wrapR||0),A.push(O.magFilter),A.push(O.minFilter),A.push(O.anisotropy),A.push(O.internalFormat),A.push(O.format),A.push(O.type),A.push(O.generateMipmaps),A.push(O.mipmapsAutoUpdate),A.push(O.premultiplyAlpha),A.push(O.flipY),A.push(O.unpackAlignment),A.push(O.colorSpace),A.join()}function Q(O,A){let te=n.get(O);if(O.isVideoTexture&&Ke(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&te.__version!==O.version){let _e=O.image;if(_e===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{Qe(te,O,A);return}}else O.isExternalTexture&&(te.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+A)}function se(O,A){let te=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&te.__version!==O.version){Qe(te,O,A);return}else O.isExternalTexture&&(te.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+A)}function ae(O,A){let te=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&te.__version!==O.version){Qe(te,O,A);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+A)}function Z(O,A){let te=n.get(O);if(O.version>0&&te.__version!==O.version){gt(te,O,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+A)}let Me={[Qi]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[_o]:i.MIRRORED_REPEAT},Ae={[Qt]:i.NEAREST,[Bo]:i.NEAREST_MIPMAP_NEAREST,[Xl]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[Tu]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},xe={[Cu]:i.NEVER,[cf]:i.ALWAYS,[Nu]:i.LESS,[af]:i.LEQUAL,[Lu]:i.EQUAL,[of]:i.GEQUAL,[Fu]:i.GREATER,[Pu]:i.NOTEQUAL};function Te(O,A){let te=A.magFilter,_e=A.minFilter;if(A.type===ti&&A.format!==yi&&A.format!==Ei&&e.has("OES_texture_float_linear")===!1&&((te!==Qt||_e!==Qt&&_e!==Bo)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),te=Qt,_e=_e!==Qt&&_e!==rn&&A.mipmaps.length>0?Bo:Qt),i.texParameteri(O,i.TEXTURE_WRAP_S,Me[A.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,Me[A.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,Me[A.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,Ae[te]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,Ae[_e]),A.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,xe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Qt||A.minFilter!==Xl&&A.minFilter!==li||A.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let de=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Re(O,A){let te=!1;O.__webglInit===void 0&&(O.__webglInit=!0,A.addEventListener("dispose",D),F(A));let _e=A.source,de=m.get(_e);de===void 0&&(de={},m.set(_e,de));let Se=W(A);if(Se!==O.__cacheKey){de[Se]===void 0&&(de[Se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,te=!0),de[Se].usedTimes++;let k=de[O.__cacheKey];k!==void 0&&(de[O.__cacheKey].usedTimes--,k.usedTimes===0&&w(A)),O.__cacheKey=Se,O.__webglTexture=de[Se].texture}return te}function we(O,A,te){return Math.floor(Math.floor(O/te)/A)}function st(O,A,te,_e){let Se=O.updateRanges;if(Se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,te,_e,A.data);else{Se.sort((me,Y)=>me.start-Y.start);let k=0;for(let me=1;me<Se.length;me++){let Y=Se[k],ce=Se[me],Ue=Y.start+Y.count,Ie=we(ce.start,A.width,4),Ce=we(Y.start,A.width,4);ce.start<=Ue+1&&Ie===Ce&&we(ce.start+ce.count-1,A.width,4)===Ie?Y.count=Math.max(Y.count,ce.start+ce.count-Y.start):(++k,Se[k]=ce)}Se.length=k+1;let H=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),ie=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let me=0,Y=Se.length;me<Y;me++){let ce=Se[me],Ue=Math.floor(ce.start/4),Ie=Math.ceil(ce.count/4),Ce=Ue%A.width,Pe=Math.floor(Ue/A.width),Ve=Ie,G=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(i.TEXTURE_2D,0,Ce,Pe,Ve,G,te,_e,A.data)}O.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,H),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,ie)}}function Qe(O,A,te){let _e=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(_e=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(_e=i.TEXTURE_3D);let de=Re(O,A),Se=A.source;t.bindTexture(_e,O.__webglTexture,i.TEXTURE0+te);let k=n.get(Se);if(Se.version!==k.__version||de===!0){if(t.activeTexture(i.TEXTURE0+te),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let G=wt.getPrimaries(wt.workingColorSpace),ue=A.colorSpace===ki?null:wt.getPrimaries(A.colorSpace),be=A.colorSpace===ki||G===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let K=_(A.image,!1,s.maxTextureSize);K=Ne(A,K);let ie=r.convert(A.format,A.colorSpace),me=r.convert(A.type),Y=y(A.internalFormat,ie,me,A.normalized,A.colorSpace,A.isVideoTexture);Te(_e,A);let ce,Ue=A.mipmaps,Ie=A.isVideoTexture!==!0,Ce=k.__version===void 0||de===!0,Pe=Se.dataReady,Ve=M(A,K);if(A.isDepthTexture)Y=g(A.format===Ei,A.type),Ce&&(Ie?t.texStorage2D(i.TEXTURE_2D,1,Y,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,Y,K.width,K.height,0,ie,me,null));else if(A.isDataTexture)if(Ue.length>0){Ie&&Ce&&t.texStorage2D(i.TEXTURE_2D,Ve,Y,Ue[0].width,Ue[0].height);for(let G=0,ue=Ue.length;G<ue;G++)ce=Ue[G],Ie?Pe&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,ce.width,ce.height,ie,me,ce.data):t.texImage2D(i.TEXTURE_2D,G,Y,ce.width,ce.height,0,ie,me,ce.data);A.generateMipmaps=!1}else Ie?(Ce&&t.texStorage2D(i.TEXTURE_2D,Ve,Y,K.width,K.height),Pe&&st(A,K,ie,me)):t.texImage2D(i.TEXTURE_2D,0,Y,K.width,K.height,0,ie,me,K.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ie&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,Y,Ue[0].width,Ue[0].height,K.depth);for(let G=0,ue=Ue.length;G<ue;G++)if(ce=Ue[G],A.format!==Cn)if(ie!==null)if(Ie){if(Pe)if(A.layerUpdates.size>0){let be=Uf(ce.width,ce.height,A.format,A.type);for(let pe of A.layerUpdates){let Oe=ce.data.subarray(pe*be/ce.data.BYTES_PER_ELEMENT,(pe+1)*be/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,pe,ce.width,ce.height,1,ie,Oe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,ce.width,ce.height,K.depth,ie,ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,G,Y,ce.width,ce.height,K.depth,0,ce.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,ce.width,ce.height,K.depth,ie,me,ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,G,Y,ce.width,ce.height,K.depth,0,ie,me,ce.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ie&&Ce&&t.texStorage2D(i.TEXTURE_2D,Ve,Y,Ue[0].width,Ue[0].height);for(let G=0,ue=Ue.length;G<ue;G++)ce=Ue[G],A.format!==Cn?ie!==null?Ie?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,G,0,0,ce.width,ce.height,ie,ce.data):t.compressedTexImage2D(i.TEXTURE_2D,G,Y,ce.width,ce.height,0,ce.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?Pe&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,ce.width,ce.height,ie,me,ce.data):t.texImage2D(i.TEXTURE_2D,G,Y,ce.width,ce.height,0,ie,me,ce.data)}else if(A.isDataArrayTexture)if(Ie){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,Y,K.width,K.height,K.depth),Pe)if(A.layerUpdates.size>0){let G=Uf(K.width,K.height,A.format,A.type);for(let ue of A.layerUpdates){let be=K.data.subarray(ue*G/K.data.BYTES_PER_ELEMENT,(ue+1)*G/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,K.width,K.height,1,ie,me,be)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ie,me,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Y,K.width,K.height,K.depth,0,ie,me,K.data);else if(A.isData3DTexture)Ie?(Ce&&t.texStorage3D(i.TEXTURE_3D,Ve,Y,K.width,K.height,K.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ie,me,K.data)):t.texImage3D(i.TEXTURE_3D,0,Y,K.width,K.height,K.depth,0,ie,me,K.data);else if(A.isFramebufferTexture){if(Ce)if(Ie)t.texStorage2D(i.TEXTURE_2D,Ve,Y,K.width,K.height);else{let G=K.width,ue=K.height;for(let be=0;be<Ve;be++)t.texImage2D(i.TEXTURE_2D,be,Y,G,ue,0,ie,me,null),G>>=1,ue>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let G=i.canvas;if(G.getAttribute("content")!=="drawable"&&G.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==G){G.appendChild(K),u.add(A),G.onpaint=Oe=>{let je=Oe.changedElements;for(let qe of u)je.includes(qe.image)&&(qe.needsUpdate=!0)},G.requestPaint();return}let ue;try{ue=G.getElementImageDefaultSize(K)}catch(Oe){if(Oe.name!=="InvalidStateError")throw Oe;G.requestPaint();return}let be=Math.ceil(ue.width),pe=Math.ceil(ue.height);if(be===0||pe===0)return;(Ce||O.__width!==be||O.__height!==pe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,be,pe,0,i.RGBA,i.UNSIGNED_BYTE,null),O.__width=be,O.__height=pe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:be,height:pe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ue.length>0){if(Ie&&Ce){let G=ze(Ue[0]);t.texStorage2D(i.TEXTURE_2D,Ve,Y,G.width,G.height)}for(let G=0,ue=Ue.length;G<ue;G++)ce=Ue[G],Ie?Pe&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,ie,me,ce):t.texImage2D(i.TEXTURE_2D,G,Y,ie,me,ce);A.generateMipmaps=!1}else if(Ie){if(Ce){let G=ze(K);t.texStorage2D(i.TEXTURE_2D,Ve,Y,G.width,G.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie,me,K)}else t.texImage2D(i.TEXTURE_2D,0,Y,ie,me,K);b(A)&&A.mipmapsAutoUpdate===!0&&v(_e),k.__version=Se.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function gt(O,A,te){if(A.image.length!==6)return;let _e=Re(O,A),de=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+te);let Se=n.get(de);if(de.version!==Se.__version||_e===!0){t.activeTexture(i.TEXTURE0+te);let k=wt.getPrimaries(wt.workingColorSpace),H=A.colorSpace===ki?null:wt.getPrimaries(A.colorSpace),K=A.colorSpace===ki||k===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ie=A.isCompressedTexture||A.image[0].isCompressedTexture,me=A.image[0]&&A.image[0].isDataTexture,Y=[];for(let pe=0;pe<6;pe++)!ie&&!me?Y[pe]=_(A.image[pe],!0,s.maxCubemapSize):Y[pe]=me?A.image[pe].image:A.image[pe],Y[pe]=Ne(A,Y[pe]);let ce=Y[0],Ue=r.convert(A.format,A.colorSpace),Ie=r.convert(A.type),Ce=y(A.internalFormat,Ue,Ie,A.normalized,A.colorSpace),Pe=A.isVideoTexture!==!0,Ve=Se.__version===void 0||_e===!0,G=de.dataReady,ue=M(A,ce);Te(i.TEXTURE_CUBE_MAP,A);let be;if(A.isDepthTexture){if(Ce=g(A.format===Ei,A.type),Ve)if(Pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,ce.width,ce.height);else for(let pe=0;pe<6;pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Ce,ce.width,ce.height,0,Ue,Ie,null)}else if(ie){Pe&&Ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Ce,ce.width,ce.height);for(let pe=0;pe<6;pe++){be=Y[pe].mipmaps;for(let Oe=0;Oe<be.length;Oe++){let je=be[Oe];A.format!==Cn?Ue!==null?Pe?G&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,0,0,je.width,je.height,Ue,je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,Ce,je.width,je.height,0,je.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,0,0,je.width,je.height,Ue,Ie,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,Ce,je.width,je.height,0,Ue,Ie,je.data)}}}else{if(be=A.mipmaps,Pe&&Ve){be.length>0&&ue++;let pe=ze(Y[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Ce,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(me){Pe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Y[pe].width,Y[pe].height,Ue,Ie,Y[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Ce,Y[pe].width,Y[pe].height,0,Ue,Ie,Y[pe].data);for(let Oe=0;Oe<be.length;Oe++){let qe=be[Oe].image[pe].image;Pe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,0,0,qe.width,qe.height,Ue,Ie,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,Ce,qe.width,qe.height,0,Ue,Ie,qe.data)}}else{Pe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Ue,Ie,Y[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Ce,Ue,Ie,Y[pe]);for(let Oe=0;Oe<be.length;Oe++){let je=be[Oe];Pe?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,0,0,Ue,Ie,je.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,Ce,Ue,Ie,je.image[pe])}}}b(A)&&A.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Se.__version=de.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function ot(O,A,te,_e,de,Se){let k=r.convert(te.format,te.colorSpace),H=r.convert(te.type),K=y(te.internalFormat,k,H,te.normalized,te.colorSpace),ie=n.get(A),me=n.get(te);if(me.__renderTarget=A,!ie.__hasExternalTextures){let Y=Math.max(1,A.width>>Se),ce=Math.max(1,A.height>>Se);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,Se,K,Y,ce,A.depth,0,k,H,null):t.texImage2D(de,Se,K,Y,ce,0,k,H,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),ye(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,de,me.__webglTexture,0,Le(A)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_e,de,me.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(O,A,te){if(i.bindRenderbuffer(i.RENDERBUFFER,O),A.depthBuffer){let _e=A.depthTexture,de=_e&&_e.isDepthTexture?_e.type:null,Se=g(A.stencilBuffer,de),k=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(A),Se,A.width,A.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(A),Se,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Se,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,O)}else{let _e=A.textures;for(let de=0;de<_e.length;de++){let Se=_e[de],k=r.convert(Se.format,Se.colorSpace),H=r.convert(Se.type),K=y(Se.internalFormat,k,H,Se.normalized,Se.colorSpace);ye(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(A),K,A.width,A.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(A),K,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,K,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(O,A,te){let _e=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(A.depthTexture);de.__renderTarget=A;let Se=_e?A.depthTexture.image[0]:A.depthTexture.image;(!de.__webglTexture||Se.width!==A.width||Se.height!==A.height)&&(Se.width=A.width,Se.height=A.height,A.depthTexture.needsUpdate=!0),_e?Z(A.depthTexture,0):Q(A.depthTexture,0);let k=de.__webglTexture,H=Le(A),K=_e?i.TEXTURE_CUBE_MAP_POSITIVE_X+te:i.TEXTURE_2D,ie=A.depthTexture.format===Ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===yi)ye(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,K,k,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,ie,K,k,0);else if(A.depthTexture.format===Ei)ye(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,K,k,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,ie,K,k,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ke(O){let A=n.get(O),te=O.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==O.depthTexture){let _e=O.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),_e){let de=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,_e.removeEventListener("dispose",de)};_e.addEventListener("dispose",de),A.__depthDisposeCallback=de}A.__boundDepthTexture=_e}if(O.depthTexture&&!A.__autoAllocateDepthBuffer)if(te)for(let _e=0;_e<6;_e++)He(A.__webglFramebuffer[_e],O,_e);else O.texture.mipmaps.length>0?He(A.__webglFramebuffer[0],O,0):He(A.__webglFramebuffer,O,0);else if(te){A.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[_e]),A.__webglDepthbuffer[_e]===void 0)A.__webglDepthbuffer[_e]=i.createRenderbuffer(),rt(A.__webglDepthbuffer[_e],O,!1);else{let de=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=A.__webglDepthbuffer[_e];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Se)}}else if(O.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),rt(A.__webglDepthbuffer,O,!1);else{let de=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(O,A,te){let _e=n.get(O);A!==void 0&&ot(_e.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&ke(O)}function nt(O){let A=O.texture,te=n.get(O),_e=n.get(A);O.addEventListener("dispose",$),F(O);let de=O.textures,Se=O.isWebGLCubeRenderTarget===!0,k=de.length>1;if(k||(_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture()),_e.__version=A.version,a.memory.textures++),Se){te.__webglFramebuffer=[];for(let H=0;H<6;H++)if(A.mipmaps.length>0){te.__webglFramebuffer[H]=[];for(let K=0;K<A.mipmaps.length;K++)te.__webglFramebuffer[H][K]=i.createFramebuffer()}else te.__webglFramebuffer[H]=i.createFramebuffer()}else{if(A.mipmaps.length>0){te.__webglFramebuffer=[];for(let H=0;H<A.mipmaps.length;H++)te.__webglFramebuffer[H]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(k)for(let H=0,K=de.length;H<K;H++){let ie=n.get(de[H]);ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture(),a.memory.textures++)}if(O.samples>0&&ye(O)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let H=0;H<de.length;H++){let K=de[H];te.__webglColorRenderbuffer[H]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[H]);let ie=r.convert(K.format,K.colorSpace),me=r.convert(K.type),Y=y(K.internalFormat,ie,me,K.normalized,K.colorSpace,O.isXRRenderTarget===!0),ce=Le(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,Y,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,te.__webglColorRenderbuffer[H])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(te.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,_e.__webglTexture),Te(i.TEXTURE_CUBE_MAP,A);for(let H=0;H<6;H++)if(A.mipmaps.length>0)for(let K=0;K<A.mipmaps.length;K++)ot(te.__webglFramebuffer[H][K],O,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,K);else ot(te.__webglFramebuffer[H],O,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);b(A)?v(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(k){for(let H=0,K=de.length;H<K;H++){let ie=de[H],me=n.get(ie),Y=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Y=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,me.__webglTexture),Te(Y,ie),ot(te.__webglFramebuffer,O,ie,i.COLOR_ATTACHMENT0+H,Y,0),b(ie)&&v(Y)}t.unbindTexture()}else{let H=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(H=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(H,_e.__webglTexture),Te(H,A),A.mipmaps.length>0)for(let K=0;K<A.mipmaps.length;K++)ot(te.__webglFramebuffer[K],O,A,i.COLOR_ATTACHMENT0,H,K);else ot(te.__webglFramebuffer,O,A,i.COLOR_ATTACHMENT0,H,0);b(A)?v(H):A.mipmaps.length>0&&i.texParameteri(H,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}O.depthBuffer&&ke(O)}function q(O){let A=O.textures;for(let te=0,_e=A.length;te<_e;te++){let de=A[te];if(b(de)&&de.mipmapsAutoUpdate===!0){let Se=T(O),k=n.get(de).__webglTexture;t.bindTexture(Se,k),v(Se),t.unbindTexture()}}}let Ee=[];function Fe(O){if(O.samples>0){if(ye(O)===!1){let A=O.textures,te=O.width,_e=O.height,de=i.COLOR_BUFFER_BIT,Se=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=n.get(O),H=A.length>1;if(H)for(let ie=0;ie<A.length;ie++)t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,k.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,k.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,k.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,k.__webglFramebuffer);for(let ie=0;ie<A.length;ie++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),H){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,k.__webglColorRenderbuffer[ie]);let me=n.get(A[ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,te,_e,0,0,te,_e,de,i.NEAREST),c===!0&&(Ee.length=0,Ee.push(i.COLOR_ATTACHMENT0+ie),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&Ee.push(Se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),H)for(let ie=0;ie<A.length;ie++){t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,k.__webglColorRenderbuffer[ie]);let me=n.get(A[ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,k.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,k.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&c){let A=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Le(O){return Math.min(s.maxSamples,O.samples)}function ye(O){let A=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ke(O){let A=a.render.frame;h.get(O)!==A&&(h.set(O,A),O.update())}function Ne(O,A){let te=O.colorSpace,_e=O.format,de=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||te!==Ts&&te!==ki&&(wt.getTransfer(te)===Lt?(_e!==Cn||de!==Bn)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",te)),A}function ze(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=ee,this.resetTextureUnits=z,this.getTextureUnits=X,this.setTextureUnits=B,this.setTexture2D=Q,this.setTexture2DArray=se,this.setTexture3D=ae,this.setTextureCube=Z,this.rebindTextures=at,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=ye,this.dispose=R}function o5(i,e){function t(n,s=ki){let r,a=wt.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===Ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ef)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jl)return i.BYTE;if(n===Zl)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===Go)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===Gn)return i.HALF_FLOAT;if(n===tf)return i.ALPHA;if(n===nf)return i.RGB;if(n===Cn)return i.RGBA;if(n===yi)return i.DEPTH_COMPONENT;if(n===Ei)return i.DEPTH_STENCIL;if(n===sf)return i.RED;if(n===Qo)return i.RED_INTEGER;if(n===ss)return i.RG;if(n===Ko)return i.RG_INTEGER;if(n===Xo)return i.RGBA_INTEGER;if(n===oa||n===ca||n===la||n===fa)if(a===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jo||n===Zo||n===jo||n===ec)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tc||n===nc||n===ic||n===sc||n===rc||n===ha||n===ac)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tc||n===nc)return a===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sc)return r.COMPRESSED_R11_EAC;if(n===rc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ha)return r.COMPRESSED_RG11_EAC;if(n===ac)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===oc||n===cc||n===lc||n===fc||n===hc||n===uc||n===dc||n===pc||n===Uc||n===mc||n===gc||n===xc||n===vc||n===_c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_c)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yc||n===bc||n===Mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yc)return a===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sc||n===Ec||n===ua||n===wc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var c5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l5=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Rf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Zr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wt({vertexShader:c5,fragmentShader:l5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cf=class extends bi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,p=null,m=null,U=null,x=typeof XRWebGLBinding<"u",d=new Rf,f={},_=t.getContextAttributes(),b=null,v=null,T=[],y=[],g=new dt,M=null,F=null,N=new dn;N.viewport=new St;let D=new dn;D.viewport=new St;let $=[N,D],S=new Vo,E=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Q=T[W];return Q===void 0&&(Q=new ur,T[W]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(W){let Q=T[W];return Q===void 0&&(Q=new ur,T[W]=Q),Q.getGripSpace()},this.getHand=function(W){let Q=T[W];return Q===void 0&&(Q=new ur,T[W]=Q),Q.getHandSpace()};function C(W){let Q=y.indexOf(W.inputSource);if(Q===-1)return;let se=T[Q];se!==void 0&&(se.update(W.inputSource,W.frame,l||a),se.dispatchEvent({type:W.type,data:W.inputSource}))}function w(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",w),s.removeEventListener("inputsourceschange",I);for(let W=0;W<T.length;W++){let Q=y[W];Q!==null&&(y[W]=null,T[W].disconnect(Q))}E=null,R=null,d.reset();for(let W in f)delete f[W];if(e.setRenderTarget(b),m=null,p=null,u=null,s=null,v=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(g.width,g.height,!1),F!==null){let W=F.camera;W.fov=F.fov,W.zoom=F.zoom,W.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return U},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",w),s.addEventListener("inputsourceschange",I),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,ae=null,Z=null;_.depth&&(Z=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=_.stencil?Ei:yi,ae=_.stencil?zs:fi);let Me={colorFormat:t.RGBA8,depthFormat:Z,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(Me),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),v=new _n(p.textureWidth,p.textureHeight,{format:Cn,type:Bn,depthTexture:new zi(p.textureWidth,p.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let se={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new _n(m.framebufferWidth,m.framebufferHeight,{format:Cn,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function I(W){for(let Q=0;Q<W.removed.length;Q++){let se=W.removed[Q],ae=y.indexOf(se);ae>=0&&(y[ae]=null,T[ae].disconnect(se))}for(let Q=0;Q<W.added.length;Q++){let se=W.added[Q],ae=y.indexOf(se);if(ae===-1){for(let Me=0;Me<T.length;Me++)if(Me>=y.length){y.push(se),ae=Me;break}else if(y[Me]===null){y[Me]=se,ae=Me;break}if(ae===-1)break}let Z=T[ae];Z&&Z.connect(se)}}function P(W,Q){Q===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Q.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let Q=W.near,se=W.far;d.texture!==null&&(d.depthNear>0&&(Q=d.depthNear),d.depthFar>0&&(se=d.depthFar)),S.near=D.near=N.near=Q,S.far=D.far=N.far=se,(E!==S.near||R!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),E=S.near,R=S.far),S.layers.mask=W.layers.mask|6,N.layers.mask=S.layers.mask&-5,D.layers.mask=S.layers.mask&-3;let ae=W.parent,Z=S.cameras;P(S,ae);for(let Me=0;Me<Z.length;Me++)P(Z[Me],ae);S.projectionMatrix.copy(N.projectionMatrix),S.projectionMatrixInverse.copy(N.projectionMatrixInverse),F===null&&W.isPerspectiveCamera&&(F={camera:W,fov:W.fov,zoom:W.zoom}),z(W,S,ae)};function z(W,Q,se){se===null?W.matrix.copy(Q.matrixWorld):(W.matrix.copy(se.matrixWorld),W.matrix.invert(),W.matrix.multiply(Q.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=bo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(W){c=W,p!==null&&(p.fixedFoveation=W),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=W)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(S)},this.getCameraTexture=function(W){return f[W]};let X=null;function B(W,Q){if(h=Q.getViewerPose(l||a),U=Q,h!==null){let se=h.views;m!==null&&(e.setRenderTargetFramebuffer(v,m.framebuffer),e.setRenderTarget(v));let ae=!1;se.length!==S.cameras.length&&(S.cameras.length=0,ae=!0);for(let xe=0;xe<se.length;xe++){let Te=se[xe],Re=null;if(m!==null)Re=m.getViewport(Te);else{let st=u.getViewSubImage(p,Te);Re=st.viewport,xe===0&&(e.setRenderTargetTextures(v,st.colorTexture,st.depthStencilTexture),e.setRenderTarget(v))}let we=$[xe];we===void 0&&(we=new dn,we.layers.enable(xe),we.viewport=new St,$[xe]=we),we.matrix.fromArray(Te.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(Te.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(Re.x,Re.y,Re.width,Re.height),xe===0&&(S.matrix.copy(we.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ae===!0&&S.cameras.push(we)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let xe=u.getDepthInformation(se[0]);xe&&xe.isValid&&xe.texture&&d.init(xe,s.renderState)}if(Z&&Z.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let xe=0;xe<se.length;xe++){let Te=se[xe].camera;if(Te){let Re=f[Te];Re||(Re=new Zr,f[Te]=Re);let we=u.getCameraImage(Te);Re.sourceTexture=we}}}}for(let se=0;se<T.length;se++){let ae=y[se],Z=T[se];ae!==null&&Z!==void 0&&Z.update(ae,Q,l||a)}X&&X(W,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),U=null}let ee=new ud;ee.setAnimationLoop(B),this.setAnimationLoop=function(W){X=W},this.dispose=function(){}}},f5=new Vt,bd=new pt;bd.set(-1,0,0,0,1,0,0,0,1);function h5(i,e){function t(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function n(d,f){f.color.getRGB(d.fogColor.value,uf(i)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function s(d,f,_,b,v){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(d,f):f.isMeshLambertMaterial?(r(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(d,f),u(d,f)):f.isMeshPhongMaterial?(r(d,f),h(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(d,f),p(d,f),f.isMeshPhysicalMaterial&&m(d,f,v)):f.isMeshMatcapMaterial?(r(d,f),U(d,f)):f.isMeshDepthMaterial?r(d,f):f.isMeshDistanceMaterial?(r(d,f),x(d,f)):f.isMeshNormalMaterial?r(d,f):f.isLineBasicMaterial?(a(d,f),f.isLineDashedMaterial&&o(d,f)):f.isPointsMaterial?c(d,f,_,b):f.isSpriteMaterial?l(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,t(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===pn&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,t(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===pn&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,t(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,t(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);let _=e.get(f),b=_.envMap,v=_.envMapRotation;b&&(d.envMap.value=b,d.envMapRotation.value.setFromMatrix4(f5.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(bd),d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,d.aoMapTransform))}function a(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform))}function o(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function c(d,f,_,b){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*_,d.scale.value=b*.5,f.map&&(d.map.value=f.map,t(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function l(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function h(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function u(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function p(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function m(d,f,_){d.ior.value=f.ior,f.diffuseRoughness>0&&(d.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===pn&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.retroreflectivity>0&&(d.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,d.specularIntensityMapTransform))}function U(d,f){f.matcap&&(d.matcap.value=f.matcap)}function x(d,f){let _=e.get(f).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function u5(i,e,t,n){let s={},r={};function a(_,b){let v=b.program;n.uniformBlockBinding(_,v,s[_.id])}function o(_,b){let v=s[_.id];v===void 0&&(U(_),v=c(_),s[_.id]=v,_.addEventListener("dispose",d));let T=b.program;n.updateUBOMapping(_,T);let y=e.render.frame;r[_.id]!==y&&(l(_),r[_.id]=y)}function c(_){let b=i.createBuffer(),v=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,v,T),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(_){let b=s[_.id],v=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let y=0,g=v.length;y<g;y++){let M=v[y];if(Array.isArray(M))for(let F=0,N=M.length;F<N;F++)h(M[F],y,F,T);else h(M,y,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,b,v,T){if(p(_,b,v,T)===!0){let y=_.__offset,g=_.value;if(Array.isArray(g)){let M=0;for(let F=0;F<g.length;F++){let N=g[F],D=x(N,!0);u(N,_.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,_.__data)}}function u(_,b,v){typeof _=="number"||typeof _=="boolean"?b[v]=_:_.isMatrix3?(b[v]=_.elements[0],b[v+1]=_.elements[1],b[v+2]=_.elements[2],b[v+3]=0,b[v+4]=_.elements[3],b[v+5]=_.elements[4],b[v+6]=_.elements[5],b[v+7]=0,b[v+8]=_.elements[6],b[v+9]=_.elements[7],b[v+10]=_.elements[8],b[v+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-v),v):_.toArray(b,v)}function p(_,b,v,T){let y=_.value,g=b+"_"+v;if(Array.isArray(y)){T[g]===void 0&&(T[g]=[]);let M=T[g],F=!1;for(let N=0;N<y.length;N++)m(y[N],M,N)===!0&&(F=!0);return F}return m(y,T,g)}function m(_,b,v){if(b[v]===void 0)return typeof _=="number"||typeof _=="boolean"?b[v]=_:ArrayBuffer.isView(_)?b[v]=_.slice():b[v]=_.clone(),!0;{let T=b[v];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return b[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function U(_){let b=_.uniforms,v=0,T=16;for(let g=0,M=b.length;g<M;g++){let F=Array.isArray(b[g])?b[g]:[b[g]];for(let N=0,D=F.length;N<D;N++){let $=F[N],S=Array.isArray($.value)?$.value:[$.value],E=Array.isArray(b[g])||Array.isArray($.value),R=v;for(let w=0,I=S.length;w<I;w++){let P=S[w],z=x(P,E),X=v%T,B=X%z.boundary,ee=X+B;v+=B,ee!==0&&T-ee<z.storage&&(v+=T-ee),w===0&&(R=v),v+=z.storage}let C=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new C((v-R)/Float32Array.BYTES_PER_ELEMENT),$.__offset=R}}let y=v%T;return y>0&&(v+=T-y),_.__size=v,_.__cache={},this}function x(_,b){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):ft("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function d(_){let b=_.target;b.removeEventListener("dispose",d),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:f}}var d5=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function p5(){return wi===null&&(wi=new pr(d5,16,16,ss,Gn),wi.name="DFG_LUT",wi.minFilter=rn,wi.magFilter=rn,wi.wrapS=Jn,wi.wrapT=Jn,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var Lc=class{constructor(e={}){let{canvas:t=zu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:m=Bn}=e;this.isWebGLRenderer=!0;let U;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");U=n.getContextAttributes().alpha}else U=a;let x=m,d=new Set([Xo,Ko,Qo]),f=new Set([Bn,fi,vr,zs,Ho,qo]),_=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,y=null,g=[],M=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,D=!1,$=null,S=null,E=null,R=null;this._outputColorSpace=In;let C=0,w=0,I=null,P=-1,z=null,X=new St,B=new St,ee=null,W=new vt(0),Q=0,se=t.width,ae=t.height,Z=1,Me=null,Ae=null,xe=new St(0,0,se,ae),Te=new St(0,0,se,ae),Re=!1,we=new Is,st=new Eo,Qe=!1,gt=!1,ot=new Vt,rt=new oe,He=new St,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function nt(){return I===null?Z:1}let q=n;function Ee(L,J){return t.getContext(L,J)}let Fe,Le,ye,Ke,Ne,ze,O,A,te,_e,de,Se,k,H,K,ie,me,Y,ce,Ue,Ie,Ce,Pe;try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",pe,!1),q===null){let J="webgl2";if(q=Ee(J,L),q===null)throw Ee(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(L){throw t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),ct("WebGLRenderer: "+L.message),L}function Ve(){Fe=new E2(q),Fe.init(),Ie=new o5(q,Fe),Le=new p2(q,Fe,e,Ie),ye=new r5(q,Fe),Le.reversedDepthBuffer&&p&&ye.buffers.depth.setReversed(!0),S=q.createFramebuffer(),E=q.createFramebuffer(),R=q.createFramebuffer(),Ke=new A2(q),Ne=new Gx,ze=new a5(q,Fe,ye,Ne,Le,Ie,Ke),O=new S2(N),A=new Tm(q),Ce=new u2(q,A),te=new w2(q,A,Ke,Ce),_e=new R2(q,te,A,Ce,Ke),Y=new I2(q,Le,ze),K=new U2(Ne),de=new Bx(N,O,Fe,Le,Ce,K),Se=new h5(N,Ne),k=new qx,H=new jx(Fe),me=new h2(N,O,ye,_e,U,c),ie=new s5(N,_e,Le),Pe=new u5(q,Ke,Le,ye),ce=new d2(q,Fe,Ke),Ue=new T2(q,Fe,Ke),Ke.programs=de.programs,N.capabilities=Le,N.extensions=Fe,N.properties=Ne,N.renderLists=k,N.shadowMap=ie,N.state=ye,N.info=Ke}x!==Bn&&(F=new N2(x,t.width,t.height,o,s,r));let G=new Cf(N,q);this.xr=G,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let L=Fe.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Fe.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(L){L===void 0||L===Z||(Z=L,this.setSize(se,ae,!1))},this.getSize=function(L){return L.set(se,ae)},this.setSize=function(L,J,ge=!0){if(G.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}se=L,ae=J,t.width=Math.floor(L*Z),t.height=Math.floor(J*Z),ge===!0&&(t.style.width=L+"px",t.style.height=J+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,L,J)},this.getDrawingBufferSize=function(L){return L.set(se*Z,ae*Z).floor()},this.setDrawingBufferSize=function(L,J,ge){se=L,ae=J,Z=ge,t.width=Math.floor(L*ge),t.height=Math.floor(J*ge),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,L,J)},this.setEffects=function(L){if(x===Bn){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let J=0;J<L.length;J++)if(L[J].isOutputPass===!0){ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(X)},this.getViewport=function(L){return L.copy(xe)},this.setViewport=function(L,J,ge,fe){L.isVector4?xe.set(L.x,L.y,L.z,L.w):xe.set(L,J,ge,fe),ye.viewport(X.copy(xe).multiplyScalar(nt()).round())},this.getScissor=function(L){return L.copy(Te)},this.setScissor=function(L,J,ge,fe){L.isVector4?Te.set(L.x,L.y,L.z,L.w):Te.set(L,J,ge,fe),ye.scissor(B.copy(Te).multiplyScalar(nt()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(L){ye.setScissorTest(Re=L)},this.setOpaqueSort=function(L){Me=L},this.setTransparentSort=function(L){Ae=L},this.getClearColor=function(L){return L.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(L=!0,J=!0,ge=!0){let fe=0;if(L){let he=!1;if(I!==null){let $e=I.texture.format;he=d.has($e)}if(he){let $e=I.texture.type,Xe=f.has($e),Ye=me.getClearColor(),Be=me.getClearAlpha(),it=Ye.r,lt=Ye.g,Et=Ye.b;Xe?(_[0]=it,_[1]=lt,_[2]=Et,_[3]=Be,q.clearBufferuiv(q.COLOR,0,_)):(b[0]=it,b[1]=lt,b[2]=Et,b[3]=Be,q.clearBufferiv(q.COLOR,0,b))}else fe|=q.COLOR_BUFFER_BIT}J&&(fe|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ge&&(fe|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),fe!==0&&q.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),$=L},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),F!==null&&F.dispose(),me.dispose(),k.dispose(),H.dispose(),ze.dispose(),Ne.dispose(),O.dispose(),_e.dispose(),te.dispose(),Ce.dispose(),Pe.dispose(),de.dispose(),G.dispose(),G.removeEventListener("sessionstart",V),G.removeEventListener("sessionend",j),ne.stop()};function ue(L){L.preventDefault(),ff("WebGLRenderer: Context Lost."),D=!0}function be(){ff("WebGLRenderer: Context Restored."),D=!1;let L=Ke.autoReset,J=ie.enabled,ge=ie.autoUpdate,fe=ie.needsUpdate,he=ie.type;Ve(),Ke.autoReset=L,ie.enabled=J,ie.autoUpdate=ge,ie.needsUpdate=fe,ie.type=he}function pe(L){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Oe(L){let J=L.target;J.removeEventListener("dispose",Oe),je(J)}function je(L){qe(L),Ne.remove(L)}function qe(L){let J=Ne.get(L).programs;J!==void 0&&(J.forEach(function(ge){de.releaseProgram(ge)}),(L.isShaderMaterial||L.isNodeMaterial)&&de.releaseShaderCache(L))}this.renderBufferDirect=function(L,J,ge,fe,he,$e){J===null&&(J=ke);let Xe=he.isMesh&&he.matrixWorld.determinantAffine()<0,Ye=un(L,J,ge,fe,he);ye.setMaterial(fe,Xe);let Be=ge.index,it=1;if(fe.wireframe===!0){if(Be=te.getWireframeAttribute(ge),Be===void 0)return;it=2}let lt=ge.drawRange,Et=ge.attributes.position,tt=lt.start*it,bt=(lt.start+lt.count)*it;$e!==null&&(tt=Math.max(tt,$e.start*it),bt=Math.min(bt,($e.start+$e.count)*it)),Be!==null?(tt=Math.max(tt,0),bt=Math.min(bt,Be.count)):Et!=null&&(tt=Math.max(tt,0),bt=Math.min(bt,Et.count));let Kt=bt-tt;if(Kt<0||Kt===1/0)return;Ce.setup(he,fe,Ye,ge,Be);let Dt,Ft=ce;if(Be!==null&&(Dt=A.get(Be),Ft=Ue,Ft.setIndex(Dt)),he.isMesh)fe.wireframe===!0?(ye.setLineWidth(fe.wireframeLinewidth*nt()),Ft.setMode(q.LINES)):Ft.setMode(q.TRIANGLES);else if(he.isLine){let mn=fe.linewidth;mn===void 0&&(mn=1),ye.setLineWidth(mn*nt()),he.isLineSegments?Ft.setMode(q.LINES):he.isLineLoop?Ft.setMode(q.LINE_LOOP):Ft.setMode(q.LINE_STRIP)}else he.isPoints?Ft.setMode(q.POINTS):he.isSprite&&Ft.setMode(q.TRIANGLES);if(he.isBatchedMesh)if(Fe.get("WEBGL_multi_draw"))Ft.renderMultiDraw(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount);else{let mn=he._multiDrawStarts,Je=he._multiDrawCounts,Tn=he._multiDrawCount,Ct=Be?A.get(Be).bytesPerElement:1,us=Ne.get(fe).currentProgram.getUniforms();for(let gn=0;gn<Tn;gn++)us.setValue(q,"_gl_DrawID",gn),Ft.render(mn[gn]/Ct,Je[gn])}else if(he.isInstancedMesh)Ft.renderInstances(tt,Kt,he.count);else if(ge.isInstancedBufferGeometry){let mn=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,Je=Math.min(ge.instanceCount,mn);Ft.renderInstances(tt,Kt,Je)}else Ft.render(tt,Kt)};function Ut(L,J,ge,fe){$!==null&&L.isNodeMaterial&&$.setObject(fe,L),Qe===!0&&K.setState(L,ge,!1),L.transparent===!0&&L.side===Jt&&L.forceSinglePass===!1?(L.side=pn,L.needsUpdate=!0,et(L,J,fe),L.side=ts,L.needsUpdate=!0,et(L,J,fe),L.side=Jt):et(L,J,fe)}this.compile=function(L,J,ge=null){ge===null&&(ge=L),$!==null&&$.renderStart(L,J,ge),y=H.get(ge),y.init(J),M.push(y),ge.traverseVisible(function(he){he.isLight&&he.layers.test(J.layers)&&(y.pushLight(he),he.castShadow&&y.pushShadow(he))}),L!==ge&&L.traverseVisible(function(he){he.isLight&&he.layers.test(J.layers)&&(y.pushLight(he),he.castShadow&&y.pushShadow(he))}),y.setupLights(),$!==null&&$.updateLights(y.state.lightsArray),gt=this.localClippingEnabled,Qe=K.init(this.clippingPlanes,gt),Qe===!0&&K.setGlobalState(this.clippingPlanes,J),$!==null&&ie.render(y.state.shadowsArray,ge,J);let fe=new Set;return L.traverse(function(he){if(!(he.isMesh||he.isPoints||he.isLine||he.isSprite))return;let $e=he.material;if($e)if(Array.isArray($e))for(let Xe=0;Xe<$e.length;Xe++){let Ye=$e[Xe];Ut(Ye,ge,J,he),fe.add(Ye)}else Ut($e,ge,J,he),fe.add($e)}),y=M.pop(),$!==null&&$.renderEnd(),fe},this.compileAsync=function(L,J,ge=null){let fe=this.compile(L,J,ge);return new Promise(he=>{function $e(){if(fe.forEach(function(Xe){let Be=Ne.get(Xe).currentProgram;(Be===void 0||Be.isReady())&&fe.delete(Xe)}),fe.size===0){he(L);return}setTimeout($e,10)}Fe.get("KHR_parallel_shader_compile")!==null?$e():setTimeout($e,10)})};let yt=null;function zt(L){yt&&yt(L)}function V(){ne.stop()}function j(){ne.start()}let ne=new ud;ne.setAnimationLoop(zt),typeof self<"u"&&ne.setContext(self),this.setAnimationLoop=function(L){yt=L,G.setAnimationLoop(L),L===null?ne.stop():ne.start()},G.addEventListener("sessionstart",V),G.addEventListener("sessionend",j),this.render=function(L,J){if(J!==void 0&&J.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;$!==null&&$.renderStart(L,J);let ge=G.enabled===!0&&G.isPresenting===!0,fe=F!==null&&(I===null||ge)&&F.begin(N,I);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(G.cameraAutoUpdate===!0&&G.updateCamera(J),J=G.getCamera()),L.isScene===!0&&L.onBeforeRender(N,L,J,I),y=H.get(L,M.length),y.init(J),y.state.textureUnits=ze.getTextureUnits(),M.push(y),ot.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?st.setFromArrayCamera(J):we.setFromProjectionMatrix(ot,Zn,J.reversedDepth),gt=this.localClippingEnabled,Qe=K.init(this.clippingPlanes,gt),T=k.get(L,g.length),T.init(),g.push(T),this.info.render.frame++,G.enabled===!0&&G.isPresenting===!0){let Xe=N.xr.getDepthSensingMesh();Xe!==null&&le(Xe,J,-1/0,N.sortObjects)}le(L,J,0,N.sortObjects),T.finish(),$!==null&&$.updateLights(y.state.lightsArray),N.sortObjects===!0&&T.sort(Me,Ae),at=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,at&&me.addToRenderList(T,L),this.info.autoReset===!0&&this.info.reset(),Qe===!0&&K.beginShadows();let he=y.state.shadowsArray;if(ie.render(he,L,J),Qe===!0&&K.endShadows(),(fe&&F.hasRenderPass())===!1){let Xe=T.opaque,Ye=T.transmissive;if(y.setupLights(),J.isArrayCamera){let Be=J.cameras;if(Ye.length>0)for(let it=0,lt=Be.length;it<lt;it++){let Et=Be[it];ve(Xe,Ye,L,Et)}at&&me.render(L);for(let it=0,lt=Be.length;it<lt;it++){let Et=Be[it];re(T,L,Et,Et.viewport)}}else Ye.length>0&&ve(Xe,Ye,L,J),at&&me.render(L),re(T,L,J)}I!==null&&w===0&&(ze.updateMultisampleRenderTarget(I),ze.updateRenderTargetMipmap(I)),fe&&F.end(N),L.isScene===!0&&L.onAfterRender(N,L,J),Ce.resetDefaultState(),P=-1,z=null,M.pop(),M.length>0?(y=M[M.length-1],ze.setTextureUnits(y.state.textureUnits),Qe===!0&&K.setGlobalState(N.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,$!==null&&$.renderEnd()};function le(L,J,ge,fe){if(L.visible===!1)return;if(L.layers.test(J.layers)){if(L.isGroup)ge=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(J);else if(L.isLight)y.pushLight(L),L.castShadow&&y.pushShadow(L);else if(L.isSprite){let Xe=J.isArrayCamera?st:we;if(!L.frustumCulled||L.intersectsFrustum(Xe)){fe&&He.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ot);let Ye=_e.update(L),Be=L.material;Be.visible&&T.push(L,Ye,Be,ge,He.z,null,J)}}else if(L.isMesh||L.isLine||L.isPoints){let Xe=J.isArrayCamera?st:we;if(!L.frustumCulled||L.intersectsFrustum(Xe)){let Ye=_e.update(L),Be=L.material;if(fe&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),He.copy(L.boundingSphere.center)):(Ye.boundingSphere===null&&Ye.computeBoundingSphere(),He.copy(Ye.boundingSphere.center)),He.applyMatrix4(L.matrixWorld).applyMatrix4(ot)),Array.isArray(Be)){let it=Ye.groups;for(let lt=0,Et=it.length;lt<Et;lt++){let tt=it[lt],bt=Be[tt.materialIndex];bt&&bt.visible&&T.push(L,Ye,bt,ge,He.z,tt,J)}}else Be.visible&&T.push(L,Ye,Be,ge,He.z,null,J)}}}let $e=L.children;for(let Xe=0,Ye=$e.length;Xe<Ye;Xe++)le($e[Xe],J,ge,fe)}function re(L,J,ge,fe){let{opaque:he,transmissive:$e,transparent:Xe}=L;y.setupLightsView(ge),Qe===!0&&K.setGlobalState(N.clippingPlanes,ge),fe&&ye.viewport(X.copy(fe)),he.length>0&&De(he,J,ge),$e.length>0&&De($e,J,ge),Xe.length>0&&De(Xe,J,ge),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function ve(L,J,ge,fe){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[fe.id]===void 0){let tt=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[fe.id]=new _n(1,1,{generateMipmaps:!0,type:tt?Gn:Bn,minFilter:li,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let $e=y.state.transmissionRenderTarget[fe.id],Xe=fe.viewport||X;$e.setSize(Xe.z*N.transmissionResolutionScale,Xe.w*N.transmissionResolutionScale);let Ye=N.getRenderTarget(),Be=N.getActiveCubeFace(),it=N.getActiveMipmapLevel();N.setRenderTarget($e),N.getClearColor(W),Q=N.getClearAlpha(),Q<1&&N.setClearColor(16777215,.5),N.clear(),at&&me.render(ge);let lt=N.toneMapping;N.toneMapping=Si;let Et=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),y.setupLightsView(fe),Qe===!0&&K.setGlobalState(N.clippingPlanes,fe),De(L,ge,fe),ze.updateMultisampleRenderTarget($e),ze.updateRenderTargetMipmap($e),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let bt=0,Kt=J.length;bt<Kt;bt++){let Dt=J[bt],{object:Ft,geometry:mn,material:Je,group:Tn}=Dt;if(Je.side===Jt&&Ft.layers.test(fe.layers)){let Ct=Je.side;Je.side=pn,Je.needsUpdate=!0,Ze(Ft,ge,fe,mn,Je,Tn),Je.side=Ct,Je.needsUpdate=!0,tt=!0}}tt===!0&&(ze.updateMultisampleRenderTarget($e),ze.updateRenderTargetMipmap($e))}N.setRenderTarget(Ye,Be,it),N.setClearColor(W,Q),Et!==void 0&&(fe.viewport=Et),N.toneMapping=lt}function De(L,J,ge){let fe=J.isScene===!0?J.overrideMaterial:null;for(let he=0,$e=L.length;he<$e;he++){let Xe=L[he],{object:Ye,geometry:Be,group:it}=Xe,lt=Xe.material;lt.allowOverride===!0&&fe!==null&&(lt=fe),Ye.layers.test(ge.layers)&&Ze(Ye,J,ge,Be,lt,it)}}function Ze(L,J,ge,fe,he,$e){$!==null&&he.isNodeMaterial&&$.setObject(L,he),L.onBeforeRender(N,J,ge,fe,he,$e),L.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),he.onBeforeRender(N,J,ge,fe,L,$e),he.transparent===!0&&he.side===Jt&&he.forceSinglePass===!1?(he.side=pn,he.needsUpdate=!0,N.renderBufferDirect(ge,J,fe,he,L,$e),he.side=ts,he.needsUpdate=!0,N.renderBufferDirect(ge,J,fe,he,L,$e),he.side=Jt):N.renderBufferDirect(ge,J,fe,he,L,$e),L.onAfterRender(N,J,ge,fe,he,$e)}function Ge(L){let J=0;for(let ge of L)ge.texture!==null&&J++;return J}function et(L,J,ge){J.isScene!==!0&&(J=ke);let fe=Ne.get(L),he=y.state.lights,$e=y.state.shadowsArray,Xe=he.state.version,Ye=de.getParameters(L,he.state,$e,J,ge,y.state.lightProbeGridArray),Be=de.getProgramCacheKey(Ye),it=fe.programs;fe.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?J.environment:null,fe.fog=J.fog;let lt=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;fe.envMap=O.get(L.envMap||fe.environment,lt),fe.envMapRotation=fe.environment!==null&&L.envMap===null?J.environmentRotation:L.envMapRotation,it===void 0&&(L.addEventListener("dispose",Oe),it=new Map,fe.programs=it,fe.programVariants=new Map);let Et=it.get(Be);if(Et!==void 0){if(fe.currentProgram===Et&&fe.lightsStateVersion===Xe)return qt(L,Ye),Et}else Ye.uniforms=de.getUniforms(L),$!==null&&L.isNodeMaterial&&$.build(L,ge,Ye),L.onBeforeCompile(Ye,N),Et=de.acquireProgram(Ye,Be),it.set(Be,Et),fe.uniforms=Ye.uniforms;let tt=fe.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(tt.clippingPlanes=K.uniform),qt(L,Ye),fe.needsLights=hs(L),fe.lightsStateVersion=Xe,fe.needsLights&&(tt.ambientLightColor.value=he.state.ambient,tt.sunLights.value=he.state.sun,tt.sunLightShadows.value=he.state.sunShadow,tt.directionalLights.value=he.state.directional,tt.directionalLightShadows.value=he.state.directionalShadow,tt.spotLights.value=he.state.spot,tt.spotLightShadows.value=he.state.spotShadow,tt.rectAreaLights.value=he.state.rectArea,tt.ltc_1.value=he.state.rectAreaLTC1,tt.ltc_2.value=he.state.rectAreaLTC2,tt.pointLights.value=he.state.point,tt.pointLightShadows.value=he.state.pointShadow,tt.hemisphereLights.value=he.state.hemi,tt.sunShadowMatrix.value=he.state.sunShadowMatrix,tt.sunShadowCascade.value=he.state.sunShadowCascade,tt.directionalShadowMatrix.value=he.state.directionalShadowMatrix,tt.spotLightMatrix.value=he.state.spotLightMatrix,tt.spotLightMap.value=he.state.spotLightMap,tt.pointShadowMatrix.value=he.state.pointShadowMatrix),fe.numLightProbeGrids=Ge(y.state.lightProbeGridArray),fe.currentProgram=Et,fe.uniformsList=null,Et}function xt(L,J,ge,fe,he){let $e=Ne.get(L),Xe=$e.currentProgram.id+","+fe+","+he,Ye=$e.programVariants.get(Xe);return Ye===void 0?(Ye=et(L,J,ge),$e.programVariants.set(Xe,Ye)):($e.currentProgram=Ye,$e.uniformsList=null,$e.outputColorSpace=fe,$e.toneMapping=he),Ye}function Mt(L){if(L.uniformsList===null){let J=L.currentProgram.getUniforms();L.uniformsList=_r.seqWithValue(J.seq,L.uniforms)}return L.uniformsList}function qt(L,J){let ge=Ne.get(L);ge.outputColorSpace=J.outputColorSpace,ge.batching=J.batching,ge.batchingColor=J.batchingColor,ge.instancing=J.instancing,ge.instancingColor=J.instancingColor,ge.instancingMorph=J.instancingMorph,ge.skinning=J.skinning,ge.morphTargets=J.morphTargets,ge.morphNormals=J.morphNormals,ge.morphColors=J.morphColors,ge.morphTargetsCount=J.morphTargetsCount,ge.numClippingPlanes=J.numClippingPlanes,ge.numIntersection=J.numClipIntersection,ge.vertexAlphas=J.vertexAlphas,ge.vertexTangents=J.vertexTangents,ge.toneMapping=J.toneMapping}function un(L,J,ge,fe,he){J.isScene!==!0&&(J=ke),ze.resetTextureUnits();let $e=J.fog,Xe=fe.isMeshStandardMaterial||fe.isMeshLambertMaterial||fe.isMeshPhongMaterial?J.environment:null,Ye=I===null?N.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:wt.workingColorSpace,Be=fe.isMeshStandardMaterial||fe.isMeshLambertMaterial&&!fe.envMap||fe.isMeshPhongMaterial&&!fe.envMap,it=O.get(fe.envMap||Xe,Be),lt=fe.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,Et=!!ge.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),tt=!!ge.morphAttributes.position,bt=!!ge.morphAttributes.normal,Kt=!!ge.morphAttributes.color,Dt=Si;fe.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Dt=N.toneMapping);let Ft=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,mn=Ft!==void 0?Ft.length:0,Je=Ne.get(fe),Tn=y.state.lights;if(Qe===!0&&(gt===!0||L!==z)){let kt=L===z&&fe.id===P;K.setState(fe,L,kt)}let Ct=!1,us=!1;fe.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==Tn.state.version||he.isBatchedMesh&&Je.batching===!1||!he.isBatchedMesh&&Je.batching===!0||he.isBatchedMesh&&Je.batchingColor===!0&&he._colorsTexture===null||he.isBatchedMesh&&Je.batchingColor===!1&&he._colorsTexture!==null||he.isInstancedMesh&&Je.instancing===!1||!he.isInstancedMesh&&Je.instancing===!0||he.isSkinnedMesh&&Je.skinning===!1||!he.isSkinnedMesh&&Je.skinning===!0||he.isInstancedMesh&&Je.instancingColor===!0&&he.instanceColor===null||he.isInstancedMesh&&Je.instancingColor===!1&&he.instanceColor!==null||he.isInstancedMesh&&Je.instancingMorph===!0&&he.morphTexture===null||he.isInstancedMesh&&Je.instancingMorph===!1&&he.morphTexture!==null||Je.envMap!==it||fe.fog===!0&&Je.fog!==$e||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==K.numPlanes||Je.numIntersection!==K.numIntersection)||Je.vertexAlphas!==lt||Je.vertexTangents!==Et||Je.morphTargets!==tt||Je.morphNormals!==bt||Je.morphColors!==Kt||Je.morphTargetsCount!==mn||Je.numLightProbeGrids!==Ge(y.state.lightProbeGridArray)?Ct=!0:(Je.outputColorSpace!==Ye||Je.toneMapping!==Dt)&&(us=!0):(Ct=!0,Je.__version=fe.version);let gn=Je.currentProgram;(Ct===!0||us===!0)&&(gn=us===!0?xt(fe,J,he,Ye,Dt):et(fe,J,he),$&&fe.isNodeMaterial&&$.onUpdateProgram(fe,gn,Je));let Ea=!1,Vi=!1,ds=!1,Rt=gn.getUniforms(),fn=Je.uniforms;if(ye.useProgram(gn.program)&&(Ea=!0,Vi=!0,ds=!0),fe.id!==P&&(P=fe.id,Vi=!0),Ea||z!==L){ye.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Rt.setValue(q,"projectionMatrix",L.projectionMatrix),Rt.setValue(q,"viewMatrix",L.matrixWorldInverse);let nn=Rt.map.cameraPosition;nn!==void 0&&nn.setValue(q,rt.setFromMatrixPosition(L.matrixWorld)),Le.logarithmicDepthBuffer&&Rt.setValue(q,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&Rt.setValue(q,"isOrthographic",L.isOrthographicCamera===!0),z!==L&&(z=L,Vi=!0,ds=!0)}if(Je.needsLights&&(Tn.state.sunShadowMap.length>0&&Rt.setValue(q,"sunShadowMap",Tn.state.sunShadowMap,ze),Tn.state.directionalShadowMap.length>0&&Rt.setValue(q,"directionalShadowMap",Tn.state.directionalShadowMap,ze),Tn.state.spotShadowMap.length>0&&Rt.setValue(q,"spotShadowMap",Tn.state.spotShadowMap,ze),Tn.state.pointShadowMap.length>0&&Rt.setValue(q,"pointShadowMap",Tn.state.pointShadowMap,ze)),he.isSkinnedMesh){Rt.setOptional(q,he,"bindMatrix"),Rt.setOptional(q,he,"bindMatrixInverse");let kt=he.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),Rt.setValue(q,"boneTexture",kt.boneTexture,ze))}he.isBatchedMesh&&(Rt.setOptional(q,he,"batchingTexture"),Rt.setValue(q,"batchingTexture",he._matricesTexture,ze),Rt.setOptional(q,he,"batchingIdTexture"),Rt.setValue(q,"batchingIdTexture",he._indirectTexture,ze),Rt.setOptional(q,he,"batchingColorTexture"),he._colorsTexture!==null&&Rt.setValue(q,"batchingColorTexture",he._colorsTexture,ze));let ni=ge.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&Y.update(he,ge,gn),(Vi||Je.receiveShadow!==he.receiveShadow)&&(Je.receiveShadow=he.receiveShadow,Rt.setValue(q,"receiveShadow",he.receiveShadow)),(fe.isMeshStandardMaterial||fe.isMeshLambertMaterial||fe.isMeshPhongMaterial)&&fe.envMap===null&&J.environment!==null&&(fn.envMapIntensity.value=J.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=p5()),Vi){if(Rt.setValue(q,"toneMappingExposure",N.toneMappingExposure),Je.needsLights&&Ui(fn,ds),$e&&fe.fog===!0&&Se.refreshFogUniforms(fn,$e),Se.refreshMaterialUniforms(fn,fe,Z,ae,y.state.transmissionRenderTarget[L.id]),Je.needsLights&&Je.numLightProbeGrids>0){let kt=v,nn=0;for(let mi of y.state.lightProbeGridArray)mi.texture!==null&&(kt.textures[nn]=mi.texture,kt.min[nn]=mi.boundingBox.min,kt.max[nn]=mi.boundingBox.max,kt.resolution[nn]=mi.resolution,kt.intensity[nn]=mi.intensity,nn++);for(let mi in kt)kt[mi].length=nn;fn.probesSH.value=kt.textures,fn.probesMin.value=kt.min,fn.probesMax.value=kt.max,fn.probesResolution.value=kt.resolution,fn.probesIntensity.value=kt.intensity}_r.upload(q,Mt(Je),fn,ze)}if(fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(_r.upload(q,Mt(Je),fn,ze),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&Rt.setValue(q,"center",he.center),Rt.setValue(q,"modelViewMatrix",he.modelViewMatrix),Rt.setValue(q,"normalMatrix",he.normalMatrix),Rt.setValue(q,"modelMatrix",he.matrixWorld),fe.uniformsGroups!==void 0){let kt=fe.uniformsGroups;for(let nn=0,mi=kt.length;nn<mi;nn++){let jf=kt[nn];Pe.update(jf,gn),Pe.bind(jf,gn)}}return gn}function Ui(L,J){L.ambientLightColor.needsUpdate=J,L.sunLights.needsUpdate=J,L.sunLightShadows.needsUpdate=J,L.directionalLights.needsUpdate=J,L.directionalLightShadows.needsUpdate=J,L.pointLights.needsUpdate=J,L.pointLightShadows.needsUpdate=J,L.spotLights.needsUpdate=J,L.spotLightShadows.needsUpdate=J,L.rectAreaLights.needsUpdate=J,L.hemisphereLights.needsUpdate=J}function hs(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(L,J,ge){let fe=Ne.get(L);fe.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,fe.__autoAllocateDepthBuffer===!1&&(fe.__useRenderToTexture=!1),Ne.get(L.texture).__webglTexture=J,Ne.get(L.depthTexture).__webglTexture=fe.__autoAllocateDepthBuffer?void 0:ge,fe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,J){let ge=Ne.get(L);ge.__webglFramebuffer=J,ge.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(L,J=0,ge=0){I=L,C=J,w=ge;let fe=null,he=!1,$e=!1;if(L){let Ye=Ne.get(L);if(Ye.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(q.FRAMEBUFFER,Ye.__webglFramebuffer),X.copy(L.viewport),B.copy(L.scissor),ee=L.scissorTest,ye.viewport(X),ye.scissor(B),ye.setScissorTest(ee),P=-1;return}else if(Ye.__webglFramebuffer===void 0)ze.setupRenderTarget(L);else if(Ye.__hasExternalTextures)ze.rebindTextures(L,Ne.get(L.texture).__webglTexture,Ne.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let lt=L.depthTexture;if(Ye.__boundDepthTexture!==lt){if(lt!==null&&Ne.has(lt)&&(L.width!==lt.image.width||L.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(L)}}let Be=L.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&($e=!0);let it=Ne.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(it[J])?fe=it[J][ge]:fe=it[J],he=!0):L.samples>0&&ze.useMultisampledRTT(L)===!1?fe=Ne.get(L).__webglMultisampledFramebuffer:Array.isArray(it)?fe=it[ge]:fe=it,X.copy(L.viewport),B.copy(L.scissor),ee=L.scissorTest}else X.copy(xe).multiplyScalar(Z).round(),B.copy(Te).multiplyScalar(Z).round(),ee=Re;if(ge!==0&&(fe=S),ye.bindFramebuffer(q.FRAMEBUFFER,fe)&&ye.drawBuffers(L,fe),ye.viewport(X),ye.scissor(B),ye.setScissorTest(ee),he){let Ye=Ne.get(L.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ye.__webglTexture,ge)}else if($e){let Ye=J;for(let Be=0;Be<L.textures.length;Be++){let it=Ne.get(L.textures[Be]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Be,it.__webglTexture,ge,Ye)}}else if(L!==null&&ge!==0){let Ye=Ne.get(L.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ye.__webglTexture,ge)}P=-1};function Zf(L){let J=Ne.get(L);return(J.__readFormat!==L.format||J.__readType!==L.type)&&(J.__readFormat=L.format,J.__readType=L.type,J.__formatReadable=Le.textureFormatReadable(L.format),J.__typeReadable=Le.textureTypeReadable(L.type)),J}this.readRenderTargetPixels=function(L,J,ge,fe,he,$e,Xe,Ye=0){if(!(L&&L.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=Ne.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Xe!==void 0&&(Be=Be[Xe]),Array.isArray(Be)&&(Be=Be[0]),Be){let it=ye.getBoundFramebuffer(q.READ_FRAMEBUFFER);ye.bindFramebuffer(q.READ_FRAMEBUFFER,Be);try{let lt=L.textures[Ye],Et=lt.format,tt=lt.type;L.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ye);let bt=Zf(lt);if(bt.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=L.width-fe&&ge>=0&&ge<=L.height-he&&q.readPixels(J,ge,fe,he,Ie.convert(Et),Ie.convert(tt),$e)}finally{ye.bindFramebuffer(q.READ_FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(L,J,ge,fe,he,$e,Xe,Ye=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=Ne.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Xe!==void 0&&(Be=Be[Xe]),Array.isArray(Be)&&(Be=Be[0]),Be)if(J>=0&&J<=L.width-fe&&ge>=0&&ge<=L.height-he){let it=ye.getBoundFramebuffer(q.READ_FRAMEBUFFER);ye.bindFramebuffer(q.READ_FRAMEBUFFER,Be);let lt=L.textures[Ye],Et=lt.format,tt=lt.type;L.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ye);let bt=Zf(lt);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Kt),q.bufferData(q.PIXEL_PACK_BUFFER,$e.byteLength,q.STREAM_READ),q.readPixels(J,ge,fe,he,Ie.convert(Et),Ie.convert(tt),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),ye.bindFramebuffer(q.READ_FRAMEBUFFER,it);let Dt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await ku(q,Dt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Kt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,$e),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Kt),q.deleteSync(Dt),$e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,J=null,ge=0){let fe=Math.pow(2,-ge),he=Math.floor(L.image.width*fe),$e=Math.floor(L.image.height*fe),Xe=J!==null?J.x:0,Ye=J!==null?J.y:0;ze.setTexture2D(L,0),ye.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,ge,0,0,Xe,Ye,he,$e),ye.unbindTexture()},this.copyTextureToTexture=function(L,J,ge=null,fe=null,he=0,$e=0){let Xe,Ye,Be,it,lt,Et,tt,bt,Kt,Dt=L.isCompressedTexture?L.mipmaps[$e]:L.image;if(ge!==null)Xe=ge.max.x-ge.min.x,Ye=ge.max.y-ge.min.y,Be=ge.isBox3?ge.max.z-ge.min.z:1,it=ge.min.x,lt=ge.min.y,Et=ge.isBox3?ge.min.z:0;else{let Rt=Math.pow(2,-he);Xe=Math.floor(L.width*Rt),Ye=Math.floor(L.height*Rt),L.isDataArrayTexture?Be=Dt.depth:L.isData3DTexture?Be=Math.floor(Dt.depth*Rt):Be=1,it=0,lt=0,Et=0}fe!==null?(tt=fe.x,bt=fe.y,Kt=fe.z):(tt=0,bt=0,Kt=0);let Ft=Ie.convert(J.format),mn=Ie.convert(J.type),Je;J.isData3DTexture?(ze.setTexture3D(J,0),Je=q.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(ze.setTexture2DArray(J,0),Je=q.TEXTURE_2D_ARRAY):(ze.setTexture2D(J,0),Je=q.TEXTURE_2D),ye.activeTexture(q.TEXTURE0),ye.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,J.flipY),ye.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),ye.pixelStorei(q.UNPACK_ALIGNMENT,J.unpackAlignment);let Tn=ye.getParameter(q.UNPACK_ROW_LENGTH),Ct=ye.getParameter(q.UNPACK_IMAGE_HEIGHT),us=ye.getParameter(q.UNPACK_SKIP_PIXELS),gn=ye.getParameter(q.UNPACK_SKIP_ROWS),Ea=ye.getParameter(q.UNPACK_SKIP_IMAGES);ye.pixelStorei(q.UNPACK_ROW_LENGTH,Dt.width),ye.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Dt.height),ye.pixelStorei(q.UNPACK_SKIP_PIXELS,it),ye.pixelStorei(q.UNPACK_SKIP_ROWS,lt),ye.pixelStorei(q.UNPACK_SKIP_IMAGES,Et);let Vi=L.isDataArrayTexture||L.isData3DTexture,ds=J.isDataArrayTexture||J.isData3DTexture;if(L.isDepthTexture){let Rt=Ne.get(L),fn=Ne.get(J),ni=Ne.get(Rt.__renderTarget),kt=Ne.get(fn.__renderTarget);ye.bindFramebuffer(q.READ_FRAMEBUFFER,ni.__webglFramebuffer),ye.bindFramebuffer(q.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let nn=0;nn<Be;nn++)Vi&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ne.get(L).__webglTexture,he,Et+nn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ne.get(J).__webglTexture,$e,Kt+nn)),q.blitFramebuffer(it,lt,it+Xe,lt+Ye,tt,bt,tt+Xe,bt+Ye,q.DEPTH_BUFFER_BIT,q.NEAREST);ye.bindFramebuffer(q.READ_FRAMEBUFFER,null),ye.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(he!==0||L.isRenderTargetTexture||Ne.has(L)){let Rt=Ne.get(L),fn=Ne.get(J);ye.bindFramebuffer(q.READ_FRAMEBUFFER,E),ye.bindFramebuffer(q.DRAW_FRAMEBUFFER,R);for(let ni=0;ni<Be;ni++)Vi?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Rt.__webglTexture,he,Et+ni):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Rt.__webglTexture,he),ds?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,fn.__webglTexture,$e,Kt+ni):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,fn.__webglTexture,$e),he!==0?q.blitFramebuffer(it,lt,it+Xe,lt+Ye,tt,bt,tt+Xe,bt+Ye,q.COLOR_BUFFER_BIT,q.NEAREST):ds?q.copyTexSubImage3D(Je,$e,tt,bt,Kt+ni,it,lt,Xe,Ye):q.copyTexSubImage2D(Je,$e,tt,bt,it,lt,Xe,Ye);ye.bindFramebuffer(q.READ_FRAMEBUFFER,null),ye.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else ds?L.isDataTexture||L.isData3DTexture?q.texSubImage3D(Je,$e,tt,bt,Kt,Xe,Ye,Be,Ft,mn,Dt.data):J.isCompressedArrayTexture?q.compressedTexSubImage3D(Je,$e,tt,bt,Kt,Dt.width,Dt.height,Be,Ft,Dt.data):q.texSubImage3D(Je,$e,tt,bt,Kt,Xe,Ye,Be,Ft,mn,Dt):L.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,$e,tt,bt,Xe,Ye,Ft,mn,Dt.data):L.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,$e,tt,bt,Dt.width,Dt.height,Ft,Dt.data):q.texSubImage2D(q.TEXTURE_2D,$e,tt,bt,Xe,Ye,Ft,mn,Dt);ye.pixelStorei(q.UNPACK_ROW_LENGTH,Tn),ye.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ct),ye.pixelStorei(q.UNPACK_SKIP_PIXELS,us),ye.pixelStorei(q.UNPACK_SKIP_ROWS,gn),ye.pixelStorei(q.UNPACK_SKIP_IMAGES,Ea),$e===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&q.generateMipmap(Je),ye.unbindTexture()},this.initRenderTarget=function(L){Ne.get(L).__webglFramebuffer===void 0&&ze.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ze.setTextureCube(L,0):L.isData3DTexture?ze.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ze.setTexture2DArray(L,0):ze.setTexture2D(L,0),ye.unbindTexture()},this.resetState=function(){C=0,w=0,I=null,ye.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};var Nf='"Noto Sans SC Local","DIN Alternate","DIN Condensed",Bahnschrift,"PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif',Mn='"Noto Sans SC Local","PingFang SC","Microsoft YaHei","Noto Sans SC","Avenir Next","Segoe UI",sans-serif',Lf=i=>i>=1?1:1+2.4*(i-1)**3+1.4*(i-1)**2,hi=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Md=i=>1-(1-i)**5;function Sd(i){let e=i.getContext("2d"),t=new Map,n=new oe,s=1920,r=1080,a=0,o=null,c=null,l="",h=null,u=null,p=null,m=null,U=null,x=new Map,d=(S,E,R=700)=>(e.font=`${R} ${E}px ${Nf}`,e.measureText(S).width);function f(S,E,R,C,w,I){let P=30*R,z=Math.max(d(C,P),w?d(w,P*.55,500):0)+34*R,X=(w?66:48)*R,B=9*R,ee=S-z/2,W=E-X-16*R;return e.save(),e.shadowColor="rgba(0,0,0,.45)",e.shadowBlur=12*R,e.shadowOffsetY=4*R,e.fillStyle=I?"#ffc21a":"#ffe14a",e.beginPath(),e.roundRect(ee,W,z,X,B),e.moveTo(S-9*R,W+X-1),e.lineTo(S,E),e.lineTo(S+9*R,W+X-1),e.closePath(),e.fill(),e.restore(),e.fillStyle="rgba(60,20,0,.55)",e.beginPath(),e.arc(S,W+7.5*R,3.4*R,0,7),e.fill(),e.fillStyle="#17110a",e.textAlign="center",e.textBaseline="alphabetic",e.font=`700 ${P}px ${Nf}`,e.fillText(C,S,W+39*R),w&&(e.font=`500 ${P*.55}px ${Nf}`,e.fillStyle="rgba(23,17,10,.78)",e.fillText(w,S,W+57*R)),{w:z,h:X+16*R}}let _=(S,E)=>{let R=e.createLinearGradient(0,S,0,E);return R.addColorStop(0,"#fffbe6"),R.addColorStop(.36,"#ffe08a"),R.addColorStop(.62,"#ffc23e"),R.addColorStop(1,"#f08c1a"),R},b=(S,E,R,C)=>{e.font=`${C} ${E}px ${Mn}`;let w=e.measureText(S).width;return w>R?E*R/w:E};function v(S,E,R,C,w,I,P=1){e.save(),e.translate(E,R),e.scale(P,P),e.font=`${w} ${C}px ${Mn}`,e.lineJoin="round",e.shadowColor=I,e.shadowBlur=C*.22,e.shadowOffsetY=C*.03,e.strokeStyle=I,e.lineWidth=C*.11,e.strokeText(S,0,0),e.shadowColor="transparent",e.fillStyle=_(-C*.84,C*.1),e.fillText(S,0,0),e.restore()}function T(S,E,R){let C=b(S,E,R,900),w=[S],I=0;if(C<E*.8){for(let P of Hs(S,2))if(P.length===2){let z=Math.min(...P.map(X=>b(X,1e4,R,900)));z>I*1.02&&(I=z,w=P)}}return I=Math.min(I,E),I>C*1.3?[w,I]:[[S],C]}function y(){let S=m.lines,E=r>s*1.2,R=s>r*1.3,C=s*(E?.86:R?.62:.8),w=S.at(-1),I=S.slice(0,-1),P=m.ink||"rgba(96,8,6,.86)",z=a-m.t0,X=Math.min(.055,1.1/Math.max(1,S.join("").length));e.save(),e.textAlign="center",e.textBaseline="alphabetic";let B=E?s*.235:r*(R?.205:.19),[ee,W]=R?[[w],b(w,B,C,900)]:T(w,E?s*.19:B,C).map((Re,we,st)=>we&&st[0].length<2?b(w,B,C,900):Re),Q=I.join("　"),se=Math.min(W*.52,E?s*.105:r*.085),ae=I.length>1&&(e.font=`800 ${se}px ${Mn}`,e.measureText(Q).width<C),Z=[...(ae?[Q]:I).map(Re=>[Re,b(Re,se,C,800),800]),...ee.map(Re=>[Re,W,900])],Me=Z.reduce((Re,we)=>Re+we[1]*1.16,0),Ae=Math.min(Me,r*(E?.38:.39));if(Ae<Me)for(let Re of Z)Re[1]*=Ae/Me;let xe=r*(E?.245:R?.215:.225)-Ae/2,Te=0;for(let[Re,we,st]of Z){xe+=we*1,e.font=`${st} ${we}px ${Mn}`;let Qe=[...Re],gt=e.measureText(Re).width,ot=s/2-gt/2,rt="";for(let He of Qe){let ke=rt+He,at=e.measureText(ke).width-e.measureText(rt).width,nt=hi((z-.05-Te*X)/.3);nt>0&&He.trim()&&(e.globalAlpha=Math.min(1,nt*3),v(He,ot+at/2,xe,we,st,P,.4+.6*Lf(nt))),ot+=at,rt=ke,Te++}xe+=we*.16}e.restore()}function g(){let S=a-U.t0,E=S-U.hit,R=hi((S-U.until)/.14);if(R>=1){U=null;return}let C=s/r,[w,I]=T(U.text,C<.8?s*.25:r*(C>1.3?.18:.17),s*(C>1.3?.5:.76)),P=r*(C<.8?.262:U.foot?.875:.935),z=E<0?.92-.1*hi(S/U.hit)**2:1.06+.16*Math.exp(-E*9),X=E<0?0:Math.exp(-E*2.2)*I*.035;e.save(),e.globalAlpha=1-R,e.textAlign="center",e.textBaseline="alphabetic",e.translate(s/2+X*Math.sin(S*91),P+X*Math.sin(S*73+1)),e.scale(z*(1+R*.7),z*(1+R*.7)),w.forEach((B,ee)=>v(B,0,(ee+1-w.length)*I*1.02,I,900,U.ink)),e.restore()}function M(S){let E=S.naturalWidth||S.width||1,R=S.naturalHeight||S.height||1,C=96/Math.max(E,R),w=Math.max(8,Math.round(E*C)),I=Math.max(8,Math.round(R*C)),P=document.createElement("canvas");P.width=w,P.height=I;let z=P.getContext("2d",{willReadFrequently:!0});z.drawImage(S,0,0,w,I);let X;try{X=z.getImageData(0,0,w,I).data}catch{return null}let B=(He,ke)=>X.subarray((ke*w+He)*4,(ke*w+He)*4+4),ee=(He,ke)=>Math.max(Math.abs(He[0]-ke[0]),Math.abs(He[1]-ke[1]),Math.abs(He[2]-ke[2])),W=[B(0,0),B(w-1,0),B(0,I-1),B(w-1,I-1)],Q=W.every(He=>He[3]>200),se=Q&&W.every(He=>ee(He,W[0])<20),ae={im:S,x:0,y:0,w:E,h:R,ratio:Math.min(3,Math.max(.5,E/R)),pad:0,plate:"#fffdf8"};if(Q&&!se)return ae;let Z=(He,ke)=>He>=0&&ke>=0&&He<w&&ke<I&&B(He,ke)[3]>110&&(!se||ee(B(He,ke),W[0])>28),Me=w,Ae=-1,xe=I,Te=-1,Re=0,we=0,st=0;for(let He=0;He<I;He++)for(let ke=0;ke<w;ke++){if(!Z(ke,He)||(Me=Math.min(Me,ke),Ae=Math.max(Ae,ke),xe=Math.min(xe,He),Te=Math.max(Te,He),Z(ke-1,He)&&Z(ke+1,He)&&Z(ke,He-1)&&Z(ke,He+1)))continue;let[at,nt,q]=B(ke,He),Ee=(at*.3+nt*.59+q*.11)/255;Re++,we+=Ee>.8,st+=Ee<.3}if(Ae<0)return Q?ae:null;Me=Math.max(0,Me-1),xe=Math.max(0,xe-1),Ae=Math.min(w,Ae+2),Te=Math.min(I,Te+2);let Qe=Me/C,gt=xe/C,ot=Math.min(E-Qe,(Ae-Me)/C),rt=Math.min(R-gt,(Te-xe)/C);return{im:S,x:Qe,y:gt,w:ot,h:rt,ratio:Math.min(3,Math.max(.6,ot/rt)),pad:.14,plate:se?`rgb(${W[0][0]},${W[0][1]},${W[0][2]})`:we<=Re*.1?"#fffdf8":st<=Re*.1?"":"#c8963a"}}function F(S,E,R,C,w,I){let P=C*w.pad,z=Math.min((R-P*2)/w.w,(C-P*2)/w.h),X=w.w*z,B=w.h*z;e.save(),e.shadowColor="rgba(0,0,0,.42)",e.shadowBlur=C*.14,e.shadowOffsetY=C*.04,e.fillStyle=w.plate||I,e.beginPath(),e.roundRect(S,E,R,C,C*.15),e.fill(),e.shadowColor="transparent",e.clip(),e.imageSmoothingQuality="high",e.drawImage(w.im,w.x,w.y,w.w,w.h,S+(R-X)/2,E+(C-B)/2,X,B),e.restore()}function N(){let S=Md(hi((a-p.t0)/.7)),E=r>s*1.2,R=s>r*1.3,C=E?s/1080:r/1080,w=!!(p.title&&p.sub),I=(p.at?p.at*r:r-(E?118:p.foot?106:58)*C-(w?0:14*C))+(1-S)*90*C,P=s*(E?.8:.7),z=p.ink||"rgba(70,4,4,.80)";e.save(),e.globalAlpha=S,e.textAlign="left",e.textBaseline="alphabetic";let X=p.card,B=(E?76:62)*C*(p.at?1.45:1),ee=(E?40:34)*C,W=X?Math.min((p.title||p.sub?E?156:130:E?210:170)*C,s*.3/X.ratio):0,Q=X?W*X.ratio:0,se=X&&(p.title||p.sub)?Q+W*.2:0,ae=p.title?b(p.title,B,P-se,800):0,Z=p.sub?b(p.sub,ee,P-se,500):0,Me=w?I-Z*1.5:I;if(X){let Ae=ae?(e.font=`800 ${ae}px ${Mn}`,e.measureText(p.title).width):0,xe=Z?(e.font=`500 ${Z}px ${Mn}`,e.measureText(p.sub).width):0,Te=s/2-(se?se+Math.max(Ae,xe):Q)/2,Re=ae?Me-ae*.84:Z?I-Z*.84:I-W,we=Z?I+Z*.22:ae?Me+ae*.12:I;F(Te,(Re+we)/2-W/2,Q,W,X,z),ae&&v(p.title,Te+se,Me,ae,800,z),Z&&(e.font=`500 ${Z}px ${Mn}`,e.textAlign="left",e.lineJoin="round",e.strokeStyle=z,e.lineWidth=Z*.16,e.strokeText(p.sub,Te+se,I),e.fillStyle="rgba(255,244,222,.97)",e.fillText(p.sub,Te+se,I)),e.restore();return}if(ae){e.font=`800 ${ae}px ${Mn}`;let Ae=e.measureText(p.title).width,xe=ae*.92,Te=p.seal!==!1,Re=s/2-(Ae+(Te?xe*1.28:0))/2;v(p.title,Re,Me,ae,800,z);let we=Re+Ae+xe*.28,st=Me-ae*.82,Qe=hi((a-p.t0-.45)/.22);if(Qe>0&&Te){e.save(),e.globalAlpha=Math.min(1,Qe*2),e.translate(we+xe/2,st+xe/2);let gt=1+(1-Md(Qe))*.9;e.scale(gt,gt),e.rotate(-.05),e.fillStyle="#d3161b",e.strokeStyle="#ffd98a",e.lineWidth=xe*.045,e.beginPath(),e.roundRect(-xe/2,-xe/2,xe,xe,xe*.13),e.fill(),e.stroke(),e.fillStyle="#ffeec4",e.textAlign="center",e.textBaseline="middle",e.font=`900 ${xe*.7}px ${Mn}`,e.fillText("羊",0,xe*.03),e.restore()}}Z&&(e.font=`500 ${Z}px ${Mn}`,e.textAlign="center",e.lineJoin="round",e.strokeStyle=z,e.lineWidth=Z*.16,e.strokeText(p.sub,s/2,I),e.fillStyle="rgba(255,244,222,.97)",e.fillText(p.sub,s/2,I)),e.restore()}function D(){let S=Math.max(s,r)*.021,E=-.42;e.save(),e.font=`600 ${S}px ${Mn}`,e.textAlign="center",e.textBaseline="middle";let R=e.measureText(l).width+S*4.2,C=S*6.4,w=Math.hypot(s,r)/2+R;e.translate(s/2,r/2),e.rotate(E),e.lineWidth=S*.05,e.fillStyle="rgba(255,255,255,.20)",e.strokeStyle="rgba(0,0,0,.14)";for(let I=-Math.ceil(w/C),P=0;I*C<w;I++,P++)for(let z=-Math.ceil(w/R);z*R<w;z++){let X=z*R+(P&1?R/2:0);e.strokeText(l,X,I*C),e.fillText(l,X,I*C)}e.restore()}function $(S,E,R,C){if(a>=u.next){u.next=a+.25;let z=[];for(let B=0;B<S.n;B++){if(t.has(B))continue;let ee=u.fn(B);ee&&(n.set(S.x[B],S.y[B]+1.9,S.z[B]).project(E),!(n.z>1||Math.abs(n.x)>.95||n.y>.92||n.y<-.8)&&z.push({i:B,p:ee,d:Math.hypot(S.x[B]-E.position.x,S.z[B]-E.position.z)-(x.has(B)?6:0)}))}z.sort((B,ee)=>B.d-ee.d);let X=new Set(z.slice(0,u.max*2).map(B=>B.i));for(let B of z.slice(0,u.max*2))x.has(B.i)||x.set(B.i,{p:B.p,k:0,on:!0});for(let[B,ee]of x)ee.on=X.has(B)}let w=[];for(let[z,X]of x)n.set(S.x[z]+Math.sin(S.h[z])*.6,S.y[z]+1.95*S.scale[z],S.z[z]+Math.cos(S.h[z])*.6).project(E),w.push({i:z,o:X,x:(n.x*.5+.5)*s,y:(.5-n.y*.5)*r,d:Math.hypot(S.x[z]-E.position.x,S.z[z]-E.position.z),ok:n.z<1});w.sort((z,X)=>(X.o.k>.5)-(z.o.k>.5)||z.d-X.d);let I=0,P=[];for(let z of w){let X=R*Math.min(1.5,Math.max(.5,22/z.d)),B=d(z.o.p.name,30*X)+34*X,ee=66*X,W=C.some(se=>Math.abs(se.x-z.x)<(se.w+B)/2+4&&Math.abs(se.y-z.y)<Math.max(ee,se.h||ee)),Q=z.o.on&&z.ok&&!W&&I<u.max;z.o.k+=((Q?1:0)-z.o.k)*.14,Q&&(I++,C.push({x:z.x,y:z.y,w:B,h:ee})),z.o.k<.03&&!z.o.on?x.delete(z.i):z.o.k>.03&&z.ok&&P.push({...z,s:X})}P.sort((z,X)=>X.d-z.d);for(let z of P)e.globalAlpha=Math.min(1,z.o.k*1.2),f(z.x,z.y,z.s*(.8+.2*z.o.k),z.o.p.name,"",!1);e.globalAlpha=1,C.length=0}return{resize(S,E){s=i.width=S,r=i.height=E},get lower(){return o},tag(S,E){let R=t.get(S);t.set(S,{t0:a+(E.delay||0),size:1,...R,...E})},untag(S){S===void 0?t.clear():t.delete(S)},setLower(S){o=S?{...S,t0:a}:null},setList(S){c=S?{...S,t0:a}:null},setBig(S){h=S?{...S,t0:a}:null},setMark(S){l=S||""},setSign(S){p=S&&(S.title||S.sub||S.logo)?{...S,t0:a,card:S.logo?M(S.logo):null}:null},setSky(S){m=S?{...S,t0:a}:null},setShout(S){U=S?.text?{...S,t0:a}:null},setCrowd(S,E=26){u=S?{fn:S,max:E,next:0}:null,S||x.clear()},step(S){a+=S},draw(S,E){e.clearRect(0,0,s,r);let R=Math.min(s,r*1.5)/1620,C=[...t.entries()].filter(([,I])=>a>=I.t0).map(([I,P])=>(n.set(S.x[I]+Math.sin(S.h[I])*.7,S.y[I]+1.95*S.scale[I],S.z[I]+Math.cos(S.h[I])*.7).project(E),{o:P,x:(n.x*.5+.5)*s,y:(.5-n.y*.5)*r,d:n.z})).filter(I=>I.d<1).sort((I,P)=>I.y-P.y),w=[];u&&$(S,E,R,w);for(let I of C){let P=Lf(hi((a-I.o.t0)/.32)),z=R*I.o.size,X=d(I.o.name,30*z)+34*z,B=70*z,ee=I.y,W=0;for(;W++<12;){let Q=w.find(se=>Math.abs(se.x-I.x)<(se.w+X)/2&&Math.abs(se.y-ee)<B);if(!Q)break;ee=Q.y-B-2}w.push({x:I.x,y:ee,w:X}),f(I.x,ee,z*P,I.o.name,I.o.sub,I.o.gold)}if(c){let I=c.items.length,P=hi((a-c.t0)/.6),z=r*.1,X=r*.8,B=Math.max(1,Math.min(I,Math.round(Math.sqrt(I*s*.9*1/((X-z)*2.9))))),ee=Math.ceil(I/B),W=s*.92/B,Q=(X-z)/ee;e.fillStyle=`rgba(20,2,2,${.46*P})`,e.fillRect(0,0,s,r);let se=Math.max(...c.items.map(Z=>d(Z.name,30)))+34,ae=Math.min(W*.92/se,Q*.86/82,3.2);c.items.forEach((Z,Me)=>{let Ae=Me%B,xe=Math.floor(Me/B),Te=xe===ee-1?I-B*(ee-1):B,Re=hi((a-c.t0-.15-Me*Math.min(.09,1.6/I))/.3);Re>0&&f(s/2+(Ae-(Te-1)/2)*W,z+(xe+.5)*Q+41*ae,ae*Lf(Re),Z.name,Z.sub,!0)})}if(h){let I=hi((a-h.t0)/.35),P=hi((h.until?h.until-(a-h.t0):1)/.3);e.save(),e.globalAlpha=I*P,e.textAlign="center",e.textBaseline="middle",e.fillStyle="#ffe9b8",e.shadowColor="rgba(60,0,0,.8)",e.shadowBlur=40*R,e.font=`900 ${(h.px||150)*R*(1.15-.15*I)}px ${Mn}`,e.fillText(h.text,s/2,r*(h.y??.2)),e.restore()}if(U&&g(),m&&y(),p&&N(),o){let I=1-(1-hi((a-o.t0)/.6))**3,P=r-58*R,z=64*R;e.save(),e.globalAlpha=I;let X=e.createLinearGradient(0,r-230*R,0,r);if(X.addColorStop(0,"rgba(0,0,0,0)"),X.addColorStop(1,"rgba(10,0,0,.62)"),e.fillStyle=X,e.fillRect(0,r-230*R,s,230*R),e.translate(0,(1-I)*26*R),e.textBaseline="alphabetic",r>s){let W=s/2;e.textAlign="center";let Q=[[o.title,78,800,"#ffdf94"],[o.sub,42,500,"rgba(255,240,214,.94)"],[o.right,42,500,"rgba(255,240,214,.94)"]].filter(ae=>ae[0]),se=r-150*R;for(let[ae,Z,Me,Ae]of Q.reverse()){let xe=Z*R*1.25;e.font=`${Me} ${xe}px ${Mn}`;let Te=e.measureText(ae).width;Te>s*.9&&(xe*=s*.9/Te,e.font=`${Me} ${xe}px ${Mn}`),e.fillStyle=Ae,e.fillText(ae,W,se),se-=xe*1.32}e.restore();return}let B=70*R;e.font=`800 ${B}px ${Mn}`,e.fillStyle="#ffdf94",e.textAlign="left",e.fillText(o.title||"",z,P);let ee=e.measureText(o.title||"").width;e.font=`500 ${36*R}px ${Mn}`,e.fillStyle="rgba(255,240,214,.94)",e.fillText(o.sub||"",z+ee+26*R,P),e.textAlign="right",e.fillText(o.right||"",s-z,P),e.restore()}l&&D()}}}function Ed(i){let e=String(i),t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function Ot(i=1){let e=typeof i=="number"?i>>>0:Ed(i),t=()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return t.range=(n,s)=>n+(s-n)*t(),t.int=n=>Math.floor(t()*n),t.fork=n=>Ot(Ed(i+"/"+n)),t}var wd=0,Mr=1,Td=2,Ff=3,Oc=4,ks=256,Ad=1.1,U5=ks/2,m5=i=>new Float32Array(i),zc=class{constructor(e,t=1){this.n=e,this.t=0,this.rng=Ot(t+":flock");for(let s of["x","y","z","vx","vy","vz","h","ph","sp","max","scale","coat","tx","tz","th","wait","graze","grazeTo","faint","faintAt","wakeAt","side","hopAt","hopV","rho","gap","run","x0","z0","ta","tb","phi","puff","leap","rush"])this[s]=m5(e);this.mode=new Uint8Array(e),this.head=new Int32Array(ks*ks),this.next=new Int32Array(e),this.area={x:0,z:0,rx:52,rz:30},this.flow=null,this.oval={x:30,z:50};let n=this.rng;for(let s=0;s<e;s++){this.ph[s]=n()*6.283,this.max[s]=n.range(8.6,12.4),this.h[s]=n()*6.283,this.scale[s]=n.range(.9,1.1),this.coat[s]=n(),this.side[s]=n()<.5?-1:1,this.rho[s]=Math.sqrt(n()),this.gap[s]=1.3,this.run[s]=this.max[s],this.faintAt[s]=this.wakeAt[s]=this.hopAt[s]=1/0;let r=n()*6.283,a=Math.sqrt(n());this.x[s]=Math.cos(r)*a*this.area.rx,this.z[s]=Math.sin(r)*a*this.area.rz}this.idle()}idle(e=this.area){this.area=e,this.flow=null;for(let t=0;t<this.n;t++)this.mode[t]=wd,this.gap[t]=1.35,this.wait[t]=this.t+this.rng()*3,this._stroll(t)}_stroll(e){let t=this.rng,n=this.area;if(((this.x[e]-n.x)/n.rx)**2+((this.z[e]-n.z)/n.rz)**2<1){let r=t()*6.283,a=t.range(1.5,6);this.tx[e]=this.x[e]+Math.cos(r)*a,this.tz[e]=this.z[e]+Math.sin(r)*a}else{let r=t()*6.283,a=Math.sqrt(t())*.9;this.tx[e]=n.x+Math.cos(r)*a*n.rx,this.tz[e]=n.z+Math.sin(r)*a*n.rz}this.grazeTo[e]=t()<.7?t.range(.75,1):0}form(e,{map:t,face:n=0,faceJitter:s=.55,stagger:r=.5}={}){let a=this.rng,o=new Uint8Array(this.n);this.flow=null;for(let h=0;h<e.n;h++){let u=t[h];o[u]=1,this.mode[u]=Mr,this.gap[u]=e.gap*.98,this.tx[u]=e.pts[h*2],this.tz[u]=e.pts[h*2+1],this.th[u]=e.dir?e.dir[h]+(a()-.5)*.26:n+(a()-.5)*2*s,this.wait[u]=this.t+a()*r,this.grazeTo[u]=0,this._pace(u,2.5)}let c=e.bbox,l=9;for(let h=0;h<this.n;h++)if(!o[h]){this.mode[h]=Mr,this.gap[h]=1.4,this.wait[h]=this.t+a()*r,this.th[h]=a()*6.283,this.grazeTo[h]=a()<.5?.9:0;let u=c.x1-c.x0+l*2,p=c.z1-c.z0+l*2,m=(this.x[h]-(c.x0+c.x1)/2)/(u/2)+a.range(-.15,.15),U=(this.z[h]-(c.z0+c.z1)/2)/(p/2)+a.range(-.15,.15),x=a.range(0,26),d=a.range(-.25,.25);Math.abs(U)>=Math.abs(m)?(this.tx[h]=Math.max(c.x0-l,Math.min(c.x1+l,this.x[h]+d*u)),this.tz[h]=U<0?c.z0-l-x:c.z1+l+x):(this.tx[h]=m<0?c.x0-l-x:c.x1+l+x,this.tz[h]=Math.max(c.z0-l,Math.min(c.z1+l,this.z[h]+d*p))),this.wait[h]=this.t,this._pace(h,1.5)}}_pace(e,t){let n=Math.hypot(this.tx[e]-this.x[e],this.tz[e]-this.z[e]);this.run[e]=Math.max(this.max[e],Math.min(21,n/t))}stampede({x:e=0,z:t=0,a:n=40,b:s=22,speed:r=13,turn:a=1}={}){for(let o=0;o<this.n;o++)this.mode[o]=Td,this.gap[o]=1.45,this.grazeTo[o]=0,this.wait[o]=0;this.flow=(o,c,l,h,u)=>{let p=(c-e)/n,m=(l-t)/s,U=Math.hypot(p,m)||.001,x=.42+.72*this.rho[o]+.05*Math.sin(h*.9+this.coat[o]*6.283),d=-m*n*a,f=p*s*a,_=Math.hypot(d,f)||1;d/=_,f/=_;let b=Math.max(-.9,Math.min(.9,(x-U)*2.2)),v=r*(.86+.28*this.coat[o]);u[0]=(d+p/U*b)*v,u[1]=(f+m/U*b)*v}}march(e,t,n,s,r,a,{phi:o=0,puff:c=0,leap:l=0,rush:h=0,gap:u=.82}={}){this.mode[e]=Oc,this.x0[e]=this.x[e],this.z0[e]=this.z[e],this.tx[e]=t,this.tz[e]=n,this.th[e]=s,this.ta[e]=this.t+r,this.tb[e]=this.t+a,this.phi[e]=o,this.puff[e]=c,this.leap[e]=l,this.rush[e]=h,this.gap[e]=u,this.grazeTo[e]=0}_way(e,t,n){let s=Math.max(0,Math.min(1,(t-this.ta[e])/(this.tb[e]-this.ta[e]))),r=this.rush[e],a=Math.min(1,(s-.05*(1-Math.exp(-s*20)))/.95),o=this.leap[e]>0?s:r===1?1-(1-a)**2.1:r===2?a:s*s*s*(s*(s*6-15)+10),{x:c,z:l}=this.oval,h=this.x0[e],u=this.z0[e],p=this.tx[e],m=this.tz[e],U=h+(p-h)*o,x=u+(m-u)*o;if(this.phi[e]){let d=Math.atan2(u/l,h/c),f=Math.hypot(h/c,u/l),_=Math.hypot(p/c,m/l),b=Math.atan2(m/l,p/c)-d-this.phi[e];b=Math.atan2(Math.sin(b),Math.cos(b))+this.phi[e];let v=d+b*o,T=f+(_-f)*o;U=Math.cos(v)*T*c,x=Math.sin(v)*T*l}if(this.puff[e]){let d=this.puff[e]*Math.sin(Math.PI*Math.sqrt(s)),f=Math.hypot(U,x)||1;U+=U/f*d,x+=x/f*d}return n[0]=U,n[1]=x,s}hold(e,t){this.mode[e]=Ff,this.tx[e]=this.x[e]+this.vx[e]*.12,this.tz[e]=this.z[e]+this.vz[e]*.12,this.th[e]=t??this.h[e],this.gap[e]=1.2}goto(e,t,n,s=0,r=0){this.mode[e]=Mr,this.tx[e]=t,this.tz[e]=n,this.th[e]=s,this.wait[e]=this.t+r,this.gap[e]=1.2,this.grazeTo[e]=0,this.run[e]=this.max[e]}faintNow(e,t=0){this.faintAt[e]=this.t+t,this.wakeAt[e]=1/0}wake(e,t=0){this.wakeAt[e]=this.t+t,this.faintAt[e]=1/0}hop(e,t=5,n=0){this.hopAt[e]=this.t+n,this.hopV[e]=t}wave({x:e=-60,z:t=0,speed:n=46,v:s=4.6,jitter:r=.08}={}){for(let a=0;a<this.n;a++)this.hop(a,s*this.rng.range(.85,1.15),Math.hypot(this.x[a]-e,this.z[a]-t)/n+this.rng()*r)}_stop(e){this.mode[e]=Mr,this.wait[e]=0,this.run[e]=6,this.leap[e]>0&&(this.leap[e]=0,this.y[e]=0,this.vy[e]=0,this.vx[e]=this.vz[e]=0,this.x[e]=this.tx[e],this.z[e]=this.tz[e])}settled(){let e=0,t=0;for(let n=0;n<this.n;n++)this.mode[n]===Mr&&this.gap[n]<1.15&&(t++,Math.hypot(this.tx[n]-this.x[n],this.tz[n]-this.z[n])<.4&&e++);return t?e/t:1}step(e){let{n:t,x:n,y:s,z:r,vx:a,vy:o,vz:c,h:l,tx:h,tz:u,mode:p,head:m,next:U,gap:x,faint:d}=this,f=this._out||=[0,0];this.t+=e;let _=this.t;m.fill(-1);let b=v=>(v=Math.floor(v/Ad)+U5,v<1?1:v>ks-2?ks-2:v);for(let v=0;v<t;v++){let T=b(r[v])*ks+b(n[v]);U[v]=m[T],m[T]=v}for(let v=0;v<t;v++){_>=this.faintAt[v]&&(this.faintAt[v]=1/0,d[v]===0&&(d[v]=.001,this.onFaint?.(v))),_>=this.wakeAt[v]&&(this.wakeAt[v]=1/0,d[v]>0&&(d[v]=-Math.min(1,d[v]),o[v]=3.2)),d[v]>0?d[v]=Math.min(1,d[v]+e/.42):d[v]<0&&(d[v]=Math.min(0,d[v]+e/.35)),_>=this.hopAt[v]&&(this.hopAt[v]=1/0,s[v]<.02&&d[v]===0&&(o[v]=this.hopV[v]));let T=0,y=0,g=0,M=0,F=3.2,N=p[v],D=d[v]!==0;if(D)F=4.2;else if(N===Oc){let C=this._way(v,_,f),w=f[0],I=f[1];if(this._way(v,_+e,f),this.leap[v]>0&&C>0){a[v]=(f[0]-n[v])/e,c[v]=(f[1]-r[v])/e,s[v]=Math.max(.001,this.leap[v]*4*C*(1-C)),o[v]=0,C>=1&&this._stop(v);continue}g=(f[0]-w)/e+(w-n[v])*7,M=(f[1]-I)/e+(I-r[v])*7,F=16,C>=1&&this._stop(v)}else if(N===Td)this.flow(v,n[v],r[v],_,f),g=f[0],M=f[1],F=2.6;else if(N===wd){let C=h[v]-n[v],w=u[v]-r[v],I=Math.hypot(C,w);if(_>this.wait[v])if(I>.4){let P=Math.min(I>18?6:1.5,I*1.5);g=C/I*P,M=w/I*P}else this.wait[v]=_+this.rng.range(2,9),this._stroll(v)}else{let C=h[v]-n[v],w=u[v]-r[v],I=Math.hypot(C,w);if(_>this.wait[v]&&I>.02){let P=Math.min(1,I/9),z=Math.min(N===Ff?3:this.run[v],I*2.6);g=(C/I+Math.sin(r[v]*.09+_*.7)*.5*P)*z,M=(w/I+Math.cos(n[v]*.08-_*.6)*.5*P)*z}}T=(g-a[v])*F,y=(M-c[v])*F;let $=b(n[v]),S=b(r[v]),E=x[v],R=D?6:N===Oc?9:26;for(let C=S-1;C<=S+1;C++)for(let w=$-1;w<=$+1;w++)for(let I=m[C*ks+w];I>=0;I=U[I])if(I!==v){let P=n[v]-n[I],z=r[v]-r[I],X=P*P+z*z,B=Math.min(Ad*1.35,(E+x[I])/2);if(X<B*B){let ee=Math.sqrt(X)||.01,W=(1-ee/B)*R/ee;T+=P*W,y+=z*W}}a[v]+=T*e,c[v]+=y*e}for(let v=0;v<t;v++){n[v]+=a[v]*e,r[v]+=c[v]*e,p[v]===Oc&&this.leap[v]>0&&_>=this.ta[v]||(s[v]>0||o[v]>0)&&(o[v]-=24*e,s[v]+=o[v]*e,s[v]<=0&&(s[v]=0,o[v]=0));let T=Math.hypot(a[v],c[v]);this.sp[v]+=(Math.min(1,T/8)-this.sp[v])*Math.min(1,e*8),this.ph[v]+=e*(1.6+Math.min(T,11)*1.9);let y=l[v];d[v]===0&&(T>.55?y=Math.atan2(a[v],c[v]):(p[v]===Mr||p[v]===Ff)&&(y=this.th[v]));let g=y-l[v];g=Math.atan2(Math.sin(g),Math.cos(g)),l[v]+=g*Math.min(1,e*(T>.55?9:5));let M=T<.4&&d[v]===0?this.grazeTo[v]:0;this.graze[v]+=(M-this.graze[v])*Math.min(1,e*2.5)}}};var Id={low:0,medium:.5,high:1,ultra:1.5},Rd=new Vn(new oe,1e5);function Cd({uniforms:i,head:e,turf:t}){let n=Ot("decor"),s=new Fn,r=[],a=E=>new Float32Array(E*4).map(()=>n()),o=1,c=`${e}
vec3 shade(vec3 col,vec2 p,float sh,float d){ return grade(air(col*((uSunCol*(1.-sh*.93)*1.02+uSkyCol*(1.-sh*.35)*.62)*uDim+FLASH+fires(p))*spot(p),d)); }
float shadowAt(vec2 p){ vec4 q=projectionMatrix*viewMatrix*vec4(p.x,.012,p.y,1.); return q.w<.1?0.:texture2D(uShadowTex,clamp(q.xy/q.w*.5+.5,0.,1.)).r; }
vec2 carpet(vec2 a,float L,out float rim){ vec2 f=normalize(vec2(-viewMatrix[0][2],-viewMatrix[2][2])+1e-4), c=cameraPosition.xz+f*L*.40, r=c+(fract(a-c/L+.5)-.5)*L, q=abs(r-c)/(L*.5); rim=1.-smoothstep(.70,.98,max(q.x,q.y)); return r; }`,l=e+`
`,h=(E,R,C,{themes:w,vs:I,fs:P,top:z=1e9,keep:X=!1,own:B={},order:ee=.3,points:W=!1,...Q})=>{let se=new ei;se.index=E.index;for(let Z in E.attributes)se.setAttribute(Z,E.attributes[Z]);for(let Z in C)se.setAttribute(Z,new jn(C[Z],C[Z].length/R));se.boundingSphere=Rd;let ae=new Bt(se,new Wt({uniforms:{...i,...B},vertexShader:c+I,fragmentShader:P.includes("//KIT")?l+P:P,...Q}));return ae.frustumCulled=!1,ae.renderOrder=ee,ae.onBeforeRender=(Z,Me,Ae)=>{se.instanceCount=Ae.position.y>z?0:Math.round(R*(X?1:Math.min(1,o/Id.ultra)))},ae.visible=!1,r.push({m:ae,themes:w,keep:X}),s.add(ae),ae},u=E=>{let R=new Xt;for(let C in E)R.setAttribute(C,new Pt(E[C][0],E[C][1]));return R},p=(E,R,C)=>{let w=[],I=[];for(let P=0;P<E;P++){let z=n()*6.283,X=Math.sqrt(n())*C,B=n()*6.283,ee=n.range(.25,.95),W=n.range(.6,1.15),Q=Math.cos(z)*X,se=Math.sin(z)*X,ae=(Z,Me)=>{w.push(Q,Me,se),I.push(Z,Math.cos(B)*ee,Math.sin(B)*ee,W)};for(let Z=0;Z<R;Z++){let Me=Z/R,Ae=(Z+1)/R;ae(-1,Me),ae(1,Me),ae(Z===R-1?0:-1,Ae),Z<R-1&&(ae(1,Me),ae(1,Ae),ae(-1,Ae))}}return u({position:[w,3],aB:[I,4]})},m=`${t} attribute vec4 aB,aG; uniform float uL,uTall,uWide; varying vec3 c;
    void main(){ float rim; vec2 r=carpet(aG.xy,uL,rim); float a=aG.z*6.283, ca=cos(a), sa=sin(a); mat2 R=mat2(ca,sa,-sa,ca); vec2 o=r+R*position.xz; float t=position.y, dist=length(cameraPosition-vec3(o.x,0.,o.y));
      vec4 cl=N(o*.055), gu=N(o*.012+uTime*vec2(.016,.007)); vec4 b; float wild; vec3 col=turf(o,b,wild);
      vec2 lt=(o-uLogoBox.xy)*uLogoBox.zw+.5; vec4 lg=uLogoA<.003||max(abs(lt.x-.5),abs(lt.y-.5))>.5?vec4(0.):textureLod(uLogo,lt,1.); lg.r/=max(lg.a,.004); lg.a*=uLogoA;
      float h=uTall*aB.w*(.55+.75*cl.g)*(1.+1.1*wild)*(.75+.5*aG.w)*rim*(1.-.55*lg.a)*smoothstep(.7,2.6,dist);
      vec2 wind=vec2(.86,.34)*(smoothstep(.42,.75,gu.r)*.75+.10*sin(uTime*2.3+o.x*.9+o.y*.5+aG.w*6.)), le=R*aB.yz*.62+wind; float le2=dot(le,le);
      vec3 P=vec3(o.x,0.,o.y)+vec3(le.x*t*t,t*(1.-.30*min(le2,1.)*t),le.y*t*t)*h; vec2 sd=normalize(vec2(o.y-cameraPosition.z,cameraPosition.x-o.x)+1e-4); P.xz+=sd*aB.x*max(uWide,dist*.00085)*(1.-t*.75);
      col=mix(col,mix(vec3(.007,.030,.005),vec3(.270,.350,.085),lg.r),lg.a*.94); vec2 sz=normalize(uSun.xz), away=normalize(o-cameraPosition.xz); float back=pow(max(dot(away,sz),0.),2.), sh=shadowAt(o);
      float fa=smoothstep(22.,70.,dist)*(.35+.65*smoothstep(.10,.40,cameraPosition.y/dist)); vec3 flat0=col*1.02; col*=mix(.42,1.55,t)*(.80+.40*aG.w)*(1.+.35*smoothstep(.42,.75,gu.r)*t); col=mix(mix(col,col*vec3(1.75,1.25,.55),t*(.22+.5*fract(aG.w*7.)*.6)),flat0,fa); // 远处一片叶子不到一个像素宽，明暗得收拢到地面的平均色，不然就是一片噪点
      col+=col*vec3(1.1,.85,.2)*back*t*(1.-sh)*.9;
      c=shade(col,o,sh,dist); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,U="varying vec3 c; void main(){ gl_FragColor=vec4(c,1.); }";h(p(6,2,.17),22e3,{aG:a(22e3)},{themes:[1],vs:m,fs:U,side:Jt,top:16,own:{uL:{value:28},uTall:{value:.26},uWide:{value:.013}}}),h(p(6,1,.38),34e3,{aG:a(34e3)},{themes:[1],vs:m,fs:U,side:Jt,top:40,own:{uL:{value:84},uTall:{value:.29},uWide:{value:.02}}}),h(new yn(2,2),1500,{aG:a(1500)},{themes:[1],top:16,side:Jt,alphaToCoverage:!0,own:{uL:{value:56}},vs:`attribute vec4 aG; uniform float uL; varying vec2 q; varying vec3 a,m; varying float k;
    void main(){ float rim; vec2 r=carpet(aG.xy,uL,rim); float cl=smoothstep(.44,.60,N(r*.031+.13).r), dist=length(cameraPosition-vec3(r.x,.2,r.y)), s=(.055+.045*aG.w)*rim*cl*(.4+.6*smoothstep(1.,3.,dist)); q=position.xy; k=fract(aG.w*13.7);
      vec3 n=normalize(vec3(sin(aG.z*40.)*.45,1.,cos(aG.z*40.)*.45)+normalize(cameraPosition-vec3(r.x,0.,r.y))*.55), x=normalize(cross(n,vec3(.1,0.,1.))), z=cross(x,n); vec3 P=vec3(r.x+.05*sin(uTime*1.7+r.x),.20+.10*fract(aG.z*9.),r.y)+(x*q.x+z*q.y)*s; float sh=shadowAt(r)*.7; // 花瓣薄，影子里也透一点光，不然白花会发灰
      vec3 w=aG.z<.52?vec3(.80,.78,.70):aG.z<.80?vec3(.86,.52,.045):vec3(.78,.085,.035); a=shade(w*.60,r,sh,dist); m=shade(aG.z<.52?vec3(.62,.36,.03):vec3(.20,.09,.015),r,sh,dist); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }`,fs:"varying vec2 q; varying vec3 a,m; varying float k; void main(){ float r=length(q), an=atan(q.y,q.x), n=k<.5?5.:8., e=.62+.36*abs(cos(an*n*.5)), al=clamp((e-r)/max(fwidth(r),1e-3)+.5,0.,1.); if(al<.05) discard; gl_FragColor=vec4(mix(m,a*(.80+.25*r),smoothstep(.22,.30,r)),al); }"});let x=E=>{let R={position:[],normal:[],aK:[]};for(let[C,w]of E){let I=C.index?C.toNonIndexed():C;R.position.push(...I.attributes.position.array),R.normal.push(...I.attributes.normal.array);for(let P=0;P<I.attributes.position.count;P++)R.aK.push(w)}return u({position:[R.position,3],normal:[R.normal,3],aK:[R.aK,1]})},d=(E,R,C,w,I=2)=>{let P=new ea(1,I);return P.scale(w,w*.88,w),P.translate(E,R,C),[P,1]},f=(E,R,C)=>{let w=new jr(R,C,9,1,!0);return w.translate(0,E+C/2,0),[w,1]},_=(E,R)=>{let C=new Cs(E*.7,E,R,5,1,!0);return C.translate(0,R/2,0),[C,0]},b=E=>{let R=new Float32Array(E*4),C=0,w=0;for(let I=0;I<E;I++){if(I%4===0){let P=n.range(-1.75,1.45),z=n.range(1,2.1);C=Math.sin(P)*122*z,w=-Math.cos(P)*98*z}R.set([C+n.range(-15,15),w+n.range(-11,11),n.range(.75,1.3),n()],I*4)}return R},v="attribute vec4 aG; attribute float aK; varying vec3 n,w; varying vec2 k; void main(){ float a=aG.w*6.283, c=cos(a), s=sin(a); vec3 p=position*aG.z; n=vec3(normal.x*c+normal.z*s,normal.y,-normal.x*s+normal.z*c); w=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c)+vec3(aG.x,0.,aG.y); w.x+=sin(uTime*.8+aG.w*20.)*.012*p.y; k=vec2(aK,aG.w); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",T=E=>`//KIT
    varying vec3 n,w; varying vec2 k; void main(){ vec3 m=normalize(n), v=normalize(cameraPosition-w); float dist=length(cameraPosition-w); vec3 l=w*.16+m*.35; vec4 t=N(vec2(l.x*.8+l.y*.6+l.z*.3,l.y*.8-l.x*.6+l.z*.5)*.55+k.y), e=N(vec2(l.x*.5-l.y*.85-l.z*.6,l.y*.5+l.x*.85+l.z*.2)*1.7+k.y); ${E} }`;h(x([_(.34,3.2),d(0,5,0,2.7,3),d(1.5,4,.5,1.8),d(-1.5,4.2,-.3,1.9),d(.3,6.6,-.2,1.7)]),44,{aG:b(44)},{themes:[1],keep:!0,top:60,vs:v,fs:T(`
      if(k.x>.5&&abs(dot(m,v))<.62*(e.g-.12)) discard; float li=smoothstep(-.30,.95,dot(m,uSun)+(t.g-.5)*.55+(e.g-.5)*.65); vec3 a=k.x<.5?vec3(.045,.028,.016):mix(vec3(.016,.040,.010),vec3(.125,.150,.028),li)*(.75+.55*e.b); vec3 c=a*(uSunCol*(.25+li)+uSkyCol*(.35+.35*m.y)+FLASH); gl_FragColor=vec4(grade(air(c*uDim*mix(vec3(1.),uSpotK.rgb*1.6,uSpot.w),dist)),1.);`)}),h(x([_(.3,1.4),f(.9,2.5,3.6),f(3,2,3.2),f(5,1.45,3)]),52,{aG:b(52)},{themes:[2],keep:!0,top:60,side:Jt,vs:v,fs:T(`
      float sn=smoothstep(.12,.78,e.g*.70+m.y*.70), li=max(dot(m,uSun),0.); vec3 a=mix(vec3(.020,.034,.038),vec3(.46,.54,.70),k.x*sn); vec3 c=a*(uSunCol*(.10+li)+uSkyCol*.62+FLASH*1.4+fires(w.xz)); gl_FragColor=vec4(grade(air(c*uDim*mix(vec3(1.),uSpotK.rgb*.5,uSpot.w),dist)),1.);`)}),r.filter(E=>E.themes.length===1&&E.keep).map(E=>E.m.geometry.attributes.aG.array).forEach((E,R)=>h(new yn(2,2),E.length/4,{aG:E},{themes:[R+1],keep:!0,transparent:!0,depthWrite:!1,order:.6,vs:"attribute vec4 aG; varying vec2 q; varying float f; void main(){ q=position.xy; vec2 s=-normalize(uSun.xz), t=vec2(-s.y,s.x); vec2 p=aG.xy+s*(q.y*7.5+5.5)*aG.z+t*q.x*3.4*aG.z; f=exp(-pow(length(cameraPosition.xz-p)*uFog,2.6)); gl_Position=projectionMatrix*viewMatrix*vec4(p.x,.03,p.y,1.); }",fs:`varying vec2 q; varying float f; void main(){ gl_FragColor=vec4(0.,0.,0.,${R?.3:.46}*f*(1.-smoothstep(.45,1.,length(q)))); }`}));let g={0:{n:420,box:[46,20,46],fall:.32,size:.05,kind:1,col:[1,.72,.26]},1:{n:300,box:[46,7,46],fall:-.06,size:.03,kind:2,col:[1,.8,.42]},2:{n:3e3,box:[58,30,58],fall:1.05,size:.062,kind:0,col:[.44,.54,.78]},3:{n:260,box:[46,14,46],fall:.1,size:.036,kind:2,col:[1,.94,.84]}},M=4500,F=u({position:[Array.from({length:M*3},()=>n()),3],aW:[Array.from({length:M},()=>n()),1]}),N={uBox:{value:new oe(1,1,1)},uMote:{value:new St},uMoteCol:{value:new oe}};F.boundingSphere=Rd;let D=new Rs(F,new Wt({uniforms:{...i,...N},transparent:!0,depthWrite:!1,blending:Fs,blendSrc:Os,blendDst:ns,vertexShader:c+`attribute float aW; uniform vec3 uBox,uMoteCol; uniform vec4 uMote; varying vec4 c; varying float k;
    void main(){ vec3 f=-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]), ce=cameraPosition+f*uBox*.42, a=position, q=a*uBox; q.y-=uMote.x*uTime*(.65+.7*aW); q.x+=uTime*.35*uMote.x+sin(uTime*(.5+aW)+a.z*30.)*.5; q.z+=cos(uTime*(.4+.6*aW)+a.x*30.)*.5;
      q=ce+(fract((q-ce)/uBox+.5)-.5)*uBox; vec3 e=abs(q-ce)/(uBox*.5); float dist=length(q-cameraPosition), rim=1.-smoothstep(.75,1.,max(e.x,max(e.y,e.z))), px=uMote.z*(.6+.9*aW)*projectionMatrix[1][1]*uRes.y*.5/dist, sz=clamp(px,1.3,uRes.y*.0125);
      float tw=pow(abs(sin(uTime*(1.1+2.*aW)+aW*90.)),uMote.w<.5?0.:uMote.w<1.5?14.:3.), al=rim*min(1.,px/sz*1.2)*smoothstep(.8,2.5,dist)*step(0.05,q.y)*(uMote.w<1.5&&uMote.w>.5?.12+.95*tw:.35+.55*tw); vec3 L=uMoteCol+(uMote.w<.5?FLASH*1.6+vec3(.50,.24,.06)*exp(-q.y*.55):vec3(0.)); al*=mix(1.,.45,uSpot.w); if(uMote.w>1.5) al*=(1.-smoothstep(1.2,4.5,q.y))*(1.-smoothstep(-.06,-.01,(q.y-cameraPosition.y)/dist)); // 草籽只在草尖上飘，飘到天上就像白天出星星了
      if(uMote.w<.5) al*=.85;
      c=vec4(L*al,uMote.w<.5?al:al*.15); k=uMote.w; gl_PointSize=al<.01?0.:sz; gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }`,fragmentShader:"varying vec4 c; varying float k; void main(){ float r=length(gl_PointCoord*2.-1.); if(r>1.) discard; gl_FragColor=c*(k<.5?1.-smoothstep(.25,1.,r):exp(-r*r*3.)); }"}));D.frustumCulled=!1,D.renderOrder=6,D.visible=!1,s.add(D);let $=null;D.onBeforeRender=(E,R,C)=>F.setDrawRange(0,$.kind&&C.position.y>40?0:Math.round($.n*o)),h(new yn(2,2),56,{aG:a(56)},{themes:[2],keep:!0,transparent:!0,depthWrite:!1,order:3,blending:Fs,blendSrc:Os,blendDst:ns,vs:`attribute vec4 aG; varying vec2 q; varying float a;
    void main(){ float an=mix(-2.0,1.5,aG.x), r=mix(125.,430.,aG.y*aG.y), t=fract(aG.w+uTime*(.55+.5*aG.z)/150.); vec3 P=vec3(sin(an)*r+sin(uTime*.21+aG.z*40.)*3.,3.+t*150.,-cos(an)*r); q=position.xy; a=smoothstep(0.,.05,t)*(1.-smoothstep(.70,1.,t))*(.75+.25*sin(uTime*3.1+aG.w*50.))*mix(1.,.35,uSpot.w); vec4 c=viewMatrix*vec4(P,1.); float s=max(2.6,-c.z*.010); c.xy+=q*s*vec2(1.,1.1); gl_Position=projectionMatrix*c; }`,fs:"varying vec2 q; varying float a; void main(){ float y=q.y*2.2, w=mix(.62,.88,smoothstep(-1.,.6,y))*sqrt(clamp(1.-pow(max(y-.35,0.)/.75,2.),0.,1.)), x=q.x*2.2, b=smoothstep(.10,-.10,abs(x)-w)*smoothstep(-1.12,-.96,y)*step(y,1.1), g=exp(-dot(q,q)*5.)*(1.-dot(q,q)*.5); vec3 c=mix(vec3(1.,.80,.42),vec3(.95,.34,.08),smoothstep(-1.,.9,y))*b+vec3(1.,.42,.10)*max(g,0.)*.34; gl_FragColor=vec4(c*a,b*a); }"});let S=h(new Cs(1,1,1,48,1,!0),1,{aG:new Float32Array(4)},{themes:[0,1,2,3],keep:!0,order:4,transparent:!0,depthWrite:!1,side:Jt,blending:Ls,vs:"varying vec3 w; varying vec3 n; varying float t; void main(){ t=uv.y; vec2 r=vec2(sin(uv.x*6.28318),cos(uv.x*6.28318)); vec3 g=vec3(uSpot.x+r.x*uSpot.z*.98,0.,uSpot.y+r.y*uSpot.z*.88), d=mix(vec3(11.,40.,-17.),vec3(15.,38.,3.),uNight), a=vec3(uSpot.x+r.x*.5,0.,uSpot.y+r.y*.5)+d; w=mix(g,a,t); n=vec3(r.x,.12,r.y); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fs:`//KIT
    varying vec3 w,n; varying float t; void main(){ vec3 v=normalize(cameraPosition-w); float e=abs(dot(normalize(n.xz),normalize(v.xz))), m=N(vec2(w.x+w.z,w.y)*.018+uTime*.006).r; vec3 c=mix(vec3(1.,.90,.72)*.095,vec3(.50,.68,1.)*.022,uNight); gl_FragColor=vec4(c*uSpot.w*pow(e,1.3)*(.45+.9*m)*(1.-smoothstep(.15,.95,t))*smoothstep(0.,.02,t),1.); }`});return{group:s,sync(E,R){o=Id[R]??1,i.uTuft.value=Math.min(1,o*1.5);for(let C of r)C.m.visible=C.themes.includes(E)&&(C.keep||o>0);S.visible=i.uSpot.value.w>.01,D.visible=o>0,$!==g[E]&&($=g[E],N.uBox.value.set(...$.box),N.uMote.value.set($.fall,0,$.size,$.kind),N.uMoteCol.value.set(...$.col))}}}var $f="vec3 grade(vec3 c){ c=max(c,0.); c=c/(1.+c*.30); return pow(c,vec3(1./2.2)); } uniform vec4 uSpot,uSpotK; vec3 spot(vec2 p){ return mix(vec3(1.),mix(uSpotK.rgb,vec3(uSpotK.a),1.-smoothstep(uSpot.z*.82,uSpot.z*1.18,length((p-uSpot.xy)*vec2(1.,1.12)))),uSpot.w); }",At=(...i)=>i,Pf={dir:new oe(.44,.8,.4).normalize(),col:new oe(1.3,1.16,.94),sky:new oe(.2,.21,.24)},g5=new oe(1.02,.81,.54),Ai={red:{id:0,name:"红毯",sun:At(.8,.38,-.5),sunCol:At(2.35,1.78,1.12),sky:At(.62,.4,.36),gnd:At(.42,.07,.05),fogCol:At(.3,.013,.012),fog:.004,night:0,dim:.38,disc:At(-.31,.104),accent:["#c8141c","#ffc23c"],dust:At(.42,.13,.08),pal:[At(.255,.0062,.0075),At(.62,.05,.032),At(.86,.45,.105),At(.115,.0035,.0065),At(.8,.062,.022),At(1.15,.36,.075),At(.56,.036,.017),At(.085,.0028,.005)]},pasture:{id:1,name:"黄昏草原",sun:At(.8,.36,-.52),sunCol:At(2.3,1.66,.98),sky:At(.4,.5,.7),gnd:At(.24,.26,.1),fogCol:At(.74,.58,.34),fog:.0024,night:0,dim:.34,disc:At(.4,.066),accent:["#d2201f","#ffc23c"],dust:At(.42,.33,.18)},lantern:{id:2,name:"雪夜灯火",sun:At(-.5,.7,-.5),sunCol:At(.03,.05,.124),sky:At(.013,.021,.058),gnd:At(.008,.012,.03),fogCol:At(.0044,.0098,.032),fog:.003,night:1,dim:.15,disc:At(-.33,.15),accent:["#ff9a3c","#ffd27a"],dust:At(.3,.36,.52)},brand:{id:3,name:"公司主色",sun:At(.8,.38,-.5),sunCol:At(2.2,1.86,1.42),sky:At(.5,.5,.52),gnd:At(.2,.2,.2),fogCol:At(.3,.3,.3),fog:.004,night:0,dim:.36,disc:At(-.31,.104),accent:["#1f5fbf","#ffc23c"],dust:At(.4,.4,.4),pal:[]}},Of=i=>i*i*i,x5=(i,e,t)=>{let n=Math.cbrt(.4122214708*i+.5363325363*e+.0514459929*t),s=Math.cbrt(.2119034982*i+.6806995451*e+.1073969566*t),r=Math.cbrt(.0883024619*i+.2817188376*e+.6299787005*t);return[.2104542553*n+.793617785*s-.0040720468*r,1.9779984951*n-2.428592205*s+.4505937099*r,.0259040371*n+.7827717662*s-.808675766*r]},Od=(i,e,t)=>{let n=e*Math.cos(t),s=e*Math.sin(t),r=Of(i+.3963377774*n+.2158037573*s),a=Of(i-.1055613458*n-.0638541728*s),o=Of(i-.0894841775*n-1.291485548*s);return[4.0767416621*r-3.3077115913*a+.2309699292*o,-1.2684380046*r+2.6097574011*a-.3413193965*o,-.0041960863*r-.7034186147*a+1.707614701*o]},v5=i=>i.every(e=>e>-5e-4&&e<1.0005),Df=(i,e)=>{let t=0,n=.4;for(let s=0;s<18;s++){let r=(t+n)/2;v5(Od(i,r,e))?t=r:n=r}return t},Nd=(i,e,t)=>Od(i,Math.min(e,Df(i,t)),t).map(n=>Math.min(1,Math.max(0,n))),$s=i=>i.map(e=>e/(1-.3*Math.min(e,1)));function _5(i){let e=new vt(i),[t,n,s]=x5(e.r,e.g,e.b),r=Math.hypot(n,s),a=Ai.brand,o=Math.atan2(s,n),c=o*180/Math.PI,l=Math.max(0,1-Math.abs(c-103)/34),h=Math.max(0,1-r/.035),u=Math.min(1,r/Math.max(.02,Df(Math.min(.97,Math.max(.12,t)),o))),p=g=>o-(c-g)*Math.PI/180*l*(1-h),m=.315+.138*t+.082*Math.max(0,1-Math.abs(c-84)/44)*(1-h),U=p(71),x=p(88),d=l*(1-h),f=(g,M,F=U)=>Nd(g,(1-h)*(r*.45+u*Df(g,F)*.55)*M,F),_=a.sunCol.map((g,M)=>g*1.02+a.sky[M]*.62),b=g=>$s(g).map((M,F)=>M/_[F]),v=f(m,1),T=[b(v),b(f(m+.13,.95)),b(f(Math.min(.76,m+.24+.05*l),.85)),$s(f(.4+.1*t+.14*d,.85)),$s(f(.8+.06*d,.55+.35*d,x)),$s(Nd(.9,.075,1.25)),$s(f(.63,.75)),$s(f(m-.1,.85))],y=new vt().setRGB(...f(Math.min(.62,Math.max(.48,t)),1.25,o));return{pal:T,fogCol:$s(f(m+.1,.75)),gnd:b(v).map(g=>g*1.3),accent:[h>.6?"#c4161c":"#"+y.getHexString(),"#ffc23c"],dust:f(.62,.35),color:"#"+e.getHexString(),ground:v}}var ht=512;function y5(){let i=Ot("noise"),e=(f,_)=>(_%ht+ht)%ht*ht+(f%ht+ht)%ht,t=(f,_,b)=>{let v=new Float32Array(ht*ht),T=.5,y=0;for(let g=0;g<b;g++,f*=2,_*=2,T*=.5){y+=T;let M=new Float32Array(f*_).map(()=>i());for(let F=0;F<ht;F++){let N=F/ht*_,D=Math.floor(N),$=N-D,S=$*$*(3-2*$),E=D%_*f,R=(D+1)%_*f;for(let C=0;C<ht;C++){let w=C/ht*f,I=Math.floor(w),P=w-I,z=P*P*(3-2*P),X=I%f,B=(I+1)%f;v[F*ht+C]+=T*((M[E+X]*(1-z)+M[E+B]*z)*(1-S)+(M[R+X]*(1-z)+M[R+B]*z)*S)}}}return v.map(g=>g/y)},n=[t(4,4,6),t(16,16,5),t(128,128,2),t(6,48,4)],s=new Uint8Array(ht*ht*4),r=new Uint8Array(ht*ht*4);for(let f=0;f<ht*ht;f++)for(let _=0;_<4;_++)s[f*4+_]=Math.max(0,Math.min(255,(n[_][f]-.5)*1.7*255+127));let a=t(3,7,3),o=n[0],c=(f,_,b)=>{let v=Math.floor(_),T=Math.floor(b),y=_-v,g=b-T;return(f[e(v,T)]*(1-y)+f[e(v+1,T)]*y)*(1-g)+(f[e(v,T+1)]*(1-y)+f[e(v+1,T+1)]*y)*g},l=new Float32Array(ht*ht),h=new Float32Array(ht*ht);for(let f=0;f<ht;f++)for(let _=0;_<ht;_++){let b=c(a,_+(o[e(_+200,f+130)]-.5)*170,f+(o[e(_,f)]-.5)*170),v=Math.min(1,Math.max(0,(o[e(_+91,f+300)]-.4)*5));h[e(_,f)]=(.5+.5*Math.cos(b*44))**2*v,l[e(_,f)]=b*.62+h[e(_,f)]*.05}for(let f=0;f<2;f++)for(let[_,b]of[[1,0],[0,1]]){let v=new Float32Array(ht*ht);for(let T=0;T<ht;T++)for(let y=0;y<ht;y++){let g=0;for(let M=-2;M<=2;M++)g+=l[e(y+_*M,T+b*M)];v[T*ht+y]=g/5}l=v}let u=new Float32Array(ht*ht),p=new Float32Array(ht*ht),m=0,U=0;for(let f=0;f<ht;f++)for(let _=0;_<ht;_++){let b=f*ht+_;u[b]=l[e(_+1,f)]-l[e(_-1,f)],p[b]=l[e(_,f+1)]-l[e(_,f-1)],m+=u[b]**2+p[b]**2,U+=l[b]}let x=.15/Math.sqrt(m/(2*ht*ht));U/=ht*ht;let d=f=>Math.max(0,Math.min(255,Math.round(f*255)));for(let f=0;f<ht*ht;f++)r[f*4]=d(.5+u[f]*x),r[f*4+1]=d(.5+p[f]*x),r[f*4+2]=d(.5+(l[f]-U)*1.9),r[f*4+3]=d(h[f]);return[kf(s,ht,ht),kf(r,ht,ht)]}function kf(i,e,t,n=!0){let s=new pr(i,e,t,Cn);return s.wrapS=s.wrapT=n?Qi:Jn,s.magFilter=rn,s.minFilter=li,s.generateMipmaps=!0,s.anisotropy=8,s.needsUpdate=!0,s}var zf=`
uniform vec3 uSun,uSunCol,uSkyCol,uFogCol,uFlash,uDisc,uPal[8],uFireCol[3],uLamp; uniform vec4 uFire[3],uLogoBox; uniform sampler2D uShadowTex,uGlowTex,uNoise,uFold,uLogo; uniform vec2 uRes; uniform float uFog,uNight,uTime,uLogoA,uDim,uTuft;
#define FLASH max(uFlash-uLamp,0.)
${$f}
vec4 N(vec2 p){ return texture2D(uNoise,p); }
vec4 F(vec2 p){ return texture2D(uFold,p); }
vec3 air(vec3 c,float d){ return mix(c,uFogCol*mix(1.,.30,uSpot.w)*uDim,1.-exp(-pow(d*uFog,2.6))); }
vec3 fires(vec2 p){ vec3 s=vec3(0.); for(int i=0;i<3;i++){ vec2 d=p-uFire[i].xz; float h=uFire[i].y*uFire[i].y, k=h/(h+dot(d,d)); s+=uFireCol[i]*k*k; } return s; }
float band(float l,float c,float h,float a){ return (clamp(l+a*.5,c-h,c+h)-clamp(l-a*.5,c-h,c+h))/a; }`,Ld=`
vec3 turf(vec2 p,out vec4 b,out float wild){ vec4 a=N(p*.0052); b=N(p*.021+a.rg*.12); float m=clamp(sin((p.x*.94+p.y*.34)*.56+(b.g-.5)*.7)*5.,-1.,1.);
  wild=smoothstep(.90,1.12,length(p*vec2(.0108,.0140))+(a.g-.5)*.22); vec3 c=mix(vec3(.040,.108,.014),vec3(.066,.150,.020),b.r)*(1.+.17*m*(1.-wild)); return mix(c,mix(vec3(.13,.17,.030),vec3(.36,.29,.075),smoothstep(.35,.75,a.r+.35*(b.g-.5))),wild); }`,Fd=i=>`
  vec4 f=F(p*.0105), e=F(vec2(p.y,-p.x)*.041+.37), z=N(p*vec2(.021,.31)); vec2 gr=(f.xy-.5)*.34+vec2(.5-e.y,e.x-.5)*.20; vec3 H=normalize(uSun+V); nl=clamp(1.-dot(gr,uSun.xz)/uSun.y,0.,2.4);
  float gold,region,mid,edge=0.; ${i}
  float s=mix(satin(vec2(1.,0.),gr,H),satin(vec2(0.,1.),gr,H),region), tw=(p.x+p.y)*105., near=1.-smoothstep(.22,.5,fwidth(tw)*.159), g=pow(1.-V.y,4.), top=smoothstep(50.,110.,dist)*V.y;
  col=uPal[0]*(.88+.26*(z.a-.5)+.30*(f.b-.5)+.05*sin(p.y*150.)*near)*mix(1.,.82,top); add=uPal[1]*uSunCol*(s*.16+g*(.04+.20*f.b*(.4+.6*z.a))); gold*=mix(1.,.44,top); // 俯视拼字时地面和金纹都退一步，别和字抢
  vec3 au=uPal[2]*(.34+.42*z.g+.42*f.b)*(1.+.30*sin(tw)*near); col=mix(col*(1.-.42*edge),au,gold); add=mix(add,uPal[2]*uSunCol*(.04+.50*satin(vec2(.7071,-.7071),gr*1.6,H)),gold*.8);
  vec4 lg=logo(p); lg.a*=smoothstep(0.,.3,uLogoA*1.3-z.a); col=mix(col,lg.rgb*(.34+.05*sin(p.x*95.)*near)*(.8+.4*z.g),lg.a); add=mix(add,lg.rgb*uSunCol*.10*satin(vec2(0.,1.),gr,H),lg.a); // 淡出时一缕缕退掉，不整片变透明：蓝标志和红缎一混就成紫的
  vec2 dh=normalize(p-cameraPosition.xz), sz=normalize(uDisc.xz); float az=dot(dh,vec2(-sz.y,sz.x))+(gr.x+gr.y)*.22; add+=uPal[5]*(exp(-az*az*190.)*.70+exp(-az*az*22.)*.16)*max(dot(dh,sz),0.)*pow(1.-V.y,8.)*1.25*(.20+1.15*z.g*z.a);`,b5=`{ vec2 q=p/7., a=abs(fract(q)-.5), b=abs(fract(q+.5)-.5), fq=fwidth(q); float l=9., ft=max(fq.x,fq.y); mid=1.-smoothstep(.045,.17,ft);
  l=min(l,abs(length(a)-.5)); l=min(l,abs(length(b)-.5)); l=min(l,abs(length(a-vec2(1.,0.))-.5)); l=min(l,abs(length(a-vec2(0.,1.))-.5)); l=min(l,abs(length(b-vec2(1.,0.))-.5)); l=min(l,abs(length(b-vec2(0.,1.))-.5));
  float aa=max(fwidth(l),1e-4); region=mix(.5,smoothstep(-aa,aa,min(.5-length(a),.5-length(b))),mid);
  vec2 c=dot(a,a)<dot(b,b)?a:b, c2=c*c; float r2=max(c2.x+c2.y,1e-6), r=sqrt(r2), m=r-.058*(.72+.28*(1.-8.*c2.x*c2.y/(r2*r2))), am=max(ft,1e-4), fl=1.-smoothstep(.010,.034,ft); // 花心是一朵四瓣小花，远了按半径做的抗锯齿会高估它，得提前淡掉，不然冒一片金点
  gold=min(1.,band(l,0.,.0072,aa)+.75*band(l,.0215,.0021,aa)+(band(m,-.006,.0042,am)+band(r,0.,.013,am))*fl)*mid; edge=(band(l,.0108,.0034,aa)+band(m,.003,.0030,am)*fl)*mid; }`,M5=`{ vec2 q=vec2(p.x+p.y,p.y-p.x)*.7071/4.4, a=abs(fract(q)-.5), fq=fwidth(q); float ft=max(fq.x,fq.y), l=.5-max(a.x,a.y), m=max(a.x,a.y); mid=1.-smoothstep(.045,.17,ft);
  float aa=max(fwidth(l),1e-4); region=mix(.5,mod(floor(q.x)+floor(q.y),2.),mid); gold=min(1.,band(l,0.,.010,aa)+.7*band(l,.050,.0032,aa)+(band(m,.075,.006,aa)+band(m,0.,.028,aa))*(1.-smoothstep(.014,.045,ft)))*mid*.62; edge=band(l,.0140,.004,aa)*mid; }`,S5=`
  vec4 b, m=N(p*.11), d=N(p*vec2(.61,.37)+.2), k=N(vec2(p.y-p.x*.3,p.x+p.y*.3)*.031); float wild; col=turf(p,b,wild); nl=.80+.40*k.r;
  col*=(.46+.46*m.g+.52*d.b+.22*(m.r-.5))*mix(1.,.86,smoothstep(50.,110.,dist)*V.y); float nr=1.-smoothstep(9.,34.,dist); col*=mix(1.,.56,nr*uTuft); // 近处有真草叶盖着，叶缝里的地要暗下去；低档没有草叶，就不压
  vec4 lg=logo(p); lg.r/=max(lg.a,.004); lg.a*=uLogoA; col=mix(col,mix(vec3(.007,.030,.005),vec3(.270,.350,.085),lg.r)*(.62+.45*m.g+.35*d.b),lg.a*.94); col*=1.-.70*lg.g*uLogoA;
  vec2 dh=normalize(p-cameraPosition.xz); add=col*uSunCol*pow(max(dot(dh,normalize(uSun.xz)),0.),3.)*pow(1.-V.y,3.)*vec3(.9,.75,.25);`,E5=`
  vec2 pr=vec2(p.x*.83+p.y*.56,p.y*.83-p.x*.56); vec4 f=N(p*.011), e=N(pr*.047+f.rg*.08), d=N(pr*vec2(.085,.115)+e.rg*.05); vec2 gr=vec2(0.); col=vec3(.42,.58,.86)*(.72+.16*(f.r-.5)+.12*(e.r-.5));
  vec4 lg=logo(p); lg.a*=uLogoA; gr+=(lg.gb-.5)*2.2*lg.a; col*=mix(vec3(1.),vec3(.15,.19,.27),lg.r*lg.a); nl=clamp(.78+.30*(e.g-.5)+.30*(d.a-.5)+.18*(d.g-.5)-dot(gr,uSun.xz)/uSun.y,.1,2.6);
  add=vec3(.55,.70,1.)*pow(clamp((N(p*1.31).b-.74)*4.2,0.,1.),5.)*(1.-smoothstep(5.,22.,dist))*.20;`,Pd=`
  vec3 c0=mix(uPal[4],uPal[3],smoothstep(-.02,.50,y)); vec3 o=off(v); float s=length(o), as=fwidth(s); c0+=uPal[5]*exp(-s*3.4)*.62;
  for(int i=2;i>0;i--){ float r=.108+.062*float(i); c0*=1.-.10*exp(-max(s-r,0.)*70.); c0=mix(c0,c0*1.05+uPal[5]*(.20-.055*float(i)),clamp(.5-(s-r)/as,0.,1.)); } // 太阳外两圈剪纸光环
  c0*=1.-.16*exp(-max(s-.108,0.)*60.); c0=mix(c0,mix(vec3(1.70,.74,.17),vec3(1.95,1.22,.50),smoothstep(-.10,.09,o.y)),clamp(.5-(s-.108)/as,0.,1.));
  for(int i=0;i<6;i++){ float k=float(i), z=.78+.42*fract(k*.37+.1); vec2 q=vec2(ang-(-2.45+.92*k+.16*sin(k*4.7))-uTime*.0006,v.y-(.178+.062*sin(k*2.9+.9)))/z; q.x*=mod(k,2.)<.5?1.:-1.; if(max(abs(q.x),abs(q.y)*3.)>.22) continue; float dd=cloud(q), a=max(fwidth(q.y),1e-5)*1.2, l=curl(q,dd,a); c0*=1.-.20*exp(-max(dd,0.)*70.)*(1.-smoothstep(-.03,.03,q.y)); float in0=clamp(.5-dd/a,0.,1.); c0=mix(c0,mix(c0*1.10,uPal[5]*.55+uPal[4]*.42,.55)*(1.+q.y*5.),in0); c0+=uPal[5]*vec3(.75,.80,.95)*l*in0*.55; }
  c0=paper(c0,uPal[6],.022+.118*peaks(13.,3.),v.y); c0=paper(c0,mix(uPal[6],uPal[7],.36),.016+.086*peaks(17.,11.),v.y); c0=paper(c0,mix(uPal[6],uPal[7],.70),.010+.060*peaks(22.,29.),v.y); c0=paper(c0,uPal[7],.004+.032*R(3.,.93),v.y); c=mix(uFogCol,c0,smoothstep(-.001,.012,v.y));`,w5=`
  float sd=max(dot(v,uDisc),0.); vec3 c0=mix(vec3(1.22,.74,.38),vec3(.74,.68,.58),smoothstep(0.,.17,y)); c0=mix(c0,vec3(.13,.31,.60),smoothstep(.08,.52,y)); c0+=vec3(1.30,.44,.08)*pow(sd,9.)*.46+vec3(1.9,.92,.26)*pow(sd,170.)*.55; c0=mix(c0,vec3(3.4,2.3,1.05),1.-smoothstep(.0310,.0374,length(off(v))));
  vec2 q=v.xz/(v.y+.13)*.24+uTime*vec2(.0011,.0004)+.31, ld=normalize(uDisc.xz)*.022; vec4 big=N(q*.36); vec2 wq=q+(big.rg-.5)*.09; float md=N(wq*1.15).r, fi=N(wq*3.9+.4).r, n=big.r*.42+md*.42+fi*.16, n2=big.r*.42+N((wq+ld)*1.15).r*.42+fi*.16;
  float cl=smoothstep(.475,.640,n)*smoothstep(.012,.11,y), th=smoothstep(.52,.76,n), li=1./(1.+exp(-4.5*(.14+(n-n2)*7.-th*.26))); vec3 lit=mix(vec3(1.75,1.10,.66),vec3(1.62,1.30,1.02),smoothstep(.05,.45,y)), dk=mix(vec3(.72,.50,.38),vec3(.52,.53,.56),smoothstep(.05,.45,y));
  c0=mix(c0,mix(dk,lit,li)+vec3(1.4,.62,.18)*pow(sd,10.)*.40,cl*.90);
  c0=hill(c0,vec3(.30,.39,.50),vec3(.64,.55,.50),1.,.21,.030,.074,.42,.10); c0=hill(c0,vec3(.19,.27,.19),vec3(.56,.48,.20),2.,.47,.014,.062,.40,.45); c0=hill(c0,vec3(.070,.135,.045),vec3(.36,.35,.085),2.,.83,.002,.044,.26,.80); c=mix(uFogCol,c0,smoothstep(-.001,.016,v.y));`,T5=`
  vec3 c0=mix(vec3(.0072,.0190,.0680),vec3(.0014,.0036,.0170),smoothstep(0.,.46,y)); float mw=dot(v,normalize(vec3(.55,.62,.56))), dn=N(v.xz*.55+v.y*.3).r; c0+=vec3(.012,.017,.034)*exp(-mw*mw*14.)*smoothstep(.35,.8,dn)*smoothstep(.05,.4,y);
  c0+=star(v,58.,.950)*1.25*smoothstep(.03,.20,y)+star(v,131.,.86)*.40*smoothstep(.05,.30,y);
  vec3 o=off(v); float s=length(o), as=fwidth(s); c0+=vec3(.046,.072,.150)*exp(-s*6.)*.8+vec3(.26,.31,.42)*exp(-s*30.)*.40; vec2 mq=vec2(dot(o,normalize(cross(vec3(0.,1.,0.),uDisc))),o.y)*18.; float md=N(mq*.10+.2).r; c0=mix(c0,vec3(1.45,1.40,1.18)*(.60+.48*smoothstep(.38,.60,md))*(1.-.22*smoothstep(.015,.036,s)),clamp(.5-(s-.034)/as,0.,1.)*(1.-smoothstep(.15,.75,uSpot.w))); /* 灯一打开天就压暗，月亮会变成一块灰斑，干脆收起来 */
  c0=hill(c0,vec3(.0040,.0100,.0340),vec3(.026,.050,.128),1.,.21,.036,.090,.30,.50); c0=hill(c0,vec3(.0024,.0060,.0205),vec3(.0085,.0185,.054),2.,.55,.018,.060,.30,.30); c0=pines(c0,vec3(.0030,.0060,.0165),.010+.026*R(2.,.80),66.,.018); c0=pines(c0,vec3(.0014,.0030,.0088),.002+.016*R(3.,.34),43.,.024); c=mix(uFogCol,c0,smoothstep(-.001,.010,v.y));`,os={w:66,h:36,px:1024};function A5(i,e){let t=i.naturalWidth||i.videoWidth||i.width,n=i.naturalHeight||i.videoHeight||i.height;if(!t||!n)return null;let s=(B,ee)=>{let W=document.createElement("canvas");return W.width=Math.max(1,Math.round(B)),W.height=Math.max(1,Math.round(ee)),[W,W.getContext("2d",{willReadFrequently:!0})]},r=Math.min(1,1400/Math.max(t,n)),[a,o]=s(t*r,n*r);o.drawImage(i,0,0,a.width,a.height);let c=a.width,l=a.height,h=o.getImageData(0,0,c,l),u=h.data;if([0,c-1,c*(l-1),c*l-1].map(B=>B*4).every(B=>u[B+3]>240&&Math.hypot(u[B]-u[0],u[B+1]-u[1],u[B+2]-u[2])<24)){let[B,ee,W]=u;for(let Q=0;Q<u.length;Q+=4){let se=Math.min(1,Math.max(0,(Math.hypot(u[Q]-B,u[Q+1]-ee,u[Q+2]-W)-18)/60));se>0&&(u[Q]=B+(u[Q]-B)/se,u[Q+1]=ee+(u[Q+1]-ee)/se,u[Q+2]=W+(u[Q+2]-W)/se),u[Q+3]=255*se}o.putImageData(h,0,0)}let m=c,U=-1,x=l,d=-1,f=1,_=0;for(let B=0;B<l;B++)for(let ee=0;ee<c;ee++){let W=(B*c+ee)*4;if(u[W+3]>24&&(m=Math.min(m,ee),U=Math.max(U,ee),x=Math.min(x,B),d=Math.max(d,B),u[W+3]>200)){let Q=(.3*u[W]+.59*u[W+1]+.11*u[W+2])/255;f=Math.min(f,Q),_=Math.max(_,Q)}}if(U<m)return null;let b=U-m+1,v=d-x+1,T=14,y=Math.min((os.px-2*T)/b,(os.px*os.h/os.w-2*T)/v),[g,M]=s(b*y+2*T,v*y+2*T),F=g.width,N=g.height,D=(B,ee=0,W=0)=>B.drawImage(a,m,x,b,v,T+ee,T+W,b*y,v*y),$={w:F*os.w/os.px,h:N*os.w/os.px},[S,E]=s(F,N);((B,ee)=>{for(let W=0;W<20;W++)D(ee,B*Math.cos(W*.314),B*Math.sin(W*.314))})(6,E),E.globalCompositeOperation="source-in",E.fillStyle="#e9b44c",E.fillRect(0,0,F,N),D(M);let C=M.getImageData(0,0,F,N).data,w=E.getImageData(0,0,F,N).data,I=new Uint8Array(F*N*4),P=F*N,z=B=>_-f<.18?1:((.3*C[B]+.59*C[B+1]+.11*C[B+2])/255-f)/(_-f);if(e===2){let[B,ee]=s(F,N),W=Ot("hoof"),Q=7.4;ee.fillStyle="#fff";for(let Z=0;Z<N;Z+=Q)for(let Me=0;Me<F;Me+=Q){let Ae=Me+W()*Q,xe=Z+W()*Q,Te=(Math.min(N-1,Math.floor(xe))*F+Math.min(F-1,Math.floor(Ae)))*4;if(!(C[Te+3]<110||W()<z(Te)*(_-f<.18?.05:.8))){ee.save(),ee.translate(Ae,xe),ee.rotate(W()*6.28),ee.globalAlpha=.65+.35*W();for(let Re of[-1,1])ee.beginPath(),ee.ellipse(Re*1.7,0,1.45,3.5,Re*.16,0,7),ee.fill();ee.restore()}}ee.globalAlpha=.42,ee.filter="blur(2px)",ee.globalCompositeOperation="lighter",D(ee);let se=ee.getImageData(0,0,F,N).data,ae=(Z,Me)=>se[(Math.min(N-1,Math.max(0,Me))*F+Math.min(F-1,Math.max(0,Z)))*4+3]/255;for(let Z=0;Z<N;Z++)for(let Me=0;Me<F;Me++){let Ae=(Z*F+Me)*4;I[Ae]=ae(Me,Z)*255,I[Ae+1]=127.5-(ae(Me+1,Z)-ae(Me-1,Z))*110,I[Ae+2]=127.5-(ae(Me,Z+1)-ae(Me,Z-1))*110,I[Ae+3]=255}}else for(let B=0;B<P;B++){let ee=B*4,W=C[ee+3]/255,Q=w[ee+3]/255;if(e===1){{let se=Math.min(1,Math.max(0,z(ee)*1.3-.15));I[ee]=255*se*se*(3-2*se)*W}I[ee+1]=255*Math.max(0,Q-W),I[ee+2]=0,I[ee+3]=255*W}else{for(let se=0;se<3;se++)I[ee+se]=C[ee+se]*W+w[ee+se]*(1-W)||[233,180,76][se];I[ee+3]=255*Math.max(W,Q)}}let X=kf(I,F,N,!1);return e!==1&&e!==2&&(X.colorSpace=In),{t:X,...$}}function zd({quality:i=null}={}){let e=w=>({value:w}),t=()=>new oe,[n,s]=y5(),r=(w,I)=>Array.from({length:w},I),a={uSun:e(t()),uSunCol:e(t()),uSkyCol:e(t()),uGndCol:e(t()),uFogCol:e(t()),uFlash:e(t()),uSpot:e(new St(0,0,10,0)),uSpotK:e(new St(.13,.13,.13,1.22)),uFog:e(0),uNight:e(0),uTime:e(0),uShadowTex:e(null),uGlowTex:e(null),uNoise:e(n),uRes:e(new dt(1,1)),uFold:e(s),uDisc:e(t()),uPal:e(r(8,t)),uFire:e(r(3,()=>new St(0,20,0,0))),uFireCol:e(r(3,t)),uLogo:e(null),uLogoBox:e(new St(0,0,1,1)),uLogoA:e(0),uDim:e(1),uTuft:e(1),uLamp:e(t())},o=new Bt(new yn(1600,1600).rotateX(-Math.PI/2)),c=new Bt(new ta(900,48,24));o.frustumCulled=c.frustumCulled=!1,o.renderOrder=.5,c.renderOrder=1;let l=[Fd(b5),S5,E5,Fd(M5)].map((w,I)=>new Wt({uniforms:a,vertexShader:"varying vec3 w; void main(){ w=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`${zf} varying vec3 w; vec2 lt,lx,ly; ${I===1?Ld:""}
    float satin(vec2 t,vec2 g,vec3 H){ float d=dot(normalize(vec3(t.x,dot(g,t),t.y)),H); return pow(max(1.-d*d,0.),7.); }
    vec4 logo(vec2 p){ if(uLogoA<.003||max(abs(lt.x-.5),abs(lt.y-.5))>.5) return vec4(${I===2?"0.,.5,.5,0.":"0."}); return textureGrad(uLogo,lt,lx,ly); }
    void main(){ vec2 p=w.xz; float dist=length(cameraPosition-w), nl=1.; vec3 V=(cameraPosition-w)/dist, col, add=vec3(0.); lt=(p-uLogoBox.xy)*uLogoBox.zw+.5; lx=dFdx(lt); ly=dFdy(lt); ${w}
    vec2 s0=gl_FragCoord.xy/uRes, px=vec2(.62,.92)/uRes; float sh=(texture2D(uShadowTex,s0+px).r+texture2D(uShadowTex,s0-px).r)*.5;
    vec3 c=col*(uSunCol*(1.-sh*.93)*1.02*nl+uSkyCol*(1.-sh*.35)*.62)+add*(1.-sh*.9); c*=uDim;
    ${I===2?"float g=texture2D(uGlowTex,s0).r; c*=mix(vec3(1.),vec3(.80,.50,.20),1.-exp(-g*2.4)); c+=col*vec3(4.0,1.66,.27)*(1.-exp(-pow(g,1.35)*vec3(.66,.44,.28)))*(.7+.3*nl)*mix(1.,.62,smoothstep(50.,110.,dist)*V.y); // 指数大于一：圈与圈之间暗下去，灯光才是一圈一圈的":""}
    vec3 fl=FLASH+fires(p); ${I===2?"float fk=dot(fl,vec3(.3,.5,.2)); c=mix(c,fl/max(fk,1e-4)*dot(c,vec3(.3,.5,.2)),smoothstep(.02,.22,fk)*.9);":""} c+=col*fl; c*=spot(p); gl_FragColor=vec4(grade(air(c,dist)),1.); }`})),h=[Pd,w5,T5,Pd].map(w=>new Wt({uniforms:a,side:pn,depthWrite:!1,vertexShader:"varying vec3 d; void main(){ d=position; vec4 q=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); gl_Position=q.xyww; }",fragmentShader:`${zf} varying vec3 d; float ang;
    vec3 off(vec3 v){ vec3 f=-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]); float a=dot(uDisc,f); return a<.2?v-uDisc:(v/dot(v,f)-uDisc/a)*a; } // 广角镜头会把画面边上的圆拉成鸡蛋，日月就按画面上的圆来画
    float R(float k,float row){ return textureLod(uNoise,vec2(ang*.159155*k,row),0.).r; } // k 取整数，转一圈正好接上
    vec3 paper(vec3 c,vec3 k,float e,float y){ float q=y-e, a=max(fwidth(q),1e-5); c*=1.-.40*exp(-max(q,0.)*85.); k=mix(k*1.12,uFogCol,smoothstep(0.,1.,1.-y/max(e,.004))*.50); k+=(k*.9+uPal[5]*.10)*band(q,-.0010,.0008,a)+uPal[5]*.13*band(q,-.0062,.00045,a); return mix(c,k,clamp(.5-q/a,0.,1.)); } // 剪纸：先在后一层上落影，再盖上自己，边上留一道受光的纸边
    float cap(vec2 q,float w,float r){ q.x=max(abs(q.x)-w,0.); return length(q)-r; } float sm(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
    float cloud(vec2 q){ float d=min(cap(q-vec2(-.012,-.0190),.098,.0080),cap(q-vec2(.050,-.0345),.072,.0075)); d=sm(d,length(q-vec2(-.036,-.001))-.0215,.010); d=sm(d,length(q-vec2(.006,.009))-.0300,.010); return sm(d,length(q-vec2(.048,-.003))-.0190,.010); } // 祥云：三个云头压着两条错开的云脚
    float curl(vec2 q,float d,float a){ vec2 p=q-vec2(.006,.006); float r=length(p), t=atan(p.y,p.x)*.159155+.5; vec2 u=vec2(-.036,-.003)-q; float r2=length(u), t2=atan(u.y,-u.x)*.159155+.5; return band(d,-.0048,.0007,a)+band(r,.0185-.011*t,.0008,a)*step(.10,t)+band(r2,.0125-.008*t2,.0007,a)*step(.10,t2); }
    float peaks(float n,float sd){ float x=ang*.159155*n, i=floor(x), h=0.; for(int j=-1;j<=1;j++){ float c=i+float(j), id=mod(c,n); vec2 r=fract(sin(vec2(id*12.99+sd,id*78.23+sd*1.7))*43758.5); h=max(h,(.34+.66*r.y)*exp(-pow(abs(x-c-.2-.6*r.x)*mix(1.7,2.5,r.x),1.55))); } return h+.05*R(n*.5,sd*.031); }
    vec3 hill(vec3 c,vec3 lo,vec3 hi,float k,float row,float b,float h,float mist,float tex){ float e=b+h*R(k,row), g=(textureLod(uNoise,vec2((ang+.018)*.159155*k,row),0.).r*h+b-e)/.018, q=d.y/length(d)-e; vec4 t=N(vec2(ang*2.1+q*3.,q*11.+row)); float li=clamp(.45-g*uSun.x*2.6+(t.r-.5)*tex,0.,1.); vec3 m=mix(lo,hi,li)*(1.+.5*(t.g-.5)*tex); m=mix(m,uFogCol,mist*clamp(-q/max(e,.004),0.,1.)); return mix(c,m,clamp(.5-q/max(fwidth(q),1e-5),0.,1.)); }
    vec3 pines(vec3 c,vec3 k,float e,float n,float h){ float x=ang*n, y=d.y/length(d)-e, fx=max(fwidth(x),1e-4), a=clamp(.5-y/max(fwidth(y),1e-5),0.,1.); for(int j=0;j<2;j++){ float u=x+float(j)*.5, i=floor(u), r=fract(sin(i*91.7+float(j)*37.1)*4373.5), f=u-i-.35-.3*r, t=y/(h*(.42+.78*fract(r*7.7))), w=max(1.-t,0.)*(.24+.10*r)*(.78+.34*abs(fract(t*2.6+r)*2.-1.)); a=max(a,clamp(.5+(w-abs(f))/fx,0.,1.)*step(0.,t)*step(t,1.)); } return mix(c,mix(k,uFogCol,.35*clamp(-y/max(e,.004),0.,1.)),a); }
    vec3 star(vec3 v,float n,float th){ vec3 p=v*n, i=floor(p), h=fract(sin(vec3(dot(i,vec3(127.1,311.7,74.7)),dot(i,vec3(269.5,183.3,246.1)),dot(i,vec3(113.5,271.9,124.6))))*43758.5453); if(h.x<th) return vec3(0.); vec3 o=normalize(i+.5+(h.yzx-.5)*.5); float b=(h.x-th)/(1.-th), a=max(length(fwidth(v)),2e-4), r=length(v-o)/(a*mix(.62,1.15,b*b*b)); return mix(vec3(1.,.84,.66),vec3(.70,.84,1.),h.y)*exp(-r*r)*(.16+1.25*b*b)*(.74+.26*sin(uTime*(1.2+2.6*h.z)+h.y*40.)); } // 星点按像素定大小：再远也不糊，转镜头也不闪
    void main(){ vec3 v=normalize(d), c; float y=max(v.y,0.); ang=atan(v.x,-v.z); ${w} float k=smoothstep(.004,.07,v.y); gl_FragColor=vec4(grade((c*mix(uDim,mix(1.,uDim,.42),k)+FLASH*.12*k)*mix(1.,mix(.30,.20,k),uSpot.w)),1.); }`})),u=t(),p=t(),m=r(3,()=>({k:0,r:0,g:0,b:0})),U=w=>Math.min(1,Math.max(0,+w||0)),x=0,d=0,f=0,_=!0,b=0,v=0,T=0,y=!1,g=null,M=i,F=-1,N=Cd({uniforms:a,head:zf,turf:Ld});o.add(N.group);let D=()=>{let w=U((b-26)/38),I=a;I.uLamp.value.copy(g5).multiplyScalar(C.theme.night*w*w*(3-2*w)),I.uFlash.value.copy(p).add(I.uLamp.value)},$=new Bt(new Xt().setAttribute("position",new Rn(new Float32Array(9),3)),new dr({colorWrite:!1,depthWrite:!1}));$.frustumCulled=!1,$.renderOrder=-1e6,$.onBeforeRender=(w,I,P)=>{b=P.position.y,D()},o.add($);let S=()=>{let w=a.uShadowTex.value?.image,I=w?w.width/a.uRes.value.x:1;return I<.55?"low":I<.8?"medium":"high"},E=()=>{let w=null;try{w=g&&A5(g,C.theme.id)}catch(I){console.warn("标志读不了",I.message)}return f=w?1:0,w&&(a.uLogo.value?.dispose(),a.uLogo.value=w.t,a.uLogoBox.value.set(0,0,1/w.w,1/w.h)),!!w},R=()=>{let[w,I]=C.theme.disc,P=a.uRes.value,z=w*((y=P.x<P.y)?.42:1);a.uDisc.value.set(Math.sin(z)*Math.cos(I),Math.sin(I),-Math.cos(z)*Math.cos(I))},C={uniforms:a,ground:o,sky:c,decor:N,theme:null,themeName:"",aim:null,shade:0,setTheme(w,{color:I}={}){Ai[w]||(w="red"),w==="brand"&&(Object.assign(Ai.brand,_5(I||C.color||Ai.brand.color||"#1f5fbf")),C.color=Ai.brand.color);let P=w==="brand"?{...Ai.brand}:Ai[w],z=a,X=C.theme?.id===P.id;C.theme=P,C.themeName=w,o.material=l[P.id],c.material=h[P.id],z.uSun.value.set(...P.sun).normalize(),z.uSunCol.value.set(...P.sunCol),z.uSkyCol.value.set(...P.sky),z.uGndCol.value.set(...P.gnd),z.uFogCol.value.set(...P.fogCol),z.uFog.value=P.fog,z.uNight.value=P.night,z.uSpotK.value.set(...P.night?[.022,.04,.108,1]:[.13,.13,.13,1.22]),R(),(P.pal||[]).forEach((B,ee)=>z.uPal.value[ee].set(...B)),!X&&!(g&&E())&&(z.uLogoA.value=0),N.sync(P.id,M||S())},setQuality(w){M=w,N.sync(C.theme.id,w)},setLogo(w){if(g=w||null,g&&g.complete===!1){let I=g;return I.addEventListener("load",()=>{g===I&&E()},{once:!0}),!0}return E()||!g},get logoFade(){return d},set logoFade(w){d=U(w),_=!1},spotOn(w,I,P,z){let X=a.uSpot.value;X.x=w,X.y=I,X.z=P,x=1,z&&(X.w=1)},spotOff(){x=0},addFlash(w,I,P){if(F===a.uTime.value){F=-1;return}let z=C.theme.night?.1:1;u.x+=w*z,u.y+=I*z,u.z+=P*z},fire(w,I,P,z,X,B){let ee=0;for(let W=1;W<3;W++)m[W].k<m[ee].k&&(ee=W);Object.assign(m[ee],{k:1,r:z,g:X,b:B}),a.uFire.value[ee].set(w,Math.max(10,I),P,0)},ownFlash(){F=a.uTime.value,v=2.4},step(w){let I=a,P=I.uSpot.value;I.uTime.value+=w,y!==I.uRes.value.x<I.uRes.value.y&&R(),P.w+=(x-P.w)*Math.min(1,w*(x?3.2:5)),u.multiplyScalar(Math.exp(-w*3.2)),p.copy(u);let z=C.theme.night?.012:.1;v-=w,T+=((v>0?1:0)-T)*Math.min(1,w*(v>0?4:.9)),I.uDim.value=1-Math.max(T,C.shade)*C.theme.dim;let X=C.aim||C.theme.sun;if(!C.theme.night)I.uSun.value.set(...X).normalize();else{let B=C.theme;I.uSun.value.set(...X).normalize().lerp(Pf.dir,P.w).normalize(),I.uSunCol.value.set(...B.sunCol).addScaledVector(Pf.col,P.w),I.uSkyCol.value.set(...B.sky).addScaledVector(Pf.sky,P.w)}m.forEach((B,ee)=>{B.k*=Math.exp(-w*3),B.k<.002&&(B.k=0),I.uFireCol.value[ee].set(B.r*B.k,B.g*B.k,B.b*B.k),p.addScaledVector(I.uFireCol.value[ee],z)}),D(),_&&(d=b>(d?54:62)?1:0),I.uLogoA.value+=(f*(1-d)-I.uLogoA.value)*Math.min(1,w*2.6),!f&&I.uLogo.value&&I.uLogoA.value<.003&&(I.uLogo.value.dispose(),I.uLogo.value=null),N.sync(C.theme.id,M||S())}};return o.userData.world=C,C.setTheme("red"),C}var{PI:En,sin:ut,cos:mt,sqrt:zn,abs:Zt,min:qn,max:di,floor:Wf,pow:Sn,round:Dd}=Math,Gt=En*2,cs=En/180,It=(i,e,t)=>i+(e-i)*t,Hn=(i,e=0,t=1)=>qn(t,di(e,i)),Nt=(i,e,t)=>{let n=Hn((t-i)/(e-i));return n*n*(3-2*n)},Ht=(i,e,t=1)=>[i[0]+e[0]*t,i[1]+e[1]*t,i[2]+e[2]*t],va=(i,e)=>Ht(i,e,-1),wr=(i,e)=>[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]],pi=i=>{let e=zn(i[0]*i[0]+i[1]*i[1]+i[2]*i[2])||1;return[i[0]/e,i[1]/e,i[2]/e]},Dc=(i,e,t)=>[It(i[0],e[0],t),It(i[1],e[1],t),It(i[2],e[2],t)],On=i=>{let e=new vt(i);return[e.r,e.g,e.b]},Un=(i,e,t,n,s,r,a,o,c)=>{i=(i-n)/a,e=(e-s)/o,t=(t-r)/c;let l=zn(i*i+e*e+t*t);i/=a,e/=o,t/=c;let h=zn(i*i+e*e+t*t);return h<1e-6?-qn(a,o,c):l*(l-1)/h},Sr=(i,e,t,n,s,r,a,o,c)=>{let l=a-n,h=o-s,u=Hn(((e-n)*l+(t-s)*h)/(l*l+h*h));return e-=n+l*u,t-=s+h*u,zn(i*i+e*e+t*t)-It(r,c,u)},cn=(i,e,t)=>{let n=di(t-Zt(i-e),0)/t;return qn(i,e)-n*n*t*.25},I5=(i,e,t)=>-cn(-i,e,t),Vf=(i,e,t,n,s=.006)=>pi([i(e+s,t,n)-i(e-s,t,n),i(e,t+s,n)-i(e,t-s,n),i(e,t,n+s)-i(e,t,n-s)]),$c=(i,e,t,n,s,r,a)=>{let o=0;for(let c=0;c<48;c++){let l=-i(e+s*o,t+r*o,n+a*o);if(o+=l*.85,l<2e-4)break}return di(o,.002)},ga=(...i)=>e=>{let t=i.length-1,n=Hn(e)*t,s=qn(t-1,Wf(n)),r=n-s,a=u=>i[Hn(u,0,t)],o=a(s-1),c=a(s),l=a(s+1),h=a(s+2);return c.map((u,p)=>.5*(2*u+(l[p]-o[p])*r+(2*o[p]-5*u+4*l[p]-h[p])*r*r+(3*u-o[p]-3*l[p]+h[p])*r*r*r))},Yf=(i,e,t)=>Zt(i[e*3]-i[t*3])+Zt(i[e*3+1]-i[t*3+1])+Zt(i[e*3+2]-i[t*3+2])<1e-5;function kd(i,e,t,n,s){let r=(a,o,c)=>{!Yf(i.P,a,o)&&!Yf(i.P,o,c)&&!Yf(i.P,a,c)&&i.I.push(a,s?c:o,s?o:c)};for(let a=0;a<e-1;a++)for(let o=0;o<(n?t:t-1);o++){let c=(o+1)%t,l=a*t+o,h=a*t+c,u=l+t,p=h+t;r(l,u,h),r(u,p,h)}return i}function Er(i,e,t,n,s,r,{rho:a,flip:o}={}){let c={P:[],N:[],U:[],I:[]},l=s-n>Gt-1e-4,h=l?r:r+1;for(let[u,p]of t){let m=e(u),U=e(qn(1,u+.01)),x=e(di(0,u-.01)),d=pi([0,U[0]-x[0],U[1]-x[1]]),f=mt(p),_=ut(p);for(let b=0;b<h;b++){let v=It(n,s,b/r),T=Zt(f)<1e-9?0:f*ut(v),y=f*mt(v),g=y*d[2]+_*d[1],M=-y*d[1]+_*d[2],F=$c(i,0,m[0],m[1],T,g,M);a&&(F=a(F,u,p,v,E=>$c(i,0,m[0],m[1],f*ut(E),f*mt(E)*d[2]+_*d[1],-f*mt(E)*d[1]+_*d[2])));let N=T*F,D=m[0]+g*F,$=m[1]+M*F,S=Vf(i,N,D,$);c.P.push(N,D,$),c.N.push(...S.map(E=>o?-E:E)),c.U.push([u,v,p])}}return kd(c,t.length,h,l,o)}function Ii(i,e,t,{loop:n=!0,flip:s=!1}={}){let r={P:[],N:[],U:[],I:[]},a=n?t:t+1,o=.002;for(let l of e)for(let h=0;h<a;h++){let u=h/t,p=i(l,u),m=p.slice(0,3),U=l>.5?-o:o,x=!n&&u>.5?-o:o,d=p.length>3?p.slice(3):wr(va(i(l,u+x),m).map(f=>f/x),va(i(l+U,u),m).map(f=>f/U));r.P.push(...m),r.N.push(...pi(d[0]*d[0]+d[1]*d[1]+d[2]*d[2]<1e-10?[0,0,0]:d).map(f=>s?-f:f)),r.U.push([l,u,0])}let c=e.length;for(let l=0;l<c;l++){let h=u=>{let p=[0,0,0];for(let m=0;m<a*3;m++)p[m%3]+=r.N[u*a*3+m];return p};if(h(l).every(u=>u===0)){let u=pi(h(l?l-1:1));for(let p=0;p<a*3;p++)r.N[l*a*3+p]=u[p%3]}}return kd(r,e.length,a,n,!s)}var xa=i=>{let e=0,t=[0,0,0],n=i.P.length/3,s=r=>[i.P[r*3]-t[0],i.P[r*3+1]-t[1],i.P[r*3+2]-t[2]];for(let r=0;r<i.P.length;r++)t[r%3]+=i.P[r]/n;for(let r=0;r<i.I.length;r+=3){let a=s(i.I[r]),o=wr(s(i.I[r+1]),s(i.I[r+2]));e+=a[0]*o[0]+a[1]*o[1]+a[2]*o[2]}if(e<0){i.N=i.N.map(r=>-r);for(let r=0;r<i.I.length;r+=3)[i.I[r+1],i.I[r+2]]=[i.I[r+2],i.I[r+1]]}return i},wn=(i,e=0,t=1)=>Array.from({length:i+1},(n,s)=>It(e,t,s/i));function kc(i,e,t,n,s=[0,1,0]){return xa(Ii((r,a)=>{let o=i(r),c=pi(va(i(qn(1,r+.01)),i(di(0,r-.01)))),l=pi(wr(s,c)),h=wr(c,l),u=e(r,a),p=a*Gt;return Ht(Ht(o,l,mt(p)*u[0]),h,ut(p)*u[1])},t,n))}var R5=i=>{let e={P:i.P.slice(),N:i.N.slice(),U:i.U,I:[]};for(let t=0;t<e.P.length;t+=3)e.P[t]=-e.P[t],e.N[t]=-e.N[t];for(let t=0;t<i.I.length;t+=3)e.I.push(i.I[t],i.I[t+2],i.I[t+1]);return e},Bf={goat:{neck:[.85,.3],head:[1.22,.5],skull:[1.35,.57],muzzle:.82,jaw:[1.215,.665],eye:[.146,1.362,.692,.098],scarf:[1.005,.41],ear:[.17,1.375]},sheep:{neck:[.85,.28],head:[1.1,.48],skull:[1.2,.56],muzzle:.7,jaw:[1.065,.655],eye:[.146,1.212,.682,.098],scarf:[.94,.41],ear:[.17,1.215]}},ui={yaw:.6,pitch:.02,droop:.26},Gf=()=>{let i=[mt(ui.yaw),0,-ut(ui.yaw)],e=[ut(ui.yaw)*mt(ui.pitch),ut(ui.pitch),mt(ui.yaw)*mt(ui.pitch)],t=wr(e,i);return{r:Ht(i.map(n=>n*mt(ui.droop)),t,-ut(ui.droop)),u:Ht(t.map(n=>n*mt(ui.droop)),i,ut(ui.droop)),f:e,r0:i,u0:t}},C5=[{body:[[-90,-60,-30],11,16],fur:6,head:[[-90,-56,-24],[0,.14,.28,.4,.5,.58],[.66,.76,.88,1],[24,47,69,90],10,8,5],eye:[5,10],lid:[[0,.08,.32,.66,1],7],horn:8,hornV:7,ear:[6,8],leg:8,legV:8,scarf:[28,8],tail:[6,8],lock:[4,4],bangs:4,beard:5},{body:[[-90,-45],8,11],fur:0,head:[[-90,-35],[0,.3,.58],[.72,1],[45,90],6,4,2],eye:[3,7],lid:[[0,.5,1],4],horn:0,hornU:6,hornV:5,ear:[3,4],leg:4,legV:5,scarf:[12,5],tail:[3,4],lock:[2,3],bangs:3,beard:1},{body:[[-90],5,7],fur:0,head:[[-90],[0,.45],[1],[90],4,2,0],eye:[1,4],horn:0,hornU:3,hornV:3,ear:[2,3],leg:1,legV:3,scarf:[8,3],tail:[1,3],lock:[1,3],bangs:0,beard:1},{fine:3,body:[[-90,-75,-60,-45,-30,-15],24,40],fur:14,head:[wn(5,-90,-12),wn(12,0,.58),[.584,.592,.605,.625,.65,.68,.72,.77,.83,.89,.95,1],wn(8,12,90),30,24,20],eye:[18,48],lid:[[0,.04,.08,...wn(12,.12,1)],28],horn:8,hornV:22,ear:[22,24],leg:8,legV:20,scarf:[84,24],tail:[18,12],lock:[10,10],bangs:6,beard:7}];function $d(i="goat",e=1){let t=C5[e],n=t.fine||1,s=i==="sheep",r=Bf[i],[a,o]=r.skull,[c,l,h,u]=r.eye,p=[],m=[],U=[],x=[],d=[],f=[],_=Ot("animal"+i),b={wool:On("#fff6e8"),skin:On(s?"#4b3a37":"#fff0dc"),lip:On(s?"#2e2120":"#c98e7c"),ear:On(s?"#8a5f5a":"#efb09d"),leg:On(s?"#40322f":"#f6e2c6"),hoof:On("#33251f"),horn:On("#e9b25a"),tip:On("#8a5a2a"),red:On("#8c161c"),deep:On("#5a0a10"),tongue:On("#ef7f86"),lid:On(s?"#6b5450":"#f3cfb4"),lash:On("#2b1a14"),tooth:On("#fff8e6")};e===3&&(e=0);let v=[];if(s)for(let V=0,j=58;V<j;V++){let ne=1-2*(V+.5)/j,le=V*2.39996+_()*.35,re=zn(1-ne*ne);v.push([re*mt(le)*.35,.77+re*ut(le)*.32,-.1+ne*.47,.12+_()*.05])}let T=(V,j,ne)=>cn(Un(V,j,ne,0,.77,-.1,.41,.38,.53),Sr(V,j,ne,.87,.28,.24,1.05,.44,.165),.1),y=s?(V,j,ne)=>{let le=T(V,j,ne);if(e<2)for(let[re,ve,De,Ze]of v){let Ge=(V-re)**2+(j-ve)**2+(ne-De)**2;Ge<.09&&(le=cn(le,zn(Ge)-Ze,.035))}return le}:(V,j,ne)=>{let le=Zt(V),re=Un(V,j,ne,0,.705,-.1,.355,.335,.44);return re=cn(re,Un(V,j,ne,0,.79,-.35,.285,.28,.23),.14),re=cn(re,Un(V,j,ne,0,.77,.22,.285,.33,.23),.14),re=cn(re,Sr(V,j,ne,.91,.3,.2,1.15,.47,.135),.14),re=cn(re,Un(le,j,ne,.155,.55,-.33,.13,.17,.15),.08),cn(re,Un(le,j,ne,.15,.55,.2,.115,.17,.125),.08)},g=r.muzzle,M=s?[-.2,-.13]:[-.25,-.12],F=(V,j,ne)=>{let le=Zt(V);j-=a,ne-=o,ne>.12&&(ne=.12+(ne-.12)/g);let re=Un(V,j,ne,0,0,0,.205,.195,.205);return re=cn(re,Sr(V*.92,j,ne,-.06,.12,.148,-.165,.365,.108),.07),re=cn(re,Un(le,j,ne,.05,-.205,.405,.078,.066,.074),.04),re=cn(re,Sr(V*.95,j,ne,-.15,.12,.115,-.275,.365,.076),.035),re=cn(re,Sr(V,j,ne,-.09,-.03,.15,M[0],M[1],.112),.06),re=cn(re,Un(le,j,ne,.1,-.09,.1,.1,.11,.12),.06),re=cn(re,Un(le,j,ne,.12,.1,.11,.085,.045,.07),.05),I5(re,zn((le-c)**2+(j-l+a)**2+(ne+o-h)**2)-u*1.03,.025)},N=s?[[-.15,.165],[.15,.165],[-.155,-.305],[.155,-.305]]:[[-.15,.205],[.15,.205],[-.155,-.325],[.155,-.325]],D=(V,j,ne)=>{let le=qn(y(V,j,ne),F(V,j,ne));for(let[re,ve]of N){let De=Hn(j,0,.6);le=qn(le,zn((V-re)**2+(j-De)**2+(ne-ve)**2)-.045)}return le},$=(V,j,ne,le)=>{let re=0,ve=.5;for(let De of[.02,.05,.1,.18,.3])re+=ve*di(0,De-D(V+le[0]*De,j+le[1]*De,ne+le[2]*De))/De,ve*=.72;return Hn(1-re*.62,.16,1)},S=pi([0,r.head[0]-r.neck[0],r.head[1]-r.neck[1]]),E=zn((r.head[0]-r.neck[0])**2+(r.head[1]-r.neck[1])**2),R=(V,j)=>{let ne=((V-r.neck[0])*S[1]+(j-r.neck[1])*S[2])/E;return ne<.45?Nt(s?-.6:-.45,.35,ne):1+Nt(.55,1,ne)},C=(V,j)=>{let ne=p.length/3,le=(re,ve,De,Ze)=>re===void 0?ve:typeof re=="function"?re(Ze[0],Ze[1],Ze[2],V.U[De],De):re;for(let re=0;re<V.P.length/3;re++){let ve=[V.P[re*3],V.P[re*3+1],V.P[re*3+2]],De=[V.N[re*3],V.N[re*3+1],V.N[re*3+2]];p.push(...ve),m.push(...De),U.push(...le(j.col,b.wool,re,ve)),x.push(j.part||0,...le(j.pivot,[0,0],re,ve),le(j.len,0,re,ve)),d.push(le(j.neck,0,re,ve),le(j.jaw,0,re,ve),(j.raw?1:$(...ve,De))*le(j.ao,1,re,ve),j.mat||0)}for(let re of V.I)f.push(re+ne)},w=(V,j)=>{C(V,j),C(R5(V),j)},[I,P]=r.scarf,z=[0,S[2],-S[1]],X=V=>{let j=[ut(V),mt(V)*z[1],mt(V)*z[2]];return{d:j,r:$c(y,0,I,P,...j)}},B=(V,j)=>{let{d:ne,r:le}=X(V),re=.01*ut(V*3+.6)+.006*ut(V*5+2);return Ht(Ht([0,I,P],ne,le+.004+j[0]+re*.6),S,j[1]+re)},ee=En-.62,W=B(ee,[.06,-.01]),Q=s?(V,j,ne)=>T(V,j,ne)-.045:y,se=V=>j=>{let ne=V(j);for(let le=0;le<6;le++){let re=Q(...ne)-.036-.01*ut(j*5),ve=Vf(Q,...ne,.02);ne[0]-=ve[0]*re,ne[1]-=ve[1]*re,ne[2]-=ve[2]*re}return ne},ae=se(V=>Ht(W,[.02+.03*V,-.03-.33*V,.04])),Z=se(V=>Ht(B(.75,[.05,-.05]),[.02*V,.02-.04*V,-.04-.4*V])),Me=[0,.25,.5,.75,1].flatMap(V=>[ae(V),Z(V)]),Ae=s?ga([.78,-.38],[.77,-.08],[.82,.2],[.94,.37],[1.06,.45]):ga([.79,-.34],[.73,-.1],[.78,.14],[.93,.33],[1.16,.48]),xe=Er(y,Ae,[...t.body[0].map(V=>[0,V*cs]),...wn(t.body[1]).map(V=>[V,V===1?50*cs:0])],0,Gt,t.body[2]),Te=(V,j)=>{let ne=(V-r.scarf[0])*S[1]+(j-r.scarf[1])*S[2];return Nt(.03,.15,Zt(ne))},Re=(V,j,ne)=>{let le=9;for(let re of Me)le=qn(le,(V-re[0])**2+(j-re[1])**2+(ne-re[2])**2);return Nt(.05,.13,zn(le))},st={mat:1,len:(V,j,ne)=>(s?.042:It(.032,.058,Nt(.9,.45,j)))*It(.22,1,qn(Te(j,ne),Re(V,j,ne))),neck:(V,j,ne)=>R(j,ne)};C(xe,st);for(let V=1;V<=t.fur;V++)C(xe,{...st,jaw:V/t.fur});let Qe=ga([a,o-.1],[a-.02,o+.03],[a-.115,o+.12+.09*g],[a-.236,o+.12+.262*g]),[gt,ot,rt,He,ke,at,nt]=t.head,q=ot.at(-1),Ee=[...gt.map(V=>[0,V*cs]),...ot.map(V=>[V,0])],Fe=[...rt.map(V=>[V,0]),...He.map(V=>[1,V*cs])],Le=[...Ee,...Fe],ye=V=>.5*Nt(.25,q,V),Ke=.014,Ne=(V,j)=>V>q+(n>1?-.001:.001)||j>0,ze=V=>Zt(mt(V)),O=(V,j,ne,le)=>Ne(j,ne)&&ze(le)<.001?V-Ke:V,A=V=>n>1?zn(Hn((V-q)/.27)):1,te=(V,j,ne,[le,re,ve])=>Ne(le,ve)?.5*(1-A(le))*(1-Nt(0,.6,ze(re)))-.1*(1-Nt(0,.5,ze(re)))*Nt(q,.95,le):ye(le)*(1-Nt(0,.6,ze(re))),_e=(V,j,ne,[le,re,ve])=>Ne(le,ve)?It(.5+.5*A(le),1,Nt(0,.6,ze(re))):It(ye(le),Nt(.1,.5,le),Nt(0,.6,ze(re))),de={part:1,neck:(V,j,ne)=>R(j,ne),col:(V,j,ne,[le,re,ve])=>Ne(le,ve)&&ze(re)<.001?b.lip:b.skin,ao:(V,j,ne,[le,re,ve])=>Ne(le,ve)&&ze(re)<.001?.55:1};if(C(Er(F,Qe,Le,-En/2,En/2,ke,{rho:O}),{...de,jaw:te}),C(Er(F,Qe,Le,En/2,En*1.5,at,{rho:O}),{...de,jaw:_e}),nt){let V=e?[[.3,0]]:n>1?[.28,.32,.37,.42,.47,.52,.56].map(Ge=>[Ge,0]):[[.28,0],[.42,0]],j=[...V,[q,0],...Fe],ne=(Ge,et,xt,Mt,qt)=>{let un=qt(En/2)-(Ne(et,xt)?Ke:0),Ui=et<q-.001&&xt===0?.66*Nt(.26,q,et)+(e?.1:0):1;return et<.29&&!e?1e-7:It(un,Ge*(mt(Mt)>0?It(.36,.6,Nt(.6,.85,et)):.6),Nt(0,.75,ze(Mt)))*Ui},le=q-.015,re=Ge=>Ge>=le?Qe(Ge):Qe(le).map((et,xt)=>It(et,[a-.085,o+.055][xt],(le-Ge)/(le-.28))),ve={part:1,neck:2,mat:6,raw:1,col:(Ge,et,xt,[Mt,qt,un])=>Dc(b.deep,b.red,Ne(Mt,un)?1:Nt(.2,q,Mt)),ao:(Ge,et,xt,[Mt,qt,un])=>Ne(Mt,un)?It(.95,.72,ze(qt))*It(.6,1,un>0?1:Nt(q,1,Mt)):.3+.27*Nt(.3,q,Mt)};C(Er(F,re,j,-En/2,En/2,nt,{rho:ne,flip:!0}),{...ve,jaw:te}),C(Er(F,re,j,En/2,En*1.5,nt,{rho:ne,flip:!0}),{...ve,jaw:_e});let De=ga([0,a-.17,o+.15],[0,a-.225,o+.12+.13*g],[0,a-.262,o+.12+.3*g]),Ze=Ge=>.058*Sn(di(0,1-Sn(Ge,4)),.5)*It(.8,1,Ge);if(C(kc(De,(Ge,et)=>[Ze(Ge),Ze(Ge)*(ut(et*Gt)>0?.32-.16*Sn(mt(et*Gt),2):.3)],e?wn(3):n>1?wn(20).map(Ge=>1-(1-Ge)**1.8):[0,.25,.5,.72,.88,.97,1],e?4:8*n),{part:11,pivot:(Ge,et,xt,[Mt])=>De(Mt).slice(1),neck:2,jaw:1,mat:6,raw:1,len:(Ge,et,xt,[Mt])=>Mt,col:()=>b.tongue,ao:(Ge,et,xt,[Mt])=>.35+.65*Mt}),e||C(kc(Ge=>[0,a-.045-.12*Ge,o+.165-.01*Ge],Ge=>{let et=Ge<.5?.012:.021*zn(di(0,1-((Ge-.72)/.28)**2));return[et,et]},n>1?[0,.25,.49,.52,.58,.66,.74,.82,.88,.93,.97,.99,1]:[0,.49,.74,.92,1],6*n,[0,0,1]),{part:1,neck:2,mat:6,raw:1,col:()=>b.tongue}),!e)for(let Ge of[-1,1])C(xa(Ii((et,xt)=>{let Mt=xt*Gt,qt=Dd(et*3),un=mt(Mt),Ui=ut(Mt),hs=[1,1,.74,0][qt]*Sn(Zt(un)**4+Zt(Ui)**4,-.25);return[Ge*.0215+un*.0195*hs,a-.286+[0,.04,.05,.053][qt],o+.12+.318*g+Ui*.01*hs,...pi([un,[0,.35,1.4,9][qt],Ui*1.4])]},wn(3),8*n)),{part:1,neck:2,jaw:1,mat:4,raw:1,col:()=>b.tooth,ao:(et,xt,Mt,[qt])=>.6+.4*qt})}let Se=Gf(),k=[c,l,h],H=(V,j,ne)=>Ht(k,Ht(Ht(Se.r0.map(le=>le*ut(j)*mt(ne)),Se.u0,ut(j)*ut(ne)),Se.f,mt(j)),V);w(Ii((V,j)=>H(u,V*1.95,j*Gt).concat(va(H(1,V*1.95,j*Gt),k).map(ne=>-ne)),wn(t.eye[0]),t.eye[1],{flip:!0}),{part:8,pivot:[l,h],neck:2,mat:5,raw:1,col:(V,j,ne,[le,re])=>{let ve=le*1.95,De=re*Gt;return[ut(ve)*mt(De),ut(ve)*ut(De),mt(ve)]}}),t.lid&&w(Ii((V,j)=>{let ne=Hn((V-.08)/.92),le=It(.42,2.45,ne),re=It(-1.5,1.5,j),ve=u*(V<.08?It(1,1.075,V/.08):It(1.075,1.1,ne));return Ht(k,Ht(Se.r.map(De=>De*ut(re)),Ht(Se.f.map(De=>De*mt(le)),Se.u,ut(le)),mt(re)),ve)},t.lid[0],t.lid[1],{loop:!1}),{part:9,pivot:[l,h],neck:2,mat:8,raw:1,col:(V,j,ne,[le])=>le<.1?b.lash:b.lid});let K=s?.27:.37,ie=[r.ear[0],r.ear[1],o-.05],me=V=>Ht(ie,[.97*V,s?-.1*V-.2*V*V:.02*V-.24*V*V,-.12*V-.06*V*V],K),Y=[0,.95,-.31],ce=[0,.31,.95];w(Ii((V,j)=>{let ne=j*Gt,le=(s?.058:.074)*Sn(ut(En*Sn(Hn(V*.94+.03),.62)),.8),re=mt(ne);return Ht(Ht(me(V),Y,le*re),ce,-.013*ut(ne)+.55*le*re*re)},wn(t.ear[0]),t.ear[1]),{part:10,pivot:[r.ear[1],o-.05],neck:2,col:(V,j,ne,[le,re])=>Dc(b.skin,b.ear,e===2?.25:Nt(.1,.7,ut(re*Gt))*Nt(.02,.2,le)*Nt(1,.85,le))}),e<2&&C(Ii((V,j)=>{let ne=j*Gt,le=V<.5?1:-1,re=V===0||V===1?0:Sn(Zt(mt(ne))**5+Zt(ut(ne))**5,-.2),ve=Ht(me(.56),[.004,-.074,.056]);return Ht(ve,[mt(ne)*.034*re,ut(ne)*.044*re,le*.005-ut(ne)*.012*re]).concat(0,.28*le,.96*le)},[0,.4,.6,1],e?4:10*n,{flip:!0}),{part:10,pivot:[r.ear[1],o-.05],neck:2,mat:9,raw:1,col:(V,j,ne,[le,re])=>{let ve=re*Gt,De=le===0||le===1?0:Sn(Zt(mt(ve))**5+Zt(ut(ve))**5,-.2);return[mt(ve)*De,ut(ve)*De,0]}});let Ue=s?V=>{let j=It(70,395,V)*cs,ne=It(.15,.088,V);return[It(.085,.335,Sn(V,.85)),a+.045+ne*ut(j),o-.055+ne*mt(j)]}:(()=>{let V=ga([.07,.145,.045],[.098,.3,.03],[.15,.42,-.06],[.21,.455,-.195],[.262,.395,-.315]);return j=>{let ne=V(j);return[ne[0],ne[1]+a,ne[2]+o]}})(),Ie=t.horn||6,Ce=t.horn?[...Array.from({length:Ie},(V,j)=>(n>1?[.02,.12,.32,.55,.78,.92,.985]:[.04,.96]).map(ne=>(j+ne)/Ie)).flat().slice(0,-1),1]:wn(t.hornU),Pe=V=>(s?.066:.06)*It(1,.24,Sn(V,1.15))*(t.horn?.9+.2*(V*Ie%1)*(1-V*.6):1)*(V>.995?.25:1);w(kc(Ue,V=>[Pe(V)*(s?1:.88),Pe(V)*1.12],Ce,t.hornV,s?[1,0,0]:[1,.2,0]),{part:1,neck:2,mat:3,col:(V,j,ne,[le])=>Dc(b.horn,b.tip,Nt(.55,1,le)*.75),ao:(V,j,ne,[le])=>(t.horn?It(.62,1.05,Sn(le*Ie%1,.8)):.9)*It(.75,1,Nt(0,.12,le))});let Ve=(V,j,ne,le=t.lock)=>C(kc(V,re=>{let ve=j*Sn(di(0,1-re*re),.7)*(.75+.6*re*(1-re)*2);return[ve,ve*.8]},wn(le[0]),le[1],[.2,.1,1]),{mat:2,neck:2,part:1,ao:(re,ve,De,[Ze])=>It(.7,1,Ze),...ne}),G=(V,j,ne,le)=>{let re=pi([V,j,ne]),ve=$c(F,0,a,o,...re)+le;return[re[0]*ve,a+re[1]*ve,o+re[2]*ve]},ue=e===0?[[-90,-58,-28,0,28,58,90],11]:e===1?[[-90,-40,10,90],7]:[[-90,0,90],4],be=(V,j,ne,le,re=ue,ve=4)=>{let De=Er(V,Ge=>[j[0],j[1]+(Ge-.5)*.02],re[0].map(Ge=>[.5,Ge*cs]),0,Gt,re[1]),Ze=t.fur?ve:0;for(let Ge=0;Ge<=Ze;Ge++)C(De,{part:1,neck:2,mat:1,len:ne,jaw:Ze?Ge/Ze:0,...le})};if(s)be((j,ne,le)=>{let re=Un(j,ne,le,0,a+.105,o-.045,.175,.115,.165);if(e<2)for(let ve=0;ve<10;ve++){let De=ve*2.4+1.2,Ze=ve===0?0:.128,Ge=[Ze*mt(De),a+.175-Ze*.3+ve%3*.012,o-.015+Ze*ut(De)*1.05];re=cn(re,zn((j-Ge[0])**2+(ne-Ge[1])**2+(le-Ge[2])**2)-.075,.022)}return re},[a+.12,o-.045],.03,{},e?ue:[ue[0],14],3),be((j,ne,le)=>{let re=Un(j,ne,le,0,.89,-.655,.095,.1,.09);return e?re:cn(re,Un(Zt(j),ne,le,.05,.9,-.7,.06,.06,.06),.03)},[.89,-.655],e?0:.026,{part:13,pivot:[.89,-.58],neck:0},e===2?[[-90,90],5]:e?[[-90,0,90],5]:[[-90,-40,20,90],8]);else{if(e<2&&be((j,ne,le)=>{let re=Un(j,ne,le,0,a+.175,o+.035,.088,.06,.115);return re=cn(re,Un(j,ne,le,.035,a+.15,o+.125,.052,.052,.06),.03),re=cn(re,Un(j,ne,le,0,a+.155,o-.075,.085,.06,.08),.04),cn(re,Un(j,ne,le,-.04,a+.158,o+.11,.05,.05,.06),.03)},[a+.165,o+.02],.034,{},e?[[-90,0,90],6]:n>1?[wn(12,-90,90),28]:[[-90,-45,0,45,90],9],n>1?10:4),n>1)for(let j=0;j<17;j++){let ne=j<6?0:j<12?1:2,le=[6,6,5][ne],re=(j-[0,6,12][ne])/(le-1)*2-1,ve=_()-.5,De=_()-.5,Ze=[.05,-.3,-.75][ne],Ge=[[66,48,22][ne]-9*Zt(re)+13*ve][0]*cs;Ve(et=>{let xt=It(Ze,Ge,et),Mt=.2*re+(.17*re+.16*De)*et*et;return G(Mt,mt(xt),ut(xt),.046+.03*ut(En*Sn(et,.7))+.03*et*et+.012*ne)},.04-.005*ne,{raw:1,ao:(et,xt,Mt,[qt])=>It(.62,1.05,Nt(0,.7,qt))},[14,10])}else for(let j=0;j<t.bangs;j++){let ne=t.bangs>1?j/(t.bangs-1)*2-1:0,le=_()-.5,re=(70-12*Zt(ne)+14*le)*cs;Ve(ve=>{let De=It(.3,re,ve);return G(.16*ne+(.16*ne+.24*le)*ve,mt(De),ut(De),.02+.026*ut(En*Sn(ve,.8))+.07*di(0,ve-.7))},e?.05:.036,{ao:(ve,De,Ze,[Ge])=>It(.75,1.05,Ge)},e||n>1?t.lock:[5,4])}let V=[0,a-.325,o+.12+.215*g];for(let j=0;j<t.beard;j++){let ne=t.beard>1?j-(t.beard-1)/2:0,le=.215-.04*Zt(ne)+_()*.02;Ve(re=>[V[0]+ne*.021+ne*.01*re,V[1]+.02-le*re,V[2]-.01*Zt(ne)+.04*ut(re*3.4)*re-.03*re],t.beard>1?.029:.046,{jaw:1},e||n>1?t.lock:[5,4])}be((j,ne,le)=>Sr(j*.85,ne,le,.9,-.525,.058,1.045,-.615,.044),[.95,-.56],e?.012:.032,{part:13,pivot:[.9,-.5],neck:0},e===2?[[-90,90],3]:e?[[-90,0,90],4]:[[-90,-40,20,90],7])}let pe=[[.68,.045],[.52,.106],[.4,.102],[.3,.081],[.235,.078],[.16,.062],[.095,.074],[.074,.07],[.07,.073],[0,.088]],Oe=V=>{for(let j=1;j<pe.length;j++)if(V>=pe[j][0]-1e-9){let[ne,le]=pe[j-1],[re,ve]=pe[j];return It(ve,le,Hn((V-re)/(ne-re)))}return pe.at(-1)[1]},je=[[.68,.52,.4,.3,.22,.15,.085,.066,0],[.64,.42,.24,.078,0],[.6,0]][e];N.forEach(([V,j],ne)=>{let le=ne>1,re=s?.88:1,ve=et=>le?-.055*Nt(.52,.27,et)+.045*Nt(.24,.05,et):.02*Nt(.45,.25,et)-.04*Nt(.5,.66,et),De=et=>je[qn(je.length-1,et)],Ze=je.length;C(Ii((et,xt)=>{let Mt=et*Ze,qt=Wf(Mt+1e-6),un=qt>=Ze?0:It(De(qt),De(qt+1),Hn(Mt-qt)),Ui=xt*Gt,hs=qt>=Ze?0:Oe(un)*re*(e===2?1.1:1);return[V+mt(Ui)*hs,un,j+ve(un)+ut(Ui)*hs*(un<.075?1.12:1)]},Array.from({length:Ze+(e===2?0:1)},(et,xt)=>xt/Ze),t.legV),{part:2+ne,pivot:[.56,j],mat:0,col:(et,xt)=>xt<.071?b.hoof:Dc(b.leg,s?b.leg:b.wool,Nt(.2,.45,xt))})});let qe=(V,j)=>[V,j,0];C(xa(Ii((V,j)=>{let ne=j*Gt,le=ut(ne),re=.022*Math.exp(-Sn((le+.1*ut(V*Gt+1))/.24,2));return B(V*Gt,[.03+.042*mt(ne)-(mt(ne)>0?re:0),.084*le*(1+.12*ut(V*Gt*2+1))])},wn(t.scarf[0]),t.scarf[1])),{part:6,mat:7,neck:1,col:(V,j,ne,[le,re])=>qe(le*1.5,ut(re*Gt)*.082+(mt(re*Gt)<0?.3:0))}),e<2&&C(xa(Ii((V,j)=>{let ne=V*En,le=j*Gt,re=ut(ne),ve=1-.22*Sn(Zt(mt(ne)),2)*re;return Ht(W,[mt(le)*re*.074*ve,mt(ne)*.06+.012*ut(le)*re,ut(le)*re*.06*ve])},wn(e?3:6*n),e?5:10*n)),{part:6,mat:7,neck:1,col:(V,j,ne,[le,re])=>qe(le*.2,re*.2)});let Ut=(V,j,ne,le)=>{C(xa(Ii((re,ve)=>{let De=V(re),Ze=pi(va(V(qn(1,re+.02)),V(di(0,re-.02)))),Ge=Vf(Q,...De,.03),et=pi(wr(Ze,Ge)),xt=ve*Gt,Mt=j*It(.55,1,Nt(0,.3,re)),qt=re>.99&&e<2&&Dd(ve*le[1])%2?.045:0;return Ht(Ht(Ht(De,et,mt(xt)*Mt),Ge,ut(xt)*.013),Ze,qt)},wn(le[0]),le[1])),{part:12,pivot:[ne,0],mat:7,len:(re,ve,De,[Ze])=>Ze,neck:(re,ve,De,[Ze])=>R(...V(Ze).slice(1)),col:(re,ve,De,[Ze,Ge])=>qe(Ze*.42+2,mt(Ge*Gt)*j)})};e<2&&Ut(ae,.062,0,t.tail),Ut(e===2?V=>Z(V*.6):Z,e===2?.046:.064,1,t.tail);let yt=new Xt,zt=(V,j)=>new Pt(V,j);return yt.setAttribute("position",zt(p,3)),yt.setAttribute("normal",zt(m,3)),yt.setAttribute("color",zt(U,3)),yt.setAttribute("aPart",zt(x,4)),yt.setAttribute("aSkin",zt(d,4)),yt.setIndex(f),yt}function Yd(i=48,e=6){let t=Ot("wool"),n=new Float32Array(e**3*3).map(()=>t()),s=new Float32Array(i**3),r=new Uint8Array(i**3*4),a=(c,l,h)=>(h+i)%i*i*i+(l+i)%i*i+(c+i)%i;for(let c=0;c<i;c++)for(let l=0;l<i;l++)for(let h=0;h<i;h++){let u=[h/i*e,l/i*e,c/i*e],p=u.map(Wf),m=9;for(let x=-1;x<2;x++)for(let d=-1;d<2;d++)for(let f=-1;f<2;f++){let _=p[0]+x,b=p[1]+d,v=p[2]+f,T=((v+e)%e*e*e+(b+e)%e*e+(_+e)%e)*3;m=qn(m,(_+n[T]-u[0])**2+(b+n[T+1]-u[1])**2+(v+n[T+2]-u[2])**2)}let U=zn(m);s[a(h,l,c)]=Hn(1-U*U*.95+.1*mt(U*11))}for(let c=0;c<i;c++)for(let l=0;l<i;l++)for(let h=0;h<i;h++){let u=a(h,l,c)*4,p=[s[a(h+1,l,c)]-s[a(h-1,l,c)],s[a(h,l+1,c)]-s[a(h,l-1,c)],s[a(h,l,c+1)]-s[a(h,l,c-1)]];for(let m=0;m<3;m++)r[u+m]=Hn(p[m]*1.6+.5)*255;r[u+3]=s[a(h,l,c)]*255}let o=new hr(r,i,i,i);return o.format=Cn,o.wrapS=o.wrapT=o.wrapR=Qi,o.magFilter=rn,o.minFilter=li,o.generateMipmaps=!0,o.unpackAlignment=1,o.needsUpdate=!0,o}var Vd=`
#define REAR 1.08
attribute vec4 aPart, aSkin, iA, iB, iC, iD, iE, iF, iH; uniform vec3 uSun; uniform float uTime, uNear; uniform vec4 uJoint, uEyeAt; uniform vec3 uLidAxis; uniform vec2 uJaw, uScarf, uFace; uniform float uBelly;
varying vec3 vN, vC, vW, vO; flat varying vec3 vAcc; varying vec4 vM, vPool; flat varying float vMat; flat varying vec4 vA, vS, vT;
void tilt(inout vec3 p, inout vec3 n, vec2 c, float a){ float k=cos(a), s=sin(a); vec2 q=p.zy-c.yx; p.zy=vec2(k*q.x+s*q.y,k*q.y-s*q.x)+c.yx; n.zy=vec2(k*n.z+s*n.y,k*n.y-s*n.z); } // 绕 x 轴，正数低头
void turn(inout vec3 p, inout vec3 n, float z, float a){ float k=cos(a), s=sin(a); vec2 q=vec2(p.x,p.z-z); p.xz=vec2(k*q.x+s*q.y,k*q.y-s*q.x)+vec2(0.,z); n.xz=vec2(k*n.x+s*n.z,k*n.z-s*n.x); } // 绕竖轴，正数朝 +x
void lean(inout vec3 p, inout vec3 n, vec2 c, float a){ float k=cos(a), s=sin(a); vec2 q=p.xy-c; p.xy=vec2(k*q.x+s*q.y,k*q.y-s*q.x)+c; n.xy=vec2(k*n.x+s*n.y,k*n.y-s*n.x); } // 绕前后轴，正数往 +x 倒
vec3 spin(vec3 v, vec3 a, float t){ float c=cos(t); return v*c+cross(a,v)*sin(t)+a*dot(a,v)*(1.-c); }
void main(){
  vec3 p=position, n=normal; int k=int(aPart.x+.5), m=int(aSkin.w+.5); float sp=iB.x, ph=iA.w, f=abs(iD.x), jaw=iD.w, side=iF.y, seed=iF.z, wide=max(iF.w,jaw), up=iH.x, clasp=smoothstep(.05,.70,up), live=1.-f, T=uTime+seed*61., s1=p.x<0.?-1.:1.;
  float wn=min(aSkin.x,1.), wh=max(aSkin.x-1.,0.), wj=m==1?0.:aSkin.y, lay=m==1?aSkin.y:0., g=pow(sp,.6)*live, still=(1.-sp)*live, graze=iB.z*still*(1.-clasp);
  float lidA=0.; float fall=iD.x>0.?(f<.6?f*f/.36:1.-.055*sin((f-.6)*7.854)):f*f*(3.-2.*f), stiff=smoothstep(0.,.3,f); vO=p;
  #ifdef FUR
    float dist0=distance(vec3(iA.x,.8,iA.y),cameraPosition), fur=1.-smoothstep(uNear*.72,uNear,dist0); if(m==1) p+=(n*lay+vec3(sin(T*1.4+p.z*5.)*.10,-.42,-.22)*lay*lay)*aPart.w*fur;
  #else
    if(m==1) p+=n*aPart.w*PLUMP; // 没有毛层的两档，把毛的厚度直接加在身上
  #endif
  // 自己的灯笼照在自己脸上和胸口
  vec3 lv=vec3(0.,uScarf.x-.02,uScarf.y+.05)-vO; float ld=length(lv); float lamp=(.16+.84*max(dot(normal,lv/ld),0.))/(1.+ld*ld*24.);
  if(k>1&&k<6){ float q=float(k-2), front=q<1.5?1.:0., off=q<.5?0.:q<1.5?.55:q<2.5?3.1:3.65, kn=max(0.,cos(ph+off))*1.25*g; // 腿：摆动时收小腿；晕倒时四脚绷直
    tilt(p,n,vec2(.28,aPart.z),kn*smoothstep(.36,.20,vO.y)-front*clasp*(.95+iH.y*.25)*smoothstep(.40,.17,vO.y)); tilt(p,n,aPart.yz,-sin(ph+off)*.80*g-stiff*(front*.30-(1.-front)*.26)-wide*still*(1.-clasp)*(front-.5)*.22-front*clasp*(.42+iH.y*.38)); p.x+=s1*((.56-vO.y)*stiff*.12-front*clasp*.086*smoothstep(.52,.10,vO.y)); }
  else if(wn>0.||k==13){
    float chew=still*(1.-jaw)*smoothstep(.1,.5,sin(T*.23+seed*9.)), J=jaw*1.02+f*.46+chew*(.05+.05*sin(T*7.)); // 一阵一阵地嚼
    if(k==11){ float u=aPart.w, a=side*f*1.5*smoothstep(.05,.6,u), c=cos(a), s=sin(a); mat2 R=mat2(c,s,-s,c); p.xy=R*vec2(p.x*(1.+.45*f*u),p.y-aPart.y)+vec2(side*f*(.02*u+.16*u*u*u),aPart.y+u*(f*.05+jaw*(.05+.018*sin(uTime*41.)))); n.xy=R*n.xy; p.z+=u*(f*.36+jaw*.06); } // 倒地时舌头拧过来，宽的一面朝上
    if(wj>0.){ tilt(p,n,uJaw,J*wj); p.x+=wj*chew*.017*cos(T*7.); p.y-=wj*jaw*.035; }
    if(k==8||k==9){ float P=3.1+seed*2.7, t=mod(T,P), blink=smoothstep(0.,.06,t)*(1.-smoothstep(.10,.24,t)); lidA=mix(-.12+.40*fract(seed*7.3)+graze*.25,.95,blink); lidA=mix(mix(lidA,-1.2,max(wide,stiff)),mix(.62,.80,smoothstep(.5,1.,iH.w)),iH.w); }
    if(k==8){ vec3 c=vec3(s1*uEyeAt.x,aPart.yz); p=c+(p-c)*(1.+.14*wide*smoothstep(-.2,.5,color.z)); }
    if(k==9){ vec3 c=vec3(s1*uEyeAt.x,aPart.yz), ax=vec3(s1*uLidAxis.x,uLidAxis.yz); p=c+spin(p-c,ax,s1*lidA)*(1.+.14*wide); n=spin(n,ax,s1*lidA); }
    if(k==10){ float e=live*(sin(T*21.)*.35*smoothstep(.94,1.,sin(T*.83+s1*1.7+seed*8.))+.38*sp*sin(ph+s1*.4)-graze*.25+.06*sin(T*.7))+wide*.42-f*.15; vec3 a=vec3(s1*p.x,p.yz), b=vec3(s1*n.x,n.yz); lean(a,b,vec2(.17,aPart.y),-e*smoothstep(.15,.30,a.x)); turn(a,b,aPart.z,.45*sp*live*smoothstep(.15,.40,a.x)); p=vec3(s1*a.x,a.yz); n=vec3(s1*b.x,b.yz); }
    if(k==12){ float u=aPart.w, bk=aPart.y, w=sp*live; p.y+=u*u*w*(.10+bk*.16+.05*sin(ph*1.3+u*4.))+bk*graze*.030; p.z-=u*u*w*(.16+bk*.10); p.x+=u*u*w*.08*sin(ph*.9+u*5.)+u*u*still*.010*sin(T*1.7); }
    if(k==13) turn(p,n,aPart.z,sin(T*10.)*.5*live*smoothstep(.2,.7,sin(T*.41+seed*5.)));
    if(k==12&&aPart.y<.5) wn=mix(wn,1.,clasp*.86); // 立起来时胸前那截围巾要重新垂下来，不跟着胸口往前翘
    float nod=sin(T*.8)*.025*still*(1.-clasp)+iH.z; // 头相对脖子，再是脖子相对身体：两节都动，低头才不像折断
    tilt(p,n,uJoint.zw,(nod-graze*.62-jaw*.30-sp*live*.16-f*.30)*wh); turn(p,n,uJoint.w,iF.x*live*.62*wh); lean(p,n,vec2(0.,uJoint.z),still*(1.-jaw)*.20*sin(T*.31+seed*17.)*smoothstep(.55,.95,sin(T*.17+seed*31.))*wh);
    p.yz+=vec2(.885,.465)*mix(.25*wn,1.,wh)*(jaw*.16+wide*.02); tilt(p,n,uJoint.xy,(graze*1.88-jaw*.26+sp*live*(.20+.14*sin(ph+.4))+f*.12+up*REAR*.92+iH.z*.45)*wn); turn(p,n,uJoint.y,(iF.x*live*.42+side*fall*f*.42)*wn);
  }
  if(k<2||k>5) p.y+=sin(T*1.9)*.006*still*smoothstep(.45,1.1,vO.y); // 呼吸，脚不动
  if(up!=0.&&k!=4&&k!=5) tilt(p,n,vec2(.50,-.325),-up*REAR); // 作揖：绕着后胯把上身立起来，后腿不动
  p.y+=abs(sin(ph))*.17*sp*live; tilt(p,n,vec2(.6,0.),-sin(ph+.8)*.11*sp*live);
  float roll=side*fall*1.80; lean(p,n,vec2(0.),roll); p.y+=max(.17*abs(sin(roll)),(uFace.y>.5?.42:.37)-uBelly*cos(roll)); p.x-=side*fall*.40; // 侧翻着地，脚往外滑
  if(k==11) p.y=max(p.y,.016+.010*aPart.w); // 舌头摊在地上，不钻进地里
  p*=iB.y; p.y+=iB.w; float c=cos(iA.z), s=sin(iA.z); vec3 w=vec3(p.x*c+p.z*s+iA.x,p.y,-p.x*s+p.z*c+iA.y); vN=vec3(n.x*c+n.z*s,n.y,-n.x*s+n.z*c); vW=w;
  vC=color; vAcc=iC.rgb; vM=vec4(m==1||m==2?1.:0.,lamp*iC.w*mix(1.,.3,f),aSkin.z,lay); vA=vec4(iD.y,iD.z,iC.w*mix(1.,.3,f),seed); vS=vec4(iD.x,jaw,iF.x*live,wide); vT=vec4(pow(iE.rgb,vec3(2.2)),iE.a); vMat=aSkin.w;
  vec4 gp=projectionMatrix*viewMatrix*vec4(w.x,0.,w.z,1.); vPool=vec4(gp.xy*.5+.5*gp.w,gp.w,lidA); // 脚下那块地在画面上的位置：灯笼光从那儿照上来
  #ifdef SHADOW
    w.xz-=uSun.xz/uSun.y*w.y; w.y=.012;
  #endif
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`,N5=`
uniform vec3 uSun, uSunCol, uSkyCol, uGndCol, uFogCol, uFlash, uSkull; uniform vec4 uEyeAt; uniform vec2 uFace; uniform float uNight, uFog, uTime, uNear; uniform sampler2D uGlowTex; uniform highp sampler3D uWool;
varying vec3 vN, vC, vW, vO; flat varying vec3 vAcc; varying vec4 vM, vPool; flat varying float vMat; flat varying vec4 vA, vS, vT;
${$f}
vec3 bump(vec3 n, vec3 g, float k){ vec3 dx=dFdx(vW), dy=dFdy(vW), a=cross(dy,n), b=cross(n,dx); float d=dot(dx,a); return normalize(n-k*sign(d)*(dot(g,dFdx(vO))*a+dot(g,dFdy(vO))*b)/max(abs(d),1e-9)); }
// 眼睛全在这里画：横瞳孔、虹膜、晕倒时的叉。e 是眼球上的方向（x 朝外 y 朝上 z 朝前）
vec3 eye(vec3 e, float s){
  e=normalize(e); float f=abs(vS.x), T=uTime*.45+vA.w*50., i=floor(T), h=fract(sin(i*12.9898+vA.w*78.2)*43758.5); vec2 look=vec2(vS.z*s*.34,0.)+(h<.45?vec2(0.):vec2(sin(h*40.)*.16*s,sin(h*70.)*.10))*(1.-vS.w)-vec2(.10,.02); // 平时偶尔瞟一眼
  vec2 q=e.xy-look; float r=e.z<0.?9.:length(q), w=fwidth(e.x)+fwidth(e.y)+.004, ir=mix(.70,.60,vS.w), up=asin(clamp(e.y,-1.,1.)), lid=.42-vPool.w;
  vec3 white=vec3(.95,.90,.80)*mix(.70,1.,smoothstep(-.2,.6,e.z)), iris=mix(vec3(1.,.62,.10),vec3(.66,.24,.02),smoothstep(.25,ir,r))*(.92+.10*sin(atan(q.y,q.x)*18.)); vec3 c=mix(iris,white,smoothstep(ir-w,ir+w,r)); c*=1.-.78*smoothstep(ir-.12,ir-.02,r)*(1.-smoothstep(ir,ir+.05,r));
  vec2 d=abs(q)-vec2(.31,.07)*mix(1.,.45,vS.w); float b=length(max(d,0.))+min(max(d.x,d.y),0.)-.10*mix(1.,.55,vS.w); c=mix(vec3(.012,.008,.010),c,smoothstep(-w,w,b)); c*=mix(.42,1.,smoothstep(.02,.42,lid-up)); // 眼皮在眼球上投一道影子
  vec2 z=e.xy-vec2(.24,.02); float x=min(abs(z.x-z.y),abs(z.x+z.y)), X=(1.-smoothstep(.155-w,.155+w,x))*(1.-smoothstep(.62-w,.62+w,max(abs(z.x),abs(z.y))))*step(-.15,e.z); return mix(c,mix(white*1.05,vec3(.02,.012,.012),X),step(.3,f)); // 叉往外侧挪一点：倒下后镜头看到的是眼睛的外侧
}
void main(){
  vec3 V=cameraPosition-vW; float dist=length(V), far=smoothstep(12.,45.,dist), up; vec3 v=V/dist, n=normalize(vN), n0=n, base=vC, glow=vec3(0.); int m=int(vMat+.5); float wool=vM.x, ao=vM.z, soft=.30, gloss=0., shine=40., cov=1., deep=1.; vec3 lo=vO-uSkull, coat=mix(vec3(.85,.71,.55),vec3(1.),smoothstep(.05,.5,vA.x));
  if(wool>.5){
    base*=coat*mix(.90,1.12,far); base=mix(base,vT.rgb,vT.a); soft=.85;
    #ifdef CURLS
      vec3 fa=uFace.y>.5?vec3(1.55):vec3(2.0,1.05,1.5), fb=uFace.y>.5?vec3(3.5):vec3(4.8,2.5,4.2); vec4 a=texture(uWool,vO*fa), b=texture(uWool,vO*fb+.37); float px=length(fwidth(vO)), near=1.-smoothstep(.018,.050,px), curl=1.-smoothstep(.014,.040,px), pile=0., body=smoothstep(4.5,9.,dist); // 大团毛和小卷各一层，按一个像素盖住多大一块身体来淡出
      #ifdef FUR
        pile=1.-smoothstep(uNear*.72,uNear,dist);
      #endif
      if(m==1){ n=bump(n,(a.rgb*2.-1.)*fa+(b.rgb*2.-1.)*fb*.45*curl*(1.-pile*(1.-body)),BUMP*near); deep=mix(.96,mix(.62+.20*uNight,1.18-.08*uNight,b.a),curl);
        #ifdef FUR
          vec4 t=texture(uWool,vO*(uFace.y>.5?vec3(7.):vec3(10.,6.5,10.))+vec3(0.,vM.w*.10,0.)); float tip=t.a*.72+a.a*.42; if(vM.w>.01){ cov=clamp((tip-vM.w*.86-.10)/max(fwidth(tip),.02)+.5,0.,1.); if(cov<.3) discard; } deep=mix(deep,mix(.50,1.10,vM.w)*mix(.82,1.08,t.a)*mix(1.,deep*1.04,body),pile); // 毛层收短的同时换成和中景模型一样的小卷，看不出跳变
        #endif
      } else { vec4 t=texture(uWool,vO*vec3(16.,3.,16.)); deep=mix(.72,1.12,t.a); }
      ao*=mix(1.,mix(uFace.y>.5?CREVICE+.10:CREVICE,1.06,a.a),near);
    #endif
  } else if(m==5){ base=eye(vC,vO.x<0.?-1.:1.); gloss=1.; shine=260.; soft=.5; ao=.92; }
  else if(m==7){ // 织物：一针一针的辫子纹
    base=vAcc; soft=.55;
    #ifdef CURLS
      vec2 k=vec2(vC.x*62.,vC.y*46.); float st=abs(fract(k.x+abs(fract(k.y)-.5)*1.1)-.5)*2., fade=1.-smoothstep(.25,.7,fwidth(k.x)+fwidth(k.y)); deep=mix(.92,mix(.50,1.16,smoothstep(.05,.75,st))*mix(.72,1.,smoothstep(0.,.25,abs(fract(k.y)))),fade); if(vC.x>1.9){ float u=(vC.x-2.)/.42; base=mix(base,vec3(1.,.80,.42),smoothstep(.70,.71,u)*(1.-smoothstep(.78,.79,u))+smoothstep(.84,.85,u)*(1.-smoothstep(.90,.91,u))); }
    #endif
  }
  else if(m==8) soft=.5;
  else if(m==9){ vec2 k=vC.xy; float w=fwidth(k.x)+.02, hole=1.-smoothstep(.17-w,.17+w,length(k-vec2(0.,.62))), bar=(1.-smoothstep(.55,.55+w,abs(k.x)))*max(1.-smoothstep(.13,.13+w,abs(k.y+.02)),1.-smoothstep(.09,.09+w,abs(k.y+.48))); base=mix(vec3(1.,.70,.035),vec3(.035,.022,.010),max(hole,bar)); gloss=.35; glow=base*.22; }
  else if(m==6){ gloss=.6*step(.6,vC.r); shine=60.; soft=.6; ao*=ao*mix(.55,1.,step(.6,vC.r))*mix(.22,1.,smoothstep(.05,.55,max(vS.y,abs(vS.x)))); } // 只张一条缝时里面照不到光，不然嚼草像抹了口红
  else if(m==4){ gloss=.5; shine=50.; }
  else if(m==3){ gloss=.35+.9*vA.y; shine=28.; base=mix(base,vec3(1.,.60,.10)*(.55+.45*dot(vC,vec3(.5))),vA.y*.85); } // 中奖的那只，角变成金的
  #ifdef CURLS
  else { vec3 a=vec3(abs(lo.x),lo.y,lo.z>.12?.12+(lo.z-.12)/uFace.x:lo.z); soft=.50; vec4 t=texture(uWool,vO*vec3(31.,19.,31.)); deep=mix(.90,1.05,t.a); // 鼻头、鼻孔、人中、眼圈、腮红都画在像素里，放多大都不糊
    float nape=uFace.y>.5?0.:smoothstep(.02,-.09,lo.z)*step(.95,vO.y)*smoothstep(.215,.18,a.x); if(nape>0.){ vec4 b=texture(uWool,vO*3.4); n=normalize(mix(n,bump(n,(b.rgb*2.-1.)*3.4,.06),nape)); ao*=mix(1.,mix(.72,1.06,b.a),nape); } // 山羊后脑勺长着短卷毛，不然从背后看像个鸡蛋
    float front=smoothstep(.38,.42,a.z), hgt=(a.y+.185)/.062, pad=front*smoothstep(1.,-.0,(a.x-mix(.010,.050,clamp(hgt,0.,1.)))/.014)*smoothstep(-.12,.08,hgt)*(1.-smoothstep(.95,1.15,hgt)); base=mix(base,uFace.y>.5?vec3(.085,.045,.042):vec3(.72,.30,.25),pad*.80); gloss=pad*.30;
    vec2 q=mat2(.80,.60,-.60,.80)*(vec2(a.x-.036,a.y+.142)); float hole=front*(1.-smoothstep(.75,1.15,length(q/vec2(.0085,.0195)))), slit=front*(1.-smoothstep(.0018,.0045,a.x))*smoothstep(-.172,-.186,a.y)*smoothstep(-.243,-.232,a.y); base*=1.-.93*max(hole,slit*.55);
    float cut=1.-smoothstep(.0015,.0065,abs(a.y+.0073+.408*a.z+.499*a.z*a.z)); base*=1.-.72*cut*smoothstep(.115,.20,a.z)*smoothstep(.01,.05,a.x);
    if(vO.y<.071) base*=mix(1.,.25,1.-smoothstep(.003,.009,abs(abs(vO.x)-.152))); // 蹄子中间那道缝
    float ring=length(vec3(abs(vO.x),vO.yz)-uEyeAt.xyz)-uEyeAt.w*(1.+.14*vS.w); base*=mix(vec3(1.),uFace.y>.5?vec3(.35):vec3(.42,.27,.22),(1.-smoothstep(.004,.026,ring))*.85); if(uFace.y<.5){ base=mix(base,vec3(1.,.50,.38),.40*(1.-smoothstep(.02,.095,length(a-vec3(.165,-.095,.185))))); base*=mix(vec3(1.),coat,.65); } }
  #endif
  if(wool<.5&&m!=5) base=mix(base,vT.rgb,vT.a*far*.8); // 远看时连头带围巾一起染，拼出来的标志颜色才实；近看只染毛
  // 光：太阳在羊背后，脸在阴面，所以另补一点从镜头上方来的柔光，脸才有起伏
  float d=dot(n,uSun), wrap=mix(max(d,0.),smoothstep(-.45,1.,d),soft), rim=m==6?0.:pow(1.-max(dot(n0,v),0.),3.); vec3 R=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]), Uc=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
  vec3 amb=mix(uGndCol,uSkyCol,n.y*.5+.5); float key=max(dot(n,normalize(v*.55+Uc*.75-R*.45)),0.); float shadeUp=mix(.55,1.,smoothstep(.2,1.,vO.y));
  vec3 c=base*deep*(uSunCol*wrap*(m==6?ao*.45:mix(.45,1.,ao))+(amb*(1.-.35*(1.-far))+uSkyCol*key*.75*(1.-far))*ao*shadeUp);
  float back=pow(max(dot(-v,uSun),0.),4.); c+=wool*base*uSunCol*rim*(.10+.55*back)*(.4+.6*max(d+.5,0.)); // 逆光时毛边透亮
  c+=(1.-wool)*rim*.10*uSkyCol*ao*smoothstep(-.8,.4,n0.y);
  if(gloss>0.){ vec3 h=normalize(uSun+v); if(m!=5) c+=gloss*uSunCol*pow(max(dot(n,h),0.),shine)*.8; if(m==5){ float a=dot(n,normalize(v-R*.36+Uc*mix(.04,.50,smoothstep(.15,.95,.42-vPool.w)))), b=dot(n,normalize(v+R*.40-Uc*.32)); c+=(smoothstep(.982,.987,a)*1.5+smoothstep(.993,.996,b)*.5)*(1.-.85*uNight)*step(abs(vS.x),.3); } else c+=gloss*uSkyCol*pow(max(dot(n,normalize(v+Uc*.8)),0.),shine*.5)*.35; }
  if(uNight>.001){ vec3 pool=1.-exp(-texture2D(uGlowTex,clamp(vPool.xy/vPool.z,.002,.998)).rgb*.6); float low=1.-smoothstep(.2,1.35,vW.y); c+=uNight*(base*deep*pool*(.30+.85*low)*ao+base*deep*vM.y*(m==6?ao:1.)*mix(vec3(1.,.36,.07),vAcc,.45)*mix(8.5,5.,far)+rim*(n.y*.5+.6)*vec3(.035,.062,.15));
    if(m==7) c+=uNight*vA.z*(vAcc*vec3(1.9,1.35,1.2)+vec3(1.1,.62,.20)*pow(max(dot(n0,v),0.),2.))*deep*deep; }
  c+=glow*(uSkyCol*2.2+.12); c+=base*deep*uFlash*(.35+.65*max(n.y,0.))*mix(.7,1.,far); c+=vA.y*rim*(m==9?0.:m==7?.12:.42)*vec3(1.9,1.25,.35); c*=spot(vW.xz);
  c=mix(1.45*(1.-exp(-c*.82)),c,far); // 近看压住高光，白毛和脸留得住层次；远看保持亮，字才醒目
  c=mix(c,uFogCol*mix(1.,.30,uSpot.w),1.-exp(-pow(dist*uFog,2.6))); gl_FragColor=vec4(grade(c),cov);
}`,Wd=18,L5=48,Bd=90,Gd=7.5,Hd=9,Hf=new Map,F5=(i,e)=>{let t=i+e;return Hf.has(t)||Hf.set(t,$d(i,e)),Hf.get(t)};function qd(i,e,t,{faces:n=!0}={}){let s=new Fn,r=new Fn,a=new Vn(new oe,1e5),o=[],c={uNear:{value:Wd},uWool:{value:Yd()}},l=Gf().r,h=(w,I)=>({uJoint:{value:new St(...w.neck,...w.head)},uJaw:{value:new dt(...w.jaw)},uScarf:{value:new dt(...w.scarf)},uEyeAt:{value:new St(...w.eye)},uSkull:{value:new oe(0,...w.skull)},uLidAxis:{value:new oe(...l)},uFace:{value:new dt(w.muzzle,I)},uBelly:{value:I?.77:.74}});for(let[w,I]of["goat","sheep"].entries()){let P=t.reduce((ee,W)=>ee+(W===w?1:0),0),z={...i.uniforms,...c,...h(Bf[I],w)},X=P?[0,1,2,...n&&!w?[3]:[]].map(ee=>F5(I,ee)):[],B=new Wt({uniforms:z,vertexColors:!0,vertexShader:Vd,defines:{SHADOW:1,PLUMP:".8"},fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"});for(let ee=0;ee<4;ee++){if(!X[ee]){o.push(null);continue}let W=ee===3?Hd:P,Q=["iA","iB","iC","iD","iE","iF","iH"].map(Te=>{let Re=new jn(new Float32Array(W*4),4);return Re.name=Te,Re.setUsage(rs),Re}),se=Te=>{let Re=new ei;Re.index=Te.index;for(let we in Te.attributes)Re.setAttribute(we,Te.attributes[we]);for(let we of Q)Re.setAttribute(we.name,we);return Re.boundingSphere=a,Re.instanceCount=0,Re},ae=se(X[ee]),Z=ee%3?ae:se(X[ee?0:1]),Me=new Wt({uniforms:z,vertexColors:!0,vertexShader:Vd,fragmentShader:N5,defines:[{FUR:1,CURLS:1,BUMP:".115",CREVICE:".70"},{CURLS:1,BUMP:".105",CREVICE:".76",PLUMP:".6"},{PLUMP:"1.25"}][ee%3],alphaToCoverage:ee%3===0}),Ae=new Bt(ae,Me),xe=new Bt(Z,B);Ae.frustumCulled=xe.frustumCulled=!1,s.add(Ae),r.add(xe),o.push({g:ae,sg:Z,buf:Q,n:0,tris:X[ee].index.count/3})}}let u=w=>new Float32Array(w),p=u(e*4),m=u(e*4),U=u(e),x=u(e),d=u(e),f=u(e),_=u(e*4),b=new Uint8Array(e),v=new Vt,T=u(e).map((w,I)=>Math.sin(I*12.9898+4.1)*43758.5453%1).map(Math.abs),y={hi:u(e),jaw:u(e),look:u(e),wide:u(e)},g=new Uint16Array(e),M=u(e),F=u(e),N=1,D=0,$=new yn(1,1),S=new ei;S.index=$.index,S.setAttribute("position",$.attributes.position),S.setAttribute("uv",$.attributes.uv),S.boundingSphere=a;let E=new jn(new Float32Array(e*4),4);E.setUsage(rs),S.setAttribute("iG",E);let R=new Bt(S,new Wt({transparent:!0,depthTest:!1,side:Jt,blending:Ls,vertexShader:"attribute vec4 iG; varying vec2 q; varying float a; void main(){ q=uv*2.-1.; a=iG.w; gl_Position=projectionMatrix*viewMatrix*vec4(iG.x+q.x*2.9+sin(iG.z)*.6,.02,iG.y+q.y*2.9+cos(iG.z)*.6,1.); }",fragmentShader:"varying vec2 q; varying float a; void main(){ float d=length(q), g=exp(-d*d*4.5)*(1.-smoothstep(.8,1.,d)), k=exp(-d*d*26.); gl_FragColor=vec4((vec3(1.,.50,.15)*g*.42+vec3(1.,.72,.35)*k*.9)*a,1.); }"}));R.frustumCulled=!1;let C=w=>{let I=Math.max(0,w.t-D);D=w.t;let P=(B,ee,W,Q)=>{B[W]+=(ee-B[W])*Q},z=1-Math.exp(-I*20),X=1-Math.exp(-I*6);for(let B=0;B<w.n;B++)P(y.jaw,x[B],B,z),P(y.hi,U[B],B,X),P(y.look,d[B],B,X),P(y.wide,Math.max(f[B],w.mode[B]===3&&w.faint[B]===0?1:0),B,z),b[B]&&(y.jaw[B]=x[B],y.look[B]=d[B],y.wide[B]=f[B])};return{scene:s,shadow:r,glow:R,accent:p,tint:m,hi:U,jaw:x,look:d,wide:f,pose:_,direct:b,kinds:t,setLodBias(w){N=w},get tris(){return o.reduce((w,I)=>w+(I?I.n*I.tris:0),0)},update(w,I){C(w);for(let ae of o)ae&&(ae.n=0);v.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse);let P=v.elements,z=I.position.x,X=I.position.y,B=I.position.z,ee=(L5*N)**2,W=(Wd*N)**2,Q=0,se=0;for(let ae=0;ae<w.n;ae++){let Z=w.x[ae],Me=w.z[ae],Ae=w.y[ae]+.8,xe=P[3]*Z+P[7]*Ae+P[11]*Me+P[15],Te=Math.abs(xe)+5;if(xe<-3||Math.abs(P[0]*Z+P[4]*Ae+P[8]*Me+P[12])>Te||Math.abs(P[1]*Z+P[5]*Ae+P[9]*Me+P[13])>Te)continue;let Re=(Z-z)**2+(Ae-X)**2+(Me-B)**2;if(Re<2.6){let we=Math.cos(w.h[ae]),st=Math.sin(w.h[ae]),Qe=(z-Z)*st+(B-Me)*we,gt=(z-Z)*we-(B-Me)*st;if((Qe/1.35)**2+(gt/.78)**2+((X-Ae)/1.25)**2<1)continue}g[Q]=ae,M[Q++]=Re,Re<W&&(F[se++]=Re)}se>Bd&&(W=F.subarray(0,se).sort()[Bd]),c.uNear.value=Math.sqrt(W);for(let ae=0;ae<Q;ae++){let Z=g[ae],Me=M[ae],Ae=t[Z]*4,xe=Me<Gd*Gd&&o[Ae+3],Te=xe&&xe.n<Hd?xe:o[Ae+(Me<W?0:Me<ee?1:2)],Re=Te.n++*4,[we,st,Qe,gt,ot,rt,He]=Te.buf,ke=Z*4,at=w.x[Z],nt=w.z[Z];we.array[Re]=at,we.array[Re+1]=nt,we.array[Re+2]=w.h[Z],we.array[Re+3]=w.ph[Z],st.array[Re]=w.sp[Z],st.array[Re+1]=w.scale[Z],st.array[Re+2]=w.graze[Z],st.array[Re+3]=w.y[Z];for(let Ee=0;Ee<4;Ee++)Qe.array[Re+Ee]=p[ke+Ee],ot.array[Re+Ee]=m[ke+Ee];gt.array[Re]=w.faint[Z],gt.array[Re+1]=w.coat[Z],gt.array[Re+2]=y.hi[Z],gt.array[Re+3]=y.jaw[Z],rt.array[Re]=y.look[Z],rt.array[Re+1]=w.side[Z],rt.array[Re+2]=T[Z],rt.array[Re+3]=y.wide[Z];for(let Ee=0;Ee<4;Ee++)He.array[Re+Ee]=_[ke+Ee];let q=ae*4;E.array[q]=at,E.array[q+1]=nt,E.array[q+2]=w.h[Z],E.array[q+3]=p[ke+3]*(1-Math.abs(w.faint[Z])*.75)}for(let ae of o)if(ae){ae.g.instanceCount=ae.sg.instanceCount=ae.n;for(let Z of ae.buf)Z.clearUpdateRanges(),Z.addUpdateRange(0,ae.n*4),Z.needsUpdate=!0}S.instanceCount=Q,E.needsUpdate=!0}}}var Qd=i=>i<=0?0:i>=1?1:i*i*i*(i*(i*6-15)+10),{sin:en,cos:_a,tan:fs,PI:ls}=Math,qf=(i,e,t)=>{let n=fs(t*ls/360)/fs(e);return i/2*n/(1-n*n)},Ys=(i,e,t,n,s,r,a)=>({p:[i+en(n)*_a(s)*r,e+en(s)*r,t+_a(n)*_a(s)*r],l:[i,e,t],fov:a});function Kd(i){let e=new oe,t=new dn,n=Ot("rig"),s=n()*100,r={graze:(U,x)=>Ys(x.x||0,1.6,x.z||0,(x.yaw??.35)+U*.022,.085+.03*en(U*.13),27+3*en(U*.09),34),drift:(U,x)=>Ys(x.x||0,0,x.z||0,-.3+U*.03,.42+.05*en(U*.17),62,34),chase:(U,x)=>{let d=x.a??40,f=x.b??22,_=.62+.1*en(U*.31),b=.1;return{p:[d*_*.52+en(U*9.1)*b*.4,1.5+.5*en(U*.7)+en(U*23)*b*.35,f*1.32],l:[-d*.34,1+en(U*17)*b*.3,f*.34],fov:46}},field:(U,x)=>Ys(x.x,x.y??.4,x.z,(x.yaw??.12)+U*.018,(x.pitch??.66)-Math.min(.06,U*.01),(x.wide?Math.max(9,x.wide/(fs(17*ls/180)*Math.min(1.9,i.aspect))):Math.max(12,x.r*(x.k??2.7)))*(1-Math.min(.1,U*.02)),34),close:(U,x)=>{let d=x.flock,f=x.i,_=d.h[f]+.42-U*.03,b=(x.d??5.2)*(1-Math.min(.16,U*.04)),v=d.x[f]+en(d.h[f])*.55,T=d.z[f]+_a(d.h[f])*.55;return{p:[v+en(_)*b,1.55,T+_a(_)*b],l:[v,1.12+d.y[f]*.5,T],fov:30}},free:(U,x)=>({p:x.p,l:x.l,fov:x.fov||34}),path:(U,x)=>{let d=x.keys,f=0;for(;f<d.length-2&&U>=d[f+1].t;)f++;let _=d[f],b=d[f+1]||_,v=b===_?0:(b.ease||Qd)(Math.min(1,Math.max(0,(U-_.t)/(b.t-_.t)))),T=(F,N)=>F+(N-F)*v,y=F=>typeof F.h=="function"?F.h(i.aspect):F.h,g=Math.exp(T(Math.log(y(_)),Math.log(y(b)))),M=Math.exp(T(Math.log(fs(_.fov*ls/360)),Math.log(fs(b.fov*ls/360))));return{...Ys(..._.c.map((F,N)=>T(F,b.c[N])),T(_.yaw||0,b.yaw||0),T(_.pitch,b.pitch),g/2/M,Math.atan(M)*360/ls),roll:T(_.roll||0,b.roll||0)}},card:(U,x)=>{let{w:d,h:f}=x.card,_=x.pitch,b=24,v=Math.max(f*en(_)/2/fs(b*ls/360),d/2/fs(b*ls/360)/i.aspect)*(x.k??1);return Ys(0,0,qf(f,_,b),0,_,v,b)},read:(U,x)=>{let d=x._fit||={};d.a!==i.aspect&&Object.assign(d,a(x.bbox,i.aspect,x),{a:i.aspect});let f=1+.012*en(U*.25);return Ys(d.x,0,d.z,.035*en(U*.11),d.pitch,d.d*f,d.fov)}};function a(U,x,{pitch:d=x<1?1.12:1.02,fov:f=30,left:_=.9,top:b=.84,bottom:v=.6}={}){t.aspect=x,t.fov=f,t.updateProjectionMatrix();let T=(U.x0+U.x1)/2,y=(U.z0+U.z1)/2,g=8,M=700,F=100,N=(D,$)=>{let S=Ys(T,0,$,0,d,D,f);t.position.set(...S.p),t.lookAt(...S.l),t.updateMatrixWorld();let E=0,R=9,C=-9;for(let w of[U.x0-1,U.x1+1])for(let[I,P]of[[1.6,U.z0-1],[0,U.z1+1]])e.set(w,I,P).project(t),E=Math.max(E,Math.abs(e.x)),R=Math.min(R,e.y),C=Math.max(C,e.y);return{x:E,y0:R,y1:C}};for(let D=0;D<26;D++){F=(g+M)/2;for(let S=0;S<3;S++){let E=N(F,y),R=(b-v)/2;y+=(R-(E.y0+E.y1)/2)*F*fs(f*ls/360)/Math.max(.4,en(d))}let $=N(F,y);$.x>_||$.y1-$.y0>b+v?g=F:M=F}return{x:T,z:y,d:M,pitch:d,fov:f}}let o={fn:r.drift,o:{},t:0},c=null,l=1,h=1,u=0,p=U=>U.fn(U.t,U.o);return{shot:(U,x={},d=2.4)=>{if(d>0){let f=m();c={p:f.p.slice(),l:f.l.slice(),fov:f.fov,vel:o},l=0,h=d}else c=null,l=1;o={fn:r[U],o:x,t:0,name:U}},shake(U){u=Math.max(u,U)},get name(){return o.name},get moving(){return l<1},step(U){o.t+=U,l<1&&(l=Math.min(1,l+U/h)),u*=Math.exp(-U*4)},apply(){let U=m(),x=o.t+s,d=.0016;i.position.set(...U.p),i.position.y<.5&&(i.position.y=.5),i.lookAt(...U.l),U.roll&&i.rotateZ(U.roll),i.rotateX(d*en(x*.9)+u*.02*en(x*61)),i.rotateY(d*en(x*.7+2)+u*.02*en(x*53)),i.fov!==U.fov&&(i.fov=U.fov),i.updateProjectionMatrix(),i.updateMatrixWorld()}};function m(){let U=p(o);if(!c||l>=1)return U;let x=Qd(l),d=(f,_)=>f+(_-f)*x;return{p:U.p.map((f,_)=>d(c.p[_],f)),l:U.l.map((f,_)=>d(c.l[_],f)),fov:d(c.fov,U.fov)}}}var Qf=6800,Dn=1300,Xd=900,Kf=36,Jd=.21,P5=.42,tn=[1,.6,.15],ln=[1,.88,.58],Yc=[1,.13,.07],Vc=[1,.34,.07],ya=[.22,.95,.5],Tr=[.25,.6,1],O5=[[[tn,Vc,ln],[ln,tn,tn],[tn,ln,ya],[ya,ln,tn]],[[tn,ln,Yc],[Yc,tn,ln],[ln,Tr,tn],[Tr,ln,Yc]],[[tn,Vc,ln],[Yc,tn,ya],[ya,Tr,ln],[Tr,ln,tn]],[[tn,ln,ln],[ln,tn,tn],[tn,Vc,ln],[ln,Tr,tn]]],z5=[["#ffc94d","#d9161c","#fff0cf","#f08a24"],["#ffcf4a","#e2442f","#ffffff","#5fb3e6"],["#ffc757","#d8322a","#fff4dc","#ef8d3a"],["#ffc94d","#ffffff","#ffe9b8","#ffffff"]];function Zd(i,e){let t=new Vn(new oe,1e5),n=new Fn,s={transparent:!0,depthWrite:!1,blending:Fs,blendSrc:Os,blendDst:ns},r=()=>e||=n.parent?.children.find(Ee=>Ee.userData.world)?.userData.world,a=1,o=0,c=0,l=0,h=!1,u=0,p=[],m=null,U=new oe,x=`bool above(){ return viewMatrix[1][2]>.70; }
    vec2 frame(vec4 o){ vec4 e=viewMatrix*vec4(o.xyz,1.); float d=max(-e.z,1.), X=projectionMatrix[0][0]/d, Y=projectionMatrix[1][1]/d, x=e.x*X, y=e.y*Y; return vec2(clamp(x,-.80,.80)-x,min(y,.70-(above()?o.w:0.))-y)*vec2(1./X,1./Y); }
    vec4 under(vec4 p){ if(!above()) return p; vec3 r=vec3(p.x/p.w/projectionMatrix[0][0],p.y/p.w/projectionMatrix[1][1],-1.)*mat3(viewMatrix); float s=(cameraPosition.y-.22)/max(-r.y,.05); p.z=(projectionMatrix[3][2]/s-projectionMatrix[2][2])*p.w; return p; }`,d=(Ee,Fe,Le,ye)=>{if(!m)return{x:Ee,z:Le,R:14};U.set(Ee,Fe,Le).applyMatrix4(m.matrixWorldInverse);let Ke=m.projectionMatrix.elements,Ne=Math.max(-U.z,1),ze=Ke[0]/Ne,O=Ke[5]/Ne,A=m.matrixWorld.elements[9]>.7,te=Math.min(.8,Math.max(-.8,U.x*ze)),_e=Math.min(U.y*O,.7-(A?ye:0)),de=Math.min(24,Math.max(5,(A?.42:.38)/Math.max(O,ze*.6)));if(!A)return{x:Ee,z:Le,R:de};U.set(te,_e,.5).unproject(m).sub(m.position);let Se=-m.position.y/Math.min(-.001,U.y);return{x:m.position.x+U.x*Se,z:m.position.z+U.z*Se,R:de}},f=5,_=[],b=[];for(let Ee=-1;Ee<=f;Ee++)for(let Fe of[-1,1])_.push(Fe,Ee<0?-1:(Ee/f)**1.3,0);for(let Ee=0;Ee<=f;Ee++){let Fe=Ee*2;b.push(Fe,Fe+1,Fe+2,Fe+1,Fe+3,Fe+2)}let v=new ei;v.setIndex(b),v.setAttribute("position",new Pt(_,3)),v.boundingSphere=t,v.instanceCount=0;let[T,y,g,M,F,N]=["aO","aV","aC","aD","aE","aF"].map(Ee=>{let Fe=new jn(new Float32Array(Qf*4),4);return Fe.setUsage(rs),v.setAttribute(Ee,Fe),Fe});T.array.fill(-1e6);let D={uT:{value:0},uPx:{value:1e3},uVp:{value:new dt(1600,900)},uCover:{value:0},uCut:{value:-1e6}},$=new Bt(v,new Wt({...s,side:Jt,uniforms:D,vertexShader:x+`attribute vec4 aO,aV,aC,aD,aE,aF; uniform float uT,uPx,uCut; uniform vec2 uVp; varying vec4 c; varying vec2 q;
    vec3 at(float t){ float k=aV.w, e=(1.-exp(-k*t))/k, g=aD.x/k; return aO.xyz+vec3(aV.x*e,(aV.y+g)*e-g*t,aV.z*e); }
    void main(){ float age=uT-aO.w, u=age/aC.w; gl_Position=vec4(0.,0.,2.,1.); c=vec4(0.); q=vec2(0.); if(age<0.||u>1.) return;
      float s=max(position.y,0.), t=max(age-s*min(aD.z,age),0.); float own=step(aF.y-.01,aO.y), low=own>.5&&above()?-1e3:.05; vec3 w=at(t), w2=at(t+.015); w.y=max(w.y,low); w2.y=max(w2.y,low); vec2 mv=frame(aF); /* 平视时落到地面就停住；俯视时深度反正贴地，不夹，花才圆 */ vec4 a=viewMatrix*vec4(w,1.), b=viewMatrix*vec4(w2,1.); if(a.z>-1.) return; a.xy+=mv*max(own,min(1.,w.y/aF.y)); b.xy+=mv*max(own,min(1.,w2.y/aF.y)); /* 炸开的星整朵平移，花才圆；升空的尾迹从地面慢慢移过去 */ a=projectionMatrix*a; b=projectionMatrix*b;
      vec2 d=(b.xy/b.w-a.xy/a.w)*uVp; d=length(d)<1e-4?vec2(0.,1.):normalize(d); float px=aD.y*uPx/a.w, wd=max(px,3.5), sd=fract(aO.w*7.13+aV.x*3.71+aV.z*1.93);
      a.xy+=(vec2(-d.y,d.x)*position.x*(1.-.45*s)+d*(position.y<0.?1.:0.))*wd*2./uVp*a.w; q=vec2(position.x,position.y); gl_Position=under(a);
      float tw=mix(1.,step(.42,fract(sin(floor(uT*22.)*12.9+sd*437.)*43758.5))*1.5,aD.w*smoothstep(.30,.62,u)); c=vec4(mix(aC.rgb,aE.rgb,smoothstep(aE.w,aE.w+.22,u)),min(1.,px/wd*1.3)*(1.-smoothstep(.58,1.,u))*tw*(aO.w<uCut?1.-smoothstep(uCut,uCut+.32,uT):1.)*(above()?.72:1.)); }`,fragmentShader:"varying vec4 c; varying vec2 q; uniform float uCover; void main(){ float r=length(vec2(q.x,min(q.y,0.))), k=1.-max(q.y,0.), core=exp(-r*r*15.), halo=exp(-r*r*3.)*(1.-r*r), f=k*k*c.a; vec3 o=c.rgb*(core*1.55+max(halo,0.)*.34)+vec3(1.,.93,.80)*core*core*.75*k*k*k; gl_FragColor=vec4(o*f,min(1.,(core*1.1+max(halo,0.)*.30)*f)*uCover); }"}));$.frustumCulled=!1,$.renderOrder=5;let S=[0,20,0,0],E=(Ee,Fe,Le,ye,Ke,Ne,ze,O,A,te,_e,de,Se,k,H,K,ie=1)=>{let me=l*4;l=(l+1)%Qf,l||(h=!0),T.array.set([Ee,Fe,Le,ye],me),y.array.set([Ke,Ne,ze,O],me),g.array.set([A[0]*ie,A[1]*ie,A[2]*ie,te],me),M.array.set([_e,de,Se,k],me),F.array.set([H[0]*ie,H[1]*ie,H[2]*ie,K],me),N.array.set(S,me),c=Math.max(c,ye+te)},R=(Ee,Fe)=>{let Le=i()*6.283;for(let ye=0;ye<Ee;ye++){let Ke=1-(ye+.5)*2/Ee,Ne=ye*2.39996+Le,ze=Math.sqrt(1-Ke*Ke);Fe(ze*Math.cos(Ne),Ke,ze*Math.sin(Ne))}},C={peony(Ee,Fe,Le,ye,[Ke,Ne,ze],O,A){let te=A*2.6,_e=i.range(.3,.7);R(Math.round(118*O),(de,Se,k)=>{let H=te*i.range(.93,1.05);E(Ee,Fe,Le,ye,de*H,Se*H,k*H,2.6,Ke,i.range(1.6,2.1),8,.34,_e,.25,Ne,.42)}),R(Math.round(50*O),(de,Se,k)=>{let H=te*.52*i.range(.9,1.1);E(Ee,Fe,Le,ye,de*H,Se*H,k*H,2.6,ze,i.range(1.2,1.7),8,.3,.22,.5,ze,1)})},willow(Ee,Fe,Le,ye,[Ke,Ne],ze,O){let A=O*1.9;R(Math.round(100*ze),(te,_e,de)=>{let Se=A*.92*i.range(.78,1.04);E(Ee,Fe,Le,ye,te*Se,_e*Se*.9+3,de*Se,1.9,ln,i.range(2.4,3.2),9.5,.25,.85,1,Ke===ya||Ke===Tr?Ke:tn,.06,.95)})},ring(Ee,Fe,Le,ye,[Ke,Ne,ze],O,A){let te=A*2.6,_e=m?m.matrixWorld.elements:[1,0,0,0,0,1,0,0,0,0,1],de=i.range(.8,1.08),Se=i.range(-.75,.75)+(i()<.5?0:3.14),k=[Math.cos(Se),Math.sin(Se),0],H=[-Math.sin(Se)*Math.cos(de),Math.cos(Se)*Math.cos(de),Math.sin(de)],K=ce=>[0,1,2].map(Ue=>ce[0]*_e[Ue]+ce[1]*_e[4+Ue]+ce[2]*_e[8+Ue]),ie=K(k),me=K(H),Y=Math.round(66*O);for(let ce=0;ce<2;ce++)for(let Ue=0;Ue<Y;Ue++){let Ie=(Ue+ce*.5)/Y*6.2832,Ce=Math.cos(Ie),Pe=Math.sin(Ie),Ve=te*(ce?1.02:1.12)*i.range(.98,1.02);E(Ee,Fe,Le,ye,(ie[0]*Ce+me[0]*Pe)*Ve,(ie[1]*Ce+me[1]*Pe)*Ve,(ie[2]*Ce+me[2]*Pe)*Ve,2.6,Ke,i.range(1.6,2),6.5,.3,.26,.3,Ne,.5)}R(Math.round(66*O),(ce,Ue,Ie)=>{let Ce=te*.52*i.range(.92,1.08);E(Ee,Fe,Le,ye,ce*Ce,Ue*Ce,Ie*Ce,2.6,ze,i.range(1.2,1.7),7,.3,.22,.5,ln,.55)})}},w=new ei;{let Ee=new yn(2,2);w.index=Ee.index,w.setAttribute("position",Ee.attributes.position)}w.boundingSphere=t,w.instanceCount=0;let[I,P,z]=["aG","aH","aI"].map(Ee=>{let Fe=new jn(new Float32Array(Kf*4),4);return Fe.setUsage(rs),w.setAttribute(Ee,Fe),Fe}),X=new Bt(w,new Wt({...s,uniforms:D,vertexShader:x+"attribute vec4 aG,aH,aI; uniform float uT,uCut; varying vec2 q; varying vec4 c; void main(){ float age=uT-aG.w; q=position.xy; gl_Position=vec4(0.,0.,2.,1.); c=vec4(0.); if(age<0.||age>1.1||(aG.w<uCut&&uT>uCut+.2)) return; float k=exp(-age*4.2)*(1.-smoothstep(.8,1.1,age)); c=vec4(aH.rgb*k,k); vec4 v=viewMatrix*vec4(aG.xyz,1.); v.xy+=frame(aI)+q*aH.w*(.75+age*.8); gl_Position=under(projectionMatrix*v); }",fragmentShader:"varying vec2 q; varying vec4 c; void main(){ float r=dot(q,q); if(r>1.) discard; float e=(1.-r)*(1.-r); gl_FragColor=vec4(c.rgb*(e*exp(-r*4.)*.42+exp(-r*90.)*1.6*c.a),0.); }"}));X.frustumCulled=!1,X.renderOrder=4.8;let B=new Float32Array(Dn*3),ee=new Float32Array(Dn*4),W=new Float32Array(Dn*2),Q=new Float32Array(Dn*4),se=new Float32Array(Dn*3),ae=new Float32Array(Dn),Z=new Float32Array(Dn),Me=new Float32Array(Dn),Ae=new Float32Array(Dn),xe=new Float32Array(Dn),Te=0,Re=0,we=0,st=new Xt,Qe=[["position",B,3],["aCol",ee,4],["aSize",W,2],["aFrom",Q,4]].map(([Ee,Fe,Le])=>{let ye=new Rn(Fe,Le);return ye.setUsage(rs),st.setAttribute(Ee,ye),ye});st.boundingSphere=t;let gt={uPx:D.uPx,uNoise:{value:null}},ot=new Rs(st,new Wt({...s,uniforms:gt,vertexShader:x+"attribute vec4 aCol,aFrom; attribute vec2 aSize; uniform float uPx; varying vec4 c; varying vec4 h; void main(){ c=aCol; vec4 q=modelViewMatrix*vec4(position,1.); if(aFrom.w>=0.) q.xy+=frame(aFrom); float d=-q.z; c.a*=smoothstep(1.,5.5,d); h=vec4(position.y,aSize.x*.5*viewMatrix[1][1],aSize.y,0.); h.w=step(aSize.x,.125); gl_Position=aFrom.w>=0.?under(projectionMatrix*q):projectionMatrix*q; gl_PointSize=aSize.x<=0.||c.a<.002||d<.5?0.:clamp(aSize.x*uPx/d,h.w>.5?1.6:0.,260.); }",fragmentShader:"uniform sampler2D uNoise; varying vec4 c; varying vec4 h; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=length(p); if(r>1.) discard; if(h.w>.5){ float a=c.a*(1.-smoothstep(.45,1.,r)); gl_FragColor=vec4(c.rgb*a,a); return; } float n=texture2D(uNoise,p*.10+h.z).g, a=c.a*(1.-smoothstep(.10,1.,r+(.5-n)*.85))*smoothstep(0.,.40,h.x-p.y*h.y); gl_FragColor=vec4(c.rgb*(.86+.28*n)*a,a); }"}));ot.frustumCulled=!1,ot.renderOrder=4.5;let rt=(Ee,Fe,Le,ye,Ke,Ne,ze,O,A,te,_e,de,Se=0)=>{let k=Te;Q.set(de||[0,0,0,-1],k*4),Te=(Te+1)%Dn,B.set([Ee,Fe,Le],k*3),se.set([ye,Ke,Ne],k*3),ee.set([ze[0],ze[1],ze[2],0],k*4),W[k*2]=A,W[k*2+1]=i(),ae[k]=Z[k]=_e,Me[k]=te,Ae[k]=O,xe[k]=Se,Re=Math.max(Re,_e)},He=(Ee,Fe)=>Ee.map(Le=>Math.pow(Math.max(0,Le)*Fe,.4545)),ke=new ei,at=new yn(.3,.46,1,2);ke.index=at.index,ke.setAttribute("position",at.attributes.position),ke.setAttribute("aS",new jn(new Float32Array(Xd*4).map(()=>i()),4)),ke.boundingSphere=t,ke.instanceCount=0;let nt={uT:{value:0},uC:{value:new St(0,40,0,60)},uCz:{value:37},uCol:{value:[0,1,2,3].map(()=>new oe)},uSun:{value:new oe(.7,.5,-.4)},uLit:{value:1}},q=new Bt(ke,new Wt({side:Jt,uniforms:nt,vertexShader:`attribute vec4 aS; uniform float uT,uLit,uCz; uniform vec4 uC; uniform vec3 uCol[4],uSun; varying vec3 c; mat3 ry(float a){float q=cos(a),s=sin(a);return mat3(q,0.,-s,0.,1.,0.,s,0.,q);} mat3 rx(float a){float q=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,q,s,0.,-s,q);}
    void main(){ float t=uT-aS.w*1.8, h=uC.y+aS.y*18., v=4.4+3.4*aS.z, tl=h/v, f=clamp(t,0.,tl), land=smoothstep(tl-.35,tl,t), a=f*(3.+5.*fract(aS.z*7.3))+aS.x*20.; a=mix(a,(floor(a/3.14159)+.5)*3.14159,land); mat3 R=ry(aS.x*6.3+f*(1.+aS.y*3.))*rx(a);
      vec3 q=position; q.z+=q.y*q.y*1.6*(1.-land); q*=t<0.?0.:(.75+.5*fract(aS.w*5.7))*clamp(length(cameraPosition-vec3(uC.x,12.,uC.z))*.0165,1.,2.1); if(aS.x>.86) q.xy*=vec2(.45,2.1); vec3 p=vec3(uC.x+(aS.x*2.-1.)*uC.w,h-v*f,uC.z+(aS.y*2.-1.)*uCz); p.x+=sin(f*2.1+aS.z*9.)*1.3; p.z+=cos(f*1.7+aS.w*9.)*.8; p.y=max(p.y,.035); q=R*q; vec3 n=R*vec3(0.,0.,1.), e=normalize(cameraPosition-p); float s=dot(n,e); vec3 m=s<0.?-n:n;
      int k=int(fract(aS.z*3.7+aS.x)*3.999); vec3 b=k==0?uCol[0]:k==1?uCol[1]:k==2?uCol[2]:uCol[3]; b=s<0.?mix(b,vec3(1.,.93,.78),.38)*.86:b; float gl=pow(max(dot(m,normalize(uSun+e)),0.),22.); c=(b*mix(vec3(.98,.88,.76),vec3(1.14),max(dot(m,uSun),0.))+vec3(1.,.90,.66)*gl*.85)*mix(vec3(.92,.66,.38),vec3(1.),uLit); gl_Position=projectionMatrix*viewMatrix*vec4(p+q,1.); }`,fragmentShader:"varying vec3 c; void main(){ gl_FragColor=vec4(c,1.); }"}));return q.frustumCulled=!1,q.renderOrder=.4,n.add(ot,X,$,q),ot.visible=!1,$.onBeforeRender=(Ee,Fe,Le)=>{m=Le,Ee.getDrawingBufferSize(D.uVp.value)},{group:n,LEAD:Jd,hush(){D.uCut.value=o,p=[]},clear(){p=[],D.uCut.value=-1e6,v.instanceCount=w.instanceCount=0,o=c=l=u=Re=0,h=!1,T.array.fill(-1e6),I.array.fill(-1e6),ae.fill(0),W.fill(0);for(let Ee of Qe)Ee.needsUpdate=!0},setScale(Ee){a=Ee},setPx(Ee){D.uPx.value=Ee},burst(Ee,Fe,Le,ye=0,Ke=Jd){let Ne=r(),ze=Ne?.theme.id??0,O=O5[ze],A=O[(ye+(i()<.3?3:0))%O.length],te=Math.max(.45,a),_e=o+Ke,de=i(),Se=de<.46?"peony":de<.72?"willow":"ring",k=i()*.55,H=d(Ee,Fe,Le,k),K=H.R*i.range(.85,1.08),ie=Ke+P5,me=1.1,Y=9;D.uCover.value=Ne?.theme.night?0:.8,S=[Ee,Fe,Le,k];let ce=Ee+i.range(-1.5,1.5),Ue=Le+i.range(0,2),Ie=(1-Math.exp(-me*ie))/me,Ce=(Ee-ce)/Ie,Pe=(Le-Ue)/Ie,Ve=(Fe+Y/me*ie)/Ie-Y/me;E(ce,0,Ue,_e-ie,Ce,Ve,Pe,me,ln,ie,Y,.42,.34,0,tn,.2,1.2);for(let ue=0;ue<34*te;ue++){let be=Math.sqrt(i())*ie,pe=(1-Math.exp(-me*be))/me;E(ce+Ce*pe,(Ve+Y/me)*pe-Y/me*be,Ue+Pe*pe,_e-ie+be,i.range(-1.6,1.6),i.range(-2,1),i.range(-1.6,1.6),1.6,tn,i.range(.5,1.1),5,.17,.12,.8,Vc,.3,.9)}let G=Se==="willow"?tn:A[0];C[Se](Ee,Fe,Le,_e,A,te,K);for(let ue of[T,y,g,M,F,N])ue.needsUpdate=!0;v.instanceCount=h?Qf:l,I.array.set([Ee,Fe,Le,_e],u*4),P.array.set([...G,H.R*.95],u*4),z.array.set(S,u*4),u=(u+1)%Kf,I.needsUpdate=P.needsUpdate=z.needsUpdate=!0,w.instanceCount=Kf,p.push({t:_e,x:Ee,y:Fe,z:Le,drop:k,X:H.x,Z:H.z,R:H.R,c:G}),Ne?.ownFlash()},dust(Ee,Fe,Le){let ye=40,Ke=!0;if(m&&(U.set(Ee,.5,Fe).applyMatrix4(m.matrixWorldInverse),ye=-U.z,Ke=ye>1&&Math.abs(U.x*m.projectionMatrix.elements[0])<ye*1.25),!Ke||we>Dn*.92)return;let Ne=r(),ze=Ne?.theme.id??0,O=Ne?.theme.night,A=O?[.62,.46,.34]:[1,.82,.6],te=He(Le||Ne?.theme.dust||[.4,.3,.2],O?.3:1.5).map((Se,k)=>Se*.62+A[k]*(O?.3:.38)),_e=we>Dn*.6?1:Math.max(1,Math.round((ye<16?6:ye<30?4:ye<48?2:1)*a));for(let Se=0;Se<_e;Se++)rt(Ee+i.range(-.6,.6),.3,Fe+i.range(-.6,.6),i.range(-1.6,1.6),i.range(.9,2.6),i.range(-1.6,1.6),te,i.range(.3,.5),i.range(.9,1.7),i.range(2.2,3.8),i.range(1.4,2.5));let de=ze===1?i()<.6?[.34,.44,.12]:[.3,.22,.12]:ze===2?[.74,.76,.86]:[1,.8,.36];if(i()<a)for(let Se=0;Se<3;Se++)rt(Ee+i.range(-.3,.3),.08,Fe+i.range(-.3,.3),i.range(-2.6,2.6),i.range(2.2,4.8),i.range(-2.6,2.6),de,1,i.range(.035,.085),0,i.range(.5,.95),null,9.8)},confetti(Ee,Fe=!0){if(nt.uT.value=0,ke.instanceCount=Fe?Math.round(Xd*a):0,q.visible=Fe,!Fe)return;let Le=r(),ye=Le?.theme,Ke=z5[ye?.id??0].slice();if(ye?.id===3&&(Ke[1]=ye.accent[0]),Ke.forEach((Ne,ze)=>{let O=parseInt(Ne.slice(1),16);nt.uCol.value[ze].set((O>>16)/255,(O>>8&255)/255,(O&255)/255)}),nt.uLit.value=ye?.night?0:1,Le&&nt.uSun.value.copy(Le.uniforms.uSun.value),Ee){let Ne=Math.max(30,(Ee.x1-Ee.x0)*.62);nt.uC.value.set((Ee.x0+Ee.x1)/2,34,(Ee.z0+Ee.z1)/2,Ne),nt.uCz.value=Math.max(Ne*.62,(Ee.z1-Ee.z0)*.95)}},step(Ee){if(o+=Ee,D.uT.value=o,nt.uT.value+=Ee,p.length?p=p.filter(Le=>{if(Le.t>o)return!0;let ye=r(),Ke=ye?.theme.night,Ne=Ke?.4:.85,ze=Ke?Le.c[0]*.4:0;ye?.fire(Le.X,Le.y,Le.Z,Le.c[0]*Ne,Math.max(Le.c[1],ze)*Ne,Le.c[2]*Ne);let O=Ke?Le.c.map(A=>.1+.13*A):[.92,.86,.8];for(let A=0;A<6*a;A++)rt(Le.x+i.range(-3,3),Le.y+i.range(-3,3),Le.z+i.range(-3,3),i.range(-1,1)+.8,i.range(-.6,.4),i.range(-1,1),O,Ke?.16:.13,i.range(3,5),3.2,i.range(1.8,2.8),[Le.x,Le.y,Le.z,Le.drop]);return!1}):o>c&&v.instanceCount&&(v.instanceCount=w.instanceCount=0,o=c=l=u=0,h=!1,T.array.fill(-1e6),I.array.fill(-1e6)),ot.visible=Re>0,Re<=0){we=0;return}Re-=Ee,gt.uNoise.value||(gt.uNoise.value=r()?.uniforms.uNoise.value||null),we=0;let Fe=Math.exp(-Ee*1.5);for(let Le=0;Le<Dn;Le++)if(ae[Le]>0){we++;let ye=xe[Le],Ke=ye?1:Fe;ae[Le]-=Ee;let Ne=Le*3,ze=1-ae[Le]/Z[Le];if(ae[Le]<=0){W[Le*2]=0;continue}se[Ne]*=Ke,se[Ne+2]*=Ke,se[Ne+1]=se[Ne+1]*Ke-(ye||.25)*Ee,B[Ne]+=se[Ne]*Ee,B[Ne+1]=Math.max(ye?.04:.1,B[Ne+1]+se[Ne+1]*Ee),B[Ne+2]+=se[Ne+2]*Ee,W[Le*2]+=Me[Le]*Ee*(1-ze*.6),ee[Le*4+3]=ye?Math.min(1,(1-ze)*5):Ae[Le]*Math.min(1,ze*9)*(1-ze)**1.4}for(let Le of Qe)Le.needsUpdate=!0}}}function jd(i){let e=Array.from({length:i},(r,a)=>4.2+a*2*1.875),t=e[i-1],n=t+(i===1?3:2)*1.875,s=n+1.7;return{scream:.47,run:1.3,form:e.map((r,a)=>a?e[a-1]+1.65:1.9),gong:e,sign:t+1.875/2,dive:n-1.15,bow:n,end:s,seconds:s+.8}}var Wc=11,k5=19,{sin:Vs,cos:e0,tan:Bc,min:Ws,max:Ir,abs:Ma,PI:Gc,hypot:Ar,exp:$5,floor:t0,round:aM}=Math,ba=(i,e=0,t=1)=>Ws(t,Ir(e,i)),$i=(i,e,t)=>i+(e-i)*t,Yi=(i,e,t)=>{let n=ba((t-i)/(e-i));return n*n*(3-2*n)},Y5=i=>1-(1-i)**3,n0=i=>i*i*(3-2*i),r0=i=>e=>{if(e<=i[0][0])return i[0].slice(1);for(let t=1;t<i.length;t++)if(e<i[t][0]){let n=i[t-1],s=i[t],r=Yi(n[0],s[0],e);return n.slice(1).map((a,o)=>$i(a,s[o+1],r))}return i.at(-1).slice(1)},V5=r0([[0,.72,.16,1],[.34,.42,-.16,.7],[.47,.5,-.2,.8],[.56,1.08,.44,1],[.66,.96,.32,1],[1.12,1,.38,1],[1.34,.8,.26,1],[2.14,.76,.16,.9],[2.36,.9,-.4,1],[2.5,.8,-.6,1],[2.7,0,0,0]]),i0=r0([[0,0,0,0,0,0],[.13,-.07,0,.12,0,0],[.4,1.1,.45,-.12,0,.1],[.52,1,.25,0,.1,0],[.74,.74,-.3,.52,1,0],[.94,1.03,.45,.02,.7,0],[1.14,.7,-.35,.6,1,0],[1.38,1.07,.5,-.1,0,.92],[1.62,1,.22,.02,0,.86],[2,1,.26,.04,0,.42],[9,1,.26,.04,0,.42]]);function s0({z:i,eye:e,fov:t,aspect:n,n:s,rng:r,skip:a=[],row:o=1.32,col:c=1,least:l=0}){let h=Bc(t*Gc/360)*n*1.1,u=[];for(let p=0;p<220&&u.length<s;p++){let m=i-p*o,U=Ir((e-m)*h+1.4,l+p*o*.2),x=Math.ceil(U/c);for(let d=-x;d<=x&&u.length<s;d++){let f=(d+(p&1?.5:0))*c+r.range(-.13,.13),_=m+r.range(-.2,.2);Ma(f)<=U&&!a.some(b=>Ma(b[0]-f)<.95&&Ma(b[1]-_)<1.35)&&u.push([f,_])}}return u}var W5=(i,e,t)=>e===t-1?"ram":e===0&&[...i].length<=4&&/^[\u3400-\u9fff]+$/.test(i)?"lantern":"cloud",B5=(i,e,t)=>Oa(i,{stretch:e<.8?1.25:1.15,most:e<.8?1.6:1.3,H:e<.8?[46,150]:e>1.3?[80,190]:[56,150],...t});function a0({N:i,seed:e,flock:t,herd:n,rig:s,fx:r,ov:a,world:o,cam:c,paper:l,at:h,sound:u,emit:p,play:m,keep:U}){let x=[...n.kinds].map((f,_)=>f?-1:_).filter(f=>f>=0),d=[1,.985,.95,.6];return function({lines:_,image:b=null,logo:v=null,sign:T="",sub:y="",foot:g=!1,shout:M=""}={}){let F=[_??[]].flat().map(G=>String(G??"").trim()).filter(Boolean),N=b||(v&&typeof v=="object"&&!(typeof Blob<"u"&&v instanceof Blob)?v:null),D=c.aspect,$=D<.8,S=D>1.3,E=Ot(e+":greet"),R=Ot(e+":luck"),C=D<1?1.15:1.08,w=1/D/Vs(C),I=t.t,P=()=>t.t-I,z=$?3:S?7:5,X=N&&F.length>2,B=N&&Nh(N,{tall:w,count:i-z*2-1,canvas:l,titled:X,ground:{red:[178,26,22],lantern:[26,38,80],pasture:[74,110,42]}[o.themeName]||[1,3,5].map(G=>parseInt(o.theme.accent[0].slice(G,G+2),16))}),ee=[...B?[{badge:B}]:[],...F.slice(B&&X?1:0).map(G=>({text:G}))].slice(0,3);ee.length||ee.push({text:"新年快乐"});let W=ee.length,Q=jd(W),se=x.slice(0,z*2+1),ae=se[0],Z=new Set(se);se.forEach(G=>{n.direct[G]=1,t.scale[G]=1});let Me=$||S?0:(y||B?.03:0)+(g&&(T||y||B)?.048:0),Ae=ee.map((G,ue)=>G.badge||B5(G.text,D,{tall:w,count:i-se.length,rng:Ot(`${e}:${ue}:${G.text}`),canvas:l,style:W5(G.text,ue,W),up:ue===W-1?Me:0})),xe=Ae[W-1],Te=xe.card.h*.5+6,Re=$?1.22:1.36,we=[...Array.from({length:z},(G,ue)=>[(ue-(z-1)/2)*Re,Te+.1*Ma(ue-(z-1)/2)]),...Array.from({length:z+1},(G,ue)=>[(ue-z/2)*Re,Te-1.75])],st=(z-1)/2;[we[0],we[st]]=[we[st],we[0]];let Qe=5,gt=Qe+1.9,ot=62,rt=se.map((G,ue)=>{let be=ue+1>>1;return[(ue&1?1:-1)*be*1.42,Qe-be*1.15]}),He=s0({z:Qe+.1,eye:gt,fov:ot,aspect:D,n:i-se.length,rng:E,least:9,skip:[...rt,[0,Qe+.9]]});{let G=Array.from({length:i},(be,pe)=>pe).filter(be=>!Z.has(be));for(let be=G.length-1;be>0;be--){let pe=E.int(be+1);[G[be],G[pe]]=[G[pe],G[be]]}let ue=(be,pe,Oe,je)=>{t.x[be]=pe,t.z[be]=Oe,t.y[be]=t.vx[be]=t.vy[be]=t.vz[be]=t.sp[be]=t.graze[be]=t.faint[be]=0,t.h[be]=je,t.goto(be,pe,Oe,je)};G.forEach((be,pe)=>ue(be,...He[pe]||[0,-400],E.range(-.42,.42))),se.forEach((be,pe)=>ue(be,rt[pe][0],rt[pe][1],pe?E.range(-.3,.3):0))}t.oval={x:xe.card.w/2,z:xe.card.h/2};let ke=n.tint,at=new Float32Array(i*4),nt=new Float32Array(i*4);ke.fill(0);let q=null,Ee=new Float32Array(i),Fe=Us[o.themeName]||Us.red,Le=Ta[o.themeName]||Fe,ye=(G,ue)=>{at.set(ke),nt.set(ke);for(let be=3;be<i*4;be+=4)nt[be]=0;q={t0:G,t1:ue}},Ke=(G,ue,be)=>{at.set(ke),nt.fill(0),G.map.forEach((pe,Oe)=>{Ee[pe]=Ar(G.pts[Oe*2]/G.card.w,G.pts[Oe*2+1]/G.card.h)*.5,G.k?.[Oe]===2?nt.set([Fe[0],$i(Fe[1],.95,.35),$i(Fe[2],.8,.35),.62],pe*4):G.rgb&&!G.k?.[Oe]?nt.set([G.rgb[Oe*3],G.rgb[Oe*3+1],G.rgb[Oe*3+2],1],pe*4):nt.set(G.k?.[Oe]||G.tone?.[Oe]===2?Fe:G.tone?.[Oe]?Le:d,pe*4)}),q={t0:ue,t1:be,wave:!0}},Ne=(G,ue)=>{let{w:be,h:pe}=G.card;ue.forEach((Oe,je)=>{let qe=je&1?1:-1,Ut=E.range(-.5,.5)*pe,yt=qe*(be*.56+E.range(4,4+Ir(8,ue.length/40)));G.away[Oe]=[yt,Ut]})},ze=(G,ue,be)=>{let pe=Ae[G],{w:Oe,h:je}=pe.card,qe=Float32Array.from(t.x),Ut=Float32Array.from(t.z),yt=t.oval={x:Oe/2,z:je/2},zt=be==="whirl"?1.05:0;for(let ve of se)qe[ve]=1e6;if(zt){for(let ve=0;ve<i;ve++)if(qe[ve]<1e5){let De=Math.atan2(Ut[ve]/yt.z,qe[ve]/yt.x)+zt,Ze=Ar(qe[ve]/yt.x,Ut[ve]/yt.z);qe[ve]=e0(De)*Ze*yt.x,Ut[ve]=Vs(De)*Ze*yt.z}}if(!G)for(let ve=0;ve<i;ve++)qe[ve]<1e5&&(Ut[ve]+=34);pe.map=Pr(qe,Ut,pe,Ot(`${e}:map:${G}`)),pe.away={},U(pe);let V=new Set(pe.map),j=[];for(let ve=0;ve<i;ve++)!V.has(ve)&&!Z.has(ve)&&j.push(ve);Ne(pe,j);let ne=(ve,De,Ze,Ge)=>{let et=Ar(t.x[ve]/yt.x,t.z[ve]/yt.z),xt=E();if(be==="leap"){let Mt=.2+.16*Ws(1.2,et)+.05*xt;t.march(ve,De,Ze,Ge,Mt,ue-.1+.05*xt,{leap:E.range(9,17)*(1.15-.35*Ws(1,et)),puff:E.range(5,11)})}else be==="whirl"?t.march(ve,De,Ze,Ge,.22*Ws(1,et)*xt,ue-.12*xt,{phi:zt}):t.march(ve,De,Ze,Ge,.06*xt,ue-.1-.25*xt,{rush:1})},le=[...Array.from(pe.map,(ve,De)=>[ve,pe.pts[De*2],pe.pts[De*2+1],pe.dir?pe.dir[De]+E.range(-.1,.1):E.range(-.3,.3)]),...Object.entries(pe.away).map(([ve,De])=>[+ve,...De,0])];if(G)for(let ve of le)ne(...ve);else{le.sort((De,Ze)=>t.z[Ze[0]]-t.z[De[0]]),Pe=le.slice(0,420).map(De=>De[0]);let ve=De=>1.16+.035*t0(De/le.length*9);le.forEach(([De],Ze)=>{let Ge=t.x[De],et=.12*Ze/le.length+.05*E();t.march(De,Ge+(Ge<0?-1:1)*1.3*$5(-((Ge/2.4)**2)),t.z[De]+k5*(ve(Ze)-et),0,et,ve(Ze),{rush:2,gap:1})});for(let De=0;De<9;De++)h(ve((De+.5)/9*le.length)-.01,()=>le.forEach(([Ze,Ge,et,xt],Mt)=>{t0(Mt/le.length*9)===De&&t.march(Ze,Ge,et,xt,0,ue-ve(Mt)-.06-.22*E(),{rush:1})}))}let re=G===W-1;se.forEach((ve,De)=>{let[Ze,Ge]=re?we[De]:[(De-(se.length-1)/2)*1.6,je/2+7];G?ne(ve,Ze,Ge,0):(t.march(ve,rt[De][0]*1.25,rt[De][1]+Wc*1.35,0,.02*De,1.35,{rush:2,gap:De?1.1:1.5}),h(1.36,()=>t.march(ve,Ze,Ge,0,0,ue-1.5)))}),G&&ye(P()+ue*.15,P()+ue*.7)},O=G=>{let ue=Ae[G],be=G===W-1,{w:pe,h:Oe}=ue.card;u("gong",{k:G+1,n:W,last:be}),p("settled",{text:ee[G].text||"",k:G+1,n:W}),o.addFlash(.5,.32,.12),s.shake(.25);for(let qe=0;qe<i;qe++)Z.has(qe)||t.hop(qe,3.6,.03+Ar(t.x[qe]/pe,t.z[qe]/Oe)*.22);h(.34,()=>u("hop")),Ke(ue,P()+(ue.rgb?.05:0),P()+(ue.rgb?.65:.5)),ue.rgb&&X&&h(.15,()=>a.setSign({title:F[0],ink:ie,at:ue.caption,seal:!1}));let je={x0:-pe*.47,x1:pe*.47,z0:-Oe*.46,z1:Oe*.4};te(je,be?9:5,be?.13:.17),be&&(te(je,13,.1,.95),r.confetti(ue.bbox))},A=(G,ue,be,pe,Oe=!0)=>{r.burst(G,ue,be,R.int(3));let je=(o.theme.night?1.2:.4)*(Oe?1:.5);o.addFlash(1*je,.55*je,.22*je),Oe&&u("firework",{pan:+ba(G/pe*1.6,-1,1).toFixed(2)})},te=(G,ue,be,pe=0)=>{for(let Oe=0;Oe<ue;Oe++)h(pe+Oe*be+R()*Ws(.1,be*.6),()=>{let je=R(),qe=R();G.y?je=(Oe*.618%1+R()*.12)%1:R()<.5?je=je<.5?je*.16:1-(1-je)*.16:qe=qe<.62?qe*.14:1-(1-qe)*.2,A($i(G.x0,G.x1,je),G.y?$i(...G.y,R()):R.range(14,26),$i(G.z0,G.z1,qe),G.x1-G.x0)})},_e=S?.8:1,de=S?1.385:1.36,Se=(G,ue=1)=>({c:[0,0,qf(Ae[G].card.h,C,24)],yaw:0,pitch:C,fov:24,h:be=>Ir(Ae[G].card.h*Vs(C),Ae[G].card.w/be)*ue}),k=[{t:0,c:[0,de,Qe+.5],yaw:.1,pitch:-.06,h:1.52*_e,fov:58},{t:.45,c:[0,de+.02,Qe+.42],yaw:.08,pitch:-.04,h:1.66*_e,fov:56},{t:.58,c:[0,de,Qe+.62],yaw:.02,pitch:-.1,h:1.42*_e,fov:70,ease:Y5},{t:1.28,c:[0,de,Qe+.62],yaw:-.1,pitch:-.12,h:1.36*_e,fov:70},{t:1.7,c:[0,1.25,Qe+.4*Wc],yaw:-.05,pitch:.02,h:2.9,fov:72,ease:n0},{t:2.16,c:[0,1.2,Qe+.86*Wc],yaw:.05,pitch:.03,h:3.3,fov:72,ease:G=>G},{t:2.42,c:[0,1.6,Qe+.9*Wc],yaw:.02,pitch:.38,h:9,fov:66,ease:G=>G*G*(1.6-.6*G)},{t:2.86,c:[0,0,Qe-9],yaw:0,pitch:.54,h:31,fov:52,ease:G=>G},{t:Q.gong[0]-.42,...Se(0),ease:G=>G*(2-G)*.35+n0(G)*.65}];for(let G=1;G<W;G++){let ue=Q.form[G],be=Q.gong[G],pe=Se(G-1),Oe=G===W-1;k.push({t:ue-.05,...Se(G-1,1)},{t:ue+.95,c:[0,0,0],yaw:Oe?-.3:.42,pitch:Oe?.66:.86,fov:Oe?44:34,h:je=>pe.h(je)*(Oe?.62:.74)},{t:be-.12,...Se(G,1.05)})}let H={c:[0,$?2:1.72,Te],yaw:0,pitch:-.035,h:$?6.9:S?4.6:5.6,fov:$?56:46};k.push({t:Q.dive,...Se(W-1,1)},{t:Q.bow+.12,...H},{t:Q.seconds+3,...H,h:H.h*.93}),s.shot("path",{keys:k},0);let K={x:46*Bc(H.fov*Gc/360)*D*.92,y:3.2+46*Bc(H.fov*Gc/360)},ie={red:"rgba(92,6,6,.88)",lantern:"rgba(40,14,4,.90)",pasture:"rgba(120,28,6,.85)",brand:"rgba(24,18,16,.70)"}[o.themeName],me=[.62,.62,-.45],Y=[-.42,.55,.66],ce=o.theme.night;a.setShout(M?{text:M,ink:ie,foot:g,hit:Q.scream,until:Q.run}:null),u("inhale",{dur:Q.scream}),h(Q.scream,()=>{u("scream",{gain:1}),s.shake(1.6);for(let G=0;G<i;G++)G!==ae&&t.hop(G,E.range(2.2,3.8),.05+Ar(t.x[G],t.z[G]-Qe)/60+E()*.06)}),h(Q.scream+.35,()=>{for(let G=0;G<3;G++)h(G*.14,()=>u("bleat",{gain:.3,pan:+R.range(-1,1).toFixed(2),pitch:+R.range(.85,1.3).toFixed(2)}))}),h(Q.run,()=>{u("hooves",{on:!0,gain:1}),s.shake(.7),ze(0,Q.gong[0]-.02-Q.run)}),h(Q.gong[0]-.55,()=>u("hooves",{on:!1})),Q.form.forEach((G,ue)=>h(G,()=>{if(u("form",{k:ue+1,n:W}),!ue)return;X&&a.setSign(null);let be=ue===W-1;u("rumble",{dur:+(Q.gong[ue]-G).toFixed(3),leap:be}),ze(ue,Q.gong[ue]-G,be?"leap":"whirl"),be&&h(.2,()=>{s.shake(1.1),o.addFlash(.8,.45,.15);for(let pe=0;pe<26;pe++){let Oe=E()*6.283,je=E()*12;r.dust(e0(Oe)*je,Vs(Oe)*je)}})})),Q.gong.forEach((G,ue)=>h(G,()=>O(ue))),h(Q.sign,()=>{a.setSign({title:T,sub:y,ink:ie,foot:g,logo:B?N:null}),(T||y||B)&&u("sign")}),W===1&&h(Q.gong[0]+2*1.875-.4,()=>{t.wave({x:-xe.card.w/2,z:0,speed:xe.card.w/.9,v:4.4}),te({x0:-xe.card.w*.42,x1:xe.card.w*.42,z0:-xe.card.h*.4,z1:xe.card.h*.3},8,.17)});let Ue=null;h(Q.dive,()=>{r.hush(),u("rumble",{dur:1.2});let G=s0({z:Te-3.2,eye:Te+H.h/2/Bc(H.fov*Gc/360),fov:H.fov,aspect:D,n:Ws(i-se.length,1e3),rng:E,row:1.42,col:1.12}),ue={pts:Float32Array.from(G.flat()),n:G.length,bbox:{x0:-1,x1:1,z0:Te-20,z1:Te}},be=Float32Array.from(t.x),pe=Float32Array.from(t.z);for(let Oe of se)be[Oe]=1e6;ue.map=Pr(be,pe,ue,Ot(e+":crowd"),30),Ue=ue.map,ue.map.forEach((Oe,je)=>{let qe=Ar(ue.pts[je*2]-t.x[Oe],ue.pts[je*2+1]-t.z[Oe]);t.march(Oe,ue.pts[je*2],ue.pts[je*2+1],E.range(-.22,.22),E()*.12,.75+Ws(.75,qe/60)+E()*.1,{gap:1.05})}),at.set(ke),nt.set(ke);for(let Oe of ue.map)nt[Oe*4+3]*=.75;q={t0:P(),t1:P()+1}}),h(Q.bow,()=>{u("bow"),F.length&&a.setSky({lines:F,ink:ie});let G=$?16:S?26:20;te({x0:-K.x,x1:K.x,z0:Te-50,z1:Te-34,y:[K.y*.45,K.y*.95]},G,2.5/G)}),h(Q.bow+1.36,()=>{u("bleat",{gain:1,pan:0,pitch:1});for(let G=0;G<4;G++)h(.08+G*.09,()=>u("bleat",{gain:.35,pan:+R.range(-1,1).toFixed(2),pitch:+R.range(.85,1.3).toFixed(2)}))}),h(Q.end+.1,()=>{for(let[G,ue]of(S?[-.88,.62,-.42,.9,-.66,.36]:[-.8,.74,-.42,.34]).entries())h(G*.03,()=>A(K.x*ue,K.y*(G&1?.8:.6)*R.range(.92,1.08),Te-40,1,!1))}),h(Q.end,()=>{u("end"),p("done",{})});let Ie=new Float32Array(i).map(()=>E()),Ce=0,Pe=null,Ve=G=>{let ue=P(),be=n.pose,pe=(qe,Ut)=>{be.set(Ut,qe*4)};if(ue<Q.run+1.4){let[qe,Ut,yt]=V5(ue),zt=Yi(.5,.6,ue)*(1-Yi(1.1,1.3,ue));n.jaw[ae]=qe+zt*.035*Vs(ue*88),n.wide[ae]=yt,n.look[ae]=zt*.1*Vs(ue*57),pe(ae,[0,0,Ut,0]);let V=Yi(.5,.62,ue)*(1-Yi(1.3,1.6,ue));if(!Ue)for(let j=0;j<i;j++)j!==ae&&(n.wide[j]=V)}else ue<Q.bow&&(n.jaw[ae]=n.wide[ae]=n.look[ae]=0,pe(ae,[0,0,0,0]));if(ue>=Q.bow&&(se.forEach((qe,Ut)=>{let yt=ue-Q.bow-(Ut<z?.035*(Ut?1+(Ut>>1):0):.1+.03*(Ut%3)),[zt,V,j,ne,le]=i0(yt),re=Yi(1.7,2.3,yt)*.02*Vs(yt*3.1+Ut);pe(qe,[zt+re,V,j,ne]),n.jaw[qe]=le*(.82+.18*Ie[qe]),n.wide[qe]=Yi(1.25,1.4,yt)*.55}),Ue))for(let qe of Ue){let Ut=ue-Q.bow-.16-Ir(0,Te-3-t.z[qe])*.016-Ie[qe]*.1;if(Ut>0){let[yt,zt,V,j,ne]=i0(Ut);pe(qe,[yt,zt,V,j]),n.jaw[qe]=ne*(Ie[qe]<.6?1:.2)}}if(q){let qe=ba((ue-q.t0)/(q.t1-q.t0));if(ue>=q.t0)for(let Ut=0;Ut<i*4;Ut+=4){let yt=q.wave?ba((ue-q.t0-Ee[Ut>>2]*.5)/(q.t1-q.t0-.25)):ba((ue-q.t0)/(q.t1-q.t0)),zt=at[Ut+3],V=nt[Ut+3],j=V>.01?zt>.01?yt:1:0;for(let ne=0;ne<3;ne++)ke[Ut+ne]=$i(at[Ut+ne],nt[Ut+ne],j);ke[Ut+3]=$i(zt,V,yt)}qe>=1&&(q=null)}let Oe=Yi(1.7,3.2,ue)*(1-Yi(Q.dive+.35,Q.bow,ue));if(o.aim=Y.map((qe,Ut)=>$i(qe,me[Ut],Oe)),o.shade=Oe*.8,ce&&(ue<2.4||ue>Q.dive+.5?o.spotOn(0,ue<5?Ir(Qe,t.z[ae]):Te,$?5:9,!ue):o.spotOff()),ue>Q.run&&ue<3.4||ue>Q.dive&&ue<Q.bow+.2)for(Ce+=G*420;Ce>1;Ce--){let qe=Pe&&E()<.6?Pe[E.int(Pe.length)]:E.int(i);t.sp[qe]>.6&&(Ma(t.x[qe])>.9||t.z[qe]<t.z[ae]-3)&&r.dust(t.x[qe],t.z[qe])}};Ve(0),o.step(0),m(Ve)}}var o0={ultra:{count:1800,px:2,shadow:1,lod:1.5,fx:1},high:{count:1400,px:1.5,shadow:1,lod:1,fx:1},medium:{count:1e3,px:1,shadow:.6,lod:.7,fx:.6},low:{count:700,px:.75,shadow:.5,lod:.45,fx:.35}},Hc=1/60,G5=i=>i<1?1.15:1.08;function vM({canvas:i,overlay:e,seed:t=1,quality:n="high",theme:s="red",count:r,goats:a=.8,scratch:o,antialias:c=!0}={}){let l={...o0[n]||o0.high},h=r||l.count,u=Ot(t+":stage"),p={antialias:c,powerPreference:"high-performance",stencil:!1},m=i.getContext("webgl2",{...p,alpha:!1,depth:!0})||void 0,U=new Lc({canvas:i,context:m,...p});U.autoClear=!1,U.info.autoReset=!1,U.outputColorSpace=Ts;let x=new dn(34,16/9,.3,2400),d=zd(),f=new zc(h,t),_=new Uint8Array(h).map(()=>u()<a?0:1),b=qd(d,h,_),v=Kd(x),T=Zd(Ot(t+":fx")),y=Sd(e),g=new As,M=new As,F=new As;g.add(b.scene,d.ground,d.sky,T.group),M.add(b.shadow),F.add(b.glow);let N=new _n(4,4,{samples:4,depthBuffer:!1}),D=new _n(4,4,{type:Gn,depthBuffer:!1});d.uniforms.uShadowTex.value=N.texture,d.uniforms.uGlowTex.value=D.texture;let $=o||document.createElement("canvas"),S=new Map,E=1280,R=720,C=1,w=0,I=0,P=1,z=1,X=[],B=0,ee="boot",W=[],Q=new Map,se=[],ae=null,Z=null,Me=!1,Ae=null,xe=(k,H={})=>{for(let K of S.get(k)||[])K(H);if(k!=="*")for(let K of S.get("*")||[])K({type:k,...H})},Te=(k,H={})=>{Me||xe("sound",{name:k,t:w,...H})},Re=(k,H)=>{b.look&&(b.look[k]=H)},we=(k,H)=>X.push({t:w+k,fn:H,gen:B}),st=(k,H)=>{ee=k,xe("phase",{phase:k,...H})};function Qe(){let k=Ai[d.themeName].accent.map(K=>new vt(K)),H=Ot(t+":scarf");for(let K=0;K<h;K++){let ie=H()<.72?k[0]:k[1],me=K*4;b.accent[me]=ie.r,b.accent[me+1]=ie.g,b.accent[me+2]=ie.b,b.accent[me+3]=d.theme.night?.75+H()*.5:0}}d.setTheme(Ai[s]?s:"red"),Qe(),f.onFaint=k=>{T.dust(f.x[k],f.z[k],_e[d.themeName]),xe("faint",{i:k,x:f.x[k],z:f.z[k]})};function gt(k,{stagger:H=.5,face:K=0,...ie}={}){let me=x.aspect,Y=me<.8,ce={rng:Ot(t+":"+k),canvas:$,stretch:Y?1.25:1.15,most:Y?1.6:1.3,detail:!0};return ae=ie.style?Oa(k,{...ce,style:ie.style,tall:1/me/Math.sin(G5(me)),count:h,H:ie.H}):rl(k,{...ce,ratio:Y?.76:me<1.3?1.15:2.5,tall:Y?[58,150]:me<1.3?[50,120]:[36,90],count:Math.round(h*.92)}),ot(k,{stagger:H,face:K})}function ot(k,{stagger:H,face:K=0}){let ie=Pr(f.x,f.z,ae,Ot(t+":map:"+k));return f.form(ae,{map:ie,stagger:H,face:K}),ae.map=ie,ae}function rt(){d.spotOff(),d.aim=null,d.shade=0,at();for(let k of["look","jaw","hi","wide","pose","direct","tint"])b[k].fill(0);y.setSign(null),y.setSky(null),y.setShout(null);for(let k=0;k<h;k++)f.faint[k]>0&&f.wake(k,u()*.4);y.untag()}function He(k){B++,Ae=null,X=X.filter(H=>H.gen===B),z=1,y.setList(null),y.setBig(null),T.confetti(null,!1),st(k)}function ke(k){let H=new Float32Array(k.n*4),K=d.themeName;for(let ie=0;ie<k.n;ie++)k.rgb?H.set([k.rgb[ie*3],k.rgb[ie*3+1],k.rgb[ie*3+2],1],ie*4):k.tone[ie]&&H.set((k.tone[ie]===2?Us:Ta)[K]||Us.red,ie*4);return{p:k,c:H,k:0}}function at(){Z&&(Z=null,b.tint?.fill(0))}let nt=(k,H)=>{k&&we(k,()=>Fe[H||"idle"]({}))},q=k=>k&&Q.has(k.id)?Q.get(k.id):Math.floor(u()*h),Ee=(k,H=6,K=.45)=>{for(let ie=0;ie<H;ie++)we(ie*K+u()*.15,()=>{let me=k.x0+(k.x1-k.x0)*u.range(-.05,1.05),Y=k.z0-u.range(2,16);T.burst(me,u.range(17,28),Y,u.int(3));let ce=d.theme.night?1.5:.55;d.addFlash(1*ce,.55*ce,.22*ce),Te("firework",{pan:Math.max(-1,Math.min(1,me/50))})})},Fe={idle({lower:k=null}={}){He("idle"),rt(),f.idle(),y.setLower(k);let H=["graze","drift"],K=0,ie=()=>{v.shot(H[K++%2],{x:u.range(-14,14),z:u.range(-6,10),yaw:u.range(-.5,.5)},K===1?2.5:4),we(16,ie)};ie();let me=()=>{Te("bleat",{gain:.35,pan:u.range(-1,1),pitch:u.range(.8,1.25)}),we(u.range(2.5,7),me)};we(2,me)},say({text:k,image:H=null,lower:K=null,fire:ie=!0,stagger:me=.5,dur:Y=2.8,stay:ce=0,then:Ue="idle",...Ie}){He("say"),rt();let Ce=H?ye(H,{stagger:me}):gt(k,{stagger:me,...Ie});v.shot("read",{bbox:Ce.bbox,bottom:K?.6:.8},Y),y.setLower(null),Te("rumble",{dur:3});let Pe=!1,Ve=()=>{!Pe&&f.settled()>.9?(Pe=!0,y.setLower(K),Te("gong"),xe("settled",{text:k}),we(.15,()=>{for(let G=0;G<Ce.n;G++)f.hop(Ce.map[G],3.4,Math.abs(Ce.pts[G*2]-Ce.bbox.x0)/60)}),(Ce.rgb||Ce.tone)&&(Z=ke(Ce)),ie&&(Ee(Ce.bbox,7),T.confetti(Ce.bbox)),nt(ce,Ue)):Pe||we(.1,Ve)};we(1,Ve)},stampede({lower:k=null}={}){He("stampede"),rt(),f.stampede({a:40,b:22,speed:13.5}),v.shot("chase",{a:40,b:22},1.8),y.setLower(k),Te("hooves",{on:!0}),Te("drumroll",{on:!0});let H=["drift","chase"],K=0,ie=()=>{v.shot(H[K++%2],{},2.6),we(6,ie)};we(6,ie)},reveal({winners:k,finalists:H=[],prize:K={},spellOut:ie=!0,tempo:me=1}){He("reveal"),y.setLower(null);let Y=k.length===1,ce=k.map(V=>({p:V,i:q(V)})),Ue=ce[0].i,Ie=new Set(ce.map(V=>V.i)),Ce=Y?ze(Ue).filter(V=>!Ie.has(V)):[],Pe=Y?H.slice(0,7).map((V,j)=>({p:V,i:Ce[j*2+1]})):[];Pe.forEach(V=>Ie.add(V.i));let Ve=Y?f.x[Ue]:O(ce,"x"),G=Y?f.z[Ue]:O(ce,"z");Te("hooves",{on:!1}),Te("drumroll",{on:!1}),Te("scream",{gain:1}),v.shake(1);for(let V=0;V<h;V++)f.hold(V);let ue=Y?A([{p:ce[0].p,i:Ue,win:!0},...Pe]):[],be=x.aspect<1,pe=be?Math.min(3,Math.ceil(ue.length/2)):ue.length,Oe=Math.ceil(ue.length/Math.max(1,pe)),je=3.1,qe=(pe-1)*je,Ut=Math.max(6.5,qe/2+4.2);ue.forEach((V,j)=>{let ne=Math.floor(j/pe),le=j%pe-(Math.min(pe,ue.length-ne*pe)-1)/2;V.x=Ve+le*je,V.z=G-.16*le*le+(ne-(Oe-1)/2)*4.4});let yt=V=>Math.hypot(f.x[V]-Ve,f.z[V]-G),zt=0;for(let V=0;V<h;V++)zt=Math.max(zt,yt(V));if(Y){for(let V=0;V<h;V++)if(!Ie.has(V)){let j=yt(V)||.1;if(j<Ut*2.1){let ne=Ut+j/(Ut*2.1)*Ut*1.25,le=(f.x[V]-Ve)/j,re=(f.z[V]-G)/j,ve=re>.35?1+re*.55:1;f.goto(V,Ve+le*ne*ve,G+re*ne*ve,Math.atan2(le,re),.25+u()*.2)}}}for(let V of ue)f.goto(V.i,V.x,V.z,u.range(-.35,.35),.35);v.shot("field",{x:Ve,z:G,r:Y?15:Math.min(34,zt*.6),pitch:.62},1.4);for(let V=0;V<h;V++)Ie.has(V)||f.faintNow(V,(.9+2*(1-yt(V)/zt)+u()*.35)/me);if(we(.8,()=>Te("fallwave",{dur:2.2})),Y){let V=2.9/me;we(V-.5,()=>{v.shot("field",{x:Ve,z:G-.6,wide:qe/2+2.4,pitch:Oe>1?.42:.2,yaw:0,y:Oe>1?1:1.5},1.6),d.spotOn(Ve,G,Math.max(4.2,qe/2+2.6)),Te("heartbeat",{on:!0})}),ue.forEach((ne,le)=>we(V+.6+le*.16,()=>{y.tag(ne.i,{name:ne.p.name,sub:ne.p.sub,size:1.35}),Te("tick",{step:le})})),V+=ue.length>1?2.5/me:1;let j=A(Pe);j.forEach((ne,le)=>{let re=j.length-1-le;if(we(V,()=>{y.untag(ne.i),f.faintNow(ne.i),Te("thud",{pan:(ne.x-Ve)/12}),v.shake(.35)}),V+=(re===0?.55:re===1?1.9:.8)/me,re===1){let ve=j[j.length-1];we(V-1.5,()=>{z=.6;let De=ue.find(xt=>xt.win),Ze=ve.x-De.x,Ge=ve.z-De.z,et=(xt,Mt)=>Math.max(-1.2,Math.min(1.2,Math.atan2(xt,Mt)));f.th[Ue]=et(Ze,Ge),f.th[ve.i]=et(-Ze,-Ge),Re(Ue,.3*Math.sign(Ze)),Re(ve.i,-.3*Math.sign(Ze))})}}),we(V,()=>{z=1,Te("heartbeat",{on:!1}),y.untag(),b.hi[Ue]=1,f.th[Ue]=.15,Re(Ue,0),d.spotOn(f.x[Ue],f.z[Ue],3.2),v.shot("close",{flock:f,i:Ue,d:4.6},.9)}),we(V+.7,()=>{b.jaw[Ue]=1,Te("bleat",{gain:1,pitch:1}),d.addFlash(.6,.4,.15),y.tag(Ue,{name:ce[0].p.name,sub:ce[0].p.sub,size:2.1,gold:!0}),xe("winner",{p:ce[0].p})}),we(V+1.6,()=>{b.jaw[Ue]=0}),V+=2.7,ie?we(V,()=>Ke(ce[0].p,K)):we(V,()=>Ne(k,K))}else{let V=ce.slice().sort((le,re)=>f.x[le.i]-f.x[re.i]),j=Math.min(.28,3/V.length),ne=3.4/me;V.forEach((le,re)=>we(ne+re*j,()=>{b.hi[le.i]=1,f.hop(le.i,5),y.tag(le.i,{name:le.p.name,size:V.length>24?.7:V.length>10?.85:1.1,gold:!0}),Te("ding",{step:re})})),ne+=V.length*j+1.4,we(ne,()=>Ne(k,K))}},logo(k){Fe.say({...k,text:""})},greet(k){He("greet"),rt(),T.clear(),y.setLower(null),Le(k)},finale({text:k="2027 大吉",lower:H=null}={}){Fe.say({text:k,lower:H});let K=()=>{ae&&Ee(ae.bbox,4,.7),we(3.2,K)};we(8,K)}},Le=a0({N:h,seed:t,flock:f,herd:b,rig:v,fx:T,ov:y,world:d,cam:x,paper:$,at:we,sound:Te,emit:xe,play:k=>{Ae=k},keep:k=>{ae=k}});function ye(k,{stagger:H}){let K=x.aspect<1;return ae=Lh(k,{box:{w:K?60:92,h:K?84:52},count:Math.round(h*.97),rng:Ot(t+":logo"),canvas:$}),ot("logo",{stagger:H})}function Ke(k,H){st("name"),rt();let K=gt(k.name,{stagger:.35});b.hi[q(k)]=1,v.shot("read",{bbox:K.bbox},2.6),Te("rumble",{dur:2.6});let ie=!1,me={title:k.name,sub:k.sub||"",right:[H.level,H.item].filter(Boolean).join(" · ")},Y=()=>{ie||(f.settled()>.88?(ie=!0,Te("gong"),Te("cheer"),y.setLower(me),Ee(K.bbox,9),T.confetti(K.bbox),we(.2,()=>f.wave({x:K.bbox.x0-4,z:0,speed:60,v:3.6})),xe("settled",{text:k.name}),we(1.5,()=>xe("done",{winners:[k]}))):we(.1,Y))};we(1.2,Y)}function Ne(k,H){st("list"),y.untag(),rt(),f.idle(),v.shot("drift",{},2.4),y.setList({items:k.map(K=>({name:K.name,sub:K.sub}))}),y.setLower({title:H.level||"",sub:H.item||"",right:""}),Ee({x0:-40,x1:40,z0:-10,z1:10},8),Te("gong"),Te("cheer"),we(1.2,()=>xe("done",{winners:k}))}function ze(k){let H=Array.from({length:h},(ie,me)=>me),K=ie=>(f.x[ie]-f.x[k])**2+(f.z[ie]-f.z[k])**2;return H.filter(ie=>ie!==k).sort((ie,me)=>K(ie)-K(me))}function O(k,H){return k.reduce((K,ie)=>K+f[H][ie.i],0)/k.length}function A(k){k=k.slice();for(let H=k.length-1;H>0;H--){let K=u.int(H+1);[k[H],k[K]]=[k[K],k[H]]}return k}let te=Array.from({length:h},(k,H)=>H),_e={red:[.42,.13,.08],pasture:[.42,.33,.18],lantern:[.3,.36,.52]};function de(k){P+=(z-P)*Math.min(1,k*7);let H=k*P;w+=k;for(let K=0;K<200;K++){let ie=-1;for(let Y=0;Y<X.length;Y++)X[Y].t<=w&&(ie<0||X[Y].t<X[ie].t)&&(ie=Y);if(ie<0)break;let[me]=X.splice(ie,1);me.gen===B&&me.fn()}if(Ae?.(H),f.step(H),ee==="stampede")for(let K=0;K<3;K++){let ie=u.int(h);f.sp[ie]>.7&&T.dust(f.x[ie],f.z[ie],_e[d.themeName])}if(Z&&b.tint){Z.k=Math.min(1,Z.k+k*.8);let{p:K,c:ie,k:me}=Z;for(let Y=0;Y<K.n;Y++){let ce=K.map[Y]*4;for(let Ue=0;Ue<3;Ue++)b.tint[ce+Ue]=ie[Y*4+Ue];b.tint[ce+3]=ie[Y*4+3]*me}}d.step(H),T.step(H),v.step(k),y.step(k)}let Se={renderer:U,cam:x,world:d,flock:f,herd:b,rig:v,fx:T,overlay:y,sound:Te,get t(){return w},get phase(){return ee},get count(){return h},get plan(){return ae},on(k,H){return S.has(k)||S.set(k,new Set),S.get(k).add(H),()=>S.get(k).delete(H)},setRoster(k){W=k,Q=new Map;let H=Ot(t+":owner"),K=Array.from({length:h},(ie,me)=>me);for(let ie=K.length-1;ie>0;ie--){let me=H.int(ie+1);[K[ie],K[me]]=[K[me],K[ie]]}se=new Array(h),W.slice(0,h).forEach((ie,me)=>{Q.set(ie.id,K[me]),se[K[me]]=ie}),te=K.slice(W.length)},join(k,{shout:H=!0}={}){let K=Q.get(k.id);if(K===void 0){if(K=te.pop(),K===void 0){let[ie,me]=Q.entries().next().value;Q.delete(ie),K=me}Q.set(k.id,K),se[K]=k}return H&&ee==="idle"&&(f.hop(K,5.5),Te("bleat",{gain:.5,pan:Math.max(-1,Math.min(1,f.x[K]/40)),pitch:.8+u()*.5})),K},leave(k){let H=Q.get(k);H!==void 0&&(Q.delete(k),se[H]=void 0,te.push(H))},crowd(k=!0,H){y.setCrowd(k?K=>se[K]:null,H)},skip(k=40){let H=w+k,K=!1,ie=Se.on("done",()=>{K=!0}),me=Se.on("settled",()=>{ee==="say"&&(K=!0)});for(Me=!0;!K&&w<H&&ee!=="idle"&&ee!=="stampede";)de(Hc);return Me=!1,ie(),me(),K},setTheme(k,H){d.setTheme(k,H),Qe()},setMark(k){y.setMark(k)},setLogo(k){return d.setLogo(k)},resize(k,H,K=1){E=k,R=H,C=Math.min(K,l.px),U.setPixelRatio(1);let ie=Math.round(k*C),me=Math.round(H*C);U.setSize(ie,me,!1),N.setSize(Math.max(4,Math.round(ie*l.shadow)),Math.max(4,Math.round(me*l.shadow))),D.setSize(Math.max(4,ie>>2),Math.max(4,me>>2)),d.uniforms.uRes.value.set(ie,me),x.aspect=k/H,x.updateProjectionMatrix(),y.resize(Math.round(k*Math.min(K,2)),Math.round(H*Math.min(K,2))),b.setLodBias(l.lod*(me/1080)),T.setScale(l.fx)},cue(k,H={}){if(!Fe[k])throw new Error("没有这个出场："+k);Fe[k](H)},update(k){for(I+=Math.min(k,.1);I>=Hc;)de(Hc),I-=Hc},render(){v.apply(),d.uniforms.uFog.value=d.theme.fog*40/(40+x.position.y),b.update(f,x),T.setPx(U.domElement.height/(2*Math.tan(x.fov*Math.PI/360)));let k=U;k.info.reset(),k.setRenderTarget(N),k.setClearColor(0,1),k.clear(),k.render(M,x),d.theme.night&&(k.setRenderTarget(D),k.setClearColor(0,1),k.clear(),k.render(F,x)),k.setRenderTarget(null),k.setClearColor(0,1),k.clear(),k.render(g,x),y.draw(f,x)},dispose(){N.dispose(),D.dispose(),U.dispose()}};return Se}var c0="./f/n000-RUWDBMB7.woff2";var l0="./f/n001-EEFC4CFY.woff2";var f0="./f/n002-IVJI2BUK.woff2";var h0="./f/n003-QFUKA6B2.woff2";var u0="./f/n004-GYZTPO4E.woff2";var d0="./f/n005-M3AUALKH.woff2";var p0="./f/n006-UEVG6LID.woff2";var U0="./f/n007-INB37UWS.woff2";var m0="./f/n008-N7B4S43C.woff2";var g0="./f/n009-C37OSS3L.woff2";var x0="./f/n010-F5PRAHVR.woff2";var v0="./f/n011-KTN44OVO.woff2";var _0="./f/n012-GOZBFLN3.woff2";var y0="./f/n013-NKKETG7I.woff2";var b0="./f/n014-VTRBTXMZ.woff2";var M0="./f/n015-MAHRETI4.woff2";var S0="./f/n016-WRJMJOI6.woff2";var E0="./f/n017-A3SBVNOQ.woff2";var w0="./f/n018-GJQNTRYG.woff2";var T0="./f/n019-II5GLGM3.woff2";var A0="./f/n020-ZWQN5JKO.woff2";var I0="./f/n021-73IMWVNO.woff2";var R0="./f/n022-FGHIESOR.woff2";var C0="./f/n023-I7C2PPJN.woff2";var N0="./f/n024-E7ZXSQNI.woff2";var L0="./f/n025-VFUU6E2U.woff2";var F0="./f/n026-R3PQ3OGD.woff2";var P0="./f/n027-S56FZ72T.woff2";var O0="./f/n028-O4MT3IGM.woff2";var z0="./f/n029-HM2XDOED.woff2";var D0="./f/n030-L5GAJL22.woff2";var k0="./f/n031-F5PX6OLO.woff2";var $0="./f/n032-4Y2R4CM3.woff2";var Y0="./f/n033-GAF2QKMR.woff2";var V0="./f/n034-OEZE7R6C.woff2";var W0="./f/n035-KOL3IHJA.woff2";var B0="./f/n036-WEWRDGBT.woff2";var G0="./f/n037-O5KCTJGK.woff2";var H0="./f/n038-Y5ILR4FN.woff2";var q0="./f/n039-WZ2TSKOL.woff2";var Q0="./f/n040-6EQIFWH3.woff2";var K0="./f/n041-B7OE3HL2.woff2";var X0="./f/n042-DJYDCBOJ.woff2";var J0="./f/n043-FOBMM34K.woff2";var Z0="./f/n044-GMVQRSXB.woff2";var j0="./f/n045-4HT7DHVZ.woff2";var ep="./f/n046-SXYM5SCM.woff2";var tp="./f/n047-H73UAAQK.woff2";var np="./f/n048-2VJTY5BY.woff2";var ip="./f/n049-4345KG36.woff2";var sp="./f/n050-TBLVTOFS.woff2";var rp="./f/n051-JDFDLIWS.woff2";var ap="./f/n052-74MEVF4T.woff2";var op="./f/n053-ZFRPHXMU.woff2";var cp="./f/n054-VBIM4RVC.woff2";var lp="./f/n055-AL75WJMT.woff2";var fp="./f/n056-VNGNOMNV.woff2";var hp="./f/n057-UHRO5E4K.woff2";var up="./f/n058-JXPYCCP5.woff2";var dp="./f/n059-7NUVLS36.woff2";var pp="./f/n060-N6VRU6JU.woff2";var Up="./f/n061-RTEA6GNC.woff2";var mp="./f/n062-WVBF2RXK.woff2";var gp="./f/n063-7XKS76G7.woff2";var xp="./f/n064-AXNTYBOP.woff2";var vp="./f/n065-RVU6EZUO.woff2";var _p="./f/n066-4XL5XVJZ.woff2";var yp="./f/n067-NWY6FLF5.woff2";var bp="./f/n068-ZHHRCJ3E.woff2";var Mp="./f/n069-5NVESL7H.woff2";var Sp="./f/n070-5FL277IP.woff2";var Ep="./f/n071-Z4QHJUXH.woff2";var wp="./f/n072-BRR7KO3W.woff2";var Tp="./f/n073-VKQZJZZN.woff2";var Ap="./f/n074-UAGQWSH7.woff2";var Ip="./f/n075-X3FH25YJ.woff2";var Rp="./f/n076-TTG56C3N.woff2";var Cp="./f/n077-KYQMGMBO.woff2";var Np="./f/n078-PVXUFKUH.woff2";var Lp="./f/n079-LFI7463I.woff2";var Fp="./f/n080-EE7RSXKR.woff2";var Pp="./f/n081-FRTXPORL.woff2";var Op="./f/n082-JRJQEJ55.woff2";var zp="./f/n083-TSZZME32.woff2";var Dp="./f/n084-O2VHAKC4.woff2";var kp="./f/n085-P6K75C44.woff2";var $p="./f/n086-BW7S5Q3I.woff2";var Yp="./f/n087-MVZD7P3K.woff2";var Vp="./f/n088-PJ6BKDSH.woff2";var Wp="./f/n089-JJ2MU52I.woff2";var Bp="./f/n090-I3VGVFW7.woff2";var Gp="./f/n091-WWMXAHKB.woff2";var Hp="./f/n092-Y7P6MQIS.woff2";var qp="./f/n093-KW5FUOYD.woff2";var Qp="./f/n094-PTGGZDVP.woff2";var Kp="./f/n095-DQYFVX3I.woff2";var Xp="./f/n096-TF6XL32I.woff2";var Jp="./f/n097-URM5QYJJ.woff2";var Zp="./f/n098-R36625AU.woff2";var jp="./f/n099-RFMT7KYP.woff2";var eU="./f/n100-I7HXVIJ2.woff2";var Xf=`U+1f1e9-1f1f5,U+1f1f7-1f1ff,U+1f21a,U+1f232,U+1f234-1f237,U+1f250-1f251,U+1f300,U+1f302-1f308,U+1f30a-1f311,U+1f315,U+1f319-1f320,U+1f324,U+1f327,U+1f32a,U+1f32c-1f32d,U+1f330-1f357,U+1f359-1f37e
U+fee3,U+fef3,U+ff03-ff04,U+ff07,U+ff0a,U+ff17-ff19,U+ff1c-ff1d,U+ff20-ff3a,U+ff3c,U+ff3e-ff5b,U+ff5d,U+ff61-ff65,U+ff67-ff6a,U+ff6c,U+ff6f-ff78,U+ff7a-ff7d,U+ff80-ff84,U+ff86,U+ff89-ff8e,U+ff92,U+ff97-ff9b,U+ff9d-ff9f,U+ffe0-ffe4,U+ffe6,U+ffe9,U+ffeb,U+ffed,U+fffc,U+1f004,U+1f170-1f171,U+1f192-1f195,U+1f198-1f19a,U+1f1e6-1f1e8
U+f0a7,U+f0b2,U+f0b7,U+f0c9,U+f0d8,U+f0da,U+f0dc-f0dd,U+f0e0,U+f0e6,U+f0eb,U+f0fc,U+f101,U+f104-f105,U+f107,U+f10b,U+f11b,U+f14b,U+f18a,U+f193,U+f1d6-f1d7,U+f244,U+f27a,U+f296,U+f2ae,U+f471,U+f4b3,U+f610-f611,U+f880-f881,U+f8ec,U+f8f5,U+f8ff,U+f901,U+f90a,U+f92c-f92d,U+f934,U+f937,U+f941,U+f965,U+f967,U+f969,U+f96b,U+f96f,U+f974,U+f978-f979,U+f97e,U+f981,U+f98a,U+f98e,U+f997,U+f99c,U+f9b2,U+f9b5,U+f9ba,U+f9be,U+f9ca,U+f9d0-f9d1,U+f9dd,U+f9e0-f9e1,U+f9e4,U+f9f7,U+fa00-fa01,U+fa08,U+fa0a,U+fa11,U+fb01-fb02,U+fdfc,U+fe0e,U+fe30-fe31,U+fe33-fe44,U+fe49-fe52,U+fe54-fe57,U+fe59-fe66,U+fe68-fe6b,U+fe8e,U+fe92-fe93,U+feae,U+feb8,U+fecb-fecc,U+fee0
U+9f83,U+9f85-9f8d,U+9f90-9f91,U+9f94-9f96,U+9f98,U+9f9b-9f9c,U+9f9e,U+9fa0,U+9fa2,U+9ff0-9fff,U+a001,U+a007,U+a025,U+a046-a047,U+a057,U+a072,U+a078-a079,U+a083,U+a085,U+a100,U+a118,U+a132,U+a134,U+a1f4,U+a242,U+a4a6,U+a4aa,U+a4b0-a4b1,U+a4b3,U+a9c1-a9c2,U+ac00-ac01,U+ac04,U+ac08,U+ac10-ac11,U+ac13-ac16,U+ac19,U+ac1c-ac1d,U+ac24,U+ac70-ac71,U+ac74,U+ac77-ac78,U+ac80-ac81,U+ac83,U+ac8c,U+ac90,U+ac9f-aca0,U+aca8-aca9,U+acac,U+acb0,U+acbd,U+acc1,U+acc4,U+ace0-ace1,U+ace4,U+ace8,U+acf3,U+acf5,U+acfc-acfd,U+ad00,U+ad0c,U+ad11,U+ad1c,U+ad34,U+ad50,U+ad64,U+ad6c,U+ad70,U+ad74,U+ad7f,U+ad81,U+ad8c,U+adc0,U+adc8,U+addc,U+ade0,U+adf8-adf9,U+adfc,U+ae00,U+ae08-ae09,U+ae0b,U+ae30,U+ae34,U+ae38,U+ae40,U+ae4a,U+ae4c,U+ae54,U+ae68,U+aebc,U+aed8,U+af2c-af2d
U+9e30-9e33,U+9e35-9e3b,U+9e3e,U+9e40-9e44,U+9e46-9e4e,U+9e51,U+9e53,U+9e55-9e58,U+9e5a-9e5c,U+9e5e-9e63,U+9e66-9e6e,U+9e71,U+9e73,U+9e75,U+9e78-9e79,U+9e7c-9e7e,U+9e82,U+9e86-9e88,U+9e8b-9e8c,U+9e90-9e91,U+9e93,U+9e95,U+9e97,U+9e9d,U+9ea4-9ea5,U+9ea9-9eaa,U+9eb4-9eb5,U+9eb8-9eba,U+9ebc-9ebf,U+9ec3,U+9ec9,U+9ecd,U+9ed0,U+9ed2-9ed3,U+9ed5-9ed6,U+9ed9,U+9edc-9edd,U+9edf-9ee0,U+9ee2,U+9ee5,U+9ee7-9eea,U+9eef,U+9ef1,U+9ef3-9ef4,U+9ef6,U+9ef9,U+9efb-9efc,U+9efe,U+9f0b,U+9f0d,U+9f10,U+9f14,U+9f17,U+9f19,U+9f22,U+9f29,U+9f2c,U+9f2f,U+9f31,U+9f37,U+9f39,U+9f3d-9f3e,U+9f41,U+9f4a-9f4b,U+9f51-9f52,U+9f61-9f63,U+9f66-9f67,U+9f80-9f81
U+9c82-9c83,U+9c85-9c8c,U+9c8e-9c92,U+9c94-9c9b,U+9c9e-9ca3,U+9ca5-9ca7,U+9ca9,U+9cab,U+9cad-9cae,U+9cb1-9cb7,U+9cb9-9cbd,U+9cbf-9cc0,U+9cc3,U+9cc5-9cc7,U+9cc9-9cd1,U+9cd3-9cda,U+9cdc-9cdd,U+9cdf,U+9ce1-9ce3,U+9ce5,U+9ce9,U+9cee-9cef,U+9cf3-9cf4,U+9cf6,U+9cfc-9cfd,U+9d02,U+9d08-9d09,U+9d12,U+9d1b,U+9d1e,U+9d26,U+9d28,U+9d37,U+9d3b,U+9d3f,U+9d51,U+9d59,U+9d5c-9d5d,U+9d5f-9d61,U+9d6c,U+9d70,U+9d72,U+9d7a,U+9d7e,U+9d84,U+9d89,U+9d8f,U+9d92,U+9daf,U+9db4,U+9db8,U+9dbc,U+9dc4,U+9dc7,U+9dc9,U+9dd7,U+9ddf,U+9df2,U+9df9-9dfa,U+9e0a,U+9e11,U+9e1a,U+9e1e,U+9e20,U+9e22,U+9e28-9e2c,U+9e2e-9e2f
U+9a80,U+9a83,U+9a85,U+9a88-9a8a,U+9a8d-9a8e,U+9a90,U+9a92-9a93,U+9a95-9a96,U+9a98-9a99,U+9a9b-9aa2,U+9aa5,U+9aa7,U+9aaf-9ab1,U+9ab5-9ab6,U+9ab9-9aba,U+9ac0-9ac4,U+9ac8,U+9acb-9acc,U+9ace-9acf,U+9ad1-9ad2,U+9ad9,U+9adf,U+9ae1,U+9ae3,U+9aea-9aeb,U+9aed-9aef,U+9af4,U+9af9,U+9afb,U+9b03-9b04,U+9b06,U+9b08,U+9b0d,U+9b0f-9b10,U+9b13,U+9b18,U+9b1a,U+9b1f,U+9b22-9b23,U+9b25,U+9b27-9b28,U+9b2a,U+9b2f,U+9b31-9b32,U+9b3b,U+9b43,U+9b46-9b49,U+9b4d-9b4e,U+9b51,U+9b56,U+9b58,U+9b5a,U+9b5c,U+9b5f,U+9b61-9b62,U+9b6f,U+9b77,U+9b80,U+9b88,U+9b8b,U+9b8e,U+9b91,U+9b9f-9ba0,U+9ba8,U+9baa-9bab,U+9bad-9bae,U+9bb0-9bb1,U+9bb8,U+9bc9-9bca,U+9bd3,U+9bd6,U+9bdb,U+9be8,U+9bf0-9bf1,U+9c02,U+9c10,U+9c15,U+9c24,U+9c2d,U+9c32,U+9c39,U+9c3b,U+9c40,U+9c47-9c49,U+9c53,U+9c57,U+9c64,U+9c72,U+9c77-9c78,U+9c7b,U+9c7f-9c80
U+98dd,U+98e1-98e2,U+98e7-98ea,U+98ec,U+98ee-98ef,U+98f2,U+98f4,U+98fc-98fe,U+9903,U+9905,U+9908,U+990a,U+990c-990d,U+9913-9914,U+9918,U+991a-991b,U+991e,U+9921,U+9928,U+992c,U+992e,U+9935,U+9938-9939,U+993d-993e,U+9945,U+994b-994c,U+9951-9952,U+9954-9955,U+9957,U+995e,U+9963,U+9966-9969,U+996b-996c,U+996f,U+9974-9975,U+9977-9979,U+997d-997e,U+9980-9981,U+9983-9984,U+9987,U+998a-998b,U+998d-9991,U+9993-9995,U+9997-9998,U+99a5,U+99ab,U+99ad-99ae,U+99b1,U+99b3-99b4,U+99bc,U+99bf,U+99c1,U+99c3-99c6,U+99cc,U+99d0,U+99d2,U+99d5,U+99db,U+99dd,U+99e1,U+99ed,U+99f1,U+99ff,U+9a01,U+9a03-9a04,U+9a0e-9a0f,U+9a11-9a13,U+9a19,U+9a1b,U+9a28,U+9a2b,U+9a30,U+9a32,U+9a37,U+9a40,U+9a45,U+9a4a,U+9a4d-9a4e,U+9a52,U+9a55,U+9a57,U+9a5a-9a5b,U+9a5f,U+9a62,U+9a65,U+9a69,U+9a6b,U+9a6e,U+9a75,U+9a77-9a7a,U+9a7d
U+975b-975c,U+9763,U+9765-9766,U+976c-976d,U+9773,U+9776,U+977a,U+977c,U+9784-9785,U+978e-978f,U+9791-9792,U+9794-9795,U+9798,U+979a,U+979e,U+97a3,U+97a5-97a6,U+97a8,U+97ab-97ac,U+97ae-97af,U+97b2,U+97b4,U+97c6,U+97cb-97cc,U+97d3,U+97d8,U+97dc,U+97e1,U+97ea-97eb,U+97ee,U+97fb,U+97fe-97ff,U+9801-9803,U+9805-9806,U+9808,U+980c,U+9810-9814,U+9817-9818,U+981e,U+9820-9821,U+9824,U+9828,U+982b-982d,U+9830,U+9834,U+9838-9839,U+983c,U+9846,U+984d-984f,U+9851-9852,U+9854-9855,U+9857-9858,U+985a-985b,U+9862-9863,U+9865,U+9867,U+986b,U+986f-9871,U+9877-9878,U+987c,U+9880,U+9883,U+9885,U+9889,U+988b-988f,U+9893-9895,U+9899-989b,U+989e-989f,U+98a1-98a2,U+98a5-98a7,U+98a9,U+98af,U+98b1,U+98b6,U+98ba,U+98be,U+98c3-98c4,U+98c6-98c8,U+98cf-98d6,U+98da-98db
U+95c4-95ca,U+95cc-95cd,U+95d4-95d6,U+95d8,U+95e1-95e2,U+95e9,U+95f0-95f1,U+95f3,U+95f6,U+95fc,U+95fe-95ff,U+9602-9604,U+9606-960d,U+960f,U+9611-9613,U+9615-9617,U+9619-961b,U+961d,U+9621,U+9628,U+962f,U+963c-963e,U+9641-9642,U+9649,U+9654,U+965b-965f,U+9661,U+9663,U+9665,U+9667-9668,U+966c,U+9670,U+9672-9674,U+9678,U+967a,U+967d,U+9682,U+9685,U+9688,U+968a,U+968d-968e,U+9695,U+9697-9698,U+969e,U+96a0,U+96a3-96a4,U+96a8,U+96aa,U+96b0-96b1,U+96b3-96b4,U+96b7-96b9,U+96bb-96bd,U+96c9,U+96cb,U+96ce,U+96d1-96d2,U+96d6,U+96d9,U+96db-96dc,U+96de,U+96e0,U+96e3,U+96e9,U+96eb,U+96f0-96f2,U+96f9,U+96ff,U+9701-9702,U+9705,U+9708,U+970a,U+970e-970f,U+9711,U+9719,U+9727,U+972a,U+972d,U+9730,U+973d,U+9742,U+9744,U+9748-9749,U+9750-9751,U+975a
U+94f5,U+94f7,U+94f9,U+94fb-94fd,U+94ff,U+9503-9504,U+9506-9507,U+9509-950a,U+950d-950f,U+9511-9518,U+951a-9520,U+9522,U+9528-952d,U+9530-953a,U+953c-953f,U+9543-9546,U+9548-9550,U+9552-9555,U+9557-955b,U+955d-9568,U+956a-956d,U+9570-9574,U+9583,U+9586,U+9589,U+958e-958f,U+9591-9592,U+9594,U+9598-9599,U+959e-95a0,U+95a2-95a6,U+95a8-95b2,U+95b4,U+95b8-95c3
U+941c-942b,U+942d-942e,U+9432-9433,U+9435,U+9438,U+943a,U+943e,U+9444,U+944a,U+9451-9452,U+945a,U+9462-9463,U+9465,U+9470-9487,U+948a-9492,U+9494-9498,U+949a,U+949c-949d,U+94a1,U+94a3-94a4,U+94a8,U+94aa-94ad,U+94af,U+94b2,U+94b4-94ba,U+94bc-94c0,U+94c4,U+94c6-94db,U+94de-94ec,U+94ee-94f1,U+94f3
U+92ec-92ed,U+92f0,U+92f3,U+92f8,U+92fc,U+9304,U+9306,U+9310,U+9312,U+9315,U+9318,U+931a,U+931e,U+9320-9322,U+9324,U+9326-9329,U+932b-932c,U+932f,U+9331-9332,U+9335-9336,U+933e,U+9340-9341,U+934a-9360,U+9362-9363,U+9365-936b,U+936e,U+9375,U+937e,U+9382,U+938a,U+938c,U+938f,U+9393-9394,U+9396-9397,U+939a,U+93a2,U+93a7,U+93ac-93cd,U+93d0-93d1,U+93d6-93d8,U+93de-93df,U+93e1-93e2,U+93e4,U+93f8,U+93fb,U+93fd,U+940e-941a
U+9163-9164,U+9169,U+9170,U+9172,U+9174,U+9179-917a,U+917d-917e,U+9182-9183,U+9185,U+918c-918d,U+9190-9191,U+919a,U+919c,U+91a1-91a4,U+91a8,U+91aa-91af,U+91b4-91b5,U+91b8,U+91ba,U+91be,U+91c0-91c1,U+91c6,U+91c8,U+91cb,U+91d0,U+91d2,U+91d7-91d8,U+91dd,U+91e3,U+91e6-91e7,U+91ed,U+91f0,U+91f5,U+91f9,U+9200,U+9205,U+9207-920a,U+920d-920e,U+9210,U+9214-9215,U+921c,U+921e,U+9221,U+9223-9227,U+9229-922a,U+922d,U+9234-9235,U+9237,U+9239-923a,U+923c-9240,U+9244-9246,U+9249,U+924e-924f,U+9251,U+9253,U+9257,U+925b,U+925e,U+9262,U+9264-9266,U+9268,U+926c,U+926f,U+9271,U+927b,U+927e,U+9280,U+9283,U+9285-928a,U+928e,U+9291,U+9293,U+9296,U+9298,U+929c-929d,U+92a8,U+92ab-92ae,U+92b3,U+92b6-92b7,U+92b9,U+92c1,U+92c5-92c6,U+92c8,U+92cc,U+92d0,U+92d2,U+92e4,U+92ea
U+9004,U+900b,U+9011,U+9015-9016,U+901e,U+9021,U+9026,U+902d,U+902f,U+9031,U+9035-9036,U+9039-903a,U+9041,U+9044-9046,U+904a,U+904f-9052,U+9054-9055,U+9058-9059,U+905b-905e,U+9060-9062,U+9068-9069,U+906f,U+9072,U+9074,U+9076-907a,U+907c-907d,U+9081,U+9083,U+9085,U+9087-908b,U+908f,U+9095,U+9097,U+9099-909b,U+909d,U+90a0-90a1,U+90a8-90a9,U+90ac,U+90b0,U+90b2-90b4,U+90b6,U+90b8,U+90ba,U+90bd-90be,U+90c3-90c5,U+90c7-90c8,U+90cf-90d0,U+90d3,U+90d5,U+90d7,U+90da-90dc,U+90de,U+90e2,U+90e4,U+90e6-90e7,U+90ea-90eb,U+90ef,U+90f4-90f5,U+90f7,U+90fe-9100,U+9104,U+9109,U+910c,U+9112,U+9114-9115,U+9118,U+911c,U+911e,U+9120,U+9122-9123,U+9127,U+912d,U+912f-9132,U+9139-913a,U+9143,U+9146,U+9149-914a,U+914c,U+914e-9150,U+9154,U+9157,U+915a,U+915d-915e,U+9161-9162
U+8e41-8e42,U+8e47,U+8e49-8e4b,U+8e50-8e53,U+8e59-8e5a,U+8e5f-8e60,U+8e64,U+8e69,U+8e6c,U+8e70,U+8e74,U+8e76,U+8e7a-8e7c,U+8e7f,U+8e84-8e85,U+8e87,U+8e89,U+8e8b,U+8e8d,U+8e8f-8e90,U+8e94,U+8e99,U+8e9c,U+8e9e,U+8eaa,U+8eac,U+8eb0,U+8eb6,U+8ec0,U+8ec6,U+8eca-8ece,U+8ed2,U+8eda,U+8edf,U+8ee2,U+8eeb,U+8ef8,U+8efb-8efe,U+8f03,U+8f09,U+8f0b,U+8f12-8f15,U+8f1b,U+8f1d,U+8f1f,U+8f29-8f2a,U+8f2f,U+8f36,U+8f38,U+8f3b,U+8f3e-8f3f,U+8f44-8f45,U+8f49,U+8f4d-8f4e,U+8f5f,U+8f6b,U+8f6d,U+8f71-8f73,U+8f75-8f76,U+8f78-8f7a,U+8f7c,U+8f7e,U+8f81-8f82,U+8f84,U+8f87,U+8f8a-8f8b,U+8f8d-8f8f,U+8f94-8f95,U+8f97-8f9a,U+8fa6,U+8fad-8faf,U+8fb2,U+8fb5-8fb7,U+8fba-8fbc,U+8fbf,U+8fc2,U+8fcb,U+8fcd,U+8fd3,U+8fd5,U+8fd7,U+8fda,U+8fe2-8fe5,U+8fe8-8fe9,U+8fee,U+8ff3-8ff4,U+8ff8,U+8ffa
U+8cbd,U+8cbf-8cc4,U+8cc7-8cc8,U+8cca,U+8ccd,U+8cd1,U+8cd3,U+8cdb-8cdc,U+8cde,U+8ce0,U+8ce2-8ce4,U+8ce6-8ce8,U+8cea,U+8ced,U+8cf4,U+8cf8,U+8cfa,U+8cfc-8cfd,U+8d04-8d05,U+8d07-8d08,U+8d0a,U+8d0d,U+8d0f,U+8d13-8d14,U+8d16,U+8d1b,U+8d20,U+8d30,U+8d32-8d33,U+8d36,U+8d3b,U+8d3d,U+8d40,U+8d42-8d43,U+8d45-8d46,U+8d48-8d4a,U+8d4d,U+8d51,U+8d53,U+8d55,U+8d59,U+8d5c-8d5d,U+8d5f,U+8d61,U+8d66-8d67,U+8d6a,U+8d6d,U+8d71,U+8d73,U+8d84,U+8d90-8d91,U+8d94-8d95,U+8d99,U+8da8,U+8daf,U+8db1,U+8db5,U+8db8,U+8dba,U+8dbc,U+8dbf,U+8dc2,U+8dc4,U+8dc6,U+8dcb,U+8dce-8dcf,U+8dd6-8dd7,U+8dda-8ddb,U+8dde,U+8de1,U+8de3-8de4,U+8de9,U+8deb-8dec,U+8df0-8df1,U+8df6-8dfd,U+8e05,U+8e07,U+8e09-8e0a,U+8e0c,U+8e0e,U+8e10,U+8e14,U+8e1d-8e1f,U+8e23,U+8e26,U+8e2b-8e31,U+8e34-8e35,U+8e39-8e3a,U+8e3d,U+8e40
U+8b80,U+8b83,U+8b8a,U+8b8c,U+8b90,U+8b93,U+8b99-8b9a,U+8ba0,U+8ba3,U+8ba5-8ba7,U+8baa-8bac,U+8bb4-8bb5,U+8bb7,U+8bb9,U+8bc2-8bc3,U+8bc5,U+8bcb-8bcc,U+8bce-8bd0,U+8bd2-8bd4,U+8bd6,U+8bd8-8bd9,U+8bdc,U+8bdf,U+8be3-8be4,U+8be7-8be9,U+8beb-8bec,U+8bee,U+8bf0,U+8bf2-8bf3,U+8bf6,U+8bf9,U+8bfc-8bfd,U+8bff-8c00,U+8c02,U+8c04,U+8c06-8c07,U+8c0c,U+8c0f,U+8c11-8c12,U+8c14-8c1b,U+8c1d-8c21,U+8c24-8c25,U+8c27,U+8c2a-8c2c,U+8c2e-8c30,U+8c32-8c36,U+8c3f,U+8c47-8c4c,U+8c4e-8c50,U+8c54-8c56,U+8c62,U+8c68,U+8c6c,U+8c73,U+8c78,U+8c7a,U+8c82,U+8c85,U+8c89-8c8a,U+8c8d-8c8e,U+8c90,U+8c93-8c94,U+8c98,U+8c9d-8c9e,U+8ca0-8ca2,U+8ca7-8cac,U+8caf-8cb0,U+8cb3-8cb4,U+8cb6-8cb9,U+8cbb-8cbc
U+8a15-8a18,U+8a1a-8a1b,U+8a1d,U+8a1f,U+8a22-8a23,U+8a25,U+8a2b,U+8a2d,U+8a31,U+8a33-8a34,U+8a36-8a38,U+8a3a,U+8a3c,U+8a3e,U+8a40-8a41,U+8a46,U+8a48,U+8a50,U+8a52,U+8a54-8a55,U+8a58,U+8a5b,U+8a5d-8a63,U+8a66,U+8a69-8a6b,U+8a6d-8a6e,U+8a70,U+8a72-8a73,U+8a7a,U+8a85,U+8a87,U+8a8a,U+8a8c-8a8d,U+8a90-8a92,U+8a95,U+8a98,U+8aa0-8aa1,U+8aa3-8aa6,U+8aa8-8aa9,U+8aac-8aae,U+8ab0,U+8ab2,U+8ab8-8ab9,U+8abc,U+8abe-8abf,U+8ac7,U+8acf,U+8ad2,U+8ad6-8ad7,U+8adb-8adc,U+8adf,U+8ae1,U+8ae6-8ae8,U+8aeb,U+8aed-8aee,U+8af1,U+8af3-8af4,U+8af7-8af8,U+8afa,U+8afe,U+8b00-8b02,U+8b07,U+8b0a,U+8b0c,U+8b0e,U+8b10,U+8b17,U+8b19,U+8b1b,U+8b1d,U+8b20-8b21,U+8b26,U+8b28,U+8b2c,U+8b33,U+8b39,U+8b3e-8b3f,U+8b41,U+8b45,U+8b49,U+8b4c,U+8b4f,U+8b57-8b58,U+8b5a,U+8b5c,U+8b5e,U+8b60,U+8b6c,U+8b6f-8b70,U+8b72,U+8b74,U+8b77,U+8b7d
U+8882,U+8884-8886,U+8888,U+888f,U+8892-8893,U+889b,U+88a2,U+88a4,U+88a6,U+88a8,U+88aa,U+88ae,U+88b1,U+88b4,U+88b7,U+88bc,U+88c0,U+88c6-88c9,U+88ce-88cf,U+88d1-88d3,U+88d8,U+88db-88dd,U+88df,U+88e1-88e3,U+88e5,U+88e8,U+88ec,U+88f0-88f1,U+88f3-88f4,U+88fc-88fe,U+8900,U+8902,U+8906-8907,U+8909-890c,U+8912-8915,U+8918-891b,U+8921,U+8925,U+892b,U+8930,U+8932,U+8934,U+8936,U+893b,U+893d,U+8941,U+894c,U+8955-8956,U+8959,U+895c,U+895e-8960,U+8966,U+896a,U+896c,U+896f-8970,U+8972,U+897b,U+897e,U+8980,U+8983,U+8985,U+8987-8988,U+898c,U+898f,U+8993,U+8997,U+899a,U+89a1,U+89a7,U+89a9-89aa,U+89b2-89b3,U+89b7,U+89c0,U+89c7,U+89ca-89cc,U+89ce-89d1,U+89d6,U+89da,U+89dc,U+89de,U+89e5,U+89e7,U+89eb,U+89ef,U+89f1,U+89f3-89f4,U+89f8,U+89ff,U+8a01-8a03,U+8a07-8a0a,U+8a0e-8a0f,U+8a13
U+86f4,U+86f8-86f9,U+86fb,U+86fe,U+8703,U+8706-870a,U+870d,U+8711-8713,U+871a,U+871e,U+8722-8723,U+8725,U+8729,U+872e,U+8731,U+8734,U+8737,U+873a-873b,U+873e-8740,U+8742,U+8747-8748,U+8753,U+8755,U+8757-8758,U+875d,U+875f,U+8762-8766,U+8768,U+876e,U+8770,U+8772,U+8775,U+8778,U+877b-877e,U+8782,U+8785,U+8788,U+878b,U+8793,U+8797,U+879a,U+879e-87a0,U+87a2-87a3,U+87a8,U+87ab-87ad,U+87af,U+87b3,U+87b5,U+87bd,U+87c0,U+87c4,U+87c6,U+87ca-87cb,U+87d1-87d2,U+87db-87dc,U+87de,U+87e0,U+87e5,U+87ea,U+87ec,U+87ee,U+87f2-87f3,U+87fb,U+87fd-87fe,U+8802-8803,U+8805,U+880a-880b,U+880d,U+8813-8816,U+8819,U+881b,U+881f,U+8821,U+8823,U+8831-8832,U+8835-8836,U+8839,U+883b-883c,U+8844,U+8846,U+884a,U+884e,U+8852-8853,U+8855,U+8859,U+885b,U+885d-885e,U+8862,U+8864,U+8869-886a,U+886e-886f,U+8872,U+8879,U+887d-887f
U+8548,U+854e,U+8553,U+8556-8557,U+8559,U+855e,U+8561,U+8564-8565,U+8568-856a,U+856d,U+856f-8570,U+8572,U+8576,U+8579-857b,U+8580,U+8585-8586,U+8588,U+858a,U+858f,U+8591,U+8594,U+8599,U+859c,U+85a2,U+85a4,U+85a6,U+85a8-85a9,U+85ab-85ac,U+85ae,U+85b7-85b9,U+85be,U+85c1,U+85c7,U+85cd,U+85d0,U+85d3,U+85d5,U+85dc-85dd,U+85df-85e0,U+85e5-85e6,U+85e8-85ea,U+85f4,U+85f9,U+85fe-85ff,U+8602,U+8605-8607,U+860a-860b,U+8616,U+8618,U+861a,U+8627,U+8629,U+862d,U+8638,U+863c,U+863f,U+864d,U+864f,U+8652-8655,U+865b-865c,U+865f,U+8662,U+8667,U+866c,U+866e,U+8671,U+8675,U+867a-867c,U+867f,U+868b,U+868d,U+8693,U+869c-869d,U+86a1,U+86a3-86a4,U+86a7-86a9,U+86ac,U+86af-86b1,U+86b4-86b6,U+86ba,U+86c0,U+86c4,U+86c6,U+86c9-86ca,U+86cd-86d1,U+86d4,U+86d8,U+86de-86df,U+86e4,U+86e6,U+86e9,U+86ed,U+86ef-86f3
U+83c5,U+83c8-83c9,U+83cb,U+83d1,U+83d3-83d6,U+83d8,U+83db,U+83dd,U+83df,U+83e1,U+83e5,U+83ea-83eb,U+83f0,U+83f4,U+83f8-83f9,U+83fb,U+83fd,U+83ff,U+8401,U+8406,U+840a-840b,U+840f,U+8411,U+8418,U+841c,U+8420,U+8422-8424,U+8426,U+8429,U+842c,U+8438-8439,U+843b-843c,U+843f,U+8446-8447,U+8449,U+844e,U+8451-8452,U+8456,U+8459-845a,U+845c,U+8462,U+8466,U+846d,U+846f-8470,U+8473,U+8476-8478,U+847a,U+847d,U+8484-8485,U+8487,U+8489,U+848c,U+848e,U+8490,U+8493-8494,U+8497,U+849b,U+849e-849f,U+84a1,U+84a5,U+84a8,U+84af,U+84b4,U+84b9-84bf,U+84c1-84c2,U+84c5-84c7,U+84ca-84cb,U+84cd,U+84d0-84d1,U+84d3,U+84d6,U+84df-84e0,U+84e2-84e3,U+84e5-84e7,U+84ee,U+84f3,U+84f6,U+84fa,U+84fc,U+84ff-8500,U+850c,U+8511,U+8514-8515,U+8517-8518,U+851f,U+8523,U+8525-8526,U+8529,U+852b,U+852d,U+8532,U+8534-8535,U+8538-853a,U+853c,U+8543,U+8545
U+82bc,U+82be,U+82c0-82c2,U+82c4-82c8,U+82ca-82cc,U+82ce,U+82d0,U+82d2-82d3,U+82d5-82d6,U+82d8-82d9,U+82dc-82de,U+82e0-82e4,U+82e7,U+82e9-82eb,U+82ed-82ee,U+82f3-82f4,U+82f7-82f8,U+82fa-8301,U+8306-8308,U+830c-830d,U+830f,U+8311,U+8313-8315,U+8318,U+831a-831b,U+831d,U+8324,U+8327,U+832a,U+832c-832d,U+832f,U+8331-8334,U+833a-833c,U+8340,U+8343-8345,U+8347-8348,U+834a,U+834c,U+834f,U+8351,U+8356,U+8358-835c,U+835e,U+8360,U+8364-8366,U+8368-836a,U+836c-836e,U+8373,U+8378,U+837b-837d,U+837f-8380,U+8382,U+8388,U+838a-838b,U+8392,U+8394,U+8396,U+8398-8399,U+839b-839c,U+83a0,U+83a2-83a3,U+83a8-83aa,U+83ae-83b0,U+83b3-83b4,U+83b6,U+83b8,U+83ba,U+83bc-83bd,U+83bf-83c0,U+83c2
U+8166-8169,U+816b,U+816d,U+8171,U+8173-8174,U+8178,U+817c-817d,U+8182,U+8188,U+8191,U+8198-819b,U+81a0,U+81a3,U+81a5-81a6,U+81a9,U+81b6,U+81ba-81bb,U+81bd,U+81bf,U+81c1,U+81c3,U+81c6,U+81c9-81ca,U+81cc-81cd,U+81d1,U+81d3-81d4,U+81d8,U+81db-81dc,U+81de-81df,U+81e5,U+81e7-81e9,U+81eb-81ec,U+81ee-81ef,U+81f5,U+81f8,U+81fa,U+81fc,U+81fe,U+8200-8202,U+8204,U+8208-820a,U+820e-8210,U+8216-8218,U+821b-821c,U+8221-8224,U+8226-8228,U+822b,U+822d,U+822f,U+8232-8234,U+8237-8238,U+823a-823b,U+823e,U+8244,U+8249,U+824b,U+824f,U+8259-825a,U+825f,U+8266,U+8268,U+826e,U+8271,U+8276-8279,U+827d,U+827f,U+8283-8284,U+8288-828a,U+828d-8291,U+8293-8294,U+8296-8298,U+829f-82a1,U+82a3-82a4,U+82a7-82ab,U+82ae,U+82b0,U+82b2,U+82b4-82b6
U+8016,U+8018-8019,U+801c,U+801e,U+8026-802a,U+8031,U+8034-8035,U+8037,U+8043,U+804b,U+804d,U+8052,U+8056,U+8059,U+805e,U+8061,U+8068-8069,U+806e-8074,U+8076-8078,U+807c-8080,U+8082,U+8084-8085,U+8088,U+808f,U+8093,U+809c,U+809f,U+80ab,U+80ad-80ae,U+80b1,U+80b6-80b8,U+80bc-80bd,U+80c2,U+80c4,U+80ca,U+80cd,U+80d1,U+80d4,U+80d7,U+80d9-80db,U+80dd,U+80e0,U+80e4-80e5,U+80e7-80ed,U+80ef-80f1,U+80f3-80f4,U+80fc,U+8101,U+8104-8105,U+8107-8108,U+810c-810e,U+8112-8115,U+8117-8119,U+811b-811f,U+8121-8130,U+8132-8134,U+8137,U+8139,U+813f-8140,U+8142,U+8146,U+8148,U+814d-814e,U+8151,U+8153,U+8158-815a,U+815e,U+8160
U+7ef0-7ef2,U+7ef6,U+7efa-7efb,U+7efe,U+7f01-7f04,U+7f08,U+7f0a-7f12,U+7f17,U+7f19,U+7f1b-7f1c,U+7f1f,U+7f21-7f23,U+7f25-7f28,U+7f2a-7f33,U+7f35-7f37,U+7f3d,U+7f42,U+7f44-7f45,U+7f4c-7f4d,U+7f52,U+7f54,U+7f58-7f59,U+7f5d,U+7f5f-7f61,U+7f63,U+7f65,U+7f68,U+7f70-7f71,U+7f73-7f75,U+7f77,U+7f79,U+7f7d-7f7e,U+7f85-7f86,U+7f88-7f89,U+7f8b-7f8c,U+7f90-7f91,U+7f94-7f96,U+7f98-7f9b,U+7f9d,U+7f9f,U+7fa3,U+7fa7-7fa9,U+7fac-7fb2,U+7fb4,U+7fb6,U+7fb8,U+7fbc,U+7fbf-7fc0,U+7fc3,U+7fca,U+7fcc,U+7fce,U+7fd2,U+7fd5,U+7fd9-7fdb,U+7fdf,U+7fe3,U+7fe5-7fe7,U+7fe9,U+7feb-7fec,U+7fee-7fef,U+7ff1,U+7ff3-7ff4,U+7ff9-7ffa,U+7ffe,U+8004,U+8006,U+800b,U+800e,U+8011-8012,U+8014
U+7dd2,U+7dd4,U+7dd6-7dd8,U+7dda-7de0,U+7de2-7de6,U+7de8-7ded,U+7def,U+7df1-7df5,U+7df7,U+7df9,U+7dfb-7dfc,U+7dfe-7e02,U+7e04,U+7e08-7e0b,U+7e12,U+7e1b,U+7e1e,U+7e20,U+7e22-7e23,U+7e26,U+7e29,U+7e2b,U+7e2e-7e2f,U+7e31,U+7e37,U+7e39-7e3e,U+7e40,U+7e43-7e44,U+7e46-7e47,U+7e4a-7e4b,U+7e4d-7e4e,U+7e51,U+7e54-7e56,U+7e58-7e5b,U+7e5d-7e5e,U+7e61,U+7e66-7e67,U+7e69-7e6b,U+7e6d,U+7e70,U+7e73,U+7e77,U+7e79,U+7e7b-7e7d,U+7e81-7e82,U+7e8c-7e8d,U+7e8f,U+7e92-7e94,U+7e96,U+7e98,U+7e9a-7e9c,U+7e9e-7e9f,U+7ea1,U+7ea3,U+7ea5,U+7ea8-7ea9,U+7eab,U+7ead-7eae,U+7eb0,U+7ebb,U+7ebe,U+7ec0-7ec2,U+7ec9,U+7ecb-7ecc,U+7ed0,U+7ed4,U+7ed7,U+7edb,U+7ee0-7ee2,U+7ee5-7ee6,U+7ee8,U+7eeb
U+7ce8,U+7cec,U+7cf0,U+7cf5-7cf9,U+7cfc,U+7cfe,U+7d00,U+7d04-7d0b,U+7d0d,U+7d10-7d14,U+7d17-7d19,U+7d1b-7d1f,U+7d21,U+7d24-7d26,U+7d28-7d2a,U+7d2c-7d2e,U+7d30-7d31,U+7d33,U+7d35-7d36,U+7d38-7d3a,U+7d40,U+7d42-7d44,U+7d46,U+7d4b-7d4c,U+7d4f,U+7d51,U+7d54-7d56,U+7d58,U+7d5b-7d5c,U+7d5e,U+7d61-7d63,U+7d66,U+7d68,U+7d6a-7d6c,U+7d6f,U+7d71-7d73,U+7d75-7d77,U+7d79-7d7a,U+7d7e,U+7d81,U+7d84-7d8b,U+7d8d,U+7d8f,U+7d91,U+7d94,U+7d96,U+7d98-7d9a,U+7d9c-7da0,U+7da2,U+7da6,U+7daa-7db1,U+7db4-7db8,U+7dba-7dbf,U+7dc1,U+7dc4,U+7dc7-7dc8,U+7dca-7dcd,U+7dcf,U+7dd1
U+7bd3-7bd4,U+7bd9-7bda,U+7bdd,U+7be0-7be1,U+7be4-7be6,U+7be9-7bea,U+7bef,U+7bf4,U+7bf6,U+7bfc,U+7bfe,U+7c01,U+7c03,U+7c07-7c08,U+7c0a-7c0d,U+7c0f,U+7c11,U+7c15-7c16,U+7c19,U+7c1e-7c21,U+7c23-7c24,U+7c26,U+7c28-7c33,U+7c35,U+7c37-7c3b,U+7c3d-7c3e,U+7c40-7c41,U+7c43,U+7c47-7c48,U+7c4c,U+7c50,U+7c53-7c54,U+7c59,U+7c5f-7c60,U+7c63-7c65,U+7c6c,U+7c6e,U+7c72,U+7c74,U+7c79-7c7a,U+7c7c,U+7c81-7c82,U+7c84-7c85,U+7c88,U+7c8a-7c91,U+7c93-7c96,U+7c99,U+7c9b-7c9e,U+7ca0-7ca2,U+7ca6-7ca9,U+7cac,U+7caf-7cb3,U+7cb5-7cb7,U+7cba-7cbd,U+7cbf-7cc2,U+7cc5,U+7cc7-7cc9,U+7ccc-7ccd,U+7cd7,U+7cdc,U+7cde,U+7ce0,U+7ce4-7ce5,U+7ce7
U+7ae6,U+7af4-7af7,U+7afa-7afb,U+7afd-7b0a,U+7b0c,U+7b0e-7b0f,U+7b13,U+7b15-7b16,U+7b18-7b19,U+7b1e-7b20,U+7b22-7b25,U+7b29-7b2b,U+7b2d-7b2e,U+7b30-7b3b,U+7b3e-7b3f,U+7b41-7b42,U+7b44-7b47,U+7b4a,U+7b4c-7b50,U+7b58,U+7b5a,U+7b5c,U+7b60,U+7b66-7b67,U+7b69,U+7b6c-7b6f,U+7b72-7b76,U+7b7b-7b7d,U+7b7f,U+7b82,U+7b85,U+7b87,U+7b8b-7b96,U+7b98-7b99,U+7b9b-7b9f,U+7ba2-7ba4,U+7ba6-7bac,U+7bae-7bb0,U+7bb4,U+7bb7-7bb9,U+7bbb,U+7bc0-7bc1,U+7bc3-7bc4,U+7bc6,U+7bc8-7bcc,U+7bd1
U+798b-798e,U+7992,U+7994-7995,U+7997-7998,U+799a-799c,U+799f,U+79a3-79a6,U+79a8-79ac,U+79ae-79b1,U+79b3-79b5,U+79b8,U+79ba,U+79bf,U+79c2,U+79c6,U+79c8,U+79cf,U+79d5-79d6,U+79dd-79de,U+79e3,U+79e7-79e8,U+79eb,U+79ed,U+79f4,U+79f7-79f8,U+79fa,U+79fe,U+7a02-7a03,U+7a05,U+7a0a,U+7a14,U+7a17,U+7a19,U+7a1c,U+7a1e-7a1f,U+7a23,U+7a25-7a26,U+7a2c,U+7a2e,U+7a30-7a32,U+7a36-7a37,U+7a39,U+7a3c,U+7a40,U+7a42,U+7a47,U+7a49,U+7a4c-7a4f,U+7a51,U+7a55,U+7a5b,U+7a5d-7a5e,U+7a62-7a63,U+7a66,U+7a68-7a69,U+7a6b,U+7a70,U+7a78,U+7a80,U+7a85-7a88,U+7a8a,U+7a90,U+7a93-7a96,U+7a98,U+7a9b-7a9c,U+7a9e,U+7aa0-7aa1,U+7aa3,U+7aa8-7aaa,U+7aac-7ab0,U+7ab3,U+7ab8,U+7aba,U+7abd-7abf,U+7ac4-7ac5,U+7ac7-7ac8,U+7aca,U+7ad1-7ad2,U+7ada-7add,U+7ae1,U+7ae4
U+784c,U+784e-7854,U+7856-7857,U+7859-785a,U+7865,U+7869-786a,U+786d,U+786f,U+7876-7877,U+787c,U+787e-787f,U+7881,U+7887-7889,U+7893-7894,U+7898-789e,U+78a1,U+78a3,U+78a5,U+78a9,U+78ad,U+78b2,U+78b4,U+78b6,U+78b9-78ba,U+78bc,U+78bf,U+78c3,U+78c9,U+78cb,U+78d0-78d2,U+78d4,U+78d9-78da,U+78dc,U+78de,U+78e1,U+78e5-78e6,U+78ea,U+78ec,U+78ef,U+78f1-78f2,U+78f4,U+78fa-78fb,U+78fe,U+7901-7902,U+7905,U+7907,U+7909,U+790b-790c,U+790e,U+7910,U+7913,U+7919-791b,U+791e-791f,U+7921,U+7924,U+7926,U+792a-792b,U+7934,U+7936,U+7939,U+793b,U+793d,U+7940,U+7942-7943,U+7945-7947,U+7949-794a,U+794c,U+794e-7951,U+7953-7955,U+7957-795a,U+795c,U+795f-7960,U+7962,U+7964,U+7966-7967,U+7969,U+796b,U+796f,U+7972,U+7974,U+7979,U+797b-797c,U+797e-7980,U+7982,U+7986-7987,U+7989-798a
U+7722,U+7726,U+7728,U+772b-7730,U+7732-7736,U+7739-773a,U+773d-773f,U+7743,U+7746-7747,U+774c-774f,U+7751-7752,U+7758-775a,U+775c-775e,U+7762,U+7765-7766,U+7768-776a,U+776c-776d,U+7771-7772,U+777a,U+777c-777e,U+7780,U+7785,U+7787,U+778b-778d,U+778f-7791,U+7793,U+779e-77a0,U+77a2,U+77a5,U+77ad,U+77af,U+77b4-77b7,U+77bd-77c0,U+77c2,U+77c5,U+77c7,U+77cd,U+77d6-77d7,U+77d9-77da,U+77dd-77de,U+77e7,U+77ea,U+77ec,U+77ef,U+77f8,U+77fb,U+77fd-77fe,U+7800,U+7803,U+7806,U+7809,U+780f-7812,U+7815,U+7817-7818,U+781a-781f,U+7821-7823,U+7825-7827,U+7829,U+782b-7830,U+7832-7833,U+7835,U+7837,U+7839-783c,U+783e,U+7841-7844,U+7847-7849,U+784b
U+7613-7619,U+761b-761d,U+761f-7622,U+7625,U+7627-762a,U+762e-7630,U+7632-7635,U+7638-763a,U+763c-763d,U+763f-7640,U+7642-7643,U+7647-7648,U+764d-764e,U+7652,U+7654,U+7658,U+765a,U+765c,U+765e-765f,U+7661-7663,U+7665,U+7669,U+766c,U+766e-766f,U+7671-7673,U+7675-7676,U+7678-767a,U+767f,U+7681,U+7683,U+7688,U+768a-768c,U+768e,U+7690-7692,U+7695,U+7698,U+769a-769b,U+769d-76a0,U+76a2,U+76a4-76a7,U+76ab-76ac,U+76af-76b0,U+76b2,U+76b4-76b5,U+76ba-76bb,U+76bf,U+76c2-76c3,U+76c5,U+76c9,U+76cc-76ce,U+76dc-76de,U+76e1-76ea,U+76f1,U+76f9-76fb,U+76fd,U+76ff-7700,U+7703-7704,U+7707-7708,U+770c-770f,U+7712,U+7714,U+7716,U+7719-771b,U+771e,U+7721
U+750d,U+750f,U+7511,U+7513,U+7515,U+7517,U+7519,U+7521-7527,U+752a,U+752c-752d,U+752f,U+7534,U+7536,U+753a,U+753e,U+7540,U+7544,U+7547-754b,U+754d-754e,U+7550-7553,U+7556-7557,U+755a-755b,U+755d-755e,U+7560,U+7562,U+7564,U+7566-7568,U+756b-756c,U+756f-7573,U+7575,U+7579-757c,U+757e-757f,U+7581-7584,U+7587,U+7589-758e,U+7590,U+7592,U+7594,U+7596,U+7599-759a,U+759d,U+759f-75a0,U+75a3,U+75a5,U+75a8,U+75ac-75ad,U+75b0-75b1,U+75b3-75b5,U+75b8,U+75bd,U+75c1-75c4,U+75c8-75ca,U+75cc-75cd,U+75d4,U+75d6,U+75d9,U+75de,U+75e0,U+75e2-75e4,U+75e6-75ea,U+75f1-75f3,U+75f7,U+75f9-75fa,U+75fc,U+75fe-7601,U+7603,U+7605-7606,U+7608-760e,U+7610-7612
U+73f0,U+73f2,U+73f4-73f5,U+73f7,U+73f9-73fa,U+73fc-73fd,U+73ff-7402,U+7404,U+7407-7408,U+740a-740f,U+7418,U+741a-741c,U+741e,U+7424-7425,U+7428-7429,U+742c-7430,U+7432,U+7435-7436,U+7438-743b,U+743e-7441,U+7443-7446,U+7448,U+744a-744b,U+7452,U+7457,U+745b,U+745d,U+7460,U+7462-7465,U+7467-746a,U+746d,U+746f,U+7471,U+7473-7474,U+7477,U+747a,U+747e,U+7481-7482,U+7484,U+7486,U+7488-748b,U+748e-748f,U+7493,U+7498,U+749a,U+749c-74a0,U+74a3,U+74a6,U+74a9-74aa,U+74ae,U+74b0-74b2,U+74b6,U+74b8-74ba,U+74bd,U+74bf,U+74c1,U+74c3,U+74c5,U+74c8,U+74ca,U+74cc,U+74cf,U+74d1-74d2,U+74d4-74d5,U+74d8-74db,U+74de-74e0,U+74e2,U+74e4-74e5,U+74e7-74e9,U+74ee-74ef,U+74f4,U+74ff,U+7501,U+7503,U+7505,U+7508
U+72e6,U+72e8,U+72ef-72f0,U+72f2-72f4,U+72f6-72f7,U+72f9-72fb,U+72fd,U+7300-7304,U+7307,U+730a-730c,U+7313-7317,U+731d-7322,U+7327,U+7329,U+732c-732d,U+7330-7331,U+7333,U+7335-7337,U+7339,U+733d-733e,U+7340,U+7342,U+7344-7345,U+734a,U+734d-7350,U+7352,U+7355,U+7357,U+7359,U+735f-7360,U+7362-7363,U+7365,U+7368,U+736c-736d,U+736f-7370,U+7372,U+7374-7376,U+7378,U+737a-737b,U+737d-737e,U+7382-7383,U+7386,U+7388,U+738a,U+738c-7393,U+7395,U+7397-739a,U+739c,U+739e,U+73a0-73a3,U+73a5-73a8,U+73aa,U+73ad,U+73b1,U+73b3,U+73b6-73b7,U+73b9,U+73c2,U+73c5-73c9,U+73cc,U+73ce-73d0,U+73d2,U+73d6,U+73d9,U+73db-73de,U+73e3,U+73e5-73ea,U+73ee-73ef
U+71a8,U+71af,U+71b1-71bc,U+71be,U+71c1-71c2,U+71c4,U+71c8-71cb,U+71ce-71d0,U+71d2,U+71d4,U+71d9-71da,U+71dc,U+71df-71e0,U+71e6-71e8,U+71ea,U+71ed-71ee,U+71f4,U+71f6,U+71f9,U+71fb-71fc,U+71ff-7200,U+7207,U+720c-720d,U+7210,U+7216,U+721a-721e,U+7223,U+7228,U+722b,U+722d-722e,U+7230,U+7232,U+723a-723c,U+723e-7242,U+7246,U+724b,U+724d-724e,U+7252,U+7256,U+7258,U+725a,U+725c-725d,U+7260,U+7264-7266,U+726a,U+726c,U+726e-726f,U+7271,U+7273-7274,U+7278,U+727b,U+727d-727e,U+7281-7282,U+7284,U+7287,U+728a,U+728d,U+728f,U+7292,U+729b,U+729f-72a0,U+72a7,U+72ad-72ae,U+72b0-72b5,U+72b7-72b8,U+72ba-72be,U+72c0-72c1,U+72c3,U+72c5-72c6,U+72c8,U+72cc-72ce,U+72d2,U+72d6,U+72db,U+72dd-72df,U+72e1,U+72e5
U+700b,U+700d,U+7015,U+7018,U+701b,U+701d-701f,U+7023,U+7026-7028,U+702c,U+702e-7030,U+7035,U+7037,U+7039-703a,U+703c-703e,U+7044,U+7049-704b,U+704f,U+7051,U+7058,U+705a,U+705c-705e,U+7061,U+7064,U+7066,U+706c,U+707d,U+7080-7081,U+7085-7086,U+708a,U+708f,U+7091,U+7094-7095,U+7098-7099,U+709c-709d,U+709f,U+70a4,U+70a9-70aa,U+70af-70b2,U+70b4-70b7,U+70bb,U+70c0,U+70c3,U+70c7,U+70cb,U+70ce-70cf,U+70d4,U+70d9-70da,U+70dc-70dd,U+70e0,U+70e9,U+70ec,U+70f7,U+70fa,U+70fd,U+70ff,U+7104,U+7108-7109,U+710c,U+7110,U+7113-7114,U+7116-7118,U+711c,U+711e,U+7120,U+712e-712f,U+7131,U+713c,U+7142,U+7144-7147,U+7149-714b,U+7150,U+7152,U+7155-7156,U+7159-715a,U+715c,U+7161,U+7165-7166,U+7168-7169,U+716d,U+7173-7174,U+7176,U+7178,U+717a,U+717d,U+717f-7180,U+7184,U+7186-7188,U+7192,U+7198,U+719c,U+71a0,U+71a4-71a5
U+6ed9,U+6edb,U+6edd,U+6edf-6ee0,U+6ee2,U+6ee6,U+6eea,U+6eec,U+6eee-6eef,U+6ef2-6ef3,U+6ef7-6efa,U+6efe,U+6f01,U+6f03,U+6f08-6f09,U+6f15-6f16,U+6f19,U+6f22-6f25,U+6f28-6f2a,U+6f2c-6f2d,U+6f2f,U+6f32,U+6f36-6f38,U+6f3f,U+6f43-6f46,U+6f48,U+6f4b,U+6f4e-6f4f,U+6f51,U+6f54-6f57,U+6f59-6f5b,U+6f5e-6f5f,U+6f61,U+6f64-6f67,U+6f69-6f6c,U+6f6f-6f72,U+6f74-6f76,U+6f78-6f7e,U+6f80-6f83,U+6f86,U+6f89,U+6f8b-6f8d,U+6f90,U+6f92,U+6f94,U+6f97-6f98,U+6f9b,U+6fa3-6fa5,U+6fa7,U+6faa,U+6faf,U+6fb1,U+6fb4,U+6fb6,U+6fb9,U+6fc1-6fcb,U+6fd1-6fd3,U+6fd5,U+6fdb,U+6fde-6fe1,U+6fe4,U+6fe9,U+6feb-6fec,U+6fee-6ff1,U+6ffa,U+6ffe,U+7005-7006,U+7009
U+6dc3,U+6dc5-6dc6,U+6dc9,U+6dcc,U+6dcf,U+6dd2-6dd3,U+6dd6,U+6dd9-6dde,U+6de0,U+6de4,U+6de6,U+6de8-6dea,U+6dec,U+6def-6df0,U+6df5-6df6,U+6df8,U+6dfa,U+6dfc,U+6e03-6e04,U+6e07-6e09,U+6e0b-6e0c,U+6e0e,U+6e11,U+6e13,U+6e15-6e16,U+6e19-6e1b,U+6e1e-6e1f,U+6e22,U+6e25-6e27,U+6e2b-6e2c,U+6e36-6e37,U+6e39-6e3a,U+6e3c-6e41,U+6e44-6e45,U+6e47,U+6e49-6e4b,U+6e4d-6e4e,U+6e51,U+6e53-6e55,U+6e5c-6e5f,U+6e61-6e63,U+6e65-6e67,U+6e6a-6e6b,U+6e6d-6e70,U+6e72-6e74,U+6e76-6e78,U+6e7c,U+6e80-6e82,U+6e86-6e87,U+6e89,U+6e8d,U+6e8f,U+6e96,U+6e98,U+6e9d-6e9f,U+6ea1,U+6ea5-6ea7,U+6eab,U+6eb1-6eb2,U+6eb4,U+6eb7,U+6ebb-6ebd,U+6ebf-6ec6,U+6ec8-6ec9,U+6ecc,U+6ecf-6ed0,U+6ed3-6ed4,U+6ed7-6ed8
U+6cb1-6cb2,U+6cb4-6cb5,U+6cb7,U+6cba,U+6cbc-6cbd,U+6cc1-6cc3,U+6cc5-6cc7,U+6cd0-6cd4,U+6cd6-6cd7,U+6cd9-6cda,U+6cde-6ce0,U+6ce4,U+6ce6,U+6ce9,U+6ceb-6cef,U+6cf1-6cf2,U+6cf6-6cf7,U+6cfa,U+6cfe,U+6d03-6d05,U+6d07-6d08,U+6d0a,U+6d0c,U+6d0e-6d11,U+6d13-6d14,U+6d16,U+6d18-6d1a,U+6d1c,U+6d1f,U+6d22-6d23,U+6d26-6d29,U+6d2b,U+6d2e-6d30,U+6d33,U+6d35-6d36,U+6d38-6d3a,U+6d3c,U+6d3f,U+6d42-6d44,U+6d48-6d49,U+6d4d,U+6d50,U+6d52,U+6d54,U+6d56-6d58,U+6d5a-6d5c,U+6d5e,U+6d60-6d61,U+6d63-6d65,U+6d67,U+6d6c-6d6d,U+6d6f,U+6d75,U+6d7b-6d7d,U+6d87,U+6d8a,U+6d8e,U+6d90-6d9a,U+6d9c-6da0,U+6da2-6da3,U+6da7,U+6daa-6dac,U+6dae,U+6db3-6db4,U+6db6,U+6db8,U+6dbc,U+6dbf,U+6dc2
U+6b83-6b86,U+6b89,U+6b8d,U+6b91-6b93,U+6b95,U+6b97-6b98,U+6b9a-6b9b,U+6b9e,U+6ba1-6ba4,U+6ba9-6baa,U+6bad,U+6baf-6bb0,U+6bb2-6bb3,U+6bba-6bbd,U+6bc0,U+6bc2,U+6bc6,U+6bca-6bcc,U+6bce,U+6bd0-6bd1,U+6bd3,U+6bd6-6bd8,U+6bda,U+6be1,U+6be6,U+6bec,U+6bf1,U+6bf3-6bf5,U+6bf9,U+6bfd,U+6c05-6c08,U+6c0d,U+6c10,U+6c15-6c1a,U+6c21,U+6c23-6c26,U+6c29-6c2d,U+6c30-6c33,U+6c35-6c37,U+6c39-6c3a,U+6c3c-6c3f,U+6c46,U+6c4a-6c4c,U+6c4e-6c50,U+6c54,U+6c56,U+6c59-6c5c,U+6c5e,U+6c63,U+6c67-6c69,U+6c6b,U+6c6d,U+6c6f,U+6c72-6c74,U+6c78-6c7a,U+6c7c,U+6c84-6c87,U+6c8b-6c8c,U+6c8f,U+6c91,U+6c93-6c96,U+6c98,U+6c9a,U+6c9d,U+6ca2-6ca4,U+6ca8-6ca9,U+6cac-6cae
U+69fe-6a01,U+6a06,U+6a09,U+6a0b,U+6a11,U+6a13,U+6a17-6a19,U+6a1b,U+6a1e,U+6a23,U+6a28-6a29,U+6a2b,U+6a2f-6a30,U+6a35,U+6a38-6a40,U+6a46-6a48,U+6a4a-6a4b,U+6a4e,U+6a50,U+6a52,U+6a5b,U+6a5e,U+6a62,U+6a65-6a67,U+6a6b,U+6a79,U+6a7c,U+6a7e-6a7f,U+6a84,U+6a86,U+6a8e,U+6a90-6a91,U+6a94,U+6a97,U+6a9c,U+6a9e,U+6aa0,U+6aa2,U+6aa4,U+6aa9,U+6aab,U+6aae-6ab0,U+6ab2-6ab3,U+6ab5,U+6ab7-6ab8,U+6aba-6abb,U+6abd,U+6abf,U+6ac2-6ac4,U+6ac6,U+6ac8,U+6acc,U+6ace,U+6ad2-6ad3,U+6ad8-6adc,U+6adf-6ae0,U+6ae4-6ae5,U+6ae7-6ae8,U+6afb,U+6b04-6b05,U+6b0d-6b13,U+6b16-6b17,U+6b19,U+6b24-6b25,U+6b2c,U+6b37-6b39,U+6b3b,U+6b3d,U+6b43,U+6b46,U+6b4e,U+6b50,U+6b53-6b54,U+6b58-6b59,U+6b5b,U+6b60,U+6b69,U+6b6d,U+6b6f-6b70,U+6b73-6b74,U+6b77-6b7a,U+6b80-6b82
U+68d3,U+68d7,U+68dd,U+68df,U+68e1,U+68e3-68e4,U+68e6-68ed,U+68ef-68f0,U+68f2,U+68f4,U+68f6-68f7,U+68f9,U+68fb-68fd,U+68ff-6902,U+6906-6908,U+690b,U+6910,U+691a-691c,U+691f-6920,U+6924-6925,U+692a,U+692d,U+6934,U+6939,U+693c-6945,U+694a-694b,U+6952-6954,U+6957,U+6959,U+695b,U+695d,U+695f,U+6962-6964,U+6966,U+6968-696c,U+696e-696f,U+6971,U+6973-6974,U+6978-6979,U+697d,U+697f-6980,U+6985,U+6987-698a,U+698d-698e,U+6994-6999,U+699b,U+69a3-69a4,U+69a6-69a7,U+69ab,U+69ad-69ae,U+69b1,U+69b7,U+69bb-69bc,U+69c1,U+69c3-69c5,U+69c7,U+69ca-69ce,U+69d0-69d1,U+69d3-69d4,U+69d7-69da,U+69e0,U+69e4,U+69e6,U+69ec-69ed,U+69f1-69f3,U+69f8,U+69fa-69fc
U+678b-678d,U+678f,U+6792-6793,U+6796,U+6798,U+679e-67a1,U+67a5,U+67a7-67a9,U+67ac-67ad,U+67b0-67b1,U+67b3,U+67b5,U+67b7,U+67b9,U+67bb-67bc,U+67c0-67c1,U+67c3,U+67c5-67ca,U+67d1-67d2,U+67d7-67d9,U+67dd-67df,U+67e2-67e4,U+67e6-67e9,U+67f0,U+67f5,U+67f7-67f8,U+67fa-67fb,U+67fd-67fe,U+6800-6801,U+6803-6804,U+6806,U+6809-680a,U+680c,U+680e,U+6812,U+681d-681f,U+6822,U+6824-6829,U+682b-682d,U+6831-6835,U+683b,U+683e,U+6840-6841,U+6844-6845,U+6849,U+684e,U+6853,U+6855-6856,U+685c-685d,U+685f-6862,U+6864,U+6866-6868,U+686b,U+686f,U+6872,U+6874,U+6877,U+687f,U+6883,U+6886,U+688f,U+689b,U+689f-68a0,U+68a2-68a3,U+68b1,U+68b6,U+68b9-68ba,U+68bc-68bf,U+68c1-68c4,U+68c6,U+68c8,U+68ca,U+68cc,U+68d0-68d1
U+6631,U+6633-6634,U+6636,U+663a-663b,U+663d,U+6641,U+6644-6645,U+6649,U+664c,U+664f,U+6654,U+6659,U+665b,U+665d-665e,U+6660-6667,U+6669,U+666b-666c,U+6671,U+6673,U+6677-6679,U+667c,U+6680-6681,U+6684-6685,U+6688-6689,U+668b-668e,U+6690,U+6692,U+6695,U+6698,U+669a,U+669d,U+669f-66a0,U+66a2-66a3,U+66a6,U+66aa-66ab,U+66b1-66b2,U+66b5,U+66b8-66b9,U+66bb,U+66be,U+66c1,U+66c6-66c9,U+66cc,U+66d5-66d8,U+66da-66dc,U+66de-66e2,U+66e8-66ea,U+66ec,U+66f1,U+66f3,U+66f7,U+66fa,U+66fd,U+6702,U+6705,U+670a,U+670f-6710,U+6713,U+6715,U+6719,U+6722-6723,U+6725-6727,U+6729,U+672d-672e,U+6732-6733,U+6736,U+6739,U+673b,U+673f,U+6744,U+6748,U+674c-674d,U+6753,U+6755,U+6762,U+6767,U+6769-676c,U+676e,U+6772-6773,U+6775,U+6777,U+677a-677d,U+6782-6783,U+6787,U+678a
U+64f1-64f2,U+64f4,U+64f7-64f8,U+64fa,U+64fc,U+64fe-64ff,U+6503,U+6509,U+650f,U+6514,U+6518,U+651c-651e,U+6522-6525,U+652a-652c,U+652e,U+6530-6532,U+6534-6535,U+6537-6538,U+653a,U+653c-653d,U+6542,U+6549-654b,U+654d-654e,U+6553-6555,U+6557-6558,U+655d,U+6564,U+6569,U+656b,U+656d-656f,U+6571,U+6573,U+6575-6576,U+6578-657e,U+6581-6583,U+6585-6586,U+6589,U+658e-658f,U+6592-6593,U+6595-6596,U+659b,U+659d,U+659f-65a1,U+65a3,U+65ab-65ac,U+65b2,U+65b6-65b7,U+65ba-65bb,U+65be-65c0,U+65c2-65c4,U+65c6-65c8,U+65cc,U+65ce,U+65d0,U+65d2-65d3,U+65d6,U+65db,U+65dd,U+65e1,U+65e3,U+65ee-65f0,U+65f3-65f5,U+65f8,U+65fb-65fc,U+65fe-6600,U+6603,U+6607,U+6609,U+660b,U+6610-6611,U+6619-661a,U+661c-661e,U+6621,U+6624,U+6626,U+662a-662c,U+662e,U+6630
U+63b8-63bc,U+63be,U+63c0,U+63c3-63c4,U+63c6,U+63c8,U+63cd-63ce,U+63d1,U+63d6,U+63da-63db,U+63de,U+63e0,U+63e3,U+63e9-63ea,U+63ee,U+63f2,U+63f5-63fa,U+63fc,U+63fe-6400,U+6406,U+640b-640d,U+6410,U+6414,U+6416-6417,U+641b,U+6420-6423,U+6425-6428,U+642a,U+6431-6432,U+6434-6437,U+643d-6442,U+6445,U+6448,U+6450-6452,U+645b-645f,U+6462,U+6465,U+6468,U+646d,U+646f-6471,U+6473,U+6477,U+6479-647d,U+6482-6485,U+6487-6488,U+648c,U+6490,U+6493,U+6496-649a,U+649d,U+64a0,U+64a5,U+64ab-64ac,U+64b1-64b7,U+64b9-64bb,U+64be-64c1,U+64c4,U+64c7,U+64c9-64cb,U+64d0,U+64d4,U+64d7-64d8,U+64da,U+64de,U+64e0-64e2,U+64e4,U+64e9,U+64ec,U+64f0
U+622c,U+622e-6230,U+6232,U+6238,U+623b,U+623d-623e,U+6243,U+6246,U+6248-6249,U+624c,U+6255,U+6259,U+625e,U+6260-6261,U+6265-6266,U+626a,U+6271,U+627a,U+627c-627d,U+6283,U+6286,U+6289,U+628e,U+6294,U+629c,U+629e-629f,U+62a1,U+62a8,U+62ba-62bb,U+62bf,U+62c2,U+62c4,U+62c8,U+62ca-62cb,U+62cf,U+62d1,U+62d7,U+62d9-62da,U+62dd,U+62e0-62e1,U+62e3-62e4,U+62e7,U+62eb,U+62ee,U+62f0,U+62f4-62f6,U+6308,U+630a-630e,U+6310,U+6312-6313,U+6317,U+6319,U+631b,U+631d-631f,U+6322,U+6326,U+6329,U+6331-6332,U+6334-6337,U+6339,U+633b-633c,U+633e-6340,U+6343,U+6347,U+634b-634e,U+6354,U+635c-635d,U+6368-6369,U+636d,U+636f-6372,U+6376,U+637a-637b,U+637d,U+6382-6383,U+6387,U+638a-638b,U+638d-638e,U+6391,U+6393-6397,U+6399,U+639b,U+639e-639f,U+63a1,U+63a3-63a4,U+63ac-63ae,U+63b1-63b5
U+60ed-60ee,U+60f0-60f1,U+60f4,U+60f6,U+60fa,U+6100,U+6106,U+610d-610e,U+6112,U+6114-6115,U+6119,U+611c,U+6120,U+6122-6123,U+6126,U+6128-6130,U+6136-6137,U+613a,U+613d-613e,U+6144,U+6146-6147,U+614a-614b,U+6151,U+6153,U+6158,U+615a,U+615c-615d,U+615f,U+6161,U+6163-6165,U+616b-616c,U+616e,U+6171,U+6173-6177,U+617e,U+6182,U+6187,U+618a,U+618d-618e,U+6190-6191,U+6194,U+6199-619a,U+619c,U+619f,U+61a1,U+61a3-61a4,U+61a7-61a9,U+61ab-61ad,U+61b2-61b3,U+61b5-61b7,U+61ba-61bb,U+61bf,U+61c3-61c4,U+61c6-61c7,U+61c9-61cb,U+61d0-61d1,U+61d3-61d4,U+61d7,U+61da,U+61df-61e1,U+61e6,U+61ee,U+61f0,U+61f2,U+61f6-61f8,U+61fa,U+61fc-61fe,U+6200,U+6206-6207,U+6209,U+620b,U+620d-620e,U+6213-6215,U+6217,U+6219,U+621b-6223,U+6225-6226
U+5fc4,U+5fc9,U+5fcb,U+5fce-5fd6,U+5fda-5fde,U+5fe1-5fe2,U+5fe4-5fe5,U+5fea,U+5fed-5fee,U+5ff1-5ff3,U+5ff6,U+5ff8,U+5ffb,U+5ffe-5fff,U+6002-6006,U+600a,U+600d,U+600f,U+6014,U+6019,U+601b,U+6020,U+6023,U+6026,U+6029,U+602b,U+602e-602f,U+6031,U+6033,U+6035,U+6039,U+603f,U+6041-6043,U+6046,U+604f,U+6053-6054,U+6058-605b,U+605d-605e,U+6060,U+6063,U+6065,U+6067,U+606a-606c,U+6075,U+6078-6079,U+607b,U+607d,U+607f,U+6083,U+6085-6087,U+608a,U+608c,U+608e-608f,U+6092-6093,U+6095-6097,U+609b-609d,U+60a2,U+60a7,U+60a9-60ab,U+60ad,U+60af-60b1,U+60b3-60b6,U+60b8,U+60bb,U+60bd-60be,U+60c0-60c3,U+60c6-60c9,U+60cb,U+60ce,U+60d3-60d4,U+60d7-60db,U+60dd,U+60e1-60e4,U+60e6,U+60ea,U+60ec
U+5e98,U+5e9b,U+5e9d,U+5ea0-5ea5,U+5ea8,U+5eab,U+5eaf,U+5eb3,U+5eb5-5eb6,U+5eb9,U+5ebe,U+5ec1-5ec3,U+5ec6,U+5ec8,U+5ecb-5ecc,U+5ed1-5ed2,U+5ed4,U+5ed9-5edb,U+5edd,U+5edf-5ee0,U+5ee2-5ee3,U+5ee8,U+5eea,U+5eec,U+5eef-5ef0,U+5ef3-5ef4,U+5ef8,U+5efb-5efc,U+5efe-5eff,U+5f01,U+5f07,U+5f0b-5f0e,U+5f10-5f12,U+5f14,U+5f1a,U+5f22,U+5f28-5f29,U+5f2c-5f2d,U+5f35-5f36,U+5f38,U+5f3b-5f43,U+5f45-5f4a,U+5f4c-5f4e,U+5f50,U+5f54,U+5f56-5f59,U+5f5b-5f5f,U+5f61,U+5f63,U+5f65,U+5f67-5f68,U+5f6b,U+5f6e-5f6f,U+5f72-5f78,U+5f7a,U+5f7e-5f7f,U+5f82-5f83,U+5f87,U+5f89-5f8a,U+5f8d,U+5f91,U+5f93,U+5f95,U+5f98-5f99,U+5f9c,U+5f9e,U+5fa0,U+5fa6-5fa9,U+5fac-5fad,U+5faf,U+5fb3-5fb5,U+5fb9,U+5fbc
U+5d26-5d27,U+5d2e-5d34,U+5d3c-5d3e,U+5d41-5d44,U+5d46-5d48,U+5d4a-5d4b,U+5d4e,U+5d50,U+5d52,U+5d55-5d58,U+5d5a-5d5d,U+5d68-5d69,U+5d6b-5d6c,U+5d6f,U+5d74,U+5d7f,U+5d82-5d89,U+5d8b-5d8c,U+5d8f,U+5d92-5d93,U+5d99,U+5d9d,U+5db2,U+5db6-5db7,U+5dba,U+5dbc-5dbd,U+5dc2-5dc3,U+5dc6-5dc7,U+5dc9,U+5dcc,U+5dd2,U+5dd4,U+5dd6-5dd8,U+5ddb-5ddc,U+5de3,U+5ded,U+5def,U+5df3,U+5df6,U+5dfa-5dfd,U+5dff-5e00,U+5e07,U+5e0f,U+5e11,U+5e13-5e14,U+5e19-5e1b,U+5e22,U+5e25,U+5e28,U+5e2a,U+5e2f-5e31,U+5e33-5e34,U+5e36,U+5e39-5e3c,U+5e3e,U+5e40,U+5e44,U+5e46-5e48,U+5e4c,U+5e4f,U+5e53-5e54,U+5e57,U+5e59,U+5e5b,U+5e5e-5e5f,U+5e61,U+5e63,U+5e6a-5e6b,U+5e75,U+5e77,U+5e79-5e7a,U+5e7e,U+5e80-5e81,U+5e83,U+5e85,U+5e87,U+5e8b,U+5e91-5e92,U+5e96
U+5bec,U+5bee-5bf0,U+5bf2-5bf3,U+5bf5-5bf6,U+5bfe,U+5c02-5c03,U+5c05,U+5c07-5c09,U+5c0b-5c0c,U+5c0e,U+5c10,U+5c12-5c13,U+5c15,U+5c17,U+5c19,U+5c1b-5c1c,U+5c1e-5c1f,U+5c22,U+5c25,U+5c28,U+5c2a-5c2b,U+5c2f-5c30,U+5c37,U+5c3b,U+5c43-5c44,U+5c46-5c47,U+5c4d,U+5c50,U+5c59,U+5c5b-5c5c,U+5c62-5c64,U+5c66,U+5c6c,U+5c6e,U+5c74,U+5c78-5c7e,U+5c80,U+5c83-5c84,U+5c88,U+5c8b-5c8d,U+5c91,U+5c94-5c96,U+5c98-5c99,U+5c9c,U+5c9e,U+5ca1-5ca3,U+5cab-5cac,U+5cb1,U+5cb5,U+5cb7,U+5cba,U+5cbd-5cbf,U+5cc1,U+5cc3-5cc4,U+5cc7,U+5ccb,U+5cd2,U+5cd8-5cd9,U+5cdf-5ce0,U+5ce3-5ce6,U+5ce8-5cea,U+5ced,U+5cef,U+5cf3-5cf4,U+5cf6,U+5cf8,U+5cfd,U+5d00-5d04,U+5d06,U+5d08,U+5d0b-5d0d,U+5d0f-5d13,U+5d15,U+5d17-5d1a,U+5d1d-5d22,U+5d24-5d25
U+5aa0,U+5aa3-5aa4,U+5aaa,U+5aae-5aaf,U+5ab1-5ab2,U+5ab4-5ab5,U+5ab7-5aba,U+5abd-5abf,U+5ac3-5ac4,U+5ac6-5ac8,U+5aca-5acb,U+5acd,U+5acf-5ad2,U+5ad4,U+5ad8-5ada,U+5adc,U+5adf-5ae2,U+5ae4,U+5ae6,U+5ae8,U+5aea-5aed,U+5af0-5af3,U+5af5,U+5af9-5afb,U+5afd,U+5b01,U+5b05,U+5b08,U+5b0b-5b0c,U+5b11,U+5b16-5b17,U+5b1b,U+5b21-5b22,U+5b24,U+5b27-5b2e,U+5b30,U+5b32,U+5b34,U+5b36-5b38,U+5b3e-5b40,U+5b43,U+5b45,U+5b4a-5b4b,U+5b51-5b53,U+5b56,U+5b5a-5b5b,U+5b62,U+5b65,U+5b67,U+5b6a-5b6e,U+5b70-5b71,U+5b73,U+5b7a-5b7b,U+5b7f-5b80,U+5b84,U+5b8d,U+5b91,U+5b93-5b95,U+5b9f,U+5ba5-5ba6,U+5bac,U+5bae,U+5bb8,U+5bc0,U+5bc3,U+5bcb,U+5bd0-5bd1,U+5bd4-5bd8,U+5bda-5bdc,U+5be2,U+5be4-5be5,U+5be7,U+5be9,U+5beb
U+596a,U+596c-596e,U+5977,U+597b-597c,U+5981,U+598f,U+5997-5998,U+599a,U+599c-599d,U+59a0-59a1,U+59a3-59a4,U+59a7,U+59aa-59ad,U+59af,U+59b2-59b3,U+59b5-59b6,U+59b8,U+59ba,U+59bd-59be,U+59c0-59c1,U+59c3-59c4,U+59c7-59ca,U+59cc-59cd,U+59cf,U+59d2,U+59d5-59d6,U+59d8-59d9,U+59db,U+59dd-59e0,U+59e2-59e7,U+59e9-59eb,U+59ee,U+59f1,U+59f3,U+59f5,U+59f7-59f9,U+59fd,U+5a06,U+5a08-5a0a,U+5a0c-5a0d,U+5a11-5a13,U+5a15-5a16,U+5a1a-5a1b,U+5a21-5a23,U+5a2d-5a2f,U+5a32,U+5a38,U+5a3c,U+5a3e-5a45,U+5a47,U+5a4a,U+5a4c-5a4d,U+5a4f-5a51,U+5a53,U+5a55-5a57,U+5a5e,U+5a60,U+5a62,U+5a65-5a67,U+5a6a,U+5a6c-5a6d,U+5a72-5a73,U+5a75-5a76,U+5a79-5a7c,U+5a81-5a84,U+5a8c,U+5a8e,U+5a93,U+5a96-5a97,U+5a9c,U+5a9e
U+5820,U+5822-5823,U+5825-5826,U+582c,U+582f,U+5831,U+583a,U+583d,U+583f-5842,U+5844-5846,U+5848,U+584a,U+584d,U+5852,U+5857,U+5859-585a,U+585c-585d,U+5862,U+5868-5869,U+586c-586d,U+586f-5873,U+5875,U+5879,U+587d-587e,U+5880-5881,U+5888-588a,U+588d,U+5892,U+5896-5898,U+589a,U+589c-589d,U+58a0-58a1,U+58a3,U+58a6,U+58a9,U+58ab-58ae,U+58b0,U+58b3,U+58bb-58bf,U+58c2-58c3,U+58c5-58c8,U+58ca,U+58cc,U+58ce,U+58d1-58d3,U+58d5,U+58d8-58d9,U+58de-58df,U+58e2,U+58e9,U+58ec,U+58ef,U+58f1-58f2,U+58f5,U+58f7-58f8,U+58fa,U+58fd,U+5900,U+5902,U+5906,U+5908-590c,U+590e,U+5910,U+5914,U+5919,U+591b,U+591d-591e,U+5920,U+5922-5925,U+5928,U+592c-592d,U+592f,U+5932,U+5936,U+593c,U+593e,U+5940-5942,U+5944,U+594c-594d,U+5950,U+5953,U+5958,U+595a,U+5961,U+5966-5968
U+56f9,U+56fc,U+56ff-5700,U+5703-5704,U+5709-570a,U+570c-570d,U+570f,U+5712-5713,U+5718-5719,U+571c,U+571e,U+5725,U+5727,U+5729-572a,U+572c,U+572e-572f,U+5734-5735,U+5739,U+573b,U+5741,U+5743,U+5745,U+5749,U+574c-574d,U+575c,U+5763,U+5768-5769,U+576b,U+576d-576e,U+5770,U+5773,U+5775,U+5777,U+577b-577c,U+5785-5786,U+5788,U+578c,U+578e-578f,U+5793-5795,U+5799-57a1,U+57a3-57a4,U+57a6-57aa,U+57ac-57ad,U+57af-57b2,U+57b4-57b6,U+57b8-57b9,U+57bd-57bf,U+57c2,U+57c4-57c8,U+57cc-57cd,U+57cf,U+57d2,U+57d5-57de,U+57e1-57e2,U+57e4-57e5,U+57e7,U+57eb,U+57ed,U+57ef,U+57f4-57f8,U+57fc-57fd,U+5800-5801,U+5803,U+5805,U+5807,U+5809,U+580b-580e,U+5811,U+5814,U+5819,U+581b-581f
U+55f5-55f7,U+55fb,U+55fe,U+5600-5601,U+5605-5606,U+5608,U+560c-560d,U+560f,U+5614,U+5616-5617,U+561a,U+561c,U+561e,U+5621-5625,U+5627,U+5629,U+562b-5630,U+5636,U+5638-563a,U+563c,U+5640-5642,U+5649,U+564c-5650,U+5653-5655,U+5657-565b,U+5660,U+5663-5664,U+5666,U+566b,U+566f-5671,U+5673-567c,U+567e,U+5684-5687,U+568c,U+568e-5693,U+5695,U+5697,U+569b-569c,U+569e-569f,U+56a1-56a2,U+56a4-56a9,U+56ac-56af,U+56b1,U+56b4,U+56b6-56b8,U+56bf,U+56c1-56c3,U+56c9,U+56cd,U+56d1,U+56d4,U+56d6-56d9,U+56dd,U+56df,U+56e1,U+56e3-56e6,U+56e8-56ec,U+56ee-56ef,U+56f1-56f3,U+56f5,U+56f7-56f8
U+550f,U+5511-5514,U+5516-5517,U+5519,U+551b,U+551d-551e,U+5520,U+5522-5523,U+5526-5527,U+552a-552c,U+5530,U+5532-5535,U+5537-5538,U+553b-5541,U+5543-5544,U+5547-5549,U+554b,U+554d,U+5550,U+5553,U+5555-5558,U+555b-555f,U+5567-5569,U+556b-5572,U+5574-5577,U+557b-557c,U+557e-557f,U+5581,U+5583,U+5585-5586,U+5588,U+558b-558c,U+558e-5591,U+5593,U+5599-559a,U+559f,U+55a5-55a6,U+55a8-55ac,U+55ae,U+55b0-55b3,U+55b6,U+55b9-55ba,U+55bc-55be,U+55c4,U+55c6-55c7,U+55c9,U+55cc-55d2,U+55d4-55db,U+55dd-55df,U+55e1,U+55e3-55e6,U+55ea-55ee,U+55f0-55f3
U+53e7-53e9,U+53f1,U+53f4-53f5,U+53fa-5400,U+5402,U+5405-5407,U+540b,U+540f,U+5412,U+5414,U+5416,U+5418-541a,U+541d,U+5420-5423,U+5425,U+5429-542a,U+542d-542e,U+5431-5433,U+5436,U+543d,U+543f,U+5442-5443,U+5449,U+544b-544c,U+544e,U+5451-5454,U+5456,U+5459,U+545b-545c,U+5461,U+5463-5464,U+546a-5472,U+5474,U+5476-5478,U+547a,U+547e-5484,U+5486,U+548a,U+548d-548e,U+5490-5491,U+5494,U+5497-5499,U+549b,U+549d,U+54a1-54a7,U+54a9,U+54ab,U+54ad,U+54b4-54b5,U+54b9,U+54bb,U+54be-54bf,U+54c2-54c3,U+54c9-54cc,U+54cf-54d0,U+54d3,U+54d5-54d6,U+54d9-54da,U+54dc-54de,U+54e2,U+54e7,U+54f3-54f4,U+54f8-54f9,U+54fd-54ff,U+5501,U+5504-5506,U+550c-550e
U+5289,U+528b,U+528d,U+528f,U+5291-5293,U+529a,U+52a2,U+52a6-52a7,U+52ac-52ad,U+52af,U+52b4-52b5,U+52b9,U+52bb-52bc,U+52be,U+52c1,U+52c5,U+52ca,U+52cd,U+52d0,U+52d6-52d7,U+52d9,U+52db,U+52dd-52de,U+52e0,U+52e2-52e3,U+52e5,U+52e7-52f0,U+52f2-52f3,U+52f5-52f9,U+52fb-52fc,U+5302,U+5304,U+530b,U+530d,U+530f-5310,U+5315,U+531a,U+531c-531d,U+5321,U+5323,U+5326,U+532e-5331,U+5338,U+533c-533e,U+5344-5345,U+534b-534d,U+5350,U+5354,U+5358,U+535d-535f,U+5363,U+5368-5369,U+536c,U+536e-536f,U+5372,U+5379-537b,U+537d,U+538d-538e,U+5390,U+5393-5394,U+5396,U+539b-539d,U+53a0-53a1,U+53a3-53a5,U+53a9,U+53ad-53ae,U+53b0,U+53b2-53b3,U+53b5-53b8,U+53bc,U+53be,U+53c1,U+53c3-53c7,U+53ce-53cf,U+53d2-53d3,U+53d5,U+53da,U+53de-53df,U+53e1-53e2
U+5104,U+5106-5107,U+5109-510b,U+510d,U+510f-5110,U+5113,U+5115,U+5117-5118,U+511a-511c,U+511e-511f,U+5121,U+5128,U+512b-512d,U+5131-5135,U+5137-5139,U+513c,U+5140,U+5142,U+5147,U+514c,U+514e-5150,U+5155-5158,U+5162,U+5169,U+5172,U+517f,U+5181-5184,U+5186-5187,U+518b,U+518f,U+5191,U+5195-5197,U+519a,U+51a2-51a3,U+51a6-51ab,U+51ad-51ae,U+51b1,U+51b4,U+51bc-51bd,U+51bf,U+51c3,U+51c7-51c8,U+51ca-51cb,U+51cd-51ce,U+51d4,U+51d6,U+51db-51dc,U+51e6,U+51e8-51eb,U+51f1,U+51f5,U+51fc,U+51ff,U+5202,U+5205,U+5208,U+520b,U+520d-520e,U+5215-5216,U+5228,U+522a,U+522c-522d,U+5233,U+523c-523d,U+523f-5240,U+5245,U+5247,U+5249,U+524b-524c,U+524e,U+5250,U+525b-525f,U+5261,U+5263-5264,U+5270,U+5273,U+5275,U+5277,U+527d,U+527f,U+5281-5285,U+5287
U+4fd1,U+4fd3,U+4fda-4fdc,U+4fdf-4fe0,U+4fe2-4fe4,U+4fe6,U+4fe8,U+4feb-4fed,U+4ff3,U+4ff5-4ff6,U+4ff8,U+4ffe,U+5001,U+5005-5006,U+5009,U+500c,U+500f,U+5013-5018,U+501b-501e,U+5022-5025,U+5027-5028,U+502b-502e,U+5030,U+5033-5034,U+5036-5039,U+503b,U+5041-5043,U+5045-5046,U+5048-504a,U+504c-504e,U+5051,U+5053,U+5055-5057,U+505b,U+505e,U+5060,U+5062-5063,U+5067,U+506a,U+506c,U+5070-5072,U+5074-5075,U+5078,U+507b,U+507d-507e,U+5080,U+5088-5089,U+5091-5092,U+5095,U+5097-509e,U+50a2-50a3,U+50a5-50a7,U+50a9,U+50ad,U+50b3,U+50b5,U+50b7,U+50ba,U+50be,U+50c4-50c5,U+50c7,U+50ca,U+50cd,U+50d1,U+50d5-50d6,U+50da,U+50de,U+50e5-50e6,U+50ec-50ee,U+50f0-50f1,U+50f3,U+50f9-50fb,U+50fe-5102
U+4ea3,U+4ea5,U+4eb0-4eb1,U+4eb3-4eb6,U+4eb8-4eb9,U+4ebb-4ebe,U+4ec2-4ec4,U+4ec8-4ec9,U+4ecc,U+4ecf-4ed0,U+4ed2,U+4eda-4edb,U+4edd-4ee1,U+4ee6-4ee9,U+4eeb,U+4eee-4eef,U+4ef3-4ef5,U+4ef8-4efa,U+4efc,U+4f00,U+4f03-4f05,U+4f08-4f09,U+4f0b,U+4f0e,U+4f12-4f13,U+4f15,U+4f1b,U+4f1d,U+4f21-4f22,U+4f25,U+4f27-4f29,U+4f2b-4f2e,U+4f31-4f33,U+4f36-4f37,U+4f39,U+4f3e,U+4f40-4f41,U+4f43,U+4f47-4f49,U+4f54,U+4f57-4f58,U+4f5d-4f5e,U+4f61-4f62,U+4f64-4f65,U+4f67,U+4f6a,U+4f6e-4f6f,U+4f72,U+4f74-4f7e,U+4f80-4f82,U+4f84,U+4f89-4f8a,U+4f8e-4f98,U+4f9e,U+4fa1,U+4fa5,U+4fa9-4faa,U+4fac,U+4fb3,U+4fb6-4fb8,U+4fbd,U+4fc2,U+4fc5-4fc6,U+4fcd-4fce,U+4fd0
U+3129,U+3131,U+3134,U+3137,U+3139,U+3141-3142,U+3145,U+3147-3148,U+314b,U+314d-314e,U+315c,U+3160-3161,U+3163-3164,U+3186,U+318d,U+3192,U+3196-3198,U+319e-319f,U+3220-3229,U+3231,U+3268,U+3297,U+3299,U+32a3,U+338e-338f,U+3395,U+339c-339e,U+33c4,U+33d1-33d2,U+33d5,U+3434,U+34dc,U+34ee,U+353e,U+355d,U+3566,U+3575,U+3592,U+35a0-35a1,U+35ad,U+35ce,U+36a2,U+36ab,U+38a8,U+3dab,U+3de7,U+3deb,U+3e1a,U+3f1b,U+3f6d,U+4495,U+4723,U+48fa,U+4ca3,U+4db6-4dbf,U+4e02,U+4e04-4e06,U+4e0c,U+4e0f,U+4e15,U+4e17,U+4e1f-4e21,U+4e26,U+4e29,U+4e2c,U+4e2f,U+4e31,U+4e35,U+4e37,U+4e3c,U+4e3f-4e42,U+4e44,U+4e46-4e47,U+4e57,U+4e5a-4e5c,U+4e64-4e65,U+4e67,U+4e69,U+4e6d,U+4e78,U+4e7f-4e82,U+4e85,U+4e87,U+4e8a,U+4e8d,U+4e93,U+4e96,U+4e98-4e99,U+4e9c,U+4e9e-4ea0,U+4ea2
U+279f-27a2,U+27a4-27a5,U+27a8,U+27b0,U+27b2-27b3,U+27b9,U+27e8-27e9,U+27f6,U+2800,U+28ec,U+2913,U+2921-2922,U+2934-2935,U+2a2f,U+2b05-2b07,U+2b50,U+2b55,U+2bc5-2bc6,U+2e1c-2e1d,U+2ebb,U+2f00,U+2f08,U+2f24,U+2f2d,U+2f2f-2f30,U+2f3c,U+2f45,U+2f63-2f64,U+2f74,U+2f83,U+2f8f,U+2fbc,U+3003,U+3005-3007,U+3012-3013,U+301c-301e,U+3021,U+3023-3024,U+3030,U+3034-3035,U+3041,U+3043,U+3045,U+3047,U+3049,U+3056,U+3058,U+305c,U+305e,U+3062,U+306c,U+3074,U+3077,U+307a,U+307c-307d,U+3080,U+308e,U+3090-3091,U+3099-309b,U+309d-309e,U+30a5,U+30bc,U+30be,U+30c2,U+30c5,U+30cc,U+30d8,U+30e2,U+30e8,U+30ee,U+30f0-30f2,U+30f4-30f6,U+30fd-30fe,U+3105-3126,U+3128
U+2651-2655,U+2658,U+265a-265b,U+265d-265e,U+2660-266d,U+266f,U+267b,U+2688,U+2693-2696,U+2698-2699,U+269c,U+26a0-26a1,U+26a4,U+26aa-26ab,U+26bd-26be,U+26c4-26c5,U+26d4,U+26e9,U+26f0-26f1,U+26f3,U+26f5,U+26fd,U+2702,U+2704-2706,U+2708-270f,U+2712-2718,U+271a-271b,U+271d,U+271f,U+2721,U+2724-2730,U+2732-2734,U+273a,U+273d-2744,U+2747-2749,U+274c,U+274e-274f,U+2753-2757,U+275b,U+275d-275e,U+2763,U+2765-2767,U+276e-276f,U+2776-277e,U+2780-2782,U+278a-278c,U+278e,U+2794-2796,U+279c
U+2550-2551,U+2554,U+2557,U+255a-255b,U+255d,U+255f-2560,U+2562-2563,U+2565-2567,U+2569-256a,U+256c-2572,U+2579,U+2580-2595,U+25a1,U+25a3,U+25a9-25ad,U+25b0,U+25b3-25bb,U+25bd-25c2,U+25c4,U+25c8-25cb,U+25cd,U+25d0-25d1,U+25d4-25d5,U+25d8,U+25dc-25e6,U+25ea-25eb,U+25ef,U+25fe,U+2600-2604,U+2609,U+260e-260f,U+2611,U+2614-2615,U+2618,U+261a-2620,U+2622-2623,U+262a,U+262d-2630,U+2639-2640,U+2642,U+2648-2650
U+23f0,U+23f3,U+2445,U+2449,U+2465-2471,U+2474-249b,U+24b8,U+24c2,U+24c7,U+24c9,U+24d0,U+24d2,U+24d4,U+24d8,U+24dd-24de,U+24e3,U+24e6,U+24e8,U+2500-2509,U+250b-2526,U+2528-2534,U+2536-2537,U+253b-2548,U+254a-254b
U+207c-2083,U+208c-208e,U+2092,U+20a6,U+20a8-20ad,U+20af,U+20b1,U+20b4-20b5,U+20b8-20ba,U+20bd,U+20db,U+20dd,U+20e0,U+20e3,U+2105,U+2109,U+2113,U+2116-2117,U+2120-2121,U+2126,U+212b,U+2133,U+2139,U+2194,U+2196-2199,U+21a0,U+21a9-21aa,U+21af,U+21b3,U+21b5,U+21ba-21bb,U+21c4,U+21ca,U+21cc,U+21d0-21d4,U+21e1,U+21e6-21e9,U+2200,U+2202,U+2205-2208,U+220f,U+2211-2212,U+2215,U+2217-2219,U+221d-2220,U+2223,U+2225,U+2227-222b,U+222e,U+2234-2237,U+223c-223d,U+2248,U+224c,U+2252,U+2256,U+2260-2261,U+2266-2267,U+226a-226b,U+226e-226f,U+2282-2283,U+2295,U+2297,U+2299,U+22a5,U+22b0-22b1,U+22b9,U+22bf,U+22c5-22c6,U+22ef,U+2304,U+2307,U+230b,U+2312-2314,U+2318,U+231a-231b,U+2323,U+239b,U+239d-239e,U+23a0,U+23e9
U+1d34-1d35,U+1d38-1d3a,U+1d3c,U+1d3f-1d40,U+1d49,U+1d4e-1d4f,U+1d52,U+1d55,U+1d5b,U+1d5e,U+1d9c,U+1da0,U+1dc4-1dc5,U+1e69,U+1e73,U+1ea0-1ea9,U+1eab-1ead,U+1eaf,U+1eb1,U+1eb3,U+1eb5,U+1eb7,U+1eb9,U+1ebb,U+1ebd-1ebe,U+1ec0-1ec3,U+1ec5-1ec6,U+1ec9-1ecd,U+1ecf-1ed3,U+1ed5,U+1ed7-1edf,U+1ee1,U+1ee3,U+1ee5-1eeb,U+1eed,U+1eef-1ef1,U+1ef3,U+1ef7,U+1ef9,U+1f62,U+1f7b,U+2001-2002,U+2004-2006,U+2009-200a,U+200c-2012,U+2015-2016,U+201a,U+201e-2021,U+2023,U+2025,U+2028,U+202a-202d,U+202f-2030,U+2032-2033,U+2035,U+2038,U+203c,U+203e-203f,U+2043-2044,U+2049,U+204d-204e,U+2060-2061,U+2070,U+2074-2078,U+207a-207b
U+2ae-2b3,U+2b5-2bf,U+2c2-2c3,U+2c6-2d1,U+2d8-2da,U+2dc,U+2e1-2e3,U+2e5,U+2eb,U+2ee-2f0,U+2f2-2f7,U+2f9-2ff,U+302-30d,U+311,U+31b,U+321-325,U+327-329,U+32b-32c,U+32e-32f,U+331-339,U+33c-33d,U+33f,U+348,U+352,U+35c,U+35e-35f,U+361,U+363,U+368,U+36c,U+36f,U+530-540,U+55d-55e,U+561,U+563,U+565,U+56b,U+56e-579
U+176-17f,U+192,U+194,U+19a-19b,U+19d,U+1a0-1a1,U+1a3-1a4,U+1aa,U+1ac-1ad,U+1af-1bf,U+1d2,U+1d4,U+1d6,U+1d8,U+1da,U+1dc,U+1e3,U+1e7,U+1e9,U+1ee,U+1f0-1f1,U+1f3,U+1f5-1ff,U+219-21b,U+221,U+223-226,U+228,U+22b,U+22f,U+231,U+234-237,U+23a-23b,U+23d,U+250-252,U+254-255,U+259-25e,U+261-263,U+265,U+268,U+26a-26b,U+26f-277,U+279,U+27b-280,U+282-283,U+285,U+28a,U+28c,U+28f,U+292,U+294-296,U+298-29a,U+29c,U+29f,U+2a1-2a4,U+2a6-2a7,U+2a9,U+2ab
U+a1-a4,U+a6-a8,U+aa,U+ac,U+af,U+b1,U+b3-b6,U+b8-ba,U+bc-d6,U+d8-de,U+e6,U+eb,U+ee-f0,U+f5,U+f7-f8,U+fb,U+fd-100,U+102,U+104-107,U+10d,U+10f-112,U+115,U+117,U+119,U+11b,U+11e-11f,U+121,U+123,U+125-127,U+129-12a,U+12d,U+12f-13f,U+141-142,U+144,U+146,U+14b-14c,U+14f-153,U+158-15b,U+15e-160,U+163-165,U+168-16a,U+16d-175
U+221a,U+2264,U+2464,U+25a0,U+3008,U+4e10,U+512a,U+5152,U+5201,U+5241,U+5340,U+5352,U+549a,U+54b2,U+54c6,U+54d7,U+54e1,U+5509,U+55c5,U+5618,U+5716,U+576f,U+5784,U+57a2,U+589f,U+5a20,U+5a25,U+5a29,U+5a34,U+5a7f,U+5ad6,U+5b09,U+5b5c,U+5bc7,U+5be6,U+5c27,U+5d2d,U+5dcd,U+5f1b,U+5f37,U+604d,U+6055,U+6073,U+60eb,U+61ff,U+62ce,U+62ed,U+6345,U+6390,U+63b0,U+63b7,U+64ae,U+64c2,U+64d2,U+6556,U+663c,U+667e,U+66d9,U+66f8,U+6756,U+6789,U+689d,U+68f1,U+695e,U+6975,U+6a1f,U+6b0a,U+6b61,U+6b87,U+6c5d,U+6c7e,U+6c92,U+6d31,U+6df9,U+6e0d,U+6e2d,U+6f31,U+6f3e,U+70b3,U+70bd,U+70ca,U+70e8,U+725f,U+733f,U+7396,U+739f,U+7459,U+74a7,U+75a1,U+75f0,U+76cf,U+76d4,U+7729,U+77aa,U+77b0,U+77e3,U+780c,U+78d5,U+7941,U+7977,U+797a,U+79c3,U+7a20,U+7a92,U+7b71,U+7bf1,U+7c9f,U+7eb6,U+7eca,U+7ef7,U+7f07,U+7f09,U+7f15,U+7f81,U+7fb9,U+8038,U+8098,U+80b4,U+8110,U+814b-814c,U+816e,U+818a,U+8205,U+8235,U+828b,U+82a5,U+82b7,U+82d4,U+82db,U+82df,U+8317,U+8338,U+8385-8386,U+83c1,U+83cf,U+8537,U+853b,U+854a,U+8715,U+8783,U+892a,U+8a71,U+8bb3,U+8d2e,U+8d58,U+8dbe,U+8f67,U+8fab,U+8fc4,U+8fe6,U+9023,U+9084,U+9091,U+916a,U+91c9,U+91dc,U+94b3,U+9502,U+9523,U+9551,U+956f,U+960e,U+962a,U+962e,U+9647,U+96f3,U+9739,U+97a0,U+97ed,U+983b,U+985e,U+988a,U+99ac,U+9a6f,U+9a87,U+9a8b,U+9ab7,U+9abc,U+9ac5,U+9e25,U+e608,U+e621,U+ff06,U+ff14-ff16
U+161,U+926,U+928,U+939,U+93f-940,U+94d,U+e17,U+e22,U+e44,U+25c7,U+25ce,U+2764,U+3009,U+3016-3017,U+4e4d,U+4e53,U+4f5a,U+4f70,U+4fae,U+4fd8,U+4ffa,U+5011,U+501a,U+51c4,U+5225,U+547b,U+5495,U+54e8,U+54ee,U+5594,U+55d3,U+55dc,U+55fd,U+560e,U+565c,U+5662,U+5669,U+566c,U+56bc,U+5742,U+5824,U+5834,U+598a,U+5992,U+59a9,U+5a04,U+5ac9,U+5b75,U+5b7d,U+5bc5,U+5c49,U+5c90,U+5e1c,U+5e27,U+5e2b,U+5e37,U+5e90,U+618b,U+61f5,U+620a,U+620c,U+6273,U+62c7,U+62f7,U+6320,U+6342,U+6401-6402,U+6413,U+6512,U+655b,U+65a7,U+65f1,U+65f7,U+665f,U+6687,U+66a7,U+673d,U+67b8,U+6854,U+68d8,U+68fa,U+696d,U+6a02,U+6a0a,U+6a80,U+6b7c,U+6bd9,U+6c2e,U+6c76,U+6cf8,U+6d4a,U+6d85,U+6e24,U+6e32,U+6ec7,U+6f88,U+700f,U+701a,U+7078,U+707c,U+70ac,U+70c1,U+72e9,U+7409,U+7422,U+745a,U+7480,U+74a8,U+752b,U+7574,U+7656,U+7699,U+7737,U+785d,U+78be,U+79b9,U+7a3d,U+7a91,U+7a9f,U+7ae3,U+7b77,U+7c3f,U+7d1a,U+7d50,U+7d93,U+8042,U+808b,U+8236,U+82b8-82b9,U+82ef,U+8309,U+836b,U+83ef,U+8431,U+85c9,U+865e,U+868c,U+8759,U+8760,U+8845,U+89ba,U+8a2a,U+8aaa,U+8c41,U+8d2c,U+8d4e,U+8e66,U+8e6d,U+8eaf,U+902e,U+914b,U+916e,U+919b,U+949b,U+94a0,U+94b0,U+9541-9542,U+9556,U+95eb,U+95f5,U+964b,U+968b,U+96cc-96cd,U+96cf,U+9713,U+9890,U+98a8,U+9985,U+9992,U+9a6d,U+9a81,U+9a86,U+9ab8,U+9ca4,U+e606-e607,U+e60a,U+e60c,U+e60e,U+fe0f,U+ff02,U+ff1e
U+10c,U+627-629,U+639,U+644,U+64a,U+203b,U+2265,U+2463,U+2573,U+25b2,U+3448-3449,U+4e1e,U+4e5e,U+4f3a,U+4f5f,U+4fea,U+5026,U+508d,U+516e,U+5189,U+5254,U+5288,U+52d8,U+52fa,U+5306,U+5308,U+5364,U+5384,U+53ed,U+543c,U+5450,U+5455,U+5466,U+54c4,U+5578,U+55a7,U+561f,U+5631,U+572d,U+575f,U+57ae,U+57e0,U+5830,U+594e,U+5984,U+5993,U+5bdd,U+5c0d,U+5c7f,U+5c82,U+5e62,U+5ed3,U+5f08,U+607a,U+60bc,U+625b,U+6292,U+62e2,U+6363,U+6467,U+6714,U+675e,U+6771,U+67a2,U+67ff,U+6805,U+68a7,U+68e0,U+6930,U+6986,U+69a8,U+69df,U+6a44,U+6a5f,U+6c13,U+6c1f,U+6c22,U+6c2f,U+6c40,U+6c81,U+6c9b,U+6ca5,U+6da4,U+6df3,U+6e85,U+6eba,U+6ed5,U+6f13,U+6f33,U+6f62,U+715e,U+72c4,U+73d1,U+7405,U+7487,U+7578,U+75a4,U+75eb,U+7693,U+7738,U+7741,U+776b,U+7792,U+77a7,U+77a9,U+77b3,U+788c,U+7984,U+79a7,U+79e4,U+7a1a,U+7a57,U+7aa6,U+7b0b,U+7b5d,U+7c27,U+7c7d,U+7caa,U+7cd9,U+7cef,U+7eda,U+7ede,U+7f24,U+803f,U+8046,U+80fa,U+81fb,U+8207,U+8258,U+8335,U+8339,U+8354,U+840e,U+85b0,U+85fb,U+8695,U+86aa,U+8717,U+8749,U+874c,U+8996,U+89bd,U+89c5,U+8bdb,U+8bf5,U+8c5a,U+8cec,U+8d3f,U+8d9f,U+8e44,U+8fed,U+9005,U+9019,U+9082,U+90af,U+90dd,U+90e1,U+90f8,U+916f,U+9176,U+949e,U+94a7,U+94c2,U+9525,U+9580,U+95dc,U+96e2,U+96fb,U+9704,U+9a7c,U+9a7f,U+9b41,U+9ca8,U+9cc4,U+9cde,U+9e92,U+9ede,U+9f9a,U+e60b,U+e610,U+ff10,U+ff13,U+ff3b,U+ff3d,U+f012b
U+60,U+631,U+2606,U+3014-3015,U+309c,U+33a1,U+4e52,U+4ec6,U+4f86,U+4f8d,U+4fde,U+4fef,U+500b,U+502a,U+515c,U+518a,U+51a5,U+51f3,U+5243,U+52c9,U+52d5,U+53a2,U+53ee,U+54ce,U+54fa,U+54fc,U+5580,U+5587,U+563f,U+56da,U+5792,U+5815,U+5960,U+59d7,U+5b78,U+5b9b,U+5be1,U+5c4e,U+5c51,U+5c6f,U+5c9a,U+5cfb,U+5d16,U+5ed6,U+5f27,U+5f6a,U+609a,U+60df,U+6168,U+61c8,U+6236,U+62f1,U+62fd,U+631a,U+6328,U+632b,U+6346,U+638f,U+63a0,U+63c9,U+655e,U+6590,U+6615,U+6627,U+66ae,U+66e6,U+66f0,U+67da,U+67ec,U+6813,U+6816,U+6869,U+6893,U+68ad,U+68f5,U+6977,U+6984,U+69db,U+6b72,U+6bb7,U+6ce3,U+6cfb,U+6d47,U+6da1,U+6dc4,U+6e43,U+6eaf,U+6eff,U+6f8e,U+7011,U+7063,U+7076,U+7096,U+70ba,U+70db,U+70ef,U+7119-711a,U+7172,U+718f,U+7194,U+727a,U+72d9,U+72ed,U+7325,U+73ae,U+73ba,U+73c0,U+73fe,U+7410,U+7426,U+7455,U+7554,U+7576,U+75ae,U+75b9,U+762b,U+766b,U+7682,U+7750,U+7779,U+7784,U+77eb,U+77ee,U+78f7,U+79e9,U+7a79,U+7b1b,U+7b28,U+7bf7,U+7db2,U+7ec5,U+7eee,U+7f14,U+7f1a,U+7fe1,U+8087,U+809b,U+81b3,U+8231,U+830e,U+835f,U+83e9,U+849c,U+851a,U+868a,U+8718,U+874e,U+8822,U+8910,U+8944,U+8a3b,U+8bb6,U+8bbc,U+8e72,U+8f9c,U+900d,U+904b,U+904e,U+9063,U+90a2,U+90b9,U+9119,U+94f2,U+952f,U+9576-9577,U+9593,U+95f8,U+961c,U+969b,U+96a7,U+96c1,U+9716,U+9761,U+97ad,U+97e7,U+98a4,U+997a,U+9a73,U+9b44,U+9e3d,U+9ecf,U+9ed4,U+ff11-ff12,U+fffd
U+2003,U+2193,U+2462,U+4e19,U+4e2b,U+4e36,U+4ea8,U+4ed1,U+4ed7,U+4f51,U+4f63,U+4f83,U+50e7,U+5112,U+5167,U+51a4,U+51b6,U+5239,U+5265,U+532a,U+5351,U+537f,U+5401,U+548f,U+5492,U+54af,U+54b3,U+54bd,U+54d1,U+54df,U+554f,U+5564,U+5598,U+5632,U+56a3,U+56e7,U+574e,U+575d-575e,U+57d4,U+584c,U+58e4,U+5937,U+5955,U+5a05,U+5a1f,U+5a49,U+5ac2,U+5c39,U+5c61,U+5d0e,U+5de9,U+5e9a,U+5eb8,U+5f0a,U+5f13,U+5f6c,U+5f8c,U+603c,U+608d,U+611b,U+6127,U+62a0,U+62d0,U+634f,U+635e,U+63fd,U+6577,U+658b,U+65bc,U+660a,U+6643,U+6656,U+6703,U+6760,U+67af,U+67c4,U+67e0,U+6817,U+68cd,U+690e,U+6960,U+69b4,U+6a71,U+6aac,U+6b67,U+6bb4,U+6c55,U+6c70,U+6c82,U+6ca6,U+6cb8,U+6cbe,U+6ede,U+6ee5,U+6f4d,U+6f84,U+6f9c,U+7115,U+7121,U+722a,U+7261,U+7272,U+7280,U+72f8,U+7504,U+754f,U+75d8,U+767c,U+76ef,U+778e,U+77bb,U+77f6,U+786b,U+78b1,U+7948,U+7985,U+79be,U+7a83,U+7a8d,U+7eac,U+7eef,U+7ef8,U+7efd,U+7f00,U+803d,U+8086,U+810a,U+8165,U+819d,U+81a8,U+8214,U+829c,U+831c,U+832b,U+8367,U+83e0,U+83f1,U+8403,U+846b,U+8475,U+84b2,U+8513,U+8574,U+85af,U+86d9,U+86db,U+8acb,U+8bbd,U+8be0-8be1,U+8c0e,U+8d29,U+8d50,U+8d63,U+8f7f,U+9032,U+9042,U+90b1,U+90b5,U+9165,U+9175,U+94a6,U+94c5,U+950c,U+9610,U+9631,U+9699,U+973e,U+978d,U+97ec,U+97f6,U+984c,U+987d,U+9882,U+9965,U+996a,U+9972,U+9a8f,U+9ad3,U+9ae6,U+9cb8,U+9edb,U+e600,U+e60f,U+e611,U+ff05,U+ff0b
U+5e,U+2190,U+250a,U+25bc,U+25cf,U+4e56,U+4ea9,U+4f3d,U+4f6c,U+4f88,U+4fa8,U+4fcf,U+5029,U+5188,U+51f9,U+5203,U+524a,U+5256,U+529d,U+5375,U+53db,U+541f,U+5435,U+5457,U+548b,U+54c7,U+54d4,U+54e9,U+556a,U+5589,U+55bb,U+55e8,U+55ef,U+563b,U+566a,U+576a,U+58f9,U+598d,U+599e,U+59a8,U+5a9b,U+5ae3,U+5bb0,U+5bde,U+5c4c,U+5c60,U+5d1b,U+5deb,U+5df7,U+5e18,U+5f26,U+5f64,U+601c,U+6084,U+60e9,U+614c,U+6208,U+621a,U+6233,U+6254,U+62d8,U+62e6,U+62ef,U+6323,U+632a,U+633d,U+6361,U+6405,U+640f,U+6614,U+6642,U+6657,U+67a3,U+6808,U+683d,U+6850,U+6897,U+68b3,U+68b5,U+68d5,U+6a58,U+6b47,U+6b6a,U+6c28,U+6c90,U+6ca7,U+6cf5,U+6d51,U+6da9,U+6dc7,U+6dd1,U+6e0a,U+6e5b,U+6e9c,U+6f47,U+6f6d,U+70ad,U+70f9,U+710a,U+7130,U+71ac,U+745f,U+7476,U+7490,U+7529,U+7538,U+75d2,U+7696,U+76b1,U+76fc,U+777f,U+77dc,U+789f,U+795b,U+79bd,U+79c9,U+7a3b,U+7a46,U+7aa5,U+7ad6,U+7ca5,U+7cb9,U+7cdf,U+7d6e,U+7f06,U+7f38,U+7fa1,U+7fc1,U+8015,U+803b,U+80a2,U+80aa,U+8116,U+813e,U+82bd,U+8305,U+8328,U+8346,U+846c,U+8549,U+859b,U+8611,U+8680,U+87f9,U+884d,U+8877,U+888d,U+88d4,U+898b,U+8a79,U+8a93,U+8c05,U+8c0d,U+8c26,U+8d1e,U+8d31,U+8d81,U+8e22,U+8e81,U+8f90,U+8f96,U+90ca,U+916c,U+917f,U+9187,U+918b,U+9499,U+94a9,U+9524,U+9540,U+958b,U+9600,U+9640,U+96b6,U+96c7,U+96ef,U+98d9,U+9976,U+997f,U+9a74,U+9a84,U+9c8d,U+9e26,U+9e9f,U+ad6d,U+c5b4,U+d55c,U+ff0f
U+b0,U+2191,U+2460-2461,U+25c6,U+300e-300f,U+4e1b,U+4e7e,U+4ed5,U+4ef2,U+4f10,U+4f1e,U+4f50,U+4fa6,U+4faf,U+5021,U+50f5,U+5179,U+5180,U+51d1,U+522e,U+52a3,U+52c3,U+52cb,U+5300,U+5319,U+5320,U+5349,U+5395,U+53d9,U+541e,U+5428,U+543e,U+54b1,U+54c0,U+54d2,U+570b,U+5858,U+58f6,U+5974,U+59a5,U+59e8,U+59ec,U+5a36,U+5a9a,U+5ab3,U+5b99,U+5baa,U+5ce1,U+5d14,U+5d4c,U+5dc5,U+5de2,U+5e99,U+5e9e,U+5f18,U+5f66,U+5f70,U+6070,U+60d5,U+60e7,U+6101,U+611a,U+61be,U+6241,U+6252,U+626f,U+6296,U+62bc,U+62cc,U+6380,U+63a9,U+644a,U+6454,U+64a9,U+64b8,U+6500,U+6572,U+65a5,U+65a9,U+65ec,U+660f,U+6749,U+6795,U+67ab,U+68da,U+6912,U+6bbf,U+6bef,U+6cab,U+6cca,U+6ccc,U+6cfc,U+6d3d,U+6d78,U+6dee,U+6e17,U+6e34,U+6e83,U+6ea2,U+6eb6,U+6f20,U+6fa1,U+707f,U+70d8,U+70eb,U+714c,U+714e,U+7235,U+7239,U+73ca,U+743c,U+745c,U+7624,U+763e,U+76f2,U+77db,U+77e9,U+780d,U+7838,U+7845,U+78ca,U+796d,U+7a84,U+7aed,U+7b3c,U+7eb2,U+7f05,U+7f20,U+7f34,U+7f62,U+7fc5,U+7fd8,U+7ff0,U+800d,U+8036,U+80ba,U+80be,U+80c0-80c1,U+8155,U+817a,U+8180,U+81e3,U+8206,U+8247,U+8270,U+8299,U+82ad,U+8304,U+8393,U+83b9,U+840d,U+8427,U+8469,U+8471,U+84c4,U+84ec,U+853d,U+8681-8682,U+8721,U+8854,U+88d5,U+88f9,U+8bc0,U+8c0a,U+8c29,U+8c2d,U+8d41,U+8dea,U+8eb2,U+8f9f,U+903b,U+903e,U+9102,U+9493,U+94a5,U+94f8,U+95f7,U+9706,U+9709,U+9774,U+98a0,U+9e64,U+9f9f,U+e603
U+200b,U+2103,U+4e18,U+4e27-4e28,U+4e38,U+4e59,U+4e8f,U+4ead,U+4ec7,U+4fe9,U+503a,U+5085,U+5146,U+51af,U+51f8,U+52ab,U+5339,U+535c,U+5378,U+538c,U+5398,U+53f9,U+5415,U+5475,U+54aa,U+54ac,U+54b8,U+5582,U+5760,U+5764,U+57cb,U+5835,U+5885,U+5951,U+5983,U+59da,U+5a77,U+5b5d,U+5b5f,U+5bb5,U+5bc2,U+5be8,U+5bfa,U+5c2c,U+5c34,U+5c41,U+5c48,U+5c65,U+5cad,U+5e06,U+5e42,U+5ef7,U+5f17,U+5f25,U+5f6d,U+5f79,U+6028,U+6064,U+6068,U+606d,U+607c,U+6094,U+6109,U+6124,U+6247,U+626d,U+6291,U+629a,U+62ac,U+62b9,U+62fe,U+6324,U+6349,U+6367,U+6398,U+6495,U+64a4,U+64b0,U+64bc,U+64ce,U+658c,U+65ed,U+6602,U+6674,U+6691,U+66a8,U+674f,U+679a,U+67ef,U+67f4,U+680b,U+6876,U+68a8,U+6a59,U+6a61,U+6b20,U+6bc5,U+6d12,U+6d46,U+6d8c,U+6dc0,U+6e14,U+6e23,U+6f06,U+7164,U+716e,U+7199,U+71e5,U+72ac,U+742a,U+755c,U+75ab,U+75b2,U+75f4,U+7897,U+78b3,U+78c5,U+7978,U+79fd,U+7a74,U+7b4b,U+7b5b,U+7ece,U+7ed2,U+7ee3,U+7ef3,U+7f50,U+7f55,U+7f9e,U+7fe0,U+809d,U+8106,U+814a,U+8154,U+817b,U+818f,U+81c2,U+81ed,U+821f,U+82a6,U+82d1,U+8302,U+83c7,U+83ca,U+845b,U+848b,U+84c9,U+85e4,U+86ee,U+8700,U+8774,U+8881,U+8c1c,U+8c79,U+8d2a,U+8d3c,U+8eba,U+8f70,U+8fa9,U+8fb1,U+900a,U+9017,U+901d,U+9022,U+906e,U+946b,U+94dd,U+94ed,U+953b,U+95ef,U+95fa,U+95fd,U+96c0,U+971e,U+9753,U+9756,U+97e6,U+9881,U+9887,U+9b4f,U+9e2d,U+9f0e,U+e601-e602,U+e604-e605,U+ff5c
U+24,U+4e08,U+4e43,U+4e4f,U+4ef0,U+4f2a,U+507f,U+50ac,U+50bb,U+5151,U+51bb,U+51f6,U+51fd,U+5272,U+52fe,U+5362,U+53c9,U+53d4,U+53e0,U+543b,U+54f2,U+5507,U+5524,U+558a,U+55b5,U+561b,U+56ca,U+5782,U+57c3,U+5893,U+5915,U+5949,U+5962,U+59ae,U+59dc,U+59fb,U+5bd3,U+5c38,U+5cb3,U+5d07,U+5d29,U+5de1,U+5dfe,U+5e15,U+5eca,U+5f2f,U+5f7c,U+5fcc,U+6021,U+609f,U+60f9,U+6108,U+6148,U+6155,U+6170,U+61d2,U+6251,U+629b,U+62ab,U+62e8,U+62f3,U+6321,U+6350,U+6566,U+659c,U+65e8,U+6635,U+6655,U+6670,U+66f9,U+6734,U+679d,U+6851,U+6905,U+6b49,U+6b96,U+6c1b,U+6c41,U+6c6a,U+6c83,U+6cf3,U+6d9b,U+6dcb,U+6e1d,U+6e20-6e21,U+6eaa,U+6ee4,U+6ee9,U+6f58,U+70e4,U+722c,U+7262,U+7267,U+72b9,U+72e0,U+72ee,U+72f1,U+7334,U+73ab,U+7433,U+7470,U+758f,U+75d5,U+764c,U+7686,U+76c6,U+76fe,U+7720,U+77e2,U+7802,U+7816,U+788d,U+7891,U+7a00,U+7a9d,U+7b52,U+7bad,U+7c98,U+7cca,U+7eba,U+7eea,U+7ef5,U+7f1d,U+7f69,U+806a,U+809a,U+80bf,U+80c3,U+81c0,U+820c,U+82ac,U+82af,U+82cd,U+82d7,U+838e,U+839e,U+8404,U+84b8,U+852c,U+8587,U+8650,U+8679,U+86c7,U+8702,U+87ba,U+886b-886c,U+8870,U+8c10,U+8c23,U+8c6b,U+8d3e,U+8d4b-8d4c,U+8d64,U+8d6b,U+8d74,U+8e29,U+8f69,U+8f74,U+8fb0,U+8fdf,U+901b,U+9038,U+9093,U+9171,U+9489,U+94ae,U+94c3,U+9508,U+9510,U+9601,U+9614,U+964c,U+9675,U+971c,U+97f5,U+9888,U+98d8,U+9971,U+9aa4,U+9e3f,U+9e45,U+9e4f,U+9e70,U+9f7f,U+e715
U+a5,U+2192,U+2605,U+4e11,U+4e22,U+4e32,U+4f0d,U+4f0f,U+4f69,U+4ff1,U+50b2,U+5154,U+51dd,U+51f0,U+5211,U+5269,U+533f,U+5366-5367,U+5389,U+5413,U+5440,U+5446,U+5561,U+574a,U+5751,U+57ab,U+5806,U+5821,U+582a,U+58f3,U+5938,U+5948,U+5978,U+59d1,U+5a03,U+5a07,U+5ac1,U+5acc,U+5ae9,U+5bb4,U+5bc4,U+5c3f,U+5e3d,U+5e7d,U+5f92,U+5faa,U+5fe0,U+5ffd,U+6016,U+60a0,U+60dc,U+60e8,U+614e,U+6212,U+6284,U+62c6,U+62d3-62d4,U+63f4,U+642c,U+6478,U+6491-6492,U+64e6,U+6591,U+65a4,U+664b,U+6735,U+6746,U+67f1,U+67f3,U+6842,U+68af,U+68c9,U+68cb,U+6a31,U+6b3a,U+6bc1,U+6c0f,U+6c27,U+6c57,U+6cc4,U+6ce5,U+6d2a,U+6d66,U+6d69,U+6daf,U+6e58,U+6ecb,U+6ef4,U+707e,U+7092,U+70ab,U+71d5,U+7275,U+7384,U+73b2,U+7434,U+74e6,U+74f7,U+75bc,U+76c8,U+76d0,U+7709,U+77ac,U+7855,U+78a7,U+78c1,U+7a77,U+7b79,U+7c92,U+7cae,U+7cd5,U+7ea4,U+7eb5,U+7ebd,U+7f5a,U+7fd4,U+7ffc,U+8083,U+8096,U+80a0,U+80d6,U+80de,U+8102,U+8109,U+810f,U+8179,U+8292,U+82b3,U+8352,U+8361,U+83cc,U+841d,U+8461,U+8482,U+8521,U+857e,U+85aa,U+866b,U+8776,U+8896,U+889c,U+88f8,U+8a9e,U+8bc8,U+8bf8,U+8c0b,U+8c28,U+8d2b,U+8d2f,U+8d37,U+8d3a,U+8d54,U+8dc3,U+8dcc,U+8df5,U+8e0f,U+8e48,U+8f86,U+8f88,U+8f9e,U+8fc1,U+8fc8,U+8feb,U+9065,U+90a6,U+90aa,U+90bb,U+90c1,U+94dc,U+9521,U+9676,U+96d5,U+970d,U+9897,U+997c,U+9a70,U+9a76,U+9a9a,U+9ad4,U+9e23,U+9e7f,U+9f3b,U+e675,U+e6b9,U+ffe5
U+300c-300d,U+4e54,U+4e58,U+4e95,U+4ec1,U+4f2f,U+4f38,U+4fa3,U+4fca,U+503e,U+5141,U+5144,U+517c,U+51cc,U+51ed,U+5242,U+52b2,U+52d2,U+52e4,U+540a,U+5439,U+5448,U+5496,U+54ed,U+5565,U+5761,U+5766,U+58ee,U+593a,U+594b,U+594f,U+5954,U+5996,U+59c6,U+59ff,U+5b64,U+5bff,U+5c18,U+5c1d,U+5c97,U+5ca9,U+5cb8,U+5e9f,U+5ec9,U+5f04,U+5f7b,U+5fa1,U+5fcd,U+6012,U+60a6,U+60ac,U+60b2,U+60ef,U+626e,U+6270,U+6276,U+62d6,U+62dc,U+6316,U+632f,U+633a,U+6355,U+63aa,U+6447,U+649e,U+64c5,U+654c,U+65c1,U+65cb,U+65e6,U+6606,U+6731,U+675c,U+67cf,U+67dc,U+6846,U+6b8b,U+6beb,U+6c61,U+6c88,U+6cbf,U+6cdb,U+6cea,U+6d45,U+6d53,U+6d74,U+6d82,U+6da8,U+6db5,U+6deb,U+6eda,U+6ee8,U+6f0f,U+706d,U+708e,U+70ae,U+70bc,U+70c2,U+70e6,U+7237-7238,U+72fc,U+730e,U+731b,U+739b,U+73bb,U+7483,U+74dc,U+74f6,U+7586,U+7626,U+775b,U+77ff,U+788e,U+78b0,U+7956,U+7965,U+79e6,U+7af9,U+7bee,U+7c97,U+7eb1,U+7eb7,U+7ed1,U+7ed5,U+7f6a,U+7f72,U+7fbd,U+8017,U+808c,U+80a9,U+80c6,U+80ce,U+8150,U+8170,U+819c,U+820d,U+8230,U+8239,U+827e,U+8377,U+8389,U+83b2,U+8428,U+8463,U+867e,U+88c2,U+88d9,U+8986,U+8bca,U+8bde,U+8c13,U+8c8c,U+8d21,U+8d24,U+8d56,U+8d60,U+8d8b,U+8db4,U+8e2a,U+8f68,U+8f89,U+8f9b,U+8fa8,U+8fbd,U+9003,U+90ce,U+90ed,U+9189,U+94bb,U+9505,U+95f9,U+963b,U+9655,U+966a,U+9677,U+96fe,U+9896,U+99a8,U+9a71,U+9a82,U+9a91,U+9b45,U+9ece,U+9f20,U+feff,U+ff0d
U+4e4c,U+4e88,U+4ea1,U+4ea6,U+4ed3-4ed4,U+4eff,U+4f30,U+4fa7,U+4fc4,U+4fd7,U+500d,U+504f,U+5076-5077,U+517d,U+5192,U+51c9,U+51ef,U+5238,U+5251,U+526a,U+52c7,U+52df,U+52ff,U+53a6,U+53a8,U+53ec,U+5410,U+559d,U+55b7,U+5634,U+573e,U+5783,U+585e,U+586b,U+58a8,U+5999,U+59d3,U+5a1c,U+5a46,U+5b54-5b55,U+5b85,U+5b8b,U+5b8f,U+5bbf,U+5bd2,U+5c16,U+5c24,U+5e05,U+5e45,U+5e7c,U+5e84,U+5f03,U+5f1f,U+5f31,U+5f84,U+5f90,U+5fbd,U+5fc6,U+5fd9,U+5fe7,U+6052,U+6062,U+6089,U+60a3,U+60d1,U+6167,U+622a,U+6234,U+624e,U+6269,U+626c,U+62b5,U+62d2,U+6325,U+63e1,U+643a,U+6446,U+6562,U+656c,U+65e2,U+65fa,U+660c,U+6628,U+6652,U+6668,U+6676,U+66fc,U+66ff,U+6717,U+676d,U+67aa,U+67d4,U+6843,U+6881,U+68d2,U+695a,U+69fd,U+6a2a,U+6b8a,U+6c60,U+6c64,U+6c9f,U+6caa,U+6cc9,U+6ce1,U+6cfd,U+6d1b,U+6d1e,U+6d6e,U+6de1,U+6e10,U+6e7f,U+6f5c,U+704c,U+7070,U+7089,U+70b8,U+718a,U+71c3,U+723d,U+732a,U+73cd,U+7518,U+756a,U+75af,U+75be,U+75c7,U+76d2,U+76d7,U+7763,U+78e8,U+795d,U+79df,U+7c4d,U+7d2f,U+7ee9,U+7f13,U+7f8a,U+8000,U+8010,U+80af,U+80f6,U+80f8,U+8212,U+8273,U+82f9,U+83ab,U+83b1,U+83f2,U+8584,U+871c,U+8861,U+888b,U+88c1,U+88e4,U+8bd1,U+8bf1,U+8c31,U+8d5a,U+8d75-8d76,U+8de8,U+8f85,U+8fa3,U+8fc5,U+9006,U+903c,U+904d,U+9075,U+9178,U+9274,U+950b,U+9526,U+95ea,U+9636,U+9686,U+978b,U+987f,U+9a7e,U+9b42,U+9e1f,U+9ea6,U+9f13,U+9f84,U+ff5e
U+23,U+3d,U+4e01,U+4e39,U+4e73,U+4ecd,U+4ed9,U+4eea,U+4f0a,U+4f1f,U+4f5b,U+4fa0,U+4fc3,U+501f,U+50a8,U+515a,U+5175,U+51a0,U+51c0,U+51e1,U+51e4,U+5200,U+520a,U+5224,U+523a,U+52aa,U+52b1,U+52b3,U+5348,U+5353,U+5360,U+5371,U+5377,U+539a,U+541b,U+5434,U+547c,U+54e6,U+5510,U+5531,U+5609,U+56f0,U+56fa,U+5733,U+574f,U+5851,U+5854,U+5899,U+58c1,U+592e,U+5939,U+5976,U+5986,U+59bb,U+5a18,U+5a74,U+5b59,U+5b87,U+5b97,U+5ba0,U+5bab,U+5bbd-5bbe,U+5bf8,U+5c0a,U+5c3a,U+5c4a,U+5e16,U+5e1d,U+5e2d,U+5e8a,U+6015,U+602a,U+6050,U+6069,U+6162,U+61c2,U+6293,U+6297,U+62b1,U+62bd,U+62df,U+62fc,U+6302,U+635f,U+638c,U+63ed,U+6458,U+6469,U+6563,U+6620,U+6653,U+6696-6697,U+66dd,U+675f,U+676f-6770,U+67d0,U+67d3,U+684c,U+6865,U+6885,U+68b0,U+68ee,U+690d,U+6b23,U+6b32,U+6bd5,U+6c89,U+6d01,U+6d25,U+6d89,U+6da6,U+6db2,U+6df7,U+6ed1,U+6f02,U+70c8,U+70df,U+70e7,U+7126,U+7236,U+7259,U+731c,U+745e,U+74e3,U+751a,U+751c,U+7532,U+7545,U+75db,U+7761,U+7a0d,U+7b51,U+7ca4,U+7cd6,U+7d2b,U+7ea0,U+7eb9,U+7ed8,U+7f18,U+7f29,U+8033,U+804a,U+80a4-80a5,U+80e1,U+817f,U+829d,U+82e6,U+8336,U+840c,U+8499,U+864e,U+8651,U+865a,U+88ad,U+89e6,U+8bd7,U+8bfa,U+8c37,U+8d25,U+8d38,U+8ddd,U+8fea,U+9010,U+9012,U+906d,U+907f-9080,U+90d1,U+9177,U+91ca,U+94fa,U+9501,U+9634-9635,U+9694,U+9707,U+9738,U+9769,U+9a7b,U+9a97,U+9aa8,U+9b3c,U+9c81,U+9ed8
U+26,U+3c,U+d7,U+4e4e,U+4e61,U+4e71,U+4ebf,U+4f26,U+5012,U+51ac,U+51b0,U+51b2,U+51b7,U+5218,U+521a,U+5220,U+5237,U+523b,U+526f,U+5385,U+53bf,U+53e5,U+53eb,U+53f3,U+53f6,U+5409,U+5438,U+54c8,U+54e5,U+552f,U+5584,U+5706,U+5723,U+5750,U+575a,U+5987-5988,U+59b9,U+59d0,U+59d4,U+5b88,U+5b9c,U+5bdf,U+5bfb,U+5c01,U+5c04,U+5c3e,U+5c4b,U+5c4f,U+5c9b,U+5cf0,U+5ddd,U+5de6,U+5de8,U+5e01,U+5e78,U+5e7b,U+5e9c,U+5ead,U+5ef6,U+5f39,U+5fd8,U+6000,U+6025,U+604b,U+6076,U+613f,U+6258,U+6263,U+6267,U+6298,U+62a2,U+62e5,U+62ec,U+6311,U+6377,U+6388-6389,U+63a2,U+63d2,U+641e,U+642d,U+654f,U+6551,U+6597,U+65cf,U+65d7,U+65e7,U+6682,U+66f2,U+671d,U+672b,U+6740,U+6751,U+6768,U+6811,U+6863,U+6982,U+6bd2,U+6cf0,U+6d0b,U+6d17,U+6d59,U+6dd8,U+6dfb,U+6e7e,U+6f6e,U+6fb3,U+706f,U+719f,U+72af,U+72d0,U+72d7,U+732b,U+732e,U+7389,U+73e0,U+7530,U+7687,U+76d6,U+76db,U+7840,U+786c,U+79cb,U+79d2,U+7a0e,U+7a33,U+7a3f,U+7a97,U+7ade-7adf,U+7b26,U+7e41,U+7ec3,U+7f3a,U+8089,U+80dc,U+811a,U+8131,U+8138,U+821e,U+8349,U+83dc,U+8457,U+867d,U+86cb,U+8a89,U+8ba8,U+8bad,U+8bef,U+8bfe,U+8c6a,U+8d1d,U+8d4f,U+8d62,U+8dd1,U+8df3,U+8f6e,U+8ff9,U+900f,U+9014,U+9057,U+9192,U+91ce,U+9488,U+94a2,U+9547,U+955c,U+95f2,U+9644,U+964d,U+96c4-96c5,U+96e8,U+96f6-96f7,U+9732,U+9759,U+9760,U+987a,U+989c,U+9910,U+996d-996e,U+9b54,U+9e21,U+9ebb,U+9f50
U+7e,U+2026,U+4e03,U+4e25,U+4e30,U+4e34,U+4e45,U+4e5d,U+4e89,U+4eae,U+4ed8,U+4f11,U+4f19,U+4f24,U+4f34,U+4f59,U+4f73,U+4f9d,U+4fb5,U+5047,U+505c,U+5170,U+519c,U+51cf,U+5267,U+5356,U+5374,U+5382,U+538b,U+53e6,U+5426,U+542b,U+542f,U+5462,U+5473,U+554a,U+5566,U+5708,U+571f,U+5757,U+57df,U+57f9,U+5802,U+590f,U+591c,U+591f,U+592b,U+5965,U+5979,U+5a01,U+5a5a,U+5b63,U+5b69,U+5b81,U+5ba1,U+5ba3,U+5c3c,U+5c42,U+5c81,U+5de7,U+5dee,U+5e0c,U+5e10,U+5e55,U+5e86,U+5e8f,U+5ea7,U+5f02,U+5f52,U+5f81,U+5ff5,U+60ca,U+60e0,U+6279,U+62c5,U+62ff,U+63cf,U+6444,U+64cd,U+653b,U+65bd,U+65e9,U+665a,U+66b4,U+66fe,U+6728,U+6742,U+677e,U+67b6,U+680f,U+68a6,U+68c0,U+699c,U+6b4c,U+6b66,U+6b7b,U+6bcd,U+6bdb,U+6c38,U+6c47,U+6c49,U+6cb3,U+6cb9,U+6ce2,U+6d32,U+6d3e,U+6d4f,U+6e56,U+6fc0,U+7075,U+7206,U+725b,U+72c2,U+73ed,U+7565,U+7591,U+7597,U+75c5,U+76ae,U+76d1,U+76df,U+7834,U+7968,U+7981,U+79c0,U+7a7f,U+7a81,U+7ae5,U+7b14,U+7c89,U+7d27,U+7eaf,U+7eb3,U+7eb8,U+7ec7,U+7ee7,U+7eff,U+7f57,U+7ffb,U+805a,U+80a1,U+822c,U+82cf,U+82e5,U+8363,U+836f,U+84dd,U+878d,U+8840,U+8857,U+8863,U+8865,U+8b66,U+8bb2,U+8bda,U+8c01,U+8c08,U+8c46,U+8d1f,U+8d35,U+8d5b,U+8d5e,U+8da3,U+8ddf,U+8f93,U+8fdd,U+8ff0,U+8ff7,U+8ffd,U+9000,U+9047,U+9152,U+949f,U+94c1,U+94f6,U+9646,U+9648,U+9669,U+969c,U+96ea,U+97e9,U+987b,U+987e,U+989d,U+9970,U+9986,U+9c7c,U+9c9c
U+25,U+4e14,U+4e1d,U+4e3d,U+4e49,U+4e60,U+4e9a,U+4eb2,U+4ec5,U+4efd,U+4f3c,U+4f4f,U+4f8b,U+4fbf,U+5019,U+5145,U+514b,U+516b,U+516d,U+5174,U+5178,U+517b,U+5199,U+519b,U+51b3,U+51b5,U+5207,U+5212,U+5219,U+521d,U+52bf,U+533b,U+5343,U+5347,U+534a,U+536b,U+5370,U+53e4,U+53f2,U+5403,U+542c,U+547d,U+54a8,U+54cd,U+54ea,U+552e,U+56f4,U+5747,U+575b,U+5883,U+589e,U+5931,U+5947,U+5956-5957,U+5a92,U+5b83,U+5ba4,U+5bb3,U+5bcc,U+5c14,U+5c1a,U+5c3d,U+5c40,U+5c45,U+5c5e,U+5df4,U+5e72,U+5e95,U+5f80,U+5f85,U+5fb7,U+5fd7,U+601d,U+626b,U+627f,U+62c9,U+62cd,U+6309,U+63a7,U+6545,U+65ad,U+65af,U+65c5,U+666e,U+667a,U+670b,U+671b,U+674e,U+677f,U+6781,U+6790,U+6797,U+6821,U+6838-6839,U+697c,U+6b27,U+6b62,U+6bb5,U+6c7d,U+6c99,U+6d4b,U+6d4e,U+6d6a,U+6e29,U+6e2f,U+6ee1,U+6f14,U+6f2b,U+72b6,U+72ec,U+7387,U+7533,U+753b,U+76ca,U+76d8,U+7701,U+773c,U+77ed,U+77f3,U+7814,U+793c,U+79bb,U+79c1,U+79d8,U+79ef,U+79fb,U+7a76,U+7b11,U+7b54,U+7b56,U+7b97,U+7bc7,U+7c73,U+7d20,U+7eaa,U+7ec8,U+7edd,U+7eed,U+7efc,U+7fa4,U+804c,U+8058,U+80cc,U+8111,U+817e,U+826f,U+8303,U+843d,U+89c9,U+89d2,U+8ba2,U+8bbf,U+8bc9,U+8bcd,U+8be6,U+8c22,U+8c61,U+8d22,U+8d26-8d27,U+8d8a,U+8f6f,U+8f7b,U+8f83,U+8f91,U+8fb9,U+8fd4,U+8fdc,U+9002,U+94b1,U+9519,U+95ed,U+961f,U+9632-9633,U+963f,U+968f-9690,U+96be,U+9876,U+9884,U+98de,U+9988,U+9999,U+9ec4,U+ff1b
U+2b,U+40,U+3000,U+300a-300b,U+4e16,U+4e66,U+4e70,U+4e91-4e92,U+4e94,U+4e9b,U+4ec0,U+4eca,U+4f01,U+4f17-4f18,U+4f46,U+4f4e,U+4f9b,U+4fee,U+503c,U+5065,U+50cf,U+513f,U+5148,U+518d,U+51c6,U+51e0,U+5217,U+529e-529f,U+5341,U+534f,U+5361,U+5386,U+53c2,U+53c8,U+53cc,U+53d7-53d8,U+53ea,U+5404,U+5411,U+5417,U+5427,U+5468,U+559c,U+5668,U+56e0,U+56e2,U+56ed,U+5740,U+57fa,U+58eb,U+5904,U+592a,U+59cb,U+5a31,U+5b58,U+5b9d,U+5bc6,U+5c71,U+5dde,U+5df1,U+5e08,U+5e26,U+5e2e,U+5e93,U+5e97,U+5eb7,U+5f15,U+5f20,U+5f3a,U+5f62,U+5f69,U+5f88,U+5f8b,U+5fc5,U+600e,U+620f,U+6218,U+623f,U+627e,U+628a,U+62a4,U+62db,U+62e9,U+6307,U+6362,U+636e,U+64ad,U+6539,U+653f,U+6548,U+6574,U+6613,U+6625,U+663e,U+666f,U+672a,U+6750,U+6784,U+6a21,U+6b3e,U+6b65,U+6bcf,U+6c11,U+6c5f,U+6df1,U+706b,U+7167,U+724c,U+738b,U+73a9,U+73af,U+7403,U+7537,U+754c,U+7559,U+767d,U+7740,U+786e,U+795e,U+798f,U+79f0,U+7aef,U+7b7e,U+7bb1,U+7ea2,U+7ea6,U+7ec4,U+7ec6,U+7ecd,U+7edc,U+7ef4,U+8003,U+80b2,U+81f3-81f4,U+822a,U+827a,U+82f1,U+83b7,U+8425,U+89c2,U+89c8,U+8ba9,U+8bb8,U+8bc6,U+8bd5,U+8be2,U+8be5,U+8bed,U+8c03,U+8d23,U+8d2d,U+8d34,U+8d70,U+8db3,U+8fbe,U+8fce,U+8fd1,U+8fde,U+9001,U+901f-9020,U+90a3,U+914d,U+91c7,U+94fe,U+9500,U+952e,U+9605,U+9645,U+9662,U+9664,U+9700,U+9752,U+975e,U+97f3,U+9879,U+9886,U+98df,U+9a6c,U+9a8c,U+9ed1,U+9f99
U+4e,U+201c-201d,U+3010-3011,U+4e07,U+4e1c,U+4e24,U+4e3e,U+4e48,U+4e50,U+4e5f,U+4e8b-4e8c,U+4ea4,U+4eab-4eac,U+4ecb,U+4ece,U+4ed6,U+4ee3,U+4ef6-4ef7,U+4efb,U+4f20,U+4f55,U+4f7f,U+4fdd,U+505a,U+5143,U+5149,U+514d,U+5171,U+5177,U+518c,U+51fb,U+521b,U+5229,U+522b,U+52a9,U+5305,U+5317,U+534e,U+5355,U+5357,U+535a,U+5373,U+539f,U+53bb,U+53ca,U+53cd,U+53d6,U+53e3,U+53f0,U+5458,U+5546,U+56db,U+573a,U+578b,U+57ce,U+58f0,U+590d,U+5934,U+5973,U+5b57,U+5b8c,U+5b98,U+5bb9,U+5bfc,U+5c06,U+5c11,U+5c31,U+5c55,U+5df2,U+5e03,U+5e38,U+5e76,U+5e94,U+5efa,U+5f71,U+5f97,U+5feb,U+6001,U+603b,U+60f3,U+611f,U+6216,U+624d,U+6253,U+6295,U+6301,U+6392,U+641c,U+652f,U+653e,U+6559,U+6599,U+661f,U+671f,U+672f,U+6761,U+67e5,U+6807,U+6837,U+683c,U+6848,U+6b22,U+6b64,U+6bd4,U+6c14,U+6c34,U+6c42,U+6ca1,U+6d41,U+6d77,U+6d88,U+6e05,U+6e38,U+6e90,U+7136,U+7231,U+7531,U+767e,U+76ee,U+76f4,U+771f,U+7801,U+793a,U+79cd,U+7a0b,U+7a7a,U+7acb,U+7ae0,U+7b2c,U+7b80,U+7ba1,U+7cbe,U+7d22,U+7ea7,U+7ed3,U+7ed9,U+7edf,U+7f16,U+7f6e,U+8001,U+800c,U+8272,U+8282,U+82b1,U+8350,U+88ab,U+88c5,U+897f,U+89c1,U+89c4,U+89e3,U+8a00,U+8ba1,U+8ba4,U+8bae-8bb0,U+8bbe,U+8bc1,U+8bc4,U+8bfb,U+8d28,U+8d39,U+8d77,U+8d85,U+8def,U+8eab,U+8f66,U+8f6c,U+8f7d,U+8fd0,U+9009,U+90ae,U+90fd,U+91cc-91cd,U+91cf,U+95fb,U+9650,U+96c6,U+9891,U+98ce,U+ff1f
U+d,U+3e,U+5f,U+7c,U+a0,U+a9,U+4e09-4e0b,U+4e0d-4e0e,U+4e13,U+4e1a,U+4e2a,U+4e3a-4e3b,U+4e4b,U+4e86,U+4e8e,U+4ea7,U+4eba,U+4ee4-4ee5,U+4eec,U+4f1a,U+4f4d,U+4f53,U+4f5c,U+4f60,U+4fe1,U+5165,U+5168,U+516c,U+5173,U+5176,U+5185,U+51fa,U+5206,U+5230,U+5236,U+524d,U+529b,U+52a0-52a1,U+52a8,U+5316,U+533a,U+53cb,U+53d1,U+53ef,U+53f7-53f8,U+5408,U+540c-540e,U+544a,U+548c,U+54c1,U+56de,U+56fd-56fe,U+5728,U+5730,U+5907,U+5916,U+591a,U+5927,U+5929,U+597d,U+5982,U+5b50,U+5b66,U+5b89,U+5b9a,U+5b9e,U+5ba2,U+5bb6,U+5bf9,U+5c0f,U+5de5,U+5e02,U+5e73-5e74,U+5e7f,U+5ea6,U+5f00,U+5f0f,U+5f53,U+5f55,U+5fae,U+5fc3,U+6027,U+606f,U+60a8,U+60c5,U+610f,U+6210-6211,U+6237,U+6240,U+624b,U+6280,U+62a5,U+63a5,U+63a8,U+63d0,U+6536,U+6570,U+6587,U+65b9,U+65e0,U+65f6,U+660e,U+662d,U+662f,U+66f4,U+6700,U+670d,U+672c,U+673a,U+6743,U+6765,U+679c,U+682a,U+6b21,U+6b63,U+6cbb,U+6cd5,U+6ce8,U+6d3b,U+70ed,U+7247-7248,U+7269,U+7279,U+73b0,U+7406,U+751f,U+7528,U+7535,U+767b,U+76f8,U+770b,U+77e5,U+793e,U+79d1,U+7ad9,U+7b49,U+7c7b,U+7cfb,U+7ebf,U+7ecf,U+7f8e,U+8005,U+8054,U+80fd,U+81ea,U+85cf,U+884c,U+8868,U+8981,U+89c6,U+8bba,U+8bdd,U+8bf4,U+8bf7,U+8d44,U+8fc7,U+8fd8-8fd9,U+8fdb,U+901a,U+9053,U+90e8,U+91d1,U+957f,U+95e8,U+95ee,U+95f4,U+9762,U+9875,U+9898,U+9996,U+9ad8,U+ff01,U+ff08-ff09
U+20-22,U+27-2a,U+2c-3b,U+3f,U+41-4d,U+4f-5d,U+61-7b,U+7d,U+ab,U+ae,U+b2,U+b7,U+bb,U+df-e5,U+e7-ea,U+ec-ed,U+f1-f4,U+f6,U+f9-fa,U+fc,U+101,U+103,U+113,U+12b,U+148,U+14d,U+16b,U+1ce,U+1d0,U+300-301,U+1ebf,U+1ec7,U+2013-2014,U+2022,U+2027,U+2039-203a,U+2122,U+3001-3002,U+3042,U+3044,U+3046,U+3048,U+304a-3055,U+3057,U+3059-305b,U+305d,U+305f-3061,U+3063-306b,U+306d-3073,U+3075-3076,U+3078-3079,U+307b,U+307e-307f,U+3081-308d,U+308f,U+3092-3093,U+30a1-30a4,U+30a6-30bb,U+30bd,U+30bf-30c1,U+30c3-30c4,U+30c6-30cb,U+30cd-30d7,U+30d9-30e1,U+30e3-30e7,U+30e9-30ed,U+30ef,U+30f3,U+30fb-30fc,U+3127,U+4e00,U+4e2d,U+65b0,U+65e5,U+6708-6709,U+70b9,U+7684,U+7f51,U+ff0c,U+ff0e,U+ff1a
U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116
U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB
U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF
U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD`.split(`
`),qc=[c0,l0,f0,h0,u0,d0,p0,U0,m0,g0,x0,v0,_0,y0,b0,M0,S0,E0,w0,T0,A0,I0,R0,C0,N0,L0,F0,P0,O0,z0,D0,k0,$0,Y0,V0,W0,B0,G0,H0,q0,Q0,K0,X0,J0,Z0,j0,ep,tp,np,ip,sp,rp,ap,op,cp,lp,fp,hp,up,dp,pp,Up,mp,gp,xp,vp,_p,yp,bp,Mp,Sp,Ep,wp,Tp,Ap,Ip,Rp,Cp,Np,Lp,Fp,Pp,Op,zp,Dp,kp,$p,Yp,Vp,Wp,Bp,Gp,Hp,qp,Qp,Kp,Xp,Jp,Zp,jp,eU],nU="Noto Sans SC Local",k_=Xf.map((i,e)=>e===Xf.length-1?i:i.split(",").filter(t=>!/^U\+[0-9a-f]{1,2}(-[0-9a-f]{1,2})?$/i.test(t.trim())).join(",")),Sa=null,Jf=(i,e)=>{let t=new FontFace(nU,`url(${i})`,{weight:"100 900",display:"swap",unicodeRange:k_[e]});return document.fonts.add(t),t};async function oE(i="",e="羊 AaBb019"){Sa||=qc.map(Jf),Sa.forEach((n,s)=>{n.status==="error"&&(document.fonts.delete(n),Sa[s]=Jf(qc[s],s))});let t=[...new Set(i+e)].join("");await Promise.all([500,700,800,900].map(n=>document.fonts.load(`${n} 40px "${nU}"`,t)))}function cE(){Sa?.forEach((i,e)=>{i.status!=="loading"||qc[e].startsWith("data:")||(document.fonts.delete(i),Sa[e]=Jf(qc[e]+"?"+Date.now(),e))})}var tU=null;function lE(i){return tU||=Xf.map(e=>e.split(",").map(t=>{let[n,s]=t.trim().slice(2).split("-").map(r=>parseInt(r,16));return[n,s??n]})).flat(),[...new Set(i)].filter(e=>{let t=e.codePointAt(0);return t>32&&!tU.some(([n,s])=>t>=n&&t<=s)})}export{Ot as a,dU as b,W_ as c,ah as d,FU as e,Nf as f,Mn as g,jd as h,o0 as i,vM as j,oE as k,cE as l,lE as m};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
