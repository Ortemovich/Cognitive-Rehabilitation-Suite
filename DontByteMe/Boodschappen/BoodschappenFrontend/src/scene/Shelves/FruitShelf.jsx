import React from "react";
import { useTexture } from "@react-three/drei";
import { DoubleSide } from "three";
import Shelf, { shelfSlots } from "./Shelf";
import { useLanguage } from "../../contexts/LanguageContext"; // Pad gecontroleerd

export default function FruitShelf({ position = [0, 0, 0], mirrored = false }) {
  const { t } = useLanguage();

  const appleTexture = useTexture("/Fruit/apples.jpg");
  const bananaTexture = useTexture("/Fruit/bananas.jpg");
  const orangeTexture = useTexture("/Fruit/oranges.jpg");

  const fruits = [
    appleTexture,
    bananaTexture,
    orangeTexture,
    orangeTexture,
    appleTexture,
    bananaTexture,
  ];

  // Gebruik de keys voor het woordenboek
const fruitKeys = ["appel", "banaan", "sinaasappel", "sinaasappel", "appel", "banaan"];  
  // TODO: remove hardcoded ids
  const fruitIds = [1, 2, 3, 3, 1, 2];

  return (
    <group
      position={position}
      rotation-y={mirrored ? Math.PI : 0} 
    >
      <Shelf />

      {shelfSlots.map((pos, i) => (
        <mesh key={i} name={t(fruitKeys[i])} position={pos} myId={fruitIds[i]}>
          <boxGeometry args={[1.7, 1.1, 0.1]} />
          <meshStandardMaterial
            map={fruits[i % fruits.length]}
            side={DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}