/* kunang-embed-bundle.js — GENERATED oleh lumina_char.build_embed_kit.
 * Jangan edit manual — regenerate: python -m lumina_char.build_embed_kit
 * Sumber: mk3d.js (vendor) + char3d + bloom + embed + bible kunang-lab
 */

/* ==== bible (window.KUNANG_BIBLE) ==== */
window.KUNANG_BIBLE = {"schema": "lumina-character/v1", "character_id": "kunang-lab", "version": 4, "status": "frozen", "identity": {"name": "Kunang", "role": "firefly spirit orisinal Lumina — lab pilot kandidat karakter utama; cahaya kecil yang memandu dalam gelap", "tagline": "Gelap bukan halangan — nyalakan langkahmu.", "personality": ["hangat — kehadirannya menenangkan, bukan menghakimi", "cerdas — tahu jalan, suka menjelaskan dengan sederhana", "sedikit usil — spark kecil yang membuatnya hidup, tidak chaotic", "setia — cahaya pendamping, bukan pusat perhatian"], "speech_style": "bahasa Indonesia tenang dan jernih, kalimat pendek hangat; sesekali humor kecil cerdas; tidak pernah meremehkan", "catchphrases": ["Kunang temani.", "Sedikit cahaya cukup."], "never": ["tidak pernah chaotic atau mengancam", "tidak pernah berlebihan manis", "tidak pernah meniru karakter existing pihak ketiga"]}, "visual": {"render_style": "premium-pbr-3d", "proportions": {"head_ratio": 1.0, "body_type": "creature-insect-spirit", "notes": "v2 soft-palette: badan cream-honey tonal family, mata gelap langsung di wajah terang, lantern peach lembut tidak mencolok"}, "palette": {"body": "#E1CB9F", "shell": "#C68F4C", "lantern": "#DDA76F", "eye": "#33241a", "mouth": "#7a5636", "wing": "#FFE9C4", "navy": "#101826", "glow": "#DDA76F", "brow": "#6b4a2e"}, "silhouette_rules": "teardrop abdomen bercahaya + kepala bulat + antenna + sayap tipis — terbaca kunang-kunang dalam siluet hitam 200px", "construction": {"body": "abdomen lantern amber muted lembut + casing cup gold kuningan antik melingkari setengah badan bawah (rim tipis sisi atas, crescent tebal bawah — komposisi wajib owner)", "face": "mata coklat-tua glossy besar langsung di wajah cream (tanpa ring putih, TANPA catchlight — owner verdict) + alis ultra-tipis pendek coklat sebagai channel acting sekunder + mulut minimal coklat lembut", "antenna": "dua batang tipis melengkung, ujung glow kecil", "wings": "dua shell ellipsoid translucent folded di punggung", "mobility": "hover/terbang melayang — kaki nub charm bukan locomotion; glow abdomen pulse + point light nyata"}, "props": [], "accessory_slots": [], "expressions": ["senang", "kaget", "panik", "sedih", "curiga", "netral"], "expression_rules": {"senang": "mata menyipit bahagia .3, alis naik rileks, lantern cerah dan pulse cepat, sayap flutter hidup", "kaget": "mata membesar 1.45x, mulut O, alis naik tinggi", "panik": "goyang cepat, mata membesar", "sedih": "badan condong, lantern meredup 30%, mata sayu, alis melengkung ke dalam (inner-up)", "curiga": "mata menyipit 42%, condong depan", "netral": "hover idle, lantern pulse tenang, sayap nyaris diam"}, "mouth_set": ["X", "A", "E", "O"], "negatives": ["jangan proporsi bayi ekstrem", "jangan detail wajah berlebih — wajah minimal kanvas", "jangan meniru karakter serangga existing", "jangan warna di luar palette", "jangan tekstur photorealistic"]}, "voice": {"tts_backend": "fish", "voice_id": "bd691e302c7e4c9f83b13d1e0d76f955", "mode": "character-specific", "voice_label": "ev-donor-owner (suara owner, clone Fish Audio unlist)", "speed": "1.1", "generation_path": "vps3-fish-lane-web-studio", "processing_chain": "r12-locked", "rate": "+0%", "pitch": "+0Hz"}, "world": {"world_id": "lumina-character-lab", "description": "lab karakter Lumina — latar studio netral untuk comparison proof", "palette_world": ["#101826", "#FFD36B", "#1A2438"], "recurring_props": []}, "rig": {"engine": "mk3d-primitive", "params": {"archetype": "firefly-spirit", "outline": false, "toon_shading": false, "look": "studio", "mouth_plane_swap": true, "dims": {"body_r": 0.7}}}, "continuity": {"episodes_done": 0, "owned_items": [], "state_notes": ["v1 (2026-12-19): pilot firefly-spirit — kandidat juara riset evidence-based (creature + baby schema moderat + cahaya brand)", "v2 (2026-12-19): owner verdict palette — navy gelap diganti soft warm tonal family (cream/honey/peach-amber), mata tanpa ring putih, intensity lantern diturunkan — target keliatan tapi tidak mencolok, enak dilihat soft", "v2-final (2026-12-19): soft palette terbukti — rim halo bug di-fix via radial-gradient sprite additive; mata senang squint .3 terbaca bahagia; 4 beat tervalidasi visual; render kunang-soft-v2-showcase.mp4 180 frame rc 0", "v3 (2026-12-19): owner verdict — catchlight DIHAPUS, diganti alis ultra-tipis pendek (geometry scale 1.15/.1/.35) wire ke ekspresi; palette muted soft final; casing cup gold antik final", "voice pitch dikoreksi +4% -> +8Hz: edge-tts hanya menerima format Hz (error validation 2026-12-19); +8Hz ~ ekuivalen +4% untuk base GadisNeural", "frozen resmi 2026-12-19: status->frozen, frozen_by owner — tercatat di runbook keputusan #9", "voice frozen 2026-12-19 (owner: \"pakai suara owner saja yg r12\" + \"kerjakan semua bertahap\"): backend fish clone owner, speed default 1.1, jalur VPS3 web lane, chain R12 locked — edge-tts hanya untuk prototyping", "v4 (2026-12-20, owner meminta upgrade sampai selesai): additive runtime motion polish — gaze, spring-like antenna, micro-blink, speech gesture, action pose library; optional selective bloom dan cream-wax/translucent material profile. Palette, geometri dasar, dan identitas frozen v3 tidak diubah; fitur visual yang lebih kuat hanya aktif lewat profile/API v4."], "ledger": "characters/kunang-lab.ledger.jsonl"}, "approval": {"created_by": "agent", "frozen_by": "owner", "frozen_at": "2026-12-19", "notes": "owner freeze v3 2026-12-19 (\"UDH OK SAVE DULU\"); owner upgrade additive v4 2026-12-20 — palette/identitas/geometri dasar tetap terkunci, motion/render capabilities bertambah sebagai profile runtime"}};

/* ==== mk3d.js (vendor motion-format-saddam — TIDAK dimodifikasi) ==== */
/* mk3d.js — modul 3D (ala Blender) untuk motion-kit, berbasis three.js r158.
 * Sekali per folder kerja:  npm i three@0.158.0
 * Di scene.html (setelah motion-kit.js):
 *   <canvas id="gl"></canvas>
 *   <script src="node_modules/three/build/three.min.js"></script><script src="mk3d.js"></script>
 *   const W3 = MK3D.init({ canvas: 'gl', w: 1080, h: 1920, bg: '#101826', look: 'studio' });  // look: studio | toon | night
 *   const box = W3.add(MK3D.mesh('box', { size: 2, color: '#ffb347' }));
 *   MK3D.onFrame(t => { box.rotation.y = t; MK3D.camKeys([[0,[0,2,8]],[3,[3,3,5]]], t, [0,0,0]); });
 * Render tetap pakai render.py (sudah mengaktifkan WebGL software/SwiftShader).
 * Semua gerak dari t -> deterministik.
 */
