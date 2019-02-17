import React from 'react';
import { connect } from 'react-redux';
import { toastr } from 'react-redux-toastr';
import { withRouter } from 'next/router';
import Main_Head from "../components/Main_Head.js";
import Main_Nav from "../components/Main_Nav.js";
import Main_Footer from "../components/Main_Footer.js";

import { Fragment } from "react";
import { web3Connect } from "../redux/web3_reducers.js";









class Layout extends React.Component{
  constructor(props) {
    super(props);
    this.state={}
  }

  componentWillMount(){
    console.log(this.props)

    /* Connect to web3 */
    this.props.dispatch(web3Connect())
    // this.props.web3.web3Connect()
    console.log(this.props)

    
  }
  render(){
    return (<div>
      <Main_Head />
  
      <Main_Nav />
      <Fragment>
        <main>{this.props.children}</main>
      </Fragment>
      <Main_Footer />
    </div>)
  }
}


function mapStateToProps(state) {
  const { user, csrf, locals, crowdsales, two_factor_auth, web3 } = state;
  return { user, csrf, locals, crowdsales, two_factor_auth, web3 };
}


export default connect(mapStateToProps)(withRouter(Layout));










