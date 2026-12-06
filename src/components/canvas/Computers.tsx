import React, {
  Suspense,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";
import * as THREE from "three";

import CanvasLoader from "../layout/Loader";

/** Extra room around the model (1 = touching the edges). */
const FIT_MARGIN = 1.02;

type TOrbit = { target: THREE.Vector3; update: () => void };

/**
 * The desktop PC, centred on the origin, with the camera placed so the whole model stays
 * inside its block at ANY horizontal angle (it can spin a full turn without being cut).
 */
const Computers = () => {
  const computer = useGLTF("./desktop_pc/scene.gltf");
  const group = useRef<THREE.Group>(null);
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const controls = useThree((s) => s.controls) as unknown as TOrbit | null;
  const aspect = useThree((s) => s.size.width / Math.max(1, s.size.height));
  const invalidate = useThree((s) => s.invalidate);
  const [extent, setExtent] = useState<{ radius: number; height: number }>();

  // Measure the model once and move its centre to the origin (the orbit pivot).
  useLayoutEffect(() => {
    const g = group.current;
    if (!g) return;
    g.position.set(0, 0, 0);
    g.updateWorldMatrix(true, true);
    const box = new THREE.Box3().setFromObject(g);
    const size = box.getSize(new THREE.Vector3());
    g.position.copy(box.getCenter(new THREE.Vector3())).negate();
    setExtent({ radius: Math.hypot(size.x, size.z) / 2, height: size.y });
  }, [computer.scene]);

  // Camera distance: the model's horizontal circle must fit the width, its height the height.
  useEffect(() => {
    if (!extent) return;
    const tanV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const sinH = Math.sin(Math.atan(tanV * aspect));
    const distance =
      FIT_MARGIN *
      Math.max(extent.radius + extent.height / 2 / tanV, extent.radius / sinH);

    const dir = camera.position.clone().setY(0);
    if (dir.lengthSq() === 0) dir.set(20, 0, 5);
    camera.position.copy(dir.normalize().multiplyScalar(distance));
    camera.near = distance / 100;
    camera.far = distance * 10;
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    if (controls) {
      controls.target.set(0, 0, 0);
      controls.update();
    }
    invalidate();
  }, [extent, aspect, camera, controls, invalidate]);

  return (
    <>
      <hemisphereLight intensity={0.15} groundColor="black" />
      <spotLight
        position={[-20, 50, 10]}
        angle={0.12}
        penumbra={1}
        intensity={1}
        castShadow
        shadow-mapSize={1024}
      />
      <pointLight intensity={1} />
      <group ref={group}>
        <primitive object={computer.scene} rotation={[-0.01, -0.2, -0.1]} />
      </group>
    </>
  );
};

const hasWebGL = () => {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
};

/**
 * Turns slowly on its own (paused while dragged).
 * draggable: spin it horizontally with the mouse. Ignored on touch-size screens (< md),
 * where the canvas lets touches through so the page keeps scrolling.
 */
const ComputersCanvas: React.FC<{ draggable?: boolean }> = ({
  draggable = false,
}) => {
  const [isMobile, setIsMobile] = useState(false);
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    setWebglOk(hasWebGL());
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    setIsMobile(mediaQuery.matches);
    const handleMediaQueryChange = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches);
    };
    mediaQuery.addEventListener("change", handleMediaQueryChange);
    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
    };
  }, []);

  const canDrag = draggable && !isMobile;

  return (
    <>
      {!webglOk ? (
        <></>
      ) : (
        <Canvas
          frameloop="demand"
          shadows={!isMobile}
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          camera={{ position: [20, 3, 5], fov: 25 }}
          gl={{ preserveDrawingBuffer: true, alpha: true }}
          style={{
            background: "transparent",
            ...(!canDrag && { pointerEvents: "none" }),
          }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
            gl.domElement.addEventListener("webglcontextlost", (e) => {
              e.preventDefault();
              setWebglOk(false);
            });
          }}
        >
          <Suspense fallback={<CanvasLoader />}>
            <OrbitControls
              makeDefault
              autoRotate
              autoRotateSpeed={0.8}
              enableRotate={canDrag}
              enablePan={false}
              enableZoom={false}
              maxPolarAngle={Math.PI / 2}
              minPolarAngle={Math.PI / 2}
            />
            <Computers />
          </Suspense>
          <Preload all />
        </Canvas>
      )}
    </>
  );
};

export default ComputersCanvas;
