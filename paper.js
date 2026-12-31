// 455 sheets of paper. Every scene is one function that says where sheet i belongs; the sheets fly there by themselves.
// The page works on its own first. The 3D is added on top once it is ready, and taken away again if a device can't run it.
{
const N=455, H=1.414, TAU=Math.PI*2, $=s=>document.querySelector(s);
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), mix=(a,b,t)=>a+(b-a)*t, ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('#me').src=ME.src;
let seed=11; const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const R=Array.from({length:N},()=>[rnd(),rnd(),rnd(),rnd()]);

/* ---------- the question wall (no 3D needed) ---------- */
// each answer: words that find it, the answer, where it comes from, the lines of that page (the one starting with * is the proof)
const DOCS=[
 {k:'team teams teamwork group agile scrum equipe collaborate together people',a:'Yes. HeatMap was built by a team of three, working in Agile sprints.',from:'CV, projects',t:'HeatMap',l:['A territory game for Android.','Java, Firebase, Google Maps.','Live GPS, zones and a leaderboard.','*Built as a team, with Agile.']},
 {q:'Has his AI been used for real?',k:'real used production deploy deployed bank bct company shipped ship intern internship experience stage banque work worked job',a:"Yes. His assistant runs on the Central Bank of Tunisia's intranet.",from:'CV, experience',t:'AI and RAG intern, Central Bank of Tunisia',l:['July to October 2026.','French and Arabic search over 455 circulars.',"*Deployed on the bank's intranet.",'Judged best intern project of the team, out of about fifteen.']},
 {q:'How often is it right?',k:'accuracy accurate right often precise benchmark score good results performance percent test tests precision',a:'The right page is in its top 5 for 93.7% of 807 test questions.',from:'CV, experience',t:'Measured on 807 questions',l:['Hybrid search, then reranking.','*93.7% of right pages in the top 5.','Answer time on CPU cut by four.','No proof found, no answer given.']},
 {k:'security secure safe cyber injection hack audit https password securinets',a:'It defends against prompt injection, controls access and keeps an audit log.',from:'CV, experience',t:'Security of the assistant',l:['*Prompt-injection defence, access control, audit log, HTTPS.','Python, FastAPI, Docker.','Member of the Securinets FST R&D team.']},
 {k:'mod minecraft alex horror game download downloads players popular',a:'The Other Alex has been downloaded more than 234,000 times.',from:'CurseForge, December 2026',t:'The Other Alex',l:['A horror mod for Minecraft.','Java 17, Forge, GeckoLib.','*Over 234,000 downloads.','Works with cloud and local models.']},
 {k:'available availability free start when hire hiring february 2027 pfe disponible date',a:'He is free from February 2027 for a final-year internship.',from:'CV, profile',t:'Profile',l:['Software engineering student, third year.','*Available from February 2027.','Tunis, Tunisia.']},
 {k:'python java javascript typescript code coding programming program technologies stack tools sql docker skills skill competences',a:'Python, Java, JavaScript and TypeScript, SQL, C and C++.',from:'CV, skills',t:'Skills',l:['*Python, Java, JavaScript, TypeScript, SQL, C, C++.','FastAPI, Docker, Nginx, Linux.','GitHub Actions, pytest, Chroma, Neo4j.']},
 {k:'speak language languages english french arabic langue langues francais anglais arabe',a:'Arabic is his first language. His English is fluent and his French professional.',from:'CV, languages',t:'Languages',l:['*Arabic (native), English (fluent), French (professional).']},
 {k:'study studies school university degree education diploma licence bac etudes student grades fst',a:'He is in the third year of a software engineering degree in Tunis, in the top 20%.',from:'CV, education',t:'Education',l:['*Faculty of Sciences of Tunis, software engineering, third year, top 20%.','Baccalaureate in computer science, 2024.','First in the school.']},
 {k:'certificate certificates certification certifications certified nvidia datacamp neo4j',a:'He holds three: DataCamp AI Engineer for Developers, NVIDIA Deep Learning, and Neo4j Fundamentals.',from:'CV, certificates',t:'Certificates',l:['*AI Engineer for Developers Associate (DataCamp).','*Fundamentals of Deep Learning (NVIDIA).','*Neo4j Fundamentals (Neo4j).']},
 {k:'photo photos photography photographer camera pictures hobby hobbies',a:'He photographs streets, nature and night skies.',from:'moemensuper.crevado.com',t:'MoemenSuper Photography',l:['*Street, nature and astrophotography.']},
 {k:'contact email mail reach linkedin github',a:'Write to ouerghuimoemen@gmail.com.',from:'CV, contact',t:'Contact',l:['*ouerghuimoemen@gmail.com','github.com/MoemenSuper']}
];
const words=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z0-9]+/g)||[];
// picks the page sharing the most words with the question; none shared means no answer
const find=q=>{const w=new Set(words(q));let best=-1,top=0;DOCS.forEach((d,i)=>{const n=d.k.split(' ').filter(x=>w.has(x)).length;if(n>top){top=n;best=i}});return best};
const asked={doc:-1,no:false,was:false,t0:-9};
let T=0;
function ask(q){
  if(!q.trim())return;
  const d=find(q);asked.was=asked.no;asked.doc=d;asked.no=d<0;asked.t0=T;
  const s=$('#say');s.textContent='';
  if(d<0){s.textContent="No page says that, so I won't answer."}
  else{const m=document.createElement('mark'),f=document.createElement('small');m.textContent=DOCS[d].a;f.textContent='Source: '+DOCS[d].from;s.append(m,f)}
  paper3d?.page(d);
}
let paper3d=null;
$('#chips').innerHTML=[...DOCS.filter(d=>d.q).map(d=>d.q),'Can he cook?'].map(q=>`<button type="button">${q}</button>`).join('');
$('#chips').onclick=e=>{const b=e.target.closest('button');if(b){$('#q').value=b.textContent;ask(b.textContent)}};
$('#ask').onsubmit=e=>{e.preventDefault();ask($('#q').value)};

/* ---------- photographs, full size ---------- */
let shown=0;const box=$('#box'),show=i=>{shown=(i+PHOTOS.length)%PHOTOS.length;$('#big').src=PHOTOS[shown].src;$('#big').alt=PHOTOS[shown].alt;if(!box.open)box.showModal()};
$('#look').onclick=()=>show(0);$('#prev').onclick=()=>show(shown-1);$('#next').onclick=()=>show(shown+1);$('#shut').onclick=()=>box.close();
box.onclick=e=>{if(e.target===box)box.close()};
box.onkeydown=e=>{if(e.key==='ArrowLeft')show(shown-1);if(e.key==='ArrowRight')show(shown+1)};

/* ---------- which project is on screen ---------- */
const root=document.documentElement,head=$('header'),cv=$('#cv'),marks=[...document.querySelectorAll('main>i')],els=marks.map(m=>$('.scene.'+m.id)),
 colours=els.map(e=>{const c=getComputedStyle(e);return{bg:c.getPropertyValue('--bg').trim(),ink:c.getPropertyValue('--ink').trim()}});
