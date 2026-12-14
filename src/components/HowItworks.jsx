import React from "react";
import "./css/HowITworks.css";
import Howitworkcard from "./Howitworkcard";

const HowITworks = () => {
  return (
    <div className="how-itwork-container">
      <h1 className="how-itwork-title">How TiBu works</h1>
      <section className="how-itwork-card-wrap">
        <Howitworkcard />
        <Howitworkcard />
        <Howitworkcard />
      </section>
    </div>
  );
};

export default HowITworks;
