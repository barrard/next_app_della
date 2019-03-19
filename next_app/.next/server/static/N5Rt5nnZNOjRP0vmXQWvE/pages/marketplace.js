module.exports =
/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = require('../../../ssr-module-cache.js');
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		var threw = true;
/******/ 		try {
/******/ 			modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 			threw = false;
/******/ 		} finally {
/******/ 			if(threw) delete installedModules[moduleId];
/******/ 		}
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = 69);
/******/ })
/************************************************************************/
/******/ ([
/* 0 */
/***/ (function(module, exports) {

module.exports = require("react");

/***/ }),
/* 1 */
/***/ (function(module, exports) {

module.exports = require("@babel/runtime/regenerator");

/***/ }),
/* 2 */
/***/ (function(module, exports) {

module.exports = require("next/link");

/***/ }),
/* 3 */
/***/ (function(module, exports) {

module.exports = require("react-redux-toastr");

/***/ }),
/* 4 */
/***/ (function(module, exports) {

module.exports = require("web3");

/***/ }),
/* 5 */
/***/ (function(module, exports) {

module.exports = require("react-redux");

/***/ }),
/* 6 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";

// EXTERNAL MODULE: external "@babel/runtime/regenerator"
var regenerator_ = __webpack_require__(1);
var regenerator_default = /*#__PURE__*/__webpack_require__.n(regenerator_);

// EXTERNAL MODULE: external "web3"
var external_web3_ = __webpack_require__(4);
var external_web3_default = /*#__PURE__*/__webpack_require__.n(external_web3_);

// EXTERNAL MODULE: ./components/utils/index.js
var utils = __webpack_require__(10);

// EXTERNAL MODULE: ./components/contract_abi.js
var contract_abi = __webpack_require__(9);

// CONCATENATED MODULE: ./components/contracts/Della_Stable_Token_balance.js


function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }


function dst_balance_of(_x, _x2, _x3) {
  return _dst_balance_of.apply(this, arguments);
}

function _dst_balance_of() {
  _dst_balance_of = _asyncToGenerator(
  /*#__PURE__*/
  regenerator_default.a.mark(function _callee(dispatch, web3, address) {
    var token, balance;
    return regenerator_default.a.wrap(function _callee$(_context) {
      while (1) {
        switch (_context.prev = _context.next) {
          case 0:
            // console.log({token_address, address})
            token = _make_token_contract(web3);
            _context.prev = 1;
            console.log("Get DST balance of ".concat(address));
            _context.next = 5;
            return token.methods.balanceOf(address).call();

          case 5:
            balance = _context.sent;
            console.log({
              balance: balance
            });
            dispatch({
              type: "DST_BALANCE",
              address: address,
              balance: balance
            });
            return _context.abrupt("return", balance);

          case 11:
            _context.prev = 11;
            _context.t0 = _context["catch"](1);
            return _context.abrupt("return", _context.t0);

          case 14:
          case "end":
            return _context.stop();
        }
      }
    }, _callee, this, [[1, 11]]);
  }));
  return _dst_balance_of.apply(this, arguments);
}

function _make_token_contract(web3) {
  return new web3.eth.Contract(contract_abi["b" /* Della_Stable_Token_abi */], contract_abi["c" /* Della_Stable_Token_address */]);
}
// CONCATENATED MODULE: ./redux/web3_reducers.js
/* unused harmony export WEB3_CONNECTED */
/* unused harmony export WEB3_DISCONNECTED */
/* unused harmony export USER_BALANCE */
/* unused harmony export USER_ACCOUNT */
/* unused harmony export SET_HAS_WALLET */
/* unused harmony export SET_HAS_BROWSER_WALLET */
/* unused harmony export LOADING */
/* unused harmony export STOP_LOADING */
/* unused harmony export ADD_NEW_ACCOUNT_ADDRESS */
/* unused harmony export SET_ACCOUNTS_DATA */
/* unused harmony export SET_METAMASK_WALLET */
/* unused harmony export SET_SELECTED_ACCOUNT */
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return REMOVE_ADDRESS_FROM_WALLET; });
/* unused harmony export get_all_account_balances */
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "e", function() { return web3_reducers_get_user_balance; });
/* unused harmony export get_eth_balance */
/* unused harmony export get_account */
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "b", function() { return web3_reducers_add_new_account_address; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "m", function() { return web3_reducers_web3Connect; });
/* unused harmony export web3Connected */
/* unused harmony export web3Disconnected */
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "f", function() { return loading; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "k", function() { return stop_loading; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "d", function() { return web3_reducers_get_all_browser_addresses_and_balances; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "i", function() { return web3_reducers_set_metamask_wallet; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "h", function() { return set_has_wallet; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "l", function() { return wallet_created; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "g", function() { return set_has_browser_wallet; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "j", function() { return set_selected_account; });
/* unused harmony export actions */
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "c", function() { return web3_reducer; });


function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _nonIterableSpread(); }

function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance"); }

function _iterableToArray(iter) { if (Symbol.iterator in Object(iter) || Object.prototype.toString.call(iter) === "[object Arguments]") return Array.from(iter); }

function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) { for (var i = 0, arr2 = new Array(arr.length); i < arr.length; i++) { arr2[i] = arr[i]; } return arr2; } }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; var ownKeys = Object.keys(source); if (typeof Object.getOwnPropertySymbols === 'function') { ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function (sym) { return Object.getOwnPropertyDescriptor(source, sym).enumerable; })); } ownKeys.forEach(function (key) { _defineProperty(target, key, source[key]); }); } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function web3_reducers_asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

function web3_reducers_asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { web3_reducers_asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { web3_reducers_asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

// ------------------------------------
// Constants
// ------------------------------------
 // import truffleConfig from '../../truffle.js'


 // ------------------------------------
// Constants
// ------------------------------------

var WEB3_CONNECTED = "WEB3_CONNECTED";
var WEB3_DISCONNECTED = "WEB3_DISCONNECTED";
var USER_BALANCE = "USER_BALANCE";
var USER_ACCOUNT = "USER_ACCOUNT";
var SET_HAS_WALLET = "SET_HAS_WALLET";
var SET_HAS_BROWSER_WALLET = "SET_HAS_BROWSER_WALLET";
var LOADING = "LOADING";
var STOP_LOADING = "STOP_LOADING";
var ADD_NEW_ACCOUNT_ADDRESS = "ADD_NEW_ACCOUNT_ADDRESS";
var SET_ACCOUNTS_DATA = "SET_ACCOUNTS_DATA";
var SET_METAMASK_WALLET = "SET_METAMASK_WALLET";
var SET_SELECTED_ACCOUNT = "SET_SELECTED_ACCOUNT"; // ------------------------------------
// Actions
// ------------------------------------
// export const set_dst_balance = ({address, balance}) => {
//   console.log('SET set_dst_balance')
//   console.log('SET set_dst_balance')
//   console.log('SET set_dst_balance')
//   console.log('SET set_dst_balance')
//     dispatch({ 
//       type: "DST_BALANCE" ,
//       address, balance
//     });
//     // let dst_balance = await dst_balance_of(address)
//     // console.log({dst_balance})
// };

var REMOVE_ADDRESS_FROM_WALLET = function REMOVE_ADDRESS_FROM_WALLET(address) {
  return function (dispatch) {
    dispatch({
      type: "REMOVE_ADDRESS_FROM_WALLET",
      address: address
    });
  };
};
function get_all_account_balances(web3, accounts) {
  accounts.forEach(
  /*#__PURE__*/
  function () {
    var _ref = web3_reducers_asyncToGenerator(
    /*#__PURE__*/
    regenerator_default.a.mark(function _callee(account, index) {
      return regenerator_default.a.wrap(function _callee$(_context) {
        while (1) {
          switch (_context.prev = _context.next) {
            case 0:
              console.log({
                account: account,
                index: index
              });
              _context.next = 3;
              return web3_reducers_get_user_balance(web3, account, index);

            case 3:
            case "end":
              return _context.stop();
          }
        }
      }, _callee, this);
    }));

    return function (_x, _x2) {
      return _ref.apply(this, arguments);
    };
  }());
}
/* Just get the users balance per address */

var web3_reducers_get_user_balance = function get_user_balance(web3, account_address, account_index) {
  return (
    /*#__PURE__*/
    function () {
      var _ref2 = web3_reducers_asyncToGenerator(
      /*#__PURE__*/
      regenerator_default.a.mark(function _callee2(dispatch) {
        var balance;
        return regenerator_default.a.wrap(function _callee2$(_context2) {
          while (1) {
            switch (_context2.prev = _context2.next) {
              case 0:
                _context2.prev = 0;
                console.log("get_user_balance");
                console.log(web3);
                console.log({
                  account_index: account_index
                });
                console.log(account_address);
                _context2.next = 7;
                return get_eth_balance(web3, account_address);

              case 7:
                balance = _context2.sent;
                dispatch({
                  type: USER_BALANCE,
                  balance: balance,
                  account_index: account_index
                });
                _context2.next = 15;
                break;

              case 11:
                _context2.prev = 11;
                _context2.t0 = _context2["catch"](0);
                console.log("err");
                console.log(_context2.t0);

              case 15:
              case "end":
                return _context2.stop();
            }
          }
        }, _callee2, this, [[0, 11]]);
      }));

      return function (_x3) {
        return _ref2.apply(this, arguments);
      };
    }()
  );
};
/* internal function to get balance of address */

var get_eth_balance =
/*#__PURE__*/
function () {
  var _ref3 = web3_reducers_asyncToGenerator(
  /*#__PURE__*/
  regenerator_default.a.mark(function _callee3(web3, account_address) {
    var balance;
    return regenerator_default.a.wrap(function _callee3$(_context3) {
      while (1) {
        switch (_context3.prev = _context3.next) {
          case 0:
            if (account_address) {
              _context3.next = 2;
              break;
            }

            return _context3.abrupt("return", console.log("Need to provide an account address"));

          case 2:
            _context3.prev = 2;
            _context3.next = 5;
            return web3.eth.getBalance(account_address);

          case 5:
            balance = _context3.sent;
            console.log({
              account_address: account_address
            });
            console.log({
              balance: balance
            });
            return _context3.abrupt("return", web3.utils.fromWei(balance, "ether"));

          case 11:
            _context3.prev = 11;
            _context3.t0 = _context3["catch"](2);
            console.log("err"); // console.log(err);

            throw _context3.t0;

          case 15:
          case "end":
            return _context3.stop();
        }
      }
    }, _callee3, this, [[2, 11]]);
  }));

  return function get_eth_balance(_x4, _x5) {
    return _ref3.apply(this, arguments);
  };
}();
var get_account = function get_account(web3) {
  console.log("GET ACCOUNT ACTION");
  console.log("get_account");
  return function (dispatch) {
    dispatch({
      type: USER_ACCOUNT,
      account: web3.eth.accounts[0]
    });
  };
};
var web3_reducers_add_new_account_address = function add_new_account_address(_ref4) {
  var web3 = _ref4.web3,
      address = _ref4.address;
  console.log({
    address: address
  });
  return (
    /*#__PURE__*/
    function () {
      var _ref5 = web3_reducers_asyncToGenerator(
      /*#__PURE__*/
      regenerator_default.a.mark(function _callee4(dispatch) {
        var balance;
        return regenerator_default.a.wrap(function _callee4$(_context4) {
          while (1) {
            switch (_context4.prev = _context4.next) {
              case 0:
                _context4.next = 2;
                return get_eth_balance(web3, address);

              case 2:
                balance = _context4.sent;
                dispatch({
                  type: ADD_NEW_ACCOUNT_ADDRESS,
                  address: address,
                  balance: balance
                });

              case 4:
              case "end":
                return _context4.stop();
            }
          }
        }, _callee4, this);
      }));

      return function (_x6) {
        return _ref5.apply(this, arguments);
      };
    }()
  );
};
var web3_reducers_web3Connect = function web3Connect(_ref6) {
  var PRODUCTION = _ref6.PRODUCTION,
      BLOCKCHAIN_NETWORK = _ref6.BLOCKCHAIN_NETWORK,
      INFURA_KEY = _ref6.INFURA_KEY;
  return function (dispatch) {
    console.log({
      PRODUCTION: PRODUCTION,
      BLOCKCHAIN_NETWORK: BLOCKCHAIN_NETWORK,
      INFURA_KEY: INFURA_KEY
    });
    console.log({
      PRODUCTION: PRODUCTION,
      BLOCKCHAIN_NETWORK: BLOCKCHAIN_NETWORK,
      INFURA_KEY: INFURA_KEY
    });
    console.log({
      PRODUCTION: PRODUCTION,
      BLOCKCHAIN_NETWORK: BLOCKCHAIN_NETWORK,
      INFURA_KEY: INFURA_KEY
    });
    console.log({
      PRODUCTION: PRODUCTION,
      BLOCKCHAIN_NETWORK: BLOCKCHAIN_NETWORK,
      INFURA_KEY: INFURA_KEY
    });
    console.log("COMPONENT WEB# CLIENT DID MOUNT!!");
    var web3Location = PRODUCTION ? // ? `https://${BLOCKCHAIN_NETWORK}.infura.io/v3/9ae38af7e81f42459059c6af302327e8`
    "https://".concat(BLOCKCHAIN_NETWORK, ".infura.io/").concat(INFURA_KEY) : "".concat("http://".concat(location.hostname), ":", "8545");
    console.log("web3connect"); // let web3Location = `http://${truffleConfig.rpc.host}:${truffleConfig.rpc.port}`
    // let web3Location = `${`http://${location.hostname}`}:${"8545"}`;
    // let web3Location = `https://${`rinkeby`}.infura.io/${`TjRTQBJlDPM6sQNN3Yyy`}`;
    // this.state.web3 = new Web3(Web3.givenProvider || "ws://localhost:8545");

    /* Use Metamask */

    if (typeof web3 !== "undefined") {
      console.log("this.state.web3 is enabled");

      var _web = new external_web3_default.a(external_web3_default.a.givenProvider);

      console.log(_web);
      console.log(_web.currentProvider);
      var meta_proxy = Object.assign({}, _web.currentProvider);
      console.log(meta_proxy); // Object.keys(meta_proxy).forEach(key=>console.log(key))
      // console.log( meta_proxy.hasOwnProperty('_metamask') ? 'Metamask':'Other')
      // console.log(web3.currentProvider.metamask)

      var provider = meta_proxy.hasOwnProperty("_metamask") ? "Metamask" : "Other";
      dispatch({
        type: WEB3_CONNECTED,
        payload: {
          web3: _web,
          ws_web3: new external_web3_default.a(new external_web3_default.a.providers.WebsocketProvider("wss://".concat(BLOCKCHAIN_NETWORK, ".infura.io/ws/v3/9ae38af7e81f42459059c6af302327e8"))),
          provider: provider,
          isConnected: true
        }
      });
      /* Use Infura */
    } else {
      console.log("Connect to own web3 provider");
      dispatch({
        type: WEB3_CONNECTED,
        payload: {
          ws_web3: new external_web3_default.a(new external_web3_default.a.providers.WebsocketProvider("ws://".concat("".concat(location.hostname, ":8545")))),
          web3: new external_web3_default.a(new external_web3_default.a.providers.HttpProvider(web3Location)),
          provider: "HTTP/Infura",
          isConnected: true
        }
      });
    }
  };
}; // export function set_accounts_data(accounts_data, web3) {
//   console.log('set_accounts_data')
//   return {
//     type: SET_ACCOUNTS_DATA,
//     accounts_data, web3
//   };
// }

function web3Connected(_ref7) {
  var web3 = _ref7.web3,
      isConnected = _ref7.isConnected,
      ws_web3 = _ref7.ws_web3;
  return {
    type: WEB3_CONNECTED,
    payload: {
      web3: web3,
      isConnected: isConnected,
      ws_web3: ws_web3
    }
  };
}
function web3Disconnected() {
  return {
    type: WEB3_DISCONNECTED,
    payload: {
      web3: null,
      isConnected: false
    }
  };
}
function loading(_ref8) {
  var flag = _ref8.flag,
      message = _ref8.message;
  console.log(new Date().getTime());
  return {
    type: LOADING,
    flag: flag,
    message: message
  };
}
function stop_loading() {
  console.log(new Date().getTime());
  return {
    type: STOP_LOADING
  };
}
var web3_reducers_get_all_browser_addresses_and_balances = function get_all_browser_addresses_and_balances(_ref9) {
  var web3 = _ref9.web3;
  return (
    /*#__PURE__*/
    function () {
      var _ref10 = web3_reducers_asyncToGenerator(
      /*#__PURE__*/
      regenerator_default.a.mark(function _callee7(dispatch) {
        return regenerator_default.a.wrap(function _callee7$(_context7) {
          while (1) {
            switch (_context7.prev = _context7.next) {
              case 0:
                Object(utils["b" /* retry */])("get_all_browser_addresses_and_balances waiting for web3", 1000,
                /*#__PURE__*/
                web3_reducers_asyncToGenerator(
                /*#__PURE__*/
                regenerator_default.a.mark(function _callee6() {
                  var accounts_data, web3js_wallet;
                  return regenerator_default.a.wrap(function _callee6$(_context6) {
                    while (1) {
                      switch (_context6.prev = _context6.next) {
                        case 0:
                          // const { web3 } = this.props.web3;
                          console.log(web3);

                          if (web3) {
                            _context6.next = 3;
                            break;
                          }

                          return _context6.abrupt("return", false);

                        case 3:
                          accounts_data = [];
                          web3js_wallet = JSON.parse(localStorage.getItem("web3js_wallet"));
                          _context6.next = 7;
                          return Promise.all(web3js_wallet.map(
                          /*#__PURE__*/
                          function () {
                            var _ref12 = web3_reducers_asyncToGenerator(
                            /*#__PURE__*/
                            regenerator_default.a.mark(function _callee5(account, index) {
                              var address, balance, type, wallet_index, account_data;
                              return regenerator_default.a.wrap(function _callee5$(_context5) {
                                while (1) {
                                  switch (_context5.prev = _context5.next) {
                                    case 0:
                                      address = "0x".concat(account.address);
                                      _context5.next = 3;
                                      return get_eth_balance(web3, address);

                                    case 3:
                                      balance = _context5.sent;
                                      dst_balance_of(dispatch, web3, address);
                                      type = "BROWSER";
                                      wallet_index = index;
                                      account_data = {
                                        address: address,
                                        balance: balance,
                                        type: type,
                                        wallet_index: wallet_index
                                      };
                                      accounts_data[index] = account_data;
                                      console.log({
                                        accounts_data: accounts_data
                                      });

                                    case 10:
                                    case "end":
                                      return _context5.stop();
                                  }
                                }
                              }, _callee5, this);
                            }));

                            return function (_x8, _x9) {
                              return _ref12.apply(this, arguments);
                            };
                          }()));

                        case 7:
                          /* Add the addresses  */
                          dispatch({
                            type: "SET_ACCOUNTS_DATA",
                            accounts_data: accounts_data,
                            web3: web3
                          });
                          return _context6.abrupt("return", true);

                        case 9:
                        case "end":
                          return _context6.stop();
                      }
                    }
                  }, _callee6, this);
                })));

              case 1:
              case "end":
                return _context7.stop();
            }
          }
        }, _callee7, this);
      }));

      return function (_x7) {
        return _ref10.apply(this, arguments);
      };
    }()
  );
};
var web3_reducers_set_metamask_wallet = function set_metamask_wallet(web3, address) {
  return (
    /*#__PURE__*/
    function () {
      var _ref13 = web3_reducers_asyncToGenerator(
      /*#__PURE__*/
      regenerator_default.a.mark(function _callee8(dispatch) {
        var balance, metamask_account_data;
        return regenerator_default.a.wrap(function _callee8$(_context8) {
          while (1) {
            switch (_context8.prev = _context8.next) {
              case 0:
                _context8.next = 2;
                return get_eth_balance(web3, address);

              case 2:
                balance = _context8.sent;
                console.log({
                  balance: balance
                });
                metamask_account_data = {
                  address: address,
                  balance: balance,
                  type: "METAMASK"
                };
                dispatch({
                  type: SET_METAMASK_WALLET,
                  metamask_account_data: metamask_account_data
                });

              case 6:
              case "end":
                return _context8.stop();
            }
          }
        }, _callee8, this);
      }));

      return function (_x10) {
        return _ref13.apply(this, arguments);
      };
    }()
  );
};
function set_has_wallet(_ref14) {
  var wallet = _ref14.wallet,
      has_wallet = _ref14.has_wallet,
      browser_wallet_unlocked = _ref14.browser_wallet_unlocked,
      has_browser_wallet = _ref14.has_browser_wallet;
  console.log({
    wallet: wallet
  }); // const account_address = [wallet[0].address];

  return {
    type: SET_HAS_WALLET,
    wallet: wallet,
    has_wallet: has_wallet,
    browser_wallet_unlocked: browser_wallet_unlocked,
    has_browser_wallet: has_browser_wallet // account_address

  };
}
function wallet_created(_ref15) {
  var wallet = _ref15.wallet,
      has_wallet = _ref15.has_wallet,
      browser_wallet_unlocked = _ref15.browser_wallet_unlocked,
      has_browser_wallet = _ref15.has_browser_wallet,
      wallet_password = _ref15.wallet_password;
  console.log({
    wallet: wallet
  });
  return {
    type: "WALLET_CREATED",
    wallet: wallet,
    has_wallet: has_wallet,
    browser_wallet_unlocked: browser_wallet_unlocked,
    has_browser_wallet: has_browser_wallet,
    wallet_password: wallet_password
  };
}
function set_has_browser_wallet(has_browser_wallet) {
  console.log({
    has_browser_wallet: has_browser_wallet
  });
  return {
    type: SET_HAS_BROWSER_WALLET,
    has_browser_wallet: has_browser_wallet
  };
}
function set_selected_account(selected_account, web3) {
  console.log("set defailt account to ".concat(selected_account.address));
  web3.eth.defaultAccount = selected_account.address.toLowerCase();
  ;
  return {
    type: SET_SELECTED_ACCOUNT,
    selected_account: selected_account
  };
}
var actions = {
  web3Connect: web3_reducers_web3Connect,
  web3Connected: web3Connected,
  web3Disconnected: web3Disconnected
}; // ------------------------------------
// Action Handlers
// ------------------------------------
// const ACTION_HANDLERS = {
//   [WEB3_CONNECTED]: (state, action) => {
//     console.log('ACTION HANDLER!!')
//     console.log(state)
//     return action.payload
//   },
//   [WEB3_DISCONNECTED]: (state, action) => {
//     return action.payload
//   }
// }
// ------------------------------------
// Reducer
// ------------------------------------

var initialState = {
  transaction_in_progress: false,
  isConnected: false,
  has_wallet: false,
  selected_account: false,
  // balances: [0],
  accounts_set: false,
  //flag to run only once sett accounts
  accounts_data: [],
  transactions: [],
  // events: {},
  has_metamask_wallet: false,
  browser_wallet_unlocked: false,
  wallet_password: "",
  has_browser_wallet: false,
  wallet: null,
  loading: false,
  loading_message: "loading...",
  eth_price_data: {
    eth_price: 'Loading...',
    eth_price_url: '',
    eth_price_time: ''
  }
};
function web3_reducer() {
  var state = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : initialState;
  var action = arguments.length > 1 ? arguments[1] : undefined;

  switch (action.type) {
    case 'NEW_ETH_PRICE':
      {
        var eth_price = action.eth_price,
            eth_price_time = action.eth_price_time,
            eth_price_url = action.eth_price_url;
        return _objectSpread({}, state, {
          eth_price_data: {
            eth_price: eth_price,
            eth_price_time: eth_price_time,
            eth_price_url: eth_price_url
          }
        });
      }

    case "DST_BALANCE":
      {
        console.log('DST_BALANCE');
        var _address = action.address,
            _balance = action.balance; // console.log({address, balance})

        var _accounts_data = _toConsumableArray(state.accounts_data);

        var account_index = _accounts_data.findIndex(function (data) {
          return data.address == _address.toLowerCase();
        });

        console.log(_accounts_data);
        console.log(_address);
        if (account_index < 0) return console.error("account_index is ".concat(account_index, " not good"));
        _accounts_data[account_index].dst_balance = _balance; // console.log(accounts_data)

        return _objectSpread({}, state, {
          accounts_data: _accounts_data
        });
      }

    case "UPDATE_WALLET_PASSWORD":
      {
        console.log("UPDATE_WALLET_WASSPORD?");
        console.log({
          action: action
        });
        var wallet_password = action.wallet_password;
        return _objectSpread({}, state, {
          wallet_password: wallet_password
        });
      }

    case "REMOVE_ADDRESS_FROM_WALLET":
      {
        var _address2 = action.address;

        var _accounts_data2 = state.accounts_data.filter(function (data) {
          return data.address != _address2;
        });

        return _objectSpread({}, state, {
          accounts_data: _accounts_data2
        });
      }

    case "WEB3_TRANSACTION_IN_PROGRESS":
      return _objectSpread({}, state, {
        transaction_in_progress: action.flag
      });

    case ADD_NEW_ACCOUNT_ADDRESS:
      console.log(action);
      var address = action.address,
          balance = action.balance;

      var accounts_data = _toConsumableArray(state.accounts_data);

      var type = "BROWSER";
      var new_account_obj = {
        balance: balance,
        address: address,
        type: type
      };
      accounts_data.push(new_account_obj);
      return _objectSpread({}, state, {
        accounts_data: accounts_data,
        browser_wallet_unlocked: true //flag to only load the browser wallet once

      });

    case SET_SELECTED_ACCOUNT:
      console.log(action);
      return _objectSpread({}, state, {
        selected_account: action.selected_account
      });

    case SET_ACCOUNTS_DATA:
      {
        console.log("SET ACCOUNT DATA??"); // if (state.accounts_set) return;

        var _accounts_data3 = action.accounts_data,
            _web2 = action.web3;
        var accounts_set = state.accounts_set;
        /* This keeps prior selected account if there is. */

        var selected_account_index = state.selected_account ? state.selected_account.wallet_index : 0;
        console.log({
          selected_account_index: selected_account_index
        });
        console.log(_accounts_data3[selected_account_index]);
        console.log("set defailt account to ".concat(_accounts_data3[selected_account_index].address));
        _web2.eth.defaultAccount = _accounts_data3[selected_account_index].address;

        if (accounts_set) {
          var combine_accounts_data = state.accounts_data.map(function (act_data, index) {
            return _objectSpread({}, act_data, _accounts_data3[index]);
          });
          return _objectSpread({}, state, {
            selected_account: _accounts_data3[selected_account_index],
            accounts_data: combine_accounts_data
          });
        } else {
          return _objectSpread({}, state, {
            accounts_set: true,
            //flag to prevent re-running
            accounts_data: _accounts_data3,
            selected_account: _accounts_data3[selected_account_index]
          });
        }
      }

    case SET_METAMASK_WALLET:
      {
        var metamask_account_data = action.metamask_account_data;

        var new_accounts_data = _toConsumableArray(state.accounts_data);

        metamask_account_data.wallet_index = new_accounts_data.length;
        new_accounts_data.push(metamask_account_data);
        return _objectSpread({}, state, {
          has_metamask_wallet: true,
          has_wallet: true,
          accounts_data: new_accounts_data
        });
      }

    case "USER_BALANCE":
      {
        console.log("USER_BALANCE");
        console.log({
          action: action
        });
        console.log('wtf');
        console.log(state.accounts_data);
        var _account_index = action.account_index,
            _balance2 = action.balance;

        var _accounts_data4 = _toConsumableArray(state.accounts_data);

        _accounts_data4[_account_index].balance = _balance2;
        return _objectSpread({}, state, {
          accounts_data: _accounts_data4
        });
      }

    case LOADING:
      console.log("LOADING");
      console.log("LOADING");
      var flag = action.flag,
          message = action.message;
      console.log({
        flag: flag,
        message: message
      });
      return _objectSpread({}, state, {
        loading: flag,
        loading_message: message
      });

    case STOP_LOADING:
      console.log("STOP LOADING");
      return _objectSpread({}, state, {
        loading: false,
        loading_message: "Loading..."
      });

    case "WEB3_CONNECTED":
      var _action$payload = action.payload,
          web3 = _action$payload.web3,
          provider = _action$payload.provider,
          ws_web3 = _action$payload.ws_web3;
      console.log("WEB3_CONNECTED");
      return _objectSpread({}, state, {
        isConnected: true,
        web3: web3,
        provider: provider,
        ws_web3: ws_web3
      });

    case SET_HAS_WALLET:
      var has_wallet = action.has_wallet,
          wallet = action.wallet,
          browser_wallet_unlocked = action.browser_wallet_unlocked,
          _has_browser_wallet = action.has_browser_wallet;
      console.log(action);
      return _objectSpread({}, state, {
        has_wallet: has_wallet,
        wallet: wallet,
        browser_wallet_unlocked: browser_wallet_unlocked,
        has_browser_wallet: _has_browser_wallet
      });

    case "WALLET_CREATED":
      {
        var _wallet_password = action.wallet_password,
            _has_wallet = action.has_wallet,
            _wallet = action.wallet,
            _browser_wallet_unlocked = action.browser_wallet_unlocked,
            _has_browser_wallet2 = action.has_browser_wallet;
        console.log(action);
        return _objectSpread({}, state, {
          has_wallet: _has_wallet,
          wallet: _wallet,
          browser_wallet_unlocked: _browser_wallet_unlocked,
          has_browser_wallet: _has_browser_wallet2,
          wallet_password: _wallet_password
        });
      }

    case SET_HAS_BROWSER_WALLET:
      {
        var _has_browser_wallet = action.has_browser_wallet;
        return _objectSpread({}, state, {
          has_browser_wallet: _has_browser_wallet,
          browser_wallet_unlocked: false,
          has_wallet: true
        });
      }
    // case "SET_USER_CROWDSALE":
    //   console.log("SET_USER_CROWDSALE");
    //   console.log(action);
    //   console.log(state);
    //   return { ...state, user_crowdsale: action.user_crowdsale };

    default:
      return state;
  }
}

/***/ }),
/* 7 */
/***/ (function(module, exports) {

module.exports = require("next/router");

/***/ }),
/* 8 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "k", function() { return To_Eth; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "l", function() { return To_Number; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "d", function() { return Hover_To_Copy; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "b", function() { return Click_To_Copy; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "i", function() { return Short_Address; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "g", function() { return My_Story_Preview; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return Campaign_Builder_Breadcrumbs; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "c", function() { return Formatted_Date_Time; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "f", function() { return Marketplace_Explore_Nav_Buttons; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "e", function() { return Learn_More_Nav_Dropdown; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "j", function() { return Start_Campaign_Nav_Button; });
/* unused harmony export Logout_btn */
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "h", function() { return Profile_Nav_Dropdown; });
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(12);
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(styled_jsx_style__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(0);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(2);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react_moment__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(19);
/* harmony import */ var react_moment__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_moment__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var react_redux_toastr__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(3);
/* harmony import */ var react_redux_toastr__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_redux_toastr__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var web3__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(4);
/* harmony import */ var web3__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(web3__WEBPACK_IMPORTED_MODULE_5__);


function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }






