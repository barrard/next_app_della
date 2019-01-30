import My_Head from './My_Head.js'
import Navbar from "./Navbar.js";

const Layout = props => (
  <div>
    <My_Head />

    <Navbar />
    <div className="container">{props.children}</div>
  </div>
);

export default Layout;
