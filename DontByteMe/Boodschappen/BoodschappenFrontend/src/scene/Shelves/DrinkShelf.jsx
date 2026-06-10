import React from "react";
import { useTexture } from "@react-three/drei";
import { DoubleSide } from "three";
import Shelf, { shelfSlots } from "./Shelf";
import { useLanguage } from "../../contexts/LanguageContext"; // Pad gefixed naar jouw structuur

export default function DrinkShelf({ position = [0, 0, 0], mirrored = false }) {
  const { t } = useLanguage();

  const waterTexture = useTexture("/Drinks/water.jpeg");
  const colaTexture = useTexture("/Drinks/cola.jpg");
  const beerTexture = useTexture("/Drinks/beer.jpg");

  const drinks = [
    waterTexture,
    colaTexture,
    beerTexture,
    beerTexture,
    waterTexture,
    colaTexture,
  ];

  // Keys voor het woordenboek
  const drinkKeys = ["water", "cola", "bier", "bier", "water", "cola"];
  
  // TODO: remove hardcoded ids
  const drinkIds = [5, 4, 6, 6, 5, 4];

  return (
    <group position={position} rotation-y={mirrored ? Math.PI : 0}>
      <Shelf />
      {shelfSlots.map((pos, i) => (
        <mesh key={i} name={t(drinkKeys[i])} position={pos} myId={drinkIds[i]}>
          <boxGeometry args={[1.7, 1.1, 0.1]} />
          <meshStandardMaterial
            map={drinks[i % drinks.length]}
            side={DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}