var To_Eth = function To_Eth(_ref) {
  var wei = _ref.wei;
  if (!wei) return "N/A";

  try {
    console.log(wei);
    console.log(parseInt(wei));
    console.log(parseFloat(wei));
    console.log(wei.toString());
    var val = web3__WEBPACK_IMPORTED_MODULE_5___default.a.utils.toBN(wei.toString());
    return parseFloat(web3__WEBPACK_IMPORTED_MODULE_5___default.a.utils.fromWei(val.toString(), "ether")).toLocaleString();
  } catch (err) {
    return "Err";
  } // return 10;

};
var To_Number = function To_Number(_ref2) {
  var num = _ref2.num;
  return num ? num.toLocaleString('en-US') : 'N/A';
};
var Hover_To_Copy = function Hover_To_Copy(_ref3) {
  var el_id = _ref3.el_id,
      value = _ref3.value;
  var el = document.querySelector("#".concat(el_id));

  function copy(el_id) {
    console.log(el_id);
    var range = document.createRange();
    range.selectNodeContents(el);
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);

    try {
      // Now that we've selected the anchor text, execute the copy command
      var successful = document.execCommand("copy"); // var msg = successful ? "successful" : "unsuccessful";

      react_redux_toastr__WEBPACK_IMPORTED_MODULE_4__["toastr"].info("Address is saved in clipboard");
      window.getSelection().removeAllRanges();
      el.classList.add("highlight"); // return null, msg;
    } catch (err) {
      window.getSelection().removeAllRanges();
      coppied = false;
      react_redux_toastr__WEBPACK_IMPORTED_MODULE_4__["toastr"].error("Oops, unable to copy");
      return "err";
    } // Remove the selections - NOTE: Should use
    // removeRange(range) when it is supported

  }

  return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1__["Fragment"], null, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", {
    onMouseEnter: function onMouseEnter() {
      return copy(el_id);
    },
    id: "".concat(el_id),
    onMouseLeave: function onMouseLeave() {
      return el.classList.remove("highlight");
    },
    className: "jsx-1933552379"
  }, value), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(styled_jsx_style__WEBPACK_IMPORTED_MODULE_0___default.a, {
    styleId: "1933552379",
    css: ["@-webkit-keyframes highlightBg-jsx-1933552379{0%{background:#fff;}25%{background:#96ef4f;}50%{background:#8df23c;}50%{background:#81f226;}to{background:#fff;}}", "@keyframes highlightBg-jsx-1933552379{0%{background:#fff;}25%{background:#96ef4f;}50%{background:#8df23c;}50%{background:#81f226;}to{background:#fff;}}", ".highlight.jsx-1933552379{-webkit-animation:highlightBg 1s linear;-o-animation:highlightBg 1s linear;-webkit-animation:highlightBg-jsx-1933552379 0.3s linear;animation:highlightBg-jsx-1933552379 0.3s linear;-webkit-animation-iteration-count:1;-o-animation-iteration-count:1;-webkit-animation-iteration-count:1;animation-iteration-count:1;}"]
  }));
};
var Click_To_Copy = function Click_To_Copy(_ref4) {
  var el_id = _ref4.el_id;

  function copy(el_id) {
    console.log(el_id);
    var el = document.querySelector("#".concat(el_id));
    var range = document.createRange();
    range.selectNodeContents(el);
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);

    try {
      // Now that we've selected the anchor text, execute the copy command
      var successful = document.execCommand("copy");
      var msg = successful ? "successful" : "unsuccessful";
      react_redux_toastr__WEBPACK_IMPORTED_MODULE_4__["toastr"].info("Address is saved in clipboard");
      return null, msg;
    } catch (err) {
      react_redux_toastr__WEBPACK_IMPORTED_MODULE_4__["toastr"].error("Oops, unable to copy");
      return "err";
    } // Remove the selections - NOTE: Should use
    // removeRange(range) when it is supported


    window.getSelection().removeAllRanges();
  }

  return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("button", {
    onClick: function onClick() {
      return copy("".concat(el_id));
    },
    className: "btn btn-sm"
  }, "COPY");
};
var Short_Address = function Short_Address(_ref5) {
  var address = _ref5.address;
  if (!address) return "Not Available";
  var start = address.slice(0, 6);
  var end = address.slice(-6);
  return "".concat(start, "...").concat(end);
};
var My_Story_Preview = function My_Story_Preview(_ref6) {
  var _React$createElement;

  var crowdsale = _ref6.crowdsale,
      parsed_youtube_link = _ref6.parsed_youtube_link;
  var crowdsale_youtube_link = crowdsale.crowdsale_youtube_link,
      written_story = crowdsale.written_story,
      risk_factors = crowdsale.risk_factors;
  console.log({
    parsed_youtube_link: parsed_youtube_link
  });
  return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
    className: "card"
  }, !parsed_youtube_link && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1___default.a.Fragment, null, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("img", {
    src: "/static/img/youtube_pic.png",
    className: "img-fluid hidden-xs-down"
  }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("img", {
    src: "/static/img/youtube_pic.png",
    className: "img-fluid hidden-sm-up"
  })), parsed_youtube_link && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1___default.a.Fragment, null, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("iframe", {
    className: "img-fluid hidden-xs-down",
    src: parsed_youtube_link,
    frameBorder: "0",
    allow: "autoplay; encrypted-media",
    allowFullScreen: true
  }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("iframe", {
    className: "img-fluid hidden-sm-up",
    src: parsed_youtube_link,
    frameBorder: "0",
    allow: "autoplay; encrypted-media",
    allowFullScreen: true
  })), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", (_React$createElement = {
    className: "card-block"
  }, _defineProperty(_React$createElement, "className", "pb-1"), _defineProperty(_React$createElement, "style", {
    position: "relative"
  }), _React$createElement), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", {
    className: "desc keep-whitespace"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("strong", null, "Story: "), written_story), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", {
    className: "desc keep-whitespace"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("strong", null, "Risk Factors: "), risk_factors)));
};
var Campaign_Builder_Breadcrumbs = function Campaign_Builder_Breadcrumbs(_ref7) {
  var pathname = _ref7.pathname;
  return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("ul", {
    id: "edit_breadcrumb",
    className: "breadcrumb"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", null, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/pre_qualify",
    as: "/pre-qualify"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "".concat(pathname == "/pre_qualify" ? " active " : "")
  }, "Pre-Qualify"))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", null, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/campaign_property",
    as: "/campaign-property"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "".concat(pathname == "/campaign_property" ? " active " : "")
  }, "Property"))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", null, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/campaign_story",
    as: "/campaign-story"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "".concat(pathname == "/campaign_story" ? " active " : "")
  }, "Story"))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", null, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/campaign_contract",
    as: "/campaign-contract"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "".concat(pathname == "/campaign_contract" ? " active " : "")
  }, "Contract"))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
    className: "active"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/campaign_finish",
    as: "/campaign-finish"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "".concat(pathname == "/campaign_finish" ? " active " : "")
  }, "Finish"))));
};
var Formatted_Date_Time = function Formatted_Date_Time(props) {
  var date = props.date || new Date().getTime();
  return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react_moment__WEBPACK_IMPORTED_MODULE_3___default.a, {
    format: "MM/DD/YY hh:mm:ss a",
    date: date
  });
};
var Marketplace_Explore_Nav_Buttons = function Marketplace_Explore_Nav_Buttons(props) {
  return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("ul", {
    className: "navbar-nav mr-auto"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
    className: props.pathname == "/explore" ? "active " : " " + " nav-item "
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/explore"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "nav-link"
  }, "Explore"))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
    className: props.pathname == "/marketplace" ? "active " : " " + " nav-item"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/marketplace"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "nav-link"
  }, "Marketplace"))));
};
var Learn_More_Nav_Dropdown = function Learn_More_Nav_Dropdown(props) {
  var _React$createElement2;

  return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1___default.a.Fragment, null, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("ul", {
    className: "navbar-nav"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
    className: "nav-item dropdown pr-5"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", (_React$createElement2 = {
    href: "#",
    className: "nav-link dropdown-toggle",
    "data-toggle": "dropdown"
  }, _defineProperty(_React$createElement2, "href", "#"), _defineProperty(_React$createElement2, "role", "button"), _defineProperty(_React$createElement2, "aria-haspopup", "true"), _defineProperty(_React$createElement2, "aria-expanded", "false"), _React$createElement2), "Lean More"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
    className: "dropdown-menu",
    id: "learn_more_nav_dropdown"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/how_it_works",
    as: "/how-it-works"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "".concat(props.pathname == "/how_it_works" ? "active " : " ", "\" nav-link dropdown-item\"")
  }, "How It Works")), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/about"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "".concat(props.pathname == "/about" ? "active " : " ", "\" nav-link dropdown-item\"")
  }, "About us")), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/faqs"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "".concat(props.pathname == "/faqs" ? "active " : " ", "\" nav-link dropdown-item\"")
  }, "FAQs"))))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("ul", {
    className: "navbar-nav"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
    className: "nav-item"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/login"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "nav-link" // data-toggle="modal"
    // data-target=".login-modal-lg"

  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("i", {
    className: "fa fa-sign-in",
    "aria-hidden": "true"
  }), " Login"))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
    className: "nav-item"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/signup"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "nav-link" // data-toggle="modal"
    // data-target=".signup-modal-lg"

  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("i", {
    className: "fa fa-wpforms",
    "aria-hidden": "true"
  }), " Sign up")))));
};
var Start_Campaign_Nav_Button = function Start_Campaign_Nav_Button(props) {
  return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("ul", {
    className: "navbar-nav"
  }, props.user && !props.user.crowdsale_init && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
    className: props.pathname == "/start" ? " active " : "" + " nav-item"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/start"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "nav-link",
    href: "/start"
  }, "Start a campaign"))), props.user && props.user.crowdsale_init && !props.user.crowdsale_deployed && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
    className: "\n      ".concat(props.pathname == "/campaign_property" ? " active " : " ", " nav-item")
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/campaign_property",
    as: "campaign-property"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "nav-link"
  }, "Edit Property"))), props.user && props.user.crowdsale_deployed && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
    className: "".concat(props.pathname == "/edit-manage" ? " active " : " ", " nav-item")
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/campaign_manage",
    as: "campaign-manage"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "nav-link"
  }, "Manage Campaign"))));
};
var Logout_btn = function Logout_btn(props) {
  return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
    className: "nav-item"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/logout"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "nav-link" // data-toggle="modal"
    // data-target=".login-modal-lg"

  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("i", {
    className: "fa fa-sign-out",
    "aria-hidden": "true"
  }), " LOGOUT")));
};
var Profile_Nav_Dropdown = function Profile_Nav_Dropdown(props) {
  var _React$createElement3;

  return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("ul", {
    className: "navbar-nav"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
    className: "nav-item dropdown pr-5"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", (_React$createElement3 = {
    href: "#",
    className: "avatar nav-link dropdown-toggle",
    "data-toggle": "dropdown"
  }, _defineProperty(_React$createElement3, "href", "#"), _defineProperty(_React$createElement3, "role", "button"), _defineProperty(_React$createElement3, "aria-haspopup", "true"), _defineProperty(_React$createElement3, "aria-expanded", "false"), _React$createElement3), props.user.main_profile_img && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("img", {
    src: "/static/user_profile_imgs/".concat(props.user.main_profile_img),
    width: "45",
    className: "img-fluid rounded-circle"
  }), !props.user.main_profile_img && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("img", {
    src: "/static/img/profile-placeholder.jpg",
    width: "45",
    className: "img-fluid rounded"
  })), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
    className: "dropdown-menu",
    id: "user_profile_nav_dropdown"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "nav-link dropdown-item",
    href: "/account-profile"
  }, props.user.firstname, " ", props.user.lastname), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "nav-link dropdown-item",
    href: "/logout"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("i", {
    className: "fa fa-sign-out",
    "aria-hidden": "true"
  }), " Logout"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/account-balances"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "nav-link dropdown-item"
  }, "Token Balance")), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/account-wallet"
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "nav-link dropdown-item"
  }, "Wallet")))));
};

/***/ }),
/* 9 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* unused harmony export Address_abi */
/* unused harmony export Arrays_abi */
/* unused harmony export CD_Della_Token_iface_abi */
/* unused harmony export CS_Della_Stable_Token_abi */
/* unused harmony export CS_ERC777Token_abi */
/* unused harmony export Campaign_Crowdsale_abi */
/* unused harmony export Campaign_Deployer_abi */
/* unused harmony export Campaign_Deployer_address */
/* unused harmony export Campaign_Deployer_interface_abi */
/* unused harmony export CappedCrowdsale_abi */
/* unused harmony export CapperRole_abi */
/* unused harmony export ConditionalEscrow_abi */
/* unused harmony export Crowdsale_abi */
/* unused harmony export Data_Storage_abi */
/* unused harmony export Data_Storage_address */
/* unused harmony export Data_Storage_Contract_abi */
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "d", function() { return Della_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "e", function() { return Della_address; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return Della_Security_Token_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "b", function() { return Della_Stable_Token_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "c", function() { return Della_Stable_Token_address; });
/* unused harmony export Della_campaign_abi */
/* unused harmony export Della_stable_token_iface_for_campaign_refund_abi */
/* unused harmony export ERC1400_abi */
/* unused harmony export ERC1644Controllable_abi */
/* unused harmony export ERC165_abi */
/* unused harmony export ERC165MappingImplementation_abi */
/* unused harmony export ERC777ReferenceToken_abi */
/* unused harmony export ERC777Token_iface_abi */
/* unused harmony export ERC777TokensRecipient_proto_abi */
/* unused harmony export ERC777TokensSender_proto_abi */
/* unused harmony export ERC820Client_abi */
/* unused harmony export ERC820ImplementerInterface_abi */
/* unused harmony export ERC820Registry_abi */
/* unused harmony export ERC820Registry_address */
/* unused harmony export ERC820Registry_iface_abi */
/* unused harmony export Escrow_abi */
/* unused harmony export Eth_Price_Oracle_iface_abi */
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "f", function() { return Eth_price_Oracle_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "g", function() { return Eth_price_Oracle_address; });
/* unused harmony export ExampleClient_abi */
/* unused harmony export ExampleImplementer_abi */
/* unused harmony export ExampleTokensRecipient_abi */
/* unused harmony export FinalizableCrowdsale_abi */
/* unused harmony export Homer_abi */
/* unused harmony export IndividuallyCappedCrowdsale_abi */
/* unused harmony export KindMath_abi */
/* unused harmony export LegacyCBNoReturn_abi */
/* unused harmony export LegacyCBReturnFalse_abi */
/* unused harmony export LegacyCBReturnTrue_abi */
/* unused harmony export LegacyNoCB_abi */
/* unused harmony export Lisa_abi */
/* unused harmony export Math_abi */
/* unused harmony export Migrations_abi */
/* unused harmony export Migrations_address */
/* unused harmony export MinterRole_abi */
/* unused harmony export Ownable_abi */
/* unused harmony export PauserRole_abi */
/* unused harmony export ReentrancyGuard_abi */
/* unused harmony export RefundEscrow_abi */
/* unused harmony export RefundableCrowdsale_abi */
/* unused harmony export Roles_abi */
/* unused harmony export SafeMath_abi */
/* unused harmony export Secondary_abi */
/* unused harmony export SignerRole_abi */
/* unused harmony export Simpson_abi */
/* unused harmony export TimedCrowdsale_abi */
/* unused harmony export Token_Creator_abi */
/* unused harmony export Token_Creator_address */
/* unused harmony export Token_creator_iface_abi */
/* unused harmony export WhitelistAdminRole_abi */
/* unused harmony export WhitelistedRole_abi */
/* unused harmony export _Della_abi */
/* unused harmony export campaign_crowdsale_della_security_token_proto_abi */
/* unused harmony export della1400_token_iface_abi */
var Address_abi = [];
var Arrays_abi = [];
var CD_Della_Token_iface_abi = [{
  "constant": false,
  "inputs": [{
    "name": "_tokenHolder",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }, {
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "issue",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "newOwner",
    "type": "address"
  }],
  "name": "transferOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_tokenHolder",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }, {
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "mint",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}];
var CS_Della_Stable_Token_abi = [{
  "constant": false,
  "inputs": [{
    "name": "buyer",
    "type": "address"
  }],
  "name": "exchange_eth_for",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }, {
    "name": "",
    "type": "uint256"
  }],
  "payable": true,
  "stateMutability": "payable",
  "type": "function"
}];
var CS_ERC777Token_abi = [{
  "constant": false,
  "inputs": [{
    "name": "to",
    "type": "address"
  }, {
    "name": "amount",
    "type": "uint256"
  }, {
    "name": "userData",
    "type": "bytes"
  }],
  "name": "send",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_tokenHolder",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }, {
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "mint",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "campaign_address",
    "type": "address"
  }],
  "name": "set_campaign_address",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "owner",
    "type": "address"
  }],
  "name": "balanceOf",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}];
var Campaign_Crowdsale_abi = [{
  "constant": false,
  "inputs": [],
  "name": "end_campaign",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "hasClosed",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "goal",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "TOKEN_RATE",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "isOpen",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "closingTime",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "finalize",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "wallet",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "stable_tokens_raised",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "_Della_Stable_Token_Address",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "escrow_address",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "renounceOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "_della_stable_token_address",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "goalReached",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "owner",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "isOwner",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "TOTAL_RATE",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "finalized",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "openingTime",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "beneficiary",
    "type": "address"
  }],
  "name": "claimRefund",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "TOKEN_FEE",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "time_limit",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "newOwner",
    "type": "address"
  }],
  "name": "transferOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "token",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "inputs": [{
    "name": "token_rate",
    "type": "uint256"
  }, {
    "name": "token_fee",
    "type": "uint256"
  }, {
    "name": "goal",
    "type": "uint256"
  }, {
    "name": "wallet",
    "type": "address"
  }, {
    "name": "security_token_address",
    "type": "address"
  }, {
    "name": "time_limit",
    "type": "uint256"
  }, {
    "name": "campaign_deployer",
    "type": "address"
  }, {
    "name": "Della_Stable_Token_Address",
    "type": "address"
  }, {
    "name": "ERC820Registry_Address",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor"
}, {
  "payable": true,
  "stateMutability": "payable",
  "type": "fallback"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": false,
    "name": "token_address",
    "type": "address"
  }, {
    "indexed": false,
    "name": "from",
    "type": "address"
  }, {
    "indexed": true,
    "name": "_amount",
    "type": "uint256"
  }, {
    "indexed": true,
    "name": "campaign_token_amount",
    "type": "uint256"
  }, {
    "indexed": true,
    "name": "refund",
    "type": "uint256"
  }],
  "name": "Tokens_received_For_Tokens",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": false,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "from",
    "type": "address"
  }, {
    "indexed": true,
    "name": "to",
    "type": "address"
  }, {
    "indexed": true,
    "name": "amount",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "userData",
    "type": "bytes"
  }, {
    "indexed": false,
    "name": "operatorData",
    "type": "bytes"
  }],
  "name": "Send_It",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": false,
    "name": "msg_sender",
    "type": "address"
  }, {
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "from",
    "type": "address"
  }, {
    "indexed": false,
    "name": "to",
    "type": "address"
  }, {
    "indexed": true,
    "name": "amount",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "userData",
    "type": "bytes"
  }, {
    "indexed": false,
    "name": "operatorData",
    "type": "bytes"
  }],
  "name": "Tokens_Received",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "_goal",
    "type": "uint256"
  }, {
    "indexed": true,
    "name": "_stable_tokens_raised",
    "type": "uint256"
  }, {
    "indexed": true,
    "name": "_diff",
    "type": "uint256"
  }],
  "name": "Not_yet",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [],
  "name": "CrowdsaleFinalized",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": false,
    "name": "msg_sender",
    "type": "address"
  }, {
    "indexed": false,
    "name": "time",
    "type": "uint256"
  }],
  "name": "Forced_Campaign_Closed",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "previousOwner",
    "type": "address"
  }, {
    "indexed": true,
    "name": "newOwner",
    "type": "address"
  }],
  "name": "OwnershipTransferred",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "purchaser",
    "type": "address"
  }, {
    "indexed": true,
    "name": "beneficiary",
    "type": "address"
  }, {
    "indexed": false,
    "name": "value",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "amount",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "refund_amount",
    "type": "uint256"
  }],
  "name": "TokensPurchased",
  "type": "event"
}, {
  "constant": false,
  "inputs": [{
    "name": "_operator",
    "type": "address"
  }, {
    "name": "_from",
    "type": "address"
  }, {
    "name": "_to",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }, {
    "name": "_userData",
    "type": "bytes"
  }, {
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "tokensToSend",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_operator",
    "type": "address"
  }, {
    "name": "_from",
    "type": "address"
  }, {
    "name": "_to",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }, {
    "name": "_userData",
    "type": "bytes"
  }, {
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "tokensReceived",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "token_address",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "time_limt",
  "outputs": [{
    "name": "start_time",
    "type": "uint256"
  }, {
    "name": "end_time",
    "type": "uint256"
  }, {
    "name": "time_limit",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}];
var Campaign_Deployer_abi = [{
  "constant": true,
  "inputs": [],
  "name": "ERC820Registry_Address",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x1c21b81c"
}, {
  "constant": true,
  "inputs": [],
  "name": "TOKEN_RATE",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x4174f1a5"
}, {
  "constant": true,
  "inputs": [],
  "name": "Della_Stable_Token_Address",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x6e103273"
}, {
  "constant": false,
  "inputs": [],
  "name": "renounceOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x715018a6"
}, {
  "constant": true,
  "inputs": [],
  "name": "TAX_RATE",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x83f170be"
}, {
  "constant": true,
  "inputs": [],
  "name": "owner",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x8da5cb5b"
}, {
  "constant": true,
  "inputs": [],
  "name": "isOwner",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x8f32d59b"
}, {
  "constant": false,
  "inputs": [{
    "name": "newOwner",
    "type": "address"
  }],
  "name": "transferOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0xf2fde38b"
}, {
  "inputs": [{
    "name": "della_address",
    "type": "address"
  }, {
    "name": "Della_Stable_Token",
    "type": "address"
  }, {
    "name": "registry_address",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor",
  "signature": "constructor"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "previousOwner",
    "type": "address"
  }, {
    "indexed": true,
    "name": "newOwner",
    "type": "address"
  }],
  "name": "OwnershipTransferred",
  "type": "event",
  "signature": "0x8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e0"
}, {
  "constant": false,
  "inputs": [{
    "name": "rate",
    "type": "uint256"
  }],
  "name": "set_token_rate",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0xe60d3090"
}, {
  "constant": false,
  "inputs": [{
    "name": "tax_rate",
    "type": "uint256"
  }],
  "name": "set_tax_rate",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0xf2a21831"
}, {
  "constant": true,
  "inputs": [],
  "name": "get_campaign_count",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x76d5faee"
}, {
  "constant": false,
  "inputs": [{
    "name": "resitricted_token_service_address",
    "type": "address"
  }],
  "name": "set_restricted_token_address",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x71bf6199"
}, {
  "constant": false,
  "inputs": [{
    "name": "token_creator",
    "type": "address"
  }],
  "name": "set_token_creator_address",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0xd3ea0512"
}, {
  "constant": false,
  "inputs": [{
    "name": "oracle_address",
    "type": "address"
  }],
  "name": "set_oracle_address",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x4ea82408"
}, {
  "constant": true,
  "inputs": [],
  "name": "get_oracle_address",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0xdecc4620"
}, {
  "constant": true,
  "inputs": [{
    "name": "_goal_usd",
    "type": "uint256"
  }],
  "name": "_calculate_token_supply_and_rate",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x8d705912"
}, {
  "constant": false,
  "inputs": [{
    "name": "goal",
    "type": "uint256"
  }, {
    "name": "wallet",
    "type": "address"
  }, {
    "name": "time_limit",
    "type": "uint256"
  }],
  "name": "create_campaign",
  "outputs": [{
    "name": "",
    "type": "address"
  }, {
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0xd309c361"
}, {
  "constant": true,
  "inputs": [{
    "name": "a",
    "type": "uint256"
  }, {
    "name": "m",
    "type": "uint256"
  }],
  "name": "ceil",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "pure",
  "type": "function",
  "signature": "0x8587be6e"
}];
var Campaign_Deployer_address = "0xb7Da85e3Ce4296A4c236239FC0a1FCf2ce48f489";
var Campaign_Deployer_interface_abi = [{
  "constant": false,
  "inputs": [{
    "name": "goal",
    "type": "uint256"
  }, {
    "name": "wallet",
    "type": "address"
  }, {
    "name": "time_limit",
    "type": "uint256"
  }],
  "name": "create_campaign",
  "outputs": [{
    "name": "",
    "type": "address"
  }, {
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}];
var CappedCrowdsale_abi = [{
  "constant": true,
  "inputs": [],
  "name": "wallet",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "stable_tokens_raised",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "_della_stable_token_address",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "token",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "inputs": [{
    "name": "cap",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor"
}, {
  "payable": true,
  "stateMutability": "payable",
  "type": "fallback"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "purchaser",
    "type": "address"
  }, {
    "indexed": true,
    "name": "beneficiary",
    "type": "address"
  }, {
    "indexed": false,
    "name": "value",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "amount",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "refund_amount",
    "type": "uint256"
  }],
  "name": "TokensPurchased",
  "type": "event"
}, {
  "constant": true,
  "inputs": [],
  "name": "cap",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "capReached",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}];
var CapperRole_abi = [{
  "inputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "account",
    "type": "address"
  }],
  "name": "CapperAdded",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "account",
    "type": "address"
  }],
  "name": "CapperRemoved",
  "type": "event"
}, {
  "constant": true,
  "inputs": [{
    "name": "account",
    "type": "address"
  }],
  "name": "isCapper",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "account",
    "type": "address"
  }],
  "name": "addCapper",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "renounceCapper",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}];
var ConditionalEscrow_abi = [{
  "constant": false,
  "inputs": [{
    "name": "recipient",
    "type": "address"
  }],
  "name": "transferPrimary",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "primary",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "payee",
    "type": "address"
  }],
  "name": "depositsOf",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "payee",
    "type": "address"
  }],
  "name": "deposit",
  "outputs": [],
  "payable": true,
  "stateMutability": "payable",
  "type": "function"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "payee",
    "type": "address"
  }, {
    "indexed": false,
    "name": "weiAmount",
    "type": "uint256"
  }],
  "name": "Deposited",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "payee",
    "type": "address"
  }, {
    "indexed": false,
    "name": "weiAmount",
    "type": "uint256"
  }],
  "name": "Withdrawn",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": false,
    "name": "recipient",
    "type": "address"
  }],
  "name": "PrimaryTransferred",
  "type": "event"
}, {
  "constant": true,
  "inputs": [{
    "name": "payee",
    "type": "address"
  }],
  "name": "withdrawalAllowed",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "payee",
    "type": "address"
  }],
  "name": "withdraw",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}];
var Crowdsale_abi = [{
  "constant": true,
  "inputs": [],
  "name": "_della_stable_token_address",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "inputs": [{
    "name": "_rate",
    "type": "uint256"
  }, {
    "name": "wallet",
    "type": "address"
  }, {
    "name": "security_token_address",
    "type": "address"
  }, {
    "name": "della_stable_token_address",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor"
}, {
  "payable": true,
  "stateMutability": "payable",
  "type": "fallback"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "purchaser",
    "type": "address"
  }, {
    "indexed": true,
    "name": "beneficiary",
    "type": "address"
  }, {
    "indexed": false,
    "name": "value",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "amount",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "refund_amount",
    "type": "uint256"
  }],
  "name": "TokensPurchased",
  "type": "event"
}, {
  "constant": true,
  "inputs": [],
  "name": "token",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "wallet",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "stable_tokens_raised",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}];
var Data_Storage_abi = [{
  "constant": false,
  "inputs": [],
  "name": "renounceOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x715018a6"
}, {
  "constant": true,
  "inputs": [],
  "name": "owner",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x8da5cb5b"
}, {
  "constant": true,
  "inputs": [],
  "name": "isOwner",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x8f32d59b"
}, {
  "constant": false,
  "inputs": [{
    "name": "newOwner",
    "type": "address"
  }],
  "name": "transferOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0xf2fde38b"
}, {
  "inputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor",
  "signature": "constructor"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "previousOwner",
    "type": "address"
  }, {
    "indexed": true,
    "name": "newOwner",
    "type": "address"
  }],
  "name": "OwnershipTransferred",
  "type": "event",
  "signature": "0x8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e0"
}, {
  "constant": false,
  "inputs": [{
    "name": "writer_address",
    "type": "address"
  }, {
    "name": "flag",
    "type": "bool"
  }],
  "name": "set_write_access",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x3abd3edd"
}, {
  "constant": true,
  "inputs": [],
  "name": "get_tokenized_campaign_count",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x6beebd50"
}, {
  "constant": true,
  "inputs": [{
    "name": "investor_address",
    "type": "address"
  }],
  "name": "is_authorized",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0xf7c8e59b"
}, {
  "constant": true,
  "inputs": [{
    "name": "investor_address",
    "type": "address"
  }, {
    "name": "goal",
    "type": "uint256"
  }],
  "name": "can_start_campaign",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x548d37df"
}, {
  "constant": false,
  "inputs": [{
    "name": "token_address",
    "type": "address"
  }, {
    "name": "campaign_address",
    "type": "address"
  }],
  "name": "add_token_and_campaign",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x4e1f1c8f"
}, {
  "constant": true,
  "inputs": [{
    "name": "investor_address",
    "type": "address"
  }],
  "name": "get_can_start_campaign",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x7439f13f"
}, {
  "constant": true,
  "inputs": [{
    "name": "_index",
    "type": "uint256"
  }],
  "name": "get_campaign",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x5dd597f3"
}, {
  "constant": true,
  "inputs": [{
    "name": "_index",
    "type": "uint256"
  }],
  "name": "get_token",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x0ffa99b3"
}, {
  "constant": true,
  "inputs": [{
    "name": "token_address",
    "type": "address"
  }],
  "name": "get_campaign_for_token",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0xa5e13f6d"
}, {
  "constant": true,
  "inputs": [{
    "name": "campaign_address",
    "type": "address"
  }],
  "name": "get_token_for_campaign",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x4b717a52"
}, {
  "constant": false,
  "inputs": [{
    "name": "token_address",
    "type": "address"
  }, {
    "name": "campaign_address",
    "type": "address"
  }],
  "name": "set_token_for_campaign",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x3a2f27fb"
}, {
  "constant": false,
  "inputs": [{
    "name": "campaign_address",
    "type": "address"
  }, {
    "name": "token_address",
    "type": "address"
  }],
  "name": "set_campaign_for_token",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x45c7b435"
}, {
  "constant": false,
  "inputs": [{
    "name": "investor_address",
    "type": "address"
  }, {
    "name": "name",
    "type": "string"
  }, {
    "name": "IP",
    "type": "string"
  }],
  "name": "set_terms_and_agreement_signed",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x96bbb6a0"
}, {
  "constant": true,
  "inputs": [{
    "name": "investor_address",
    "type": "address"
  }],
  "name": "get_terms_and_agreement_signed",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x895998c4"
}, {
  "constant": false,
  "inputs": [{
    "name": "investor_address",
    "type": "address"
  }, {
    "name": "goal",
    "type": "uint256"
  }],
  "name": "set_can_start_campaign",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0xf973e6c0"
}, {
  "constant": false,
  "inputs": [{
    "name": "investor_address",
    "type": "address"
  }, {
    "name": "flag",
    "type": "bool"
  }],
  "name": "set_authorized_investor",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x07ddebf1"
}, {
  "constant": true,
  "inputs": [{
    "name": "investor_address",
    "type": "address"
  }],
  "name": "get_authorized_investor",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x394382b0"
}, {
  "constant": false,
  "inputs": [{
    "name": "capaign_address",
    "type": "address"
  }, {
    "name": "flag",
    "type": "bool"
  }],
  "name": "set_enabled_campaign",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0xb09333dd"
}, {
  "constant": true,
  "inputs": [{
    "name": "capaign_address",
    "type": "address"
  }],
  "name": "get_enabled_campaign",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0xf03ecbb4"
}];
var Data_Storage_address = "0x95f57c1beFcedCD88216eA64Cc29FFa901244DD4";
var Data_Storage_Contract_abi = [{
  "constant": false,
  "inputs": [{
    "name": "token_address",
    "type": "address"
  }, {
    "name": "campaign_address",
    "type": "address"
  }],
  "name": "add_token_and_campaign",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "investor_address",
    "type": "address"
  }],
  "name": "get_terms_and_agreement_signed",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "investor_address",
    "type": "address"
  }, {
    "name": "name",
    "type": "string"
  }, {
    "name": "IP",
    "type": "string"
  }],
  "name": "set_terms_and_agreement_signed",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "investor_address",
    "type": "address"
  }],
  "name": "is_authorized",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "fundraiser_address",
    "type": "address"
  }, {
    "name": "goal",
    "type": "uint256"
  }],
  "name": "can_start_campaign",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "investor_address",
    "type": "address"
  }],
  "name": "get_authorized_investor",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "investor_address",
    "type": "address"
  }, {
    "name": "flag",
    "type": "bool"
  }],
  "name": "set_authorized_investor",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "token_address",
    "type": "address"
  }],
  "name": "get_campaign_for_token",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "investor_address",
    "type": "address"
  }, {
    "name": "goal",
    "type": "uint256"
  }],
  "name": "set_can_start_campaign",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "investor_address",
    "type": "address"
  }],
  "name": "get_can_start_campaign",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}];
