import React from "react";
import spotifyIcon from "../../assets/spotify.png";
import "./SpotifyIcon.css";

export function SpotifyIcon({ className = "spotify-icon" }) {
  return (
    <span className={className} aria-label="Spotify">
      <img
        src={spotifyIcon}
        alt="Spotify"
        className={`${className}-img`}
        width="46"
        height="46"
      />
    </span>
  );
}
