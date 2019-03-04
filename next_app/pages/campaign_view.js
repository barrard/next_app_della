import React from "react";
import { connect } from "react-redux";
import { toastr } from "react-redux-toastr";
import web3 from 'web3'
import moment from 'moment'
import Main_Layout from "../layouts/Main_Layout.js";

class Campaign extends React.Component {
  constructor(props) {
    super(props);
    console.log(props);
    this.state = {
      token_details_fetching: false,
      refund_value: null,
      user_has_this_token: false,
      number_tokens_user_has: 0,
      transaction_sent: false,
      number_tokens_to_purchase: "",
      web3:props.web3.web3,

      goal: parseInt(props.campaign_data.dollar_goal).toLocaleString("en-US"),
      downpayment: parseInt(props.campaign_data.downpayment).toLocaleString("en-US"),
      new_comment: "",
      total_token_supply: 0,
      crowdsale_token_balance: 0,
      days_left: "",
      hours_left: "",
      minutes_left: "",
      campaign_events: [],
      campaign_socket_room: {}
    };

    // this.calculated_percent_funded = this.calculated_percent_funded.bind(this)
  }

  static async getInitialProps({ query }) {
    const API_SERVER = "http://localhost:3000";
    console.log(query);
    // log(`${API_SERVER}/crowdsale/get_campaign/${crowdsale_id}`)
    let campaign = await fetch(`
    ${API_SERVER}/crowdsale/get_campaign/${query.campaign_id}
    `);
    let campaign_data = await campaign.json();
    const campaign_owner_data = await fetch(`
    ${API_SERVER}/user/get_campaign_owner/${campaign_data.user_id}
    `);
    console.log("campaign_owner_data")
    const campaign_owner = await campaign_owner_data.json()

    console.log({campaign_data, campaign_owner});

    return { campaign_data, campaign_owner };
  }

  componentWillMount() {
    console.log("MOUNTED");
/* TODO SET UP SOCKETS!! */
    // socket.on("token_purchase_confirm", updated_crowdsale_data => {
    //   console.log("");
    //   console.log(updated_crowdsale_data.weiRaised);
    //   console.log(this.props.campaign_data.weiRaised);
    //   this.props.campaign_data.weiRaised = updated_crowdsale_data.weiRaised;
    //   toast("A token was just purchased", "INFO");
    //   // for(k in updated_crowdsale_data){//WTF is this?  updated crowdsale has los of other keys dont need
    //   // 	if(this.crowdsale[k] == undefined) continue
    //   // 	 this.crowdsale[k] = updated_crowdsale_data[k]
    //   // }
    //   console.log(this.props.campaign_data.weiRaised);
    //   console.log(updated_crowdsale_data);
    //   this.get_token_details();
    //   get_eth_balance(web3.selected_wallet.address, eth_balance => {
    //     if (eth_balance.err) {
    //       this.balance = "Error gettign eth balance";
    //     } else {
    //       this.balance = eth_balance.resp.balance;
    //     }
    //     console.log(eth_balance);
    //   });
    // });
    this.props.campaign_data.events.forEach(event => {
      let parsed_event = {};
      let event_details = JSON.parse(event);
      parsed_event.event = event_details.event;
      parsed_event.time = event_details.event_time;
      parsed_event.blockNumber = event_details.blockNumber;
      parsed_event.blockHash = event_details.blockHash;
      parsed_event.transactionHash = event_details.transactionHash;
      for (key in event_details.returnValues) {
        if (isNaN(key)) {
          parsed_event[key] = event_details.returnValues[key];
        }
      }
      this.state.campaign_events.push(parsed_event);
    });


  }

  componentDidMount() {
    const {selected_wallet} = this.props.web3
    //init map is crowdsale has map info
    // if(this.props.campaign_data.formatted_address){
    console.log("has an address");
    var map_marker = {
      lat: this.props.campaign_data.lat,
      lng: this.props.campaign_data.lng
    };
    if(typeof google !== 'undefined'){//make sure google is loaded

    var map = new google.maps.Map(document.getElementById("map"), {
      zoom: 14,
      center: map_marker,
      disableDefaultUI: true
    });
    console.log(map);
    // var map_marker = {lat: 19.4590307, lng: -155.409995};
    // var map2 = new google.maps.Map(document.getElementById('map2'), {
    //   zoom: 7,
    //   center: map_marker,
    //   disableDefaultUI: true
    // });

    var iconBase = "https://maps.google.com/mapfiles/kml/pal3/";

    var map_marker = new google.maps.Marker({
      position: map_marker,
      map: map,
      icon: iconBase + "icon23.png"
    });
  }

    if (this.props.user) {
      //get balance usrs main account
      if (selected_wallet && selected_wallet.address) {
        console.log(selected_wallet.address);
        get_eth_balance(selected_wallet.address, resp => {
          if (resp.err) {
            this.balance = "Error gettign eth balance";
          } else {
            this.balance = resp.resp.balance;
          }
          console.log(resp);
        });
      }
    }

    //check state of campaign, look for goal, finalized, time??

    //check time
    var close = new moment(this.props.campaign_data.closingTime * 1000);
    var now = new moment();
    if (close > now) {
      var data = moment.duration(close.diff(now));
      this.days_left = data._data.days;
      this.hours_left = data._data.hours;
      this.minutes_left = data._data.minutes;
    } else {
      console.log("THIS IS OVER!!");
      if (!this.props.campaign_data.hasClosed) {
        this.props.campaign_data.hasClosed = true;
      }
    }

    if (this.props.campaign_data.is_deployed) {
      this.get_token_details();
    }
  }

