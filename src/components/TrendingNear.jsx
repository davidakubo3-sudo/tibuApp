import React from "react";
import "./css/TrendingNear.css";
import Trendingcards from "./Trendingcards";

const TrendingNear = () => {
  return (
    <main className="trending-near-container">
      <section className="trending-near-header">
        <h1>Trending Near You</h1>
        <span>See More</span>
      </section>
      <Trendingcards />
      <Trendingcards />
    </main>
  );
};

export default TrendingNear;
