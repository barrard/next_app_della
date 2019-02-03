// import {Logger, createConsoleProcessor} from '@grabrinc/isomorphic-logger';
// const logger = new Logger;
// logger.channel(createConsoleProcessor());
/* Get this logger thing figured out */
import React from "react";
// import {request} from '../../shared.js'

import Social_Buttons from "./Social_Buttons";

class Login_Form extends React.Component {
  constructor(props) {
    super(props);
    console.log('THS IS LOGIN FORM')
    console.log(props)
    this.state = {

      email: "",
      password: "",
      csrf:props.csrf
    };
  }


  handle_input(input, type) {
    this.setState({ [type]: input });
    console.log({ input, type });
  }

  handle_login(e) {
  alert('An essay was submitted: ' + this.state.value);
  console.log('stop!!')
    // request('/login')
    e.preventDefault();
  }


  render() {
    return (
      <div className="container">
        <form onSubmit={()=>this.handle_login(event)}>
          <div className="form-group row">
            <label
              htmlFor="example-text-input"
              className="col-4 col-form-label"
            >
              Email address
            </label>
            <div className="col-8">
              <input
                onChange={() => this.handle_input(event.target.value, "email")}
                className="form-control"
                type="email"
                name="email"
                value={this.state.email}
                placeholder="e.g. jack@example.com"
              />
            </div>
          </div>

          <div className="form-group row">
            <label
              htmlFor="example-text-input"
              className="col-4 col-form-label"
            >
              Password
            </label>
            <div className="col-8">
              <input
                onChange={() => this.handle_input(event.target.value, "password")}
                className="form-control"
                type="password"
                name="password"
                value={this.state.password}
                placeholder="*******"
              />
            </div>
          </div>

          <div className="form-group row">
            <label
              htmlFor="example-text-input"
              className="col-4 col-form-label"
            />
            <div className="col-8">
              <div className="form-check">
                <label className="form-check-label">
                  <input
                    className="form-check-input"
                    name="remember_me"
                    type="checkbox"
                  />{" "}
                  Remember me
                </label>
              </div>
            </div>
          </div>
          <input
            type="hidden"
            name="_csrf"
            value={this.state.csrf}
          />

          <br />
          <br />
          <div className="form-group">
            <div className="offset-sm-2 col-sm-8">
              <input
                className="btn btn-lg btn-primary btn-block"
                name="submit"
                type="submit"
                value="Login"
              />
            </div>
          </div>
        </form>
        <p>{this.props.go}</p>
        {/*  <div class='container'> */}
        <div className="col-sm-12 center-text">
          <h3>Other login options</h3>
        </div>
        <Social_Buttons />

        {/*  <a href="#" className="social-button" id="facebook-connect"> <span className="hidden-sm-down pl-3">Connect with Facebook</span></a> */}

        {/*  </div> */}
      </div>
    );
  }
}


export default Login_Form

