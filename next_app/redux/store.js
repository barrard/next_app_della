import { createStore, applyMiddleware, combineReducers } from 'redux'
import { composeWithDevTools } from 'redux-devtools-extension'
import thunkMiddleware from 'redux-thunk'
import {reducer as toastrReducer} from 'react-redux-toastr'

const InitialState = {
  // app_state:{
    csrf:'',  user:{ }, locals:{}
  // },

  //possible add user reducer?
  // is_window:false,
  // initial_state:'this is initial'

  // lastUpdate: 0,
  // csrf: '',
  // count: 0
}

export const actionTypes = {
  SET_CSRF:'SET_CSRF',
  SET_USER:'SET_USER',
  SET_LOCALS:'SET_LOCALS',
  SET_FIRST_NAME:'SET_FIRST_NAME'
  // IS_WINDOW: 'IS_WINDOW',
  // INCREMENT: 'INCREMENT',
  // DECREMENT: 'DECREMENT',
  // RESET: 'RESET'
}

const user_reducer = (state={}, action)=>{
  switch(action.type){
    case "SET_FIRST_NAME":
    console.log('SET_FIRST_NAME')
    console.log('SET_FIRST_NAME')
    console.log(state)
    // return state
      return {...state,
      user:{
        ...state.user,
        firstname:action.input
      }
    }

    case actionTypes.SET_USER:
      return {
        user: action.user
    }

    default: return state

  }
}

const locals_reducer = (state={}, action) =>{
  switch(action.type){
    case "SET_LOCALS":
      return {...state, 
        locals:action.locals
    }

    default: return state

  }
}

const csrf_reducer = (state='', action) =>{
  switch(action.type){
    case "SET_CSRF":
      return {
        csrf: action.csrf
    }
    default: return state

  }
}




// REDUCERS
// const app_reducer = (state={}, action) => {
//   switch (action.type) {
//     // case actionTypes.SET_LOCALS:
//     //   return {...state,
//     //     locals: action.locals
//     //   }
//     // case actionTypes.SET_CSRF:
//     //   return {...state,
//     //     csrf: action.csrf
//     //   }
//     case actionTypes.SET_USER:
//       return {...state,
//         user: action.user
//       }

    // default: return state
//   }
// }

const app_reducer = {
  user:user_reducer,
  csrf:csrf_reducer,
  locals:locals_reducer
}

const resucers ={
  toastr: toastrReducer,
  user:user_reducer,
  csrf:csrf_reducer,
  locals:locals_reducer
} 

const combined_reducers = combineReducers(resucers)

// ACTIONS
export const SET_FIRST_NAME = (firstname) => dispatch => {
  console.log('firstname ACTION')
  // logger.log(firstname)
  return dispatch({ type: actionTypes.SET_FIRST_NAME, firstname })
}
export const SET_CSRF = (csrf) => dispatch => {
  console.log('csrf ACTION')
  // logger.log(csrf)
  return dispatch({ type: actionTypes.SET_CSRF, csrf })
}
export const SET_USER = (user) => dispatch => {
  console.log('user ACTION')
  // logger.log(user.primary_email)
  return dispatch({ type: actionTypes.SET_USER, user })
}
export const SET_LOCALS = (locals) => dispatch => {
  console.log('locals ACTION')
  // logger.log(locals)
  return dispatch({ type: actionTypes.SET_LOCALS, locals })
}
export const is_window = () => dispatch => {
  // console.log('is_window? ACTION')
  return dispatch({ type: actionTypes.IS_WINDOW })
}



export function initializeStore (initialState = InitialState) {
  return createStore(combined_reducers, initialState, composeWithDevTools(applyMiddleware(thunkMiddleware)))
}