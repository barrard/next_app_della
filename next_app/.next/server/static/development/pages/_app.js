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
/******/ 	return __webpack_require__(__webpack_require__.s = 0);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./components/loading_bar.js":
/*!***********************************!*\
  !*** ./components/loading_bar.js ***!
  \***********************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/router */ "next/router");
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var nprogress__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! nprogress */ "nprogress");
/* harmony import */ var nprogress__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(nprogress__WEBPACK_IMPORTED_MODULE_1__);


/* NProgress bar setup */

next_router__WEBPACK_IMPORTED_MODULE_0___default.a.events.on('routeChangeStart', function (url) {
  console.log("Loading: ".concat(url));
  nprogress__WEBPACK_IMPORTED_MODULE_1___default.a.start();
});
next_router__WEBPACK_IMPORTED_MODULE_0___default.a.events.on('routeChangeComplete', function () {
  return nprogress__WEBPACK_IMPORTED_MODULE_1___default.a.done();
});
next_router__WEBPACK_IMPORTED_MODULE_0___default.a.events.on('routeChangeError', function () {
  return nprogress__WEBPACK_IMPORTED_MODULE_1___default.a.done();
});
/* NProgress bar setup */

/***/ }),

/***/ "./components/utils/index.js":
/*!***********************************!*\
  !*** ./components/utils/index.js ***!
  \***********************************/
/*! exports provided: categories, home_styles, agreement_types, retry */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "categories", function() { return categories; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "home_styles", function() { return home_styles; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "agreement_types", function() { return agreement_types; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "retry", function() { return retry; });
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/regenerator */ "@babel/runtime/regenerator");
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

/***/ "./pages/_app.js":
/*!***********************!*\
  !*** ./pages/_app.js ***!
  \***********************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _components_loading_bar_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../components/loading_bar.js */ "./components/loading_bar.js");
/* harmony import */ var next_app__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/app */ "next/app");
/* harmony import */ var next_app__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(next_app__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _redux_app_with_store_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../redux/app_with_store.js */ "./redux/app_with_store.js");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react-redux */ "react-redux");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_redux__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var react_redux_toastr__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react-redux-toastr */ "react-redux-toastr");
/* harmony import */ var react_redux_toastr__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(react_redux_toastr__WEBPACK_IMPORTED_MODULE_5__);
var _jsxFileName = "/home/dave/code/nextjs/next_app_della/next_app/pages/_app.js";

function _typeof(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }





 // import {actionTypes} from '../redux/store'

 // const {SET_CSRF, SET_USER} = actionTypes; 

var MyApp =
/*#__PURE__*/
function (_App) {
  _inherits(MyApp, _App);

  /* Component ,  router ,  _app ,  initialReduxState ,  reduxStore */
  function MyApp(props) {
    _classCallCheck(this, MyApp);

    return _possibleConstructorReturn(this, _getPrototypeOf(MyApp).call(this, props)); // console.log('initialReduxState')
    // console.log(props.initialReduxState)
    // console.log('initialReduxState')
    // for(let k in props ){
    //     logger.log('My_App prop.k'.magenta)
    //     logger.log(k)
    // }
    // logger.log(props.Component)//The page being loaded
  } // static async getInitialProps (appContext) {
  //   console.log("getInitialProps _app")
  //   console.log("getInitialProps _app")

  /* Component, router, ctx */
  // for(let k in appContext){
  //     console.log('getInitialProps appContect')
  //     console.log(k)
  // }

  /* err, req, res ONLY ON SERVER */

  /* BOTH CLIENT AND SERVER pathname, query, aspPath, reduxStore */
  // for(let k in appContext.ctx){
  //     console.log('appContext.ctx')
  //     console.log(k)
  // }
  // if(appContext.ctx.req && appContext.ctx.req.user){
  //   logger.log('GOT A USER HERE')
  //   appContext.ctx.reduxStore.dispatch({
  //     type:SET_USER,
  //     user:appContext.ctx.req.user    
  // })
  // }
  // if(appContext.ctx.res){
  //   appContext.ctx.reduxStore.dispatch({
  //         type:SET_CSRF,
  //         csrf:appContext.ctx.res.locals.csrf_token_function()    
  //     })
  // }
  // if(appContext.ctx && appContext.ctx.pathname){
  //   let {app} = appContext.ctx.reduxStore.getState()
  //   let path = appContext.ctx.pathname
  //   console.log('Check for user?')
  //   if(path == '/login'){
  //     console.log(app)
  //     if(app.user){
  //       console.log('YOU ARE ALREADY LOGGED INNN!!!!!//TODOO')
  //     }
  //   }
  // }
  // return  appContext.ctx.reduxStore.getState() 
  // }


  _createClass(MyApp, [{
    key: "render",
    value: function render() {
      var _this$props = this.props,
          Component = _this$props.Component,
          pageProps = _this$props.pageProps,
          reduxStore = _this$props.reduxStore; // console.log({Component, pageProps, reduxStore})
      // console.log('pageProps')
      // console.log(pageProps)
      // console.log('pageProps')

      return react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(next_app__WEBPACK_IMPORTED_MODULE_1__["Container"], {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 87
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(react_redux__WEBPACK_IMPORTED_MODULE_4__["Provider"], {
        store: reduxStore,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 88
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_2___default.a.Fragment, null, react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(react_redux_toastr__WEBPACK_IMPORTED_MODULE_5___default.a, {
        timeOut: 4000,
        newestOnTop: false,
        preventDuplicates: true,
        position: "top-left",
        transitionIn: "fadeIn",
        transitionOut: "fadeOut",
        progressBar: true,
        showCloseButton: false,
        closeOnToastrClick: true,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 90
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(Component, _extends({}, pageProps, {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 100
        },
        __self: this
      })))));
    }
  }]);

  return MyApp;
}(next_app__WEBPACK_IMPORTED_MODULE_1___default.a);

/* harmony default export */ __webpack_exports__["default"] = (Object(_redux_app_with_store_js__WEBPACK_IMPORTED_MODULE_3__["default"])(MyApp));

/***/ }),

