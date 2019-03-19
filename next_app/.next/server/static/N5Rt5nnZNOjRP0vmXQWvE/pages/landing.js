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
/******/ 	return __webpack_require__(__webpack_require__.s = 67);
/******/ })
/************************************************************************/
/******/ ({

/***/ 0:
/***/ (function(module, exports) {

module.exports = require("react");

/***/ }),

/***/ 12:
/***/ (function(module, exports) {

module.exports = require("styled-jsx/style");

/***/ }),

/***/ 14:
/***/ (function(module, exports) {

module.exports = require("jquery");

/***/ }),

/***/ 15:
/***/ (function(module, exports) {

module.exports = require("next/head");

/***/ }),

/***/ 18:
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

/***/ 19:
/***/ (function(module, exports) {

module.exports = require("react-moment");

/***/ }),

/***/ 2:
/***/ (function(module, exports) {

module.exports = require("next/link");

/***/ }),

/***/ 24:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(0);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(2);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _small_ui_items_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(8);
function _typeof(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }






var Landing_Page_Nav =
/*#__PURE__*/
function (_React$Component) {
  _inherits(Landing_Page_Nav, _React$Component);

  function Landing_Page_Nav(props) {
    var _this;

    _classCallCheck(this, Landing_Page_Nav);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(Landing_Page_Nav).call(this, props));
    _this.state = {};
    return _this;
  }

  _createClass(Landing_Page_Nav, [{
    key: "render",
    value: function render() {
      var pathname = this.props.router.pathname;
      return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("nav", {
        className: "navbar navbar-toggleable-sm navbar-light card fixed-top"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
        className: "container top-nav"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("button", {
        className: "navbar-toggler navbar-toggler-right",
        type: "button",
        "data-toggle": "collapse",
        "data-target": "#main_navigation",
        "aria-controls": "main_navigation",
        "aria-expanded": "false",
        "aria-label": "Toggle navigation"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("span", {
        className: "navbar-toggler-icon"
      })), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_1___default.a, {
        href: "landing",
        as: "/"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("a", {
        className: "navbar-brand"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("img", {
        className: "nav_bar_logo",
        src: "/static/img/della_logo.png",
        alt: ""
      }))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
        className: "collapse navbar-collapse container",
        id: "main_navigation"
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_small_ui_items_js__WEBPACK_IMPORTED_MODULE_3__[/* Marketplace_Explore_Nav_Buttons */ "f"], null), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_small_ui_items_js__WEBPACK_IMPORTED_MODULE_3__[/* Learn_More_Nav_Dropdown */ "e"], {
        pathname: pathname
      }))));
    }
  }]);

  return Landing_Page_Nav;
}(react__WEBPACK_IMPORTED_MODULE_0___default.a.Component);

/* harmony default export */ __webpack_exports__["a"] = (Object(next_router__WEBPACK_IMPORTED_MODULE_2__["withRouter"])(Landing_Page_Nav));

/***/ }),

/***/ 25:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony import */ var _components_Main_Head_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(18);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(0);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_Landing_Page_Landing_Page_Nav_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(24);
function _typeof(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }






var Landing_Page_Layout =
/*#__PURE__*/
function (_React$Component) {
  _inherits(Landing_Page_Layout, _React$Component);

  function Landing_Page_Layout(props) {
    var _this;

    _classCallCheck(this, Landing_Page_Layout);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(Landing_Page_Layout).call(this, props));
    _this.state = {};
    return _this;
  }

  _createClass(Landing_Page_Layout, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      window.nuxtsucks = "true";
    }
  }, {
    key: "render",
    value: function render() {
      return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", null, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_components_Main_Head_js__WEBPACK_IMPORTED_MODULE_0__[/* default */ "a"], null), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_components_Landing_Page_Landing_Page_Nav_js__WEBPACK_IMPORTED_MODULE_2__[/* default */ "a"], null), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1__["Fragment"], null, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("main", null, this.props.children)));
    }
  }]);

  return Landing_Page_Layout;
}(react__WEBPACK_IMPORTED_MODULE_1___default.a.Component);

/* harmony default export */ __webpack_exports__["a"] = (Landing_Page_Layout);

/***/ }),

/***/ 3:
/***/ (function(module, exports) {

module.exports = require("react-redux-toastr");

/***/ }),

