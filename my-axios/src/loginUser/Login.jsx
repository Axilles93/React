import React, { useState } from "react";
import "../loginUser/Form.css";

const Login = ({ onLogin }) => {
  // onLogin props-unu obyekt kimi alırıq
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  console.log(email);
  console.log(password);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("basildi");
    // appa göndəririk
    onLogin(email); // onLogin funksiyasını düzgün çağırırıq
  };

  return (
    <div className="formdiv">
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="emailValue">Email</label>
          <input
            type="email"
            id="emailValue"
            name="emailValue"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="passwordValue">Parol</label>
          <input
            type="password"
            id="passwordValue"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div>
          <button type="submit" id="btnLogin">
            Login ol
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;