const touch=matchMedia('(pointer:coarse)');
let deep=true,cur=-1,was=-1,step=500,cvTop=9e9,panel=600,solid;
// page positions are measured when they change, never while drawing
function measure(){step=marks[1].offsetTop-marks[0].offsetTop;cvTop=cv.offsetTop;panel=els[Math.max(0,cur)].querySelector('.copy').offsetTop;if(cur<1)els[0].style.setProperty('--panel',panel+'px')}
addEventListener('resize',measure);new ResizeObserver(measure).observe(document.body);
function tick(t){if(!deep)return;requestAnimationFrame(tick);
  const n=clamp(Math.floor(scrollY/step+(touch.matches?.5:.4)),0,els.length-1);
  if(n!==cur){was=cur;cur=n;for(const k in colours[n])root.style.setProperty('--'+k,colours[n][k]);els.forEach((e,i)=>e.classList.toggle('on',i===n));document.querySelectorAll('header nav a').forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+marks[n].id));measure();paper3d?.enter()}
  const so=scrollY>cvTop-64||n===1||n===3;if(so!==solid)head.classList.toggle('solid',solid=so);
  if(n===1&&!paper3d&&!$('#say').textContent)ask(DOCS[1].q);
  paper3d?.frame(t)}
// no 3D here, or too slow for it: ordinary sections, each with a still picture of its scene
function flat(){if(!deep)return;deep=false;const at=scrollY>cvTop-innerHeight/2?cv:cur>0?els[cur]:null;
  paper3d=null;load.remove();root.className='';root.removeAttribute('style');marks.forEach((m,i)=>els[i].prepend(m));if(!$('#say').textContent)ask(DOCS[1].q);at?.scrollIntoView({behavior:'instant'})}

/* ---------- loading: each part that is ready adds sheets to the pile ---------- */
const load=$('#load'),steps=[],got=(n,what)=>{load.goal=Math.min(N,load.goal+n);steps.push(what+' '+Math.round(performance.now()))};

