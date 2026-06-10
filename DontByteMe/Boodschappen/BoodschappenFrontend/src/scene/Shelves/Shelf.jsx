import React from "react";

export const shelfSlots = [
  [-1.7, 1, 0.4],   // plank 1, kolom 1
  [0,    1, 0.4],   // plank 1, kolom 2
  [1.7,  1, 0.4],   // plank 1, kolom 3
  [-1.7, 2.1, 0.4], // plank 2, kolom 1
  [0,    2.1, 0.4], // plank 2, kolom 2
  [1.7,  2.1, 0.4], // plank 2, kolom 3
];

export default function Shelf({ position = [0, 0, 0] }) {
  const shelfColor = "#8B4513";

  // Basis onderdelen van de kast
  const parts = [
    { pos: [-2.5, 1.5, 0], size: [0.2, 3, 1] }, // linker zijkant
    { pos: [2.5, 1.5, 0], size: [0.2, 3, 1] },  // rechter zijkant
    { pos: [0, 2.7, 0], size: [5, 0.1, 1] },    // bovenkant
    { pos: [0, 1.5, -0.5], size: [5, 3, 0.1] }, // achterwand
  ];

  // Planken en kolommen
  const planken = [0.5, 1.6];
  const kolommenX = [-5/6, 5/6];

  return (
    <group position={position}>
      {/* === Basis onderdelen === */}
      {parts.map((p, i) => (
        <mesh key={i} position={p.pos}>
          <boxGeometry args={p.size} />
          <meshStandardMaterial color={shelfColor} />
        </mesh>
      ))}

      {/* === Planken === */}
      {planken.map((y, i) => (
        <mesh key={`plank-${i}`} position={[0, y, 0]}>
          <boxGeometry args={[5, 0.1, 1]} />
          <meshStandardMaterial color={shelfColor} />
        </mesh>
      ))}

      {/* === Verticale kolommen === */}
      {kolommenX.map((x, i) => (
        <mesh key={`kolom-${i}`} position={[x, 1.6, 0]}>
          <boxGeometry args={[0.1, 2.2, 1]} />
          <meshStandardMaterial color={shelfColor} />
        </mesh>
      ))}
    </group>
  );
}
