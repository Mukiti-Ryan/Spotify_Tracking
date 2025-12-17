const express = require('express');
const { getCurrentUserProfile } = require('../services/spotifyApi.service');

const router = express.Router();

router.get('/api/me', async (req, res, next) => {
    try {
        const profile = await getCurrentUserProfile();
        res.json(profile);
    } catch (err) {
        next(err);
    }
});

module.exports = router;