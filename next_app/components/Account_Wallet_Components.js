// import {Transition} from 'react-transition-group';
import { Fade_Up } from "../components/transitions/Slide_Transition.js";

const Type_Badge = ({ type }) => {
  var color;
  if (type == "BROWSER") color = "primary";
  if (type == "METAMASK") color = "warning";
  return <span className={`badge badge-${color}`}>{type}</span>;
};

export const Connect_Metamask = ({ reset, status, set_matamask }) => {
  console.log("CONNECT METTMASK");
  if (!window.ethereum) {
    alert("Not found");
    return <div>NOT FOUND</div>;
  } else {
    set_matamask()
    return (<div>{status || "requesting...."}</div>);
  }
};

export const Edit_Wallet_Buttons = ({
  metamask_wallet_is_set,
  browser_wallet_unlocked,
  set_make_in_browser_wallet,
  set_matamask,
  test_wallet,
  unlock_account,
  has_browser_wallet
}) => {
  // const wallet_unlocks =       if(!wallet_password){
  //       console.log({wallet_password})
  //       return  $('#unlock_wallet_modal').modal('show')

  //     }
  return (
    <>
      {!metamask_wallet_is_set &&
      <button
        onClick={set_matamask}
        type="button"
        className="btn btn-warning"
        // data-toggle="modal"
        // data-target="#add_account_key_modal"
      >
        Metamask
      </button>}
      {!browser_wallet_unlocked &&
      <button
        type="button"
        className="btn btn-success"
        data-toggle="modal"
        data-target="#unlock_wallet_modal"
      >
        Unlock Browser Wallet
      </button>}
      {browser_wallet_unlocked &&
      <button
        type="button"
        className="btn btn-primary"
        data-toggle="modal"
        data-target="#add_account_key_modal"
      >
        Add Account
      </button>}

      {!has_browser_wallet &&
      <button onClick={set_make_in_browser_wallet} type="button" className="btn btn-primary">
        Create Browser Wallet
      </button>}
       {/*<button onClick={test_wallet} type="button" className="btn btn-danger">
        TEST
      </button>
      <button
        onClick={unlock_account}
        type="button"
        className="btn btn-primary"
      >
        unlock
      </button> */}
    </>
  );
};

