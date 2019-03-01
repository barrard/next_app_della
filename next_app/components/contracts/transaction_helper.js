export async function run_transaction({web3, fn, to, value}){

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
  console.log(tx_data)
  const gas = await web3.eth.estimateGas(tx_data );
  // console.log({gas})
  tx_data.gas=gas
  const chainId = await web3.eth.net.getId();
  tx_data.gasPrice = await web3.eth.getGasPrice()
  tx_data.nonce = await web3.eth.getTransactionCount(default_account);
  tx_data.chainId = chainId

  console.log()


  await fn
  .send({
    tx_data
  })
  .on('transactionHash', (transactionHash)=> console.log(transactionHash))

  .on('receipt', receipt => console.log( receipt))
  .on('error', error => console.log( error))


}