(function () {
  const M = {}; let T, R, S, C, frameFns = [];
  M.init = (o = {}) => {
    T = window.THREE; if (!T) throw new Error('three.min.js belum dimuat');
    const cv = typeof o.canvas === 'string' ? document.getElementById(o.canvas) : o.canvas, w = o.w || 1080, h = o.h || 1920;
    cv.width = w; cv.height = h; cv.style.cssText += `;position:absolute;left:0;top:0;width:${w}px;height:${h}px`;
    R = new T.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true, alpha: !o.bg });
    R.setPixelRatio(1); R.setSize(w, h, false); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
    R.outputColorSpace = T.SRGBColorSpace; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = o.exposure || 1;
    S = new T.Scene(); if (o.bg) S.background = new T.Color(o.bg);
    if (o.fog) S.fog = new T.Fog(o.fog[0], o.fog[1], o.fog[2]);
    C = new T.PerspectiveCamera(o.fov || 35, w / h, .1, 500); C.position.set(0, 2, 10); C.lookAt(0, 0, 0);
    M.look = o.look || 'studio'; lights(M.look);
    if (o.ground !== false) { const g = new T.Mesh(new T.PlaneGeometry(200, 200), new T.ShadowMaterial({ opacity: .28 })); g.rotation.x = -Math.PI / 2; g.position.y = o.groundY ?? -1; g.receiveShadow = true; S.add(g); M.ground = g; }
    M.THREE = T; M.scene = S; M.camera = C; M.renderer = R;
    window.MK && (MK.on3d = t => { frameFns.forEach(f => f(t)); R.render(S, C); });
    return { THREE: T, scene: S, camera: C, renderer: R, add: obj => (S.add(obj), obj) };
  };
  function lights(look) {
    const key = new T.DirectionalLight('#ffffff', look === 'night' ? 1.2 : 2.6); key.position.set(5, 8, 6); key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12 }); S.add(key);
    const rim = new T.DirectionalLight(look === 'night' ? '#6aa8ff' : '#ffd9b0', 1.4); rim.position.set(-6, 4, -6); S.add(rim);
    S.add(new T.HemisphereLight(look === 'night' ? '#334a7a' : '#e8f0ff', '#2a1f1a', look === 'night' ? .5 : 1));
    M.key = key; M.rim = rim;
  }
  /** Material: standard (PBR), toon (cel-shading ala anime), glow (emisif). */
  M.mat = (color = '#ffffff', o = {}) => {
    if ((o.type || (M.look === 'toon' ? 'toon' : 'std')) === 'toon') { const g = new Uint8Array([60, 140, 255]); const tex = new T.DataTexture(g, 3, 1, T.RedFormat); tex.needsUpdate = true; return new T.MeshToonMaterial({ color, gradientMap: tex }); }
    if (o.type === 'glow') return new T.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: o.intensity || 2 });
    return new T.MeshStandardMaterial({ color, metalness: o.metal ?? .1, roughness: o.rough ?? .45 });
  };
  /** Primitif cepat: box | sphere | cylinder | cone | torus | knot | plane | capsule */
  M.mesh = (kind, o = {}) => { const s = o.size || 1; const G = {
      box: () => new T.BoxGeometry(s, o.h || s, o.d || s, 2, 2, 2), sphere: () => new T.SphereGeometry(s / 2, 64, 32),
      cylinder: () => new T.CylinderGeometry(o.r || s / 2, o.r2 ?? (o.r || s / 2), o.h || s, 48), cone: () => new T.ConeGeometry(s / 2, o.h || s, 48),
      torus: () => new T.TorusGeometry(s / 2, o.tube || s / 8, 32, 96), knot: () => new T.TorusKnotGeometry(s / 2, s / 7, 220, 32),
      plane: () => new T.PlaneGeometry(s, o.h || s), capsule: () => new T.CapsuleGeometry(s / 3, o.h || s, 8, 24) }[kind]();
    const m = new T.Mesh(G, o.material || M.mat(o.color || '#ffffff', o)); m.castShadow = true; m.receiveShadow = true;
    if (o.pos) m.position.set(...o.pos); if (o.outline) M.outline(m, o.outline); return m; };
  /** Garis luar ala kartun (inverted hull). */
  M.outline = (mesh, color = '#111', w = .04) => { const o = new T.Mesh(mesh.geometry, new T.MeshBasicMaterial({ color, side: T.BackSide })); o.scale.setScalar(1 + w); mesh.add(o); return o; };
  /** Kelompok (hierarki/rig 3D sederhana): parent.add(child), putar parent untuk menggerakkan semua anak. */
  M.group = (...kids) => { const g = new T.Group(); kids.forEach(k => g.add(k)); return g; };
  /** Ekstrusi bentuk 2D (logo/teks SVG path sederhana) jadi 3D. pts: [[x,y],...] */
  M.extrude = (pts, depth = .4, o = {}) => { const sh = new T.Shape(pts.map(p => new T.Vector2(p[0], p[1]))); const g = new T.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 3 }); g.center();
    const m = new T.Mesh(g, o.material || M.mat(o.color || '#ffd36b', o)); m.castShadow = true; return m; };
  /** Kamera keyframe: keys [[t,[x,y,z],easing?],...] dan target lihat. */
  M.camKeys = (keys, t, target = [0, 0, 0]) => { const p = MK.tween(keys, t); C.position.set(p[0], p[1], p[2]); C.lookAt(...(Array.isArray(target[0]) ? MK.tween(target, t) : target)); };
  /** Orbit kamera mengelilingi titik. */
  M.orbit = (t, r = 8, h = 2, speed = .3, target = [0, 0, 0]) => { C.position.set(target[0] + Math.sin(t * speed) * r, target[1] + h, target[2] + Math.cos(t * speed) * r); C.lookAt(...target); };
  /** Partikel 3D sederhana (bintang/debu). */
  M.stars = (n = 800, spread = 60, color = '#ffffff', size = .06) => { const g = new T.BufferGeometry(), a = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) a[i] = (MK.rnd() - .5) * spread; g.setAttribute('position', new T.BufferAttribute(a, 3)); const p = new T.Points(g, new T.PointsMaterial({ color, size })); S.add(p); return p; };
  M.onFrame = fn => frameFns.push(fn);
  window.MK3D = M;
})();


/* ==== lumina-char3d.js ==== */
/* lumina-char3d.js — runtime rig 3D parameterized dari character bible (lumina-character/v1).
 * Lapisan orisinal lumina-character-engine — BUKAN bagian vendor motion-format-saddam.
 * Dependensi: three.min.js + mk3d.js (vendor) + motion-kit.js (opsional, untuk MK.mouthKey).
 *
 * Pemakaian:
 *   const W3 = MK3D.init({ canvas:'gl', w, h, bg, look:'toon' });
 *   const rig = CHAR3D.build(BIBLE, W3);      // BIBLE = object JSON lumina-character/v1
 *   MK3D.onFrame(t => {
 *     rig.tick(t);                            // idle: breathe/blink/lampion — deterministik
 *     rig.setMouth(MK.mouthKey(window.VO_ENV, t));   // lipsync vo_env (opsional)
 *     // kamera/gerak scene = domain script scene
 *   });
 *
 * Archetype tersedia: 'object-house' (P2). Archetype baru = tambah builder di CHAR3D.archetypes.
 */
