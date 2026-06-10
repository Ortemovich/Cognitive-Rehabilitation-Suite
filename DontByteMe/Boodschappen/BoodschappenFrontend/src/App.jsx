import "./App.css";
import { Canvas } from "@react-three/fiber";
import { Sky } from "@react-three/drei";
import World from "./scene/World";
import ShoppingCart from "./components/ShoppingCart";
import CenterDot from "./scene/CenterDot";
import ShoppingList from "./components/ShoppingList";
import Blueprint from "./components/Blueprint";
import useBlueprint from "./hooks/useBlueprint";
import { useMemo } from "react";
import { useState, useEffect } from "react";
import { useLanguage } from "./contexts/LanguageContext";
// TODO: move to other file
const LAYOUT_A = [
  "XXXXXXXXX",
  "XFFODDOOX",
  "XffOddOOX",
  "XVVOCCOPX",
  "XvvOccOOX",
  "XMMOWWOOX",
  "XmmOwwOOX",
  "XXXXXXXXX",
];

const LAYOUT_B = [
  "XXXXXXXXX",
  "XDDOVVOOX",
  "XddOvvOOX",
  "XCCOFFOPX",
  "XccOffOOX",
  "XWWOMMOOX",
  "XwwOmmOOX",
  "XXXXXXXXX",
];

const LAYOUT_C = [
  "XXXXXXXXX",
  "XMMODDOOX",
  "XmmOddOOX",
  "XVVOCCOPX", 
  "XvvOccOOX",
  "XFFOWWOOX", 
  "XffOwwOOX",
  "XXXXXXXXX",
];

const LAYOUT_D = [
  "XXXXXXXXX",
  "XWWOFFOOX",
  "XwwOffOOX",
  "XMMODDOPX", 
  "XmmOddOOX",
  "XCCOVVOOX",
  "XccOvvOOX",
  "XXXXXXXXX",
];

const ALL_LEVEL_LAYOUTS = [LAYOUT_A,LAYOUT_B, LAYOUT_C,LAYOUT_D];
// TODO: move to player.jsx
const INITIAL_PLAYER_POS = { row: 4, col: 8 }; // Optionele positie (P)
function App() {
  const { t } = useLanguage(); // Initialiseer de vertaling
  const selectedLayout = useMemo(() => {
    const randomIndex = Math.floor(Math.random() * ALL_LEVEL_LAYOUTS.length);
    return ALL_LEVEL_LAYOUTS[randomIndex];
  }, []);

 // Dit is de "brug": de staat waarin de boodschappenlijst wordt opgeslagen
  const [activeList, setActiveList] = useState([]);
  // Hoevaak boodschappenlijst geopend wordt
  const [finalCheckCount, setFinalCheckCount] = useState(0);

  const [gameStartTime, setGameStartTime] = useState(null);

// Deze functie geven we door aan de ShoppingList
useEffect(() => {
  // Dit vuurt ÉÉN keer af zodra de game start
  if (!gameStartTime) {
    const start = Date.now();
    setGameStartTime(start);
    console.log("De game is gestart op:", start);
  }
}, []);

  const showBlueprint = useBlueprint();
  return (
    <>
      {/* 3D World (Canvas) */}
      <Canvas fog={{ color: "#000", near: 1, far: 50 }}>
        <Sky />
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[10, 10, 10]}
          intensity={1}
          castShadow
          shadow-mapSize={[2048, 2048]}
        />
        <World layout={selectedLayout} playerStartPos={INITIAL_PLAYER_POS} />
      </Canvas>
      {/* overlay items */}
      <ShoppingCart 
      targetList={activeList}
      checkListCount={finalCheckCount}
      startTime={gameStartTime} /> {/* <-- Van main */}
      <ShoppingList 
      onListLoaded={setActiveList}
      onCheckCountChange={setFinalCheckCount}
       />
      <CenterDot />
      {/* TODO: move to components */}
      {/* <Blueprint/> */}
      {!showBlueprint && (
        <div className="blueprint-icon-info">
          <span className="key-hint">M</span>
          <span>{t('blueprint')}</span>
        </div>
      )}
      {showBlueprint && (
        <Blueprint
          layout={selectedLayout} // 2. Geef de layout door aan Blueprint
        />
      )}
    </>
  );
}

export default App;
