require("dotenv").config();

const getEnvVar = (name, defaultValue) => {
  const value = process.env[name];
// console.log(process.env)
  if (value) return value;

  if (defaultValue) return defaultValue;

  throw Error(`Missing process.env['${name}']`);
};

module.exports = getEnvVar