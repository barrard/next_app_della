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
/******/ 	return __webpack_require__(__webpack_require__.s = 3);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./components/Main_Footer.js":
/*!***********************************!*\
  !*** ./components/Main_Footer.js ***!
  \***********************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
var _jsxFileName = "/home/dave/code/nextjs/next_app_della/next_app/components/Main_Footer.js";


var Main_Footer = function Main_Footer(props) {
  return (// <!-- Footer -->
    react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("footer", {
      className: "footer bg-light",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 4
      },
      __self: this
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
      className: "container",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 5
      },
      __self: this
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
      className: "row",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 6
      },
      __self: this
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
      className: "col-lg-6 h-100 text-center text-lg-left my-auto",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 7
      },
      __self: this
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("ul", {
      className: "list-inline mb-2",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 8
      },
      __self: this
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("li", {
      className: "list-inline-item",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 9
      },
      __self: this
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("a", {
      href: "about",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 10
      },
      __self: this
    }, "About")), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("li", {
      className: "list-inline-item",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 12
      },
      __self: this
    }, "\u22C5"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("li", {
      className: "list-inline-item",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 13
      },
      __self: this
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("a", {
      href: "mailto:hello@qaltfi.com?Subject=Hello",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 14
      },
      __self: this
    }, "Contact")), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("li", {
      className: "list-inline-item",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 16
      },
      __self: this
    }, "\u22C5"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("li", {
      className: "list-inline-item",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 17
      },
      __self: this
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("a", {
      href: "https://app.termly.io/document/privacy-policy/dbdd2432-b751-48e4-acae-269a16ccc786",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 18
      },
      __self: this
    }, "Terms of Use")), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("li", {
      className: "list-inline-item",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 21
      },
      __self: this
    }, "\u22C5"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("li", {
      className: "list-inline-item",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 22
      },
      __self: this
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("a", {
      href: "https://app.termly.io/document/privacy-policy/dbdd2432-b751-48e4-acae-269a16ccc786",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 23
      },
      __self: this
    }, "Privacy Policy"))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("p", {
      className: "text-muted small mb-4 mb-lg-0",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 27
      },
      __self: this
    }, "\xA9 QAltFi Inc. 2018. All Rights Reserved.")), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
      className: "col-lg-6 h-100 text-center text-lg-right my-auto",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 29
      },
      __self: this
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("ul", {
      className: "list-inline mb-0",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 30
      },
      __self: this
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("li", {
      className: "list-inline-item mr-3",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 31
      },
      __self: this
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("a", {
      href: "https://www.facebook.com/qaltfi/",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 32
      },
      __self: this
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("i", {
      className: "fa fa-facebook fa-2x fa-fw",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 33
      },
      __self: this
    }))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("li", {
      className: "list-inline-item mr-3",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 36
      },
      __self: this
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("a", {
      href: "https://twitter.com/qaltfi",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 37
      },
      __self: this
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("i", {
      className: "fa fa-twitter fa-2x fa-fw",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 38
      },
      __self: this
    }))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("li", {
      className: "list-inline-item",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 41
      },
      __self: this
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("a", {
      href: "https://www.instagram.com/qaltfi/",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 42
      },
      __self: this
    }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("i", {
      className: "fa fa-instagram fa-2x fa-fw",
      __source: {
        fileName: _jsxFileName,
        lineNumber: 43
      },
      __self: this
    }))))))))
  );
};

/* harmony default export */ __webpack_exports__["default"] = (Main_Footer);

/***/ }),

/***/ "./components/Main_Head.js":
/*!*********************************!*\
  !*** ./components/Main_Head.js ***!
  \*********************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var next_head__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/head */ "next/head");
/* harmony import */ var next_head__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_head__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-redux */ "react-redux");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_redux__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_2__);
var _jsxFileName = "/home/dave/code/nextjs/next_app_della/next_app/components/Main_Head.js";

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
      return react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(next_head__WEBPACK_IMPORTED_MODULE_0___default.a, {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 52
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("script", {
        type: "text/javascript",
        src: "https://maps.googleapis.com/maps/api/js?key=".concat(GOOGLE_MAPS_API_KEY, "&libraries=places"),
        __source: {
          fileName: _jsxFileName,
          lineNumber: 54
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("script", {
        async: true,
        src: "https://www.googletagmanager.com/gtag/js?id=UA-126660736-1",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 57
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("link", {
        rel: "icon",
        href: "/static/img/favicon.png",
        type: "image/x-icon",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 62
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("meta", {
        charSet: "utf-8",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 63
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("meta", {
        name: "viewport",
        content: "width=device-width, initial-scale=1, shrink-to-fit=no",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 64
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("meta", {
        name: "description",
        content: "",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 65
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("meta", {
        name: "author",
        content: "",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 66
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("title", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 68
        },
        __self: this
      }, "Della"), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("link", {
        rel: "stylesheet",
        href: "https://cdnjs.cloudflare.com/ajax/libs/animate.css/3.5.2/animate.min.css",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 69
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("link", {
        rel: "stylesheet",
        href: "https://unpkg.com/toaster-js/default.css",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 71
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("link", {
        rel: "stylesheet",
        href: "https://maxcdn.bootstrapcdn.com/bootstrap/4.0.0/css/bootstrap.min.css",
        crossOrigin: "anonymous",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 73
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("link", {
        rel: "stylesheet",
        href: "https://cdnjs.cloudflare.com/ajax/libs/simple-line-icons/2.4.1/css/simple-line-icons.css",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 75
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("link", {
        href: "/static/vendor/font-awesome/css/font-awesome.min.css",
        rel: "stylesheet",
        type: "text/css",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 76
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("link", {
        rel: "stylesheet",
        type: "text/css",
        href: "/static/css/nprogress.css",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 78
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("link", {
        rel: "stylesheet",
        href: "/static/css/main.css",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 80
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("link", {
        rel: "stylesheet",
        href: "/static/css/app.css",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 84
        },
        __self: this
      }));
    }
  }]);

  return Main_Head;
}(react__WEBPACK_IMPORTED_MODULE_2___default.a.Component);

function mapStateToProps(state) {
  var locals = state.locals;
  return _objectSpread({}, locals);
}

/* harmony default export */ __webpack_exports__["default"] = (Object(react_redux__WEBPACK_IMPORTED_MODULE_1__["connect"])(mapStateToProps)(Main_Head));

/***/ }),

/***/ "./components/Main_Nav.js":
/*!********************************!*\
  !*** ./components/Main_Nav.js ***!
  \********************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-redux */ "react-redux");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_redux__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/router */ "next/router");
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _components_Nav_Components_Wallet_Details_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../components/Nav_Components/Wallet_Details.js */ "./components/Nav_Components/Wallet_Details.js");
/* harmony import */ var _small_ui_items_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./small_ui_items.js */ "./components/small_ui_items.js");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! next/link */ "next/link");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_5__);
var _jsxFileName = "/home/dave/code/nextjs/next_app_della/next_app/components/Main_Nav.js";

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; var ownKeys = Object.keys(source); if (typeof Object.getOwnPropertySymbols === 'function') { ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function (sym) { return Object.getOwnPropertyDescriptor(source, sym).enumerable; })); } ownKeys.forEach(function (key) { _defineProperty(target, key, source[key]); }); } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _typeof(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }








var Main_Nav =
/*#__PURE__*/
function (_React$Component) {
  _inherits(Main_Nav, _React$Component);

  function Main_Nav(props) {
    var _this;

    _classCallCheck(this, Main_Nav);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(Main_Nav).call(this, props));
    _this.state = {};
    _this.add_absolute_position_to_dropdown = _this.add_absolute_position_to_dropdown.bind(_assertThisInitialized(_assertThisInitialized(_this)));
    return _this;
  }

  _createClass(Main_Nav, [{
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
      return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("nav", {
        className: "navbar navbar-toggleable-sm navbar-light card fixed-top",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 38
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
        className: "container top-nav",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 39
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("button", {
        className: "navbar-toggler navbar-toggler-right",
        type: "button",
        "data-toggle": "collapse",
        "data-target": "#main_navigation",
        "aria-controls": "main_navigation",
        "aria-expanded": "false",
        "aria-label": "Toggle navigation",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 40
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("span", {
        className: "navbar-toggler-icon",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 49
        },
        __self: this
      })), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_5___default.a, {
        href: "/landing",
        as: "/",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 51
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("a", {
        className: "navbar-brand",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 52
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("img", {
        className: "nav_bar_logo",
        src: "/static/img/della_logo.png",
        alt: "",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 53
        },
        __self: this
      }))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
        className: "collapse navbar-collapse container",
        id: "main_navigation",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 61
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_small_ui_items_js__WEBPACK_IMPORTED_MODULE_4__["Marketplace_Explore_Nav_Buttons"], {
        pathname: pathname,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 65
        },
        __self: this
      }), this.props.user && Object.keys(this.props.user).length == 0 && react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_small_ui_items_js__WEBPACK_IMPORTED_MODULE_4__["Learn_More_Nav_Dropdown"], {
        pathname: pathname,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 72
        },
        __self: this
      })), this.props.user && Object.keys(this.props.user).length > 0 && react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_small_ui_items_js__WEBPACK_IMPORTED_MODULE_4__["Start_Campaign_Nav_Button"], {
        pathname: pathname,
        user: this.props.user,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 80
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_small_ui_items_js__WEBPACK_IMPORTED_MODULE_4__["Profile_Nav_Dropdown"], {
        user: this.props.user,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 84
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_components_Nav_Components_Wallet_Details_js__WEBPACK_IMPORTED_MODULE_3__["default"], {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 86
        },
        __self: this
      })))));
    }
  }]);

  return Main_Nav;
}(react__WEBPACK_IMPORTED_MODULE_0___default.a.Component);

function mapStateToProps(state) {
  var user = state.user,
      csrf = state.csrf,
      locals = state.locals,
      web3 = state.web3;
  return _objectSpread({}, user, csrf, locals, {
    web3: web3
  });
}

/* harmony default export */ __webpack_exports__["default"] = (Object(react_redux__WEBPACK_IMPORTED_MODULE_1__["connect"])(mapStateToProps)(Object(next_router__WEBPACK_IMPORTED_MODULE_2__["withRouter"])(Main_Nav)));

/***/ }),

/***/ "./components/Nav_Components/Wallet_Details.js":
/*!*****************************************************!*\
  !*** ./components/Nav_Components/Wallet_Details.js ***!
  \*****************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/regenerator */ "@babel/runtime/regenerator");
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-redux */ "react-redux");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_redux__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react_redux_toastr__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-redux-toastr */ "react-redux-toastr");
/* harmony import */ var react_redux_toastr__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_redux_toastr__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! next/router */ "next/router");
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _utils_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../utils/index.js */ "./components/utils/index.js");
/* harmony import */ var _components_small_ui_items_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../components/small_ui_items.js */ "./components/small_ui_items.js");

var _jsxFileName = "/home/dave/code/nextjs/next_app_della/next_app/components/Nav_Components/Wallet_Details.js";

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









var Wallet_Details =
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
      Object(_utils_index_js__WEBPACK_IMPORTED_MODULE_5__["retry"])("wallet_details_balance", 2000,
      /*#__PURE__*/
      _asyncToGenerator(
      /*#__PURE__*/
      _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee() {
        var _this2$props, web3, selected_account, browser_wallet_unlocked, type, address, balance;

        return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee$(_context) {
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
      return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1___default.a.Fragment, null, has_wallet && this.get_wallet_type() && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("ul", {
        onMouseEnter: function onMouseEnter() {
          return _this3.get_balance();
        },
        className: "navbar-nav",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 72
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
        className: "nav-item dropdown",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 73
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", (_React$createElement = {
        href: "#",
        className: "avatar nav-link dropdown-toggle",
        "data-toggle": "dropdown"
      }, _defineProperty(_React$createElement, "href", "#"), _defineProperty(_React$createElement, "role", "button"), _defineProperty(_React$createElement, "aria-haspopup", "true"), _defineProperty(_React$createElement, "aria-expanded", "false"), _defineProperty(_React$createElement, "__source", {
        fileName: _jsxFileName,
        lineNumber: 74
      }), _defineProperty(_React$createElement, "__self", this), _React$createElement), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("img", {
        src: "/static/img/".concat(this.get_wallet_type()),
        width: "45",
        className: "".concat(browser_wallet_unlocked ? "is_valid" : "is_invalid", " \n                  img-fluid rounded"),
        __source: {
          fileName: _jsxFileName,
          lineNumber: 83
        },
        __self: this
      })), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "dropdown-menu",
        id: "user_profile_nav_dropdown",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 92
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 93
        },
        __self: this
      }, this.state.fetching_balance && "Loading..", !this.state.fetching_balance && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1___default.a.Fragment, null, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_components_small_ui_items_js__WEBPACK_IMPORTED_MODULE_6__["To_Eth"], {
        wei: this.state.balance,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 97
        },
        __self: this
      }), ' ', "ETH")), !browser_wallet_unlocked && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("span", {
        onClick: function onClick() {
          return $("#unlock_wallet_modal").modal("show");
        },
        className: "clickable badge badge-success",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 103
        },
        __self: this
      }, "Unlock Wallet"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row justify-content-center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 110
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-12",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 111
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_components_small_ui_items_js__WEBPACK_IMPORTED_MODULE_6__["Hover_To_Copy"], {
        value: this.props.selected_account.address,
        el_id: "current_selected_address",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 112
        },
        __self: this
      })))))));
    }
  }]);

  return Wallet_Details;
}(react__WEBPACK_IMPORTED_MODULE_1___default.a.Component);

function mapStateToProps(state) {
  var web3 = state.web3;
  return _objectSpread({}, web3);
}

/* harmony default export */ __webpack_exports__["default"] = (Object(react_redux__WEBPACK_IMPORTED_MODULE_2__["connect"])(mapStateToProps)(Object(next_router__WEBPACK_IMPORTED_MODULE_4__["withRouter"])(Wallet_Details)));

/***/ }),

/***/ "./components/contract_abi.js":
/*!************************************!*\
  !*** ./components/contract_abi.js ***!
  \************************************/