var Della_abi = [{
  "constant": false,
  "inputs": [],
  "name": "renounceOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x715018a6"
}, {
  "constant": true,
  "inputs": [],
  "name": "owner",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x8da5cb5b"
}, {
  "constant": true,
  "inputs": [],
  "name": "isOwner",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x8f32d59b"
}, {
  "constant": false,
  "inputs": [{
    "name": "newOwner",
    "type": "address"
  }],
  "name": "transferOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0xf2fde38b"
}, {
  "inputs": [{
    "name": "ERC820Registry_Address",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor",
  "signature": "constructor"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "fundraiser_address",
    "type": "address"
  }, {
    "indexed": true,
    "name": "goal",
    "type": "uint256"
  }],
  "name": "Investor_Can_Start_Campaign",
  "type": "event",
  "signature": "0x6c29d1614de6633e61dd73789aa5040cc883120d1d022e7321ac993ccc503598"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "campaign_address",
    "type": "address"
  }, {
    "indexed": true,
    "name": "token_address",
    "type": "address"
  }, {
    "indexed": true,
    "name": "wallet_address",
    "type": "address"
  }],
  "name": "Campaign_Deployed",
  "type": "event",
  "signature": "0x91c6e6159a98a36be7bff8241494b375288d95203e36587d8888606b4fe651db"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": false,
    "name": "event_time",
    "type": "uint256"
  }, {
    "indexed": true,
    "name": "fundraiser_address",
    "type": "address"
  }, {
    "indexed": false,
    "name": "name",
    "type": "string"
  }],
  "name": "Terms_and_agreement_signed",
  "type": "event",
  "signature": "0xe631f987babe25a7a365822c66763fbd11caeb74e83d39b02ee3244a761e2e95"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "investor",
    "type": "address"
  }],
  "name": "Investor_Authorized",
  "type": "event",
  "signature": "0x589939db7270f4ce5086691f07f02c17cc1ece5698a56db5c70ce4bf6ddd8aa0"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "from",
    "type": "address"
  }, {
    "indexed": false,
    "name": "to",
    "type": "address"
  }, {
    "indexed": true,
    "name": "amount",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "userData",
    "type": "bytes"
  }, {
    "indexed": false,
    "name": "operatorData",
    "type": "bytes"
  }],
  "name": "Receive_It",
  "type": "event",
  "signature": "0xb40fd943fde0b27e0faf6e5c2eac59b26cf81898e729234787d58307da496396"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "previousOwner",
    "type": "address"
  }, {
    "indexed": true,
    "name": "newOwner",
    "type": "address"
  }],
  "name": "OwnershipTransferred",
  "type": "event",
  "signature": "0x8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e0"
}, {
  "constant": false,
  "inputs": [{
    "name": "_operator",
    "type": "address"
  }, {
    "name": "_from",
    "type": "address"
  }, {
    "name": "_to",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }, {
    "name": "_userData",
    "type": "bytes"
  }, {
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "tokensReceived",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x0023de29"
}, {
  "constant": false,
  "inputs": [{
    "name": "goal",
    "type": "uint256"
  }, {
    "name": "time_limit",
    "type": "uint256"
  }],
  "name": "make_tokenized_campaign",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x65600016"
}, {
  "constant": false,
  "inputs": [{
    "name": "data_storage_address",
    "type": "address"
  }],
  "name": "set_data_storage_address",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x530dd873"
}, {
  "constant": false,
  "inputs": [{
    "name": "campaign_deployer_address",
    "type": "address"
  }],
  "name": "set_crowdsale_deployer_address",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x22f3e44d"
}, {
  "constant": false,
  "inputs": [{
    "name": "name",
    "type": "string"
  }, {
    "name": "IP",
    "type": "string"
  }],
  "name": "sign_terms_and_agreement",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0xb2fb7892"
}, {
  "constant": true,
  "inputs": [{
    "name": "user_address",
    "type": "address"
  }],
  "name": "has_signed_terms_and_agreement",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x5ea37f42"
}, {
  "constant": true,
  "inputs": [{
    "name": "investor_address",
    "type": "address"
  }],
  "name": "get_can_start_campaign",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x7439f13f"
}, {
  "constant": false,
  "inputs": [{
    "name": "investor_address",
    "type": "address"
  }, {
    "name": "goal",
    "type": "uint256"
  }],
  "name": "set_can_start_campaign",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0xf973e6c0"
}, {
  "constant": false,
  "inputs": [{
    "name": "investor_address",
    "type": "address"
  }, {
    "name": "flag",
    "type": "bool"
  }],
  "name": "set_authorized_investor",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x07ddebf1"
}, {
  "constant": true,
  "inputs": [{
    "name": "investor_address",
    "type": "address"
  }],
  "name": "is_authorized_investor",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0xe25c4365"
}, {
  "constant": true,
  "inputs": [{
    "name": "token_address",
    "type": "address"
  }, {
    "name": "_from",
    "type": "address"
  }],
  "name": "campaign_is_tradeable",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0xd6c471bd"
}, {
  "constant": false,
  "inputs": [{
    "name": "token_address",
    "type": "address"
  }, {
    "name": "from",
    "type": "address"
  }, {
    "name": "to",
    "type": "address"
  }, {
    "name": "value",
    "type": "uint256"
  }, {
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "controlled_transfer",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0xa09ca679"
}, {
  "constant": false,
  "inputs": [{
    "name": "token_address",
    "type": "address"
  }, {
    "name": "_name",
    "type": "bytes32"
  }, {
    "name": "_uri",
    "type": "string"
  }, {
    "name": "_documentHash",
    "type": "bytes32"
  }],
  "name": "setDocument",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x6e736dca"
}];
var Della_address = "0x457F84559236FA49CE47a7018D9E21B9C249db20";
var Della_Security_Token_abi = [{
  "constant": false,
  "inputs": [{
    "name": "_name",
    "type": "bytes32"
  }, {
    "name": "_uri",
    "type": "string"
  }, {
    "name": "_documentHash",
    "type": "bytes32"
  }],
  "name": "setDocument",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "name",
  "outputs": [{
    "name": "",
    "type": "string"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "enableERC20",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_spender",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }],
  "name": "approve",
  "outputs": [{
    "name": "success",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "_from",
    "type": "address"
  }, {
    "name": "_to",
    "type": "address"
  }, {
    "name": "_value",
    "type": "uint256"
  }, {
    "name": "_data",
    "type": "bytes"
  }],
  "name": "canTransferFrom",
  "outputs": [{
    "name": "",
    "type": "bool"
  }, {
    "name": "",
    "type": "bytes1"
  }, {
    "name": "",
    "type": "bytes32"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "totalSupply",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_tokenHolder",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }, {
    "name": "_userData",
    "type": "bytes"
  }, {
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "burn",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "_to",
    "type": "address"
  }, {
    "name": "_value",
    "type": "uint256"
  }, {
    "name": "_data",
    "type": "bytes"
  }],
  "name": "canTransfer",
  "outputs": [{
    "name": "",
    "type": "bool"
  }, {
    "name": "",
    "type": "bytes1"
  }, {
    "name": "",
    "type": "bytes32"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_from",
    "type": "address"
  }, {
    "name": "_to",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }],
  "name": "transferFrom",
  "outputs": [{
    "name": "success",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_to",
    "type": "address"
  }, {
    "name": "_value",
    "type": "uint256"
  }, {
    "name": "_data",
    "type": "bytes"
  }],
  "name": "transferWithData",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_tokenHolder",
    "type": "address"
  }, {
    "name": "_value",
    "type": "uint256"
  }, {
    "name": "_data",
    "type": "bytes"
  }, {
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "controllerRedeem",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "isIssuable",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "decimals",
  "outputs": [{
    "name": "",
    "type": "uint8"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "isControllable",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "granularity",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_from",
    "type": "address"
  }, {
    "name": "_to",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }, {
    "name": "_userData",
    "type": "bytes"
  }, {
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "operatorSend",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "_tokenHolder",
    "type": "address"
  }],
  "name": "balanceOf",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "renounceOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "owner",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "isOwner",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_tokenHolder",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }, {
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "mint",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_operator",
    "type": "address"
  }],
  "name": "authorizeOperator",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "symbol",
  "outputs": [{
    "name": "",
    "type": "string"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_tokenHolder",
    "type": "address"
  }, {
    "name": "_value",
    "type": "uint256"
  }, {
    "name": "_data",
    "type": "bytes"
  }],
  "name": "redeemFrom",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_to",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }, {
    "name": "_userData",
    "type": "bytes"
  }],
  "name": "send",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "getAllDocuments",
  "outputs": [{
    "name": "",
    "type": "bytes32[]"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "finalizeControllable",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_to",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }],
  "name": "transfer",
  "outputs": [{
    "name": "success",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "_name",
    "type": "bytes32"
  }],
  "name": "getDocument",
  "outputs": [{
    "name": "",
    "type": "string"
  }, {
    "name": "",
    "type": "bytes32"
  }, {
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_tokenHolder",
    "type": "address"
  }, {
    "name": "_value",
    "type": "uint256"
  }, {
    "name": "_data",
    "type": "bytes"
  }],
  "name": "issue",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_name",
    "type": "bytes32"
  }],
  "name": "removeDocument",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_to",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }],
  "name": "send",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "_operator",
    "type": "address"
  }, {
    "name": "_tokenHolder",
    "type": "address"
  }],
  "name": "isOperatorFor",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "_owner",
    "type": "address"
  }, {
    "name": "_spender",
    "type": "address"
  }],
  "name": "allowance",
  "outputs": [{
    "name": "remaining",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_value",
    "type": "uint256"
  }, {
    "name": "_data",
    "type": "bytes"
  }],
  "name": "redeem",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_from",
    "type": "address"
  }, {
    "name": "_to",
    "type": "address"
  }, {
    "name": "_value",
    "type": "uint256"
  }, {
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "transferFromWithData",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_from",
    "type": "address"
  }, {
    "name": "_to",
    "type": "address"
  }, {
    "name": "_value",
    "type": "uint256"
  }, {
    "name": "_data",
    "type": "bytes"
  }, {
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "controllerTransfer",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "newOwner",
    "type": "address"
  }],
  "name": "transferOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "controller",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "disableERC20",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_operator",
    "type": "address"
  }],
  "name": "revokeOperator",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "inputs": [{
    "name": "_name",
    "type": "string"
  }, {
    "name": "_symbol",
    "type": "string"
  }, {
    "name": "_granularity",
    "type": "uint256"
  }, {
    "name": "_controller",
    "type": "address"
  }, {
    "name": "ERC820Registry_Address",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "_operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "_to",
    "type": "address"
  }, {
    "indexed": true,
    "name": "_value",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "_data",
    "type": "bytes"
  }],
  "name": "Issued",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "_operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "_from",
    "type": "address"
  }, {
    "indexed": true,
    "name": "_value",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "_data",
    "type": "bytes"
  }],
  "name": "Redeemed",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "_name",
    "type": "bytes32"
  }, {
    "indexed": true,
    "name": "_uri",
    "type": "string"
  }, {
    "indexed": true,
    "name": "_documentHash",
    "type": "bytes32"
  }],
  "name": "DocumentRemoved",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "_name",
    "type": "bytes32"
  }, {
    "indexed": true,
    "name": "_uri",
    "type": "string"
  }, {
    "indexed": true,
    "name": "_documentHash",
    "type": "bytes32"
  }],
  "name": "DocumentUpdated",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": false,
    "name": "_controller",
    "type": "address"
  }, {
    "indexed": true,
    "name": "_from",
    "type": "address"
  }, {
    "indexed": true,
    "name": "_to",
    "type": "address"
  }, {
    "indexed": true,
    "name": "_value",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "_data",
    "type": "bytes"
  }, {
    "indexed": false,
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "ControllerTransfer",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": false,
    "name": "_controller",
    "type": "address"
  }, {
    "indexed": true,
    "name": "_tokenHolder",
    "type": "address"
  }, {
    "indexed": false,
    "name": "_value",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "_data",
    "type": "bytes"
  }, {
    "indexed": false,
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "ControllerRedemption",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "from",
    "type": "address"
  }, {
    "indexed": true,
    "name": "to",
    "type": "address"
  }, {
    "indexed": true,
    "name": "amount",
    "type": "uint256"
  }],
  "name": "Transfer",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "owner",
    "type": "address"
  }, {
    "indexed": true,
    "name": "spender",
    "type": "address"
  }, {
    "indexed": true,
    "name": "amount",
    "type": "uint256"
  }],
  "name": "Approval",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "from",
    "type": "address"
  }, {
    "indexed": true,
    "name": "to",
    "type": "address"
  }, {
    "indexed": false,
    "name": "amount",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "userData",
    "type": "bytes"
  }, {
    "indexed": false,
    "name": "operatorData",
    "type": "bytes"
  }],
  "name": "Sent",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "to",
    "type": "address"
  }, {
    "indexed": true,
    "name": "amount",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "operatorData",
    "type": "bytes"
  }],
  "name": "Minted",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "from",
    "type": "address"
  }, {
    "indexed": true,
    "name": "amount",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "userData",
    "type": "bytes"
  }, {
    "indexed": false,
    "name": "operatorData",
    "type": "bytes"
  }],
  "name": "Burned",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "tokenHolder",
    "type": "address"
  }],
  "name": "AuthorizedOperator",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "tokenHolder",
    "type": "address"
  }],
  "name": "RevokedOperator",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [],
  "name": "FinalizedControllerFeature",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "previousOwner",
    "type": "address"
  }, {
    "indexed": true,
    "name": "newOwner",
    "type": "address"
  }],
  "name": "OwnershipTransferred",
  "type": "event"
}, {
  "constant": false,
  "inputs": [{
    "name": "campaign_address",
    "type": "address"
  }],
  "name": "set_campaign_address",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}];
var Della_Stable_Token_abi = [{
  "constant": false,
  "inputs": [],
  "name": "renounceOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x715018a6"
}, {
  "constant": true,
  "inputs": [],
  "name": "owner",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x8da5cb5b"
}, {
  "constant": true,
  "inputs": [],
  "name": "isOwner",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x8f32d59b"
}, {
  "constant": true,
  "inputs": [],
  "name": "_weiRaised",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x94a5aa8d"
}, {
  "constant": false,
  "inputs": [{
    "name": "newOwner",
    "type": "address"
  }],
  "name": "transferOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0xf2fde38b"
}, {
  "inputs": [{
    "name": "Eth_Price_Oracle_address",
    "type": "address"
  }, {
    "name": "ERC820Registry_Address",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor",
  "signature": "constructor"
}, {
  "payable": true,
  "stateMutability": "payable",
  "type": "fallback"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "purchaser",
    "type": "address"
  }, {
    "indexed": false,
    "name": "eth_price",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "wei_per_penny",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "weiAmount",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "token_bits",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "refund",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "total_spent_on_tokens",
    "type": "uint256"
  }],
  "name": "Della_Stable_Coins_Purchased",
  "type": "event",
  "signature": "0x94feb0a757499f396a34ddb19d6c23d049e6ec0db33d244f546457ba32fad3d0"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "from",
    "type": "address"
  }, {
    "indexed": true,
    "name": "to",
    "type": "address"
  }, {
    "indexed": true,
    "name": "amount",
    "type": "uint256"
  }],
  "name": "Transfer",
  "type": "event",
  "signature": "0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "owner",
    "type": "address"
  }, {
    "indexed": true,
    "name": "spender",
    "type": "address"
  }, {
    "indexed": true,
    "name": "amount",
    "type": "uint256"
  }],
  "name": "Approval",
  "type": "event",
  "signature": "0x8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b925"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "from",
    "type": "address"
  }, {
    "indexed": true,
    "name": "to",
    "type": "address"
  }, {
    "indexed": false,
    "name": "amount",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "userData",
    "type": "bytes"
  }, {
    "indexed": false,
    "name": "operatorData",
    "type": "bytes"
  }],
  "name": "Sent",
  "type": "event",
  "signature": "0x06b541ddaa720db2b10a4d0cdac39b8d360425fc073085fac19bc82614677987"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "to",
    "type": "address"
  }, {
    "indexed": true,
    "name": "amount",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "operatorData",
    "type": "bytes"
  }],
  "name": "Minted",
  "type": "event",
  "signature": "0xbcd28e05e57d4bcd5bfcc92a4661d412893e6112c44a2e25d96cfdfc30d5f22e"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "from",
    "type": "address"
  }, {
    "indexed": true,
    "name": "amount",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "userData",
    "type": "bytes"
  }, {
    "indexed": false,
    "name": "operatorData",
    "type": "bytes"
  }],
  "name": "Burned",
  "type": "event",
  "signature": "0xa78a9be3a7b862d26933ad85fb11d80ef66b8f972d7cbba06621d583943a4098"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "tokenHolder",
    "type": "address"
  }],
  "name": "AuthorizedOperator",
  "type": "event",
  "signature": "0xf4caeb2d6ca8932a215a353d0703c326ec2d81fc68170f320eb2ab49e9df61f9"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "tokenHolder",
    "type": "address"
  }],
  "name": "RevokedOperator",
  "type": "event",
  "signature": "0x50546e66e5f44d728365dc3908c63bc5cfeeab470722c1677e3073a6ac294aa1"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "previousOwner",
    "type": "address"
  }, {
    "indexed": true,
    "name": "newOwner",
    "type": "address"
  }],
  "name": "OwnershipTransferred",
  "type": "event",
  "signature": "0x8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e0"
}, {
  "constant": false,
  "inputs": [{
    "name": "buyer",
    "type": "address"
  }],
  "name": "exchange_eth_for",
  "outputs": [],
  "payable": true,
  "stateMutability": "payable",
  "type": "function",
  "signature": "0x2225e75d"
}, {
  "constant": false,
  "inputs": [{
    "name": "beneficiary",
    "type": "address"
  }, {
    "name": "buyer",
    "type": "address"
  }],
  "name": "buy_DST",
  "outputs": [],
  "payable": true,
  "stateMutability": "payable",
  "type": "function",
  "signature": "0x112de434"
}, {
  "constant": false,
  "inputs": [{
    "name": "_weiAmount",
    "type": "uint256"
  }],
  "name": "withdraw_funds",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x5d2c53a7"
}, {
  "constant": true,
  "inputs": [],
  "name": "name",
  "outputs": [{
    "name": "",
    "type": "string"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x06fdde03"
}, {
  "constant": true,
  "inputs": [],
  "name": "symbol",
  "outputs": [{
    "name": "",
    "type": "string"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x95d89b41"
}, {
  "constant": true,
  "inputs": [],
  "name": "granularity",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x556f0dc7"
}, {
  "constant": true,
  "inputs": [],
  "name": "totalSupply",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x18160ddd"
}, {
  "constant": true,
  "inputs": [{
    "name": "_tokenHolder",
    "type": "address"
  }],
  "name": "balanceOf",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x70a08231"
}, {
  "constant": false,
  "inputs": [{
    "name": "_to",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }, {
    "name": "_userData",
    "type": "bytes"
  }],
  "name": "send",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x9bd9bbc6"
}, {
  "constant": false,
  "inputs": [{
    "name": "_operator",
    "type": "address"
  }],
  "name": "authorizeOperator",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x959b8c3f"
}, {
  "constant": false,
  "inputs": [{
    "name": "_operator",
    "type": "address"
  }],
  "name": "revokeOperator",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0xfad8b32a"
}, {
  "constant": true,
  "inputs": [{
    "name": "_operator",
    "type": "address"
  }, {
    "name": "_tokenHolder",
    "type": "address"
  }],
  "name": "isOperatorFor",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0xd95b6371"
}, {
  "constant": false,
  "inputs": [{
    "name": "_from",
    "type": "address"
  }, {
    "name": "_to",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }, {
    "name": "_userData",
    "type": "bytes"
  }, {
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "operatorSend",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x62ad1b83"
}, {
  "constant": false,
  "inputs": [{
    "name": "_tokenHolder",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }, {
    "name": "_userData",
    "type": "bytes"
  }, {
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "burn",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x190a6aa9"
}, {
  "constant": false,
  "inputs": [],
  "name": "disableERC20",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0xf922f216"
}, {
  "constant": false,
  "inputs": [],
  "name": "enableERC20",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x070c87f9"
}, {
  "constant": true,
  "inputs": [],
  "name": "decimals",
  "outputs": [{
    "name": "",
    "type": "uint8"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x313ce567"
}, {
  "constant": false,
  "inputs": [{
    "name": "_to",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }],
  "name": "transfer",
  "outputs": [{
    "name": "success",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0xa9059cbb"
}, {
  "constant": false,
  "inputs": [{
    "name": "_from",
    "type": "address"
  }, {
    "name": "_to",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }],
  "name": "transferFrom",
  "outputs": [{
    "name": "success",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x23b872dd"
}, {
  "constant": false,
  "inputs": [{
    "name": "_spender",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }],
  "name": "approve",
  "outputs": [{
    "name": "success",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x095ea7b3"
}, {
  "constant": true,
  "inputs": [{
    "name": "_owner",
    "type": "address"
  }, {
    "name": "_spender",
    "type": "address"
  }],
  "name": "allowance",
  "outputs": [{
    "name": "remaining",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0xdd62ed3e"
}];
var Della_Stable_Token_address = "0x443bf2D188C33a5F213b61D6bE3015c6F7D94Ae6";
var Della_campaign_abi = [{
  "constant": true,
  "inputs": [],
  "name": "finalized",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "goalReached",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}];
var Della_stable_token_iface_for_campaign_refund_abi = [{
  "constant": false,
  "inputs": [{
    "name": "to",
    "type": "address"
  }, {
    "name": "amount",
    "type": "uint256"
  }, {
    "name": "userData",
    "type": "bytes"
  }],
  "name": "send",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}];
var ERC1400_abi = [{
  "constant": true,
  "inputs": [],
  "name": "name",
  "outputs": [{
    "name": "",
    "type": "string"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "enableERC20",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_spender",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }],
  "name": "approve",
  "outputs": [{
    "name": "success",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "totalSupply",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_tokenHolder",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }, {
    "name": "_userData",
    "type": "bytes"
  }, {
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "burn",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_from",
    "type": "address"
  }, {
    "name": "_to",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }],
  "name": "transferFrom",
  "outputs": [{
    "name": "success",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "decimals",
  "outputs": [{
    "name": "",
    "type": "uint8"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "granularity",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_from",
    "type": "address"
  }, {
    "name": "_to",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }, {
    "name": "_userData",
    "type": "bytes"
  }, {
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "operatorSend",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "_tokenHolder",
    "type": "address"
  }],
  "name": "balanceOf",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "renounceOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "owner",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "isOwner",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_tokenHolder",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }, {
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "mint",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_operator",
    "type": "address"
  }],
  "name": "authorizeOperator",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "symbol",
  "outputs": [{
    "name": "",
    "type": "string"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_to",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }, {
    "name": "_userData",
    "type": "bytes"
  }],
  "name": "send",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "finalizeControllable",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_to",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }],
  "name": "transfer",
  "outputs": [{
    "name": "success",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_to",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }],
  "name": "send",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "_operator",
    "type": "address"
  }, {
    "name": "_tokenHolder",
    "type": "address"
  }],
  "name": "isOperatorFor",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "_owner",
    "type": "address"
  }, {
    "name": "_spender",
    "type": "address"
  }],
  "name": "allowance",
  "outputs": [{
    "name": "remaining",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "newOwner",
    "type": "address"
  }],
  "name": "transferOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "controller",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "disableERC20",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_operator",
    "type": "address"
  }],
  "name": "revokeOperator",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "inputs": [{
    "name": "_name",
    "type": "string"
  }, {
    "name": "_symbol",
    "type": "string"
  }, {
    "name": "_granularity",
    "type": "uint256"
  }, {
    "name": "_controller",
    "type": "address"
  }, {
    "name": "ERC820Registry_Address",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "_operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "_to",
    "type": "address"
  }, {
    "indexed": true,
    "name": "_value",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "_data",
    "type": "bytes"
  }],
  "name": "Issued",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "_operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "_from",
    "type": "address"
  }, {
    "indexed": true,
    "name": "_value",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "_data",
    "type": "bytes"
  }],
  "name": "Redeemed",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "_name",
    "type": "bytes32"
  }, {
    "indexed": true,
    "name": "_uri",
    "type": "string"
  }, {
    "indexed": true,
    "name": "_documentHash",
    "type": "bytes32"
  }],
  "name": "DocumentRemoved",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "_name",
    "type": "bytes32"
  }, {
    "indexed": true,
    "name": "_uri",
    "type": "string"
  }, {
    "indexed": true,
    "name": "_documentHash",
    "type": "bytes32"
  }],
  "name": "DocumentUpdated",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": false,
    "name": "_controller",
    "type": "address"
  }, {
    "indexed": true,
    "name": "_from",
    "type": "address"
  }, {
    "indexed": true,
    "name": "_to",
    "type": "address"
  }, {
    "indexed": true,
    "name": "_value",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "_data",
    "type": "bytes"
  }, {
    "indexed": false,
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "ControllerTransfer",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": false,
    "name": "_controller",
    "type": "address"
  }, {
    "indexed": true,
    "name": "_tokenHolder",
    "type": "address"
  }, {
    "indexed": false,
    "name": "_value",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "_data",
    "type": "bytes"
  }, {
    "indexed": false,
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "ControllerRedemption",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "from",
    "type": "address"
  }, {
    "indexed": true,
    "name": "to",
    "type": "address"
  }, {
    "indexed": true,
    "name": "amount",
    "type": "uint256"
  }],
  "name": "Transfer",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "owner",
    "type": "address"
  }, {
    "indexed": true,
    "name": "spender",
    "type": "address"
  }, {
    "indexed": true,
    "name": "amount",
    "type": "uint256"
  }],
  "name": "Approval",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "from",
    "type": "address"
  }, {
    "indexed": true,
    "name": "to",
    "type": "address"
  }, {
    "indexed": false,
    "name": "amount",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "userData",
    "type": "bytes"
  }, {
    "indexed": false,
    "name": "operatorData",
    "type": "bytes"
  }],
  "name": "Sent",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "to",
    "type": "address"
  }, {
    "indexed": true,
    "name": "amount",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "operatorData",
    "type": "bytes"
  }],
  "name": "Minted",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "from",
    "type": "address"
  }, {
    "indexed": true,
    "name": "amount",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "userData",
    "type": "bytes"
  }, {
    "indexed": false,
    "name": "operatorData",
    "type": "bytes"
  }],
  "name": "Burned",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "tokenHolder",
    "type": "address"
  }],
  "name": "AuthorizedOperator",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "tokenHolder",
    "type": "address"
  }],
  "name": "RevokedOperator",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [],
  "name": "FinalizedControllerFeature",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "previousOwner",
    "type": "address"
  }, {
    "indexed": true,
    "name": "newOwner",
    "type": "address"
  }],
  "name": "OwnershipTransferred",
  "type": "event"
}, {
  "constant": false,
  "inputs": [{
    "name": "_name",
    "type": "bytes32"
  }, {
    "name": "_uri",
    "type": "string"
  }, {
    "name": "_documentHash",
    "type": "bytes32"
  }],
  "name": "setDocument",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_name",
    "type": "bytes32"
  }],
  "name": "removeDocument",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "_name",
    "type": "bytes32"
  }],
  "name": "getDocument",
  "outputs": [{
    "name": "",
    "type": "string"
  }, {
    "name": "",
    "type": "bytes32"
  }, {
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "getAllDocuments",
  "outputs": [{
    "name": "",
    "type": "bytes32[]"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "isControllable",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_from",
    "type": "address"
  }, {
    "name": "_to",
    "type": "address"
  }, {
    "name": "_value",
    "type": "uint256"
  }, {
    "name": "_data",
    "type": "bytes"
  }, {
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "controllerTransfer",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_tokenHolder",
    "type": "address"
  }, {
    "name": "_value",
    "type": "uint256"
  }, {
    "name": "_data",
    "type": "bytes"
  }, {
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "controllerRedeem",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_to",
    "type": "address"
  }, {
    "name": "_value",
    "type": "uint256"
  }, {
    "name": "_data",
    "type": "bytes"
  }],
  "name": "transferWithData",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_from",
    "type": "address"
  }, {
    "name": "_to",
    "type": "address"
  }, {
    "name": "_value",
    "type": "uint256"
  }, {
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "transferFromWithData",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "isIssuable",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_tokenHolder",
    "type": "address"
  }, {
    "name": "_value",
    "type": "uint256"
  }, {
    "name": "_data",
    "type": "bytes"
  }],
  "name": "issue",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_value",
    "type": "uint256"
  }, {
    "name": "_data",
    "type": "bytes"
  }],
  "name": "redeem",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_tokenHolder",
    "type": "address"
  }, {
    "name": "_value",
    "type": "uint256"
  }, {
    "name": "_data",
    "type": "bytes"
  }],
  "name": "redeemFrom",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "_to",
    "type": "address"
  }, {
    "name": "_value",
    "type": "uint256"
  }, {
    "name": "_data",
    "type": "bytes"
  }],
  "name": "canTransfer",
  "outputs": [{
    "name": "",
    "type": "bool"
  }, {
    "name": "",
    "type": "bytes1"
  }, {
    "name": "",
    "type": "bytes32"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "_from",
    "type": "address"
  }, {
    "name": "_to",
    "type": "address"
  }, {
    "name": "_value",
    "type": "uint256"
  }, {
    "name": "_data",
    "type": "bytes"
  }],
  "name": "canTransferFrom",
  "outputs": [{
    "name": "",
    "type": "bool"
  }, {
    "name": "",
    "type": "bytes1"
  }, {
    "name": "",
    "type": "bytes32"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}];
