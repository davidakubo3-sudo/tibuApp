import React from "react";
import "./css/Howitworkcard.css";
import { CiCamera } from "react-icons/ci";

const Howitworkcard = () => {
  return (
    <div className="howitworkcard-container">
      <article className="how-icon">
        <CiCamera />
      </article>
      <h1>Post in minutes</h1>
      <p>
        Add photos, a price and a short description. Your listing goes live
        after a quick check.
      </p>
    </div>
  );
};

export default Howitworkcard;