/***/ 4:
/***/ (function(module, exports) {

module.exports = require("web3");

/***/ }),

/***/ 5:
/***/ (function(module, exports) {

module.exports = require("react-redux");

/***/ }),

/***/ 67:
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(86);


/***/ }),

/***/ 7:
/***/ (function(module, exports) {

module.exports = require("next/router");

/***/ }),

/***/ 8:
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

/***/ 86:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);

// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(0);
var external_react_default = /*#__PURE__*/__webpack_require__.n(external_react_);

// EXTERNAL MODULE: external "react-redux"
var external_react_redux_ = __webpack_require__(5);

// EXTERNAL MODULE: external "jquery"
var external_jquery_ = __webpack_require__(14);

// EXTERNAL MODULE: ./layouts/Landing_Page_Layout.js
var Landing_Page_Layout = __webpack_require__(25);

// CONCATENATED MODULE: ./components/Landing_Page/Landing_Page_Masthead.js
function _typeof(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }



var Landing_Page_Masthead_Landing_Page_Masthead =
/*#__PURE__*/
function (_React$Component) {
  _inherits(Landing_Page_Masthead, _React$Component);

  function Landing_Page_Masthead(props) {
    var _this;

    _classCallCheck(this, Landing_Page_Masthead);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(Landing_Page_Masthead).call(this, props));
    _this.state = {};
    return _this;
  }

  _createClass(Landing_Page_Masthead, [{
    key: "render",
    value: function render() {
      return external_react_default.a.createElement("header", {
        className: "masthead text-white text-center"
      }, external_react_default.a.createElement("div", {
        className: "overlay"
      }), external_react_default.a.createElement("div", {
        className: "container"
      }, external_react_default.a.createElement("div", {
        className: "row"
      }, external_react_default.a.createElement("div", {
        className: "col-xl-9 mx-auto"
      }, external_react_default.a.createElement("h1", {
        className: "text_shadow_contrast"
      }, "We help connect great people."), external_react_default.a.createElement("h1", {
        className: "mb-5 text_shadow_contrast"
      }, " ", "Tokenize and share appreciation in residential real estate.")), external_react_default.a.createElement("div", {
        className: "col-md-10 col-lg-8 col-xl-7 justify_center"
      }, external_react_default.a.createElement("div", {
        className: "col-12 col-md-3"
      }, external_react_default.a.createElement("button", {
        type: "submit",
        className: "btn btn-block btn-lg btn-primary",
        "data-toggle": "modal",
        "data-target": ".signup-modal-lg"
      }, "Sign up!"))))));
    }
  }]);

  return Landing_Page_Masthead;
}(external_react_default.a.Component);

/* harmony default export */ var Landing_Page_Landing_Page_Masthead = (Landing_Page_Masthead_Landing_Page_Masthead);
// EXTERNAL MODULE: ./components/Landing_Page/Landing_Page_Nav.js
var Landing_Page_Nav = __webpack_require__(24);

// CONCATENATED MODULE: ./pages/landing.js
function landing_typeof(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { landing_typeof = function _typeof(obj) { return typeof obj; }; } else { landing_typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return landing_typeof(obj); }

function landing_classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function landing_defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function landing_createClass(Constructor, protoProps, staticProps) { if (protoProps) landing_defineProperties(Constructor.prototype, protoProps); if (staticProps) landing_defineProperties(Constructor, staticProps); return Constructor; }

function landing_possibleConstructorReturn(self, call) { if (call && (landing_typeof(call) === "object" || typeof call === "function")) { return call; } return landing_assertThisInitialized(self); }

function landing_assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function landing_getPrototypeOf(o) { landing_getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return landing_getPrototypeOf(o); }

function landing_inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) landing_setPrototypeOf(subClass, superClass); }

function landing_setPrototypeOf(o, p) { landing_setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return landing_setPrototypeOf(o, p); }

// import {Logger, createConsoleProcessor} from '@grabrinc/isomorphic-logger';
// const logger = new Logger;
// logger.channel(createConsoleProcessor());

/* Get this logger thing figured out */







