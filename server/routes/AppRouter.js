const { Router } = require("express");
const Auth_Controller = require("../controllers/Auth_Controller.js");
const User_Controller = require("../controllers/User_Controller.js");

const passport = require("passport");
const strats = require("../services/passport");
const User = require("../controllers/User_Controller.js");
const {
  ensure_not_logged_in,
  ensure_authenticated
} = require("./../middleware/router_middleware.js");

//PASSPORT FUNCTIONS
passport.serializeUser(function(user, done) {
  done(null, user.id);
});

passport.deserializeUser(function(id, done) {
  User.get_user_by_id(id, function(err, user) {
    done(err, user);
  });
});

passport.use("local", strats.local_login);

// function auth_user(req, res, next) {
//   passport.authenticate("local", {
//     failureRedirect: "/login"
//   });
// }

class AppRouter {
  constructor(next_app) {
    // this.test = Router();
    // this.hello = Router();
    this.router = Router();
    this.buildRoutes(next_app);
  }

  buildRoutes(next_app) {
    /* TEST ROUTER HANDLER */
    this.router.get("/fetch_get", (req, res) => {
      res.send("GOT IT!");
    });
    /* TEST ROUTER HANDLER */
    this.router.get("/json", (req, res) => {
      const data = {
        d: 1,
        l: 2
      };
      res.json(data);
    });


    /* update_user_profile */
    this.router.post("/update_user_profile", [ensure_authenticated], 
      User_Controller.update_user_profile);

    /* Handle usre profile img uploads */
    this.router.post("/upload_profile_imgs", [ensure_authenticated], 
    User_Controller.upload_profile_imgs);
    
    /* GET LOGIN */

    this.router.get("/login", [ensure_not_logged_in], (req, res) => {
      return next_app.render(req, res, "/login", "");
    });

    /* Sign Up POST route */
    this.router.post("/signup", Auth_Controller.sign_up);

    /* Login POST route */
    this.router.post("/login", [ensure_not_logged_in], Auth_Controller.login);

    /* LOGOUT */
    this.router.get("/logout", [ensure_authenticated], Auth_Controller.logout);

    // this.test.get('/', (req, res) => {res.send('test')})
    // this.hello.get('/', (req, res) => {res.send('hello')})
  }
}

const appRouter = new AppRouter();

module.exports = next_app => new AppRouter(next_app);
