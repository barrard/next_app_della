import { Della_abi, Della_address } from "../contract_abi.js";
import { run_transaction } from "./transaction_helper.js";

export const sign_terms_and_agreement = async ({
  user_signature,
  IP,
  web3
}) => {
  const Della_Contract = _make_contract(web3);
  console.log({ user_signature, IP });
  await run_transaction({
    to: Della_address,
    fn: Della_Contract.methods.sign_terms_and_agreement(user_signature, IP),
    web3,
    value: "0"
  });
};

export async function has_signed_terms_and_agreement({ web3, address }) {
  console.log({ address });
  const Della_Contract = _make_contract(web3);
  let has_signed = await Della_Contract.methods
    .has_signed_terms_and_agreement(address)
    .call();
  console.log({ has_signed });
  return has_signed;
}

export async function is_authorized_investor({ web3, address }) {
  console.log({ address });
  const Della_Contract = _make_contract(web3);
  let is_authorized = await Della_Contract.methods
    .is_authorized_investor(address)
    .call();
  console.log({ is_authorized });
  return is_authorized;
}

function _make_contract(web3) {
  return new web3.eth.Contract(Della_abi, Della_address);
}
