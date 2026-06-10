import React from "react";
import "./Blueprint.css";
import { useMemo } from "react";
import { useLanguage } from "../contexts/LanguageContext"; // Importeer de hook

const TILE_STYLES = {
  X: "wall",
  O: "floor",
  F: "shelf-f",
  D: "shelf-d",
  W: "shelf-w",
  C: "shelf-c",
  M: "shelf-m",
  V: "shelf-v",
};

// We gebruiken hier keys in plaats van labels
const LegendItems = [
  { key: "cat_fruit", className: "shelf-f" },
  { key: "cat_dairy", className: "shelf-d" },
  { key: "cat_drinks", className: "shelf-w" },
  { key: "cat_care", className: "shelf-c" },
  { key: "cat_meat", className: "shelf-m" },
  { key: "cat_veg", className: "shelf-v" },
];

export default function Blueprint({ layout }) {
  const { t } = useLanguage(); // Initialiseer vertaling

  if (!layout || layout.length === 0) return null;

  const rotatedLayout = useMemo(() => {
    const numRows = layout.length;
    const numCols = layout[0].length;
    let newGrid = [];
    for (let j = 0; j < numCols; j++) {
      let newRow = "";
      for (let i = numRows - 1; i >= 0; i--) {
        newRow += layout[i][j];
      }
      newGrid.push(newRow);
    }
    return newGrid;
  }, [layout]);

  const numRows = rotatedLayout.length;
  const numCols = rotatedLayout[0].length;
  const TILE_SIZE = 25;

  const containerStyle = {
    display: "grid",
    gridTemplateColumns: `repeat(${numCols}, ${TILE_SIZE}px)`,
    gridTemplateRows: `repeat(${numRows}, ${TILE_SIZE}px)`,
    gap: "1px",
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    padding: "5px",
    border: "2px solid white",
    borderRadius: "8px",
    width: "fit-content",
    height: "fit-content"
  };

  const overlayWrapperStyle = {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    zIndex: 999,
    display: "flex",
    gap: "15px",
    alignItems: "flex-start",
  };

  return (
    <div className="blueprint-wrapper" style={overlayWrapperStyle}>
      <div className="blueprint-container" style={containerStyle}>
        {rotatedLayout.map((rowString, i) =>
          rowString.split("").map((tileType, j) => {
            const typeKey = tileType.toUpperCase();
            let styleClass = TILE_STYLES[typeKey] || "floor";
            return <div key={`rot-${i}-${j}`} className={`tile ${styleClass}`} />;
          })
        )}
      </div>

      <div className="blueprint-legend">
        {LegendItems.map((item) => (
          <div key={item.key} className="legend-item">
            <span className={`legend-swatch ${item.className}`}></span>
            {/* Hier wordt de categorie vertaald */}
            <span className="legend-label">{t(item.key)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}