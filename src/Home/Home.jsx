import React from "react";
import "../components/css/Home.css";
import Header from "./Header";
import TrendingNear from "../components/TrendingNear";
import HowITworks from "../components/HowITworks";
import Something from "../components/Something";
import BrowseCatgy from "../components/BrowseCatgy";
import ButtonOrange from "../components/ButtonOrange";
import Trusted from "../components/Trusted";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="home-container">
      <Header />

      <Something />
      <main className="home-main-conent">
        <BrowseCatgy />
        <TrendingNear />
        <HowITworks />
        <article className="home-got-container">
          <section className="home-got">
            <h1>Got something to trade?</h1>
            <span>
              Turn items you no longer need into cash or a swap. It takes about
              five minutes.
            </span>
          </section>
          <ButtonOrange text="Post your first ad" />
        </article>
      </main>
      <Trusted />
      <Footer />
    </div>
  );
};

export default Home;
