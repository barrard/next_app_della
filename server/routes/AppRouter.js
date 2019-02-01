const { Router } = require("express");
const Auth_Controller = require("../controllers/Auth_Controller");
const passport = require("passport");
const strats = require("../services/passport");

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

function auth_user(req, res, next) {
  passport.authenticate("local", {
    failureRedirect: "/login"
  });
}

class AppRouter {
  constructor() {
    // this.test = Router();
    // this.hello = Router();
    this.router = Router();
    this.buildRoutes();
  }

  buildRoutes() {
    /* TEST ROUTER HANDLER */
    this.router.get("/fetch_get", (req, res)=>{
      res.send('GOT IT!')
    });
        /* TEST ROUTER HANDLER */
        this.router.get("/json", (req, res)=>{
          const data = {
            'd':1,
            "l":2
          }
          res.json(data)
        });

    /* Sign Up POST route */
    this.router.post("/signup", Auth_Controller.sign_up);

    /* Login POST route */
    this.router.post(
      "/login",
      passport.authenticate("local", {
        failureRedirect: "/login"
      }),
      Auth_Controller.login
    );

    

    // this.test.get('/', (req, res) => {res.send('test')})
    // this.hello.get('/', (req, res) => {res.send('hello')})
  }
}

const appRouter = new AppRouter();

module.exports = appRouter;
