

import { Eth_price_Oracle_abi,
  Eth_price_Oracle_address } from "../contract_abi.js";
// import { run_transaction } from "./transaction_helper.js";


export async function get_current_eth_price(web3){
  const Eth_price_Oracle = _make_token_contract(web3)
  const eth_price = await Eth_price_Oracle.methods.get_eth_price().call()
  console.log({eth_price})
  return eth_price
}

function _make_token_contract(web3) {
  return new web3.eth.Contract(Eth_price_Oracle_abi,Eth_price_Oracle_address);
}
