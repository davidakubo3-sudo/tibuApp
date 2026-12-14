import React from "react";
import "./css/BrowseCatgy.css";
import BrowseCard from "./BrowseCard";
import { CiCamera } from "react-icons/ci";
import { FiHome } from "react-icons/fi";
import { PiShoppingBagOpen } from "react-icons/pi";
import { SlLocationPin } from "react-icons/sl";
import { TbMessageCircle } from "react-icons/tb";
import { BsPerson } from "react-icons/bs";
import { LuTag } from "react-icons/lu";
import { CiHeart } from "react-icons/ci";
const BrowseCatgy = () => {
  return (
    <div className=" home-browse-container">
      <section className=" home-browse-header">
        <h1>Browse categories</h1>
        <span>View all</span>
      </section>

      <aside className="browsecards-container">
        <BrowseCard icon={<CiCamera />} txt="Electronics" />
        <BrowseCard icon={<PiShoppingBagOpen />} txt="Fashion" />
        <BrowseCard icon={<FiHome />} txt="Home and Garden" />
        <BrowseCard icon={<SlLocationPin />} txt="Location" />
      </aside>
      <aside className="browsecards-container">
        <BrowseCard icon={<TbMessageCircle />} txt="Service" />
        <BrowseCard icon={<BsPerson />} txt="Jobs" />
        <BrowseCard icon={<LuTag />} txt="Swap deals" />
        <BrowseCard icon={<CiHeart />} txt="Free items" />
      </aside>
    </div>
  );
};

export default BrowseCatgy;
