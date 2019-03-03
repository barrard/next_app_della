require("dotenv").load();

const Web3 = require('web3');

const INFURA_KEY = process.env.INFURA_KEY;
const BLOCKCHAIN_NETWORK = process.env.BLOCKCHAIN_NETWORK;
const node_env = process.env.NODE_ENV
const protocol = node_env === "production"
  ? 'https': 'http'
const blockchain_host = node_env === "production"
  ? `${BLOCKCHAIN_NETWORK}.infura.io/${INFURA_KEY}`
  : `localhost:8545`
const web3 = new Web3(
  new Web3.providers.HttpProvider(
    `${protocol}://${blockchain_host}`
  )
);

module.exports = {
  web3,
  
}