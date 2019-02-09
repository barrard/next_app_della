import React from "react";
import Router from 'next/router'
import {set_csrf} from './store.js'
import { initializeStore } from "./store";
// import { actionTypes } from "../redux/store";
import {SET_USER,SET_CSRF, SET_LOCALS} from './store';
// const { SET_CSRF, SET_USER, SET_LOCALS } = actionTypes;

const isServer = typeof window === "undefined";
const __NEXT_REDUX_STORE__ = "__NEXT_REDUX_STORE__";

function getOrCreateStore(initialState) {
  // Always make a new store if server, otherwise state is shared between requests
  if (isServer) {
    return initializeStore(initialState);
  }

  // Create store if unavailable on the client and set it on the window object
  if (!window[__NEXT_REDUX_STORE__]) {
    window[__NEXT_REDUX_STORE__] = initializeStore(initialState);
  }
  return window[__NEXT_REDUX_STORE__];
}

export default App => {
  return class AppWithRedux extends React.Component {
    static async getInitialProps(appContext) {
      console.log("getInitialProps app_with_store");
      
      /* Component, router, ctx */
      // for (let k in appContext) {
        // logger.log('getInitialProps appContect'.green)
        // logger.log(k)
      // }
      /* err, req, res, pathname, query, aspPath */
      // for(let k in appContext.ctx){
          // logger.log('appContext.ctx'.yellow)
          // logger.log(k)
      // }
      // Get or Create the store with `undefined` as initialState
      // This allows you to set a custom default initialState
      const reduxStore = getOrCreateStore();

      // Provide the store to getInitialProps of pages
      appContext.ctx.reduxStore = reduxStore;

      /* On the server we have acces to the req, res, and we can see if user exists */
      if (appContext.ctx.req) {
        logger.log(appContext.router.pathname)
        // logger.log('Guarns for sharns on the server')
        /* Set the CSRF everytime, from the server */
        reduxStore.dispatch(SET_CSRF(appContext.ctx.res.locals.csrf_token_function()))
        /* Better yet, set all locals here */
        let locals = appContext.ctx.res.locals;
        logger.log({locals})
        reduxStore.dispatch(SET_LOCALS(locals));
        if(appContext.ctx.req.user){
          logger.log('appContext.ctx.req.user')
          var user = appContext.ctx.req.user;
          logger.log(user)
          // for(let k in user)user[k] = user[k]
          logger.log(appContext.ctx.req.session)
          let has_email_token = appContext.ctx.req.session.email_token
          let has_phone_token = appContext.ctx.req.session.phone_token
          user.has_email_token = has_email_token ? true : false
          user.has_phone_token = has_phone_token ? true : false

          reduxStore.dispatch(SET_USER(user));

        }
      }
    /* This could run on server or client, we should always have access to pathane, and redux */
      if (appContext.ctx && appContext.ctx.pathname && appContext.ctx.reduxStore) {
        let {pathname, res, reduxStore} = appContext.ctx;
        let state = reduxStore.getState();
        // logger.log({state})
        // logger.log(state.user.user)
        let {user} = state
        // logger.log(user.user)
        // logger.log({user})
        // logger.log({primary_email})
        // logger.log("Check for user?");
        console.log({pathname})
        //TODO make thiss a function, and just pass in app,  path?

        if (Object.keys(user.user).length)  {//if we have a logged in user, lets send them to the user-account
          console.log('WE GOT A USER HERE')
          // console.log(user.user)
          console.log("user");
          if (pathname == "/login"  ||
              pathname == "/signup" ||
              pathname == "/landing"
              ) {//routes to avoid when active user 
            console.log("YOU ARE ALREADY LOGGED INNN!!!!!//TODOO");
            if (res) {
              res.writeHead(302, {
                Location: '/account-profile'
              })
              res.end()
            } else {
              Router.push('/account-profile')
            }
            // return {}
            // Router.push('/account-profile')
          }
        }else{
          logger.log('NO USER HERE')
          // //paths a non-user can ONLY go?
          if(pathname != "/login" &&
          pathname != "/signup" &&
          pathname != "/landing" &&
          pathname != "/explore" &&
          pathname != "/about" &&
          pathname != "/faqs" &&
          pathname != "/how_it_works"){
            console.log({pathname})
            if (res) {
              res.writeHead(302, {
                Location: '/login'
              })
              res.end()
            } else {
              Router.push('/login')
            }
            // return {}

          }  
        }
      }



      let appProps = {};
      if (typeof App.getInitialProps === "function") {
        appProps = await App.getInitialProps(appContext);
      }

      return {
        ...appProps,
        initialReduxState: reduxStore.getState()
      };
    }

    constructor(props) {
      super(props);
      this.reduxStore = getOrCreateStore(props.initialReduxState);
    }

    render() {
      return <App {...this.props} reduxStore={this.reduxStore} />;
    }
  };
};
