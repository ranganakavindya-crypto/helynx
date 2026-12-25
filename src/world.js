import { WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, Mesh, SphereGeometry, ShaderMaterial, BackSide, DirectionalLight, HemisphereLight, PMREMGenerator, PlaneGeometry, InstancedMesh, BoxGeometry, IcosahedronGeometry, CylinderGeometry, MeshStandardMaterial, Object3D, Vector3, Vector2, CatmullRomCurve3, Raycaster, NeutralToneMapping, PCFShadowMap, Box3, MeshLambertMaterial } from 'three';
import { M, Q, bake, clamp, lerp, smooth, std, LIME } from './kit.js';
import * as P from './places.js';
import { makeLynx } from './lynx.js';

const V = (x, y, z) => new Vector3(x, y, z);
let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

const pause = () => new Promise(r => setTimeout(r, 0));

export async function createWorld(canvas, { work, people, games, reduced, small, progress }) {
  if (Q.tier < 0) throw new Error('no webgl2'); const tier = Q.tier;
  const R = new WebGLRenderer({ canvas, antialias: tier > 0, powerPreference: 'high-performance', stencil: false });
  R.toneMapping = NeutralToneMapping; R.shadowMap.enabled = tier > 0; R.shadowMap.type = PCFShadowMap; R.shadowMap.autoUpdate = false;
  let dpr = Math.min(devicePixelRatio || 1, [1, 1.4, small ? 1.6 : 1.75][tier]), scale = 1, warm = false;
  const scene = new Scene(), cam = new PerspectiveCamera(45, 1, 0.2, 420);
  scene.fog = new Fog(0xffffff, 26, 150);

  /* ---------- the route ---------- */
  const stops = [], places = [];
  const put = (id, p, x, z, cp, ty, side, day, reach = 1) => {
    p.g.position.set(x, 0, z); if (x) p.g.rotation.y = Math.atan2(cp[0] - x, cp[2] - z) * reach; bake(p.g, p.tick.bind(p)); scene.add(p.g);
    places.push({ p, stop: stops.length, x, z }); stops.push({ id, c: V(...cp), t: V(x, ty, z), side, day });
  };
  put('top', P.gate(), 7.4, -2, [-1.4, 3.1, 14.5], 4.0, 1, 0, 0.8);
  put('software', P.software(), 13, -25, [-1.2, 6.2, -10], 5.9, 1, 0.08);
  put('websites', P.website(), -13, -47, [1.2, 4.6, -31.5], 4.7, -1, 0.16);
  put('automation', P.factory(), 13, -69, [-1, 6.4, -55], 3.2, 1, 0.26);
  put('networks', P.network(), -13.5, -92, [1.6, 6.5, -73.5], 8.2, -1, 0.34); progress(0.25); await pause();
  put('cloud', P.core(), 13.2, -114, [-1.4, 6.6, -96.5], 7.4, 1, 0.42);
  let z = -136; work.forEach((w, i) => { const s = i % 2 ? -1 : 1; put('work', P.billboard(w, i), s * 6.9, z, [-s * 1.2, 4.2, z + 13.5], 4.6, s, 0.47 + 0.13 * (i / Math.max(1, work.length - 1)), 0.75); z -= 17; });
  progress(0.4); await pause();
  if (games) { z -= 10; put('games', P.arcade(), -13.4, z, [1.5, 5.6, z + 17.5], 6.6, -1, 0.74); z -= 16; }
  z -= 8; const lot = P.lot(); put('build', lot, 13, z, [-1.4, 7.2, z + 16.5], 5.6, 1, 0.78); z -= 22;
  ['Talk', 'Plan', 'Build', 'Support'].forEach((n, i) => { put('process', P.arch(i + 1, n), 0, z, [0, 3.2, z + 12.5], 4.2, 1, 0.82 + i * 0.03); z -= 13; });
  z -= 14; const crew = P.founders(people); put('founders', crew, -13.5, z, [2, 5.6, z + 18.5], 6, -1, 0.95); z -= 30;
  const END = z, moon = P.logo(7.2, true); bake(moon); moon.position.set(10, 17, END - 62); scene.add(moon);
  stops.push({ id: 'contact', c: V(0, 6.2, END), t: V(10, 13.5, END - 62), side: 1, day: 1 });
  const n = stops.length, curve = new CatmullRomCurve3(stops.map(s => s.c), false, 'centripetal'), look = new CatmullRomCurve3(stops.map(s => s.t));

  /* ---------- sky and light through the day ---------- */
  const K = { top: ['#6fa9bd', '#5b7fb8', '#010507'], hor: ['#eef4f2', '#ffc6a8', '#0c2b27'], low: ['#dfe7e5', '#b9aab0', '#061312'], sun: ['#fff6e6', '#ffb98a', '#8fc6c4'], si: [3.1, 2.4, 0.5], hi: [1.35, 0.75, 0.22], ei: [0.55, 0.5, 0.35] };
  for (const k of ['top', 'hor', 'low', 'sun']) K[k] = K[k].map(c => new Color(c));
  const at = (k, d, out) => { const i = d < 0.5 ? 0 : 1, f = smooth(0, 1, (d - i * 0.5) * 2); return out ? out.copy(K[k][i]).lerp(K[k][i + 1], f) : lerp(K[k][i], K[k][i + 1], f); };
  const su = { top: { value: new Color() }, hor: { value: new Color() }, low: { value: new Color() }, sun: { value: new Color() }, dir: { value: V(0, 1, 0) }, night: { value: 0 }, t: { value: 0 } };
  const skyM = new ShaderMaterial({ side: BackSide, depthWrite: false, fog: false, uniforms: su, vertexShader: 'varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position=p.xyww; }',
    fragmentShader: `uniform vec3 top,hor,low,sun,dir; uniform float night,t; varying vec3 d;
      float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
      void main(){ vec3 v=normalize(d); vec3 c=mix(hor,top,pow(clamp(v.y*1.7,0.,1.),.7)); if(v.y<0.) c=mix(hor,low,min(1.,-v.y*6.));
        float s=max(0.,dot(v,dir)); c+=sun*(pow(s,900.)*3.+pow(s,14.)*.32)*(1.-night*.8);
        vec3 q=floor(v*170.); float st=step(.9965,h(q))*smoothstep(.05,.3,v.y)*night; c+=st*(.5+.5*sin(t*2.+h(q+3.)*40.))*.9;
        c+=(h(vec3(gl_FragCoord.xy,1.))-.5)/160.; gl_FragColor=vec4(c,1.); }` });
  const sky = new Mesh(new SphereGeometry(300, 32, 20), skyM); sky.frustumCulled = false; sky.renderOrder = -1; scene.add(sky);
  const sun = new DirectionalLight(0xffffff, 3), hemi = new HemisphereLight(0xffffff, 0xb8c0be, 1); scene.add(sun, sun.target, hemi);
  if (tier) { sun.castShadow = true; sun.shadow.mapSize.setScalar(tier === 2 ? 2048 : 1024); const c = sun.shadow.camera; c.left = c.bottom = -34; c.right = c.top = 34; c.far = 130; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.05; }
  const envs = [];

  /* ---------- ground, road, sea ---------- */
  const gu = { t: su.t, night: su.night, end: { value: END - 6 }, lx: { value: V(0, 0, 0) } };
  const gm = std(0xdde3e1, 0.92); gm.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uT: gu.t, uN: gu.night, uL: gu.lx });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; uniform float uT,uN; uniform vec3 uL; float gG;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        float ax=abs(vW.x), fw=fwidth(vW.x)+.002, fz=fwidth(vW.z)+.002; float cz=abs(mod(vW.z+36.,22.)-11.);
        float road=1.-smoothstep(3.3,3.3+fw,ax); float side=(1.-smoothstep(1.7,1.7+fz,cz))*step(3.3,ax);
        vec2 tile=abs(fract(vW.xz*.5)-.5); float ln=max(smoothstep(.5-fw,.5,tile.x),smoothstep(.5-fz,.5,tile.y))*exp(-fw*30.);
        diffuseColor.rgb*=1.-ln*.1; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.028,.035,.038),max(road,side*.9));
        float dash=step(.45,fract(vW.z*.22+uT*.35))*(1.-smoothstep(.07,.07+fw,ax));
        float edge=(1.-smoothstep(.05,.05+fw,abs(ax-3.05)));
        float run=exp(-abs(vW.z-uL.z-3.)*.22)*step(uL.z-.5,vW.z)*exp(-pow((vW.x-uL.x)*2.2,2.))*uL.y;
        gG=dash*.9+edge*(.35+.65*smoothstep(.86,1.,fract(-vW.z*.03-uT*.25)))+run*1.4;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.8,0.),clamp(gG,0.,1.));`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(.33,.8,0.)*gG*(.25+uN*.9);');
  };
  const len = 60 - END + 8, ground = new Mesh(new PlaneGeometry(240, len, 1, 1), gm); ground.rotation.x = -Math.PI / 2; ground.position.z = 60 - len / 2; ground.receiveShadow = true; scene.add(ground);
  const quay = new Mesh(new BoxGeometry(240, 2, 1), M.white); quay.position.set(0, -0.98, END - 8); scene.add(quay);
  const sea = new Mesh(new PlaneGeometry(500, 260), new ShaderMaterial({ transparent: false, uniforms: { ...su, fc: { value: new Color() } }, vertexShader: 'varying vec3 w; void main(){vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader: `uniform vec3 hor,top; uniform float t; varying vec3 w; void main(){ float r=sin(w.z*1.7+t*1.1+sin(w.x*.35+t*.4)*1.6)*.5+.5; float r2=sin(w.z*4.1-t*1.7+w.x*.9)*.5+.5; float far=smoothstep(0.,150.,${(END - 8).toFixed(1)}-w.z);
      vec3 c=mix(top*1.4+vec3(.002,.01,.011),hor,far*.7+r*r2*.12); float col=exp(-pow((w.x-10.)/(5.+r*5.),2.)); c+=vec3(.5,.62,.58)*col*pow(r*r2,1.5)*.55; float g=exp(-pow((w.x-1.)/(3.+r*3.),2.)); c+=vec3(.2,.55,0.)*g*r*r2*.4; gl_FragColor=vec4(c,1.); }` }));
  sea.rotation.x = -Math.PI / 2; sea.position.set(0, -0.9, END - 138); scene.add(sea);

  /* ---------- city blocks ---------- */
  const lots = []; const segD = (x, zz, a, b) => { const dx = b.x - a.x, dz = b.z - a.z, k = clamp(((x - a.x) * dx + (zz - a.z) * dz) / (dx * dx + dz * dz)); return Math.hypot(x - a.x - dx * k, zz - a.z - dz * k); };
  for (let gx = -9; gx <= 9; gx++) for (let gz = 40; gz > END + 2; gz -= 5.6) {
    const x = gx * 6.1 + (rnd() - 0.5) * 1.2, zz = gz + (rnd() - 0.5) * 1.2, ax = Math.abs(x), c = Math.abs((((zz + 36) % 22) + 22) % 22 - 11);
    if (ax < 7.2 || c < 4 || rnd() < 0.1) continue;
    let ok = true; for (const s of stops) { if (s.id === 'contact') { if (Math.abs(zz - END) < 10 && ax < 18) ok = false; continue; } if (/cloud|games/.test(s.id) && segD(x, zz, V(s.c.x, 0, s.c.z + 11), s.t) < 6.4) { ok = false; break; } if (segD(x, zz, s.c, s.t) < 6.4 || Math.hypot(x - s.t.x, zz - s.t.z) < 10.2) { ok = false; break; } }
    if (zz > -16 && x < 0 && x > -20 && zz < 20) ok = false; if (!ok) continue;
    const h = (3 + rnd() * 4.5) * (1 + Math.max(0, ax - 13) * 0.085 * (0.5 + rnd())) + (rnd() < 0.09 ? 9 : 0), w = 3.3 + rnd() * 1.3; lots.push([x, zz, w, h, 3.3 + rnd() * 1.3]);
    if (rnd() < 0.55) lots.push([x + (rnd() - 0.5), zz + (rnd() - 0.5), w * 0.6, h + 0.6 + rnd() * h * 0.35, w * 0.6]);
  }
  const bg = new BoxGeometry(1, 1, 1); bg.translate(0, 0.5, 0);
  const bm = std(0xffffff, 0.62); bm.onBeforeCompile = s => {
    s.uniforms.uN = su.night; s.uniforms.uT = su.t;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vL,vN0; varying float vS;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvec3 sc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); vL=position*sc; vN0=normal; vS=fract(sin(dot(instanceMatrix[3].xz,vec2(12.9,78.2)))*4375.5);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vL,vN0; varying float vS; uniform float uN,uT; float gW; vec3 gE; float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4758.5);}')
      .replace('#include <color_fragment>', `#include <color_fragment>
        float sd=1.-step(.5,abs(vN0.y)); vec2 w=vec2(abs(vN0.x)>.5?vL.z:vL.x,vL.y); vec2 gs=vS>.62?vec2(.42,1.05):vS>.3?vec2(1.5,.62):vec2(.62,.8); vec2 q=w/gs+vec2(.5,.0), id=floor(q), f=fract(q), fq=fwidth(q);
        vec2 mk=smoothstep(vec2(.16),vec2(.16)+fq+.01,f)*(1.-smoothstep(vec2(.84)-fq,vec2(.84)+.01,f)); if(vS>.3&&vS<.62) mk.x=1.;
        float blur=smoothstep(.35,1.1,max(fq.x,fq.y)); gW=mix(mk.x*mk.y,.46,blur)*sd*step(.5,vL.y);
        float r=hh(id+vS*90.); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.155,.18)*(.75+r*.6),gW*.86); diffuseColor.rgb*=mix(.7,1.,smoothstep(0.,2.6,vL.y))*(sd>.5?1.:.96);
        float on=mix(step(.56,r),.42,blur); vec3 lc=r>.93?vec3(.42,.95,.05):r>.85?vec3(.45,.85,.95):vec3(1.,.78,.5); gE=lc*on*gW*smoothstep(.35+r*.3,.75+r*.25,uN)*.95;`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.12,gW);')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=gE;');
  };
  const chunks = [], CH = 34, o = new Object3D(), col = new Color(), tone = ['#f6f8f7', '#eceff0', '#dfe5e6', '#ffffff', '#cfd7d9', '#3a4347'];
  const bands = new Map(); lots.forEach(l => { const k = Math.floor(l[1] / CH); if (!bands.has(k)) bands.set(k, []); bands.get(k).push(l); });
  [...bands].sort((a, b) => b[0] - a[0]).forEach(([k, ls]) => { ls.sort((a, b) => b[1] - a[1]); const city = new InstancedMesh(bg, bm, ls.length);
    ls.forEach(([x, zz, w, h, d], i) => { o.position.set(x, 0, zz); o.rotation.set(0, 0, 0); o.scale.set(w, h, d); o.updateMatrix(); city.setMatrixAt(i, o.matrix); city.setColorAt(i, col.set(tone[Math.floor(rnd() * 5.35)])); });
    city.castShadow = city.receiveShadow = true; city.frustumCulled = false; scene.add(city); chunks.push({ m: city, a: k * CH, b: k * CH + CH }); });

  // trees: the only soft things here
  const TN = small ? 90 : 190, crown = new InstancedMesh(new IcosahedronGeometry(0.85, 1), std(0x5b9a2c, 0.9, 0, { flatShading: true }), TN), trunk = new InstancedMesh(new CylinderGeometry(0.08, 0.12, 1.2, 5), std(0x6b5644, 0.9), TN);
  for (let i = 0; i < TN; i++) { const s = i % 2 ? 1 : -1, zz = 20 - (i / TN) * (20 - END), k = 0.7 + rnd() * 0.5, bad = Math.abs((((zz + 36) % 22) + 22) % 22 - 11) < 2.4 || stops.some(q => q.t.x * s > 0 && segD(s * 4.6, zz, q.c, q.t) < 4.6) || (zz > -3 && s > 0) ; o.position.set(s * 4.6, 1.15 + k * 0.7, zz); o.scale.setScalar(bad ? 0.0001 : k); o.rotation.set(rnd(), rnd() * 6, 0); o.updateMatrix(); crown.setMatrixAt(i, o.matrix); o.position.y = 0.6; o.rotation.set(0, 0, 0); o.scale.setScalar(bad ? 0.0001 : 1); o.updateMatrix(); trunk.setMatrixAt(i, o.matrix); }
  crown.castShadow = true; crown.frustumCulled = trunk.frustumCulled = false; scene.add(crown, trunk);

  // flying traffic
  const CN = small ? 26 : 60, cars = new InstancedMesh(new BoxGeometry(0.55, 0.3, 1.5), std(0xf4f6f6, 0.25, 0.4), CN), tails = new InstancedMesh(new BoxGeometry(0.16, 0.04, 1), M.glow, CN), cd = [];
  for (let i = 0; i < CN; i++) cd.push([(i % 2 ? 1 : -1) * (11 + (i % 5) * 4.6), 9.5 + (i % 7) * 1.7, rnd(), 7 + rnd() * 9, i % 2 ? 1 : -1]);
  cars.frustumCulled = tails.frustumCulled = false; scene.add(cars, tails);

  const lynx = makeLynx(); scene.add(lynx.root);

  /* ---------- frame ---------- */
  const S = { u: 0, mx: 0, my: 0, mode: null, vu: 0 }, cur = { mx: 0, my: 0, u: 0, day: 0, lx: 2.2, lz: 5, face: 0, go: 0 };
  let W = 1, H = 1, tall = false, last = 0, fr = 0; const cp = V(0, 0, 0), ct = V(0, 0, 0), fwd = V(0, 0, 0), sc = new Color();
  const resize = () => { W = canvas.clientWidth; H = canvas.clientHeight; R.setPixelRatio(dpr * scale); R.setSize(W, H, false); tall = W / H < 0.95; cam.aspect = W / H; cam.fov = tall ? 58 : W / H < 1.35 ? 52 : 45; };
  resize(); S.day = 0;

  function frame(now) {
    const t = now / 1000, gap = t - last || 0.016, dt = Math.min(0.05, gap), e = k => 1 - Math.exp(-dt * k); last = t;
        cur.mx += (S.mx - cur.mx) * e(3); cur.my += (S.my - cur.my) * e(3); su.t.value = t % 1000;
    const u = clamp(S.u, 0, n - 1), i = Math.min(n - 2, Math.floor(u)), f = u - i, a = stops[i], b = stops[i + 1], travel = Math.sin(f * Math.PI);
    curve.getPoint(u / (n - 1), cp); ct.copy(a.t).lerp(b.t, smooth(0.25, 0.85, f)); fwd.set(cp.x * 0.4, cp.y * 0.72, cp.z - 16); ct.lerp(fwd, Math.pow(travel, 0.8) * 0.72);
    const idle = reduced ? 0 : 1; cp.x += cur.mx * 0.9 + Math.sin(t * 0.3) * 0.2 * idle; cp.y += -cur.my * 0.6 + Math.sin(t * 0.43) * 0.1 * idle;
    if (tall) { const k = 1 - travel * 0.7; const B = s => ({ top: 4.2, work: 4.2, build: 12, cloud: 9, games: 9, contact: 0, process: 5, founders: 10 })[s.id] ?? 7; cp.z += lerp(B(a), B(b), smooth(0.2, 0.8, f)) * k; cp.y += 1.2 * k; }
    cam.position.copy(cp); cam.lookAt(ct); cam.rotation.z += Math.sin(f * 6.283) * 0.03 * (b.side - a.side) * idle;
    const sh = lerp(a.side, b.side, smooth(0.2, 0.8, f)) * (1 - travel * 0.55), up = 1 - travel * 0.5;
    cam.setViewOffset(W, H, tall ? 0 : -sh * W * (W / H < 1.35 ? 0.2 : 0.19), tall ? H * lerp(a.id === 'build' ? 0.31 : 0.2, b.id === 'build' ? 0.31 : 0.2, smooth(0.2, 0.8, f)) * up : 0, W, H);

    // time of day
    const want = S.mode === 'day' ? 0.08 : S.mode === 'night' ? 1 : lerp(a.day, b.day, f); cur.day += (want - cur.day) * (last ? e(S.mode ? 2.2 : 5) : 1); const d = cur.day; S.day = d;
    for (const k of ['top', 'hor', 'low', 'sun']) at(k, d, su[k].value); su.night.value = smooth(0.45, 0.9, d);
    const el = lerp(0.95, -0.05, smooth(0, 0.62, d)); su.dir.value.set(-0.55, Math.max(0.04, el), -0.62).normalize();
    scene.fog.color.copy(su.hor.value); scene.fog.near = lerp(30, 22, d); scene.fog.far = lerp(155, 130, d);
    sun.color.copy(su.sun.value); sun.intensity = at('si', d); hemi.intensity = at('hi', d); hemi.color.copy(su.top.value).lerp(su.hor.value, 0.6); hemi.groundColor.copy(su.low.value);
    sun.target.position.set(0, 0, cp.z - 16); sun.position.set(-26, 22 + 28 * (1 - smooth(0, 0.6, d)), cp.z + 16); if (d > 0.6) sun.position.set(20, 40, cp.z + 10);
    if (tier && envs.length) { scene.environment = envs[Math.round(d * 6)]; scene.environmentIntensity = at('ei', d); } else hemi.intensity *= 1.5;
    for (const c of chunks) c.m.visible = !warm || (c.a - cp.z < 14 && c.b - cp.z > -scene.fog.far); if (tier) R.shadowMap.needsUpdate = !warm || fr++ % (tier === 2 ? 2 : 4) === 0;
    sky.position.copy(cp);
    M.lime.emissiveIntensity = 0.12 + su.night.value * 0.6; M.glass.emissiveIntensity = su.night.value * 0.55;

    // places wake up as you reach them
    for (const q of places) { const near = clamp(1.05 - Math.abs(u - q.stop) * 1.15 + (u > q.stop ? 0.35 : 0)), dz = q.z - cp.z; q.p.g.visible = !warm || (dz < 14 && dz > -(tier ? 95 : 72)); if (q.p.g.visible) q.p.tick(reduced ? 20 : t, dt, near, u - q.stop); }
    moon.visible = sea.visible = !warm || cp.z < END + 120; moon.position.y = 17 + Math.sin(t * 0.5) * 0.25 * idle; moon.rotation.y = -0.1 + cur.mx * 0.12;
    if (tall) { moon.position.x = 0; moon.scale.setScalar(4.9); stops[n - 1].t.x = 0; } else { moon.position.x = 10; moon.scale.setScalar(7.2); stops[n - 1].t.x = 10; }

    // the lynx runs ahead, and waits at each place
    const go = clamp(Math.abs(S.vu) * 2.6), ahead = tall ? 14 : 16, home = u < 0.05, tx = home ? (tall ? 0.9 : 11.5) : lerp(tall ? 1.6 : sh * 3.4, 0, go), tz = home ? (tall ? 3 : 1.6) : Math.max(END - 4.5, cp.z - ahead);
    cur.lx += (tx - cur.lx) * e(4); cur.lz += (tz - cur.lz) * e(7); cur.go += (go - cur.go) * e(6);
    const back = S.vu < -0.02 ? Math.PI : 0, rest = i === n - 2 && f > 0.6 ? 0.2 : home ? 3.7 : 2.5 * Math.sign(cur.lx || 1); cur.face += ((cur.go > 0.12 ? back : rest) - cur.face) * e(5);
    lynx.root.position.set(cur.lx, 0.03, cur.lz); lynx.root.rotation.y = cur.face; lynx.tick(dt, reduced ? 0 : t, cur.go, [-cur.mx, cur.my]); gu.lx.value.set(cur.lx, cur.go, cur.lz);

    const L = 170; for (let k = 0; k < CN; k++) { const c = cd[k], zz = cp.z + 30 - ((((c[2] * L + t * c[3] * c[4] * idle + cp.z * 1) % L) + L) % L); o.rotation.set(0, 0, 0); o.position.set(c[0], c[1], zz); o.scale.setScalar(zz < END ? 0.0001 : 1); o.updateMatrix(); cars.setMatrixAt(k, o.matrix); o.position.z = zz + c[4] * 1.6; o.scale.z *= (0.3 + c[3] * 0.16) * (0.25 + su.night.value); o.updateMatrix(); tails.setMatrixAt(k, o.matrix); }
    cars.instanceMatrix.needsUpdate = tails.instanceMatrix.needsUpdate = true;
    R.render(scene, cam);
  }
  /* ---------- everything is made ready behind the loading screen, so nothing stalls on the way ---------- */
  progress(0.55); await pause();
  if (tier) { const pm = new PMREMGenerator(R), es = new Scene(); es.add(new Mesh(new SphereGeometry(50, 24, 16), skyM)); for (let k = 0; k < 7; k++) { const d = k / 6; for (const c of ['top', 'hor', 'low', 'sun']) at(c, d, su[c].value); su.night.value = smooth(0.45, 0.9, d); su.dir.value.set(-0.55, Math.max(0.04, lerp(0.95, -0.05, smooth(0, 0.62, d))), -0.62).normalize(); envs.push(pm.fromScene(es, 0.02).texture); await pause(); } }
  frame(performance.now()); progress(0.7); if (R.compileAsync) await R.compileAsync(scene, cam).catch(() => {}); progress(0.82); await pause();
  const seen = new Set(); scene.traverse(x => { const m = x.material; if (m && m.map && !seen.has(m.map)) { seen.add(m.map); R.initTexture(m.map); } });
  scene.traverse(x => { if (x.isMesh) { x.userData.fc = x.frustumCulled; x.userData.vi = x.visible; x.frustumCulled = false; } }); frame(performance.now()); scene.traverse(x => { if (x.isMesh) x.frustumCulled = x.userData.fc; }); warm = true; progress(0.9); await pause();
  const px = new Uint8Array(4), gl = R.getContext(), time = async u => { S.u = u; const a = []; for (let i = 0; i < 6; i++) { const s = performance.now(); frame(s + i); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); a.push(performance.now() - s); if (i % 3 === 2) await pause(); } a.sort((x, y) => x - y); return a[2]; };
  let ms = await time(0.5); ms = Math.max(ms, await time(Math.min(5, n - 2))); S.u = 0; last = 0; progress(1);

  /* ---------- sharpness follows the real frame rate ---------- */
  let fast = 0, slow = 0, lastF = 0; const setScale = s => { s = clamp(s, tier ? 0.55 : 0.4, 1); if (/[?&]still/.test(location.search)) return; if (Math.abs(s - scale) > 0.02) { scale = s; resize(); } };
  if (ms > 15) setScale(Math.sqrt(15 / ms));
  const govern = now => { const g = now - lastF; lastF = now; if (g > 250) return; if (g > 23) { slow += g > 40 ? 2 : 1; fast = 0; } else { slow = Math.max(0, slow - 0.6); fast++; } if (slow > 14) { slow = 0; setScale(scale * 0.85); } if (fast > 900 && scale < 1 && ms < 15) { fast = 0; setScale(scale * 1.08); } };

  const ray = new Raycaster(), v2 = new Vector2(), hv = V(0, 0, 0), bx = places.map(q => new Box3(V(q.x - 5.4, 0, q.z - 4), V(q.x + 5.4, /software|cloud|games/.test(stops[q.stop].id) ? 12.5 : 8.5, q.z + 4)));
  const pick = (x, y) => { v2.set((x / W) * 2 - 1, -(y / H) * 2 + 1); ray.setFromCamera(v2, cam); let best = -1, bd = 1e9; places.forEach((q, i) => { if (q.p.g.visible && ray.ray.intersectBox(bx[i], hv)) { const d = hv.distanceTo(cam.position); if (d < bd) { bd = d; best = q.stop; } } }); return best; };
  return { S, info: R.info, frame: now => { govern(now); frame(now); }, resize, stops, lot, crew, pick, ms, tier, get scale() { return scale; } };
}
