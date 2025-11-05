import { Gltf } from "@react-three/drei";
import { useTexture } from "@react-three/drei";

export default function Laptop({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = [1, 1, 1],
  screen = "./laptopScreen/screen1.webp",
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  screen: string;
}) {
  const texture = useTexture(screen);
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <Gltf src="./laptops/laptop1.glb" scale={[0.1, 0.1, 0.1]} />
      <mesh position={[0, 1.05, -1.0635]}>
        <planeGeometry args={[3, 1.8]} />
        <meshBasicMaterial map={texture} />
      </mesh>
    </group>
  );
}