/***/ "./redux/app_with_store.js":
/*!*********************************!*\
  !*** ./redux/app_with_store.js ***!
  \*********************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/regenerator */ "@babel/runtime/regenerator");
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/router */ "next/router");
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./store */ "./redux/store.js");
/* harmony import */ var isomorphic_fetch__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! isomorphic-fetch */ "isomorphic-fetch");
/* harmony import */ var isomorphic_fetch__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(isomorphic_fetch__WEBPACK_IMPORTED_MODULE_4__);

var _jsxFileName = "/home/dave/code/nextjs/next_app_della/next_app/redux/app_with_store.js";

function _typeof(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _extends() { _extends = Object.assign || function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; var ownKeys = Object.keys(source); if (typeof Object.getOwnPropertySymbols === 'function') { ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function (sym) { return Object.getOwnPropertyDescriptor(source, sym).enumerable; })); } ownKeys.forEach(function (key) { _defineProperty(target, key, source[key]); }); } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }

// import dotenv from 'dotenv';

 // import { actionTypes } from "../redux/store";


 // dotenv.config();

var isServer = typeof window === "undefined";
var __NEXT_REDUX_STORE__ = "__NEXT_REDUX_STORE__";

function getOrCreateStore(initialState) {
  // Always make a new store if server, otherwise state is shared between requests
  if (isServer) {
    return Object(_store__WEBPACK_IMPORTED_MODULE_3__["initializeStore"])(initialState);
  } // Create store if unavailable on the client and set it on the window object


  if (!window[__NEXT_REDUX_STORE__]) {
    window[__NEXT_REDUX_STORE__] = Object(_store__WEBPACK_IMPORTED_MODULE_3__["initializeStore"])(initialState);
  }

  return window[__NEXT_REDUX_STORE__];
}

