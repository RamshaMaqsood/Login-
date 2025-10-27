import React, { useState } from "react";
import "./Login.css";
import { FaUser, FaLock, FaEye, FaEyeSlash, FaTimes } from "react-icons/fa";

function Login({ closeModal }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="modal-overlay">
      <div className="alignment">
        <form className="form">

          <span className="close-icon" onClick={closeModal}>
            <FaTimes />
          </span>

          <label htmlFor="name">
            <FaUser /> User Name
          </label>
          <input type="text" name="name" id="name" />

          <label htmlFor="password">
            <FaLock /> Password
          </label>
          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              id="password"
            />
            <span
              className="eye-icon"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEye /> : <FaEyeSlash />}
            </span>
          </div>


          <button type="button" onClick={closeModal}>
            Close
          </button>
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
