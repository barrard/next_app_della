// REDUCERS
export const app_reducer = (state={}, action) => {
  switch (action.type) {
    case actionTypes.SET_LOCALS:
      console.log('SET_LOCALS REDUCER!!!!')
      return {...state,
        locals: action.locals
      }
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