  claim_refund() {
    const refund_btn = $("#refund_btn");
    //two factor auth modal
    var two_factor_auth = JSON.stringify(this.two_factor_auth);
    //after we have the info, the user needs to enter a password / verify authority
    this.props.user.transaction_in_progress = true;
    if (this.two_factor_auth.wallet_password) {
      start_spinner("Verifying password");
      this.verifying_wallet_password = true;
    } else {
      start_spinner();
    }
    //two factor auth modal
    disable_ui(refund_btn);
    const crowdsale_address = this.props.campaign_data.deployed_address;
    $.post(`/claim_refund/`, {
      two_factor_auth,
      crowdsale_address,
      _csrf
    }).then(resp => {
      stop_spinner();
      enable_ui(refund_btn);
      console.log(resp);

      this.props.user.transaction_in_progress = false; //two factor auth
      this.verifying_wallet_password = false; //two factor auth
      // first check for errors
      if (resp.err) {
        this.props.user.transaction_in_progress = false;
        this.two_factor_auth.gas_estimate = 0;
        this.two_factor_auth.wallet_password = "";
        console.log("show it?"); //dont show two factor auth modal
        toast("Error trying to Claim Refund", "ERROR");
        // show_modal('two_factor_auth_modal')
        toast(resp.err, "ERROR");
      }
      //if no err, then look for posible responses
      if (!resp.err && resp.resp) {
        if (resp.resp.incorrect_wallet_password) {
          this.incorrect_wallet_password = true;
          show_two_factor_auth_modal();
          return toast("Incorrect Password", "ERROR");
        }
        if (resp.resp.two_factor_auth) {
          console.log("Got gas estimate");
          start_spinner("Getting gas estimate");
          this.two_factor_auth.gas_estimate =
            resp.resp.two_factor_auth.gas_estimate;
          this.two_factor_auth.to = resp.resp.two_factor_auth.to;
          this.two_factor_auth.from = resp.resp.two_factor_auth.from;
          this.two_factor_auth.value = resp.resp.two_factor_auth.value;
          // this.second_transaction_gas_estimate = 87343//to include the second transaction for selling tokens..

          this.two_factor_auth.fn_data = {
            fn: this.claim_refund,
            args: []
          };

          setTimeout(async () => {
            const { median_price, median_time } = await gas_station_data();
            this.two_factor_auth.gas_price = median_price;
            this.two_factor_auth.median_time = median_time;
            stop_spinner();
            show_modal("two_factor_auth_modal");
          }, 0);
        } else if (resp.resp.transaction_processing) {
          //Password was matched, and we will notify via sockets when done!
          this.props.user.transaction_in_progress = true;
          //reset two_factor_auth credentials
          this.two_factor_auth.gas_estimate = undefined;
          this.two_factor_auth.wallet_password = undefined;
          this.two_factor_auth.to = undefined;
          this.two_factor_auth.from = undefined;
          this.two_factor_auth.value = undefined;
          this.second_transaction_gas_estimate = 0; //specific to offer tokens for sale
          hide_modal("two_factor_auth_modal");

          dynamic_message("warning", "Transaction Processing......");
          return toast("Transaction processing.....", "INFO");
        }
      }
    });
  }

  check_refund() {
    this.token_details_fetching = true;
    $.get(`/check_refund_balance/${this.props.campaign_data.vault}`).then(balance => {
      this.token_details_fetching = false;
      console.log(balance);
      console.log(balance.resp);
      this.setState({
        refund_value: web3.utils.fromWei(balance.resp, 'ether')
      })
    });
  }

