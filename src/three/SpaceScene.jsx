import { Canvas } from "@react-three/fiber";

export default function SpaceScene() {
  return (
    <Canvas>
      <ambientLight />
      <mesh>
        <boxGeometry />
        <meshStandardMaterial color="cyan" />
      </mesh>
    </Canvas>
  );
}