/*! exports provided: Address_abi, Arrays_abi, CD_Della_Token_iface_abi, CS_Della_Stable_Token_abi, CS_ERC777Token_abi, Campaign_Crowdsale_abi, Campaign_Deployer_abi, Campaign_Deployer_address, Campaign_Deployer_interface_abi, CappedCrowdsale_abi, CapperRole_abi, ConditionalEscrow_abi, Crowdsale_abi, Data_Storage_abi, Data_Storage_address, Data_Storage_Contract_abi, Della_abi, Della_address, Della_Security_Token_abi, Della_Stable_Token_abi, Della_Stable_Token_address, Della_campaign_abi, Della_stable_token_iface_for_campaign_refund_abi, ERC1400_abi, ERC1644Controllable_abi, ERC165_abi, ERC165MappingImplementation_abi, ERC777ReferenceToken_abi, ERC777Token_iface_abi, ERC777TokensRecipient_proto_abi, ERC777TokensSender_proto_abi, ERC820Client_abi, ERC820ImplementerInterface_abi, ERC820Registry_abi, ERC820Registry_address, ERC820Registry_iface_abi, Escrow_abi, Eth_Price_Oracle_iface_abi, Eth_price_Oracle_abi, Eth_price_Oracle_address, ExampleClient_abi, ExampleImplementer_abi, ExampleTokensRecipient_abi, FinalizableCrowdsale_abi, Homer_abi, IndividuallyCappedCrowdsale_abi, KindMath_abi, LegacyCBNoReturn_abi, LegacyCBReturnFalse_abi, LegacyCBReturnTrue_abi, LegacyNoCB_abi, Lisa_abi, Math_abi, Migrations_abi, Migrations_address, MinterRole_abi, Ownable_abi, PauserRole_abi, ReentrancyGuard_abi, RefundEscrow_abi, RefundableCrowdsale_abi, Roles_abi, SafeMath_abi, Secondary_abi, SignerRole_abi, Simpson_abi, TimedCrowdsale_abi, Token_Creator_abi, Token_Creator_address, Token_creator_iface_abi, WhitelistAdminRole_abi, WhitelistedRole_abi, _Della_abi, campaign_crowdsale_della_security_token_proto_abi, della1400_token_iface_abi */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Address_abi", function() { return Address_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Arrays_abi", function() { return Arrays_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CD_Della_Token_iface_abi", function() { return CD_Della_Token_iface_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CS_Della_Stable_Token_abi", function() { return CS_Della_Stable_Token_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CS_ERC777Token_abi", function() { return CS_ERC777Token_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Campaign_Crowdsale_abi", function() { return Campaign_Crowdsale_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Campaign_Deployer_abi", function() { return Campaign_Deployer_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Campaign_Deployer_address", function() { return Campaign_Deployer_address; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Campaign_Deployer_interface_abi", function() { return Campaign_Deployer_interface_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CappedCrowdsale_abi", function() { return CappedCrowdsale_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CapperRole_abi", function() { return CapperRole_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ConditionalEscrow_abi", function() { return ConditionalEscrow_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Crowdsale_abi", function() { return Crowdsale_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Data_Storage_abi", function() { return Data_Storage_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Data_Storage_address", function() { return Data_Storage_address; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Data_Storage_Contract_abi", function() { return Data_Storage_Contract_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Della_abi", function() { return Della_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Della_address", function() { return Della_address; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Della_Security_Token_abi", function() { return Della_Security_Token_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Della_Stable_Token_abi", function() { return Della_Stable_Token_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Della_Stable_Token_address", function() { return Della_Stable_Token_address; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Della_campaign_abi", function() { return Della_campaign_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Della_stable_token_iface_for_campaign_refund_abi", function() { return Della_stable_token_iface_for_campaign_refund_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ERC1400_abi", function() { return ERC1400_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ERC1644Controllable_abi", function() { return ERC1644Controllable_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ERC165_abi", function() { return ERC165_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ERC165MappingImplementation_abi", function() { return ERC165MappingImplementation_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ERC777ReferenceToken_abi", function() { return ERC777ReferenceToken_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ERC777Token_iface_abi", function() { return ERC777Token_iface_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ERC777TokensRecipient_proto_abi", function() { return ERC777TokensRecipient_proto_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ERC777TokensSender_proto_abi", function() { return ERC777TokensSender_proto_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ERC820Client_abi", function() { return ERC820Client_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ERC820ImplementerInterface_abi", function() { return ERC820ImplementerInterface_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ERC820Registry_abi", function() { return ERC820Registry_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ERC820Registry_address", function() { return ERC820Registry_address; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ERC820Registry_iface_abi", function() { return ERC820Registry_iface_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Escrow_abi", function() { return Escrow_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Eth_Price_Oracle_iface_abi", function() { return Eth_Price_Oracle_iface_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Eth_price_Oracle_abi", function() { return Eth_price_Oracle_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Eth_price_Oracle_address", function() { return Eth_price_Oracle_address; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ExampleClient_abi", function() { return ExampleClient_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ExampleImplementer_abi", function() { return ExampleImplementer_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ExampleTokensRecipient_abi", function() { return ExampleTokensRecipient_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FinalizableCrowdsale_abi", function() { return FinalizableCrowdsale_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Homer_abi", function() { return Homer_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "IndividuallyCappedCrowdsale_abi", function() { return IndividuallyCappedCrowdsale_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "KindMath_abi", function() { return KindMath_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "LegacyCBNoReturn_abi", function() { return LegacyCBNoReturn_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "LegacyCBReturnFalse_abi", function() { return LegacyCBReturnFalse_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "LegacyCBReturnTrue_abi", function() { return LegacyCBReturnTrue_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "LegacyNoCB_abi", function() { return LegacyNoCB_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Lisa_abi", function() { return Lisa_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Math_abi", function() { return Math_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Migrations_abi", function() { return Migrations_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Migrations_address", function() { return Migrations_address; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "MinterRole_abi", function() { return MinterRole_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Ownable_abi", function() { return Ownable_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PauserRole_abi", function() { return PauserRole_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ReentrancyGuard_abi", function() { return ReentrancyGuard_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RefundEscrow_abi", function() { return RefundEscrow_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RefundableCrowdsale_abi", function() { return RefundableCrowdsale_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Roles_abi", function() { return Roles_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SafeMath_abi", function() { return SafeMath_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Secondary_abi", function() { return Secondary_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SignerRole_abi", function() { return SignerRole_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Simpson_abi", function() { return Simpson_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "TimedCrowdsale_abi", function() { return TimedCrowdsale_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Token_Creator_abi", function() { return Token_Creator_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Token_Creator_address", function() { return Token_Creator_address; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Token_creator_iface_abi", function() { return Token_creator_iface_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "WhitelistAdminRole_abi", function() { return WhitelistAdminRole_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "WhitelistedRole_abi", function() { return WhitelistedRole_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "_Della_abi", function() { return _Della_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "campaign_crowdsale_della_security_token_proto_abi", function() { return campaign_crowdsale_della_security_token_proto_abi; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "della1400_token_iface_abi", function() { return della1400_token_iface_abi; });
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

/***/ "./components/contracts/Della.js":
/*!***************************************!*\
  !*** ./components/contracts/Della.js ***!
  \***************************************/
/*! exports provided: sign_terms_and_agreement, make_tokenized_campaign, has_signed_terms_and_agreement, is_authorized_investor */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "sign_terms_and_agreement", function() { return sign_terms_and_agreement; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "make_tokenized_campaign", function() { return make_tokenized_campaign; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "has_signed_terms_and_agreement", function() { return has_signed_terms_and_agreement; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "is_authorized_investor", function() { return is_authorized_investor; });
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/regenerator */ "@babel/runtime/regenerator");
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _contract_abi_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../contract_abi.js */ "./components/contract_abi.js");
/* harmony import */ var _transaction_helper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./transaction_helper.js */ "./components/contracts/transaction_helper.js");


function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }



var sign_terms_and_agreement =
/*#__PURE__*/
function () {
  var _ref2 = _asyncToGenerator(
  /*#__PURE__*/
  _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee(_ref) {
    var user_signature, IP, props, web3, Della_Contract, resp;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee$(_context) {
      while (1) {
        switch (_context.prev = _context.next) {
          case 0:
            user_signature = _ref.user_signature, IP = _ref.IP, props = _ref.props;
            web3 = props.web3.web3;
            Della_Contract = _make_contract(web3);
            console.log({
              user_signature: user_signature,
              IP: IP
            });
            _context.next = 6;
            return Object(_transaction_helper_js__WEBPACK_IMPORTED_MODULE_2__["run_transaction"])({
              to: _contract_abi_js__WEBPACK_IMPORTED_MODULE_1__["Della_address"],
              fn: Della_Contract.methods.sign_terms_and_agreement(user_signature, IP),
              value: "0",
              props: props
            });

          case 6:
            resp = _context.sent;
            return _context.abrupt("return", resp);

          case 8:
          case "end":
            return _context.stop();
        }
      }
    }, _callee, this);
  }));

  return function sign_terms_and_agreement(_x) {
    return _ref2.apply(this, arguments);
  };
}();
function make_tokenized_campaign(_x2, _x3) {
  return _make_tokenized_campaign.apply(this, arguments);
}

function _make_tokenized_campaign() {
  _make_tokenized_campaign = _asyncToGenerator(
  /*#__PURE__*/
  _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee2(props, cb) {
    var user_crowdsale, web3, dollar_goal, Della_Contract;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee2$(_context2) {
      while (1) {
        switch (_context2.prev = _context2.next) {
          case 0:
            user_crowdsale = props.user_crowdsale;
            web3 = props.web3.web3;
            console.log(web3);
            dollar_goal = user_crowdsale.dollar_goal;
            console.log({
              web3: web3,
              dollar_goal: dollar_goal
            });
            Della_Contract = _make_contract(web3);
            Object(_transaction_helper_js__WEBPACK_IMPORTED_MODULE_2__["run_transaction"])({
              to: _contract_abi_js__WEBPACK_IMPORTED_MODULE_1__["Della_address"],
              fn: Della_Contract.methods.make_tokenized_campaign(dollar_goal, 1 * 60 * 60 * 24 //one day for testing//TODO this should be a defult on the smart contract
              ),
              value: '0',
              props: props,
              onTxHash: cb,
              onError: cb,
              onReceipt: cb
            });

          case 7:
          case "end":
            return _context2.stop();
        }
      }
    }, _callee2, this);
  }));
  return _make_tokenized_campaign.apply(this, arguments);
}

function has_signed_terms_and_agreement(_x4) {
  return _has_signed_terms_and_agreement.apply(this, arguments);
}

function _has_signed_terms_and_agreement() {
  _has_signed_terms_and_agreement = _asyncToGenerator(
  /*#__PURE__*/
  _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee3(_ref3) {
    var web3, address, Della_Contract, has_signed;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee3$(_context3) {
      while (1) {
        switch (_context3.prev = _context3.next) {
          case 0:
            web3 = _ref3.web3, address = _ref3.address;
            console.log({
              address: address
            });
            Della_Contract = _make_contract(web3);
            _context3.next = 5;
            return Della_Contract.methods.has_signed_terms_and_agreement(address).call();

          case 5:
            has_signed = _context3.sent;
            console.log({
              has_signed: has_signed
            });
            return _context3.abrupt("return", has_signed);

          case 8:
          case "end":
            return _context3.stop();
        }
      }
    }, _callee3, this);
  }));
  return _has_signed_terms_and_agreement.apply(this, arguments);
}

function is_authorized_investor(_x5) {
  return _is_authorized_investor.apply(this, arguments);
}

function _is_authorized_investor() {
  _is_authorized_investor = _asyncToGenerator(
  /*#__PURE__*/
  _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee4(_ref4) {
    var web3, address, Della_Contract, is_authorized;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee4$(_context4) {
      while (1) {
        switch (_context4.prev = _context4.next) {
          case 0:
            web3 = _ref4.web3, address = _ref4.address;
            console.log({
              address: address
            });
            Della_Contract = _make_contract(web3);
            _context4.next = 5;
            return Della_Contract.methods.is_authorized_investor(address).call();

          case 5:
            is_authorized = _context4.sent;
            console.log({
              is_authorized: is_authorized
            });
            return _context4.abrupt("return", is_authorized);

          case 8:
          case "end":
            return _context4.stop();
        }
      }
    }, _callee4, this);
  }));
  return _is_authorized_investor.apply(this, arguments);
}

function _make_contract(web3) {
  return new web3.eth.Contract(_contract_abi_js__WEBPACK_IMPORTED_MODULE_1__["Della_abi"], _contract_abi_js__WEBPACK_IMPORTED_MODULE_1__["Della_address"]);
}

/***/ }),

/***/ "./components/contracts/Della_Stable_Token.js":
/*!****************************************************!*\
  !*** ./components/contracts/Della_Stable_Token.js ***!
  \****************************************************/
/*! exports provided: send_dst_tokens, dst_balance_of, buy_della_stable_tokens */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "send_dst_tokens", function() { return send_dst_tokens; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "dst_balance_of", function() { return dst_balance_of; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "buy_della_stable_tokens", function() { return buy_della_stable_tokens; });
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/regenerator */ "@babel/runtime/regenerator");
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _contract_abi_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../contract_abi.js */ "./components/contract_abi.js");
/* harmony import */ var _transaction_helper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./transaction_helper.js */ "./components/contracts/transaction_helper.js");
/* harmony import */ var _redux_web3_reducers_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../redux/web3_reducers.js */ "./redux/web3_reducers.js");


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
            return Object(_transaction_helper_js__WEBPACK_IMPORTED_MODULE_2__["run_transaction"])({
              to: _contract_abi_js__WEBPACK_IMPORTED_MODULE_1__["Della_Stable_Token_address"],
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
            return Object(_transaction_helper_js__WEBPACK_IMPORTED_MODULE_2__["run_transaction"])({
              to: _contract_abi_js__WEBPACK_IMPORTED_MODULE_1__["Della_Stable_Token_address"],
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
  dispatch(Object(_redux_web3_reducers_js__WEBPACK_IMPORTED_MODULE_3__["get_user_balance"])(web3.web3, address, wallet_index));
}

function _make_token_contract(web3) {
  return new web3.eth.Contract(_contract_abi_js__WEBPACK_IMPORTED_MODULE_1__["Della_Stable_Token_abi"], _contract_abi_js__WEBPACK_IMPORTED_MODULE_1__["Della_Stable_Token_address"]);
}

/***/ }),

/***/ "./components/contracts/Della_Stable_Token_balance.js":
/*!************************************************************!*\
  !*** ./components/contracts/Della_Stable_Token_balance.js ***!
  \************************************************************/
/*! exports provided: dst_balance_of */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "dst_balance_of", function() { return dst_balance_of; });
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/regenerator */ "@babel/runtime/regenerator");
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _contract_abi_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../contract_abi.js */ "./components/contract_abi.js");


function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }


function dst_balance_of(_x, _x2, _x3) {
  return _dst_balance_of.apply(this, arguments);
}

function _dst_balance_of() {
  _dst_balance_of = _asyncToGenerator(
  /*#__PURE__*/
  _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee(dispatch, web3, address) {
    var token, balance;
    return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee$(_context) {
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
  return new web3.eth.Contract(_contract_abi_js__WEBPACK_IMPORTED_MODULE_1__["Della_Stable_Token_abi"], _contract_abi_js__WEBPACK_IMPORTED_MODULE_1__["Della_Stable_Token_address"]);
}

/***/ }),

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
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/regenerator */ "@babel/runtime/regenerator");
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

/***/ }),

/***/ "./components/contracts/transaction_helper.js":
/*!****************************************************!*\
  !*** ./components/contracts/transaction_helper.js ***!
  \****************************************************/
/*! exports provided: run_transaction */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "run_transaction", function() { return run_transaction; });
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/regenerator */ "@babel/runtime/regenerator");
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _redux_store_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../redux/store.js */ "./redux/store.js");
/* harmony import */ var react_redux_toastr__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-redux-toastr */ "react-redux-toastr");
/* harmony import */ var react_redux_toastr__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_redux_toastr__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! next/router */ "next/router");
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
            dispatch(Object(_redux_store_js__WEBPACK_IMPORTED_MODULE_1__["SET_USER"])(updated_user));
            dispatch(Object(_redux_store_js__WEBPACK_IMPORTED_MODULE_1__["SET_USER_CROWDSALE"])(new_crowdsale_data));
            next_router__WEBPACK_IMPORTED_MODULE_3___default.a.push("/campaign-manage");
            return _context5.abrupt("break", 20);

          case 19:
            return _context5.abrupt("return", dispatch(Object(_redux_store_js__WEBPACK_IMPORTED_MODULE_1__["UPDATE_USER_PROFILE"])({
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

/***/ "./components/forms/Transaction_Popup.js":
/*!***********************************************!*\
  !*** ./components/forms/Transaction_Popup.js ***!
  \***********************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
var _jsxFileName = "/home/dave/code/nextjs/next_app_della/next_app/components/forms/Transaction_Popup.js";


var Transaction_Popup = function Transaction_Popup(_ref) {
  var gas_estimate = _ref.gas_estimate,
      gas_price = _ref.gas_price,
      transaction_type = _ref.transaction_type,
      show_pw_input = _ref.show_pw_input,
      on_gas_price_changed = _ref.on_gas_price_changed,
      on_gas_estimate_changed = _ref.on_gas_estimate_changed,
      handle_submit = _ref.handle_submit;
  return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, show_pw_input && react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "card gas_price_password_popup_box shadow",
    style: {
      width: '18rem'
    },
    __source: {
      fileName: _jsxFileName,
      lineNumber: 8
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "card-body",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 13
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("h5", {
    className: "card-title",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 14
    },
    __self: this
  }, transaction_type), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("p", {
    className: "card-text",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 15
    },
    __self: this
  }, "Transaction details."), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "form-group",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 16
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("label", {
    for: "total gas",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 17
    },
    __self: this
  }, "Total Gas Estimate"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("input", {
    value: gas_estimate,
    onChange: function onChange() {
      return on_gas_estimate_changed(event.target.value);
    },
    type: "number",
    className: "form-control",
    "aria-describedby": "total gas",
    placeholder: "Total Gas",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 18
    },
    __self: this
  }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("small", {
    className: "form-text text-muted",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 26
    },
    __self: this
  }, "Left over gas is returned.")), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "form-group",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 28
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("label", {
    for: "Gas Price",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 29
    },
    __self: this
  }, "Gas Price"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("input", {
    value: gas_price,
    onChange: function onChange() {
      return on_gas_price_changed(event.target.value);
    },
    type: "number",
    className: "form-control",
    "aria-describedby": "gas price",
    placeholder: "Gas Price",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 30
    },
    __self: this
  }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("small", {
    className: "form-text text-muted",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 36
    },
    __self: this
  }, "Price per Gas Unit.")), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "alert alert-info",
    role: "alert",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 39
    },
    __self: this
  }, "Price check ", react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("span", {
    __source: {
      fileName: _jsxFileName,
      lineNumber: 40
    },
    __self: this
  }, gas_estimate * gas_price)), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "form-group",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 42
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("label", {
    for: "wallet password",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 43
    },
    __self: this
  }, "Wallet Password"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("input", {
    type: "password",
    className: "form-control",
    "aria-describedby": "wallet password",
    placeholder: "Wallet Password",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 44
    },
    __self: this
  }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("small", {
    className: "form-text text-muted",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 50
    },
    __self: this
  }, "Password set when when you created your wallet.")), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("a", {
    href: "#",
    onClick: handle_submit,
    className: "btn btn-primary",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 52
    },
    __self: this
  }, "SUBMIT"))));
};

/* harmony default export */ __webpack_exports__["default"] = (Transaction_Popup);

/***/ }),

/***/ "./components/modals/Two_Factor_auth.js":
/*!**********************************************!*\
  !*** ./components/modals/Two_Factor_auth.js ***!
  \**********************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/regenerator */ "@babel/runtime/regenerator");
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-redux */ "react-redux");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_redux__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _redux_store_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../redux/store.js */ "./redux/store.js");
/* harmony import */ var _small_ui_items_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../small_ui_items.js */ "./components/small_ui_items.js");

var _jsxFileName = "/home/dave/code/nextjs/next_app_della/next_app/components/modals/Two_Factor_auth.js";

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
      if (this.props.user) this.props.dispatch(Object(_redux_store_js__WEBPACK_IMPORTED_MODULE_3__["UPDATE_TWO_FACTOR_AUTH"])({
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
        "aria-hidden": "true",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 104
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "modal-dialog",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 112
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "modal-content",
        style: {
          background: "transparent",
          border: "none"
        },
        __source: {
          fileName: _jsxFileName,
          lineNumber: 113
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "modal-body",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 120
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 121
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-12",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 122
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 123
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-md-11 col-sm-12",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 124
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("h4", {
        style: {
          color: "#fff",
          fontWeight: "100"
        },
        __source: {
          fileName: _jsxFileName,
          lineNumber: 125
        },
        __self: this
      }, "Send Transaction"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
        href: "#",
        "data-dismiss": "modal",
        style: {
          position: "absolute",
          top: "0",
          right: "0"
        },
        __source: {
          fileName: _jsxFileName,
          lineNumber: 133
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("i", {
        className: "icon-close icons",
        "aria-hidden": "true",
        style: {
          color: "#fff",
          fontSize: "26px"
        },
        __source: {
          fileName: _jsxFileName,
          lineNumber: 142
        },
        __self: this
      })), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "card  mt-3",
        style: {
          background: "#fff",
          padding: "10px"
        },
        __source: {
          fileName: _jsxFileName,
          lineNumber: 152
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 160
        },
        __self: this
      }, "Transaction Type"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("small", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 161
        },
        __self: this
      }, this.props.two_factor_auth.transaction_type), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row flex_center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 164
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6 ",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 165
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("hr", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 166
        },
        __self: this
      }))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "container-fluid",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 169
        },
        __self: this
      }, "Current Eth Price $", this.props.locals.CURRENT_ETH_PRICE), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 174
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 175
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 176
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("hr", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 177
        },
        __self: this
      })), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 179
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("hr", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 180
        },
        __self: this
      }))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 183
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6 flex_center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 184
        },
        __self: this
      }, "Avg. Gas Price (Gwei)")), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 189
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6 flex_center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 190
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("input", {
        className: "gas_price_input",
        step: "0.1",
        type: "number",
        value: this.props.two_factor_auth.gas_price,
        onChange: function onChange(event) {
          return _this2.props.dispatch(Object(_redux_store_js__WEBPACK_IMPORTED_MODULE_3__["UPDATE_TWO_FACTOR_AUTH"])(event.target.value, "gas_price"));
        },
        __source: {
          fileName: _jsxFileName,
          lineNumber: 191
        },
        __self: this
      })), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 206
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 207
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-12 flex_center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 208
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("small", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 209
        },
        __self: this
      }, "Data provided by", react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
        target: "_blank",
        href: "https://ethgasstation.info/index.php",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 211
        },
        __self: this
      }, "ETH Gas Station"))))))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 223
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 224
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("hr", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 225
        },
        __self: this
      })), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 227
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("hr", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 228
        },
        __self: this
      }))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "container",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 232
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 233
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-7 flex_center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 234
        },
        __self: this
      }, "Total gas required."), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "flex_center col-sm-4",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 237
        },
        __self: this
      }, this.props.two_factor_auth.gas_estimate + this.props.two_factor_auth.second_transaction_gas_estimate)), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 243
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "flex_center col-sm-7",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 244
        },
        __self: this
      }, "Transaction Fee ETH @", this.props.two_factor_auth.gas_price, " GWei:"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "flex_center col-sm-4",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 248
        },
        __self: this
      }, this.props.two_factor_auth.eth_transaction_cost)), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 252
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "flex_center col-sm-7",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 253
        },
        __self: this
      }, "Transaction Fee USD"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 256
        },
        __self: this
      }, "$", this.dollar_transaction_cost())), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 260
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-12",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 261
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("hr", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 262
        },
        __self: this
      }))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 265
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 266
        },
        __self: this
      }, "To:"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center",
        title: this.props.two_factor_auth.to,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 267
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_small_ui_items_js__WEBPACK_IMPORTED_MODULE_4__["Short_Address"], {
        address: this.props.two_factor_auth.to,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 271
        },
        __self: this
      })), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 275
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("span", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 276
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("button", {
        onClick: function onClick() {
          return _this2.copy('to_address');
        },
        className: "btn btn-sm",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 277
        },
        __self: this
      }, "COPY")), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", {
        className: "hidden-off-screen",
        id: "to_address",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 284
        },
        __self: this
      }, this.props.two_factor_auth.to))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 289
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 290
        },
        __self: this
      }, "From:"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center",
        title: this.props.two_factor_auth.from,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 291
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_small_ui_items_js__WEBPACK_IMPORTED_MODULE_4__["Short_Address"], {
        address: this.props.two_factor_auth.from,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 295
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", {
        className: "hidden-off-screen",
        id: "from_address",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 298
        },
        __self: this
      }, this.props.two_factor_auth.from)), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 305
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("span", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 306
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("button", {
        onClick: function onClick() {
          return _this2.copy('from_address');
        },
        className: "btn btn-sm",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 307
        },
        __self: this
      }, "COPY")))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 316
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 317
        },
        __self: this
      }, "Value Sent"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 318
        },
        __self: this
      }, "Trasaction Fee"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 321
        },
        __self: this
      }, "Total")), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 323
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 324
        },
        __self: this
      }, this.props.two_factor_auth.value_ether), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 327
        },
        __self: this
      }, this.props.two_factor_auth.eth_transaction_cost), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 330
        },
        __self: this
      }, this.props.two_factor_auth.total_transaction_cost)), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 335
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6 flex_center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 336
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("label", {
        htmlFor: "Current Balace",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 337
        },
        __self: this
      }, "Current Balace")), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6 flex_center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 339
        },
        __self: this
      }, "Balance remaining")), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 343
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6 flex_center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 344
        },
        __self: this
      }, this.state.balance), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "".concat(this.props.two_factor_auth.remaining_balance < 0 ? "alert-danger" : "", " col-sm-6 flex_center"),
        __source: {
          fileName: _jsxFileName,
          lineNumber: 345
        },
        __self: this
      }, this.props.two_factor_auth.remaining_balance)), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 354
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-12",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 355
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("hr", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 356
        },
        __self: this
      }))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 359
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 360
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("label", {
        htmlFor: "Wallet Password",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 361
        },
        __self: this
      }, "Password")), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 363
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("input", {
        className: !this.state.incorrect_wallet_password ? "is_valid" : "is_invalid",
        type: "password",
        placeholder: "Wallet Password",
        value: this.props.two_factor_auth.wallet_password,
        onChange: function onChange(event) {
          return _this2.props.dispatch(Object(_redux_store_js__WEBPACK_IMPORTED_MODULE_3__["UPDATE_TWO_FACTOR_AUTH"])(event.target.value, "wallet_password"));
        },
        __source: {
          fileName: _jsxFileName,
          lineNumber: 364
        },
        __self: this
      })), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4 flex_center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 386
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("button", {
        onClick: this.submit_singed_tansaction,
        disabled: this.props.two_factor_auth.remaining_balance < 0 || this.props.two_factor_auth.transaction_in_progress || !this.props.two_factor_auth.wallet_password,
        className: "btn btn-sm btn-primary",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 387
        },
        __self: this
      }, "Submit"))), this.state.verifying_wallet_password && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        key: "verifying_wallet_password",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 402
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-12 flex_center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 403
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("small", {
        className: "alert-link",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 404
        },
        __self: this
      }, "Verifying Password..."))), !this.state.verifying_wallet_password && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        key: "not_verifying_wallet_password",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 411
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-6 flex_center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 415
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("small", {
        className: "alert-link",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 416
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
        href: "#recover_wallet_password",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 417
        },
        __self: this
      }, "Forgot your password?"))), this.state.incorrect_wallet_password && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        key: "incorrect_wallet_password",
        className: "col-sm-6",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 425
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("small", {
        className: "text-danger",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 429
        },
        __self: this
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

/* harmony default export */ __webpack_exports__["default"] = (Object(react_redux__WEBPACK_IMPORTED_MODULE_2__["connect"])(mapStateToProps)(Two_Factor_Auth));

/***/ }),

