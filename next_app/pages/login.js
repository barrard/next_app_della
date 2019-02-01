import React from "react";
import Login_Form from "../components/forms/Login_Form.js";

class Login extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }
  render() {
    return (
      <div className="">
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

        <div className="row mt-5 ">
          <div className="col-md-10  offset-md-1">
            <Login_Form />

            <div className="row">
              <div className="offset-sm-2 col-sm-8 text-center">
                <a className="btn btn-link" href="password-reset">
                  Forgot Your Password?
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
export default Login;
