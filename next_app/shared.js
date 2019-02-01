/* GLOBALS? */
const fetch= require("isomorphic-fetch");

export default  {
  request:async (url) =>{
    const baseUrl = req ? `${req.protocol}://${req.get("Host")}` : "";
    const resp = await fetch(baseUrl + url);
    return resp;
  }
};
