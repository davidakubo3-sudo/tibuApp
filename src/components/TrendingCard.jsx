import React from "react";
import "./css/TrendingCard.css";
import { CiHeart } from "react-icons/ci";
import { CiCamera } from "react-icons/ci";
import phone from "../assets/phone.jpg";

const TrendingCard = () => {
  return (
    <div className="trendingcard-container">
      <article className="trendingcard-img-wrap">
        <img src={phone} alt="" className="trendingcard-img" />
        <aside className="trendincard-like">
          <CiHeart />
        </aside>
        <span>
          <CiCamera /> 4
        </span>
      </article>
      <aside className="trendingcard-content">
        <h1>₦185,000</h1>
        <span>iPhone 13 Pro 128GB</span>
        <p>Unlocked, 91% battery health, charger included</p>
        <div className="trendincard-footer">
          <span>Yaba,Lagos</span>
          <aside className="like-new">
            <p>Used.Like new</p>
          </aside>
        </div>
      </aside>
    </div>
  );
};

export default TrendingCard;
