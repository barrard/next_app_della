import { Della_Stable_Token_abi,
  Della_Stable_Token_address } from "../contract_abi.js";
import { run_transaction } from "./transaction_helper.js";

export async function dst_balance_of(  web3, address) {
  // console.log({token_address, address})

  const token = _make_token_contract(web3);
  try {
    console.log(`Get DST balance of ${address}`)
    let bal = await token.methods.balanceOf(address).call();
    console.log({bal})
    console.log({bal})
    console.log({bal})
    console.log({bal})
    console.log({bal})
    return bal
  } catch (error) {
    return error;
  }
}

export const get_token_details_data = async ({
  web3,
  user_address,
  token_address,
  campaign_address
}) => {

try {
  const Della_Stable_Token = _make_token_contract(web3);
  let total_supply = await Della_Stable_Token.methods.totalSupply().call();
  let crowdsale_balance = campaign_address ? 
    await dst_balance_of(token_address, campaign_address, web3):
    'null'

  var user_balance = 'null';

  if (user_address) {
    user_balance = await dst_balance_of(token_address, user_address, web3);
    console.log(user_balance);
  }
  return { total_supply, crowdsale_balance, user_balance };
} catch (err) {
  console.log('err')
  console.log(err)
  console.log(err.message)
}


};

function _make_token_contract(web3) {
  return new web3.eth.Contract(Della_Stable_Token_abi, Della_Stable_Token_address);
}