/***/ "./components/modals/Unlock_Browsar_Wallet_Modal.js":
/*!**********************************************************!*\
  !*** ./components/modals/Unlock_Browsar_Wallet_Modal.js ***!
  \**********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
var _jsxFileName = "/home/dave/code/nextjs/next_app_della/next_app/components/modals/Unlock_Browsar_Wallet_Modal.js";


var Unlock_Browsar_Wallet_Modal = function Unlock_Browsar_Wallet_Modal(_ref) {
  var unlock_wallet = _ref.unlock_wallet,
      handle_dispatch_input = _ref.handle_dispatch_input,
      wallet_password = _ref.wallet_password;
  return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "modal fade",
    id: "unlock_wallet_modal",
    tabIndex: "-1",
    role: "dialog",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 2
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "modal-dialog",
    role: "document",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 8
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "modal-content",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 9
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "modal-header",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 10
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("h5", {
    className: "modal-title",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 11
    },
    __self: this
  }, "Unlock Browser Account"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("button", {
    type: "button",
    className: "close",
    "data-dismiss": "modal",
    "aria-label": "Close",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 12
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("span", {
    "aria-hidden": "true",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 18
    },
    __self: this
  }, "\xD7"))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "modal-body",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 21
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "form-group",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 22
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("label", {
    __source: {
      fileName: _jsxFileName,
      lineNumber: 23
    },
    __self: this
  }, "Browser Account Password"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("input", {
    onChange: function onChange(event) {
      return handle_dispatch_input("UPDATE_WALLET_PASSWORD", 'wallet_password', event.target.value);
    },
    value: wallet_password,
    type: "text",
    className: "form-control",
    placeholder: "Account Private Key",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 24
    },
    __self: this
  }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("small", {
    className: "form-text text-muted",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 33
    },
    __self: this
  }, "Please keep your password safe."))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "modal-footer",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 38
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("button", {
    onClick: unlock_wallet,
    "data-dismiss": "modal",
    className: "btn btn-primary",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 39
    },
    __self: this
  }, "UNLOCK"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("button", {
    onClick: function onClick() {},
    className: "btn btn-warning",
    "data-dismiss": "modal",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 46
    },
    __self: this
  }, "CANCLE")))));
};

/* harmony default export */ __webpack_exports__["default"] = (Unlock_Browsar_Wallet_Modal);

/***/ }),

/***/ "./components/modals/User_Terms_And_Agreement_Modal.js":
/*!*************************************************************!*\
  !*** ./components/modals/User_Terms_And_Agreement_Modal.js ***!
  \*************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _components_small_ui_items_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../components/small_ui_items.js */ "./components/small_ui_items.js");
var _jsxFileName = "/home/dave/code/nextjs/next_app_della/next_app/components/modals/User_Terms_And_Agreement_Modal.js";



var User_Terms_And_Agreement_Modal = function User_Terms_And_Agreement_Modal(_ref) {
  var user_agreement_scroll_pos = _ref.user_agreement_scroll_pos,
      user_signature = _ref.user_signature,
      handle_state_input = _ref.handle_state_input,
      has_not_read_user_agreement = _ref.has_not_read_user_agreement,
      agree_to_terms = _ref.agree_to_terms;
  return react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "modal fade",
    id: "terms_and_agreement",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 9
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "modal-dialog",
    role: "document",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 10
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "modal-content",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 11
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "modal-header",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 12
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("h5", {
    className: "modal-title",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 13
    },
    __self: this
  }, "User Terms and Agreement"), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("button", {
    type: "button",
    className: "close",
    "data-dismiss": "modal",
    "aria-label": "Close",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 14
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("span", {
    "aria-hidden": "true",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 20
    },
    __self: this
  }, "\xD7"))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    id: "contract_pdf",
    onScroll: function onScroll() {
      return user_agreement_scroll_pos(event);
    },
    className: "modal-body scroll md_fixed_height bottom_inset_box_shadow",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 23
    },
    __self: this
  }), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "p-2",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 28
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "row pb-2",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 29
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "col-sm-6 center-text",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 30
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("input", {
    id: "user_signature",
    value: user_signature,
    onChange: function onChange(event) {
      return handle_state_input('user_signature', event.target.value);
    },
    disabled: has_not_read_user_agreement,
    type: "text",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 31
    },
    __self: this
  })), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "col-sm-6",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 43
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("button", {
    disabled: has_not_read_user_agreement,
    onClick: agree_to_terms,
    type: "button",
    className: "full-width btn btn-primary",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 44
    },
    __self: this
  }, "Agree"))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "row",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 54
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "col-sm-6",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 55
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("p", {
    className: "signature center-text",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 56
    },
    __self: this
  }, user_signature), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("p", {
    className: "center-text",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 57
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_components_small_ui_items_js__WEBPACK_IMPORTED_MODULE_1__["Formatted_Date_Time"], {
    __source: {
      fileName: _jsxFileName,
      lineNumber: 58
    },
    __self: this
  }))), react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "col-sm-6",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 61
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("button", {
    type: "button",
    className: "btn btn-secondary float_right",
    "data-dismiss": "modal",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 62
    },
    __self: this
  }, "Close")))))));
};

/* harmony default export */ __webpack_exports__["default"] = (User_Terms_And_Agreement_Modal);

/***/ }),

/***/ "./components/small_ui_items.js":
/*!**************************************!*\
  !*** ./components/small_ui_items.js ***!
  \**************************************/
