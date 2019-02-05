import { createStore, applyMiddleware, combineReducers } from 'redux'
import { composeWithDevTools } from 'redux-devtools-extension'
import thunkMiddleware from 'redux-thunk'
import {reducer as toastrReducer} from 'react-redux-toastr'

const InitialState = {
  app:{
    csrf:''
  }
  //possible add user reducer?
  // is_window:false,
  // initial_state:'this is initial'

  // lastUpdate: 0,
  // csrf: '',
  // count: 0
}

export const actionTypes = {
  SET_CSRF:'SET_CSRF',
  SET_USER:'SET_USER'
  // IS_WINDOW: 'IS_WINDOW',
  // INCREMENT: 'INCREMENT',
  // DECREMENT: 'DECREMENT',
  // RESET: 'RESET'
}

// REDUCERS
export const app_reducer = (state={}, action) => {
  switch (action.type) {
    case actionTypes.SET_CSRF:
      console.log('SET_CSRF REDUCER!!!!')
      return {...state,
        csrf: action.csrf
      }
    case actionTypes.SET_USER:
      console.log('SET_USER REDUCER!!!!')
      return {...state,
        user: action.user
      }
      // case actionTypes.IS_WINDOW:
      // console.log('IS_WINDOW REDUCER!!!!')
      // return {...state,
      //   is_window:typeof window === 'undefined'
      // }
    // case actionTypes.INCREMENT:
    //   return Object.assign({}, state, {
    //     count: state.count + 1
    //   })
    // case actionTypes.DECREMENT:
    //   return Object.assign({}, state, {
    //     count: state.count - 1
    //   })
    // case actionTypes.RESET:
    //   return Object.assign({}, state, {
    //     count: exampleInitialState.count
    //   })
    default: return state
  }
}

const resucers ={
  toastr: toastrReducer,
  app:app_reducer
} 

const combined_reducers = combineReducers(resucers)

// ACTIONS
export const set_csrf = (csrf) => dispatch => {
  console.log('csrf ACTION')
  return dispatch({ type: actionTypes.CSRF, csrf })
}
export const is_window = () => dispatch => {
  console.log('is_window? ACTION')
  return dispatch({ type: actionTypes.IS_WINDOW })
}
// export const serverRenderClock = (isServer) => dispatch => {
//   return dispatch({ type: actionTypes.TICK, light: !isServer, ts: Date.now() })
// }

// export const startClock = dispatch => {
//   return setInterval(() => {
//     // Dispatch `TICK` every 1 second
//     dispatch({ type: actionTypes.TICK, light: true, ts: Date.now() })
//   }, 1000)
// }

// export const incrementCount = () => dispatch => {
//   return dispatch({ type: actionTypes.INCREMENT })
// }

// export const decrementCount = () => dispatch => {
//   return dispatch({ type: actionTypes.DECREMENT })
// }

// export const resetCount = () => dispatch => {
//   return dispatch({ type: actionTypes.RESET })
// }

export function initializeStore (initialState = InitialState) {
  return createStore(combined_reducers, initialState, composeWithDevTools(applyMiddleware(thunkMiddleware)))
}