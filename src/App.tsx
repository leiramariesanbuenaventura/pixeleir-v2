import { useState } from "react";
import reactLogo from "./assets/react.svg";
import "./App.css";

import { Cards } from "./components/elements/Cards";

function App() {

  return (
    <div className="App">
      {/* First Section Component */}
      <section className="hero-section w-fit h-fit flex justify-center items-center">
        <Cards
          img="https://via.placeholder.com/300"
          imgAlt="Vacation Image"
          eyebrow="Summer Special"
          title="Tropical Paradise"
          pricing="$1,299"
          url="#"
        />
      </section>
    </div>
  );
}

export default App;
