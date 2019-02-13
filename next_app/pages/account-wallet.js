import React from 'react';
import { connect } from 'react-redux';

import Main_Layout from '../layouts/Main_Layout.js';
import Account_Menu from "../components/user/Account_Menu.js";
import {Formatted_Date_Time} from '../components/small_ui_items.js'
class Account_Wallet extends React.Component{
  constructor(props) {
    super(props);
    this.state={
      transactions:[] /* transactions.reverse() */,
      balance: 'Aquiring Balance....',
      main_account: this.props.user.public_addresses[0],
      eth_recipient: "0x763D9dD7401266BCEAB676a57935606808083a58",
      eth_val: 0.001,
      pw: '',
      pw2: '',
      random_text: '',
      parsed_transactions: [],
      //two_factor_auth
      current_eth_price:this.props.locals.current_eth_price,
      transaction_processing: false,
      verifying_wallet_password: false,
      incorrect_wallet_password: false,
      two_factor_auth: {
        user_id:'',
        gas_estimate: 21000,
        wallet_password: '',
        gas_price: 8,
        median_time: 30,
        transaction_type: '',
        to: '',
        from: '',
        value: 0,
        fn_data: {
          fn: '',
          args: []
        }
      },
    }
    this.create_wallet = this.create_wallet.bind(this);
    this.send_ether = this.send_ether.bind(this)
    this.get_balance = this.get_balance.bind(this)
  }

