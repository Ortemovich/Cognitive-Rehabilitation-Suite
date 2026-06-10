import React from "react";
import { useTexture } from "@react-three/drei";
import { DoubleSide } from "three";
import Shelf, { shelfSlots } from "./Shelf";

export default function VegShelf({ position = [0, 0, 0], mirrored = false }) {
  // Textures laden uit de /Vegetable/ map
  const carrotTexture = useTexture("/Vegetable/carrot.jpg");
  const tomatoTexture = useTexture("/Vegetable/tomato.jpg");
  const potatoTexture = useTexture("/Vegetable/potato.jpg");

  // Array van textures voor de vakjes
  const veggies = [
    carrotTexture,
    tomatoTexture,
    potatoTexture,
    potatoTexture,
    carrotTexture,
    tomatoTexture,
  ];

  // Gebruik de Engelse keys voor de vertaling en de winkelwagen
  const vegKeys = ["wortel", "tomaat", "aardappel", "aardappel", "wortel", "tomaat"];
  const vegIds = [16, 18, 17, 17, 16, 18]; 

  return (
    <group position={position} rotation-y={mirrored ? Math.PI : 0}>
      <Shelf />

      {shelfSlots.map((pos, i) => (
        <mesh key={i} name={vegKeys[i]} position={pos} myId={vegIds[i]}>
          <boxGeometry args={[1.7, 1.1, 0.1]} />
          <meshStandardMaterial
            map={veggies[i % veggies.length]}
            side={DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}