/* ---------- 3D ---------- */
const grab=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(Error('could not load '+src));document.head.append(s)}),rest=()=>new Promise(r=>setTimeout(r));
async function start(){
const meImg=new Image;meImg.src=ME.src; // a copy of its own: the one on the page reports the size it is shown at
const css=$('#fonts'),styled=css.media==='all'?0:new Promise(r=>css.onerror=css.onload=()=>{css.media='all';r()});got(30,'page');
await Promise.all([grab('https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.min.js').then(()=>got(110,'3D library')),meImg.decode().then(()=>got(20,'picture')),
 Promise.race([Promise.resolve(styled).then(()=>Promise.all(['400 90px "Special Gothic Expanded One"','400 20px "Special Gothic"','700 20px "Special Gothic"'].map(f=>document.fonts.load(f).catch(()=>{})))),new Promise(r=>setTimeout(r,2500))]).then(()=>got(40,'lettering'))]);
const thumbs=grab('photos.js').then(()=>got(40,'photos'));thumbs.catch(()=>{});
const canvas=$('#c'),gl=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',failIfMajorPerformanceCaveat:true});
const chip=gl.getContext().getExtension('WEBGL_debug_renderer_info');if(chip&&/swiftshader|llvmpipe|basic render/i.test(gl.getContext().getParameter(chip.UNMASKED_RENDERER_WEBGL)))throw Error('no graphics chip');
// phones drop the graphics when you switch apps; three.js brings them back, and if it can't, the page goes on without
let lost;canvas.addEventListener('webglcontextlost',()=>lost=setTimeout(flat,3000));canvas.addEventListener('webglcontextrestored',()=>{clearTimeout(lost);stir=now});
const small=Math.min(innerWidth,innerHeight)<700,least=small?1.5:devicePixelRatio>1.9?1:.8;
// phones: soft shadows from 4 looks at the shadow picture instead of 17
if(small)THREE.ShaderChunk.shadowmap_pars_fragment=THREE.ShaderChunk.shadowmap_pars_fragment.replace(/shadow = \(\s*texture2DCompare\( shadowMap, shadowCoord\.xy \+ vec2\( dx0, dy0[\s\S]*?\( 1\.0 \/ 17\.0 \);/,'float an=6.2832*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));vec2 r1=vec2(cos(an),sin(an))*texelSize*shadowRadius,r2=vec2(-r1.y,r1.x)*.55;shadow=.25*(texture2DCompare(shadowMap,shadowCoord.xy+r1,shadowCoord.z)+texture2DCompare(shadowMap,shadowCoord.xy-r1,shadowCoord.z)+texture2DCompare(shadowMap,shadowCoord.xy+r2,shadowCoord.z)+texture2DCompare(shadowMap,shadowCoord.xy-r2,shadowCoord.z));');
// as sharp as the screen itself, up to about 4 million dots
let sharp=Math.min(devicePixelRatio,small?2.5:2,Math.max(1,Math.sqrt(4.2e6/innerWidth/innerHeight))),judge=9e9;gl.setPixelRatio(sharp);gl.shadowMap.enabled=true;gl.shadowMap.type=THREE.PCFShadowMap;gl.shadowMap.autoUpdate=false;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(35,1,.1,120),bg=new THREE.Color('#ff6a0d');scene.background=bg;
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);

// one picture holds everything a sheet can show: 3 written pages, the CV, 12 photographs
const CW=512,CH=Math.round(CW*H),at=document.createElement('canvas');at.width=CW*4;at.height=CH*4;const g=at.getContext('2d');
const wrap=(g,s,x,y,w,lh)=>{let l='';for(const k of s.split(' ')){if(g.measureText(l+k).width>w){g.fillText(l,x,y);y+=lh;l=''}l+=k+' '}g.fillText(l,x,y);return y+lh};
const WIDE='"Special Gothic Expanded One",Arial',TXT='"Special Gothic",Arial';
const PAGES=[
 ['BCT Regulatory Search',['Ask a BCT regulation question. Get a grounded answer you can open on the cited PDF page.','You type a question in French or Arabic. The stack retrieves passages from the PDF corpus, drafts an answer that may only cite retrieved evidence, then opens the real source page.','!Citation checks block invented filenames and pages.','Treat every answer as a research aid. Open the cited page and decide for yourself.','Conversation history in SQLite. Incremental ingestion of a new PDF without rebuilding the whole corpus.']],
 ['The Other Alex',['Alex works best as slow-burn psychological horror. Use commands to test or film a scene, then leave space.','Hint: a subtle sign that Alex may be nearby.','Pressure: a stronger, paranoia-building scare.','Manifestation: a direct appearance or major reveal.','Mimic: a false player using a real player\'s name, skin, or equipment.','For a reveal, have the player look away before running the command.']],
 ['HeatMap',['HeatMap turns real-world movement into territory on a map.','Track sessions using live GPS and step counter data. Claim map territory based on the path you walk or run.','When the user closes a loop or covers enough area, the territory is stored.','Detect suspicious movement patterns and reject fake GPS locations.','Receive notifications when significant territory is lost.']],
 ['Moemen Ouerghi',['Software engineering student in Tunis.','AI and RAG intern, Central Bank of Tunisia. July to October 2026.','Creator of The Other Alex. December 2025 to today.','Chifaa. HeatMap. Socle.','Faculty of Sciences of Tunis, 2024 to 2027.','Available from February 2027.']]];
const sheet=(g,x,CW,[t,l],i)=>{const u=CW/724;g.fillStyle='#fff';g.fillRect(x,0,CW,CW*H+1);g.fillStyle='#1c0d04';g.font=`400 ${(i==3?66:50)*u}px ${WIDE}`;let y=wrap(g,t,x+62*u,120*u,CW-120*u,64*u)+34*u;
  for(const s of l){g.font=`400 ${27*u}px ${TXT}`;const m=s[0]==='!';if(m){g.fillStyle='#ff6a0d';g.fillRect(x+54*u,y-29*u,CW-108*u,42*u);g.fillStyle='#1c0d04'}y=wrap(g,m?s.slice(1):s,x+62*u,y,CW-124*u,38*u)+24*u}};
g.fillStyle='#fff';g.fillRect(0,0,at.width,at.height);PAGES.forEach((p,i)=>sheet(g,i*CW,CW,p,i));got(25,'pages');await rest();
const atlas=new THREE.CanvasTexture(at);atlas.colorSpace=THREE.SRGBColorSpace;atlas.anisotropy=8;
// the photographs arrive last, one at a time, and are printed on sheets that were blank until then
async function develop(){await thumbs;const cell=document.createElement('canvas'),c=cell.getContext('2d'),t=new THREE.CanvasTexture(cell);cell.width=CW;cell.height=CH;t.colorSpace=THREE.SRGBColorSpace;let to;atlas.generateMipmaps=false; // the smaller copies are made once, after the last photo
  for(const[i,src]of THUMBS.entries()){const m=new Image;m.src=src;try{await m.decode()}catch{continue}const x=(i+4)%4*CW,y=(i+4>>2)*CH,b=CW*.045;g.drawImage(m,x+b,y+b,CW-2*b,CH-2*b);c.drawImage(at,x,y,CW,CH,0,0,CW,CH);gl.copyTextureToTexture(to=new THREE.Vector2(x,at.height-y-CH),t,atlas);got(6,'photo');await rest()}
  atlas.generateMipmaps=true;if(to)gl.copyTextureToTexture(to,t,atlas)}

// the sheets: a plane that can curl, be cut into a petal, or glow
const geo=new THREE.PlaneGeometry(1,H,...small?[4,5]:[6,9]),aM=new THREE.InstancedBufferAttribute(new Float32Array(N*4),4),aP=new THREE.InstancedBufferAttribute(new Float32Array(R.map(r=>r[0])),1);
geo.setAttribute('aM',aM);geo.setAttribute('aP',aP); // aM: curl, petal, glow, cell
const uT={value:0},uF={value:0};
const curl=`float cb=aM.x+sin(uT*2.3+aP*6.283)*uF;`,cut=`if(vM.y>.01){vec2 q=vec2(vU.x*2.-1.,vU.y);float w=pow(smoothstep(-.02,.72,q.y),.75)*sqrt(clamp(1.-pow(max(0.,q.y-.6)/.4,2.),0.,1.));if(abs(q.x)>mix(1.,w,vM.y)||q.y>mix(1.01,.985-.1*exp(-q.x*q.x*26.),vM.y))discard;}`;
const bendable=(m,petal)=>{const cutter=petal?cut:'';m.customProgramCacheKey=()=>'paper'+!!petal;m.onBeforeCompile=s=>{s.uniforms.uT=uT;s.uniforms.uF=uF;
  s.vertexShader='attribute vec4 aM;attribute float aP;uniform float uT,uF;varying vec4 vM;varying vec2 vU;\n'+s.vertexShader
   .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>\n${curl}objectNormal=normalize(vec3(-cb*.5*position.y,-cb*(position.y+.5*position.x),1.));`)
   .replace('#include <begin_vertex>',`#include <begin_vertex>\n vM=aM;vU=uv;{${curl}transformed.z+=cb*(.5*position.y*position.y+.5*position.x*position.y);}`)
   .replace('#include <uv_vertex>',`#include <uv_vertex>\n#ifdef USE_MAP\n vec2 k=mix(vec2(.004),vec2(.996),uv);float ce=max(aM.w,0.);vMapUv=vec2((mod(ce,4.)+k.x)/4.,1.-(floor(ce/4.)+1.-k.y)/4.);\n#endif`);
  s.fragmentShader='varying vec4 vM;varying vec2 vU;\n'+s.fragmentShader
   .replace('#include <map_fragment>',`${cutter}vec3 pap=(gl_FrontFacing&&vM.w>-.5)?texture2D(map,vMapUv,-.7).rgb:vec3(.955);diffuseColor.rgb*=pap;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.62,.05),vM.y*(1.-smoothstep(.1,.3,vU.y)));`)
   .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=vec3(vM.z);')
   .replace('#include <alphatest_fragment>',`#include <alphatest_fragment>\n#ifndef USE_MAP\n${cutter}\n#endif`)};return m};
const paperMat=[0,1].map(p=>bendable(new THREE.MeshLambertMaterial({map:atlas,side:THREE.DoubleSide}),p)),depthMat=[0,1].map(p=>bendable(new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:THREE.DoubleSide}),p));
const mesh=new THREE.InstancedMesh(geo,paperMat[0],N);
mesh.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(N*3).fill(1),3);mesh.customDepthMaterial=depthMat[0];
mesh.castShadow=mesh.receiveShadow=true;mesh.frustumCulled=false;mesh.boundingSphere=new THREE.Sphere(V(),1e3);scene.add(mesh);

// light, and invisible walls that only catch shadows
const sky=new THREE.HemisphereLight(0xffffff,0xffffff,2),sun=new THREE.DirectionalLight(0xffffff,2),torch=new THREE.SpotLight(0xffe2bd,0,0,.17,.75,0);
sun.position.set(-7,12,16);sun.castShadow=true;sun.shadow.mapSize.setScalar(small?1536:2048);Object.assign(sun.shadow.camera,{left:-21,right:21,top:16,bottom:-16,near:1,far:60});sun.shadow.bias=-.0035;sun.shadow.normalBias=.06;sun.shadow.radius=2.5;
scene.add(sky,sun,torch,torch.target);
const plane=(m,rx=0)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(120,80),m);o.rotation.x=rx;o.receiveShadow=true;scene.add(o);return o};
const wall=plane(new THREE.ShadowMaterial({color:0x2a0a00})),floor=plane(new THREE.ShadowMaterial({color:0x100820}),-Math.PI/2);
const room=[plane(new THREE.MeshLambertMaterial({color:0x4a3a30,transparent:true})),plane(new THREE.MeshLambertMaterial({color:0x4a3a30,transparent:true}),-Math.PI/2)];room[0].position.z=-3.2;room[1].position.y=-4.82;room.forEach(r=>r.renderOrder=-2);

