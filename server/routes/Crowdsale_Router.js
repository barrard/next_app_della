

      const { Router } = require("express");
      const User_Controller = require("../controllers/User_Controller.js");
      const Crowdsale_Controller = require("../controllers/Crowdsale_Controller.js");


const {
  ensure_not_logged_in,
  ensure_authenticated
} = require("../middleware/router_middleware.js");



class Crowdsale_Router {
  constructor(next_app) {
    // this.test = Router();
    // this.hello = Router();
    this.crowdsale_router = Router();
    this.buildRoutes(next_app);
  }

  buildRoutes(next_app) {
/* Should split these up to help organize */
/* All Route/handlers mapped to controllers */
      /* Initialize a crowdsale for the user, and creates the Crowdsale in the DB */
      this.crowdsale_router.post("/init_crowdsale", [ensure_authenticated], 
      Crowdsale_Controller.init_crowdsale);





  }
}

const crowdsale_Router = new Crowdsale_Router();

module.exports = next_app => new Crowdsale_Router(next_app);
