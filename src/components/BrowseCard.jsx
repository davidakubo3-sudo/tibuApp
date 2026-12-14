import React from "react";
import "./css/BrowseCard.css";

import { MdOutlineKeyboardArrowRight } from "react-icons/md";

const BrowseCard = (props) => {
  return (
    <div className="browsecard-container">
      <section className="browsecard-icon">{props.icon}</section>
      <span>{props.txt}</span>
      <MdOutlineKeyboardArrowRight />
    </div>
  );
};

export default BrowseCard;
