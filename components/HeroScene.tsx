"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

/* One light Three.js scene: two meshing wireframe gears + orbit ring + sparks.
   - DPR capped at 1.5, no shadows, low-poly extrusions
   - render loop only runs while on screen and the tab is visible
   - reacts to pointer + scroll; static single frame under prefers-reduced-motion */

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

function makeGear(teeth: number, rOut: number, depth: number, edgeColor: number, holes: number, holeR: number, boreR: number) {
  const rRoot = rOut * 0.86;
  const geo = new THREE.ExtrudeGeometry(gearShape(teeth, rOut, rRoot, holes, holeR, boreR), {
    depth, bevelEnabled: false, curveSegments: 6,
  });
  geo.translate(0, 0, -depth / 2);
  const fill = new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({
      color: 0x0b1017, metalness: 0.7, roughness: 0.45, flatShading: true,
      polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1,
    })
  );
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(geo, 25),
    new THREE.LineBasicMaterial({ color: edgeColor, transparent: true, opacity: 0.95 })
  );
  const g = new THREE.Group();
  g.add(fill, edges);
  return g;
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
      return; // no WebGL: the hero stays a clean dark gradient
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-hidden", "true");

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 11);

    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const key = new THREE.DirectionalLight(0xff8a3d, 2.4); key.position.set(4, 3, 6); scene.add(key);
    const rim = new THREE.DirectionalLight(0x2a8cff, 1.6); rim.position.set(-5, -2, 3); scene.add(rim);

    const rig = new THREE.Group();   // pointer + scroll
    const tilt = new THREE.Group();  // static pose
    tilt.rotation.set(-0.38, 0.5, 0);
    rig.add(tilt);
    scene.add(rig);

    const ORANGE = 0xe46212, GOLD = 0xf99c00;
    const big = makeGear(20, 2.5, 0.7, ORANGE, 6, 0.32, 0.55);
    const small = makeGear(11, 1.4, 0.7, GOLD, 5, 0.18, 0.3);
    const dist = 2.5 * 0.86 + 1.4 * 0.86 + 0.18;
    small.position.set(dist * Math.cos(0.5), dist * Math.sin(0.5), 0);
    // mesh: tooth offset so teeth interleave
    small.rotation.z = Math.PI / 11;
    tilt.add(big, small);

    // thin orbit ring (low segment count)
    const ring = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.TorusGeometry(3.9, 0.025, 4, 48)),
      new THREE.LineBasicMaterial({ color: 0x2a8cff, transparent: true, opacity: 0.55 })
    );
    tilt.add(ring);

    // sparks
    const N = 140;
    const pos = new Float32Array(N * 3);
    const seed: number[] = [];
    for (let i = 0; i < N; i++) {
      const a = Math.random() * Math.PI * 2, r = 3 + Math.random() * 3.2;
      pos.set([Math.cos(a) * r, Math.sin(a) * r, (Math.random() - 0.5) * 4], i * 3);
      seed.push(Math.random() * 10);
    }
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const sparks = new THREE.Points(sparkGeo, new THREE.PointsMaterial({ color: 0xffa24a, size: 0.05, transparent: true, opacity: 0.8, depthWrite: false }));
    tilt.add(sparks);

    const state = { w: 1, h: 1, mx: 0, my: 0, tx: 0, ty: 0, visible: true, raf: 0 };

    const layout = () => {
      const w = el.clientWidth, h = el.clientHeight;
      state.w = w; state.h = h;
      renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.updateProjectionMatrix();
      const aspect = w / h;
      if (aspect > 1.15) { rig.position.set(2.7, 0, 0); rig.scale.setScalar(1); }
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
        (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => x.dispose());
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} className="hero-canvas-in" />;
}
