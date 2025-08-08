// src/App.js
import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";

function App() {
  const firstName = "Ahmed";

  // Liste des produits intégrée directement ici
  const products = [
    {
      name: "Casque Bluetooth",
      price: 59.99,
      description: "Casque sans fil avec réduction de bruit active.",
      image: "https://m.media-amazon.com/images/I/71bCpwFBz0L.jpg"
    },
    {
      name: "Clavier Mécanique",
      price: 89.00,
      description: "Clavier RGB avec switches Cherry MX.",
      image: "https://m.media-amazon.com/images/I/61HYvyGwvKL.jpg"
    },
    {
      name: "Souris Gamer",
      price: 45.49,
      description: "Souris ergonomique avec capteur haute précision.",
      image: "https://maxesport.gg/medias/2025/03/Razer-Basilisk-V3-Pro-IRL-310x310.webp"
    },
    {
      name: "Écran 27 pouces",
      price: 199.99,
      description: "Écran IPS Full HD avec faible latence.",
      image: "https://medias4.ubaldi.com/visuels/7859316/cc_G2770HSB1-1f5fc3be9c-43.jpg"
    }
  ];

  return (
    <div className="container my-5">
      <div className="row row-cols-1 row-cols-md-2 g-4">
        {products.map((product, index) => (
          <div className="col" key={index}>
            <div className="card h-100 shadow">
              <Image image={product.image} />
              <div className="card-body text-center">
                <Name name={product.name} />
                <Price price={product.price} />
                <Description description={product.description} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-4">
        <h4>{firstName ? `👋 Hello, ${firstName}!` : "👋 Hello, there!"}</h4>
        {firstName && (
          <img
            src="https://media.giphy.com/media/3oKIPwoeGErMmaI43C/giphy.gif"
            alt="welcome"
            width="100"
            className="mt-2"
          />
        )}
      </div>
    </div>
  );
}

export default App;