  static async getInitialProps(){
    console.log('KISS MY getInitialProps')
    // const transactions = <%- JSON.stringify(transactions) %>
    return {}

  }
  componentDidMount(){
          //TWO FACTOR AUTH
			if(this.props.user)this.state.two_factor_auth.user_id = this.props.user._id

      console.log(this.props.user.has_wallet)
      console.log('created')
      this.get_balance()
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
      transaction_in_progress(){
				if(user){return user.transaction_in_progress}
			}
      remaining_balance() {
        return this.balance - this.total_transaction_cost
      }
      value_ether() {
        return toEth(this.state.two_factor_auth.value)
      }
      total_transaction_cost() {
        return parseFloat(parseFloat(this.value_ether) + parseFloat(this.eth_transaction_cost)).toFixed(6)
      }
      eth_transaction_cost() {                             //this number is Gwei, 1 million wei
        return toEth(this.state.two_factor_auth.gas_estimate * (this.state.two_factor_auth.gas_price * 1000000000))
      }
      dollar_transaction_cost() {
        let val = (this.eth_transaction_cost * this.current_eth_price).toFixed(6)
        return val
      }//TWO FACTOR AUTH




      get_balance () {
        this.balance = 'Aquiring balance'
        get_eth_balance(this.props.user.public_addresses[0], (resp) => {
          if (resp.err) {
            this.current_balance = 'Error gettign eth balance'
          } else {
            this.balance = resp.resp.balance
          }
        })
      }

      submit_singed_tansaction() {
        hide_two_factor_auth_modal()

        console.log('SEND IT!')
        console.log(this.state.two_factor_auth.fn_data)
        let fn = this.state.two_factor_auth.fn_data.fn
        let args = this.state.two_factor_auth.fn_data.args
        fn(...args)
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
        console.log('SEND ETH!!!!!!!!!!!!!!')
        console.log(e)
        console.log('RUN IT')
        console.log('DONE IT')

        //disable UI to prevent double sending
        var btn = e.target
        $(btn).prop("disabled", true);
        $('#ether_val_input').prop("disabled", true);
        const to = this.eth_recipient
        const val = web3.toWei(this.eth_val, 'ether')
        
        //two factor auth modal 
        var two_factor_auth = JSON.stringify(this.state.two_factor_auth)
        //after we have the info, the user needs to enter a password / verify authority
        if (this.state.two_factor_auth.wallet_password) this.verifying_wallet_password = true
        this.props.user.transaction_in_progress = true
        if(this.state.two_factor_auth.wallet_password) start_spinner('Verifying password')
        else start_spinner()
        //two factor auth modal 

        $.post('/send_eth_to', {
          to, val, _csrf:this.props.csrf, two_factor_auth
        }, (resp) => {
          this.props.user.transaction_in_progress = false
          stop_spinner()
          console.log('send_ether ajax response')
          console.log(resp)
          $(btn).prop("disabled", false);
          $('#ether_val_input').prop("disabled", false);
          this.props.user.transaction_in_progress = false//two factor auth
          this.verifying_wallet_password = false//two factor auth


          if (resp.err) {
            console.log('show it?')
            this.props.user.transaction_in_progress = false
						this.state.two_factor_auth.gas_estimate = 0
						this.state.two_factor_auth.wallet_password = ''
            show_modal('two_factor_auth_modal')
            toast(resp.err, "ERROR");

          }

          if (!resp.err && resp.resp) {
            if (resp.resp.incorrect_wallet_password) {
              this.incorrect_wallet_password = true
              show_two_factor_auth_modal()
              return toast('Incorrect Password', "ERROR")
            }

            if (resp.resp.two_factor_auth) {
              console.log('Got gas estimate')
              start_spinner('Looking up average Gas price...')
              this.state.two_factor_auth.gas_estimate = resp.resp.two_factor_auth.gas_estimate
              this.state.two_factor_auth.to = resp.resp.two_factor_auth.to
              this.state.two_factor_auth.from = resp.resp.two_factor_auth.from
              this.state.two_factor_auth.value = resp.resp.two_factor_auth.value
              // this.state.two_factor_auth.transaction_type = "Send Ether"
              this.state.two_factor_auth.fn_data = {
                fn: this.send_ether, args: [e]
              }
              start_spinner('getting average gas price')
              setTimeout(async () => {
                const { median_price, median_time } = await gas_station_data()
                this.state.two_factor_auth.gas_price = median_price
                this.state.two_factor_auth.median_time = median_time
                  stop_spinner()
                  show_modal('two_factor_auth_modal')
              }, 0)

            } else if (resp.resp.transaction_processing) {
              //Password was matched, and we will notify via sockets when done!
              this.props.user.transaction_in_progress = true
              //reset two_factor_auth credentials
              this.state.two_factor_auth.gas_estimate = undefined
              this.state.two_factor_auth.wallet_password = undefined
              this.state.two_factor_auth.to = undefined
              this.state.two_factor_auth.from = undefined
              this.state.two_factor_auth.value = undefined
              this.state.two_factor_auth.transaction_type = ""
              hide_modal('two_factor_auth_modal')

              dynamic_message('warning', 'Transaction Processing......')
              return toast('Transaction processing.....', "INFO")
            }

          }


          // client_side_resp_handling_toast(resp)  
          this.get_balance()


          //TODO parse resp function, look for error, or success?

        })
      }
      create_wallet() {
        alert('TODO!! client side wallet!!')
        // start_spinner()
        // $.post('/create_wallet', {
        //   _csrf: this.props.csrf,
        //   pw: this.pw,
        //   pw2: this.pw2,
        //   text: this.text
        // },
        //   (resp) => {
        //     stop_spinner()
        //     // console.log('resp')
        //     console.log(resp)
        //     // console.log('should have error')
        //     // console.log(resp.err)
        //     // console.log(resp.err ? 'true' : 'false')

        //     if (resp.err) {
        //       console.log('if error is true')
        //       if (Array.isArray(resp.err)) {
        //         resp.err.forEach(err => {
        //           console.log('printing error')
        //           new Toast(err.msg, Toast.TYPE_ERROR, 3500)
        //         });
        //       } else {
        //         new Toast('An error occured....', Toast.TYPE_ERROR, 3500)
        //         new Toast(resp.err, Toast.TYPE_ERROR, 3500)

        //       }

        //     } else if (resp.resp) {//resp
        //       // console.log(resp)
        //       new Toast("Wallet Created", Toast.TYPE_DONE, 3500)
        //       this.props.user = resp.resp
        //       this.get_balance()



        //     }
        //   })
      }


      


  render(){
    return(
      <Main_Layout>





<div className="container-fluid">
  <div className="row">

    <div className="col-sm-12">
    <br />
    <div className='row hidden-sm-down'>
                <br />
              </div>
      <h1>Wallet</h1>
      <br />
      <br />
      <Account_Menu has_wallet={this.props.user.has_wallet} />
      <br />
      <br />

      <div className="row">
        <div className="col-sm-12">
          <h3>Manage your HD wallet</h3>
          <a target="_blank" href='https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki'>BIP32</a>
          <br />
          <a target="_blank" href='https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki'>BIP39</a>
          <br />
          <a target="_blank" href='https://github.com/bitcoin/bips/blob/master/bip-0044.mediawiki'>BIP44</a>
          <br />
          <p>Created with
            <a target="_blank" href='https://github.com/ConsenSys/eth-lightwallet'>Eth Lightwallet</a>
          </p>
          <p>This is still in testing phase, we don not recommend you store large amounts of ETH here. </p>

          {/* <transition name="fade"> */}
            {!this.props.user.has_wallet &&
            <div key="not_has_wallet">
              <p>A wallet is required to use this app</p>

              <div className="row">
                <div className="form-group col-md-3 ">
                  <label htmlFor="random_text">Add random text to create more entropy for a more secure wallet</label>

                  <textarea 
                    value={this.state.random_text}
                    onChange={()=>this.setState({random_text:event.target.value})}

                    placeholder="add random text to create more entropy for your new wallet. See BIP39 "
                    className="form-control form-control-lg" 
                    name="rndom_text" id="" cols="30" rows="5">
                  </textarea>
                </div>

                <div className="col-md-3 form-group">
                  <label htmlFor="pw">Password</label>

                  <input 
                    className="form-control form-control-lg" 
                    type="password" 
                    onChange={()=>this.setState({pw:event.target.value})}
                    value={this.state.pw} 
                    placeholder="please dont forget your password" />
                  <br />
                  <label htmlFor="pw2">Confirm Password</label>

                  <input 
                    onChange={()=>this.setState({pw2:event.target.value})}
                    className="form-control form-control-lg" 
                    type="password" value={this.state.pw2} 
                    placeholder="please dont forget your password" />
                  <br />
                </div>

                <div className="col-md-3">

                </div>
              </div>
              <div className="row">
                <br />
                <br />
                <button 
                  onClick={this.create_wallet} 
                  className="btn btn-primary">
                  Create a Wallet
                </button>
                <br />
              </div>
            </div>}


            {this.props.user.has_wallet &&
            <div  key="has_wallet">
              <div className="row">
                <div className="col-sm-12">
                  <table className="table mt-5">
                    <thead className="thead-inverse">
                      <tr>
                        <th className="center-text">#</th>
                        <th className="center-text">Account</th>
                        <th className="center-text">ETH Balance</th>
                        <th className="center-text">Shared Equity Tokens</th>
                        <th className="center-text">View account details</th>
                      </tr>
                    </thead>
                    <tbody>

                      {this.props.user.public_addresses.map((address, index)=>(
                      <tr key={index}>
                        <td className="center-text">
                          {index}
                        </td>
                        <td className="center-text">
                          {address}
                        </td>
                        <td className="center-text" data-account_balance={address}>{balance}</td>
                        <td className="center-text">0</td>
                        <td className="center-text">
                          <button data-toggle="modal" data-target=".transactions-modal-lg" className="btn clickable" type="button"
                            className="btn btn-info">
                            View Transactions
                          </button>
                        </td>
                      </tr>))}


                    </tbody>
                  </table>
                  {/* <!-- <button type="button" className="btn btn-primary" v-on:click="request_test_ether">Request Test Ether</button> --> */}
                  <br />
                  <br />
                  <div className="row">
                    <div className="col-12">
                      <table>
                        <tr>
                          <td> Value:</td>
                          <td>
                            <input 
                              onChange={()=>this.setState({eth_val:event.target.value})}                    
                              value={this.state.eth_val} 
                              id="ether_val_input" type="number"
                            />
                          </td>
                        </tr>
                        <tr>
                          <td> To:</td>
                          <td>
                            <input name="eth_recipient" type="text" 
                              value={this.state.eth_recipient}
                              onChange={()=>this.setState({eth_recipient:event.target.value})}                    
                            />
                          </td>
                        </tr>
                      </table>

                      <br />
                      <br />


                      <br />
                      <br />

                      <button 
                        type="button" 
                        className="btn btn-primary" 
                        onClick={this.send_ether}>
                        Send Ether
                      </button>


                    </div>
                  </div>
                </div>
              </div>
            </div>}

          {/* </transition> */}


        </div>

      </div>


    </div>



  </div>
  <br />
  <br />
  <br />

  <div className="modal fade transactions-modal-lg" tabIndex="-1" data-backdrop="static" role="dialog" aria-labelledby="myLargeModalLabel"
    aria-hidden="true">
    <div className="modal-dialog modal-lg">
      <div className="modal-content" style={{background: 'transparent', border: 'none'}}>
        <div className="modal-body">

          <div className="row">
            <div className="col-sm-12">
              <div className="row">
                <div className="col-md-11 col-sm-12">
                  <h4 style={{color: '#fff', fontWeight: '100'}}>All Transactions</h4>
                  <a href="#" data-dismiss="modal" style={{position: 'absolute', top: 0, right: 0}}>
                    <i className="icon-close icons" aria-hidden="true" style={{color: '#fff', fontSize: '26px'}}></i>
                  </a>
                <div className="card mt-3" style={{background: '#fff', padding: '10px'}}>

                  <div className="col-sm-12">
                    {!this.state.transactions.length < 1 &&
                    <div >
                      You don't have any transactions
                    </div>}
                    {this.state.transactions.length > 0 &&
                    <div>
                        <div className='row'>
                          <div className='col-sm-6 flex_center'>
                              <p>You have {this.state.transactions.length} transactions</p>
                          </div>
                          <div className='col-sm-6 flex_center'>
                              <p className="float_right">Current time -  <strong><Formatted_Date_Time /></strong></p>
                          </div>
                        </div>
                        <div className='row alert'>
                          <div className='col-sm-1 flex_center'>
                            <strong>Count</strong>
                          </div>
                          <div className='col-sm-4 flex_center'>
                            <strong>Type</strong>
                          </div>
                          <div className='col-sm-2 flex_center'>
                            <strong>Value</strong>
                          </div>
                          <div className='col-sm-2 flex_center'>
                            <strong>To</strong>
                          </div>
                        </div>
                      { this.state.transactions.map((tx_data, index)=>(
                      <div className={index%2 == 0 ? 'even' : 'odd' + ' alert alert-dark '}>
                          <p className="hidden-off-screen" id={`to_transaction_`+index}>{tx_data.to}</p>
                        <div className="row relative">
                          <small className="absolute neg_top right">{this.format_date(tx_data.timestamp)}</small>
                          <div className='col-sm-1 flex_center'>
                            <p>#{this.state.transactions.length - index}</p>
                            {!tx_data.on_receipt &&
                            <p >Pending....</p>}

                          </div>
                          <div className='col-sm-4 flex_center'>
                            {tx_data.transaction_type}
                          </div>
                          <div className='col-sm-2 flex_center'>
                            {toEth(tx_data.value)} Eth
                          </div>
                          <div 
                            className='col-sm-2 clickable' 
                            onClick={copy('to_transaction_'+index)} title={tx_data.to}>
                            {short_address(tx_data.to)}
                          </div>
                          {/* <!-- <div className='col-sm-10'>
                            <span v-htmlFor="event in tx_data.events" v-bind:className="['badge', 'm-1', 'bg-cornflowerblue', 'btn-like ']">{{event}}</span>

                    </div> --> */}
                        </div>
                      </div>))}

                    </div>}

                  </div>
                </div>


              </div>
              </div>

            </div>





          </div>
        </div>
      </div>
    </div>
  </div>{/* End of transactions  modal */}


  {/* <% include partials/two_factor_auth.ejs%> */}

</div>




      



      </Main_Layout>
    )
  }
}


function mapStateToProps(state) {
  const { user, csrf, locals } = state;
  return { ...user, ...csrf, ...locals };
}


export default connect(mapStateToProps)(Account_Wallet);