/* harmony default export */ __webpack_exports__["default"] = (function (App) {
  return (
    /*#__PURE__*/
    function (_React$Component) {
      _inherits(AppWithRedux, _React$Component);

      _createClass(AppWithRedux, [{
        key: "componentDidMount",
        value: function componentDidMount() {
          console.log('APP WITH STORR DID MOUINT');
        }
      }], [{
        key: "getInitialProps",
        value: function () {
          var _getInitialProps = _asyncToGenerator(
          /*#__PURE__*/
          _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee(appContext) {
            var log, reduxStore, locals, user, has_email_token, has_phone_token, _appContext$ctx, pathname, res, _reduxStore, state, _user, _user2, crowdsale_id, user_crowdsale, API_SERVER, crowdsale, _user_crowdsale, appProps;

            return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee$(_context) {
              while (1) {
                switch (_context.prev = _context.next) {
                  case 0:
                    log = function _ref(msg) {
                      var isServer = appContext.ctx.req ? true : false;
                      if (isServer) return logger.log(msg); // else return console.log(msg)
                    };

                    // log("getInitialProps app_with_store");

                    /* Component, router, ctx */
                    // for (let k in appContext) {
                    // log('getInitialProps appContect'.green)
                    // log(k)
                    // }

                    /* err, req, res, pathname, query, aspPath */
                    // for(let k in appContext.ctx){
                    // log('appContext.ctx'.yellow)
                    // log(k)
                    // }
                    // Get or Create the store with `undefined` as initialState
                    // This allows you to set a custom default initialState
                    reduxStore = getOrCreateStore(); // Provide the store to getInitialProps of pages

                    appContext.ctx.reduxStore = reduxStore;
                    /* On the server we have acces to the req, res, and we can see if user exists */

                    if (appContext.ctx.req) {
                      log(appContext.router.pathname);
                      log('Guarns for sharns on the server'); // log(appContext.ctx.res)

                      /* Set the CSRF everytime, from the server */

                      reduxStore.dispatch(Object(_store__WEBPACK_IMPORTED_MODULE_3__["SET_CSRF"])(appContext.ctx.res.locals.csrf_token_function()));
                      /* Better yet, set all locals here */

                      locals = appContext.ctx.res.locals;
                      log({
                        locals: locals
                      });
                      reduxStore.dispatch(Object(_store__WEBPACK_IMPORTED_MODULE_3__["SET_LOCALS"])(locals));
                      logger.log('fuck this');

                      if (appContext.ctx.req.user) {
                        // log("appContext.ctx.req.user");
                        user = appContext.ctx.req.user; // log(user);
                        // log(appContext.ctx.req.session);

                        /* For account-profile page */

                        has_email_token = appContext.ctx.req.session.email_token;
                        has_phone_token = appContext.ctx.req.session.phone_token;
                        user.has_email_token = has_email_token ? true : false;
                        user.has_phone_token = has_phone_token ? true : false;
                        reduxStore.dispatch(Object(_store__WEBPACK_IMPORTED_MODULE_3__["SET_USER"])(user));
                      }
                    }
                    /* This could run on server or client, we should always have access to pathane, and redux */


                    if (!(appContext.ctx && appContext.ctx.pathname && appContext.ctx.reduxStore)) {
                      _context.next = 31;
                      break;
                    }

                    _appContext$ctx = appContext.ctx, pathname = _appContext$ctx.pathname, res = _appContext$ctx.res, _reduxStore = _appContext$ctx.reduxStore;
                    state = _reduxStore.getState(); // log({state})
                    // log(state.user)

                    user = state.user;
                    if (user.user) _user = user, user = _user.user; // log(user.user)
                    // log({user})
                    // log({primary_email})
                    // log("Check for user?");
                    // log({ pathname });
                    //TODO make thiss a function, and just pass in app,  path?

                    if (!(user && Object.keys(user).length)) {
                      _context.next = 29;
                      break;
                    }

                    if (!(pathname == "/login" || pathname == "/signup" || pathname == "/landing")) {
                      _context.next = 14;
                      break;
                    }

                    //routes to avoid when active user
                    // log("YOU ARE ALREADY LOGGED INNN!!!!!//TODOO");
                    if (res) {
                      /* If were on the server side */
                      res.writeHead(302, {
                        Location: "/account-profile"
                      });
                      res.end();
                    } else {
                      /* If were on the client side */
                      next_router__WEBPACK_IMPORTED_MODULE_2___default.a.push("/account-profile");
                    }

                    _context.next = 27;
                    break;

                  case 14:
                    /* got a user, on the correct page */

                    /* Maybe also check for the user_crowdsale */
                    _user2 = user, crowdsale_id = _user2.crowdsale_id;
                    user_crowdsale = state.crowdsales.user_crowdsale;

                    if (!(crowdsale_id && !Object.keys(user_crowdsale).length)) {
                      _context.next = 27;
                      break;
                    }

                    // log("GET IT~~~~");
                    API_SERVER = 'http://localhost:3000'; // log(`${API_SERVER}/crowdsale/get_campaign/${crowdsale_id}`)

                    _context.next = 20;
                    return isomorphic_fetch__WEBPACK_IMPORTED_MODULE_4___default()("\n              ".concat(API_SERVER, "/crowdsale/get_campaign/").concat(crowdsale_id, "\n              "));

                  case 20:
                    crowdsale = _context.sent;
                    _context.next = 23;
                    return crowdsale.json();

                  case 23:
                    _user_crowdsale = _context.sent;

                    // log(user_crowdsale)

                    /* SET_CROWDSALE in store!!! */
                    _reduxStore.dispatch(Object(_store__WEBPACK_IMPORTED_MODULE_3__["SET_USER_CROWDSALE"])(_user_crowdsale));

                    _context.next = 27;
                    break;

                  case 27:
                    _context.next = 31;
                    break;

                  case 29:
                    log("NO USER HERE"); // //paths a non-user can ONLY go?

                    if (pathname != "/login" && pathname != "/signup" && pathname != "/landing" && pathname != "/explore" && pathname != "/about" && pathname != "/faqs" && pathname != "/how_it_works") {
                      log({
                        pathname: pathname
                      });

                      if (res) {
                        res.writeHead(302, {
                          Location: "/login"
                        });
                        res.end();
                      } else {
                        next_router__WEBPACK_IMPORTED_MODULE_2___default.a.push("/login");
                      } // return {}

                    }

                  case 31:
                    // if(appContext.ctx.res)logger.log(reduxStore.getState())
                    // else log(reduxStore.getState())
                    appProps = {};

                    if (!(typeof App.getInitialProps === "function")) {
                      _context.next = 36;
                      break;
                    }

                    _context.next = 35;
                    return App.getInitialProps(appContext);

                  case 35:
                    appProps = _context.sent;

                  case 36:
                    return _context.abrupt("return", _objectSpread({}, appProps, {
                      initialReduxState: reduxStore.getState()
                    }));

                  case 37:
                  case "end":
                    return _context.stop();
                }
              }
            }, _callee, this);
          }));

          function getInitialProps(_x) {
            return _getInitialProps.apply(this, arguments);
          }

          return getInitialProps;
        }()
      }]);

      function AppWithRedux(props) {
        var _this;

        _classCallCheck(this, AppWithRedux);

        _this = _possibleConstructorReturn(this, _getPrototypeOf(AppWithRedux).call(this, props));
        _this.reduxStore = getOrCreateStore(props.initialReduxState);
        return _this;
      }

      _createClass(AppWithRedux, [{
        key: "render",
        value: function render() {
          return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(App, _extends({}, this.props, {
            reduxStore: this.reduxStore,
            __source: {
              fileName: _jsxFileName,
              lineNumber: 198
            },
            __self: this
          }));
        }
      }]);

      return AppWithRedux;
    }(react__WEBPACK_IMPORTED_MODULE_1___default.a.Component)
  );
});

