import React from "react";
import {connect} from 'react-redux'

import Signup_form from "../components/forms/Signup_Form.js";
import Landing_Page_Layout from "../layouts/Landing_Page_Layout.js";

class Login extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      errors:[]
    };
  }
  // static async getInitialProps() {

  //   return {}
  // }

  render() {
    const {errors} = this.state
    return (
      <Landing_Page_Layout className="container">

<div className="">
            <br />

<div className="row mt-5 text-center">
        <div className="col-md-6 offset-md-3">

            <br />
        <h1>Signup</h1>
        <p className="lead mb-1">
            Begin your real estate investment strategy<br />Share with friends!
        </p>
                    <br />
        {errors.length &&
    
          <p>We have errors</p>
          // errors.forEach((error)=>{
          //   <div className="alert alert-danger">{ error.msg}</div>
          //  });
          }
        

    </div>
</div>   

<div className="row mt-5 text-center">
        <div className="col-md-10  offset-md-1">

            <Signup_form csrf={this.props.csrf}/>

<div className="row mt-5">
<div className="offset-sm-2 col-sm-8">
    <h3 className="action">Try us - <b className="embolden">it's free</b>.</h3>
</div>        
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

