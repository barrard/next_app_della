import React from 'react';
import { connect } from 'react-redux';


class Two_Factor_Auth extends React.Component{
  constructor(props) {
    super(props);
    this.state={}
  }
  render(){
    return(


<div className="modal fade" id="two_factor_auth_modal" tabindex="-1" role="dialog" aria-labelledby="myLargeModalLabel"
  aria-hidden="true">
  <div className="modal-dialog">
    <div className="modal-content" style="background: transparent; border: none;">

      <div className="modal-body">

        <div className="row">

          <div className="col-sm-12">
            <div className="row">
              <div className="col-md-11 col-sm-12">
                <h4 style="color: #fff; font-weight: 100;">Send Transaction</h4>
                <a href="#" data-dismiss="modal" style="position: absolute; top: 0; right: 0;">
                  <i className="icon-close icons" aria-hidden="true" style="color: #fff; font-size: 26px"></i>
                </a>

                <div className="card  mt-3" style="background: #fff; padding: 10px">
                  {/* <!-- <h4>Please review the transaction details below</h4> --> */}
                  <p>Transaction Type</p>
                  <small>{{two_factor_auth.transaction_type}}</small>
                  <div class='row flex_center'>
                    <div class='col-sm-6 '>
                      <hr>
                    </div>
                  </div>
                  <div className="container-fluid">
                    Current Eth Price ${{current_eth_price}}

                  </div>
                  {/* <!-- <div class='row flex_center'> */}
                    <div class='col-sm-6 '>
                      <hr>
                    </div>
                  </div> -->
                  <div>
                    <div class='row'>
                      <div class='col-sm-6'>
                        <hr>
                      </div>
                      <div class='col-sm-6'>
                        <hr>
                      </div>
                    </div>
                    <div class='row'>
                      <div class='col-sm-6 flex_center'>
                        Avg. Gas Price (Gwei)
                      </div>
                      {/* <!-- <div class='col-sm-6 flex_center'> */}
                        Median Wait Time
                      </div> -->
                    </div>

                    <div class='row'>
                      <div class='col-sm-6 flex_center'>
                        <input className="gas_price_input" step="0.1" type="number" v-model="two_factor_auth.gas_price">
                      </div>
                      <div class='col-sm-6'>

                        {/* <!-- <div class='row'> */}
                          <div class='col-sm-12 flex_center'>
                            {{two_factor_auth.median_time}} seconds
                          </div>
                        </div> -->
                        <div class='row'>
                          <div class='col-sm-12 flex_center'>
                            <small>Data provided by
                              <a target="_blank" href='https://ethgasstation.info/index.php'>
                                ETH Gas Station
                              </a>
                            </small>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class='row'>
                    <div class='col-sm-6'>
                      <hr>
                    </div>
                    <div class='col-sm-6'>
                      <hr>
                    </div>
                  </div>

                  <div className="container">
                    <div className="row">
                      <div class='col-sm-7 flex_center'>
                        Total gas required.
                      </div>
                      <div class='flex_center col-sm-4'>
                        {{two_factor_auth.gas_estimate + two_factor_auth.second_transaction_gas_estimate}}

                      </div>
                    </div>
                    <div class='row'>
                      <div class='flex_center col-sm-7'>
                        Transaction Fee ETH @{{two_factor_auth.gas_price}} GWei:
                      </div>
                      <div class='flex_center col-sm-4'>
                        {{eth_transaction_cost}}

                      </div>
                    </div>
                    <div class='row'>
                      <div class='flex_center col-sm-7'>
                        Transaction Fee USD
                      </div>
                      <div class='col-sm-4 flex_center'>
                        ${{dollar_transaction_cost}}
                      </div>
                    </div>
                    <div class='row'>
                      <div class='col-sm-12'>
                        <hr>
                      </div>

                    </div>
                    <div class='row'>
                      <div class='col-sm-4 flex_center'>
                        To:
                      </div>
                      <div class='col-sm-4 flex_center' :title='two_factor_auth.to'>
                        {{short_address(two_factor_auth.to)}}
                      </div>
                      <div class='col-sm-4 flex_center'>
                        <span>
                          <button onclick="copy('to_address')" className="btn btn-sm">COPY</button>
                        </span>
                        <p className="hidden-off-screen" id="to_address">{{two_factor_auth.to}}</p>

                      </div>
                    </div>
                    <div class='row'>
                      <div class='col-sm-4 flex_center'>
                        From:
                      </div>
                      <div class='col-sm-4 flex_center' :title='two_factor_auth.from'>
                        {{short_address(two_factor_auth.from)}}
                        <p className="hidden-off-screen" id="from_address">{{two_factor_auth.from}}</p>
                      </div>
                      <div class='col-sm-4 flex_center'>
                        <span>
                          <button onclick="copy('from_address')" className="btn btn-sm">COPY</button>
                        </span>
                      </div>
                    </div>
                    <div class='row'>
                      <div class='col-sm-4 flex_center'>
                        Value Sent
                      </div>
                      <div class='col-sm-4 flex_center'>
                        Trasaction Fee
                      </div>
                      <div class='col-sm-4 flex_center'>
                        Total
                      </div>
                    </div>
                    <div class='row'>
                      <div class='col-sm-4 flex_center'>
                        {{value_ether}}
                      </div>
                      <div class='col-sm-4 flex_center'>
                        {{eth_transaction_cost}}
                      </div>
                      <div class='col-sm-4 flex_center'>
                        {{total_transaction_cost}}
                      </div>
                    </div>

                    <div class='row'>
                        <div class='col-sm-6 flex_center'>
                          <label for="Current Balace">Current Balace</label>
                        </div>
                        <div class='col-sm-6 flex_center'>
                            Balance remaining
                        </div>
                      </div>
                      <div class='row'>
                          <div class='col-sm-6 flex_center'>
                            {{balance}}
                          </div>
                          <div :className="[ remaining_balance < 0 ? 'alert-danger': '']" class='col-sm-6 flex_center'>
                              {{remaining_balance}}
                          </div>
                        </div>

                    <div class='row'>
                      <div class='col-sm-12'>
                        <hr>
                      </div>

                    </div>
                    <div class='row'>
                      <div class='col-sm-4 flex_center'>
                        <label for="Wallet Password">Password</label>
                      </div>
                      <div class='col-sm-4 flex_center'>
                          <input 
                            className={!incorrect_wallet_password ? 'is_valid' : 'is_invalid'}
                            type="password" placeholder="Wallet Password" 
                            value={this.state.two_factor_auth.wallet_password}>
                        </div>

                      <div class='col-sm-4 flex_center'>
                        <button onClick="submit_singed_tansaction" 
                          disabled ={remaining_balance < 0 || 
                                      transaction_in_progress  || 
                                      !two_factor_auth.wallet_password}
                          className="btn btn-sm btn-primary">
                            Submit
                        </button>
                      </div>


                    </div>
                    <transition name="slide-fade">
                        <div class='row' key="verifying_wallet_password" v-if="verifying_wallet_password">
              
                            <div class='col-sm-12 flex_center'>
                               <small className="alert-link">Verifying Password...</small>
                             </div>
                       </div>
                       <div v-else class='row' key="not_verifying_wallet_password">
                           <div class='col-sm-6 flex_center'>
                               <small className="alert-link"><a href='#recover_wallet_password'>Forgot your password?</a></small>
                           </div>
                           <transition name="slide-fade">

                             <div v-if="incorrect_wallet_password" key="incorrect_wallet_password" class='col-sm-6'>
                               <small class='text-danger'>Incorrect wallet password</small>
                             </div>
                            </transition>

                       </div>
                    </transition>

 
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
</div>




    )
  }
}


function mapStateToProps(state) {
  const { user, csrf, locals } = state;
  return { ...user, ...csrf, ...locals };
}


export default connect(mapStateToProps)(Two_Factor_Auth);