// the name, painted on the wall behind the paper
const nc=document.createElement('canvas'),ng=nc.getContext('2d');nc.width=2400;nc.height=1000;let ny=0;
for(const w of['MOEMEN','OUERGHI']){ng.font=`400 400px ${WIDE}`;const z=400*2390/ng.measureText(w).width;ng.font=`400 ${z}px ${WIDE}`;const m=ng.measureText(w);ng.fillStyle='#1c0d04';ny+=m.actualBoundingBoxAscent;ng.fillText(w,2,ny);ny+=52}
const NW=16,NH=NW*nc.height/2400,NT=NW*(ny-52)/2400,nt=new THREE.CanvasTexture(nc);nt.colorSpace=THREE.SRGBColorSpace;nt.anisotropy=8;
const name=new THREE.Mesh(new THREE.PlaneGeometry(NW,NH),new THREE.MeshBasicMaterial({map:nt,transparent:true}));name.renderOrder=-1;scene.add(name); // always drawn before the wall that catches the shadows, or that wall hides it when the mouse tilts the view

// Moemen, standing in the storm
const mt=new THREE.Texture(meImg);mt.colorSpace=THREE.SRGBColorSpace;mt.anisotropy=4;mt.needsUpdate=true;
const me=new THREE.Mesh(new THREE.PlaneGeometry(ME.w/ME.h,1),new THREE.MeshLambertMaterial({map:mt,transparent:true,alphaTest:.03,color:0xfff3e4}));me.renderOrder=1;me.castShadow=me.receiveShadow=true;me.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:mt,alphaTest:.5});scene.add(me);
const MZ=1.6,hero={x:3.4,y:-5,F:1,nh:10};

// the page that answers: once plain, once highlighted, and the highlight is wiped across
const leaf=()=>{const c=document.createElement('canvas');c.width=1024;c.height=1448;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t},pA=leaf(),pB=leaf(),uS={value:0};
const pgeo=new THREE.PlaneGeometry(1,H,10,14);{const p=pgeo.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,.09*(p.getY(i)**2+.6*p.getX(i)*p.getY(i)))}
const page=new THREE.Mesh(pgeo,new THREE.MeshBasicMaterial({map:pA,side:THREE.DoubleSide}));page.material.onBeforeCompile=s=>{s.uniforms.uS=uS;s.uniforms.pB={value:pB};s.fragmentShader='uniform float uS;uniform sampler2D pB;\n'+s.fragmentShader.replace('#include <map_fragment>','diffuseColor*=vMapUv.x<uS?texture2D(pB,vMapUv):texture2D(map,vMapUv);')};page.castShadow=true;page.visible=false;scene.add(page);
// the CV on top of the last pile, sharp enough to read
const cvT=leaf();sheet(cvT.image.getContext('2d'),0,1024,PAGES[3],3);const topS=new THREE.Mesh(new THREE.PlaneGeometry(1,H),new THREE.MeshLambertMaterial({map:cvT}));topS.receiveShadow=true;topS.visible=false;scene.add(topS);
const ans={i:-1,p:0,doc:-1};
const drawAnswer=d=>{if(d!==ans.doc){ans.doc=d;drawPage(pA,d,false);drawPage(pB,d,true)}};
function drawPage(tex,doc,lit){const d=DOCS[doc],pg=tex.image.getContext('2d');pg.fillStyle='#fff';pg.fillRect(0,0,1024,1448);pg.fillStyle='#66574d';pg.font=`400 34px ${TXT}`;pg.fillText(d.from,90,130);pg.fillStyle='#1c0d04';pg.font=`400 74px ${WIDE}`;let y=wrap(pg,d.t,90,250,850,86)+50;
  for(const s of d.l){const m=s[0]==='*',t=m?s.slice(1):s;pg.font=`${m?700:400} 46px ${TXT}`;if(m){let l='',yy=y;const ls=[];for(const k of t.split(' ')){if(pg.measureText(l+k).width>840){ls.push(l);l=''}l+=k+' '}ls.push(l);pg.fillStyle=lit?'#ff6a0d':'#fff';ls.forEach(x=>{pg.fillRect(76,yy-47,pg.measureText(x.trim()).width+28,64);yy+=66});pg.fillStyle='#1c0d04'}y=wrap(pg,t,90,y,840,66)+34}
  tex.needsUpdate=true}

/* ---------- where things are ---------- */
const o={p:V(),q:new THREE.Quaternion(),s:V(),b:0,r:0,g:0,c:-1,t:new THREE.Color(),snap:false};
const E=new THREE.Euler(),QA=new THREE.Quaternion(),QB=new THREE.Quaternion(),VA=V(),VB=V(),VC=V();
const turn=(x,y,z,k='XYZ')=>o.q.setFromEuler(E.set(x,y,z,k));
const mouse={x:0,y:0,on:false,down:false,moved:0,last:0},ray=new THREE.Raycaster(),hit=V(),pl=new THREE.Plane();
let tall=false,now=0,since=0,dtNow=0;
const aim=(n,c)=>{ray.setFromCamera(mouse,cam);pl.setComponents(n.x,n.y,n.z,c);return ray.ray.intersectPlane(pl,hit)};
const FZ=V(0,0,1),FY=V(0,1,0),WHITE=new THREE.Color(1,1,1),ORANGE=new THREE.Color('#ff6a0d');

const flow=new Float32Array(N);
// Alex
const PX=.3,skin=ALEX.map(a=>new THREE.Color('#'+a[2])),grin=SMILE.map(c=>new THREE.Color('#'+c)),glowA=ALEX.map(a=>a[2]==='ffffff'),glowB=SMILE.map(c=>c==='ffffff');
const her={near:0,away:0,yaw:0,x:0,y:0};
// HeatMap
const own=new Uint8Array(N),ownT=new Float32Array(N).fill(-99);let path=[],demo=-1,runner=null; // runner: where a tapped loop goes
const ax=c=>c+Math.floor(c/5)*.55-(34+6*.55)/2,ay=r=>r+Math.floor(r/4)*.55-(12+3*.55)/2;
const tile=(i,v)=>{const a=ax(i%35),b=ay(i/35|0);return tall?v.set(b,0,-a):v.set(a,0,b)};
const rib=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial({color:0xff6a0d,depthTest:false,side:THREE.DoubleSide,transparent:true}));rib.renderOrder=5;rib.frustumCulled=false;rib.visible=false;scene.add(rib);
{const n=1200;rib.geometry.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*6),3));const ix=[];for(let i=0;i<n-1;i++)ix.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);rib.geometry.setIndex(ix)}
function ribbon(){const a=rib.geometry.attributes.position,n=Math.min(path.length,1200);for(let i=0;i<n;i++){const p=path[i],q=path[Math.max(0,i-1)],r=path[Math.min(n-1,i+1)];let dx=r[0]-q[0],dz=r[1]-q[1],l=Math.hypot(dx,dz)||1;dx*=.13/l;dz*=.13/l;a.setXYZ(i*2,p[0]-dz,.25,p[1]+dx);a.setXYZ(i*2+1,p[0]+dz,.25,p[1]-dx)}a.needsUpdate=true;rib.geometry.setDrawRange(0,Math.max(0,n-1)*6);rib.visible=n>1}
const inside=(x,z,P)=>{let k=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[p,q]=P[j];if((b>z)!==(q>z)&&x<(p-a)*(z-b)/(q-b)+a)k=!k}return k};
const tally=()=>$('#own').textContent=`You hold ${own.reduce((a,b)=>a+b,0)} of 455 blocks`;
function claim(){if(path.length<8)return;path.push(path[0]);ribbon();const m=path.reduce((a,p)=>[a[0]+p[0]/path.length,a[1]+p[1]/path.length],[0,0]);for(let i=0;i<N;i++){tile(i,VA);if(!own[i]&&inside(VA.x,VA.z,path)){own[i]=1;ownT[i]=now+Math.hypot(VA.x-m[0],VA.z-m[1])*.05}}tally();stir=now}
$('#wipe').onclick=()=>{own.fill(0);ownT.fill(-99);path=[];demo=-1;ribbon();tally();stir=now};
// roses
const rose=Array.from({length:91},(_,i)=>{const a=i*2.39996,r=.645*Math.sqrt(i+.35);return{x:Math.cos(a)*r,y:Math.sin(a)*r,open:0}}),TINT=['#e0265c','#f0608a','#fff4f6','#c4124a','#ff9ab5'].map(c=>new THREE.Color(c));
// photographs
const spin={a:.2,v:0};

