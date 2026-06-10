import React, { useEffect } from "react";
import { useTexture } from "@react-three/drei";
import { DoubleSide, RepeatWrapping } from "three";
import FruitShelf from "./Shelves/FruitShelf";
import DairyShelf from "./Shelves/DairyShelf";
import DrinkShelf from "./Shelves/DrinkShelf";
import MeatShelf from "./Shelves/MeatShelf";
import CareShelf from "./Shelves/CareShelf";
import VegShelf from "./Shelves/VegShelf";

export default function Level({ layout }) {
  const wallTexture = useTexture("/Store/wall.jpg");
  const floorTexture = useTexture("/Store/floor.jpg");
  const ceilingTexture = useTexture("/Store/ceiling.jpg");

  const gridWidth = layout[0].length;
  const gridLength = layout.length;
  // factor size of space between shelves
  // 5 = min/size of shelf -> no space between shelves
  const factor = 5;
  //total size
  const floorWidth = gridWidth * factor;
  const floorLength = gridLength * factor;
  // calculate center of grid
  const startX = -floorWidth / 2 + factor / 2;
  const startZ = -floorLength / 2 + factor / 2;
  // Zorgt dat alle textures mooi herhalen
  useEffect(() => {
    if (floorTexture) {
      //repeat on x
      floorTexture.wrapS = RepeatWrapping;
      //repeat on y
      floorTexture.wrapT = RepeatWrapping;
      //amount of repeats
      floorTexture.repeat.set(14, 10);
      floorTexture.needsUpdate = true;
    }

    if (wallTexture) {
      wallTexture.wrapS = RepeatWrapping;
      wallTexture.wrapT = RepeatWrapping;
      wallTexture.repeat.set(5, 2);
      wallTexture.needsUpdate = true;
    }

    if (ceilingTexture) {
      ceilingTexture.wrapS = RepeatWrapping;
      ceilingTexture.wrapT = RepeatWrapping;
      ceilingTexture.repeat.set(14, 10);
      ceilingTexture.needsUpdate = true;
    }
  }, [floorTexture, wallTexture, ceilingTexture]);

  return (
    <group>
      {/* === Floor === */}
      <mesh receiveShadow rotation-x={-Math.PI / 2}>
        <planeGeometry args={[floorWidth, floorLength]} />
        <meshStandardMaterial map={floorTexture} side={DoubleSide} />
      </mesh>

      {/* === CEILING === */}
      <mesh rotation-x={Math.PI / 2} position={[0, 5, 0]}>
        {/* ceiling is above walls (height 5) */}
        <planeGeometry args={[floorWidth, floorLength]} />
        <meshStandardMaterial map={ceilingTexture} side={DoubleSide} />
      </mesh>

      {/* === Generate walls/shelves based on layout === */}
      {layout.map((row, i) =>
        row.split("").map((type, j) => {
          //apply offset
          const x = j * factor + startX;
          const z = i * factor + startZ;

          // Makes lowercase letters into mirrored shelves
          const isMirrored = type === type.toLowerCase() && type !== type.toUpperCase();

          // Returns to uppercase for the switch
          const baseType = type.toUpperCase();

          // go through different types
          switch (baseType) {
            case "X":
              return (
                <mesh key={`wall (${i}, ${j})`} position={[x, 2.5, z]}>
                  {/* width x height x depth */}
                  <boxGeometry args={[factor, 5, factor]} />
                  <meshStandardMaterial map={wallTexture} side={DoubleSide} />
                </mesh>
              );
            case "F":
              return (
                <FruitShelf
                  key={`fruitShelf (${i}, ${j})`}
                  position={[x, 0, z]}
                  mirrored={isMirrored}
                />
              );
            case "D":
              return (
                <DairyShelf
                  key={`dairyShelf (${i}, ${j})`}
                  position={[x, 0, z]}
                  mirrored={isMirrored}
                />
              );
            case "W":
              return (
                <DrinkShelf
                  key={`drinkShelf (${i}, ${j})`}
                  position={[x, 0, z]}
                  mirrored={isMirrored}
                />
              );
            case "V":
              return (
                <VegShelf
                  key={`vegShelf (${i}, ${j})`}
                  position={[x, 0, z]}
                  mirrored={isMirrored}
                />
              );
            case "C":
              return (
                <CareShelf
                  key={`careShelf (${i}, ${j})`}
                  position={[x, 0, z]}
                  mirrored={isMirrored}
                />
              );
            case "M":
              return (
                <MeatShelf
                  key={`meatShelf (${i}, ${j})`}
                  position={[x, 0, z]}
                  mirrored={isMirrored}
                />
              );
          }
          return null;
        })
      )}
    </group>
  );
}