/*! exports provided: To_Eth, To_Number, Hover_To_Copy, Click_To_Copy, Short_Address, My_Story_Preview, Campaign_Builder_Breadcrumbs, Formatted_Date_Time, Marketplace_Explore_Nav_Buttons, Learn_More_Nav_Dropdown, Start_Campaign_Nav_Button, Logout_btn, Profile_Nav_Dropdown */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "To_Eth", function() { return To_Eth; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "To_Number", function() { return To_Number; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Hover_To_Copy", function() { return Hover_To_Copy; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Click_To_Copy", function() { return Click_To_Copy; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Short_Address", function() { return Short_Address; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "My_Story_Preview", function() { return My_Story_Preview; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Campaign_Builder_Breadcrumbs", function() { return Campaign_Builder_Breadcrumbs; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Formatted_Date_Time", function() { return Formatted_Date_Time; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Marketplace_Explore_Nav_Buttons", function() { return Marketplace_Explore_Nav_Buttons; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Learn_More_Nav_Dropdown", function() { return Learn_More_Nav_Dropdown; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Start_Campaign_Nav_Button", function() { return Start_Campaign_Nav_Button; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Logout_btn", function() { return Logout_btn; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Profile_Nav_Dropdown", function() { return Profile_Nav_Dropdown; });
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! styled-jsx/style */ "styled-jsx/style");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(styled_jsx_style__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/link */ "next/link");
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react_moment__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-moment */ "react-moment");
/* harmony import */ var react_moment__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_moment__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var react_redux_toastr__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react-redux-toastr */ "react-redux-toastr");
/* harmony import */ var react_redux_toastr__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_redux_toastr__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var web3__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! web3 */ "web3");
/* harmony import */ var web3__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(web3__WEBPACK_IMPORTED_MODULE_5__);
var _jsxFileName = "/home/dave/code/nextjs/next_app_della/next_app/components/small_ui_items.js";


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

  return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1__["Fragment"], {
    __source: {
      fileName: _jsxFileName,
      lineNumber: 60
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", {
    onMouseEnter: function onMouseEnter() {
      return copy(el_id);
    },
    id: "".concat(el_id),
    onMouseLeave: function onMouseLeave() {
      return el.classList.remove("highlight");
    },
    className: "jsx-1933552379",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 61
    },
    __self: this
  }, value), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(styled_jsx_style__WEBPACK_IMPORTED_MODULE_0___default.a, {
    styleId: "1933552379",
    css: "@-webkit-keyframes highlightBg-jsx-1933552379{0%{background:#fff;}25%{background:#96ef4f;}50%{background:#8df23c;}50%{background:#81f226;}to{background:#fff;}}@keyframes highlightBg-jsx-1933552379{0%{background:#fff;}25%{background:#96ef4f;}50%{background:#8df23c;}50%{background:#81f226;}to{background:#fff;}}.highlight.jsx-1933552379{-webkit-animation:highlightBg 1s linear;-o-animation:highlightBg 1s linear;-webkit-animation:highlightBg-jsx-1933552379 0.3s linear;animation:highlightBg-jsx-1933552379 0.3s linear;-webkit-animation-iteration-count:1;-o-animation-iteration-count:1;-webkit-animation-iteration-count:1;animation-iteration-count:1;}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL2RhdmUvY29kZS9uZXh0anMvbmV4dF9hcHBfZGVsbGEvbmV4dF9hcHAvY29tcG9uZW50cy9zbWFsbF91aV9pdGVtcy5qcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFzRWtCLEFBSzZCLEFBR0csQUFHQSxBQUdBLEFBR0gsQUFNc0IsZ0JBakJ4QyxBQVlBLEdBVEEsQUFHQSxBQUdBLHFCQVNtQyxtQ0FDRCwwR0FDRSxvQ0FDTCwrQkFDSCxnRUFDOUIiLCJmaWxlIjoiL2hvbWUvZGF2ZS9jb2RlL25leHRqcy9uZXh0X2FwcF9kZWxsYS9uZXh0X2FwcC9jb21wb25lbnRzL3NtYWxsX3VpX2l0ZW1zLmpzIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFJlYWN0LCB7IEZyYWdtZW50LCBDb21wb25lbnQgfSBmcm9tIFwicmVhY3RcIjtcblxuaW1wb3J0IExpbmsgZnJvbSBcIm5leHQvbGlua1wiO1xuaW1wb3J0IE1vbWVudCBmcm9tIFwicmVhY3QtbW9tZW50XCI7XG5pbXBvcnQgeyB0b2FzdHIgfSBmcm9tIFwicmVhY3QtcmVkdXgtdG9hc3RyXCI7XG5pbXBvcnQgd2ViMyBmcm9tIFwid2ViM1wiO1xuXG5leHBvcnQgY29uc3QgVG9fRXRoID0gKHsgd2VpIH0pID0+IHtcbiAgaWYgKCF3ZWkpIHJldHVybiBcIk4vQVwiO1xuICB0cnl7XG4gICAgY29uc29sZS5sb2cod2VpKVxuXG4gICAgY29uc29sZS5sb2cocGFyc2VJbnQod2VpKSlcbiAgICBjb25zb2xlLmxvZyhwYXJzZUZsb2F0KHdlaSkpXG4gICAgY29uc29sZS5sb2cod2VpLnRvU3RyaW5nKCkpXG4gICAgbGV0IHZhbCA9IHdlYjMudXRpbHMudG9CTih3ZWkudG9TdHJpbmcoKSk7XG4gICAgcmV0dXJuIHBhcnNlRmxvYXQod2ViMy51dGlscy5mcm9tV2VpKHZhbC50b1N0cmluZygpLCBcImV0aGVyXCIpKS50b0xvY2FsZVN0cmluZygpO1xuICB9Y2F0Y2goZXJyKXtcbiAgICByZXR1cm4gXCJFcnJcIlxuICB9XG4gIC8vIHJldHVybiAxMDtcbn07XG5cbmV4cG9ydCBjb25zdCBUb19OdW1iZXIgPSAoe251bX0pID0+KFxuICBudW0gPyAobnVtKS50b0xvY2FsZVN0cmluZygnZW4tVVMnKSA6ICdOL0EnXG4pXG5cbmV4cG9ydCBjb25zdCBIb3Zlcl9Ub19Db3B5ID0gKHsgZWxfaWQsIHZhbHVlIH0pID0+IHtcbiAgdmFyIGVsID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihgIyR7ZWxfaWR9YCk7XG5cbiAgZnVuY3Rpb24gY29weShlbF9pZCkge1xuICAgIGNvbnNvbGUubG9nKGVsX2lkKTtcbiAgICB2YXIgcmFuZ2UgPSBkb2N1bWVudC5jcmVhdGVSYW5nZSgpO1xuICAgIHJhbmdlLnNlbGVjdE5vZGVDb250ZW50cyhlbCk7XG4gICAgdmFyIHNlbCA9IHdpbmRvdy5nZXRTZWxlY3Rpb24oKTtcbiAgICBzZWwucmVtb3ZlQWxsUmFuZ2VzKCk7XG4gICAgc2VsLmFkZFJhbmdlKHJhbmdlKTtcbiAgICB0cnkge1xuICAgICAgLy8gTm93IHRoYXQgd2UndmUgc2VsZWN0ZWQgdGhlIGFuY2hvciB0ZXh0LCBleGVjdXRlIHRoZSBjb3B5IGNvbW1hbmRcbiAgICAgIHZhciBzdWNjZXNzZnVsID0gZG9jdW1lbnQuZXhlY0NvbW1hbmQoXCJjb3B5XCIpO1xuICAgICAgLy8gdmFyIG1zZyA9IHN1Y2Nlc3NmdWwgPyBcInN1Y2Nlc3NmdWxcIiA6IFwidW5zdWNjZXNzZnVsXCI7XG4gICAgICB0b2FzdHIuaW5mbyhgQWRkcmVzcyBpcyBzYXZlZCBpbiBjbGlwYm9hcmRgKTtcbiAgICAgIHdpbmRvdy5nZXRTZWxlY3Rpb24oKS5yZW1vdmVBbGxSYW5nZXMoKTtcbiAgICAgIGVsLmNsYXNzTGlzdC5hZGQoXCJoaWdobGlnaHRcIik7XG5cbiAgICAgIC8vIHJldHVybiBudWxsLCBtc2c7XG4gICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICB3aW5kb3cuZ2V0U2VsZWN0aW9uKCkucmVtb3ZlQWxsUmFuZ2VzKCk7XG4gICAgICBjb3BwaWVkID0gZmFsc2U7XG5cbiAgICAgIHRvYXN0ci5lcnJvcihcIk9vcHMsIHVuYWJsZSB0byBjb3B5XCIpO1xuICAgICAgcmV0dXJuIFwiZXJyXCI7XG4gICAgfVxuXG4gICAgLy8gUmVtb3ZlIHRoZSBzZWxlY3Rpb25zIC0gTk9URTogU2hvdWxkIHVzZVxuICAgIC8vIHJlbW92ZVJhbmdlKHJhbmdlKSB3aGVuIGl0IGlzIHN1cHBvcnRlZFxuICB9XG5cbiAgcmV0dXJuIChcbiAgICA8RnJhZ21lbnQ+XG4gICAgICA8cCBvbk1vdXNlRW50ZXI9eygpID0+IGNvcHkoZWxfaWQpfSBpZD17YCR7ZWxfaWR9YH1cbiAgICAgIG9uTW91c2VMZWF2ZT17KCkgPT4gICAgICAgZWwuY2xhc3NMaXN0LnJlbW92ZShcImhpZ2hsaWdodFwiKSAgICB9XG4gICAgICA+XG4gICAgICAgIHt2YWx1ZX1cbiAgICAgIDwvcD5cbiAgICAgIHsvKiA8cCBcbiAgICAgICAgXG4gICAgICBjbGFzc05hbWU9XCJoaWRkZW4tb2ZmLXNjcmVlblwiIGlkPXtgJHtlbF9pZH1gfT5cbiAgICB7dmFsdWV9XG4gICAgICA8L3A+ICovfVxuICAgICAgPHN0eWxlIGpzeD57YFxuXG4gICAgICAgIEBrZXlmcmFtZXMgaGlnaGxpZ2h0Qmcge1xuICAgICAgICAgIDAlIHtcbiAgICAgICAgICAgIGJhY2tncm91bmQ6ICNmZmY7XG4gICAgICAgICAgfVxuICAgICAgICAgIDI1JSB7XG4gICAgICAgICAgICBiYWNrZ3JvdW5kOiAjOTZlZjRmO1xuICAgICAgICAgIH1cbiAgICAgICAgICA1MCUge1xuICAgICAgICAgICAgYmFja2dyb3VuZDogIzhkZjIzYztcbiAgICAgICAgICB9XG4gICAgICAgICAgNTAlIHtcbiAgICAgICAgICAgIGJhY2tncm91bmQ6ICM4MWYyMjY7XG4gICAgICAgICAgfVxuICAgICAgICAgIHRvIHtcbiAgICAgICAgICAgIGJhY2tncm91bmQ6ICNmZmY7XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgLmhpZ2hsaWdodCB7XG4gICAgICAgICAgLyogICAgIGJveC1zaGFkb3c6IDAgMCAwIDJweCAjRkY0MDgxOyAqL1xuICAgICAgICAgIC13ZWJraXQtYW5pbWF0aW9uOiBoaWdobGlnaHRCZyAxcyBsaW5lYXI7XG4gICAgICAgICAgLW8tYW5pbWF0aW9uOiBoaWdobGlnaHRCZyAxcyBsaW5lYXI7XG4gICAgICAgICAgYW5pbWF0aW9uOiBoaWdobGlnaHRCZyAwLjNzIGxpbmVhcjtcbiAgICAgICAgICAtd2Via2l0LWFuaW1hdGlvbi1pdGVyYXRpb24tY291bnQ6IDE7XG4gICAgICAgICAgLW8tYW5pbWF0aW9uLWl0ZXJhdGlvbi1jb3VudDogMTtcbiAgICAgICAgICBhbmltYXRpb24taXRlcmF0aW9uLWNvdW50OiAxO1xuICAgICAgICB9XG4gICAgICBgfTwvc3R5bGU+XG4gICAgPC9GcmFnbWVudD5cbiAgKTtcbn07XG5cbmV4cG9ydCBjb25zdCBDbGlja19Ub19Db3B5ID0gKHsgZWxfaWQgfSkgPT4ge1xuICBmdW5jdGlvbiBjb3B5KGVsX2lkKSB7XG4gICAgY29uc29sZS5sb2coZWxfaWQpO1xuICAgIHZhciBlbCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoYCMke2VsX2lkfWApO1xuICAgIHZhciByYW5nZSA9IGRvY3VtZW50LmNyZWF0ZVJhbmdlKCk7XG4gICAgcmFuZ2Uuc2VsZWN0Tm9kZUNvbnRlbnRzKGVsKTtcbiAgICB2YXIgc2VsID0gd2luZG93LmdldFNlbGVjdGlvbigpO1xuICAgIHNlbC5yZW1vdmVBbGxSYW5nZXMoKTtcbiAgICBzZWwuYWRkUmFuZ2UocmFuZ2UpO1xuICAgIHRyeSB7XG4gICAgICAvLyBOb3cgdGhhdCB3ZSd2ZSBzZWxlY3RlZCB0aGUgYW5jaG9yIHRleHQsIGV4ZWN1dGUgdGhlIGNvcHkgY29tbWFuZFxuICAgICAgdmFyIHN1Y2Nlc3NmdWwgPSBkb2N1bWVudC5leGVjQ29tbWFuZChcImNvcHlcIik7XG4gICAgICB2YXIgbXNnID0gc3VjY2Vzc2Z1bCA/IFwic3VjY2Vzc2Z1bFwiIDogXCJ1bnN1Y2Nlc3NmdWxcIjtcbiAgICAgIHRvYXN0ci5pbmZvKGBBZGRyZXNzIGlzIHNhdmVkIGluIGNsaXBib2FyZGApO1xuICAgICAgcmV0dXJuIG51bGwsIG1zZztcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIHRvYXN0ci5lcnJvcihcIk9vcHMsIHVuYWJsZSB0byBjb3B5XCIpO1xuICAgICAgcmV0dXJuIFwiZXJyXCI7XG4gICAgfVxuXG4gICAgLy8gUmVtb3ZlIHRoZSBzZWxlY3Rpb25zIC0gTk9URTogU2hvdWxkIHVzZVxuICAgIC8vIHJlbW92ZVJhbmdlKHJhbmdlKSB3aGVuIGl0IGlzIHN1cHBvcnRlZFxuICAgIHdpbmRvdy5nZXRTZWxlY3Rpb24oKS5yZW1vdmVBbGxSYW5nZXMoKTtcbiAgfVxuXG4gIHJldHVybiAoXG4gICAgPGJ1dHRvbiBvbkNsaWNrPXsoKSA9PiBjb3B5KGAke2VsX2lkfWApfSBjbGFzc05hbWU9XCJidG4gYnRuLXNtXCI+XG4gICAgICBDT1BZXG4gICAgPC9idXR0b24+XG4gICk7XG59O1xuXG5leHBvcnQgY29uc3QgU2hvcnRfQWRkcmVzcyA9ICh7IGFkZHJlc3MgfSkgPT4ge1xuICBpZiAoIWFkZHJlc3MpIHJldHVybiBcIk5vdCBBdmFpbGFibGVcIjtcbiAgY29uc3Qgc3RhcnQgPSBhZGRyZXNzLnNsaWNlKDAsIDYpO1xuICBjb25zdCBlbmQgPSBhZGRyZXNzLnNsaWNlKC02KTtcbiAgcmV0dXJuIGAke3N0YXJ0fS4uLiR7ZW5kfWA7XG59O1xuXG5leHBvcnQgY29uc3QgTXlfU3RvcnlfUHJldmlldyA9ICh7IGNyb3dkc2FsZSwgcGFyc2VkX3lvdXR1YmVfbGluayB9KSA9PiB7XG4gIGNvbnN0IHtcbiAgICBjcm93ZHNhbGVfeW91dHViZV9saW5rLFxuICAgIHdyaXR0ZW5fc3RvcnksXG4gICAgcmlza19mYWN0b3JzXG4gIH0gPSBjcm93ZHNhbGU7XG4gIGNvbnNvbGUubG9nKHtwYXJzZWRfeW91dHViZV9saW5rfSlcbiAgcmV0dXJuIChcbiAgICA8ZGl2IGNsYXNzTmFtZT1cImNhcmRcIj5cbiAgICAgIHshcGFyc2VkX3lvdXR1YmVfbGluayAmJiAoXG4gICAgICAgIDw+XG4gICAgICAgICAgPGltZ1xuICAgICAgICAgICAgc3JjPVwiL3N0YXRpYy9pbWcveW91dHViZV9waWMucG5nXCJcbiAgICAgICAgICAgIGNsYXNzTmFtZT1cImltZy1mbHVpZCBoaWRkZW4teHMtZG93blwiXG4gICAgICAgICAgLz5cbiAgICAgICAgICA8aW1nXG4gICAgICAgICAgICBzcmM9XCIvc3RhdGljL2ltZy95b3V0dWJlX3BpYy5wbmdcIlxuICAgICAgICAgICAgY2xhc3NOYW1lPVwiaW1nLWZsdWlkIGhpZGRlbi1zbS11cFwiXG4gICAgICAgICAgLz5cbiAgICAgICAgPC8+XG4gICAgICApfVxuXG4gICAgICB7cGFyc2VkX3lvdXR1YmVfbGluayAmJiAoXG4gICAgICAgIDw+XG4gICAgICAgICAgPGlmcmFtZVxuICAgICAgICAgICAgY2xhc3NOYW1lPVwiaW1nLWZsdWlkIGhpZGRlbi14cy1kb3duXCJcbiAgICAgICAgICAgIHNyYz17cGFyc2VkX3lvdXR1YmVfbGlua31cbiAgICAgICAgICAgIGZyYW1lQm9yZGVyPVwiMFwiXG4gICAgICAgICAgICBhbGxvdz1cImF1dG9wbGF5OyBlbmNyeXB0ZWQtbWVkaWFcIlxuICAgICAgICAgICAgYWxsb3dGdWxsU2NyZWVuXG4gICAgICAgICAgLz5cbiAgICAgICAgICA8aWZyYW1lXG4gICAgICAgICAgICBjbGFzc05hbWU9XCJpbWctZmx1aWQgaGlkZGVuLXNtLXVwXCJcbiAgICAgICAgICAgIHNyYz17cGFyc2VkX3lvdXR1YmVfbGlua31cbiAgICAgICAgICAgIGZyYW1lQm9yZGVyPVwiMFwiXG4gICAgICAgICAgICBhbGxvdz1cImF1dG9wbGF5OyBlbmNyeXB0ZWQtbWVkaWFcIlxuICAgICAgICAgICAgYWxsb3dGdWxsU2NyZWVuXG4gICAgICAgICAgLz5cbiAgICAgICAgPC8+XG4gICAgICApfVxuXG4gICAgICA8ZGl2XG4gICAgICAgIGNsYXNzTmFtZT1cImNhcmQtYmxvY2tcIlxuICAgICAgICBjbGFzc05hbWU9XCJwYi0xXCJcbiAgICAgICAgc3R5bGU9e3sgcG9zaXRpb246IFwicmVsYXRpdmVcIiB9fVxuICAgICAgPlxuICAgICAgICA8cCBjbGFzc05hbWU9XCJkZXNjIGtlZXAtd2hpdGVzcGFjZVwiPlxuICAgICAgICAgIDxzdHJvbmc+U3Rvcnk6IDwvc3Ryb25nPlxuICAgICAgICAgIHt3cml0dGVuX3N0b3J5fVxuICAgICAgICA8L3A+XG4gICAgICAgIDxwIGNsYXNzTmFtZT1cImRlc2Mga2VlcC13aGl0ZXNwYWNlXCI+XG4gICAgICAgICAgPHN0cm9uZz5SaXNrIEZhY3RvcnM6IDwvc3Ryb25nPlxuICAgICAgICAgIHtyaXNrX2ZhY3RvcnN9XG4gICAgICAgIDwvcD5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICApO1xufTtcblxuZXhwb3J0IGNvbnN0IENhbXBhaWduX0J1aWxkZXJfQnJlYWRjcnVtYnMgPSAoeyBwYXRobmFtZSB9KSA9PiAoXG4gIDx1bCBpZD1cImVkaXRfYnJlYWRjcnVtYlwiIGNsYXNzTmFtZT1cImJyZWFkY3J1bWJcIj5cbiAgICA8bGk+XG4gICAgICA8TGluayBwcmVmZXRjaCBocmVmPVwiL3ByZV9xdWFsaWZ5XCIgYXM9XCIvcHJlLXF1YWxpZnlcIj5cbiAgICAgICAgPGEgY2xhc3NOYW1lPXtgJHtwYXRobmFtZSA9PSBcIi9wcmVfcXVhbGlmeVwiID8gXCIgYWN0aXZlIFwiIDogXCJcIn1gfT5cbiAgICAgICAgICBQcmUtUXVhbGlmeVxuICAgICAgICA8L2E+XG4gICAgICA8L0xpbms+XG4gICAgPC9saT5cbiAgICA8bGk+XG4gICAgICA8TGluayBwcmVmZXRjaCBocmVmPVwiL2NhbXBhaWduX3Byb3BlcnR5XCIgYXM9XCIvY2FtcGFpZ24tcHJvcGVydHlcIj5cbiAgICAgICAgPGEgY2xhc3NOYW1lPXtgJHtwYXRobmFtZSA9PSBcIi9jYW1wYWlnbl9wcm9wZXJ0eVwiID8gXCIgYWN0aXZlIFwiIDogXCJcIn1gfT5cbiAgICAgICAgICBQcm9wZXJ0eVxuICAgICAgICA8L2E+XG4gICAgICA8L0xpbms+XG4gICAgPC9saT5cbiAgICA8bGk+XG4gICAgICA8TGluayBwcmVmZXRjaCBocmVmPVwiL2NhbXBhaWduX3N0b3J5XCIgYXM9XCIvY2FtcGFpZ24tc3RvcnlcIj5cbiAgICAgICAgPGEgY2xhc3NOYW1lPXtgJHtwYXRobmFtZSA9PSBcIi9jYW1wYWlnbl9zdG9yeVwiID8gXCIgYWN0aXZlIFwiIDogXCJcIn1gfT5cbiAgICAgICAgICBTdG9yeVxuICAgICAgICA8L2E+XG4gICAgICA8L0xpbms+XG4gICAgPC9saT5cbiAgICA8bGk+XG4gICAgICA8TGluayBwcmVmZXRjaCBocmVmPVwiL2NhbXBhaWduX2NvbnRyYWN0XCIgYXM9XCIvY2FtcGFpZ24tY29udHJhY3RcIj5cbiAgICAgICAgPGEgY2xhc3NOYW1lPXtgJHtwYXRobmFtZSA9PSBcIi9jYW1wYWlnbl9jb250cmFjdFwiID8gXCIgYWN0aXZlIFwiIDogXCJcIn1gfT5cbiAgICAgICAgICBDb250cmFjdFxuICAgICAgICA8L2E+XG4gICAgICA8L0xpbms+XG4gICAgPC9saT5cbiAgICA8bGkgY2xhc3NOYW1lPVwiYWN0aXZlXCI+XG4gICAgICA8TGluayBwcmVmZXRjaCBocmVmPVwiL2NhbXBhaWduX2ZpbmlzaFwiIGFzPVwiL2NhbXBhaWduLWZpbmlzaFwiPlxuICAgICAgICA8YSBjbGFzc05hbWU9e2Ake3BhdGhuYW1lID09IFwiL2NhbXBhaWduX2ZpbmlzaFwiID8gXCIgYWN0aXZlIFwiIDogXCJcIn1gfT5cbiAgICAgICAgICBGaW5pc2hcbiAgICAgICAgPC9hPlxuICAgICAgPC9MaW5rPlxuICAgIDwvbGk+XG4gIDwvdWw+XG4pO1xuXG5leHBvcnQgY29uc3QgRm9ybWF0dGVkX0RhdGVfVGltZSA9IHByb3BzID0+IHtcbiAgdmFyIGRhdGUgPSBwcm9wcy5kYXRlIHx8IG5ldyBEYXRlKCkuZ2V0VGltZSgpO1xuICByZXR1cm4gPE1vbWVudCBmb3JtYXQ9e1wiTU0vREQvWVkgaGg6bW06c3MgYVwifSBkYXRlPXtkYXRlfSAvPjtcbn07XG5cbmV4cG9ydCBjb25zdCBNYXJrZXRwbGFjZV9FeHBsb3JlX05hdl9CdXR0b25zID0gcHJvcHMgPT4gKFxuICA8dWwgY2xhc3NOYW1lPVwibmF2YmFyLW5hdiBtci1hdXRvXCI+XG4gICAgPGxpXG4gICAgICBjbGFzc05hbWU9e3Byb3BzLnBhdGhuYW1lID09IFwiL2V4cGxvcmVcIiA/IFwiYWN0aXZlIFwiIDogXCIgXCIgKyBgIG5hdi1pdGVtIGB9XG4gICAgPlxuICAgICAgPExpbmsgcHJlZmV0Y2ggaHJlZj1cIi9leHBsb3JlXCI+XG4gICAgICAgIDxhIGNsYXNzTmFtZT1cIm5hdi1saW5rXCI+RXhwbG9yZTwvYT5cbiAgICAgIDwvTGluaz5cbiAgICA8L2xpPlxuXG4gICAgPGxpXG4gICAgICBjbGFzc05hbWU9e1xuICAgICAgICBwcm9wcy5wYXRobmFtZSA9PSBcIi9tYXJrZXRwbGFjZVwiID8gXCJhY3RpdmUgXCIgOiBcIiBcIiArIGAgbmF2LWl0ZW1gXG4gICAgICB9XG4gICAgPlxuICAgICAgPExpbmsgcHJlZmV0Y2ggaHJlZj1cIi9tYXJrZXRwbGFjZVwiPlxuICAgICAgICA8YSBjbGFzc05hbWU9XCJuYXYtbGlua1wiPk1hcmtldHBsYWNlPC9hPlxuICAgICAgPC9MaW5rPlxuICAgIDwvbGk+XG4gIDwvdWw+XG4pO1xuXG5leHBvcnQgY29uc3QgTGVhcm5fTW9yZV9OYXZfRHJvcGRvd24gPSBwcm9wcyA9PiAoXG4gIDw+XG4gICAgPHVsIGNsYXNzTmFtZT1cIm5hdmJhci1uYXZcIj5cbiAgICAgIDxsaSBjbGFzc05hbWU9XCJuYXYtaXRlbSBkcm9wZG93biBwci01XCI+XG4gICAgICAgIDxhXG4gICAgICAgICAgaHJlZj1cIiNcIlxuICAgICAgICAgIGNsYXNzTmFtZT1cIm5hdi1saW5rIGRyb3Bkb3duLXRvZ2dsZVwiXG4gICAgICAgICAgZGF0YS10b2dnbGU9XCJkcm9wZG93blwiXG4gICAgICAgICAgaHJlZj1cIiNcIlxuICAgICAgICAgIHJvbGU9XCJidXR0b25cIlxuICAgICAgICAgIGFyaWEtaGFzcG9wdXA9XCJ0cnVlXCJcbiAgICAgICAgICBhcmlhLWV4cGFuZGVkPVwiZmFsc2VcIlxuICAgICAgICA+XG4gICAgICAgICAgTGVhbiBNb3JlXG4gICAgICAgIDwvYT5cblxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImRyb3Bkb3duLW1lbnVcIiBpZD1cImxlYXJuX21vcmVfbmF2X2Ryb3Bkb3duXCI+XG4gICAgICAgICAgPExpbmsgcHJlZmV0Y2ggaHJlZj1cIi9ob3dfaXRfd29ya3NcIiBhcz1cIi9ob3ctaXQtd29ya3NcIj5cbiAgICAgICAgICAgIDxhXG4gICAgICAgICAgICAgIGNsYXNzTmFtZT17YCR7XG4gICAgICAgICAgICAgICAgcHJvcHMucGF0aG5hbWUgPT0gXCIvaG93X2l0X3dvcmtzXCIgPyBcImFjdGl2ZSBcIiA6IFwiIFwiXG4gICAgICAgICAgICAgIH1cIiBuYXYtbGluayBkcm9wZG93bi1pdGVtXCJgfVxuICAgICAgICAgICAgPlxuICAgICAgICAgICAgICBIb3cgSXQgV29ya3NcbiAgICAgICAgICAgIDwvYT5cbiAgICAgICAgICA8L0xpbms+XG5cbiAgICAgICAgICA8TGluayBwcmVmZXRjaCBocmVmPVwiL2Fib3V0XCI+XG4gICAgICAgICAgICA8YVxuICAgICAgICAgICAgICBjbGFzc05hbWU9e2Ake1xuICAgICAgICAgICAgICAgIHByb3BzLnBhdGhuYW1lID09IFwiL2Fib3V0XCIgPyBcImFjdGl2ZSBcIiA6IFwiIFwiXG4gICAgICAgICAgICAgIH1cIiBuYXYtbGluayBkcm9wZG93bi1pdGVtXCJgfVxuICAgICAgICAgICAgPlxuICAgICAgICAgICAgICBBYm91dCB1c1xuICAgICAgICAgICAgPC9hPlxuICAgICAgICAgIDwvTGluaz5cblxuICAgICAgICAgIDxMaW5rIHByZWZldGNoIGhyZWY9XCIvZmFxc1wiPlxuICAgICAgICAgICAgPGFcbiAgICAgICAgICAgICAgY2xhc3NOYW1lPXtgJHtcbiAgICAgICAgICAgICAgICBwcm9wcy5wYXRobmFtZSA9PSBcIi9mYXFzXCIgPyBcImFjdGl2ZSBcIiA6IFwiIFwiXG4gICAgICAgICAgICAgIH1cIiBuYXYtbGluayBkcm9wZG93bi1pdGVtXCJgfVxuICAgICAgICAgICAgPlxuICAgICAgICAgICAgICBGQVFzXG4gICAgICAgICAgICA8L2E+XG4gICAgICAgICAgPC9MaW5rPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvbGk+XG4gICAgPC91bD5cbiAgICA8dWwgY2xhc3NOYW1lPVwibmF2YmFyLW5hdlwiPlxuICAgICAgPGxpIGNsYXNzTmFtZT1cIm5hdi1pdGVtXCI+XG4gICAgICAgIDxMaW5rIHByZWZldGNoIGhyZWY9XCIvbG9naW5cIj5cbiAgICAgICAgICA8YVxuICAgICAgICAgICAgY2xhc3NOYW1lPVwibmF2LWxpbmtcIlxuICAgICAgICAgICAgLy8gZGF0YS10b2dnbGU9XCJtb2RhbFwiXG4gICAgICAgICAgICAvLyBkYXRhLXRhcmdldD1cIi5sb2dpbi1tb2RhbC1sZ1wiXG4gICAgICAgICAgPlxuICAgICAgICAgICAgPGkgY2xhc3NOYW1lPVwiZmEgZmEtc2lnbi1pblwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiIC8+IExvZ2luXG4gICAgICAgICAgPC9hPlxuICAgICAgICA8L0xpbms+XG4gICAgICA8L2xpPlxuICAgICAgPGxpIGNsYXNzTmFtZT1cIm5hdi1pdGVtXCI+XG4gICAgICAgIDxMaW5rIHByZWZldGNoIGhyZWY9XCIvc2lnbnVwXCI+XG4gICAgICAgICAgPGFcbiAgICAgICAgICAgIGNsYXNzTmFtZT1cIm5hdi1saW5rXCJcblxuICAgICAgICAgICAgLy8gZGF0YS10b2dnbGU9XCJtb2RhbFwiXG4gICAgICAgICAgICAvLyBkYXRhLXRhcmdldD1cIi5zaWdudXAtbW9kYWwtbGdcIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIDxpIGNsYXNzTmFtZT1cImZhIGZhLXdwZm9ybXNcIiBhcmlhLWhpZGRlbj1cInRydWVcIiAvPiBTaWduIHVwXG4gICAgICAgICAgPC9hPlxuICAgICAgICA8L0xpbms+XG4gICAgICA8L2xpPlxuICAgIDwvdWw+XG4gIDwvPlxuKTtcblxuZXhwb3J0IGNvbnN0IFN0YXJ0X0NhbXBhaWduX05hdl9CdXR0b24gPSBwcm9wcyA9PiAoXG4gIDx1bCBjbGFzc05hbWU9XCJuYXZiYXItbmF2XCI+XG4gICAge3Byb3BzLnVzZXIgJiYgIXByb3BzLnVzZXIuY3Jvd2RzYWxlX2luaXQgJiYgKFxuICAgICAgPGxpXG4gICAgICAgIGNsYXNzTmFtZT17cHJvcHMucGF0aG5hbWUgPT0gXCIvc3RhcnRcIiA/IFwiIGFjdGl2ZSBcIiA6IFwiXCIgKyBgIG5hdi1pdGVtYH1cbiAgICAgID5cbiAgICAgICAgPExpbmsgcHJlZmV0Y2ggaHJlZj1cIi9zdGFydFwiPlxuICAgICAgICAgIDxhIGNsYXNzTmFtZT1cIm5hdi1saW5rXCIgaHJlZj1cIi9zdGFydFwiPlxuICAgICAgICAgICAgU3RhcnQgYSBjYW1wYWlnblxuICAgICAgICAgIDwvYT5cbiAgICAgICAgPC9MaW5rPlxuICAgICAgPC9saT5cbiAgICApfVxuXG4gICAgey8qIDwhLS0gUHJlLSBEZXBsb3kgdG8gQmxvY2tDaGFpbiAtLT4gKi99XG4gICAge3Byb3BzLnVzZXIgJiYgcHJvcHMudXNlci5jcm93ZHNhbGVfaW5pdCAmJiAhcHJvcHMudXNlci5jcm93ZHNhbGVfZGVwbG95ZWQgJiYgKFxuICAgICAgPGxpXG4gICAgICAgIGNsYXNzTmFtZT17YFxuICAgICAgJHtwcm9wcy5wYXRobmFtZSA9PSBcIi9jYW1wYWlnbl9wcm9wZXJ0eVwiID8gXCIgYWN0aXZlIFwiIDogXCIgXCJ9IG5hdi1pdGVtYH1cbiAgICAgID5cbiAgICAgICAgPExpbmsgcHJlZmV0Y2ggaHJlZj1cIi9jYW1wYWlnbl9wcm9wZXJ0eVwiIGFzPVwiY2FtcGFpZ24tcHJvcGVydHlcIj5cbiAgICAgICAgICA8YSBjbGFzc05hbWU9XCJuYXYtbGlua1wiPkVkaXQgUHJvcGVydHk8L2E+XG4gICAgICAgIDwvTGluaz5cbiAgICAgIDwvbGk+XG4gICAgKX1cblxuICAgIHsvKiA8IS0tIFBvc3QtIERlcGxveSB0byBCbG9ja0NoYWluIC0tPiAqL31cblxuICAgIHtwcm9wcy51c2VyICYmIHByb3BzLnVzZXIuY3Jvd2RzYWxlX2RlcGxveWVkICYmIChcbiAgICAgIDxsaVxuICAgICAgICBjbGFzc05hbWU9e2Ake1xuICAgICAgICAgIHByb3BzLnBhdGhuYW1lID09IFwiL2VkaXQtbWFuYWdlXCIgPyBcIiBhY3RpdmUgXCIgOiBcIiBcIlxuICAgICAgICB9IG5hdi1pdGVtYH1cbiAgICAgID5cbiAgICAgICAgPExpbmsgcHJlZmV0Y2ggaHJlZj1cIi9jYW1wYWlnbl9tYW5hZ2VcIiBhcz1cImNhbXBhaWduLW1hbmFnZVwiPlxuICAgICAgICAgIDxhIGNsYXNzTmFtZT1cIm5hdi1saW5rXCI+TWFuYWdlIENhbXBhaWduPC9hPlxuICAgICAgICA8L0xpbms+XG4gICAgICA8L2xpPlxuICAgICl9XG4gIDwvdWw+XG4pO1xuXG5leHBvcnQgY29uc3QgTG9nb3V0X2J0biA9IHByb3BzID0+IChcbiAgPGxpIGNsYXNzTmFtZT1cIm5hdi1pdGVtXCI+XG4gICAgPExpbmsgcHJlZmV0Y2ggaHJlZj1cIi9sb2dvdXRcIj5cbiAgICAgIDxhXG4gICAgICAgIGNsYXNzTmFtZT1cIm5hdi1saW5rXCJcbiAgICAgICAgLy8gZGF0YS10b2dnbGU9XCJtb2RhbFwiXG4gICAgICAgIC8vIGRhdGEtdGFyZ2V0PVwiLmxvZ2luLW1vZGFsLWxnXCJcbiAgICAgID5cbiAgICAgICAgPGkgY2xhc3NOYW1lPVwiZmEgZmEtc2lnbi1vdXRcIiBhcmlhLWhpZGRlbj1cInRydWVcIiAvPiBMT0dPVVRcbiAgICAgIDwvYT5cbiAgICA8L0xpbms+XG4gIDwvbGk+XG4pO1xuXG5leHBvcnQgY29uc3QgUHJvZmlsZV9OYXZfRHJvcGRvd24gPSBwcm9wcyA9PiAoXG4gIDx1bCBjbGFzc05hbWU9XCJuYXZiYXItbmF2XCI+XG4gICAgPGxpIGNsYXNzTmFtZT1cIm5hdi1pdGVtIGRyb3Bkb3duIHByLTVcIj5cbiAgICAgIDxhXG4gICAgICAgIGhyZWY9XCIjXCJcbiAgICAgICAgY2xhc3NOYW1lPVwiYXZhdGFyIG5hdi1saW5rIGRyb3Bkb3duLXRvZ2dsZVwiXG4gICAgICAgIGRhdGEtdG9nZ2xlPVwiZHJvcGRvd25cIlxuICAgICAgICBocmVmPVwiI1wiXG4gICAgICAgIHJvbGU9XCJidXR0b25cIlxuICAgICAgICBhcmlhLWhhc3BvcHVwPVwidHJ1ZVwiXG4gICAgICAgIGFyaWEtZXhwYW5kZWQ9XCJmYWxzZVwiXG4gICAgICA+XG4gICAgICAgIHtwcm9wcy51c2VyLm1haW5fcHJvZmlsZV9pbWcgJiYgKFxuICAgICAgICAgIDxpbWdcbiAgICAgICAgICAgIHNyYz17YC9zdGF0aWMvdXNlcl9wcm9maWxlX2ltZ3MvJHtwcm9wcy51c2VyLm1haW5fcHJvZmlsZV9pbWd9YH1cbiAgICAgICAgICAgIHdpZHRoPVwiNDVcIlxuICAgICAgICAgICAgY2xhc3NOYW1lPVwiaW1nLWZsdWlkIHJvdW5kZWQtY2lyY2xlXCJcbiAgICAgICAgICAvPlxuICAgICAgICApfVxuXG4gICAgICAgIHshcHJvcHMudXNlci5tYWluX3Byb2ZpbGVfaW1nICYmIChcbiAgICAgICAgICA8aW1nXG4gICAgICAgICAgICBzcmM9XCIvc3RhdGljL2ltZy9wcm9maWxlLXBsYWNlaG9sZGVyLmpwZ1wiXG4gICAgICAgICAgICB3aWR0aD1cIjQ1XCJcbiAgICAgICAgICAgIGNsYXNzTmFtZT1cImltZy1mbHVpZCByb3VuZGVkXCJcbiAgICAgICAgICAvPlxuICAgICAgICApfVxuICAgICAgPC9hPlxuICAgICAgPGRpdiBjbGFzc05hbWU9XCJkcm9wZG93bi1tZW51XCIgaWQ9XCJ1c2VyX3Byb2ZpbGVfbmF2X2Ryb3Bkb3duXCI+XG4gICAgICAgIDxhIGNsYXNzTmFtZT1cIm5hdi1saW5rIGRyb3Bkb3duLWl0ZW1cIiBocmVmPVwiL2FjY291bnQtcHJvZmlsZVwiPlxuICAgICAgICAgIHtwcm9wcy51c2VyLmZpcnN0bmFtZX0ge3Byb3BzLnVzZXIubGFzdG5hbWV9XG4gICAgICAgIDwvYT5cbiAgICAgICAgPGEgY2xhc3NOYW1lPVwibmF2LWxpbmsgZHJvcGRvd24taXRlbVwiIGhyZWY9XCIvbG9nb3V0XCI+XG4gICAgICAgICAgPGkgY2xhc3NOYW1lPVwiZmEgZmEtc2lnbi1vdXRcIiBhcmlhLWhpZGRlbj1cInRydWVcIiAvPiBMb2dvdXRcbiAgICAgICAgPC9hPlxuICAgICAgICA8TGluayBwcmVmZXRjaCBocmVmPVwiL2FjY291bnQtYmFsYW5jZXNcIj5cbiAgICAgICAgICA8YSBjbGFzc05hbWU9XCJuYXYtbGluayBkcm9wZG93bi1pdGVtXCI+VG9rZW4gQmFsYW5jZTwvYT5cbiAgICAgICAgPC9MaW5rPlxuICAgICAgICA8TGluayBwcmVmZXRjaCBocmVmPVwiL2FjY291bnQtd2FsbGV0XCI+XG4gICAgICAgICAgPGEgY2xhc3NOYW1lPVwibmF2LWxpbmsgZHJvcGRvd24taXRlbVwiPldhbGxldDwvYT5cbiAgICAgICAgPC9MaW5rPlxuICAgICAgPC9kaXY+XG4gICAgPC9saT5cbiAgPC91bD5cbik7XG4iXX0= */\n/*@ sourceURL=/home/dave/code/nextjs/next_app_della/next_app/components/small_ui_items.js */",
    __self: this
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
    className: "btn btn-sm",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 131
    },
    __self: this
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
    className: "card",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 152
    },
    __self: this
  }, !parsed_youtube_link && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1___default.a.Fragment, null, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("img", {
    src: "/static/img/youtube_pic.png",
    className: "img-fluid hidden-xs-down",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 155
    },
    __self: this
  }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("img", {
    src: "/static/img/youtube_pic.png",
    className: "img-fluid hidden-sm-up",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 159
    },
    __self: this
  })), parsed_youtube_link && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1___default.a.Fragment, null, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("iframe", {
    className: "img-fluid hidden-xs-down",
    src: parsed_youtube_link,
    frameBorder: "0",
    allow: "autoplay; encrypted-media",
    allowFullScreen: true,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 168
    },
    __self: this
  }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("iframe", {
    className: "img-fluid hidden-sm-up",
    src: parsed_youtube_link,
    frameBorder: "0",
    allow: "autoplay; encrypted-media",
    allowFullScreen: true,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 175
    },
    __self: this
  })), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", (_React$createElement = {
    className: "card-block"
  }, _defineProperty(_React$createElement, "className", "pb-1"), _defineProperty(_React$createElement, "style", {
    position: "relative"
  }), _defineProperty(_React$createElement, "__source", {
    fileName: _jsxFileName,
    lineNumber: 185
  }), _defineProperty(_React$createElement, "__self", this), _React$createElement), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", {
    className: "desc keep-whitespace",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 190
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("strong", {
    __source: {
      fileName: _jsxFileName,
      lineNumber: 191
    },
    __self: this
  }, "Story: "), written_story), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", {
    className: "desc keep-whitespace",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 194
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("strong", {
    __source: {
      fileName: _jsxFileName,
      lineNumber: 195
    },
    __self: this
  }, "Risk Factors: "), risk_factors)));
};
var Campaign_Builder_Breadcrumbs = function Campaign_Builder_Breadcrumbs(_ref7) {
  var pathname = _ref7.pathname;
  return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("ul", {
    id: "edit_breadcrumb",
    className: "breadcrumb",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 204
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
    __source: {
      fileName: _jsxFileName,
      lineNumber: 205
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/pre_qualify",
    as: "/pre-qualify",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 206
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "".concat(pathname == "/pre_qualify" ? " active " : ""),
    __source: {
      fileName: _jsxFileName,
      lineNumber: 207
    },
    __self: this
  }, "Pre-Qualify"))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
    __source: {
      fileName: _jsxFileName,
      lineNumber: 212
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/campaign_property",
    as: "/campaign-property",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 213
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "".concat(pathname == "/campaign_property" ? " active " : ""),
    __source: {
      fileName: _jsxFileName,
      lineNumber: 214
    },
    __self: this
  }, "Property"))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
    __source: {
      fileName: _jsxFileName,
      lineNumber: 219
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/campaign_story",
    as: "/campaign-story",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 220
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "".concat(pathname == "/campaign_story" ? " active " : ""),
    __source: {
      fileName: _jsxFileName,
      lineNumber: 221
    },
    __self: this
  }, "Story"))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
    __source: {
      fileName: _jsxFileName,
      lineNumber: 226
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/campaign_contract",
    as: "/campaign-contract",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 227
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "".concat(pathname == "/campaign_contract" ? " active " : ""),
    __source: {
      fileName: _jsxFileName,
      lineNumber: 228
    },
    __self: this
  }, "Contract"))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
    className: "active",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 233
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/campaign_finish",
    as: "/campaign-finish",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 234
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "".concat(pathname == "/campaign_finish" ? " active " : ""),
    __source: {
      fileName: _jsxFileName,
      lineNumber: 235
    },
    __self: this
  }, "Finish"))));
};
var Formatted_Date_Time = function Formatted_Date_Time(props) {
  var date = props.date || new Date().getTime();
  return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react_moment__WEBPACK_IMPORTED_MODULE_3___default.a, {
    format: "MM/DD/YY hh:mm:ss a",
    date: date,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 245
    },
    __self: this
  });
};
var Marketplace_Explore_Nav_Buttons = function Marketplace_Explore_Nav_Buttons(props) {
  return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("ul", {
    className: "navbar-nav mr-auto",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 249
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
    className: props.pathname == "/explore" ? "active " : " " + " nav-item ",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 250
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/explore",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 253
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "nav-link",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 254
    },
    __self: this
  }, "Explore"))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
    className: props.pathname == "/marketplace" ? "active " : " " + " nav-item",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 258
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/marketplace",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 263
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "nav-link",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 264
    },
    __self: this
  }, "Marketplace"))));
};
var Learn_More_Nav_Dropdown = function Learn_More_Nav_Dropdown(props) {
  var _React$createElement2;

  return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1___default.a.Fragment, null, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("ul", {
    className: "navbar-nav",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 272
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
    className: "nav-item dropdown pr-5",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 273
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", (_React$createElement2 = {
    href: "#",
    className: "nav-link dropdown-toggle",
    "data-toggle": "dropdown"
  }, _defineProperty(_React$createElement2, "href", "#"), _defineProperty(_React$createElement2, "role", "button"), _defineProperty(_React$createElement2, "aria-haspopup", "true"), _defineProperty(_React$createElement2, "aria-expanded", "false"), _defineProperty(_React$createElement2, "__source", {
    fileName: _jsxFileName,
    lineNumber: 274
  }), _defineProperty(_React$createElement2, "__self", this), _React$createElement2), "Lean More"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
    className: "dropdown-menu",
    id: "learn_more_nav_dropdown",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 286
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/how_it_works",
    as: "/how-it-works",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 287
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "".concat(props.pathname == "/how_it_works" ? "active " : " ", "\" nav-link dropdown-item\""),
    __source: {
      fileName: _jsxFileName,
      lineNumber: 288
    },
    __self: this
  }, "How It Works")), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/about",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 297
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "".concat(props.pathname == "/about" ? "active " : " ", "\" nav-link dropdown-item\""),
    __source: {
      fileName: _jsxFileName,
      lineNumber: 298
    },
    __self: this
  }, "About us")), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/faqs",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 307
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "".concat(props.pathname == "/faqs" ? "active " : " ", "\" nav-link dropdown-item\""),
    __source: {
      fileName: _jsxFileName,
      lineNumber: 308
    },
    __self: this
  }, "FAQs"))))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("ul", {
    className: "navbar-nav",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 319
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
    className: "nav-item",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 320
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/login",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 321
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "nav-link" // data-toggle="modal"
    // data-target=".login-modal-lg"
    ,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 322
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("i", {
    className: "fa fa-sign-in",
    "aria-hidden": "true",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 327
    },
    __self: this
  }), " Login"))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
    className: "nav-item",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 331
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/signup",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 332
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "nav-link" // data-toggle="modal"
    // data-target=".signup-modal-lg"
    ,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 333
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("i", {
    className: "fa fa-wpforms",
    "aria-hidden": "true",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 339
    },
    __self: this
  }), " Sign up")))));
};
var Start_Campaign_Nav_Button = function Start_Campaign_Nav_Button(props) {
  return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("ul", {
    className: "navbar-nav",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 348
    },
    __self: this
  }, props.user && !props.user.crowdsale_init && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
    className: props.pathname == "/start" ? " active " : "" + " nav-item",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 350
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/start",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 353
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "nav-link",
    href: "/start",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 354
    },
    __self: this
  }, "Start a campaign"))), props.user && props.user.crowdsale_init && !props.user.crowdsale_deployed && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
    className: "\n      ".concat(props.pathname == "/campaign_property" ? " active " : " ", " nav-item"),
    __source: {
      fileName: _jsxFileName,
      lineNumber: 363
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/campaign_property",
    as: "campaign-property",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 367
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "nav-link",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 368
    },
    __self: this
  }, "Edit Property"))), props.user && props.user.crowdsale_deployed && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
    className: "".concat(props.pathname == "/edit-manage" ? " active " : " ", " nav-item"),
    __source: {
      fileName: _jsxFileName,
      lineNumber: 376
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/campaign_manage",
    as: "campaign-manage",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 381
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "nav-link",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 382
    },
    __self: this
  }, "Manage Campaign"))));
};
var Logout_btn = function Logout_btn(props) {
  return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
    className: "nav-item",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 390
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/logout",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 391
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "nav-link" // data-toggle="modal"
    // data-target=".login-modal-lg"
    ,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 392
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("i", {
    className: "fa fa-sign-out",
    "aria-hidden": "true",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 397
    },
    __self: this
  }), " LOGOUT")));
};
var Profile_Nav_Dropdown = function Profile_Nav_Dropdown(props) {
  var _React$createElement3;

  return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("ul", {
    className: "navbar-nav",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 404
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("li", {
    className: "nav-item dropdown pr-5",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 405
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", (_React$createElement3 = {
    href: "#",
    className: "avatar nav-link dropdown-toggle",
    "data-toggle": "dropdown"
  }, _defineProperty(_React$createElement3, "href", "#"), _defineProperty(_React$createElement3, "role", "button"), _defineProperty(_React$createElement3, "aria-haspopup", "true"), _defineProperty(_React$createElement3, "aria-expanded", "false"), _defineProperty(_React$createElement3, "__source", {
    fileName: _jsxFileName,
    lineNumber: 406
  }), _defineProperty(_React$createElement3, "__self", this), _React$createElement3), props.user.main_profile_img && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("img", {
    src: "/static/user_profile_imgs/".concat(props.user.main_profile_img),
    width: "45",
    className: "img-fluid rounded-circle",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 416
    },
    __self: this
  }), !props.user.main_profile_img && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("img", {
    src: "/static/img/profile-placeholder.jpg",
    width: "45",
    className: "img-fluid rounded",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 424
    },
    __self: this
  })), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
    className: "dropdown-menu",
    id: "user_profile_nav_dropdown",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 431
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "nav-link dropdown-item",
    href: "/account-profile",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 432
    },
    __self: this
  }, props.user.firstname, " ", props.user.lastname), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "nav-link dropdown-item",
    href: "/logout",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 435
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("i", {
    className: "fa fa-sign-out",
    "aria-hidden": "true",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 436
    },
    __self: this
  }), " Logout"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/account-balances",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 438
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "nav-link dropdown-item",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 439
    },
    __self: this
  }, "Token Balance")), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(next_link__WEBPACK_IMPORTED_MODULE_2___default.a, {
    prefetch: true,
    href: "/account-wallet",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 441
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
    className: "nav-link dropdown-item",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 442
    },
    __self: this
  }, "Wallet")))));
};