var ERC1644Controllable_abi = [{
  "constant": false,
  "inputs": [],
  "name": "renounceOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "owner",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "isOwner",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "newOwner",
    "type": "address"
  }],
  "name": "transferOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "controller",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "inputs": [{
    "name": "_controller",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor"
}, {
  "anonymous": false,
  "inputs": [],
  "name": "FinalizedControllerFeature",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "previousOwner",
    "type": "address"
  }, {
    "indexed": true,
    "name": "newOwner",
    "type": "address"
  }],
  "name": "OwnershipTransferred",
  "type": "event"
}, {
  "constant": false,
  "inputs": [],
  "name": "finalizeControllable",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}];
var ERC165_abi = [{
  "constant": true,
  "inputs": [{
    "name": "interfaceID",
    "type": "bytes4"
  }],
  "name": "supportsInterface",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}];
var ERC165MappingImplementation_abi = [{
  "inputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor"
}, {
  "constant": true,
  "inputs": [{
    "name": "interfaceID",
    "type": "bytes4"
  }],
  "name": "supportsInterface",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}];
var ERC777ReferenceToken_abi = [{
  "constant": false,
  "inputs": [],
  "name": "renounceOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "owner",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "isOwner",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "newOwner",
    "type": "address"
  }],
  "name": "transferOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "inputs": [{
    "name": "_name",
    "type": "string"
  }, {
    "name": "_symbol",
    "type": "string"
  }, {
    "name": "_granularity",
    "type": "uint256"
  }, {
    "name": "Della_Address",
    "type": "address"
  }, {
    "name": "ERC820Registry_Address",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "from",
    "type": "address"
  }, {
    "indexed": true,
    "name": "to",
    "type": "address"
  }, {
    "indexed": true,
    "name": "amount",
    "type": "uint256"
  }],
  "name": "Transfer",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "owner",
    "type": "address"
  }, {
    "indexed": true,
    "name": "spender",
    "type": "address"
  }, {
    "indexed": true,
    "name": "amount",
    "type": "uint256"
  }],
  "name": "Approval",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "from",
    "type": "address"
  }, {
    "indexed": true,
    "name": "to",
    "type": "address"
  }, {
    "indexed": false,
    "name": "amount",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "userData",
    "type": "bytes"
  }, {
    "indexed": false,
    "name": "operatorData",
    "type": "bytes"
  }],
  "name": "Sent",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "to",
    "type": "address"
  }, {
    "indexed": true,
    "name": "amount",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "operatorData",
    "type": "bytes"
  }],
  "name": "Minted",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "from",
    "type": "address"
  }, {
    "indexed": true,
    "name": "amount",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "userData",
    "type": "bytes"
  }, {
    "indexed": false,
    "name": "operatorData",
    "type": "bytes"
  }],
  "name": "Burned",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "tokenHolder",
    "type": "address"
  }],
  "name": "AuthorizedOperator",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "tokenHolder",
    "type": "address"
  }],
  "name": "RevokedOperator",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "previousOwner",
    "type": "address"
  }, {
    "indexed": true,
    "name": "newOwner",
    "type": "address"
  }],
  "name": "OwnershipTransferred",
  "type": "event"
}, {
  "constant": true,
  "inputs": [],
  "name": "name",
  "outputs": [{
    "name": "",
    "type": "string"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "symbol",
  "outputs": [{
    "name": "",
    "type": "string"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "granularity",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "totalSupply",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "_tokenHolder",
    "type": "address"
  }],
  "name": "balanceOf",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_to",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }],
  "name": "send",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_to",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }, {
    "name": "_userData",
    "type": "bytes"
  }],
  "name": "send",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_operator",
    "type": "address"
  }],
  "name": "authorizeOperator",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_operator",
    "type": "address"
  }],
  "name": "revokeOperator",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "_operator",
    "type": "address"
  }, {
    "name": "_tokenHolder",
    "type": "address"
  }],
  "name": "isOperatorFor",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_from",
    "type": "address"
  }, {
    "name": "_to",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }, {
    "name": "_userData",
    "type": "bytes"
  }, {
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "operatorSend",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_tokenHolder",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }, {
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "mint",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_tokenHolder",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }, {
    "name": "_userData",
    "type": "bytes"
  }, {
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "burn",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "disableERC20",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "enableERC20",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "decimals",
  "outputs": [{
    "name": "",
    "type": "uint8"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_to",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }],
  "name": "transfer",
  "outputs": [{
    "name": "success",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_from",
    "type": "address"
  }, {
    "name": "_to",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }],
  "name": "transferFrom",
  "outputs": [{
    "name": "success",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_spender",
    "type": "address"
  }, {
    "name": "_amount",
    "type": "uint256"
  }],
  "name": "approve",
  "outputs": [{
    "name": "success",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "_owner",
    "type": "address"
  }, {
    "name": "_spender",
    "type": "address"
  }],
  "name": "allowance",
  "outputs": [{
    "name": "remaining",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}];
var ERC777Token_iface_abi = [{
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "from",
    "type": "address"
  }, {
    "indexed": true,
    "name": "to",
    "type": "address"
  }, {
    "indexed": false,
    "name": "amount",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "userData",
    "type": "bytes"
  }, {
    "indexed": false,
    "name": "operatorData",
    "type": "bytes"
  }],
  "name": "Sent",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "to",
    "type": "address"
  }, {
    "indexed": true,
    "name": "amount",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "operatorData",
    "type": "bytes"
  }],
  "name": "Minted",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "from",
    "type": "address"
  }, {
    "indexed": true,
    "name": "amount",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "userData",
    "type": "bytes"
  }, {
    "indexed": false,
    "name": "operatorData",
    "type": "bytes"
  }],
  "name": "Burned",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "tokenHolder",
    "type": "address"
  }],
  "name": "AuthorizedOperator",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "operator",
    "type": "address"
  }, {
    "indexed": true,
    "name": "tokenHolder",
    "type": "address"
  }],
  "name": "RevokedOperator",
  "type": "event"
}, {
  "constant": true,
  "inputs": [],
  "name": "name",
  "outputs": [{
    "name": "",
    "type": "string"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "symbol",
  "outputs": [{
    "name": "",
    "type": "string"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "totalSupply",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "granularity",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "owner",
    "type": "address"
  }],
  "name": "balanceOf",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "to",
    "type": "address"
  }, {
    "name": "amount",
    "type": "uint256"
  }, {
    "name": "userData",
    "type": "bytes"
  }],
  "name": "send",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "operator",
    "type": "address"
  }],
  "name": "authorizeOperator",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "operator",
    "type": "address"
  }],
  "name": "revokeOperator",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "operator",
    "type": "address"
  }, {
    "name": "tokenHolder",
    "type": "address"
  }],
  "name": "isOperatorFor",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "from",
    "type": "address"
  }, {
    "name": "to",
    "type": "address"
  }, {
    "name": "amount",
    "type": "uint256"
  }, {
    "name": "userData",
    "type": "bytes"
  }, {
    "name": "operatorData",
    "type": "bytes"
  }],
  "name": "operatorSend",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}];
var ERC777TokensRecipient_proto_abi = [{
  "constant": false,
  "inputs": [{
    "name": "operator",
    "type": "address"
  }, {
    "name": "from",
    "type": "address"
  }, {
    "name": "to",
    "type": "address"
  }, {
    "name": "amount",
    "type": "uint256"
  }, {
    "name": "userData",
    "type": "bytes"
  }, {
    "name": "operatorData",
    "type": "bytes"
  }],
  "name": "tokensReceived",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}];
var ERC777TokensSender_proto_abi = [{
  "constant": false,
  "inputs": [{
    "name": "operator",
    "type": "address"
  }, {
    "name": "from",
    "type": "address"
  }, {
    "name": "to",
    "type": "address"
  }, {
    "name": "amount",
    "type": "uint256"
  }, {
    "name": "userData",
    "type": "bytes"
  }, {
    "name": "operatorData",
    "type": "bytes"
  }],
  "name": "tokensToSend",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}];
var ERC820Client_abi = [{
  "inputs": [{
    "name": "erc820_addr",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor"
}];
var ERC820ImplementerInterface_abi = [{
  "constant": true,
  "inputs": [{
    "name": "interfaceHash",
    "type": "bytes32"
  }, {
    "name": "addr",
    "type": "address"
  }],
  "name": "canImplementInterfaceForAddress",
  "outputs": [{
    "name": "",
    "type": "bytes32"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}];
var ERC820Registry_abi = [{
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "addr",
    "type": "address"
  }, {
    "indexed": true,
    "name": "interfaceHash",
    "type": "bytes32"
  }, {
    "indexed": true,
    "name": "implementer",
    "type": "address"
  }],
  "name": "InterfaceImplementerSet",
  "type": "event",
  "signature": "0x93baa6efbd2244243bfee6ce4cfdd1d04fc4c0e9a786abd3a41313bd352db153"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "addr",
    "type": "address"
  }, {
    "indexed": true,
    "name": "newManager",
    "type": "address"
  }],
  "name": "ManagerChanged",
  "type": "event",
  "signature": "0x605c2dbf762e5f7d60a546d42e7205dcb1b011ebc62a61736a57c9089d3a4350"
}, {
  "constant": true,
  "inputs": [{
    "name": "_addr",
    "type": "address"
  }, {
    "name": "_interfaceHash",
    "type": "bytes32"
  }],
  "name": "getInterfaceImplementer",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0xaabbb8ca"
}, {
  "constant": false,
  "inputs": [{
    "name": "_addr",
    "type": "address"
  }, {
    "name": "_interfaceHash",
    "type": "bytes32"
  }, {
    "name": "_implementer",
    "type": "address"
  }],
  "name": "setInterfaceImplementer",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x29965a1d"
}, {
  "constant": false,
  "inputs": [{
    "name": "_addr",
    "type": "address"
  }, {
    "name": "_newManager",
    "type": "address"
  }],
  "name": "setManager",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x5df8122f"
}, {
  "constant": true,
  "inputs": [{
    "name": "_addr",
    "type": "address"
  }],
  "name": "getManager",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x3d584063"
}, {
  "constant": true,
  "inputs": [{
    "name": "_interfaceName",
    "type": "string"
  }],
  "name": "interfaceHash",
  "outputs": [{
    "name": "",
    "type": "bytes32"
  }],
  "payable": false,
  "stateMutability": "pure",
  "type": "function",
  "signature": "0x65ba36c1"
}, {
  "constant": false,
  "inputs": [{
    "name": "_contract",
    "type": "address"
  }, {
    "name": "_interfaceId",
    "type": "bytes4"
  }],
  "name": "updateERC165Cache",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0xa41e7d51"
}, {
  "constant": true,
  "inputs": [{
    "name": "_contract",
    "type": "address"
  }, {
    "name": "_interfaceId",
    "type": "bytes4"
  }],
  "name": "implementsERC165Interface",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0xf712f3e8"
}, {
  "constant": true,
  "inputs": [{
    "name": "_contract",
    "type": "address"
  }, {
    "name": "_interfaceId",
    "type": "bytes4"
  }],
  "name": "implementsERC165InterfaceNoCache",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0xb7056765"
}];
var ERC820Registry_address = "0x6b7A01be9d082cb3d4Ef9D0ed2C215598CaBA1Cb";
var ERC820Registry_iface_abi = [{
  "constant": false,
  "inputs": [{
    "name": "_addr",
    "type": "address"
  }, {
    "name": "_interfaceHash",
    "type": "bytes32"
  }, {
    "name": "_implementer",
    "type": "address"
  }],
  "name": "setInterfaceImplementer",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "_addr",
    "type": "address"
  }, {
    "name": "_interfaceHash",
    "type": "bytes32"
  }],
  "name": "getInterfaceImplementer",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_addr",
    "type": "address"
  }, {
    "name": "_newManager",
    "type": "address"
  }],
  "name": "setManager",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "_addr",
    "type": "address"
  }],
  "name": "getManager",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}];
var Escrow_abi = [{
  "constant": false,
  "inputs": [{
    "name": "recipient",
    "type": "address"
  }],
  "name": "transferPrimary",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "primary",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "payee",
    "type": "address"
  }, {
    "indexed": false,
    "name": "weiAmount",
    "type": "uint256"
  }],
  "name": "Deposited",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "payee",
    "type": "address"
  }, {
    "indexed": false,
    "name": "weiAmount",
    "type": "uint256"
  }],
  "name": "Withdrawn",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": false,
    "name": "recipient",
    "type": "address"
  }],
  "name": "PrimaryTransferred",
  "type": "event"
}, {
  "constant": true,
  "inputs": [{
    "name": "payee",
    "type": "address"
  }],
  "name": "depositsOf",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "payee",
    "type": "address"
  }],
  "name": "deposit",
  "outputs": [],
  "payable": true,
  "stateMutability": "payable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "payee",
    "type": "address"
  }],
  "name": "withdraw",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}];
var Eth_Price_Oracle_iface_abi = [{
  "constant": true,
  "inputs": [],
  "name": "get_eth_price",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }, {
    "name": "",
    "type": "uint256"
  }, {
    "name": "",
    "type": "string"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}];
var Eth_price_Oracle_abi = [{
  "constant": false,
  "inputs": [],
  "name": "renounceOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x715018a6"
}, {
  "constant": true,
  "inputs": [],
  "name": "_block",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x83ad9ada"
}, {
  "constant": true,
  "inputs": [],
  "name": "owner",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x8da5cb5b"
}, {
  "constant": true,
  "inputs": [],
  "name": "isOwner",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x8f32d59b"
}, {
  "constant": false,
  "inputs": [{
    "name": "newOwner",
    "type": "address"
  }],
  "name": "transferOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0xf2fde38b"
}, {
  "inputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor",
  "signature": "constructor"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": false,
    "name": "old_url",
    "type": "string"
  }, {
    "indexed": false,
    "name": "new_url",
    "type": "string"
  }],
  "name": "NEW_URL_SET",
  "type": "event",
  "signature": "0x3c7c4274712125e7b0b8813ad8b2b72c9e7d81c5029df741aa8dba6335682bee"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": false,
    "name": "price",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "price_timestamp",
    "type": "uint256"
  }],
  "name": "NEW_ETH_PRICE",
  "type": "event",
  "signature": "0x85cc2eb6bb4a86ba50c8a6e951f178892950dbf2c37eda26fef47b723fc792d3"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "previousOwner",
    "type": "address"
  }, {
    "indexed": true,
    "name": "newOwner",
    "type": "address"
  }],
  "name": "OwnershipTransferred",
  "type": "event",
  "signature": "0x8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e0"
}, {
  "constant": false,
  "inputs": [{
    "name": "_new_url",
    "type": "string"
  }],
  "name": "set_url",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x42cec54b"
}, {
  "constant": false,
  "inputs": [{
    "name": "_new_price",
    "type": "uint256"
  }],
  "name": "set_price",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x28bf794d"
}, {
  "constant": true,
  "inputs": [],
  "name": "get_eth_price",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }, {
    "name": "",
    "type": "uint256"
  }, {
    "name": "",
    "type": "string"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0xb7ea88cc"
}];
var Eth_price_Oracle_address = "0x1b1f755C9dE75afe87f7cED03Ea2AA7D74BD5d44";
var ExampleClient_abi = [{
  "inputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor"
}, {
  "constant": false,
  "inputs": [],
  "name": "delegateManager",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}];
var ExampleImplementer_abi = [{
  "constant": true,
  "inputs": [{
    "name": "interfaceHash",
    "type": "bytes32"
  }, {
    "name": "addr",
    "type": "address"
  }],
  "name": "canImplementInterfaceForAddress",
  "outputs": [{
    "name": "",
    "type": "bytes32"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}];
var ExampleTokensRecipient_abi = [{
  "inputs": [{
    "name": "_setInterface",
    "type": "bool"
  }, {
    "name": "_preventTokenReceived",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor"
}, {
  "constant": false,
  "inputs": [{
    "name": "operator",
    "type": "address"
  }, {
    "name": "from",
    "type": "address"
  }, {
    "name": "to",
    "type": "address"
  }, {
    "name": "amount",
    "type": "uint256"
  }, {
    "name": "userData",
    "type": "bytes"
  }, {
    "name": "operatorData",
    "type": "bytes"
  }],
  "name": "tokensReceived",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "interfaceHash",
    "type": "bytes32"
  }, {
    "name": "addr",
    "type": "address"
  }],
  "name": "canImplementInterfaceForAddress",
  "outputs": [{
    "name": "",
    "type": "bytes32"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "addr",
    "type": "address"
  }, {
    "name": "interfaceHash",
    "type": "bytes32"
  }],
  "name": "canImplementInterfaceForAddress",
  "outputs": [{
    "name": "",
    "type": "bytes32"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}];
var FinalizableCrowdsale_abi = [{
  "constant": false,
  "inputs": [],
  "name": "end_campaign",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "hasClosed",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "isOpen",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "closingTime",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "wallet",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "stable_tokens_raised",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "renounceOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "_della_stable_token_address",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "owner",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "isOwner",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "openingTime",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "time_limit",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "newOwner",
    "type": "address"
  }],
  "name": "transferOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "token",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "inputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor"
}, {
  "payable": true,
  "stateMutability": "payable",
  "type": "fallback"
}, {
  "anonymous": false,
  "inputs": [],
  "name": "CrowdsaleFinalized",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": false,
    "name": "msg_sender",
    "type": "address"
  }, {
    "indexed": false,
    "name": "time",
    "type": "uint256"
  }],
  "name": "Forced_Campaign_Closed",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "previousOwner",
    "type": "address"
  }, {
    "indexed": true,
    "name": "newOwner",
    "type": "address"
  }],
  "name": "OwnershipTransferred",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "purchaser",
    "type": "address"
  }, {
    "indexed": true,
    "name": "beneficiary",
    "type": "address"
  }, {
    "indexed": false,
    "name": "value",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "amount",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "refund_amount",
    "type": "uint256"
  }],
  "name": "TokensPurchased",
  "type": "event"
}, {
  "constant": true,
  "inputs": [],
  "name": "finalized",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "finalize",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}];
var Homer_abi = [{
  "constant": true,
  "inputs": [{
    "name": "interfaceID",
    "type": "bytes4"
  }],
  "name": "supportsInterface",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "is2D",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "skinColor",
  "outputs": [{
    "name": "",
    "type": "string"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}];
var IndividuallyCappedCrowdsale_abi = [{
  "constant": true,
  "inputs": [{
    "name": "account",
    "type": "address"
  }],
  "name": "isCapper",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "wallet",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "stable_tokens_raised",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "renounceCapper",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "_della_stable_token_address",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "account",
    "type": "address"
  }],
  "name": "addCapper",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "token",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "payable": true,
  "stateMutability": "payable",
  "type": "fallback"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "account",
    "type": "address"
  }],
  "name": "CapperAdded",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "account",
    "type": "address"
  }],
  "name": "CapperRemoved",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "purchaser",
    "type": "address"
  }, {
    "indexed": true,
    "name": "beneficiary",
    "type": "address"
  }, {
    "indexed": false,
    "name": "value",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "amount",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "refund_amount",
    "type": "uint256"
  }],
  "name": "TokensPurchased",
  "type": "event"
}, {
  "constant": false,
  "inputs": [{
    "name": "beneficiary",
    "type": "address"
  }, {
    "name": "cap",
    "type": "uint256"
  }],
  "name": "setCap",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "beneficiary",
    "type": "address"
  }],
  "name": "getCap",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "beneficiary",
    "type": "address"
  }],
  "name": "getContribution",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}];
var KindMath_abi = [];
var LegacyCBNoReturn_abi = [{
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "fallback"
}];
var LegacyCBReturnFalse_abi = [{
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "fallback"
}];
var LegacyCBReturnTrue_abi = [{
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "fallback"
}];
var LegacyNoCB_abi = [];
var Lisa_abi = [{
  "constant": true,
  "inputs": [{
    "name": "interfaceID",
    "type": "bytes4"
  }],
  "name": "supportsInterface",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "inputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor"
}, {
  "constant": false,
  "inputs": [],
  "name": "is2D",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "skinColor",
  "outputs": [{
    "name": "",
    "type": "string"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}];
var Math_abi = [];
var Migrations_abi = [{
  "constant": true,
  "inputs": [],
  "name": "last_completed_migration",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x445df0ac"
}, {
  "constant": true,
  "inputs": [],
  "name": "owner",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function",
  "signature": "0x8da5cb5b"
}, {
  "inputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor",
  "signature": "constructor"
}, {
  "constant": false,
  "inputs": [{
    "name": "completed",
    "type": "uint256"
  }],
  "name": "setCompleted",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0xfdacd576"
}, {
  "constant": false,
  "inputs": [{
    "name": "new_address",
    "type": "address"
  }],
  "name": "upgrade",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0x0900f010"
}];
var Migrations_address = "0xA26c370e4B409E7458a141BAD52865cAf9B43CdA";
var MinterRole_abi = [{
  "inputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "account",
    "type": "address"
  }],
  "name": "MinterAdded",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "account",
    "type": "address"
  }],
  "name": "MinterRemoved",
  "type": "event"
}, {
  "constant": true,
  "inputs": [{
    "name": "account",
    "type": "address"
  }],
  "name": "isMinter",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "account",
    "type": "address"
  }],
  "name": "addMinter",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "renounceMinter",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}];
var Ownable_abi = [{
  "inputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "previousOwner",
    "type": "address"
  }, {
    "indexed": true,
    "name": "newOwner",
    "type": "address"
  }],
  "name": "OwnershipTransferred",
  "type": "event"
}, {
  "constant": true,
  "inputs": [],
  "name": "owner",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "isOwner",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "renounceOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "newOwner",
    "type": "address"
  }],
  "name": "transferOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}];
var PauserRole_abi = [{
  "inputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "account",
    "type": "address"
  }],
  "name": "PauserAdded",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "account",
    "type": "address"
  }],
  "name": "PauserRemoved",
  "type": "event"
}, {
  "constant": true,
  "inputs": [{
    "name": "account",
    "type": "address"
  }],
  "name": "isPauser",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "account",
    "type": "address"
  }],
  "name": "addPauser",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "renouncePauser",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}];
var ReentrancyGuard_abi = [{
  "inputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor"
}];
var RefundEscrow_abi = [{
  "constant": false,
  "inputs": [{
    "name": "recipient",
    "type": "address"
  }],
  "name": "transferPrimary",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "payee",
    "type": "address"
  }],
  "name": "withdraw",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "primary",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "payee",
    "type": "address"
  }],
  "name": "depositsOf",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "inputs": [{
    "name": "beneficiary",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor"
}, {
  "anonymous": false,
  "inputs": [],
  "name": "RefundsClosed",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [],
  "name": "RefundsEnabled",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "payee",
    "type": "address"
  }, {
    "indexed": false,
    "name": "weiAmount",
    "type": "uint256"
  }],
  "name": "Deposited",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "payee",
    "type": "address"
  }, {
    "indexed": false,
    "name": "weiAmount",
    "type": "uint256"
  }],
  "name": "Withdrawn",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": false,
    "name": "recipient",
    "type": "address"
  }],
  "name": "PrimaryTransferred",
  "type": "event"
}, {
  "constant": true,
  "inputs": [],
  "name": "state",
  "outputs": [{
    "name": "",
    "type": "uint8"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "beneficiary",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "refundee",
    "type": "address"
  }],
  "name": "deposit",
  "outputs": [],
  "payable": true,
  "stateMutability": "payable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "close",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "enableRefunds",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "beneficiaryWithdraw",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "",
    "type": "address"
  }],
  "name": "withdrawalAllowed",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}];
var RefundableCrowdsale_abi = [{
  "constant": false,
  "inputs": [],
  "name": "end_campaign",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "hasClosed",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "isOpen",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "closingTime",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "finalize",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "wallet",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "stable_tokens_raised",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "renounceOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "_della_stable_token_address",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "owner",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "isOwner",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "finalized",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "openingTime",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "time_limit",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "newOwner",
    "type": "address"
  }],
  "name": "transferOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "token",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "inputs": [{
    "name": "goal",
    "type": "uint256"
  }, {
    "name": "wallet",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor"
}, {
  "payable": true,
  "stateMutability": "payable",
  "type": "fallback"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "_goal",
    "type": "uint256"
  }, {
    "indexed": true,
    "name": "_stable_tokens_raised",
    "type": "uint256"
  }, {
    "indexed": true,
    "name": "_diff",
    "type": "uint256"
  }],
  "name": "Not_yet",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [],
  "name": "CrowdsaleFinalized",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": false,
    "name": "msg_sender",
    "type": "address"
  }, {
    "indexed": false,
    "name": "time",
    "type": "uint256"
  }],
  "name": "Forced_Campaign_Closed",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "previousOwner",
    "type": "address"
  }, {
    "indexed": true,
    "name": "newOwner",
    "type": "address"
  }],
  "name": "OwnershipTransferred",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "purchaser",
    "type": "address"
  }, {
    "indexed": true,
    "name": "beneficiary",
    "type": "address"
  }, {
    "indexed": false,
    "name": "value",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "amount",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "refund_amount",
    "type": "uint256"
  }],
  "name": "TokensPurchased",
  "type": "event"
}, {
  "constant": true,
  "inputs": [],
  "name": "goal",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "beneficiary",
    "type": "address"
  }],
  "name": "claimRefund",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "goalReached",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "escrow_address",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}];
var Roles_abi = [];
var SafeMath_abi = [];
var Secondary_abi = [{
  "inputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": false,
    "name": "recipient",
    "type": "address"
  }],
  "name": "PrimaryTransferred",
  "type": "event"
}, {
  "constant": true,
  "inputs": [],
  "name": "primary",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "recipient",
    "type": "address"
  }],
  "name": "transferPrimary",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}];
var SignerRole_abi = [{
  "inputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "account",
    "type": "address"
  }],
  "name": "SignerAdded",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "account",
    "type": "address"
  }],
  "name": "SignerRemoved",
  "type": "event"
}, {
  "constant": true,
  "inputs": [{
    "name": "account",
    "type": "address"
  }],
  "name": "isSigner",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "account",
    "type": "address"
  }],
  "name": "addSigner",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "renounceSigner",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}];
var Simpson_abi = [{
  "constant": false,
  "inputs": [],
  "name": "is2D",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "skinColor",
  "outputs": [{
    "name": "",
    "type": "string"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}];
var TimedCrowdsale_abi = [{
  "constant": true,
  "inputs": [],
  "name": "wallet",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "stable_tokens_raised",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "renounceOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "_della_stable_token_address",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "owner",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "isOwner",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "newOwner",
    "type": "address"
  }],
  "name": "transferOwnership",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "token",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "inputs": [{
    "name": "time_limit",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor"
}, {
  "payable": true,
  "stateMutability": "payable",
  "type": "fallback"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": false,
    "name": "msg_sender",
    "type": "address"
  }, {
    "indexed": false,
    "name": "time",
    "type": "uint256"
  }],
  "name": "Forced_Campaign_Closed",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "previousOwner",
    "type": "address"
  }, {
    "indexed": true,
    "name": "newOwner",
    "type": "address"
  }],
  "name": "OwnershipTransferred",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "purchaser",
    "type": "address"
  }, {
    "indexed": true,
    "name": "beneficiary",
    "type": "address"
  }, {
    "indexed": false,
    "name": "value",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "amount",
    "type": "uint256"
  }, {
    "indexed": false,
    "name": "refund_amount",
    "type": "uint256"
  }],
  "name": "TokensPurchased",
  "type": "event"
}, {
  "constant": false,
  "inputs": [],
  "name": "end_campaign",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "openingTime",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "closingTime",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "time_limit",
  "outputs": [{
    "name": "",
    "type": "uint256"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "isOpen",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [],
  "name": "hasClosed",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}];
var Token_Creator_abi = [{
  "inputs": [{
    "name": "deployer_address",
    "type": "address"
  }, {
    "name": "Della_address",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor",
  "signature": "constructor"
}, {
  "constant": false,
  "inputs": [{
    "name": "_name",
    "type": "string"
  }, {
    "name": "_symbol",
    "type": "string"
  }, {
    "name": "_granularity",
    "type": "uint256"
  }, {
    "name": "ERC820Registry_Address",
    "type": "address"
  }],
  "name": "create_token",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function",
  "signature": "0xdc0f5107"
}];
var Token_Creator_address = "0x3CDCbc8Bc6a67Da8d02fc26C1ac68df1b7321156";
var Token_creator_iface_abi = [{
  "constant": false,
  "inputs": [{
    "name": "_name",
    "type": "string"
  }, {
    "name": "_symbol",
    "type": "string"
  }, {
    "name": "_granularity",
    "type": "uint256"
  }, {
    "name": "ERC820Registry_Address",
    "type": "address"
  }],
  "name": "create_token",
  "outputs": [{
    "name": "",
    "type": "address"
  }],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}];
var WhitelistAdminRole_abi = [{
  "inputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "constructor"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "account",
    "type": "address"
  }],
  "name": "WhitelistAdminAdded",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "account",
    "type": "address"
  }],
  "name": "WhitelistAdminRemoved",
  "type": "event"
}, {
  "constant": true,
  "inputs": [{
    "name": "account",
    "type": "address"
  }],
  "name": "isWhitelistAdmin",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "account",
    "type": "address"
  }],
  "name": "addWhitelistAdmin",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "renounceWhitelistAdmin",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}];
var WhitelistedRole_abi = [{
  "constant": false,
  "inputs": [],
  "name": "renounceWhitelistAdmin",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "account",
    "type": "address"
  }],
  "name": "addWhitelistAdmin",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "account",
    "type": "address"
  }],
  "name": "isWhitelistAdmin",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "account",
    "type": "address"
  }],
  "name": "WhitelistedAdded",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "account",
    "type": "address"
  }],
  "name": "WhitelistedRemoved",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "account",
    "type": "address"
  }],
  "name": "WhitelistAdminAdded",
  "type": "event"
}, {
  "anonymous": false,
  "inputs": [{
    "indexed": true,
    "name": "account",
    "type": "address"
  }],
  "name": "WhitelistAdminRemoved",
  "type": "event"
}, {
  "constant": true,
  "inputs": [{
    "name": "account",
    "type": "address"
  }],
  "name": "isWhitelisted",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "account",
    "type": "address"
  }],
  "name": "addWhitelisted",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "account",
    "type": "address"
  }],
  "name": "removeWhitelisted",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [],
  "name": "renounceWhitelisted",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}];
