import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMYAuth } from "../../../hooks/AuthContext";
import { loginPost } from "../../../api/authService";

const Login = () => {
  const { getCourseAll, teacherGetAll } = useMYAuth();
  useEffect(() => {
    const fetchGetAll = async () => {
      await getCourseAll();
      await teacherGetAll();
    };
    fetchGetAll();
  }, []);
  const { handleClose, loginContext, setShow } = useMYAuth(); //fromu baglayir
  const navigate = useNavigate();
  const initialState = { email: "", password: "" };
  const [formData, setFormData] = useState(initialState);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("basildi");
    try {
      const data = await loginPost(formData);
      console.log(data);
      setFormData(initialState);
      loginContext(data);
      navigate("/");
      ///render nece
      // setShow(null);
    } catch (error) {
      console.log(error.message);
    }
  };
  return (
    <div className="loginDiv">
      <div className="loginRight">
        <h3>Login</h3>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Email</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="Email daxil edin"
            />
          </div>

          <div>
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Şifrəni daxil et"
            />
          </div>
          <button className="btnLogin">Daxil ol</button>
          <div className="footerLog">
            <Link to="/register">Register</Link>
            <p className="closeBtn" onClick={handleClose}>
              X
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
