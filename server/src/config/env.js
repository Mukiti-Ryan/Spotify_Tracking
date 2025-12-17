require("dotenv").config();

const requiredVars = [
  'SPOTIFY_CLIENT_ID',
  'SPOTIFY_CLIENT_SECRET',
  'SPOTIFY_REDIRECT_URI'
];

console.log("Loaded environment variables from server/.env");

requiredVars.forEach((key) => {
    if (!process.env[key]) {
        throw new Error(`Missing environment variable ${key} `);
    }
});

module.exports = {
    port: process.env.PORT || 3000,
    spotify: {
        clientId: process.env.SPOTIFY_CLIENT_ID,
        clientSecret: process.env.SPOTIFY_CLIENT_SECRET,
        redirectUri: process.env.SPOTIFY_REDIRECT_URI
    }
};