  buy_tokens(e) {
    if (!this.state.number_tokens_to_purchase) {
      toast("Please specify how many tokens you want to buy", "INFO");
      return;
    }
    if (this.transaction_sent) {
      toast("One transaction at a time", "WARNING");
      return;
    }

    //two factor auth modal
    var two_factor_auth = JSON.stringify(this.two_factor_auth);
    //after we have the info, the user needs to enter a password / verify authority
    if (this.two_factor_auth.wallet_password)
      this.verifying_wallet_password = true;
    this.props.user.transaction_in_progress = true;
    if (this.two_factor_auth.wallet_password)
      start_spinner("Verifying password");
    else start_spinner();
    //two factor auth modal

    const btn = e.target;

    $(btn).prop("disabled", true);
    $("#number_tokens_to_purchase_input").prop("disabled", true);

    this.transaction_sent = true;

    $.post(
      `/buy_token`,
      {
        _csrf: _csrf,
        crowdsale_address: this.props.campaign_data.deployed_address,
        token_amount: this.state.number_tokens_to_purchase,
        two_factor_auth
        // account_number:0 //user needs to choose which accoun they want to use
      },
      resp => {
        stop_spinner();
        this.transaction_sent = false;
        $(btn).prop("disabled", false);
        $("#number_tokens_to_purchase_input").prop("disabled", false);
        this.props.user.transaction_in_progress = false; //two factor auth
        this.verifying_wallet_password = false; //two factor auth

        console.log(resp);

        if (resp.err) {
          this.state.number_tokens_to_purchase = 0;
          this.props.user.transaction_in_progress = false;
          this.two_factor_auth.gas_estimate = 0;
          this.two_factor_auth.wallet_password = "";
          console.log("show it?");
          toast("Error trying to Buy tokens", "ERROR");
          // show_two_factor_auth_modal()
          toast(resp.err, "ERROR");
        }

        if (!resp.err && resp.resp) {
          if (resp.resp.incorrect_wallet_password) {
            this.incorrect_wallet_password = true;
            show_two_factor_auth_modal();
            return toast("Incorrect Password", "ERROR");
          }

          if (resp.resp.two_factor_auth) {
            start_spinner("Getting Gas Cost Average");
            console.log("Got gas estimate");
            this.two_factor_auth.gas_estimate =
              resp.resp.two_factor_auth.gas_estimate;
            this.two_factor_auth.to = resp.resp.two_factor_auth.to;
            this.two_factor_auth.from = resp.resp.two_factor_auth.from;
            this.two_factor_auth.value = resp.resp.two_factor_auth.value;
            this.two_factor_auth.fn_data = {
              fn: this.buy_tokens,
              args: [e]
            };

            setTimeout(async () => {
              const { median_price, median_time } = await gas_station_data();
              this.two_factor_auth.gas_price = median_price;
              this.two_factor_auth.median_time = median_time;
              stop_spinner();
              show_modal("two_factor_auth_modal");
            }, 0);
          } else if (resp.resp.transaction_processing) {
            this.state.number_tokens_to_purchase = 0;
            //Password was matched, and we will notify via sockets when done!
            this.props.user.transaction_in_progress = true;
            //reset two_factor_auth credentials
            this.two_factor_auth.gas_estimate = undefined;
            this.two_factor_auth.wallet_password = undefined;
            this.two_factor_auth.to = undefined;
            this.two_factor_auth.from = undefined;
            this.two_factor_auth.value = undefined;
            this.two_factor_auth.transaction_type = "";
            hide_modal("two_factor_auth_modal");

            dynamic_message("warning", "Transaction Processing......");
            return toast("Transaction processing.....", "INFO");
          }
        }

        this.get_token_details();
        get_eth_balance(web3.selected_wallet.address, eth_balance => {
          if (eth_balance.err) {
            this.balance = "Error gettign eth balance";
          } else {
            this.balance = eth_balance.resp.balance;
          }
          console.log(eth_balance);
        });
      }
    );
  }
  // get_time_since(time) {
  // 	console.log(time)
  // 	const d = moment.duration(moment().diff(new moment(time)))._data
  // 	var timestamp = ''
  // 	if (d.days) timestamp += `${d.days} days `
  // 	if (d.hours) timestamp += `${d.hours} hours `
  // 	if (d.minutes) timestamp += `${d.minutes} minutes `
  // 	if (d.seconds) timestamp += `${d.seconds} seconds `
  // 	timestamp += 'ago'
  // 	return timestamp

  // }
  focus_comment_textarea() {
    const comments_tab = $('[href="#comments"]');
    comments_tab.click();
    const textarea = $("#comment_textarea");
    textarea.focus();
  }

  submit_comment() {
    if (this.new_comment.length < 2) return;
    let text = this.new_comment;
    let author_id = this.props.user._id;
    let user_img = this.props.user.main_profile_img;
    let author_name = `${this.props.user.firstname} ${this.props.user.lastname}`;
    let crowdsale_id = this.props.campaign_data._id;
    $.post(
      "/create_comment",
      {
        _csrf,
        text,
        author_id,
        crowdsale_id
      },
      resp => {
        if (resp.err) {
          console.log(resp.err);
          new Toast("An error occured....", Toast.TYPE_ERROR, 3000);
        } else {
          console.log(resp);
          this.props.campaign_data.comments.push({
            text,
            date: new Date(),
            author_id: {
              main_profile_img: this.props.user.main_profile_img,
              firstname: this.props.user.firstname,
              lastname: this.props.user.lastname
            }
          });
          this.new_comment = "";
          new Toast("Comment Submited!", Toast.TYPE_DONE, 3000);
        }
      }
    );
  }

  like(crowdsale_id) {
    //add follower after updating the DB
    $.post(
      "/like",
      {
        crowdsale_id,
        _csrf
      },
      resp => {
        console.log(resp);
        if (resp.err) {
          toast(resp.err, "WARN");
        }
        if (resp.resp) {
          //updated_crowdsale_user_likes, updated_user_likes
          this.props.user.liked_crowdsales = resp.resp.updated_user_likes;
          this.props.campaign_data.user_likes = resp.resp.updated_crowdsale_user_likes;
        }
        // console.log(this.props.user)
      }
    );
  }

  get_token_details() {
    this.token_details_fetching = true;
    $.get(
      `/get_token_details/${this.props.campaign_data.token_address}/${
        this.props.campaign_data.deployed_address
      }`,
      token_details => {
        this.token_details_fetching = false;
        console.log(token_details);
        if (token_details.resp) {
          // var data = JSON.parse(token_details.body)
          var data = token_details.resp;
          this.state.total_token_supply = data.total_supply;
          this.state.crowdsale_token_balance = data.crowdsale_balance;
          if (data.user_balance) {
            this.number_tokens_user_has = data.user_balance;
            this.props.user_has_this_token = true;
          }
        }
      }
    );
  }

  eth_raised() {
    return web3.utils.fromWei(this.props.campaign_data.weiRaised, "ether");
  }
  calculated_dollar_raised() {
    return (this.eth_raised() * this.props.locals.CURRENT_ETH_PRICE).toFixed(2);
  }