var _Della_abi = [{
  "constant": true,
  "inputs": [{
    "name": "user_address",
    "type": "address"
  }],
  "name": "is_authorized_investor",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "token_address",
    "type": "address"
  }, {
    "name": "_from",
    "type": "address"
  }],
  "name": "campaign_is_tradeable",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}, {
  "constant": true,
  "inputs": [{
    "name": "user_address",
    "type": "address"
  }],
  "name": "has_signed_terms_and_agreement",
  "outputs": [{
    "name": "",
    "type": "bool"
  }],
  "payable": false,
  "stateMutability": "view",
  "type": "function"
}];
var campaign_crowdsale_della_security_token_proto_abi = [{
  "constant": false,
  "inputs": [{
    "name": "to",
    "type": "address"
  }, {
    "name": "amount",
    "type": "uint256"
  }, {
    "name": "userData",
    "type": "bytes"
  }],
  "name": "send",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}];
var della1400_token_iface_abi = [{
  "constant": false,
  "inputs": [{
    "name": "_from",
    "type": "address"
  }, {
    "name": "_to",
    "type": "address"
  }, {
    "name": "_value",
    "type": "uint256"
  }, {
    "name": "_data",
    "type": "bytes"
  }, {
    "name": "_operatorData",
    "type": "bytes"
  }],
  "name": "controllerTransfer",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}, {
  "constant": false,
  "inputs": [{
    "name": "_name",
    "type": "bytes32"
  }, {
    "name": "_uri",
    "type": "string"
  }, {
    "name": "_documentHash",
    "type": "bytes32"
  }],
  "name": "setDocument",
  "outputs": [],
  "payable": false,
  "stateMutability": "nonpayable",
  "type": "function"
}];

/***/ }),
/* 10 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* unused harmony export categories */
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return home_styles; });
/* unused harmony export agreement_types */
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "b", function() { return retry; });
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1);
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__);


function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

//categories
var categories = ['completed', 'active', 'cancled', 'started', 'seeking support']; //home styles

var home_styles = ['New Construction', 'Older Home', "Duplex", // 'City',
// 'State',//search filters
// 'Zip',
'Single Family', 'Condominium', 'Townhome', 'Multi Family', 'Other']; //Shared equity agreement types

var agreement_types = ['long term', 'short term', 'force by-back', 'no buy-back'];
function retry(name, time, fn) {
  var count = 0;
  var try_again = setInterval(
  /*#__PURE__*/
  _asyncToGenerator(
  /*#__PURE__*/
  _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee() {
    var ran;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee$(_context) {
      while (1) {
        switch (_context.prev = _context.next) {
          case 0:
            // console.log(`Running ${name} count = ${count}`)
            if (count > 5) {
              // console.log(`Clearing retry interval for ${name}`)
              clearInterval(try_again);
            }

            _context.prev = 1;
            count++;
            _context.next = 5;
            return fn();

          case 5:
            ran = _context.sent;

            // console.log({ran})
            if (ran) {
              // console.log(`Clearing retry interval fpr ${name}`)
              clearInterval(try_again);
            }

            _context.next = 11;
            break;

          case 9:
            _context.prev = 9;
            _context.t0 = _context["catch"](1);

          case 11:
          case "end":
            return _context.stop();
        }
      }
    }, _callee, this, [[1, 9]]);
  })), time);
}

/***/ }),
/* 11 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "i", function() { return actionTypes; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "c", function() { return SET_MAIN_USER_CROWDSALE_IMGS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "g", function() { return UPDATE_TWO_FACTOR_AUTH; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "f", function() { return SET_USER_CROWDSALE; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "h", function() { return UPDATE_USER_PROFILE; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "d", function() { return SET_PROFILE_IMGS; });
/* unused harmony export SET_FIRST_NAME */
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SET_CSRF; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "e", function() { return SET_USER; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "b", function() { return SET_LOCALS; });
/* unused harmony export is_window */
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "j", function() { return initializeStore; });
/* harmony import */ var redux__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(13);
/* harmony import */ var redux__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(redux__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var redux_devtools_extension__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(20);
/* harmony import */ var redux_devtools_extension__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(redux_devtools_extension__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var redux_thunk__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(21);
/* harmony import */ var redux_thunk__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(redux_thunk__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react_redux_toastr__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(3);
/* harmony import */ var react_redux_toastr__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_redux_toastr__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _web3_reducers_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(6);
function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _nonIterableSpread(); }

function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance"); }

function _iterableToArray(iter) { if (Symbol.iterator in Object(iter) || Object.prototype.toString.call(iter) === "[object Arguments]") return Array.from(iter); }

function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) { for (var i = 0, arr2 = new Array(arr.length); i < arr.length; i++) { arr2[i] = arr[i]; } return arr2; } }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; var ownKeys = Object.keys(source); if (typeof Object.getOwnPropertySymbols === 'function') { ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function (sym) { return Object.getOwnPropertyDescriptor(source, sym).enumerable; })); } ownKeys.forEach(function (key) { _defineProperty(target, key, source[key]); }); } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }






var InitialState = {
  two_factor_auth: {
    //two_factor_auth
    current_eth_price: '',
    balance: 0,
    //if not already present....
    transaction_processing: false,
    verifying_wallet_password: false,
    incorrect_wallet_password: false,
    two_factor_auth: {
      second_transaction_gas_estimate: 0,
      user_id: "",
      gas_estimate: 21000,
      wallet_password: "",
      gas_price: 8,
      median_time: 30,
      transaction_type: "",
      to: "",
      from: "",
      value: 0,
      fn_data: {
        fn: "",
        args: []
      }
    }
  },
  csrf: "",
  user: {},
  locals: {},
  crowdsales: {
    user_crowdsale: {},
    crowdsales: []
  }
};
var actionTypes = {
  SET_CSRF: "SET_CSRF",
  SET_USER: "SET_USER",
  SET_LOCALS: "SET_LOCALS",
  SET_FIRST_NAME: "SET_FIRST_NAME" // IS_WINDOW: 'IS_WINDOW',
  // INCREMENT: 'INCREMENT',
  // DECREMENT: 'DECREMENT',
  // RESET: 'RESET'

};

var two_factor_auth_reducer = function two_factor_auth_reducer() {
  var state = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var action = arguments.length > 1 ? arguments[1] : undefined;

  switch (action.type) {
    case "UPDATE_TWO_FACTOR_AUTH":
      return _objectSpread({}, state, _defineProperty({}, action.key, action.value));

    default:
      return state;
  }
};

var initial_crowdsale_state = {
  user_crowdsale: {
    crowdsale_youtube_link: ''
  },
  crowdsales: []
};

var crowdsale_reducer = function crowdsale_reducer() {
  var state = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var action = arguments.length > 1 ? arguments[1] : undefined;

  switch (action.type) {
    // case "UPDATE_CROWDSALE_VIEW_DATA":
    //   return{
    //     ...state, campaign_view_data
    //   }
    case "SET_MAIN_USER_CROWDSALE_IMGS":
      return _objectSpread({}, state, {
        user_crowdsale: _objectSpread({}, state.user_crowdsale, {
          main_crowdsale_img: action.img
        })
      });

    case "UPDATE_CROWDSALE":
      // console.log(state);
      console.log("UPDATE_CROWDSALE"); // console.log(action);
      // return state

      return _objectSpread({}, state, {
        user_crowdsale: _objectSpread({}, state.user_crowdsale, _defineProperty({}, action.key, action.value))
      });

    case "SET_CROWDSALE_PHOTOS":
      console.log(action.photos_array);
      return _objectSpread({}, state, {
        user_crowdsale: _objectSpread({}, state.user_crowdsale, {
          photos: _toConsumableArray(action.photos_array)
        })
      });

    case "SET_CROWDSALES":
      return _objectSpread({}, state, {
        crowdsales: action.crowdsales
      });

    case "SET_USER_CROWDSALE":
      console.log("SET_USER_CROWDSALE");
      console.log(action.user_crowdsale);
      console.log(state);
      return _objectSpread({}, state, {
        user_crowdsale: _objectSpread({}, action.user_crowdsale)
      });

    default:
      return state;
  }
};

var user_reducer = function user_reducer() {
  var state = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var action = arguments.length > 1 ? arguments[1] : undefined;

  switch (action.type) {
    case "ADD_PUBLIC_ACCOUNT_ADDRESS":
      return _objectSpread({}, state, {
        user: _objectSpread({}, state.user, {
          wallet_address: action.new_account
        })
      });

    case "UPDATE_USER_PROFILE":
      // console.log(state);
      console.log("UPDATE_USER_PROFILE"); // console.log(action);
      // return state

      return _objectSpread({}, state, {
        user: _objectSpread({}, state.user, _defineProperty({}, action.key, action.value))
      });

    /* Sets an array of profile imgs */

    case "SET_PROFILE_IMGS":
      return _objectSpread({}, state, {
        user: _objectSpread({}, state.user, {
          profile_imgs: action.img_array
        })
      });
    // case 'SET_PROFILE_IMGS':
    // return{...state,
    //   user:{
    //     ...state.user,
    //     primary_email:action.img_array
    //   }
    // }

    /* Initialize edit email verification */
    // case 'SET_PROFILE_IMGS':
    // return{...state,
    //   user:{
    //     ...state.user,
    //     profile_imgs:action.img_array
    //   }
    // }

    case "UPDATE_USER_CURRENT_ADDRESS":
      return _objectSpread({}, state, {
        user: _objectSpread({}, state.user, {
          current_address: _objectSpread({}, state.user.current_address, {
            formatted_address: action.value
          })
        })
      });

    case actionTypes.SET_USER:
      console.log("Setting user ACTION"); // console.log(action.user);

      return _objectSpread({}, state, {
        user: action.user
      });

    default:
      return state;
  }
};

var locals_reducer = function locals_reducer() {
  var state = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var action = arguments.length > 1 ? arguments[1] : undefined;

  switch (action.type) {
    case "SET_LOCALS":
      return _objectSpread({}, state, {
        locals: action.locals
      });

    case "UPDATE_LOCALS":
      return _objectSpread({}, state, _defineProperty({}, action.key, action.value));

    default:
      return state;
  }
};

var csrf_reducer = function csrf_reducer() {
  var state = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "";
  var action = arguments.length > 1 ? arguments[1] : undefined;

  switch (action.type) {
    case "SET_CSRF":
      return {
        csrf: action.csrf
      };

    default:
      return state;
  }
}; // REDUCERS
// const app_reducer = (state={}, action) => {
//   switch (action.type) {
//     // case actionTypes.SET_LOCALS:
//     //   return {...state,
//     //     locals: action.locals
//     //   }
//     // case actionTypes.SET_CSRF:
//     //   return {...state,
//     //     csrf: action.csrf
//     //   }
//     case actionTypes.SET_USER:
//       return {...state,
//         user: action.user
//       }
// default: return state
//   }
// }


var reducers = {
  two_factor_auth: two_factor_auth_reducer,
  crowdsales: crowdsale_reducer,
  toastr: react_redux_toastr__WEBPACK_IMPORTED_MODULE_3__["reducer"],
  user: user_reducer,
  csrf: csrf_reducer,
  locals: locals_reducer,
  web3: _web3_reducers_js__WEBPACK_IMPORTED_MODULE_4__[/* default */ "c"] || undefined
};
var combined_reducers = Object(redux__WEBPACK_IMPORTED_MODULE_0__["combineReducers"])(reducers); // ACTIONS

var SET_MAIN_USER_CROWDSALE_IMGS = function SET_MAIN_USER_CROWDSALE_IMGS(img) {
  return function (dispatch) {
    console.log("SET_MAIN_USER_CROWDSALE_IMGS"); // console.log(img_array);

    return dispatch({
      type: "SET_MAIN_USER_CROWDSALE_IMGS",
      img: img
    });
  };
};
var UPDATE_TWO_FACTOR_AUTH = function UPDATE_TWO_FACTOR_AUTH(_ref) {
  var key = _ref.key,
      value = _ref.value;
  return function (dispatch) {
    var type = "UPDATE_TWO_FACTOR_AUTH";
    return dispatch({
      type: type,
      key: key,
      value: value
    });
  };
};
var SET_USER_CROWDSALE = function SET_USER_CROWDSALE(user_crowdsale) {
  return function (dispatch) {
    console.log(user_crowdsale);
    var type = "SET_USER_CROWDSALE";
    return dispatch({
      type: type,
      user_crowdsale: user_crowdsale
    });
  };
};
var UPDATE_USER_PROFILE = function UPDATE_USER_PROFILE(_ref2) {
  var key = _ref2.key,
      value = _ref2.value;
  return function (dispatch) {
    var type = "UPDATE_USER_PROFILE";
    return dispatch({
      type: type,
      key: key,
      value: value
    });
  };
};
var SET_PROFILE_IMGS = function SET_PROFILE_IMGS(img_array) {
  return function (dispatch) {
    console.log("SET_PROFILE_IMGS"); // console.log(img_array);

    return dispatch({
      type: "SET_PROFILE_IMGS",
      img_array: img_array
    });
  };
};
var SET_FIRST_NAME = function SET_FIRST_NAME(firstname) {
  return function (dispatch) {
    console.log("firstname ACTION"); // console.log(firstname)

    return dispatch({
      type: actionTypes.SET_FIRST_NAME,
      firstname: firstname
    });
  };
};
var SET_CSRF = function SET_CSRF(csrf) {
  return function (dispatch) {
    console.log("csrf ACTION"); // logger.log(csrf)

    return dispatch({
      type: actionTypes.SET_CSRF,
      csrf: csrf
    });
  };
};
var SET_USER = function SET_USER(user) {
  return function (dispatch) {
    console.log("user ACTION"); // logger.log(user.primary_email)

    return dispatch({
      type: actionTypes.SET_USER,
      user: user
    });
  };
};
var SET_LOCALS = function SET_LOCALS(locals) {
  return function (dispatch) {
    console.log("locals ACTION"); // logger.log(locals)

    return dispatch({
      type: actionTypes.SET_LOCALS,
      locals: locals
    });
  };
};
var is_window = function is_window() {
  return function (dispatch) {
    // console.log('is_window? ACTION')
    return dispatch({
      type: actionTypes.IS_WINDOW
    });
  };
};
function initializeStore() {
  var initialState = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : InitialState;
  return Object(redux__WEBPACK_IMPORTED_MODULE_0__["createStore"])(combined_reducers, initialState, Object(redux_devtools_extension__WEBPACK_IMPORTED_MODULE_1__["composeWithDevTools"])(Object(redux__WEBPACK_IMPORTED_MODULE_0__["applyMiddleware"])(redux_thunk__WEBPACK_IMPORTED_MODULE_2___default.a)));
}

/***/ }),
/* 12 */
/***/ (function(module, exports) {

module.exports = require("styled-jsx/style");

/***/ }),
/* 13 */
/***/ (function(module, exports) {

module.exports = require("redux");

/***/ }),
/* 14 */
/***/ (function(module, exports) {

module.exports = require("jquery");

/***/ }),
/* 15 */
/***/ (function(module, exports) {

module.exports = require("next/head");

/***/ }),
/* 16 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "c", function() { return send_dst_tokens; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "b", function() { return dst_balance_of; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return buy_della_stable_tokens; });
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1);
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _contract_abi_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(9);
/* harmony import */ var _transaction_helper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(17);
/* harmony import */ var _redux_web3_reducers_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(6);


function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }



 // import {set_dst_balance} from '../../redux/web3_reducers.js'

function send_dst_tokens(_x) {
  return _send_dst_tokens.apply(this, arguments);
}

function _send_dst_tokens() {
  _send_dst_tokens = _asyncToGenerator(
  /*#__PURE__*/
  _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee(_ref) {
    var to, amount, props, onReceipt, web3, Della_Stable_Token, dispatch, campaign_view_data, TOTAL_RATE, total_dst_tokens_to_send, resp;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee$(_context) {
      while (1) {
        switch (_context.prev = _context.next) {
          case 0:
            to = _ref.to, amount = _ref.amount, props = _ref.props, onReceipt = _ref.onReceipt;
            web3 = props.web3.web3;
            Della_Stable_Token = _make_token_contract(web3);
            dispatch = props.dispatch, campaign_view_data = props.campaign_view_data;
            TOTAL_RATE = campaign_view_data.TOTAL_RATE;
            total_dst_tokens_to_send = web3.utils.toWei((amount * TOTAL_RATE).toString(), 'ether');
            console.log({
              total_dst_tokens_to_send: total_dst_tokens_to_send
            });
            _context.next = 9;
            return Object(_transaction_helper_js__WEBPACK_IMPORTED_MODULE_2__[/* run_transaction */ "a"])({
              to: _contract_abi_js__WEBPACK_IMPORTED_MODULE_1__[/* Della_Stable_Token_address */ "c"],
              fn: Della_Stable_Token.methods.send(to, total_dst_tokens_to_send, web3.utils.utf8ToHex("Purchasing Campaign Security Token")),
              value: 0,
              props: props,
              onReceipt: onReceipt
            });

          case 9:
            resp = _context.sent;

          case 10:
          case "end":
            return _context.stop();
        }
      }
    }, _callee, this);
  }));
  return _send_dst_tokens.apply(this, arguments);
}

function dst_balance_of(_x2, _x3, _x4) {
  return _dst_balance_of.apply(this, arguments);
}

function _dst_balance_of() {
  _dst_balance_of = _asyncToGenerator(
  /*#__PURE__*/
  _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee2(dispatch, web3, address) {
    var token, balance;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee2$(_context2) {
      while (1) {
        switch (_context2.prev = _context2.next) {
          case 0:
            // console.log({token_address, address})
            token = _make_token_contract(web3);
            _context2.prev = 1;
            console.log("Get DST balance of ".concat(address));
            _context2.next = 5;
            return token.methods.balanceOf(address).call();

          case 5:
            balance = _context2.sent;
            console.log({
              balance: balance
            });
            dispatch({
              type: "DST_BALANCE",
              address: address,
              balance: balance
            });
            return _context2.abrupt("return", balance);

          case 11:
            _context2.prev = 11;
            _context2.t0 = _context2["catch"](1);
            return _context2.abrupt("return", _context2.t0);

          case 14:
          case "end":
            return _context2.stop();
        }
      }
    }, _callee2, this, [[1, 11]]);
  }));
  return _dst_balance_of.apply(this, arguments);
}

function buy_della_stable_tokens(_x5, _x6) {
  return _buy_della_stable_tokens.apply(this, arguments);
}

function _buy_della_stable_tokens() {
  _buy_della_stable_tokens = _asyncToGenerator(
  /*#__PURE__*/
  _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee3(props, eth_val) {
    var web3, address, weiValue, Della_Stable_Token, resp;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee3$(_context3) {
      while (1) {
        switch (_context3.prev = _context3.next) {
          case 0:
            if (!(eth_val.toString() == 'NaN')) {
              _context3.next = 2;
              break;
            }

            return _context3.abrupt("return", console.log(eth_val));

          case 2:
            web3 = props.web3.web3;
            address = web3.eth.defaultAccount;
            weiValue = web3.utils.toWei(eth_val.toString(), 'ether');
            _context3.next = 7;
            return _make_token_contract(web3);

          case 7:
            Della_Stable_Token = _context3.sent;
            console.log({
              weiValue: weiValue
            });
            console.log({
              address: address
            });
            _context3.next = 12;
            return Object(_transaction_helper_js__WEBPACK_IMPORTED_MODULE_2__[/* run_transaction */ "a"])({
              to: _contract_abi_js__WEBPACK_IMPORTED_MODULE_1__[/* Della_Stable_Token_address */ "c"],
              fn: Della_Stable_Token.methods.buy_DST(address, address),
              value: weiValue,
              props: props,
              // onTxHash:()=>update_wallet(address, props),
              onReceipt: function onReceipt() {
                return update_wallet(address, props);
              }
            });

          case 12:
            resp = _context3.sent;

          case 13:
          case "end":
            return _context3.stop();
        }
      }
    }, _callee3, this);
  }));
  return _buy_della_stable_tokens.apply(this, arguments);
}

function update_wallet(address, props) {
  var dispatch = props.dispatch;
  var web3 = props.web3;
  var selected_account = web3.selected_account;
  var wallet_index = selected_account.wallet_index;
  dst_balance_of(dispatch, web3.web3, address);
  dispatch(Object(_redux_web3_reducers_js__WEBPACK_IMPORTED_MODULE_3__[/* get_user_balance */ "e"])(web3.web3, address, wallet_index));
}

function _make_token_contract(web3) {
  return new web3.eth.Contract(_contract_abi_js__WEBPACK_IMPORTED_MODULE_1__[/* Della_Stable_Token_abi */ "b"], _contract_abi_js__WEBPACK_IMPORTED_MODULE_1__[/* Della_Stable_Token_address */ "c"]);
}

/***/ }),
/* 17 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return run_transaction; });
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1);
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _redux_store_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(11);
/* harmony import */ var react_redux_toastr__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(3);
/* harmony import */ var react_redux_toastr__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_redux_toastr__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(7);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_3__);


function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; var ownKeys = Object.keys(source); if (typeof Object.getOwnPropertySymbols === 'function') { ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function (sym) { return Object.getOwnPropertyDescriptor(source, sym).enumerable; })); } ownKeys.forEach(function (key) { _defineProperty(target, key, source[key]); }); } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }



 // import $ from "jquery";

function run_transaction(_x) {
  return _run_transaction.apply(this, arguments);
}

function _run_transaction() {
  _run_transaction = _asyncToGenerator(
  /*#__PURE__*/
  _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee4(_ref) {
    var props, fn, to, value, onReceipt, onTxHash, onError, web3_store, web3, selected_account, browser_wallet_unlocked, _csrf, dispatch, default_account, address_type, tx_data, gas, chainId, transaction_obj, transactionHash;

    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee4$(_context4) {
      while (1) {
        switch (_context4.prev = _context4.next) {
          case 0:
            props = _ref.props, fn = _ref.fn, to = _ref.to, value = _ref.value, onReceipt = _ref.onReceipt, onTxHash = _ref.onTxHash, onError = _ref.onError;
            web3_store = props.web3;
            web3 = web3_store.web3, selected_account = web3_store.selected_account, browser_wallet_unlocked = web3_store.browser_wallet_unlocked;
            _csrf = props.csrf;
            dispatch = props.dispatch;
            default_account = web3.eth.defaultAccount;
            console.log({
              default_account: default_account
            });
            console.log(default_account ? true : false);

            if (default_account) {
              _context4.next = 10;
              break;
            }

            return _context4.abrupt("return", react_redux_toastr__WEBPACK_IMPORTED_MODULE_2__["toastr"].error("Need to set an account"));

          case 10:
            address_type = selected_account.type;
            console.log(address_type == "BROWSER" && !browser_wallet_unlocked);

            if (!(address_type == "BROWSER" && !browser_wallet_unlocked)) {
              _context4.next = 15;
              break;
            }

            /* opwn modal to unlock wallet */
            $('#unlock_wallet_modal').modal('show');
            return _context4.abrupt("return");

          case 15:
            tx_data = {
              from: default_account,
              to: to,
              value: value,
              data: fn ? fn.encodeABI() : ''
            };
            /* 6043924 gas needed to deploy a campaign, this has been giving me errors */
            // nonce, //default is web3.eth.getTransactionCount().
            // chainId, // default will use web3.eth.net.getId().
            // to, //The recevier of the transaction, can be empty when deploying a contract.
            // data, //The call data of the transaction, can be empty for simple value transfers.
            // value, //The value of the transaction in wei.
            // gasPrice //default web3.eth.getGasPrice
            // console.log(tx_data)

            _context4.prev = 16;
            _context4.next = 19;
            return web3.eth.estimateGas(tx_data);

          case 19:
            gas = _context4.sent;
            console.log({
              gas: gas
            });
            tx_data.gas = Math.ceil(gas + gas * .05); //adding 5% to gas becauase deploy campaign needs it smh
            // tx_data.gas = gas;

            _context4.next = 24;
            return web3.eth.net.getId();

          case 24:
            chainId = _context4.sent;
            _context4.next = 27;
            return web3.eth.getGasPrice();

          case 27:
            tx_data.gasPrice = _context4.sent;
            _context4.next = 30;
            return web3.eth.getTransactionCount(default_account);

          case 30:
            tx_data.nonce = _context4.sent;
            tx_data.chainId = chainId;
            console.log(tx_data);
            transaction_obj = _objectSpread({}, tx_data);
            console.log({
              transaction_obj: transaction_obj
            }); // if(!web3.browser_wallet_unlocked) return toastr()

            fn.send(transaction_obj).on("transactionHash",
            /*#__PURE__*/
            function () {
              var _ref5 = _asyncToGenerator(
              /*#__PURE__*/
              _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee2(transactionHash) {
                return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee2$(_context2) {
                  while (1) {
                    switch (_context2.prev = _context2.next) {
                      case 0:
                        transactionHash = transactionHash;
                        console.log(transactionHash);
                        dispatch({
                          type: "WEB3_TRANSACTION_IN_PROGRESS",
                          flag: true
                        });
                        /* TODO possible push these to server, or save somewehre, local storage? */

                        _context2.next = 5;
                        return $.post("/add_transactionHash_to_account", {
                          transactionHash: transactionHash,
                          default_account: default_account,
                          _csrf: _csrf
                        });

                      case 5:
                        check_if_mined(transactionHash, web3);
                        if (onTxHash) onTxHash({
                          transactionHash: transactionHash
                        }); // console.log({resp})

                        /* Metamask will give me this hash, but not tell me when its mined */

                        /* Need to check if wallet type = metamask */

                        /* If it is, set interval to check for mined transaction hash */

                        /* TODO */

                      case 7:
                      case "end":
                        return _context2.stop();
                    }
                  }
                }, _callee2, this);
              }));

              return function (_x4) {
                return _ref5.apply(this, arguments);
              };
            }()).on("receipt",
            /*#__PURE__*/
            function () {
              var _ref6 = _asyncToGenerator(
              /*#__PURE__*/
              _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee3(receipt) {
                return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee3$(_context3) {
                  while (1) {
                    switch (_context3.prev = _context3.next) {
                      case 0:
                        dispatch({
                          type: "WEB3_TRANSACTION_IN_PROGRESS",
                          flag: false
                        });
                        console.log(receipt);
                        /* DECIDED NOT TO DO< BUT SAVING :P */
                        // var receipt = JSON.stringify(receipt)
                        // const resp = await $.post('/add_receipt_to_account', {
                        //   receipt, default_account, _csrf
                        // }, {dataType:'json'})
                        // console.log({resp})

                        update_ui_based_on_events({
                          receipt: receipt,
                          dispatch: dispatch,
                          _csrf: _csrf
                        });
                        /* TODO add a large switch statement  */

                        /* here to catch events and update UI accordingly */

                        if (onReceipt) onReceipt({
                          receipt: receipt
                        });

                      case 4:
                      case "end":
                        return _context3.stop();
                    }
                  }
                }, _callee3, this);
              }));

              return function (_x5) {
                return _ref6.apply(this, arguments);
              };
            }()).on("error", function (error) {
              dispatch({
                type: "WEB3_TRANSACTION_IN_PROGRESS",
                flag: false
              });
              /* No need to await, we dont care for response */
              // $.post('/add_failed_transactionHash_to_account', {
              //   transactionHash, default_account, _csrf
              // })

              if (error.message) react_redux_toastr__WEBPACK_IMPORTED_MODULE_2__["toastr"].error("".concat(error.message));else react_redux_toastr__WEBPACK_IMPORTED_MODULE_2__["toastr"].error("Sorry an error occured"); // console.log((error.split(' ')));
              // console.log(error.Error);

              console.log(error);
              if (onError) onError({
                error: error
              });
              console.log(error.message);
              react_redux_toastr__WEBPACK_IMPORTED_MODULE_2__["toastr"].error(error.message); //TODO set up a a switch to handle these?
              //Returned error: sender account not recognized //Means we need to unlick wallet

              /* Errors some times not enough gas, so retry with little more gas? */
              // return {error}
            });
            _context4.next = 43;
            break;

          case 38:
            _context4.prev = 38;
            _context4.t0 = _context4["catch"](16);
            console.log(_context4.t0);
            if (onError) onError({
              error: _context4.t0
            });
            return _context4.abrupt("return", false);

          case 43:
          case "end":
            return _context4.stop();
        }
      }
    }, _callee4, this, [[16, 38]]);
  }));
  return _run_transaction.apply(this, arguments);
}

function update_ui_based_on_events(_x2) {
  return _update_ui_based_on_events.apply(this, arguments);
}

function _update_ui_based_on_events() {
  _update_ui_based_on_events = _asyncToGenerator(
  /*#__PURE__*/
  _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee5(_ref2) {
    var receipt, dispatch, _csrf, events, key, _ref7, new_crowdsale_data, updated_user;

    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee5$(_context5) {
      while (1) {
        switch (_context5.prev = _context5.next) {
          case 0:
            receipt = _ref2.receipt, dispatch = _ref2.dispatch, _csrf = _ref2._csrf;
            events = receipt.events;
            _context5.t0 = _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.keys(events);

          case 3:
            if ((_context5.t1 = _context5.t0()).done) {
              _context5.next = 22;
              break;
            }

            key = _context5.t1.value;
            _context5.t2 = key;
            _context5.next = _context5.t2 === "Campaign_Deployed" ? 8 : _context5.t2 === "Terms_and_agreement_signed" ? 19 : 20;
            break;

          case 8:
            _context5.next = 10;
            return set_campaign_deployed_flag({
              _csrf: _csrf,
              receipt: receipt
            });

          case 10:
            _ref7 = _context5.sent;
            new_crowdsale_data = _ref7.new_crowdsale_data;
            updated_user = _ref7.updated_user;
            console.log(new_crowdsale_data);
            console.log(updated_user);
            dispatch(Object(_redux_store_js__WEBPACK_IMPORTED_MODULE_1__[/* SET_USER */ "e"])(updated_user));
            dispatch(Object(_redux_store_js__WEBPACK_IMPORTED_MODULE_1__[/* SET_USER_CROWDSALE */ "f"])(new_crowdsale_data));
            next_router__WEBPACK_IMPORTED_MODULE_3___default.a.push("/campaign-manage");
            return _context5.abrupt("break", 20);

          case 19:
            return _context5.abrupt("return", dispatch(Object(_redux_store_js__WEBPACK_IMPORTED_MODULE_1__[/* UPDATE_USER_PROFILE */ "h"])({
              key: "signed_terms_and_agreement",
              value: true
            })));

          case 20:
            _context5.next = 3;
            break;

          case 22:
          case "end":
            return _context5.stop();
        }
      }
    }, _callee5, this);
  }));
  return _update_ui_based_on_events.apply(this, arguments);
}

function display_receipt(receipt) {
  console.log("display_receipt");
  var gasPrice = receipt.gasPrice,
      gas = receipt.gas,
      blockNumber = receipt.blockNumber; // const { NEW_ETH_PRICE } = events;
  // const { returnValues } = NEW_ETH_PRICE;

  console.log(receipt);
  console.log({
    gas: gas,
    gasPrice: gasPrice,
    blockNumber: blockNumber
  }); // get_events("NEW_ETH_PRICE", blockNumber - 30, "latest");
  // listen_for_events()

  return;
}

