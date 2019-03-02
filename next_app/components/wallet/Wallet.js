import React from "react";
import { connect } from "react-redux";
import { toastr } from "react-redux-toastr";
import { withRouter } from "next/router";
import { retry } from "../../components/utils/index.js";

import {
  set_has_browser_wallet,
  get_all_account_balances,
  get_all_browser_addresses_and_balances
} from "../../redux/web3_reducers.js";

class Wallet extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }

  componentDidMount() {
    /* Find account data from browser or metamask */
    if(this.props.web3.accounts_set) return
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
      const {dispatch} = this.props
      const {web3} = this.props.web3

    /* This should just be set once */
    /*once we know we have a wallet */
    /* We can just update balances */
    if (browser_wallet) {
      console.log("Has browser wallet but not has wallet?");
      /* Grab first address in wallet, TODO possibly have main address variable */
      // const address = `0x${browser_wallet[0].address}`; //need "0x" yet not supplied..
      // if (!address) browser_wallet = false;
      // this.setState({ browser_wallet_in_storage: true });
      // console.log(this.props);
      // console.log(address);
      dispatch(set_has_browser_wallet(true));
      if(!this.props.accounts_set){

        
        retry('Waiting for web3 to call get_all_browser_addresses_and_balances',1000, () => {
          const { web3 } = this.props.web3;
          console.log({web3});
          if (!web3) return false;
          dispatch(get_all_browser_addresses_and_balances({web3}));
          return true
        });
      }

    }

  }
  render() {
    return <></>;
  }
}

function mapStateToProps(state) {
  const { user, csrf, locals, crowdsales, two_factor_auth, web3 } = state;
  return {
    ...user,
    ...csrf,
    ...locals,
    ...crowdsales,
    ...two_factor_auth,
    web3
  };
}

export default connect(mapStateToProps)(withRouter(Wallet));
