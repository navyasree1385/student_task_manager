const mongoose = require("mongoose");

async function connectDatabase() {
  return mongoose.connect(process.env.MONGO_URI);
}

module.exports = connectDatabase;
