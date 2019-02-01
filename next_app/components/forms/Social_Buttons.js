import React from "react";

class Social_Buttons extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }
  render() {
    return (
      <div class="col-sm-12">
        <div class="row">
          <div class="col-sm-6">
            <a
              href="/auth/facebook"
              class="social-button"
              id="facebook-connect"
            >
              {" "}
              <span class="pl-3">Facebook</span>
            </a>
          </div>
          <div class="col-sm-6">
            <a href="/auth/google" class="social-button" id="google-connect">
              {" "}
              <span class="pl-4">Google</span>
            </a>
          </div>
          {/*  <div class='col-sm-6'> 
            <a href="/auth/twitter" class="social-button" id="twitter-connect"> <span class="pl-4">Twitter</span></a>
    
          </div>
          <div class='col-sm-6'>
            <a href="/auth/linkedin" class="social-button" id="linkedin-connect"> <span class="pl-4">LinkedIn</span></a> 
          </div> */}
        </div>
      </div>
    );
  }
}
export default Social_Buttons;
