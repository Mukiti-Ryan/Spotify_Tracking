const {refreshAccessToken} = require('./spotifyAuth.service');

async function getValidAccessToken() {
    const tokens = global.spotifyTokens;

    if (!tokens) {
        throw new Error("User not authenticated");
    }

    if (Date.now() >= tokens.expiresAt) {
        return tokens.accessToken;
    }

    const refreshed = await refreshAccessToken(tokens.refreshToken);

    tokens.accessToken = refreshed.access_token;
    tokens.expiresAt = Date.now() + refreshed.expires_in * 1000;

    return tokens.accessToken;
}

module.exports = {
    getValidAccessToken
};