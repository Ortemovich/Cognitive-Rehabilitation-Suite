import React from "react";
import cent1 from "/Money/1cent.svg";
import cent2 from "/Money/2cent.svg";
import cent5 from "/Money/5cent.svg";
import cent10 from "/Money/10cent.svg";
import cent20 from "/Money/20cent.svg";
import cent50 from "/Money/50cent.svg";
import euro1 from "/Money/1euro.svg";
import euro2 from "/Money/2euro.svg";
import euro5 from "/Money/5euro.svg";
import euro10 from "/Money/10euro.svg";
import euro20 from "/Money/20euro.svg";
import euro50 from "/Money/50euro.svg";
import euro100 from "/Money/100euro.svg";
import euro200 from "/Money/200euro.svg";

import {
  IoMdArrowDropleftCircle,
  IoMdArrowDroprightCircle,
} from "react-icons/io";
import { useLanguage } from "../contexts/LanguageContext"; // Importeer de hook

const Cash = ({ src, count, max, onAdd, onRemove }) => {
  const { t } = useLanguage(); // Initialiseer vertaling

  const images = {
    cent1, cent2, cent5, cent10, cent20, cent50,
    euro1, euro2, euro5, euro10, euro20, euro50, euro100, euro200,
  };

  return (
    <div style={styles.container}>
      <img 
        src={images[src]} 
        height={100} 
        style={{ opacity: max === 0 ? 0.3 : 1, transition: '0.3s' }} 
        alt={src}
      />
      
      <div style={styles.availability}>
        {/* We vervangen de hardcoded tekst door de t() functie */}
        {count} {t('cash_used').replace('{max}', max)}
      </div>

      <div style={styles.counter}>
        <IoMdArrowDropleftCircle
          size={50}
          style={{ 
            cursor: count > 0 ? "pointer" : "default", 
            color: count > 0 ? "#2196F3" : "#ccc" 
          }}
          onClick={onRemove}
        />
        <div style={styles.countText}>{count}</div>
        <IoMdArrowDroprightCircle
          size={50}
          style={{ 
            cursor: count < max ? "pointer" : "default", 
            color: count < max ? "#2196F3" : "#ccc" 
          }}
          onClick={onAdd}
        />
      </div>
    </div>
  );
};

// ... styles blijven hetzelfde ...
const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    margin: "15px",
    padding: "10px",
    border: "3px solid #eee",
    borderRadius: "10px"
  },
  availability: {
    fontSize: "12px",
    color: "#666",
    marginTop: "5px"
  },
  counter: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: "10px",
  },
  countText: {
    fontSize: "24px",
    fontWeight: "bold",
    margin: "0 15px",
    minWidth: "30px",
    textAlign: "center"
  }
};

export default Cash;