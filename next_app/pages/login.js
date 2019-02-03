import React from "react";
import {connect} from 'react-redux'

import Login_Form from "../components/forms/Login_Form.js";
import Landing_Page_Layout from "../layouts/Landing_Page_Layout.js";

class Login extends React.Component {
  constructor(props) {
    super(props);
    // this.state = {
    //   csrf:''
    // };
  }
  static async getInitialProps({store, isServer}) {
    if(isServer){
      logger.log('GET THE CSRF for the loginform!')
      logger.log({store})
    }else{
      console.log(store)
    }
    
    let csrf
    return {}
  }

  render() {
    return (
      <Landing_Page_Layout className="container">
        <br />
        <br />
        <div className="row mt-5 text-center">
          <div className="col-md-6 offset-md-3">
            <h1>Login</h1>
            <p className="lead mb-1">
              Start sharing appreciation
              <br />
            </p>
            <br />
          </div>
        </div>

        <div className="row mt-5 justify_center">
          <div className="col-md-6 ">
            <Login_Form csrf={this.props.csrf}
            />

            <div className="row">
              <div className="offset-sm-2 col-sm-8 text-center">
                <a className="btn btn-link" href="password-reset">
                  Forgot Your Password?
                </a>
              </div>
            </div>
          </div>
        </div>
      </Landing_Page_Layout>
    );
  }
}
function mapStateToProps (state) {
  const { csrf } = state
  return { csrf }
}
export default connect(mapStateToProps)(Login)

