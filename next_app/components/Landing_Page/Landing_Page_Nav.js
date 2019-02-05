import React from "react";
import Link from "next/link";
class Landing_Page_Nav extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }
  render() {
    return (
      <nav className="navbar navbar-toggleable-sm navbar-light card fixed-top">
        <div className="container top-nav">
          <button
            className="navbar-toggler navbar-toggler-right"
            type="button"
            data-toggle="collapse"
            data-target="#main_navigation"
            aria-controls="main_navigation"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <Link href="landing" as="/">
            <a className="navbar-brand">
              <img
                className="nav_bar_logo"
                src="/static/img/della_logo.png"
                alt=""
              />
            </a>
          </Link>

          <div
            className="collapse navbar-collapse container"
            id="main_navigation"
          >
            <ul className="navbar-nav mr-auto">
              <li className="nav-item">
              
                <a className="nav-link" href="/explore">
                  <i className="" aria-hidden="true" /> Explore
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="/marketplace">
                  <i className="" aria-hidden="true" /> Marketplace
                  <span className="sr-only">(current)</span>
                </a>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  data-toggle="dropdown"
                  href="#"
                  role="button"
                  aria-haspopup="true"
                  aria-expanded="false"
                >
                  Find Out More!
                </a>
                <div className="dropdown-menu">
                  <a className="nav-link dropdown-item" href="/how_it_works">
                    <i className="" /> How It Works
                  </a>
                  <a className="nav-link dropdown-item" href="/about">
                    <i className="" /> About us
                  </a>
                  <a className="nav-link dropdown-item" href="/faqs">
                    <i className="" /> FAQs
                  </a>
                </div>
              </li>
            </ul>
            <ul className="navbar-nav">
            <li className="nav-item">
                <Link href="/logout">
                <a
                  className="nav-link"
                  // data-toggle="modal"
                  // data-target=".login-modal-lg"
                >
                  <i className="fa fa-sign-out" aria-hidden="true" /> LOGOUT
                </a>
                </Link>
              </li>
              <li className="nav-item">
                <Link href="/login">
                <a
                  className="nav-link"
                  // data-toggle="modal"
                  // data-target=".login-modal-lg"
                >
                  <i className="fa fa-sign-in" aria-hidden="true" /> Login
                </a>
                </Link>
              </li>
              <li className="nav-item">
              <Link href="/signup">

                <a
                  className="nav-link"
                  
                  // data-toggle="modal"
                  // data-target=".signup-modal-lg"
                >
                  <i className="fa fa-wpforms" aria-hidden="true" /> Sign up
                </a>
                </Link>

              </li>
            </ul>
          </div>
        </div>
      </nav>
    );
  }
}
export default Landing_Page_Nav;
