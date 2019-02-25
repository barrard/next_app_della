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
export const ADD_PRIVATE_KEY_TO_WALLET= 'ADD_PRIVATE_KEY_TO_WALLET';
// ------------------------------------
// Actions
// ------------------------------------

/* Just get the users balance per address */
export const get_user_balance = (web3, account_address, account_index) =>{
  return async dispatch => {
    try {
      console.log(web3)
      console.log({account_index})
      const balance = await get_eth_balance(web3, account_address)
      dispatch({
        type: USER_BALANCE,
        balance, account_index
      });
    } catch (err) {
      console.log('err')
      console.log(err)
    }
  }
}

/* internal function to get balance of address */
export const get_eth_balance = async (web3, account_address) => {
  console.log('WWWWTTTFFF')
    try {
      console.log(web3);
      let balance = await web3.eth.getBalance(account_address);
      console.log({ account_address });
      console.log({ balance });
      return balance
    

    } catch (err) {
      console.log("err");
      console.log(err);
      throw err
    }
};

export const get_account = web3 => {
  console.log("GET ACCOUNT ACTION");
  console.log("get_account");
  return dispatch => {
    dispatch({
      type: USER_ACCOUNT,
      account: web3.eth.accounts[0]
    });
  };
};

export const add_private_key_to_wallet = ({web3, add_private_key}) =>{
  console.log(add_private_key)
  return dispatch =>{
    const account_obj = web3.eth.accounts.wallet.add(add_private_key);
    if(!account_obj){
      console.log('Adding account didnt work')
    }
    console.log(account_obj)
    // dispatch({
    //     type:ADD_PRIVATE_KEY_TO_WALLET,
    //     private_key
    // })
  }
}

export const web3Connect = () => {
  return dispatch => {
    console.log("web3connect");
    // let web3Location = `http://${truffleConfig.rpc.host}:${truffleConfig.rpc.port}`
    let web3Location = `${`http://localhost`}:${"8545"}`;

    // this.state.web3 = new Web3(Web3.givenProvider || "ws://localhost:8545");
    /* Use Metamask */
    if (typeof web3 !== "undefined") {
      console.log("this.state.web3 is enabled");
      const web3 = new Web3(Web3.givenProvider);
      console.log(web3);
      const provider =
        web3.currentProvider.host === "metamask" ? "metamast" : "Other";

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

export function loading({ flag, message }) {
  console.log(new Date().getTime());
  return {
    type: LOADING,
    flag,
    message
  };
}
export function stop_loading() {
  console.log(new Date().getTime());

  return {
    type: STOP_LOADING
  };
}

export function set_has_wallet({ has_wallet, wallet }) {
  console.log({ has_wallet, wallet });
  const account_address = [wallet[0].address];

  return {
    type: SET_HAS_WALLET,
    has_wallet,
    wallet,
    account_address
  };
}

export function set_has_browser_wallet(has_browser_wallet, address) {
  return {
    type: SET_HAS_BROWSER_WALLET,
    has_browser_wallet, address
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
  selected_account:0,
  balances: ["Loading..."],
  account_addresses: [],
  transactions: [],
  events: {},
  browser_wallet: false,
  wallet: null,
  loading: false,
  loading_message: "loading..."
};
export default function web3_reducer(state = initialState, action) {
  switch (action.type) {
    // case ADD_PRIVATE_KEY_TO_WALLET:
    //   return {

    //   }
    case "USER_BALANCE":
      console.log("USER_BALANCE");
      console.log({action})
      const {account_index, balance} = action
      var balances = [...state.balances]
      balances[account_index] = balance
      console.log(balances)
      return {
        ...state,
        balances
      };
    case LOADING:
      console.log("LOADING");
      console.log("LOADING");

      const { flag, message } = action;
      console.log({ flag, message });
      return {
        ...state,
        loading: flag,
        loading_message: message
      };
    case STOP_LOADING:
      console.log("STOP LOADING");

      return {
        ...state,
        loading: false,
        loading_message: "Loading..."
      };
    case "WEB3_CONNECTED":
      const { web3, provider } = action.payload;
      console.log("WEB3_CONNECTED");

      return {
        ...state,
        isConnected: true,
        web3: web3,
        provider: provider
      };
    case SET_HAS_WALLET:
      const { has_wallet, account_address, wallet } = action;
      return {
        ...state,
        has_wallet: has_wallet,
        wallet: wallet,
        account_addresses: [account_address]
      };
    case SET_HAS_BROWSER_WALLET:
      var {has_browser_wallet, address} = action
      console.log((has_browser_wallet, address))
      return { ...state, 
        browser_wallet: has_browser_wallet, 
        account_addresses:[address],
        has_wallet:true
      };

    // case "SET_USER_CROWDSALE":
    //   console.log("SET_USER_CROWDSALE");
    //   console.log(action);
    //   console.log(state);
    //   return { ...state, user_crowdsale: action.user_crowdsale };
    default:
      return state;
  }
}
