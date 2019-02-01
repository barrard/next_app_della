import {Logger, createConsoleProcessor} from '@grabrinc/isomorphic-logger';
const logger = new Logger;
logger.channel(createConsoleProcessor());
/* Get this logger thing figured out */

import Main_Layout from "../layouts/Main_Layout.js";
// require('es6-promise').polyfill();
require('isomorphic-fetch');
 const test = () => (
  <Main_Layout>
    <div>really???</div>
  </ Main_Layout>

  
)

test.getInitialProps = async({req, res, isServer, query, path, err, store}) => {
  if(isServer){
    let {session} = req
    let {locals} = res
    logger.log({session, locals, store, path})
 
  }
  else{
    logger.log({query, path, err, store})
    logger.log('Testing fetch')

  }
  const baseUrl = req ? `${req.protocol}://${req.get('Host')}` : '';
  const resp = await fetch(baseUrl + '/fetch_get');
  if(resp.status >= 400)throw new Error("Bad response from server");
  const first =  resp.type
  logger.log(first)
  const text = await resp.text()
  logger.log(text)

  const resp2 = await fetch(baseUrl + '/json');
  if(resp2.status >= 400)throw new Error("Bad response from server");
  const second =  resp2.type
  logger.log(second)
  const text2 = await resp2.json()
  logger.log(text2)




}
export default test