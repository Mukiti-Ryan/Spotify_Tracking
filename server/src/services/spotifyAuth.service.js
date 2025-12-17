const querystring = require('querystring');
const { env } = require('../config');

const SPOTIFY_AUTH_URL = 'https://accounts.spotify.com/authorize';
const SPOTIFY_TOKEN_URL = 'https://accounts.spotify.com/api/token';

const SCOPES = [
    'user-read-private',
    'user-read-email',
    'user-read-recently-played',
    'user-read-currently-playing',
].join(' ');

function getAuthUrl(state) {
    return `${SPOTIFY_AUTH_URL}?${querystring.stringify({
        response_type: 'code',
        client_id: env.spotify.clientId,
        scope: SCOPES,
        redirect_uri: env.spotify.redirectUri,
        state
    })}`;
}

async function exchangeCodeForToken(code) {
    const response = await fetch(SPOTIFY_TOKEN_URL, {
        method: 'POST',
        headers: {
            "Authorization": `Basic  ${Buffer.from(`${env.spotify.clientId}:${env.spotify.clientSecret}`).toString('base64')}`,
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: querystring.stringify({
            grant_type: 'authorization_code',
            code,
            redirect_uri: env.spotify.redirectUri
        })
    });

    return response.json();
}

async function refreshAccessToken(refreshToken) {
    const response = await fetch(SPOTIFY_TOKEN_URL, {
        method: 'POST',
        headers: {
            "Authorization": `Basic  ${Buffer.from(`${env.spotify.clientId}:${env.spotify.clientSecret}`).toString('base64')}`,
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: querystring.stringify({
            grant_type: 'refresh_token',
            refresh_token: refreshToken
        })
    });

    return response.json();
}

module.exports = {
    getAuthUrl,
    exchangeCodeForToken,
    refreshAccessToken
};