  calculated_amount_tokens() {
    return Math.ceil(this.props.campaign_data.dollar_goal / this.props.locals.DOLLARS_PER_TOKEN);
  }
  calculated_eth_per_token() {
    return (
      Math.round((this.props.locals.DOLLARS_PER_TOKEN / this.props.locals.CURRENT_ETH_PRICE) * 1000) / 1000
    );
  }
  calculated_total_eth() {
    return (
      Math.round(
        this.calculated_amount_tokens() * this.calculated_eth_per_token() * 1000
      ) / 1000
    );
  }
  calculated_percent_funded() {
    const {web3} = this.state
    if (this.props.campaign_data.is_deployed) {
      return 'TODO'
      // return (
      //   web3
      //     .utils.toBN(this.props.campaign_data.weiRaised)
      //     .div(web3.utils.toBN(this.props.campaign_data.goal)) * 100
      // ).toFixed(2);
    } else {
      return (
        (this.props.campaign_data.downpayment / this.props.campaign_data.dollar_goal) *
        100
      ).toFixed(2);
    }
  }
  calculated_end_of_crowdsale_total_raised_enough() {
    console.log(this.calculated_total_eth() * this.props.locals.CURRENT_ETH_PRICE);
    console.log(
      this.calculated_total_eth() * this.props.locals.CURRENT_ETH_PRICE >=
        this.props.campaign_data.dollar_goal
    );
    return (
      this.calculated_total_eth() * this.props.locals.CURRENT_ETH_PRICE >=
      this.props.campaign_data.dollar_goal
    );
  }

