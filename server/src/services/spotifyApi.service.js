const { getValidAccessToken } = require('./spotifyToken.service');

async function getCurrentUserProfile() {
    const token = await getValidAccessToken();  

    const response = await fetch('https://api.spotify.com/v1/me', {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });

    return response.json();
}

module.exports = {
    getCurrentUserProfile
};