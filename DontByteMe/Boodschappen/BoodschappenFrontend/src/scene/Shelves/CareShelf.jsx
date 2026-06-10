import React from "react";
import { useTexture } from "@react-three/drei";
import { DoubleSide } from "three";
import Shelf, { shelfSlots } from "./Shelf";
import { useLanguage } from "../../contexts/LanguageContext";

export default function CareShelf({ position = [0, 0, 0], mirrored = false }) {
  const { t } = useLanguage(); // Gebruik de hook

  const tpTexture = useTexture("/Care/toiletpaper.jpg");
  const soapTexture = useTexture("/Care/soap.jpg");
  const toothpasteTexture = useTexture("/Care/toothpaste.jpg");

  const careProducts = [
    tpTexture,
    soapTexture,
    toothpasteTexture,
    toothpasteTexture,
    tpTexture,
    soapTexture,
  ];

  // We gebruiken nu de keys in plaats van hardcoded namen
const careKeys = [
    "toilet_papier", 
    "zeep", 
    "tandpasta", 
    "tandpasta", 
    "toilet_papier", 
    "zeep"
  ];  
  const careIds = [10, 11, 12, 12, 10, 11];

  return (
    <group position={position} rotation-y={mirrored ? Math.PI : 0}>
      <Shelf />

      {shelfSlots.map((pos, i) => (
        <mesh 
          key={i} 
          name={(careKeys[i])} // Hier wordt de vertaling toegepast
          position={pos} 
          myId={careIds[i]}
        >
          <boxGeometry args={[1.7, 1.1, 0.1]} />
          <meshStandardMaterial
            map={careProducts[i % careProducts.length]}
            side={DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}