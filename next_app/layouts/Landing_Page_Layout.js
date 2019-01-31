import Landing_Page_Head from "../components/Landing_Page/Landing_Page_Head.js";
import { Fragment } from "react";
import $ from "jquery";

import React from "react";
class Landing_Page_Layout extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }
  componentDidMount() {
    window.jQuery = $;
    window.nuxtsucks = "true";
  }
  render() {
    return (
      <div>
        <Landing_Page_Head />

        <Fragment>
          <main>{this.props.children}</main>
        </Fragment>
      </div>
    );
  }
}

export default Landing_Page_Layout;