function check_if_mined(hash, web3) {
  var null_blockNumber_bug_count = 0;
  var miner_timer = setInterval(
  /*#__PURE__*/
  _asyncToGenerator(
  /*#__PURE__*/
  _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee() {
    var receipt;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee$(_context) {
      while (1) {
        switch (_context.prev = _context.next) {
          case 0:
            _context.next = 2;
            return web3.eth.getTransaction(hash);

          case 2:
            receipt = _context.sent;

            if (receipt.blockNumber) {
              _context.next = 7;
              break;
            }

            null_blockNumber_bug_count++;
            console.log({
              null_blockNumber_bug_count: null_blockNumber_bug_count
            });
            return _context.abrupt("return");

          case 7:
            clearInterval(miner_timer);
            display_receipt(receipt);

          case 9:
          case "end":
            return _context.stop();
        }
      }
    }, _callee, this);
  })), 3000);
}

function set_campaign_deployed_flag(_x3) {
  return _set_campaign_deployed_flag.apply(this, arguments);
}

function _set_campaign_deployed_flag() {
  _set_campaign_deployed_flag = _asyncToGenerator(
  /*#__PURE__*/
  _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee6(_ref4) {
    var _csrf, receipt, transactionHash, blockNumber, events, deployed_campaign_data, campaign_address, token_address, wallet_address, resp, new_crowdsale_data, updated_user;

    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee6$(_context6) {
      while (1) {
        switch (_context6.prev = _context6.next) {
          case 0:
            _csrf = _ref4._csrf, receipt = _ref4.receipt;
            transactionHash = receipt.transactionHash, blockNumber = receipt.blockNumber, events = receipt.events;
            deployed_campaign_data = events.Campaign_Deployed.returnValues;
            console.log(deployed_campaign_data);
            campaign_address = deployed_campaign_data.campaign_address, token_address = deployed_campaign_data.token_address, wallet_address = deployed_campaign_data.wallet_address;
            _context6.next = 7;
            return $.post("/user/set_campaign_deployed", {
              campaign_address: campaign_address,
              token_address: token_address,
              wallet_address: wallet_address,
              _csrf: _csrf,
              transactionHash: transactionHash,
              blockNumber: blockNumber
            });

          case 7:
            resp = _context6.sent;

            if (!resp.err) {
              _context6.next = 12;
              break;
            }

            // toastr.error(resp.err);
            console.log("ERROR set_campaign_deployed_flag ".concat(resp.err));
            _context6.next = 15;
            break;

          case 12:
            console.log(resp);
            new_crowdsale_data = resp.new_crowdsale_data, updated_user = resp.updated_user;
            /* Need to get the user_crowdsale data resp.user_crowdsale? */

            return _context6.abrupt("return", {
              new_crowdsale_data: new_crowdsale_data,
              updated_user: updated_user
            });

          case 15:
          case "end":
            return _context6.stop();
        }
      }
    }, _callee6, this);
  }));
  return _set_campaign_deployed_flag.apply(this, arguments);
}

/***/ }),
/* 18 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony import */ var next_head__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(15);
/* harmony import */ var next_head__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_head__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5);
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_redux__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(0);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_2__);
function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; var ownKeys = Object.keys(source); if (typeof Object.getOwnPropertySymbols === 'function') { ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function (sym) { return Object.getOwnPropertyDescriptor(source, sym).enumerable; })); } ownKeys.forEach(function (key) { _defineProperty(target, key, source[key]); }); } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _typeof(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }





var Main_Head =
/*#__PURE__*/
function (_React$Component) {
  _inherits(Main_Head, _React$Component);

  function Main_Head(props) {
    var _this;

    _classCallCheck(this, Main_Head);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(Main_Head).call(this, props));
    _this.state = {};
    return _this;
  }

  _createClass(Main_Head, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      window.dataLayer = window.dataLayer || [];

      function gtag() {
        dataLayer.push(arguments);
      }

      gtag('js', new Date());
      gtag('config', 'UA-126660736-1');
      {
        /*  Google Tag Manager */
      }

      (function (w, d, s, l, i) {
        w[l] = w[l] || [];
        w[l].push({
          'gtm.start': new Date().getTime(),
          event: 'gtm.js'
        });
        var f = d.getElementsByTagName(s)[0],
            j = d.createElement(s),
            dl = l != 'dataLayer' ? '&l=' + l : '';
        j.async = true;
        j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
        f.parentNode.insertBefore(j, f);
      })(window, document, 'script', 'dataLayer', 'GTM-TDP9RR8');

      {
        /*  start Mixpanel */
      }

      (function (e, a) {
        if (!a.__SV) {
          var b = window;

          try {
            var c,
                l,
                i,
                j = b.location,
                g = j.hash;

            c = function c(a, b) {
              return (l = a.match(RegExp(b + "=([^&]*)"))) ? l[1] : null;
            };

            g && c(g, "state") && (i = JSON.parse(decodeURIComponent(c(g, "state"))), "mpeditor" === i.action && (b.sessionStorage.setItem("_mpcehash", g), history.replaceState(i.desiredHash || "", e.title, j.pathname + j.search)));
          } catch (m) {}

          var k, h;
          window.mixpanel = a;
          a._i = [];

          a.init = function (b, c, f) {
            function e(b, a) {
              var c = a.split(".");
              2 == c.length && (b = b[c[0]], a = c[1]);

              b[a] = function () {
                b.push([a].concat(Array.prototype.slice.call(arguments, 0)));
              };
            }

            var d = a;
            "undefined" !== typeof f ? d = a[f] = [] : f = "mixpanel";
            d.people = d.people || [];

            d.toString = function (b) {
              var a = "mixpanel";
              "mixpanel" !== f && (a += "." + f);
              b || (a += " (stub)");
              return a;
            };

            d.people.toString = function () {
              return d.toString(1) + ".people (stub)";
            };

            k = "disable time_event track track_pageview track_links track_forms register register_once alias unregister identify name_tag set_config reset opt_in_tracking opt_out_tracking has_opted_in_tracking has_opted_out_tracking clear_opt_in_out_tracking people.set people.set_once people.unset people.increment people.append people.union people.track_charge people.clear_charges people.delete_user".split(" ");

            for (h = 0; h < k.length; h++) {
              e(d, k[h]);
            }

            a._i.push([b, c, f]);
          };

          a.__SV = 1.2;
          b = e.createElement("script");
          b.type = "text/javascript";
          b.async = !0;
          b.src = "undefined" !== typeof MIXPANEL_CUSTOM_LIB_URL ? MIXPANEL_CUSTOM_LIB_URL : "file:" === e.location.protocol && "//cdn4.mxpnl.com/libs/mixpanel-2-latest.min.js".match(/^\/\//) ? "https://cdn4.mxpnl.com/libs/mixpanel-2-latest.min.js" : "//cdn4.mxpnl.com/libs/mixpanel-2-latest.min.js";
          c = e.getElementsByTagName("script")[0];
          c.parentNode.insertBefore(b, c);
        }
      })(document, window.mixpanel || []);

      mixpanel.init("b885a4f4291c0c43ecc83d0d0b29c12c");
      {
        /*  end Mixpanel */
      }
    }
  }, {
    key: "render",
    value: function render() {
      var GOOGLE_MAPS_API_KEY = this.props.locals.GOOGLE_MAPS_API_KEY;
      return react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(next_head__WEBPACK_IMPORTED_MODULE_0___default.a, null, react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("script", {
        type: "text/javascript",
        src: "https://maps.googleapis.com/maps/api/js?key=".concat(GOOGLE_MAPS_API_KEY, "&libraries=places")
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("script", {
        async: true,
        src: "https://www.googletagmanager.com/gtag/js?id=UA-126660736-1"
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("link", {
        rel: "icon",
        href: "/static/img/favicon.png",
        type: "image/x-icon"
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("meta", {
        charSet: "utf-8"
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("meta", {
        name: "viewport",
        content: "width=device-width, initial-scale=1, shrink-to-fit=no"
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("meta", {
        name: "description",
        content: ""
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("meta", {
        name: "author",
        content: ""
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("title", null, "Della"), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("link", {
        rel: "stylesheet",
        href: "https://cdnjs.cloudflare.com/ajax/libs/animate.css/3.5.2/animate.min.css"
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("link", {
        rel: "stylesheet",
        href: "https://unpkg.com/toaster-js/default.css"
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("link", {
        rel: "stylesheet",
        href: "https://maxcdn.bootstrapcdn.com/bootstrap/4.0.0/css/bootstrap.min.css",
        crossOrigin: "anonymous"
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("link", {
        rel: "stylesheet",
        href: "https://cdnjs.cloudflare.com/ajax/libs/simple-line-icons/2.4.1/css/simple-line-icons.css"
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("link", {
        href: "/static/vendor/font-awesome/css/font-awesome.min.css",
        rel: "stylesheet",
        type: "text/css"
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("link", {
        rel: "stylesheet",
        type: "text/css",
        href: "/static/css/nprogress.css"
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("link", {
        rel: "stylesheet",
        href: "/static/css/main.css"
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("link", {
        rel: "stylesheet",
        href: "/static/css/app.css"
      }));
    }
  }]);

  return Main_Head;
}(react__WEBPACK_IMPORTED_MODULE_2___default.a.Component);

function mapStateToProps(state) {
  var locals = state.locals;
  return _objectSpread({}, locals);
}

/* harmony default export */ __webpack_exports__["a"] = (Object(react_redux__WEBPACK_IMPORTED_MODULE_1__["connect"])(mapStateToProps)(Main_Head));

/***/ }),
/* 19 */
/***/ (function(module, exports) {

module.exports = require("react-moment");

/***/ }),
/* 20 */
/***/ (function(module, exports) {

module.exports = require("redux-devtools-extension");

/***/ }),
/* 21 */
/***/ (function(module, exports) {

module.exports = require("redux-thunk");

/***/ }),
/* 22 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(0);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);


var Main_Footer = function Main_Footer(props) {
  return (// <!-- Footer -->
    react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("footer", {
      className: "footer bg-light"
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
      className: "container"
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
      className: "row"
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
      className: "col-lg-6 h-100 text-center text-lg-left my-auto"
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("ul", {
      className: "list-inline mb-2"
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("li", {
      className: "list-inline-item"
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("a", {
      href: "about"
    }, "About")), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("li", {
      className: "list-inline-item"
    }, "\u22C5"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("li", {
      className: "list-inline-item"
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("a", {
      href: "mailto:hello@qaltfi.com?Subject=Hello"
    }, "Contact")), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("li", {
      className: "list-inline-item"
    }, "\u22C5"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("li", {
      className: "list-inline-item"
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("a", {
      href: "https://app.termly.io/document/privacy-policy/dbdd2432-b751-48e4-acae-269a16ccc786"
    }, "Terms of Use")), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("li", {
      className: "list-inline-item"
    }, "\u22C5"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("li", {
      className: "list-inline-item"
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("a", {
      href: "https://app.termly.io/document/privacy-policy/dbdd2432-b751-48e4-acae-269a16ccc786"
    }, "Privacy Policy"))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("p", {
      className: "text-muted small mb-4 mb-lg-0"
    }, "\xA9 QAltFi Inc. 2018. All Rights Reserved.")), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
      className: "col-lg-6 h-100 text-center text-lg-right my-auto"
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("ul", {
      className: "list-inline mb-0"
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("li", {
      className: "list-inline-item mr-3"
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("a", {
      href: "https://www.facebook.com/qaltfi/"
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("i", {
      className: "fa fa-facebook fa-2x fa-fw"
    }))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("li", {
      className: "list-inline-item mr-3"
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("a", {
      href: "https://twitter.com/qaltfi"
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("i", {
      className: "fa fa-twitter fa-2x fa-fw"
    }))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("li", {
      className: "list-inline-item"
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("a", {
      href: "https://www.instagram.com/qaltfi/"
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("i", {
      className: "fa fa-instagram fa-2x fa-fw"
    }))))))))
  );
};

/* harmony default export */ __webpack_exports__["a"] = (Main_Footer);

/***/ }),
/* 23 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";

// EXTERNAL MODULE: external "@babel/runtime/regenerator"
var regenerator_ = __webpack_require__(1);
var regenerator_default = /*#__PURE__*/__webpack_require__.n(regenerator_);

// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(0);
var external_react_default = /*#__PURE__*/__webpack_require__.n(external_react_);

// EXTERNAL MODULE: external "react-redux"
var external_react_redux_ = __webpack_require__(5);

// EXTERNAL MODULE: external "react-redux-toastr"
var external_react_redux_toastr_ = __webpack_require__(3);

// EXTERNAL MODULE: external "next/router"
var router_ = __webpack_require__(7);

// EXTERNAL MODULE: ./components/Main_Head.js
var Main_Head = __webpack_require__(18);

// EXTERNAL MODULE: ./components/utils/index.js
var utils = __webpack_require__(10);

// EXTERNAL MODULE: ./components/small_ui_items.js
var small_ui_items = __webpack_require__(8);

// CONCATENATED MODULE: ./components/Nav_Components/Wallet_Details.js


function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; var ownKeys = Object.keys(source); if (typeof Object.getOwnPropertySymbols === 'function') { ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function (sym) { return Object.getOwnPropertyDescriptor(source, sym).enumerable; })); } ownKeys.forEach(function (key) { _defineProperty(target, key, source[key]); }); } return target; }

function _typeof(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }









var Wallet_Details_Wallet_Details =
/*#__PURE__*/
function (_React$Component) {
  _inherits(Wallet_Details, _React$Component);

  function Wallet_Details(props) {
    var _this;

    _classCallCheck(this, Wallet_Details);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(Wallet_Details).call(this, props));

    _defineProperty(_assertThisInitialized(_assertThisInitialized(_this)), "_is_mounted", false);

    _this.state = {
      balance: "",
      wallet_img: undefined
    };
    _this.copy_address = _this.copy_address.bind(_assertThisInitialized(_assertThisInitialized(_this)));
    return _this;
  }

  _createClass(Wallet_Details, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      this._is_mounted = true;
      this.get_balance();
    }
  }, {
    key: "componentWillUnmount",
    value: function componentWillUnmount() {
      this._is_mounted = false;
    }
  }, {
    key: "get_balance",
    value: function get_balance() {
      var _this2 = this;

      if (this.state.fetching_balance) return;
      this.setState({
        fetching_balance: true
      });
      Object(utils["b" /* retry */])("wallet_details_balance", 2000,
      /*#__PURE__*/
      _asyncToGenerator(
      /*#__PURE__*/
      regenerator_default.a.mark(function _callee() {
        var _this2$props, web3, selected_account, browser_wallet_unlocked, type, address, balance;

        return regenerator_default.a.wrap(function _callee$(_context) {
          while (1) {
            switch (_context.prev = _context.next) {
              case 0:
                // console.log(this.props);
                _this2$props = _this2.props, web3 = _this2$props.web3, selected_account = _this2$props.selected_account, browser_wallet_unlocked = _this2$props.browser_wallet_unlocked;
                type = selected_account.type, address = selected_account.address;
                console.log("WHATS THE BALANCE??"); // console.log(this.props);

                if (_this2.props.web3) {
                  _context.next = 5;
                  break;
                }

                return _context.abrupt("return", false);

              case 5:
                console.log("DOES GET BALANCE EVER FINISH?");
                _context.next = 8;
                return _this2.props.web3.eth.getBalance(address);

              case 8:
                balance = _context.sent;
                console.log(balance);

                if (_this2._is_mounted) {
                  _context.next = 12;
                  break;
                }

                return _context.abrupt("return", true);

              case 12:
                _this2.setState({
                  balance: balance
                });

                _this2.setState({
                  fetching_balance: false
                });

                return _context.abrupt("return", true);

              case 15:
              case "end":
                return _context.stop();
            }
          }
        }, _callee, this);
      })));
    }
  }, {
    key: "copy_address",
    value: function copy_address() {
      console.log(this.props.selected_account.address);
    }
  }, {
    key: "get_wallet_type",
    value: function get_wallet_type() {
      var selected_account = this.props.selected_account;
      var type = selected_account.type;

      switch (type) {
        case "BROWSER":
          return "browser-wallet.png";

        case "METAMASK":
          return "metamask.png";

        default:
          return undefined;
      }
    }
  }, {
    key: "render",
    value: function render() {
      var _this3 = this,
          _React$createElement;

      // console.log(this.props);
      var _this$props = this.props,
          browser_wallet_unlocked = _this$props.browser_wallet_unlocked,
          has_wallet = _this$props.has_wallet;
      return external_react_default.a.createElement(external_react_default.a.Fragment, null, has_wallet && this.get_wallet_type() && external_react_default.a.createElement("ul", {
        onMouseEnter: function onMouseEnter() {
          return _this3.get_balance();
        },
        className: "navbar-nav"
      }, external_react_default.a.createElement("li", {
        className: "nav-item dropdown"
      }, external_react_default.a.createElement("a", (_React$createElement = {
        href: "#",
        className: "avatar nav-link dropdown-toggle",
        "data-toggle": "dropdown"
      }, _defineProperty(_React$createElement, "href", "#"), _defineProperty(_React$createElement, "role", "button"), _defineProperty(_React$createElement, "aria-haspopup", "true"), _defineProperty(_React$createElement, "aria-expanded", "false"), _React$createElement), external_react_default.a.createElement("img", {
        src: "/static/img/".concat(this.get_wallet_type()),
        width: "45",
        className: "".concat(browser_wallet_unlocked ? "is_valid" : "is_invalid", " \n                  img-fluid rounded")
      })), external_react_default.a.createElement("div", {
        className: "dropdown-menu",
        id: "user_profile_nav_dropdown"
      }, external_react_default.a.createElement("div", null, this.state.fetching_balance && "Loading..", !this.state.fetching_balance && external_react_default.a.createElement(external_react_default.a.Fragment, null, external_react_default.a.createElement(small_ui_items["k" /* To_Eth */], {
        wei: this.state.balance
      }), ' ', "ETH")), !browser_wallet_unlocked && external_react_default.a.createElement("span", {
        onClick: function onClick() {
          return $("#unlock_wallet_modal").modal("show");
        },
        className: "clickable badge badge-success"
      }, "Unlock Wallet"), external_react_default.a.createElement("div", {
        className: "row justify-content-center"
      }, external_react_default.a.createElement("div", {
        className: "col-sm-12"
      }, external_react_default.a.createElement(small_ui_items["d" /* Hover_To_Copy */], {
        value: this.props.selected_account.address,
        el_id: "current_selected_address"
      })))))));
    }
  }]);

  return Wallet_Details;
}(external_react_default.a.Component);

function mapStateToProps(state) {
  var web3 = state.web3;
  return _objectSpread({}, web3);
}

/* harmony default export */ var Nav_Components_Wallet_Details = (Object(external_react_redux_["connect"])(mapStateToProps)(Object(router_["withRouter"])(Wallet_Details_Wallet_Details)));
// EXTERNAL MODULE: external "next/link"
var link_ = __webpack_require__(2);
var link_default = /*#__PURE__*/__webpack_require__.n(link_);

// CONCATENATED MODULE: ./components/Main_Nav.js
function Main_Nav_objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; var ownKeys = Object.keys(source); if (typeof Object.getOwnPropertySymbols === 'function') { ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function (sym) { return Object.getOwnPropertyDescriptor(source, sym).enumerable; })); } ownKeys.forEach(function (key) { Main_Nav_defineProperty(target, key, source[key]); }); } return target; }

function Main_Nav_defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function Main_Nav_typeof(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { Main_Nav_typeof = function _typeof(obj) { return typeof obj; }; } else { Main_Nav_typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return Main_Nav_typeof(obj); }

function Main_Nav_classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function Main_Nav_defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function Main_Nav_createClass(Constructor, protoProps, staticProps) { if (protoProps) Main_Nav_defineProperties(Constructor.prototype, protoProps); if (staticProps) Main_Nav_defineProperties(Constructor, staticProps); return Constructor; }

function Main_Nav_possibleConstructorReturn(self, call) { if (call && (Main_Nav_typeof(call) === "object" || typeof call === "function")) { return call; } return Main_Nav_assertThisInitialized(self); }

function Main_Nav_getPrototypeOf(o) { Main_Nav_getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return Main_Nav_getPrototypeOf(o); }

function Main_Nav_inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) Main_Nav_setPrototypeOf(subClass, superClass); }

function Main_Nav_setPrototypeOf(o, p) { Main_Nav_setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return Main_Nav_setPrototypeOf(o, p); }

function Main_Nav_assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }








var Main_Nav_Main_Nav =
/*#__PURE__*/
function (_React$Component) {
  Main_Nav_inherits(Main_Nav, _React$Component);

  function Main_Nav(props) {
    var _this;

    Main_Nav_classCallCheck(this, Main_Nav);

    _this = Main_Nav_possibleConstructorReturn(this, Main_Nav_getPrototypeOf(Main_Nav).call(this, props));
    _this.state = {};
    _this.add_absolute_position_to_dropdown = _this.add_absolute_position_to_dropdown.bind(Main_Nav_assertThisInitialized(Main_Nav_assertThisInitialized(_this)));
    return _this;
  }

  Main_Nav_createClass(Main_Nav, [{
    key: "add_absolute_position_to_dropdown",
    value: function add_absolute_position_to_dropdown() {
      var dropdown = document.querySelector("#user_profile_nav_dropdown");
      console.log(dropdown);
      if (!dropdown) document.querySelector("#learn_more_nav_dropdown");
      console.log(dropdown);
      return;
      dropdown.classList.toggle("absolute");
    }
  }, {
    key: "render",
    value: function render() {
      var pathname = this.props.router.pathname;
      return external_react_default.a.createElement("nav", {
        className: "navbar navbar-toggleable-sm navbar-light card fixed-top"
      }, external_react_default.a.createElement("div", {
        className: "container top-nav"
      }, external_react_default.a.createElement("button", {
        className: "navbar-toggler navbar-toggler-right",
        type: "button",
        "data-toggle": "collapse",
        "data-target": "#main_navigation",
        "aria-controls": "main_navigation",
        "aria-expanded": "false",
        "aria-label": "Toggle navigation"
      }, external_react_default.a.createElement("span", {
        className: "navbar-toggler-icon"
      })), external_react_default.a.createElement(link_default.a, {
        href: "/landing",
        as: "/"
      }, external_react_default.a.createElement("a", {
        className: "navbar-brand"
      }, external_react_default.a.createElement("img", {
        className: "nav_bar_logo",
        src: "/static/img/della_logo.png",
        alt: ""
      }))), external_react_default.a.createElement("div", {
        className: "collapse navbar-collapse container",
        id: "main_navigation"
      }, external_react_default.a.createElement(small_ui_items["f" /* Marketplace_Explore_Nav_Buttons */], {
        pathname: pathname
      }), this.props.user && Object.keys(this.props.user).length == 0 && external_react_default.a.createElement(external_react_default.a.Fragment, null, external_react_default.a.createElement(small_ui_items["e" /* Learn_More_Nav_Dropdown */], {
        pathname: pathname
      })), this.props.user && Object.keys(this.props.user).length > 0 && external_react_default.a.createElement(external_react_default.a.Fragment, null, external_react_default.a.createElement(small_ui_items["j" /* Start_Campaign_Nav_Button */], {
        pathname: pathname,
        user: this.props.user
      }), external_react_default.a.createElement(small_ui_items["h" /* Profile_Nav_Dropdown */], {
        user: this.props.user
      }), external_react_default.a.createElement(Nav_Components_Wallet_Details, null)))));
    }
  }]);

  return Main_Nav;
}(external_react_default.a.Component);

function Main_Nav_mapStateToProps(state) {
  var user = state.user,
      csrf = state.csrf,
      locals = state.locals,
      web3 = state.web3;
  return Main_Nav_objectSpread({}, user, csrf, locals, {
    web3: web3
  });
}

/* harmony default export */ var components_Main_Nav = (Object(external_react_redux_["connect"])(Main_Nav_mapStateToProps)(Object(router_["withRouter"])(Main_Nav_Main_Nav)));
// EXTERNAL MODULE: ./components/Main_Footer.js
var Main_Footer = __webpack_require__(22);

// EXTERNAL MODULE: ./redux/web3_reducers.js + 1 modules
var web3_reducers = __webpack_require__(6);

// EXTERNAL MODULE: external "styled-jsx/style"
var style_ = __webpack_require__(12);
var style_default = /*#__PURE__*/__webpack_require__.n(style_);

// CONCATENATED MODULE: ./components/transitions/Loading_Spinner.js


var Loading_Spinner_Spinner = function Spinner(_ref) {
  var msg = _ref.msg;
  return external_react_default.a.createElement("div", {
    id: "spinner"
  }, external_react_default.a.createElement("div", {
    id: "loading",
    className: "jsx-3055824877"
  }, external_react_default.a.createElement("div", {
    id: "spinner",
    className: "jsx-3055824877"
  }), external_react_default.a.createElement("div", {
    id: "loading_text",
    className: "jsx-3055824877"
  }, msg), external_react_default.a.createElement(style_default.a, {
    styleId: "3055824877",
    css: ["#loading.jsx-3055824877{z-index:14;color:#00FFA6;position:fixed;top:0;left:0;width:100%;height:100%;background:#303030;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-ms-flex-pack:center;justify-content:center;opacity:0.7;}", "@-webkit-keyframes spin-jsx-3055824877{from{-webkit-transform:rotate(0deg);-ms-transform:rotate(0deg);transform:rotate(0deg);}to{-webkit-transform:rotate(360deg);-ms-transform:rotate(360deg);transform:rotate(360deg);}}", "@keyframes spin-jsx-3055824877{from{-webkit-transform:rotate(0deg);-ms-transform:rotate(0deg);transform:rotate(0deg);}to{-webkit-transform:rotate(360deg);-ms-transform:rotate(360deg);transform:rotate(360deg);}}", "#loading.jsx-3055824877 #spinner.jsx-3055824877{z-index:10000;width:100px;height:100px;margin-bottom:30px;border:5px solid #00FFA6;border-top-color:transparent;border-radius:50%;-webkit-animation:spin-jsx-3055824877 1s linear infinite;animation:spin-jsx-3055824877 1s linear infinite;}"]
  })));
};
// CONCATENATED MODULE: ./components/modals/Unlock_Browsar_Wallet_Modal.js


var Unlock_Browsar_Wallet_Modal_Unlock_Browsar_Wallet_Modal = function Unlock_Browsar_Wallet_Modal(_ref) {
  var unlock_wallet = _ref.unlock_wallet,
      handle_dispatch_input = _ref.handle_dispatch_input,
      wallet_password = _ref.wallet_password;
  return external_react_default.a.createElement("div", {
    className: "modal fade",
    id: "unlock_wallet_modal",
    tabIndex: "-1",
    role: "dialog"
  }, external_react_default.a.createElement("div", {
    className: "modal-dialog",
    role: "document"
  }, external_react_default.a.createElement("div", {
    className: "modal-content"
  }, external_react_default.a.createElement("div", {
    className: "modal-header"
  }, external_react_default.a.createElement("h5", {
    className: "modal-title"
  }, "Unlock Browser Account"), external_react_default.a.createElement("button", {
    type: "button",
    className: "close",
    "data-dismiss": "modal",
    "aria-label": "Close"
  }, external_react_default.a.createElement("span", {
    "aria-hidden": "true"
  }, "\xD7"))), external_react_default.a.createElement("div", {
    className: "modal-body"
  }, external_react_default.a.createElement("div", {
    className: "form-group"
  }, external_react_default.a.createElement("label", null, "Browser Account Password"), external_react_default.a.createElement("input", {
    onChange: function onChange(event) {
      return handle_dispatch_input("UPDATE_WALLET_PASSWORD", 'wallet_password', event.target.value);
    },
    value: wallet_password,
    type: "text",
    className: "form-control",
    placeholder: "Account Private Key"
  }), external_react_default.a.createElement("small", {
    className: "form-text text-muted"
  }, "Please keep your password safe."))), external_react_default.a.createElement("div", {
    className: "modal-footer"
  }, external_react_default.a.createElement("button", {
    onClick: unlock_wallet,
    "data-dismiss": "modal",
    className: "btn btn-primary"
  }, "UNLOCK"), external_react_default.a.createElement("button", {
    onClick: function onClick() {},
    className: "btn btn-warning",
    "data-dismiss": "modal"
  }, "CANCLE")))));
};

/* harmony default export */ var modals_Unlock_Browsar_Wallet_Modal = (Unlock_Browsar_Wallet_Modal_Unlock_Browsar_Wallet_Modal);
// EXTERNAL MODULE: ./components/contract_abi.js
var contract_abi = __webpack_require__(9);

// CONCATENATED MODULE: ./components/contracts/Eth_Price_Oracle.js


function Eth_Price_Oracle_asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

function Eth_Price_Oracle_asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { Eth_Price_Oracle_asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { Eth_Price_Oracle_asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

 // import { run_transaction } from "./transaction_helper.js";


function get_current_eth_price(_x) {
  return _get_current_eth_price.apply(this, arguments);
}

function _get_current_eth_price() {
  _get_current_eth_price = Eth_Price_Oracle_asyncToGenerator(
  /*#__PURE__*/
  regenerator_default.a.mark(function _callee(web3) {
    var Eth_price_Oracle, eth_price;
    return regenerator_default.a.wrap(function _callee$(_context) {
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
  return new web3.eth.Contract(contract_abi["f" /* Eth_price_Oracle_abi */], contract_abi["g" /* Eth_price_Oracle_address */]);
}

function get_eth_price_on_chain(_x2) {
  return _get_eth_price_on_chain.apply(this, arguments);
}

function _get_eth_price_on_chain() {
  _get_eth_price_on_chain = Eth_Price_Oracle_asyncToGenerator(
  /*#__PURE__*/
  regenerator_default.a.mark(function _callee2(_ref) {
    var web3_props, dispatch, web3, Eth_Price_Oracle, eth_price_data, eth_price, eth_price_time, eth_price_url;
    return regenerator_default.a.wrap(function _callee2$(_context2) {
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
  _get_events = Eth_Price_Oracle_asyncToGenerator(
  /*#__PURE__*/
  regenerator_default.a.mark(function _callee3(Eth_Price_Oracle, event, from, to, dispatch) {
    return regenerator_default.a.wrap(function _callee3$(_context3) {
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
      web3 = web3_props.web3;

  var WS_Eth_Price_Oracle = _make_token_contract(ws_web3);

  var Eth_Price_Oracle = _make_token_contract(web3);

  WS_Eth_Price_Oracle.events.NEW_ETH_PRICE({
    fromBlock: 'latest'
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
// EXTERNAL MODULE: ./components/contracts/Della_Stable_Token.js
var Della_Stable_Token = __webpack_require__(16);

// CONCATENATED MODULE: ./components/wallet/Wallet.js


function Wallet_objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; var ownKeys = Object.keys(source); if (typeof Object.getOwnPropertySymbols === 'function') { ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function (sym) { return Object.getOwnPropertyDescriptor(source, sym).enumerable; })); } ownKeys.forEach(function (key) { Wallet_defineProperty(target, key, source[key]); }); } return target; }

function Wallet_typeof(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { Wallet_typeof = function _typeof(obj) { return typeof obj; }; } else { Wallet_typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return Wallet_typeof(obj); }

function Wallet_defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function Wallet_asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

function Wallet_asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { Wallet_asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { Wallet_asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

function Wallet_classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function Wallet_defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function Wallet_createClass(Constructor, protoProps, staticProps) { if (protoProps) Wallet_defineProperties(Constructor.prototype, protoProps); if (staticProps) Wallet_defineProperties(Constructor, staticProps); return Constructor; }

function Wallet_possibleConstructorReturn(self, call) { if (call && (Wallet_typeof(call) === "object" || typeof call === "function")) { return call; } return Wallet_assertThisInitialized(self); }

function Wallet_getPrototypeOf(o) { Wallet_getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return Wallet_getPrototypeOf(o); }

function Wallet_inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) Wallet_setPrototypeOf(subClass, superClass); }

function Wallet_setPrototypeOf(o, p) { Wallet_setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return Wallet_setPrototypeOf(o, p); }

function Wallet_assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }











var Wallet_Wallet =
/*#__PURE__*/
function (_React$Component) {
  Wallet_inherits(Wallet, _React$Component);

  function Wallet(props) {
    var _this;

    Wallet_classCallCheck(this, Wallet);

    _this = Wallet_possibleConstructorReturn(this, Wallet_getPrototypeOf(Wallet).call(this, props));
    _this.state = {
      wallet_password: undefined
    };
    _this.add_to_user_model = _this.add_to_user_model.bind(Wallet_assertThisInitialized(Wallet_assertThisInitialized(_this)));
    _this.load_wallet = _this.load_wallet.bind(Wallet_assertThisInitialized(Wallet_assertThisInitialized(_this)));
    _this.unlock_wallet = _this.unlock_wallet.bind(Wallet_assertThisInitialized(Wallet_assertThisInitialized(_this)));
    _this.handle_dispatch_input = _this.handle_dispatch_input.bind(Wallet_assertThisInitialized(Wallet_assertThisInitialized(_this)));
    return _this;
  }

  Wallet_createClass(Wallet, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      var _this2 = this;

      /* Find account data from browser or metamask */
      if (this.props.web3.accounts_set) return;
      var browser_wallet = localStorage.getItem("web3js_wallet"); // if (browser_wallet == "[]") browser_wallet = false; //this empty array is still an empty wallet

      try {
        browser_wallet = JSON.parse(browser_wallet);
      } catch (err) {
        /* Whatever is in local storange isn't a proper wallet */
        browser_wallet = false;
      }

      if (!Array.isArray(browser_wallet) || browser_wallet.length == 0) browser_wallet = false;
      var dispatch = this.props.dispatch;
      var web3 = this.props.web3.web3;
      /* This should just be set once */

      /*once we know we have a wallet */

      /* We can just update balances */

      if (browser_wallet) {
        console.log("Has browser wallet but not has wallet?");
        /* Grab first address in wallet, TODO possibly have main address variable */
        // const address = `0x${browser_wallet[0].address}`; //need "0x" yet not supplied..
        // if (!address) browser_wallet = false;

        dispatch(Object(web3_reducers["g" /* set_has_browser_wallet */])(true)); // this.setState({ browser_wallet_in_storage: true });
        // console.log(this.props);
        // console.log(address);

        if (!this.props.accounts_set) {
          Object(utils["b" /* retry */])('Waiting for web3 to call get_all_browser_addresses_and_balances', 1000, function () {
            var web3 = _this2.props.web3.web3; // console.log({web3});

            if (!web3) return false;
            dispatch(Object(web3_reducers["d" /* get_all_browser_addresses_and_balances */])({
              web3: web3
            }));

            _this2.start_event_listeners();

            return true;
          });
          Object(utils["b" /* retry */])('waiting for adderss to be populated', 2000, function () {
            var _this2$props$web = _this2.props.web3,
                accounts_data = _this2$props$web.accounts_data,
                web3 = _this2$props$web.web3;
            if (!accounts_data.length) return false;
            console.log(_this2.props.web3.accounts_data);
            accounts_data.map(function (data) {
              return _this2.add_to_user_model(data.address);
            });
            accounts_data.map(function (data) {
              return Object(Della_Stable_Token["b" /* dst_balance_of */])(_this2.props.dispatch, web3, data.address);
            });
            return true;
          });
        }
      }
    }
  }, {
    key: "add_to_user_model",
    value: function () {
      var _add_to_user_model = Wallet_asyncToGenerator(
      /*#__PURE__*/
      regenerator_default.a.mark(function _callee(address) {
        var _csrf, resp;

        return regenerator_default.a.wrap(function _callee$(_context) {
          while (1) {
            switch (_context.prev = _context.next) {
              case 0:
                if (!this.props.user.wallet_addresses.indexOf(address.toLowerCase() < 0)) {
                  _context.next = 6;
                  break;
                }

                /* add this address to the server */
                _csrf = this.props.csrf;
                _context.next = 4;
                return $.post('/user/add_account_address', {
                  _csrf: _csrf,
                  address: address
                });

              case 4:
                resp = _context.sent;
                if (!resp.ok) external_react_redux_toastr_["toastr"].error("Couldnt add ".concat(address));

              case 6:
              case "end":
                return _context.stop();
            }
          }
        }, _callee, this);
      }));

      function add_to_user_model(_x) {
        return _add_to_user_model.apply(this, arguments);
      }

      return add_to_user_model;
    }()
  }, {
    key: "start_event_listeners",
    value: function () {
      var _start_event_listeners = Wallet_asyncToGenerator(
      /*#__PURE__*/
      regenerator_default.a.mark(function _callee2() {
        var _this$props, web3, dispatch, isConnected, web3_props;

        return regenerator_default.a.wrap(function _callee2$(_context2) {
          while (1) {
            switch (_context2.prev = _context2.next) {
              case 0:
                _this$props = this.props, web3 = _this$props.web3, dispatch = _this$props.dispatch;
                isConnected = web3.isConnected;
                web3_props = web3;
                if (isConnected) console.log('WEB3 IS READY YET');
                console.log('EVENT LISTENERS ACTIVE');
                /* NEW ETH PRICE */

                get_eth_price_on_chain({
                  web3_props: web3_props,
                  dispatch: dispatch
                }); // NEW_ETH_PRICE_EVENT_INIT({web3_props, dispatch})

              case 6:
              case "end":
                return _context2.stop();
            }
          }
        }, _callee2, this);
      }));

      function start_event_listeners() {
        return _start_event_listeners.apply(this, arguments);
      }

      return start_event_listeners;
    }()
  }, {
    key: "load_wallet",
    value: function () {
      var _load_wallet = Wallet_asyncToGenerator(
      /*#__PURE__*/
      regenerator_default.a.mark(function _callee3() {
        var _this3 = this;

        var wallet_password, flag, message, web3, wallet, accounts_data;
        return regenerator_default.a.wrap(function _callee3$(_context3) {
          while (1) {
            switch (_context3.prev = _context3.next) {
              case 0:
                console.log('load wallet'); // console.log(this.props)

                wallet_password = this.props.web3.wallet_password; // if (!wallet_password) throw toastr.error("Please type in a password");

                _context3.prev = 2;
                flag = true; // this.setState({ load_wallet_btn_txt: "Loading..." });

                message = "Loading Wallet";
                this.props.dispatch(Object(web3_reducers["f" /* loading */])({
                  flag: flag,
                  message: message
                }));
                web3 = this.props.web3.web3;
                _context3.next = 9;
                return web3.eth.accounts.wallet.load(wallet_password);

              case 9:
                wallet = _context3.sent;

                if (wallet.length) {
                  _context3.next = 12;
                  break;
                }

                throw "No Address found";

              case 12:
                //No account_address found
                // console.log(wallet);
                // this.setState({ load_wallet_btn_txt: "Load Wallet" });

                /* This stop and start loading doesnt seem to work */
                this.props.dispatch(Object(web3_reducers["k" /* stop_loading */])());
                /* Has wallet state, we have the account address, and wallet? */

                this.props.dispatch(Object(web3_reducers["h" /* set_has_wallet */])({
                  wallet: wallet,
                  has_browser_wallet: true,
                  has_wallet: true,
                  browser_wallet_unlocked: true
                }));
                /* Get Ether balance for address */

                this.props.dispatch(Object(web3_reducers["d" /* get_all_browser_addresses_and_balances */])({
                  web3: web3
                }));
                accounts_data = this.props.web3.accounts_data;

                if (accounts_data.length) {
                  _context3.next = 18;
                  break;
                }

                return _context3.abrupt("return", false);

              case 18:
                console.log(this.props.web3.accounts_data);
                accounts_data.map(function (data) {
                  return Object(Della_Stable_Token["b" /* dst_balance_of */])(_this3.props.dispatch, web3, data.address);
                });
                external_react_redux_toastr_["toastr"].success("Wallet loaded sucesfully!");
                _context3.next = 29;
                break;

              case 23:
                _context3.prev = 23;
                _context3.t0 = _context3["catch"](2);
                // this.setState({ load_wallet_btn_txt: "Load Wallet" });
                this.props.dispatch(Object(web3_reducers["k" /* stop_loading */])());
                console.log("err");
                console.log(_context3.t0);
                external_react_redux_toastr_["toastr"].error("Incorrect Password / No address found");

              case 29:
              case "end":
                return _context3.stop();
            }
          }
        }, _callee3, this, [[2, 23]]);
      }));

      function load_wallet() {
        return _load_wallet.apply(this, arguments);
      }

      return load_wallet;
    }() //LOAD WALLET

  }, {
    key: "unlock_wallet",
    value: function unlock_wallet() {
      console.log("unlock_wallet");
      var wallet_password = this.props.web3.wallet_password;
      console.log({
        wallet_password: wallet_password
      });
      this.load_wallet();
    } //UNLOCK_WALLET

  }, {
    key: "handle_dispatch_input",
    value: function handle_dispatch_input(type, key, value) {
      this.props.dispatch(Wallet_defineProperty({
        type: type
      }, key, value)); // this.setState({
      //   [key]: value
      // });
    }
  }, {
    key: "render",
    value: function render() {
      console.log('WA::ETT');
      console.log(this.props);
      return external_react_default.a.createElement(external_react_default.a.Fragment, null, external_react_default.a.createElement(modals_Unlock_Browsar_Wallet_Modal, {
        unlock_wallet: this.unlock_wallet,
        handle_dispatch_input: this.handle_dispatch_input,
        wallet_password: this.props.web3.wallet_password
      }), "    ");
    }
  }]);

  return Wallet;
}(external_react_default.a.Component);

function Wallet_mapStateToProps(state) {
  var user = state.user,
      csrf = state.csrf,
      locals = state.locals,
      web3 = state.web3;
  return Wallet_objectSpread({}, user, csrf, locals, {
    web3: web3
  });
}

/* harmony default export */ var wallet_Wallet = (Object(external_react_redux_["connect"])(Wallet_mapStateToProps)(Object(router_["withRouter"])(Wallet_Wallet)));
// CONCATENATED MODULE: ./layouts/Main_Layout.js


function Main_Layout_objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; var ownKeys = Object.keys(source); if (typeof Object.getOwnPropertySymbols === 'function') { ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function (sym) { return Object.getOwnPropertyDescriptor(source, sym).enumerable; })); } ownKeys.forEach(function (key) { Main_Layout_defineProperty(target, key, source[key]); }); } return target; }

function Main_Layout_defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function Main_Layout_typeof(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { Main_Layout_typeof = function _typeof(obj) { return typeof obj; }; } else { Main_Layout_typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return Main_Layout_typeof(obj); }

function Main_Layout_asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

function Main_Layout_asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { Main_Layout_asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { Main_Layout_asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

function Main_Layout_classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function Main_Layout_defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function Main_Layout_createClass(Constructor, protoProps, staticProps) { if (protoProps) Main_Layout_defineProperties(Constructor.prototype, protoProps); if (staticProps) Main_Layout_defineProperties(Constructor, staticProps); return Constructor; }

function Main_Layout_possibleConstructorReturn(self, call) { if (call && (Main_Layout_typeof(call) === "object" || typeof call === "function")) { return call; } return Main_Layout_assertThisInitialized(self); }

function Main_Layout_assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function Main_Layout_getPrototypeOf(o) { Main_Layout_getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return Main_Layout_getPrototypeOf(o); }

function Main_Layout_inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) Main_Layout_setPrototypeOf(subClass, superClass); }

function Main_Layout_setPrototypeOf(o, p) { Main_Layout_setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return Main_Layout_setPrototypeOf(o, p); }














var Main_Layout_Layout =
/*#__PURE__*/
function (_React$Component) {
  Main_Layout_inherits(Layout, _React$Component);

  function Layout(props) {
    var _this;

    Main_Layout_classCallCheck(this, Layout);

    _this = Main_Layout_possibleConstructorReturn(this, Main_Layout_getPrototypeOf(Layout).call(this, props));
    _this.state = {};
    return _this;
  }

  Main_Layout_createClass(Layout, [{
    key: "componentDidMount",
    value: function () {
      var _componentDidMount = Main_Layout_asyncToGenerator(
      /*#__PURE__*/
      regenerator_default.a.mark(function _callee() {
        var _this$props$locals, PRODUCTION, BLOCKCHAIN_NETWORK, INFURA_KEY;

        return regenerator_default.a.wrap(function _callee$(_context) {
          while (1) {
            switch (_context.prev = _context.next) {
              case 0:
                console.log(this.props);

                if (!this.props.web3.isConnected) {
                  _this$props$locals = this.props.locals, PRODUCTION = _this$props$locals.PRODUCTION, BLOCKCHAIN_NETWORK = _this$props$locals.BLOCKCHAIN_NETWORK, INFURA_KEY = _this$props$locals.INFURA_KEY;
                  console.log({
                    PRODUCTION: PRODUCTION,
                    BLOCKCHAIN_NETWORK: BLOCKCHAIN_NETWORK,
                    INFURA_KEY: INFURA_KEY
                  });
                  this.props.dispatch(Object(web3_reducers["m" /* web3Connect */])({
                    PRODUCTION: PRODUCTION,
                    BLOCKCHAIN_NETWORK: BLOCKCHAIN_NETWORK,
                    INFURA_KEY: INFURA_KEY
                  }));
                } else {
                  console.log("Already connected to web3!!!"); // const {web3}=this.props.web3
                  // let eth_price = await get_current_eth_price(web3)
                  // console.log({eth_price})
                }

              case 2:
              case "end":
                return _context.stop();
            }
          }
        }, _callee, this);
      }));

      function componentDidMount() {
        return _componentDidMount.apply(this, arguments);
      }

      return componentDidMount;
    }()
  }, {
    key: "render",
    value: function render() {
      var loading_message = this.props.web3.loading_message;
      return external_react_default.a.createElement("div", null, this.props.web3.loading && external_react_default.a.createElement(Loading_Spinner_Spinner, {
        msg: loading_message
      }), external_react_default.a.createElement(Main_Head["a" /* default */], null), external_react_default.a.createElement(components_Main_Nav, null), external_react_default.a.createElement(wallet_Wallet, null), external_react_default.a.createElement(external_react_["Fragment"], null, external_react_default.a.createElement("main", null, this.props.children)), external_react_default.a.createElement(Main_Footer["a" /* default */], null));
    }
  }]);

  return Layout;
}(external_react_default.a.Component);

function Main_Layout_mapStateToProps(state) {
  var web3 = state.web3,
      locals = state.locals;
  return Main_Layout_objectSpread({
    web3: web3
  }, locals);
}

/* harmony default export */ var Main_Layout = __webpack_exports__["a"] = (Object(external_react_redux_["connect"])(Main_Layout_mapStateToProps)(Object(router_["withRouter"])(Main_Layout_Layout)));

/***/ }),
/* 24 */,
/* 25 */,
/* 26 */,
/* 27 */,
/* 28 */,
/* 29 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1);
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(0);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(5);
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_redux__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _redux_store_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(11);
/* harmony import */ var _small_ui_items_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(8);


function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; var ownKeys = Object.keys(source); if (typeof Object.getOwnPropertySymbols === 'function') { ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function (sym) { return Object.getOwnPropertyDescriptor(source, sym).enumerable; })); } ownKeys.forEach(function (key) { _defineProperty(target, key, source[key]); }); } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _typeof(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _nonIterableSpread(); }

function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance"); }

function _iterableToArray(iter) { if (Symbol.iterator in Object(iter) || Object.prototype.toString.call(iter) === "[object Arguments]") return Array.from(iter); }

function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) { for (var i = 0, arr2 = new Array(arr.length); i < arr.length; i++) { arr2[i] = arr[i]; } return arr2; } }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }






var Two_Factor_Auth =
/*#__PURE__*/
function (_React$Component) {
  _inherits(Two_Factor_Auth, _React$Component);

  function Two_Factor_Auth(props) {
    var _this;

    _classCallCheck(this, Two_Factor_Auth);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(Two_Factor_Auth).call(this, props));
    _this.state = {
      verifying_wallet_password: false
    };
    return _this;
  }

  _createClass(Two_Factor_Auth, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      //TWO FACTOR AUTH
      if (this.props.user) this.props.dispatch(Object(_redux_store_js__WEBPACK_IMPORTED_MODULE_3__[/* UPDATE_TWO_FACTOR_AUTH */ "g"])({
        value: this.props.user._id,
        key: "user_id"
      }));
    } // For two factor auth modal

  }, {
    key: "transaction_in_progress",
    value: function transaction_in_progress() {
      if (user) {
        return this.props.web3.transaction_in_progress;
      }
    }
  }, {
    key: "remaining_balance",
    value: function remaining_balance() {
      return this.balance - this.total_transaction_cost;
    }
  }, {
    key: "value_ether",
    value: function value_ether() {
      return toEth(this.props.two_factor_auth.value);
    }
  }, {
    key: "total_transaction_cost",
    value: function total_transaction_cost() {
      return parseFloat(parseFloat(this.value_ether) + parseFloat(this.eth_transaction_cost)).toFixed(6);
    }
  }, {
    key: "eth_transaction_cost",
    value: function eth_transaction_cost() {
      //this number is Gwei, 1 million wei
      return toEth(this.props.two_factor_auth.gas_estimate * (this.props.two_factor_auth.gas_price * 1000000000));
    }
  }, {
    key: "dollar_transaction_cost",
    value: function dollar_transaction_cost() {
      var val = (this.eth_transaction_cost * this.props.locals.CURRENT_ETH_PRICE).toFixed(6);
      return val;
    } // For two factor auth modal
    // For two factor auth modal

  }, {
    key: "transaction_in_progress",
    value: function transaction_in_progress() {
      if (user) {
        return this.props.web3.transaction_in_progress;
      }
    }
  }, {
    key: "remaining_balance",
    value: function remaining_balance() {
      return this.balance - this.total_transaction_cost;
    }
  }, {
    key: "value_ether",
    value: function value_ether() {
      return toEth(this.props.two_factor_auth.value);
    }
  }, {
    key: "total_transaction_cost",
    value: function total_transaction_cost() {
      return parseFloat(parseFloat(this.value_ether) + parseFloat(this.eth_transaction_cost)).toFixed(6);
    }
  }, {
    key: "eth_transaction_cost",
    value: function eth_transaction_cost() {
      //this number is Gwei, 1 million wei
      return toEth(this.props.two_factor_auth.gas_estimate * (this.props.two_factor_auth.gas_price * 1000000000));
    }
  }, {
    key: "dollar_transaction_cost",
    value: function dollar_transaction_cost() {
      var val = (this.eth_transaction_cost * this.props.locals.CURRENT_ETH_PRICE).toFixed(6);
      return val;
    } // For two factor auth modal
    //for two factor auth modal

  }, {
    key: "submit_singed_tansaction",
    value: function submit_singed_tansaction() {
      hide_modal('two_factor_auth_modal');
      console.log('SEND IT!');
      console.log(this.props.two_factor_auth.fn_data);
      var fn = this.props.two_factor_auth.fn_data.fn;
      var args = this.props.two_factor_auth.fn_data.args;
      fn.apply(void 0, _toConsumableArray(args));
    } //for two factor auth modal

  }, {
    key: "render",
    value: function render() {
      var _this2 = this;

      return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "modal fade",
        id: "two_factor_auth_modal",
        tabIndex: "-1",
        role: "dialog",
        "aria-labelledby": "two_factor_auth_modal",
        "aria-hidden": "true"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "modal-dialog"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "modal-content",
        style: {
          background: "transparent",
          border: "none"
        }
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "modal-body"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-12"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-md-11 col-sm-12"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("h4", {
        style: {
          color: "#fff",
          fontWeight: "100"
        }
      }, "Send Transaction"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
        href: "#",
        "data-dismiss": "modal",
        style: {
          position: "absolute",
          top: "0",
          right: "0"
        }
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("i", {
        className: "icon-close icons",
        "aria-hidden": "true",
        style: {
          color: "#fff",
          fontSize: "26px"
        }
      })), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "card  mt-3",
        style: {
          background: "#fff",
          padding: "10px"
        }
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", null, "Transaction Type"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("small", null, this.props.two_factor_auth.transaction_type), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row flex_center"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6 "
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("hr", null))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "container-fluid"
      }, "Current Eth Price $", this.props.locals.CURRENT_ETH_PRICE), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", null, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("hr", null)), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("hr", null))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6 flex_center"
      }, "Avg. Gas Price (Gwei)")), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6 flex_center"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("input", {
        className: "gas_price_input",
        step: "0.1",
        type: "number",
        value: this.props.two_factor_auth.gas_price,
        onChange: function onChange(event) {
          return _this2.props.dispatch(Object(_redux_store_js__WEBPACK_IMPORTED_MODULE_3__[/* UPDATE_TWO_FACTOR_AUTH */ "g"])(event.target.value, "gas_price"));
        }
      })), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-12 flex_center"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("small", null, "Data provided by", react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
        target: "_blank",
        href: "https://ethgasstation.info/index.php"
      }, "ETH Gas Station"))))))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("hr", null)), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("hr", null))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "container"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-7 flex_center"
      }, "Total gas required."), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "flex_center col-sm-4"
      }, this.props.two_factor_auth.gas_estimate + this.props.two_factor_auth.second_transaction_gas_estimate)), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "flex_center col-sm-7"
      }, "Transaction Fee ETH @", this.props.two_factor_auth.gas_price, " GWei:"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "flex_center col-sm-4"
      }, this.props.two_factor_auth.eth_transaction_cost)), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "flex_center col-sm-7"
      }, "Transaction Fee USD"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center"
      }, "$", this.dollar_transaction_cost())), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-12"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("hr", null))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center"
      }, "To:"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center",
        title: this.props.two_factor_auth.to
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_small_ui_items_js__WEBPACK_IMPORTED_MODULE_4__[/* Short_Address */ "i"], {
        address: this.props.two_factor_auth.to
      })), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("span", null, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("button", {
        onClick: function onClick() {
          return _this2.copy('to_address');
        },
        className: "btn btn-sm"
      }, "COPY")), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", {
        className: "hidden-off-screen",
        id: "to_address"
      }, this.props.two_factor_auth.to))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center"
      }, "From:"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center",
        title: this.props.two_factor_auth.from
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_small_ui_items_js__WEBPACK_IMPORTED_MODULE_4__[/* Short_Address */ "i"], {
        address: this.props.two_factor_auth.from
      }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", {
        className: "hidden-off-screen",
        id: "from_address"
      }, this.props.two_factor_auth.from)), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("span", null, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("button", {
        onClick: function onClick() {
          return _this2.copy('from_address');
        },
        className: "btn btn-sm"
      }, "COPY")))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center"
      }, "Value Sent"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center"
      }, "Trasaction Fee"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center"
      }, "Total")), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center"
      }, this.props.two_factor_auth.value_ether), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center"
      }, this.props.two_factor_auth.eth_transaction_cost), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center"
      }, this.props.two_factor_auth.total_transaction_cost)), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6 flex_center"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("label", {
        htmlFor: "Current Balace"
      }, "Current Balace")), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6 flex_center"
      }, "Balance remaining")), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6 flex_center"
      }, this.state.balance), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "".concat(this.props.two_factor_auth.remaining_balance < 0 ? "alert-danger" : "", " col-sm-6 flex_center")
      }, this.props.two_factor_auth.remaining_balance)), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-12"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("hr", null))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("label", {
        htmlFor: "Wallet Password"
      }, "Password")), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("input", {
        className: !this.state.incorrect_wallet_password ? "is_valid" : "is_invalid",
        type: "password",
        placeholder: "Wallet Password",
        value: this.props.two_factor_auth.wallet_password,
        onChange: function onChange(event) {
          return _this2.props.dispatch(Object(_redux_store_js__WEBPACK_IMPORTED_MODULE_3__[/* UPDATE_TWO_FACTOR_AUTH */ "g"])(event.target.value, "wallet_password"));
        }
      })), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("button", {
        onClick: this.submit_singed_tansaction,
        disabled: this.props.two_factor_auth.remaining_balance < 0 || this.props.two_factor_auth.transaction_in_progress || !this.props.two_factor_auth.wallet_password,
        className: "btn btn-sm btn-primary"
      }, "Submit"))), this.state.verifying_wallet_password && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        key: "verifying_wallet_password"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-12 flex_center"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("small", {
        className: "alert-link"
      }, "Verifying Password..."))), !this.state.verifying_wallet_password && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        key: "not_verifying_wallet_password"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6 flex_center"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("small", {
        className: "alert-link"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
        href: "#recover_wallet_password"
      }, "Forgot your password?"))), this.state.incorrect_wallet_password && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        key: "incorrect_wallet_password",
        className: "col-sm-6"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("small", {
        className: "text-danger"
      }, "Incorrect wallet password")))))))))))));
    }
  }], [{
    key: "getInitialProps",
    value: function () {
      var _getInitialProps = _asyncToGenerator(
      /*#__PURE__*/
      _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee() {
        return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee$(_context) {
          while (1) {
            switch (_context.prev = _context.next) {
              case 0:
                console.log('TWO FAACOR!!!!');

              case 1:
              case "end":
                return _context.stop();
            }
          }
        }, _callee, this);
      }));

      function getInitialProps() {
        return _getInitialProps.apply(this, arguments);
      }

      return getInitialProps;
    }()
  }]);

  return Two_Factor_Auth;
}(react__WEBPACK_IMPORTED_MODULE_1___default.a.Component);

