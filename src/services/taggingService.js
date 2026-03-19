const axios = require('axios');
const { text } = require('express');

const TAGGING_SERVICE_URL = process.env.TAGGING_SERVICE_URL || 'http://127.0.0.1:8000';
async function getTagsFromML(content){
    try {
        const response = await axios.post(`${TAGGING_SERVICE_URL}/tags/recommend`, {
            text: content
        });

        return response.data.tags;
    }
    catch (error){
        console.log("Error calling tagging service: ",error.message);
        throw new Error("Taggin Service Failed");
    }
}

module.exports={ getTagsFromML}