/***/ }),

/***/ "./components/transitions/Loading_Spinner.js":
/*!***************************************************!*\
  !*** ./components/transitions/Loading_Spinner.js ***!
  \***************************************************/
/*! exports provided: Spinner */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Spinner", function() { return Spinner; });
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! styled-jsx/style */ "styled-jsx/style");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(styled_jsx_style__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
var _jsxFileName = "/home/dave/code/nextjs/next_app_della/next_app/components/transitions/Loading_Spinner.js";


var Spinner = function Spinner(_ref) {
  var msg = _ref.msg;
  return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
    id: "spinner",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 4
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
    id: "loading",
    className: "jsx-3055824877",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 5
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
    id: "spinner",
    className: "jsx-3055824877",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 6
    },
    __self: this
  }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
    id: "loading_text",
    className: "jsx-3055824877",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 7
    },
    __self: this
  }, msg), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(styled_jsx_style__WEBPACK_IMPORTED_MODULE_0___default.a, {
    styleId: "3055824877",
    css: "#loading.jsx-3055824877{z-index:14;color:#00FFA6;position:fixed;top:0;left:0;width:100%;height:100%;background:#303030;display:-webkit-box;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:column;-ms-flex-direction:column;flex-direction:column;-webkit-align-items:center;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;-ms-flex-pack:center;justify-content:center;opacity:0.7;}@-webkit-keyframes spin-jsx-3055824877{from{-webkit-transform:rotate(0deg);-ms-transform:rotate(0deg);transform:rotate(0deg);}to{-webkit-transform:rotate(360deg);-ms-transform:rotate(360deg);transform:rotate(360deg);}}@keyframes spin-jsx-3055824877{from{-webkit-transform:rotate(0deg);-ms-transform:rotate(0deg);transform:rotate(0deg);}to{-webkit-transform:rotate(360deg);-ms-transform:rotate(360deg);transform:rotate(360deg);}}#loading.jsx-3055824877 #spinner.jsx-3055824877{z-index:10000;width:100px;height:100px;margin-bottom:30px;border:5px solid #00FFA6;border-top-color:transparent;border-radius:50%;-webkit-animation:spin-jsx-3055824877 1s linear infinite;animation:spin-jsx-3055824877 1s linear infinite;}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL2RhdmUvY29kZS9uZXh0anMvbmV4dF9hcHBfZGVsbGEvbmV4dF9hcHAvY29tcG9uZW50cy90cmFuc2l0aW9ucy9Mb2FkaW5nX1NwaW5uZXIuanMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBT29CLEFBSWEsQUFrQmMsQUFJRSxBQUtaLFdBMUJELEdBMkJGLFdBMUJHLENBMkJGLGFBQ00sQ0EzQmIsTUFBTSxPQUNELEtBMkJjLE1BMUJiLFlBQ08sS0FjaEIsRUFZMEIsSUFSNUIsUUFqQlksaUJBMEJLLGtCQUNpQix1Q0ExQmIsbUVBMkJ2QixXQTFCb0IsNkZBQ0ksbUdBQ1YsWUFHZCIsImZpbGUiOiIvaG9tZS9kYXZlL2NvZGUvbmV4dGpzL25leHRfYXBwX2RlbGxhL25leHRfYXBwL2NvbXBvbmVudHMvdHJhbnNpdGlvbnMvTG9hZGluZ19TcGlubmVyLmpzIiwic291cmNlc0NvbnRlbnQiOlsiZXhwb3J0IGNvbnN0IFNwaW5uZXIgPSAoe21zZ30pID0+KFxuXG4gIFxuICA8ZGl2IGlkPVwic3Bpbm5lclwiPlxuICAgIDxkaXYgaWQ9XCJsb2FkaW5nXCI+XG4gICAgICAgIDxkaXYgaWQ9XCJzcGlubmVyXCI+PC9kaXY+XG4gICAgICAgIDxkaXYgaWQ9XCJsb2FkaW5nX3RleHRcIj57bXNnfTwvZGl2PlxuICAgICAgICA8c3R5bGUganN4PntgXG5cbiNsb2FkaW5nIHtcbiAgei1pbmRleDoxNDtcbiAgY29sb3I6IzAwRkZBNjtcbiAgcG9zaXRpb246Zml4ZWQ7XG4gIHRvcDowO2xlZnQ6MDtcbiAgd2lkdGg6MTAwJTtcbiAgaGVpZ2h0OjEwMCU7XG4gIGJhY2tncm91bmQ6IzMwMzAzMDtcbiAgZGlzcGxheTpmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjpjb2x1bW47XG4gIGFsaWduLWl0ZW1zOmNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OmNlbnRlcjsgXG4gIG9wYWNpdHk6IDAuNztcbiAgLyogYW5pbWF0aW9uOiBzbG93X2ZhZGUgNnMgbGluZWFyIGluZmluaXRlOyAgKi9cblxufVxuXG5Aa2V5ZnJhbWVzIHNwaW4ge1xuICBmcm9tIHtcbiAgICB0cmFuc2Zvcm06cm90YXRlKDBkZWcpO1xuICAgIC8qIG9wYWNpdHk6IDAuMTsgKi9cbiAgICB9XG4gIHRvIHtcbiAgICB0cmFuc2Zvcm06cm90YXRlKDM2MGRlZyk7XG4gICAgLyogb3BhY2l0eTogMC45OyAqL1xuICB9XG59XG4jbG9hZGluZyAjc3Bpbm5lciB7XG4gIHotaW5kZXg6IDEwMDAwO1xuICB3aWR0aDoxMDBweDtcbiAgaGVpZ2h0OjEwMHB4O1xuICBtYXJnaW4tYm90dG9tOjMwcHg7XG4gIGJvcmRlcjo1cHggc29saWQgIzAwRkZBNjtcbiAgYm9yZGVyLXRvcC1jb2xvcjp0cmFuc3BhcmVudDtcbiAgYm9yZGVyLXJhZGl1czo1MCU7XG4gIGFuaW1hdGlvbjogc3BpbiAxcyBsaW5lYXIgaW5maW5pdGU7IFxufVxuYH08L3N0eWxlPlxuIFxuICAgIDwvZGl2PlxuICAgIFxuPC9kaXY+XG5cbikiXX0= */\n/*@ sourceURL=/home/dave/code/nextjs/next_app_della/next_app/components/transitions/Loading_Spinner.js */",
    __self: this
  })));
};

/***/ }),

/***/ "./components/transitions/Slide_Transition.js":
/*!****************************************************!*\
  !*** ./components/transitions/Slide_Transition.js ***!
  \****************************************************/