(function () {
  const C3 = {};

  // ---------- mouth substitution (drawing-swap ala Harmony, versi 3D scale-morph) ----------
  const MOUTH_SCALE = {
    X: [1.0, 0.15, 0.5],   // tutup — garis tipis diam
    M: [1.22, 0.13, 0.5],  // bibir menekan rapat-lebar (m/b/p closure)
    A: [0.92, 1.05, 0.55], // vokal a — buka vertikal lebar
    E: [1.3, 0.62, 0.55],  // vokal e — setengah buka melebar
    I: [1.52, 0.38, 0.5],  // vokal i — stretch horizontal tipis
    U: [0.62, 0.66, 0.62], // vokal u — kecil membulat maju
    O: [1.0, 1.0, 0.6],    // vokal o / buka lebar membulat
  };

  // ---------- archetype: object-house ----------
  // Parameter dari bible.visual.palette + bible.rig.params.dims — TIDAK ada warna hardcode;
  // fallback hanya bila bible tidak lengkap (defensive, resolver seharusnya sudah menolak bible invalid).
  function buildHouse(bible, W3) {
    const T = W3.THREE;
    const pal = bible.visual.palette;
    const dims = (bible.rig && bible.rig.params && bible.rig.params.dims) || {};
    const bw = dims.body_w || 2.2, bh = dims.body_h || 1.8, bd = dims.body_d || 2.0;
    const rh = dims.roof_h || 1.15, ov = dims.overhang || 1.18;
    const ink = pal.ink_outline || '#1D1A16';

    const g = new T.Group();
    const parts = {};

    // badan
    const body = MK3D.mesh('box', { size: bw, h: bh, d: bd, color: pal.walls });
    body.position.y = bh / 2; MK3D.outline(body, ink, .03);
    g.add(body); parts.body = body;

    // atap prisma segitiga (cone 4-seg diputar 45°)
    const roofR = (bw / 2) * ov * Math.SQRT2;
    const roof = new T.Mesh(new T.ConeGeometry(roofR, rh, 4), MK3D.mat(pal.roof));
    roof.rotation.y = Math.PI / 4; roof.position.y = bh + rh / 2;
    roof.castShadow = true; MK3D.outline(roof, ink, .03);
    g.add(roof); parts.roof = roof;
    parts.roofBaseY = roof.position.y;

    // cerobong kiri
    const chim = MK3D.mesh('box', { size: bw * .14, h: rh * .5, d: bw * .14, color: pal.roof_shadow || pal.roof });
    chim.position.set(-bw * .28, bh + rh * .75, bd * .08);
    g.add(chim); parts.chimney = chim;

    // pintu + 2 jendela — elemen rumah, BUKAN wajah (bible construction rule)
    const door = MK3D.mesh('box', { size: bw * .24, h: bh * .47, d: .06, color: pal.door });
    door.position.set(0, bh * .24, bd / 2 + .01); g.add(door);
    for (const sx of [-1, 1]) {
      const win = MK3D.mesh('box', { size: bw * .19, h: bw * .19, d: .05, color: pal.trim });
      win.position.set(sx * bw * .31, bh * .4, bd / 2 + .005); g.add(win);
      const glaze = MK3D.mesh('box', { size: bw * .135, h: bw * .135, d: .04, color: '#2B4E86' });
      glaze.position.set(sx * bw * .31, bh * .4, bd / 2 + .02); g.add(glaze);
    }

    // wajah di fasad atas — mata bulat + mulut substitution
    const eyeY = bh * .8, eyeX = bw * .155;
    parts.eyes = [];
    for (const sx of [-1, 1]) {
      const e = MK3D.mesh('sphere', { size: bw * .077, color: pal.eyes });
      e.position.set(sx * eyeX, eyeY, bd / 2 + .0); g.add(e); parts.eyes.push(e);
    }
    const mouth = MK3D.mesh('sphere', { size: bw * .055, color: '#7D3A2A' });
    mouth.position.set(0, bh * .64, bd / 2); mouth.scale.set(...MOUTH_SCALE.X);
    g.add(mouth); parts.mouth = mouth;

    // lampion tergantung di sisi atap (props[0] bible) — glow
    const lampG = new T.Group();
    const lamp = MK3D.mesh('sphere', {
      size: bw * .07, color: pal.accent_lamp,
      material: MK3D.mat(pal.accent_lamp, { type: 'glow', intensity: 2.2 }),
    });
    lampG.add(lamp); lampG.position.set(bw * .48, bh + rh * .15, bd * .3);
    g.add(lampG); parts.lantern = lampG;

    return { group: g, parts, height: bh + rh, width: bw * ov };
  }

  // ---------- archetype: robot-companion ----------
  // Bibo — robot companion orisinal Lumina: pod glossy-white + aksen emas metalik,
  // mata gelap glossy dengan catchlight, lengan magnetik-melayang detached,
  // thruster hover emissive. Premium PBR (look 'studio'), TANPA outline toon.
  function buildRobot(bible, W3) {
    const T = W3.THREE;
    const pal = bible.visual.palette;
    const dims = (bible.rig && bible.rig.params && bible.rig.params.dims) || {};
    const R = dims.body_r || 0.85;

    const shellMat = { metal: pal.shell_metal ?? .12, rough: pal.shell_rough ?? .22 };
    const goldMat = { metal: .88, rough: .24 };

    const g = new T.Group();
    const parts = {};

    // z permukaan body pada tinggi y (sphere radius R scaled 1/1.12/.92)
    const zsurf = y => .92 * R * Math.sqrt(Math.max(.01, 1 - (y / (1.12 * R)) ** 2));

    // pod body — sphere sedikit memanjang vertikal, glossy ceramic-white
    const body = MK3D.mesh('sphere', { size: R * 2, color: pal.shell, material: MK3D.mat(pal.shell, shellMat) });
    body.scale.set(1, 1.06, 0.94);
    g.add(body); parts.body = body;

    // wajah — mata besar gelap glossy + catchlight putih (penjual "hidup")
    const eyeY = R * .18, eyeX = R * .3, eyeR = R * .26, eyeZ = R * .8;
    parts.eyes = []; parts.catchlights = [];
    for (const sx of [-1, 1]) {
      const e = MK3D.mesh('sphere', { size: eyeR * 2, color: pal.eye, material: MK3D.mat(pal.eye, { metal: .1, rough: .05 }) });
      e.position.set(sx * eyeX, eyeY, eyeZ); e.scale.z = .72;
      g.add(e); parts.eyes.push(e);
      const cl = MK3D.mesh('sphere', { size: eyeR * .52, color: '#ffffff', material: MK3D.mat('#ffffff', { type: 'glow', intensity: 1.6 }) });
      cl.position.set(sx * (eyeX - .055), eyeY + eyeR * .42, eyeZ + eyeR * .62);
      cl.scale.z = .5; g.add(cl); parts.catchlights.push(cl);
    }

    // mulut — substitution morph (MOUTH_SCALE) seperti lane object-house
    const mouth = MK3D.mesh('sphere', { size: R * .2, color: '#18100C', material: MK3D.mat('#18100C', { metal: 0, rough: .6 }) });
    mouth.position.set(0, -R * .22, zsurf(-R * .22) - R * .02); mouth.scale.set(...MOUTH_SCALE.X);
    g.add(mouth); parts.mouth = mouth;

    // pipi LED emissive lembut
    parts.cheeks = [];
    for (const sx of [-1, 1]) {
      const c = MK3D.mesh('sphere', {
        size: R * .09, color: pal.glow,
        material: MK3D.mat(pal.glow, { type: 'glow', intensity: .9 }),
      });
      c.position.set(sx * R * .5, -R * .08, zsurf(-R * .08) * .97); c.scale.z = .45;
      g.add(c); parts.cheeks.push(c);
    }

    // collar emas — torus horizontal mengelilingi pod (brand gold)
    const collar = MK3D.mesh('torus', { size: R * 1.82, tube: R * .04, color: pal.gold, material: MK3D.mat(pal.gold, goldMat) });
    collar.rotation.x = Math.PI / 2; collar.position.y = -R * .58;
    collar.scale.set(1, 1, .92); // ikuti squash z body
    g.add(collar); parts.collar = collar;

    // antenna emas + ujung emissive
    const antG = new T.Group();
    const stalk = MK3D.mesh('cylinder', { r: R * .022, r2: R * .016, h: R * .5, color: pal.gold, material: MK3D.mat(pal.gold, goldMat) });
    stalk.position.y = R * .25;
    const tip = MK3D.mesh('sphere', { size: R * .11, color: pal.glow, material: MK3D.mat(pal.glow, { type: 'glow', intensity: 2.4 }) });
    tip.position.y = R * .52;
    antG.add(stalk); antG.add(tip);
    antG.position.y = R * 1.0;
    g.add(antG); parts.antenna = antG; parts.antennaTip = tip;


    // lengan magnetik-melayang — capsule detached, putih glossy + ujung emas
    parts.arms = [];
    for (const sx of [-1, 1]) {
      const armG = new T.Group();
      const arm = MK3D.mesh('capsule', { size: R * .5, h: R * .24, color: pal.shell, material: MK3D.mat(pal.shell, shellMat) });
      const handTip = MK3D.mesh('sphere', { size: R * .26, color: pal.gold, material: MK3D.mat(pal.gold, goldMat) });
      handTip.position.y = -R * .38;
      armG.add(arm); armG.add(handTip);
      armG.position.set(sx * R * 1.28, -R * .12, R * .32);
      armG.rotation.z = sx * -.22;
      g.add(armG); parts.arms.push(armG);
    }

    // thruster — nozzle emas + glow disc emissive di bawah (sumber hover)
    const nozzle = MK3D.mesh('cone', { size: R * .42, h: R * .3, color: pal.gold, material: MK3D.mat(pal.gold, goldMat) });
    nozzle.position.y = -R * 1.18; nozzle.rotation.x = Math.PI;
    g.add(nozzle); parts.nozzle = nozzle;
    const thrust = MK3D.mesh('sphere', { size: R * .36, color: pal.glow, material: MK3D.mat(pal.glow, { type: 'glow', intensity: 2.6 }) });
    thrust.position.y = -R * 1.34; thrust.scale.set(1, .45, 1);
    g.add(thrust); parts.thrust = thrust;

    return { group: g, parts, height: R * 3.1, width: R * 3.0 };
  }


  // ---------- archetype: firefly-spirit ----------
  // Kunang — kunang-kunang spirit orisinal Lumina, desain "Doraemon-restraint":
  // geometri super sederhana, mata besar MODERAT sebagai channel acting utama,
  // wajah minimal (mulut opsional), abdomen lantern emissive + point light nyata.
  function buildFirefly(bible, W3) {
    const T = W3.THREE;
    const pal = bible.visual.palette;
    const dims = (bible.rig && bible.rig.params && bible.rig.params.dims) || {};
    const R = dims.body_r || 0.7;

    const g = new T.Group();
    const parts = {};

    // warmStd — material PBR lembut dengan warm self-emissive halus (lawan cool ambient studio)
    const warmStd = (color, rough = .6, emi = .2) => new T.MeshStandardMaterial({
      color, roughness: rough, metalness: 0, emissive: color, emissiveIntensity: emi,
    });

    // abdomen lantern — teardrop emissive lembut, bagian terbesar & sumber cahaya
    const abdMat = MK3D.mat(pal.lantern, { type: 'glow', intensity: 1.05 });
    const abd = MK3D.mesh('sphere', { size: R * 1.5, material: abdMat });
    abd.scale.set(1, 1.08, .95);
    abd.position.set(0, -R * .28, -R * .18);
    g.add(abd); parts.abdomen = abd;

    // halo — radial-gradient sprite additive: glow berfalloff lembut (bukan sphere tepi-keras)
    const hx = pal.lantern.replace('#', '');
    const lr = parseInt(hx.slice(0, 2), 16), lg = parseInt(hx.slice(2, 4), 16), lb = parseInt(hx.slice(4, 6), 16);
    const cv = document.createElement('canvas'); cv.width = cv.height = 128;
    const cx2 = cv.getContext('2d');
    const grad = cx2.createRadialGradient(64, 64, 4, 64, 64, 64);
    grad.addColorStop(0, 'rgba(' + lr + ',' + lg + ',' + lb + ',.5)');
    grad.addColorStop(.38, 'rgba(' + lr + ',' + lg + ',' + lb + ',.18)');
    grad.addColorStop(1, 'rgba(' + lr + ',' + lg + ',' + lb + ',0)');
    cx2.fillStyle = grad; cx2.fillRect(0, 0, 128, 128);
    const halo = new T.Sprite(new T.SpriteMaterial({
      map: new T.CanvasTexture(cv), transparent: true, blending: T.AdditiveBlending, depthWrite: false, opacity: .9,
    }));
    halo.scale.set(R * 3.6, R * 3.9, 1);
    halo.position.copy(abd.position);
    g.add(halo); parts.halo = halo;

    // cangkang elytra honey-caramel menutupi punggung abdomen — tonal hangat, kontras lembut
    const shellMatOpts = { metal: .05, rough: .55 };
    const shellCol = pal.shell || pal.body;
    const shell = MK3D.mesh('sphere', { size: R * 1.62, color: shellCol, material: new T.MeshStandardMaterial({ color: pal.shell_metal || '#C29A5E', roughness: .32, metalness: .55, emissive: '#5c4218', emissiveIntensity: .15 }) });
    shell.scale.set(1.02, 1.06, .96);
    shell.position.set(0, -R * .37, -R * .49);
    shell.rotation.x = -.45;
    g.add(shell); parts.shell = shell;

    // kepala — sphere cream soft-matte di depan-atas, channel wajah
    const head = MK3D.mesh('sphere', { size: R * 1.1, color: pal.body, material: warmStd(pal.body, .62, .3) });
    head.scale.set(1, .92, .95);
    head.position.set(0, R * .42, R * .42);
    g.add(head); parts.head = head;

    // mata — coklat-tua glossy besar LANGSUNG di wajah cream (tanpa ring putih — kunci softness)
    const eyeY = R * .5, eyeX = R * .235, eyeR = R * .155, eyeZ = R * .42 + R * .4;
    const eyeCol = pal.eye || '#33241a';
    parts.eyes = []; parts.pupils = []; parts.catchlights = [];
    for (const sx of [-1, 1]) {
      const e = MK3D.mesh('sphere', { size: eyeR * 2, color: eyeCol, material: MK3D.mat(eyeCol, { metal: 0, rough: .18 }) });
      e.geometry.scale(.82, 1.18, .55);
      e.position.set(sx * eyeX, eyeY, eyeZ);
      e.userData.basePosition = e.position.clone();
      g.add(e); parts.eyes.push(e);
    }

    // alis — elongated soft brown di atas mata; channel acting sekunder (owner verdict ganti catchlight)
    parts.brows = [];
    const browCol = pal.brow || '#6b4a2e';
    for (const sx of [-1, 1]) {
      const brow = MK3D.mesh('sphere', { size: R * .17, color: browCol, material: warmStd(browCol, .55, .12) });
      brow.geometry.scale(1.15, .1, .35);
      brow.position.set(sx * R * .235, R * .7, R * .79);
      brow.rotation.z = sx * .12;
      brow.userData.baseY = R * .7; brow.userData.baseRot = sx * .12; brow.userData.R = R;
      g.add(brow); parts.brows.push(brow);
    }

    // mulut minimal — garis kecil coklat lembut di bawah mata
    const mouthCol = pal.mouth || '#7a5636';
    const mouth = MK3D.mesh('sphere', { size: R * .14, color: mouthCol, material: warmStd(mouthCol, .6, .1) });
    mouth.geometry.scale(1.25, 2.6, 1);
    mouth.position.set(0, R * .31, R * .42 + R * .485); mouth.scale.set(...MOUTH_SCALE.X);
    g.add(mouth); parts.mouth = mouth;

    // antenna — dua batang tipis dengan ujung glow kecil
    parts.antennae = [];
    for (const sx of [-1, 1]) {
      const antG = new T.Group();
      const stalk = MK3D.mesh('cylinder', { r: R * .016, r2: R * .01, h: R * .32, color: shellCol, material: new T.MeshStandardMaterial({ color: pal.shell_metal || '#C29A5E', roughness: .3, metalness: .6, emissive: '#6a4d22', emissiveIntensity: .18 }) });
      stalk.position.y = R * .15; stalk.rotation.z = sx * -.15;
      const tip = MK3D.mesh('sphere', { size: R * .055, color: pal.lantern, material: MK3D.mat(pal.lantern, { type: 'glow', intensity: 1.3 }) });
      tip.position.set(sx * .05 * R, R * .32, 0);
      antG.add(stalk); antG.add(tip);
      antG.position.set(sx * R * .2, R * .86, R * .42);
      antG.rotation.z = sx * -.3;
      g.add(antG); parts.antennae.push(antG);
    }

    // sayap — dua membrane kecil warm-emissive mengintip di belakang shell (bukan rim mengelilingi badan)
    parts.wings = [];
    for (const sx of [-1, 1]) {
      const wingCol = pal.wing || '#FFE9C4';
      const wing = MK3D.mesh('sphere', {
        size: R * .66, color: wingCol,
        material: new T.MeshStandardMaterial({ color: wingCol, transparent: true, opacity: .5, roughness: .3, metalness: 0, emissive: wingCol, emissiveIntensity: .8 }),
      });
      wing.scale.set(.42, .1, 1.0);
      wing.position.set(sx * R * .44, R * .6, -R * .52);
      wing.rotation.z = sx * .72;
      wing.rotation.y = sx * -.3;
      g.add(wing); parts.wings.push(wing);
    }

    // kaki nub kecil — 4 stub gelap di bawah (charm, bukan locomotion)
    for (const [sx, fz] of [[-1, .3], [1, .3], [-1, -.1], [1, -.1]]) {
      const leg = MK3D.mesh('capsule', { size: R * .19, h: R * .09, color: shellCol, material: new T.MeshStandardMaterial({ color: pal.shell_metal || '#C29A5E', roughness: .3, metalness: .6, emissive: '#6a4d22', emissiveIntensity: .18 }) });
      leg.position.set(sx * R * .42, -R * .72, fz * R + R * .1);
      leg.rotation.z = sx * .5;
      g.add(leg);
    }

    // point light emas di dalam abdomen — cahaya NYATA menyinari sekitar
    const lamp = new T.PointLight(pal.lantern, 6.5, 9, 1.6);
    lamp.position.set(0, -R * .28, R * .1);
    g.add(lamp); parts.lamp = lamp;

    return { group: g, parts, height: R * 2.9, width: R * 2.6 };
  }

  C3.archetypes = { 'object-house': buildHouse, 'robot-companion': buildRobot, 'firefly-spirit': buildFirefly };

  // ---------- build ----------
  C3.build = (bible, W3) => {
    const arch = (bible.rig && bible.rig.params && bible.rig.params.archetype) || 'object-house';
    const builder = C3.archetypes[arch];
    if (!builder) throw new Error('archetype tidak dikenal: ' + arch);
    const { group, parts, height, width } = builder(bible, W3);

    if (arch === 'robot-companion') {
      // ---------- rig robot-companion: hover + glow pulse + lengan magnetik ----------
      const rig = {
        group, parts, height, width,
        camDistance: () => Math.max(height * 2.6, width * 2.6),
        expr: { eyeSquint: 1, eyeWide: 1, lean: 0, shake: 0, cheer: 0, dim: 1 },
        mouth: 'X',
      };

      rig.setMouth = key => {
        if (rig.mouth === key) return; rig.mouth = key;
        const s = MOUTH_SCALE[key] || MOUTH_SCALE.X;
        parts.mouth.scale.set(s[0], s[1], s[2]);
      };

      /** Ekspresi robot: mata = channel utama (squint/wide), glow dim/bright, lean body. */
      rig.setExpression = name => {
        const e = rig.expr;
        e.eyeSquint = 1; e.eyeWide = 1; e.lean = 0; e.shake = 0; e.cheer = 0; e.dim = 1;
        e.browLift = 0; e.browTilt = 0; e.browSad = 0;
        if (name === 'senang') { e.cheer = 1; e.eyeSquint = .3; e.browLift = .045; }
        else if (name === 'kaget') { e.eyeWide = 1.5; }
        else if (name === 'panik') { e.shake = .05; e.eyeWide = 1.3; }
        else if (name === 'sedih') { e.lean = .1; e.dim = .35; e.eyeSquint = .7; }
        else if (name === 'curiga') { e.eyeSquint = .4; e.lean = .07; }
        rig._exprName = name;
      };
      rig.setExpression('netral');

      /** idle deterministik: hover bob + tilt sway + blink + glow pulse + arm float + antenna sway. */
      rig.tick = (t, opts = {}) => {
        const blinkEvery = opts.blinkEvery ?? 3.4;
        const e = rig.expr;

        group.position.y = .12 * Math.sin(t * 1.6) + (rig._hoverBias || 0);
        group.rotation.z = .04 * Math.sin(t * 1.1) + e.lean + (e.shake ? Math.sin(t * 26) * e.shake : 0);
        group.rotation.x = .02 * Math.sin(t * 1.4) + e.lean * .5;

        const blink = (t % blinkEvery) < .12 ? .12 : 1;
        parts.eyes.forEach((eye, i) => {
          eye.scale.y = blink * e.eyeSquint;
          eye.scale.x = e.eyeWide;
          parts.catchlights[i].visible = blink > .5;
        });

        // glow pulse — core/pipi/antenna/thruster irama sama, ekspresi sedih meredup
        const pulse = (1.6 + .7 * Math.sin(t * 2.8)) * e.dim;
        parts.antennaTip.material.emissiveIntensity = (2 + .8 * Math.sin(t * 2.8 + .9)) * e.dim;
        parts.thrust.material.emissiveIntensity = (2.4 + 1.0 * Math.sin(t * 5.2)) * e.dim;
        for (const c of parts.cheeks) c.material.emissiveIntensity = .9 * e.dim;

        // lengan magnetik — float independen counter-phase; senang = terangkat
        const lift = e.cheer ? .3 : 0;
        parts.arms.forEach((arm, i) => {
          const ph = i === 0 ? 0 : Math.PI;
          const baseY = arm.userData.baseY ?? (arm.userData.baseY = arm.position.y);
          arm.position.y = baseY + .06 * Math.sin(t * 1.9 + ph) + lift;
          arm.rotation.z = (i === 0 ? -.22 : .22) + .06 * Math.sin(t * 2.3 + ph) - (i === 0 ? lift : -lift) * .6;
        });

        // collar spin pelan + antenna sway
        parts.collar.rotation.z = t * .5;
        parts.antenna.rotation.z = .1 * Math.sin(t * 2.6 + 1);
        parts.antenna.rotation.x = .08 * Math.sin(t * 2.1);
      };

      return rig;
    }

    if (arch === 'firefly-spirit') {
      // ---------- rig firefly-spirit: hover + wing flutter + lantern pulse + point light ----------
      const T = W3.THREE;
      // outer/inner split: tick menulis bob+sway+lean ABSOLUT ke inner `group` —
      // `outer` milik user untuk layout (posisi/rotasi/scale) dan tidak pernah disentuh rig.
      // Tanpa split ini semua multi-rig layout roboh bertumpuk di y≈0 (insiden model-sheet 2026-12-19).
      const outer = new W3.THREE.Group();
      outer.add(group);
      const rig = {
        group: outer, parts, height, width,
        camDistance: () => Math.max(height * 2.6, width * 2.6),
        expr: { eyeSquint: 1, eyeWide: 1, lean: 0, shake: 0, cheer: 0, dim: 1 },
        mouth: 'X',
      };

      rig._gaze = { x: 0, y: 0, targetX: 0, targetY: 0 };
      rig.setGaze = (x, y) => {
        if (typeof x === 'object' && x) ({ x, y } = x);
        rig._gaze.targetX = Math.max(-1, Math.min(1, Number(x) || 0));
        rig._gaze.targetY = Math.max(-1, Math.min(1, Number(y) || 0));
        return rig;
      };

      const ACTION_DURATIONS = { dash: .82, turn: .9, land: .86, sleep: .5, loop: 1.1, excited: 1.25 };
      const ACTION_NAMES = new Set(Object.keys(ACTION_DURATIONS));
      const REST_ACTION = Object.freeze({
        x: 0, y: 0, z: 0, pitch: 0, yaw: 0, roll: 0,
        sx: 1, sy: 1, sz: 1, eyeClose: 0, antennaDroop: 0,
        wingFlare: 0, lanternDim: 1,
      });
      rig.playAction = (name, opts = {}) => {
        if (name === 'idle' || name === 'neutral' || name === 'netral') {
          rig._action = null;
          return rig;
        }
        if (!ACTION_NAMES.has(name)) throw new Error('action firefly tidak dikenal: ' + name);
        rig._action = {
          name,
          startAt: Number.isFinite(opts.startAt) ? opts.startAt : null,
          duration: Number.isFinite(opts.duration) && opts.duration > 0
            ? opts.duration : ACTION_DURATIONS[name],
          direction: Number(opts.direction) < 0 ? -1 : 1,
          loop: name === 'sleep' || opts.loop === true,
        };
        return rig;
      };
      rig.setPose = name => rig.playAction(name);
      rig.stopAction = () => rig.playAction('idle');
      rig.setMotionPolish = enabled => { rig._motionPolish = !!enabled; return rig; };

      rig.setMouth = key => {
        if (rig.mouth === key) return; rig.mouth = key;
        const s = MOUTH_SCALE[key] || MOUTH_SCALE.X;
        parts.mouth.scale.set(s[0], s[1], s[2]);
        parts.mouth.userData.cur = [s[0], s[1], s[2]];
        parts.mouth.userData.target = [s[0], s[1], s[2]];
      };

      // ---- mimik bicara: morph kontinu + viseme track ----
      parts.mouth.userData.cur = [...MOUTH_SCALE.X];
      parts.mouth.userData.target = [...MOUTH_SCALE.X];

      /** Set bentuk target tanpa snap — tick yang menghaluskan. */
      rig.setMouthSmooth = key => {
        const s = MOUTH_SCALE[key] || MOUTH_SCALE.X;
        parts.mouth.userData.target = [s[0], s[1], s[2]];
        rig.mouth = key;
      };

      /** Pasang viseme track: [{t, shape, dur}] detik — dari lumina_char.vo. */
      rig.setVisemeTrack = track => {
        rig._visemes = track || null;
        rig._vidx = 0;
        rig._speech = { active: false, phase: 0, strength: 0 };
      };

      /** Drive mulut dari viseme track pada waktu t — fallback X di celah antar kata. */
      rig.driveVisemes = t => {
        const tr = rig._visemes;
        if (!tr || !tr.length) return false;
        if (rig._vidx == null || rig._vidx >= tr.length || (tr[rig._vidx] && t < tr[rig._vidx].t - .5)) rig._vidx = 0;
        let shape = 'X';
        for (let i = rig._vidx; i < tr.length; i++) {
          const v = tr[i];
          if (t < v.t) break;
          if (t <= v.t + v.dur) {
            shape = v.shape;
            rig._vidx = i;
            const phase = v.dur > 0 ? Math.max(0, Math.min(1, (t - v.t) / v.dur)) : 0;
            rig._speech = {
              active: shape !== 'X',
              phase,
              strength: shape === 'A' || shape === 'O' ? 1 : (shape === 'X' ? 0 : .62),
            };
            break;
          }
          rig._vidx = i + 1;
        }
        if (shape === 'X') rig._speech = { active: false, phase: 0, strength: 0 };
        rig.setMouthSmooth(shape);
        return true;
      };

      const baseHeadMaterial = parts.head.material;
      const baseWingMaterials = parts.wings.map(wing => wing.material);
      rig.setVisualPolish = enabled => {
        if (!enabled) {
          parts.head.material = baseHeadMaterial;
          parts.wings.forEach((wing, i) => { wing.material = baseWingMaterials[i]; });
          rig._visualPolish = false;
          return rig;
        }
        if (!rig._polishedHeadMaterial) {
          rig._polishedHeadMaterial = new T.MeshPhysicalMaterial({
            color: baseHeadMaterial.color.clone(),
            roughness: .58,
            metalness: 0,
            emissive: baseHeadMaterial.emissive.clone(),
            emissiveIntensity: baseHeadMaterial.emissiveIntensity + .035,
            clearcoat: .12,
            clearcoatRoughness: .48,
            sheen: .12,
            sheenColor: new T.Color('#f0d2aa'),
            transmission: .035,
            thickness: .12,
          });
          rig._polishedWingMaterials = baseWingMaterials.map(material => new T.MeshPhysicalMaterial({
            color: material.color.clone(),
            transparent: true,
            opacity: .44,
            roughness: .27,
            metalness: 0,
            emissive: material.emissive.clone(),
            emissiveIntensity: material.emissiveIntensity * .82,
            transmission: .18,
            thickness: .08,
            side: T.DoubleSide,
          }));
        }
        parts.head.material = rig._polishedHeadMaterial;
        parts.wings.forEach((wing, i) => { wing.material = rig._polishedWingMaterials[i]; });
        rig._visualPolish = true;
        return rig;
      };

      /** Ekspresi: mata channel utama (squint/wide/pupil), lantern dim/bright, lean. */
      rig.setExpression = name => {
        const e = rig.expr;
        e.eyeSquint = 1; e.eyeWide = 1; e.lean = 0; e.shake = 0; e.cheer = 0; e.dim = 1;
        e.browLift = 0; e.browTilt = 0; e.browSad = 0;
        e.flash = 0; e.recoil = 0; e.wingFlare = 0; e.antUp = 0;
        if (name === 'senang') { e.cheer = 1; e.eyeSquint = .3; e.browLift = .045; }
        else if (name === 'kaget') {
          // startle response kunang: lantern flash-spike + recoil + wing flare + antenna alert
          e.eyeWide = 1.45; e.browLift = .05; e.browTilt = .06;
          e.flash = 1; e.recoil = 1; e.wingFlare = 1; e.antUp = 1;
        }
        else if (name === 'panik') { e.shake = .05; e.eyeWide = 1.25; e.browLift = .04; e.flash = .5; e.wingFlare = .6; }
        else if (name === 'sedih') { e.lean = .1; e.dim = .3; e.eyeSquint = .72; e.browSad = 1; }
        else if (name === 'curiga') { e.eyeSquint = .42; e.lean = .07; e.browLift = -.02; e.browTilt = -.1; }
        rig._exprName = name;
        rig._exprT0 = null; // lazy-capture di tick — waktu mulai ekspresi untuk decay flash/recoil
      };
      rig.setExpression('netral');
      rig._speech = { active: false, phase: 0, strength: 0 };

      const clamp01 = v => Math.max(0, Math.min(1, v));
      const smoothstep01 = v => { const x = clamp01(v); return x * x * (3 - 2 * x); };
      const blinkPulse = (phase, duration) => {
        if (phase < 0 || phase > duration) return 1;
        return 1 - .9 * Math.sin(Math.PI * phase / duration);
      };
      const actionAt = t => {
        const a = rig._action;
        const out = {
          x: 0, y: 0, z: 0, pitch: 0, yaw: 0, roll: 0,
          sx: 1, sy: 1, sz: 1, eyeClose: 0, antennaDroop: 0,
          wingFlare: 0, lanternDim: 1,
        };
        if (!a) return out;
        if (a.startAt == null) a.startAt = t;
        const elapsed = Math.max(0, t - a.startAt);
        const rawPhase = elapsed / a.duration;
        const p = a.loop && a.name !== 'sleep'
          ? rawPhase - Math.floor(rawPhase) : clamp01(rawPhase);
        const eased = smoothstep01(p);
        const pulse = Math.sin(Math.PI * p);
        if (a.name === 'dash') {
          out.x = a.direction * .78 * pulse;
          out.y = .08 * Math.sin(2 * Math.PI * p);
          out.sx = 1 + .075 * pulse;
          out.sy = 1 - .055 * pulse;
          out.wingFlare = .28 * pulse;
        } else if (a.name === 'turn') {
          out.yaw = 2 * Math.PI * eased;
          out.sx = 1 + .035 * pulse;
          out.sy = 1 - .025 * pulse;
        } else if (a.name === 'land') {
          out.y = .22 - .48 * smoothstep01(p / .48);
          const impact = Math.exp(-Math.pow((p - .48) / .085, 2));
          out.sx = 1 + .13 * impact;
          out.sy = 1 - .19 * impact;
          out.wingFlare = .16 * (1 - p);
        } else if (a.name === 'sleep') {
          out.y = -.12 * eased;
          out.roll = -.045 * eased;
          out.sx = 1 + .012 * eased;
          out.sy = 1 - .045 * eased;
          out.eyeClose = .94 * eased;
          out.antennaDroop = .12 * eased;
          out.lanternDim = 1 - .28 * eased;
        } else if (a.name === 'loop') {
          out.roll = 2 * Math.PI * eased;
          out.sx = 1 + .06 * pulse;
          out.sy = 1 - .04 * pulse;
          out.wingFlare = .22 * pulse;
        } else if (a.name === 'excited') {
          out.y = Math.max(0, Math.sin(4 * Math.PI * p)) * .31 * Math.sin(Math.PI * p);
          const impact = Math.max(0, Math.cos(4 * Math.PI * p)) * pulse;
          out.sx = 1 + .10 * impact;
          out.sy = 1 - .13 * impact + .055 * pulse;
          out.wingFlare = .34 * pulse;
        }
        return out;
      };

      /** idle deterministik: hover bob + drift sway + blink + wing flutter halus +
       *  lantern pulse (emissive + point light sinkron) + antenna sway. */
      rig.tick = (t, opts = {}) => {
        const blinkEvery = opts.blinkEvery ?? 3.8;
        const reducedMotion = opts.reducedMotion === true;
        const motionT = reducedMotion ? 0 : t;
        const frameDt = Math.max(0, t - (rig._lastT ?? (t - .02)));
        const dt = reducedMotion ? 0 : Math.min(.12, frameDt);
        const morphDt = Math.min(.12, Math.max(.001, frameDt));
        const e = rig.expr;
        rig._lastT = t;

        // envelope waktu-sejak-ekspresi — flash/recoil decay eksponensial
        if (rig._exprT0 == null) rig._exprT0 = t;
        const edt = reducedMotion ? 0 : t - rig._exprT0;
        const flashK = reducedMotion ? 0 : (e.flash || 0) * Math.exp(-edt * 2.6);
        const recoilK = reducedMotion ? 0 : (e.recoil || 0) * Math.exp(-edt * 3.4);
        const action = reducedMotion ? REST_ACTION : actionAt(t);
        const speech = rig._speech || { active: false, phase: 0, strength: 0 };
        const speechNod = !reducedMotion && rig._motionPolish && speech.active
          ? .026 * speech.strength * Math.sin(Math.PI * speech.phase) : 0;
        const restingBob = reducedMotion ? 0 : (rig._action && rig._action.name === 'sleep'
          ? .018 * Math.sin(motionT * 1.2) : .14 * Math.sin(motionT * 1.5));

        group.position.x = action.x;
        group.position.y = restingBob + (rig._hoverBias || 0) + recoilK * .12 + action.y;
        group.position.z = recoilK * -.22 + action.z;
        group.rotation.z = .05 * Math.sin(t * 1.05) + e.lean + action.roll
          + (e.shake ? Math.sin(t * 26) * e.shake : 0);
        group.rotation.x = .03 * Math.sin(t * 1.3) + e.lean * .4 + recoilK * -.2
          + action.pitch + speechNod;
        group.rotation.y = .06 * Math.sin(t * .7) + action.yaw;

        const idleSqueeze = !reducedMotion && rig._motionPolish && !rig._action
          ? .014 * Math.cos(motionT * 1.5) : 0;
        const speakingSqueeze = !reducedMotion && rig._motionPolish && speech.active
          ? .012 * speech.strength * Math.sin(Math.PI * speech.phase) : 0;
        group.scale.set(
          action.sx + idleSqueeze + speakingSqueeze,
          action.sy - idleSqueeze - speakingSqueeze,
          action.sz + idleSqueeze * .35
        );

        // morph mulut kontinu — kejar target, bicara terasa organik
        {
          const ud = parts.mouth.userData;
          const k = Math.min(1, morphDt * 16);
          if (ud.cur && ud.target) {
            for (let a = 0; a < 3; a++) ud.cur[a] += (ud.target[a] - ud.cur[a]) * k;
            parts.mouth.scale.set(ud.cur[0], ud.cur[1], ud.cur[2]);
          }
        }

        const blinkCycle = Math.floor(motionT / blinkEvery);
        const blinkPhase = motionT % blinkEvery;
        let blink = reducedMotion ? 1 : (rig._motionPolish
          ? blinkPulse(blinkPhase, .13) : (blinkPhase < .13 ? .1 : 1));
        if (rig._motionPolish && blinkCycle % 4 === 2) {
          blink = Math.min(blink, blinkPulse(blinkPhase - .2, .085));
        }
        if (rig._motionPolish && blinkCycle % 7 === 4) {
          blink = Math.min(blink, blinkPulse(blinkPhase - .43, .11) * .5 + .5);
        }
        if (rig._motionPolish && e.flash && edt < .8) {
          blink = Math.min(blink, blinkPulse(edt - .18, .095), blinkPulse(edt - .37, .075));
        }
        const gazeAlpha = reducedMotion ? 0 : 1 - Math.exp(-Math.max(0, dt) * 13);
        rig._gaze.x += (rig._gaze.targetX - rig._gaze.x) * gazeAlpha;
        rig._gaze.y += (rig._gaze.targetY - rig._gaze.y) * gazeAlpha;
        parts.eyes.forEach((eye, i) => {
          const base = eye.userData.basePosition;
          if (base) {
            eye.position.x = base.x + rig._gaze.x * .027;
            eye.position.y = base.y + rig._gaze.y * .02;
          }
          eye.scale.y = blink * e.eyeSquint * (1 - action.eyeClose);
          eye.scale.x = e.eyeWide;
          if (parts.pupils[i]) { parts.pupils[i].scale.y = blink * e.eyeSquint; parts.pupils[i].scale.x = e.eyeWide; }
          if (parts.catchlights[i]) parts.catchlights[i].visible = blink > .5;
        });
        if (parts.brows) parts.brows.forEach((brow, i) => {
          const sx = i === 0 ? -1 : 1;
          const bR = brow.userData.R || .7;
          brow.position.y = brow.userData.baseY + (e.browLift || 0) * bR + (e.browSad ? bR * .015 : 0);
          brow.rotation.z = brow.userData.baseRot + sx * (e.browTilt || 0) + (e.browSad ? sx * -.28 : 0);
        });

        // lantern pulse — senang lebih cerah/cepat, sedih meredup lambat
        const spd = e.cheer ? 4.2 : 2.2;
        const base = e.cheer ? 1.15 : .72;
        const pulse = (base + .3 * Math.sin(motionT * spd)) * e.dim * action.lanternDim + flashK * 1.7;
        parts.abdomen.material.emissiveIntensity = pulse;
        if (parts.halo) parts.halo.material.opacity = Math.min(1, ((.55 + .15 * Math.sin(motionT * spd)) * e.dim * action.lanternDim + flashK * .45));
        parts.lamp.intensity = (4.5 + 2 * Math.sin(motionT * spd)) * e.dim * action.lanternDim + flashK * 7;
        for (const ant of parts.antennae) {
          const tip = ant.children[1];
          if (tip && tip.material) tip.material.emissiveIntensity = (1.4 + .5 * Math.sin(motionT * spd + 1)) * e.dim * action.lanternDim;
        }

        // wing flutter halus — nyaris imperceptible saat idle, hidup saat senang
        const flapAmp = reducedMotion ? 0 : (e.cheer ? .3 : .06);
        const flapSpd = e.cheer ? 14 : 5;
        const flare = (e.wingFlare || 0) * .3;
        parts.wings.forEach((wing, i) => {
          const sx = i === 0 ? -1 : 1;
          const flapPhase = rig._motionPolish && !reducedMotion ? -.22 : 0;
          wing.rotation.z = sx * (.72 + flare + action.wingFlare
            + flapAmp * Math.abs(Math.sin(motionT * flapSpd + flapPhase)) - flapAmp * .5);
        });

        // Spring-like antenna response is analytic in t (frame-rate independent, seek-safe).
        parts.antennae.forEach((ant, i) => {
          const sx = i === 0 ? -1 : 1;
          const alert = (e.antUp || 0);
          if (reducedMotion || !rig._motionPolish) {
            ant.rotation.z = sx * (-.3 + alert * .34)
              + (reducedMotion ? 0 : .08 * Math.sin(motionT * 2.4 + i) * (1 - alert * .7));
            ant.rotation.x = (reducedMotion ? 0 : .06 * Math.sin(motionT * 1.9 + i * 2)) - alert * .18;
            return;
          }
          const laggedIdle = .055 * Math.sin(motionT * 2.4 + i - .42)
            + .018 * Math.sin(motionT * 3.9 + i * .7 - .68);
          const startleSpring = alert * Math.exp(-edt * 4.2) * Math.sin(edt * 15.5);
          const actionSpring = action.antennaDroop;
          ant.rotation.z = sx * (-.3 + alert * .34 - actionSpring) + laggedIdle
            + sx * (.12 * startleSpring);
          ant.rotation.x = .06 * Math.sin(t * 1.9 + i * 2 - .3) - alert * .18
            + .055 * startleSpring;
        });
      };

      return rig;
    }

    const rig = {
      group, parts, height, width,
      /** jarak kamera saran — fit tinggi DAN lebar di portrait 9:16 (fov 32°).
       *  lesson P2: karakter lebar-pendek terpotong horizontal bila hanya fit tinggi. */
      camDistance: () => Math.max(height * 3.1, width * 3.0),
      expr: { roofTilt: 0, roofLift: 0, eyeSquint: 1, lean: 0, shake: 0 },
      mouth: 'X',
    };

    rig.setMouth = key => {
      if (rig.mouth === key) return; rig.mouth = key;
      const s = MOUTH_SCALE[key] || MOUTH_SCALE.X;
      parts.mouth.scale.set(s[0], s[1], s[2]);
    };

    /** Ekspresi statis dari bible.expression_rules — implementasi transform sederhana. */
    rig.setExpression = name => {
      const e = rig.expr;
      // reset
      e.roofTilt = 0; e.roofLift = 0; e.eyeSquint = 1; e.lean = 0; e.shake = 0;
      if (name === 'senang') { e.roofLift = .06; }
      else if (name === 'kaget') { e.roofLift = .22; }
      else if (name === 'panik') { e.shake = .05; }
      else if (name === 'sedih') { e.roofTilt = .12; }
      else if (name === 'curiga') { e.eyeSquint = .45; e.lean = .06; }
      rig._exprName = name;
    };
    rig.setExpression('netral');

    /** idle deterministik: breathe squash + blink + lampion sway + ekspresi aktif.
     *  opts: {breatheAmp, blinkEvery} — override bible.rig.params bila perlu. */
    rig.tick = (t, opts = {}) => {
      const p = (bible.rig && bible.rig.params) || {};
      const amp = opts.breatheAmp ?? p.idle_breathe_amp ?? .02;
      const blinkEvery = opts.blinkEvery ?? 3.2;
      const e = rig.expr;

      const breathe = 1 + amp * Math.sin(t * 2.2);
      group.scale.set(1, breathe * (rig._hopSquash || 1), 1);
      group.rotation.z = e.lean + (e.shake ? Math.sin(t * 26) * e.shake : 0);
      group.rotation.x = e.lean * .6;

      parts.roof.rotation.z = .04 * Math.sin(t * 1.4) + e.roofTilt;
      parts.roof.position.y = parts.roofBaseY + e.roofLift;

      const blink = (t % blinkEvery) < .12 ? .15 : 1;
      for (const eye of parts.eyes) eye.scale.y = blink * e.eyeSquint;

      parts.lantern.rotation.z = .18 * Math.sin(t * 2.6 + 1);
    };

    /** hop/waddle — mobility bible: tanpa kaki, squash-and-stretch. DETERMINISTIK:
     *  k = progress 0..1 satu lompatan (MK.prog(t,start,dur)); efek squash digabung di tick.
     *  Urutan panggil per frame: rig.hop(...) lalu rig.tick(t). */
    rig.hop = (k, h = .35) => {
      if (k <= 0 || k >= 1) { group.position.y = 0; rig._hopSquash = 1; return; }
      const s = Math.sin(k * Math.PI);
      group.position.y = s * h;
      rig._hopSquash = 1 - Math.sin(k * Math.PI * 2) * .06;
    };

    return rig;
  };

  window.CHAR3D = C3;
})();


