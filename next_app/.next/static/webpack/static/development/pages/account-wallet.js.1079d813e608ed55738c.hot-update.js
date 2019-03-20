webpackHotUpdate("static/development/pages/account-wallet.js",{

/***/ "./components/contracts/Eth_Price_Oracle.js":
/*!**************************************************!*\
  !*** ./components/contracts/Eth_Price_Oracle.js ***!
  \**************************************************/
/*! exports provided: get_current_eth_price, get_eth_price_on_chain, NEW_ETH_PRICE_EVENT_INIT */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "get_current_eth_price", function() { return get_current_eth_price; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "get_eth_price_on_chain", function() { return get_eth_price_on_chain; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "NEW_ETH_PRICE_EVENT_INIT", function() { return NEW_ETH_PRICE_EVENT_INIT; });
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/regenerator */ "../node_modules/@babel/runtime/regenerator/index.js");
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _contract_abi_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../contract_abi.js */ "./components/contract_abi.js");
/* harmony import */ var _utils_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../utils/index.js */ "./components/utils/index.js");


function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

 // import { run_transaction } from "./transaction_helper.js";


function get_current_eth_price(_x) {
  return _get_current_eth_price.apply(this, arguments);
}

function _get_current_eth_price() {
  _get_current_eth_price = _asyncToGenerator(
  /*#__PURE__*/
  _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee(web3) {
    var Eth_price_Oracle, eth_price;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee$(_context) {
      while (1) {
        switch (_context.prev = _context.next) {
          case 0:
            Eth_price_Oracle = _make_token_contract(web3);
            _context.next = 3;
            return Eth_price_Oracle.methods.get_eth_price().call();

          case 3:
            eth_price = _context.sent;
            console.log({
              eth_price: eth_price
            });
            return _context.abrupt("return", eth_price);

          case 6:
          case "end":
            return _context.stop();
        }
      }
    }, _callee, this);
  }));
  return _get_current_eth_price.apply(this, arguments);
}

function _make_token_contract(web3) {
  return new web3.eth.Contract(_contract_abi_js__WEBPACK_IMPORTED_MODULE_1__["Eth_price_Oracle_abi"], _contract_abi_js__WEBPACK_IMPORTED_MODULE_1__["Eth_price_Oracle_address"]);
}

function get_eth_price_on_chain(_x2) {
  return _get_eth_price_on_chain.apply(this, arguments);
}

function _get_eth_price_on_chain() {
  _get_eth_price_on_chain = _asyncToGenerator(
  /*#__PURE__*/
  _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee2(_ref) {
    var web3_props, dispatch, web3, Eth_Price_Oracle, eth_price_data, eth_price, eth_price_time, eth_price_url;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee2$(_context2) {
      while (1) {
        switch (_context2.prev = _context2.next) {
          case 0:
            web3_props = _ref.web3_props, dispatch = _ref.dispatch;
            web3 = web3_props.web3;
            Eth_Price_Oracle = _make_token_contract(web3);
            _context2.next = 5;
            return Eth_Price_Oracle.methods.get_eth_price().call();

          case 5:
            eth_price_data = _context2.sent;
            console.log(eth_price_data[0]);
            eth_price = eth_price_data[0] / 100;
            eth_price_time = eth_price_data[1];
            eth_price_url = eth_price_data[2];
            dispatch({
              type: 'NEW_ETH_PRICE',
              eth_price: eth_price,
              eth_price_url: eth_price_url,
              eth_price_time: eth_price_time
            });

          case 11:
          case "end":
            return _context2.stop();
        }
      }
    }, _callee2, this);
  }));
  return _get_eth_price_on_chain.apply(this, arguments);
}

function get_events(_x3, _x4, _x5, _x6, _x7) {
  return _get_events.apply(this, arguments);
}

function _get_events() {
  _get_events = _asyncToGenerator(
  /*#__PURE__*/
  _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee3(Eth_Price_Oracle, event, from, to, dispatch) {
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee3$(_context3) {
      while (1) {
        switch (_context3.prev = _context3.next) {
          case 0:
            try {
              console.log('get_eventsget_eventsget_eventsget_events');
              console.log({
                event: event,
                from: from,
                to: to
              }); // WS_Eth_Price_Oracle.events.NEW_ETH_PRICE({fromBlock: from,
              //   toBlock: to}, (err, data)=>console.log({err, data}))

              /* Get eth_price_from the source!! */
              // retry('Getting Ether price event', 2000, ()=>{
              //   Eth_Price_Oracle.getPastEvents(
              //     event,
              //     {
              //       fromBlock: from,
              //       toBlock: to
              //     },
              //     (err, events) => {
              //       if(events.length){
              //         let {returnValues} = events[0]
              //         let {price, price_timestamp} = returnValues
              //         console.log({price, price_timestamp})
              //         dispatch({
              //           type:'NEW_ETH_PRICE',
              //           eth_price:price/100
              //         })
              //       }else{ throw 'we need this'}
              //     }
              //   );
              // })
            } catch (err) {
              console.log("err".bgRed);
              console.log(err);
            }

          case 1:
          case "end":
            return _context3.stop();
        }
      }
    }, _callee3, this);
  }));
  return _get_events.apply(this, arguments);
}

function NEW_ETH_PRICE_EVENT_INIT(_ref2) {
  var web3_props = _ref2.web3_props,
      dispatch = _ref2.dispatch;
  console.log('SETTING UP ETH PRICE EVENT LISTENER');
  var ws_web3 = web3_props.ws_web3,
      web3 = web3_props.web3,
      events_web3 = web3_props.events_web3;

  var WS_Eth_Price_Oracle = _make_token_contract(events_web3);

  var Eth_Price_Oracle = _make_token_contract(web3);

  WS_Eth_Price_Oracle.events.NEW_ETH_PRICE({
    fromBlock: 'latest'
  }, function (err, data) {
    return console.log({
      err: err,
      data: data
    });
  }).on('data', function (event_data) {
    return function (dispatch) {
      return handle_eth_data({
        event_data: event_data,
        dispatch: dispatch
      });
    };
  }).on('changed', function (event_changed) {
    return console.log({
      event_changed: event_changed
    });
  }).on('error', function (error) {
    return console.log({
      error: error
    });
  }); // setInterval(()=>{

  get_events(Eth_Price_Oracle, "NEW_ETH_PRICE", "latest", "latest", dispatch); // }, 10000)
}

function handle_eth_data(_ref3) {
  var event_data = _ref3.event_data,
      dispatch = _ref3.dispatch;
  console.log('DID THIS REALLY WORK?');
  console.log(event_data);
}

function handle_eth_changed(_ref4) {
  var event_data = _ref4.event_data,
      dispatch = _ref4.dispatch;
  console.log('DID THIS REALLY WORK?');
  console.log(event_data);
}

/***/ })

})
//# sourceMappingURL=account-wallet.js.1079d813e608ed55738c.hot-update.js.map