import { observer } from "mobx-react-lite";
import { store } from "../store";

interface CabinetProps {
  index: number;
}

export const Cabinet = observer(({ index }: CabinetProps) => {
  const { cabinetWidth, cabinetHeight, cabinetDepth, boardThickness } = store;

  // Calculate spacing between cabinets
  const spacing = cabinetWidth + 0.1;
  const startX = -((store.cabinetCount - 1) * spacing) / 2;
  const xOffset = startX + index * spacing;

  // Vertical gap calculation for 5 shelves in between (6 spaces)
  const verticalGap = (cabinetHeight - boardThickness) / 6;

  return (
    <group position={[xOffset, 0, 0]}>
      {/* Left Side */}
      <mesh position={[-cabinetWidth / 2 + boardThickness / 2, 0, 0]}>
        <boxGeometry args={[boardThickness, cabinetHeight, cabinetDepth]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* Right Side */}
      <mesh position={[cabinetWidth / 2 - boardThickness / 2, 0, 0]}>
        <boxGeometry args={[boardThickness, cabinetHeight, cabinetDepth]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* Back Panel */}
      <mesh position={[0, 0, -cabinetDepth / 2 + boardThickness / 2]}>
        <boxGeometry args={[cabinetWidth, cabinetHeight, boardThickness]} />
        <meshStandardMaterial color="#f0f0f0" />
      </mesh>

      {/* Bottom Board */}
      <mesh position={[0, -cabinetHeight / 2 + boardThickness / 2, 0]}>
        <boxGeometry
          args={[
            cabinetWidth - boardThickness * 2,
            boardThickness,
            cabinetDepth - boardThickness,
          ]}
        />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* Top Board */}
      <mesh position={[0, cabinetHeight / 2 - boardThickness / 2, 0]}>
        <boxGeometry
          args={[
            cabinetWidth - boardThickness * 2,
            boardThickness,
            cabinetDepth - boardThickness,
          ]}
        />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* 5 Intermediate Shelves */}
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh
          key={i}
          position={[0, -(cabinetHeight / 2) + (i + 1) * verticalGap, 0]}
        >
          <boxGeometry
            args={[
              cabinetWidth - boardThickness * 2,
              boardThickness,
              cabinetDepth - boardThickness,
            ]}
          />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      ))}
    </group>
  );
});
