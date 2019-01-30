import My_Head from "../components/My_Head.js";
import Navbar from "../components/Navbar.js";
import { Fragment } from "react";

const Layout = props => (
  <div>
    <My_Head />

    <Navbar />
    <Fragment>
      <main>{props.children}</main>
    </Fragment>
  </div>
);

export default Layout;
