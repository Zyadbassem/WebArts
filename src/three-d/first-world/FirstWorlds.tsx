import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

export default function FirstWorld() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5] }}
      style={{
        border: "1px solid red",
        width: "500px",
        height: "400px",
        maxWidth: "90%",
        maxHeight: "90%",
      }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 1]} />
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="hotpink" />
      </mesh>
      <axesHelper />
      <OrbitControls />
    </Canvas>
  );
}
