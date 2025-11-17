const mongoose = require("mongoose");

const  getEnvVar  = require("../utils/getEnvVar");

const initMongoDB = async () => {
  try {
    const DB_HOST = getEnvVar("DB_HOST");

    await mongoose.connect(DB_HOST);
  } catch (error) {
    throw error;
  }
};

module.exports = initMongoDB