const dns = require('node:dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const mongoose = require("mongoose");
require("dotenv").config();

mongoose
  .connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/vsk_institutions")
  .then(() => {
    const isAtlas = process.env.MONGODB_URI ? "Atlas (Cloud)" : "Local";
    console.log(`✅ Connected to MongoDB ${isAtlas} successfully!`);
  })
  .catch((err) => {
    const isAtlas = process.env.MONGODB_URI ? "Atlas (Cloud)" : "Local";
    console.error(`❌ MongoDB ${isAtlas} connection error:`, err);
  });

module.exports = mongoose.connection; 