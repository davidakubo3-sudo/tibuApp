import React from "react";
import "./css/ButtonOrange.css";
import { FiPlus } from "react-icons/fi";

const ButtonOrange = (props) => {
  return (
    <button className="orange-btn">
      <FiPlus className="plus" />
      {props.text}
    </button>
  );
};

export default ButtonOrange;