function mapStateToProps(state) {
  var user = state.user,
      csrf = state.csrf,
      locals = state.locals,
      two_factor_auth = state.two_factor_auth;
  return _objectSpread({}, user, csrf, locals, two_factor_auth);
}

/* harmony default export */ __webpack_exports__["a"] = (Object(react_redux__WEBPACK_IMPORTED_MODULE_2__["connect"])(mapStateToProps)(Two_Factor_Auth));

/***/ }),
/* 30 */,
/* 31 */,
/* 32 */,
/* 33 */,
/* 34 */,
/* 35 */,
/* 36 */,
/* 37 */,
/* 38 */,
/* 39 */,
/* 40 */,
/* 41 */,
/* 42 */,
/* 43 */,
/* 44 */,
/* 45 */,
/* 46 */,
/* 47 */,
/* 48 */,
/* 49 */,
/* 50 */,
/* 51 */,
/* 52 */,
/* 53 */,
/* 54 */,
/* 55 */,
/* 56 */,
/* 57 */,
/* 58 */,
/* 59 */,
/* 60 */,
/* 61 */,
/* 62 */,
/* 63 */,
/* 64 */,
/* 65 */,
/* 66 */,
/* 67 */,
/* 68 */,
/* 69 */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(70);


/***/ }),
/* 70 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1);
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(0);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(5);
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_redux__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react_redux_toastr__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(3);
/* harmony import */ var react_redux_toastr__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_redux_toastr__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(7);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(14);
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _layouts_Main_Layout_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(23);
/* harmony import */ var _components_modals_Two_Factor_auth_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(29);


function _typeof(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; var ownKeys = Object.keys(source); if (typeof Object.getOwnPropertySymbols === 'function') { ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function (sym) { return Object.getOwnPropertyDescriptor(source, sym).enumerable; })); } ownKeys.forEach(function (key) { _defineProperty(target, key, source[key]); }); } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _nonIterableSpread(); }

function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance"); }

function _iterableToArray(iter) { if (Symbol.iterator in Object(iter) || Object.prototype.toString.call(iter) === "[object Arguments]") return Array.from(iter); }

function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) { for (var i = 0, arr2 = new Array(arr.length); i < arr.length; i++) { arr2[i] = arr[i]; } return arr2; } }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }









