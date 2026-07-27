const axios = require("axios");

const chroma = axios.create({
    baseURL: process.env.CHROMA_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

module.exports = chroma;