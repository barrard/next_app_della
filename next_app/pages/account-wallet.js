import React from "react";
import { connect } from "react-redux";
import { toastr } from "react-redux-toastr";

import Main_Layout from "../layouts/Main_Layout.js";
import Account_Menu from "../components/user/Account_Menu.js";
import { Formatted_Date_Time } from "../components/small_ui_items.js";
import {
  Create_in_browser_wallet,
  Wallet_Options,
  Connect_Metamask
} from "../components/Account_Wallet_Components.js";
import { Fade_Left } from "../components/transitions/Slide_Transition.js";
import {
  set_has_wallet,
  set_has_browser_wallet,
  loading_wallet,loading,
  stop_loading
} from '../redux/web3_reducers.js'
// import Web3_Client from '../components/web3/Web3_Client.js'

class Account_Wallet extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      load_wallet_btn_txt:"Load Wallet",
      browser_wallet_in_storage: false,
      wallet_password: null,
      show_metamask: false,
      show_browser_wallet: true,
      show_opera: false,
      make_in_browser_wallet: true,
      connect_metamask_wallet: false,
      connect_opera_wallet: false,
      transactions: [] /* transactions.reverse() */,
      balance: "Aquiring Balance....",
      main_account: this.props.user.public_addresses[0],
      eth_recipient: "0x763D9dD7401266BCEAB676a57935606808083a58",
      eth_val: 0.001,
      pw: "1",
      pw2: "1",
      random_text: this.generate_random_text(),
      current_eth_price: this.props.locals.CURRENT_ETH_PRICE
    };
    this.set_wallet_option = this.set_wallet_option.bind(this);
    this.reset_wallet_options = this.reset_wallet_options.bind(this);
    this.create_wallet = this.create_wallet.bind(this);
    this.send_ether = this.send_ether.bind(this);
    this.get_balance = this.get_balance.bind(this);
    this.load_wallet = this.load_wallet.bind(this);
    this.handle_create_wallet_input = this.handle_create_wallet_input.bind(
      this
    );
  }

  static async getInitialProps() {
    // const transactions = <%- JSON.stringify(transactions) %>
    return {};
  }

  componentDidMount() {

    var browser_wallet = localStorage.getItem("web3js_wallet");
    if (browser_wallet == "[]") browser_wallet = false;//this empty array is still an empty wallet
    
    
    if (browser_wallet) {
      this.setState({ browser_wallet_in_storage: true });
      this.props.dispatch(
        set_has_browser_wallet(true)
      )
      // const {web3} = this.props
      // const has_wallet = false
      // const wallet = web3.
      // this.props.dispatch(
      //   set_has_wallet({has_wallet})
      // )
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

  get_balance() {
    this.state.balance = "Aquiring balance";
    get_eth_balance(this.props.user.public_addresses[0], resp => {
      if (resp.err) {
        this.current_balance = "Error gettign eth balance";
      } else {
        this.state.balance = resp.resp.balance;
      }
    });
  }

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
  send_ether(e) {
    console.log("SEND ETH!!!!!!!!!!!!!!");
    console.log(e);
    console.log("RUN IT");
    console.log("DONE IT");

    //disable UI to prevent double sending
    var btn = e.target;
    $(btn).prop("disabled", true);
    $("#ether_val_input").prop("disabled", true);
    const to = this.eth_recipient;
    const val = web3.toWei(this.eth_val, "ether");

    //two factor auth modal
    var two_factor_auth = JSON.stringify(this.state.two_factor_auth);
    //after we have the info, the user needs to enter a password / verify authority
    if (this.state.two_factor_auth.wallet_password)
      this.verifying_wallet_password = true;
    this.props.user.transaction_in_progress = true;
    if (this.state.two_factor_auth.wallet_password)
      start_spinner("Verifying password");
    else start_spinner();
    //two factor auth modal

    $.post(
      "/send_eth_to",
      {
        to,
        val,
        _csrf: this.props.csrf,
        two_factor_auth
      },
      resp => {
        this.props.user.transaction_in_progress = false;
        stop_spinner();
        console.log("send_ether ajax response");
        console.log(resp);
        $(btn).prop("disabled", false);
        $("#ether_val_input").prop("disabled", false);
        this.props.user.transaction_in_progress = false; //two factor auth
        this.verifying_wallet_password = false; //two factor auth

        if (resp.err) {
          console.log("show it?");
          this.props.user.transaction_in_progress = false;
          this.state.two_factor_auth.gas_estimate = 0;
          this.state.two_factor_auth.wallet_password = "";
          show_modal("two_factor_auth_modal");
          toast(resp.err, "ERROR");
        }

        if (!resp.err && resp.resp) {
          if (resp.resp.incorrect_wallet_password) {
            this.incorrect_wallet_password = true;
            show_two_factor_auth_modal();
            return toast("Incorrect Password", "ERROR");
          }

          if (resp.resp.two_factor_auth) {
            console.log("Got gas estimate");
            start_spinner("Looking up average Gas price...");
            this.state.two_factor_auth.gas_estimate =
              resp.resp.two_factor_auth.gas_estimate;
            this.state.two_factor_auth.to = resp.resp.two_factor_auth.to;
            this.state.two_factor_auth.from = resp.resp.two_factor_auth.from;
            this.state.two_factor_auth.value = resp.resp.two_factor_auth.value;
            // this.state.two_factor_auth.transaction_type = "Send Ether"
            this.state.two_factor_auth.fn_data = {
              fn: this.send_ether,
              args: [e]
            };
            start_spinner("getting average gas price");
            setTimeout(async () => {
              const { median_price, median_time } = await gas_station_data();
              this.state.two_factor_auth.gas_price = median_price;
              this.state.two_factor_auth.median_time = median_time;
              stop_spinner();
              show_modal("two_factor_auth_modal");
            }, 0);
          } else if (resp.resp.transaction_processing) {
            //Password was matched, and we will notify via sockets when done!
            this.props.user.transaction_in_progress = true;
            //reset two_factor_auth credentials
            this.state.two_factor_auth.gas_estimate = undefined;
            this.state.two_factor_auth.wallet_password = undefined;
            this.state.two_factor_auth.to = undefined;
            this.state.two_factor_auth.from = undefined;
            this.state.two_factor_auth.value = undefined;
            this.state.two_factor_auth.transaction_type = "";
            hide_modal("two_factor_auth_modal");

            dynamic_message("warning", "Transaction Processing......");
            return toast("Transaction processing.....", "INFO");
          }
        }

        // client_side_resp_handling_toast(resp)
        this.get_balance();

        //TODO parse resp function, look for error, or success?
      }
    );
  }
  add_invalid_to_input(input_names){
    input_names.forEach(input_name=> {
      let input_element = document.querySelector(`input[name="${input_name}"]`) 
      input_element.classList.add('is_invalid')
    })
  }
  remove_invalid_to_input(input_names){
    console.log(input_names)
    input_names.forEach(input_name=> {
      let input_element = document.querySelector(`input[name="${input_name}"]`) 
      input_element.classList.remove('is_invalid')
    })
  }
  generate_random_text() {
    var text = "";
    var possible = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  
    for (var i = 0; i < 100; i++)
      text += possible.charAt(Math.floor(Math.random() * possible.length));
  
    return text;
  }

  async load_wallet(){
    const {wallet_password} = this.state
    if(!wallet_password) return toastr.error("Please type in a password")

    try {
      const flag = true
      this.setState({load_wallet_btn_txt:"Loading..."})
      const message = "Loading Wallet"
      this.props.dispatch(
        loading({flag, message})
      )
      const {web3} = this.props.web3
      const wallet = await web3.eth.accounts.wallet.load(wallet_password)
      if(!wallet.length) throw 'No Address found' //No account_address found
      console.log(wallet)
      this.setState({load_wallet_btn_txt:"Load Wallet"})
      this.props.dispatch({
        type:"ADD_PUBLIC_ACCOUNT_ADDRESS",
        new_account:wallet[0].address
      })
      this.props.dispatch(
        stop_loading()
      )
      this.props.dispatch(
        set_has_wallet({
          has_wallet:true,
          wallet
        })
      )
      toastr.success("Wallet loaded sucesfully!")
    } catch (err) {
      this.setState({load_wallet_btn_txt:"Load Wallet"})

      this.props.dispatch(
        stop_loading()
      )
      console.log('err'.bgRed)
      console.log(err)
      toastr.error("Incorrect Password / No address found")
    }


  }
  
  create_wallet() {
    /* remove error class to inputs */
    this.remove_invalid_to_input(['pw','pw2'])

    /* Should maybe check for wallet? */
    const already_has_wallet = localStorage.getItem("web3js_wallet");
    if (already_has_wallet) {
      const conf = confirm("Looks like you already have a wallet");
      if(!conf)return
    }


    /* web3 api create wallet web3.eth.account */
    /* web3.eth.accounts.wallet.create(account#, random text) */
    const { pw, pw2, random_text } = this.state;
    // console.log({ pw, pw2, random_text });
    /* Verify pw and pw2 exist */
    if (!pw || !pw2) {
      /* add error class to inputs */
      this.add_invalid_to_input(['pw','pw2'])
      return toastr.error("A password is required to keep your wallet secure");
    }else if( pw != pw2){
      /* add error class to inputs */
      this.add_invalid_to_input(['pw','pw2'])
      toastr.error('Your passwords must match')
    }
    const {web3} = this.props.web3

    const wallet = web3.eth.accounts.wallet.create(1, random_text)
    const has_wallet = web3.eth.accounts.wallet.save(pw)
    console.log(has_wallet)
    if(has_wallet){
      this.props.dispatch(set_has_wallet({
        has_wallet, wallet
      }))
    }
    // const ecrypted_wallet = new_wallet.encrypt(pw)
    // console.log(ecrypted_wallet)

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

  handle_create_wallet_input(obj) {
    for (let key in obj) {
      this.setState({
        [key]: obj[key]
      });
    }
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
              <br />
              <br />
              <Account_Menu has_wallet={this.props.web3.has_wallet} />
              <br />
              <br />

              <div className="row">
                <div className="col-sm-12">
                  {/* <transition name="fade"> */}
                  <Fade_Left
                  show={!this.props.web3.has_wallet}>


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

                        {this.state.make_in_browser_wallet 
                        && (

                          <Create_in_browser_wallet
                            browser_wallet={this.state.browser_wallet_in_storage}
                            pw={this.state.pw}
                            pw2={this.state.pw2}
                            random_text={this.state.random_text}
                            onChange={this.handle_create_wallet_input}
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

                  <Fade_Left
                  show={this.props.web3.has_wallet}>
                  
                  {/* TRANSITION FADE HAS WALLET */}
                  {/* {this.props.web3.has_wallet && ( */}
                    <div key="has_wallet">
                    EDIT WALLET
                      <div className="row">
                        <div className="col-sm-12">
                          <table className="table mt-5">
                            <thead className="thead-inverse">
                              <tr>
                                <th className="center-text">#</th>
                                <th className="center-text">Account</th>
                                <th className="center-text">ETH Balance</th>
                                <th className="center-text">
                                  Shared Equity Tokens
                                </th>
                                <th className="center-text">
                                  View account details
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {this.props.user.public_addresses.map(
                                (address, index) => (
                                  <tr key={index}>
                                    <td className="center-text">{index}</td>
                                    <td className="center-text">{address}</td>
                                    <td
                                      className="center-text"
                                      data-account_balance={address}
                                    >
                                      {balance}
                                    </td>
                                    <td className="center-text">0</td>
                                    <td className="center-text">
                                      <button
                                        data-toggle="modal"
                                        data-target=".transactions-modal-lg"
                                        className="btn clickable"
                                        type="button"
                                        className="btn btn-info"
                                      >
                                        View Transactions
                                      </button>
                                    </td>
                                  </tr>
                                )
                              )}
                            </tbody>
                          </table>
                          {/* <!-- <button type="button" className="btn btn-primary" v-on:click="request_test_ether">Request Test Ether</button> --> */}
                          <br />
                          <br />
                          <div className="row">
                            <div className="col-12">
                              <table>
                              <tbody>
                                <tr>
                                  <td> Value:</td>
                                  <td>
                                    <input
                                      onChange={() =>
                                        this.setState({
                                          eth_val: event.target.value
                                        })
                                      }
                                      value={this.state.eth_val}
                                      id="ether_val_input"
                                      type="number"
                                    />
                                  </td>
                                </tr>
                                <tr>
                                  <td> To:</td>
                                  <td>
                                    <input
                                      name="eth_recipient"
                                      type="text"
                                      value={this.state.eth_recipient}
                                      onChange={() =>
                                        this.setState({
                                          eth_recipient: event.target.value
                                        })
                                      }
                                    />
                                  </td>
                                </tr>
                                </tbody>
                              </table>

                              <br />
                              <br />

                              <br />
                              <br />

                              <button
                                type="button"
                                className="btn btn-primary"
                                onClick={this.send_ether}
                              >
                                Send Ether
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                
                  </Fade_Left>

                  {/* </transition> */}
                </div>
              </div>
            </div>
          </div>
          <br />
          <br />
          <br />

          <div
            className="modal fade transactions-modal-lg"
            tabIndex="-1"
            data-backdrop="static"
            role="dialog"
            aria-labelledby="myLargeModalLabel"
            aria-hidden="true"
          >
            <div className="modal-dialog modal-lg">
              <div
                className="modal-content"
                style={{ background: "transparent", border: "none" }}
              >
                <div className="modal-body">
                  <div className="row">
                    <div className="col-sm-12">
                      <div className="row">
                        <div className="col-md-11 col-sm-12">
                          <h4 style={{ color: "#fff", fontWeight: "100" }}>
                            All Transactions
                          </h4>
                          <a
                            href="#"
                            data-dismiss="modal"
                            style={{ position: "absolute", top: 0, right: 0 }}
                          >
                            <i
                              className="icon-close icons"
                              aria-hidden="true"
                              style={{ color: "#fff", fontSize: "26px" }}
                            />
                          </a>
                          <div
                            className="card mt-3"
                            style={{ background: "#fff", padding: "10px" }}
                          >
                            <div className="col-sm-12">
                              {!this.state.transactions.length < 1 && (
                                <div>You don't have any transactions</div>
                              )}
                              {this.state.transactions.length > 0 && (
                                <div>
                                  <div className="row">
                                    <div className="col-sm-6 flex_center">
                                      <p>
                                        You have{" "}
                                        {this.state.transactions.length}{" "}
                                        transactions
                                      </p>
                                    </div>
                                    <div className="col-sm-6 flex_center">
                                      <p className="float_right">
                                        Current time -{" "}
                                        <strong>
                                          <Formatted_Date_Time />
                                        </strong>
                                      </p>
                                    </div>
                                  </div>
                                  <div className="row alert">
                                    <div className="col-sm-1 flex_center">
                                      <strong>Count</strong>
                                    </div>
                                    <div className="col-sm-4 flex_center">
                                      <strong>Type</strong>
                                    </div>
                                    <div className="col-sm-2 flex_center">
                                      <strong>Value</strong>
                                    </div>
                                    <div className="col-sm-2 flex_center">
                                      <strong>To</strong>
                                    </div>
                                  </div>
                                  {this.state.transactions.map(
                                    (tx_data, index) => (
                                      <div
                                        className={
                                          index % 2 == 0
                                            ? "even"
                                            : "odd" + " alert alert-dark "
                                        }
                                      >
                                        <p
                                          className="hidden-off-screen"
                                          id={`to_transaction_` + index}
                                        >
                                          {tx_data.to}
                                        </p>
                                        <div className="row relative">
                                          <small className="absolute neg_top right">
                                            {this.format_date(
                                              tx_data.timestamp
                                            )}
                                          </small>
                                          <div className="col-sm-1 flex_center">
                                            <p>
                                              #
                                              {this.state.transactions.length -
                                                index}
                                            </p>
                                            {!tx_data.on_receipt && (
                                              <p>Pending....</p>
                                            )}
                                          </div>
                                          <div className="col-sm-4 flex_center">
                                            {tx_data.transaction_type}
                                          </div>
                                          <div className="col-sm-2 flex_center">
                                            {toEth(tx_data.value)} Eth
                                          </div>
                                          <div
                                            className="col-sm-2 clickable"
                                            onClick={copy(
                                              "to_transaction_" + index
                                            )}
                                            title={tx_data.to}
                                          >
                                            {short_address(tx_data.to)}
                                          </div>
                                          {/* <!-- <div className='col-sm-10'>
                            <span v-htmlFor="event in tx_data.events" v-bind:className="['badge', 'm-1', 'bg-cornflowerblue', 'btn-like ']">{{event}}</span>

                    </div> --> */}
                                        </div>
                                      </div>
                                    )
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* End of transactions  modal */}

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
