import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, Line, Stars } from "@react-three/drei";
import * as THREE from "three";

const technologies = [
  { name: "Python", logo: "python", color: "3776AB", position: [-3.8, 2.1, 0.2] },
  { name: "JavaScript", logo: "javascript", color: "F7DF1E", position: [-1.7, 3.3, -0.4] },
  { name: "React", logo: "react", color: "61DAFB", position: [0.8, 3.5, 0.2] },
  { name: "Django", logo: "django", color: "44B78B", position: [3.1, 2.5, -0.3] },
  { name: "Node.js", logo: "nodedotjs", color: "5FA04E", position: [4.1, 0.4, 0.2] },
  { name: "PostgreSQL", logo: "postgresql", color: "4169E1", position: [3.4, -1.8, -0.2] },
  { name: "MongoDB", logo: "mongodb", color: "47A248", position: [1.6, -3.2, 0.3] },
  { name: "GitHub", logo: "github", color: "FFFFFF", position: [-1, -3.5, -0.3] },
  { name: "Three.js", logo: "threedotjs", color: "FFFFFF", position: [-3.2, -2.5, 0.2] },
  { name: "Render", logo: "render", color: "46E3B7", position: [-4.1, -0.5, -0.2] },
  { name: "Netlify", logo: "netlify", color: "00C7B7", position: [-2.8, 0.3, 1.1] },
  { name: "Cloudinary", logo: "cloudinary", color: "3448C5", position: [-1.2, 1.2, -1.1] },
  { name: "Supabase", logo: "supabase", color: "3ECF8E", position: [1.3, 1.3, 1.1] },
  { name: "SQL", textMark: "SQL", position: [0, -1.7, 1.2] },
  { name: "Django REST", logo: "django", color: "44B78B", position: [-2.1, -1.2, -1] },
];

// Arrange the logos in a wheel: first 10 on the outer ring, last 5 inside
technologies.forEach((tech, i) => {
  const isOuter = i < 10;
  const radius = isOuter ? 4 : 2.1;
  const angle = isOuter
    ? (i / 10) * Math.PI * 2
    : ((i - 10) / 5) * Math.PI * 2 + Math.PI / 10;

  tech.position = [Math.cos(angle) * radius, Math.sin(angle) * radius, 0];
});

const connections = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [4, 5], [5, 6], [6, 7], [7, 8],
  [8, 9], [9, 0], [0, 10], [10, 11],
  [11, 12], [12, 13], [13, 14], [14, 10],
  [1, 11], [2, 12], [3, 12], [4, 12],
  [5, 13], [6, 13], [7, 14], [8, 14],
  [9, 10], [0, 14], [2, 13],
];

function CentralCore() {
  const coreRef = useRef();
  const wireRef = useRef();
  const glowRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const pulse = 1 + Math.sin(t * 2) * 0.045;

    if (coreRef.current) {
      coreRef.current.scale.setScalar(pulse);
    }

    if (wireRef.current) {
      wireRef.current.rotation.x += 0.002;
      wireRef.current.rotation.y += 0.004;
    }

    if (glowRef.current) {
      glowRef.current.scale.setScalar(pulse * 1.25);
    }
  });

  return (
    <group>
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.85, 40, 40]} />
        <meshBasicMaterial color="#ff642d" transparent opacity={0.1} />
      </mesh>

      <mesh ref={coreRef}>
        <sphereGeometry args={[0.48, 48, 48]} />
        <meshStandardMaterial
          color="#ff762e"
          emissive="#ff4b16"
          emissiveIntensity={2.8}
          roughness={0.25}
          metalness={0.35}
        />
      </mesh>

      <mesh ref={wireRef}>
        <icosahedronGeometry args={[0.78, 2]} />
        <meshBasicMaterial color="#b7c3ce" wireframe transparent opacity={0.4} />
      </mesh>

      <pointLight color="#ff692e" intensity={3} distance={6} />
    </group>
  );
}

function TechnologyNode({ node }) {
  return (
    <group position={node.position}>
      <Html
        center
        distanceFactor={9}
        position={[0, 0, 0]}
        zIndexRange={[10, 0]}
        style={{ pointerEvents: "none" }}
      >
        <div className="network-tech-label">
          {node.textMark ? (
            <strong style={{ color: "#4ea8ff", fontSize: 16 }}>
              {node.textMark}
            </strong>
          ) : (
            <img
              src={`https://cdn.simpleicons.org/${node.logo}/${node.color}`}
              alt={`${node.name} logo`}
              className="network-tech-logo"
              loading="lazy"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          )}

          {!node.textMark && <span>{node.name}</span>}
        </div>
      </Html>
    </group>
  );
}

function NetworkConnections() {
  return (
    <>
      {connections.map(([start, end], index) => (
        <Line
          key={index}
          points={[technologies[start].position, technologies[end].position]}
          color="#168e86"
          transparent
          opacity={0.42}
          lineWidth={0.8}
        />
      ))}
    </>
  );
}

function MovingParticle({ start, end, offset }) {
  const particleRef = useRef();
  const startVector = new THREE.Vector3(...start);
  const endVector = new THREE.Vector3(...end);

  useFrame(({ clock }) => {
    if (!particleRef.current) return;

    const progress = (clock.elapsedTime * 0.22 + offset) % 1;

    particleRef.current.position.lerpVectors(startVector, endVector, progress);
  });

  return (
    <mesh ref={particleRef}>
      <sphereGeometry args={[0.035, 12, 12]} />
      <meshBasicMaterial color="#ff7a35" />
    </mesh>
  );
}

function NetworkParticles() {
  return (
    <>
      {connections.map(([start, end], index) => (
        <MovingParticle
          key={index}
          start={technologies[start].position}
          end={technologies[end].position}
          offset={(index * 0.137) % 1}
        />
      ))}
    </>
  );
}

function NetworkScene() {
  const networkRef = useRef();
  const { viewport } = useThree();
  const scale = Math.min(1, viewport.width / 10);

  useFrame(({ clock }) => {
    if (!networkRef.current) return;

    const t = clock.elapsedTime;

    // Spin like a wheel (negative = clockwise)
    networkRef.current.rotation.set(0, 0, -t * 0.2);
  });

  return (
    <>
      <ambientLight intensity={0.7} />

      <Stars
        radius={40}
        depth={50}
        count={1800}
        factor={3}
        saturation={0}
        fade
        speed={0.5}
      />

      <group scale={scale}>
        <group ref={networkRef}>
          <NetworkConnections />
          <NetworkParticles />

          {technologies.map((node) => (
            <TechnologyNode key={node.name} node={node} />
          ))}

          <CentralCore />
        </group>
      </group>
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="hero-scene">
      <Canvas camera={{ position: [0, 0, 12], fov: 45 }} dpr={[1, 1.5]}>
        <NetworkScene />
      </Canvas>
    </div>
  );
}