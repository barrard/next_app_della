import React from "react";
import Link from "next/link";
class Main_Nav extends React.Component {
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
              <Link href="/explore">
                <a className="nav-link">
                  <i className="" aria-hidden="true" /> Explore
                </a>
                </Link>

              </li>

              <li className="nav-item">
              <Link href="/marketplace">

                <a className="nav-link">
                  <i className="" aria-hidden="true" /> Marketplace
                  <span className="sr-only">(current)</span>
                </a>
                </Link>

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
            </ul>
          </div>
        </div>
      </nav>
    );
  }
}
export default Main_Nav;
