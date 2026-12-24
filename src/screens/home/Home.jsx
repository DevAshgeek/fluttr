import React from "react";
import "./Home.css";
import { Routes, Route, useNavigate } from "react-router-dom";
import Player from "../player/Player";
import Library from "../library/Library";
import Favourites from "../favourites/Favourites";
import Trending from "../trending/Trending";
import Settings from "../settings/Settings";
import Sidebar from "../../components/sidebar/Sidebar";

const Home = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("fluttr-auth");
    localStorage.removeItem("fluttr-user");
    window.dispatchEvent(new Event("fluttr-auth-change"));
    navigate("/login", { replace: true });
  };

  return (
    <div className="home-container">
      <Sidebar onLogout={handleLogout} />
      <main className="screen">
        <Routes>
          <Route path="/" element={<Library />} />
          <Route path="/player" element={<Player />} />
          <Route path="/favorites" element={<Favourites />} />
          <Route path="/trending" element={<Trending />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
    </div>
  );
};

export default Home;
