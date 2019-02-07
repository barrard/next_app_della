import React from "react";
import { connect } from "react-redux";

import Link from "next/link";
class Main_Nav extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};

    this.add_absolute_position_to_dropdown = this.add_absolute_position_to_dropdown.bind(this)
  }

  add_absolute_position_to_dropdown(){
    let dropdown = document.querySelector('#user_profile_nav_dropdown')
    dropdown.classList.toggle('absolute')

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
          <Link href="/landing" as="/">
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
            <ul className="navbar-nav">
        <li className="nav-item dropdown pr-5" onClick={this.add_absolute_position_to_dropdown}>
          <a href="#" 
            className="avatar nav-link dropdown-toggle" 
            data-toggle="dropdown" href="#" role="button" 
            aria-haspopup="true"
            aria-expanded="false">

            {this.props.user.main_profile_img &&
              <img 
               
              src={`/static/user_profile_imgs/${this.props.user.main_profile_img}`} 
              width="45" className="img-fluid rounded-circle" />}

            {!this.props.user.main_profile_img &&
            <img 
              src="/static/img/profile-placeholder.jpg" 
              width="45" className="img-fluid rounded" />}


          </a>
          <div className="dropdown-menu" id="user_profile_nav_dropdown">
            <a className="nav-link dropdown-item" href="/account-profile">
              {this.props.user.firstname}{" "}
              {this.props.user.lastname}</a>
            <a className="nav-link dropdown-item" href="/logout"><i className="fa fa-sign-out" aria-hidden="true"></i> Logout</a>
            <Link href="/account-balances">
            <a className="nav-link dropdown-item">Token Balance</a>
            </Link>
            <Link  href="/account-wallet">
            <a className="nav-link dropdown-item">Wallet</a>
            </Link>
          </div>
        </li>
   

      </ul>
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

function mapStateToProps(state) {
  const { user, csrf, locals } = state;
  return { ...user, ...csrf, ...locals };
}

export default connect(mapStateToProps)(Main_Nav);