const SC=[
{id:'hero',sky:2,sun:1.9,wall:.24,floor:0,wz:-1.1,up:0,fit:[17.2,9],dir:[0,0,1],off:[0,0],flutter:.16,rate:4,
 at(i){const r=R[i],k=i%20,u=(r[2]+(calm?0:now*(.02+.012*r[0])))%1,F=hero.F,sway=Math.sin(now*.5+r[0]*TAU);o.snap=u<flow[i]&&since>1;flow[i]=u;let x,y,z;
  // it all flies below the menu, and thins out towards the name
  if(k<2){x=mix(-1,1,u)*hero.nh*(tall?.45:1.25);y=tall?hero.y+r[1]*8*F:-2.2+r[1]*6;z=.2+r[0]*1.1} // strays
  else if(k<11){const dx=(r[1]+r[3]-1+sway*.05)*5.4*F;x=hero.x+dx*(dx<0&&!tall?.46:1);y=hero.y+mix(-1.5,8.7,u)*F;z=-.5+r[0]*1.5} // behind him
  else if(k<16){const l=k%2;x=hero.x+(l?-(2.35+r[1]*1.5):2.45+r[1]*2.6)*F+sway*.25;y=hero.y+mix(-2,l?4.6:7.4,u)*F;z=2.4+r[0]*2.2} // at his sides
  else{x=hero.x+(r[1]-.5)*7.4*F;y=hero.y+(-.5+r[3]*1.5+sway*.12)*F;z=2.2+r[0]*2.4} // the heap at his feet
  o.p.set(x,y,z);o.s.setScalar((k<2?.42:.62+r[3]*.36)*F**.85*(k>15||calm?1:clamp(Math.min(u,1-u)*8,.001,1)));turn(r[1]*TAU+now*(.2+r[0]*.3)*(k>15?.15:1),r[2]*TAU+u*7,r[3]*TAU);
  if(mouse.on&&aim(FZ,-2)){VA.set(o.p.x-hit.x,o.p.y-hit.y,0);const d=VA.length();if(d<2.6){o.p.addScaledVector(VA.normalize(),(2.6-d)*.9);o.p.z+=(2.6-d)*.5}}
  o.b=.35*(r[0]-.4);o.c=i%3}},
{id:'bct',sky:2.05,sun:1.5,wall:.2,floor:0,wz:-1.2,fit:[17,10.4],tallfit:[8,10.4],dir:[0,0,1],off:[.12,0],flutter:.02,rate:5,
 at(i){const c=i%35,r=i/35|0,a=(c-17)*.056,D=15,k=ans.i<0?17+6*35:ans.i,d=Math.hypot(c-k%35,r-(k/35|0)),e=ease((now-asked.t0-d*.035)/.55);
  o.p.set(Math.sin(a)*D,(6-r)*1.13,(1-Math.cos(a))*D);const f=asked.no?e:asked.was?1-e:0,pulse=asked.no||asked.was?0:Math.sin(Math.PI*e)*.7;
  turn(0,-a+Math.PI*f+pulse,0);o.p.z+=Math.sin(Math.PI*e)*.8;o.s.setScalar(i===ans.i&&page.visible?.001:.74);o.b=.05*(R[i][0]-.5);o.c=i%3}},
{id:'alex',sky:.05,sun:0,torch:3.4,wall:0,floor:0,wz:-3,fit:[7,11.6],dir:[0,0,1],off:[.17,-.065],up:.175,flutter:0,rate:5,
 at(i){const n=her.near,dz=[0,3.4,6.6,9.6][n],dy=[0,-.6,-1.8,-2.75][n];
  if(i<ALEX.length){const[x,y]=ALEX[i];o.p.set((x-7.5)*PX,(15.5-y)*PX,y<8?.32:(x<4||x>11)?0:.1);if(y<8){const s=Math.sin(her.yaw),c=Math.cos(her.yaw),X=o.p.x,Z=o.p.z;o.p.set(X*c+Z*s,o.p.y,Z*c-X*s);turn(0,her.yaw,0)}else turn(0,0,0);
   o.p.x+=her.x;o.p.y+=dy;o.p.z+=dz;const k=PX*.95;o.s.set(k,k/H,k);const G=n>2?glowB[i]:glowA[i];o.t.copy(n>2?grin[i]:skin[i]);o.g=G?.95:0;o.snap=her.snap}
  else{const r=R[i];o.p.set((r[0]-.5)*17,-4.76+r[2]*.05,mix(-2.8,5,r[1]));turn(-Math.PI/2+(r[2]-.5)*.12,(r[1]-.5)*.12,r[3]*TAU);o.s.setScalar(.62);o.b=.25*r[2];o.c=i%3}}},
{id:'heat',sky:2,sun:1.7,wall:0,floor:.3,wz:-9,fy:-.02,fit:[39,20],tallfit:[15.6,20],dir:[0,.68,.73],talldir:[0,.93,.36],off:[0,-.19],lowoff:[0,-.3],flutter:0,rate:5,
 at(i){tile(i,o.p);const e=ease((now-ownT[i])/.7),k=own[i]?e:0;o.p.y=.02+(own[i]?Math.sin(Math.PI*e)*1.6:0)+k*.2;turn(-Math.PI/2+(own[i]?TAU*e:0),0,0);o.s.set(.93,.93/H,.93);o.t.copy(WHITE).lerp(ORANGE,k)}},
{id:'rose',sky:2.15,sun:1.5,wall:.2,floor:0,wz:-3.6,fit:[18,12.6],tallfit:[13,12.6],dir:[0,-.05,1],off:[-.17,0],lowoff:[-.23,0],flutter:.03,rate:4.5,
 at(i){const f=i/5|0,k=i%5,F=rose[f],rr=F.x*F.x+F.y*F.y,op=F.open,z=-rr*.055;VA.set(F.x*.16,F.y*.16,1).normalize();QA.setFromUnitVectors(FZ,VA);QB.setFromAxisAngle(FZ,k/5*TAU+f*1.3+op*.25);o.q.copy(QA).multiply(QB);QB.setFromEuler(E.set(mix(1.15,.34,op),0,0));o.q.multiply(QB);
  const s=.62;VB.set(0,s*H*.5,0).applyQuaternion(o.q);o.p.set(F.x,F.y,z+k*.012+(f%3)*.13+op*.25+Math.sin(now*.9+f)*.05).add(VB);o.s.set(s*1.22,s,s);o.b=-.42;o.r=1;o.t.copy(TINT[(f*7+(f/8|0))%5])}},
{id:'photo',sky:2.9,sun:.35,wall:0,floor:0,wz:-9,fit:[11.4,8],tallfit:[5.5,7],up:.14,dir:[0,.16,1],off:[.1,.07],lowoff:[.2,.12],flutter:0,rate:4,
 at(i){const n=PHOTOS.length;if(i<n){const a=i/n*TAU+spin.a,D=tall?4.4:5.6;o.p.set(Math.sin(a)*D,0,Math.cos(a)*D-D+1.6);turn(0,a,0);o.s.setScalar(tall?2:2.35);o.b=.07;o.c=i+4}
  else{const r=R[i],a=r[0]*TAU,d=4+r[1]*24;o.p.set(Math.cos(a)*d,Math.sin(a)*d*.7,-9-r[2]*18);turn(0,0,r[3]*TAU);o.s.setScalar((.035+.11*r[3]**4)*(calm?1:.8+.35*Math.sin(now*(1+r[1]*2)+r[0]*9)));o.g=.95}}},
{id:'end',sky:1.75,sun:2,wall:0,floor:.34,wz:-30,fy:-1.6,fit:[8.4,6.6],tallfit:[6.2,5.6],up:.12,dir:[.12,.86,.72],off:[.2,0],flutter:0,rate:5,
 at(i){const r=R[i],m=i<3?.25:1;o.p.set((r[0]-.5)*.05*m,-1.58+(N-1-i)*.0052,(r[1]-.5)*.05*m);turn(-Math.PI/2,0,(r[2]-.5)*.09*m-.22);o.s.setScalar(3.1);o.c=i?i%3:3},
 wait:i=>(N-i)/N*.45}
];
SC.forEach((s,i)=>s.col=new THREE.Color(colours[i].bg));

