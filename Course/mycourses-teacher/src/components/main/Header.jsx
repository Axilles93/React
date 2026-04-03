import { Link } from "react-router-dom";
import Button from "../../reausable/Button";
import "./Header.css";
import headerImg from "../../assets/image/headerLogo.png";
import Register from "../navbar/register/Register";
import Login from "../navbar/login/Login";
import { useMYAuth } from "../../hooks/AuthContext";
import Logout from "../navbar/admin/Logout";

const Header = () => {
  const { handleLogBtnShow, handleRegBtnShow, show, token } = useMYAuth();

  const showForm = () => {
    switch (show) {
      case "register":
        return <Register />;
      case "login":
        return <Login />;
      default:
        return null;
    }
  };

  return (
    <header>
      <div className="header_log">
        <img src={headerImg} alt="" />
      </div>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>

          <li>
            <Link to="/courses">Courses</Link>
          </li>
          <li>
            <Link to="/teachers">Teachers</Link>
          </li>
          <li>
            <Link to="/admin">Admin</Link>
          </li>
        </ul>
      </nav>
      <div className="headerRight">
        {token ? (
          <Logout handclickBtn={handleLogBtnShow} />
        ) : (
          <Button content={"Login"} handclickBtn={handleLogBtnShow} />
        )}

        <Button content={"Register"} handclickBtn={handleRegBtnShow} />
      </div>
      {/* Əgər show register beraberdir-dursa, Register,show login beraberdirse log komponentini göstər */}
      {/* {show === "register" ? <Register /> : show === "login" ? <Login /> : null} */}
      {showForm()}
    </header>
  );
};

export default Header;
