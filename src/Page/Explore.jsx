import React from "react";
import "../components/css/Explore.css";
import Header from "../Home/Header";
import Find from "../components/Find";
import Trusted from "../components/Trusted";
import Footer from "../components/Footer";

const Explore = () => {
  return (
    <>
      <Header />
      <Find />
      <main className="explore-main-container"></main>
      <Trusted />
      <Footer />
    </>
  );
};

export default Explore;