/* ==== kunang-bloom.js ==== */
/* kunang-bloom.js — lightweight selective bloom for the Kunang WebGL embed.
 * Three.js global r158. Optional: when enabled, wraps only the matching renderer
 * scene/camera pair; all other renderer.render calls pass through unchanged.
 */
(function () {
  'use strict';

  const VERTEX = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xy, 0.0, 1.0);
    }
  `;

  const BRIGHT = `
    uniform sampler2D uInput;
    uniform float uThreshold;
    uniform float uSoftness;
    varying vec2 vUv;
    void main() {
      vec4 src = texture2D(uInput, vUv);
      float peak = max(max(src.r, src.g), src.b);
      float mask = smoothstep(uThreshold, uThreshold + uSoftness, peak);
      vec3 rgb = src.rgb * mask;
      float alpha = max(src.a * mask, peak * mask);
      gl_FragColor = vec4(rgb, alpha);
    }
  `;

  const BLUR = `
    uniform sampler2D uInput;
    uniform vec2 uTexel;
    uniform vec2 uDirection;
    varying vec2 vUv;
    void main() {
      vec2 stepUv = uTexel * uDirection;
      vec4 sum = texture2D(uInput, vUv) * 0.227027;
      sum += texture2D(uInput, vUv + stepUv * 1.384615) * 0.316216;
      sum += texture2D(uInput, vUv - stepUv * 1.384615) * 0.316216;
      sum += texture2D(uInput, vUv + stepUv * 3.230769) * 0.070270;
      sum += texture2D(uInput, vUv - stepUv * 3.230769) * 0.070270;
      gl_FragColor = sum;
    }
  `;

  const COMPOSITE = `
    uniform sampler2D uBloom;
    uniform float uStrength;
    varying vec2 vUv;
    void main() {
      vec4 glow = texture2D(uBloom, vUv);
      float glowAlpha = clamp(glow.a * uStrength, 0.0, 0.32);
      gl_FragColor = vec4(glow.rgb, glowAlpha);
      #include <colorspace_fragment>
    }
  `;

  function KunangBloom(renderer, scene, camera, options) {
    if (!window.THREE) throw new Error('KunangBloom membutuhkan Three.js global');
    const T = window.THREE;
    const opts = options || {};
    const scale = Math.max(.2, Math.min(.75, opts.resolutionScale || .5));
    const width = renderer.domElement.width;
    const height = renderer.domElement.height;
    const bloomWidth = Math.max(1, Math.floor(width * scale));
    const bloomHeight = Math.max(1, Math.floor(height * scale));
    const targetOptions = {
      minFilter: T.LinearFilter,
      magFilter: T.LinearFilter,
      format: T.RGBAFormat,
      depthBuffer: false,
      stencilBuffer: false,
    };
    const sceneTarget = new T.WebGLRenderTarget(width, height, { ...targetOptions, depthBuffer: true });
    const brightTarget = new T.WebGLRenderTarget(bloomWidth, bloomHeight, targetOptions);
    const blurTarget = new T.WebGLRenderTarget(bloomWidth, bloomHeight, targetOptions);
    const screenTarget = new T.WebGLRenderTarget(bloomWidth, bloomHeight, targetOptions);
    const postScene = new T.Scene();
    const postCamera = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const quadGeometry = new T.PlaneGeometry(2, 2);
    const bootstrapMaterial = new T.MeshBasicMaterial({ color: 0xffffff });
    const quad = new T.Mesh(quadGeometry, bootstrapMaterial);
    postScene.add(quad);

    const brightMaterial = new T.ShaderMaterial({
      uniforms: {
        uInput: { value: sceneTarget.texture },
        uThreshold: { value: opts.threshold ?? .88 },
        uSoftness: { value: opts.softness ?? .2 },
      },
      vertexShader: VERTEX,
      fragmentShader: BRIGHT,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });
    const blurMaterial = new T.ShaderMaterial({
      uniforms: {
        uInput: { value: brightTarget.texture },
        uTexel: { value: new T.Vector2(1 / bloomWidth, 1 / bloomHeight) },
        uDirection: { value: new T.Vector2(1, 0) },
      },
      vertexShader: VERTEX,
      fragmentShader: BLUR,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });
    const compositeMaterial = new T.ShaderMaterial({
      uniforms: {
        uBloom: { value: screenTarget.texture },
        uStrength: { value: opts.strength ?? .2 },
      },
      vertexShader: VERTEX,
      fragmentShader: COMPOSITE,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
      transparent: true,
      blending: T.AdditiveBlending,
    });

    let disposed = false;
    let renderingPost = false;
    const originalRender = renderer.render.bind(renderer);

    function renderPass(material, target) {
      quad.material = material;
      renderer.setRenderTarget(target);
      renderer.clear(true, true, true);
      originalRender(postScene, postCamera);
    }

    function renderBloom() {
      if (disposed || renderingPost) return;
      renderingPost = true;
      const oldTarget = renderer.getRenderTarget();
      const oldAutoClear = renderer.autoClear;
      try {
        renderer.autoClear = false;
        renderer.setRenderTarget(sceneTarget);
        renderer.clear(true, true, true);
        originalRender(scene, camera);

        renderPass(brightMaterial, brightTarget);
        blurMaterial.uniforms.uInput.value = brightTarget.texture;
        blurMaterial.uniforms.uDirection.value.set(1, 0);
        renderPass(blurMaterial, blurTarget);
        blurMaterial.uniforms.uInput.value = blurTarget.texture;
        blurMaterial.uniforms.uDirection.value.set(0, 1);
        renderPass(blurMaterial, screenTarget);

        renderer.setRenderTarget(null);
        renderer.autoClear = oldAutoClear;
        originalRender(scene, camera);
        renderer.autoClear = false;
        quad.material = compositeMaterial;
        originalRender(postScene, postCamera);
      } finally {
        renderer.autoClear = oldAutoClear;
        renderer.setRenderTarget(oldTarget);
        renderingPost = false;
      }
    }

    renderer.render = function (renderScene, renderCamera) {
      if (!disposed && !renderingPost && renderScene === scene && renderCamera === camera) {
        return renderBloom();
      }
      return originalRender(renderScene, renderCamera);
    };

    this.render = renderBloom;
    this.dispose = function () {
      if (disposed) return;
      disposed = true;
      renderer.render = originalRender;
      sceneTarget.dispose();
      brightTarget.dispose();
      blurTarget.dispose();
      screenTarget.dispose();
      quadGeometry.dispose();
      brightMaterial.dispose();
      blurMaterial.dispose();
      compositeMaterial.dispose();
      bootstrapMaterial.dispose();
    };
    this.resize = function (newWidth, newHeight) {
      const w = Math.max(1, Math.floor(newWidth));
      const h = Math.max(1, Math.floor(newHeight));
      const bw = Math.max(1, Math.floor(w * scale));
      const bh = Math.max(1, Math.floor(h * scale));
      sceneTarget.setSize(w, h);
      brightTarget.setSize(bw, bh);
      blurTarget.setSize(bw, bh);
      screenTarget.setSize(bw, bh);
      blurMaterial.uniforms.uTexel.value.set(1 / bw, 1 / bh);
    };
  }

  window.KunangBloom = KunangBloom;
})();


/* ==== kunang-embed.js ==== */
/*!
 * kunang-embed.js — web embed kit untuk Kunang, karakter utama Lumina (frozen v3).
 *
 * Pemakaian:
 *   <script src="three.min.js"></script>
 *   <script src="mk3d.js"></script>
 *   <script src="lumina-char3d.js"></script>
 *   <script src="kunang-embed.js"></script>
 *   const k = KunangEmbed.mount({ el: '#hero-pet', size: 300, bible: KUNANG_BIBLE });
 *   k.setExpression('senang');
 *   k.speakVisemes(track);   // track [{t,shape,dur}] dari lumina_char.vo / align_visemes_to_audio
 *
 * Dependensi: three.min.js + mk3d.js (vendor) + lumina-char3d.js. motion-kit.js TIDAK wajib.
 * Scene: alpha transparan — bisa menumpang di atas halaman apapun.
 * Lighting warm canonical (runbook kunang §3): vendor default cool membunuh palette warm,
 * jadi lampu default mk3d diganti racikan warm + env reflection untuk kilau metal casing.
 * Deterministik: animasi fungsi waktu sejak mount.
 */
(function () {
  const K = {};

  function stripLights(scene) {
    scene.children.filter(c => c.isLight).forEach(l => scene.remove(l));
  }

  /** Lighting warm canonical + env reflection — syarat material casing gold. */
  function warmLights(T, scene) {
    const key = new T.DirectionalLight('#fff1d8', 2.2);
    key.position.set(2.5, 4, 3.5);
    scene.add(key);
    scene.add(new T.HemisphereLight('#ffe9c9', '#4a3423', 0.85));
    const fill = new T.DirectionalLight('#ffe3c0', 0.5);
    fill.position.set(-3, 1.5, 2);
    scene.add(fill);
    const ec = document.createElement('canvas'); ec.width = 512; ec.height = 256;
    const ex = ec.getContext('2d');
    const gr = ex.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, '#fff3dc'); gr.addColorStop(0.42, '#c8a25f');
    gr.addColorStop(0.62, '#3a2c1a'); gr.addColorStop(1, '#0b1220');
    ex.fillStyle = gr; ex.fillRect(0, 0, 512, 256);
    ex.fillStyle = 'rgba(255,240,215,.85)';
    ex.fillRect(40, 60, 150, 26); ex.fillRect(300, 70, 120, 20);
    ex.fillStyle = 'rgba(255,210,140,.5)'; ex.fillRect(180, 100, 90, 14);
    const envTex = new T.CanvasTexture(ec);
    envTex.mapping = T.EquirectangularReflectionMapping;
    envTex.colorSpace = T.SRGBColorSpace;
    scene.environment = envTex;
  }

  /**
   * Mount Kunang ke elemen halaman.
   * opts:
   *   el          selector/element target (default body)
   *   size        px canvas persegi (default 280)
   *   bible       object bible kunang (WAJIB — dari characters/kunang-lab.character.json)
   *   interactive glance mengikuti kursor + klik = reaksi senang (default true)
   *   expression  ekspresi awal (default 'netral')
   */
  K.mount = function (opts) {
    opts = opts || {};
    const el = typeof opts.el === 'string' ? document.querySelector(opts.el) : (opts.el || document.body);
    const size = opts.size || 280;
    const interactive = opts.interactive !== false;

    if (!window.THREE) throw new Error('kunang-embed: three.min.js belum dimuat');
    if (!window.MK3D) throw new Error('kunang-embed: mk3d.js belum dimuat');
    if (!window.CHAR3D) throw new Error('kunang-embed: lumina-char3d.js belum dimuat');
    const bible = opts.bible || window.KUNANG_BIBLE;
    if (!bible) throw new Error('kunang-embed: bible tidak ada — pass opts.bible atau set window.KUNANG_BIBLE');

    const canvas = document.createElement('canvas');
    canvas.style.cssText = `display:block;width:${size}px;height:${size}px;cursor:pointer`;
    el.appendChild(canvas);

    // mk3d.init membangun renderer/scene/camera dengan tone mapping benar;
    // ground shadow plane dimatikan (embed melayang), lampu default cool diganti warm.
    const W3 = window.MK3D.init({ canvas, w: size, h: size, ground: false, exposure: 1.15 });
    // mk3d memaksa position:absolute;left:0;top:0 (layout cinematic full-frame) —
    // embed WAJIB tetap in-flow mengikuti layout halaman pemanggil.
    canvas.style.position = '';
    canvas.style.left = '';
    canvas.style.top = '';
    stripLights(W3.scene);
    warmLights(W3.THREE, W3.scene);

    const rig = window.CHAR3D.build(bible, W3);
    W3.scene.add(rig.group);
    rig.setExpression(opts.expression || 'netral');
    rig.setMotionPolish(opts.motionPolish !== false);
    if (opts.materialPolish === true) rig.setVisualPolish(true);

    const cam = W3.camera;
    cam.fov = 30;
    const D = rig.camDistance() * 1.05;
    cam.position.set(0, 0.35, D);
    cam.lookAt(0, 0.1, 0);
    cam.updateProjectionMatrix();
    const bloomOptions = opts.bloom === true ? {}
      : (typeof opts.bloom === 'object' && opts.bloom !== null ? opts.bloom : null);
    if (bloomOptions && !window.KunangBloom) {
      throw new Error('kunang-embed: kunang-bloom.js belum dimuat');
    }
    let bloom = null;
    if (bloomOptions) {
      try {
        bloom = new window.KunangBloom(W3.renderer, W3.scene, cam, bloomOptions);
      } catch (error) {
        if (opts.requireBloom === true) throw error;
        console.warn('kunang-embed: bloom tidak tersedia; lanjutkan render legacy.', error);
      }
    }

    // ---- state interaksi ----
    const st = {
      glanceX: 0, glanceY: 0,
      glanceCurX: 0, glanceCurY: 0,
      reactionUntil: -1,
      reactionActive: false,
      speechEndAt: null,
      speechHooks: null,
      t0: null,
    };
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onPointerMove = ev => {
      const r = canvas.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      st.glanceX = Math.max(-1, Math.min(1, (ev.clientX - cx) / (r.width * 2.2)));
      st.glanceY = Math.max(-1, Math.min(1, (ev.clientY - cy) / (r.height * 2.2)));
    };
    const onPointerLeave = () => { st.glanceX = 0; st.glanceY = 0; };
    const onPointerDown = () => {
      rig.setExpression('senang');
      rig.playAction('excited');
      st.reactionUntil = perfNow() - (st.t0 || 0) + 1.4;
      st.reactionActive = true;
    };

    function perfNow() { return performance.now() / 1000; }

    if (interactive && !reduced) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      canvas.addEventListener('pointerleave', onPointerLeave);
      canvas.addEventListener('pointerdown', onPointerDown);
    }

    let rafId = null;
    function frame() {
      const now = perfNow();
      if (st.t0 == null) st.t0 = now;
      const t = now - st.t0;

      if (rig._visemes) rig.driveVisemes(t);
      rig.tick(t, { reducedMotion: reduced });
      if (st.reactionActive && t >= st.reactionUntil) {
        rig.setExpression('netral');
        st.reactionActive = false;
      }
      if (st.speechEndAt != null && t >= st.speechEndAt) {
        const onEnd = st.speechHooks && st.speechHooks.onEnd;
        st.speechEndAt = null;
        st.speechHooks = null;
        if (typeof onEnd === 'function') onEnd();
      }

      // Gaze hanya mengubah mata; outer group tetap milik layout pemanggil.
      st.glanceCurX += (st.glanceX - st.glanceCurX) * 0.06;
      st.glanceCurY += (st.glanceY - st.glanceCurY) * 0.06;
      if (!reduced) {
        rig.setGaze(st.glanceCurX, st.glanceCurY);
      }

      W3.renderer.render(W3.scene, cam);
      rafId = requestAnimationFrame(frame);
    }

    const api = {
      rig, canvas,
      setExpression: name => rig.setExpression(name),
      setGaze: (x, y) => {
        if (typeof x === 'object' && x) ({ x, y } = x);
        st.glanceX = Math.max(-1, Math.min(1, Number(x) || 0));
        st.glanceY = Math.max(-1, Math.min(1, Number(y) || 0));
        return rig.setGaze(st.glanceX, st.glanceY);
      },
      playAction: (name, options) => rig.playAction(name, options),
      setPose: name => rig.setPose(name),
      setMotionPolish: enabled => rig.setMotionPolish(enabled),
      setVisualPolish: enabled => rig.setVisualPolish(enabled),
      /** Bicara dengan viseme track [{t,shape,dur}] — t dimulai saat pemanggilan. */
      speakVisemes: (track, hooks) => {
        if (!track || !track.length) return;
        const offset = perfNow() - (st.t0 || 0);
        rig.setVisemeTrack(track.map(v => ({ t: v.t + offset, shape: v.shape, dur: v.dur })));
        const end = track[track.length - 1];
        st.speechHooks = hooks || null;
        st.speechEndAt = hooks && typeof hooks.onEnd === 'function'
          ? offset + end.t + end.dur + .12 : null;
      },
      stopSpeaking: () => {
        st.speechEndAt = null;
        st.speechHooks = null;
        rig.setVisemeTrack(null);
      },
      destroy: () => {
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener('pointermove', onPointerMove);
        canvas.removeEventListener('pointerleave', onPointerLeave);
        canvas.removeEventListener('pointerdown', onPointerDown);
        if (bloom) bloom.dispose();
        W3.renderer.dispose();
        canvas.remove();
      },
    };

    frame();
    return api;
  };

  window.KunangEmbed = K;
})();
