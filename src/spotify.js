const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

export async function searchSpotifyTracks(query) {
  const response = await fetch(
    `${API_BASE}/api/spotify/search?q=${encodeURIComponent(query)}`,
  );
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Spotify search failed");
  return data.tracks;
}

export function getSpotifyEmbedUrl(trackId) {
  return `https://open.spotify.com/embed/track/${encodeURIComponent(trackId)}`;
}