export const Wallet_Balance_Details = ({
  web3,
  handle_input,
  eth_val,
  send_ether,
  eth_recipient,
  set_selected_account,
  selected_account,
  remove_account
}) => {
  return (
    <div key="has_wallet">
      <div className="row">
        <div className="col-sm-12">
          <table className="table mt-5">
            <thead className="thead-inverse">
              <tr>
                <th className="center-text">#</th>
                <th className="center-text">Type</th>
                <th className="center-text">Account</th>
                <th className="center-text">ETH Balance</th>
                <th className="center-text">della Tokens</th>
                {/* <th className="center-text">Actions</th> */}
                <th className="center-text">View account details</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {web3.accounts_data.map((account_data, index) => (
                <tr
                  key={index}
                  className={`${
                    selected_account == account_data.address
                      ? " table-active "
                      : " "
                  }`}
                >
                  <td className="center-text">{index}</td>
                  <td className="center-text">
                    <div className="row justify-content-center">
                      <div className="col-sm-6">
                        <Type_Badge type={account_data.type} />
                      </div>
                      <div className="col-sm-6">
                        <button
                          type="button"
                          className="btn btn-sm btn-info"
                          onClick={() => set_selected_account(account_data)}
                        >
                          USE
                        </button>
                      </div>
                    </div>
                  </td>
                  <td className="center-text">{account_data.address}</td>
                  <td
                    className="center-text"
                    data-account_balance={account_data.address}
                  >
                    {account_data.balance}
                  </td>
                  <td className="center-text">
                    {account_data.della_stable_tokens_balance}
                  </td>
                  {/* <td className="center-text">
        
                  </td> */}
                  <td className="center-text">
                    <div className="row justify-content-center">
                      <div className="col-sm-6">
                        <button
                          data-toggle="modal"
                          data-target=".transactions-modal-lg"
                          className="btn clickable"
                          type="button"
                          className="btn btn-sm btn-info"
                        >
                          View Transactions
                        </button>
                      </div>
                      <div className="col-sm-6" />
                    </div>
                  </td>
                  <td>
                    {" "}
                    <button
                      className="btn clickable"
                      type="button"
                      className="btn btn-sm btn-danger"
                      onClick={() => remove_account(account_data.address)}
                    >
                      X
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {/* <!-- <button type="button" className="btn btn-primary" v-on:click="request_test_ether">Request Test Ether</button> --> */}
          <br />
          <br />
          <div className="row">
            <div className="col-12">
              <table>
                <tbody>
                  <tr>
                    <td> Value:</td>
                    <td>
                      <input
                        onChange={
                          () => handle_input({ eth_val: event.target.value })
                          // this.setState({
                          //   eth_val: event.target.value
                          // })
                        }
                        value={eth_val}
                        id="ether_val_input"
                        type="number"
                      />
                    </td>
                  </tr>
                  <tr>
                    <td> To:</td>
                    <td>
                      <input
                        name="eth_recipient"
                        type="text"
                        value={eth_recipient}
                        onChange={
                          () =>
                            handle_input({ eth_recipient: event.target.value })

                          // this.setState({
                          //   eth_recipient: event.target.value
                          // })
                        }
                      />
                    </td>
                  </tr>
                </tbody>
              </table>

              <br />
              <br />

              <br />
              <br />

              <button
                type="button"
                className="btn btn-primary"
                onClick={send_ether}
              >
                Send Ether
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Create_in_browser_wallet = ({
  pw,
  pw2,
  random_text,
  wallet_password,
  wallet_name,
  onChange,
  create_wallet,
  browser_wallet,
  load_wallet,
  load_wallet_btn_txt
}) => {
  return (
    <>
      <div className="row justify-content-center">
        {browser_wallet && (
          <div className="col-md-6 form-group">
            <div className="row justify-content-center">
              <h2>Looks like this browser already has a wallet</h2>
              <h3>Load an existing wallet</h3>
            </div>

            <label htmlFor="wallet password">Wallet Password</label>

            <input
              className="form-control form-control-lg"
              type="password"
              onChange={() => handle_input({ wallet_password: event.target.value })}
              // onChange={() =>
              //   this.setState({ pw: event.target.value })
              // }
              value={wallet_password}
              placeholder="Please enter your wallet password"
            />
            <div className="row justify-content-center">
              <button className="btn btn-primary" onClick={load_wallet}>
                {load_wallet_btn_txt}
              </button>
            </div>
          </div>
        )}

        {!browser_wallet && (
          <div className="col-sm-6">
            <div className="row justify-content-center">
              <h3>Create a New Wallet</h3>
            </div>
            <div className="row justify-content-center">
              {/* <label htmlFor="Wallet Name">Wallet Name</label>

            <input
              className="form-control form-control-lg"
              type="test"
              onChange={() => onChange({ wallet_name: event.target.value })}
              // onChange={() =>
              //   this.setState({ pw: event.target.value })
              // }
              value={wallet_name}
              placeholder="Dave's wallet"
            /> */}
            </div>
            <div className="row justify-content-center">
              <div className="form-group col-md-6 ">
                <label htmlFor="random_text">
                  Add random text to create more entropy for a more secure
                  wallet
                </label>

                <textarea
                  value={random_text}
                  onChange={() => handle_input({ random_text: event.target.value })}
                  placeholder="add random text to create more entropy for your new wallet. See BIP39 "
                  className="form-control form-control-lg"
                  name="rndom_text"
                  id=""
                  cols="30"
                  rows="5"
                />
              </div>

              <div className="col-md-6 form-group">
                <label htmlFor="pw">Password</label>

                <input
                  className="form-control form-control-lg"
                  type="password"
                  name="pw"
                  onChange={() => handle_input({ pw: event.target.value })}
                  // onChange={() =>
                  //   this.setState({ pw: event.target.value })
                  // }
                  value={pw}
                  placeholder="please dont forget your password"
                />
                <br />
                <label htmlFor="pw2">Confirm Password</label>

                <input
                  onChange={() => handle_input({ pw2: event.target.value })}
                  className="form-control form-control-lg"
                  type="password"
                  name="pw2"
                  value={pw2}
                  placeholder="please dont forget your password"
                />
              </div>
            </div>
            <div className="row justify-content-center">
              <br />
              <br />
              <button onClick={create_wallet} className="btn btn-primary">
                Create a Wallet
              </button>
              <br />
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export const Wallet_Options = ({
  show_metamask,
  show_browser_wallet,
  show_opera,
  reset,
  select
}) => (
  <>
    <div className="col-sm-12">
      <div className="row justify-content-center">
        <Fade_Up show={!show_metamask || !show_browser_wallet || !show_opera}>
          {(!show_metamask || !show_browser_wallet || !show_opera) && (
            <button onClick={reset} type="button" className="btn btn-link">
              BACK
            </button>
          )}
        </Fade_Up>
      </div>
    </div>

    <div className="col-sm-12">
      <div className="row justify-content-center">
        {/* Show metamask transition */}

        {/* <Fade_Up keyy="metamask" show={show_metamask}> */}
        {show_metamask && (
          <div className="col-sm-3">
            <img
              onClick={() => select("show_metamask")}
              src="../static/img/metamask.png"
              alt=""
              className="img-thumbnail"
            />
          </div>
        )}
        {/* </Fade_Up> */}

        {/* Show browser allet transition */}

        {/* <Fade_Up keyy="browser wallet" show={show_browser_wallet}> */}
        {show_browser_wallet && (
          <div className="col-sm-3">
            <img
              onClick={() => select("show_browser_wallet")}
              src="../static/img/browser-wallet.png"
              alt=""
              className="img-thumbnail"
            />
          </div>
        )}
        {/* </Fade_Up> */}
        {/* Show opera transition */}
        {/* <Fade_Up keyy="opera" show={show_opera}> */}
        {show_opera && (
          <div className="col-sm-3">
            <img
              onClick={() => select("show_opera")}
              src="../static/img/opera-logo.png"
              alt=""
              className="img-thumbnail"
            />
          </div>
        )}
        {/* </Fade_Up> */}
      </div>
    </div>
  </>
);
// export default Create_in_browser_wallet
