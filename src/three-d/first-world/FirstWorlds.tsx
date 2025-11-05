import { OrbitControls, Center, Html } from "@react-three/drei";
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
      // Rotate 0.3 radians per second
      groupRef.current.rotation.y += delta * 0.1;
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
    </Canvas>
  );
}