/*! exports provided: Fade_Left, Fade_Up */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Fade_Left", function() { return Fade_Left; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Fade_Up", function() { return Fade_Up; });
/* harmony import */ var react_transition_group_Transition__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-transition-group/Transition */ "react-transition-group/Transition");
/* harmony import */ var react_transition_group_Transition__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_transition_group_Transition__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
var _jsxFileName = "/home/dave/code/nextjs/next_app_della/next_app/components/transitions/Slide_Transition.js";

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; var ownKeys = Object.keys(source); if (typeof Object.getOwnPropertySymbols === 'function') { ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function (sym) { return Object.getOwnPropertyDescriptor(source, sym).enumerable; })); } ownKeys.forEach(function (key) { _defineProperty(target, key, source[key]); }); } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }



var Fade_Left = function Fade_Left(_ref) {
  var show = _ref.show,
      children = _ref.children,
      key = _ref.key;
  var duration = 300;
  var defaultStyle = {
    transition: "all ".concat(duration, "ms ease-in-out"),
    opacity: 0,
    transform: "translateX(0%)"
  };
  var transitionStyles = {
    entering: {
      opacity: 0,
      transform: "translateX(130%)"
    },
    entered: {
      display: 'block',
      opacity: 1,
      transform: "translateX(0%)"
    },
    exiting: {
      opacity: 0,
      transform: "translateX(0%)"
    },
    exited: {
      // display:'none',
      opacity: 1,
      transform: "translateX(130%)"
    }
  };
  return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react_transition_group_Transition__WEBPACK_IMPORTED_MODULE_0___default.a, {
    mountOnEnter: true // appear
    ,
    unmountOnExit: true,
    key: key,
    in: show,
    timeout: duration,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 36
    },
    __self: this
  }, function (state) {
    return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
      style: _objectSpread({}, defaultStyle, transitionStyles[state]),
      __source: {
        fileName: _jsxFileName,
        lineNumber: 45
      },
      __self: this
    }, children);
  });
};
var Fade_Up = function Fade_Up(_ref2) {
  var show = _ref2.show,
      children = _ref2.children,
      keyy = _ref2.keyy;
  // console.log({keyy})
  var duration = 300;
  var defaultStyle = {
    transition: "all ".concat(duration, "ms ease-in-out"),
    opacity: 0,
    transform: "translateY(0%)"
  };
  var transitionStyles = {
    entering: {
      opacity: 0,
      transform: "translateY(130%)"
    },
    entered: {
      // display:'block',
      opacity: 1,
      transform: "translateY(0%)"
    },
    exiting: {
      opacity: 1,
      transform: "translateY(0%)"
    },
    exited: {
      // display:'none',
      opacity: 0,
      transform: "translateY(130%)"
    }
  };
  return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react_transition_group_Transition__WEBPACK_IMPORTED_MODULE_0___default.a // mountOnEnter={true}
  // appear={true}
  // unmountOnExit={true} 
  , {
    key: keyy,
    in: show,
    timeout: duration,
    __source: {
      fileName: _jsxFileName,
      lineNumber: 98
    },
    __self: this
  }, function (state) {
    // console.log({key})
    // console.log(children)
    return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
      style: _objectSpread({}, defaultStyle, transitionStyles[state]),
      __source: {
        fileName: _jsxFileName,
        lineNumber: 110
      },
      __self: this
    }, children);
  });
};

/***/ }),

/***/ "./components/transitions/spinners.js":
/*!********************************************!*\
  !*** ./components/transitions/spinners.js ***!
  \********************************************/
/*! exports provided: Block_Spinner */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Block_Spinner", function() { return Block_Spinner; });
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! styled-jsx/style */ "styled-jsx/style");
/* harmony import */ var styled_jsx_style__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(styled_jsx_style__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
var _jsxFileName = "/home/dave/code/nextjs/next_app_della/next_app/components/transitions/spinners.js";


var Block_Spinner = function Block_Spinner() {
  return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
    className: "jsx-2705927408" + " " + "sk-cube-grid",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 2
    },
    __self: this
  }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
    className: "jsx-2705927408" + " " + "sk-cube sk-cube1",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 3
    },
    __self: this
  }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
    className: "jsx-2705927408" + " " + "sk-cube sk-cube2",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 4
    },
    __self: this
  }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
    className: "jsx-2705927408" + " " + "sk-cube sk-cube3",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 5
    },
    __self: this
  }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
    className: "jsx-2705927408" + " " + "sk-cube sk-cube4",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 6
    },
    __self: this
  }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
    className: "jsx-2705927408" + " " + "sk-cube sk-cube5",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 7
    },
    __self: this
  }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
    className: "jsx-2705927408" + " " + "sk-cube sk-cube6",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 8
    },
    __self: this
  }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
    className: "jsx-2705927408" + " " + "sk-cube sk-cube7",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 9
    },
    __self: this
  }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
    className: "jsx-2705927408" + " " + "sk-cube sk-cube8",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 10
    },
    __self: this
  }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
    className: "jsx-2705927408" + " " + "sk-cube sk-cube9",
    __source: {
      fileName: _jsxFileName,
      lineNumber: 11
    },
    __self: this
  }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(styled_jsx_style__WEBPACK_IMPORTED_MODULE_0___default.a, {
    styleId: "2705927408",
    css: ".sk-cube-grid.jsx-2705927408{width:40px;height:40px;margin-bottom:1rem;margin-left:1rem;}.sk-cube-grid.jsx-2705927408 .sk-cube.jsx-2705927408{width:33%;height:33%;float:left;-webkit-animation:sk-cubeGridScaleDelay 1.3s infinite ease-in-out;-webkit-animation:sk-cubeGridScaleDelay-jsx-2705927408 1.3s infinite ease-in-out;animation:sk-cubeGridScaleDelay-jsx-2705927408 1.3s infinite ease-in-out;}.sk-cube-grid.jsx-2705927408 .sk-cube1.jsx-2705927408{background-color:#4c7a40;}.sk-cube-grid.jsx-2705927408 .sk-cube2.jsx-2705927408{background-color:#5d8753;}.sk-cube-grid.jsx-2705927408 .sk-cube3.jsx-2705927408{background-color:#6f9466;}.sk-cube-grid.jsx-2705927408 .sk-cube4.jsx-2705927408{background-color:#a5bc9f;}.sk-cube-grid.jsx-2705927408 .sk-cube5.jsx-2705927408{background-color:#a5bc9f;}.sk-cube-grid.jsx-2705927408 .sk-cube6.jsx-2705927408{background-color:#5d8753;}.sk-cube-grid.jsx-2705927408 .sk-cube7.jsx-2705927408{background-color:#c9d7c5;}.sk-cube-grid.jsx-2705927408 .sk-cube8.jsx-2705927408{background-color:#a5bc9f;}.sk-cube-grid.jsx-2705927408 .sk-cube9.jsx-2705927408{background-color:#4c7a40;}.sk-cube-grid.jsx-2705927408 .sk-cube1.jsx-2705927408{-webkit-animation-delay:0.2s;-webkit-animation-delay:0.2s;animation-delay:0.2s;}.sk-cube-grid.jsx-2705927408 .sk-cube2.jsx-2705927408{-webkit-animation-delay:0.3s;-webkit-animation-delay:0.3s;animation-delay:0.3s;}.sk-cube-grid.jsx-2705927408 .sk-cube3.jsx-2705927408{-webkit-animation-delay:0.4s;-webkit-animation-delay:0.4s;animation-delay:0.4s;}.sk-cube-grid.jsx-2705927408 .sk-cube4.jsx-2705927408{-webkit-animation-delay:0.1s;-webkit-animation-delay:0.1s;animation-delay:0.1s;}.sk-cube-grid.jsx-2705927408 .sk-cube5.jsx-2705927408{-webkit-animation-delay:0.2s;-webkit-animation-delay:0.2s;animation-delay:0.2s;}.sk-cube-grid.jsx-2705927408 .sk-cube6.jsx-2705927408{-webkit-animation-delay:0.3s;-webkit-animation-delay:0.3s;animation-delay:0.3s;}.sk-cube-grid.jsx-2705927408 .sk-cube7.jsx-2705927408{-webkit-animation-delay:0s;-webkit-animation-delay:0s;animation-delay:0s;}.sk-cube-grid.jsx-2705927408 .sk-cube8.jsx-2705927408{-webkit-animation-delay:0.1s;-webkit-animation-delay:0.1s;animation-delay:0.1s;}.sk-cube-grid.jsx-2705927408 .sk-cube9.jsx-2705927408{-webkit-animation-delay:0.2s;-webkit-animation-delay:0.2s;animation-delay:0.2s;}@-webkit-keyframes sk-cubeGridScaleDelay{0%.jsx-2705927408,70%.jsx-2705927408,100%.jsx-2705927408{-webkit-transform:scale3D(1,1,1);-webkit-transform:scale3D(1,1,1);-ms-transform:scale3D(1,1,1);transform:scale3D(1,1,1);}35%.jsx-2705927408{-webkit-transform:scale3D(0,0,1);-webkit-transform:scale3D(0,0,1);-ms-transform:scale3D(0,0,1);transform:scale3D(0,0,1);}}@-webkit-keyframes sk-cubeGridScaleDelay-jsx-2705927408{0%,70%,100%{-webkit-transform:scale3D(1,1,1);-webkit-transform:scale3D(1,1,1);-ms-transform:scale3D(1,1,1);transform:scale3D(1,1,1);}35%{-webkit-transform:scale3D(0,0,1);-webkit-transform:scale3D(0,0,1);-ms-transform:scale3D(0,0,1);transform:scale3D(0,0,1);}}@keyframes sk-cubeGridScaleDelay-jsx-2705927408{0%,70%,100%{-webkit-transform:scale3D(1,1,1);-webkit-transform:scale3D(1,1,1);-ms-transform:scale3D(1,1,1);transform:scale3D(1,1,1);}35%{-webkit-transform:scale3D(0,0,1);-webkit-transform:scale3D(0,0,1);-ms-transform:scale3D(0,0,1);transform:scale3D(0,0,1);}}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9ob21lL2RhdmUvY29kZS9uZXh0anMvbmV4dF9hcHBfZGVsbGEvbmV4dF9hcHAvY29tcG9uZW50cy90cmFuc2l0aW9ucy9zcGlubmVycy5qcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFZRyxBQUdnQixBQU9ELEFBU2UsQUFJQSxBQUlBLEFBSUEsQUFJQSxBQUlBLEFBSUEsQUFJQSxBQUlBLEFBSUksQUFHQSxBQUdBLEFBR0EsQUFHQSxBQUdBLEFBR0YsQUFHRSxBQUdBLEFBS1EsQUFHQSxBQU9BLEFBR0EsVUF0RjFCLENBUEMsVUFRRCxFQVBPLEVBZXBCLEFBSUEsQUFJQSxBQUlBLEFBSUEsQUFJQSxBQUlBLEFBSUEsQUFJQSxFQXNCNkIsRUFsQkUsQUFHQSxBQUdBLEFBR0EsQUFHQSxBQUdBLEFBTUEsQUFHQSxHQW5FcUMsQ0F3RTdCLEFBR0EsQUFPQSxBQUdBLFNBNUZyQixpQkFDbEIsY0FtRThCLE1BbEJFLEFBR0EsQUFHQSxBQUdBLEFBR0EsQUFHQSxBQU1BLEFBR0EsbUJBbEVvQyxzQkF3RWxFLEFBR0EsQUFPQSxBQUdBLG9JQXBGRiIsImZpbGUiOiIvaG9tZS9kYXZlL2NvZGUvbmV4dGpzL25leHRfYXBwX2RlbGxhL25leHRfYXBwL2NvbXBvbmVudHMvdHJhbnNpdGlvbnMvc3Bpbm5lcnMuanMiLCJzb3VyY2VzQ29udGVudCI6WyJleHBvcnQgY29uc3QgQmxvY2tfU3Bpbm5lciA9ICgpPT4oXG4gIDxkaXYgY2xhc3NOYW1lPVwic2stY3ViZS1ncmlkXCI+XG4gIDxkaXYgY2xhc3NOYW1lPVwic2stY3ViZSBzay1jdWJlMVwiPjwvZGl2PlxuICA8ZGl2IGNsYXNzTmFtZT1cInNrLWN1YmUgc2stY3ViZTJcIj48L2Rpdj5cbiAgPGRpdiBjbGFzc05hbWU9XCJzay1jdWJlIHNrLWN1YmUzXCI+PC9kaXY+XG4gIDxkaXYgY2xhc3NOYW1lPVwic2stY3ViZSBzay1jdWJlNFwiPjwvZGl2PlxuICA8ZGl2IGNsYXNzTmFtZT1cInNrLWN1YmUgc2stY3ViZTVcIj48L2Rpdj5cbiAgPGRpdiBjbGFzc05hbWU9XCJzay1jdWJlIHNrLWN1YmU2XCI+PC9kaXY+XG4gIDxkaXYgY2xhc3NOYW1lPVwic2stY3ViZSBzay1jdWJlN1wiPjwvZGl2PlxuICA8ZGl2IGNsYXNzTmFtZT1cInNrLWN1YmUgc2stY3ViZThcIj48L2Rpdj5cbiAgPGRpdiBjbGFzc05hbWU9XCJzay1jdWJlIHNrLWN1YmU5XCI+PC9kaXY+XG4gIDxzdHlsZSBqc3g+XG4gIHtgXG4gIC5zay1jdWJlLWdyaWQge1xuICAgIHdpZHRoOiA0MHB4O1xuICAgIGhlaWdodDogNDBweDtcbiAgICBtYXJnaW4tYm90dG9tOjFyZW07XG4gICAgbWFyZ2luLWxlZnQ6MXJlbTtcbiAgfVxuICBcbiAgLnNrLWN1YmUtZ3JpZCAuc2stY3ViZSB7XG4gICAgd2lkdGg6IDMzJTtcbiAgICBoZWlnaHQ6IDMzJTtcbiAgICBmbG9hdDogbGVmdDtcbiAgICAtd2Via2l0LWFuaW1hdGlvbjogc2stY3ViZUdyaWRTY2FsZURlbGF5IDEuM3MgaW5maW5pdGUgZWFzZS1pbi1vdXQ7XG4gICAgICAgICAgICBhbmltYXRpb246IHNrLWN1YmVHcmlkU2NhbGVEZWxheSAxLjNzIGluZmluaXRlIGVhc2UtaW4tb3V0OyBcbiAgfVxuXG4gIC5zay1jdWJlLWdyaWQgLnNrLWN1YmUxIHtcblxuICAgIGJhY2tncm91bmQtY29sb3I6ICM0YzdhNDA7XG4gIH1cbiAgLnNrLWN1YmUtZ3JpZCAuc2stY3ViZTIge1xuXG4gICAgYmFja2dyb3VuZC1jb2xvcjogIzVkODc1MztcbiAgfVxuICAuc2stY3ViZS1ncmlkIC5zay1jdWJlMyB7XG5cbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjNmY5NDY2O1xuICB9XG4gIC5zay1jdWJlLWdyaWQgLnNrLWN1YmU0IHtcblxuICAgIGJhY2tncm91bmQtY29sb3I6ICNhNWJjOWY7XG4gIH1cbiAgLnNrLWN1YmUtZ3JpZCAuc2stY3ViZTUge1xuXG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2E1YmM5ZjtcbiAgfVxuICAuc2stY3ViZS1ncmlkIC5zay1jdWJlNiB7XG5cbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjNWQ4NzUzO1xuICB9XG4gIC5zay1jdWJlLWdyaWQgLnNrLWN1YmU3IHtcblxuICAgIGJhY2tncm91bmQtY29sb3I6ICNjOWQ3YzU7XG4gIH1cbiAgLnNrLWN1YmUtZ3JpZCAuc2stY3ViZTgge1xuXG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2E1YmM5ZjtcbiAgfVxuICAuc2stY3ViZS1ncmlkIC5zay1jdWJlOSB7XG5cbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjNGM3YTQwO1xuICB9XG4gIFxuICAuc2stY3ViZS1ncmlkIC5zay1jdWJlMSB7XG4gICAgLXdlYmtpdC1hbmltYXRpb24tZGVsYXk6IDAuMnM7XG4gICAgICAgICAgICBhbmltYXRpb24tZGVsYXk6IDAuMnM7IH1cbiAgLnNrLWN1YmUtZ3JpZCAuc2stY3ViZTIge1xuICAgIC13ZWJraXQtYW5pbWF0aW9uLWRlbGF5OiAwLjNzO1xuICAgICAgICAgICAgYW5pbWF0aW9uLWRlbGF5OiAwLjNzOyB9XG4gIC5zay1jdWJlLWdyaWQgLnNrLWN1YmUzIHtcbiAgICAtd2Via2l0LWFuaW1hdGlvbi1kZWxheTogMC40cztcbiAgICAgICAgICAgIGFuaW1hdGlvbi1kZWxheTogMC40czsgfVxuICAuc2stY3ViZS1ncmlkIC5zay1jdWJlNCB7XG4gICAgLXdlYmtpdC1hbmltYXRpb24tZGVsYXk6IDAuMXM7XG4gICAgICAgICAgICBhbmltYXRpb24tZGVsYXk6IDAuMXM7IH1cbiAgLnNrLWN1YmUtZ3JpZCAuc2stY3ViZTUge1xuICAgIC13ZWJraXQtYW5pbWF0aW9uLWRlbGF5OiAwLjJzO1xuICAgICAgICAgICAgYW5pbWF0aW9uLWRlbGF5OiAwLjJzOyB9XG4gIC5zay1jdWJlLWdyaWQgLnNrLWN1YmU2IHtcbiAgICAtd2Via2l0LWFuaW1hdGlvbi1kZWxheTogMC4zcztcbiAgICAgICAgICAgIGFuaW1hdGlvbi1kZWxheTogMC4zczsgfVxuICAuc2stY3ViZS1ncmlkIC5zay1jdWJlNyB7XG4gICAgLXdlYmtpdC1hbmltYXRpb24tZGVsYXk6IDBzO1xuICAgICAgICAgICAgYW5pbWF0aW9uLWRlbGF5OiAwczsgfVxuICAuc2stY3ViZS1ncmlkIC5zay1jdWJlOCB7XG4gICAgLXdlYmtpdC1hbmltYXRpb24tZGVsYXk6IDAuMXM7XG4gICAgICAgICAgICBhbmltYXRpb24tZGVsYXk6IDAuMXM7IH1cbiAgLnNrLWN1YmUtZ3JpZCAuc2stY3ViZTkge1xuICAgIC13ZWJraXQtYW5pbWF0aW9uLWRlbGF5OiAwLjJzO1xuICAgICAgICAgICAgYW5pbWF0aW9uLWRlbGF5OiAwLjJzOyB9XG4gIFxuICBALXdlYmtpdC1rZXlmcmFtZXMgc2stY3ViZUdyaWRTY2FsZURlbGF5IHtcbiAgICAwJSwgNzAlLCAxMDAlIHtcbiAgICAgIC13ZWJraXQtdHJhbnNmb3JtOiBzY2FsZTNEKDEsIDEsIDEpO1xuICAgICAgICAgICAgICB0cmFuc2Zvcm06IHNjYWxlM0QoMSwgMSwgMSk7XG4gICAgfSAzNSUge1xuICAgICAgLXdlYmtpdC10cmFuc2Zvcm06IHNjYWxlM0QoMCwgMCwgMSk7XG4gICAgICAgICAgICAgIHRyYW5zZm9ybTogc2NhbGUzRCgwLCAwLCAxKTsgXG4gICAgfVxuICB9XG4gIFxuICBAa2V5ZnJhbWVzIHNrLWN1YmVHcmlkU2NhbGVEZWxheSB7XG4gICAgMCUsIDcwJSwgMTAwJSB7XG4gICAgICAtd2Via2l0LXRyYW5zZm9ybTogc2NhbGUzRCgxLCAxLCAxKTtcbiAgICAgICAgICAgICAgdHJhbnNmb3JtOiBzY2FsZTNEKDEsIDEsIDEpO1xuICAgIH0gMzUlIHtcbiAgICAgIC13ZWJraXQtdHJhbnNmb3JtOiBzY2FsZTNEKDAsIDAsIDEpO1xuICAgICAgICAgICAgICB0cmFuc2Zvcm06IHNjYWxlM0QoMCwgMCwgMSk7XG4gICAgfSBcbiAgfVxuICBgfVxuPC9zdHlsZT5cbjwvZGl2PlxuKSJdfQ== */\n/*@ sourceURL=/home/dave/code/nextjs/next_app_della/next_app/components/transitions/spinners.js */",
    __self: this
  }));
};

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

/***/ "./components/wallet/Wallet.js":
/*!*************************************!*\
  !*** ./components/wallet/Wallet.js ***!
  \*************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/regenerator */ "@babel/runtime/regenerator");
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-redux */ "react-redux");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_redux__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react_redux_toastr__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-redux-toastr */ "react-redux-toastr");
/* harmony import */ var react_redux_toastr__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_redux_toastr__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! next/router */ "next/router");
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _components_utils_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../components/utils/index.js */ "./components/utils/index.js");
/* harmony import */ var _modals_Unlock_Browsar_Wallet_Modal_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../modals/Unlock_Browsar_Wallet_Modal.js */ "./components/modals/Unlock_Browsar_Wallet_Modal.js");
/* harmony import */ var _redux_web3_reducers_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../redux/web3_reducers.js */ "./redux/web3_reducers.js");
/* harmony import */ var _contracts_Eth_Price_Oracle_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../contracts/Eth_Price_Oracle.js */ "./components/contracts/Eth_Price_Oracle.js");
/* harmony import */ var _contracts_Della_Stable_Token_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../contracts/Della_Stable_Token.js */ "./components/contracts/Della_Stable_Token.js");

