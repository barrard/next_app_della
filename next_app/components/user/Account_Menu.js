import React from "react";
class Account_Menu extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }
  render() {
    return (
      <>
        <ul className="nav nav-tabs hidden-sm-down">
          <li className="nav-item">
            <a className="nav-link active" href="account">
              Account
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="account-profile">
              Profile
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="account-balances">
              Token Balance
            </a>
          </li>
          <li className="nav-item">
            <a
              className={!this.props.has_wallet ? "must_create_wallet" : ""}
              className="nav-link"
              href="account-wallet"
            >
              Wallet
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="account-notifications">
              Notifications
            </a>
          </li>
        </ul>

        <div
          className="btn-group  btn-block  btn-group-justified hidden-md-up"
          role="group"
          aria-label="Button group with nested dropdown"
        >
          <div className="btn-group   btn-block" role="group">
            <button
              id="btnGroupDrop1"
              type="button"
              className="btn btn-secondary btn-block dropdown-toggle"
              data-toggle="dropdown"
              aria-haspopup="true"
              aria-expanded="false"
            >
              {this.props.title}
            </button>
            <div
              className="dropdown-menu"
              style={{width: '100%'}}
              aria-labelledby="btnGroupDrop1"
            >
              <li className="nav-item">
                <a className="nav-link active" href="account">
                  Account
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link " href="account-profile">
                  Profile
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link " href="account-balances">
                  Token Balance
                </a>
              </li>
              <li className="nav-item">
                <a
                  className={!this.props.has_wallet ? "must_create_wallet" : ""}
                  className="nav-link"
                  href="account-wallet"
                >
                  Wallet
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link " href="account-notifications">
                  Notifications
                </a>
              </li>
            </div>
          </div>
        </div>
      </>
    );
  }
}
export default Account_Menu;