/* ---------- moving ---------- */
const P=new Float32Array(N*3),Q=new Float32Array(N*4),Z=new Float32Array(N*3),delay=new Float32Array(N),mat=new THREE.Matrix4(),pv=V(),qv=new THREE.Quaternion(),sv=V(),col=new THREE.Color();
let beat=false,still=false,t0=0,stir=0,vw=0,vh=0; // stir: when something last set the sheets moving
const L={sky:2,sun:2,torch:0,wall:.2,floor:0,wz:-1,fy:-2,name:1,room:0},C={p:V(0,0,16),t:V(),x:0,y:0},want={p:V(),t:V(),x:0,y:0};
function enter(jump){const s=SC[cur];t0=stir=now;for(let i=0;i<N;i++)delay[i]=jump?-9:s.wait?s.wait(i):R[i][2]*.22;
  canvas.className=s.id==='heat'?'draw':s.id==='photo'?'grab':s.id==='alex'?'dark':'';
  her.near=her.away=0;if(s.id==='heat'&&!own.some(x=>x))demo=0;else{demo=-1}if(s.id!=='heat'){path=[];ribbon()}if(calm&&!jump)settle()}
function frameCam(){const s=SC[cur],w=vw,h=vh,asp=w/h,f=tall&&s.tallfit||s.fit,low=!tall&&h<480&&s.lowoff,ox=tall?0:low?low[0]:s.off[0],oy=tall?s.up??.21:low?low[1]:s.off[1],uw=1-Math.abs(ox)*1.5,uh=tall?(s.up===0?1:.56):1;
  const need=Math.max(f[1]/uh,f[0]/(asp*uw)),d=need/(2*Math.tan(cam.fov*Math.PI/360)),D=VA.fromArray(tall&&s.talldir||s.dir).normalize();
  want.t.set(0,0,0);want.p.copy(D).multiplyScalar(d);if(mouse.on&&!calm&&s.id!=='heat'&&s.id!=='alex'){want.p.x+=mouse.x*d*.035;want.p.y+=mouse.y*d*.02}want.x=ox;want.y=oy;
  const nh=need,nt=nh/2-nh*(tall?.085:.12),nw=nh*asp,ns=(tall?nw*.93:nw*(.75-.2/asp))/NW,nz=L.wz-.02,nk=1-nz/d;name.scale.setScalar(ns*nk);name.position.set((tall?0:-nw*.45+NW*ns/2)*nk,(nt-NH*ns/2)*nk,nz);
  if(cur===0){const z=1-MZ/d,top=tall?nt-NT*ns+.1:nh/2-nh*.12,bot=tall?nh/2-nh*panel/h-.5:-nh/2-.3;hero.nh=nh;hero.x=tall?0:nh*asp*.295*z;hero.y=bot*z;hero.F=(top-bot)*z/8.75;me.scale.setScalar((top-bot)*z)}
  me.position.set(hero.x,hero.y+me.scale.y/2-(1-L.name)*me.scale.y*.35,MZ)}
