import React from "react";
import "./Home.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Player from "../player/Player";
import Library from "../library/Library";

const Home = () => {
  return (
    <Router>
      <div className="home-container">
        <Routes>
          <Route path="/player" element={<Player />} />
          <Route path="/" element={<Library />} />
        </Routes>
      </div>
    </Router>
  );
};

export default Home;
