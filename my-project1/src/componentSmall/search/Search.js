import React from "react";
import "../search/Search.css";

const Search = (props) => {
  let handleSearch = (value) => {
    props.handleSearchSerti(value);
  };

  return (
    <div className="search">
      <input type="text" id="search" placeholder="məlumat daxil et" />
      <button
        onClick={() => {
          handleSearch(document.getElementById("search").value);
          document.getElementById("search").value = "";
        }}
      >
        Search
      </button>
    </div>
  );
};

export default Search;
