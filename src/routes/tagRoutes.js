const express = require('express');
const { createPost } = require('../controllers/tagController');
const router = express.Router();

router.get('/test', (req,res) => {
    res.json({ message: "Tag route working" });
});

router.post('/posts', createPost)

module.exports = router;