/***/ }),

/***/ "./redux/store.js":
/*!************************!*\
  !*** ./redux/store.js ***!
  \************************/
/*! exports provided: actionTypes, SET_MAIN_USER_CROWDSALE_IMGS, UPDATE_TWO_FACTOR_AUTH, SET_USER_CROWDSALE, UPDATE_USER_PROFILE, SET_PROFILE_IMGS, SET_FIRST_NAME, SET_CSRF, SET_USER, SET_LOCALS, is_window, initializeStore */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "actionTypes", function() { return actionTypes; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SET_MAIN_USER_CROWDSALE_IMGS", function() { return SET_MAIN_USER_CROWDSALE_IMGS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "UPDATE_TWO_FACTOR_AUTH", function() { return UPDATE_TWO_FACTOR_AUTH; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SET_USER_CROWDSALE", function() { return SET_USER_CROWDSALE; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "UPDATE_USER_PROFILE", function() { return UPDATE_USER_PROFILE; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SET_PROFILE_IMGS", function() { return SET_PROFILE_IMGS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SET_FIRST_NAME", function() { return SET_FIRST_NAME; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SET_CSRF", function() { return SET_CSRF; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SET_USER", function() { return SET_USER; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SET_LOCALS", function() { return SET_LOCALS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "is_window", function() { return is_window; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "initializeStore", function() { return initializeStore; });
/* harmony import */ var redux__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! redux */ "redux");
/* harmony import */ var redux__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(redux__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var redux_devtools_extension__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! redux-devtools-extension */ "redux-devtools-extension");
/* harmony import */ var redux_devtools_extension__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(redux_devtools_extension__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var redux_thunk__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! redux-thunk */ "redux-thunk");
/* harmony import */ var redux_thunk__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(redux_thunk__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react_redux_toastr__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-redux-toastr */ "react-redux-toastr");
/* harmony import */ var react_redux_toastr__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_redux_toastr__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _web3_reducers_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./web3_reducers.js */ "./redux/web3_reducers.js");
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
  web3: _web3_reducers_js__WEBPACK_IMPORTED_MODULE_4__["default"] || undefined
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

/***/ "./redux/web3_reducers.js":
/*!********************************!*\
  !*** ./redux/web3_reducers.js ***!
  \********************************/
/*! exports provided: WEB3_CONNECTED, WEB3_DISCONNECTED, USER_BALANCE, USER_ACCOUNT, SET_HAS_WALLET, SET_HAS_BROWSER_WALLET, LOADING, STOP_LOADING, ADD_NEW_ACCOUNT_ADDRESS, SET_ACCOUNTS_DATA, SET_METAMASK_WALLET, SET_SELECTED_ACCOUNT, REMOVE_ADDRESS_FROM_WALLET, get_all_account_balances, get_user_balance, get_eth_balance, get_account, add_new_account_address, web3Connect, web3Connected, web3Disconnected, loading, stop_loading, get_all_browser_addresses_and_balances, set_metamask_wallet, set_has_wallet, wallet_created, set_has_browser_wallet, set_selected_account, actions, default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "WEB3_CONNECTED", function() { return WEB3_CONNECTED; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "WEB3_DISCONNECTED", function() { return WEB3_DISCONNECTED; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "USER_BALANCE", function() { return USER_BALANCE; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "USER_ACCOUNT", function() { return USER_ACCOUNT; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SET_HAS_WALLET", function() { return SET_HAS_WALLET; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SET_HAS_BROWSER_WALLET", function() { return SET_HAS_BROWSER_WALLET; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "LOADING", function() { return LOADING; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "STOP_LOADING", function() { return STOP_LOADING; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ADD_NEW_ACCOUNT_ADDRESS", function() { return ADD_NEW_ACCOUNT_ADDRESS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SET_ACCOUNTS_DATA", function() { return SET_ACCOUNTS_DATA; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SET_METAMASK_WALLET", function() { return SET_METAMASK_WALLET; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SET_SELECTED_ACCOUNT", function() { return SET_SELECTED_ACCOUNT; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "REMOVE_ADDRESS_FROM_WALLET", function() { return REMOVE_ADDRESS_FROM_WALLET; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "get_all_account_balances", function() { return get_all_account_balances; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "get_user_balance", function() { return get_user_balance; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "get_eth_balance", function() { return get_eth_balance; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "get_account", function() { return get_account; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "add_new_account_address", function() { return add_new_account_address; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "web3Connect", function() { return web3Connect; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "web3Connected", function() { return web3Connected; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "web3Disconnected", function() { return web3Disconnected; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "loading", function() { return loading; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "stop_loading", function() { return stop_loading; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "get_all_browser_addresses_and_balances", function() { return get_all_browser_addresses_and_balances; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "set_metamask_wallet", function() { return set_metamask_wallet; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "set_has_wallet", function() { return set_has_wallet; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "wallet_created", function() { return wallet_created; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "set_has_browser_wallet", function() { return set_has_browser_wallet; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "set_selected_account", function() { return set_selected_account; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "actions", function() { return actions; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return web3_reducer; });
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/regenerator */ "@babel/runtime/regenerator");
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var web3__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! web3 */ "web3");
/* harmony import */ var web3__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(web3__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_utils_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/utils/index.js */ "./components/utils/index.js");


function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _nonIterableSpread(); }

