import React from "react";

function Price({ price }) {
  return (
    <p className="card-text" style={{ fontSize: "1.2rem", color: "#28a745" }}>
      💰 {price} €
    </p>
  );
}

export default Price;