function update(dt){
  now+=dt;T=now;dtNow=dt;since=now-t0;const s=SC[cur],k3=1-Math.exp(-dt*5.5),k5=1-Math.exp(-dt*8);
  for(const k in L){const v=k==='name'?+(cur===0):k==='room'?+(s.id==='alex'):s[k]??(k==='fy'?-2:0);L[k]+=(v-L[k])*(k==='name'?1-Math.exp(-dt*9):k5)}
  bg.lerp(s.col,k5);frameCam();C.p.lerp(want.p,k3);C.t.lerp(want.t,k3);C.x+=(want.x-C.x)*k3;C.y+=(want.y-C.y)*k3;
  cam.position.copy(C.p);cam.lookAt(C.t);cam.setViewOffset(vw,vh,-C.x*vw,C.y*vh,vw,vh);cam.updateMatrixWorld();
  sky.intensity=L.sky;sun.intensity=L.sun;torch.intensity=L.torch;wall.position.z=L.wz;wall.material.opacity=L.wall;floor.position.y=L.fy;floor.material.opacity=L.floor;wall.visible=L.wall>.004;floor.visible=L.floor>.004;
  name.material.opacity=me.material.opacity=L.name;name.visible=me.visible=L.name>.01;room.forEach(r=>{r.material.opacity=L.room;r.visible=L.room>.02});uT.value=calm?0:now;uF.value+=(s.flutter-uF.value)*k5;

  her.snap=false;
  if(s.id==='alex'){ // the torch follows the pointer; when it has been off her for a moment, she is closer
    const dz=[0,3.4,6.6,9.6][her.near];
    if(mouse.on&&aim(FZ,-dz-.2)){her.tx=hit.x;her.ty=hit.y}else{her.tx=Math.sin(now*.55)*4.2;her.ty=2.2+Math.sin(now*.8)*1.4}
    torch.position.copy(cam.position).add(VA.set(1.2,-.8,0));torch.target.position.set(her.tx,her.ty,dz);torch.target.updateMatrixWorld();
    her.yaw+=(clamp(her.tx*.12,-.5,.5)-her.yaw)*(1-Math.exp(-dt*4));
    her.away=since>1.6&&(mouse.on||!calm)&&Math.abs(her.tx)>2.7?her.away+dt:0;if(her.away>.9&&her.near<3){her.near++;her.away=0;her.snap=true}}
  if(s.id==='heat'){
    if(demo>=0&&since>.8){demo+=dt/(runner?.45:1.1);const n=Math.floor(clamp(demo)*70);while(path.length<n){const a=path.length/70*TAU,r=1+.18*Math.sin(a*3+1);path.push(runner?[runner[0]+Math.cos(a)*runner[2]*r,runner[1]+Math.sin(a)*runner[2]*r]:tall?[Math.sin(a)*4.4*r,Math.cos(a)*6*r-3]:[Math.cos(a)*7.4*r+3.4,Math.sin(a)*4.3*r+.4])}ribbon();if(demo>=1){claim();demo=-1;runner=null}}}
  rib.material.opacity=s.id==='heat'?1:0;
  if(s.id==='rose'){const m=mouse.on&&aim(FZ,0);rose.forEach((F,i)=>{const d=m?Math.hypot(F.x-hit.x,F.y-hit.y):99,w=calm?1:.62+.38*Math.sin(now*.7-Math.hypot(F.x,F.y)*.8+i*.02);F.open+=((d<2.2?1:w)-F.open)*(1-Math.exp(-dt*4))})}
  if(s.id==='photo'){if(!mouse.down){spin.v*=Math.exp(-dt*2.2);spin.a+=(spin.v+(calm?0:-.07))*dt}}
  if(s.id==='bct'&&asked.doc>=0&&ans.i>=0){ans.p+=(1-ans.p)*(1-Math.exp(-dt*6));const e=clamp(ans.p);ray.setFromCamera(tall?VA.set(0,1-(panel+44)/vh,0):VA.set(.46,-.03,0),cam);const D=tall?11:9;VB.copy(ray.ray.direction).multiplyScalar(D).add(cam.position);page.position.lerpVectors(ans.from,VB,e);page.position.y+=Math.sin(Math.PI*e)*.9;
    QA.copy(cam.quaternion).multiply(QB.setFromEuler(E.set(-.03,-.1,.035)));page.quaternion.slerpQuaternions(ans.q,QA,e);const fh=2*D*Math.tan(cam.fov*Math.PI/360)*(tall?clamp((panel-64)/vh,.2,.6):.74)/H;page.scale.setScalar(mix(.74,fh,e));
    uS.value=clamp((now-asked.t0-.35)/.4);page.visible=true}
  else if(page.visible)page.visible=false;

  const e=mesh.instanceMatrix.array,cA=mesh.instanceColor.array,m=aM.array;
  // the wall, the city and the last pile lie still once they have settled, so they aren't worked out again
  if(!((cur===1||cur===3||cur===6)&&now-stir>4)){for(let i=0;i<N;i++){const S=since-delay[i];if(S<0&&!(P[i*3]===0&&Z[i*3]===0))continue;
    o.b=o.r=o.g=0;o.c=-1;o.snap=false;o.t.setRGB(1,1,1);s.at(i);const j=i*3,q=i*4,first=Z[j]===0,a=o.snap||first?1:1-Math.exp(-dt*s.rate*1.75*(1+R[i][3]*.5)*ease(S/.35));
    const dx=o.p.x-P[j],dy=o.p.y-P[j+1],dz=o.p.z-P[j+2],sw=o.snap||since>2?0:.3*a;
    P[j]+=dx*a-dy*sw;P[j+1]+=dy*a+dx*sw;P[j+2]+=dz*a+Math.hypot(dx,dy)*sw*.5;
    qv.fromArray(Q,q);if(first)qv.copy(o.q);else qv.slerp(o.q,a);qv.toArray(Q,q);Z[j]+=(o.s.x-Z[j])*a;Z[j+1]+=(o.s.y-Z[j+1])*a;Z[j+2]+=(o.s.z-Z[j+2])*a;
    mat.compose(pv.fromArray(P,j),qv,sv.fromArray(Z,j)).toArray(e,i*16);
    m[q]+=(o.b-m[q])*a;m[q+1]+=(o.r-m[q+1])*a;m[q+2]+=(o.g-m[q+2])*(o.g?a:Math.min(1,a*3));if(S>.15||first)m[q+3]=o.c;
    cA[j]+=(o.t.r-cA[j])*a;cA[j+1]+=(o.t.g-cA[j+1])*a;cA[j+2]+=(o.t.b-cA[j+2])*a}
  mesh.instanceMatrix.needsUpdate=mesh.instanceColor.needsUpdate=aM.needsUpdate=true}
  const petal=+(cur===4||since<.5&&was===4);mesh.material=paperMat[petal];mesh.customDepthMaterial=depthMat[petal];
  topS.visible=s.id==='end'&&m[3]===3;if(topS.visible){topS.position.fromArray(P,0);topS.position.y+=.006;topS.quaternion.fromArray(Q,0);topS.scale.fromArray(Z,0)}
  // shadows are only redrawn while something moves
  gl.shadowMap.needsUpdate=cur===0||cur===4||s.sun>1&&now-stir<2.2;
  if(small&&(beat=!beat)&&cur!==was&&since>1)gl.shadowMap.needsUpdate=false; // phones: the shadows of drifting paper every second frame
  still=small&&(cur===1||cur===3||cur===6)&&now-stir>5&&!mouse.down}
const answer={page(d){stir=now;if(d<0){ans.i=-1;page.visible=false;return}const k=(4+d%6)*35+16+(d*5)%11;ans.i=k;ans.p=0;uS.value=0;drawAnswer(d);ans.from=V().fromArray(P,k*3);ans.q=new THREE.Quaternion().fromArray(Q,k*4)}};

