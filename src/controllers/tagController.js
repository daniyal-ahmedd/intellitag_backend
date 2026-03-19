const { insertPost } =require('../db/db');
const { get } = require('../routes/tagRoutes');
const { getTagsFromML } = require('../services/taggingService');

async function createPost(req, res) {
    const {content} =req.body;

    if(!content) {
        return res.status(400).json({error: "Content is required"});
    }

    try{
        const postID= await insertPost(content)
        const tags = await getTagsFromML(content);
        res.json({
            postID,
            content,
            tags
        })
    } catch (error) {
        console.error(error);
        res.status(500).json({error: error.message});
    }
}

module.exports = {createPost};