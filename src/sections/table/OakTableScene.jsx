import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

/*
 * A real 3D oak table, lit and shadowed, seen from a three-quarter angle.
 * Wood: Oak Veneer 01 by Poly Haven (CC0). Objects: 3dicons renders (CC0),
 * standing on the top as camera-facing cut-outs with soft contact shadows.
 */

const TOP = { w: 4.2, d: 2.5, t: 0.14 };
const LEG_H = 1.55;
const TOP_Y = LEG_H + TOP.t / 2; // centre of the top slab
const SURFACE = LEG_H + TOP.t; // where objects stand

function useOak(repeatX, repeatY) {
  const base = useLoader(THREE.TextureLoader, "/images/bring/oak.webp");
  return useMemo(() => {
    const t = base.clone();
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeatX, repeatY);
    t.anisotropy = 4;
    t.needsUpdate = true;
    return t;
  }, [base, repeatX, repeatY]);
}

function Leg({ x, z, map }) {
  // Slightly tapered square legs, the way a real joiner would cut them.
  const geo = useMemo(() => {
    const g = new THREE.CylinderGeometry(0.055, 0.075, LEG_H, 4, 1);
    g.rotateY(Math.PI / 4);
    return g;
  }, []);
  return (
    <mesh geometry={geo} position={[x, LEG_H / 2, z]} castShadow receiveShadow>
      <meshStandardMaterial map={map} color="#f2e2c6" roughness={0.65} />
    </mesh>
  );
}

function Table() {
  const topMap = useOak(1.4, 0.85);
  const legMap = useOak(0.15, 1.2);
  const apronMap = useOak(1.2, 0.08);
  const lx = TOP.w / 2 - 0.32;
  const lz = TOP.d / 2 - 0.28;
  const apronY = LEG_H - 0.11;
  return (
    <group>
      {/* the top: a thick, softly bevelled oak slab */}
      <RoundedBox
        args={[TOP.w, TOP.t, TOP.d]}
        radius={0.04}
        smoothness={4}
        position={[0, TOP_Y, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          map={topMap}
          color="#fff6e6"
          roughness={0.5}
          metalness={0}
        />
      </RoundedBox>

      {/* apron: the frame under the top that the legs join into */}
      {[-1, 1].map((s) => (
        <mesh key={`fz${s}`} position={[0, apronY, s * lz]} castShadow>
          <boxGeometry args={[lx * 2, 0.18, 0.05]} />
          <meshStandardMaterial
            map={apronMap}
            color="#ead8b8"
            roughness={0.6}
          />
        </mesh>
      ))}
      {[-1, 1].map((s) => (
        <mesh key={`fx${s}`} position={[s * lx, apronY, 0]} castShadow>
          <boxGeometry args={[0.05, 0.18, lz * 2]} />
          <meshStandardMaterial
            map={apronMap}
            color="#ead8b8"
            roughness={0.6}
          />
        </mesh>
      ))}

      <Leg x={-lx} z={-lz} map={legMap} />
      <Leg x={lx} z={-lz} map={legMap} />
      <Leg x={-lx} z={lz} map={legMap} />
      <Leg x={lx} z={lz} map={legMap} />
    </group>
  );
}

/* One 3dicons render standing on the table, always facing the camera. */
function Item({ index, src, pos, size, active, onSelect, reduced }) {
  const map = useLoader(THREE.TextureLoader, src);
  useMemo(() => {
    map.colorSpace = THREE.SRGBColorSpace;
  }, [map]);
  const aspect = map.image ? map.image.width / map.image.height : 1;
  const group = useRef();
  const card = useRef();
  const shadow = useRef();
  const mat = useRef();
  const { camera } = useThree();
  const grey = useMemo(() => new THREE.Color("#cfc8bd"), []);
  const white = useMemo(() => new THREE.Color("#ffffff"), []);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const lift = active
      ? 0.34 + (reduced ? 0 : Math.sin(t * 1.6 + index) * 0.03)
      : 0;
    const s = active ? 1.1 : 0.94;
    const g = group.current;
    g.position.y = THREE.MathUtils.damp(g.position.y, SURFACE + lift, 6, dt);
    const sc = THREE.MathUtils.damp(g.scale.x, s, 6, dt);
    g.scale.setScalar(sc);
    // face the camera, but only around the vertical axis so it stays upright
    card.current.rotation.y = Math.atan2(
      camera.position.x - pos[0],
      camera.position.z - pos[1],
    );
    mat.current.color.lerp(active ? white : grey, 0.12);
    // the contact shadow stays on the table and softens as the object lifts
    const h = g.position.y - SURFACE;
    shadow.current.material.opacity = 0.42 * (1 - Math.min(h / 0.6, 0.7));
    shadow.current.scale.setScalar(1 - Math.min(h / 0.9, 0.35));
  });

  const w = size * Math.min(aspect, 1.15);
  const hgt = size / Math.max(aspect, 0.87);

  return (
    <group>
      <mesh
        ref={shadow}
        position={[pos[0], SURFACE + 0.003, pos[1]]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <circleGeometry args={[w * 0.42, 40]} />
        <meshBasicMaterial
          map={BLOB}
          transparent
          depthWrite={false}
          opacity={0.4}
          color="#3b2a12"
        />
      </mesh>
      <group ref={group} position={[pos[0], SURFACE, pos[1]]}>
        <mesh
          ref={card}
          position={[0, hgt / 2 - 0.02, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(index);
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            document.body.style.cursor = "";
          }}
        >
          <planeGeometry args={[w, hgt]} />
          <meshBasicMaterial
            ref={mat}
            map={map}
            transparent
            alphaTest={0.02}
            toneMapped={false}
          />
        </mesh>
      </group>
    </group>
  );
}

// A soft round gradient used for every contact shadow.
const BLOB = (() => {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.55, "rgba(255,255,255,0.45)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
})();

/* Frames the table at any canvas size, with a slow three-quarter drift. */
function Rig({ drift, compact }) {
  const { camera, size } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);
  useFrame((state) => {
    const aspect = size.width / Math.max(size.height, 1);
    const vfov = THREE.MathUtils.degToRad(camera.fov);
    const hfov = 2 * Math.atan(Math.tan(vfov / 2) * aspect);
    const fitW = TOP.w * 1.22;
    const fitH = 3.6;
    const dist =
      Math.max(fitW / 2 / Math.tan(hfov / 2), fitH / 2 / Math.tan(vfov / 2)) *
      (compact ? 1.12 : 1.04);
    // a slow, symmetric sway around a straight-on three-quarter view
    const yaw = drift ? Math.sin(state.clock.elapsedTime * 0.12) * 0.06 : 0;
    const pitch = 0.6;
    target.set(
      Math.sin(yaw) * Math.cos(pitch) * dist,
      SURFACE * 0.55 + Math.sin(pitch) * dist,
      Math.cos(yaw) * Math.cos(pitch) * dist,
    );
    camera.position.lerp(target, 0.06);
    camera.lookAt(0, SURFACE * 0.55, 0);
  });
  return null;
}