// the canvas is as tall as the screen gets, so a phone's address bar sliding away doesn't resize it
function size(){stir=now;vw=canvas.clientWidth;vh=canvas.clientHeight;if(!vw)return;tall=vw<=vh;gl.setPixelRatio(sharp);gl.setSize(vw,vh,false);cam.aspect=vw/vh}
addEventListener('resize',()=>{if(canvas.clientWidth!==vw||canvas.clientHeight!==vh)size()});
const paint=()=>gl.render(scene,cam);
const settle=(sec=5)=>{for(let i=0;i<sec*30;i++)update(1/30);gl.shadowMap.needsUpdate=true;paint()};
let prev=0,slow=0,crawl=0,lastY=0,moved=0;
function frame(t){
  if(t-prev<(small?10.5:6))return; // fast screens: every second frame, evenly
  const ms=t-prev;prev=t;
  if(cur===1&&asked.t0<0&&since>.8)ask(DOCS[1].q);
  if(scrollY>cvTop&&since>2.5)return; // the CV covers the paper, so rest
  // if this device can't keep up, draw a little less sharply instead of stuttering; if even that crawls, go on without 3D
  if(scrollY!==lastY){lastY=scrollY;moved=now}
  if(now>judge&&ms<1000){slow=ms>22?slow+1:Math.max(0,slow-1);if(slow>24&&sharp>least&&now-moved>.7){sharp=Math.max(least,sharp-(small?.5:.25));slow=0;size()}
    crawl=sharp<=least&&ms>50?crawl+1:Math.max(0,crawl-2);if(crawl>45)return flat()}
  update(Math.min(.05,ms/1000));if(!still)paint()}

const pos=e=>{mouse.x=e.clientX/vw*2-1;mouse.y=1-e.clientY/vh*2};
addEventListener('pointermove',e=>{const px=mouse.x;pos(e);mouse.on=e.pointerType==='mouse'||mouse.down||SC[cur].id==='alex';
  if(!mouse.down)return;mouse.moved+=Math.abs(e.movementX)+Math.abs(e.movementY);
  if(SC[cur].id==='heat'&&aim(FY,-.25)){const l=path[path.length-1];if(!l||Math.hypot(l[0]-hit.x,l[1]-hit.z)>.25){path.push([hit.x,hit.z]);ribbon()}}
  if(SC[cur].id==='photo'){const d=(mouse.x-px)*(tall?1.1:1.9);spin.a+=d;spin.v=d*30}});
canvas.addEventListener('pointerdown',e=>{pos(e);mouse.down=true;mouse.moved=0;mouse.on=true;if(SC[cur].id==='heat'){demo=-1;path=[];ribbon();canvas.setPointerCapture(e.pointerId)}});
addEventListener('pointerup',e=>{if(!mouse.down)return;mouse.down=false;if(e.pointerType!=='mouse')mouse.on=false;
  if(SC[cur].id==='heat'){if(mouse.moved<8&&aim(FY,-.25)){runner=[hit.x,hit.z,tall?2.6:2.2];path=[];demo=0}else claim()}});
// opened by the click, not by the finger lifting: that click would land on the opened window and close it again
canvas.addEventListener('click',e=>{if(SC[cur].id!=='photo'||mouse.moved>7)return;pos(e);ray.setFromCamera(mouse,cam);const h=ray.intersectObject(mesh).find(h=>h.instanceId<PHOTOS.length);if(h)show(h.instanceId)});
addEventListener('pointercancel',()=>{if(mouse.down&&SC[cur].id==='heat'){path=[];ribbon()}mouse.down=mouse.on=false});
document.addEventListener('pointerleave',()=>{mouse.on=false});

measure();size();drawAnswer(1); // the wall's first answer is ready before anyone gets there
for(const t of [atlas,mt,nt,cvT,pA,pB]){await rest();gl.initTexture(t)}
got(25,'textures');await rest();const twin=mesh.clone();twin.material=paperMat[1];scene.add(twin);await gl.compileAsync(scene,cam);scene.remove(twin);got(45,'shaders');
// draw everything once now, hidden things too, so nothing has to be prepared in the middle of a scroll
const was0=[];scene.traverse(o=>{if(o.isMesh){was0.push([o,o.visible,o.frustumCulled]);o.visible=true;o.frustumCulled=false}});
for(const p of [1,0]){await rest();mesh.material=paperMat[p];mesh.customDepthMaterial=depthMat[p];gl.shadowMap.needsUpdate=true;gl.render(scene,cam)}
was0.forEach(([o,v,c])=>{o.visible=v;o.frustumCulled=c});got(25,'first drawing');
enter(true);update(1/60);C.p.copy(want.p);C.x=want.x;C.y=want.y;bg.copy(SC[cur].col);for(const k in L)if(k in SC[cur])L[k]=SC[cur][k];settle(calm?5:.1);
// phones: time a few real frames now and pick the sharpness this one can keep up with, so it never has to change during a scroll
if(small){const c=gl.getContext(),dot=new Uint8Array(4),time=n=>{const a=performance.now();for(let i=0;i<n;i++){gl.shadowMap.needsUpdate=true;paint();c.readPixels(0,0,1,1,c.RGBA,c.UNSIGNED_BYTE,dot)}return(performance.now()-a)/n};
  // the chip only runs at full speed once it is warm, so the first frames don't count
  const all=[];for(let i=0;i<20;i++){all.push(time(1));if(i%3===2)await rest()}const ms=all.slice(-9).sort((a,b)=>a-b)[4];if(ms>15){sharp=Math.max(least,sharp*Math.sqrt(14/ms));size()}got(15,'speed '+ms.toFixed(1)+' ms, sharpness '+sharp.toFixed(2))}
await Promise.race([develop().catch(()=>{}),new Promise(r=>setTimeout(r,1500))]);
load.goal=N;for(let k=0;k<12&&$('#n').textContent<N;k++)await new Promise(r=>setTimeout(r,40));await new Promise(r=>setTimeout(r,60));
// the pile on the loading screen is taken over by the real sheets, which burst into the storm
if(cur===0&&!calm&&!root.classList.contains('open')){const b=load.firstElementChild.getBoundingClientRect(),k=hero.nh/vh,m=aM.array;L.name=0;t0=stir=now;
  for(let i=0;i<N;i++){const z=2.6+i*.0015,f=(1-z/C.p.z)*k,j=i*3;P[j]=(b.x+b.width/2-vw/2)*f;P[j+1]=(vh/2-b.y-b.height/2)*f;P[j+2]=z;qv.setFromEuler(E.set(0,0,(R[i][1]-.5)*.24)).toArray(Q,i*4);Z[j]=Z[j+1]=Z[j+2]=b.width*f;m[i*4]=0;delay[i]=.05+R[i][2]*.3;mat.compose(pv.fromArray(P,j),qv,sv.fromArray(Z,j)).toArray(mesh.instanceMatrix.array,i*16)}
  mesh.instanceMatrix.needsUpdate=aM.needsUpdate=true;root.classList.add('burst');gl.shadowMap.needsUpdate=true;update(0);paint()}
paper3d={page:answer.page,enter,frame};if(asked.doc>=0)answer.page(asked.doc);root.classList.add('live');steps.push('open '+Math.round(performance.now()));setTimeout(()=>load.remove(),600);judge=now+2;

window.site={steps,top:i=>step*i+2,sharp:()=>sharp,settle,find,ask,her,own,mouse,SC,stats:()=>({cur,calls:gl.info.render.calls,tris:gl.info.render.triangles})};
}
requestAnimationFrame(tick);start().catch(e=>{console.info('No 3D here:',e.message);flat()});
}
