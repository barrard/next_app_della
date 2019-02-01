import React from "react";
import Main_Layout from "../layouts/Main_Layout.js";

export default class extends React.Component {
  static async getInitialProps({ req }) {
    if(req){
      console.log('REQQQQQ')
    }else{
      console.log('NO REQQQQQ')
    }
    const userAgent = req ? req.headers["user-agent"] : navigator.userAgent;
    return { userAgent };
  }

  render() {
    return (
      <Main_Layout>
        <div>Hello World {this.props.userAgent}</div>
      </Main_Layout>
    );
  }
}
