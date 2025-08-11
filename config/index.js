const env = process.env.CHAIN_ENV || 'testnet';
const chainConfig = require(`./chains.${env}.js`);
module.exports = { chainConfig };