function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance"); }

function _iterableToArray(iter) { if (Symbol.iterator in Object(iter) || Object.prototype.toString.call(iter) === "[object Arguments]") return Array.from(iter); }

function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) { for (var i = 0, arr2 = new Array(arr.length); i < arr.length; i++) { arr2[i] = arr[i]; } return arr2; } }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; var ownKeys = Object.keys(source); if (typeof Object.getOwnPropertySymbols === 'function') { ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function (sym) { return Object.getOwnPropertyDescriptor(source, sym).enumerable; })); } ownKeys.forEach(function (key) { _defineProperty(target, key, source[key]); }); } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

// ------------------------------------
// Constants
// ------------------------------------
 // import truffleConfig from '../../truffle.js'

 // import {dst_balance_of} from '../components/contracts/Della_Stable_Token.js'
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
    var _ref = _asyncToGenerator(
    /*#__PURE__*/
    _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee(account, index) {
      return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee$(_context) {
        while (1) {
          switch (_context.prev = _context.next) {
            case 0:
              console.log({
                account: account,
                index: index
              });
              _context.next = 3;
              return get_user_balance(web3, account, index);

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

var get_user_balance = function get_user_balance(web3, account_address, account_index) {
  return (
    /*#__PURE__*/
    function () {
      var _ref2 = _asyncToGenerator(
      /*#__PURE__*/
      _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee2(dispatch) {
        var balance;
        return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee2$(_context2) {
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
  var _ref3 = _asyncToGenerator(
  /*#__PURE__*/
  _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee3(web3, account_address) {
    var balance;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee3$(_context3) {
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
var add_new_account_address = function add_new_account_address(_ref4) {
  var web3 = _ref4.web3,
      address = _ref4.address;
  console.log({
    address: address
  });
  return (
    /*#__PURE__*/
    function () {
      var _ref5 = _asyncToGenerator(
      /*#__PURE__*/
      _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee4(dispatch) {
        var balance;
        return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee4$(_context4) {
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
var web3Connect = function web3Connect(_ref6) {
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

      var _web = new web3__WEBPACK_IMPORTED_MODULE_1___default.a(web3__WEBPACK_IMPORTED_MODULE_1___default.a.givenProvider);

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
          ws_web3: new web3__WEBPACK_IMPORTED_MODULE_1___default.a(new web3__WEBPACK_IMPORTED_MODULE_1___default.a.providers.WebsocketProvider("wss://".concat(BLOCKCHAIN_NETWORK, ".infura.io/ws/v3/9ae38af7e81f42459059c6af302327e8"))),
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
          ws_web3: new web3__WEBPACK_IMPORTED_MODULE_1___default.a(new web3__WEBPACK_IMPORTED_MODULE_1___default.a.providers.WebsocketProvider("ws://".concat("".concat(location.hostname, ":8545")))),
          web3: new web3__WEBPACK_IMPORTED_MODULE_1___default.a(new web3__WEBPACK_IMPORTED_MODULE_1___default.a.providers.HttpProvider(web3Location)),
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
var get_all_browser_addresses_and_balances = function get_all_browser_addresses_and_balances(_ref9) {
  var web3 = _ref9.web3;
  return (
    /*#__PURE__*/
    function () {
      var _ref10 = _asyncToGenerator(
      /*#__PURE__*/
      _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee7(dispatch) {
        return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee7$(_context7) {
          while (1) {
            switch (_context7.prev = _context7.next) {
              case 0:
                Object(_components_utils_index_js__WEBPACK_IMPORTED_MODULE_2__["retry"])("get_all_browser_addresses_and_balances waiting for web3", 1000,
                /*#__PURE__*/
                _asyncToGenerator(
                /*#__PURE__*/
                _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee6() {
                  var accounts_data, web3js_wallet;
                  return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee6$(_context6) {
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
                            var _ref12 = _asyncToGenerator(
                            /*#__PURE__*/
                            _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee5(account, index) {
                              var address, balance, type, wallet_index, account_data;
                              return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee5$(_context5) {
                                while (1) {
                                  switch (_context5.prev = _context5.next) {
                                    case 0:
                                      address = "0x".concat(account.address);
                                      _context5.next = 3;
                                      return get_eth_balance(web3, address);

                                    case 3:
                                      balance = _context5.sent;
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

                                    case 9:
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
var set_metamask_wallet = function set_metamask_wallet(web3, address) {
  return (
    /*#__PURE__*/
    function () {
      var _ref13 = _asyncToGenerator(
      /*#__PURE__*/
      _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee8(dispatch) {
        var balance, metamask_account_data;
        return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee8$(_context8) {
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
  web3.eth.defaultAccount = selected_account.address;
  return {
    type: SET_SELECTED_ACCOUNT,
    selected_account: selected_account
  };
}
var actions = {
  web3Connect: web3Connect,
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
  selected_account: {
    address: "",
    type: ""
  },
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
        var _address = action.address,
            _balance2 = action.balance; // console.log({address, balance})

        var _accounts_data2 = _toConsumableArray(state.accounts_data);

        var _account_index = _accounts_data2.findIndex(function (data) {
          return data.address == _address;
        }); // console.log({account_index})


        _accounts_data2[_account_index].dst_balance = _balance2; // console.log(accounts_data)

        return _objectSpread({}, state, {
          accounts_data: _accounts_data2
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

        var _accounts_data3 = state.accounts_data.filter(function (data) {
          return data.address != _address2;
        });

        return _objectSpread({}, state, {
          accounts_data: _accounts_data3
        });
      }

    case "WEB3_TRANSACTION_IN_PROGRESS":
      return _objectSpread({}, state, {
        transaction_in_progress: action.flag
      });

    case ADD_NEW_ACCOUNT_ADDRESS:
      console.log(action);
      var address = action.address,
          _balance = action.balance;

      var _accounts_data = _toConsumableArray(state.accounts_data);

      var type = "BROWSER";
      var new_account_obj = {
        balance: _balance,
        address: address,
        type: type
      };

      _accounts_data.push(new_account_obj);

      return _objectSpread({}, state, {
        accounts_data: _accounts_data,
        browser_wallet_unlocked: true //flag to only load the browser wallet once

      });

    case SET_SELECTED_ACCOUNT:
      console.log(action);
      return _objectSpread({}, state, {
        selected_account: action.selected_account
      });

    case SET_ACCOUNTS_DATA:
      console.log("SET ACCOUNT DATA??"); // if (state.accounts_set) return;

      var _accounts_data = action.accounts_data,
          web3 = action.web3; // var accounts = [...state.accounts_data, ...accounts_data];

      console.log(_accounts_data[0]);
      console.log("set defailt account to ".concat(_accounts_data[0].address));
      web3.eth.defaultAccount = _accounts_data[0].address;
      return _objectSpread({}, state, {
        accounts_set: true,
        //flag to prevent re-running
        accounts_data: _accounts_data,
        selected_account: _accounts_data[0]
      });

    case SET_METAMASK_WALLET:
      var metamask_account_data = action.metamask_account_data;

      var new_accounts_data = _toConsumableArray(state.accounts_data);

      new_accounts_data.push(metamask_account_data);
      return _objectSpread({}, state, {
        has_metamask_wallet: true,
        has_wallet: true,
        accounts_data: new_accounts_data
      });

    case "USER_BALANCE":
      console.log("USER_BALANCE");
      console.log({
        action: action
      });
      var account_index = action.account_index,
          _balance = action.balance;

      var balances = _toConsumableArray(state.balances);

      balances[account_index] = _balance;
      console.log(balances);
      return _objectSpread({}, state, {
        balances: balances
      });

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

/***/ 0:
/*!*****************************!*\
  !*** multi ./pages/_app.js ***!
  \*****************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! ./pages/_app.js */"./pages/_app.js");


/***/ }),

/***/ "@babel/runtime/regenerator":
/*!*********************************************!*\
  !*** external "@babel/runtime/regenerator" ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("@babel/runtime/regenerator");

/***/ }),

/***/ "isomorphic-fetch":
/*!***********************************!*\
  !*** external "isomorphic-fetch" ***!
  \***********************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("isomorphic-fetch");

/***/ }),

/***/ "next/app":
/*!***************************!*\
  !*** external "next/app" ***!
  \***************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("next/app");

/***/ }),

/***/ "next/router":
/*!******************************!*\
  !*** external "next/router" ***!
  \******************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("next/router");

/***/ }),

/***/ "nprogress":
/*!****************************!*\
  !*** external "nprogress" ***!
  \****************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("nprogress");

/***/ }),

/***/ "react":
/*!************************!*\
  !*** external "react" ***!
  \************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("react");

/***/ }),

/***/ "react-redux":
/*!******************************!*\
  !*** external "react-redux" ***!
  \******************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("react-redux");

/***/ }),

/***/ "react-redux-toastr":
/*!*************************************!*\
  !*** external "react-redux-toastr" ***!
  \*************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("react-redux-toastr");

/***/ }),

/***/ "redux":
/*!************************!*\
  !*** external "redux" ***!
  \************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("redux");

/***/ }),

/***/ "redux-devtools-extension":
/*!*******************************************!*\
  !*** external "redux-devtools-extension" ***!
  \*******************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("redux-devtools-extension");

/***/ }),

/***/ "redux-thunk":
/*!******************************!*\
  !*** external "redux-thunk" ***!
  \******************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("redux-thunk");

/***/ }),

/***/ "web3":
/*!***********************!*\
  !*** external "web3" ***!
  \***********************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("web3");

/***/ })

/******/ });
//# sourceMappingURL=_app.js.map