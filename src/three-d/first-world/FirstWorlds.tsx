import { Center } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import Laptop from "./Laptop";
import { useRef } from "react";
import { Group, Object3D } from "three";
import type { RefObject } from "react";

type LaptopProps = {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  screen: string;
};

const laptops = [
  {
    position: [0, 0, 1],
    rotation: [0, 0, 0],
    scale: [1, 1, 1],
    screen: "./laptopScreen/screen1.webp",
  },
  {
    position: [-3.4, 0, -1.2],
    rotation: [0, 3.14 * -0.4, 0],
    scale: [1, 1, 1],
    screen: "./laptopScreen/screen2.jpg",
  },
  {
    position: [-3.4, 0, -4.9],
    rotation: [0, 3.14 * -0.6, 0],
    scale: [1, 1, 1],
    screen: "./laptopScreen/screen3.jpg",
  },
  {
    position: [3.4, 0, -1.2],
    rotation: [0, 3.14 * 0.4, 0],
    scale: [1, 1, 1],
    screen: "./laptopScreen/screen4.jpg",
  },
  {
    position: [3.4, 0, -4.9],
    rotation: [0, 3.14 * 0.6, 0],
    scale: [1, 1, 1],
    screen: "./laptopScreen/screen5.jpg",
  },
  {
    position: [0, 0, -7.2],
    rotation: [0, 3.14 * 1, 0],
    scale: [1, 1, 1],
    screen: "./laptopScreen/screen6.jpg",
  },
] as LaptopProps[];

function GroupAnimator({ groupRef }: { groupRef: RefObject<Group> }) {
  useFrame((_, delta) => {
    if (groupRef.current) {
      // Rotate 0.05 radians per second on the x-axis
      groupRef.current.rotation.y += delta * 0.05;
    }
  });
  return null;
}
export default function FirstWorld() {
  const phone = window.innerWidth < 700;
  const laptopsRef = useRef<Group>(new Group());
  return (
    <Canvas
      camera={{ position: [0, phone ? 3 : 2, phone ? 10 : 8] }}
      style={{
        width: "600px",
        height: "500px",
        maxWidth: "90%",
        maxHeight: "90%",
      }}
    >
      <directionalLight position={[0, 10, 3]} intensity={2} />
      <ambientLight intensity={0.2} />
      <Center ref={laptopsRef} position={[0, phone ? 0 : 1, 0]}>
        <group>
          {laptops.map((laptop, index) => (
            <Laptop key={index} {...laptop} />
          ))}
        </group>
      </Center>
      <GroupAnimator groupRef={laptopsRef} />
      <CameraAnimator />
    </Canvas>
  );
}
export function CameraAnimator() {
  const vec = new Object3D();
  const initialY = useRef<number | null>(null);

  useFrame((state) => {
    if (initialY.current === null) {
      initialY.current = state.camera.position.y;
    }

    state.camera.lookAt(0, 0, 0);
    const maxOffset = 0.5;
    const targetY = initialY.current + state.mouse.y * 0.3;
    const clampedY = Math.max(
      initialY.current - maxOffset,
      Math.min(initialY.current + maxOffset, targetY)
    );

    vec.position.set(
      state.camera.position.x,
      clampedY,
      state.camera.position.z
    );
    state.camera.position.lerp(vec.position, 0.01);
  });
  return null;
}
