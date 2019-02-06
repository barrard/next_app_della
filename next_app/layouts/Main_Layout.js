import Main_Head from "../components/Main_Head.js";
import Main_Nav from "../components/Main_Nav.js";
import Main_Footer from "../components/Main_Footer.js";
import { Fragment } from "react";
// import {toastr} from 'react-redux-toastr'

const Layout = props => (
  <div>
    <Main_Head />

    <Main_Nav />
    <Fragment>
      <main>{props.children}</main>
    </Fragment>
    <Main_Footer />
  </div>
);

export default Layout;
