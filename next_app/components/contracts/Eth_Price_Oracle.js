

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


export function NEW_ETH_PRICE_EVENT_INIT({web3, dispatch}) {
  const {ws_web3} = web3
  const WS_Eth_Price_Oracle = _make_token_contract(ws_web3);
  WS_Eth_Price_Oracle.events.NEW_ETH_PRICE({
    fromBlock:'latest', toBlock:'latest'
  })
  .once('data', (event_data)=> (dispatch)=> handle_eth_data({event_data, dispatch}))
  .on('changed', (event_changed)=> console.log({event_changed}))
  .on('error', (error)=> console.log({error}))

}

function handle_eth_data({event_data, dispatch}){
  console.log('DID THIS REALLY WORK?')

}