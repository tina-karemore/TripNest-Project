require("dotenv").config();

const ingestDocuments = require("./chatbot/services/ingestionService");

ingestDocuments();