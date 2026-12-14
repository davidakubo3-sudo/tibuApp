import React from "react";
import "./css/SearchBar.css";

import { LuSearch } from "react-icons/lu";

const SearchBar = () => {
  return (
    <div className="seachbar">
      <article className="home-search-wrap">
        <LuSearch className="home-search-icon" />
        <input
          type="search"
          placeholder="What are you looking for?"
          className="smth-search"
        />
      </article>
    </div>
  );
};

export default SearchBar;
