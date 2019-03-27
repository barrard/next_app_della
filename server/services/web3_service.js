require("dotenv").config({ path: `${__dirname}/./../../.env` });

const Web3 = require("web3");

const INFURA_KEY = process.env.INFURA_KEY;
const BLOCKCHAIN_NETWORK = process.env.BLOCKCHAIN_NETWORK;
const node_env = process.env.NODE_ENV;
const production = node_env !== "production";
logger.log({ production });
const protocol = production ? "https" : "http";
const blockchain_host = production
  ? `${BLOCKCHAIN_NETWORK}.infura.io/v3/${INFURA_KEY}`
  : // ? `${BLOCKCHAIN_NETWORK}.infura.io/v3/9ae38af7e81f42459059c6af302327e8`
    `192.168.0.12:8545`;
const web3 = new Web3(
  new Web3.providers.HttpProvider(`${protocol}://${blockchain_host}`)
);
const wss_web3 = production
  ? new Web3(
      new Web3.providers.WebsocketProvider(
        `wss://${BLOCKCHAIN_NETWORK}.infura.io/ws/v3/9ae38af7e81f42459059c6af302327e8`
      )
    )
  : new Web3(new Web3.providers.WebsocketProvider(`ws://${blockchain_host}`));

console.log(`${protocol}://${blockchain_host}`);
console.log(`${protocol}://${blockchain_host}`);
console.log(`${protocol}://${blockchain_host}`);


module.exports = {
  web3,
  wss_web3
};
