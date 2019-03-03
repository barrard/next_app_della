const { Router } = require("express");
const User_Controller = require("../controllers/User_Controller.js");
const Crowdsale_Controller = require("../controllers/Crowdsale_Controller.js");

const {
  ensure_crowdsale_init,
  ensure_user_crowdsale_not_deployed
} = require("../middleware/router_middleware.js");

class User_Router {
  constructor() {
    // this.test = Router();
    // this.hello = Router();
    this.user_router = Router();
    this.buildRoutes();
  }

  buildRoutes() {
    /* Set user has campaign deployed */
    this.user_router.post(
      "/set_campaign_deployed",
      [ensure_crowdsale_init, ensure_user_crowdsale_not_deployed],
      User_Controller.set_campaign_deployed
    );
  }
}

// const User_Router = new User_Router();

module.exports = next_app => new User_Router(next_app);
