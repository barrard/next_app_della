colors = require('colors');
logger = require('tracer').colorConsole({
  format: "{{timestamp.green}} <{{title.yellow}}> {{message.cyan}} (in {{file.red}}:{{line}})",
  dateformat: "HH:MM:ss.L"
})
require('dotenv');
require('./db/db.js')
const {parse} = require('url')
const express = require('express')
const next = require('next')
const middleware = require('./middleware/use.js');


    
const dev = process.env.NODE_ENV !== 'production'
const port = process.env.PORT || 3000;
const app = next({ dir:'./next_app', dev })
const handle = app.getRequestHandler()

const get_routes = require('./routes');
const routes = get_routes();
    
app.prepare()
.then(() => {
  const server = express()
  middleware(server);

    
  server.get('*', (req, res) => {
    const parsed_url = parse(req.url, true)
    const {pathname, query = {} } = parsed_url
    // const route = routes[pathname];
    /* pull in front end routes and check against routes */
    const route = routes[pathname];
    if(route) return app.render(req, res, route.page, query);

    return handle(req, res)
  })
    
  server.listen(port, (err) => {
    if (err) throw err
    logger.log(`> Ready on http://localhost:${port}`)
  })
})
.catch((ex) => {
  console.error(ex.stack)
  process.exit(1)
})  