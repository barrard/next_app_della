import { Della_Stable_Token_abi,
  Della_Stable_Token_address } from "../contract_abi.js";
import { run_transaction } from "./transaction_helper.js";
// import {set_dst_balance} from '../../redux/web3_reducers.js'

export async function dst_balance_of( dispatch, web3, address) {
  // console.log({token_address, address})

  const token = _make_token_contract(web3);
  try {
    console.log(`Get DST balance of ${address}`)
    let balance = await token.methods.balanceOf(address).call();
    console.log({balance})
    dispatch({ 
      type: "DST_BALANCE" ,
      address, balance
    });
    return balance
  } catch (error) {
    return error;
  }
}

export async function buy_della_stable_tokens(props, eth_val){
  if( eth_val.toString() == 'NaN') return console.log(eth_val)
  const {web3}=props.web3
  const weiValue = web3.utils.toWei(eth_val.toString(), 'ether')

  console.log({weiValue})

  const resp = await run_transaction({
    to: Della_Stable_Token_address,
    fn: '',
    value: weiValue,
    props
  });
  return resp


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
