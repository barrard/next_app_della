import React from "react";
import { connect } from "react-redux";
import { toastr } from "react-redux-toastr";
import { withRouter } from "next/router";
import Main_Head from "../components/Main_Head.js";
import Main_Nav from "../components/Main_Nav.js";
import Main_Footer from "../components/Main_Footer.js";

import { Fragment } from "react";
import { web3Connect } from "../redux/web3_reducers.js";
import { Spinner } from "../components/transitions/Loading_Spinner.js";

class Layout extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }

  componentWillMount() {
    // console.log(this.props)
    if (!this.props.web3.isConnected) {
      this.props.dispatch(web3Connect());
    } else {
      console.log("Already connected to web3!!!");
    }

    /* Connect to web3 */
    // this.props.web3.web3Connect()
    // console.log(this.props)
  }
  render() {
    const {loading_message} = this.props.web3
    return (
      <div>
        {this.props.web3.loading && <Spinner msg={loading_message} />}
        <Main_Head />

        <Main_Nav />
        <Fragment>
          <main>{this.props.children}</main>
        </Fragment>
        <Main_Footer />
      </div>
    );
  }
}

function mapStateToProps(state) {
  const {  web3 } = state;
  return {  web3 };
}

export default connect(mapStateToProps)(withRouter(Layout));
