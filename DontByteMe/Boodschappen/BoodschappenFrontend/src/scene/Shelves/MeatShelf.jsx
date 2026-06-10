import React from "react";
import { useTexture } from "@react-three/drei";
import { DoubleSide } from "three";
import Shelf, { shelfSlots } from "./Shelf";
import { useLanguage } from "../../contexts/LanguageContext"; // Pad gecontroleerd

export default function MeatShelf({ position = [0, 0, 0], mirrored = false }) {
  const { t } = useLanguage();

  // Textures laden uit de /Meat/ map
  const steakTexture = useTexture("/Meat/steak.jpg");
  const salmonTexture = useTexture("/Meat/salmon.jpg");
  const chickenTexture = useTexture("/Meat/chicken.jpg");

  // Array van textures voor de vakjes
  const meats = [
    steakTexture,
    salmonTexture,
    chickenTexture,
    chickenTexture,
    steakTexture,
    salmonTexture,
  ];

  // Gebruik de keys voor het woordenboek
const meatKeys = ["steak", "zalm", "kip", "kip", "steak", "zalm"];  
  // ID's voor de vlees-categorie
  const meatIds = [13, 15, 14, 14, 13, 15];

  return (
    <group position={position} rotation-y={mirrored ? Math.PI : 0}>
      <Shelf />

      {shelfSlots.map((pos, i) => (
        <mesh key={i} name={t(meatKeys[i])} position={pos} myId={meatIds[i]}>
          <boxGeometry args={[1.7, 1.1, 0.1]} />
          <meshStandardMaterial
            map={meats[i % meats.length]}
            side={DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}