/* 첫 화면 제작 과정: 실제 사진 한 장을 단계별로 나눠, 스크롤에 맞춰 빛과 물감을 얹는다 */
(function () {
  'use strict';
  var root = document.getElementById('making'); if (!root) return;
  var TRIAL = window.MAKING_TRIAL, KEY = 'bium_making_seen';
  function drop() { root.remove(); }
  var seen = false; try { seen = localStorage.getItem(KEY) === '1'; } catch (e) {}
  /* 이미 끝까지 본 손님, 메뉴에서 특정 자리로 온 손님, 움직임 줄이기를 켠 손님은 바로 홈으로 */
  if ((!TRIAL && seen) || location.hash || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { drop(); return; }
  var stage = root.querySelector('.mk-stage'), cv = root.querySelector('.mk-gl'), ov = root.querySelector('.mk-fx');
  var gl = cv.getContext('webgl', { antialias: false, alpha: false }); if (!gl || gl.getParameter(gl.MAX_TEXTURE_IMAGE_UNITS) < 8) { drop(); return; }
  var g2 = ov.getContext('2d'), TIP = {"paint":[[1240,179],[1247,170],[1259,164],[1273,164],[1283,173],[1287,186],[1282,199],[1270,207],[1255,210],[1242,217],[1234,228],[1235,230],[1246,225],[1260,223],[1274,228],[1284,239],[1287,253],[1283,267],[1272,277],[1258,281],[1244,277],[1236,269],[1240,262],[1258,261],[1277,263],[1289,271],[1292,283],[1285,292],[1268,287],[1242,259],[1216,214],[1207,182],[1215,169],[1229,169],[1241,177],[1247,191],[1245,205],[1236,217],[1223,222],[1209,220],[1197,214],[1192,210],[1194,212],[1203,212],[1217,212],[1231,218],[1239,229],[1240,244],[1233,256],[1220,263],[1205,262],[1191,251],[1177,231],[1166,207],[1167,190],[1178,183],[1192,186],[1204,195],[1209,209],[1207,223],[1198,235],[1184,241],[1168,239],[1150,233],[1119,229],[1083,228],[1063,222],[1064,211],[1074,201],[1087,192],[1101,187],[1116,186],[1131,188],[1145,193],[1158,202],[1168,214],[1175,227],[1179,242],[1179,257],[1175,272],[1169,286],[1159,297],[1146,306],[1132,312],[1117,314],[1102,313],[1087,308],[1075,300],[1064,289],[1053,278],[1038,268],[1023,260],[1018,251],[1027,242],[1041,239],[1055,243],[1066,253],[1071,268],[1068,282],[1059,294],[1046,300],[1031,300],[1018,297],[1010,302],[1009,315],[1015,319],[1026,315],[1041,313],[1055,316],[1067,326],[1072,340],[1071,355],[1063,368],[1050,376],[1035,377],[1020,371],[1002,357],[971,334],[931,305],[910,282],[910,266],[920,256],[933,248],[948,243],[963,242],[978,245],[992,250],[1005,259],[1014,271],[1022,284],[1025,299],[1026,314],[1022,329],[1016,343],[1006,355],[994,364],[980,371],[965,374],[950,373],[935,369],[922,362],[911,352],[901,339],[892,326],[875,312],[854,300],[845,287],[849,275],[860,264],[874,257],[889,254],[904,254],[919,259],[932,266],[943,277],[951,290],[955,305],[956,320],[953,335],[946,349],[936,360],[924,369],[909,375],[894,376],[879,374],[865,368],[853,359],[843,348],[838,339],[839,340],[848,351],[860,355],[874,352],[889,351],[903,356],[914,367],[919,381],[917,396],[909,409],[896,417],[881,419],[867,414],[854,404],[840,393],[830,382],[831,374],[842,371],[855,376],[863,388],[863,402],[854,414],[841,419],[825,417],[809,411],[796,404],[796,396],[806,391],[820,393],[830,403],[834,417],[829,430],[817,438],[803,437],[789,426],[778,400],[773,368],[777,347],[790,342],[802,348],[808,361],[807,375],[797,385],[783,389],[769,388],[756,389],[751,397],[754,405],[760,414],[758,423],[746,427],[728,421],[713,411],[711,407],[717,412],[719,423],[712,431],[701,425],[693,397],[693,357],[701,327],[714,316],[729,316],[742,323],[749,336],[750,351],[744,365],[732,373],[717,376],[703,371],[692,361],[687,351]],"cut":[[1262,165],[1258,170],[1257,178],[1258,186],[1265,190],[1269,196],[1266,203],[1259,205],[1251,205],[1246,199],[1245,191],[1243,183],[1236,177],[1228,175],[1220,174],[1212,176],[1204,182],[1196,184],[1188,185],[1180,185],[1172,186],[1164,191],[1157,198],[1150,203],[1142,204],[1134,205],[1126,208],[1118,215],[1111,219],[1103,217],[1095,216],[1087,219],[1080,226],[1076,234],[1072,240],[1065,243],[1057,246],[1049,246],[1041,247],[1033,248],[1025,249],[1017,248],[1009,249],[1005,255],[1008,263],[1006,269],[998,269],[990,269],[986,263],[983,255],[977,247],[970,241],[962,239],[954,240],[946,244],[939,252],[933,260],[927,267],[919,269],[911,270],[903,268],[895,266],[887,260],[879,254],[871,251],[863,252],[855,257],[849,265],[847,273],[846,280],[845,288],[847,296],[845,302],[837,302],[829,305],[824,313],[821,321],[815,329],[816,337],[821,345],[827,352],[835,356],[843,358],[851,359],[853,363],[845,366],[837,371],[832,377],[830,385],[823,388],[815,386],[807,383],[802,376],[797,369],[794,361],[789,353],[783,345],[775,341],[767,340],[760,340],[757,333],[754,325],[748,319],[741,317],[733,313],[725,311],[717,311],[709,313],[701,316],[693,322],[687,330],[682,338],[680,346],[681,354],[686,362],[692,370],[698,378],[704,385],[712,387],[720,387],[728,390],[733,395],[729,402],[721,404],[713,402],[705,400],[697,402],[689,404],[683,411],[682,419],[684,427],[691,434],[699,437],[707,440],[715,439],[723,434],[731,432],[739,435],[746,436],[754,437],[762,433],[768,426],[771,418],[775,410],[782,405],[790,403],[798,403],[803,408],[799,415],[792,419],[791,427],[798,429],[806,427],[814,423],[822,419],[828,414],[832,407],[840,403],[848,400],[856,399],[861,404],[863,412],[870,415],[878,411],[886,409],[894,409],[902,406],[908,399],[916,394],[924,392],[932,388],[938,381],[944,375],[952,371],[960,375],[968,378],[976,379],[984,377],[992,373],[1000,370],[1008,365],[1016,367],[1023,372],[1031,373],[1039,375],[1047,373],[1055,369],[1062,361],[1065,353],[1067,345],[1067,337],[1072,331],[1080,329],[1088,331],[1096,334],[1104,336],[1112,335],[1120,331],[1127,323],[1131,315],[1133,307],[1134,299],[1141,298],[1149,300],[1157,300],[1165,299],[1172,297],[1180,292],[1186,285],[1190,277],[1197,272],[1205,267],[1211,260],[1219,258],[1227,258],[1234,258],[1238,265],[1244,270],[1252,269],[1260,267],[1266,262],[1271,255],[1279,251],[1282,243],[1281,235],[1277,227],[1270,220],[1267,213],[1271,208],[1279,208],[1284,203],[1283,195],[1277,190],[1271,187],[1275,183],[1283,183],[1288,178],[1286,171],[1278,170],[1271,168],[1263,165]],"sign":[[1172,329],[1175,328],[1177,326],[1180,329],[1183,333],[1185,339],[1188,341],[1190,335],[1193,332],[1196,336],[1198,337],[1201,334],[1204,334],[1206,333],[1209,335],[1212,334],[1214,330],[1217,328],[1219,330],[1222,330],[1225,326],[1227,321],[1230,322],[1233,324],[1235,325],[1238,321],[1240,316],[1243,319],[1246,324],[1248,324],[1251,319]]};
  var W = 1320, H = 660, base = root.getAttribute('data-src') || 'assets/making/';

  var FS = `precision highp float;
uniform vec2 res,cam,off;uniform float sc,time;
uniform float on,wipe,filmIn,cut,lift,wash,peel,det,ink,coat,fin;
uniform vec3 lamp;
uniform sampler2D tDone,tClean,tWash,tRel,tTime,tMask,tExt,tGnd;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.55+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.15;}
float rev(float t,float at,float w){return smoothstep(at-1e-3,at+w,t*(1.+w));}
float inb(vec2 u){vec2 s=step(vec2(0),u)*step(u,vec2(1));return s.x*s.y;}
vec2 T(vec2 p){return p/vec2(1320.,660.);}
/* 필름: x=있음, y=구멍 */
vec2 film(vec2 p){vec2 u=T(p);if(inb(u)<.5)return vec2(0);return vec2(texture2D(tTime,u).b,texture2D(tMask,u).b);}
vec3 pink(vec2 p,float lum,vec2 n){
  float w=fbm(p*vec2(.011,.02)+3.);float gl=pow(clamp(1.-abs(fract(w*2.6+n.x*.25)-.5)*2.,0.,1.),14.);
  return vec3(.93,.40,.55)*lum+vec3(1.,.86,.9)*gl*.32*lum;}
void main(){
  vec2 f=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y);
  vec2 p=cam+(f-res*.5-off*res)/sc,u=T(p);
  float in1=inb(u);vec2 uc=clamp(u,0.,1.);
  /* 바닥 */
  vec2 gu=(p+vec2(240.,120.))/vec2(1800.,960.);
  vec2 sh=vec2(700.,520.)-lamp.xy;sh=sh/length(sh)*clamp(6500./max(lamp.z,60.),14.,70.);
  float big=inb(gu)*texture2D(tGnd,clamp(gu-vec2(sh.x,abs(sh.y)*.8+26.)/vec2(1800.,960.),0.,1.)).b;
  vec3 gs=inb(gu)*texture2D(tGnd,clamp(gu,0.,1.)).rgb;
  float pd=length((p-vec2(lamp.x*.55+300.,lamp.y*.2+470.))/vec2(1.5,.82));
  float pool=1./(1.+pow(pd/430.,2.4));
  float gr=fbm(p*.006)*.22+vn(p*vec2(.9,.7))*.16+.56;
  vec3 bg=vec3(.30,.275,.255)*pool*gr*on+vec3(.011,.010,.010);
  bg*=1.-.72*smoothstep(.02,.8,big);bg*=1.-.55*gs.g;bg*=1.-.88*gs.r;
  vec3 wh=vec3(.957)*(1.-.10*smoothstep(.0,.9,big));wh*=1.-.30*gs.g;wh*=1.-.62*gs.r;
  bg=mix(bg,wh,fin);
  vec3 c=bg;
  /* 신발 */
  vec3 ex=texture2D(tExt,uc).rgb;float al=smoothstep(.12,.88,ex.r)*in1;
  vec3 rl=texture2D(tRel,uc).rgb,tm=texture2D(tTime,uc).rgb,mk=texture2D(tMask,uc).rgb;
  vec3 n=vec3(rl.xy*2.-1.,0.);n.z=sqrt(max(1.-dot(n.xy,n.xy),.02));
  vec3 alb=texture2D(tClean,uc).rgb;
  float d1=smoothstep(.34,.72,fbm(p*.013+2.))*.6+smoothstep(.45,.8,fbm(p*vec2(.05,.09)))*.5;
  float wf=(uc.x*1.15+uc.y*.12)-(1.-wipe)*1.45+.08;           /* 오른쪽에서 왼쪽으로 닦임 */
  float clean=smoothstep(-.03,.05,wf+(fbm(p*.03)-.5)*.05);
  alb*=mix(vec3(1.)-vec3(.13,.15,.18)*(d1*.7+.5),vec3(1.),clean);
  float wet=clean*(1.-smoothstep(.06,.42,wf))*step(.001,wipe)*step(wipe,.999);
  float wr=rev(wash,tm.g,.10)*mk.r;
  vec3 wc=texture2D(tWash,uc).rgb;alb=mix(alb,mix(alb,wc,.9),wr);
  float wetP=wr*(1.-rev(wash,tm.g+.18,.3));
  vec3 dn=texture2D(tDone,uc).rgb;
  float dr=rev(det,tm.r,.035)*smoothstep(.10,.26,ex.g);alb=mix(alb,dn,dr);
  float wetD=dr*(1.-rev(det,min(tm.r+.09,1.),.1))*step(det,.999);
  float sx=(p.x-1160.)/96.;float ir=ex.b*smoothstep(0.,.05,ink*1.1-sx);alb=mix(alb,vec3(.09,.08,.10),ir);
  vec3 L=lamp-vec3(p,0.);float dl=length(L);L/=dl;
  float lam=max(dot(n,L)*.84+.16,0.);
  float att=1./(1.+pow(dl/760.,3.));
  vec3 key=vec3(1.,.935,.85)*2.5*att*on,amb=vec3(.105,.104,.108)*(.35+.65*on);
  float lum=lam*mix(.62,1.05,rl.b);
  vec3 sc1=alb*alb*(key*lum+amb*mix(.5,1.,rl.b));
  vec3 hv=normalize(L+vec3(0,0,1));float nh=max(dot(n,hv),0.);
  sc1+=key*(pow(nh,26.)*(wet*.5+wetP*.22+wetD*.35));
  float band=(uc.x+uc.y*.45)-mix(-.25,1.7,coat);float sweep=exp(-band*band/.006)+.35*exp(-(band+.14)*(band+.14)/.0016);
  float coated=smoothstep(.02,-.05,band)*step(.001,coat);
  sc1+=vec3(1.,.97,.93)*sweep*step(.001,coat)*step(coat,.999)*(.05+.42*smoothstep(.05,.4,ex.g))*(.35+rl.b*.8);
  sc1+=key*coated*pow(nh,34.)*.18*smoothstep(.05,.4,ex.g);
  sc1=sc1/(1.+sc1*.28);sc1=pow(max(sc1,0.),vec3(.5));
  bg=sqrt(max(bg*mix(1.,bg.r,fin),0.));c=bg;
  float lit=clamp(att*on,0.,1.);
  c=mix(c,mix(sc1,alb,fin),al);
  /* 필름 */
  float fl=lit*1.15+.03;
  if(filmIn>.001&&peel<.999){
    vec2 dir=normalize(vec2(.93,-.36)),o=vec2(650.,460.);
    float a=(1.-filmIn);vec2 q=p+vec2(a*-60.,a*a*620.)+vec2(0.,sin(p.x*.012+a*6.)*a*26.);
    float s=dot(p-o,dir),E=700.,cc=mix(E+30.,-620.,peel);
    /* 붙기 전 그림자 */
    vec2 qs=q-vec2(0.,a*150.);vec2 fs=film(qs);c*=1.-.35*fs.x*step(.001,a)*(1.-a);
    vec2 fm=film(q);float keep=peel>.001?smoothstep(cc+1.2,cc-1.2,s):1.;
    float hole=smoothstep(.42,.58,fm.y);
    float ed=exp(-pow((fm.y-.5)/.30,2.))*step(.03,fm.y)*rev(cut,mk.g,.004);
    float A=fm.x*keep*(1.-hole*step(.001,lift));
    if(peel>.001){float us=s-cc;c*=1.-.45*exp(-max(us,0.)/16.)*step(0.,us)*step(us,90.)*film(p).x*step(.02,1.-peel);}
    vec3 pk=pink(q,fl,n.xy);
    c=mix(c,mix(c*vec3(1.,.60,.72),pk,.66),A*.97);
    float rim=film(q+vec2(0.,2.)).x-film(q-vec2(0.,2.)).x;c+=vec3(1.,.8,.86)*max(rim,0.)*.25*fl*keep;
    c=mix(c,vec3(.32,.05,.13)*fl,ed*A*.85*(1.-step(.001,lift)));
    float eh=smoothstep(.2,.45,fm.y)*(1.-smoothstep(.45,.62,fm.y))*fm.x*keep*step(.001,lift);c*=1.-.38*eh;
    if(lift>.001&&lift<.999){float k=lift*lift*(3.-2.*lift);vec2 q2=p-vec2(30.*k,-430.*k);vec2 ctr=vec2(980.,340.);q2=ctr+(q2-ctr)/(1.+.25*k);
      vec2 fp=film(q2);float pa=fp.x*smoothstep(.45,.55,fp.y)*(1.-smoothstep(.6,1.,lift));
      vec2 fps=film(q2-vec2(10.,40.*k));c*=1.-.3*fps.x*smoothstep(.3,.7,fps.y)*(1.-lift)*(1.-pa);
      c=mix(c,mix(c*vec3(1.,.62,.74),pink(q2,fl*1.15,vec2(k)),.72),pa);}
    if(peel>.001){float d=cc-s;float s2=d*1.12;if(d>-3.&&s2<E+20.-cc){
      vec2 pf=p+dir*(d+s2);pf.y+=d*.05;vec2 ff=film(pf);
      float g=ff.x*(1.-smoothstep(.42,.58,ff.y))*(1.-smoothstep(.86,1.,peel));
      vec2 fsd=film(pf+vec2(-16.,-22.));c*=1.-.32*fsd.x*(1.-smoothstep(.42,.58,fsd.y))*(1.-g)*(1.-smoothstep(.8,.95,peel));
      float cyl=.42+.95*exp(-pow((d-20.)/15.,2.))+.36*smoothstep(28.,120.,d);
      vec3 bk=mix(vec3(1.,.74,.80),vec3(.93,.45,.58),.30)*fl*cyl;bk+=vec3(1.)*pow(clamp(1.-abs(d-20.)/10.,0.,1.),3.)*.35*fl;
      c=mix(c,mix(c,bk,.93),g*smoothstep(-3.,0.,d));}}
  }
  float port=step(res.x,res.y*.9);vec2 tq=f/res;   /* 글자 뒤를 어둡게 */
  c*=1.-(1.-fin)*mix(.80*smoothstep(.50,.0,tq.x)*smoothstep(.15,.85,tq.y),.72*smoothstep(.62,.86,tq.y),port);
  vec2 v=f/res-.5;c*=1.-dot(v,v)*.45*(1.-fin);
  c+=(h21(f+fract(time)*61.)-.5)*.028*(1.-fin*.8);
  gl_FragColor=vec4(c,1.);
}`;
  function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; }
  var pr = gl.createProgram();
  try {
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}')); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
  } catch (e) { console.warn(e); drop(); return; }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
  var U = {}; function u(n) { return U[n] || (U[n] = gl.getUniformLocation(pr, n)); }

  var names = ['done', 'clean', 'wash', 'relief', 'time', 'mask', 'extra', 'ground'], uni = ['tDone', 'tClean', 'tWash', 'tRel', 'tTime', 'tMask', 'tExt', 'tGnd'], left = names.length, ready = false;
  names.forEach(function (n, i) {
    var im = new Image(); im.onload = function () {
      gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
      [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(function (w) { gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE); }); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.uniform1i(u(uni[i]), i); if (!--left) { ready = true; root.classList.add('ready'); kick(); }
    };
    im.onerror = function () { if ((window.pageYOffset || 0) < 40) drop(); };
    im.src = (window.MAKING_DATA && window.MAKING_DATA[n]) || base + n + '.webp';
  });

  function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function seg(p, a, b) { return cl((p - a) / (b - a)); }
  function ss(x) { return x * x * (3 - 2 * x); }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function key(K, p) { var i = 1; while (i < K.length - 1 && p > K[i][0]) i++; var a = K[i - 1], b = K[i], k = ss(seg(p, a[0], b[0])); return a.map(function (v, j) { return lerp(v, b[j], k); }); }
  /* 진행, 중심x, 중심y, 가로로 보이는 폭(PC), 가로로 보이는 폭(폰) */
  var CAM = [[0, 640, 330, 1900, 1500], [.09, 660, 320, 1800, 1380], [.13, 620, 320, 1300, 900], [.20, 900, 300, 1240, 780], [.25, 970, 330, 1100, 760], [.35, 970, 340, 980, 700], [.40, 1080, 300, 860, 520], [.485, 830, 360, 860, 520], [.52, 960, 340, 1080, 740], [.60, 940, 340, 1040, 720], [.635, 1170, 270, 640, 380], [.68, 1090, 290, 640, 380], [.72, 930, 320, 640, 380], [.765, 760, 380, 660, 390], [.80, 1185, 300, 460, 290], [.852, 1190, 300, 440, 280], [.89, 900, 330, 1300, 860], [.92, 700, 330, 1650, 1300], [.955, 650, 330, 1900, 1440], [1, 650, 330, 1900, 1440]];
  /* 등불 위치 x, y, 높이 */
  var LAMP = [[0, -160, -120, 190], [.10, 330, -230, 420], [.20, 760, -240, 430], [.35, 900, -160, 440], [.48, 1000, -170, 430], [.60, 760, -180, 420], [.70, 860, 20, 430], [.80, 1230, 20, 430], [.85, 1230, 20, 430], [.92, 500, -260, 520], [1, 500, -260, 640]];
  var T = {};
  function state(p) {
    T.on = ss(seg(p, -.02, .05)); T.wipe = seg(p, .115, .205);
    T.filmIn = 1 - Math.pow(1 - seg(p, .225, .275), 3); T.cut = seg(p, .285, .335); T.lift = seg(p, .34, .375);
    T.wash = seg(p, .39, .49); T.peel = ss(seg(p, .515, .615)); T.det = seg(p, .63, .775); T.ink = seg(p, .797, .833); T.coat = seg(p, .865, .925); T.fin = ss(seg(p, .925, .965));
  }
  function at(list, k) { var x = k * (list.length - 1), i = Math.min(Math.floor(x), list.length - 2), f = x - i; return [lerp(list[i][0], list[i + 1][0], f), lerp(list[i][1], list[i + 1][1], f)]; }

  /* 붓·칼·분무 */
  function tool(kind, x, y, s, a, t) {
    if (a <= 0) return; g2.save(); g2.globalAlpha = a; g2.translate(x, y); g2.scale(s, s);
    var ang = kind === 'knife' ? -.95 : -.82, i, g;
    g2.save(); g2.translate(5, 9); g2.rotate(ang + .16); g2.filter = 'blur(' + Math.max(1, 3 * s).toFixed(1) + 'px)'; g2.fillStyle = 'rgba(0,0,0,.42)'; g2.beginPath(); g2.moveTo(0, 0); g2.lineTo(40, -6); g2.lineTo(420, -10); g2.lineTo(420, 10); g2.lineTo(40, 6); g2.fill(); g2.restore();
    g2.rotate(ang);
    if (kind === 'knife') {
      g = g2.createLinearGradient(0, -5, 0, 5); g.addColorStop(0, '#f4f5f6'); g.addColorStop(.5, '#9ba0a6'); g.addColorStop(1, '#4d5156'); g2.fillStyle = g;
      g2.beginPath(); g2.moveTo(0, 0); g2.lineTo(26, -5); g2.lineTo(46, -5); g2.lineTo(46, 5); g2.lineTo(14, 5); g2.fill();
      g = g2.createLinearGradient(0, -8, 0, 8); g.addColorStop(0, '#5a5a5c'); g.addColorStop(.3, '#c9cbce'); g.addColorStop(.6, '#6f7276'); g.addColorStop(1, '#1f2022'); g2.fillStyle = g; g2.beginPath(); g2.roundRect(44, -7, 380, 14, 5); g2.fill();
      g2.fillStyle = 'rgba(0,0,0,.28)'; for (i = 0; i < 16; i++) g2.fillRect(60 + i * 6, -7, 2, 14);
    } else {
      var col = t;
      g2.beginPath(); g2.moveTo(0, 0); g2.bezierCurveTo(9, -6.5, 18, -8, 34, -6.5); g2.lineTo(34, 6.5); g2.bezierCurveTo(18, 7, 9, 3.5, 0, 0);
      g = g2.createLinearGradient(0, 0, 34, 0); g.addColorStop(0, col); g.addColorStop(.42, col); g.addColorStop(.75, '#7a5230'); g.addColorStop(1, '#4b301b'); g2.fillStyle = g; g2.fill();
      g2.strokeStyle = 'rgba(255,240,220,.16)'; g2.lineWidth = .6; for (i = -2; i < 3; i++) { g2.beginPath(); g2.moveTo(4, 0); g2.quadraticCurveTo(16, i * 2.6, 34, i * 2.4); g2.stroke(); }
      g = g2.createLinearGradient(0, -8, 0, 8); g.addColorStop(0, '#77706a'); g.addColorStop(.28, '#f1ece4'); g.addColorStop(.5, '#a39c93'); g.addColorStop(1, '#3b3733'); g2.fillStyle = g; g2.beginPath(); g2.moveTo(32, -7); g2.lineTo(78, -8); g2.lineTo(78, 8); g2.lineTo(32, 7); g2.fill();
      g2.fillStyle = 'rgba(0,0,0,.35)'; g2.fillRect(64, -8, 1.4, 16); g2.fillRect(69, -8, 1.4, 16);
      g = g2.createLinearGradient(0, -10, 0, 10); g.addColorStop(0, '#17110e'); g.addColorStop(.26, '#8a5a3c'); g.addColorStop(.42, '#4a2a1a'); g.addColorStop(1, '#0f0a08'); g2.fillStyle = g;
      g2.beginPath(); g2.moveTo(78, -8); g2.bezierCurveTo(120, -12, 180, -11, 470, -4); g2.lineTo(470, 4); g2.bezierCurveTo(180, 11, 120, 12, 78, 8); g2.fill();
    }
    g2.restore();
  }
  var P = []; for (var i = 0; i < 260; i++) { var r = Math.sin(i * 127.1) * 43758.5, r2 = Math.sin(i * 311.7) * 24634.6, r3 = Math.sin(i * 74.7) * 9731.1; P.push([r - Math.floor(r), r2 - Math.floor(r2), r3 - Math.floor(r3)]); }

  var vw, vh, dpr, port, cur = null, raf = 0, beats = [].slice.call(root.querySelectorAll('.mk-beat')).map(function (el) { var a = el.getAttribute('data-at').split(' '); return [el, +a[0], +a[1]]; }), line = root.querySelector('.mk-line'), S = {};
  function size() {
    var top = document.querySelector('.top'), h = top ? Math.round(top.getBoundingClientRect().height) : 0; root.style.setProperty('--mk-top', h + 'px');
    vw = stage.clientWidth; vh = stage.clientHeight; dpr = Math.min(window.devicePixelRatio || 1, vw < 760 ? 2 : 1.5); port = vw / vh < .9;
    [cv, ov].forEach(function (c) { c.width = Math.round(vw * dpr); c.height = Math.round(vh * dpr); }); gl.viewport(0, 0, cv.width, cv.height);
  }
  function xy(q) { return [(q[0] - S.x) * S.s + vw * (.5 + S.ox), (q[1] - S.y) * S.s + vh * (.5 + S.oy)]; }
  function draw(p, now) {
    state(p); var c = key(CAM, p), l = key(LAMP, p), wide = port ? c[4] : c[3];
    S.x = c[1]; S.y = c[2]; S.s = vw / wide; if (!port) S.s = Math.min(S.s, vh / (wide * .5)); S.ox = port ? 0 : .15; S.oy = port ? -.09 : -.01;
    gl.uniform2f(u('res'), cv.width, cv.height); gl.uniform2f(u('cam'), S.x, S.y); gl.uniform2f(u('off'), S.ox, S.oy); gl.uniform1f(u('sc'), S.s * dpr); gl.uniform1f(u('time'), now * .001);
    gl.uniform3f(u('lamp'), l[1], l[2], l[3]); for (var k in T) gl.uniform1f(u(k), T[k]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    g2.setTransform(dpr, 0, 0, dpr, 0, 0); g2.clearRect(0, 0, vw, vh);
    var q, a, j, e, f, ts = Math.min(1.25, Math.max(.62, S.s * .62));
    if (T.wipe > 0 && T.wipe < 1) { /* 닦여 날리는 먼지 */
      var fx = ((1 - T.wipe) * 1.45 - .1) / 1.15 * W;
      for (j = 0; j < 90; j++) { e = P[j]; f = (T.wipe * 3 + e[2]) % 1; q = xy([fx + (e[0] - .5) * 90 - f * 190 * e[1], 170 + e[1] * 330 - f * (60 + 130 * e[0])]); g2.fillStyle = 'rgba(255,236,206,' + (.5 * (1 - f) * Math.min(1, f * 8)).toFixed(3) + ')'; g2.beginPath(); g2.arc(q[0], q[1], .5 + e[2] * 1.5, 0, 7); g2.fill(); }
    }
    a = Math.min(seg(T.cut, 0, .05), 1 - seg(T.lift, 0, .3)); if (T.cut > 0) { q = xy(at(TIP.cut, T.cut)); tool('knife', q[0], q[1], ts, a); }
    if (T.wash > 0 && T.wash < 1) { /* 분무 */
      var x = 1290 - (T.wash - .05) / .9 * 620, y = 230 + (1290 - x) * .28 + Math.sin(T.wash * 34) * 55, tip = xy([x + 150, y - 210]), hit = xy([x, y]); a = Math.min(seg(T.wash, 0, .06), 1 - seg(T.wash, .94, 1));
      g2.save(); g2.globalCompositeOperation = 'lighter'; var r0 = 62 * S.s; j = g2.createRadialGradient(hit[0], hit[1], 0, hit[0], hit[1], r0 * 1.7); j.addColorStop(0, 'rgba(182,164,232,' + .34 * a + ')'); j.addColorStop(1, 'rgba(182,164,232,0)'); g2.fillStyle = j; g2.fillRect(hit[0] - r0 * 2, hit[1] - r0 * 2, r0 * 4, r0 * 4);
      for (j = 0; j < 240; j++) { e = P[j]; f = (e[2] + now * .0011 + T.wash * 4) % 1; var sp = (e[0] - .5) * 2 * f * r0, sq = (e[1] - .5) * 2 * f * r0; g2.fillStyle = 'rgba(198,180,244,' + ((1 - f * .75) * .5 * a).toFixed(3) + ')'; g2.beginPath(); g2.arc(lerp(tip[0], hit[0], f) + sp, lerp(tip[1], hit[1], f) + sq, .5 + e[1] * 1.1, 0, 7); g2.fill(); } g2.restore();
    }
    if (T.det > 0 && T.det < 1) { a = Math.min(seg(T.det, 0, .03), 1 - seg(T.det, .97, 1)); q = xy(at(TIP.paint, cl((T.det * 1.035 - .03 - .0175) / .94))); tool('brush', q[0], q[1], ts * .95, a, T.det > .7 ? '#3c6a48' : '#6a5596'); }
    if (T.ink > 0 && T.ink < 1) { a = Math.min(seg(T.ink, 0, .08), 1 - seg(T.ink, .92, 1)); q = xy(at(TIP.sign, cl((T.ink * 1.1 * 96 + 1160 - TIP.sign[0][0]) / (TIP.sign[30][0] - TIP.sign[0][0])))); tool('brush', q[0], q[1], ts * .8, a, '#1b191c'); }
    beats.forEach(function (b, i) { var o = Math.min(i ? seg(p, b[1], b[1] + .014) : 1, b[2] >= 1 ? 1 : 1 - seg(p, b[2] - .014, b[2])); b[0].style.opacity = o; b[0].style.visibility = o > .01 ? 'visible' : 'hidden'; });
    line.style.transform = 'scaleX(' + p + ')'; stage.classList.toggle('light', T.fin > .5);
  }
  function target() { var r = root.getBoundingClientRect(), t = parseFloat(root.style.getPropertyValue('--mk-top')) || 0; return cl((t - r.top) / (r.height - vh)); }
  function kick() { if (!raf) raf = requestAnimationFrame(tick); }
  function tick(now) {
    raf = 0; if (!ready) return; var r = root.getBoundingClientRect(); if (r.bottom < 0) return;
    var g = target(); if (cur === null) cur = g; cur += (g - cur) * .13; if (Math.abs(g - cur) < 1e-5) cur = g;
    draw(cur, now); if (cur > .97) { try { localStorage.setItem(KEY, '1'); } catch (e) {} }
    if (cur !== g || (T.wash > 0 && T.wash < 1)) kick();
  }
  window.addEventListener('scroll', kick, { passive: true });
  var lw = 0; window.addEventListener('resize', function () { size(); kick(); });
  new ResizeObserver(function () { if (stage.clientHeight !== vh || stage.clientWidth !== vw) { size(); kick(); } }).observe(stage);
  cv.addEventListener('webglcontextlost', function () { drop(); });
  root.hidden = false; size();
  window.makingAt = function (p) { cur = p; ready && draw(p, 0); };
})();