  render() {
    console.log(this.props);
    return (
      <Main_Layout> 
      {/* // <!-- SHARE THIS -->
      // <!-- <script type='text/javascript' src='//platform-api.sharethis.com/js/sharethis.js#property=5bab45436b67f20011e39aec&product=inline-share-buttons' async='async'></script> -->
      // <script type='text/javascript' src='//platform-api.sharethis.com/js/sharethis.js#property=5bab3a4e6b67f20011e39ae5&product=inline-share-buttons'
        async='async'></script> */}

      <div className="container inner">
        <div className="row">
          <div className="col-sm-7">
            <div className="row">
              <div className="col-sm-12">
                <div className="row">
                  {/* <!-- <div className="col-sm-2">
							<div className="avatar-me-wrapper"><span className="avatar-me">A</span></div>
						</div> --> */}

                  <div className="col-sm-10">
                    <br />
                    <br />
                    {!this.props.campaign_data.parsed_youtube_link && (
                      <img src="/static/img/youtube_pic.png" className="img-fluid" />
                    )}
                    {this.props.campaign_data.parsed_youtube_link && (
                      <iframe
                        width="100%"
                        height="250"
                        allowfullscreen
                        src={this.props.campaign_data.parsed_youtube_link}
                        frameborder="0"
                        allow="autoplay; encrypted-media"
                        allowfullscreen
                      />
                    )}

                    <h3>{this.props.campaign_data.formatted_address}</h3>
                    <br />
                    <p className="mb-1">
                      {this.calculated_percent_funded()}%{" "}
                      {this.props.campaign_data.is_deployed ? "Raised" : "funded"}
                    </p>
                    <div className="progress">
                      <div
                        className="progress-bar"
                        role="progressbar"
                        style={{
                          width: `${this.calculated_percent_funded()}%`
                        }}
                        aria-valuenow={`${this.calculated_percent_funded()}`}
                        aria-valuemin="0"
                        aria-valuemax="100"
                      />
                    </div>

                    <div className="row">
                      {this.props.campaign_data.is_deployed && (
                        <div className="col-sm-6">
                          <p className="mb-1 text-muted">Eth Raised</p>
                          <h3>{this.eth_raised()}</h3>
                          <p className="mb-1">
                            Calculated USD ${this.calculated_dollar_raised()}
                          </p>
                        </div>
                      )}

                      {!this.props.campaign_data.is_deployed && (
                        <div className="col-sm-6">
                          <p className="mb-1 text-muted">Downpayment</p>
                          <h3>${this.downpayment}</h3>
                          {this.props.user && (
                            <div>
                              {this.props.user.liked_crowdsales.indexOf(
                                "<%= this.props.campaign_data._id%>"
                              ) == -1 && (
                                <span
                                  onClick={() => this.like(this.props.campaign_data._id)}
                                  className="badge badge-pill badge-primary"
                                >
                                  <i className="fa fa-thumbs-up" />
                                </span>
                              )}

                              {this.props.user.liked_crowdsales.indexOf(
                                "<%= this.props.campaign_data._id%>"
                              ) !== -1 && (
                                <span
                                  className="badge badge-pill badge-info"
                                  style={{
                                    marginLeft: "5px",
                                    marginTop: "5px"
                                  }}
                                >
                                  Liked
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                      <div className="col-sm-6 text-right">
                        <p className="mb-1">Goal</p>
                        <h3>${this.goal}</h3>
                      </div>
                      <p className="mb-1">
                        liked by {this.props.campaign_data.user_likes.length} people
                      </p>
                    </div>
                  </div>
                </div>

                <br />
                <br />
                <div className="row">
                  <div className="col-md-12">
                    <h3>Property Information</h3>
                    <ul className="nav nav-tabs" role="tablist">
                      <li className="nav-item">
                        <a className="nav-link active" href="#property_photos">
                          Photos
                        </a>
                      </li>
                      <li className="nav-item">
                        <a className="nav-link" href="#property_details">
                          Details
                        </a>
                      </li>
                      <li className="nav-item">
                        <a className="nav-link" href="#property_map">
                          Location
                        </a>
                      </li>

                      <li className="nav-item" style={{width: '100%'}} />
                    </ul>
                  </div>
                </div>
                <br />
                <br />
                {/* <!-- Property info Tab panes --> */}

                <div className="tab-content">
                  <div
                    className="tab-pane overflow-y md_fixed_height col-sm-12 active"
                    id="property_photos"
                    role="tabpanel"
                  >
                    <div className="row ">
                      {/* <!-- <h6>{this.props.campaign_data.photos.length}</h6> --> */}

                      {this.props.campaign_data.photos.length && (
                        <div className="wrap flex">
                          {this.props.campaign_data.photos.map(photo => (
                            <img
                              className="gallery_img"
                              src={`/crowdsale_photos/${photo}`}
                              height="277px"
                            />
                          ))}
                        </div>
                      )}
                      {this.props.campaign_data.photos.length == 0 && (
                        <div>
                          <img
                            src={`/static/img/house-placeholder.jpg`}
                            className="img-fluid"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                  <div
                    className="tab-pane col-sm-12 md_fixed_height overflow-y"
                    id="property_details"
                    role="tabpanel"
                  >
                    <div v-if="this.props.campaign_data.zillow_data">
                      <div className="row">
                        <div className="col-sm-6 align_end">
                          <h2>${this.props.campaign_data.zillow_data.zestimate}</h2>
                        </div>
                        <div className="col-sm-6 align_start">
                          <small>Automated Valuation</small>
                        </div>
                      </div>
                      <div className="row my-2">
                        <div className="col-sm-12">
                          <small>
                            {this.props.campaign_data.zillow_data.home_style} |{" "}
                            {this.props.campaign_data.zillow_data.bedrooms} bd |
                            {this.props.campaign_data.zillow_data.bathrooms} bath |
                            {this.props.campaign_data.zillow_data.finished_sqft} sqft | built{" "}
                            {this.props.campaign_data.zillow_data.year_built} | lot
                            {this.props.campaign_data.zillow_data.lot_size_sqft}sqft
                          </small>
                        </div>
                      </div>
                      <div className="row mt-4">
                        <div className="col-sm-6">
                          <p>
                            Valuatiion High $
                            {this.props.campaign_data.zillow_data.valuation_range_high ||
                              "N/A"}
                          </p>
                          <p>
                            Valuatiion Low $
                            {this.props.campaign_data.zillow_data.valuation_range_low || "N/A"}
                          </p>
                          <p>
                            Tax Assesment $
                            {this.props.campaign_data.zillow_data.tax_assessment || "N/A"} |
                            {this.props.campaign_data.zillow_data.tax_assessment_year || "N/A"}
                          </p>
                          <p>
                            Last Sold $
                            {this.props.campaign_data.zillow_data.last_sold_price || "N/A"} |{" "}
                            {this.props.campaign_data.zillow_data.last_sold_date || "N/A"}
                          </p>
                          <p>
                            30 Day Change $
                            {this.props.campaign_data.zillow_data.monthly_value_change ||
                              "N/A"}
                          </p>
                        </div>
                        <div className="col-sm-6">chart</div>
                      </div>
                      <div className="absolute bottom right">
                        <small>
                          Last Updated {this.props.campaign_data.zillow_data.last_updated}
                        </small>
                      </div>
                    </div>
                  </div>
                  <div
                    className="tab-pane col-sm-12 md_fixed_height overflow-y"
                    id="property_map"
                    role="tabpanel"
                  >
                    <p>Map of location</p>
                    <span>{this.props.campaign_data.formatted_address}</span>
                    <div id="map" className="campaign_map" />
                  </div>
                </div>

                <br />

                <div className="row">
                  <div className="col-md-12">
                    <h3>Campaign Information</h3>
                    <ul className="nav nav-tabs" role="tablist">
                      <li className="nav-item">
                        <a
                          className="nav-link active"
                          data-toggle="tab"
                          href="#home"
                          role="tab"
                        >
                          STORY
                        </a>
                      </li>
                      <li className="nav-item">
                        <a
                          className="nav-link"
                          data-toggle="tab"
                          href="#updates"
                          role="tab"
                        >
                          UPDATES {this.props.campaign_data.updates.length}
                        </a>
                      </li>
                      <li className="nav-item">
                        <a
                          className="nav-link"
                          data-toggle="tab"
                          href="#events"
                          role="tab"
                        >
                          EVENTS {this.props.campaign_data.events.length}
                        </a>
                      </li>
                      <li className="nav-item">
                        <a
                          className="nav-link"
                          data-toggle="tab"
                          href="#comments"
                          role="tab"
                        >
                          COMMENTS {this.props.campaign_data.comments.length}
                        </a>
                      </li>
                      <li className="nav-item">
                        <a
                          className="nav-link"
                          data-toggle="tab"
                          href="#likes"
                          role="tab"
                        >
                          LIKES {this.props.campaign_data.likes}
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>

                <br />
                <br />

                {/* <!-- Campaign info Tab panes --> */}
                <div className="tab-content row">
                  {/* <!-- Home --> */}
                  <div
                    className="md_fixed_height overflow-y tab-pane col-sm-12 active"
                    id="home"
                    role="tabpanel"
                  >
                    <h6>Ethos: Let the crowd that you're a credible person</h6>
                    <p>{this.props.campaign_data.written_story}</p>
                    <br />
                    <h6>
                      Pathos: Appeal to their emotions with logic and reason
                    </h6>
                    <p>{this.props.campaign_data.written_story}</p>
                    <br />
                  </div>
                  {/* <!-- end home --> */}

                  {/* <!-- Updates --> */}
                  <div
                    className="md_fixed_height overflow-y tab-pane col-sm-12"
                    id="updates"
                    role="tabpanel"
                  >
                    {/* <!-- v-for loop through updates --> */}
                    {this.props.campaign_data.updates.map(update => (
                      <div className="card mb-4">
                        <div className="card-block">
                          <h5 className="card-title">{update.title}</h5>
                          {/* <!-- <h6 className="card-subtitle mb-2 text-muted">{update.date.toLocaleString('en-US')}</h6> --> */}
                          <p className="card-text">
                            <p>{update.text}</p>
                            {/* <!-- <a href="#" className="card-link">Read more</a> --> */}
                            <small>
                              {moment(update.date).format(
                                "MMMM Do YYYY, h:mma"
                              )}
                            </small>
                          </p>
                        </div>
                      </div>
                    ))}
                    {/* <!-- end v-loop updates --> */}
                  </div>
                  {/* <!-- End updates --> */}
                  {/* <!-- Events --> */}
                  <div
                    className="md_fixed_height overflow-y tab-pane col-sm-12"
                    id="events"
                    role="tabpanel"
                  >
                    {/* <!-- v-for loop through events --> */}
                    {this.state.campaign_events.map(event => (
                      <div className="card mb-4">
                        <div className="card-block">
                          <h5 className="card-title">{event.event}</h5>
                          {/* <!-- <h6 className="card-subtitle mb-2 text-muted">{update.date.toLocaleString('en-US')}</h6> --> */}
                          <p className="card-text">
                            {event.amount && (
                              <p>
                                <strong>Amount</strong> : {event.amount}
                              </p>
                            )}
                            {event.value && (
                              <p>
                                <strong>Value</strong>:{" "}
                                {web3.utils.fromWei(event.value, "ether")}
                              </p>
                            )}
                            {event.purchaser && (
                              <p>
                                <strong>Purchaser</strong>:{" "}
                                {short_address(event.purchaser)}
                              </p>
                            )}
                            {event.time && (
                              <p>
                                <strong>Time</strong>:{" "}
                                {event.time
                                  ? moment(event.time * 1000).format(
                                      "MM/DD/YY hh:mm:ss a"
                                    )
                                  : "NA"}
                              </p>
                            )}
                            {event.blockNumber && (
                              <p>
                                <strong>Block Number</strong>:{" "}
                                {event.blockNumber}
                              </p>
                            )}
                          </p>
                          <a
                            href={`https://rinkeby.etherscan.io/tx/${
                              event.transactionHash
                            }`}
                            className="card-link"
                          >
                            Read more
                          </a>
                        </div>
                      </div>
                    ))}
                    {/* <!-- end v-loop events --> */}
                  </div>
                  {/* // <!-- End events --> */}

                  {/* // <!-- Comments --> */}
                  <div
                    className="md_fixed_height overflow-y tab-pane col-sm-12"
                    id="comments"
                    role="tabpanel"
                  >
                    <div className="row">
                      <div className="col-sm-12">
                        <ul className="comment-section mt-0">
                          {/* <!-- check if comment author == this.props.campaign_data.user_id --> */}
                          {this.props.campaign_data.comments.map(comment => (
                            <li
                              className="comment row"
                              className={
                                comment.author_id == this.props.campaign_data.user_id
                                  ? "author-comment"
                                  : "user-comment"
                              }
                            >
                              <div className="col-sm-7">
                                <p>{comment.text}</p>
                              </div>

                              <div className="col-sm-5">
                                <div className="row">
                                  <div className="col-sm-5">
                                    <a className="avatar" href="#">
                                      {comment.author_id.main_profile_img !=
                                        "" && (
                                        <img
                                          src={`/user_profile_imgs/${
                                            comment.author_id.main_profile_img
                                          }`}
                                          width="35"
                                          alt="Profile Avatar"
                                          title={`${
                                            comment.author_id.firstname
                                          } ${comment.author_id.lastname}`}
                                        />
                                      )}
                                      {!comment.author_id.main_profile_img !=
                                        "" && (
                                        <img
                                          src="/static/img/profile-placeholder.jpg"
                                          width="55"
                                          alt="profile-placeholder"
                                          title="profile-placeholder"
                                        />
                                      )}
                                    </a>
                                  </div>
                                  <div className="col-sm-7">
                                    <div className="info">
                                      <a href="#">{`${
                                        comment.author_id.firstname
                                      } ${comment.author_id.lastname}`}</a>
                                      <span>
                                        {get_time_since(
                                          new Date(comment.date).getTime()
                                        )}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </li>
                          ))}
                          {/* <!-- end v-for comment loop --> */}

                          {/* <!-- add new comment --> */}
                          {this.props.user && (
                            <>
                              <a name="comment" />

                              <li className="write-new">
                                <textarea
                                  id="comment_textarea"
                                  placeholder="Write your comment here"
                                  v-model="new_comment"
                                />

                                <div>
                                  {this.props.user.main_profile_img && (
                                    <img
                                      src={`/user_profile_imgs/${
                                        user.main_profile_img
                                      }`}
                                      width="35"
                                      alt={
                                        this.props.user.firstname +
                                        " " +
                                        this.props.user.lastname
                                      }
                                      title={
                                        this.props.user.firstname +
                                        " " +
                                        this.props.user.lastname
                                      }
                                    />
                                  )}
                                  {!this.props.user.main_profile_img && (
                                    <img
                                      width="35"
                                      alt="new user"
                                      title="new user"
                                    />
                                  )}
                                  <button
                                    onClick={this.submit_comment}
                                    className="btn btn-primary"
                                  >
                                    Submit
                                  </button>
                                </div>
                              </li>
                            </>
                          )}
                          {/* <!-- end new comment --> */}
                        </ul>
                      </div>
                    </div>
                  </div>
                  {/* <!-- end comments --> */}
                  {/* <!-- Likes --> */}
                  <div
                    className="md_fixed_height overflow-y tab-pane col-sm-12"
                    id="likes"
                    role="tabpanel"
                  >
                    <div>
                      <h2>People who liked this</h2>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* <!-- Right side  --> */}
          <div className="col-sm-5">
            <div className="row">
              <div className="col-sm-11 offset-sm-1">
                <div className="card ">
                  <div className="card-block" className="pb-1">
                    <div className="row ">
                      <div className="col-sm-12 center-text">
                        <h4>Started by</h4>
                      </div>
                    </div>

                    <div className="row ">
                      <div className="col-sm-12 center-text">
                        {this.props.campaign_owner.main_profile_img && (
                          <div className="">
                            <img
                              src={`/user_profile_imgs/${
                                this.props.campaign_owner.main_profile_img
                              }`}
                              style={{ maxHeight: "300px" }}
                              className="img-fluid rounded-circle"
                            />
                          </div>
                        )}

                        {!this.props.campaign_owner.main_profile_img && (
                          <div style={{ position: "relative" }} className="">
                            <img
                              src="/static/img/profile-placeholder.jpg"
                              className="img-fluid rounded-circle"
                            />
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="row ">
                      <div className="col-sm-12 center-text">
                        {/* <!-- <div className="col-sm-6"> --> */}
                        <h4 className="mb-0">
                          <strong>
                            {this.props.campaign_owner.firstname}{" "}
                            {this.props.campaign_owner.lastname}
                          </strong>
                        </h4>

                        <br />
                        <br />
                      </div>
                    </div>
                    <div className="row ">
                      <div className="col-sm-12 center-text">
                        <a href="#">
                          <p className="">View Profile</p>
                        </a>
                      </div>
                    </div>

                    {!this.props.campaign_data.goal_reached && !this.props.campaign_data.hasClosed && (
                      <div className="row ">
                        <div className="col-sm-12">
                          <div className="form-group">
                            <label for="number_tokens_to_purchase_input">
                              # Tokens
                            </label>
                            <div>
                              <input
                                id="number_tokens_to_purchase_input"
                                className="form-control"
                                type="number"
                                v-model="number_tokens_to_purchase"
                                placeholder="# of tokens"
                              />
                              <p className="form-text text-muted">
                                Your current balance ETH {this.props.web3.balance}.
                              </p>
                              <p className="form-text text-muted">
                                Current ETH price ${this.props.locals.CURRENT_ETH_PRICE}.
                              </p>
                              <p className="form-text text-muted">
                                ETH/Token{" "}
                                {web3.utils.fromWei(this.props.campaign_data.rate, "ether")}.
                              </p>
                              <p className="form-text text-muted">
                                Total{" "}
                                {web3.utils.fromWei(this.props.campaign_data.rate, "ether") *
                                  this.state.number_tokens_to_purchase}
                                .
                              </p>
                            </div>
                          </div>
                          <div className="col-sm-12 center-text">
                            <button
                              type="button"
                              onClick={this.buy_tokens}
                              className="btn btn-primary"
                            >
                              Buy Tokens
                            </button>
                          </div>
                        </div>
                        <div className="col-sm-12 center-text">
                          <p className="text-muted">Login to purchase tokens</p>
                        </div>
                      </div>
                    )}

                    {this.props.campaign_data.is_deployed &&
                      !this.props.campaign_data.goal_reached &&
                      this.props.campaign_data.hasClosed && (
                        <div className="row">
                          <div className="col-sm-12 center-text">
                            <div className="alert alert-warning" role="alert">
                              <strong>This Campaign is closed</strong>
                            </div>
                          </div>
                          {/* <transition name="fade"> */}
                          {this.state.token_details_fetching && (
                            <div
                              className="col-sm-12 center-text"
                              key="fetching"
                            >
                              <h1>Fetching Token Details</h1>
                              <div className="data_fetch_loader" />
                            </div>
                          )}
                          {!this.state.token_details_fetching && (
                            <div
                              key="not_fetching"
                              className="col-sm-12 center-text"
                            >
                              <strong>
                                You have {number_tokens_user_has} tokens from
                                this campaign
                              </strong>
                              {number_tokens_user_has > 0 && (
                                <div className="alert alert-info" role="alert">
                                  <p>
                                    Would you like to check your refund?
                                    <a onClick={this.check_refund} href="#">
                                      REFUND
                                    </a>
                                  </p>
                                  {refund_value && (
                                    <div className="col-sm-12">
                                      <h2>The refund vault has</h2>
                                      {refund_value > 0 && (
                                        <div>
                                          <p>
                                            <strong>{refund_value}</strong> eth
                                            of yours, click button to claim.
                                          </p>
                                          <button
                                            id="refund_btn"
                                            onClick={this.claim_refund}
                                            className="btn btn-primary"
                                          >
                                            CLAIM REFUND
                                          </button>
                                        </div>
                                      )}
                                      {refund_value < 0 && (
                                        <div>0 eth of yours</div>
                                      )}
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          )}
                          {/* </transition> */}
                        </div>
                      )}

                    <div v-if="this.props.campaign_data.goal_reached" className="row">
                      <div className="col-sm-12 center-text">
                        <strong>This Campaign's goal has been reached!</strong>
                      </div>
                    </div>

                    {!this.props.campaign_data.hasClosed && (
                      <div className="row ">
                        <div className="col-sm-12 center-text">
                          <strong>Time Remaining:</strong>
                        </div>
                        <div className="col-sm-4 center-text">
                          <div className="row">
                            <div className="col-sm-12">
                              <strong>Days</strong>
                            </div>
                          </div>
                          <div className="row">
                            <div className="col-sm-12 center-text">
                              {this.state.days_left}
                            </div>
                          </div>
                        </div>
                        <div className="col-sm-4 center-text">
                          <div className="row">
                            <div className="col-sm-12">
                              <strong>Hours</strong>
                            </div>
                          </div>
                          <div className="row">
                            <div className="col-sm-12 center-text">
                              {this.state.hours_left}
                            </div>
                          </div>
                        </div>
                        <div className="col-sm-4 center-text">
                          <div className="row">
                            <div className="col-sm-12">
                              <strong>Minutes</strong>
                            </div>
                          </div>
                          <div className="row">
                            <div className="col-sm-12 center-text">
                              {this.state.minutes_left}
                            </div>
                          </div>
                        </div>
                        <h />
                      </div>
                    )}

                    {this.props.campaign_data.is_deployed && (
                      <div className="container-fluid">
                        <div className="row">
                          <div className="col-sm-12 center-text">
                            <strong>Deployed address:</strong>
                          </div>
                        </div>
                        <div className="row">{this.props.campaign_data.deployed_address}</div>
                        <div className="row ">
                          <div className="col-sm-12 center-text">
                            <strong>Total Token Supply:</strong>{" "}
                            {parseInt(this.state.total_token_supply).toLocaleString()}
                          </div>
                        </div>
                        <div className="row ">
                          <div className="col-sm-12 center-text">
                            <strong>Closing Time:</strong>{" "}
                            {new Date(
                              this.props.campaign_data.closingTime * 1000
                            ).toLocaleString()}
                          </div>
                        </div>
                        <div className="row ">
                          <div className="col-sm-12 center-text">
                            <strong>Tokens Remaining:</strong>{" "}
                            {parseInt(this.state.crowdsale_token_balance).toLocaleString()}
                          </div>
                        </div>
                        <div className="row ">
                          <div className="col-sm-12 center-text">
                            <strong>Tokens Sold:</strong>{" "}
                            {(
                              this.state.total_token_supply - this.state.crowdsale_token_balance
                            ).toLocaleString()}
                          </div>
                        </div>
                      </div>
                    )}

                    {this.props.user && (
                      <div className="row mt-3">
                        <div className="col-sm-12 justify_center">
                          {this.props.user.liked_crowdsales.indexOf(
                            "<%= this.props.campaign_data._id%>"
                          ) == -1 && (
                            <span
                              onClick={() => this.like(this.props.campaign_data._id)}
                              style={{ display: "table" }}
                              className="badge badge-pill badge-primary clickable"
                            >
                              <i className="fa fa-thumbs-up" />
                            </span>
                          )}
                          {this.props.user.liked_crowdsales.indexOf(
                            "<%= this.props.campaign_data._id%>"
                          ) !== -1 && (
                            <span
                              className="badge badge-pill badge-info"
                              style={{marginLeft: '5px',
                                      marginTop: '5px'}}
                            >
                              Liked
                            </span>
                          )}
                          <button
                            type="button"
                            className="btn ml-2"
                            onClick={this.focus_comment_textarea}
                          >
                            Leave a Comment
                          </button>
                        </div>
                      </div>
                    )}

                    {!this.props.user && (
                      <div>
                        <a href="/login">Login</a> or{" "}
                        <a href="/signup">Signup</a> to participate
                      </div>
                    )}

                    {!this.props.campaign_data.is_deployed && (
                      <div className="row mt-3">
                        <div className="col-sm-12 justify_center">
                          <strong className="text-danger">
                            This campaign is still in the setup phase, and is
                            not yet deployed to the Ethereum Network
                          </strong>
                        </div>
                      </div>
                    )}

                    <div className="row mt-3">
                      <div className="col-sm-12 justify_center">
                        <span
                          style={{ zIndex: "1" }}
                          className="sharethis-inline-share-buttons"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <br />
            <br />
          </div>
        </div>
        {/* <Two_Factor_Auth /> */}
      </div>
      </ Main_Layout>

      // $('.nav-tabs a').click(function (e) {
      // 	e.preventDefault()
      // 	$(this).tab('show')
      // })
    );
  }
}
function mapStateToProps(state) {
  const { user, csrf, locals, web3 } = state;
  return { ...user, ...csrf, ...locals, web3 };
}

export default connect(mapStateToProps)(Campaign);
