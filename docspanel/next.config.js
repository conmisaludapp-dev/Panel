const config = require(`./config.${process.env.NODE_ENV || 'default'}`);

module.exports = {
  env: {
    USE_AUTH: config.useAuth,
    // otras variables de entorno
  },
  // otras configuraciones de Next.js
};