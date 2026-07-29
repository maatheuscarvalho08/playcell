import { useRef, useEffect, useState, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, useAnimations, OrbitControls, Center, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

const MODEL_PATH = "/models/iphone_17_pro.glb";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    query.addEventListener("change", handler);
    return () => query.removeEventListener("change", handler);
  }, []);
  return reduced;
}

function IPhoneModel() {
  const group = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF(MODEL_PATH);
  const { actions } = useAnimations(animations, group);
  const prefersReduced = usePrefersReducedMotion();

  const clonedScene = useMemo(() => scene.clone(), [scene]);

  useEffect(() => {
    if (actions && Object.keys(actions).length > 0) {
      Object.values(actions).forEach((action) => action?.play());
    }
  }, [actions]);

  useFrame((state) => {
    if (prefersReduced || !group.current) return;
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
  });

  return (
    <Center position={[0, 0.6, 0]}>
      <primitive ref={group} object={clonedScene} scale={9.5} />
    </Center>
  );
}

function ModelSkeleton() {
  return (
    <div className="w-full h-full min-h-[260px] sm:min-h-[380px] flex items-center justify-center">
      <div className="w-[160px] h-[260px] sm:w-[220px] sm:h-[380px] lg:w-[280px] lg:h-[480px] rounded-[2.5rem] bg-[linear-gradient(90deg,rgba(255,255,255,0.03)_25%,rgba(255,255,255,0.08)_50%,rgba(255,255,255,0.03)_75%)] bg-[length:200%_100%] animate-shimmer motion-reduce:animate-none" />
    </div>
  );
}

export function IPhone3D() {
  const [cameraZ, setCameraZ] = useState(5.5);
  const [canvasKey, setCanvasKey] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => setCameraZ(window.innerWidth < 640 ? 6.5 : window.innerWidth < 1024 ? 5.8 : 5.5);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setCanvasKey((k) => k + 1);
    };

    node.addEventListener("webglcontextlost", handleContextLost, true);
    return () => node.removeEventListener("webglcontextlost", handleContextLost, true);
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full min-h-[260px] sm:min-h-[380px] lg:min-h-[520px]">
      <Suspense fallback={<ModelSkeleton />}>
        <Canvas
          key={canvasKey}
          camera={{ position: [0, 0, cameraZ], fov: 45, near: 0.1, far: 100 }}
          gl={{
            antialias: false,
            alpha: true,
            powerPreference: "low-power",
            toneMapping: THREE.ACESFilmicToneMapping,
          }}
          dpr={[1, 1.5]}
          style={{ background: "transparent" }}
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={1.2} color="#ffffff" />
          <pointLight position={[-3, 2, 2]} intensity={0.5} color="#007AFF" />
          <pointLight position={[3, -2, 1]} intensity={0.4} color="#C9960C" />
          <IPhoneModel />
          <ContactShadows position={[0, -1.8, 0]} opacity={0.4} scale={6} blur={2} color="#000010" />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 2}
            maxPolarAngle={Math.PI / 2}
            autoRotate={false}
          />
        </Canvas>
      </Suspense>
    </div>
  );
}

useGLTF.preload(MODEL_PATH);