var landing_Landing_Page =
/*#__PURE__*/
function (_React$Component) {
  landing_inherits(Landing_Page, _React$Component);

  function Landing_Page(props) {
    var _this;

    landing_classCallCheck(this, Landing_Page);

    _this = landing_possibleConstructorReturn(this, landing_getPrototypeOf(Landing_Page).call(this, props));
    _this.state = {};
    return _this;
  }

  landing_createClass(Landing_Page, [{
    key: "render",
    value: function render() {
      return external_react_default.a.createElement(Landing_Page_Layout["a" /* default */], null, external_react_default.a.createElement("div", {
        className: "Landing_Page_Container"
      }, external_react_default.a.createElement("div", {
        className: "Landing_Page_Inner_container"
      }, external_react_default.a.createElement(Landing_Page_Landing_Page_Masthead, null), external_react_default.a.createElement("section", {
        className: "features-icons bg-light text-center"
      }, external_react_default.a.createElement("div", {
        className: "container"
      }, external_react_default.a.createElement("div", {
        className: "row"
      }, external_react_default.a.createElement("div", {
        className: "col-lg-4"
      }, external_react_default.a.createElement("div", {
        className: "features-icons-item mx-auto mb-5 mb-lg-0 mb-lg-3"
      }, external_react_default.a.createElement("div", {
        className: "features-icons-icon d-flex"
      }, external_react_default.a.createElement("i", {
        className: "icon-user-female m-auto text-primary"
      })), external_react_default.a.createElement("h3", null, "Homebuyer"), external_react_default.a.createElement("p", {
        className: "lead mb-0"
      }, "Buy a home now, not in 30 days! Laser fast approvals, funding and elimination of mortgage debt. Share appreciation with the crowd."))), external_react_default.a.createElement("div", {
        className: "col-lg-4"
      }, external_react_default.a.createElement("div", {
        className: "features-icons-item mx-auto mb-5 mb-lg-0 mb-lg-3"
      }, external_react_default.a.createElement("div", {
        className: "features-icons-icon d-flex"
      }, external_react_default.a.createElement("i", {
        className: "icon-home m-auto text-primary"
      })), external_react_default.a.createElement("h3", null, "Homeowner"), external_react_default.a.createElement("p", {
        className: "lead mb-0"
      }, "Sell all or a fraction of your home, stay where you are or move on to your next home purchase."))), external_react_default.a.createElement("div", {
        className: "col-lg-4"
      }, external_react_default.a.createElement("div", {
        className: "features-icons-item mx-auto mb-0 mb-lg-3"
      }, external_react_default.a.createElement("div", {
        className: "features-icons-icon d-flex"
      }, external_react_default.a.createElement("i", {
        className: "icon-people m-auto text-primary"
      })), external_react_default.a.createElement("h3", null, "Real Estate Enthusiasts"), external_react_default.a.createElement("p", {
        className: "lead mb-0"
      }, "Crowdfund and share in future appreciation. Our marketplace creates liquidity in an otherwise illiquid market.")))))), " ", external_react_default.a.createElement("div", {
        className: "col-12 col-md-10 offset-md-1"
      }, external_react_default.a.createElement("div", {
        className: "row"
      }, external_react_default.a.createElement("div", {
        className: "col-sm-10 offset-sm-1"
      }, external_react_default.a.createElement("h3", {
        className: "display-6 text-center"
      }, "How does it work?"), external_react_default.a.createElement("p", {
        className: "text-center text-muted"
      }, "Tokenize and share appreciation in residential real estate.", " ", external_react_default.a.createElement("br", null), "First, you'll answer questions about your homeownership status.", external_react_default.a.createElement("br", null), "Next, QAltFi algorithms use that data to give you a cash offer immediately, max within 24 hours.", external_react_default.a.createElement("br", null), "Last, we buy your home!"))), external_react_default.a.createElement("div", {
        className: "row mt-3"
      }, external_react_default.a.createElement("div", {
        className: "col-5  offset-1"
      }, external_react_default.a.createElement("p", null, "Homebuyer move in and share future appreciation. Home seller, sell all or a fraction of your home, stay where you are or move on to your next home purchase.")), external_react_default.a.createElement("div", {
        className: "col-5  offset-1"
      }, external_react_default.a.createElement("p", null, "We help homebuyers, homeowners, and real estate enthusiasts who are frustrated with current residential lending and real estate liquidity options.")), external_react_default.a.createElement("div", {
        className: "col-5  offset-1"
      }, external_react_default.a.createElement("p", null, "The Marketplace shares future appreciation by helping eliminate traditional mortgage debt through tokenizing fractional co-ownership. Our marketplace allows for real-time token exchange and creates liquidity in an otherwise illiquid market.")), external_react_default.a.createElement("div", {
        className: "col-5  offset-1"
      }, external_react_default.a.createElement("p", null, "Ideal for anyone who believes in the American Dream. Fund a homebuyer or homeowner and share in fractional ownership and future appreciation. Create your own crowdfunding campaign, share future appreciation and eliminate your monthly mortgage obligation.", external_react_default.a.createElement("a", {
        href: "/about",
        className: "nav-link"
      }, "Learn More"))))), external_react_default.a.createElement("section", {
        className: "testimonials text-center bg-light"
      }, external_react_default.a.createElement("div", {
        className: "container"
      }, external_react_default.a.createElement("h2", {
        className: "mb-5"
      }, "What people are saying..."), external_react_default.a.createElement("div", {
        className: "row"
      }, external_react_default.a.createElement("div", {
        className: "col-lg-4"
      }, external_react_default.a.createElement("div", {
        className: "testimonial-item mx-auto mb-5 mb-lg-0"
      }, external_react_default.a.createElement("img", {
        className: "img-fluid rounded-circle mb-3",
        src: "/static/img/testimonials-1.jpg",
        alt: ""
      }), external_react_default.a.createElement("h5", null, "Margaret E."), external_react_default.a.createElement("p", {
        className: "font-weight-light mb-0"
      }, "\"I was tired of throwing money away at rent, I had a down payment saved, I was priced out of the market. Shared appreciation allowed me to purchase my home and pay the same amount I was paying in rent! I own it and share the growth with the crowd. Win-Win!\""))), external_react_default.a.createElement("div", {
        className: "col-lg-4"
      }, external_react_default.a.createElement("div", {
        className: "testimonial-item mx-auto mb-5 mb-lg-0"
      }, external_react_default.a.createElement("img", {
        className: "img-fluid rounded-circle mb-3",
        src: "/static/img/testimonials-2.jpg",
        alt: ""
      }), external_react_default.a.createElement("h5", null, "Fred S."), external_react_default.a.createElement("p", {
        className: "font-weight-light mb-0"
      }, "\"I\u2019m a shared economy worker, normal banks wouldn\u2019t give me the time of day. I now own my own home!\""))), external_react_default.a.createElement("div", {
        className: "col-lg-4"
      }, external_react_default.a.createElement("div", {
        className: "testimonial-item mx-auto mb-5 mb-lg-0"
      }, external_react_default.a.createElement("img", {
        className: "img-fluid rounded-circle mb-3",
        src: "/static/img/testimonials-3.jpg",
        alt: ""
      }), external_react_default.a.createElement("h5", null, "Sarah W."), external_react_default.a.createElement("p", {
        className: "font-weight-light mb-0"
      }, "\"I have the ability to buy tokens in real estate all over the U.S. When I started in real estate my money was tied up for years at a time. I can sell tokens and buy tokens in my real estate basket daily. Thanks so much for creating this marketplace!\"")))))), external_react_default.a.createElement("section", {
        className: "call-to-action text-white text-center"
      }, external_react_default.a.createElement("div", {
        className: "overlay"
      }), external_react_default.a.createElement("div", {
        className: "container"
      }, external_react_default.a.createElement("div", {
        className: "row"
      }, external_react_default.a.createElement("div", {
        className: "col-xl-9 mx-auto"
      }, external_react_default.a.createElement("h2", {
        className: "text_shadow_contrast"
      }, "Our marketplace helps crowdfund amazing people."), external_react_default.a.createElement("h2", {
        className: "text_shadow_contrast"
      }, "Ready to get started?"), external_react_default.a.createElement("h2", {
        className: "mb-4 text_shadow_contrast"
      }, "Sign up now!")), external_react_default.a.createElement("div", {
        className: "col-md-10 col-lg-8 col-xl-7 "
      }, external_react_default.a.createElement("div", {
        className: "col-12 col-md-3"
      }, external_react_default.a.createElement("button", {
        type: "submit",
        className: "btn btn-block btn-lg btn-primary",
        "data-toggle": "modal",
        "data-target": ".signup-modal-lg"
      }, "Sign up!")))))), external_react_default.a.createElement("footer", {
        className: "footer bg-light"
      }, external_react_default.a.createElement("div", {
        className: "container"
      }, external_react_default.a.createElement("div", {
        className: "row"
      }, external_react_default.a.createElement("div", {
        className: "col-lg-6 h-100 text-center text-lg-left my-auto"
      }, external_react_default.a.createElement("ul", {
        className: "list-inline mb-2"
      }, external_react_default.a.createElement("li", {
        className: "list-inline-item"
      }, external_react_default.a.createElement("a", {
        href: "about"
      }, "About")), external_react_default.a.createElement("li", {
        className: "list-inline-item"
      }, "\u22C5"), external_react_default.a.createElement("li", {
        className: "list-inline-item"
      }, external_react_default.a.createElement("a", {
        href: "mailto:hello@qaltfi.com?Subject=Hello"
      }, "Contact")), external_react_default.a.createElement("li", {
        className: "list-inline-item"
      }, "\u22C5"), external_react_default.a.createElement("li", {
        className: "list-inline-item"
      }, external_react_default.a.createElement("a", {
        href: "https://app.termly.io/document/privacy-policy/dbdd2432-b751-48e4-acae-269a16ccc786"
      }, "Terms of Use")), external_react_default.a.createElement("li", {
        className: "list-inline-item"
      }, "\u22C5"), external_react_default.a.createElement("li", {
        className: "list-inline-item"
      }, external_react_default.a.createElement("a", {
        href: "https://app.termly.io/document/privacy-policy/dbdd2432-b751-48e4-acae-269a16ccc786"
      }, "Privacy Policy"))), external_react_default.a.createElement("p", {
        className: "text-muted small mb-4 mb-lg-0"
      }, "\xA9 QAltFi Inc. 2018. All Rights Reserved.")), external_react_default.a.createElement("div", {
        className: "col-lg-6 h-100 text-center text-lg-right my-auto"
      }, external_react_default.a.createElement("ul", {
        className: "list-inline mb-0"
      }, external_react_default.a.createElement("li", {
        className: "list-inline-item mr-3"
      }, external_react_default.a.createElement("a", {
        href: "https://www.facebook.com/qaltfi/"
      }, external_react_default.a.createElement("i", {
        className: "fa fa-facebook fa-2x fa-fw"
      }))), external_react_default.a.createElement("li", {
        className: "list-inline-item mr-3"
      }, external_react_default.a.createElement("a", {
        href: "https://twitter.com/qaltfi"
      }, external_react_default.a.createElement("i", {
        className: "fa fa-twitter fa-2x fa-fw"
      }))), external_react_default.a.createElement("li", {
        className: "list-inline-item"
      }, external_react_default.a.createElement("a", {
        href: "https://www.instagram.com/qaltfi/"
      }, external_react_default.a.createElement("i", {
        className: "fa fa-instagram fa-2x fa-fw"
      }))))))))), external_react_default.a.createElement("script", {
        src: "https://cdnjs.cloudflare.com/ajax/libs/moment.js/2.17.1/moment.min.js"
      }), external_react_default.a.createElement("script", {
        src: "https://code.jquery.com/jquery-3.3.1.slim.min.js"
      }), external_react_default.a.createElement("script", {
        src: "https://cdnjs.cloudflare.com/ajax/libs/popper.js/1.14.3/umd/popper.min.js"
      }), external_react_default.a.createElement("script", {
        src: "https://stackpath.bootstrapcdn.com/bootstrap/4.1.1/js/bootstrap.min.js"
      })));
    }
  }], [{
    key: "getInitialProps",
    value: function getInitialProps(_ref) {
      var reduxStore = _ref.reduxStore,
          isServer = _ref.isServer,
          pathname = _ref.pathname,
          query = _ref.query,
          ctx = _ref.ctx;
      console.log("getInitialProps LANDING PAGE"); // logger.log(ctx)
      // logger.log('GET INITIAL PROPS INDEX.JS')
      // reduxStore.dispatch({ type: "FOO", payload: "foo" }); // component will be able to read from store's state when rendered

      return {
        custom: "custom"
      }; // you can pass some custom props to component from here
    }
  }]);

  return Landing_Page;
}(external_react_default.a.Component);

/* harmony default export */ var landing = __webpack_exports__["default"] = (Object(external_react_redux_["connect"])(function (state) {
  return state;
})(landing_Landing_Page));

/***/ })

/******/ });