"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type MutableRefObject, type RefObject } from "react";
import * as THREE from "three";
import { FLOOR_Y, decorPaths, floorNodes, manhattan, techNodes, type Pt, type Tier } from "@/lib/scene-layout";

interface Props { labels: RefObject<HTMLElement | null>; tier: Tier; reduced: boolean; active: boolean; eventSource: RefObject<HTMLElement | null>; scroll: RefObject<number> }
/** Where the pointer's ray meets the floor, in world units. `on` is false until the pointer has moved over the hero. */
type FloorPointer = MutableRefObject<{ x: number; z: number; on: boolean }>;

const GRID = "#2e2e2e";
const PATH = "#858585";
const BLUE = "#0066FF";
const LINKS: Record<string, string> = { ingest: "architecture", process: "architecture", storage: "architecture", orchestrate: "architecture", cloud: "expertise", ai: "ai" };

function Grid({ tier }: { tier: Tier }) {
  const geo = useMemo(() => {
    const half = tier === "mobile" ? 24 : 40;
    const step = tier === "mobile" ? 2 : 1;
    const zNear = 12, zFar = -80;
    const v: number[] = [];
    for (let x = -half; x <= half; x += step) v.push(x, FLOOR_Y, zNear, x, FLOOR_Y, zFar);
    for (let z = zNear; z >= zFar; z -= step) v.push(-half, FLOOR_Y, z, half, FLOOR_Y, z);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
    return g;
  }, [tier]);
  useEffect(() => () => geo.dispose(), [geo]);
  return <lineSegments geometry={geo}><lineBasicMaterial color={GRID} transparent opacity={0.9} /></lineSegments>;
}

function polyline(points: Pt[], y = FLOOR_Y + 0.003): number[] {
  const v: number[] = [];
  for (let i = 0; i < points.length - 1; i++) { const a = points[i]!, b = points[i + 1]!; v.push(a.x, y, a.z, b.x, y, b.z); }
  return v;
}

function Paths({ tier, nodes }: { tier: Tier; nodes: Pt[] }) {
  const geo = useMemo(() => {
    const v: number[] = [];
    for (const p of decorPaths(nodes, tier === "mobile" ? 2 : 4)) v.push(...polyline(p));
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
    return g;
  }, [tier, nodes]);
  const main = useMemo(() => {
    const v: number[] = [];
    for (let i = 0; i < techNodes.length - 1; i++) v.push(...polyline(manhattan(techNodes[i]!, techNodes[i + 1]!)));
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
    return g;
  }, []);
  useEffect(() => () => { geo.dispose(); main.dispose(); }, [geo, main]);
  return (
    <>
      <lineSegments geometry={geo}><lineBasicMaterial color={PATH} transparent opacity={0.45} /></lineSegments>
      <lineSegments geometry={main}><lineBasicMaterial color="#ffffff" transparent opacity={0.55} /></lineSegments>
    </>
  );
}

/** Ring nodes on grid intersections. Rings near the pointer grow and turn blue; they relax when it moves away. */
function FloorNodes({ nodes, pointer, reduced }: { nodes: Pt[]; pointer: FloorPointer; reduced: boolean }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const scales = useRef<Float32Array>(new Float32Array(nodes.length).fill(1));
  const obj = useMemo(() => new THREE.Object3D(), []);
  const white = useMemo(() => new THREE.Color("#9a9a9a"), []);
  const blue = useMemo(() => new THREE.Color(BLUE), []);
  const tmp = useMemo(() => new THREE.Color(), []);

  useEffect(() => {
    const m = ref.current;
    if (!m) return;
    scales.current = new Float32Array(nodes.length).fill(1);
    nodes.forEach((p, i) => { obj.position.set(p.x, FLOOR_Y + 0.004, p.z); obj.rotation.set(-Math.PI / 2, 0, 0); obj.scale.setScalar(1); obj.updateMatrix(); m.setMatrixAt(i, obj.matrix); m.setColorAt(i, white); });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [nodes, obj, white]);

  useFrame((_, dt) => {
    const m = ref.current;
    if (!m || reduced) return;
    const k = 1 - Math.exp(-dt * 8);
    let dirty = false;
    nodes.forEach((p, i) => {
      const d2 = pointer.current.on ? (p.x - pointer.current.x) ** 2 + (p.z - pointer.current.z) ** 2 : 1e9;
      const heat = Math.exp(-d2 / 14);                       // 0..1, within a few grid cells of the pointer
      const target = 1 + 1.1 * heat;
      const cur = scales.current[i]!;
      if (Math.abs(target - cur) < 0.002) return;
      const next = cur + (target - cur) * k;
      scales.current[i] = next;
      obj.position.set(p.x, FLOOR_Y + 0.004, p.z); obj.rotation.set(-Math.PI / 2, 0, 0); obj.scale.setScalar(next); obj.updateMatrix();
      m.setMatrixAt(i, obj.matrix);
      m.setColorAt(i, tmp.copy(white).lerp(blue, Math.min(1, (next - 1) / 1.1)));
      dirty = true;
    });
    if (dirty) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, nodes.length]}>
      <ringGeometry args={[0.16, 0.2, 28]} />
      <meshBasicMaterial side={THREE.DoubleSide} transparent opacity={0.85} />
    </instancedMesh>
  );
}

