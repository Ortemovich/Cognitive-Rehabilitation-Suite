import React from "react";
import Player from "./Player";
import Level from "./Level";

export default function World({ layout }) {
 

  return (
    <group>
      <Level layout={layout} />
      <Player layout={layout} />
    </group>
  );
}
