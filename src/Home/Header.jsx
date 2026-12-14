import React from "react";
import "../components/css/Header.css";
import ButtonGeen from "../components/ButtonGeen";
import ButtonOrange from "../components/ButtonOrange";

const Header = () => {
  return (
    <header>
      <div className="header-container">
        <section className="home-left-nav">
          <img src={""} alt="" className="header-logo" />
        </section>
        <nav className="home-right-nav">
          <ButtonGeen className="home-header-btn" text="Log in" />
          <ButtonGeen className="home-header-btn2" text="Sign up" />
          <ButtonOrange text="Sell an item" />
        </nav>
      </div>
    </header>
  );
};

export default Header;