var _jsxFileName = "/home/dave/code/nextjs/next_app_della/next_app/components/wallet/Wallet.js";

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; var ownKeys = Object.keys(source); if (typeof Object.getOwnPropertySymbols === 'function') { ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function (sym) { return Object.getOwnPropertyDescriptor(source, sym).enumerable; })); } ownKeys.forEach(function (key) { _defineProperty(target, key, source[key]); }); } return target; }

function _typeof(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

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











var Wallet =
/*#__PURE__*/
function (_React$Component) {
  _inherits(Wallet, _React$Component);

  function Wallet(props) {
    var _this;

    _classCallCheck(this, Wallet);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(Wallet).call(this, props));
    _this.state = {
      wallet_password: undefined
    };
    _this.add_to_user_model = _this.add_to_user_model.bind(_assertThisInitialized(_assertThisInitialized(_this)));
    _this.load_wallet = _this.load_wallet.bind(_assertThisInitialized(_assertThisInitialized(_this)));
    _this.unlock_wallet = _this.unlock_wallet.bind(_assertThisInitialized(_assertThisInitialized(_this)));
    _this.handle_dispatch_input = _this.handle_dispatch_input.bind(_assertThisInitialized(_assertThisInitialized(_this)));
    return _this;
  }

  _createClass(Wallet, [{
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

        dispatch(Object(_redux_web3_reducers_js__WEBPACK_IMPORTED_MODULE_7__["set_has_browser_wallet"])(true)); // this.setState({ browser_wallet_in_storage: true });
        // console.log(this.props);
        // console.log(address);

        if (!this.props.accounts_set) {
          Object(_components_utils_index_js__WEBPACK_IMPORTED_MODULE_5__["retry"])('Waiting for web3 to call get_all_browser_addresses_and_balances', 1000, function () {
            var web3 = _this2.props.web3.web3; // console.log({web3});

            if (!web3) return false;
            dispatch(Object(_redux_web3_reducers_js__WEBPACK_IMPORTED_MODULE_7__["get_all_browser_addresses_and_balances"])({
              web3: web3
            }));

            _this2.start_event_listeners();

            return true;
          });
          Object(_components_utils_index_js__WEBPACK_IMPORTED_MODULE_5__["retry"])('waiting for adderss to be populated', 2000, function () {
            var _this2$props$web = _this2.props.web3,
                accounts_data = _this2$props$web.accounts_data,
                web3 = _this2$props$web.web3;
            if (!accounts_data.length) return false;
            console.log(_this2.props.web3.accounts_data);
            accounts_data.map(function (data) {
              return _this2.add_to_user_model(data.address);
            });
            accounts_data.map(function (data) {
              return Object(_contracts_Della_Stable_Token_js__WEBPACK_IMPORTED_MODULE_9__["dst_balance_of"])(_this2.props.dispatch, web3, data.address);
            });
            return true;
          });
        }
      }
    }
  }, {
    key: "add_to_user_model",
    value: function () {
      var _add_to_user_model = _asyncToGenerator(
      /*#__PURE__*/
      _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee(address) {
        var _csrf, resp;

        return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee$(_context) {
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
                if (!resp.ok) react_redux_toastr__WEBPACK_IMPORTED_MODULE_3__["toastr"].error("Couldnt add ".concat(address));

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
      var _start_event_listeners = _asyncToGenerator(
      /*#__PURE__*/
      _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee2() {
        var _this$props, web3, dispatch, isConnected, web3_props;

        return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee2$(_context2) {
          while (1) {
            switch (_context2.prev = _context2.next) {
              case 0:
                _this$props = this.props, web3 = _this$props.web3, dispatch = _this$props.dispatch;
                isConnected = web3.isConnected;
                web3_props = web3;
                if (isConnected) console.log('WEB3 IS READY YET');
                console.log('EVENT LISTENERS ACTIVE');
                /* NEW ETH PRICE */

                Object(_contracts_Eth_Price_Oracle_js__WEBPACK_IMPORTED_MODULE_8__["get_eth_price_on_chain"])({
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
      var _load_wallet = _asyncToGenerator(
      /*#__PURE__*/
      _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee3() {
        var _this3 = this;

        var wallet_password, flag, message, web3, wallet, accounts_data;
        return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee3$(_context3) {
          while (1) {
            switch (_context3.prev = _context3.next) {
              case 0:
                console.log('load wallet'); // console.log(this.props)

                wallet_password = this.props.web3.wallet_password; // if (!wallet_password) throw toastr.error("Please type in a password");

                _context3.prev = 2;
                flag = true; // this.setState({ load_wallet_btn_txt: "Loading..." });

                message = "Loading Wallet";
                this.props.dispatch(Object(_redux_web3_reducers_js__WEBPACK_IMPORTED_MODULE_7__["loading"])({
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
                this.props.dispatch(Object(_redux_web3_reducers_js__WEBPACK_IMPORTED_MODULE_7__["stop_loading"])());
                /* Has wallet state, we have the account address, and wallet? */

                this.props.dispatch(Object(_redux_web3_reducers_js__WEBPACK_IMPORTED_MODULE_7__["set_has_wallet"])({
                  wallet: wallet,
                  has_browser_wallet: true,
                  has_wallet: true,
                  browser_wallet_unlocked: true
                }));
                /* Get Ether balance for address */

                this.props.dispatch(Object(_redux_web3_reducers_js__WEBPACK_IMPORTED_MODULE_7__["get_all_browser_addresses_and_balances"])({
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
                  return Object(_contracts_Della_Stable_Token_js__WEBPACK_IMPORTED_MODULE_9__["dst_balance_of"])(_this3.props.dispatch, web3, data.address);
                });
                react_redux_toastr__WEBPACK_IMPORTED_MODULE_3__["toastr"].success("Wallet loaded sucesfully!");
                _context3.next = 29;
                break;

              case 23:
                _context3.prev = 23;
                _context3.t0 = _context3["catch"](2);
                // this.setState({ load_wallet_btn_txt: "Load Wallet" });
                this.props.dispatch(Object(_redux_web3_reducers_js__WEBPACK_IMPORTED_MODULE_7__["stop_loading"])());
                console.log("err");
                console.log(_context3.t0);
                react_redux_toastr__WEBPACK_IMPORTED_MODULE_3__["toastr"].error("Incorrect Password / No address found");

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
      this.props.dispatch(_defineProperty({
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
      return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1___default.a.Fragment, null, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_modals_Unlock_Browsar_Wallet_Modal_js__WEBPACK_IMPORTED_MODULE_6__["default"], {
        unlock_wallet: this.unlock_wallet,
        handle_dispatch_input: this.handle_dispatch_input,
        wallet_password: this.props.web3.wallet_password,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 181
        },
        __self: this
      }), "    ");
    }
  }]);

  return Wallet;
}(react__WEBPACK_IMPORTED_MODULE_1___default.a.Component);

function mapStateToProps(state) {
  var user = state.user,
      csrf = state.csrf,
      locals = state.locals,
      web3 = state.web3;
  return _objectSpread({}, user, csrf, locals, {
    web3: web3
  });
}

/* harmony default export */ __webpack_exports__["default"] = (Object(react_redux__WEBPACK_IMPORTED_MODULE_2__["connect"])(mapStateToProps)(Object(next_router__WEBPACK_IMPORTED_MODULE_4__["withRouter"])(Wallet)));

/***/ }),

/***/ "./layouts/Main_Layout.js":
/*!********************************!*\
  !*** ./layouts/Main_Layout.js ***!
  \********************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/regenerator */ "@babel/runtime/regenerator");
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-redux */ "react-redux");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_redux__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react_redux_toastr__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-redux-toastr */ "react-redux-toastr");
/* harmony import */ var react_redux_toastr__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_redux_toastr__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! next/router */ "next/router");
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _components_Main_Head_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../components/Main_Head.js */ "./components/Main_Head.js");
/* harmony import */ var _components_Main_Nav_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../components/Main_Nav.js */ "./components/Main_Nav.js");
/* harmony import */ var _components_Main_Footer_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../components/Main_Footer.js */ "./components/Main_Footer.js");
/* harmony import */ var _redux_web3_reducers_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../redux/web3_reducers.js */ "./redux/web3_reducers.js");
/* harmony import */ var _components_transitions_Loading_Spinner_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../components/transitions/Loading_Spinner.js */ "./components/transitions/Loading_Spinner.js");
/* harmony import */ var _components_wallet_Wallet_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../components/wallet/Wallet.js */ "./components/wallet/Wallet.js");
/* harmony import */ var _components_contracts_Eth_Price_Oracle_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../components/contracts/Eth_Price_Oracle.js */ "./components/contracts/Eth_Price_Oracle.js");

var _jsxFileName = "/home/dave/code/nextjs/next_app_della/next_app/layouts/Main_Layout.js";

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; var ownKeys = Object.keys(source); if (typeof Object.getOwnPropertySymbols === 'function') { ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function (sym) { return Object.getOwnPropertyDescriptor(source, sym).enumerable; })); } ownKeys.forEach(function (key) { _defineProperty(target, key, source[key]); }); } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _typeof(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }














var Layout =
/*#__PURE__*/
function (_React$Component) {
  _inherits(Layout, _React$Component);

  function Layout(props) {
    var _this;

    _classCallCheck(this, Layout);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(Layout).call(this, props));
    _this.state = {};
    return _this;
  }

  _createClass(Layout, [{
    key: "componentDidMount",
    value: function () {
      var _componentDidMount = _asyncToGenerator(
      /*#__PURE__*/
      _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee() {
        var _this$props$locals, PRODUCTION, BLOCKCHAIN_NETWORK, INFURA_KEY;

        return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee$(_context) {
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
                  this.props.dispatch(Object(_redux_web3_reducers_js__WEBPACK_IMPORTED_MODULE_8__["web3Connect"])({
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
      return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 41
        },
        __self: this
      }, this.props.web3.loading && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_components_transitions_Loading_Spinner_js__WEBPACK_IMPORTED_MODULE_9__["Spinner"], {
        msg: loading_message,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 42
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_components_Main_Head_js__WEBPACK_IMPORTED_MODULE_5__["default"], {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 43
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_components_Main_Nav_js__WEBPACK_IMPORTED_MODULE_6__["default"], {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 45
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_components_wallet_Wallet_js__WEBPACK_IMPORTED_MODULE_10__["default"], {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 46
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1__["Fragment"], {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 47
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("main", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 48
        },
        __self: this
      }, this.props.children)), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_components_Main_Footer_js__WEBPACK_IMPORTED_MODULE_7__["default"], {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 50
        },
        __self: this
      }));
    }
  }]);

  return Layout;
}(react__WEBPACK_IMPORTED_MODULE_1___default.a.Component);

function mapStateToProps(state) {
  var web3 = state.web3,
      locals = state.locals;
  return _objectSpread({
    web3: web3
  }, locals);
}

/* harmony default export */ __webpack_exports__["default"] = (Object(react_redux__WEBPACK_IMPORTED_MODULE_2__["connect"])(mapStateToProps)(Object(next_router__WEBPACK_IMPORTED_MODULE_4__["withRouter"])(Layout)));

/***/ }),

/***/ "./pages/campaign_finish.js":
/*!**********************************!*\
  !*** ./pages/campaign_finish.js ***!
  \**********************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/regenerator */ "@babel/runtime/regenerator");
/* harmony import */ var _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-redux */ "react-redux");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_redux__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react_redux_toastr__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-redux-toastr */ "react-redux-toastr");
/* harmony import */ var react_redux_toastr__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_redux_toastr__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! next/router */ "next/router");
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! jquery */ "jquery");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _layouts_Main_Layout_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../layouts/Main_Layout.js */ "./layouts/Main_Layout.js");
/* harmony import */ var _components_small_ui_items_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../components/small_ui_items.js */ "./components/small_ui_items.js");
/* harmony import */ var _components_contracts_Della_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../components/contracts/Della.js */ "./components/contracts/Della.js");
/* harmony import */ var _components_utils_index_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../components/utils/index.js */ "./components/utils/index.js");
/* harmony import */ var _components_transitions_spinners_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../components/transitions/spinners.js */ "./components/transitions/spinners.js");
/* harmony import */ var _redux_store_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../redux/store.js */ "./redux/store.js");
/* harmony import */ var _components_modals_Two_Factor_auth_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../components/modals/Two_Factor_auth.js */ "./components/modals/Two_Factor_auth.js");
/* harmony import */ var _components_forms_Transaction_Popup_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../components/forms/Transaction_Popup.js */ "./components/forms/Transaction_Popup.js");
/* harmony import */ var _components_modals_User_Terms_And_Agreement_Modal_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../components/modals/User_Terms_And_Agreement_Modal.js */ "./components/modals/User_Terms_And_Agreement_Modal.js");
/* harmony import */ var _components_transitions_Slide_Transition_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../components/transitions/Slide_Transition.js */ "./components/transitions/Slide_Transition.js");

var _jsxFileName = "/home/dave/code/nextjs/next_app_della/next_app/pages/campaign_finish.js";

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; var ownKeys = Object.keys(source); if (typeof Object.getOwnPropertySymbols === 'function') { ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function (sym) { return Object.getOwnPropertyDescriptor(source, sym).enumerable; })); } ownKeys.forEach(function (key) { _defineProperty(target, key, source[key]); }); } return target; }

function _typeof(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _nonIterableSpread(); }

function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance"); }

function _iterableToArray(iter) { if (Symbol.iterator in Object(iter) || Object.prototype.toString.call(iter) === "[object Arguments]") return Array.from(iter); }

function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) { for (var i = 0, arr2 = new Array(arr.length); i < arr.length; i++) { arr2[i] = arr[i]; } return arr2; } }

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





 // import PDFObject from 'pdfobject'













