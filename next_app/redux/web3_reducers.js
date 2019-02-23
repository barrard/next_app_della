// ------------------------------------
// Constants
// ------------------------------------
import Web3 from "web3";
// import truffleConfig from '../../truffle.js'

// ------------------------------------
// Constants
// ------------------------------------
export const WEB3_CONNECTED = "WEB3_CONNECTED";
export const WEB3_DISCONNECTED = "WEB3_DISCONNECTED";
export const USER_BALANCE = "USER_BALANCE";
export const USER_ACCOUNT = "USER_ACCOUNT";
export const SET_HAS_WALLET = "SET_HAS_WALLET";
export const SET_HAS_BROWSER_WALLET = "SET_HAS_BROWSER_WALLET";
export const LOADING = "LOADING";
export const STOP_LOADING = "STOP_LOADING";

// ------------------------------------
// Actions
// ------------------------------------

export const get_balance = async (web3, account_address) => {
  try {
    let balance = await web3.eth.getBalance(account_address);

    return dispatch => {
      dispatch({
        type: USER_BALANCE,
        balance
      });
    };
  } catch (err) {
    logger.log("err".bgRed);
    logger.log(err);
  }
};

export const get_account = web3 => {
  return dispatch => {
    dispatch({
      type: USER_ACCOUNT,
      account: web3.eth.accounts[0]
    });
  };
};

export const web3Connect = () => {
  return dispatch => {
    console.log("web3connect");
    // let web3Location = `http://${truffleConfig.rpc.host}:${truffleConfig.rpc.port}`
    let web3Location = `${`ws://localhost`}:${"8545"}`;

    // this.state.web3 = new Web3(Web3.givenProvider || "ws://localhost:8545");
    /* Use Metamask */
    if (typeof web3 !== "undefined") {
      console.log("this.state.web3 is enabled");
      const web3 = new Web3(Web3.givenProvider);
      console.log(web3);
      const provider =
        web3.currentProvider.host === "metamask" ? "metamast" : "Other";
      dispatch(get_balance(web3));

      dispatch({
        type: WEB3_CONNECTED,
        payload: {
          web3,
          provider,
          isConnected: true
        }
      });

      /* Use Infura */
    } else {
      console.log("Connect to own web3 provider");
      dispatch({
        type: WEB3_CONNECTED,
        payload: {
          web3: new Web3(new Web3.providers.HttpProvider(web3Location)),
          provider: "HTTP/Infura",
          isConnected: true
        }
      });
    }
  };
};

export const get_eth_balance = () => {
  return dispatch => {};
};

export function web3Connected({ web3, isConnected }) {
  return {
    type: WEB3_CONNECTED,
    payload: {
      web3,
      isConnected
    }
  };
}

export function web3Disconnected() {
  return {
    type: WEB3_DISCONNECTED,
    payload: {
      web3: null,
      isConnected: false
    }
  };
}

export function loading({flag, message}) {
  console.log(new Date().getTime())
  return {
    type: LOADING,
    flag, message
  };
}
export function stop_loading() {
  console.log(new Date().getTime())

  return {
    type: STOP_LOADING
  };
}

export function set_has_wallet({ has_wallet, wallet }) {
  console.log({ has_wallet, wallet });
  return {
    type: SET_HAS_WALLET,
    has_wallet,
    wallet
  };
}

export function set_has_browser_wallet(has_browser_wallet) {
  return {
    type: SET_HAS_BROWSER_WALLET,
    has_browser_wallet
  };
}

export const actions = {
  web3Connect,
  web3Connected,
  web3Disconnected
};

// ------------------------------------
// Action Handlers
// ------------------------------------
// const ACTION_HANDLERS = {
//   [WEB3_CONNECTED]: (state, action) => {
//     console.log('ACTION HANDLER!!')
//     console.log(state)
//     return action.payload
//   },
//   [WEB3_DISCONNECTED]: (state, action) => {
//     return action.payload
//   }
// }

// ------------------------------------
// Reducer
// ------------------------------------
const initialState = {
  isConnected: false,
  has_wallet: false,
  balance: "Loading...",
  account_address: "",
  transactions: [],
  events: {},
  browser_wallet: false,
  wallet: null,
  loading: false,
  loading_message: "loading..."
};
export default function crowdsale_reducer(state = initialState, action) {
  switch (action.type) {
    case "USER_BALANCE":
      console.log("USER_BALANCE");
      return {
        ...state,
        balance: action.balance
      };
    case LOADING:
    console.log("LOADING")
    console.log("LOADING")
    console.log("LOADING")
    console.log("LOADING")
      const { flag, message } = action;
      console.log({ flag, message })
      return {
        ...state,
        loading: flag,
        loading_message: message
      };
    case STOP_LOADING:
    console.log('STOP LOADING')
    console.log('STOP LOADING')
    console.log('STOP LOADING')
    console.log('STOP LOADING')
    console.log('STOP LOADING')
      return {
        ...state,
        loading: false,
        loading_message: "Loading..."
      };
    case "WEB3_CONNECTED":
      console.log(state);
      console.log("WEB3_CONNECTED");
      console.log(action);
      // return state
      return {
        ...state,
        isConnected: true,
        web3: action.payload.web3,
        provider: action.payload.provider
      };
    case SET_HAS_WALLET:
      console.log(action);
      console.log(action);
      console.log(action);
      return { ...state, has_wallet: action.has_wallet, wallet: action.wallet };
    case SET_HAS_BROWSER_WALLET:
      return { ...state, browser_wallet: action.has_browser_wallet };

    // case "SET_USER_CROWDSALE":
    //   console.log("SET_USER_CROWDSALE");
    //   console.log(action);
    //   console.log(state);
    //   return { ...state, user_crowdsale: action.user_crowdsale };
    default:
      return state;
  }
}