export default function OakTableScene({
  items,
  active,
  onSelect,
  reduced,
  compact,
  running,
}) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      frameloop={running ? "always" : "never"}
      camera={{ position: [2, 4, 6], fov: 30, near: 0.1, far: 60 }}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.NeutralToneMapping,
        toneMappingExposure: 1.3,
      }}
      onPointerMissed={() => {
        document.body.style.cursor = "";
      }}
    >
      <hemisphereLight args={["#fff9ef", "#e6d4b4", 1.35]} />
      <directionalLight
        position={[0.4, 8, 3.4]}
        intensity={2.4}
        color="#fff1dc"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-radius={4}
        shadow-bias={-0.0003}
        shadow-normalBias={0.02}
      />
      <directionalLight
        position={[-4, 3, -2]}
        intensity={0.5}
        color="#e4ebff"
      />

      <Suspense fallback={null}>
        <Table />

        {/* the floor only receives shadow, so the table sits on the cream page */}
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0, 0]}
          receiveShadow
        >
          <planeGeometry args={[20, 20]} />
          <shadowMaterial opacity={0.12} color="#5a4422" />
        </mesh>

        {items.map((it, i) => (
          <Item
            key={it.img}
            index={i}
            src={it.img}
            pos={it.pos3d}
            size={it.size3d}
            active={active === i}
            onSelect={onSelect}
            reduced={reduced}
          />
        ))}
      </Suspense>

      <Rig drift={!reduced && !compact} compact={compact} />
    </Canvas>
  );
}
