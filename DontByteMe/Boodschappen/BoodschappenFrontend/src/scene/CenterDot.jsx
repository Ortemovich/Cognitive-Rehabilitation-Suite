import React from "react";
import { MdAdd } from "react-icons/md";

//dot for selecting items
const CenterDot = () => {
  return (
    <div style={styles.center}>
      <MdAdd color="white" />
    </div>
  );
};

export default CenterDot;

const styles = {
  center: {
    position: "absolute",
    top: "50%",
    left: "50%",
  },
};
