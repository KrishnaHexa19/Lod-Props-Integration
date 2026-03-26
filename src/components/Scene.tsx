import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  ContactShadows,
  Environment,
  Grid,
} from "@react-three/drei";
import { observer } from "mobx-react-lite";
import { store } from "../store";
import { Cabinet } from "./Cabinet";

export const Scene = observer(() => {
  return (
    <div className="w-full h-full bg-neutral-100">
      <Canvas shadows camera={{ position: [0, 2, 5], fov: 50 }}>
        <ambientLight intensity={0.7} />
        <spotLight
          position={[10, 10, 10]}
          angle={0.15}
          penumbra={1}
          intensity={2}
          castShadow
        />
        <pointLight position={[-10, -10, -10]} intensity={1} />

        <group position={[0, 1, 0]}>
          {Array.from({ length: store.cabinetCount }).map((_, i) => (
            <Cabinet key={i} index={i} />
          ))}
        </group>

        <Grid infiniteGrid fadeDistance={30} sectionSize={1} cellSize={0.5} />
        <ContactShadows
          position={[0, 0, 0]}
          opacity={0.4}
          scale={10}
          blur={2}
          far={4.5}
        />
        <OrbitControls
          makeDefault
          minPolarAngle={0}
          maxPolarAngle={Math.PI / 2.1}
        />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
});
