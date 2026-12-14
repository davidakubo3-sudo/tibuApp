import React from "react";
import "./css/Trusted.css";
import { MdOutlineVerifiedUser } from "react-icons/md";

const Trusted = () => {
  return (
    <div className="trusted-container">
      <MdOutlineVerifiedUser className="trusted-icon" />
      <p>Trusted and verified sellers by NIN</p>
    </div>
  );
};

export default Trusted;
