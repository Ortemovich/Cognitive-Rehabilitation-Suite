import React from "react";
import { useTexture } from "@react-three/drei";
import { DoubleSide } from "three";
import Shelf, { shelfSlots } from "./Shelf";
import { useLanguage } from "../../contexts/LanguageContext"; // Fixed pad

export default function DairyShelf({ position = [0, 0, 0], mirrored = false }) {
  const { t } = useLanguage();

  const milkTexture = useTexture("/Dairy/milk.jpg");
  const cheeseTexture = useTexture("/Dairy/cheese.jpg");
  const butterTexture = useTexture("/Dairy/butter.jpg");

  const dairyTextures = [
    milkTexture,
    cheeseTexture,
    butterTexture,
    butterTexture,
    milkTexture,
    cheeseTexture,
  ];

  // Gebruik keys voor het woordenboek
const dairyKeys = ["melk", "kaas", "boter", "boter", "melk", "kaas"];

const dairyIds = [7, 8, 9, 9, 7, 8];

  return (
    <group position={position} rotation-y={mirrored ? Math.PI : 0}>
      <Shelf />

      {shelfSlots.map((pos, i) => (
        <mesh 
          key={i} 
          name={(dairyKeys[i])} 
          position={pos} 
          myId = { dairyIds[i] } // Gebruik userData voor custom props in Three.js
        >
          <boxGeometry args={[1.7, 1.1, 0.1]} />
          <meshStandardMaterial
            map={dairyTextures[i % dairyTextures.length]}
            side={DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}