var Campaign_Finish =
/*#__PURE__*/
function (_React$Component) {
  _inherits(Campaign_Finish, _React$Component);

  function Campaign_Finish(props) {
    var _this;

    _classCallCheck(this, Campaign_Finish);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(Campaign_Finish).call(this, props));
    _this.state = {
      campaign_is_being_deployed: false,
      show_pw_input: false,
      // crowdsale: crowdsale,
      // user: user,
      // transaction_sent: false,
      needs_more_eth: false,
      has_not_read_user_agreement: false,
      //TODO get scroll of PDF seems impossible
      user_signature: "",
      //two_factor_auth
      // CURRENT_ETH_PRICE,
      balance: 0,
      //if not already present....
      transaction_processing: false,
      verifying_wallet_password: false,
      incorrect_wallet_password: false,
      IP: "0.0.0.0"
    };
    _this.deploy_campaign = _this.deploy_campaign.bind(_assertThisInitialized(_assertThisInitialized(_this)));
    _this.handle_state_input = _this.handle_state_input.bind(_assertThisInitialized(_assertThisInitialized(_this)));
    _this.agree_to_terms = _this.agree_to_terms.bind(_assertThisInitialized(_assertThisInitialized(_this)));
    return _this;
  }

  _createClass(Campaign_Finish, [{
    key: "componentDidMount",
    value: function () {
      var _componentDidMount = _asyncToGenerator(
      /*#__PURE__*/
      _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee2() {
        var _this2 = this;

        var signature_resp, pdf_options;
        return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee2$(_context2) {
          while (1) {
            switch (_context2.prev = _context2.next) {
              case 0:
                if (this.props.user.crowdsale_deployed) {
                  next_router__WEBPACK_IMPORTED_MODULE_4___default.a.push("/campaign_manage");
                }
                /* Get IP */


                console.log("get IP");
                _context2.next = 4;
                return jquery__WEBPACK_IMPORTED_MODULE_5___default.a.get("/signature_data");

              case 4:
                signature_resp = _context2.sent;
                console.log(signature_resp);
                this.setState({
                  IP: signature_resp.ip
                });
                /* Use web3 to check is approved and terms signed */

                Object(_components_utils_index_js__WEBPACK_IMPORTED_MODULE_9__["retry"])("Checking investors status to start campaign", 500,
                /*#__PURE__*/
                _asyncToGenerator(
                /*#__PURE__*/
                _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee() {
                  var web3, address, has_signed, is_authorized;
                  return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee$(_context) {
                    while (1) {
                      switch (_context.prev = _context.next) {
                        case 0:
                          web3 = _this2.props.web3.web3;
                          address = web3.eth.defaultAccount; // const address = undefined

                          console.log({
                            address: address
                          });
                          console.log(address ? "got addres" : "no address");

                          if (address) {
                            _context.next = 6;
                            break;
                          }

                          throw "No address try again";

                        case 6:
                          _context.next = 8;
                          return Object(_components_contracts_Della_js__WEBPACK_IMPORTED_MODULE_8__["has_signed_terms_and_agreement"])({
                            web3: web3,
                            address: address
                          });

                        case 8:
                          has_signed = _context.sent;
                          _context.next = 11;
                          return Object(_components_contracts_Della_js__WEBPACK_IMPORTED_MODULE_8__["is_authorized_investor"])({
                            web3: web3,
                            address: address
                          });

                        case 11:
                          is_authorized = _context.sent;
                          console.log({
                            has_signed: has_signed,
                            is_authorized: is_authorized
                          }); // if (has_signed || is_authorized) {

                          _this2.props.dispatch(Object(_redux_store_js__WEBPACK_IMPORTED_MODULE_11__["UPDATE_USER_PROFILE"])({
                            key: "signed_terms_and_agreement",
                            value: has_signed
                          }));

                          _this2.props.dispatch(Object(_redux_store_js__WEBPACK_IMPORTED_MODULE_11__["UPDATE_USER_PROFILE"])({
                            key: "is_approved",
                            value: is_authorized
                          })); // }


                          return _context.abrupt("return", true);

                        case 16:
                        case "end":
                          return _context.stop();
                      }
                    }
                  }, _callee, this);
                }))); // this.get_balance();
                // socket.on("notification", data => {
                //   console.log("EDIT-FINALIZE NOTIFICATION");
                //   console.log(data);
                //   if (data.data.transaction_type == "Agree to terms")
                //     this.props.user.signed_terms_and_agreement = true;
                //   if (data.data.transaction_type == "Fundraiser Approved")
                //     this.props.user.is_approved = true;
                //   if (data.data.transaction_type == "Create Crowdsale") {
                //     console.log("reload??");
                //     start_spinner("Waiting for Campaign Deployed Event....");
                //   }
                //   if (data.data.transaction_type == "Crowdsale_Started_Event") {
                //     location.reload();
                //   }
                // });

                if (this.props.user_crowdsale.is_deployed) {
                  console.log("IT DEPLOYED");
                  next_router__WEBPACK_IMPORTED_MODULE_4___default.a.push("/campaign_manage");
                }

                pdf_options = {
                  height: "400px",
                  pdfOpenParams: {
                    view: "FitV",
                    page: "12"
                  }
                };
                PDFObject.embed("/static/pdf/Sample_BasicEquity_Sharing_Agreement.pdf", "#contract_pdf", pdf_options);

              case 11:
              case "end":
                return _context2.stop();
            }
          }
        }, _callee2, this);
      }));

      function componentDidMount() {
        return _componentDidMount.apply(this, arguments);
      }

      return componentDidMount;
    }()
  }, {
    key: "show_terms_and_agreement",
    value: function show_terms_and_agreement() {
      show_modal("terms_and_agreement");
    }
  }, {
    key: "get_balance",
    value: function get_balance() {
      var _this3 = this;

      this.balance = "Aquiring balance";
      get_eth_balance(this.props.user.wallet_addresses[0], function (resp) {
        console.log(resp);

        if (resp.err) {
          _this3.balance = "Error gettign eth balance";
        } else {
          _this3.balance = resp.resp.balance;
        }
      });
    } //if not already present
    //for two factor auth modal

  }, {
    key: "submit_singed_tansaction",
    value: function submit_singed_tansaction() {
      setTimeout(function () {
        hide_two_factor_auth_modal();
      }, 0);
      console.log("SEND IT!");
      console.log(this.props.two_factor_auth.fn_data);
      var fn = this.props.two_factor_auth.fn_data.fn;
      var args = this.props.two_factor_auth.fn_data.args;
      fn.apply(void 0, _toConsumableArray(args));
    } //for two factor auth modal

  }, {
    key: "agree_to_terms",
    value: function () {
      var _agree_to_terms = _asyncToGenerator(
      /*#__PURE__*/
      _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee3(e) {
        var _this$state, user_signature, IP, btn, has_signed;

        return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee3$(_context3) {
          while (1) {
            switch (_context3.prev = _context3.next) {
              case 0:
                _this$state = this.state, user_signature = _this$state.user_signature, IP = _this$state.IP;

                if (!(!user_signature || !IP)) {
                  _context3.next = 3;
                  break;
                }

                return _context3.abrupt("return", toast("You must sign the agreement"));

              case 3:
                //disable UI to prevent double sending
                btn = e.target;
                jquery__WEBPACK_IMPORTED_MODULE_5___default()(btn).prop("disabled", true);
                jquery__WEBPACK_IMPORTED_MODULE_5___default()("#user_signature").prop("disabled", true);
                hide_modal("terms_and_agreement");
                _context3.next = 9;
                return Object(_components_contracts_Della_js__WEBPACK_IMPORTED_MODULE_8__["sign_terms_and_agreement"])({
                  user_signature: user_signature,
                  IP: IP,
                  props: this.props
                });

              case 9:
                has_signed = _context3.sent;

              case 10:
              case "end":
                return _context3.stop();
            }
          }
        }, _callee3, this);
      }));

      function agree_to_terms(_x) {
        return _agree_to_terms.apply(this, arguments);
      }

      return agree_to_terms;
    }()
  }, {
    key: "user_agreement_scroll_pos",
    value: function user_agreement_scroll_pos(event) {
      var percent_read = (event.target.scrollTop / event.target.scrollHeight * 100).toFixed(0);
      console.log(percent_read);

      if (percent_read > 80) {
        console.log("TODO check if they read it"); // this.setState({
        //   has_not_read_user_agreement:false
        // })
      }
    }
  }, {
    key: "deploy_campaign",
    value: function () {
      var _deploy_campaign = _asyncToGenerator(
      /*#__PURE__*/
      _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee4(e) {
        var _this4 = this;

        var btn, web3, address, goal, _csrf;

        return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee4$(_context4) {
          while (1) {
            switch (_context4.prev = _context4.next) {
              case 0:
                // if (this.transaction_sent) {
                //   toastr.warning("One transaction at a time");
                //   return;
                // }
                // this.transaction_sent = true;
                btn = e.target; // $(btn).prop("disabled", true);

                console.log(this.props);
                console.log(this.props.user_crowdsale);
                web3 = this.props.web3.web3;
                address = web3.eth.defaultAccount;
                goal = this.props.user_crowdsale.dollar_goal.toString();
                _csrf = this.props.csrf;
                console.log({
                  goal: goal,
                  address: address,
                  web3: web3
                });
                Object(_components_contracts_Della_js__WEBPACK_IMPORTED_MODULE_8__["make_tokenized_campaign"])(this.props, function (resp) {
                  var error = resp.error,
                      transactionHash = resp.transactionHash,
                      receipt = resp.receipt;

                  _this4.setState({
                    campaign_is_being_deployed: true
                  });

                  if (error) {
                    if (error.message) react_redux_toastr__WEBPACK_IMPORTED_MODULE_3__["toastr"].error(error.message);

                    _this4.setState({
                      campaign_is_being_deployed: false
                    });
                  } else if (transactionHash) {
                    console.log(transactionHash);
                    react_redux_toastr__WEBPACK_IMPORTED_MODULE_3__["toastr"].info("Transaction hash ".concat(transactionHash));
                  } else if (receipt) {
                    console.log(receipt);
                    react_redux_toastr__WEBPACK_IMPORTED_MODULE_3__["toastr"].info("receipt received for ".concat(transactionHash));
                  }
                }); // const { transactionHash, receipt, error } = campaign_deployed;
                // if(error)toastr.error('And error occured please try again later')
                // if (receipt) {
                //   console.log('Update user campaign is deployed')
                //   // this.props.dispatch(
                //   //   UPDATE_USER_PROFILE({
                //   //     key: "signed_terms_and_agreement",
                //   //     value: has_signed
                //   //   })
                //   // );
                // }
                // //two factor auth modal
                // var two_factor_auth = JSON.stringify(this.props.two_factor_auth);
                // //after we have the info, the user needs to enter a password / verify authority
                // if (this.props.two_factor_auth.wallet_password) {
                //   start_spinner("Verifying password");
                //   this.verifying_wallet_password = true;
                // } else {
                //   start_spinner();
                // } //two factor auth modal
                // $.post(
                //   `/create_new_crowdsale`,
                //   {
                //     name: "QAltFi",
                //     goal: this.props.user_crowdsale.dollar_goal,
                //     two_factor_auth,
                //     _csrf: _csrf
                //   },
                //   resp => {
                //     stop_spinner();
                //     this.transaction_sent = false;
                //     console.log("making crowdsale");
                //     console.log(resp);
                //     this.props.web3.transaction_in_progress = false; //two factor auth
                //     this.verifying_wallet_password = false; //two factor auth
                //     if (resp.err) {
                //       console.log(resp.err);
                //       $(btn).prop("disabled", false);
                //       toastr.error("Error trying to deploy campaign");
                //       toastr.error(resp.err);
                //       if (
                //         resp.err ==
                //         "Returned error: insufficient funds for gas * price + value"
                //       ) {
                //         this.setState({ needs_more_eth: true });
                //       }
                //     } else if (!resp.err && resp.resp) {
                //       //two factor auth
                //       if (resp.resp.incorrect_wallet_password) {
                //         this.incorrect_wallet_password = true;
                //         show_modal("two_factor_auth_modal");
                //         return toast("Incorrect Password", "ERROR");
                //       }
                //       if (resp.resp.two_factor_auth) {
                //         console.log("Got gas estimate");
                //         start_spinner("Getting gas estimate");
                //         this.props.two_factor_auth.gas_estimate =
                //           resp.resp.two_factor_auth.gas_estimate;
                //         this.props.two_factor_auth.to = resp.resp.two_factor_auth.to;
                //         this.props.two_factor_auth.from = resp.resp.two_factor_auth.from;
                //         this.props.two_factor_auth.value = resp.resp.two_factor_auth.value;
                //         // this.props.two_factor_auth.transaction_type = "create crowdsale"//hardcoded do not change
                //         this.props.two_factor_auth.fn_data = {
                //           fn: this.deploy_campaign,
                //           args: [e]
                //         };
                //         setTimeout(async () => {
                //           const { median_price, median_time } = await gas_station_data();
                //           this.props.two_factor_auth.gas_price = median_price;
                //           this.props.two_factor_auth.median_time = median_time;
                //           // setTimeout(() => {
                //           // show_two_factor_auth_modal()
                //           stop_spinner();
                //           show_modal("two_factor_auth_modal");
                //           // }, 0);
                //         }, 0);
                //       } else if (resp.resp.transaction_processing) {
                //         console.log("Transaction is processing");
                //         //Password was matched, and we will notify via sockets when done!
                //         this.props.web3.transaction_in_progress = true;
                //         //reset two_factor_auth credentials
                //         this.props.two_factor_auth.gas_estimate = undefined;
                //         this.props.two_factor_auth.wallet_password = undefined;
                //         this.props.two_factor_auth.to = undefined;
                //         this.props.two_factor_auth.from = undefined;
                //         this.props.two_factor_auth.value = undefined;
                //         this.props.two_factor_auth.transaction_type = "";
                //         // dynamic_message('warning', 'Transaction Processing......')
                //         this.props.user.signed_terms_and_agreement = true;
                //         // setTimeout(() => {
                //         // hide_two_factor_auth_modal()
                //         hide_modal("two_factor_auth_modal");
                //         // }, 0);
                //         return toastr.info("Transaction processing.....");
                //       }
                //     }
                //     // client_side_resp_handling_toast(resp)
                //   }
                // );

              case 9:
              case "end":
                return _context4.stop();
            }
          }
        }, _callee4, this);
      }));

      function deploy_campaign(_x2) {
        return _deploy_campaign.apply(this, arguments);
      }

      return deploy_campaign;
    }()
  }, {
    key: "calculated_amount_tokens",
    value: function calculated_amount_tokens() {
      return Math.ceil(this.props.user_crowdsale.dollar_goal / this.props.locals.DOLLARS_PER_TOKEN); //TODO hard foded price in USD per token
    }
  }, {
    key: "calculated_eth_per_token",
    value: function calculated_eth_per_token() {
      return Math.round(this.props.locals.DOLLARS_PER_TOKEN / this.props.locals.CURRENT_ETH_PRICE * 10000000000) / 10000000000;
    }
  }, {
    key: "calculated_total_eth",
    value: function calculated_total_eth() {
      return Math.round(this.calculated_amount_tokens() * this.calculated_eth_per_token() * 100000000) / 100000000;
    }
  }, {
    key: "calculated_end_of_crowdsale_total",
    value: function calculated_end_of_crowdsale_total() {
      // console.log(
      //   this.calculated_total_eth() * this.props.locals.CURRENT_ETH_PRICE
      // );
      // console.log(
      //   this.calculated_total_eth() * this.props.locals.CURRENT_ETH_PRICE >=
      //     this.props.user_crowdsale.dollar_goal
      // );
      return this.calculated_total_eth() * this.props.locals.CURRENT_ETH_PRICE;
    }
  }, {
    key: "calculated_eth_for_downpayment",
    value: function calculated_eth_for_downpayment() {
      return this.props.user_crowdsale.downpayment / this.props.locals.CURRENT_ETH_PRICE;
    }
  }, {
    key: "calculated_tokens_for_downpayment",
    value: function calculated_tokens_for_downpayment() {
      // console.log("NE TOO?!?!!?");
      return Math.floor(this.calculated_eth_for_downpayment() / this.calculated_eth_per_token());
    }
  }, {
    key: "handle_state_input",
    value: function handle_state_input(key, value) {
      console.log(this.state);
      console.log(key);
      console.log(value);
      this.setState(_defineProperty({}, key, value));
    }
  }, {
    key: "render",
    value: function render() {
      var pathname = this.props.router.pathname;
      return react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_layouts_Main_Layout_js__WEBPACK_IMPORTED_MODULE_6__["default"], {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 478
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 479
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("br", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 489
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("br", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 490
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("br", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 491
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "container",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 492
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 493
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-12",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 494
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_components_small_ui_items_js__WEBPACK_IMPORTED_MODULE_7__["Campaign_Builder_Breadcrumbs"], {
        pathname: pathname,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 495
        },
        __self: this
      })), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-12 center-text",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 498
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("h2", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 499
        },
        __self: this
      }, "Deploy Campaign"))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 502
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-12",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 503
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("h2", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 504
        },
        __self: this
      }, "Goal: "), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("h3", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 505
        },
        __self: this
      }, "$", parseInt(this.props.user_crowdsale.dollar_goal).toLocaleString("en-US")))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col text-center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 514
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", {
        className: "mt-0 mb-0",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 515
        },
        __self: this
      }, "# of Tokens(goal/$", this.props.locals.DOLLARS_PER_TOKEN, ")"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("h6", {
        className: "mt-0 mb-0",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 519
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("strong", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 520
        },
        __self: this
      }, parseInt(this.calculated_amount_tokens()).toLocaleString("en-US"), " ", "Tokens"))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col text-center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 528
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", {
        className: "mt-0 mb-0",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 529
        },
        __self: this
      }, "ETH cost per token ( $", this.props.locals.DOLLARS_PER_TOKEN, " / current eth price( $", this.props.locals.CURRENT_ETH_PRICE, "))", " "), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("h6", {
        className: "mt-0 mb-0",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 533
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("strong", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 534
        },
        __self: this
      }, this.calculated_eth_per_token(), " ETH/Token"))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col text-center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 537
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", {
        className: "mt-0 mb-0",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 538
        },
        __self: this
      }, "Current ETH price USD/ETH"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("h6", {
        className: "mt-0 mb-0",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 539
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("strong", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 540
        },
        __self: this
      }, "$", this.props.locals.CURRENT_ETH_PRICE, " "))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col text-center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 544
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", {
        className: "mt-0 mb-0",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 545
        },
        __self: this
      }, "Calculated total ETH (", parseInt(this.calculated_amount_tokens()).toLocaleString("en-US"), "Tokens X ", this.calculated_eth_per_token(), " ETH/Token)"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("h6", {
        className: "mt-0 mb-0",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 552
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("strong", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 553
        },
        __self: this
      }, "ETH ", this.calculated_total_eth().toLocaleString()))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col text-center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 558
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", {
        className: "mt-0 mb-0",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 559
        },
        __self: this
      }, "Estimated total USD when complete (", this.calculated_total_eth(), " ", "ETH x $", this.props.locals.CURRENT_ETH_PRICE, " USD/ETH)"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("h6", {
        className: "mt-0 mb-0",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 563
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("strong", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 564
        },
        __self: this
      }, " ", "$", parseInt(this.calculated_end_of_crowdsale_total()).toLocaleString("en-US")))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 574
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-4",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 575
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("h2", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 576
        },
        __self: this
      }, "Downpayment"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("h3", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 577
        },
        __self: this
      }, "$", parseInt(this.props.user_crowdsale.downpayment).toLocaleString("en-US")))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col text-center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 586
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", {
        className: "mt-0 mb-0",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 587
        },
        __self: this
      }, "ETH for Downpayment ($", "".concat(parseInt(this.props.user_crowdsale.downpayment).toLocaleString("en-US"), " / ").concat(this.props.locals.CURRENT_ETH_PRICE, " USD/ETH)")), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("h6", {
        className: "mt-0 mb-0",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 595
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("strong", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 596
        },
        __self: this
      }, " ", parseInt(this.calculated_eth_for_downpayment()).toLocaleString("en-US"), " ", "ETH"))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col text-center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 606
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", {
        className: "mt-0 mb-0",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 607
        },
        __self: this
      }, "Tokens for downpayment (", "".concat(this.calculated_eth_for_downpayment(), " / ").concat(this.calculated_eth_per_token(), " USD/ETH)")), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("h6", {
        className: "mt-0 mb-0",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 611
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("strong", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 612
        },
        __self: this
      }, " ", this.calculated_tokens_for_downpayment().toLocaleString(), " ", "Tokens"))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col text-center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 620
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", {
        className: "mt-0 mb-0",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 621
        },
        __self: this
      }, "ETH to start Campaign (", this.calculated_tokens_for_downpayment(), " Tokens X", " ", this.calculated_eth_per_token(), " ETH/Token)"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("h6", {
        className: "mt-0 mb-0",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 626
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("strong", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 627
        },
        __self: this
      }, " ", this.calculated_tokens_for_downpayment() * this.calculated_eth_per_token(), " ", "ETH"))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_components_transitions_Slide_Transition_js__WEBPACK_IMPORTED_MODULE_15__["Fade_Left"], {
        show: !this.state.campaign_is_being_deployed,
        key: "campaign_is_not_being_deployed",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 636
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "row",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 637
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-12",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 638
        },
        __self: this
      }, !this.props.user.signed_terms_and_agreement && this.props.web3.has_wallet && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        key: "not_signed_agreement",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 643
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "center-text alert alert-danger",
        role: "alert",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 644
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 648
        },
        __self: this
      }, "Please read and sign the", react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
        onClick: this.show_terms_and_agreement,
        href: "#",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 650
        },
        __self: this
      }, "Terms and Agreement")))), !this.props.user.is_approved && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        key: "not_approved",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 661
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "center-text alert alert-danger",
        role: "alert",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 662
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 666
        },
        __self: this
      }, "You aren't approved yet"))), !this.props.web3.has_wallet && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        key: "no_wallet",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 675
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "center-text alert alert-info",
        role: "alert",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 676
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 680
        },
        __self: this
      }, "You must Create a wallet Before you can deploy to the blockchain"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("button", {
        onClick: function onClick() {
          return next_router__WEBPACK_IMPORTED_MODULE_4___default.a.push("/account-wallet");
        },
        type: "button",
        className: "btn success btn-lg",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 684
        },
        __self: this
      }, "Create Wallet"))), this.state.needs_more_eth && react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        key: "no_eth",
        className: "alert alert-danger",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 700
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 701
        },
        __self: this
      }, "Looks like you dont have enough Ether to complete this transaction"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 705
        },
        __self: this
      }, "Visit your", react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(Link, {
        prefetch: true,
        href: "/account-profile",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 707
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
        className: "alert-link",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 708
        },
        __self: this
      }, "profile"), ", and select your"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(Link, {
        prefetch: true,
        href: "account-wallet",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 710
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("a", {
        className: "alert-link",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 711
        },
        __self: this
      }, "account wallet"), " to request more free test Ether"))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_components_transitions_Slide_Transition_js__WEBPACK_IMPORTED_MODULE_15__["Fade_Left"], {
        show: this.props.web3.has_wallet && !this.state.needs_more_eth && this.props.user.is_approved && this.props.user.signed_terms_and_agreement,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 720
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        key: "ready",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 728
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("button", {
        onClick: this.deploy_campaign,
        type: "button",
        className: "btn success btn-lg clickable",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 729
        },
        __self: this
      }, "Start Campaign")))))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_components_transitions_Slide_Transition_js__WEBPACK_IMPORTED_MODULE_15__["Fade_Left"], {
        show: this.state.campaign_is_being_deployed,
        key: "campaign_is_being_deployed",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 743
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        class: "row justify-content-center align-items-center",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 744
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "alert alert-success center-text",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 745
        },
        __self: this
      }, "Campaign is being deployed"), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_components_transitions_spinners_js__WEBPACK_IMPORTED_MODULE_10__["Block_Spinner"], {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 748
        },
        __self: this
      }))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "col-sm-12",
        __source: {
          fileName: _jsxFileName,
          lineNumber: 753
        },
        __self: this
      }, react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_components_small_ui_items_js__WEBPACK_IMPORTED_MODULE_7__["Campaign_Builder_Breadcrumbs"], {
        pathname: pathname,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 754
        },
        __self: this
      }))), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("br", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 758
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("br", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 759
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("br", {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 760
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_components_modals_User_Terms_And_Agreement_Modal_js__WEBPACK_IMPORTED_MODULE_14__["default"], {
        user_agreement_scroll_pos: this.user_agreement_scroll_pos,
        user_signature: this.state.user_signature,
        handle_state_input: this.handle_state_input,
        has_not_read_user_agreement: this.has_not_read_user_agreement,
        agree_to_terms: this.agree_to_terms,
        __source: {
          fileName: _jsxFileName,
          lineNumber: 762
        },
        __self: this
      }), react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_components_modals_Two_Factor_auth_js__WEBPACK_IMPORTED_MODULE_12__["default"], {
        __source: {
          fileName: _jsxFileName,
          lineNumber: 769
        },
        __self: this
      })));
    }
  }], [{
    key: "getInitialProps",
    value: function () {
      var _getInitialProps = _asyncToGenerator(
      /*#__PURE__*/
      _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.mark(function _callee5() {
        return _babel_runtime_regenerator__WEBPACK_IMPORTED_MODULE_0___default.a.wrap(function _callee5$(_context5) {
          while (1) {
            switch (_context5.prev = _context5.next) {
              case 0:
                console.log("getInitialProps campaign finish");
                return _context5.abrupt("return", {});

              case 2:
              case "end":
                return _context5.stop();
            }
          }
        }, _callee5, this);
      }));

      function getInitialProps() {
        return _getInitialProps.apply(this, arguments);
      }

      return getInitialProps;
    }()
  }]);

  return Campaign_Finish;
}(react__WEBPACK_IMPORTED_MODULE_1___default.a.Component);

function mapStateToProps(state) {
  var user = state.user,
      csrf = state.csrf,
      locals = state.locals,
      crowdsales = state.crowdsales,
      two_factor_auth = state.two_factor_auth,
      web3 = state.web3;
  return _objectSpread({}, user, csrf, locals, crowdsales, two_factor_auth, {
    web3: web3
  });
}

/* harmony default export */ __webpack_exports__["default"] = (Object(react_redux__WEBPACK_IMPORTED_MODULE_2__["connect"])(mapStateToProps)(Object(next_router__WEBPACK_IMPORTED_MODULE_4__["withRouter"])(Campaign_Finish)));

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
/* harmony import */ var _components_contracts_Della_Stable_Token_balance_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../components/contracts/Della_Stable_Token_balance.js */ "./components/contracts/Della_Stable_Token_balance.js");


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
                                      Object(_components_contracts_Della_Stable_Token_balance_js__WEBPACK_IMPORTED_MODULE_3__["dst_balance_of"])(dispatch, web3, address);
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
  web3.eth.defaultAccount = selected_account.address.toLowerCase();
  ;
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

/***/ 3:
/*!****************************************!*\
  !*** multi ./pages/campaign_finish.js ***!
  \****************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! ./pages/campaign_finish.js */"./pages/campaign_finish.js");


/***/ }),

/***/ "@babel/runtime/regenerator":
/*!*********************************************!*\
  !*** external "@babel/runtime/regenerator" ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("@babel/runtime/regenerator");

/***/ }),

/***/ "jquery":
/*!*************************!*\
  !*** external "jquery" ***!
  \*************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("jquery");

/***/ }),

/***/ "next/head":
/*!****************************!*\
  !*** external "next/head" ***!
  \****************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("next/head");

/***/ }),

/***/ "next/link":
/*!****************************!*\
  !*** external "next/link" ***!
  \****************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("next/link");

/***/ }),

/***/ "next/router":
/*!******************************!*\
  !*** external "next/router" ***!
  \******************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("next/router");

/***/ }),

/***/ "react":
/*!************************!*\
  !*** external "react" ***!
  \************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("react");

/***/ }),

/***/ "react-moment":
/*!*******************************!*\
  !*** external "react-moment" ***!
  \*******************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("react-moment");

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

/***/ "react-transition-group/Transition":
/*!****************************************************!*\
  !*** external "react-transition-group/Transition" ***!
  \****************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("react-transition-group/Transition");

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

/***/ "styled-jsx/style":
/*!***********************************!*\
  !*** external "styled-jsx/style" ***!
  \***********************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = require("styled-jsx/style");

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
//# sourceMappingURL=campaign_finish.js.map