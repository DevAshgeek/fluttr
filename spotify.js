const spotifyClientId = process.env.SPOTIFY_API_CLIENT_ID;
const spotifyAuthorizeUrl = process.env.SPOTIFY_API_AUTHORIZE_URL;
const spotifyRedirectUri = process.env.SPOTIFY_REDIRECT_URI;

if (!spotifyClientId || !spotifyAuthorizeUrl || !spotifyRedirectUri) {
    throw new Error("Missing required Spotify environment variables");
}

const spotifyScopes = (process.env.SPOTIFY_SCOPES || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

const loginUrl = `${spotifyAuthorizeUrl}?${new URLSearchParams({
    client_id: spotifyClientId,
    response_type: "token",
    redirect_uri: spotifyRedirectUri,
    scope: spotifyScopes.join(" "),
    show_dialog: "true",
}).toString()}`;

console.log("Spotify Scopes:", spotifyScopes);
console.log("Login URL:", loginUrl);

export { spotifyScopes, loginUrl };