import React, { useState } from "react";
import { getSpotifyEmbedUrl, searchSpotifyTracks } from "../../spotify";

export default function Library() {
  const [query, setQuery] = useState("");
  const [tracks, setTracks] = useState([]);
  const [selectedTrack, setSelectedTrack] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const search = async (event) => {
    event.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setError("");
    try {
      setTracks(await searchSpotifyTracks(query.trim()));
    } catch (searchError) {
      setError(searchError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <h1>Find music</h1>
      <form onSubmit={search}>
        <label htmlFor="spotify-search">Search Spotify</label>{" "}
        <input id="spotify-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Song or artist" />{" "}
        <button type="submit" disabled={loading || !query.trim()}>{loading ? "Searching..." : "Search"}</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <ul>
        {tracks.map((track) => (
          <li key={track.id}>
            <button type="button" onClick={() => setSelectedTrack(track)}>
              {track.name} - {track.artists.join(", ")}
            </button>
          </li>
        ))}
      </ul>
      {selectedTrack && (
        <section aria-label="Spotify player">
          <h2>Now playing: {selectedTrack.name}</h2>
          <iframe
            title={`Play ${selectedTrack.name} on Spotify`}
            src={getSpotifyEmbedUrl(selectedTrack.id)}
            width="100%"
            height="152"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </section>
      )}
    </section>
  );
}
