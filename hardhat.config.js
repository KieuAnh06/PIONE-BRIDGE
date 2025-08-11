require("@nomiclabs/hardhat-waffle");
require('dotenv').config();
const { chainConfig } = require('./config');

module.exports = {
  solidity: "0.8.20",
  networks: {
    testnet: {
      url: chainConfig.source.rpc,
      accounts: [process.env.PRIVATE_KEY]
    }
  }
};