function TechNode({ n, hovered, setHovered, reduced }: { n: (typeof techNodes)[number]; hovered: string | null; setHovered: (id: string | null) => void; reduced: boolean }) {
  const hot = hovered === n.id;
  const y = FLOOR_Y + n.height;
  const stem = useMemo(() => new Float32Array([0, FLOOR_Y, 0, 0, y, 0]), [y]);
  const halo = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const h = halo.current;
    if (!h || reduced) return;
    const t = (clock.elapsedTime * (hot ? 0.8 : 0.18) + n.x * 0.13) % 1;      // expanding, fading ring; faster when hovered
    h.scale.setScalar(1 + t * (hot ? 1.8 : 1.1));
    (h.material as THREE.MeshBasicMaterial).opacity = (1 - t) * (hot ? 0.6 : 0.16);
  });
  return (
    <group position={[n.x, 0, n.z]}>
      <mesh position={[0, FLOOR_Y + 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.28, 0.33, 40]} /><meshBasicMaterial color={hot ? BLUE : "#ffffff"} /></mesh>
      <mesh position={[0, FLOOR_Y + 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.06, 20]} /><meshBasicMaterial color={hot ? BLUE : "#ffffff"} /></mesh>
      <lineSegments><bufferGeometry><bufferAttribute attach="attributes-position" args={[stem, 3]} /></bufferGeometry><lineBasicMaterial color={hot ? BLUE : "#bdbdbd"} transparent opacity={0.8} /></lineSegments>
      <mesh
        position={[0, y, 0]}
        onPointerOver={() => { setHovered(n.id); document.body.style.cursor = "pointer"; }}
        onPointerOut={() => { setHovered(null); document.body.style.cursor = ""; }}
        onClick={() => document.getElementById(LINKS[n.id] ?? "architecture")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" })}
      >
        <sphereGeometry args={[0.2, 20, 20]} /><meshBasicMaterial color={hot ? BLUE : "#ffffff"} />
      </mesh>
      <mesh ref={halo} position={[0, y, 0]}><ringGeometry args={[0.28, 0.3, 32]} /><meshBasicMaterial color={hot ? BLUE : "#ffffff"} transparent opacity={0.3} side={THREE.DoubleSide} depthWrite={false} /></mesh>
    </group>
  );
}

/**
 * Node labels are plain DOM elements positioned from the 3D projection each frame.
 * They are created imperatively inside a container owned by the Hero, so no second React root is involved
 * (drei's <Html> creates one and triggers "synchronously unmount a root" errors under React 19 dev/StrictMode).
 */
function Labels({ container, hovered }: { container: RefObject<HTMLElement | null>; hovered: MutableRefObject<string | null> }) {
  const els = useRef<Map<string, HTMLSpanElement>>(new Map());
  const v = useMemo(() => new THREE.Vector3(), []);
  useEffect(() => {
    const host = container.current;
    if (!host) return;
    const map = els.current;
    for (const n of techNodes) {
      const el = document.createElement("span");
      el.textContent = n.label;
      el.className = "absolute left-0 top-0 whitespace-nowrap font-mono text-xs uppercase tracking-wider2 text-white/75 transition-colors duration-200 will-change-transform";
      el.style.visibility = "hidden";
      host.appendChild(el);
      map.set(n.id, el);
    }
    return () => { map.forEach((el) => el.remove()); map.clear(); };
  }, [container]);
  useFrame(({ camera, size }) => {
    for (const n of techNodes) {
      const el = els.current.get(n.id);
      if (!el) continue;
      v.set(n.x, FLOOR_Y + n.height + (n.id === "cloud" ? 1.0 : n.id === "ingest" ? 0 : 0.6), n.z).project(camera);
      const visible = v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1;
      el.style.visibility = visible ? "visible" : "hidden";
      if (!visible) continue;
      el.style.transform = `translate(${((v.x + 1) / 2) * size.width}px, ${((1 - v.y) / 2) * size.height}px) ${n.id === "ingest" ? "translate(calc(-100% - 18px), -50%)" : "translate(-50%, -50%)"}`;
      el.style.color = hovered.current === n.id ? "#4D94FF" : "";
    }
  });
  return null;
}

