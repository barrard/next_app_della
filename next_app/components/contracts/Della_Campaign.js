import { Campaign_Crowdsale_abi } from "../contract_abi.js";
import { run_transaction } from "./transaction_helper.js";

// export async function buy_campaign_tokens({ token_amount, props }) {
//   const campaign_address = props.campaign_view_data.deployed_address;
//   const { web3, selected_account } = props.web3;
//   const {TOTAL_RATE} = props.campaign_view_data
//   const sending_address = selected_account.address;
//   console.log({sending_address, campaign_address, token_amount})
//   if (!campaign_address || !token_amount) {
//     return { err: "missing data for the request" };
//   }
//   try {
//     let Della_Campaign = _make_campaign_contract({ web3, campaign_address });

//     console.log({ TOTAL_RATE, token_amount });
//     let total_amount = TOTAL_RATE * token_amount;
//     console.log({ total_amount });
//     let total_value = total_amount.toString();

//     /* All we need to do, is send the tokens */
//     send_dst_tokens

//     const resp = await run_transaction({
//       to: campaign_address,
//       fn: Della_Campaign.methods.buyTokens(sending_address),
//       value: total_value,
//       props
//     });
//     console.log(resp);
//   } catch (err) {
//     console.log(err);
//     if (err.message) err = err.message;
//     console.log(err)
//     // The database state my be incorrct
//     // let crowdsale_data = await module.exports.get_current_state_of_crowdsale_on_blockchain(
//     //   campaign_address
//     // );
//     // Crowdsale.update_data(crowdsale_data, campaign_address);

//     throw err;
//   }
// }

function handle_Tokens_received_For_Tokens({dispatch, err, data}){
  console.log('DOING IT AND DOIG IT AND DOING IT WELL!!!')
  console.log({err, data})
}

export async function listen_for_campaign_tokens_purchased({web3_props, dispatch, campaign_address}) {
  console.log('SETTING UP ETH PRICE EVENT LISTENER')
  var {ws_web3, web3, events_web3} = web3_props
  const WS_campaign_crowdsale = _make_campaign_contract(ws_web3, campaign_address);
  const Tokens_received_For_Tokens = await WS_campaign_crowdsale.events.Tokens_received_For_Tokens({
    fromBlock:'latest'
  }, (err, data)=>handle_Tokens_received_For_Tokens({dispatch, err, data}) )

  return Tokens_received_For_Tokens

}

function _make_campaign_contract( web3, campaign_address ) {
  return new web3.eth.Contract(Campaign_Crowdsale_abi, campaign_address);
}
