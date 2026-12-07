"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/* One light Three.js scene: two meshing polished-steel gears and an orange ring.
   - PBR steel (metalness 1) lit by a procedural RoomEnvironment (no HDRI download)
   - reflections slide as the gears turn and as the pointer moves (env rotation)
   - low-poly extrusions, fake soft contact shadow, DPR capped at 1.5, no shadow maps
   - render loop only runs while on screen and the tab is visible
   - single static frame under prefers-reduced-motion */

function gearShape(teeth: number, rOut: number, rRoot: number, holes: number, holeR: number, boreR: number) {
  const s = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;
  const pts: [number, number][] = [];
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const prof: [number, number][] = [[0, rRoot], [0.18, rRoot], [0.32, rOut], [0.58, rOut], [0.72, rRoot]];
    for (const [t, r] of prof) pts.push([Math.cos(a + t * step) * r, Math.sin(a + t * step) * r]);
  }
  s.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) s.lineTo(pts[i][0], pts[i][1]);
  s.closePath();
  const bore = new THREE.Path();
  bore.absarc(0, 0, boreR, 0, Math.PI * 2, true);
  s.holes.push(bore);
  for (let i = 0; i < holes; i++) {
    const a = (i / holes) * Math.PI * 2;
    const h = new THREE.Path();
    h.absarc(Math.cos(a) * rRoot * 0.62, Math.sin(a) * rRoot * 0.62, holeR, 0, Math.PI * 2, true);
    s.holes.push(h);
  }
  return s;
}

function makeGear(teeth: number, rOut: number, depth: number, mat: THREE.Material, holes: number, holeR: number, boreR: number) {
  const rRoot = rOut * 0.86;
  const geo = new THREE.ExtrudeGeometry(gearShape(teeth, rOut, rRoot, holes, holeR, boreR), {
    depth, curveSegments: 6, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.035, bevelSegments: 2,
  });
  geo.translate(0, 0, -depth / 2);
  return new THREE.Mesh(geo, mat);
}

function shadowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const r = g.createRadialGradient(64, 64, 4, 64, 64, 64);
  r.addColorStop(0, "rgba(20,24,30,.38)");
  r.addColorStop(0.55, "rgba(20,24,30,.12)");
  r.addColorStop(1, "rgba(20,24,30,0)");
  g.fillStyle = r;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export default function HeroScene() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    } catch {
      return; // no WebGL: the hero stays clean
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.9;
    el.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-hidden", "true");

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 1.35;

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 11);
    

    const rig = new THREE.Group();   // pointer + scroll
    const tilt = new THREE.Group();  // static pose
    tilt.rotation.set(-0.3, 0.45, 0);
    rig.add(tilt);
    scene.add(rig);

    const steel = new THREE.MeshStandardMaterial({ color: 0x9ba1a9, metalness: 1, roughness: 0.26 });
    const steelDark = new THREE.MeshStandardMaterial({ color: 0x7f858d, metalness: 1, roughness: 0.32 });
    const ORANGE = 0xe46212;
    const big = makeGear(20, 2.5, 0.7, steel, 6, 0.32, 0.55);
    const small = makeGear(11, 1.4, 0.7, steelDark, 5, 0.18, 0.3);
    const dist = 2.5 * 0.86 + 1.4 * 0.86 + 0.18;
    small.position.set(dist * Math.cos(0.5), dist * Math.sin(0.5), 0);
    small.rotation.z = Math.PI / 11;
    tilt.add(big, small);

    // the single colour accent: an orange ring + orange hub on the big gear
    const ringMat = new THREE.MeshStandardMaterial({ color: ORANGE, metalness: 0.35, roughness: 0.4, emissive: ORANGE, emissiveIntensity: 0.15 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(3.9, 0.04, 8, 72), ringMat);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.9, 20), ringMat);
    hub.rotation.x = Math.PI / 2;
    big.add(hub);
    tilt.add(ring);

    // fake soft contact shadow behind the gears (no shadow maps = cheap on phones)
    const shMat = new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false });
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), shMat);
    shadow.scale.set(11, 8, 1);
    shadow.position.set(1.2, -0.7, -1.1);
    tilt.add(shadow);

    // sparks (orange, small)
    const N = 90;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const a = Math.random() * Math.PI * 2, r = 3.1 + Math.random() * 3;
      pos.set([Math.cos(a) * r, Math.sin(a) * r, (Math.random() - 0.5) * 3.5], i * 3);
    }
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const sparks = new THREE.Points(sparkGeo, new THREE.PointsMaterial({ color: ORANGE, size: 0.07, transparent: true, opacity: 0.85, depthWrite: false }));
    tilt.add(sparks);

    const state = { mx: 0, my: 0, tx: 0, ty: 0, visible: true, raf: 0 };

    const layout = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.updateProjectionMatrix();
      const aspect = w / h;
      if (aspect > 1.15) { rig.position.set(3.0, -0.1, 0); rig.scale.setScalar(0.92); }
      else { rig.position.set(0, 1.9, 0); rig.scale.setScalar(Math.min(0.78, 0.5 + aspect * 0.3)); }
    };

    const t0 = performance.now();
    const frame = () => {
      const t = (performance.now() - t0) / 1000;
      state.mx += (state.tx - state.mx) * 0.05;
      state.my += (state.ty - state.my) * 0.05;
      const sp = Math.min(window.scrollY / Math.max(1, window.innerHeight), 1.5);
      big.rotation.z = t * 0.18 + sp * 1.2;
      small.rotation.z = Math.PI / 11 - (t * 0.18 + sp * 1.2) * (20 / 11);
      ring.rotation.z = -t * 0.06;
      sparks.rotation.z = t * 0.03;
      rig.rotation.y = state.mx * 0.5 + sp * 0.35;
      rig.rotation.x = state.my * 0.3;
      tilt.position.y = Math.sin(t * 0.6) * 0.08 - sp * 0.6;
      // sliding reflections: the environment turns with the pointer and the clock
      scene.environmentRotation.y = state.mx * 0.9 + t * 0.12;
      scene.environmentRotation.x = state.my * 0.3;
      renderer.render(scene, camera);
    };
    const loop = () => { state.raf = requestAnimationFrame(loop); frame(); };
    const start = () => { if (!state.raf && state.visible && !document.hidden && !reduce) loop(); };
    const stop = () => { cancelAnimationFrame(state.raf); state.raf = 0; };

    const onMove = (e: PointerEvent) => {
      state.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      state.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onVis = () => (document.hidden ? stop() : start());
    const io = new IntersectionObserver(([e]) => { state.visible = e.isIntersecting; state.visible ? start() : stop(); }, { threshold: 0 });
    const ro = new ResizeObserver(() => { layout(); if (reduce) frame(); });

    layout(); ro.observe(el); io.observe(el);
    if (reduce) { frame(); } else {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("visibilitychange", onVis);
      start();
    }

    return () => {
      stop(); io.disconnect(); ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => { (x as THREE.MeshBasicMaterial).map?.dispose(); x.dispose(); });
      });
      envRT.dispose(); pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} className="hero-canvas-in" />;
}
