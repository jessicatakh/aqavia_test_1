import React from "react";

export default function Buttons({ onColorChange }) {
  const colors = [
    "#9188C2FF",
    "#AA6F6FFF",
    "#4ecdc4",
    "#D4C477FF",
    "#367E89FF"
  ];

  return (
    <div style={{margin: "15px 0"}}>
      {colors.map((c) => (
        <button
          key={c}
          onClick={() => onColorChange(c)}
          style={{
            background: c,
            border: "none",
            width: 40,
            height: 40,
            marginRight: 10,
            borderRadius: "50%",
            cursor: "pointer"
          }}
        ></button>
      ))}
    </div>
  );
}
