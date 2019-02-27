import React from "react";
import { connect } from "react-redux";
import { toastr } from "react-redux-toastr";

import Main_Layout from "../layouts/Main_Layout.js";
import Account_Menu from "../components/user/Account_Menu.js";
import { Formatted_Date_Time } from "../components/small_ui_items.js";
import Transaction_View_Modal from "../components/modals/Transaction_View_Modal.js";
import Add_Account_Modal from "../components/modals/Add_Account_Modal.js";
import Unlock_Browsar_Wallet_Modal from "../components/modals/Unlock_Browsar_Wallet_Modal.js";
import { retry } from "../components/utils/index.js";
import {
  Create_in_browser_wallet,
  Wallet_Options,
  Connect_Metamask,
  Wallet_Balance_Details,
  Edit_Wallet_Buttons
} from "../components/Account_Wallet_Components.js";
import { Fade_Left } from "../components/transitions/Slide_Transition.js";
import {
  set_has_wallet,
  set_has_browser_wallet,
  loading,
  stop_loading,
  get_user_balance,
  set_accounts_data,
  add_new_account_address,
  set_metamask_wallet,
  set_selected_account,
  get_all_account_balances,
  get_eth_balance
} from "../redux/web3_reducers.js";
// import Web3_Client from '../components/web3/Web3_Client.js'

