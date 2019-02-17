// ------------------------------------
// Constants
// ------------------------------------
import Web3 from 'web3'
// import truffleConfig from '../../truffle.js'

// ------------------------------------
// Constants
// ------------------------------------
export const WEB3_CONNECTED = 'WEB3_CONNECTED'
export const WEB3_DISCONNECTED = 'WEB3_DISCONNECTED'
export const USER_BALANCE = 'USER_BALANCE'

// ------------------------------------
// Actions
// ------------------------------------

export const get_balance = (web3) => {
  return dispatch =>{
    dispatch({
      type:USER_BALANCE,
      balance:100
    })
  }
}

export const web3Connect = () => {
  return (dispatch) => {
    console.log('web3connect')
    /*eslint-disable */
    // let web3Location = `http://${truffleConfig.rpc.host}:${truffleConfig.rpc.port}`
    let web3Location = `${`ws://localhost`}:${'8545'}`
    // this.state.web3 = new Web3(Web3.givenProvider || "ws://localhost:8545");
    if (typeof web3 !== 'undefined') {
      console.log('this.state.web3 is enabled')
      const web3 = new Web3(Web3.givenProvider);
      console.log(web3)
      const provider = web3.currentProvider.host === "metamask"
      ? "metamast": "Other" 
      dispatch(get_balance(web3))

      dispatch({
        type: WEB3_CONNECTED, 
        payload: { 
          web3, provider,
          isConnected: true 
        }
      })

    } else {
      console.log('Connect to own web3 provider')
      dispatch({
        type: WEB3_CONNECTED, 
        payload: { 
          web3: new Web3(new Web3.providers.HttpProvider(web3Location)), 
          provider:"HTTP",
          isConnected: true 
        } 
      })
    }

  }
}

export function web3Connected ({ web3, isConnected }) {
  return {
    type: WEB3_CONNECTED,
    payload: {
      web3,
      isConnected
    }
  }
}

export function web3Disconnected () {
  return {
    type: WEB3_DISCONNECTED,
    payload: {
      web3: null,
      isConnected: false
    }
  }
}

export const actions = {
  web3Connect,
  web3Connected,
  web3Disconnected
}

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
  balance:'Loading...',
  account_address:'',
  transactions:[],
  events:{}
 }
export default function crowdsale_reducer(state = initialState, action) {
  switch (action.type) {
    case "USER_BALANCE":
      console.log('USER_BALANCE');
      return {
        ...state, balance:action.balance
      }
    case "WEB3_CONNECTED":
      console.log(state);
      console.log("WEB3_CONNECTED");
      console.log(action);
      // return state
      return {
        ...state,
        isConnected:true,
        web3: action.payload.web3,
        provider:action.payload.provider
      };
    // case "SET_CROWDSALES":
    //   return { ...state, crowdsales: action.crowdsales };
    // case "SET_USER_CROWDSALE":
    //   console.log("SET_USER_CROWDSALE");
    //   console.log(action);
    //   console.log(state);
    //   return { ...state, user_crowdsale: action.user_crowdsale };
    default:
      return state;
  }
};

