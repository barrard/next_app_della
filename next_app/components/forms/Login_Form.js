import React from 'react';
import Social_Buttons from "./Social_Buttons";

class Login_Form extends React.Component{
  constructor(props) {
    super(props);
    this.state={}
  }
  render(){
    return(
      <div className="container">

    <form method="POST" action="/login" accept-charset="UTF-8" className="form-horizontal">
  
      <div className="form-group row">
        <label htmlFor="example-text-input" className="col-4 col-form-label">Email address</label>
        <div className="col-8">
          <input className="form-control" type="email" name="email" value="" placeholder="e.g. jack@example.com" />
        </div>
      </div>
  
      <div className="form-group row">
        <label htmlFor="example-text-input" className="col-4 col-form-label">Password</label>
        <div className="col-8">
          <input className="form-control" type="password" name="password" value="" placeholder="*******" />
        </div>
      </div>
  
      <div className="form-group row">
        <label htmlFor="example-text-input" className="col-4 col-form-label"></label>
        <div className="col-8">
  
          <div className="form-check">
            <label className="form-check-label">
              <input className="form-check-input" name="remember_me" type="checkbox" /> Remember me
            </label>
          </div>
  
        </div>
      </div>
      <input type="hidden" name="_csrf" value="<%= csrf_token_function()%>"/>
  
  
  
      <br />
      <br />
      <div className="form-group">
        <div className="offset-sm-2 col-sm-8">
          <input className="btn btn-lg btn-primary btn-block" name="submit" type="submit" value="Login" />
        </div>
      </div>
    </form>
    {/*  <div class='container'> */}
      <div class='col-sm-12 center-text'>
        <h3>Other login options</h3>
      </div>
      <Social_Buttons />
   
      {/*  <a href="#" className="social-button" id="facebook-connect"> <span className="hidden-sm-down pl-3">Connect with Facebook</span></a> */}
  
    {/*  </div> */}
  </div>
      
    )
  }
}
export default Login_Form