function Network({ labels, tier, reduced }: { labels: RefObject<HTMLElement | null>; tier: Tier; reduced: boolean }) {
  const [hovered, setHoveredState] = useState<string | null>(null);
  const hoveredRef = useRef<string | null>(null);
  const setHovered = (id: string | null) => { hoveredRef.current = id; setHoveredState(id); };
  const curve = useMemo(() => new THREE.CatmullRomCurve3(techNodes.map((n) => new THREE.Vector3(n.x, FLOOR_Y + n.height, n.z)), false, "catmullrom", 0.4), []);
  const lineObj = useMemo(() => new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(160)), new THREE.LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.4 })), [curve]);
  const dots = useRef<THREE.Mesh[]>([]);
  useEffect(() => () => { lineObj.geometry.dispose(); (lineObj.material as THREE.Material).dispose(); }, [lineObj]);
  useFrame(({ clock }) => {
    if (reduced) return;
    dots.current.forEach((m, i) => { if (m) m.position.copy(curve.getPoint((clock.elapsedTime * 0.03 + i * 0.5) % 1)); });
  });
  return (
    <>
      <primitive object={lineObj} />
      {[0, 1].map((i) => (
        <mesh key={i} ref={(m) => { if (m) dots.current[i] = m; }} position={curve.getPoint(i * 0.5)}><sphereGeometry args={[0.07, 12, 12]} /><meshBasicMaterial color={BLUE} /></mesh>
      ))}
      {tier !== "mobile" && <Labels container={labels} hovered={hoveredRef} />}
      {techNodes.map((n) => <TechNode key={n.id} n={n} hovered={hovered} setHovered={setHovered} reduced={reduced} />)}
    </>
  );
}

function Rig({ reduced, scroll, eventSource, pointer }: { reduced: boolean; scroll: RefObject<number>; eventSource: RefObject<HTMLElement | null>; pointer: FloorPointer }) {
  const { camera, invalidate } = useThree();
  const target = useRef({ x: 0, y: 0 });
  const ray = useMemo(() => new THREE.Raycaster(), []);
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 1, 0), -FLOOR_Y), []);
  const hit = useMemo(() => new THREE.Vector3(), []);
  const ndc = useMemo(() => new THREE.Vector2(), []);
  useEffect(() => {
    const el = eventSource.current;
    if (!el) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.current.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      target.current.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (reduced) invalidate();
    };
    const leave = () => { pointer.current.on = false; };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, [eventSource, reduced, invalidate, pointer]);
  useFrame(({ clock }, dt) => {
    const s = scroll.current ?? 0;
    const t = reduced ? 0 : clock.elapsedTime;
    const k = 1 - Math.exp(-dt * 3);
    const tx = target.current.x * 0.5 + Math.sin(t * 0.1) * 0.15;
    const ty = 1.1 + s * 3.2 - target.current.y * 0.15 + Math.sin(t * 0.12) * 0.04;
    camera.position.x += (tx - camera.position.x) * k;
    camera.position.y += (ty - camera.position.y) * k;
    camera.position.z += ((7 - s * 9) - camera.position.z) * k;
    camera.lookAt(0, -1.0 + s * 0.4, -20);
    if (!reduced && (target.current.x !== 0 || target.current.y !== 0)) {          // project the pointer onto the floor
      ndc.set(target.current.x, -target.current.y);
      ray.setFromCamera(ndc, camera);
      if (ray.ray.intersectPlane(plane, hit)) { pointer.current.x = hit.x; pointer.current.z = hit.z; pointer.current.on = true; }
    }
  });
  return null;
}

export default function HeroScene({ labels, tier, reduced, active, eventSource, scroll }: Props) {
  const nodes = useMemo(() => floorNodes(tier), [tier]);
  const pointer: FloorPointer = useRef({ x: 0, z: 0, on: false });
  return (
    <Canvas
      aria-hidden
      frameloop={reduced ? "demand" : active ? "always" : "never"}
      dpr={tier === "mobile" ? 1 : [1, 1.25]}
      gl={{ antialias: tier !== "mobile", alpha: false, powerPreference: "high-performance" }}
      camera={{ fov: tier === "mobile" ? 62 : 50, position: [0, 1.1, 7], near: 0.1, far: 120 }}
      eventSource={eventSource as RefObject<HTMLElement>}
      eventPrefix="client"
      onCreated={({ gl, scene }) => { gl.setClearColor("#050505"); scene.fog = new THREE.Fog("#050505", 10, 58); }}
    >
      <Rig reduced={reduced} scroll={scroll} eventSource={eventSource} pointer={pointer} />
      <Grid tier={tier} />
      <FloorNodes nodes={nodes} pointer={pointer} reduced={reduced} />
      <Paths tier={tier} nodes={nodes} />
      <Network labels={labels} tier={tier} reduced={reduced} />
    </Canvas>
  );
}
