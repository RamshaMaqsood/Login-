import React, { useState } from "react";
import Login from "./Login";
import "./Home.css";

function Home() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="home-container">
      <h1>Welcome to My Website</h1>
      <button className="login-btn" onClick={() => setShowModal(true)}>
        Login
      </button>

      {showModal && <Login closeModal={() => setShowModal(false)} />}

    </div>
  );
}

export default Home;