var Contracts =
/*#__PURE__*/
function (_React$Component) {
  _inherits(Contracts, _React$Component);

  function Contracts(props) {
    var _this;

    _classCallCheck(this, Contracts);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(Contracts).call(this, props));
    _this.state = {
      // user: user,
      // crowdsales: crowdsales,
      place: '',
      map: null,
      map_marker_icons: [],
      infowindow: null,
      current_crowdsale_selected: "",
      zoomed_on_map: "",
      //for zooming in on google maps
      // sale_data:{},
      tokens_for_sale_markup: "",
      bids_for_tokens_markup: "",
      token_amount_bid_for_tokens_input: 1,
      total_ether_bid_for_tokens_input: 0.001,
      //two_factor_auth
      // current_eth_price,
      balance: 0,
      //if not already present....
      transaction_processing: false,
      verifying_wallet_password: false,
      incorrect_wallet_password: false
    };
    return _this;
  }

  _createClass(Contracts, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      var _this2 = this;

      var map_marker = {
        lat: 43.7875445,
        lng: -116.44492709999997
      };
      var map = new google.maps.Map(document.getElementById("marketplace_map"), {
        zoom: 5,
        center: map_marker,
        disableDefaultUI: true
      });
      this.map = map;
      var input = document.getElementById("token_search_input");
      var autocomplete_options = {
        types: ["address"]
      };
      var autocomplete = new google.maps.places.Autocomplete(input, autocomplete_options);
      autocomplete.addListener("place_changed", function () {
        console.log("maps1");
        _this2.state.place = autocomplete.getPlace();

        var lng = _this2.state.place.geometry.location.lng();

        var lat = _this2.state.place.geometry.location.lat();

        console.log({
          lat: lat,
          lng: lng
        });
        var map_marker = {
          lat: lat,
          lng: lng
        };
        console.log(_this2.state.place);
        console.log(map);
        map.panTo(new google.maps.LatLng(lat, lng));
        map.setZoom(15); // var iconBase = 'https://maps.google.com/mapfiles/kml/pal3/';

        var map1_marker = new google.maps.Marker({
          position: map_marker,
          map: map,
          icon: _this2.state.place.icon // icon: iconBase + 'icon23.png'

        });
      });
      this.props.crowdsales.forEach(function (crowdsale) {
        console.log(crowdsale.lat);
        console.log(crowdsale.lng);

        _this2.set_marker(crowdsale.lat, crowdsale.lng, crowdsale.formatted_address, crowdsale.photos[0]);
      }); // CREATED
      //TODO FINISH SOCKETS LATER
      //Purchase_Tokens_For_Sale_Event
      // socket.on("Purchase_Tokens_For_Sale_Event", data => {
      //   console.log("Purchase_Tokens_For_Sale_Event");
      //   console.log(data);
      //   this.remove_token_for_sale_from_crowdsale(data);
      // });
      // //Tokens_For_Sale_Event
      // socket.on("Tokens_For_Sale_Event", data => {
      //   console.log("Tokens_For_Sale_Event");
      //   console.log(data);
      //   this.add_token_for_sale(data);
      // });
      // //Cancel_Tokens_For_Sale_Event
      // socket.on("Cancel_Tokens_For_Sale_Event", data => {
      //   console.log("Cancel_Tokens_For_Sale_Event");
      //   console.log(data);
      //   this.remove_token_for_sale_from_crowdsale(data);
      // });
      // //Bid_For_tokens_Accepted_Event
      // socket.on("Bid_For_tokens_Accepted_Event", data => {
      //   console.log("Bid_For_tokens_Accepted_Event ");
      //   console.log(data);
      //   this.remove_bid_from_crowdsale(data);
      // });
      // //Cancel_Bid_For_Tokens_Event
      // socket.on("Cancel_Bid_For_Tokens_Event", data => {
      //   console.log("Cancel_Bid_For_Tokens_Event");
      //   console.log(data);
      //   this.remove_bid_from_crowdsale(data);
      // });
      // //Bid_For_Tokens_Event
      // socket.on("Bid_For_Tokens_Event", data => {
      //   console.log("Bid_For_Tokens_Event");
      //   this.add_bid_for_tokens(data);
      // });
      //TODO FINISH SOCKETS LATER
      //get data

      console.log("created");
      this.state.current_crowdsale_selected = this.props.crowdsales[0];
    }
  }, {
    key: "submit_singed_tansaction",
    value: function submit_singed_tansaction() {
      hide_modal("two_factor_auth_modal");
      console.log("SEND IT!");
      console.log(this.props.two_factor_auth.fn_data);
      var fn = this.props.two_factor_auth.fn_data.fn;
      var args = this.props.two_factor_auth.fn_data.args;
      fn.apply(void 0, _toConsumableArray(args));
    } //for two factor auth modal

  }, {
    key: "go_to_on_map",
    value: function go_to_on_map(index) {
      console.log("Slider was clicked, index " + index);
      if (this.zoomed_on_map === index) return;
      this.zoomed_on_map = index;
      google.maps.event.trigger(this.map_marker_icons[index], "click");
    }
  }, {
    key: "create_bid_for_tokens",
    value: function create_bid_for_tokens(token_address) {
      var _this3 = this;

      if (!marketplace_vue.user) return alert("You must be logged in to create bids for tokens");
      var token_amount = this.token_amount_bid_for_tokens_input;
      var total_ether = this.total_ether_bid_for_tokens_input;
      disable_ui(jquery__WEBPACK_IMPORTED_MODULE_5___default()("#total_token_bid_input"));
      disable_ui(jquery__WEBPACK_IMPORTED_MODULE_5___default()("#total_ether_bid_input"));
      disable_ui(jquery__WEBPACK_IMPORTED_MODULE_5___default()("#create_bid_btn"));
      hide_modal("bid_for_tokens_modal"); //two factor auth modal

      var two_factor_auth = JSON.stringify(this.props.two_factor_auth); //after we have the info, the user needs to enter a password / verify authority

      this.props.web3.transaction_in_progress = true;

      if (this.props.two_factor_auth.wallet_password) {
        start_spinner("Verifying password");
        this.verifying_wallet_password = true;
      } else {
        start_spinner();
      } //two factor auth modal


      console.log({
        token_address: token_address,
        token_amount: token_amount,
        total_ether: total_ether
      });
      jquery__WEBPACK_IMPORTED_MODULE_5___default.a.post("/create_bid_for_tokens", {
        token_amount: token_amount,
        total_ether: total_ether,
        token_address: token_address,
        _csrf: _csrf,
        two_factor_auth: two_factor_auth
      }, function (resp) {
        console.log(resp);
        stop_spinner();
        enable_ui(jquery__WEBPACK_IMPORTED_MODULE_5___default()("#total_token_bid_input"));
        enable_ui(jquery__WEBPACK_IMPORTED_MODULE_5___default()("#total_ether_bid_input"));
        enable_ui(jquery__WEBPACK_IMPORTED_MODULE_5___default()("#create_bid_btn"));
        _this3.props.web3.transaction_in_progress = false; //two factor auth

        _this3.verifying_wallet_password = false; //two factor auth
        // first check for errors

        if (resp.err) {
          show_modal("bid_for_tokens_modal");
          _this3.props.two_factor_auth.gas_estimate = 0;
          _this3.props.two_factor_auth.wallet_password = "";
          console.log("show it?"); //dont show two factor auth modal

          toast("Error trying to Offer Tokens For Sale", "ERROR"); // show_modal('two_factor_auth_modal')

          toast(resp.err, "ERROR");
        } //if no err, then look for posible responses


        if (!resp.err && resp.resp) {
          if (resp.resp.incorrect_wallet_password) {
            _this3.incorrect_wallet_password = true;
            show_two_factor_auth_modal();
            return toast("Incorrect Password", "ERROR");
          }

          if (resp.resp.two_factor_auth) {
            console.log("Got gas estimate");
            start_spinner("Getting gas estimate");
            _this3.props.two_factor_auth.gas_estimate = resp.resp.two_factor_auth.gas_estimate;
            _this3.props.two_factor_auth.to = resp.resp.two_factor_auth.to;
            _this3.props.two_factor_auth.from = resp.resp.two_factor_auth.from;
            _this3.props.two_factor_auth.value = resp.resp.two_factor_auth.value;
            _this3.props.two_factor_auth.fn_data = {
              fn: _this3.create_bid_for_tokens,
              args: [token_address]
            };
            setTimeout(
            /*#__PURE__*/
            _asyncToGenerator(
            /*#__PURE__*/
            _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee() {
              var _ref2, median_price, median_time;

              return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee$(_context) {
                while (1) {
                  switch (_context.prev = _context.next) {
                    case 0:
                      _context.next = 2;
                      return gas_station_data();

                    case 2:
                      _ref2 = _context.sent;
                      median_price = _ref2.median_price;
                      median_time = _ref2.median_time;
                      _this3.props.two_factor_auth.gas_price = median_price;
                      _this3.props.two_factor_auth.median_time = median_time;
                      stop_spinner();
                      show_modal("two_factor_auth_modal");

                    case 9:
                    case "end":
                      return _context.stop();
                  }
                }
              }, _callee, this);
            })), 0);
          } else if (resp.resp.transaction_processing) {
            //Password was matched, and we will notify via sockets when done!
            _this3.props.web3.transaction_in_progress = true; //reset two_factor_auth credentials

            _this3.props.two_factor_auth.gas_estimate = undefined;
            _this3.props.two_factor_auth.wallet_password = undefined;
            _this3.props.two_factor_auth.to = undefined;
            _this3.props.two_factor_auth.from = undefined;
            _this3.props.two_factor_auth.value = undefined;
            _this3.second_transaction_gas_estimate = 0; //specific to offer tokens for sale

            hide_modal("two_factor_auth_modal");
            dynamic_message("warning", "Transaction Processing......");
            return toast("Transaction processing.....", "INFO"); //two factor auth

            _this3.token_amount_bid_for_tokens_input = 0;
            _this3.total_ether_bid_for_tokens_input = 0;
          }
        }
      });
    }
  }, {
    key: "html_for_bid_for_tokens",
    value: function html_for_bid_for_tokens(bid_for_tokens, index) {
      var eth_price = web3.fromWei(bid_for_tokens.wei_amount, "ether");
      return "\n      <div className=\"card\">\n        <div className=\"card-body p-4\">\n          <div className=\"absolute top right\">\n            <p className=\"card-text\">ETH per token - ".concat(eth_price / bid_for_tokens.token_amount, "</p>\n\n          </div>\n\n          <p className=\"card-text\">Number of tokens - ").concat(bid_for_tokens.token_amount, "</p>\n          <p className=\"card-text\">Total price in ETH - ").concat(eth_price, "</p>\n          <span className=\"card-text absolute bottom right\">Posted on ").concat(moment(bid_for_tokens.time * 1000).format("MM/DD/YY hh:mm:ss a"), "</span>\n          <span className=\"card-text absolute bottom left\">Bidder ").concat(short_address(bid_for_tokens.bidder_address), "</span>\n\n\n          <a href=\"#\" data-dismiss=\"modal\" onclick=\"marketplace_vue.accept_bid_for_token_marketplace(").concat(index, ")\"  className=\"btn btn-outline-danger\">SELL</a>\n        </div>\n      </div>\n      ");
    }
  }, {
    key: "create_crowdsale_bid_for_tokens_data_view",
    value: function create_crowdsale_bid_for_tokens_data_view(crowdsale) {
      var _this4 = this;

      this.bids_for_tokens_markup = ""; // console.log(crowdsale)
      // const crowdsale = crowdsale

      this.state.current_crowdsale_selected = crowdsale;
      var bids_for_tokens = crowdsale.bids_for_tokens;
      bids_for_tokens.forEach(function (bid_for_tokens, index) {
        _this4.bids_for_tokens_markup += _this4.html_for_bid_for_tokens(bid_for_tokens, index);
      });
    }
  }, {
    key: "html_for_tokens_for_sale",
    value: function html_for_tokens_for_sale(token_for_sale, index) {
      var eth_price = web3.fromWei(token_for_sale.wei_amount, "ether");
      return "\n      <div className=\"card\">\n        <div className=\"card-body p-4\">\n          <div className=\"absolute top right\">\n            <p className=\"card-text\">ETH per token - ".concat(eth_price / token_for_sale.token_amount, "</p>\n\n          </div>\n\n          <p className=\"card-text\">Number of tokens - ").concat(token_for_sale.token_amount, "</p>\n          <p className=\"card-text\">Total price in ETH - ").concat(eth_price, "</p>\n          <span className=\"card-text absolute bottom right\">Posted on ").concat(moment(token_for_sale.time * 1000).format("MM/DD/YY hh:mm:ss a"), "</span>\n          <span className=\"card-text absolute bottom left\">Seller ").concat(short_address(token_for_sale.seller_address), "</span>\n          \n\n          <a href=\"#\" data-dismiss=\"modal\" onclick=\"marketplace_vue.buy_token_marketplace(").concat(index, ")\" className=\"btn btn-outline-success\">BUY</a>\n        </div>\n      </div>\n      ");
    }
  }, {
    key: "create_crowdsale_tokens_for_sale_data_view",
    value: function create_crowdsale_tokens_for_sale_data_view(crowdsale) {
      var _this5 = this;

      this.setState({
        tokens_for_sale_markup: ""
      });
      this.setState({
        current_crowdsale_selected: crowdsale
      });
      var tokens_for_sale = crowdsale.tokens_for_sale;
      tokens_for_sale.forEach(function (token_for_sale, index) {
        _this5.state.tokens_for_sale_markup += _this5.html_for_tokens_for_sale(token_for_sale, index);
      });
    }
  }, {
    key: "accept_bid_for_token_marketplace",
    value: function accept_bid_for_token_marketplace(index) {
      var _this6 = this;

      if (!marketplace_vue.user) return alert("You must be logged in to do that"); // disable_ui(e.target)

      var crowdsale = this.state.current_crowdsale_selected;
      var bid_for_token_data = crowdsale.bids_for_tokens[index];
      console.log(bid_for_token_data); //two factor auth modal

      var two_factor_auth = JSON.stringify(this.props.two_factor_auth); //after we have the info, the user needs to enter a password / verify authority

      this.props.web3.transaction_in_progress = true;

      if (this.props.two_factor_auth.wallet_password) {
        start_spinner("Verifying password");
        this.verifying_wallet_password = true;
      } else {
        start_spinner();
      } //two factor auth modal


      jquery__WEBPACK_IMPORTED_MODULE_5___default.a.post("/accept_bid_for_token", _objectSpread({}, bid_for_token_data, {
        _csrf: _csrf,
        two_factor_auth: two_factor_auth,
        user_address: this.props.user.wallet_addresses[0]
      }), function (resp) {
        console.log(resp);
        stop_spinner();
        _this6.props.web3.transaction_in_progress = false; //two factor auth

        _this6.verifying_wallet_password = false; //two factor auth
        // first check for errors

        if (resp.err) {
          _this6.props.web3.transaction_in_progress = false;
          _this6.props.two_factor_auth.gas_estimate = 0;
          _this6.props.two_factor_auth.wallet_password = "";
          console.log("show it?"); //dont show two factor auth modal

          toast("Error trying to Accept Bid For Tokens", "ERROR"); // show_modal('two_factor_auth_modal')

          toast(resp.err, "ERROR");
        } //if no err, then look for posible responses


        if (!resp.err && resp.resp) {
          if (resp.resp.incorrect_wallet_password) {
            _this6.incorrect_wallet_password = true;
            show_two_factor_auth_modal();
            return toast("Incorrect Password", "ERROR");
          }

          if (resp.resp.two_factor_auth) {
            console.log("Got gas estimate");
            start_spinner("Getting gas estimate");
            _this6.props.two_factor_auth.gas_estimate = resp.resp.two_factor_auth.gas_estimate;
            _this6.props.two_factor_auth.to = resp.resp.two_factor_auth.to;
            _this6.props.two_factor_auth.from = resp.resp.two_factor_auth.from;
            _this6.props.two_factor_auth.value = resp.resp.two_factor_auth.value;
            _this6.second_transaction_gas_estimate = 87343; //to include the second transaction for selling tokens..

            _this6.props.two_factor_auth.fn_data = {
              fn: _this6.accept_bid_for_token_marketplace,
              args: [index]
            };
            setTimeout(
            /*#__PURE__*/
            _asyncToGenerator(
            /*#__PURE__*/
            _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee2() {
              var _ref4, median_price, median_time;

              return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee2$(_context2) {
                while (1) {
                  switch (_context2.prev = _context2.next) {
                    case 0:
                      _context2.next = 2;
                      return gas_station_data();

                    case 2:
                      _ref4 = _context2.sent;
                      median_price = _ref4.median_price;
                      median_time = _ref4.median_time;
                      _this6.props.two_factor_auth.gas_price = median_price;
                      _this6.props.two_factor_auth.median_time = median_time;
                      stop_spinner();
                      show_modal("two_factor_auth_modal");

                    case 9:
                    case "end":
                      return _context2.stop();
                  }
                }
              }, _callee2, this);
            })), 0);
          } else if (resp.resp.transaction_processing) {
            //Password was matched, and we will notify via sockets when done!
            _this6.props.web3.transaction_in_progress = true; //reset two_factor_auth credentials

            _this6.props.two_factor_auth.gas_estimate = undefined;
            _this6.props.two_factor_auth.wallet_password = undefined;
            _this6.props.two_factor_auth.to = undefined;
            _this6.props.two_factor_auth.from = undefined;
            _this6.props.two_factor_auth.value = undefined;
            _this6.second_transaction_gas_estimate = 0; //specific to offer tokens for sale

            hide_modal("two_factor_auth_modal");
            dynamic_message("warning", "Transaction Processing......");
            return toast("Transaction processing.....", "INFO");
          }
        }
      });
    }
  }, {
    key: "buy_token_marketplace",
    value: function buy_token_marketplace(index) {
      var _this7 = this;

      if (!marketplace_vue.user) return alert("You must be logged in to do that");
      var token_for_sale_data = this.state.current_crowdsale_selected.tokens_for_sale[index];
      console.log(token_for_sale_data); //two factor auth modal

      var two_factor_auth = JSON.stringify(this.props.two_factor_auth); //after we have the info, the user needs to enter a password / verify authority

      this.props.web3.transaction_in_progress = true;

      if (this.props.two_factor_auth.wallet_password) {
        start_spinner("Verifying password");
        this.verifying_wallet_password = true;
      } else {
        start_spinner();
      } //two factor auth modal


      jquery__WEBPACK_IMPORTED_MODULE_5___default.a.post("/buy_token_marketplace", _objectSpread({}, token_for_sale_data, {
        _csrf: _csrf,
        two_factor_auth: two_factor_auth
      }), function (resp) {
        console.log(resp);
        stop_spinner();
        _this7.props.web3.transaction_in_progress = false; //two factor auth

        _this7.verifying_wallet_password = false; //two factor auth
        // first check for errors

        if (resp.err) {
          // show_modal('bid_for_tokens_modal')
          _this7.props.web3.transaction_in_progress = false;
          _this7.props.two_factor_auth.gas_estimate = 0;
          _this7.props.two_factor_auth.wallet_password = "";
          console.log("show it?"); //dont show two factor auth modal

          toast("Error trying to Offer Tokens For Sale", "ERROR"); // show_modal('two_factor_auth_modal')

          toast(resp.err, "ERROR");
        } //if no err, then look for posible responses


        if (!resp.err && resp.resp) {
          if (resp.resp.incorrect_wallet_password) {
            _this7.incorrect_wallet_password = true;
            show_two_factor_auth_modal();
            return toast("Incorrect Password", "ERROR");
          }

          if (resp.resp.two_factor_auth) {
            console.log("Got gas estimate");
            start_spinner("Getting gas estimate");
            _this7.props.two_factor_auth.gas_estimate = resp.resp.two_factor_auth.gas_estimate;
            _this7.props.two_factor_auth.to = resp.resp.two_factor_auth.to;
            _this7.props.two_factor_auth.from = resp.resp.two_factor_auth.from;
            _this7.props.two_factor_auth.value = resp.resp.two_factor_auth.value; // this.second_transaction_gas_estimate = 420609//to include the second transaction..

            _this7.props.two_factor_auth.fn_data = {
              fn: _this7.buy_token_marketplace,
              args: [index]
            };
            setTimeout(
            /*#__PURE__*/
            _asyncToGenerator(
            /*#__PURE__*/
            _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee3() {
              var _ref6, median_price, median_time;

              return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee3$(_context3) {
                while (1) {
                  switch (_context3.prev = _context3.next) {
                    case 0:
                      _context3.next = 2;
                      return gas_station_data();

                    case 2:
                      _ref6 = _context3.sent;
                      median_price = _ref6.median_price;
                      median_time = _ref6.median_time;
                      _this7.props.two_factor_auth.gas_price = median_price;
                      _this7.props.two_factor_auth.median_time = median_time;
                      stop_spinner();
                      show_modal("two_factor_auth_modal");

                    case 9:
                    case "end":
                      return _context3.stop();
                  }
                }
              }, _callee3, this);
            })), 0);
          } else if (resp.resp.transaction_processing) {
            //Password was matched, and we will notify via sockets when done!
            _this7.props.web3.transaction_in_progress = true; //reset two_factor_auth credentials

            _this7.props.two_factor_auth.gas_estimate = undefined;
            _this7.props.two_factor_auth.wallet_password = undefined;
            _this7.props.two_factor_auth.to = undefined;
            _this7.props.two_factor_auth.from = undefined;
            _this7.props.two_factor_auth.value = undefined;
            _this7.second_transaction_gas_estimate = 0; //specific to offer tokens for sale

            hide_modal("two_factor_auth_modal");
            dynamic_message("warning", "Transaction Processing......");
            return toast("Transaction processing.....", "INFO"); //two factor auth

            _this7.token_amount_bid_for_tokens_input = 0;
            _this7.total_ether_bid_for_tokens_input = 0;
          }
        }
      });
    }
  }, {
    key: "like",
    value: function like(crowdsale_id) {
      var _this8 = this;

      console.log(crowdsale_id);
      jquery__WEBPACK_IMPORTED_MODULE_5___default.a.post("/like", {
        crowdsale_id: crowdsale_id,
        _csrf: _csrf
      }, function (resp) {
        if (resp.resp) {
          console.log(resp.resp);
          _this8.props.user.liked_crowdsales = resp.resp.updated_user_likes;
          _this8.props.crowdsales.user_likes = resp.resp.updated_crowdsale_user_likes;
        } else if (resp.err) {
          toast("Error", "ERROR");
        }
      });
    }
  }, {
    key: "set_marker",
    value: function set_marker(lat, lng, formatted_address, img_src) {
      console.log("set");
      var map1_marker = new google.maps.Marker({
        position: {
          lat: lat,
          lng: lng
        },
        map: this.map,
        title: formatted_address,
        animation: google.maps.Animation.DROP // icon: place.icon
        // icon: iconBase + 'icon23.png'

      }); // var infowindow

      map1_marker.addListener("click", function () {
        if (marketplace_vue.infowindow) marketplace_vue.infowindow.close();
        this.map.setZoom(15);
        this.map.panTo(map1_marker.getPosition()); //incase there is no IMG, but ofcourse there WILL be, right?

        var crowdsale_img = img_src ? "/crowdsale_photos/".concat(img_src) : "/img/house-placeholder.jpg";
        marketplace_vue.infowindow = new google.maps.InfoWindow({
          content: "<img height=\"40px\" src=\"".concat(crowdsale_img, "\"></img><br />").concat(formatted_address),
          maxWidth: 100
        });
        marketplace_vue.infowindow.open(this.map, map1_marker);
      });
      this.map_marker_icons.push(map1_marker);
    }
  }, {
    key: "get_tokens_for_sale",
    value: function get_tokens_for_sale(token_address, crowdsale_index) {
      jquery__WEBPACK_IMPORTED_MODULE_5___default.a.get("/get_total_token_objs_for_sale/".concat(token_address), function (resp) {
        console.log(resp);
        console.log(crowdsale_index); // var new_crowdsale_data = {...marketplace_vue.crowdsales[crowdsale_index], bids_for_tokens:resp.resp.number_of_token_objects }
        // $(`[data-tokens_for_sale = "${token_address}"]`).text(resp.resp.number_of_token_objects)
      });
    }
  }, {
    key: "get_total_bids_for_token",
    value: function get_total_bids_for_token(token_address, crowdsale_index) {
      jquery__WEBPACK_IMPORTED_MODULE_5___default.a.get("/get_total_bids_for_token/".concat(token_address), function (resp) {
        console.log(resp);
        console.log(crowdsale_index); // var new_crowdsale_data = {...marketplace_vue.crowdsales[crowdsale_index], bids_for_tokens:resp.resp.number_of_token_objects }

        jquery__WEBPACK_IMPORTED_MODULE_5___default()("[data-bid_count = \"".concat(token_address, "\"]")).text(resp.resp.bid_count);
      });
    }
  }, {
    key: "remove_bid_from_crowdsale",
    value: function remove_bid_from_crowdsale(data) {
      console.log({
        data: data
      });
      var bidder_index = data.bidder_index,
          token_index = data.token_index,
          token_address = data.token_address;
      var crowdsale_index = marketplace_vue.crowdsales.findIndex(function (crowdsale) {
        return crowdsale.token_address == token_address;
      });
      console.log({
        crowdsale_index: crowdsale_index
      });
      var bid_index = marketplace_vue.crowdsales[crowdsale_index].bids_for_tokens.findIndex(function (bid) {
        return bid.bidder_index == bidder_index && bid.token_index == token_index;
      });
      console.log({
        bid_index: bid_index
      });
      marketplace_vue.crowdsales[crowdsale_index].bids_for_tokens.splice(bid_index, 1);
      this.create_crowdsale_bid_for_tokens_data_view(marketplace_vue.current_crowdsale_selected);
    }
  }, {
    key: "remove_token_for_sale_from_crowdsale",
    value: function remove_token_for_sale_from_crowdsale(data) {
      console.log(data);
      var seller_index = data.seller_index,
          token_index = data.token_index,
          token_address = data.token_address;
      var crowdsale_index = marketplace_vue.crowdsales.findIndex(function (crowdsale) {
        return crowdsale.token_address == token_address;
      });
      console.log({
        crowdsale_index: crowdsale_index
      });
      var sale_index = marketplace_vue.crowdsales[crowdsale_index].tokens_for_sale.findIndex(function (bid) {
        marketplace_vue.crowdsales[index].tokens_for_sale.splice(sale_index, 1);
        return bid.seller_index == seller_index && bid.token_index == token_index;
      });
      console.log({
        sale_index: sale_index
      });
      this.create_crowdsale_tokens_for_sale_data_view(marketplace_vue.current_crowdsale_selected);
    }
  }, {
    key: "add_token_for_sale",
    value: function add_token_for_sale(data) {
      var crowdsale_index = marketplace_vue.crowdsales.findIndex(function (cs) {
        return cs.token_address == data.token_address;
      });
      marketplace_vue.crowdsales[crowdsale_index].tokens_for_sale.push(data);
      this.create_crowdsale_tokens_for_sale_data_view(marketplace_vue.current_crowdsale_selected);
    }
  }, {
    key: "add_bid_for_tokens",
    value: function add_bid_for_tokens(data) {
      var token_address = data.token_address,
          bidder_address = data.bidder_address,
          token_amount = data.token_amount,
          wei_amount = data.wei_amount,
          bidder_index = data.bidder_index,
          token_index = data.token_index;
      var index = marketplace_vue.crowdsales.findIndex(function (crowdsale) {
        return crowdsale.token_address == token_address;
      });
      marketplace_vue.crowdsales[index].bids_for_tokens.push({
        token_address: token_address,
        bidder_address: bidder_address,
        token_amount: token_amount,
        time: new Date().getTime() / 1000,
        wei_amount: wei_amount,
        bidder_index: bidder_index,
        token_index: token_index
      });
      this.create_crowdsale_bid_for_tokens_data_view(marketplace_vue.current_crowdsale_selected);
    }
  }, {
    key: "render",
    value: function render() {
      var _this9 = this;

      return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_layouts_Main_Layout_js__WEBPACK_IMPORTED_MODULE_6__[/* default */ "a"], null, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "container-fluid"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("br", null), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("br", null), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("ul", {
        className: "nav"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
        className: "nav-item"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
        className: "nav-link active",
        href: "#"
      }, "Appreciation")), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
        className: "nav-item"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
        className: "nav-link",
        href: "#"
      }, "New")), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
        className: "nav-item"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
        className: "nav-link",
        href: "#"
      }, "More Filters")))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "input-group mb-3"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "input-group-prepend"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("span", {
        className: "input-group-text",
        id: "basic-addon1"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("i", {
        style: {
          fontSize: '30px'
        },
        className: "fa fa-search pr-1",
        "aria-hidden": "true"
      }))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("input", {
        id: "token_search_input",
        type: "text",
        className: "form-control",
        placeholder: "Address search",
        "aria-label": "Address search",
        "aria-describedby": "basic-addon1"
      })))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row no-gutters"
      }, this.props.crowdsales.map(function (crowdsale, key) {
        return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
          onClick: _this9.go_to_on_map(key),
          className: "col-lg-6"
        });
      }))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        id: "marketplace_map"
      }))), this.state.current_crowdsale_selected && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "modal fade tokens_for_sale_modal",
        tabindex: "-1",
        role: "dialog"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "modal-dialog ",
        role: "document"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "modal-content"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "modal-header"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("h5", {
        className: "modal-title"
      }, this.state.current_crowdsale_selected.formatted_address, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("br", null), " estimated home value", " ", this.state.current_crowdsale_selected.zillow_data.zestimate, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("br", null), " Total tokens -", " ", this.state.current_crowdsale_selected.goal / this.state.current_crowdsale_selected.rate), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("button", {
        onClick: function onClick() {
          return _this9.create_crowdsale_bid_for_tokens_data_view(current_crowdsale_selected);
        },
        className: "btn btn-outline-secondary",
        "data-dismiss": "modal",
        "data-toggle": "modal",
        "data-target": "bid_for_tokens_modal"
      }, "BID"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("button", {
        type: "button",
        className: "close",
        "data-dismiss": "modal",
        "aria-label": "Close"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("span", {
        "aria-hidden": "true"
      }, "\xD7"))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "modal-body"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "container-fluid"
      }, this.state.tokens_for_sale_markup)), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "modal-footer"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("button", {
        type: "button",
        className: "btn btn-secondary",
        "data-dismiss": "modal"
      }, "Close"))))), this.state.current_crowdsale_selected && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "modal fade bid_for_tokens_modal",
        tabindex: "-1",
        role: "dialog",
        id: "bid_for_tokens_modal"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "modal-dialog ",
        role: "document"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "modal-content"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "modal-header"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("h5", {
        className: "modal-title"
      }, this.state.current_crowdsale_selected.formatted_address, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("br", null), " estimated home value $", this.state.current_crowdsale_selected.zillow_data.zestimate, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("br", null), " Total tokens -", " ", this.state.current_crowdsale_selected.goal / this.state.current_crowdsale_selected.rate), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("button", {
        onClick: function onClick() {
          return _this9.create_crowdsale_tokens_for_sale_data_view(current_crowdsale_selected);
        },
        className: "btn btn-outline-success",
        "data-toggle": "modal",
        "data-target": "tokens_for_sale_modal",
        "data-dismiss": "modal",
        "aria-label": "tokens for sale"
      }, "SALE"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("button", {
        type: "button",
        className: "close",
        "data-dismiss": "modal",
        "aria-label": "Close"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("span", {
        "aria-hidden": "true"
      }, "\xD7"))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "modal-body"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        "v-html": ""
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-12 center-text"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", null, "Create a bid for this token"))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-3 mx-auto"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "form-group row"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("label", {
        for: "token_amount",
        className: "col-sm-12 col-form-label"
      }, "Token Amount"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-12"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("input", {
        id: "total_token_bid_input",
        className: "form-control form-control-sm",
        type: "number",
        name: "token_amount",
        "v-model": "token_amount_bid_for_tokens_input",
        placeholder: "# tokens you want to bid for"
      })))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-3 mx-auto"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "form-group row"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("label", {
        for: "total_ether",
        className: "col-sm-12 col-form-label"
      }, "Total Ether"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-12"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("input", {
        id: "total_ether_bid_input",
        className: "form-control form-control-sm",
        type: "number",
        name: "total_ether",
        "v-model": "total_ether_bid_for_tokens_input",
        placeholder: "total amount of ether for you bid"
      })))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-3 mt-4 mx-auto"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("button", {
        id: "create_bid_btn",
        onClick: function onClick() {
          return _this9.create_bid_for_tokens(current_crowdsale_selected.token_address);
        },
        className: "btn btn-outline-success"
      }, "CREATE BID")))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "Name"
      }, this.state.bids_for_tokens_markup)), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "modal-footer"
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("button", {
        type: "button",
        className: "btn btn-secondary",
        "data-dismiss": "modal"
      }, "Close"))))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_components_modals_Two_Factor_auth_js__WEBPACK_IMPORTED_MODULE_7__[/* default */ "a"], null)), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("script", {
        src: "/js/components/like-btn.js"
      }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("script", {
        src: "/js/components/mini-slider.js"
      }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("script", {
        src: "/js/components/boots-carousel.js"
      }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("script", {
        src: "/js/components/test-carousel.js"
      }));
    }
  }]);

  return Contracts;
}(react__WEBPACK_IMPORTED_MODULE_1___default.a.Component);

function mapStateToProps(state) {
  var user = state.user,
      csrf = state.csrf,
      locals = state.locals,
      crowdsales = state.crowdsales,
      two_factor_auth = state.two_factor_auth;
  return _objectSpread({}, user, csrf, locals, crowdsales, two_factor_auth);
}

/* harmony default export */ __webpack_exports__["default"] = (Object(react_redux__WEBPACK_IMPORTED_MODULE_2__["connect"])(mapStateToProps)(Object(next_router__WEBPACK_IMPORTED_MODULE_4__["withRouter"])(Contracts)));

/***/ })
/******/ ]);