import * as THREE from "three";
import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Environment } from "@react-three/drei";
import {
  BallCollider,
  Physics,
  RigidBody,
  CylinderCollider,
  RapierRigidBody,
} from "@react-three/rapier";

const baseUrl = import.meta.env.BASE_URL;
const textureLoader = new THREE.TextureLoader();
const imageUrls = [`${baseUrl}images/javascript.webp`];

const skillBadges: Array<{ label: string; bg: string; fg?: string }> = [
  { label: "CCNA", bg: "#049FD9", fg: "#FFFFFF" },
  { label: "TCP/IP", bg: "#7F40FF", fg: "#FFFFFF" },
  { label: "DNS", bg: "#0EA5E9", fg: "#FFFFFF" },
  { label: "DHCP", bg: "#2563EB", fg: "#FFFFFF" },
  { label: "PYTHON", bg: "#3776AB", fg: "#FFD43B" },
  { label: "JAVA", bg: "#E76F00", fg: "#FFFFFF" },
  { label: "DSA", bg: "#6D28D9", fg: "#FFFFFF" },
  { label: "SQL", bg: "#336791", fg: "#FFFFFF" },
  { label: "LINUX", bg: "#1E1E1E", fg: "#FCC624" },
  { label: "WINDOWS", bg: "#0078D6", fg: "#FFFFFF" },
  { label: "HTML5", bg: "#E34F26", fg: "#FFFFFF" },
  { label: "CSS3", bg: "#1572B6", fg: "#FFFFFF" },
];

function createSkillTexture(
  label: string,
  bgColor: string,
  textColor = "#ffffff"
): THREE.Texture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 341;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const drawBadge = (cx: number, cy: number) => {
      const boxW = 150;
      const boxH = 90;
      const r = 14;
      const x = cx - boxW / 2;
      const y = cy - boxH / 2;
      ctx.fillStyle = bgColor;
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + boxW - r, y);
      ctx.quadraticCurveTo(x + boxW, y, x + boxW, y + r);
      ctx.lineTo(x + boxW, y + boxH - r);
      ctx.quadraticCurveTo(x + boxW, y + boxH, x + boxW - r, y + boxH);
      ctx.lineTo(x + r, y + boxH);
      ctx.quadraticCurveTo(x, y + boxH, x, y + boxH - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = textColor;
      ctx.font = "bold 28px 'Geist', Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, cx, cy + 1);
    };

    drawBadge(canvas.width * 0.26, canvas.height * 0.5);
    drawBadge(canvas.width * 0.76, canvas.height * 0.5);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

const sphereGeometry = new THREE.SphereGeometry(1, 20, 20);

const spheres = [...Array(20)].map((_, i) => ({
  scale: [0.75, 1, 0.85, 1, 0.9][i % 5],
  materialIndex: i,
}));

type SphereProps = {
  vec?: THREE.Vector3;
  scale: number;
  r?: typeof THREE.MathUtils.randFloatSpread;
  material: THREE.MeshPhysicalMaterial;
  isActive: boolean;
};

function SphereGeo({
  vec = new THREE.Vector3(),
  scale,
  r = THREE.MathUtils.randFloatSpread,
  material,
  isActive,
}: SphereProps) {
  const api = useRef<RapierRigidBody | null>(null);

  useFrame((_state, delta) => {
    if (!isActive) return;
    delta = Math.min(0.1, delta);
    const impulse = vec
      .copy(api.current!.translation())
      .normalize()
      .multiply(
        new THREE.Vector3(
          -50 * delta * scale,
          -150 * delta * scale,
          -50 * delta * scale
        )
      );

    api.current?.applyImpulse(impulse, true);
  });

  return (
    <RigidBody
      linearDamping={0.75}
      angularDamping={0.15}
      friction={0.2}
      position={[r(20), r(20) - 25, r(20) - 10]}
      ref={api}
      colliders={false}
    >
      <BallCollider args={[scale]} />
      <CylinderCollider
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 1.2 * scale]}
        args={[0.15 * scale, 0.275 * scale]}
      />
      <mesh
        scale={scale}
        geometry={sphereGeometry}
        material={material}
        rotation={[0.3, 1, 1]}
      />
    </RigidBody>
  );
}

type PointerProps = {
  vec?: THREE.Vector3;
  isActive: boolean;
};

function Pointer({ vec = new THREE.Vector3(), isActive }: PointerProps) {
  const ref = useRef<RapierRigidBody>(null);

  useFrame(({ pointer, viewport }) => {
    if (!isActive) return;
    const targetVec = vec.lerp(
      new THREE.Vector3(
        (pointer.x * viewport.width) / 2,
        (pointer.y * viewport.height) / 2,
        0
      ),
      0.2
    );
    ref.current?.setNextKinematicTranslation(targetVec);
  });

  return (
    <RigidBody
      position={[100, 100, 100]}
      type="kinematicPosition"
      colliders={false}
      ref={ref}
    >
      <BallCollider args={[2]} />
    </RigidBody>
  );
}

const TechStack = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    const el = containerRef.current;
    if (!el) return () => cancelAnimationFrame(rafId);

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsActive(entry.isIntersecting && !document.hidden);
      },
      { rootMargin: "200px 0px" }
    );
    observer.observe(el);

    const handleVisibility = () => {
      if (document.hidden) {
        setIsActive(false);
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  const materials = useMemo(() => {
    const loadedTextures = imageUrls.map((url) => textureLoader.load(url));
    const badgeTextures = skillBadges.map((b) =>
      createSkillTexture(b.label, b.bg, b.fg)
    );
    return [...loadedTextures, ...badgeTextures].map(
      (texture) =>
        new THREE.MeshPhysicalMaterial({
          map: texture,
          emissive: "#ffffff",
          emissiveMap: texture,
          emissiveIntensity: 0.3,
          metalness: 0.4,
          roughness: 0.85,
          clearcoat: 0.1,
        })
    );
  }, []);

  return (
    <div className="techstack" ref={containerRef}>
      <h2> My Techstack</h2>

      <Canvas
        dpr={[1, 1.5]}
        frameloop={isActive ? "always" : "never"}
        gl={{ alpha: true, stencil: false, depth: true, antialias: false, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 20], fov: 32.5, near: 1, far: 100 }}
        onCreated={(state) => (state.gl.toneMappingExposure = 1.4)}
        className="tech-canvas"
      >
        <ambientLight intensity={1.15} />
        <directionalLight position={[12, 16, 18]} intensity={1.6} />
        <directionalLight position={[-10, -8, -4]} intensity={0.9} color="#9f7aea" />
        <Physics gravity={[0, 0, 0]} paused={!isActive}>
          <Pointer isActive={isActive} />
          {spheres.map((props, i) => (
            <SphereGeo
              key={i}
              scale={props.scale}
              material={materials[props.materialIndex % materials.length]}
              isActive={isActive}
            />
          ))}
        </Physics>
        <Environment
          files={`${baseUrl}models/char_enviorment.hdr`}
          environmentIntensity={0.45}
          environmentRotation={[0, 4, 2]}
        />
      </Canvas>
    </div>
  );
};

export default TechStack;
