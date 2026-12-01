"use client";
import { useEffect, useRef, useState } from "react";

/* Interactive 3D model of the ALMA RAW TEE (three.js, procedural).
   Drag to rotate, pinch/scroll to zoom, switch colour. */

type Way = { id: string; name: string; body: string; inner: string; ink: string; thread: string };
export const WAYS: Way[] = [
  { id: "black", name: "שחור דהוי", body: "#3a3b3e", inner: "#1d1e20", ink: "#EFE6D6", thread: "#8d8b86" },
  { id: "cream", name: "קרם", body: "#E6DCCA", inner: "#b9ad97", ink: "#111111", thread: "#a89c86" },
];

// silhouette in "drawing units" (400 x 470), same as the tech sketch
const OUT: [number, number][] = [
  [150, 40], [70, 62], [12, 152], [58, 182], [96, 148], [102, 432], [298, 432],
  [304, 148], [342, 182], [388, 152], [330, 62], [250, 40],
];
const S = 0.01;
const X = (x: number) => (x - 200) * S;
const Y = (y: number) => (240 - y) * S;
const bendZ = (x: number, y: number) => -0.42 * Math.pow(x / 1.9, 2) - 0.05 * Math.pow((y - 0.2) / 2, 2);

export default function Tee3D({ height = 520, initial = "black", compact = false }: { height?: number; initial?: string; compact?: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<{ setWay: (w: Way) => void; spin: (on: boolean) => void; reset: () => void } | null>(null);
  const [way, setWay] = useState(initial);
  const [ready, setReady] = useState(false);
  const [spin, setSpin] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    (async () => {
      const THREE = await import("three");
      const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js");
      const el = host.current;
      if (!el || disposed) return;
      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
      } catch {
        setFailed(true);
        return;
      }
      const w = () => el.clientWidth, h = () => el.clientHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w(), h());
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const cam = new THREE.PerspectiveCamera(32, w() / h(), 0.1, 100);
      cam.position.set(0, 0.15, compact ? 10.2 : 9.6);

      scene.add(new THREE.HemisphereLight(0xfff6ea, 0x3a3530, 1.2));
      const key = new THREE.DirectionalLight(0xffffff, 2.2);
      key.position.set(3, 5, 6);
      key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.radius = 6;
      scene.add(key);
      const rim = new THREE.DirectionalLight(0xffe2c0, 1.3);
      rim.position.set(-5, 2, -5);
      scene.add(rim);
      const fill = new THREE.DirectionalLight(0xffffff, 0.5);
      fill.position.set(-4, -1, 4);
      scene.add(fill);

      // ---------- fabric texture (knit noise) ----------
      const nc = document.createElement("canvas");
      nc.width = nc.height = 256;
      const nx = nc.getContext("2d")!;
      const id = nx.createImageData(256, 256);
      for (let i = 0; i < id.data.length; i += 4) {
        const yy = (i / 4 / 256) | 0;
        const v = 225 + Math.random() * 30 - (yy % 3 === 0 ? 10 : 0);
        id.data[i] = id.data[i + 1] = id.data[i + 2] = v;
        id.data[i + 3] = 255;
      }
      nx.putImageData(id, 0, 0);
      const knit = new THREE.CanvasTexture(nc);
      knit.wrapS = knit.wrapT = THREE.RepeatWrapping;
      knit.repeat.set(5, 5);
      knit.colorSpace = THREE.SRGBColorSpace;

      // ---------- body ----------
      const shape = new THREE.Shape();
      shape.moveTo(X(OUT[0][0]), Y(OUT[0][1]));
      for (const [x, y] of OUT.slice(1)) shape.lineTo(X(x), Y(y));
      shape.quadraticCurveTo(X(200), Y(62), X(150), Y(40));
      const DEPTH = 0.5, BT = 0.2, BS = 0.06;
      const geo = new THREE.ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: true, bevelThickness: BT, bevelSize: BS, bevelSegments: 8, curveSegments: 24 });
      geo.translate(0, 0, -DEPTH / 2);
      const FRONT = DEPTH / 2 + BT;
      const bend = (g: import("three").BufferGeometry) => {
        const p = g.attributes.position;
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
          // soften torso into a rounder volume + bend sleeves back
          const torso = Math.max(0, 1 - Math.pow(x / 1.05, 2));
          const zz = z * (0.55 + 0.45 * torso);
          p.setZ(i, zz + bendZ(x, y));
        }
        g.computeVertexNormals();
      };
      bend(geo);
      const mat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, map: knit, roughness: 0.92, sheen: 1, sheenRoughness: 0.8, sheenColor: new THREE.Color(0xffffff) });
      const sides = new THREE.Mesh(geo, [new THREE.MeshBasicMaterial({ visible: false }), mat]);
      sides.castShadow = true;
      const tee = new THREE.Group();
      tee.add(sides);
      // ---------- decals (front / back print) ----------
      const decalPlane = (zSign: 1 | -1, off = 0.004) => {
        const g = new THREE.PlaneGeometry(4, 4.7, 60, 60);
        g.translate(0, 0, 0);
        const p = g.attributes.position;
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i), y = p.getY(i);
          const torso = Math.max(0, 1 - Math.pow(x / 1.05, 2));
          const zz = (FRONT + off) * (0.55 + 0.45 * torso);
          p.setZ(i, zSign * zz + bendZ(x, y));
        }
        g.computeVertexNormals();
        if (zSign < 0) {
          // flip winding so it faces backwards, and mirror UV so text reads correctly
          const idx = g.index!;
          for (let i = 0; i < idx.count; i += 3) { const a = idx.getX(i + 1); idx.setX(i + 1, idx.getX(i + 2)); idx.setX(i + 2, a); }
          const uv = g.attributes.uv;
          for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i));
          g.computeVertexNormals();
        }
        return g;
      };
      // silhouette alpha for the curved front/back panels
      const ac = document.createElement("canvas"); ac.width = 1000; ac.height = 1175;
      {
        const c = ac.getContext("2d")!; c.fillStyle = "#000"; c.fillRect(0, 0, 1000, 1175); c.fillStyle = "#fff";
        c.beginPath(); c.moveTo(150 * 2.5, 35 * 2.5);
        for (const [x, y] of OUT.slice(1)) c.lineTo(x * 2.5, (y - 5) * 2.5);
        c.quadraticCurveTo(200 * 2.5, 57 * 2.5, 150 * 2.5, 35 * 2.5); c.fill();
      }
      const alpha = new THREE.CanvasTexture(ac);
      const panelMat = mat.clone();
      panelMat.alphaMap = alpha; panelMat.alphaTest = 0.5; panelMat.side = THREE.FrontSide;
      const pf = new THREE.Mesh(decalPlane(1, 0), panelMat);
      const pb = new THREE.Mesh(decalPlane(-1, 0), panelMat);
      pf.castShadow = pb.castShadow = true;
      tee.add(pf, pb);
      const mkCanvas = () => { const c = document.createElement("canvas"); c.width = 1000; c.height = 1175; return c; };
      const fc = mkCanvas(), bc = mkCanvas();
      const ftex = new THREE.CanvasTexture(fc), btex = new THREE.CanvasTexture(bc);
      ftex.colorSpace = btex.colorSpace = THREE.SRGBColorSpace;
      ftex.anisotropy = btex.anisotropy = 8;
      const dm = (t: import("three").Texture) => new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.85, polygonOffset: true, polygonOffsetFactor: -2, depthWrite: false });
      const front = new THREE.Mesh(decalPlane(1), dm(ftex));
      const back = new THREE.Mesh(decalPlane(-1), dm(btex));
      // plane spans x -2..2 => drawing 0..400 ; y -2.35..2.35 => drawing 475..5 (Y(240-..))
      front.position.y = back.position.y = Y(240) - 0 + 0.0;
      tee.add(front, back);

      const toC = (x: number, y: number): [number, number] => {
        // drawing units -> canvas px (plane covers x 0..400, y = 5..475)
        return [x * 2.5, (y - 5) * 2.5];
      };
      const silhouette = (c: CanvasRenderingContext2D) => {
        c.beginPath();
        c.moveTo(...toC(150, 40));
        for (const [x, y] of OUT.slice(1)) c.lineTo(...toC(x, y));
        c.quadraticCurveTo(...toC(200, 62), ...toC(150, 40));
        c.closePath();
      };
      const markPath = (c: CanvasRenderingContext2D, x: number, y: number, s: number, fill: string) => {
        c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = fill;
        c.beginPath(); c.moveTo(0, 40); c.lineTo(11, 40); c.lineTo(23, 0); c.lineTo(12, 0); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(16, 40); c.lineTo(27, 40); c.lineTo(39, 0); c.lineTo(28, 0); c.closePath(); c.fill();
        c.translate(44, 8); c.scale(1.45, 1.45);
        c.fill(new Path2D("M12 21s-7.5-4.6-10-9.3C0.3 8.5 2 4 6 4c2.4 0 4.2 1.4 6 3.5C13.8 5.4 15.6 4 18 4c4 0 5.7 4.5 4 7.7C19.5 16.4 12 21 12 21z"));
        c.restore();
      };
      const stitch = (c: CanvasRenderingContext2D, col: string, pts: () => void) => {
        c.save(); c.setLineDash([9, 7]); c.lineWidth = 2.4; c.strokeStyle = col; c.globalAlpha = 0.8; c.beginPath(); pts(); c.stroke(); c.restore();
      };
      const drawFront = (wy: Way) => {
        const c = fc.getContext("2d")!; c.clearRect(0, 0, fc.width, fc.height);
        c.save(); silhouette(c); c.clip();
        // V-neck opening (inside of the back panel)
        c.fillStyle = wy.inner; c.beginPath(); c.moveTo(...toC(150, 40)); c.quadraticCurveTo(...toC(172, 90), ...toC(200, 128)); c.quadraticCurveTo(...toC(228, 90), ...toC(250, 40)); c.quadraticCurveTo(...toC(200, 62), ...toC(150, 40)); c.fill();
        // raw neck edge
        stitch(c, wy.thread, () => { c.moveTo(...toC(158, 44)); c.quadraticCurveTo(...toC(178, 88), ...toC(200, 118)); c.quadraticCurveTo(...toC(222, 88), ...toC(242, 44)); });
        // hem + sleeve stitch lines
        stitch(c, wy.thread, () => { c.moveTo(...toC(104, 424)); c.lineTo(...toC(296, 424)); c.moveTo(...toC(18, 158)); c.lineTo(...toC(60, 176)); c.moveTo(...toC(382, 158)); c.lineTo(...toC(340, 176)); });
        // soft folds
        const g = c.createLinearGradient(...toC(150, 300), ...toC(250, 330)); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(.5, "rgba(0,0,0,.10)"); g.addColorStop(1, "rgba(0,0,0,0)");
        c.strokeStyle = g; c.lineWidth = 18; c.beginPath(); c.moveTo(...toC(130, 330)); c.quadraticCurveTo(...toC(200, 350), ...toC(270, 322)); c.stroke();
        c.strokeStyle = "rgba(0,0,0,.08)"; c.lineWidth = 10; c.beginPath(); c.moveTo(...toC(110, 190)); c.quadraticCurveTo(...toC(120, 300), ...toC(116, 420)); c.stroke();
        c.beginPath(); c.moveTo(...toC(290, 190)); c.quadraticCurveTo(...toC(280, 300), ...toC(284, 420)); c.stroke();
        // chest logo (wearer's left = viewer's right)
        markPath(c, ...toC(232, 152), 0.55 * 2.5, wy.ink);
        c.restore();
      };
      const drawBack = (wy: Way) => {
        const c = bc.getContext("2d")!; c.clearRect(0, 0, bc.width, bc.height);
        c.save();
        // canvas is mirrored on the mesh, so mirror drawing horizontally for silhouette clip
        c.translate(bc.width, 0); c.scale(-1, 1); silhouette(c); c.restore();
        c.save(); c.clip();
        // collar
        c.fillStyle = wy.inner; c.beginPath(); c.moveTo(...toC(150, 40)); c.quadraticCurveTo(...toC(200, 62), ...toC(250, 40)); c.lineTo(...toC(250, 36)); c.lineTo(...toC(150, 36)); c.fill();
        stitch(c, wy.thread, () => { c.moveTo(...toC(156, 46)); c.quadraticCurveTo(...toC(200, 68), ...toC(244, 46)); c.moveTo(...toC(104, 424)); c.lineTo(...toC(296, 424)); });
        markPath(c, ...toC(186, 74), 0.34 * 2.5, wy.ink);
        c.fillStyle = wy.ink; c.textAlign = "center"; c.font = `${30 * 2.5}px "Archivo Black", Impact, sans-serif`;
        c.fillText("TWO LINES.", ...toC(200, 212)); c.fillText("ONE HEART.", ...toC(200, 250));
        c.restore();
      };
      front.position.y = 0; back.position.y = 0;
      // align plane: plane y range [-2.35, 2.35] maps to drawing y 475..5 => center drawing y 240 -> Y(240)=0 ✓

      // ---------- frayed edges ----------
      const frayMat = new THREE.LineBasicMaterial({ color: 0x888888 });
      const frayGeo = new THREE.BufferGeometry();
      const fp: number[] = [];
      const fray = (a: [number, number], b: [number, number], n: number, len: number, dir: 1 | -1) => {
        const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
        const nxx = (-dy / L) * dir, nyy = (dx / L) * dir;
        for (let i = 0; i < n; i++) {
          const t = Math.random(), px = a[0] + dx * t, py = a[1] + dy * t;
          const l = len * (0.4 + Math.random()), ang = (Math.random() - 0.5) * 0.9;
          const ex = px + (nxx * Math.cos(ang) - nyy * Math.sin(ang)) * l, ey = py + (nyy * Math.cos(ang) + nxx * Math.sin(ang)) * l;
          for (const zf of [-0.9, -0.3, 0.3, 0.9]) {
            const x1 = X(px), y1 = Y(py), x2 = X(ex), y2 = Y(ey);
            const torso1 = Math.max(0, 1 - Math.pow(x1 / 1.05, 2)), torso2 = Math.max(0, 1 - Math.pow(x2 / 1.05, 2));
            const z1 = zf * FRONT * (0.55 + 0.45 * torso1) + bendZ(x1, y1), z2 = zf * FRONT * (0.55 + 0.45 * torso2) + bendZ(x2, y2) + (Math.random() - 0.5) * 0.04;
            fp.push(x1, y1, z1, x2, y2, z2);
          }
        }
      };
      fray([12, 152], [58, 182], 40, 9, 1);
      fray([342, 182], [388, 152], 40, 9, 1);
      fray([102, 432], [298, 432], 90, 10, 1);
      frayGeo.setAttribute("position", new THREE.Float32BufferAttribute(fp, 3));
      const frays = new THREE.LineSegments(frayGeo, frayMat);
      tee.add(frays);

      // ---------- hanger-free float + shadow ----------
      const sh = document.createElement("canvas"); sh.width = sh.height = 256;
      const sx = sh.getContext("2d")!; const rg = sx.createRadialGradient(128, 128, 10, 128, 128, 128);
      rg.addColorStop(0, "rgba(0,0,0,.35)"); rg.addColorStop(1, "rgba(0,0,0,0)"); sx.fillStyle = rg; sx.fillRect(0, 0, 256, 256);
      const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.3), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sh), transparent: true, depthWrite: false }));
      shadow.rotation.x = -Math.PI / 2; shadow.position.y = -2.75;
      scene.add(shadow);
      tee.position.y = 0.05;
      scene.add(tee);

      const controls = new OrbitControls(cam, renderer.domElement);
      controls.enableDamping = true; controls.dampingFactor = 0.08;
      controls.enablePan = false; controls.minDistance = 5; controls.maxDistance = 12;
      controls.minPolarAngle = Math.PI * 0.25; controls.maxPolarAngle = Math.PI * 0.7;
      controls.autoRotate = true; controls.autoRotateSpeed = 2.2;
      controls.target.set(0, 0, 0);
      let idleTimer: ReturnType<typeof setTimeout> | undefined;
      controls.addEventListener("start", () => { controls.autoRotate = false; if (idleTimer) clearTimeout(idleTimer); });
      controls.addEventListener("end", () => { idleTimer = setTimeout(() => { if (spinOn) controls.autoRotate = true; }, 3500); });
      let spinOn = true;

      const apply = (wy: Way) => {
        mat.color.set(wy.body); panelMat.color.set(wy.body); panelMat.sheenColor.set(wy.body).lerp(new THREE.Color(0xffffff), 0.35); mat.sheenColor.set(wy.body).lerp(new THREE.Color(0xffffff), 0.35);
        frayMat.color.set(wy.thread);
        drawFront(wy); drawBack(wy); ftex.needsUpdate = btex.needsUpdate = true;
      };
      const start = WAYS.find((x) => x.id === initial) || WAYS[0];
      if (document.fonts) { try { await document.fonts.load('75px "Archivo Black"'); } catch {} }
      apply(start);

      api.current = {
        setWay: apply,
        spin: (on) => { spinOn = on; controls.autoRotate = on; },
        reset: () => { cam.position.set(0, 0.15, compact ? 10.2 : 9.6); controls.target.set(0, 0, 0); },
      };

      const t0 = performance.now();
      let raf = 0;
      const loop = () => {
        raf = requestAnimationFrame(loop);
        const t = (performance.now() - t0) / 1000;
        tee.position.y = 0.05 + Math.sin(t * 1.2) * 0.05;
        tee.rotation.z = Math.sin(t * 0.8) * 0.012;
        controls.update();
        renderer.render(scene, cam);
      };
      loop();
      setReady(true);
      const ro = new ResizeObserver(() => { renderer.setSize(w(), h()); cam.aspect = w() / h(); cam.updateProjectionMatrix(); });
      ro.observe(el);
      cleanup = () => {
        cancelAnimationFrame(raf); ro.disconnect(); controls.dispose(); renderer.dispose();
        geo.dispose(); frayGeo.dispose();
        if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
      };
    })();
    return () => { disposed = true; cleanup(); };
  }, [initial, compact]);

  const pick = (w: Way) => { setWay(w.id); api.current?.setWay(w); };

  return (
    <div className="t3d" style={{ height }}>
      <div ref={host} className="t3d-stage" />
      {!ready && !failed && <div className="t3d-load">טוען מודל תלת־ממד…</div>}
      {failed && <div className="t3d-load">הדפדפן לא תומך בתלת־ממד</div>}
      <div className="t3d-ui">
        <span className="t3d-chip">3D · גררו כדי לסובב</span>
        <div className="t3d-ways">
          {WAYS.map((w) => (
            <button key={w.id} aria-pressed={way === w.id} onClick={() => pick(w)} title={w.name} aria-label={w.name}>
              <i style={{ background: w.body }} />{!compact && w.name}
            </button>
          ))}
          <button onClick={() => { const n = !spin; setSpin(n); api.current?.spin(n); }} aria-label={spin ? "עצור סיבוב" : "סיבוב אוטומטי"}>{spin ? "❚❚" : "⟳"}</button>
        </div>
      </div>
    </div>
  );
}
