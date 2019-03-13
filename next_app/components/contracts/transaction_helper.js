import { UPDATE_USER_PROFILE, SET_USER_CROWDSALE,SET_USER } from "../../redux/store.js";
import { toastr } from "react-redux-toastr";
import Router from "next/router";
// import $ from "jquery";

export async function run_transaction({
  props,
  fn,//fn to call with web3
  to,//who the transactio is going too
  value,//amount of wei sending with transaction
}) {
  const web3_store = props.web3
  const{web3, selected_account, browser_wallet_unlocked} = web3_store
  const _csrf = props.csrf;
  const {dispatch} = props;
  let default_account = web3.eth.defaultAccount;
  console.log({default_account});
  console.log(default_account ? true : false)
  
  if (!default_account) return toastr.error("Need to set an account");

  const address_type = selected_account.type
  console.log(address_type == "BROWSER" && !browser_wallet_unlocked)

  if(address_type == "BROWSER" && !browser_wallet_unlocked){
    /* opwn modal to unlock wallet */
     $('#unlock_wallet_modal').modal('show')
     return 

  }
  const tx_data = {
    from: default_account,
    to: to,
    value,
    data: fn ? fn.encodeABI() : ''
  };
  /* 6043924 gas needed to deploy a campaign, this has been giving me errors */
  // nonce, //default is web3.eth.getTransactionCount().
  // chainId, // default will use web3.eth.net.getId().
  // to, //The recevier of the transaction, can be empty when deploying a contract.
  // data, //The call data of the transaction, can be empty for simple value transfers.
  // value, //The value of the transaction in wei.
  // gasPrice //default web3.eth.getGasPrice
  // console.log(tx_data)
  const gas = await web3.eth.estimateGas(tx_data);
  console.log({ gas });
  tx_data.gas=Math.ceil(gas + (gas*.05))//adding 5% to gas becauase deploy campaign needs it smh
  // tx_data.gas = gas;
  const chainId = await web3.eth.net.getId();
  tx_data.gasPrice = await web3.eth.getGasPrice();
  tx_data.nonce = await web3.eth.getTransactionCount(default_account);
  tx_data.chainId = chainId;

  console.log(tx_data);
  const transaction_obj = { ...tx_data };
  console.log({ transaction_obj });


  // if(!web3.browser_wallet_unlocked) return toastr()



  let transactionHash;
  fn ? fn.send(transaction_obj) : web3.eth.sendTransaction(transaction_obj)
    .on("transactionHash", async transactionHash => {
      transactionHash = transactionHash;
      console.log(transactionHash);
      dispatch({ type: "WEB3_TRANSACTION_IN_PROGRESS", flag: true });

      /* TODO possible push these to server, or save somewehre, local storage? */
      await $.post("/add_transactionHash_to_account", {
        transactionHash,
        default_account,
        _csrf
      });

      // console.log({resp})
      /* Metamask will give me this hash, but not ell me when its mined */
      /* Need to check if wallet type = metamask */
      /* If it is, set interval to check for mined transaction hash */
      /* TODO */
    })

    .on("receipt", async receipt => {
      dispatch({ type: "WEB3_TRANSACTION_IN_PROGRESS", flag: false });

      console.log(receipt);
      /* DECIDED NOT TO DO< BUT SAVING :P */
      // var receipt = JSON.stringify(receipt)
      // const resp = await $.post('/add_receipt_to_account', {
      //   receipt, default_account, _csrf
      // }, {dataType:'json'})
      // console.log({resp})
      update_ui_based_on_events({ receipt, dispatch, _csrf });
      /* TODO add a large switch statement  */
      /* here to catch events and update UI accordingly */
      return { receipt };
    })
    .on("error", (error) => {
      dispatch({ type: "WEB3_TRANSACTION_IN_PROGRESS", flag: false });
      /* No need to await, we dont care for response */
      // $.post('/add_failed_transactionHash_to_account', {
      //   transactionHash, default_account, _csrf
      // })

      if(error.message)toastr.error(`${error.message}`)
      else toastr.error(`Sorry an error occured`)
      // console.log((error.split(' ')));
      // console.log(error.Error);
      console.log(error);

      console.log(error.message);
      toastr.error(error.message);//TODO set up a a switch to handle these?
      //Returned error: sender account not recognized //Means we need to unlick wallet
      /* Errors some times not enough gas, so retry with little more gas? */
      // return {error}
    });
}

async function update_ui_based_on_events({ receipt, dispatch, _csrf }) {
  let { events } = receipt;
  for (let key in events) {
    /* Terms_and_agreement_signed */
    switch (key) {
      case "Campaign_Deployed":
        let {new_crowdsale_data, updated_user}=await set_campaign_deployed_flag({ _csrf, receipt });
console.log(new_crowdsale_data)
console.log(updated_user)
        
        dispatch(
          SET_USER(updated_user)
        );
        dispatch(
          SET_USER_CROWDSALE(new_crowdsale_data)
        )
        Router.push("/campaign_manage");

        break;
      case "Terms_and_agreement_signed":
        return dispatch(
          UPDATE_USER_PROFILE({
            key: "signed_terms_and_agreement",
            value: true
          })
        );
    }
  }
}

async function set_campaign_deployed_flag({ _csrf, receipt }) {
  console.log(deployed_campaign_data);
  const { transactionHash, blockNumber, events } = receipt;
  const deployed_campaign_data = events.Campaign_Deployed.returnValues;

  const {
    campaign_address,
    token_address,
    wallet_address
  } = deployed_campaign_data;
  let resp = await $.post("/user/set_campaign_deployed", {
    campaign_address,
    token_address,
    wallet_address,
    _csrf,
    transactionHash,
    blockNumber
  });
  if (resp.err) {
    // toastr.error(resp.err);
    console.log(`ERROR set_campaign_deployed_flag ${resp.err}`);
  } else {
    console.log(resp);
    const {new_crowdsale_data, updated_user} = resp
    /* Need to get the user_crowdsale data resp.user_crowdsale? */
    return {new_crowdsale_data, updated_user}

  }
}
