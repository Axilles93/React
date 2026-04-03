import Search from "../componentSmall/search/Search";
import "../componentSmall/Header.css";

export default function Header() {
  const handleSearchEvent = (inputValue) => {
    console.log(`bu inputdan gelen valuedir:${inputValue}`);
  };
  return (
    <>
      <header>
        <div className="header_left">
          <div className="logo">
            <img src="image/logo.jpg" alt="" />
          </div>
          <nav>
            <ul>
              <li>Home</li>
              <li>About</li>
              <li>Product</li>
              <li>Service</li>
            </ul>
          </nav>
        </div>
        <div className="header_right">
          <Search handleSearchSerti={handleSearchEvent} />
        </div>
      </header>
    </>
  );
}
