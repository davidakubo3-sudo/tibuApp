import React from "react";
import "./css/Something.css";
import { CiCamera } from "react-icons/ci";
import SearchBar from "./SearchBar";

const Something = () => {
  const homeCart = [
    "All",
    "Electronics",
    "Fashion",
    "Home & garden",
    "Vehicles",
    "Services",
  ];

  return (
    <div className="something-container">
      <section className="something-wrapper">
        <h1>Something you need. Something you can trade.</h1>
        <span>Buy, sell and swap with verified people near you.</span>
        <SearchBar />
        <aside className="home-category">
          {homeCart.map((item) => (
            <span>{item}</span>
          ))}
        </aside>
      </section>
    </div>
  );
};

export default Something;

//  <article className="home-search-wrap">
//           <CiCamera className="home-search-icon" />
//           <input
//             type="search"
//             placeholder="What are you looking for?"
//             className="smth-search"
//           />
//         </article>
