import My_Head from "../components/Main_Head.js";
import Navbar from "../components/Navbar.js";
import { Fragment } from "react";
// import {toastr} from 'react-redux-toastr'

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