class Account_Wallet extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      add_private_key:
        "0x38389bcec9beda5392e238004b9e9e218e3da7a66961dd5e79130410f4e55595",
      load_wallet_btn_txt: "Load Wallet",
      browser_wallet_in_storage: false,
      wallet_password: "",
      show_metamask: false,
      show_browser_wallet: true,
      show_opera: false,
      make_in_browser_wallet: true,
      connect_metamask_wallet: false,
      connect_opera_wallet: false,
      transactions: [] /* transactions.reverse() */,
      // main_account: this.props.user.public_addresses[0],

      eth_recipient: "0x8acb9cfc0a1884d4cfe58d738a4479d693b87be6",
      // eth_recipient: "0x763D9dD7401266BCEAB676a57935606808083a58",
      eth_val: 0.1,
      pw: "1",
      pw2: "1",
      random_text: this.generate_random_text(),
      current_eth_price: this.props.locals.CURRENT_ETH_PRICE
    };
    this.get_all_addresses_and_balances = this.get_all_addresses_and_balances.bind(
      this
    );
    this.set_selected_account = this.set_selected_account.bind(this);
    this.set_metamask_wallet = this.set_metamask_wallet.bind(this);
    this.set_unlock_browser_wallet = this.set_unlock_browser_wallet.bind(this);
    this.unlock_account = this.unlock_account.bind(this);
    this.reset_wallet = this.reset_wallet.bind(this);
    this.test_wallet = this.test_wallet.bind(this);
    this.add_private_key_to_wallet = this.add_private_key_to_wallet.bind(this);
    this.set_wallet_option = this.set_wallet_option.bind(this);
    this.reset_wallet_options = this.reset_wallet_options.bind(this);
    this.create_wallet = this.create_wallet.bind(this);
    this.send_ether = this.send_ether.bind(this);
    this.load_wallet = this.load_wallet.bind(this);
    this.handle_input = this.handle_input.bind(this);
  }

  static async getInitialProps() {
    // const transactions = <%- JSON.stringify(transactions) %>
    return {};
  }

  componentDidMount() {
    var browser_wallet = localStorage.getItem("web3js_wallet");
    // if (browser_wallet == "[]") browser_wallet = false; //this empty array is still an empty wallet
    try {
      browser_wallet = JSON.parse(browser_wallet);
    } catch (err) {
      /* Whatever is in local storange isn't a proper wallet */
      browser_wallet = false;
    }

    if (!Array.isArray(browser_wallet) || browser_wallet.length == 0)
      browser_wallet = false;
    // const {has_wallet} = this.props.web3

    /* This should just be set once */
    /*once we know we have a wallet */
    /* We can just update balances */
    if (browser_wallet) {
      console.log("Has browser wallet but not has wallet?");
      /* Grab first address in wallet, TODO possibly have main address variable */
      // const address = `0x${browser_wallet[0].address}`; //need "0x" yet not supplied..
      // if (!address) browser_wallet = false;
      // this.setState({ browser_wallet_in_storage: true });
      console.log(this.props);
      // console.log(address);
      this.props.dispatch(set_has_browser_wallet(true));
      this.get_all_addresses_and_balances();

      retry(1000, () => {
        const { web3 } = this.props.web3;
        console.log(web3);
        if (!web3) throw "try again";
        const { addresses } = this.props.web3;
        addresses.forEach((address, index) => {
          this.props.dispatch(get_user_balance(web3, address, index));
        });
        return true;
      });
      /* Else, has_wallet is true, just get balances */
    }
    if (this.props.web3.isConnected) console.log(this.props.web3);

    // setTimeout(() => {}, 1000);
    //TWO FACTOR AUTH

    // if(this.props.user)this.state.two_factor_auth.user_id = this.props.user._id

    // console.log(this.props.web3.has_wallet);
    // console.log("created");
    // this.get_balance();

    // this.transactions.forEach((transaction, index) => {
    //   // var tx = JSON.parse(transaction)
    //   var logs = tx.logs
    //   var events = []
    //   if (tx.timestamp) {
    //     tx.timestamp = moment(tx.timestamp).format('MM/DD/YY hh:mm:ss a')
    //   } else {
    //     tx.timestamp = 'N/A'
    //   }
    //   logs.forEach((log) => {
    //     var data = {}
    //     events.push(parse_event_hash(log.topics[0]))
    //   })
    //   tx.events = events

    //   this.parsed_transactions[index] = tx

    // })
  }

  //TWO FACTOR AUTH
  // transaction_in_progress(){
  // 	if(user){return user.transaction_in_progress}
  // }
  // remaining_balance() {
  //   return this.state.balance - this.total_transaction_cost
  // }
  // value_ether() {
  //   return toEth(this.state.two_factor_auth.value)
  // }
  // total_transaction_cost() {
  //   return parseFloat(parseFloat(this.value_ether) + parseFloat(this.eth_transaction_cost)).toFixed(6)
  // }
  // eth_transaction_cost() {                             //this number is Gwei, 1 million wei
  //   return toEth(this.state.two_factor_auth.gas_estimate * (this.state.two_factor_auth.gas_price * 1000000000))
  // }
  // dollar_transaction_cost() {
  //   let val = (this.eth_transaction_cost * this.current_eth_price).toFixed(6)
  //   return val
  // }//TWO FACTOR AUTH

  submit_singed_tansaction() {
    hide_two_factor_auth_modal();

    console.log("SEND IT!");
    console.log(this.state.two_factor_auth.fn_data);
    let fn = this.state.two_factor_auth.fn_data.fn;
    let args = this.state.two_factor_auth.fn_data.args;
    fn(...args);
  }

  // request_test_ether:function(e){
  //   console.log(e)
  //   var btn = e.target
  //   console.log(btn)
  //   $(btn).prop("disabled", true);

  //   start_spinner()
  //   $.post('/request_test_ether', {
  //     _csrf:_csrf,
  //     address: this.props.user.public_addresses[0]
  //   }, (resp)=>{
  //     stop_spinner()
  //     $(btn).prop("disabled", false);

  //     console.log('Client for response')
  //     console.log(resp)
  //     if(resp.err)toast(resp.err, "ERROR")
  //     if(!resp.err)toast("Test ETH received", 'DONE')
  //     // toast('')
  //     // client_side_resp_handling_toast(resp)
  //     this.get_balance()
  //   })
  // },
  // copy: function (el_id) {
  //   console.log(el_id)
  //   var el = document.querySelector(`#${el_id}`)
  //   var resp = selectElementContents(el)
  //   console.log(resp)
  // },
  async send_ether(e) {
    console.log("SEND ETH!!!!!!!!!!!!!!");
    console.log(e);
    console.log("RUN IT");
    console.log("DONE IT");
    const { web3, selected_account } = this.props.web3;
    const { eth_recipient, eth_val } = this.state;
    //disable UI to prevent double sending
    var btn = e.target;
    // $(btn).prop("disabled", true);
    $("#ether_val_input").prop("disabled", true);
    const tx_data = {
      from:selected_account,
      to: eth_recipient,
      value: web3.utils.toWei(eth_val.toString(), "ether"),
      // data: ""
    };
    // nonce, //default is web3.eth.getTransactionCount().
    // chainId, // default will use web3.eth.net.getId().
    // to, //The recevier of the transaction, can be empty when deploying a contract.
    // data, //The call data of the transaction, can be empty for simple value transfers.
    // value, //The value of the transaction in wei.
    // gasPrice //default web3.eth.getGasPrice

    // const gas = await web3.eth.estimateGas(tx_data );
    // console.log({gas})
    // tx_data.gas=gas
    // const gasPrice = 100
    // const chainId = await web3.eth.net.getId();
    // tx_data.gasPrice = await web3.eth.getGasPrice()
    // tx_data.nonce = await web3.eth.getTransactionCount(selected_account);
    // tx_data.chainId = chainId
    // console.log(tx_data)
    const privKey = '0x0ce3fd542fb43ea8ae1f00b31a8b26c7c451d1e88f0dcdb132b33ef53081b7cc'
    // const signed_tx = await web3.eth.accounts.signTransaction(
    //   tx_data, privKey
    // );
    // console.log(signed_tx)
    console.log(tx_data)
    const reciept = await web3.eth.sendTransaction(tx_data)
    console.log({reciept})
    // const tx_receipt = await web3.eth.sendSignedTransaction()

    //two factor auth modal
    // var two_factor_auth = JSON.stringify(this.state.two_factor_auth);
    // //after we have the info, the user needs to enter a password / verify authority
    // if (this.state.two_factor_auth.wallet_password)
    //   this.verifying_wallet_password = true;
    // this.props.user.transaction_in_progress = true;
    // if (this.state.two_factor_auth.wallet_password)
    //   start_spinner("Verifying password");
    // else start_spinner();
    // //two factor auth modal

    // $.post(
    //   "/send_eth_to",
    //   {
    //     to,
    //     val,
    //     _csrf: this.props.csrf,
    //     two_factor_auth
    //   },
    //   resp => {
    //     this.props.user.transaction_in_progress = false;
    //     stop_spinner();
    //     console.log("send_ether ajax response");
    //     console.log(resp);
    //     $(btn).prop("disabled", false);
    //     $("#ether_val_input").prop("disabled", false);
    //     this.props.user.transaction_in_progress = false; //two factor auth
    //     this.verifying_wallet_password = false; //two factor auth

    //     if (resp.err) {
    //       console.log("show it?");
    //       this.props.user.transaction_in_progress = false;
    //       this.state.two_factor_auth.gas_estimate = 0;
    //       this.state.two_factor_auth.wallet_password = "";
    //       show_modal("two_factor_auth_modal");
    //       toast(resp.err, "ERROR");
    //     }

    //     if (!resp.err && resp.resp) {
    //       if (resp.resp.incorrect_wallet_password) {
    //         this.incorrect_wallet_password = true;
    //         show_two_factor_auth_modal();
    //         return toast("Incorrect Password", "ERROR");
    //       }

    //       if (resp.resp.two_factor_auth) {
    //         console.log("Got gas estimate");
    //         start_spinner("Looking up average Gas price...");
    //         this.state.two_factor_auth.gas_estimate =
    //           resp.resp.two_factor_auth.gas_estimate;
    //         this.state.two_factor_auth.to = resp.resp.two_factor_auth.to;
    //         this.state.two_factor_auth.from = resp.resp.two_factor_auth.from;
    //         this.state.two_factor_auth.value = resp.resp.two_factor_auth.value;
    //         // this.state.two_factor_auth.transaction_type = "Send Ether"
    //         this.state.two_factor_auth.fn_data = {
    //           fn: this.send_ether,
    //           args: [e]
    //         };
    //         start_spinner("getting average gas price");
    //         setTimeout(async () => {
    //           const { median_price, median_time } = await gas_station_data();
    //           this.state.two_factor_auth.gas_price = median_price;
    //           this.state.two_factor_auth.median_time = median_time;
    //           stop_spinner();
    //           show_modal("two_factor_auth_modal");
    //         }, 0);
    //       } else if (resp.resp.transaction_processing) {
    //         //Password was matched, and we will notify via sockets when done!
    //         this.props.user.transaction_in_progress = true;
    //         //reset two_factor_auth credentials
    //         this.state.two_factor_auth.gas_estimate = undefined;
    //         this.state.two_factor_auth.wallet_password = undefined;
    //         this.state.two_factor_auth.to = undefined;
    //         this.state.two_factor_auth.from = undefined;
    //         this.state.two_factor_auth.value = undefined;
    //         this.state.two_factor_auth.transaction_type = "";
    //         hide_modal("two_factor_auth_modal");

    //         dynamic_message("warning", "Transaction Processing......");
    //         return toast("Transaction processing.....", "INFO");
    //       }
    //     }

    //   }
    // );
  }
  add_invalid_to_input(input_names) {
    input_names.forEach(input_name => {
      let input_element = document.querySelector(`input[name="${input_name}"]`);
      input_element.classList.add("is_invalid");
    });
  }
  remove_invalid_to_input(input_names) {
    console.log(input_names);
    input_names.forEach(input_name => {
      let input_element = document.querySelector(`input[name="${input_name}"]`);
      input_element.classList.remove("is_invalid");
    });
  }
  generate_random_text() {
    var text = "";
    var possible =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    for (var i = 0; i < 100; i++)
      text += possible.charAt(Math.floor(Math.random() * possible.length));

    return text;
  }

  set_selected_account(address, index) {
    console.log(address, index);
    this.props.dispatch(set_selected_account(address));
    toastr.info(`${address} address selected`);
  }

  async load_wallet() {
    const { wallet_password } = this.state;
    if (!wallet_password) throw toastr.error("Please type in a password");

    try {
      const flag = true;
      this.setState({ load_wallet_btn_txt: "Loading..." });
      const message = "Loading Wallet";
      this.props.dispatch(loading({ flag, message }));
      const { web3 } = this.props.web3;
      const wallet = await web3.eth.accounts.wallet.load(wallet_password);
      if (!wallet.length) throw "No Address found"; //No account_address found
      console.log(wallet);
      this.setState({ load_wallet_btn_txt: "Load Wallet" });

      /* This stop and start loading doesnt seem to work */
      this.props.dispatch(stop_loading());

      /* Has wallet state, we have the account address, and wallet? */
      this.props.dispatch(
        set_has_wallet({
          wallet,
          has_wallet: true
        })
      );
      /* Get Ether balance for address */
      this.get_all_addresses_and_balances();
      // this.props.dispatch(
      //   get_user_balance(
      //     this.props.web3.web3,
      //     this.props.web3.wallet[0].address
      //   )
      // );
      toastr.success("Wallet loaded sucesfully!");
    } catch (err) {
      this.setState({ load_wallet_btn_txt: "Load Wallet" });

      this.props.dispatch(stop_loading());
      console.log("err");
      console.log(err);
      toastr.error("Incorrect Password / No address found");
    }
  }

  create_wallet() {
    /* remove error class to inputs */
    this.remove_invalid_to_input(["pw", "pw2"]);

    /* Should maybe check for wallet? */
    const already_has_wallet = localStorage.getItem("web3js_wallet");
    if (already_has_wallet) {
      const conf = confirm("Looks like you already have a wallet");
      if (!conf) return;
    }

    /* web3 api create wallet web3.eth.account */
    /* web3.eth.accounts.wallet.create(account#, random text) */
    const { pw, pw2, random_text } = this.state;
    // console.log({ pw, pw2, random_text });
    /* Verify pw and pw2 exist */
    if (!pw || !pw2) {
      /* add error class to inputs */
      this.add_invalid_to_input(["pw", "pw2"]);
      return toastr.error("A password is required to keep your wallet secure");
    } else if (pw != pw2) {
      /* add error class to inputs */
      this.add_invalid_to_input(["pw", "pw2"]);
      toastr.error("Your passwords must match");
    }
    const { web3 } = this.props.web3;

    /* web3 api create wallet web3.eth.account */
    /* web3.eth.accounts.wallet.create(account#, random text) */
    const wallet = web3.eth.accounts.wallet.create(1, random_text);
    console.log({ wallet });
    const has_wallet = web3.eth.accounts.wallet.save(pw);
    // const has_wallet = true
    console.log(has_wallet);
    if (has_wallet) {
      this.get_all_addresses_and_balances();

      this.props.dispatch(
        set_has_wallet({
          has_wallet,
          wallet,
          browser_wallet_unlocked: true
        })
      );
    }
    // const ecrypted_wallet = new_wallet.encrypt(pw)
    // console.log(ecrypted_wallet)
  }
  get_all_addresses_and_balances() {
    retry(1000, async () => {
      const { web3 } = this.props.web3;
      console.log(web3);
      if (!web3) throw "try again";
      const accounts_data = [];
      const web3js_wallet = JSON.parse(localStorage.getItem("web3js_wallet"));
      await Promise.all(
        web3js_wallet.map(async (account, index) => {
          const address = `0x${account.address}`;
          let balance = await get_eth_balance(web3, address);
          const account_data = { address, balance };
          accounts_data.push(account_data);
          console.log({ accounts_data });
        })
      );
      /* Add the addresses  */

      this.props.dispatch(set_accounts_data(accounts_data));
    });
    return true;
  }
  test_wallet() {
    console.log("reset_wallet");
    const web3_wallet = this.props.web3.web3.eth.accounts.wallet;
    const browser_wallet = JSON.parse(localStorage.getItem("web3js_wallet"));
    console.log({ browser_wallet, web3_wallet });
  }
  reset_wallet() {
    console.log("reset_wallet");
    // console.log(this.props.web3);
    const { web3 } = this.props.web3;
    const cleared_wallet = web3.eth.accounts.wallet.clear();
    console.log({ cleared_wallet });
  }

  add_private_key_to_wallet() {
    // console.log("add_private_key_to_wallet");
    /* open some modal to type in private key */
    // console.log(this.state.add_private_key);
    // const add_account_modal = document.getElementById("add_account_key_modal");
    // add_account_modal.classList.add("show");
    const { web3, browser_wallet_unlocked } = this.props.web3;
    const { add_private_key, wallet_pasword } = this.state;
    let account_obj;
    try {
      if (!browser_wallet_unlocked) {
        this.load_wallet();
      }
      account_obj = web3.eth.accounts.wallet.add(add_private_key);
      let saved_wallet = web3.eth.accounts.wallet.save("1");
      // console.log({saved_wallet})
      console.log(account_obj);
      const { address } = account_obj;
      toastr.success(`Added ${address} to your wallet`);
      this.props.dispatch(
        add_new_account_address({
          web3,
          address
        })
      );
    } catch (err) {
      console.log("err");
      console.log(err);
      toastr.error(
        "Could not add account, please check the private key is valid"
      );
    }
  }

  set_wallet_option(option) {
    console.log("SET WALLET FUNCTIONS");
    this.setState({
      show_browser_wallet: false,
      show_metamask: false,
      show_opera: false
    });
    this.setState({
      [option]: true
    });
    if (option == "show_metamask") {
      this.setState({ connect_metamask_wallet: true });
    }
    if (option == "show_opera") this.setState({ connect_opera_wallet: true });
    if (option == "show_browser_wallet")
      this.setState({ make_in_browser_wallet: true });
  }

  reset_wallet_options() {
    this.setState({
      show_browser_wallet: true,
      show_metamask: true,
      show_opera: true,
      connect_metamask_wallet: false,
      connect_opera_wallet: false,
      make_in_browser_wallet: false
    });
  }

  handle_input(obj) {
    for (let key in obj) {
      this.setState({
        [key]: obj[key]
      });
    }
  }
  async set_metamask_wallet() {
    console.log("set_metamask_wallet");
    try {
      const accounts = await ethereum.enable();
      const { web3, has_metamask_wallet } = this.props.web3;
      if (has_metamask_wallet) throw "Already has_metamask_wallet";
      this.props.dispatch(set_metamask_wallet(web3, accounts[0]));
      // get_all_account_balances(web3, account_addresses)
    } catch (err) {
      console.log("err");
      console.log(err);
      toastr.error("Failed to enable Metamask");
    }
  }
  set_unlock_browser_wallet() {
    console.log("set_unlock_browser_wallet");
  }
  unlock_account() {
    console.log("unlock_account");
    const { wallet_password } = this.state;
    console.log({ wallet_password });
    this.load_wallet();
  }

  render() {
    return (
      <Main_Layout>
        <div className="container-fluid">
          <div className="row">
            <div className="col-sm-12">
              <br />
              <div className="row hidden-sm-down">
                <br />
              </div>
              <h1>Wallet</h1>
              <Edit_Wallet_Buttons
                set_matamask={this.set_metamask_wallet}
                unlock_wallet={this.set_unlock_browser_wallet}
                reset_wallet={this.reset_wallet}
                test_wallet={this.test_wallet}
                // add_private_key_to_wallet={this.add_private_key_to_wallet}
              />
              <br />
              <br />
              <Account_Menu has_wallet={this.props.web3.has_wallet} />
              <br />
              <br />

              <div className="row">
                <div className="col-sm-12">
                  {/* <transition name="fade"> */}
                  <Fade_Left show={!this.props.web3.has_wallet}>
                    {/* {!this.props.web3.has_wallet && ( */}
                    <div key="not_has_wallet">
                      <p>
                        To use this app, you need a connection to the Ethereum
                        Blockchain
                      </p>

                      {/* Create browser Wallet */}
                      <div className="row">
                        <Wallet_Options
                          select={this.set_wallet_option}
                          reset={this.reset_wallet_options}
                          show_metamask={this.state.show_metamask}
                          show_browser_wallet={this.state.show_browser_wallet}
                          show_opera={this.state.show_opera}
                        />
                      </div>

                      {/* If choose to make in browser wallet */}
                      <Fade_Left show={this.state.make_in_browser_wallet}>
                        {this.state.make_in_browser_wallet && (
                          <Create_in_browser_wallet
                            browser_wallet={
                              this.state.browser_wallet_in_storage
                            }
                            pw={this.state.pw}
                            pw2={this.state.pw2}
                            random_text={this.state.random_text}
                            handle_input={this.handle_input}
                            create_wallet={this.create_wallet}
                            wallet_password={this.wallet_password}
                            load_wallet={this.load_wallet}
                            load_wallet_btn_txt={this.state.load_wallet_btn_txt}
                          />
                        )}
                      </Fade_Left>

                      {/* Look for metamask */}
                      {this.state.connect_metamask_wallet && (
                        /* Should have ethereum object available */
                        <Connect_Metamask reset={this.reset_wallet_options} />
                      )}
                    </div>
                  </Fade_Left>

                  {/* TRANSITION */}

                  <Fade_Left show={this.props.web3.has_wallet}>
                    {/* TRANSITION FADE HAS WALLET */}
                    {/* {this.props.web3.has_wallet && ( */}
                    <Wallet_Balance_Details
                      selected_account={this.props.web3.selected_account}
                      set_selected_account={this.set_selected_account}
                      eth_val={this.state.eth_val}
                      eth_recipient={this.state.eth_recipient}
                      send_ether={this.send_ether}
                      web3={this.props.web3}
                      handle_input={this.handle_input}
                    />
                  </Fade_Left>

                  {/* </transition> */}
                </div>
              </div>
            </div>
          </div>
          <br />
          <br />
          <br />

          <Add_Account_Modal
            wallet_password={this.state.wallet_password}
            browser_wallet_unlocked={this.props.web3.browser_wallet_unlocked}
            add_account={this.add_private_key_to_wallet}
            handle_input={this.handle_input}
            add_private_key={this.state.add_private_key}
          />

          <Unlock_Browsar_Wallet_Modal
            unlock_account={this.unlock_account}
            handle_input={this.handle_input}
            wallet_password={this.wallet_password}
          />

          <Transaction_View_Modal />

          {/* <% include partials/two_factor_auth.ejs%> */}
        </div>
      </Main_Layout>
    );
  }
}

function mapStateToProps(state) {
  const { user, csrf, locals, web3 } = state;
  return { ...user, ...csrf, ...locals, web3 };
}

export default connect(mapStateToProps)(Account_Wallet);
