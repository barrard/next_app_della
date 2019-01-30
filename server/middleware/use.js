const body_parser = require("body-parser");
const cookie_parser = require("cookie-parser");
const csurf = require("csurf");
const helmet = require('helmet')
const session = require("express-session");
const mongoStore = require("connect-mongo")(session);

module.exports = app => {
  app.use(helmet());

  app.use(body_parser.json());
  app.use(
    body_parser.urlencoded({
      extended: false,
      limit: "50mb"
    })
  );
  app.use(cookie_parser());
  const mongo_store = new mongoStore({ url: "mongodb://localhost/qaltfi" });
  const session_options = {
    name:'Della_Session',
    store: mongo_store,
    secret: 'process.env.SESSION_SECRET',
    saveUninitialized: true,
    resave: true,
    cookie: {
      //   secure: false,//this is also the default setting
      //   httpOnly: true,//this is on by default
      expires: new Date(253402300000000) //last loooong time
    }
  };
  if (process.env.NODE_ENV == "production")
    session_options.cookie.secure = true;

  const session_middlesware = session(session_options);
  app.use(session_middlesware);
  app.use(csurf());

  app.use((err, req, res, next) => {
    logger.log(req.session);
    logger.log(req.cookie);
    logger.log(req.body._csrf);
    next();
  });
  // app.use(csurf({ cookie: true }))

  app.use(function(err, req, res, next) {
    logger.log("csrf_token".bgWhite);
    logger.log(req.csrfToken());
    logger.log(err);
    if (err.code !== "EBADCSRFTOKEN") return next(err);

    // handle CSRF token errors here
    res.status(403);
    res.send("form tampered with");
  });
};
