const express = require('express');
const crypto = require('crypto');
const {
    getAuthUrl,
    exchangeCodeForToken,
} = require('../services/spotifyAuth.service');

const router = express.Router();

router.get('/login', (req, res) => {
    const state = crypto.randomBytes(16).toString('hex');
    const authUrl = getAuthUrl(state);
    res.redirect(authUrl);
});

router.get('/callback', async (req, res, next) => {
    try {
        const { code } = req.query;

        if (!code) {
            throw new Error('Authorization code missing');
        }

        const tokenData = await exchangeCodeForToken(code);

        // Temporary (Phase 1.1 only)
        // Store in memory for now
        global.spotifyTokens = {
            accessToken: tokenData.access_token,
            refreshToken: tokenData.refresh_token,
            expiresAt: Date.now() + tokenData.expires_in * 1000
        };

        res.redirect('/');
    } catch (err) {
        next(err);
    }
});

module.exports = router;