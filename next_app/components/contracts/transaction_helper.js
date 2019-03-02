import { UPDATE_USER_PROFILE } from '../../redux/store.js'

export async function run_transaction({web3, fn, to, value, _csrf}){

  let default_account = web3.eth.defaultAccount
  console.log(default_account)
  const tx_data = {
    from:default_account,
    to: to,
    value,
    data: fn.encodeABI()
  };
  if(!default_account)return toastr.error('Need to set an account')
  // nonce, //default is web3.eth.getTransactionCount().
  // chainId, // default will use web3.eth.net.getId().
  // to, //The recevier of the transaction, can be empty when deploying a contract.
  // data, //The call data of the transaction, can be empty for simple value transfers.
  // value, //The value of the transaction in wei.
  // gasPrice //default web3.eth.getGasPrice
  // console.log(tx_data)
  const gas = await web3.eth.estimateGas(tx_data );
  console.log({gas})
  // tx_data.gas=gas + (gas*.05)//adding 5% to gas becauase deploy campaign needs it smh
  tx_data.gas=gas
  const chainId = await web3.eth.net.getId();
  tx_data.gasPrice = await web3.eth.getGasPrice()
  tx_data.nonce = await web3.eth.getTransactionCount(default_account);
  tx_data.chainId = chainId

  console.log(tx_data)
  const transaction_obj = {...tx_data}
  console.log({transaction_obj})


  await fn
  .send(
    transaction_obj
  )
  .on('transactionHash', async (transactionHash)=> {
    console.log(transactionHash)
    /* TODO possible push these to server, or save somewehre, local storage? */
    const resp = await $.post('/add_transactionHash_to_account', {
      transactionHash, default_account, _csrf
    })
    console.log({resp})
    // return {transactionHash}
  })

  .on('receipt', async receipt => {
    console.log( receipt)
    const resp = await $.post('/add_receipt_to_account', {
      receipt, default_account, _csrf
    })
    console.log({resp})
    /* TODO add a large switch statement  */
    /* here to catch events and update UI accordingly */
    // return {receipt}
  })
  .on('error', error => {
    console.log( error)
    // return {error}
  })


}

function parse_receipt({receipt, web3}){
  let {events} = receipt
}