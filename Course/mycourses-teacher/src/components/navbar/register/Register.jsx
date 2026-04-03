import React, { useEffect, useState } from "react";
import "../register/Register.css";
import { Link } from "react-router-dom";
import { registerPost, userList } from "../../../api/authService";
import "../login/Login.css";
import { useMYAuth } from "../../../hooks/AuthContext";

const Register = () => {
  const { handleClose } = useMYAuth();

  const initialState = {
    name: "",
    surname: "",
    email: "",
    password: "",
    role: "user",
  };
  const [formData, setFormData] = useState(initialState);

  const handleSubmit = async (e) => {
    e.preventDefault();

    let dt = await registerPost(formData);
    console.log(dt.user);
    setFormData(initialState);
  };
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  return (
    <div className="registerDiv">
      <div className="regRight">
        <h3>Create an account</h3>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Name</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Ad daxil edin"
            />
          </div>

          <div>
            <label>Surname</label>
            <input
              type="text"
              name="surname"
              required
              value={formData.surname}
              onChange={handleChange}
              placeholder="Soyad daxil edin"
            />
          </div>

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
            <label htmlFor="role">Role</label>
            <select
              name="role"
              id="role"
              value={formData.role}
              onChange={handleChange}
              required
            >
              <option value="admin">Admin</option>
              <option value="user">User</option>
            </select>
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
          <button className="btnReg">Qeydiyyatdan keç</button>
          <div className="footerRef">
            <Link to="/login">Login</Link>
            <p className="closeBtn" onClick={handleClose}>
              X
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
