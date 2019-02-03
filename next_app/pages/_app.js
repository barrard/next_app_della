import loading_bar from '../components/loading_bar.js'


import App, {Container} from 'next/app'
import React from 'react'
import withReduxStore from '../redux/app_with_store.js'
import { Provider } from 'react-redux'
import {actionTypes} from '../redux/store'

const {SET_CSRF} = actionTypes; 
class MyApp extends App {
    /* Component ,  router ,  _app ,  initialReduxState ,  reduxStore */
    constructor(props){
        super(props)
        console.log('initialReduxState')
        console.log(props.initialReduxState)
        console.log('initialReduxState')
        // for(let k in props ){
        //     logger.log('My_App prop.k'.magenta)
        //     logger.log(k)
        // }
        // logger.log(props.Component)//The page being loaded




    }
    static async getInitialProps (appContext) {
        /* Component, router, ctx */
        // for(let k in appContext){
        //     logger.log('getInitialProps appContect'.green)
        //     logger.log(k)
        // }
        /* err, req, res, pathname, query, aspPath, reduxStore */
        // for(let k in appContext.ctx){
        //     logger.log('appContext.ctx'.yellow)
        //     logger.log(k)
        // }
        if(appContext.ctx.res){
            logger.log(appContext.ctx.locals)
            appContext.ctx.reduxStore.dispatch({
                type:SET_CSRF,
                csrf:appContext.ctx.res.locals.csrf_token_function()    
            })
        }
        

        return {_app:'is good'}
    }


  render () {
    const {Component, pageProps, reduxStore} = this.props
    console.log('pageProps')
    console.log(pageProps)
    console.log('pageProps')
    return (
      <Container>
        <Provider store={reduxStore}>
          <Component {...pageProps} />
        </Provider>
      </Container>
    )
  }
}

export default withReduxStore(MyApp)