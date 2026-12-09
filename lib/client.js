window.__ModuleLoader__.load({ id: "taichi-dsh-media", factory: (require) => {
var module = { exports: {} }; var exports = module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// node_modules/.pnpm/@babel+runtime@7.29.17/node_modules/@babel/runtime/helpers/interopRequireDefault.js
var require_interopRequireDefault = __commonJS({
  "node_modules/.pnpm/@babel+runtime@7.29.17/node_modules/@babel/runtime/helpers/interopRequireDefault.js"(exports, module2) {
    function _interopRequireDefault(e) {
      return e && e.__esModule ? e : {
        "default": e
      };
    }
    module2.exports = _interopRequireDefault, module2.exports.__esModule = true, module2.exports["default"] = module2.exports;
  }
});

// node_modules/.pnpm/@babel+runtime@7.29.17/node_modules/@babel/runtime/helpers/arrayLikeToArray.js
var require_arrayLikeToArray = __commonJS({
  "node_modules/.pnpm/@babel+runtime@7.29.17/node_modules/@babel/runtime/helpers/arrayLikeToArray.js"(exports, module2) {
    function _arrayLikeToArray(r, a) {
      (null == a || a > r.length) && (a = r.length);
      for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
      return n;
    }
    module2.exports = _arrayLikeToArray, module2.exports.__esModule = true, module2.exports["default"] = module2.exports;
  }
});

// node_modules/.pnpm/@babel+runtime@7.29.17/node_modules/@babel/runtime/helpers/iterableToArray.js
var require_iterableToArray = __commonJS({
  "node_modules/.pnpm/@babel+runtime@7.29.17/node_modules/@babel/runtime/helpers/iterableToArray.js"(exports, module2) {
    function _iterableToArray(r) {
      var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
      if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
      if (null != e) {
        for (var t, o = [], a = e.call(r); !(t = a.next()).done; ) o.push(t.value);
        return o;
      }
    }
    module2.exports = _iterableToArray, module2.exports.__esModule = true, module2.exports["default"] = module2.exports;
  }
});

// node_modules/.pnpm/@babel+runtime@7.29.17/node_modules/@babel/runtime/helpers/unsupportedIterableToArray.js
var require_unsupportedIterableToArray = __commonJS({
  "node_modules/.pnpm/@babel+runtime@7.29.17/node_modules/@babel/runtime/helpers/unsupportedIterableToArray.js"(exports, module2) {
    var arrayLikeToArray = require_arrayLikeToArray();
    function _unsupportedIterableToArray(r, a) {
      if (r) {
        if ("string" == typeof r) return arrayLikeToArray(r, a);
        var t = {}.toString.call(r).slice(8, -1);
        return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? arrayLikeToArray(r, a) : void 0;
      }
    }
    module2.exports = _unsupportedIterableToArray, module2.exports.__esModule = true, module2.exports["default"] = module2.exports;
  }
});

// node_modules/.pnpm/@babel+runtime@7.29.17/node_modules/@babel/runtime/helpers/nonIterableSpread.js
var require_nonIterableSpread = __commonJS({
  "node_modules/.pnpm/@babel+runtime@7.29.17/node_modules/@babel/runtime/helpers/nonIterableSpread.js"(exports, module2) {
    function _nonIterableSpread() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    module2.exports = _nonIterableSpread, module2.exports.__esModule = true, module2.exports["default"] = module2.exports;
  }
});

// node_modules/.pnpm/@babel+runtime@7.29.17/node_modules/@babel/runtime/helpers/toConsumableArray.js
var require_toConsumableArray = __commonJS({
  "node_modules/.pnpm/@babel+runtime@7.29.17/node_modules/@babel/runtime/helpers/toConsumableArray.js"(exports, module2) {
    var arrayLikeToArray = require_arrayLikeToArray();
    var iterableToArray = require_iterableToArray();
    var unsupportedIterableToArray = require_unsupportedIterableToArray();
    var nonIterableSpread = require_nonIterableSpread();
    function _toConsumableArray(r) {
      var a = iterableToArray(r);
      return a === r ? arrayLikeToArray(r) : a || unsupportedIterableToArray(r) || nonIterableSpread();
    }
    module2.exports = _toConsumableArray, module2.exports.__esModule = true, module2.exports["default"] = module2.exports;
  }
});

// node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/isArray.js
var require_isArray = __commonJS({
  "node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/isArray.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var isArray = function isArray2(value) {
      return value instanceof Array;
    };
    var _default = isArray;
    exports.default = _default;
  }
});

// node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/flatten.js
var require_flatten = __commonJS({
  "node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/flatten.js"(exports) {
    "use strict";
    var _interopRequireDefault = require_interopRequireDefault();
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _toConsumableArray2 = _interopRequireDefault(require_toConsumableArray());
    var _isArray = _interopRequireDefault(require_isArray());
    var flatten = function flatten2(array) {
      return array.reduce(function(res, item) {
        return [].concat((0, _toConsumableArray2.default)(res), (0, _toConsumableArray2.default)((0, _isArray.default)(item) ? flatten2(item) : [item]));
      }, []);
    };
    var _default = flatten;
    exports.default = _default;
  }
});

// node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/isString.js
var require_isString = __commonJS({
  "node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/isString.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = isString;
    function isString(value) {
      return typeof value === "string";
    }
  }
});

// node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/isUndefined.js
var require_isUndefined = __commonJS({
  "node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/isUndefined.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var isUndefined = function isUndefined2(value) {
      return typeof value === "undefined";
    };
    var _default = isUndefined;
    exports.default = _default;
  }
});

// node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/isNaN.js
var require_isNaN = __commonJS({
  "node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/isNaN.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var isNaN = function isNaN2(value) {
      return value !== value;
    };
    var _default = isNaN;
    exports.default = _default;
  }
});

// node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/isNumber.js
var require_isNumber = __commonJS({
  "node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/isNumber.js"(exports) {
    "use strict";
    var _interopRequireDefault = require_interopRequireDefault();
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _isNaN = _interopRequireDefault(require_isNaN());
    var isNumber = function isNumber2(value) {
      return typeof value === "number" && !(0, _isNaN.default)(value);
    };
    var _default = isNumber;
    exports.default = _default;
  }
});

// node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/get.js
var require_get = __commonJS({
  "node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/get.js"(exports) {
    "use strict";
    var _interopRequireDefault = require_interopRequireDefault();
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = get;
    var _isString = _interopRequireDefault(require_isString());
    var _isUndefined = _interopRequireDefault(require_isUndefined());
    var _isNumber = _interopRequireDefault(require_isNumber());
    function get(obj) {
      var keys = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
      var defaultValue = arguments.length > 2 ? arguments[2] : void 0;
      try {
        if ((0, _isNumber.default)(keys)) {
          keys = String(keys);
        }
        var result = ((0, _isString.default)(keys) ? keys.split(".") : keys).reduce(function(res, key) {
          return res[key];
        }, obj);
        return (0, _isUndefined.default)(result) ? defaultValue : result;
      } catch (e) {
        return defaultValue;
      }
    }
  }
});

// node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/isFunction.js
var require_isFunction = __commonJS({
  "node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/isFunction.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var isFunction = function isFunction2(value) {
      return typeof value === "function";
    };
    var _default = isFunction;
    exports.default = _default;
  }
});

// node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/run.js
var require_run = __commonJS({
  "node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/run.js"(exports) {
    "use strict";
    var _interopRequireDefault = require_interopRequireDefault();
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _isString = _interopRequireDefault(require_isString());
    var _isFunction = _interopRequireDefault(require_isFunction());
    var _get = _interopRequireDefault(require_get());
    var run = function run2(obj) {
      var keys = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
      keys = (0, _isString.default)(keys) ? keys.split(".") : keys;
      var func = (0, _get.default)(obj, keys);
      var context = (0, _get.default)(obj, keys.slice(0, -1));
      for (var _len = arguments.length, args = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) {
        args[_key - 2] = arguments[_key];
      }
      return (0, _isFunction.default)(func) ? func.call.apply(func, [context].concat(args)) : func;
    };
    var _default = run;
    exports.default = _default;
  }
});

// node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/debounce.js
var require_debounce = __commonJS({
  "node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/debounce.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var debounce = function debounce2(func) {
      var wait = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 16;
      var timeout;
      return function() {
        var _this = this;
        for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
          args[_key] = arguments[_key];
        }
        clearTimeout(timeout);
        timeout = setTimeout(function() {
          func.apply(_this, args);
        }, wait);
        return timeout;
      };
    };
    var _default = debounce;
    exports.default = _default;
  }
});

// node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/random.js
var require_random = __commonJS({
  "node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/random.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var random = function random2(min, max) {
      var int = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : true;
      var value = Math.random() * (max - min) + min;
      return int ? Math.floor(value) : value;
    };
    var _default = random;
    exports.default = _default;
  }
});

// node_modules/.pnpm/@babel+runtime@7.29.17/node_modules/@babel/runtime/helpers/typeof.js
var require_typeof = __commonJS({
  "node_modules/.pnpm/@babel+runtime@7.29.17/node_modules/@babel/runtime/helpers/typeof.js"(exports, module2) {
    function _typeof(o) {
      "@babel/helpers - typeof";
      return module2.exports = _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
        return typeof o2;
      } : function(o2) {
        return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
      }, module2.exports.__esModule = true, module2.exports["default"] = module2.exports, _typeof(o);
    }
    module2.exports = _typeof, module2.exports.__esModule = true, module2.exports["default"] = module2.exports;
  }
});

// node_modules/.pnpm/@babel+runtime@7.29.17/node_modules/@babel/runtime/helpers/toPrimitive.js
var require_toPrimitive = __commonJS({
  "node_modules/.pnpm/@babel+runtime@7.29.17/node_modules/@babel/runtime/helpers/toPrimitive.js"(exports, module2) {
    var _typeof = require_typeof()["default"];
    function toPrimitive(t, e) {
      if ("object" != _typeof(t) || !t) return t;
      var r;
      if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) {
        var i = r.call(t, e || "default");
        if ("object" != _typeof(i)) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === e ? String : Number)(t);
    }
    module2.exports = toPrimitive, module2.exports.__esModule = true, module2.exports["default"] = module2.exports;
  }
});

// node_modules/.pnpm/@babel+runtime@7.29.17/node_modules/@babel/runtime/helpers/toPropertyKey.js
var require_toPropertyKey = __commonJS({
  "node_modules/.pnpm/@babel+runtime@7.29.17/node_modules/@babel/runtime/helpers/toPropertyKey.js"(exports, module2) {
    var _typeof = require_typeof()["default"];
    var toPrimitive = require_toPrimitive();
    function toPropertyKey(t) {
      var i = toPrimitive(t, "string");
      return "symbol" == _typeof(i) ? i : i + "";
    }
    module2.exports = toPropertyKey, module2.exports.__esModule = true, module2.exports["default"] = module2.exports;
  }
});

// node_modules/.pnpm/@babel+runtime@7.29.17/node_modules/@babel/runtime/helpers/defineProperty.js
var require_defineProperty = __commonJS({
  "node_modules/.pnpm/@babel+runtime@7.29.17/node_modules/@babel/runtime/helpers/defineProperty.js"(exports, module2) {
    var toPropertyKey = require_toPropertyKey();
    function _defineProperty(e, r, t) {
      return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
        value: t,
        enumerable: true,
        configurable: true,
        writable: true
      }) : e[r] = t, e;
    }
    module2.exports = _defineProperty, module2.exports.__esModule = true, module2.exports["default"] = module2.exports;
  }
});

// node_modules/.pnpm/@babel+runtime@7.29.17/node_modules/@babel/runtime/helpers/classCallCheck.js
var require_classCallCheck = __commonJS({
  "node_modules/.pnpm/@babel+runtime@7.29.17/node_modules/@babel/runtime/helpers/classCallCheck.js"(exports, module2) {
    function _classCallCheck(a, n) {
      if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
    }
    module2.exports = _classCallCheck, module2.exports.__esModule = true, module2.exports["default"] = module2.exports;
  }
});

// node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/EventBus.js
var require_EventBus = __commonJS({
  "node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/EventBus.js"(exports) {
    "use strict";
    var _interopRequireDefault = require_interopRequireDefault();
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _defineProperty2 = _interopRequireDefault(require_defineProperty());
    var _classCallCheck2 = _interopRequireDefault(require_classCallCheck());
    var _isFunction = _interopRequireDefault(require_isFunction());
    var _isUndefined = _interopRequireDefault(require_isUndefined());
    function ownKeys(object, enumerableOnly) {
      var keys = Object.keys(object);
      if (Object.getOwnPropertySymbols) {
        var symbols = Object.getOwnPropertySymbols(object);
        if (enumerableOnly) symbols = symbols.filter(function(sym) {
          return Object.getOwnPropertyDescriptor(object, sym).enumerable;
        });
        keys.push.apply(keys, symbols);
      }
      return keys;
    }
    function _objectSpread(target) {
      for (var i = 1; i < arguments.length; i++) {
        var source = arguments[i] != null ? arguments[i] : {};
        if (i % 2) {
          ownKeys(Object(source), true).forEach(function(key) {
            (0, _defineProperty2.default)(target, key, source[key]);
          });
        } else if (Object.getOwnPropertyDescriptors) {
          Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
        } else {
          ownKeys(Object(source)).forEach(function(key) {
            Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
          });
        }
      }
      return target;
    }
    var EventBus = function EventBus2() {
      var _this = this;
      (0, _classCallCheck2.default)(this, EventBus2);
      this.listeners = {};
      this.getEventMap = function(event) {
        if (!_this.listeners[event]) {
          _this.listeners[event] = /* @__PURE__ */ new Map();
        }
        return _this.listeners[event];
      };
      this.on = function(event, listener) {
        var _ref = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, _ref$once = _ref.once, once = _ref$once === void 0 ? false : _ref$once;
        if (!(0, _isFunction.default)(listener)) {
          console.error("[EventBus Error] listener is not a function");
          return _this;
        }
        _this.getEventMap(event).set(listener, once ? function() {
          listener.apply(void 0, arguments);
          _this.off(event, listener);
        } : listener);
        return _this;
      };
      this.once = function(event, listener) {
        var config = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
        return _this.on(event, listener, _objectSpread(_objectSpread({}, config), {}, {
          once: true
        }));
      };
      this.off = function(event, listener) {
        var eventMap = _this.getEventMap(event);
        if ((0, _isUndefined.default)(listener)) {
          eventMap.clear();
        } else {
          eventMap.delete(listener);
        }
        return _this;
      };
      this.emit = function(event) {
        for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
          args[_key - 1] = arguments[_key];
        }
        return _this.getEventMap(event).forEach(function(listener) {
          return listener.apply(void 0, args);
        });
      };
    };
    exports.default = EventBus;
  }
});

// node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/nextTick.js
var require_nextTick = __commonJS({
  "node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/nextTick.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var nextTick = function nextTick2(func) {
      return Promise.resolve().then(func);
    };
    var _default = nextTick;
    exports.default = _default;
  }
});

// node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/isNull.js
var require_isNull = __commonJS({
  "node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/isNull.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var isNull = function isNull2(value) {
      return value === null;
    };
    var _default = isNull;
    exports.default = _default;
  }
});

// node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/isExist.js
var require_isExist = __commonJS({
  "node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/isExist.js"(exports) {
    "use strict";
    var _interopRequireDefault = require_interopRequireDefault();
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _isUndefined = _interopRequireDefault(require_isUndefined());
    var _isNull = _interopRequireDefault(require_isNull());
    var isExist = function isExist2(value) {
      return !((0, _isUndefined.default)(value) || (0, _isNull.default)(value));
    };
    var _default = isExist;
    exports.default = _default;
  }
});

// node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/memoize.js
var require_memoize = __commonJS({
  "node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/memoize.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var memoize = function memoize2(func) {
      var _ref = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, _ref$disable = _ref.disable, disable = _ref$disable === void 0 ? function() {
        return false;
      } : _ref$disable;
      var cache = /* @__PURE__ */ new Map();
      var memoizedFunc = function memoizedFunc2(key) {
        if (cache.has(key)) {
          return cache.get(key);
        }
        for (var _len = arguments.length, rest = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
          rest[_key - 1] = arguments[_key];
        }
        var result = func.call.apply(func, [this, key].concat(rest));
        if (!disable.call(this, {
          cache,
          key,
          result,
          drop: function drop() {
            return cache.delete(key);
          }
        })) {
          cache.set(key, result);
        }
        return result;
      };
      memoizedFunc.cache = cache;
      return memoizedFunc;
    };
    var _default = memoize;
    exports.default = _default;
  }
});

// node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/isObject.js
var require_isObject = __commonJS({
  "node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/isObject.js"(exports) {
    "use strict";
    var _interopRequireDefault = require_interopRequireDefault();
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _typeof2 = _interopRequireDefault(require_typeof());
    var _isArray = _interopRequireDefault(require_isArray());
    var _isNull = _interopRequireDefault(require_isNull());
    var isObject = function isObject2(value) {
      return (0, _typeof2.default)(value) === "object" && !((0, _isArray.default)(value) || (0, _isNull.default)(value));
    };
    var _default = isObject;
    exports.default = _default;
  }
});

// node_modules/.pnpm/react-is@16.13.1/node_modules/react-is/cjs/react-is.development.js
var require_react_is_development = __commonJS({
  "node_modules/.pnpm/react-is@16.13.1/node_modules/react-is/cjs/react-is.development.js"(exports) {
    "use strict";
    if (true) {
      (function() {
        "use strict";
        var hasSymbol = typeof Symbol === "function" && Symbol.for;
        var REACT_ELEMENT_TYPE = hasSymbol ? Symbol.for("react.element") : 60103;
        var REACT_PORTAL_TYPE = hasSymbol ? Symbol.for("react.portal") : 60106;
        var REACT_FRAGMENT_TYPE = hasSymbol ? Symbol.for("react.fragment") : 60107;
        var REACT_STRICT_MODE_TYPE = hasSymbol ? Symbol.for("react.strict_mode") : 60108;
        var REACT_PROFILER_TYPE = hasSymbol ? Symbol.for("react.profiler") : 60114;
        var REACT_PROVIDER_TYPE = hasSymbol ? Symbol.for("react.provider") : 60109;
        var REACT_CONTEXT_TYPE = hasSymbol ? Symbol.for("react.context") : 60110;
        var REACT_ASYNC_MODE_TYPE = hasSymbol ? Symbol.for("react.async_mode") : 60111;
        var REACT_CONCURRENT_MODE_TYPE = hasSymbol ? Symbol.for("react.concurrent_mode") : 60111;
        var REACT_FORWARD_REF_TYPE = hasSymbol ? Symbol.for("react.forward_ref") : 60112;
        var REACT_SUSPENSE_TYPE = hasSymbol ? Symbol.for("react.suspense") : 60113;
        var REACT_SUSPENSE_LIST_TYPE = hasSymbol ? Symbol.for("react.suspense_list") : 60120;
        var REACT_MEMO_TYPE = hasSymbol ? Symbol.for("react.memo") : 60115;
        var REACT_LAZY_TYPE = hasSymbol ? Symbol.for("react.lazy") : 60116;
        var REACT_BLOCK_TYPE = hasSymbol ? Symbol.for("react.block") : 60121;
        var REACT_FUNDAMENTAL_TYPE = hasSymbol ? Symbol.for("react.fundamental") : 60117;
        var REACT_RESPONDER_TYPE = hasSymbol ? Symbol.for("react.responder") : 60118;
        var REACT_SCOPE_TYPE = hasSymbol ? Symbol.for("react.scope") : 60119;
        function isValidElementType(type) {
          return typeof type === "string" || typeof type === "function" || // Note: its typeof might be other than 'symbol' or 'number' if it's a polyfill.
          type === REACT_FRAGMENT_TYPE || type === REACT_CONCURRENT_MODE_TYPE || type === REACT_PROFILER_TYPE || type === REACT_STRICT_MODE_TYPE || type === REACT_SUSPENSE_TYPE || type === REACT_SUSPENSE_LIST_TYPE || typeof type === "object" && type !== null && (type.$$typeof === REACT_LAZY_TYPE || type.$$typeof === REACT_MEMO_TYPE || type.$$typeof === REACT_PROVIDER_TYPE || type.$$typeof === REACT_CONTEXT_TYPE || type.$$typeof === REACT_FORWARD_REF_TYPE || type.$$typeof === REACT_FUNDAMENTAL_TYPE || type.$$typeof === REACT_RESPONDER_TYPE || type.$$typeof === REACT_SCOPE_TYPE || type.$$typeof === REACT_BLOCK_TYPE);
        }
        function typeOf(object) {
          if (typeof object === "object" && object !== null) {
            var $$typeof = object.$$typeof;
            switch ($$typeof) {
              case REACT_ELEMENT_TYPE:
                var type = object.type;
                switch (type) {
                  case REACT_ASYNC_MODE_TYPE:
                  case REACT_CONCURRENT_MODE_TYPE:
                  case REACT_FRAGMENT_TYPE:
                  case REACT_PROFILER_TYPE:
                  case REACT_STRICT_MODE_TYPE:
                  case REACT_SUSPENSE_TYPE:
                    return type;
                  default:
                    var $$typeofType = type && type.$$typeof;
                    switch ($$typeofType) {
                      case REACT_CONTEXT_TYPE:
                      case REACT_FORWARD_REF_TYPE:
                      case REACT_LAZY_TYPE:
                      case REACT_MEMO_TYPE:
                      case REACT_PROVIDER_TYPE:
                        return $$typeofType;
                      default:
                        return $$typeof;
                    }
                }
              case REACT_PORTAL_TYPE:
                return $$typeof;
            }
          }
          return void 0;
        }
        var AsyncMode = REACT_ASYNC_MODE_TYPE;
        var ConcurrentMode = REACT_CONCURRENT_MODE_TYPE;
        var ContextConsumer = REACT_CONTEXT_TYPE;
        var ContextProvider = REACT_PROVIDER_TYPE;
        var Element = REACT_ELEMENT_TYPE;
        var ForwardRef = REACT_FORWARD_REF_TYPE;
        var Fragment3 = REACT_FRAGMENT_TYPE;
        var Lazy = REACT_LAZY_TYPE;
        var Memo = REACT_MEMO_TYPE;
        var Portal = REACT_PORTAL_TYPE;
        var Profiler = REACT_PROFILER_TYPE;
        var StrictMode = REACT_STRICT_MODE_TYPE;
        var Suspense = REACT_SUSPENSE_TYPE;
        var hasWarnedAboutDeprecatedIsAsyncMode = false;
        function isAsyncMode(object) {
          {
            if (!hasWarnedAboutDeprecatedIsAsyncMode) {
              hasWarnedAboutDeprecatedIsAsyncMode = true;
              console["warn"]("The ReactIs.isAsyncMode() alias has been deprecated, and will be removed in React 17+. Update your code to use ReactIs.isConcurrentMode() instead. It has the exact same API.");
            }
          }
          return isConcurrentMode(object) || typeOf(object) === REACT_ASYNC_MODE_TYPE;
        }
        function isConcurrentMode(object) {
          return typeOf(object) === REACT_CONCURRENT_MODE_TYPE;
        }
        function isContextConsumer(object) {
          return typeOf(object) === REACT_CONTEXT_TYPE;
        }
        function isContextProvider(object) {
          return typeOf(object) === REACT_PROVIDER_TYPE;
        }
        function isElement(object) {
          return typeof object === "object" && object !== null && object.$$typeof === REACT_ELEMENT_TYPE;
        }
        function isForwardRef(object) {
          return typeOf(object) === REACT_FORWARD_REF_TYPE;
        }
        function isFragment(object) {
          return typeOf(object) === REACT_FRAGMENT_TYPE;
        }
        function isLazy(object) {
          return typeOf(object) === REACT_LAZY_TYPE;
        }
        function isMemo(object) {
          return typeOf(object) === REACT_MEMO_TYPE;
        }
        function isPortal(object) {
          return typeOf(object) === REACT_PORTAL_TYPE;
        }
        function isProfiler(object) {
          return typeOf(object) === REACT_PROFILER_TYPE;
        }
        function isStrictMode(object) {
          return typeOf(object) === REACT_STRICT_MODE_TYPE;
        }
        function isSuspense(object) {
          return typeOf(object) === REACT_SUSPENSE_TYPE;
        }
        exports.AsyncMode = AsyncMode;
        exports.ConcurrentMode = ConcurrentMode;
        exports.ContextConsumer = ContextConsumer;
        exports.ContextProvider = ContextProvider;
        exports.Element = Element;
        exports.ForwardRef = ForwardRef;
        exports.Fragment = Fragment3;
        exports.Lazy = Lazy;
        exports.Memo = Memo;
        exports.Portal = Portal;
        exports.Profiler = Profiler;
        exports.StrictMode = StrictMode;
        exports.Suspense = Suspense;
        exports.isAsyncMode = isAsyncMode;
        exports.isConcurrentMode = isConcurrentMode;
        exports.isContextConsumer = isContextConsumer;
        exports.isContextProvider = isContextProvider;
        exports.isElement = isElement;
        exports.isForwardRef = isForwardRef;
        exports.isFragment = isFragment;
        exports.isLazy = isLazy;
        exports.isMemo = isMemo;
        exports.isPortal = isPortal;
        exports.isProfiler = isProfiler;
        exports.isStrictMode = isStrictMode;
        exports.isSuspense = isSuspense;
        exports.isValidElementType = isValidElementType;
        exports.typeOf = typeOf;
      })();
    }
  }
});

// node_modules/.pnpm/react-is@16.13.1/node_modules/react-is/index.js
var require_react_is = __commonJS({
  "node_modules/.pnpm/react-is@16.13.1/node_modules/react-is/index.js"(exports, module2) {
    "use strict";
    if (false) {
      module2.exports = null;
    } else {
      module2.exports = require_react_is_development();
    }
  }
});

// node_modules/.pnpm/hoist-non-react-statics@3.3.2/node_modules/hoist-non-react-statics/dist/hoist-non-react-statics.cjs.js
var require_hoist_non_react_statics_cjs = __commonJS({
  "node_modules/.pnpm/hoist-non-react-statics@3.3.2/node_modules/hoist-non-react-statics/dist/hoist-non-react-statics.cjs.js"(exports, module2) {
    "use strict";
    var reactIs = require_react_is();
    var REACT_STATICS = {
      childContextTypes: true,
      contextType: true,
      contextTypes: true,
      defaultProps: true,
      displayName: true,
      getDefaultProps: true,
      getDerivedStateFromError: true,
      getDerivedStateFromProps: true,
      mixins: true,
      propTypes: true,
      type: true
    };
    var KNOWN_STATICS = {
      name: true,
      length: true,
      prototype: true,
      caller: true,
      callee: true,
      arguments: true,
      arity: true
    };
    var FORWARD_REF_STATICS = {
      "$$typeof": true,
      render: true,
      defaultProps: true,
      displayName: true,
      propTypes: true
    };
    var MEMO_STATICS = {
      "$$typeof": true,
      compare: true,
      defaultProps: true,
      displayName: true,
      propTypes: true,
      type: true
    };
    var TYPE_STATICS = {};
    TYPE_STATICS[reactIs.ForwardRef] = FORWARD_REF_STATICS;
    TYPE_STATICS[reactIs.Memo] = MEMO_STATICS;
    function getStatics(component) {
      if (reactIs.isMemo(component)) {
        return MEMO_STATICS;
      }
      return TYPE_STATICS[component["$$typeof"]] || REACT_STATICS;
    }
    var defineProperty = Object.defineProperty;
    var getOwnPropertyNames = Object.getOwnPropertyNames;
    var getOwnPropertySymbols = Object.getOwnPropertySymbols;
    var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
    var getPrototypeOf = Object.getPrototypeOf;
    var objectPrototype = Object.prototype;
    function hoistNonReactStatics(targetComponent, sourceComponent, blacklist) {
      if (typeof sourceComponent !== "string") {
        if (objectPrototype) {
          var inheritedComponent = getPrototypeOf(sourceComponent);
          if (inheritedComponent && inheritedComponent !== objectPrototype) {
            hoistNonReactStatics(targetComponent, inheritedComponent, blacklist);
          }
        }
        var keys = getOwnPropertyNames(sourceComponent);
        if (getOwnPropertySymbols) {
          keys = keys.concat(getOwnPropertySymbols(sourceComponent));
        }
        var targetStatics = getStatics(targetComponent);
        var sourceStatics = getStatics(sourceComponent);
        for (var i = 0; i < keys.length; ++i) {
          var key = keys[i];
          if (!KNOWN_STATICS[key] && !(blacklist && blacklist[key]) && !(sourceStatics && sourceStatics[key]) && !(targetStatics && targetStatics[key])) {
            var descriptor = getOwnPropertyDescriptor(sourceComponent, key);
            try {
              defineProperty(targetComponent, key, descriptor);
            } catch (e) {
            }
          }
        }
      }
      return targetComponent;
    }
    module2.exports = hoistNonReactStatics;
  }
});

// node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/value.js
var require_value = __commonJS({
  "node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/value.js"(exports) {
    "use strict";
    var _interopRequireDefault = require_interopRequireDefault();
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _isUndefined = _interopRequireDefault(require_isUndefined());
    var _run = _interopRequireDefault(require_run());
    var value = function value2() {
      for (var _len = arguments.length, values = new Array(_len), _key = 0; _key < _len; _key++) {
        values[_key] = arguments[_key];
      }
      return values.reduce(function(value3, nextValue) {
        return (0, _isUndefined.default)(value3) ? (0, _run.default)(nextValue) : (0, _run.default)(value3);
      }, void 0);
    };
    var _default = value;
    exports.default = _default;
  }
});

// node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/globalThis.js
var require_globalThis = __commonJS({
  "node_modules/.pnpm/szfe-tools@0.0.0-beta.7/node_modules/szfe-tools/lib/globalThis.js"(exports) {
    "use strict";
    var _interopRequireDefault = require_interopRequireDefault();
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _typeof2 = _interopRequireDefault(require_typeof());
    var getImplementation = function getImplementation2() {
      if (typeof window !== "undefined") {
        return window;
      }
      if (typeof self !== "undefined") {
        return self;
      }
      if (typeof global !== "undefined") {
        return global;
      }
      return Function("return this")();
    };
    var implementation = getImplementation();
    var getGlobal = function getGlobal2() {
      if (
        // @ts-ignore
        (typeof global === "undefined" ? "undefined" : (0, _typeof2.default)(global)) !== "object" || // @ts-ignore
        !global || // @ts-ignore
        global.Math !== Math || // @ts-ignore
        global.Array !== Array
      ) {
        return implementation;
      }
      return global;
    };
    var globalThis = getGlobal();
    var _default = globalThis;
    exports.default = _default;
  }
});

// node_modules/.pnpm/react-node-key@0.4.0_react@18.3.1/node_modules/react-node-key/lib/index.js
var require_lib = __commonJS({
  "node_modules/.pnpm/react-node-key@0.4.0_react@18.3.1/node_modules/react-node-key/lib/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    function _interopDefault(ex) {
      return ex && typeof ex === "object" && "default" in ex ? ex["default"] : ex;
    }
    var _run = _interopDefault(require_run());
    var react = require("react");
    var _isFunction = _interopDefault(require_isFunction());
    var _isString = _interopDefault(require_isString());
    var _get = _interopDefault(require_get());
    function _classCallCheck(instance, Constructor) {
      if (!(instance instanceof Constructor)) {
        throw new TypeError("Cannot call a class as a function");
      }
    }
    function _defineProperties(target, props) {
      for (var i = 0; i < props.length; i++) {
        var descriptor = props[i];
        descriptor.enumerable = descriptor.enumerable || false;
        descriptor.configurable = true;
        if ("value" in descriptor) descriptor.writable = true;
        Object.defineProperty(target, descriptor.key, descriptor);
      }
    }
    function _createClass(Constructor, protoProps, staticProps) {
      if (protoProps) _defineProperties(Constructor.prototype, protoProps);
      if (staticProps) _defineProperties(Constructor, staticProps);
      return Constructor;
    }
    function _defineProperty(obj, key, value) {
      if (key in obj) {
        Object.defineProperty(obj, key, {
          value,
          enumerable: true,
          configurable: true,
          writable: true
        });
      } else {
        obj[key] = value;
      }
      return obj;
    }
    function _inherits(subClass, superClass) {
      if (typeof superClass !== "function" && superClass !== null) {
        throw new TypeError("Super expression must either be null or a function");
      }
      subClass.prototype = Object.create(superClass && superClass.prototype, {
        constructor: {
          value: subClass,
          writable: true,
          configurable: true
        }
      });
      if (superClass) _setPrototypeOf(subClass, superClass);
    }
    function _getPrototypeOf(o) {
      _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf2(o2) {
        return o2.__proto__ || Object.getPrototypeOf(o2);
      };
      return _getPrototypeOf(o);
    }
    function _setPrototypeOf(o, p) {
      _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf2(o2, p2) {
        o2.__proto__ = p2;
        return o2;
      };
      return _setPrototypeOf(o, p);
    }
    function _isNativeReflectConstruct() {
      if (typeof Reflect === "undefined" || !Reflect.construct) return false;
      if (Reflect.construct.sham) return false;
      if (typeof Proxy === "function") return true;
      try {
        Date.prototype.toString.call(Reflect.construct(Date, [], function() {
        }));
        return true;
      } catch (e) {
        return false;
      }
    }
    function _assertThisInitialized(self2) {
      if (self2 === void 0) {
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      }
      return self2;
    }
    function _possibleConstructorReturn(self2, call) {
      if (call && (typeof call === "object" || typeof call === "function")) {
        return call;
      }
      return _assertThisInitialized(self2);
    }
    function _createSuper(Derived) {
      var hasNativeReflectConstruct = _isNativeReflectConstruct();
      return function _createSuperInternal() {
        var Super = _getPrototypeOf(Derived), result;
        if (hasNativeReflectConstruct) {
          var NewTarget = _getPrototypeOf(this).constructor;
          result = Reflect.construct(Super, arguments, NewTarget);
        } else {
          result = Super.apply(this, arguments);
        }
        return _possibleConstructorReturn(this, result);
      };
    }
    function _toConsumableArray(arr) {
      return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread();
    }
    function _arrayWithoutHoles(arr) {
      if (Array.isArray(arr)) return _arrayLikeToArray(arr);
    }
    function _iterableToArray(iter) {
      if (typeof Symbol !== "undefined" && Symbol.iterator in Object(iter)) return Array.from(iter);
    }
    function _unsupportedIterableToArray(o, minLen) {
      if (!o) return;
      if (typeof o === "string") return _arrayLikeToArray(o, minLen);
      var n = Object.prototype.toString.call(o).slice(8, -1);
      if (n === "Object" && o.constructor) n = o.constructor.name;
      if (n === "Map" || n === "Set") return Array.from(o);
      if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen);
    }
    function _arrayLikeToArray(arr, len) {
      if (len == null || len > arr.length) len = arr.length;
      for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i];
      return arr2;
    }
    function _nonIterableSpread() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    function getKey2Id() {
      var uuid = 0;
      var map = /* @__PURE__ */ new Map();
      return function key2Id2(key) {
        var id = map.get(key);
        if (!id) {
          id = (++uuid).toString(32);
          map.set(key, id);
        }
        return id;
      };
    }
    var isArrReg = /^iAr/;
    var key2Id = getKey2Id();
    var genRenderPath = function genRenderPath2(node) {
      return node["return"] ? [node].concat(_toConsumableArray(genRenderPath2(node["return"]))) : [node];
    };
    var getNodeId = function getNodeId2(fiberNode) {
      var id = _get(fiberNode, "key") || fiberNode.index;
      var nodeKey = _get(fiberNode, "memoizedProps._nk") || _get(fiberNode, "pendingProps._nk");
      var isArray = _isString(nodeKey) && isArrReg.test(nodeKey);
      return isArray ? "".concat(nodeKey, ".").concat(id) : nodeKey || id;
    };
    var markNode = function markNode2(node) {
      var x = key2Id(_get(node, "type.$$typeof", node.type));
      var y = getNodeId(node);
      return "".concat(x, ",").concat(y);
    };
    var getKeyByCoord = function getKeyByCoord2(nodes, handleNode) {
      return nodes.map(function(node) {
        var mark = markNode(node);
        return _isFunction(handleNode) ? _run(handleNode, void 0, node, mark) : mark;
      }).filter(Boolean).join("|");
    };
    var getKeyByFiberNode = function getKeyByFiberNode2(fiberNode, handleNode) {
      var key = getKeyByCoord(genRenderPath(fiberNode), handleNode);
      return key2Id(key);
    };
    var isArrReg$1 = /^iAr/;
    var key2Id$1 = getKey2Id();
    var genRenderPath$1 = function genRenderPath2(node) {
      return node.__ ? [node].concat(_toConsumableArray(genRenderPath2(node.__))) : [node];
    };
    var getNodeId$1 = function getNodeId2(node) {
      var id = _get(node, "key") || node.index;
      var nodeKey = _get(node, "props._nk");
      var isArray = _isString(nodeKey) && isArrReg$1.test(nodeKey);
      return isArray ? "".concat(nodeKey, ".").concat(id) : nodeKey || id;
    };
    var markNode$1 = function markNode2(node) {
      var x = key2Id$1(node.type);
      var y = getNodeId$1(node);
      return "".concat(x, ",").concat(y);
    };
    var getKeyByCoord$1 = function getKeyByCoord2(nodes, handleNode) {
      return nodes.map(function(node) {
        var mark = markNode$1(node);
        return _isFunction(handleNode) ? _run(handleNode, void 0, node, mark) : mark;
      }).filter(Boolean).join("|");
    };
    var getKeyByNode = function getKeyByNode2(node, handleNode) {
      var key = getKeyByCoord$1(genRenderPath$1(node), handleNode);
      return key2Id$1(key);
    };
    var type;
    var NodeKey = /* @__PURE__ */ (function(_Component) {
      _inherits(NodeKey2, _Component);
      var _super = _createSuper(NodeKey2);
      function NodeKey2() {
        var _this;
        _classCallCheck(this, NodeKey2);
        for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
          args[_key] = arguments[_key];
        }
        _this = _super.call.apply(_super, [this].concat(args));
        _defineProperty(_assertThisInitialized(_this), "key", null);
        _defineProperty(_assertThisInitialized(_this), "genKey", function(onHandleNode) {
          if (!type) {
            if (_this._reactInternalFiber || _this._reactInternals) {
              type = "React";
            }
            if (_this.__v) {
              type = "Preact";
            }
          }
          switch (type) {
            case "Preact": {
              _this.key = getKeyByNode(_this.__v, onHandleNode);
              break;
            }
            case "React": {
              var fiberNode = _this._reactInternalFiber || _this._reactInternals;
              _this.key = getKeyByFiberNode(fiberNode, onHandleNode);
              break;
            }
          }
          return _this.key;
        });
        return _this;
      }
      _createClass(NodeKey2, [{
        key: "render",
        value: function render() {
          var _this$props = this.props, manualKey = _this$props.manualKey, children = _this$props.children, prefix = _this$props.prefix, onHandleNode = _this$props.onHandleNode;
          return _run(children, void 0, "".concat(prefix).concat(this.key || this.genKey(onHandleNode)));
        }
      }]);
      return NodeKey2;
    })(react.Component);
    _defineProperty(NodeKey, "defaultProps", {
      onHandleNode: void 0,
      manualKey: void 0,
      prefix: ""
    });
    exports.default = NodeKey;
  }
});

// node_modules/.pnpm/react-node-key@0.4.0_react@18.3.1/node_modules/react-node-key/index.js
var require_react_node_key = __commonJS({
  "node_modules/.pnpm/react-node-key@0.4.0_react@18.3.1/node_modules/react-node-key/index.js"(exports, module2) {
    "use strict";
    if (false) {
      module2.exports = null;
    } else {
      module2.exports = require_lib();
    }
  }
});

// node_modules/.pnpm/react-activation@0.13.4_react@18.3.1/node_modules/react-activation/lib/index.js
var require_lib2 = __commonJS({
  "node_modules/.pnpm/react-activation@0.13.4_react@18.3.1/node_modules/react-activation/lib/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    function _interopDefault(ex) {
      return ex && typeof ex === "object" && "default" in ex ? ex["default"] : ex;
    }
    var _flatten = _interopDefault(require_flatten());
    var _get = _interopDefault(require_get());
    var _run = _interopDefault(require_run());
    var _debounce = _interopDefault(require_debounce());
    var React21 = require("react");
    var React__default = _interopDefault(React21);
    var _isFunction = _interopDefault(require_isFunction());
    var _random = _interopDefault(require_random());
    var _EventBus = _interopDefault(require_EventBus());
    var _nextTick = _interopDefault(require_nextTick());
    var reactDom = require("react-dom");
    var _isString = _interopDefault(require_isString());
    var _isExist = _interopDefault(require_isExist());
    var _memoize = _interopDefault(require_memoize());
    var _isUndefined = _interopDefault(require_isUndefined());
    var _isObject = _interopDefault(require_isObject());
    var hoistStatics = _interopDefault(require_hoist_non_react_statics_cjs());
    var _value = _interopDefault(require_value());
    var _isArray = _interopDefault(require_isArray());
    var _globalThis = _interopDefault(require_globalThis());
    var NodeKey = _interopDefault(require_react_node_key());
    function _arrayLikeToArray(r, a) {
      (null == a || a > r.length) && (a = r.length);
      for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
      return n;
    }
    function _arrayWithHoles(r) {
      if (Array.isArray(r)) return r;
    }
    function _arrayWithoutHoles(r) {
      if (Array.isArray(r)) return _arrayLikeToArray(r);
    }
    function _assertThisInitialized(e) {
      if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return e;
    }
    function _callSuper(t, o, e) {
      return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e));
    }
    function _classCallCheck(a, n) {
      if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
    }
    function _defineProperties(e, r) {
      for (var t = 0; t < r.length; t++) {
        var o = r[t];
        o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _toPropertyKey(o.key), o);
      }
    }
    function _createClass(e, r, t) {
      return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
        writable: false
      }), e;
    }
    function _defineProperty(e, r, t) {
      return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
        value: t,
        enumerable: true,
        configurable: true,
        writable: true
      }) : e[r] = t, e;
    }
    function _extends4() {
      return _extends4 = Object.assign ? Object.assign.bind() : function(n) {
        for (var e = 1; e < arguments.length; e++) {
          var t = arguments[e];
          for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
        }
        return n;
      }, _extends4.apply(null, arguments);
    }
    function _getPrototypeOf(t) {
      return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t2) {
        return t2.__proto__ || Object.getPrototypeOf(t2);
      }, _getPrototypeOf(t);
    }
    function _inherits(t, e) {
      if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
      t.prototype = Object.create(e && e.prototype, {
        constructor: {
          value: t,
          writable: true,
          configurable: true
        }
      }), Object.defineProperty(t, "prototype", {
        writable: false
      }), e && _setPrototypeOf(t, e);
    }
    function _isNativeReflectConstruct() {
      try {
        var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
        }));
      } catch (t2) {
      }
      return (_isNativeReflectConstruct = function() {
        return !!t;
      })();
    }
    function _iterableToArray(r) {
      if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r);
    }
    function _iterableToArrayLimit(r, l) {
      var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
      if (null != t) {
        var e, n, i, u, a = [], f = true, o = false;
        try {
          if (i = (t = t.call(r)).next, 0 === l) {
            if (Object(t) !== t) return;
            f = false;
          } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = true) ;
        } catch (r2) {
          o = true, n = r2;
        } finally {
          try {
            if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return;
          } finally {
            if (o) throw n;
          }
        }
        return a;
      }
    }
    function _nonIterableRest() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    function _nonIterableSpread() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    function ownKeys(e, r) {
      var t = Object.keys(e);
      if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        r && (o = o.filter(function(r2) {
          return Object.getOwnPropertyDescriptor(e, r2).enumerable;
        })), t.push.apply(t, o);
      }
      return t;
    }
    function _objectSpread2(e) {
      for (var r = 1; r < arguments.length; r++) {
        var t = null != arguments[r] ? arguments[r] : {};
        r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
          _defineProperty(e, r2, t[r2]);
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
          Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
        });
      }
      return e;
    }
    function _objectWithoutProperties(e, t) {
      if (null == e) return {};
      var o, r, i = _objectWithoutPropertiesLoose2(e, t);
      if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
      }
      return i;
    }
    function _objectWithoutPropertiesLoose2(r, e) {
      if (null == r) return {};
      var t = {};
      for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
        if (-1 !== e.indexOf(n)) continue;
        t[n] = r[n];
      }
      return t;
    }
    function _possibleConstructorReturn(t, e) {
      if (e && ("object" == typeof e || "function" == typeof e)) return e;
      if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
      return _assertThisInitialized(t);
    }
    function _setPrototypeOf(t, e) {
      return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t2, e2) {
        return t2.__proto__ = e2, t2;
      }, _setPrototypeOf(t, e);
    }
    function _slicedToArray(r, e) {
      return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
    }
    function _toArray(r) {
      return _arrayWithHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableRest();
    }
    function _toConsumableArray(r) {
      return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread();
    }
    function _toPrimitive(t, r) {
      if ("object" != typeof t || !t) return t;
      var e = t[Symbol.toPrimitive];
      if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != typeof i) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === r ? String : Number)(t);
    }
    function _toPropertyKey(t) {
      var i = _toPrimitive(t, "string");
      return "symbol" == typeof i ? i : i + "";
    }
    function _unsupportedIterableToArray(r, a) {
      if (r) {
        if ("string" == typeof r) return _arrayLikeToArray(r, a);
        var t = {}.toString.call(r).slice(8, -1);
        return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
      }
    }
    var isRegExp = function isRegExp2(val) {
      return val instanceof RegExp;
    };
    var MAX_SIGNED_31_BIT_INT = 1073741823;
    function objectIs(x, y) {
    }
    function createEventEmitter(value) {
      var handlers = [];
      return {
        on: function on(handler) {
          handlers.push(handler);
        },
        off: function off(handler) {
          handlers = handlers.filter(function(h) {
            return h !== handler;
          });
        },
        get: function get() {
          return value;
        },
        set: function set(newValue, changedBits) {
          value = newValue;
          handlers.forEach(function(handler) {
            return handler(value, changedBits);
          });
        }
      };
    }
    function onlyChild(children) {
      return Array.isArray(children) ? children[0] : children;
    }
    function createReactContext(defaultValue, calculateChangedBits) {
      var contextProp = "__create-react-context-" + _random() + "__";
      var Provider = /* @__PURE__ */ (function(_Component) {
        function Provider2() {
          var _this;
          _classCallCheck(this, Provider2);
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _callSuper(this, Provider2, [].concat(args));
          _defineProperty(_this, "emitter", createEventEmitter(_this.props.value));
          return _this;
        }
        _inherits(Provider2, _Component);
        return _createClass(Provider2, [{
          key: "getChildContext",
          value: function getChildContext() {
            return _defineProperty({}, contextProp, this.emitter);
          }
        }, {
          key: "componentWillReceiveProps",
          value: function componentWillReceiveProps(nextProps) {
            if (this.props.value !== nextProps.value) {
              var oldValue = this.props.value;
              var newValue = nextProps.value;
              var changedBits;
              if (objectIs()) {
                changedBits = 0;
              } else {
                changedBits = typeof calculateChangedBits === "function" ? calculateChangedBits(oldValue, newValue) : MAX_SIGNED_31_BIT_INT;
                changedBits |= 0;
                if (changedBits !== 0) {
                  this.emitter.set(nextProps.value, changedBits);
                }
              }
            }
          }
        }, {
          key: "render",
          value: function render() {
            return this.props.children;
          }
        }]);
      })(React21.Component);
      var Consumer = /* @__PURE__ */ (function(_Component2) {
        function Consumer2() {
          var _this2;
          _classCallCheck(this, Consumer2);
          for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
            args[_key2] = arguments[_key2];
          }
          _this2 = _callSuper(this, Consumer2, [].concat(args));
          _defineProperty(_this2, "observedBits", void 0);
          _defineProperty(_this2, "state", {
            value: _this2.getValue()
          });
          _defineProperty(_this2, "onUpdate", function(newValue, changedBits) {
            var observedBits = _this2.observedBits | 0;
            if ((observedBits & changedBits) !== 0) {
              _this2.setState({
                value: _this2.getValue()
              });
            }
          });
          return _this2;
        }
        _inherits(Consumer2, _Component2);
        return _createClass(Consumer2, [{
          key: "componentWillReceiveProps",
          value: function componentWillReceiveProps(nextProps) {
            var observedBits = nextProps.observedBits;
            this.observedBits = observedBits === void 0 || observedBits === null ? MAX_SIGNED_31_BIT_INT : observedBits;
          }
        }, {
          key: "componentDidMount",
          value: function componentDidMount() {
            if (this.context[contextProp]) {
              this.context[contextProp].on(this.onUpdate);
            }
            var observedBits = this.props.observedBits;
            this.observedBits = observedBits === void 0 || observedBits === null ? MAX_SIGNED_31_BIT_INT : observedBits;
          }
        }, {
          key: "componentWillUnmount",
          value: function componentWillUnmount() {
            if (this.context[contextProp]) {
              this.context[contextProp].off(this.onUpdate);
            }
          }
        }, {
          key: "getValue",
          value: function getValue() {
            if (this.context[contextProp]) {
              return this.context[contextProp].get();
            } else {
              return defaultValue;
            }
          }
        }, {
          key: "render",
          value: function render() {
            return onlyChild(this.props.children)(this.state.value);
          }
        }]);
      })(React21.Component);
      return {
        Provider,
        Consumer
      };
    }
    var createReactContext$1 = React__default.createContext || createReactContext;
    var aliveScopeContext = createReactContext$1();
    var AliveScopeProvider = aliveScopeContext.Provider;
    var AliveScopeConsumer = aliveScopeContext.Consumer;
    var aliveNodeContext = createReactContext$1();
    var AliveNodeProvider = aliveNodeContext.Provider;
    var AliveNodeConsumer = aliveNodeContext.Consumer;
    var eventBus = new _EventBus();
    var FakeScopeProvider = /* @__PURE__ */ (function(_Component) {
      function FakeScopeProvider2(props) {
        var _this;
        _classCallCheck(this, FakeScopeProvider2);
        _this = _callSuper(this, FakeScopeProvider2, [props]);
        FakeScopeProvider2.currentContextValue = props.value;
        return _this;
      }
      _inherits(FakeScopeProvider2, _Component);
      return _createClass(FakeScopeProvider2, [{
        key: "shouldComponentUpdate",
        value: function shouldComponentUpdate(nextProps) {
          if (nextProps.value !== this.props.value) {
            FakeScopeProvider2.currentContextValue = nextProps.value;
            eventBus.emit("update", nextProps.value);
          }
          return nextProps.children !== this.props.children || nextProps.value !== this.props.value;
        }
      }, {
        key: "render",
        value: function render() {
          var children = this.props.children;
          return children;
        }
      }]);
    })(React21.Component);
    _defineProperty(FakeScopeProvider, "eventBus", eventBus);
    _defineProperty(FakeScopeProvider, "currentContextValue", void 0);
    var FakeScopeConsumer = /* @__PURE__ */ (function(_PureComponent) {
      function FakeScopeConsumer2(props) {
        var _this2;
        _classCallCheck(this, FakeScopeConsumer2);
        _this2 = _callSuper(this, FakeScopeConsumer2, [props]);
        _defineProperty(_this2, "state", {
          context: FakeScopeProvider.currentContextValue
        });
        _defineProperty(_this2, "updateListener", _debounce(function(nextContextValue) {
          _this2.setState({
            context: nextContextValue
          });
        }));
        eventBus.on("update", _this2.updateListener);
        return _this2;
      }
      _inherits(FakeScopeConsumer2, _PureComponent);
      return _createClass(FakeScopeConsumer2, [{
        key: "componentWillUnmount",
        value: function componentWillUnmount() {
          eventBus.off("update", this.updateListener);
        }
      }, {
        key: "render",
        value: function render() {
          var children = this.props.children;
          var context = this.state.context;
          return _run(children, void 0, context);
        }
      }]);
    })(React21.PureComponent);
    var _excluded4 = ["children"];
    var _filehash = "qj9A";
    var useScopeContext = function useScopeContext2() {
      if (!_isFunction(React21.useContext)) {
        return {};
      }
      var scopeReactContext = React21.useContext(aliveScopeContext);
      if (scopeReactContext) {
        return scopeReactContext;
      }
      var _useState = React21.useState(FakeScopeProvider.currentContextValue), _useState2 = _slicedToArray(_useState, 2), context = _useState2[0], setContext = _useState2[1];
      React21.useEffect(function() {
        var updateListener = _debounce(setContext);
        eventBus.on("update", updateListener);
        return function() {
          return eventBus.off("update", updateListener);
        };
      }, []);
      return context;
    };
    var AliveScopeProvider$1 = function AliveScopeProvider$12(_ref) {
      var children = _ref.children, props = _objectWithoutProperties(_ref, _excluded4);
      return /* @__PURE__ */ React__default.createElement(AliveScopeProvider, _extends4({}, props, {
        _nk: "".concat(_filehash, "11")
      }), /* @__PURE__ */ React__default.createElement(FakeScopeProvider, _extends4({}, props, {
        _nk: "".concat(_filehash, "21")
      }), children));
    };
    var AliveScopeConsumer$1 = function AliveScopeConsumer$12(_ref2) {
      var children = _ref2.children;
      return /* @__PURE__ */ React__default.createElement(AliveScopeConsumer, {
        _nk: "".concat(_filehash, "31")
      }, function(reactContext) {
        return !!reactContext ? _run(children, void 0, reactContext) : /* @__PURE__ */ React__default.createElement(FakeScopeConsumer, {
          _nk: "".concat(_filehash, "41")
        }, children);
      });
    };
    var _filehash$1 = "Leb+";
    var Suspender = /* @__PURE__ */ (function(_Component) {
      function Suspender2() {
        var _this;
        _classCallCheck(this, Suspender2);
        for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
          args[_key] = arguments[_key];
        }
        _this = _callSuper(this, Suspender2, [].concat(args));
        _defineProperty(_this, "promiseCache", {});
        return _this;
      }
      _inherits(Suspender2, _Component);
      return _createClass(Suspender2, [{
        key: "render",
        value: function render() {
          var _this$props = this.props, freeze = _this$props.freeze, children = _this$props.children;
          var promiseCache = this.promiseCache;
          if (freeze && !promiseCache.promise) {
            promiseCache.promise = new Promise(function(resolve) {
              promiseCache.resolve = resolve;
            });
            throw promiseCache.promise;
          } else if (freeze) {
            throw promiseCache.promise;
          } else if (promiseCache.promise) {
            promiseCache.resolve();
            promiseCache.promise = void 0;
          }
          return /* @__PURE__ */ React__default.createElement(React21.Fragment, null, children);
        }
      }]);
    })(React21.Component);
    function Freeze(_ref) {
      var freeze = _ref.freeze, children = _ref.children, _ref$placeholder = _ref.placeholder, placeholder = _ref$placeholder === void 0 ? null : _ref$placeholder;
      return /* @__PURE__ */ React__default.createElement(React21.Suspense, {
        fallback: placeholder,
        _nk: "".concat(_filehash$1, "11")
      }, /* @__PURE__ */ React__default.createElement(Suspender, {
        freeze,
        _nk: "".concat(_filehash$1, "21")
      }, children));
    }
    var fixedContext = [];
    var updateListenerCache = /* @__PURE__ */ new Map();
    var eventBus$1 = new _EventBus();
    var fixContext = _memoize(function(ctx) {
      if (!_isExist(ctx)) {
        return;
      }
      if ([aliveScopeContext, aliveNodeContext].includes(ctx)) {
        return;
      }
      if (!_isExist(ctx.Consumer)) {
        var Consumer = function Consumer2(_ref) {
          var children = _ref.children;
          var ctxValue = _run(React21.useContext, void 0, ctx);
          return /* @__PURE__ */ React__default.createElement(React21.Fragment, null, _run(children, void 0, ctxValue));
        };
        ctx.Consumer = Consumer;
      }
      fixedContext.push(ctx);
      setTimeout(function() {
        return eventBus$1.emit("update");
      });
    });
    var createContext3 = function createContext4(defaultValue, calculateChangedBits) {
      var ctx = createReactContext$1(defaultValue, calculateChangedBits);
      fixContext(ctx);
      return ctx;
    };
    var tryFixCtx = _memoize(function(type) {
      var ctx = _get(type, "_context") || _get(type, "context");
      if (_get(ctx, "$$typeof") === _get(aliveScopeContext, "$$typeof")) {
        fixContext(ctx);
      }
    });
    var override = function override2(configs) {
      configs.forEach(function(_ref2) {
        var _ref3 = _toArray(_ref2), host = _ref3[0], methods = _ref3.slice(1);
        methods.forEach(function(method) {
          if (!_isFunction(_get(host, method)) || _get(host, [method, "_overridden"])) {
            return;
          }
          var originMethod = host[method].bind(host);
          host[method] = function(type) {
            if (!_isString(type)) {
              tryFixCtx(type);
            }
            for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
              args[_key - 1] = arguments[_key];
            }
            return originMethod.apply(void 0, [type].concat(args));
          };
          host[method]._overridden = true;
        });
      });
    };
    var autoFixContext = function autoFixContext2() {
      try {
        for (var _len2 = arguments.length, configs = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
          configs[_key2] = arguments[_key2];
        }
        override(configs);
      } catch (err) {
        console.warn("activation override failed:", err);
      }
    };
    autoFixContext([React__default, "createElement"]);
    var _filehash$2 = "lqEk";
    var ProviderBridge = /* @__PURE__ */ (function(_PureComponent) {
      function ProviderBridge2(props) {
        var _this;
        _classCallCheck(this, ProviderBridge2);
        _this = _callSuper(this, ProviderBridge2, [props]);
        _defineProperty(_this, "unmount", null);
        var ctxValues = props.value;
        if (ctxValues.length === 0) {
          _this.state = {
            ctxValue: null
          };
          return _possibleConstructorReturn(_this);
        }
        var _ctxValues = _slicedToArray(ctxValues, 1), _ctxValues$ = _ctxValues[0], ctx = _ctxValues$.ctx, value = _ctxValues$.value, onUpdate = _ctxValues$.onUpdate;
        _this.state = {
          ctxValue: value
        };
        _this.unmount = onUpdate(function(value2) {
          _this.setState({
            ctxValue: value2
          });
        });
        return _this;
      }
      _inherits(ProviderBridge2, _PureComponent);
      return _createClass(ProviderBridge2, [{
        key: "componentWillUnmount",
        value: function componentWillUnmount() {
          _run(this.unmount);
        }
        // componentDidCatch(error) {
        //   console.error('ProviderBridge Error', error)
        // }
      }, {
        key: "render",
        value: function render() {
          var _this$props = this.props, propCtxValues = _this$props.value, children = _this$props.children;
          var ctxValues = propCtxValues.filter(Boolean);
          if (ctxValues.length === 0) {
            return children;
          }
          var ctxValue = this.state.ctxValue;
          var _ctxValues2 = _toArray(ctxValues), ctx = _ctxValues2[0].ctx, restValues = _ctxValues2.slice(1);
          var Provider = ctx.Provider;
          var nextChildren = !_isUndefined(ctxValue) ? /* @__PURE__ */ React__default.createElement(Provider, {
            value: ctxValue,
            _nk: "".concat(_filehash$2, "11")
          }, children) : children;
          return restValues.length > 0 ? /* @__PURE__ */ React__default.createElement(ProviderBridge2, {
            value: restValues,
            _nk: "".concat(_filehash$2, "21")
          }, nextChildren) : nextChildren;
        }
      }]);
    })(React21.PureComponent);
    var ConsumerWrapper = /* @__PURE__ */ (function(_Component) {
      function ConsumerWrapper2(props) {
        var _this;
        _classCallCheck(this, ConsumerWrapper2);
        _this = _callSuper(this, ConsumerWrapper2, [props]);
        _defineProperty(_this, "updateListener", null);
        _defineProperty(_this, "ctxInfo", null);
        var value = props.value, ctx = props.ctx, id = props.id;
        if (_isUndefined(value)) {
          return _possibleConstructorReturn(_this);
        }
        _this.updateListener = _get(updateListenerCache.get(ctx), id, /* @__PURE__ */ new Map());
        _run(_this.updateListener, "forEach", function(fn) {
          return fn(value);
        });
        _this.ctxInfo = {
          ctx,
          value,
          // 注册上下文更新的监听，保证上下文更新时 Keeper 中 ProviderBridge 内容的同步
          onUpdate: function onUpdate(updator) {
            _this.updateListener.set(updator, updator);
            return function() {
              return _this.updateListener["delete"](updator);
            };
          }
        };
        return _this;
      }
      _inherits(ConsumerWrapper2, _Component);
      return _createClass(ConsumerWrapper2, [{
        key: "componentWillUnmount",
        value: function componentWillUnmount() {
          var _this$props = this.props, value = _this$props.value, ctx = _this$props.ctx, id = _this$props.id;
          if (_isUndefined(value)) {
            return;
          }
          updateListenerCache.set(ctx, _objectSpread2(_objectSpread2({}, _get(updateListenerCache.get(ctx), void 0, {})), {}, _defineProperty({}, id, this.updateListener)));
        }
        // 利用 shouldComponentUpdate 尽早将上下文更新的咨询通知到对应 Keeper 中 ProviderBridge
        // TODO: 改用 componentWillReceiveProps 更早地进行更新，需注意与 getDerivedStateFromProps 新生命周期的兼容及可能存在的死循环问题
      }, {
        key: "shouldComponentUpdate",
        value: function shouldComponentUpdate(_ref) {
          var value = _ref.value;
          var prevValue = this.props.value;
          var shouldUpdate = prevValue !== value;
          if (shouldUpdate) {
            _run(this.updateListener, "forEach", function(fn) {
              return fn(value);
            });
          }
          return true;
        }
      }, {
        key: "render",
        value: function render() {
          var _this2 = this;
          var _this$props2 = this.props, value = _this$props2.value, renderWrapper = _this$props2.renderWrapper, renderContent = _this$props2.renderContent, id = _this$props2.id;
          return renderWrapper(function(ctx$$) {
            return renderContent(_isUndefined(value) ? ctx$$ : [].concat(_toConsumableArray(ctx$$), [_this2.ctxInfo]));
          });
        }
      }]);
    })(React21.Component);
    var _filehash$3 = "SsUr";
    var fixedContextSnapshot = {};
    var RecursiveConsumerBridge = /* @__PURE__ */ (function(_PureComponent) {
      function RecursiveConsumerBridge2(props) {
        var _this;
        _classCallCheck(this, RecursiveConsumerBridge2);
        _this = _callSuper(this, RecursiveConsumerBridge2, [props]);
        _defineProperty(_this, "renderWrapper", function(renderChildren) {
          var id = _this.props.id;
          var renderWrapper = fixedContextSnapshot[id].reduce(function(render, ctx) {
            var Consumer = ctx.Consumer;
            var renderWrapper2 = function renderWrapper3(renderContent) {
              return /* @__PURE__ */ React__default.createElement(Consumer, {
                _nk: "".concat(_filehash$3, "11")
              }, function(value) {
                return /* @__PURE__ */ React__default.createElement(ConsumerWrapper, {
                  value,
                  ctx,
                  renderWrapper: render,
                  renderContent,
                  id,
                  _nk: "".concat(_filehash$3, "21")
                });
              });
            };
            return renderWrapper2;
          }, function(renderContent) {
            return renderContent([]);
          });
          return renderWrapper(renderChildren);
        });
        var _id = props.id;
        if (!fixedContextSnapshot[_id]) {
          fixedContextSnapshot[_id] = _toConsumableArray(fixedContext).filter(function(ctx) {
            return _isExist(ctx.Consumer);
          });
        }
        return _this;
      }
      _inherits(RecursiveConsumerBridge2, _PureComponent);
      return _createClass(RecursiveConsumerBridge2, [{
        key: "render",
        value: function render() {
          var renderChildren = this.props.children;
          return this.renderWrapper(renderChildren);
        }
      }]);
    })(React21.PureComponent);
    var _filehash$4 = "46lG";
    var isSupported = _isFunction(React21.lazy) && !_isUndefined(React21.Suspense);
    var SusNotSupported = function SusNotSupported2(_ref) {
      var children = _ref.children;
      return _run(children);
    };
    var Lazy = isSupported ? /* @__PURE__ */ React21.lazy(function() {
      return new Promise(function() {
        return null;
      });
    }) : function() {
      return null;
    };
    var FallbackListener = /* @__PURE__ */ (function(_Component) {
      function FallbackListener2() {
        _classCallCheck(this, FallbackListener2);
        return _callSuper(this, FallbackListener2, arguments);
      }
      _inherits(FallbackListener2, _Component);
      return _createClass(FallbackListener2, [{
        key: "componentDidMount",
        value: function componentDidMount() {
          _run(this.props, "onStart");
        }
      }, {
        key: "componentWillUnmount",
        value: function componentWillUnmount() {
          _run(this.props, "onEnd");
        }
      }, {
        key: "render",
        value: function render() {
          return null;
        }
      }]);
    })(React21.Component);
    function SuspenseBridge(_ref2) {
      var children = _ref2.children, sus$$ = _ref2.sus$$;
      return (
        // 捕获 Keeper 内部可能存在的 lazy，并触发对应 KeepAlive 位置上的 LazyBridge
        /* @__PURE__ */ React__default.createElement(React21.Suspense, {
          fallback: /* @__PURE__ */ React__default.createElement(FallbackListener, {
            onStart: sus$$.onSuspenseStart,
            onEnd: sus$$.onSuspenseEnd,
            _nk: "".concat(_filehash$4, "21")
          }),
          _nk: "".concat(_filehash$4, "11")
        }, children)
      );
    }
    var LazyBridge = isSupported ? /* @__PURE__ */ (function(_Component2) {
      function LazyBridge2() {
        var _this;
        _classCallCheck(this, LazyBridge2);
        for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
          args[_key] = arguments[_key];
        }
        _this = _callSuper(this, LazyBridge2, [].concat(args));
        _defineProperty(_this, "state", {
          suspense: false
        });
        _defineProperty(_this, "onSuspenseStart", function() {
          _this.setState({
            suspense: true
          });
        });
        _defineProperty(_this, "onSuspenseEnd", function() {
          _this.setState({
            suspense: false
          });
        });
        _defineProperty(_this, "sus$$", {
          onSuspenseStart: _this.onSuspenseStart,
          onSuspenseEnd: _this.onSuspenseEnd
        });
        return _this;
      }
      _inherits(LazyBridge2, _Component2);
      return _createClass(LazyBridge2, [{
        key: "render",
        value: function render() {
          var children = this.props.children;
          return /* @__PURE__ */ React__default.createElement(React21.Fragment, null, _run(children, void 0, this.sus$$), this.state.suspense && /* @__PURE__ */ React__default.createElement(Lazy, {
            _nk: "".concat(_filehash$4, "31")
          }));
        }
      }]);
    })(React21.Component) : SusNotSupported;
    var SuspenseBridge$1 = isSupported ? SuspenseBridge : SusNotSupported;
    var ErrorBoundaryBridge = /* @__PURE__ */ (function(_Component) {
      function ErrorBoundaryBridge2() {
        _classCallCheck(this, ErrorBoundaryBridge2);
        return _callSuper(this, ErrorBoundaryBridge2, arguments);
      }
      _inherits(ErrorBoundaryBridge2, _Component);
      return _createClass(ErrorBoundaryBridge2, [{
        key: "componentDidCatch",
        value: function componentDidCatch(error) {
          var throwError = this.props.error$$;
          _run(throwError, void 0, error, function() {
            _run(throwError, void 0, null);
          });
        }
      }, {
        key: "render",
        value: function render() {
          return this.props.children;
        }
      }]);
    })(React21.Component);
    _defineProperty(ErrorBoundaryBridge, "getDerivedStateFromError", function() {
      return null;
    });
    var ErrorThrower = /* @__PURE__ */ (function(_Component2) {
      function ErrorThrower2() {
        var _this;
        _classCallCheck(this, ErrorThrower2);
        for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
          args[_key] = arguments[_key];
        }
        _this = _callSuper(this, ErrorThrower2, [].concat(args));
        _defineProperty(_this, "state", {
          error: null
        });
        _defineProperty(_this, "throwError", function(error, cb) {
          return _this.setState({
            error
          }, cb);
        });
        return _this;
      }
      _inherits(ErrorThrower2, _Component2);
      return _createClass(ErrorThrower2, [{
        key: "render",
        value: function render() {
          if (this.state.error) {
            throw this.state.error;
          }
          return _run(this.props.children, void 0, this.throwError);
        }
      }]);
    })(React21.Component);
    var _filehash$5 = "lajT";
    function Bridge(_ref) {
      var id = _ref.id, children = _ref.children, bridgeProps = _ref.bridgeProps;
      var sus$$ = bridgeProps.sus$$, ctx$$ = bridgeProps.ctx$$, error$$ = bridgeProps.error$$;
      return (
        /* 由内向外透传 componentDidCatch 捕获的 error */
        /* @__PURE__ */ React__default.createElement(ErrorBoundaryBridge, {
          error$$,
          _nk: "".concat(_filehash$5, "11")
        }, /* @__PURE__ */ React__default.createElement(SuspenseBridge$1, {
          sus$$,
          _nk: "".concat(_filehash$5, "21")
        }, /* @__PURE__ */ React__default.createElement(ProviderBridge, {
          id,
          value: ctx$$,
          _nk: "".concat(_filehash$5, "31")
        }, children)))
      );
    }
    function Acceptor(_ref2) {
      var id = _ref2.id, children = _ref2.children;
      return (
        /* 由内向外透传 componentDidCatch 捕获的 error */
        /* @__PURE__ */ React__default.createElement(ErrorThrower, {
          _nk: "".concat(_filehash$5, "41")
        }, function(error$$) {
          return (
            /* 由内向外透传 lazy 行为 */
            /* @__PURE__ */ React__default.createElement(LazyBridge, {
              _nk: "".concat(_filehash$5, "51")
            }, function(sus$$) {
              return (
                /* 由外向内透传可能被捕获的 Provider 数据 */
                /* @__PURE__ */ React__default.createElement(RecursiveConsumerBridge, {
                  id,
                  _nk: "".concat(_filehash$5, "61")
                }, function(ctx$$) {
                  return _run(children, void 0, {
                    bridgeProps: {
                      sus$$,
                      ctx$$,
                      error$$
                    }
                  });
                })
              );
            })
          );
        })
      );
    }
    var _excluded$1 = ["forwardedRef"];
    var _filehash$6 = "XKTv";
    var LIFECYCLE_ACTIVATE = "componentDidActivate";
    var LIFECYCLE_UNACTIVATE = "componentWillUnactivate";
    var withActivation = function withActivation2(WrappedComponent) {
      var HOC = /* @__PURE__ */ (function(_Component) {
        function HOC2() {
          var _this;
          _classCallCheck(this, HOC2);
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _callSuper(this, HOC2, [].concat(args));
          _defineProperty(_this, "drop", null);
          return _this;
        }
        _inherits(HOC2, _Component);
        return _createClass(HOC2, [{
          key: "componentWillUnmount",
          value: function componentWillUnmount() {
            _run(this.drop);
          }
        }, {
          key: "render",
          value: function render() {
            var _this2 = this;
            var _this$props = this.props, forwardedRef = _this$props.forwardedRef, props = _objectWithoutProperties(_this$props, _excluded$1);
            return /* @__PURE__ */ React__default.createElement(AliveNodeConsumer, {
              _nk: "".concat(_filehash$6, "11")
            }, function() {
              var _ref = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, attach = _ref.attach;
              return /* @__PURE__ */ React__default.createElement(WrappedComponent, _extends4({
                ref: function ref(_ref2) {
                  if ([LIFECYCLE_ACTIVATE, LIFECYCLE_UNACTIVATE].every(function(lifecycleName) {
                    return !_isFunction(_get(_ref2, lifecycleName));
                  })) {
                    return;
                  }
                  _this2.drop = _run(attach, void 0, _ref2);
                  if (_isUndefined(forwardedRef)) {
                    return;
                  }
                  if (_isObject(forwardedRef) && "current" in forwardedRef) {
                    forwardedRef.current = _ref2;
                    return;
                  }
                  _run(forwardedRef, void 0, _ref2);
                }
              }, props, {
                _nk: "".concat(_filehash$6, "21")
              }));
            });
          }
        }]);
      })(React21.Component);
      if (_isFunction(WrappedComponent.prototype.componentDidMount)) {
        WrappedComponent.prototype._componentDidMount = WrappedComponent.prototype.componentDidMount;
        WrappedComponent.prototype.componentDidMount = function componentDidMount() {
          var _this3 = this;
          _nextTick(function() {
            return WrappedComponent.prototype._componentDidMount.call(_this3);
          });
        };
      }
      if (_isFunction(React21.forwardRef)) {
        var ForwardedRefHOC = /* @__PURE__ */ React21.forwardRef(function(props, ref) {
          return /* @__PURE__ */ React__default.createElement(HOC, _extends4({}, props, {
            forwardedRef: ref,
            _nk: "".concat(_filehash$6, "31")
          }));
        });
        return hoistStatics(ForwardedRefHOC, WrappedComponent);
      } else {
        return hoistStatics(HOC, WrappedComponent);
      }
    };
    var useActivation = function useActivation2(funcName, func) {
      if ([React21.useRef, React21.useContext, React21.useEffect].some(function(fn) {
        return !_isFunction(fn);
      })) {
        return;
      }
      var ctxValue = React21.useContext(aliveNodeContext);
      if (!ctxValue) {
        return;
      }
      var _useRef = React21.useRef({}), ref = _useRef.current;
      var attach = ctxValue.attach;
      ref[funcName] = func;
      ref.drop = attach(ref);
      React21.useEffect(function() {
        return function() {
          return _run(ref.drop);
        };
      }, []);
    };
    var useActivate5 = useActivation.bind(null, LIFECYCLE_ACTIVATE);
    var useUnactivate4 = useActivation.bind(null, LIFECYCLE_UNACTIVATE);
    var _excluded$2 = ["id", "autoFreeze", "contentProps"];
    var _filehash$7 = "bNyU";
    var Freeze$1 = !!React21.Suspense ? Freeze : function(_ref) {
      var children = _ref.children;
      return children;
    };
    var Keeper = /* @__PURE__ */ (function(_PureComponent) {
      function Keeper2(props) {
        var _this;
        _classCallCheck(this, Keeper2);
        for (var _len = arguments.length, rest = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
          rest[_key - 1] = arguments[_key];
        }
        _this = _callSuper(this, Keeper2, [props].concat(rest));
        _defineProperty(_this, "eventBus", new _EventBus());
        _defineProperty(_this, "listeners", /* @__PURE__ */ new Map());
        _defineProperty(_this, "wrapper", null);
        _defineProperty(_this, "cache", void 0);
        _defineProperty(_this, "unmounted", false);
        _defineProperty(_this, "safeSetState", function(nextState, callback) {
          if (_this.unmounted) {
            return;
          }
          _this.setState(nextState, callback);
        });
        _defineProperty(_this, "freezeTimeout", null);
        _defineProperty(_this, "attach", function(ref) {
          var listeners = _this.listeners;
          if (!ref) {
            return function() {
              return null;
            };
          }
          if (ref.isKeepAlive) {
            _nextTick(function() {
              var _this$props = _this.props, id = _this$props.id, store = _this$props.store;
              var cache = store.get(id);
              cache.aliveNodesId = new Set([].concat(_toConsumableArray(cache.aliveNodesId), [ref.id]));
            });
          }
          listeners.set(ref, _defineProperty(_defineProperty({}, LIFECYCLE_ACTIVATE, function() {
            return _run(ref, LIFECYCLE_ACTIVATE);
          }), LIFECYCLE_UNACTIVATE, function() {
            return _run(ref, LIFECYCLE_UNACTIVATE);
          }));
          return function() {
            listeners["delete"](ref);
          };
        });
        _defineProperty(_this, "contextValue", {
          id: _this.props.id,
          attach: _this.attach
        });
        _defineProperty(_this, "drop", function() {
          var _ref2 = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, _ref2$delay = _ref2.delay, delay = _ref2$delay === void 0 ? 1200 : _ref2$delay, _ref2$refreshIfDropFa = _ref2.refreshIfDropFailed, refreshIfDropFailed = _ref2$refreshIfDropFa === void 0 ? true : _ref2$refreshIfDropFa;
          return new Promise(function(resolve) {
            var timeout;
            var _this$props2 = _this.props, scope = _this$props2.scope, id = _this$props2.id;
            var _drop = function drop() {
              clearTimeout(timeout);
              _this.eventBus.off(LIFECYCLE_UNACTIVATE, _drop);
              _this.cache.willDrop = true;
              scope.nodes["delete"](id);
              scope.helpers = _objectSpread2({}, scope.helpers);
              scope.smartForceUpdate(function() {
                return resolve(true);
              });
            };
            var canDrop = _get(_this.cache, "cached") || _get(_this.cache, "willDrop");
            if (!canDrop) {
              _this.eventBus.on(LIFECYCLE_UNACTIVATE, _drop);
              timeout = setTimeout(function() {
                _this.eventBus.off(LIFECYCLE_UNACTIVATE, _drop);
                if (refreshIfDropFailed) {
                  _this.refresh().then(function(result) {
                    return resolve(result);
                  });
                } else {
                  resolve(false);
                }
              }, delay);
              return;
            }
            _drop();
          });
        });
        _defineProperty(_this, "refresh", function() {
          return new Promise(function(resolve) {
            var canRefresh = !_get(_this.cache, "cached");
            if (!canRefresh) {
              resolve(false);
            }
            _this.safeSetState({
              key: Math.random()
            }, function() {
              return resolve(true);
            });
          });
        });
        _this.state = {
          children: props.children,
          bridgeProps: props.bridgeProps,
          key: Math.random(),
          freeze: false
        };
        return _this;
      }
      _inherits(Keeper2, _PureComponent);
      return _createClass(Keeper2, [{
        key: "componentDidMount",
        value: function componentDidMount() {
          var _this2 = this;
          var _this$props3 = this.props, store = _this$props3.store, id = _this$props3.id;
          var listeners = this.listeners;
          var node = this.wrapper;
          if (store.has(id)) {
            return;
          }
          var nodes;
          try {
            nodes = _toConsumableArray(node.children);
          } catch (e) {
            nodes = [node.children];
          }
          this.cache = _defineProperty(_defineProperty({
            listeners,
            aliveNodesId: [],
            inited: false,
            cached: false,
            wrapper: node,
            nodes
          }, LIFECYCLE_ACTIVATE, function() {
            return _this2[LIFECYCLE_ACTIVATE]();
          }), LIFECYCLE_UNACTIVATE, function() {
            return _this2[LIFECYCLE_UNACTIVATE]();
          });
          store.set(id, this.cache);
        }
      }, {
        key: "componentWillUnmount",
        value: function componentWillUnmount() {
          var _this$props4 = this.props, store = _this$props4.store, keepers = _this$props4.keepers, id = _this$props4.id;
          try {
            var cache = store.get(id);
            cache.nodes.forEach(function(node) {
              cache.wrapper.appendChild(node);
            });
          } catch (error) {
          }
          store["delete"](id);
          keepers["delete"](id);
          this.unmounted = true;
        }
      }, {
        key: LIFECYCLE_ACTIVATE,
        value: function value() {
          clearTimeout(this.freezeTimeout);
          this.safeSetState({
            freeze: false
          });
          this.eventBus.emit(LIFECYCLE_ACTIVATE);
          this.listeners.forEach(function(listener) {
            return _run(listener, [LIFECYCLE_ACTIVATE]);
          });
        }
      }, {
        key: LIFECYCLE_UNACTIVATE,
        value: function value() {
          var _this3 = this;
          this.eventBus.emit(LIFECYCLE_UNACTIVATE);
          var listeners = _toConsumableArray(this.listeners);
          listeners.reverse().forEach(function(_ref3) {
            var _ref4 = _slicedToArray(_ref3, 2), listener = _ref4[1];
            return _run(listener, [LIFECYCLE_UNACTIVATE]);
          });
          clearTimeout(this.freezeTimeout);
          this.freezeTimeout = setTimeout(function() {
            reactDom.flushSync(function() {
              _this3.safeSetState({
                freeze: true
              });
            });
          }, 1e3);
        }
      }, {
        key: "render",
        value: function render() {
          var _this4 = this;
          var _this$props5 = this.props, id = _this$props5.id, _this$props5$autoFree = _this$props5.autoFreeze, autoFreeze = _this$props5$autoFree === void 0 ? true : _this$props5$autoFree, _this$props5$contentP = _this$props5.contentProps, contentProps = _this$props5$contentP === void 0 ? {} : _this$props5$contentP, props = _objectWithoutProperties(_this$props5, _excluded$2);
          var _this$state = this.state, children = _this$state.children, bridgeProps = _this$state.bridgeProps, key = _this$state.key, freeze = _this$state.freeze;
          return /* @__PURE__ */ React__default.createElement(Freeze$1, {
            freeze: autoFreeze && freeze,
            _nk: "".concat(_filehash$7, "11")
          }, /* @__PURE__ */ React__default.createElement("div", {
            ref: function ref(node) {
              _this4.wrapper = node;
            },
            _nk: "".concat(_filehash$7, "21")
          }, /* @__PURE__ */ React__default.createElement("div", _extends4({}, contentProps, {
            key: "keeper-container",
            className: "ka-content ".concat(contentProps.className || "")
          }), /* @__PURE__ */ React__default.createElement(Bridge, {
            id,
            bridgeProps,
            _nk: "".concat(_filehash$7, "31")
          }, /* @__PURE__ */ React__default.createElement(AliveNodeProvider, {
            value: this.contextValue,
            _nk: "".concat(_filehash$7, "41")
          }, React__default.Children.map(children, function(child, idx) {
            return /* @__PURE__ */ React__default.cloneElement(child, {
              key: "".concat(child.key || "", ":").concat(key, ":").concat(idx)
            });
          }))))));
        }
      }]);
    })(React21.PureComponent);
    var _excluded$3 = ["children"];
    var _filehash$8 = "UVSV";
    var HANDLE_TYPE_DROP = "drop";
    var HANDLE_TYPE_REFRESH = "refresh";
    var AliveScope2 = /* @__PURE__ */ (function(_Component) {
      function AliveScope3() {
        var _this;
        _classCallCheck(this, AliveScope3);
        for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
          args[_key] = arguments[_key];
        }
        _this = _callSuper(this, AliveScope3, [].concat(args));
        _defineProperty(_this, "store", /* @__PURE__ */ new Map());
        _defineProperty(_this, "nodes", /* @__PURE__ */ new Map());
        _defineProperty(_this, "keepers", /* @__PURE__ */ new Map());
        _defineProperty(_this, "debouncedForceUpdate", _debounce(function(cb) {
          return _this.forceUpdate(cb);
        }));
        _defineProperty(_this, "updateCallbackList", []);
        _defineProperty(_this, "smartForceUpdate", function(cb) {
          _this.updateCallbackList.push(cb);
          _this.debouncedForceUpdate(function() {
            _this.updateCallbackList.forEach(function(cb2) {
              return _run(cb2);
            });
            _this.updateCallbackList = [];
          });
        });
        _defineProperty(_this, "update", function(id, params) {
          return new Promise(function(resolve) {
            var keeper = _this.keepers.get(id);
            var isNew = !keeper;
            var now = Date.now();
            var node = _this.nodes.get(id) || null;
            _this.nodes.set(id, _objectSpread2(_objectSpread2({
              id,
              createTime: now,
              updateTime: now
            }, node), params));
            if (isNew) {
              _this.helpers = _objectSpread2({}, _this.helpers);
              _this.forceUpdate(resolve);
            } else {
              var children = params.children, bridgeProps = params.bridgeProps;
              keeper.setState({
                children,
                bridgeProps
              }, resolve);
            }
          });
        });
        _defineProperty(_this, "keep", function(id, params) {
          return new Promise(function(resolve) {
            _this.update(id, _objectSpread2({
              id
            }, params)).then(function() {
              resolve(_this.store.get(id));
            });
          });
        });
        _defineProperty(_this, "getCachingNodesByName", function(name) {
          return _this.getCachingNodes().filter(function(node) {
            return isRegExp(name) ? name.test(node.name) : node.name === name;
          });
        });
        _defineProperty(_this, "getScopeIds", function(ids) {
          var _getCachingNodesId = function getCachingNodesId(id) {
            var aliveNodesId = _get(_this.getCache(id), "aliveNodesId", []);
            if (aliveNodesId.size > 0) {
              return [id, _toConsumableArray(aliveNodesId).map(_getCachingNodesId)];
            }
            return [id].concat(_toConsumableArray(aliveNodesId));
          };
          return _flatten(ids.map(function(id) {
            return _getCachingNodesId(id);
          }));
        });
        _defineProperty(_this, "dropById", function(id) {
          var _this2;
          for (var _len2 = arguments.length, rest = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
            rest[_key2 - 1] = arguments[_key2];
          }
          return (_this2 = _this).handleNodes.apply(_this2, [[id], HANDLE_TYPE_DROP].concat(rest));
        });
        _defineProperty(_this, "dropScopeByIds", function(ids) {
          var _this3;
          for (var _len3 = arguments.length, rest = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) {
            rest[_key3 - 1] = arguments[_key3];
          }
          return (_this3 = _this).handleNodes.apply(_this3, [_this.getScopeIds(ids), HANDLE_TYPE_DROP].concat(rest));
        });
        _defineProperty(_this, "drop", function(name) {
          var _this4;
          for (var _len4 = arguments.length, rest = new Array(_len4 > 1 ? _len4 - 1 : 0), _key4 = 1; _key4 < _len4; _key4++) {
            rest[_key4 - 1] = arguments[_key4];
          }
          return (_this4 = _this).handleNodes.apply(_this4, [_this.getCachingNodesByName(name).map(function(node) {
            return node.id;
          }), HANDLE_TYPE_DROP].concat(rest));
        });
        _defineProperty(_this, "dropScope", function(name) {
          var _this5;
          for (var _len5 = arguments.length, rest = new Array(_len5 > 1 ? _len5 - 1 : 0), _key5 = 1; _key5 < _len5; _key5++) {
            rest[_key5 - 1] = arguments[_key5];
          }
          return (_this5 = _this).dropScopeByIds.apply(_this5, [_this.getCachingNodesByName(name).map(function(_ref) {
            var id = _ref.id;
            return id;
          })].concat(rest));
        });
        _defineProperty(_this, "refreshById", function(id) {
          var _this6;
          for (var _len6 = arguments.length, rest = new Array(_len6 > 1 ? _len6 - 1 : 0), _key6 = 1; _key6 < _len6; _key6++) {
            rest[_key6 - 1] = arguments[_key6];
          }
          return (_this6 = _this).handleNodes.apply(_this6, [[id], HANDLE_TYPE_REFRESH].concat(rest));
        });
        _defineProperty(_this, "refreshScopeByIds", function(ids) {
          var _this7;
          for (var _len7 = arguments.length, rest = new Array(_len7 > 1 ? _len7 - 1 : 0), _key7 = 1; _key7 < _len7; _key7++) {
            rest[_key7 - 1] = arguments[_key7];
          }
          return (_this7 = _this).handleNodes.apply(_this7, [_this.getScopeIds(ids), HANDLE_TYPE_REFRESH].concat(rest));
        });
        _defineProperty(_this, "refresh", function(name) {
          var _this8;
          for (var _len8 = arguments.length, rest = new Array(_len8 > 1 ? _len8 - 1 : 0), _key8 = 1; _key8 < _len8; _key8++) {
            rest[_key8 - 1] = arguments[_key8];
          }
          return (_this8 = _this).handleNodes.apply(_this8, [_this.getCachingNodesByName(name).map(function(node) {
            return node.id;
          }), HANDLE_TYPE_REFRESH].concat(rest));
        });
        _defineProperty(_this, "refreshScope", function(name) {
          var _this9;
          for (var _len9 = arguments.length, rest = new Array(_len9 > 1 ? _len9 - 1 : 0), _key9 = 1; _key9 < _len9; _key9++) {
            rest[_key9 - 1] = arguments[_key9];
          }
          return (_this9 = _this).refreshScopeByIds.apply(_this9, [_this.getCachingNodesByName(name).map(function(_ref2) {
            var id = _ref2.id;
            return id;
          })].concat(rest));
        });
        _defineProperty(_this, "handleNodes", function(nodesId) {
          var type = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : HANDLE_TYPE_DROP;
          for (var _len0 = arguments.length, rest = new Array(_len0 > 2 ? _len0 - 2 : 0), _key0 = 2; _key0 < _len0; _key0++) {
            rest[_key0 - 2] = arguments[_key0];
          }
          return new Promise(function(resolve) {
            var handleKeepers = [];
            nodesId.forEach(function(id) {
              var cache = _this.store.get(id);
              if (!cache) {
                return;
              }
              var keeper = _this.keepers.get(id);
              handleKeepers.push(keeper);
            });
            if (handleKeepers.length === 0) {
              resolve(false);
              return;
            }
            Promise.all(handleKeepers.map(function(keeper) {
              return _run.apply(void 0, [keeper, type].concat(rest));
            })).then(function(responses) {
              return resolve(responses.every(Boolean));
            });
          });
        });
        _defineProperty(_this, "clear", function() {
          var _this0;
          for (var _len1 = arguments.length, rest = new Array(_len1), _key1 = 0; _key1 < _len1; _key1++) {
            rest[_key1] = arguments[_key1];
          }
          return (_this0 = _this).handleNodes.apply(_this0, [_this.getCachingNodes().map(function(_ref3) {
            var id = _ref3.id;
            return id;
          }), HANDLE_TYPE_DROP].concat(rest));
        });
        _defineProperty(_this, "getCache", function(id) {
          return _this.store.get(id);
        });
        _defineProperty(_this, "getNode", function(id) {
          return _this.nodes.get(id);
        });
        _defineProperty(_this, "getCachingNodes", function() {
          return _toConsumableArray(_this.nodes.values());
        });
        _defineProperty(_this, "helpers", {
          keep: _this.keep,
          update: _this.update,
          drop: _this.drop,
          dropScope: _this.dropScope,
          dropById: _this.dropById,
          dropScopeByIds: _this.dropScopeByIds,
          refresh: _this.refresh,
          refreshScope: _this.refreshScope,
          refreshById: _this.refreshById,
          refreshScopeByIds: _this.refreshScopeByIds,
          getScopeIds: _this.getScopeIds,
          clear: _this.clear,
          getCache: _this.getCache,
          getNode: _this.getNode,
          getCachingNodes: _this.getCachingNodes
        });
        return _this;
      }
      _inherits(AliveScope3, _Component);
      return _createClass(AliveScope3, [{
        key: "render",
        value: function render() {
          var _this1 = this;
          var _this$props$children = this.props.children, children = _this$props$children === void 0 ? null : _this$props$children;
          return /* @__PURE__ */ React__default.createElement(AliveScopeProvider$1, {
            value: this.helpers,
            _nk: "".concat(_filehash$8, "11")
          }, children, /* @__PURE__ */ React__default.createElement("div", {
            style: {
              display: "none"
            },
            _nk: "".concat(_filehash$8, "21")
          }, _toConsumableArray(this.nodes.values()).map(function(_ref4) {
            var children2 = _ref4.children, props = _objectWithoutProperties(_ref4, _excluded$3);
            return /* @__PURE__ */ React__default.createElement(Keeper, _extends4({
              key: props.id
            }, props, {
              scope: _this1,
              store: _this1.store,
              keepers: _this1.keepers,
              ref: function ref(keeper) {
                _this1.keepers.set(props.id, keeper);
              },
              _nk: "iAr".concat(_filehash$8, "31")
            }), children2);
          })));
        }
      }]);
    })(React21.Component);
    var _excluded$4 = ["id", "forwardedRef"];
    var _excluded22 = ["id", "forwardedRef"];
    var _excluded32 = ["forwardedRef"];
    var _excluded42 = ["forwardedRef"];
    var _filehash$9 = "X7Aa";
    function controllerCherryPick(controller) {
      var drop = controller.drop, dropScope = controller.dropScope, refresh = controller.refresh, refreshScope = controller.refreshScope, clear = controller.clear, getCachingNodes = controller.getCachingNodes, dropById = controller.dropById, dropScopeByIds = controller.dropScopeByIds, refreshById = controller.refreshById, refreshScopeByIds = controller.refreshScopeByIds;
      return {
        drop,
        dropScope,
        refresh,
        refreshScope,
        clear,
        getCachingNodes,
        dropById,
        dropScopeByIds,
        refreshById,
        refreshScopeByIds
      };
    }
    var expandKeepAlive = function expandKeepAlive2(KeepAlive3) {
      var renderContent = function renderContent2(_ref) {
        var idPrefix = _ref.idPrefix, helpers = _ref.helpers, props = _ref.props, forwardedRef = _ref.forwardedRef;
        var isOutsideAliveScope = _isUndefined(helpers);
        if (isOutsideAliveScope) {
          console.error("You should not use <KeepAlive /> outside a <AliveScope>");
        }
        return isOutsideAliveScope ? _get(props, "children", null) : /* @__PURE__ */ React__default.createElement(NodeKey, {
          prefix: idPrefix,
          key: props._nk,
          manualKey: props.cacheKey,
          _nk: "".concat(_filehash$9, "11")
        }, function(nkId) {
          var id = props.cacheKey || nkId;
          return /* @__PURE__ */ React__default.createElement(Acceptor, {
            key: id,
            id,
            _nk: "".concat(_filehash$9, "21")
          }, function(bridgeProps) {
            return /* @__PURE__ */ React__default.createElement(KeepAlive3, _extends4({
              key: id
            }, props, bridgeProps, {
              id,
              ref: forwardedRef,
              _helpers: helpers,
              _nk: "".concat(_filehash$9, "31")
            }));
          });
        });
      };
      var HookExpand = function HookExpand2(_ref2) {
        var idPrefix = _ref2.id, forwardedRef = _ref2.forwardedRef, props = _objectWithoutProperties(_ref2, _excluded$4);
        return renderContent({
          idPrefix,
          helpers: useScopeContext(),
          props,
          forwardedRef
        });
      };
      var WithExpand = function WithExpand2(_ref3) {
        var idPrefix = _ref3.id, forwardedRef = _ref3.forwardedRef, props = _objectWithoutProperties(_ref3, _excluded22);
        return /* @__PURE__ */ React__default.createElement(AliveScopeConsumer$1, {
          _nk: "".concat(_filehash$9, "41")
        }, function(helpers) {
          return renderContent({
            idPrefix,
            helpers,
            props,
            forwardedRef
          });
        });
      };
      var ExpandKeepAlive = _isFunction(React21.useContext) ? HookExpand : WithExpand;
      if (_isFunction(React21.forwardRef)) {
        var ForwardedRefHOC = /* @__PURE__ */ React21.forwardRef(function(props, ref) {
          return /* @__PURE__ */ React__default.createElement(ExpandKeepAlive, _extends4({}, props, {
            forwardedRef: ref,
            _nk: "".concat(_filehash$9, "51")
          }));
        });
        return hoistStatics(ForwardedRefHOC, KeepAlive3);
      } else {
        return hoistStatics(ExpandKeepAlive, KeepAlive3);
      }
    };
    var withAliveScope = function withAliveScope2(WrappedComponent) {
      var renderContent = function renderContent2(_ref4) {
        var helpers = _ref4.helpers, props = _ref4.props, forwardedRef = _ref4.forwardedRef;
        return /* @__PURE__ */ React__default.createElement(WrappedComponent, _extends4({}, props, helpers, {
          ref: forwardedRef,
          _nk: "".concat(_filehash$9, "61")
        }));
      };
      var HookScope = function HookScope2(_ref5) {
        var forwardedRef = _ref5.forwardedRef, props = _objectWithoutProperties(_ref5, _excluded32);
        return renderContent({
          helpers: controllerCherryPick(useScopeContext() || {}),
          props,
          forwardedRef
        });
      };
      var WithScope = function WithScope2(_ref6) {
        var forwardedRef = _ref6.forwardedRef, props = _objectWithoutProperties(_ref6, _excluded42);
        return /* @__PURE__ */ React__default.createElement(AliveScopeConsumer$1, {
          _nk: "".concat(_filehash$9, "42")
        }, function() {
          var controller = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          return renderContent({
            helpers: controllerCherryPick(controller),
            props,
            forwardedRef
          });
        });
      };
      var HOCWithAliveScope = _isFunction(React21.useContext) ? HookScope : WithScope;
      if (_isFunction(React21.forwardRef)) {
        var ForwardedRefHOC = /* @__PURE__ */ React21.forwardRef(function(props, ref) {
          return /* @__PURE__ */ React__default.createElement(HOCWithAliveScope, _extends4({}, props, {
            forwardedRef: ref,
            _nk: "".concat(_filehash$9, "71")
          }));
        });
        return hoistStatics(ForwardedRefHOC, WrappedComponent);
      } else {
        return hoistStatics(HOCWithAliveScope, WrappedComponent);
      }
    };
    var useAliveController2 = function useAliveController3() {
      if (!_isFunction(React21.useContext)) {
        return {};
      }
      var ctxValue = useScopeContext();
      if (!ctxValue) {
        return {};
      }
      return controllerCherryPick(ctxValue);
    };
    function isScrollableNode() {
      var node = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      if (!_isExist(node)) {
        return false;
      }
      return node.scrollWidth > node.clientWidth || node.scrollHeight > node.clientHeight;
    }
    function getScrollableNodes(from) {
      if (!_isFunction(_get(_globalThis, "document.querySelectorAll"))) {
        return [];
      }
      return [].concat(_toConsumableArray(_value(_run(from, "querySelectorAll", "*"), [])), [from]).filter(isScrollableNode);
    }
    function saveScrollPosition(from) {
      var nodes = _toConsumableArray(new Set(_toConsumableArray(_flatten(from.map(getScrollableNodes)))));
      var saver = nodes.map(function(node) {
        return [node, {
          x: node.scrollLeft,
          y: node.scrollTop
        }];
      });
      return function revert() {
        saver.forEach(function(_ref) {
          var _ref2 = _slicedToArray(_ref, 2), node = _ref2[0], _ref2$ = _ref2[1], x = _ref2$.x, y = _ref2$.y;
          node.scrollLeft = x;
          node.scrollTop = y;
        });
      };
    }
    var _excluded$5 = ["_helpers", "id", "children"];
    var _excluded2$1 = ["_helpers", "id", "name"];
    var body = _get(_globalThis, "document.body");
    var screenScrollingElement = _get(_globalThis, "document.scrollingElement", _get(_globalThis, "document.documentElement", {}));
    var parseWhenResult = function parseWhenResult2(res) {
      if (_isArray(res)) {
        return res;
      }
      return [res];
    };
    var KeepAlive2 = /* @__PURE__ */ (function(_Component) {
      function KeepAlive3(props) {
        var _this;
        _classCallCheck(this, KeepAlive3);
        _this = _callSuper(this, KeepAlive3, [props]);
        _defineProperty(_this, "id", null);
        _defineProperty(_this, "isKeepAlive", true);
        _defineProperty(_this, "cached", false);
        _defineProperty(_this, "inject", function() {
          var didActivate = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : true;
          var _this$props = _this.props, id = _this$props.id, saveScrollPosition2 = _this$props.saveScrollPosition, _helpers = _this$props._helpers;
          var cache = _helpers.getCache(id);
          try {
            cache.nodes.forEach(function(node) {
              _this.placeholder.appendChild(node);
            });
            if (didActivate && saveScrollPosition2) {
              _run(cache.revertScrollPos);
            }
          } catch (error) {
          }
        });
        _defineProperty(_this, "eject", function() {
          var willUnactivate = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : true;
          var _this$props2 = _this.props, id = _this$props2.id, _helpers = _this$props2._helpers;
          var cache = _helpers.getCache(id);
          var nodesNeedToSaveScrollPosition = _flatten(_flatten([_this.props.saveScrollPosition]).map(function(flag) {
            if (flag === true) {
              return cache.nodes;
            }
            if (flag === "screen") {
              return [screenScrollingElement, body];
            }
            return _toConsumableArray(_value(_run(_globalThis, "document.querySelectorAll", flag), []));
          })).filter(Boolean);
          try {
            if (willUnactivate && nodesNeedToSaveScrollPosition.length > 0) {
              cache.revertScrollPos = saveScrollPosition(nodesNeedToSaveScrollPosition);
            }
            cache.nodes.forEach(function(node) {
              if (willUnactivate) {
                _this.placeholder.removeChild(node);
              } else {
                cache.wrapper.appendChild(node);
              }
            });
          } catch (error) {
          }
        });
        _defineProperty(_this, "refresh", function() {
          var _this$props3 = _this.props, _helpers = _this$props3._helpers, id = _this$props3.id;
          return _helpers.refreshById(id);
        });
        _defineProperty(_this, "drop", function(config) {
          var _this$props4 = _this.props, _helpers = _this$props4._helpers, id = _this$props4.id;
          return _helpers.dropById(id, config);
        });
        _defineProperty(_this, "init", function() {
          var _this$props5 = _this.props, _helpers = _this$props5._helpers, id = _this$props5.id, children = _this$props5.children, rest = _objectWithoutProperties(_this$props5, _excluded$5);
          _helpers.keep(id, _objectSpread2({
            children,
            getInstance: function getInstance() {
              return _this;
            }
          }, rest)).then(function(cache) {
            if (!cache) {
              return;
            }
            _this.inject();
            if (cache.inited) {
              _run(_this, LIFECYCLE_ACTIVATE);
            } else {
              cache.inited = true;
            }
            _this.cached = false;
          });
        });
        _defineProperty(_this, "update", function() {
          var _ref = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, _helpers = _ref._helpers, id = _ref.id, name = _ref.name, rest = _objectWithoutProperties(_ref, _excluded2$1);
          if (!_helpers || _this.cached) {
            return;
          }
          _helpers.update(id, _objectSpread2({
            name,
            getInstance: function getInstance() {
              return _this;
            }
          }, rest));
        });
        _this.id = props.id;
        _this.init();
        [LIFECYCLE_ACTIVATE, LIFECYCLE_UNACTIVATE].forEach(function(lifecycleName) {
          _this[lifecycleName] = function() {
            var _this$props6 = _this.props, id = _this$props6.id, _helpers = _this$props6._helpers;
            var cache = _helpers.getCache(id);
            var node = _helpers.getNode(id);
            if (node && lifecycleName === LIFECYCLE_ACTIVATE) {
              node.updateTime = Date.now();
            }
            var cached = lifecycleName === LIFECYCLE_UNACTIVATE;
            if (!cache || cache.willDrop) {
              if (_this.cached && !cached) {
                _this.init();
              }
              return;
            }
            _run(cache, lifecycleName);
            cache.cached = cached;
            _this.cached = cached;
          };
        });
        return _this;
      }
      _inherits(KeepAlive3, _Component);
      return _createClass(KeepAlive3, [{
        key: "shouldComponentUpdate",
        value: (
          // 利用 shouldComponentUpdate 提前触发组件更新
          function shouldComponentUpdate(nextProps) {
            this.update(nextProps);
            return false;
          }
        )
        // 组件卸载时重置 dom 状态，保证 react dom 操作正常进行，并触发 unactivate 生命周期
      }, {
        key: "componentWillUnmount",
        value: function componentWillUnmount() {
          var _this$props7 = this.props, id = _this$props7.id, _helpers = _this$props7._helpers, _this$props7$when = _this$props7.when, calcWhen = _this$props7$when === void 0 ? true : _this$props7$when;
          var cache = _helpers.getCache(id);
          var _parseWhenResult = parseWhenResult(_run(calcWhen)), _parseWhenResult2 = _slicedToArray(_parseWhenResult, 2), when = _parseWhenResult2[0], isScope = _parseWhenResult2[1];
          if (!cache) {
            return;
          }
          this.eject();
          delete cache.getInstance;
          if (!when) {
            if (isScope) {
              var needToDrop = [cache].concat(_toConsumableArray(_helpers.getScopeIds([id]).map(function(id2) {
                return _helpers.getCache(id2);
              }))).filter(Boolean);
              needToDrop.forEach(function(cache2) {
                cache2.willDrop = true;
              });
              _nextTick(function() {
                return _helpers.dropScopeByIds([id]);
              });
            } else {
              cache.willDrop = true;
              _nextTick(function() {
                return _helpers.dropById(id);
              });
            }
          }
          _run(this, LIFECYCLE_UNACTIVATE);
        }
      }, {
        key: "render",
        value: function render() {
          var _this2 = this;
          var _ref2 = this.props || {}, _ref2$wrapperProps = _ref2.wrapperProps, wrapperProps = _ref2$wrapperProps === void 0 ? {} : _ref2$wrapperProps;
          return /* @__PURE__ */ React__default.createElement("div", _extends4({}, wrapperProps, {
            key: "keep-alive-placeholder",
            className: "ka-wrapper ".concat(wrapperProps.className || ""),
            ref: function ref(node) {
              _this2.placeholder = node;
            }
          }));
        }
      }]);
    })(React21.Component);
    _defineProperty(KeepAlive2, "defaultProps", {
      saveScrollPosition: true
    });
    function SSRKeepAlive(_ref3) {
      var children = _ref3.children;
      var _ref4 = this.props || {}, _ref4$wrapperProps = _ref4.wrapperProps, wrapperProps = _ref4$wrapperProps === void 0 ? {} : _ref4$wrapperProps, _ref4$contentProps = _ref4.contentProps, contentProps = _ref4$contentProps === void 0 ? {} : _ref4$contentProps;
      return /* @__PURE__ */ React__default.createElement("div", _extends4({}, wrapperProps, {
        key: "keep-alive-placeholder",
        className: "ka-wrapper ".concat(wrapperProps.className || "")
      }), /* @__PURE__ */ React__default.createElement("div", _extends4({}, contentProps, {
        key: "keeper-container",
        className: "ka-content ".concat(contentProps.className || "")
      }), children));
    }
    var KeepAlive$1 = _isFunction(_get(_globalThis, "document.getElementById")) ? expandKeepAlive(withActivation(KeepAlive2)) : SSRKeepAlive;
    exports.AliveScope = AliveScope2;
    exports.KeepAlive = KeepAlive$1;
    exports.NodeKey = NodeKey;
    exports.autoFixContext = autoFixContext;
    exports.createContext = createContext3;
    exports.default = KeepAlive$1;
    exports.fixContext = fixContext;
    exports.useActivate = useActivate5;
    exports.useAliveController = useAliveController2;
    exports.useUnactivate = useUnactivate4;
    exports.withActivation = withActivation;
    exports.withAliveScope = withAliveScope;
  }
});

// node_modules/.pnpm/react-activation@0.13.4_react@18.3.1/node_modules/react-activation/index.js
var require_react_activation = __commonJS({
  "node_modules/.pnpm/react-activation@0.13.4_react@18.3.1/node_modules/react-activation/index.js"(exports, module2) {
    "use strict";
    if (false) {
      module2.exports = null;
    } else {
      module2.exports = require_lib2();
    }
  }
});

// src/client/index.tsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);
var import_react18 = __toESM(require("react"), 1);
var import_react_dom = require("react-dom");
var primitives = __toESM(require("@deepseek-ai/dsh-client-ui-primitives"), 1);
var import_react_activation8 = __toESM(require_react_activation(), 1);

// node_modules/.pnpm/react-router-dom@6.30.6_rea_1fedbfe474f63a9758e14372b46f29b2/node_modules/react-router-dom/dist/index.js
var React2 = __toESM(require("react"));
var ReactDOM = __toESM(require("react-dom"));

// node_modules/.pnpm/react-router@6.30.6_react@18.3.1/node_modules/react-router/dist/index.js
var React = __toESM(require("react"));

// node_modules/.pnpm/@remix-run+router@1.23.4/node_modules/@remix-run/router/dist/router.js
function _extends() {
  return _extends = Object.assign ? Object.assign.bind() : function(n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
    }
    return n;
  }, _extends.apply(null, arguments);
}
var Action;
(function(Action2) {
  Action2["Pop"] = "POP";
  Action2["Push"] = "PUSH";
  Action2["Replace"] = "REPLACE";
})(Action || (Action = {}));
function createMemoryHistory(options) {
  if (options === void 0) {
    options = {};
  }
  let {
    initialEntries = ["/"],
    initialIndex,
    v5Compat = false
  } = options;
  let entries;
  entries = initialEntries.map((entry, index2) => createMemoryLocation(entry, typeof entry === "string" ? null : entry.state, index2 === 0 ? "default" : void 0));
  let index = clampIndex(initialIndex == null ? entries.length - 1 : initialIndex);
  let action = Action.Pop;
  let listener = null;
  function clampIndex(n) {
    return Math.min(Math.max(n, 0), entries.length - 1);
  }
  function getCurrentLocation() {
    return entries[index];
  }
  function createMemoryLocation(to, state, key) {
    if (state === void 0) {
      state = null;
    }
    let location = createLocation(entries ? getCurrentLocation().pathname : "/", to, state, key);
    warning(location.pathname.charAt(0) === "/", "relative pathnames are not supported in memory history: " + JSON.stringify(to));
    return location;
  }
  function createHref(to) {
    return typeof to === "string" ? to : createPath(to);
  }
  let history = {
    get index() {
      return index;
    },
    get action() {
      return action;
    },
    get location() {
      return getCurrentLocation();
    },
    createHref,
    createURL(to) {
      return new URL(createHref(to), "http://localhost");
    },
    encodeLocation(to) {
      let path = typeof to === "string" ? parsePath(to) : to;
      return {
        pathname: path.pathname || "",
        search: path.search || "",
        hash: path.hash || ""
      };
    },
    push(to, state) {
      action = Action.Push;
      let nextLocation = createMemoryLocation(to, state);
      index += 1;
      entries.splice(index, entries.length, nextLocation);
      if (v5Compat && listener) {
        listener({
          action,
          location: nextLocation,
          delta: 1
        });
      }
    },
    replace(to, state) {
      action = Action.Replace;
      let nextLocation = createMemoryLocation(to, state);
      entries[index] = nextLocation;
      if (v5Compat && listener) {
        listener({
          action,
          location: nextLocation,
          delta: 0
        });
      }
    },
    go(delta) {
      action = Action.Pop;
      let nextIndex = clampIndex(index + delta);
      let nextLocation = entries[nextIndex];
      index = nextIndex;
      if (listener) {
        listener({
          action,
          location: nextLocation,
          delta
        });
      }
    },
    listen(fn) {
      listener = fn;
      return () => {
        listener = null;
      };
    }
  };
  return history;
}
function invariant(value, message) {
  if (value === false || value === null || typeof value === "undefined") {
    throw new Error(message);
  }
}
function warning(cond, message) {
  if (!cond) {
    if (typeof console !== "undefined") console.warn(message);
    try {
      throw new Error(message);
    } catch (e) {
    }
  }
}
function createKey() {
  return Math.random().toString(36).substr(2, 8);
}
function createLocation(current, to, state, key) {
  if (state === void 0) {
    state = null;
  }
  let location = _extends({
    pathname: typeof current === "string" ? current : current.pathname,
    search: "",
    hash: ""
  }, typeof to === "string" ? parsePath(to) : to, {
    state,
    // TODO: This could be cleaned up.  push/replace should probably just take
    // full Locations now and avoid the need to run through this flow at all
    // But that's a pretty big refactor to the current test suite so going to
    // keep as is for the time being and just let any incoming keys take precedence
    key: to && to.key || key || createKey()
  });
  return location;
}
function createPath(_ref) {
  let {
    pathname = "/",
    search = "",
    hash = ""
  } = _ref;
  if (search && search !== "?") pathname += search.charAt(0) === "?" ? search : "?" + search;
  if (hash && hash !== "#") pathname += hash.charAt(0) === "#" ? hash : "#" + hash;
  return pathname;
}
function parsePath(path) {
  let parsedPath = {};
  if (path) {
    let hashIndex = path.indexOf("#");
    if (hashIndex >= 0) {
      parsedPath.hash = path.substr(hashIndex);
      path = path.substr(0, hashIndex);
    }
    let searchIndex = path.indexOf("?");
    if (searchIndex >= 0) {
      parsedPath.search = path.substr(searchIndex);
      path = path.substr(0, searchIndex);
    }
    if (path) {
      parsedPath.pathname = path;
    }
  }
  return parsedPath;
}
var ResultType;
(function(ResultType2) {
  ResultType2["data"] = "data";
  ResultType2["deferred"] = "deferred";
  ResultType2["redirect"] = "redirect";
  ResultType2["error"] = "error";
})(ResultType || (ResultType = {}));
function matchRoutes(routes, locationArg, basename) {
  if (basename === void 0) {
    basename = "/";
  }
  return matchRoutesImpl(routes, locationArg, basename, false);
}
function matchRoutesImpl(routes, locationArg, basename, allowPartial) {
  let location = typeof locationArg === "string" ? parsePath(locationArg) : locationArg;
  let pathname = stripBasename(location.pathname || "/", basename);
  if (pathname == null) {
    return null;
  }
  let branches = flattenRoutes(routes);
  rankRouteBranches(branches);
  let matches = null;
  let decoded = decodePath(pathname);
  for (let i = 0; matches == null && i < branches.length; ++i) {
    matches = matchRouteBranch(branches[i], decoded, allowPartial);
  }
  return matches;
}
function convertRouteMatchToUiMatch(match, loaderData) {
  let {
    route,
    pathname,
    params
  } = match;
  return {
    id: route.id,
    pathname,
    params,
    data: loaderData[route.id],
    handle: route.handle
  };
}
function flattenRoutes(routes, branches, parentsMeta, parentPath) {
  if (branches === void 0) {
    branches = [];
  }
  if (parentsMeta === void 0) {
    parentsMeta = [];
  }
  if (parentPath === void 0) {
    parentPath = "";
  }
  let flattenRoute = (route, index, relativePath) => {
    let meta = {
      relativePath: relativePath === void 0 ? route.path || "" : relativePath,
      caseSensitive: route.caseSensitive === true,
      childrenIndex: index,
      route
    };
    if (meta.relativePath.startsWith("/")) {
      invariant(meta.relativePath.startsWith(parentPath), 'Absolute route path "' + meta.relativePath + '" nested under path ' + ('"' + parentPath + '" is not valid. An absolute child route path ') + "must start with the combined path of all its parent routes.");
      meta.relativePath = meta.relativePath.slice(parentPath.length);
    }
    let path = joinPaths([parentPath, meta.relativePath]);
    let routesMeta = parentsMeta.concat(meta);
    if (route.children && route.children.length > 0) {
      invariant(
        // Our types know better, but runtime JS may not!
        // @ts-expect-error
        route.index !== true,
        "Index routes must not have child routes. Please remove " + ('all child routes from route path "' + path + '".')
      );
      flattenRoutes(route.children, branches, routesMeta, path);
    }
    if (route.path == null && !route.index) {
      return;
    }
    branches.push({
      path,
      score: computeScore(path, route.index),
      routesMeta
    });
  };
  routes.forEach((route, index) => {
    var _route$path;
    if (route.path === "" || !((_route$path = route.path) != null && _route$path.includes("?"))) {
      flattenRoute(route, index);
    } else {
      for (let exploded of explodeOptionalSegments(route.path)) {
        flattenRoute(route, index, exploded);
      }
    }
  });
  return branches;
}
function explodeOptionalSegments(path) {
  let segments = path.split("/");
  if (segments.length === 0) return [];
  let [first, ...rest] = segments;
  let isOptional = first.endsWith("?");
  let required = first.replace(/\?$/, "");
  if (rest.length === 0) {
    return isOptional ? [required, ""] : [required];
  }
  let restExploded = explodeOptionalSegments(rest.join("/"));
  let result = [];
  result.push(...restExploded.map((subpath) => subpath === "" ? required : [required, subpath].join("/")));
  if (isOptional) {
    result.push(...restExploded);
  }
  return result.map((exploded) => path.startsWith("/") && exploded === "" ? "/" : exploded);
}
function rankRouteBranches(branches) {
  branches.sort((a, b) => a.score !== b.score ? b.score - a.score : compareIndexes(a.routesMeta.map((meta) => meta.childrenIndex), b.routesMeta.map((meta) => meta.childrenIndex)));
}
var paramRe = /^:[\w-]+$/;
var dynamicSegmentValue = 3;
var indexRouteValue = 2;
var emptySegmentValue = 1;
var staticSegmentValue = 10;
var splatPenalty = -2;
var isSplat = (s) => s === "*";
function computeScore(path, index) {
  let segments = path.split("/");
  let initialScore = segments.length;
  if (segments.some(isSplat)) {
    initialScore += splatPenalty;
  }
  if (index) {
    initialScore += indexRouteValue;
  }
  return segments.filter((s) => !isSplat(s)).reduce((score, segment) => score + (paramRe.test(segment) ? dynamicSegmentValue : segment === "" ? emptySegmentValue : staticSegmentValue), initialScore);
}
function compareIndexes(a, b) {
  let siblings = a.length === b.length && a.slice(0, -1).every((n, i) => n === b[i]);
  return siblings ? (
    // If two routes are siblings, we should try to match the earlier sibling
    // first. This allows people to have fine-grained control over the matching
    // behavior by simply putting routes with identical paths in the order they
    // want them tried.
    a[a.length - 1] - b[b.length - 1]
  ) : (
    // Otherwise, it doesn't really make sense to rank non-siblings by index,
    // so they sort equally.
    0
  );
}
function matchRouteBranch(branch, pathname, allowPartial) {
  if (allowPartial === void 0) {
    allowPartial = false;
  }
  let {
    routesMeta
  } = branch;
  let matchedParams = {};
  let matchedPathname = "/";
  let matches = [];
  for (let i = 0; i < routesMeta.length; ++i) {
    let meta = routesMeta[i];
    let end = i === routesMeta.length - 1;
    let remainingPathname = matchedPathname === "/" ? pathname : pathname.slice(matchedPathname.length) || "/";
    let match = matchPath({
      path: meta.relativePath,
      caseSensitive: meta.caseSensitive,
      end
    }, remainingPathname);
    let route = meta.route;
    if (!match && end && allowPartial && !routesMeta[routesMeta.length - 1].route.index) {
      match = matchPath({
        path: meta.relativePath,
        caseSensitive: meta.caseSensitive,
        end: false
      }, remainingPathname);
    }
    if (!match) {
      return null;
    }
    Object.assign(matchedParams, match.params);
    matches.push({
      // TODO: Can this as be avoided?
      params: matchedParams,
      pathname: joinPaths([matchedPathname, match.pathname]),
      pathnameBase: normalizePathname(joinPaths([matchedPathname, match.pathnameBase])),
      route
    });
    if (match.pathnameBase !== "/") {
      matchedPathname = joinPaths([matchedPathname, match.pathnameBase]);
    }
  }
  return matches;
}
function matchPath(pattern, pathname) {
  if (typeof pattern === "string") {
    pattern = {
      path: pattern,
      caseSensitive: false,
      end: true
    };
  }
  let [matcher, compiledParams] = compilePath(pattern.path, pattern.caseSensitive, pattern.end);
  let match = pathname.match(matcher);
  if (!match) return null;
  let matchedPathname = match[0];
  let pathnameBase = matchedPathname.replace(/(.)\/+$/, "$1");
  let captureGroups = match.slice(1);
  let params = compiledParams.reduce((memo2, _ref, index) => {
    let {
      paramName,
      isOptional
    } = _ref;
    if (paramName === "*") {
      let splatValue = captureGroups[index] || "";
      pathnameBase = matchedPathname.slice(0, matchedPathname.length - splatValue.length).replace(/(.)\/+$/, "$1");
    }
    const value = captureGroups[index];
    if (isOptional && !value) {
      memo2[paramName] = void 0;
    } else {
      memo2[paramName] = (value || "").replace(/%2F/g, "/");
    }
    return memo2;
  }, {});
  return {
    params,
    pathname: matchedPathname,
    pathnameBase,
    pattern
  };
}
function compilePath(path, caseSensitive, end) {
  if (caseSensitive === void 0) {
    caseSensitive = false;
  }
  if (end === void 0) {
    end = true;
  }
  warning(path === "*" || !path.endsWith("*") || path.endsWith("/*"), 'Route path "' + path + '" will be treated as if it were ' + ('"' + path.replace(/\*$/, "/*") + '" because the `*` character must ') + "always follow a `/` in the pattern. To get rid of this warning, " + ('please change the route path to "' + path.replace(/\*$/, "/*") + '".'));
  let params = [];
  let regexpSource = "^" + path.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (_, paramName, isOptional) => {
    params.push({
      paramName,
      isOptional: isOptional != null
    });
    return isOptional ? "/?([^\\/]+)?" : "/([^\\/]+)";
  });
  if (path.endsWith("*")) {
    params.push({
      paramName: "*"
    });
    regexpSource += path === "*" || path === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$";
  } else if (end) {
    regexpSource += "\\/*$";
  } else if (path !== "" && path !== "/") {
    regexpSource += "(?:(?=\\/|$))";
  } else ;
  let matcher = new RegExp(regexpSource, caseSensitive ? void 0 : "i");
  return [matcher, params];
}
function decodePath(value) {
  try {
    return value.split("/").map((v) => decodeURIComponent(v).replace(/\//g, "%2F")).join("/");
  } catch (error) {
    warning(false, 'The URL path "' + value + '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' + ("encoding (" + error + ")."));
    return value;
  }
}
function stripBasename(pathname, basename) {
  if (basename === "/") return pathname;
  if (!pathname.toLowerCase().startsWith(basename.toLowerCase())) {
    return null;
  }
  let startIndex = basename.endsWith("/") ? basename.length - 1 : basename.length;
  let nextChar = pathname.charAt(startIndex);
  if (nextChar && nextChar !== "/") {
    return null;
  }
  return pathname.slice(startIndex) || "/";
}
function resolvePath(to, fromPathname) {
  if (fromPathname === void 0) {
    fromPathname = "/";
  }
  let {
    pathname: toPathname,
    search = "",
    hash = ""
  } = typeof to === "string" ? parsePath(to) : to;
  let pathname;
  if (toPathname) {
    toPathname = removeDoubleSlashes(toPathname);
    if (toPathname.startsWith("/")) {
      pathname = resolvePathname(toPathname.substring(1), "/");
    } else {
      pathname = resolvePathname(toPathname, fromPathname);
    }
  } else {
    pathname = fromPathname;
  }
  return {
    pathname,
    search: normalizeSearch(search),
    hash: normalizeHash(hash)
  };
}
function resolvePathname(relativePath, fromPathname) {
  let segments = fromPathname.replace(/\/+$/, "").split("/");
  let relativeSegments = relativePath.split("/");
  relativeSegments.forEach((segment) => {
    if (segment === "..") {
      if (segments.length > 1) segments.pop();
    } else if (segment !== ".") {
      segments.push(segment);
    }
  });
  return segments.length > 1 ? segments.join("/") : "/";
}
function getInvalidPathError(char, field, dest, path) {
  return "Cannot include a '" + char + "' character in a manually specified " + ("`to." + field + "` field [" + JSON.stringify(path) + "].  Please separate it out to the ") + ("`to." + dest + "` field. Alternatively you may provide the full path as ") + 'a string in <Link to="..."> and the router will parse it for you.';
}
function getPathContributingMatches(matches) {
  return matches.filter((match, index) => index === 0 || match.route.path && match.route.path.length > 0);
}
function getResolveToMatches(matches, v7_relativeSplatPath) {
  let pathMatches = getPathContributingMatches(matches);
  if (v7_relativeSplatPath) {
    return pathMatches.map((match, idx) => idx === pathMatches.length - 1 ? match.pathname : match.pathnameBase);
  }
  return pathMatches.map((match) => match.pathnameBase);
}
function resolveTo(toArg, routePathnames, locationPathname, isPathRelative) {
  if (isPathRelative === void 0) {
    isPathRelative = false;
  }
  let to;
  if (typeof toArg === "string") {
    to = parsePath(toArg);
  } else {
    to = _extends({}, toArg);
    invariant(!to.pathname || !to.pathname.includes("?"), getInvalidPathError("?", "pathname", "search", to));
    invariant(!to.pathname || !to.pathname.includes("#"), getInvalidPathError("#", "pathname", "hash", to));
    invariant(!to.search || !to.search.includes("#"), getInvalidPathError("#", "search", "hash", to));
  }
  let isEmptyPath = toArg === "" || to.pathname === "";
  let toPathname = isEmptyPath ? "/" : to.pathname;
  let from;
  if (toPathname == null) {
    from = locationPathname;
  } else {
    let routePathnameIndex = routePathnames.length - 1;
    if (!isPathRelative && toPathname.startsWith("..")) {
      let toSegments = toPathname.split("/");
      while (toSegments[0] === "..") {
        toSegments.shift();
        routePathnameIndex -= 1;
      }
      to.pathname = toSegments.join("/");
    }
    from = routePathnameIndex >= 0 ? routePathnames[routePathnameIndex] : "/";
  }
  let path = resolvePath(to, from);
  let hasExplicitTrailingSlash = toPathname && toPathname !== "/" && toPathname.endsWith("/");
  let hasCurrentTrailingSlash = (isEmptyPath || toPathname === ".") && locationPathname.endsWith("/");
  if (!path.pathname.endsWith("/") && (hasExplicitTrailingSlash || hasCurrentTrailingSlash)) {
    path.pathname += "/";
  }
  return path;
}
var removeDoubleSlashes = (path) => path.replace(/\/\/+/g, "/");
var joinPaths = (paths) => removeDoubleSlashes(paths.join("/"));
var normalizePathname = (pathname) => pathname.replace(/\/+$/, "").replace(/^\/*/, "/");
var normalizeSearch = (search) => !search || search === "?" ? "" : search.startsWith("?") ? search : "?" + search;
var normalizeHash = (hash) => !hash || hash === "#" ? "" : hash.startsWith("#") ? hash : "#" + hash;
function isRouteErrorResponse(error) {
  return error != null && typeof error.status === "number" && typeof error.statusText === "string" && typeof error.internal === "boolean" && "data" in error;
}
var validMutationMethodsArr = ["post", "put", "patch", "delete"];
var validMutationMethods = new Set(validMutationMethodsArr);
var validRequestMethodsArr = ["get", ...validMutationMethodsArr];
var validRequestMethods = new Set(validRequestMethodsArr);
var UNSAFE_DEFERRED_SYMBOL = Symbol("deferred");

// node_modules/.pnpm/react-router@6.30.6_react@18.3.1/node_modules/react-router/dist/index.js
function _extends2() {
  return _extends2 = Object.assign ? Object.assign.bind() : function(n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
    }
    return n;
  }, _extends2.apply(null, arguments);
}
var DataRouterContext = /* @__PURE__ */ React.createContext(null);
if (true) {
  DataRouterContext.displayName = "DataRouter";
}
var DataRouterStateContext = /* @__PURE__ */ React.createContext(null);
if (true) {
  DataRouterStateContext.displayName = "DataRouterState";
}
var AwaitContext = /* @__PURE__ */ React.createContext(null);
if (true) {
  AwaitContext.displayName = "Await";
}
var NavigationContext = /* @__PURE__ */ React.createContext(null);
if (true) {
  NavigationContext.displayName = "Navigation";
}
var LocationContext = /* @__PURE__ */ React.createContext(null);
if (true) {
  LocationContext.displayName = "Location";
}
var RouteContext = /* @__PURE__ */ React.createContext({
  outlet: null,
  matches: [],
  isDataRoute: false
});
if (true) {
  RouteContext.displayName = "Route";
}
var RouteErrorContext = /* @__PURE__ */ React.createContext(null);
if (true) {
  RouteErrorContext.displayName = "RouteError";
}
function useHref(to, _temp) {
  let {
    relative
  } = _temp === void 0 ? {} : _temp;
  !useInRouterContext() ? true ? invariant(
    false,
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useHref() may be used only in the context of a <Router> component."
  ) : invariant(false) : void 0;
  let {
    basename,
    navigator
  } = React.useContext(NavigationContext);
  let {
    hash,
    pathname,
    search
  } = useResolvedPath(to, {
    relative
  });
  let joinedPathname = pathname;
  if (basename !== "/") {
    joinedPathname = pathname === "/" ? basename : joinPaths([basename, pathname]);
  }
  return navigator.createHref({
    pathname: joinedPathname,
    search,
    hash
  });
}
function useInRouterContext() {
  return React.useContext(LocationContext) != null;
}
function useLocation() {
  !useInRouterContext() ? true ? invariant(
    false,
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useLocation() may be used only in the context of a <Router> component."
  ) : invariant(false) : void 0;
  return React.useContext(LocationContext).location;
}
var navigateEffectWarning = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function useIsomorphicLayoutEffect(cb) {
  let isStatic = React.useContext(NavigationContext).static;
  if (!isStatic) {
    React.useLayoutEffect(cb);
  }
}
function useNavigate() {
  let {
    isDataRoute
  } = React.useContext(RouteContext);
  return isDataRoute ? useNavigateStable() : useNavigateUnstable();
}
function useNavigateUnstable() {
  !useInRouterContext() ? true ? invariant(
    false,
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useNavigate() may be used only in the context of a <Router> component."
  ) : invariant(false) : void 0;
  let dataRouterContext = React.useContext(DataRouterContext);
  let {
    basename,
    future,
    navigator
  } = React.useContext(NavigationContext);
  let {
    matches
  } = React.useContext(RouteContext);
  let {
    pathname: locationPathname
  } = useLocation();
  let routePathnamesJson = JSON.stringify(getResolveToMatches(matches, future.v7_relativeSplatPath));
  let activeRef = React.useRef(false);
  useIsomorphicLayoutEffect(() => {
    activeRef.current = true;
  });
  let navigate = React.useCallback(function(to, options) {
    if (options === void 0) {
      options = {};
    }
    true ? warning(activeRef.current, navigateEffectWarning) : void 0;
    if (!activeRef.current) return;
    if (typeof to === "number") {
      navigator.go(to);
      return;
    }
    let path = resolveTo(to, JSON.parse(routePathnamesJson), locationPathname, options.relative === "path");
    if (dataRouterContext == null && basename !== "/") {
      path.pathname = path.pathname === "/" ? basename : joinPaths([basename, path.pathname]);
    }
    (!!options.replace ? navigator.replace : navigator.push)(path, options.state, options);
  }, [basename, navigator, routePathnamesJson, locationPathname, dataRouterContext]);
  return navigate;
}
function useResolvedPath(to, _temp2) {
  let {
    relative
  } = _temp2 === void 0 ? {} : _temp2;
  let {
    future
  } = React.useContext(NavigationContext);
  let {
    matches
  } = React.useContext(RouteContext);
  let {
    pathname: locationPathname
  } = useLocation();
  let routePathnamesJson = JSON.stringify(getResolveToMatches(matches, future.v7_relativeSplatPath));
  return React.useMemo(() => resolveTo(to, JSON.parse(routePathnamesJson), locationPathname, relative === "path"), [to, routePathnamesJson, locationPathname, relative]);
}
function useRoutes(routes, locationArg) {
  return useRoutesImpl(routes, locationArg);
}
function useRoutesImpl(routes, locationArg, dataRouterState, future) {
  !useInRouterContext() ? true ? invariant(
    false,
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useRoutes() may be used only in the context of a <Router> component."
  ) : invariant(false) : void 0;
  let {
    navigator
  } = React.useContext(NavigationContext);
  let {
    matches: parentMatches
  } = React.useContext(RouteContext);
  let routeMatch = parentMatches[parentMatches.length - 1];
  let parentParams = routeMatch ? routeMatch.params : {};
  let parentPathname = routeMatch ? routeMatch.pathname : "/";
  let parentPathnameBase = routeMatch ? routeMatch.pathnameBase : "/";
  let parentRoute = routeMatch && routeMatch.route;
  if (true) {
    let parentPath = parentRoute && parentRoute.path || "";
    warningOnce(parentPathname, !parentRoute || parentPath.endsWith("*"), "You rendered descendant <Routes> (or called `useRoutes()`) at " + ('"' + parentPathname + '" (under <Route path="' + parentPath + '">) but the ') + `parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

` + ('Please change the parent <Route path="' + parentPath + '"> to <Route ') + ('path="' + (parentPath === "/" ? "*" : parentPath + "/*") + '">.'));
  }
  let locationFromContext = useLocation();
  let location;
  if (locationArg) {
    var _parsedLocationArg$pa;
    let parsedLocationArg = typeof locationArg === "string" ? parsePath(locationArg) : locationArg;
    !(parentPathnameBase === "/" || ((_parsedLocationArg$pa = parsedLocationArg.pathname) == null ? void 0 : _parsedLocationArg$pa.startsWith(parentPathnameBase))) ? true ? invariant(false, "When overriding the location using `<Routes location>` or `useRoutes(routes, location)`, the location pathname must begin with the portion of the URL pathname that was " + ('matched by all parent routes. The current pathname base is "' + parentPathnameBase + '" ') + ('but pathname "' + parsedLocationArg.pathname + '" was given in the `location` prop.')) : invariant(false) : void 0;
    location = parsedLocationArg;
  } else {
    location = locationFromContext;
  }
  let pathname = location.pathname || "/";
  let remainingPathname = pathname;
  if (parentPathnameBase !== "/") {
    let parentSegments = parentPathnameBase.replace(/^\//, "").split("/");
    let segments = pathname.replace(/^\//, "").split("/");
    remainingPathname = "/" + segments.slice(parentSegments.length).join("/");
  }
  let matches = matchRoutes(routes, {
    pathname: remainingPathname
  });
  if (true) {
    true ? warning(parentRoute || matches != null, 'No routes matched location "' + location.pathname + location.search + location.hash + '" ') : void 0;
    true ? warning(matches == null || matches[matches.length - 1].route.element !== void 0 || matches[matches.length - 1].route.Component !== void 0 || matches[matches.length - 1].route.lazy !== void 0, 'Matched leaf route at location "' + location.pathname + location.search + location.hash + '" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.') : void 0;
  }
  let renderedMatches = _renderMatches(matches && matches.map((match) => Object.assign({}, match, {
    params: Object.assign({}, parentParams, match.params),
    pathname: joinPaths([
      parentPathnameBase,
      // Re-encode pathnames that were decoded inside matchRoutes
      navigator.encodeLocation ? navigator.encodeLocation(match.pathname).pathname : match.pathname
    ]),
    pathnameBase: match.pathnameBase === "/" ? parentPathnameBase : joinPaths([
      parentPathnameBase,
      // Re-encode pathnames that were decoded inside matchRoutes
      navigator.encodeLocation ? navigator.encodeLocation(match.pathnameBase).pathname : match.pathnameBase
    ])
  })), parentMatches, dataRouterState, future);
  if (locationArg && renderedMatches) {
    return /* @__PURE__ */ React.createElement(LocationContext.Provider, {
      value: {
        location: _extends2({
          pathname: "/",
          search: "",
          hash: "",
          state: null,
          key: "default"
        }, location),
        navigationType: Action.Pop
      }
    }, renderedMatches);
  }
  return renderedMatches;
}
function DefaultErrorComponent() {
  let error = useRouteError();
  let message = isRouteErrorResponse(error) ? error.status + " " + error.statusText : error instanceof Error ? error.message : JSON.stringify(error);
  let stack = error instanceof Error ? error.stack : null;
  let lightgrey = "rgba(200,200,200, 0.5)";
  let preStyles = {
    padding: "0.5rem",
    backgroundColor: lightgrey
  };
  let codeStyles = {
    padding: "2px 4px",
    backgroundColor: lightgrey
  };
  let devInfo = null;
  if (true) {
    console.error("Error handled by React Router default ErrorBoundary:", error);
    devInfo = /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("p", null, "\u{1F4BF} Hey developer \u{1F44B}"), /* @__PURE__ */ React.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", /* @__PURE__ */ React.createElement("code", {
      style: codeStyles
    }, "ErrorBoundary"), " or", " ", /* @__PURE__ */ React.createElement("code", {
      style: codeStyles
    }, "errorElement"), " prop on your route."));
  }
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h2", null, "Unexpected Application Error!"), /* @__PURE__ */ React.createElement("h3", {
    style: {
      fontStyle: "italic"
    }
  }, message), stack ? /* @__PURE__ */ React.createElement("pre", {
    style: preStyles
  }, stack) : null, devInfo);
}
var defaultErrorElement = /* @__PURE__ */ React.createElement(DefaultErrorComponent, null);
var RenderErrorBoundary = class extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      location: props.location,
      revalidation: props.revalidation,
      error: props.error
    };
  }
  static getDerivedStateFromError(error) {
    return {
      error
    };
  }
  static getDerivedStateFromProps(props, state) {
    if (state.location !== props.location || state.revalidation !== "idle" && props.revalidation === "idle") {
      return {
        error: props.error,
        location: props.location,
        revalidation: props.revalidation
      };
    }
    return {
      error: props.error !== void 0 ? props.error : state.error,
      location: state.location,
      revalidation: props.revalidation || state.revalidation
    };
  }
  componentDidCatch(error, errorInfo) {
    console.error("React Router caught the following error during render", error, errorInfo);
  }
  render() {
    return this.state.error !== void 0 ? /* @__PURE__ */ React.createElement(RouteContext.Provider, {
      value: this.props.routeContext
    }, /* @__PURE__ */ React.createElement(RouteErrorContext.Provider, {
      value: this.state.error,
      children: this.props.component
    })) : this.props.children;
  }
};
function RenderedRoute(_ref) {
  let {
    routeContext,
    match,
    children
  } = _ref;
  let dataRouterContext = React.useContext(DataRouterContext);
  if (dataRouterContext && dataRouterContext.static && dataRouterContext.staticContext && (match.route.errorElement || match.route.ErrorBoundary)) {
    dataRouterContext.staticContext._deepestRenderedBoundaryId = match.route.id;
  }
  return /* @__PURE__ */ React.createElement(RouteContext.Provider, {
    value: routeContext
  }, children);
}
function _renderMatches(matches, parentMatches, dataRouterState, future) {
  var _dataRouterState;
  if (parentMatches === void 0) {
    parentMatches = [];
  }
  if (dataRouterState === void 0) {
    dataRouterState = null;
  }
  if (future === void 0) {
    future = null;
  }
  if (matches == null) {
    var _future;
    if (!dataRouterState) {
      return null;
    }
    if (dataRouterState.errors) {
      matches = dataRouterState.matches;
    } else if ((_future = future) != null && _future.v7_partialHydration && parentMatches.length === 0 && !dataRouterState.initialized && dataRouterState.matches.length > 0) {
      matches = dataRouterState.matches;
    } else {
      return null;
    }
  }
  let renderedMatches = matches;
  let errors = (_dataRouterState = dataRouterState) == null ? void 0 : _dataRouterState.errors;
  if (errors != null) {
    let errorIndex = renderedMatches.findIndex((m) => m.route.id && (errors == null ? void 0 : errors[m.route.id]) !== void 0);
    !(errorIndex >= 0) ? true ? invariant(false, "Could not find a matching route for errors on route IDs: " + Object.keys(errors).join(",")) : invariant(false) : void 0;
    renderedMatches = renderedMatches.slice(0, Math.min(renderedMatches.length, errorIndex + 1));
  }
  let renderFallback = false;
  let fallbackIndex = -1;
  if (dataRouterState && future && future.v7_partialHydration) {
    for (let i = 0; i < renderedMatches.length; i++) {
      let match = renderedMatches[i];
      if (match.route.HydrateFallback || match.route.hydrateFallbackElement) {
        fallbackIndex = i;
      }
      if (match.route.id) {
        let {
          loaderData,
          errors: errors2
        } = dataRouterState;
        let needsToRunLoader = match.route.loader && loaderData[match.route.id] === void 0 && (!errors2 || errors2[match.route.id] === void 0);
        if (match.route.lazy || needsToRunLoader) {
          renderFallback = true;
          if (fallbackIndex >= 0) {
            renderedMatches = renderedMatches.slice(0, fallbackIndex + 1);
          } else {
            renderedMatches = [renderedMatches[0]];
          }
          break;
        }
      }
    }
  }
  return renderedMatches.reduceRight((outlet, match, index) => {
    let error;
    let shouldRenderHydrateFallback = false;
    let errorElement = null;
    let hydrateFallbackElement = null;
    if (dataRouterState) {
      error = errors && match.route.id ? errors[match.route.id] : void 0;
      errorElement = match.route.errorElement || defaultErrorElement;
      if (renderFallback) {
        if (fallbackIndex < 0 && index === 0) {
          warningOnce("route-fallback", false, "No `HydrateFallback` element provided to render during initial hydration");
          shouldRenderHydrateFallback = true;
          hydrateFallbackElement = null;
        } else if (fallbackIndex === index) {
          shouldRenderHydrateFallback = true;
          hydrateFallbackElement = match.route.hydrateFallbackElement || null;
        }
      }
    }
    let matches2 = parentMatches.concat(renderedMatches.slice(0, index + 1));
    let getChildren = () => {
      let children;
      if (error) {
        children = errorElement;
      } else if (shouldRenderHydrateFallback) {
        children = hydrateFallbackElement;
      } else if (match.route.Component) {
        children = /* @__PURE__ */ React.createElement(match.route.Component, null);
      } else if (match.route.element) {
        children = match.route.element;
      } else {
        children = outlet;
      }
      return /* @__PURE__ */ React.createElement(RenderedRoute, {
        match,
        routeContext: {
          outlet,
          matches: matches2,
          isDataRoute: dataRouterState != null
        },
        children
      });
    };
    return dataRouterState && (match.route.ErrorBoundary || match.route.errorElement || index === 0) ? /* @__PURE__ */ React.createElement(RenderErrorBoundary, {
      location: dataRouterState.location,
      revalidation: dataRouterState.revalidation,
      component: errorElement,
      error,
      children: getChildren(),
      routeContext: {
        outlet: null,
        matches: matches2,
        isDataRoute: true
      }
    }) : getChildren();
  }, null);
}
var DataRouterHook = /* @__PURE__ */ (function(DataRouterHook3) {
  DataRouterHook3["UseBlocker"] = "useBlocker";
  DataRouterHook3["UseRevalidator"] = "useRevalidator";
  DataRouterHook3["UseNavigateStable"] = "useNavigate";
  return DataRouterHook3;
})(DataRouterHook || {});
var DataRouterStateHook = /* @__PURE__ */ (function(DataRouterStateHook3) {
  DataRouterStateHook3["UseBlocker"] = "useBlocker";
  DataRouterStateHook3["UseLoaderData"] = "useLoaderData";
  DataRouterStateHook3["UseActionData"] = "useActionData";
  DataRouterStateHook3["UseRouteError"] = "useRouteError";
  DataRouterStateHook3["UseNavigation"] = "useNavigation";
  DataRouterStateHook3["UseRouteLoaderData"] = "useRouteLoaderData";
  DataRouterStateHook3["UseMatches"] = "useMatches";
  DataRouterStateHook3["UseRevalidator"] = "useRevalidator";
  DataRouterStateHook3["UseNavigateStable"] = "useNavigate";
  DataRouterStateHook3["UseRouteId"] = "useRouteId";
  return DataRouterStateHook3;
})(DataRouterStateHook || {});
function getDataRouterConsoleError(hookName) {
  return hookName + " must be used within a data router.  See https://reactrouter.com/v6/routers/picking-a-router.";
}
function useDataRouterContext(hookName) {
  let ctx = React.useContext(DataRouterContext);
  !ctx ? true ? invariant(false, getDataRouterConsoleError(hookName)) : invariant(false) : void 0;
  return ctx;
}
function useDataRouterState(hookName) {
  let state = React.useContext(DataRouterStateContext);
  !state ? true ? invariant(false, getDataRouterConsoleError(hookName)) : invariant(false) : void 0;
  return state;
}
function useRouteContext(hookName) {
  let route = React.useContext(RouteContext);
  !route ? true ? invariant(false, getDataRouterConsoleError(hookName)) : invariant(false) : void 0;
  return route;
}
function useCurrentRouteId(hookName) {
  let route = useRouteContext(hookName);
  let thisRoute = route.matches[route.matches.length - 1];
  !thisRoute.route.id ? true ? invariant(false, hookName + ' can only be used on routes that contain a unique "id"') : invariant(false) : void 0;
  return thisRoute.route.id;
}
function useRouteId() {
  return useCurrentRouteId(DataRouterStateHook.UseRouteId);
}
function useNavigation() {
  let state = useDataRouterState(DataRouterStateHook.UseNavigation);
  return state.navigation;
}
function useMatches() {
  let {
    matches,
    loaderData
  } = useDataRouterState(DataRouterStateHook.UseMatches);
  return React.useMemo(() => matches.map((m) => convertRouteMatchToUiMatch(m, loaderData)), [matches, loaderData]);
}
function useRouteError() {
  var _state$errors;
  let error = React.useContext(RouteErrorContext);
  let state = useDataRouterState(DataRouterStateHook.UseRouteError);
  let routeId = useCurrentRouteId(DataRouterStateHook.UseRouteError);
  if (error !== void 0) {
    return error;
  }
  return (_state$errors = state.errors) == null ? void 0 : _state$errors[routeId];
}
function useNavigateStable() {
  let {
    router
  } = useDataRouterContext(DataRouterHook.UseNavigateStable);
  let id = useCurrentRouteId(DataRouterStateHook.UseNavigateStable);
  let activeRef = React.useRef(false);
  useIsomorphicLayoutEffect(() => {
    activeRef.current = true;
  });
  let navigate = React.useCallback(function(to, options) {
    if (options === void 0) {
      options = {};
    }
    true ? warning(activeRef.current, navigateEffectWarning) : void 0;
    if (!activeRef.current) return;
    if (typeof to === "number") {
      router.navigate(to);
    } else {
      router.navigate(to, _extends2({
        fromRouteId: id
      }, options));
    }
  }, [router, id]);
  return navigate;
}
var alreadyWarned$1 = {};
function warningOnce(key, cond, message) {
  if (!cond && !alreadyWarned$1[key]) {
    alreadyWarned$1[key] = true;
    true ? warning(false, message) : void 0;
  }
}
var alreadyWarned = {};
function warnOnce(key, message) {
  if (!alreadyWarned[message]) {
    alreadyWarned[message] = true;
    console.warn(message);
  }
}
var logDeprecation = (flag, msg, link) => warnOnce(flag, "\u26A0\uFE0F React Router Future Flag Warning: " + msg + ". " + ("You can use the `" + flag + "` future flag to opt-in early. ") + ("For more information, see " + link + "."));
function logV6DeprecationWarnings(renderFuture, routerFuture) {
  if ((renderFuture == null ? void 0 : renderFuture.v7_startTransition) === void 0) {
    logDeprecation("v7_startTransition", "React Router will begin wrapping state updates in `React.startTransition` in v7", "https://reactrouter.com/v6/upgrading/future#v7_starttransition");
  }
  if ((renderFuture == null ? void 0 : renderFuture.v7_relativeSplatPath) === void 0 && (!routerFuture || routerFuture.v7_relativeSplatPath === void 0)) {
    logDeprecation("v7_relativeSplatPath", "Relative route resolution within Splat routes is changing in v7", "https://reactrouter.com/v6/upgrading/future#v7_relativesplatpath");
  }
  if (routerFuture) {
    if (routerFuture.v7_fetcherPersist === void 0) {
      logDeprecation("v7_fetcherPersist", "The persistence behavior of fetchers is changing in v7", "https://reactrouter.com/v6/upgrading/future#v7_fetcherpersist");
    }
    if (routerFuture.v7_normalizeFormMethod === void 0) {
      logDeprecation("v7_normalizeFormMethod", "Casing of `formMethod` fields is being normalized to uppercase in v7", "https://reactrouter.com/v6/upgrading/future#v7_normalizeformmethod");
    }
    if (routerFuture.v7_partialHydration === void 0) {
      logDeprecation("v7_partialHydration", "`RouterProvider` hydration behavior is changing in v7", "https://reactrouter.com/v6/upgrading/future#v7_partialhydration");
    }
    if (routerFuture.v7_skipActionErrorRevalidation === void 0) {
      logDeprecation("v7_skipActionErrorRevalidation", "The revalidation behavior after 4xx/5xx `action` responses is changing in v7", "https://reactrouter.com/v6/upgrading/future#v7_skipactionerrorrevalidation");
    }
  }
}
var START_TRANSITION = "startTransition";
var startTransitionImpl = React[START_TRANSITION];
function MemoryRouter(_ref3) {
  let {
    basename,
    children,
    initialEntries,
    initialIndex,
    future
  } = _ref3;
  let historyRef = React.useRef();
  if (historyRef.current == null) {
    historyRef.current = createMemoryHistory({
      initialEntries,
      initialIndex,
      v5Compat: true
    });
  }
  let history = historyRef.current;
  let [state, setStateImpl] = React.useState({
    action: history.action,
    location: history.location
  });
  let {
    v7_startTransition
  } = future || {};
  let setState = React.useCallback((newState) => {
    v7_startTransition && startTransitionImpl ? startTransitionImpl(() => setStateImpl(newState)) : setStateImpl(newState);
  }, [setStateImpl, v7_startTransition]);
  React.useLayoutEffect(() => history.listen(setState), [history, setState]);
  React.useEffect(() => logV6DeprecationWarnings(future), [future]);
  return /* @__PURE__ */ React.createElement(Router, {
    basename,
    children,
    location: state.location,
    navigationType: state.action,
    navigator: history,
    future
  });
}
function Navigate(_ref4) {
  let {
    to,
    replace: replace2,
    state,
    relative
  } = _ref4;
  !useInRouterContext() ? true ? invariant(
    false,
    // TODO: This error is probably because they somehow have 2 versions of
    // the router loaded. We can help them understand how to avoid that.
    "<Navigate> may be used only in the context of a <Router> component."
  ) : invariant(false) : void 0;
  let {
    future,
    static: isStatic
  } = React.useContext(NavigationContext);
  true ? warning(!isStatic, "<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.") : void 0;
  let {
    matches
  } = React.useContext(RouteContext);
  let {
    pathname: locationPathname
  } = useLocation();
  let navigate = useNavigate();
  let path = resolveTo(to, getResolveToMatches(matches, future.v7_relativeSplatPath), locationPathname, relative === "path");
  let jsonPath = JSON.stringify(path);
  React.useEffect(() => navigate(JSON.parse(jsonPath), {
    replace: replace2,
    state,
    relative
  }), [navigate, jsonPath, relative, replace2, state]);
  return null;
}
function Route(_props) {
  true ? invariant(false, "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.") : invariant(false);
}
function Router(_ref5) {
  let {
    basename: basenameProp = "/",
    children = null,
    location: locationProp,
    navigationType = Action.Pop,
    navigator,
    static: staticProp = false,
    future
  } = _ref5;
  !!useInRouterContext() ? true ? invariant(false, "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.") : invariant(false) : void 0;
  let basename = basenameProp.replace(/^\/*/, "/");
  let navigationContext = React.useMemo(() => ({
    basename,
    navigator,
    static: staticProp,
    future: _extends2({
      v7_relativeSplatPath: false
    }, future)
  }), [basename, future, navigator, staticProp]);
  if (typeof locationProp === "string") {
    locationProp = parsePath(locationProp);
  }
  let {
    pathname = "/",
    search = "",
    hash = "",
    state = null,
    key = "default"
  } = locationProp;
  let locationContext = React.useMemo(() => {
    let trailingPathname = stripBasename(pathname, basename);
    if (trailingPathname == null) {
      return null;
    }
    return {
      location: {
        pathname: trailingPathname,
        search,
        hash,
        state,
        key
      },
      navigationType
    };
  }, [basename, pathname, search, hash, state, key, navigationType]);
  true ? warning(locationContext != null, '<Router basename="' + basename + '"> is not able to match the URL ' + ('"' + pathname + search + hash + '" because it does not start with the ') + "basename, so the <Router> won't render anything.") : void 0;
  if (locationContext == null) {
    return null;
  }
  return /* @__PURE__ */ React.createElement(NavigationContext.Provider, {
    value: navigationContext
  }, /* @__PURE__ */ React.createElement(LocationContext.Provider, {
    children,
    value: locationContext
  }));
}
function Routes(_ref6) {
  let {
    children,
    location
  } = _ref6;
  return useRoutes(createRoutesFromChildren(children), location);
}
var neverSettledPromise = new Promise(() => {
});
function createRoutesFromChildren(children, parentPath) {
  if (parentPath === void 0) {
    parentPath = [];
  }
  let routes = [];
  React.Children.forEach(children, (element, index) => {
    if (!/* @__PURE__ */ React.isValidElement(element)) {
      return;
    }
    let treePath = [...parentPath, index];
    if (element.type === React.Fragment) {
      routes.push.apply(routes, createRoutesFromChildren(element.props.children, treePath));
      return;
    }
    !(element.type === Route) ? true ? invariant(false, "[" + (typeof element.type === "string" ? element.type : element.type.name) + "] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>") : invariant(false) : void 0;
    !(!element.props.index || !element.props.children) ? true ? invariant(false, "An index route cannot have child routes.") : invariant(false) : void 0;
    let route = {
      id: element.props.id || treePath.join("-"),
      caseSensitive: element.props.caseSensitive,
      element: element.props.element,
      Component: element.props.Component,
      index: element.props.index,
      path: element.props.path,
      loader: element.props.loader,
      action: element.props.action,
      errorElement: element.props.errorElement,
      ErrorBoundary: element.props.ErrorBoundary,
      hasErrorBoundary: element.props.ErrorBoundary != null || element.props.errorElement != null,
      shouldRevalidate: element.props.shouldRevalidate,
      handle: element.props.handle,
      lazy: element.props.lazy
    };
    if (element.props.children) {
      route.children = createRoutesFromChildren(element.props.children, treePath);
    }
    routes.push(route);
  });
  return routes;
}

// node_modules/.pnpm/react-router-dom@6.30.6_rea_1fedbfe474f63a9758e14372b46f29b2/node_modules/react-router-dom/dist/index.js
function _extends3() {
  return _extends3 = Object.assign ? Object.assign.bind() : function(n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
    }
    return n;
  }, _extends3.apply(null, arguments);
}
function _objectWithoutPropertiesLoose(r, e) {
  if (null == r) return {};
  var t = {};
  for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
    if (-1 !== e.indexOf(n)) continue;
    t[n] = r[n];
  }
  return t;
}
var defaultMethod = "get";
var defaultEncType = "application/x-www-form-urlencoded";
function isHtmlElement(object) {
  return object != null && typeof object.tagName === "string";
}
function isButtonElement(object) {
  return isHtmlElement(object) && object.tagName.toLowerCase() === "button";
}
function isFormElement(object) {
  return isHtmlElement(object) && object.tagName.toLowerCase() === "form";
}
function isInputElement(object) {
  return isHtmlElement(object) && object.tagName.toLowerCase() === "input";
}
function isModifiedEvent(event) {
  return !!(event.metaKey || event.altKey || event.ctrlKey || event.shiftKey);
}
function shouldProcessLinkClick(event, target) {
  return event.button === 0 && // Ignore everything but left clicks
  (!target || target === "_self") && // Let browser handle "target=_blank" etc.
  !isModifiedEvent(event);
}
var _formDataSupportsSubmitter = null;
function isFormDataSubmitterSupported() {
  if (_formDataSupportsSubmitter === null) {
    try {
      new FormData(
        document.createElement("form"),
        // @ts-expect-error if FormData supports the submitter parameter, this will throw
        0
      );
      _formDataSupportsSubmitter = false;
    } catch (e) {
      _formDataSupportsSubmitter = true;
    }
  }
  return _formDataSupportsSubmitter;
}
var supportedFormEncTypes = /* @__PURE__ */ new Set(["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"]);
function getFormEncType(encType) {
  if (encType != null && !supportedFormEncTypes.has(encType)) {
    true ? warning(false, '"' + encType + '" is not a valid `encType` for `<Form>`/`<fetcher.Form>` ' + ('and will default to "' + defaultEncType + '"')) : void 0;
    return null;
  }
  return encType;
}
function getFormSubmissionInfo(target, basename) {
  let method;
  let action;
  let encType;
  let formData;
  let body;
  if (isFormElement(target)) {
    let attr = target.getAttribute("action");
    action = attr ? stripBasename(attr, basename) : null;
    method = target.getAttribute("method") || defaultMethod;
    encType = getFormEncType(target.getAttribute("enctype")) || defaultEncType;
    formData = new FormData(target);
  } else if (isButtonElement(target) || isInputElement(target) && (target.type === "submit" || target.type === "image")) {
    let form = target.form;
    if (form == null) {
      throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');
    }
    let attr = target.getAttribute("formaction") || form.getAttribute("action");
    action = attr ? stripBasename(attr, basename) : null;
    method = target.getAttribute("formmethod") || form.getAttribute("method") || defaultMethod;
    encType = getFormEncType(target.getAttribute("formenctype")) || getFormEncType(form.getAttribute("enctype")) || defaultEncType;
    formData = new FormData(form, target);
    if (!isFormDataSubmitterSupported()) {
      let {
        name,
        type,
        value
      } = target;
      if (type === "image") {
        let prefix = name ? name + "." : "";
        formData.append(prefix + "x", "0");
        formData.append(prefix + "y", "0");
      } else if (name) {
        formData.append(name, value);
      }
    }
  } else if (isHtmlElement(target)) {
    throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');
  } else {
    method = defaultMethod;
    action = null;
    encType = defaultEncType;
    body = target;
  }
  if (formData && encType === "text/plain") {
    body = formData;
    formData = void 0;
  }
  return {
    action,
    method: method.toLowerCase(),
    encType,
    formData,
    body
  };
}
var _excluded = ["onClick", "relative", "reloadDocument", "replace", "state", "target", "to", "preventScrollReset", "viewTransition"];
var _excluded2 = ["aria-current", "caseSensitive", "className", "end", "style", "to", "viewTransition", "children"];
var _excluded3 = ["fetcherKey", "navigate", "reloadDocument", "replace", "state", "method", "action", "onSubmit", "relative", "preventScrollReset", "viewTransition"];
var REACT_ROUTER_VERSION = "6";
try {
  window.__reactRouterVersion = REACT_ROUTER_VERSION;
} catch (e) {
}
var ViewTransitionContext = /* @__PURE__ */ React2.createContext({
  isTransitioning: false
});
if (true) {
  ViewTransitionContext.displayName = "ViewTransition";
}
var FetchersContext = /* @__PURE__ */ React2.createContext(/* @__PURE__ */ new Map());
if (true) {
  FetchersContext.displayName = "Fetchers";
}
var START_TRANSITION2 = "startTransition";
var startTransitionImpl2 = React2[START_TRANSITION2];
var FLUSH_SYNC = "flushSync";
var flushSyncImpl = ReactDOM[FLUSH_SYNC];
var USE_ID = "useId";
var useIdImpl = React2[USE_ID];
function HistoryRouter(_ref6) {
  let {
    basename,
    children,
    future,
    history
  } = _ref6;
  let [state, setStateImpl] = React2.useState({
    action: history.action,
    location: history.location
  });
  let {
    v7_startTransition
  } = future || {};
  let setState = React2.useCallback((newState) => {
    v7_startTransition && startTransitionImpl2 ? startTransitionImpl2(() => setStateImpl(newState)) : setStateImpl(newState);
  }, [setStateImpl, v7_startTransition]);
  React2.useLayoutEffect(() => history.listen(setState), [history, setState]);
  React2.useEffect(() => logV6DeprecationWarnings(future), [future]);
  return /* @__PURE__ */ React2.createElement(Router, {
    basename,
    children,
    location: state.location,
    navigationType: state.action,
    navigator: history,
    future
  });
}
if (true) {
  HistoryRouter.displayName = "unstable_HistoryRouter";
}
var isBrowser = typeof window !== "undefined" && typeof window.document !== "undefined" && typeof window.document.createElement !== "undefined";
var ABSOLUTE_URL_REGEX = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
var Link = /* @__PURE__ */ React2.forwardRef(function LinkWithRef(_ref7, ref) {
  let {
    onClick,
    relative,
    reloadDocument,
    replace: replace2,
    state,
    target,
    to,
    preventScrollReset,
    viewTransition
  } = _ref7, rest = _objectWithoutPropertiesLoose(_ref7, _excluded);
  let {
    basename
  } = React2.useContext(NavigationContext);
  let absoluteHref;
  let isExternal = false;
  if (typeof to === "string" && ABSOLUTE_URL_REGEX.test(to)) {
    absoluteHref = to;
    if (isBrowser) {
      try {
        let currentUrl = new URL(window.location.href);
        let targetUrl = to.startsWith("//") ? new URL(currentUrl.protocol + to) : new URL(to);
        let path = stripBasename(targetUrl.pathname, basename);
        if (targetUrl.origin === currentUrl.origin && path != null) {
          to = path + targetUrl.search + targetUrl.hash;
        } else {
          isExternal = true;
        }
      } catch (e) {
        true ? warning(false, '<Link to="' + to + '"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.') : void 0;
      }
    }
  }
  let href = useHref(to, {
    relative
  });
  let internalOnClick = useLinkClickHandler(to, {
    replace: replace2,
    state,
    target,
    preventScrollReset,
    relative,
    viewTransition
  });
  function handleClick(event) {
    if (onClick) onClick(event);
    if (!event.defaultPrevented) {
      internalOnClick(event);
    }
  }
  return (
    // eslint-disable-next-line jsx-a11y/anchor-has-content
    /* @__PURE__ */ React2.createElement("a", _extends3({}, rest, {
      href: absoluteHref || href,
      onClick: isExternal || reloadDocument ? onClick : handleClick,
      ref,
      target
    }))
  );
});
if (true) {
  Link.displayName = "Link";
}
var NavLink = /* @__PURE__ */ React2.forwardRef(function NavLinkWithRef(_ref8, ref) {
  let {
    "aria-current": ariaCurrentProp = "page",
    caseSensitive = false,
    className: classNameProp = "",
    end = false,
    style: styleProp,
    to,
    viewTransition,
    children
  } = _ref8, rest = _objectWithoutPropertiesLoose(_ref8, _excluded2);
  let path = useResolvedPath(to, {
    relative: rest.relative
  });
  let location = useLocation();
  let routerState = React2.useContext(DataRouterStateContext);
  let {
    navigator,
    basename
  } = React2.useContext(NavigationContext);
  let isTransitioning = routerState != null && // Conditional usage is OK here because the usage of a data router is static
  // eslint-disable-next-line react-hooks/rules-of-hooks
  useViewTransitionState(path) && viewTransition === true;
  let toPathname = navigator.encodeLocation ? navigator.encodeLocation(path).pathname : path.pathname;
  let locationPathname = location.pathname;
  let nextLocationPathname = routerState && routerState.navigation && routerState.navigation.location ? routerState.navigation.location.pathname : null;
  if (!caseSensitive) {
    locationPathname = locationPathname.toLowerCase();
    nextLocationPathname = nextLocationPathname ? nextLocationPathname.toLowerCase() : null;
    toPathname = toPathname.toLowerCase();
  }
  if (nextLocationPathname && basename) {
    nextLocationPathname = stripBasename(nextLocationPathname, basename) || nextLocationPathname;
  }
  const endSlashPosition = toPathname !== "/" && toPathname.endsWith("/") ? toPathname.length - 1 : toPathname.length;
  let isActive = locationPathname === toPathname || !end && locationPathname.startsWith(toPathname) && locationPathname.charAt(endSlashPosition) === "/";
  let isPending = nextLocationPathname != null && (nextLocationPathname === toPathname || !end && nextLocationPathname.startsWith(toPathname) && nextLocationPathname.charAt(toPathname.length) === "/");
  let renderProps = {
    isActive,
    isPending,
    isTransitioning
  };
  let ariaCurrent = isActive ? ariaCurrentProp : void 0;
  let className;
  if (typeof classNameProp === "function") {
    className = classNameProp(renderProps);
  } else {
    className = [classNameProp, isActive ? "active" : null, isPending ? "pending" : null, isTransitioning ? "transitioning" : null].filter(Boolean).join(" ");
  }
  let style = typeof styleProp === "function" ? styleProp(renderProps) : styleProp;
  return /* @__PURE__ */ React2.createElement(Link, _extends3({}, rest, {
    "aria-current": ariaCurrent,
    className,
    ref,
    style,
    to,
    viewTransition
  }), typeof children === "function" ? children(renderProps) : children);
});
if (true) {
  NavLink.displayName = "NavLink";
}
var Form = /* @__PURE__ */ React2.forwardRef((_ref9, forwardedRef) => {
  let {
    fetcherKey,
    navigate,
    reloadDocument,
    replace: replace2,
    state,
    method = defaultMethod,
    action,
    onSubmit,
    relative,
    preventScrollReset,
    viewTransition
  } = _ref9, props = _objectWithoutPropertiesLoose(_ref9, _excluded3);
  let submit = useSubmit();
  let formAction = useFormAction(action, {
    relative
  });
  let formMethod = method.toLowerCase() === "get" ? "get" : "post";
  let submitHandler = (event) => {
    onSubmit && onSubmit(event);
    if (event.defaultPrevented) return;
    event.preventDefault();
    let submitter = event.nativeEvent.submitter;
    let submitMethod = (submitter == null ? void 0 : submitter.getAttribute("formmethod")) || method;
    submit(submitter || event.currentTarget, {
      fetcherKey,
      method: submitMethod,
      navigate,
      replace: replace2,
      state,
      relative,
      preventScrollReset,
      viewTransition
    });
  };
  return /* @__PURE__ */ React2.createElement("form", _extends3({
    ref: forwardedRef,
    method: formMethod,
    action: formAction,
    onSubmit: reloadDocument ? onSubmit : submitHandler
  }, props));
});
if (true) {
  Form.displayName = "Form";
}
function ScrollRestoration(_ref0) {
  let {
    getKey,
    storageKey
  } = _ref0;
  useScrollRestoration({
    getKey,
    storageKey
  });
  return null;
}
if (true) {
  ScrollRestoration.displayName = "ScrollRestoration";
}
var DataRouterHook2;
(function(DataRouterHook3) {
  DataRouterHook3["UseScrollRestoration"] = "useScrollRestoration";
  DataRouterHook3["UseSubmit"] = "useSubmit";
  DataRouterHook3["UseSubmitFetcher"] = "useSubmitFetcher";
  DataRouterHook3["UseFetcher"] = "useFetcher";
  DataRouterHook3["useViewTransitionState"] = "useViewTransitionState";
})(DataRouterHook2 || (DataRouterHook2 = {}));
var DataRouterStateHook2;
(function(DataRouterStateHook3) {
  DataRouterStateHook3["UseFetcher"] = "useFetcher";
  DataRouterStateHook3["UseFetchers"] = "useFetchers";
  DataRouterStateHook3["UseScrollRestoration"] = "useScrollRestoration";
})(DataRouterStateHook2 || (DataRouterStateHook2 = {}));
function getDataRouterConsoleError2(hookName) {
  return hookName + " must be used within a data router.  See https://reactrouter.com/v6/routers/picking-a-router.";
}
function useDataRouterContext2(hookName) {
  let ctx = React2.useContext(DataRouterContext);
  !ctx ? true ? invariant(false, getDataRouterConsoleError2(hookName)) : invariant(false) : void 0;
  return ctx;
}
function useDataRouterState2(hookName) {
  let state = React2.useContext(DataRouterStateContext);
  !state ? true ? invariant(false, getDataRouterConsoleError2(hookName)) : invariant(false) : void 0;
  return state;
}
function useLinkClickHandler(to, _temp) {
  let {
    target,
    replace: replaceProp,
    state,
    preventScrollReset,
    relative,
    viewTransition
  } = _temp === void 0 ? {} : _temp;
  let navigate = useNavigate();
  let location = useLocation();
  let path = useResolvedPath(to, {
    relative
  });
  return React2.useCallback((event) => {
    if (shouldProcessLinkClick(event, target)) {
      event.preventDefault();
      let replace2 = replaceProp !== void 0 ? replaceProp : createPath(location) === createPath(path);
      navigate(to, {
        replace: replace2,
        state,
        preventScrollReset,
        relative,
        viewTransition
      });
    }
  }, [location, navigate, path, replaceProp, state, target, to, preventScrollReset, relative, viewTransition]);
}
function validateClientSideSubmission() {
  if (typeof document === "undefined") {
    throw new Error("You are calling submit during the server render. Try calling submit within a `useEffect` or callback instead.");
  }
}
var fetcherId = 0;
var getUniqueFetcherId = () => "__" + String(++fetcherId) + "__";
function useSubmit() {
  let {
    router
  } = useDataRouterContext2(DataRouterHook2.UseSubmit);
  let {
    basename
  } = React2.useContext(NavigationContext);
  let currentRouteId = useRouteId();
  return React2.useCallback(function(target, options) {
    if (options === void 0) {
      options = {};
    }
    validateClientSideSubmission();
    let {
      action,
      method,
      encType,
      formData,
      body
    } = getFormSubmissionInfo(target, basename);
    if (options.navigate === false) {
      let key = options.fetcherKey || getUniqueFetcherId();
      router.fetch(key, currentRouteId, options.action || action, {
        preventScrollReset: options.preventScrollReset,
        formData,
        body,
        formMethod: options.method || method,
        formEncType: options.encType || encType,
        flushSync: options.flushSync
      });
    } else {
      router.navigate(options.action || action, {
        preventScrollReset: options.preventScrollReset,
        formData,
        body,
        formMethod: options.method || method,
        formEncType: options.encType || encType,
        replace: options.replace,
        state: options.state,
        fromRouteId: currentRouteId,
        flushSync: options.flushSync,
        viewTransition: options.viewTransition
      });
    }
  }, [router, basename, currentRouteId]);
}
function useFormAction(action, _temp2) {
  let {
    relative
  } = _temp2 === void 0 ? {} : _temp2;
  let {
    basename
  } = React2.useContext(NavigationContext);
  let routeContext = React2.useContext(RouteContext);
  !routeContext ? true ? invariant(false, "useFormAction must be used inside a RouteContext") : invariant(false) : void 0;
  let [match] = routeContext.matches.slice(-1);
  let path = _extends3({}, useResolvedPath(action ? action : ".", {
    relative
  }));
  let location = useLocation();
  if (action == null) {
    path.search = location.search;
    let params = new URLSearchParams(path.search);
    let indexValues = params.getAll("index");
    let hasNakedIndexParam = indexValues.some((v) => v === "");
    if (hasNakedIndexParam) {
      params.delete("index");
      indexValues.filter((v) => v).forEach((v) => params.append("index", v));
      let qs = params.toString();
      path.search = qs ? "?" + qs : "";
    }
  }
  if ((!action || action === ".") && match.route.index) {
    path.search = path.search ? path.search.replace(/^\?/, "?index&") : "?index";
  }
  if (basename !== "/") {
    path.pathname = path.pathname === "/" ? basename : joinPaths([basename, path.pathname]);
  }
  return createPath(path);
}
var SCROLL_RESTORATION_STORAGE_KEY = "react-router-scroll-positions";
var savedScrollPositions = {};
function useScrollRestoration(_temp4) {
  let {
    getKey,
    storageKey
  } = _temp4 === void 0 ? {} : _temp4;
  let {
    router
  } = useDataRouterContext2(DataRouterHook2.UseScrollRestoration);
  let {
    restoreScrollPosition,
    preventScrollReset
  } = useDataRouterState2(DataRouterStateHook2.UseScrollRestoration);
  let {
    basename
  } = React2.useContext(NavigationContext);
  let location = useLocation();
  let matches = useMatches();
  let navigation = useNavigation();
  React2.useEffect(() => {
    window.history.scrollRestoration = "manual";
    return () => {
      window.history.scrollRestoration = "auto";
    };
  }, []);
  usePageHide(React2.useCallback(() => {
    if (navigation.state === "idle") {
      let key = (getKey ? getKey(location, matches) : null) || location.key;
      savedScrollPositions[key] = window.scrollY;
    }
    try {
      sessionStorage.setItem(storageKey || SCROLL_RESTORATION_STORAGE_KEY, JSON.stringify(savedScrollPositions));
    } catch (error) {
      true ? warning(false, "Failed to save scroll positions in sessionStorage, <ScrollRestoration /> will not work properly (" + error + ").") : void 0;
    }
    window.history.scrollRestoration = "auto";
  }, [storageKey, getKey, navigation.state, location, matches]));
  if (typeof document !== "undefined") {
    React2.useLayoutEffect(() => {
      try {
        let sessionPositions = sessionStorage.getItem(storageKey || SCROLL_RESTORATION_STORAGE_KEY);
        if (sessionPositions) {
          savedScrollPositions = JSON.parse(sessionPositions);
        }
      } catch (e) {
      }
    }, [storageKey]);
    React2.useLayoutEffect(() => {
      let getKeyWithoutBasename = getKey && basename !== "/" ? (location2, matches2) => getKey(
        // Strip the basename to match useLocation()
        _extends3({}, location2, {
          pathname: stripBasename(location2.pathname, basename) || location2.pathname
        }),
        matches2
      ) : getKey;
      let disableScrollRestoration = router == null ? void 0 : router.enableScrollRestoration(savedScrollPositions, () => window.scrollY, getKeyWithoutBasename);
      return () => disableScrollRestoration && disableScrollRestoration();
    }, [router, basename, getKey]);
    React2.useLayoutEffect(() => {
      if (restoreScrollPosition === false) {
        return;
      }
      if (typeof restoreScrollPosition === "number") {
        window.scrollTo(0, restoreScrollPosition);
        return;
      }
      if (location.hash) {
        let el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (el) {
          el.scrollIntoView();
          return;
        }
      }
      if (preventScrollReset === true) {
        return;
      }
      window.scrollTo(0, 0);
    }, [location, restoreScrollPosition, preventScrollReset]);
  }
}
function usePageHide(callback, options) {
  let {
    capture
  } = options || {};
  React2.useEffect(() => {
    let opts = capture != null ? {
      capture
    } : void 0;
    window.addEventListener("pagehide", callback, opts);
    return () => {
      window.removeEventListener("pagehide", callback, opts);
    };
  }, [callback, capture]);
}
function useViewTransitionState(to, opts) {
  if (opts === void 0) {
    opts = {};
  }
  let vtContext = React2.useContext(ViewTransitionContext);
  !(vtContext != null) ? true ? invariant(false, "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?") : invariant(false) : void 0;
  let {
    basename
  } = useDataRouterContext2(DataRouterHook2.useViewTransitionState);
  let path = useResolvedPath(to, {
    relative: opts.relative
  });
  if (!vtContext.isTransitioning) {
    return false;
  }
  let currentPath = stripBasename(vtContext.currentLocation.pathname, basename) || vtContext.currentLocation.pathname;
  let nextPath = stripBasename(vtContext.nextLocation.pathname, basename) || vtContext.nextLocation.pathname;
  return matchPath(path.pathname, nextPath) != null || matchPath(path.pathname, currentPath) != null;
}

// src/client/seat-sidebar.ts
var HOST_SELECTOR = "[data-tdm-sidebar-host]";
var WORKSPACES_ANCHOR = '[data-slot="sidebar.workspaces"]';
var ROOT_ATTR = "data-tdm-sidebar-root";
var REGION_ATTR = "data-tdm-sidebar-region";
var HIDE_ATTR = "data-tdm-sidebar-hide";
function seatSidebar(controller) {
  let root;
  let host;
  let region;
  let hidden = [];
  let scheduled = 0;
  const paint = () => {
    const open = controller.getSnapshot().open;
    document.documentElement.toggleAttribute("data-tdm-active", open);
    const nextRoot = sidebarRoot();
    const nextRegion = nextRoot ? regionSeat(nextRoot) : void 0;
    if (!nextRoot || !nextRegion) return;
    if (root !== nextRoot) {
      clearOverlay();
      root = nextRoot;
      root.setAttribute(ROOT_ATTR, "");
    }
    if (region !== nextRegion) {
      region?.removeAttribute(REGION_ATTR);
      region = nextRegion;
      region.setAttribute(REGION_ATTR, "");
    }
    host = placeHost(region, host);
    hidden = open ? hideSessionSurface(root, hidden) : releaseHidden(hidden);
  };
  const schedule = () => {
    if (scheduled !== 0) return;
    scheduled = window.setTimeout(() => {
      scheduled = 0;
      paint();
    }, 0);
  };
  const observer = new MutationObserver(schedule);
  observer.observe(document.body, { childList: true, subtree: true });
  const stop = controller.subscribe(paint);
  paint();
  return () => {
    stop();
    observer.disconnect();
    if (scheduled !== 0) window.clearTimeout(scheduled);
    clearOverlay();
    document.documentElement.removeAttribute("data-tdm-active");
  };
  function clearOverlay() {
    host?.remove();
    host = void 0;
    region?.removeAttribute(REGION_ATTR);
    region = void 0;
    root?.removeAttribute(ROOT_ATTR);
    root = void 0;
    for (const block of hidden) block.removeAttribute(HIDE_ATTR);
    hidden = [];
  }
  function releaseHidden(previous) {
    for (const block of previous) block.removeAttribute(HIDE_ATTR);
    return [];
  }
}
function placeHost(region, current) {
  if (current?.isConnected && current.parentElement === region) return current;
  current?.remove();
  const host = document.createElement("div");
  host.setAttribute("data-tdm-sidebar-host", "");
  region.append(host);
  return host;
}
function sidebarRoot() {
  const region = seatOf(WORKSPACES_ANCHOR);
  if (!region) return void 0;
  const action = newSessionButton();
  for (let candidate = region.parentElement; candidate && candidate !== document.body; candidate = candidate.parentElement) {
    if (candidate.hasAttribute("data-sidebar-scrollport")) continue;
    const chrome = candidate.querySelector('[data-slot="sidebar.brand.mark"], [data-slot="sidebar.brand.name"], [data-slot="sidebar.footer.action"], [data-slot="sidebar.settings"]');
    const ownsChrome = chrome && blockHolding(candidate, chrome) !== candidate;
    if (action && candidate.contains(action) || ownsChrome) return candidate;
  }
  return region.parentElement ?? void 0;
}
function regionSeat(root) {
  const anchored = seatOf(WORKSPACES_ANCHOR);
  return anchored && root.contains(anchored) && anchored !== root ? anchored : void 0;
}
function seatOf(selector) {
  for (const anchor of document.querySelectorAll(selector)) {
    if (!(anchor instanceof HTMLElement) || !isVisible(anchor)) continue;
    const seat = boxAncestor(anchor);
    if (seat && isVisible(seat)) return seat;
  }
  return void 0;
}
function boxAncestor(anchor) {
  let node = anchor.parentElement;
  while (node) {
    if (!isContents(node)) return node;
    node = node.parentElement;
  }
  return void 0;
}
function isContents(node) {
  const inline = node.getAttribute("style") ?? "";
  if (/display:\s*contents/.test(inline)) return true;
  return typeof getComputedStyle === "function" && getComputedStyle(node).display === "contents";
}
function isVisible(node) {
  if (!node.isConnected) return false;
  if (typeof getComputedStyle !== "function") return true;
  for (let cursor = node; cursor && cursor !== document.body; cursor = cursor.parentElement) {
    let display = "";
    try {
      display = getComputedStyle(cursor).display;
    } catch {
      display = "";
    }
    if (display === "none") return false;
  }
  return true;
}
function newSessionButton(root = document) {
  return Array.from(root.querySelectorAll("button")).find((button) => /new session|new chat|新建会话|新会话/.test(`${button.getAttribute("aria-label") ?? ""} ${button.textContent ?? ""}`.toLowerCase()) && button.closest(WORKSPACES_ANCHOR) === null && isVisible(button));
}
function hideSessionSurface(root, previous) {
  const next = ['[data-slot="sidebar.panellist"]', '[data-slot="sidebar.quickSwitcher"]', '[data-slot="sidebar.primaryNavigation"]'].flatMap((selector) => Array.from(root.querySelectorAll(selector))).map((node) => blockHolding(root, node)).filter((node, index, nodes) => {
    if (!node) return false;
    return nodes.indexOf(node) === index && !node.querySelector('[data-slot="sidebar.brand.mark"], [data-slot="sidebar.footer.action"], [data-slot="sidebar.settings"], [data-tdm-sidebar-host]');
  });
  for (const block of previous) {
    if (!next.includes(block)) block.removeAttribute(HIDE_ATTR);
  }
  for (const block of next) block.setAttribute(HIDE_ATTR, "");
  return next;
}
function blockHolding(root, node) {
  return Array.from(root.children).find((child) => child instanceof HTMLElement && child.contains(node));
}

// src/client/api.ts
var ApiError = class extends Error {
  code;
  constructor(message, code) {
    super(message);
    this.name = "ApiError";
    this.code = code;
  }
};
async function api(path, init) {
  const response = await fetch(`/api/taichi-dsh-media${path}`, {
    cache: "no-store",
    ...init,
    headers: {
      ...init?.body ? { "content-type": "application/json" } : {},
      ...init?.headers || {}
    }
  });
  const body = await response.json();
  if (!response.ok || body.error) throw new ApiError(body.error || `\u8BF7\u6C42\u5931\u8D25\uFF08${response.status}\uFF09`, body.code);
  return body;
}

// src/client/locale-context.tsx
var import_react = __toESM(require("react"), 1);
var import_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
var LocaleContext = import_react.default.createContext(null);
function LocaleProvider({
  t,
  children
}) {
  const [toast, setToast] = import_react.default.useState(null);
  const seq = import_react.default.useRef(0);
  const pushToast = import_react.default.useCallback((text, tone) => {
    seq.current += 1;
    setToast({ id: seq.current, text, tone });
  }, []);
  const value = import_react.default.useMemo(() => ({ t, pushToast }), [t, pushToast]);
  return /* @__PURE__ */ import_react.default.createElement(LocaleContext.Provider, { value }, children, toast ? /* @__PURE__ */ import_react.default.createElement(
    import_dsh_client_ui_primitives.Toast,
    {
      key: toast.id,
      text: toast.text,
      tone: toast.tone,
      holdMs: 2400,
      onDone: () => setToast((current) => current?.id === toast.id ? null : current)
    }
  ) : null);
}
function useLocale() {
  const value = import_react.default.useContext(LocaleContext);
  if (!value) throw new Error("LocaleProvider missing");
  return value;
}

// src/client/locale/en.ts
var en = {
  brand: "Duoyue",
  brandDescription: "Library, search, discover, and browse. Manga, galleries, and wallpapers share one category, plus novels, video, and music.",
  primitivesMissing: "Required UI components are missing from this host. Upgrade Desktop and try again.",
  navLibrary: "Library",
  navSearch: "Search",
  navNovel: "Novels",
  navManga: "Manga",
  navVideo: "Video",
  navAudio: "Music",
  navRules: "Sources",
  navSettings: "Settings",
  navAria: "Duoyue navigation",
  titleLibrary: "Library / History",
  titleSearch: "Search",
  titleNovel: "Novels",
  titleManga: "Manga",
  titleVideo: "Video",
  titleAudio: "Music",
  titleRules: "Source rules",
  titleSettings: "Settings",
  titleCatalog: "Contents",
  titleReadNovel: "Novel reader",
  titleReadManga: "Manga reader",
  titlePlayVideo: "Video player",
  titlePlayAudio: "Audio player",
  back: "Back",
  close: "Close",
  cancel: "Cancel",
  confirm: "Confirm",
  delete: "Delete",
  open: "Open",
  resume: "Resume",
  loading: "Loading\u2026",
  goSearch: "Go to search",
  goRules: "Manage sources",
  kindAll: "All",
  kindManga: "Manga",
  kindNovel: "Novel",
  kindVideo: "Video",
  kindAudio: "Music",
  libraryTabs: "Favorites and history",
  libraryFavorites: "Favorites",
  libraryHistory: "History",
  libraryClearHistory: "Clear history",
  libraryClearTitle: "Clear history?",
  libraryClearDescription: "This removes all history. Favorites are kept.",
  libraryClearConfirm: "Clear",
  libraryEmptyFavorites: "No favorites yet. Try search or discover.",
  libraryEmptyHistory: "No history yet.",
  libraryUnknownSource: "Unknown source",
  libraryProgressNovel: "At {name}",
  libraryProgressManga: "At {name}",
  libraryProgressVideo: "At {name}",
  libraryProgressAudio: "At {name}",
  libraryDeleteHistory: "Remove history",
  searchKeyword: "Search keyword",
  searchPlaceholder: "Search enabled sources",
  searchSubmit: "Search",
  searchSearching: "Searching\u2026",
  searchScope: "Search scope",
  searchHint: "Enter a keyword to search. Results are grouped by novels, manga, video, and music.",
  searchNeedKeyword: "Enter a keyword.",
  searchEmptyGroup: "None",
  searchGroupCount: "{kind} ({count})",
  searchNextPage: "Next page",
  searchLoadingMore: "Loading\u2026",
  searchSourceError: "{source}: {message}",
  discoverSource: "Source",
  discoverCategory: "Category",
  discoverLoadingSources: "Loading {kind} sources\u2026",
  discoverNoSources: "No available {kind} sources.",
  discoverNoCategory: "No categories",
  discoverNoMap: "This source has no discover pages.",
  discoverEmpty: "This category is empty.",
  discoverNextPage: "Next page",
  discoverLoadingMore: "Loading\u2026",
  listNoMore: "No more",
  rulesSettings: "Settings",
  rulesSettingsTitle: "Source test settings",
  rulesSettingsSave: "Save",
  rulesImport: "Import",
  rulesImportPlaceholder: "Paste ESO JSON, a JSON array, an eso:// rule, or a rule URL",
  rulesImportLabel: "Rule text",
  rulesImportAction: "Import",
  rulesImportFile: "Choose file",
  rulesImportShow: "Import rules",
  rulesImportHide: "Hide",
  rulesImportConfirm: "Confirm import",
  rulesKindGroup: "Rule type",
  rulesNeedKind: "Choose a rule type first.",
  rulesFileError: "Could not read that file.",
  rulesScriptWarning: "Scripts in these rules run on this machine and can make network requests. Confirm to save.",
  rulesScriptTitle: "Import rules that contain scripts?",
  rulesPendingKind: "Type required",
  rulesHasScript: "Has script",
  rulesUnsupported: "Unsupported now",
  rulesMorePreview: "{count} more",
  rulesImported: "Imported",
  rulesSourceCount: "{count} sources",
  rulesFilter: "Filter by type",
  rulesSearchLabel: "Search imported sources",
  rulesSearchPlaceholder: "Search by name, site, or author",
  rulesStatus: "Filter by status",
  rulesStatusAll: "Any status",
  rulesCountLabel: "{label} {count}",
  rulesLoading: "Loading sources\u2026",
  rulesEmptyAll: "No sources imported yet.",
  rulesEmptyKind: "No sources in this category.",
  rulesEmptyFilter: "No sources match.",
  rulesEnabled: "Enabled",
  rulesDisabled: "Disabled",
  rulesToggleEnable: "Enable {name}",
  rulesWillReplace: "Will replace",
  rulesWillAdd: "Will add",
  rulesSelect: "Select {name}",
  rulesSelectAll: "Select visible",
  rulesSelected: "{count} selected",
  rulesEnableSelected: "Enable",
  rulesDisableSelected: "Disable",
  rulesExport: "Export",
  rulesExported: "Exported {count} rules.",
  rulesTest: "Test",
  rulesTestVisible: "Test visible",
  rulesDeleteUnavailable: "Delete unavailable",
  rulesTesting: "Testing\u2026",
  rulesTestDone: "Test done: {ok} passed \xB7 {fail} failed \xB7 {skip} skipped",
  rulesTestOk: "Passed",
  rulesTestFail: "Failed",
  rulesTestSkip: "Skipped",
  rulesTestRunning: "Testing",
  rulesTestShowFail: "Show failed",
  rulesTestClear: "Clear results",
  rulesTestNeedSelect: "Select sources to test, or test the visible list.",
  rulesDetail: "Details",
  rulesGoDiscover: "Open discover",
  rulesDeleteTitle: "Delete source?",
  rulesDeleteDescription: "Delete \u201C{name}\u201D. Matching favorites and history are removed too.",
  rulesDeleteMany: "Delete {count} sources. Matching favorites and history are removed too.",
  rulesDeleteNamed: "Delete {name}",
  rulesDeleteConfirm: "Delete",
  rulesSaved: "Imported {count} rules.",
  rulesUpdated: "Updated {count} rules.",
  rulesSavedMixed: "Imported {created} and updated {updated}.",
  rulesNothingSaved: "No new rules were saved.",
  rulesDeleted: "Deleted {name}.",
  rulesBatchEnabled: "Enabled {count}.",
  rulesBatchDisabled: "Disabled {count}.",
  rulesBatchDeleted: "Deleted {count}.",
  rulesKindChanged: "Changed \u201C{name}\u201D to {kind}.",
  rulesRetry: "Retry",
  rulesRejected: "{name}: {reason}",
  errNO_RULE: "No rules found. Paste ESO JSON, a JSON array, or an eso:// rule.",
  errEMPTY_PASTE: "Paste a rule first.",
  errBAD_FORMAT: "Unsupported format. Paste ESO JSON, a JSON array, or an eso:// rule.",
  errBAD_JSON: "Could not parse JSON. Paste ESO JSON, a JSON array, or an eso:// rule.",
  errNOT_RULE: "Not an ESO rule.",
  errESO_DECODE: "Could not decode the eso:// rule.",
  errUNSUPPORTED_TYPE: "Content type {type} is not supported yet.",
  errURL_INVALID: "Invalid link.",
  errURL_PROTOCOL: "Only http or https links are supported.",
  errURL_DOWNLOAD: "Could not download the rule.",
  errURL_HTTP: "Could not download the rule.",
  errRULE_TOO_LARGE: "The rule is too large.",
  errURL_EMPTY: "The link had no rule content.",
  errSOURCE_NOT_FOUND: "Source not found.",
  errRULE_UNREADABLE: "Could not read this rule.",
  errMISSING_TEXT: "Submit the rule text to import.",
  errBAD_KIND: "Choose manga, novel, video, or music.",
  errMISSING_ID: "Choose a source.",
  errBAD_ENABLED: "Choose whether to enable or disable the source.",
  errBAD_ACTION: "Choose enable, disable, or delete.",
  errBAD_IDS: "Choose a source.",
  errBAD_REQUEST: "The request format is invalid.",
  errLIST_FAILED: "Could not load sources.",
  errIMPORT_FAILED: "Could not import rules.",
  errDELETE_FAILED: "Could not delete the rule.",
  errENABLE_FAILED: "Could not update the source.",
  errBATCH_FAILED: "Could not update these sources.",
  errKIND_FAILED: "Could not change the rule type.",
  errEXPORT_FAILED: "Could not export rules.",
  settingsSearch: "Search",
  settingsConcurrency: "Concurrency",
  settingsConcurrencyLabel: "Search concurrency",
  settingsTestKeyword: "Source test keyword",
  settingsTestKeywordHint: "Used when testing sources. Each source search runs with this keyword. Leave empty to reset to \u201C\u6D4B\u8BD5\u201D.",
  settingsTestKeywordPlaceholder: "\u6D4B\u8BD5",
  settingsTestKeywordLabel: "Source test keyword",
  settingsDefaultKind: "Default search type",
  settingsReading: "Reading",
  settingsFontSize: "Font size",
  settingsFontSmall: "S",
  settingsFontMedium: "M",
  settingsFontLarge: "L",
  settingsBackground: "Background",
  settingsBgDefault: "Paper",
  settingsBgSoft: "Warm",
  settingsBgDark: "Night",
  settingsLineHeight: "Line height",
  settingsLineCompact: "Tight",
  settingsLineNormal: "Normal",
  settingsLineRelaxed: "Loose",
  settingsContentWidth: "Column width",
  settingsWidthNarrow: "Narrow",
  settingsWidthRegular: "Regular",
  settingsWidthWide: "Wide",
  readerBack: "Back",
  readerTop: "Top",
  readerBottom: "Bottom",
  bookAuthor: "Author",
  bookSource: "Source",
  bookLatest: "Latest",
  bookProgress: "Progress",
  bookSynopsis: "Synopsis",
  bookAuthorUnknown: "Unknown",
  settingsPlayback: "Playback",
  settingsRate: "Default speed",
  settingsData: "Data",
  settingsDataHint: "Rules, library, and settings live in this folder. Uninstalling the plugin does not delete them.",
  settingsDataFallback: "Data folder is provided by the host.",
  catalogFavorite: "Favorite",
  catalogFavorited: "Favorited",
  catalogLoading: "Loading contents\u2026",
  catalogEmptyNovel: "No chapters.",
  catalogEmptyManga: "No chapters.",
  catalogEmptyVideo: "No episodes.",
  catalogEmptyAudio: "No tracks.",
  catalogResumeMarkerNovel: "Resume",
  catalogResumeMarkerManga: "Resume",
  catalogResumeMarkerVideo: "Resume",
  catalogResumeMarkerAudio: "Resume",
  catalogResumeLaterNovel: "The resume chapter is further down. Load more to reach it.",
  catalogResumeLaterManga: "The resume chapter is further down. Load more to reach it.",
  catalogResumeLaterVideo: "The resume episode is further down. Load more to reach it.",
  catalogResumeLaterAudio: "The resume track is further down. Load more to reach it.",
  catalogLoadMore: "Load more",
  catalogLoadingMore: "Loading\u2026",
  catalogContinueNovel: "Continue reading",
  catalogContinueManga: "Continue",
  catalogContinueVideo: "Continue watching",
  catalogContinueAudio: "Continue listening",
  catalogStartNovel: "Start reading",
  catalogStartManga: "Start",
  catalogStartVideo: "Start watching",
  catalogStartAudio: "Start listening",
  catalogOrder: "Order",
  catalogOrderAsc: "Oldest",
  catalogOrderDesc: "Newest",
  catalogFilterNovel: "Filter chapters",
  catalogFilterManga: "Filter chapters",
  catalogFilterVideo: "Filter episodes",
  catalogFilterAudio: "Filter tracks",
  catalogFilterPlaceholderNovel: "Search chapters",
  catalogFilterPlaceholderManga: "Search chapters",
  catalogFilterPlaceholderVideo: "Search episodes",
  catalogFilterPlaceholderAudio: "Search tracks",
  catalogFilterEmptyNovel: "No matching chapters.",
  catalogFilterEmptyManga: "No matching chapters.",
  catalogFilterEmptyVideo: "No matching episodes.",
  catalogFilterEmptyAudio: "No matching tracks.",
  catalogJumpProgress: "Back to progress",
  catalogExpand: "More",
  catalogCollapse: "Less",
  catalogBackToTop: "Back to top",
  catalogToc: "Contents",
  catalogLoadedCountNovel: "{count} chapters loaded",
  catalogLoadedCountManga: "{count} chapters loaded",
  catalogLoadedCountVideo: "{count} episodes loaded",
  catalogLoadedCountAudio: "{count} tracks loaded",
  catalogLoadedMoreNovel: "{count} chapters loaded\u2026",
  catalogLoadedMoreManga: "{count} chapters loaded\u2026",
  catalogLoadedMoreVideo: "{count} episodes loaded\u2026",
  catalogLoadedMoreAudio: "{count} tracks loaded\u2026",
  novelFontSize: "Font size",
  novelLoading: "Loading text\u2026",
  novelEmpty: "This chapter has no text.",
  novelPrev: "Previous",
  novelNext: "Next",
  novelToc: "Contents",
  novelChapters: "Chapters",
  novelSettings: "Settings",
  novelBackground: "Background",
  novelTocClose: "Close contents",
  novelSettingsClose: "Close settings",
  tocJumpCurrentNovel: "Current chapter",
  tocJumpCurrentManga: "Current chapter",
  tocJumpCurrentVideo: "Current episode",
  tocJumpCurrentAudio: "Current track",
  novelTools: "Reading tools",
  novelBookDetail: "Book",
  novelAddShelf: "Shelf",
  novelOnShelf: "Saved",
  novelNightMode: "Night",
  novelDayMode: "Day",
  novelRailToc: "TOC",
  novelRailSettings: "Set",
  mangaLoading: "Loading images\u2026",
  mangaEmpty: "This chapter has no images.",
  mangaImageFailed: "Image {index} failed to load",
  mangaRetry: "Retry",
  mangaPage: "{current} / {total}",
  mangaPageEmpty: "No pages in this chapter yet.",
  mangaPageTool: "Page",
  mangaPageJump: "Go to page",
  mangaPageGo: "Go",
  mangaPageClose: "Close page jump",
  mangaEnd: "This is the last chapter.",
  mangaPrev: "Previous",
  mangaNext: "Next",
  mediaLoading: "Fetching playback URL\u2026",
  mediaEmpty: "No playable URL.",
  mediaLines: "Streams",
  mediaLine: "Stream {index}",
  mediaSettings: "Settings",
  mediaSettingsTitle: "Playback",
  mediaSettingsClose: "Close settings",
  videoPrev: "Previous",
  videoNext: "Next",
  audioPrev: "Previous",
  audioNext: "Next",
  audioPlay: "Play",
  audioPause: "Pause",
  audioClose: "Close",
  audioProgress: "Progress",
  audioBar: "Now playing",
  audioFallbackInitial: "A",
  chapterOf: "{current} / {total}",
  coverFallback: "D",
  dateAt: "{month}/{day} {hour}:{minute}"
};

// src/client/locale/zh.ts
var zh = {
  brand: "\u591A\u9605",
  brandDescription: "\u6536\u85CF\u3001\u641C\u7D22\u3001\u53D1\u73B0\u4E0E\u6D4F\u89C8\u3002\u6F2B\u753B\u3001\u56FE\u96C6\u548C\u58C1\u7EB8\u4E3A\u540C\u4E00\u7C7B\uFF0C\u53E6\u6709\u5C0F\u8BF4\u3001\u89C6\u9891\u4E0E\u97F3\u4E50\u3002",
  primitivesMissing: "\u5F53\u524D\u5BBF\u4E3B\u7F3A\u5C11\u5FC5\u8981\u7684\u754C\u9762\u7EC4\u4EF6\uFF0C\u591A\u9605\u65E0\u6CD5\u542F\u52A8\u3002\u8BF7\u5347\u7EA7 Desktop \u540E\u91CD\u8BD5\u3002",
  navLibrary: "\u6536\u85CF",
  navSearch: "\u641C\u7D22",
  navNovel: "\u5C0F\u8BF4",
  navManga: "\u6F2B\u753B",
  navVideo: "\u89C6\u9891",
  navAudio: "\u97F3\u4E50",
  navRules: "\u89C4\u5219",
  navSettings: "\u8BBE\u7F6E",
  navAria: "\u591A\u9605\u5BFC\u822A",
  titleLibrary: "\u6536\u85CF/\u5386\u53F2",
  titleSearch: "\u641C\u7D22",
  titleNovel: "\u5C0F\u8BF4",
  titleManga: "\u6F2B\u753B",
  titleVideo: "\u89C6\u9891",
  titleAudio: "\u97F3\u4E50",
  titleRules: "\u89C4\u5219\u7BA1\u7406",
  titleSettings: "\u8BBE\u7F6E",
  titleCatalog: "\u76EE\u5F55",
  titleReadNovel: "\u5C0F\u8BF4\u9605\u8BFB",
  titleReadManga: "\u6F2B\u753B\u6D4F\u89C8",
  titlePlayVideo: "\u89C6\u9891\u64AD\u653E",
  titlePlayAudio: "\u97F3\u9891\u64AD\u653E",
  back: "\u8FD4\u56DE",
  close: "\u5173\u95ED",
  cancel: "\u53D6\u6D88",
  confirm: "\u786E\u8BA4",
  delete: "\u5220\u9664",
  open: "\u6253\u5F00",
  resume: "\u7EED\u8BFB",
  loading: "\u6B63\u5728\u52A0\u8F7D\u2026",
  goSearch: "\u53BB\u641C\u7D22",
  goRules: "\u53BB\u89C4\u5219\u7BA1\u7406",
  kindAll: "\u5168\u90E8",
  kindManga: "\u6F2B\u753B",
  kindNovel: "\u5C0F\u8BF4",
  kindVideo: "\u89C6\u9891",
  kindAudio: "\u97F3\u4E50",
  libraryTabs: "\u6536\u85CF\u4E0E\u5386\u53F2",
  libraryFavorites: "\u6536\u85CF",
  libraryHistory: "\u5386\u53F2",
  libraryClearHistory: "\u6E05\u7A7A\u5386\u53F2",
  libraryClearTitle: "\u6E05\u7A7A\u5386\u53F2\u8BB0\u5F55\uFF1F",
  libraryClearDescription: "\u5C06\u5220\u9664\u5168\u90E8\u5386\u53F2\uFF0C\u6536\u85CF\u4E0D\u53D7\u5F71\u54CD\u3002",
  libraryClearConfirm: "\u6E05\u7A7A",
  libraryEmptyFavorites: "\u8FD8\u6CA1\u6709\u6536\u85CF\u3002\u53BB\u641C\u7D22\u6216\u53D1\u73B0\u770B\u770B\u3002",
  libraryEmptyHistory: "\u8FD8\u6CA1\u6709\u5386\u53F2\u8BB0\u5F55\u3002",
  libraryUnknownSource: "\u672A\u77E5\u6E90",
  libraryProgressNovel: "\u8BFB\u5230 {name}",
  libraryProgressManga: "\u770B\u5230 {name}",
  libraryProgressVideo: "\u770B\u5230 {name}",
  libraryProgressAudio: "\u542C\u5230 {name}",
  libraryDeleteHistory: "\u5220\u9664\u5386\u53F2",
  searchKeyword: "\u641C\u7D22\u5173\u952E\u8BCD",
  searchPlaceholder: "\u641C\u7D22\u5DF2\u542F\u7528\u7684\u6E90",
  searchSubmit: "\u641C\u7D22",
  searchSearching: "\u641C\u7D22\u4E2D\u2026",
  searchScope: "\u641C\u7D22\u8303\u56F4",
  searchHint: "\u8F93\u5165\u5173\u952E\u8BCD\u540E\u641C\u7D22\u3002\u7ED3\u679C\u6309\u5C0F\u8BF4\u3001\u6F2B\u753B\u3001\u89C6\u9891\u3001\u97F3\u4E50\u5206\u7EC4\u3002",
  searchNeedKeyword: "\u8BF7\u8F93\u5165\u5173\u952E\u8BCD\u3002",
  searchEmptyGroup: "\u6682\u65E0",
  searchGroupCount: "{kind}\uFF08{count}\uFF09",
  searchNextPage: "\u4E0B\u4E00\u9875",
  searchLoadingMore: "\u52A0\u8F7D\u4E2D\u2026",
  searchSourceError: "{source}\uFF1A{message}",
  discoverSource: "\u6E90",
  discoverCategory: "\u5206\u7C7B",
  discoverLoadingSources: "\u6B63\u5728\u52A0\u8F7D{kind}\u6E90\u2026",
  discoverNoSources: "\u6CA1\u6709\u53EF\u7528\u7684{kind}\u6E90\u3002",
  discoverNoCategory: "\u6CA1\u6709\u5206\u7C7B",
  discoverNoMap: "\u8BE5\u6E90\u6CA1\u6709\u53D1\u73B0\u9875\u3002",
  discoverEmpty: "\u8FD9\u4E00\u7C7B\u662F\u7A7A\u7684\u3002",
  discoverNextPage: "\u4E0B\u4E00\u9875",
  discoverLoadingMore: "\u52A0\u8F7D\u4E2D\u2026",
  listNoMore: "\u6CA1\u6709\u66F4\u591A\u4E86",
  rulesSettings: "\u8BBE\u7F6E",
  rulesSettingsTitle: "\u6D4B\u6E90\u8BBE\u7F6E",
  rulesSettingsSave: "\u4FDD\u5B58",
  rulesImport: "\u5BFC\u5165",
  rulesImportPlaceholder: "\u7C98\u8D34\u4EA6\u641C JSON\u3001JSON \u6570\u7EC4\u3001eso:// \u89C4\u5219\uFF0C\u6216\u4E00\u6761\u89C4\u5219\u94FE\u63A5",
  rulesImportLabel: "\u89C4\u5219\u6587\u672C",
  rulesImportAction: "\u5BFC\u5165",
  rulesImportFile: "\u9009\u62E9\u6587\u4EF6",
  rulesImportShow: "\u5BFC\u5165\u89C4\u5219",
  rulesImportHide: "\u6536\u8D77",
  rulesImportConfirm: "\u786E\u8BA4\u5E76\u5BFC\u5165",
  rulesKindGroup: "\u89C4\u5219\u7C7B\u578B",
  rulesNeedKind: "\u8BF7\u5148\u9009\u62E9\u89C4\u5219\u7C7B\u578B\u3002",
  rulesFileError: "\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u4E2A\u6587\u4EF6\u3002",
  rulesScriptWarning: "\u8FD9\u4E9B\u89C4\u5219\u91CC\u7684\u811A\u672C\u4F1A\u5728\u672C\u673A\u6267\u884C\uFF0C\u5E76\u80FD\u53D1\u8D77\u7F51\u7EDC\u8BF7\u6C42\u3002\u786E\u8BA4\u540E\u624D\u4F1A\u4FDD\u5B58\u3002",
  rulesScriptTitle: "\u786E\u8BA4\u5BFC\u5165\u542B\u811A\u672C\u7684\u89C4\u5219",
  rulesPendingKind: "\u5F85\u9009\u7C7B\u578B",
  rulesHasScript: "\u542B\u811A\u672C",
  rulesUnsupported: "\u5F53\u524D\u4E0D\u652F\u6301",
  rulesMorePreview: "\u8FD8\u6709 {count} \u6761",
  rulesImported: "\u5DF2\u5BFC\u5165",
  rulesSourceCount: "{count} \u4E2A\u6E90",
  rulesFilter: "\u6309\u7C7B\u578B\u7B5B\u9009",
  rulesSearchLabel: "\u641C\u7D22\u5DF2\u5BFC\u5165\u7684\u6E90",
  rulesSearchPlaceholder: "\u6309\u540D\u79F0\u3001\u7AD9\u70B9\u6216\u4F5C\u8005\u641C\u7D22",
  rulesStatus: "\u6309\u72B6\u6001\u7B5B\u9009",
  rulesStatusAll: "\u5168\u90E8\u72B6\u6001",
  rulesCountLabel: "{label} {count}",
  rulesLoading: "\u6B63\u5728\u52A0\u8F7D\u6E90\u5217\u8868\u2026",
  rulesEmptyAll: "\u8FD8\u6CA1\u6709\u5BFC\u5165\u4EFB\u4F55\u6E90\u3002",
  rulesEmptyKind: "\u8FD9\u4E00\u7C7B\u8FD8\u6CA1\u6709\u6E90\u3002",
  rulesEmptyFilter: "\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u6E90\u3002",
  rulesEnabled: "\u542F\u7528",
  rulesDisabled: "\u505C\u7528",
  rulesToggleEnable: "\u542F\u7528 {name}",
  rulesWillReplace: "\u5C06\u66FF\u6362",
  rulesWillAdd: "\u5C06\u65B0\u589E",
  rulesSelect: "\u9009\u62E9 {name}",
  rulesSelectAll: "\u5168\u9009\u5F53\u524D\u5217\u8868",
  rulesSelected: "\u5DF2\u9009 {count} \u6761",
  rulesEnableSelected: "\u542F\u7528",
  rulesDisableSelected: "\u505C\u7528",
  rulesExport: "\u5BFC\u51FA",
  rulesExported: "\u5DF2\u5BFC\u51FA {count} \u6761\u89C4\u5219\u3002",
  rulesTest: "\u6D4B\u8BD5",
  rulesTestVisible: "\u6D4B\u8BD5\u5F53\u524D\u5217\u8868",
  rulesDeleteUnavailable: "\u5220\u9664\u4E0D\u53EF\u7528",
  rulesTesting: "\u6B63\u5728\u6D4B\u8BD5\u2026",
  rulesTestDone: "\u6D4B\u8BD5\u5B8C\u6210\uFF1A\u901A\u8FC7 {ok} \xB7 \u5931\u8D25 {fail} \xB7 \u8DF3\u8FC7 {skip}",
  rulesTestOk: "\u901A\u8FC7",
  rulesTestFail: "\u5931\u8D25",
  rulesTestSkip: "\u8DF3\u8FC7",
  rulesTestRunning: "\u6D4B\u8BD5\u4E2D",
  rulesTestShowFail: "\u53EA\u770B\u5931\u8D25",
  rulesTestClear: "\u6E05\u9664\u7ED3\u679C",
  rulesTestNeedSelect: "\u8BF7\u5148\u52FE\u9009\u8981\u6D4B\u8BD5\u7684\u6E90\uFF0C\u6216\u6D4B\u8BD5\u5F53\u524D\u5217\u8868\u3002",
  rulesDetail: "\u8BE6\u60C5",
  rulesGoDiscover: "\u53BB\u53D1\u73B0",
  rulesDeleteTitle: "\u5220\u9664\u89C4\u5219\uFF1F",
  rulesDeleteDescription: "\u5C06\u5220\u9664\u300C{name}\u300D\u3002\u5BF9\u5E94\u7684\u6536\u85CF\u548C\u5386\u53F2\u4E5F\u4F1A\u5220\u9664\u3002",
  rulesDeleteMany: "\u5C06\u5220\u9664 {count} \u6761\u89C4\u5219\u3002\u5BF9\u5E94\u7684\u6536\u85CF\u548C\u5386\u53F2\u4E5F\u4F1A\u5220\u9664\u3002",
  rulesDeleteNamed: "\u5220\u9664 {name}",
  rulesDeleteConfirm: "\u5220\u9664",
  rulesSaved: "\u5DF2\u5BFC\u5165 {count} \u6761\u89C4\u5219\u3002",
  rulesUpdated: "\u5DF2\u66F4\u65B0 {count} \u6761\u89C4\u5219\u3002",
  rulesSavedMixed: "\u5DF2\u5BFC\u5165 {created} \u6761\uFF0C\u66F4\u65B0 {updated} \u6761\u3002",
  rulesNothingSaved: "\u6CA1\u6709\u65B0\u7684\u89C4\u5219\u88AB\u4FDD\u5B58\u3002",
  rulesDeleted: "\u5DF2\u5220\u9664 {name}\u3002",
  rulesBatchEnabled: "\u5DF2\u542F\u7528 {count} \u6761\u3002",
  rulesBatchDisabled: "\u5DF2\u505C\u7528 {count} \u6761\u3002",
  rulesBatchDeleted: "\u5DF2\u5220\u9664 {count} \u6761\u3002",
  rulesKindChanged: "\u5DF2\u628A\u300C{name}\u300D\u6539\u4E3A{kind}\u3002",
  rulesRetry: "\u91CD\u8BD5",
  rulesRejected: "{name}\uFF1A{reason}",
  errNO_RULE: "\u6CA1\u6709\u8BC6\u522B\u5230\u89C4\u5219\u3002\u8BF7\u7C98\u8D34\u4EA6\u641C JSON\u3001JSON \u6570\u7EC4\u6216 eso:// \u89C4\u5219\u3002",
  errEMPTY_PASTE: "\u8BF7\u5148\u7C98\u8D34\u89C4\u5219\u3002",
  errBAD_FORMAT: "\u5BFC\u5165\u683C\u5F0F\u4E0D\u652F\u6301\u3002\u8BF7\u7C98\u8D34\u4EA6\u641C JSON\u3001JSON \u6570\u7EC4\u6216 eso:// \u89C4\u5219\u3002",
  errBAD_JSON: "JSON \u65E0\u6CD5\u89E3\u6790\u3002\u8BF7\u7C98\u8D34\u4EA6\u641C JSON\u3001JSON \u6570\u7EC4\u6216 eso:// \u89C4\u5219\u3002",
  errNOT_RULE: "\u4E0D\u662F\u4EA6\u641C\u89C4\u5219\u3002",
  errESO_DECODE: "eso:// \u89C4\u5219\u65E0\u6CD5\u89E3\u7801\u3002",
  errUNSUPPORTED_TYPE: "\u5185\u5BB9\u7C7B\u578B {type} \u7B2C\u4E00\u7248\u4E0D\u652F\u6301\u3002",
  errURL_INVALID: "\u94FE\u63A5\u65E0\u6548\u3002",
  errURL_PROTOCOL: "\u53EA\u652F\u6301 http \u6216 https \u94FE\u63A5\u3002",
  errURL_DOWNLOAD: "\u65E0\u6CD5\u4E0B\u8F7D\u89C4\u5219\u3002",
  errURL_HTTP: "\u65E0\u6CD5\u4E0B\u8F7D\u89C4\u5219\u3002",
  errRULE_TOO_LARGE: "\u89C4\u5219\u5185\u5BB9\u8FC7\u5927\u3002",
  errURL_EMPTY: "\u94FE\u63A5\u91CC\u6CA1\u6709\u89C4\u5219\u5185\u5BB9\u3002",
  errSOURCE_NOT_FOUND: "\u627E\u4E0D\u5230\u8FD9\u4E2A\u6E90\u3002",
  errRULE_UNREADABLE: "\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u6761\u89C4\u5219\u3002",
  errMISSING_TEXT: "\u8BF7\u63D0\u4EA4\u8981\u5BFC\u5165\u7684\u89C4\u5219\u6587\u672C\u3002",
  errBAD_KIND: "\u8BF7\u5728\u6F2B\u753B\u3001\u5C0F\u8BF4\u3001\u89C6\u9891\u3001\u97F3\u4E50\u91CC\u9009\u62E9\u7C7B\u578B\u3002",
  errMISSING_ID: "\u8BF7\u6307\u5B9A\u6E90\u3002",
  errBAD_ENABLED: "\u8BF7\u6307\u5B9A\u8981\u542F\u7528\u6216\u505C\u7528\u7684\u6E90\u3002",
  errBAD_ACTION: "\u8BF7\u9009\u62E9\u542F\u7528\u3001\u505C\u7528\u6216\u5220\u9664\u3002",
  errBAD_IDS: "\u8BF7\u6307\u5B9A\u6E90\u3002",
  errBAD_REQUEST: "\u8BF7\u6C42\u683C\u5F0F\u4E0D\u6B63\u786E\u3002",
  errLIST_FAILED: "\u65E0\u6CD5\u8BFB\u53D6\u6E90\u5217\u8868\u3002",
  errIMPORT_FAILED: "\u65E0\u6CD5\u5BFC\u5165\u89C4\u5219\u3002",
  errDELETE_FAILED: "\u65E0\u6CD5\u5220\u9664\u89C4\u5219\u3002",
  errENABLE_FAILED: "\u65E0\u6CD5\u66F4\u65B0\u6E90\u7684\u542F\u7528\u72B6\u6001\u3002",
  errBATCH_FAILED: "\u65E0\u6CD5\u66F4\u65B0\u8FD9\u4E9B\u6E90\u3002",
  errKIND_FAILED: "\u65E0\u6CD5\u66F4\u65B0\u89C4\u5219\u7C7B\u578B\u3002",
  errEXPORT_FAILED: "\u65E0\u6CD5\u5BFC\u51FA\u89C4\u5219\u3002",
  settingsSearch: "\u641C\u7D22",
  settingsConcurrency: "\u5E76\u53D1\u6570",
  settingsConcurrencyLabel: "\u641C\u7D22\u5E76\u53D1\u6570",
  settingsTestKeyword: "\u6D4B\u6E90\u5173\u952E\u8BCD",
  settingsTestKeywordHint: "\u6D4B\u8BD5\u6E90\u65F6\u4F18\u5148\u7528\u8FD9\u4E2A\u8BCD\u53BB\u8DD1\u5404\u6E90\u7684\u641C\u7D22\u3002\u7559\u7A7A\u5219\u6062\u590D\u4E3A\u300C\u6D4B\u8BD5\u300D\u3002",
  settingsTestKeywordPlaceholder: "\u6D4B\u8BD5",
  settingsTestKeywordLabel: "\u6D4B\u6E90\u5173\u952E\u8BCD",
  settingsDefaultKind: "\u9ED8\u8BA4\u641C\u7D22\u7C7B\u578B",
  settingsReading: "\u9605\u8BFB",
  settingsFontSize: "\u6B63\u6587\u5B57\u53F7",
  settingsFontSmall: "\u5C0F",
  settingsFontMedium: "\u4E2D",
  settingsFontLarge: "\u5927",
  settingsBackground: "\u80CC\u666F",
  settingsBgDefault: "\u7C73\u767D",
  settingsBgSoft: "\u6696\u9EC4",
  settingsBgDark: "\u591C\u95F4",
  settingsLineHeight: "\u884C\u9AD8",
  settingsLineCompact: "\u7D27",
  settingsLineNormal: "\u6807\u51C6",
  settingsLineRelaxed: "\u677E",
  settingsContentWidth: "\u6B63\u6587\u5BBD\u5EA6",
  settingsWidthNarrow: "\u7A84",
  settingsWidthRegular: "\u4E2D",
  settingsWidthWide: "\u5BBD",
  readerBack: "\u8FD4\u56DE",
  readerTop: "\u9876\u90E8",
  readerBottom: "\u5E95\u90E8",
  bookAuthor: "\u4F5C\u8005",
  bookSource: "\u6765\u6E90",
  bookLatest: "\u6700\u65B0",
  bookProgress: "\u8FDB\u5EA6",
  bookSynopsis: "\u7B80\u4ECB",
  bookAuthorUnknown: "\u672A\u77E5",
  settingsPlayback: "\u64AD\u653E",
  settingsRate: "\u9ED8\u8BA4\u500D\u901F",
  settingsData: "\u6570\u636E",
  settingsDataHint: "\u89C4\u5219\u3001\u6536\u85CF\u548C\u8BBE\u7F6E\u4FDD\u5B58\u5728\u8FD9\u4E2A\u76EE\u5F55\u3002\u5378\u8F7D\u63D2\u4EF6\u65F6\u4E0D\u4F1A\u5220\u9664\u8FD9\u4E9B\u6587\u4EF6\u3002",
  settingsDataFallback: "\u6570\u636E\u76EE\u5F55\u7531\u5BBF\u4E3B\u63D0\u4F9B\u3002",
  catalogFavorite: "\u6536\u85CF",
  catalogFavorited: "\u5DF2\u6536\u85CF",
  catalogLoading: "\u6B63\u5728\u52A0\u8F7D\u76EE\u5F55\u2026",
  catalogEmptyNovel: "\u6CA1\u6709\u7AE0\u8282\u3002",
  catalogEmptyManga: "\u6CA1\u6709\u8BDD\u3002",
  catalogEmptyVideo: "\u6CA1\u6709\u5267\u96C6\u3002",
  catalogEmptyAudio: "\u6CA1\u6709\u66F2\u76EE\u3002",
  catalogResumeMarkerNovel: "\u7EED\u8BFB",
  catalogResumeMarkerManga: "\u7EED\u770B",
  catalogResumeMarkerVideo: "\u7EED\u770B",
  catalogResumeMarkerAudio: "\u7EED\u542C",
  catalogResumeLaterNovel: "\u7EED\u8BFB\u7684\u7AE0\u8282\u8FD8\u5728\u540E\u9762\uFF0C\u53EF\u4EE5\u52A0\u8F7D\u66F4\u591A\u3002",
  catalogResumeLaterManga: "\u7EED\u770B\u7684\u8BDD\u8FD8\u5728\u540E\u9762\uFF0C\u53EF\u4EE5\u52A0\u8F7D\u66F4\u591A\u3002",
  catalogResumeLaterVideo: "\u7EED\u770B\u7684\u5267\u96C6\u8FD8\u5728\u540E\u9762\uFF0C\u53EF\u4EE5\u52A0\u8F7D\u66F4\u591A\u3002",
  catalogResumeLaterAudio: "\u7EED\u542C\u7684\u66F2\u76EE\u8FD8\u5728\u540E\u9762\uFF0C\u53EF\u4EE5\u52A0\u8F7D\u66F4\u591A\u3002",
  catalogLoadMore: "\u52A0\u8F7D\u66F4\u591A",
  catalogLoadingMore: "\u52A0\u8F7D\u4E2D\u2026",
  catalogContinueNovel: "\u7EE7\u7EED\u9605\u8BFB",
  catalogContinueManga: "\u7EE7\u7EED\u7FFB\u770B",
  catalogContinueVideo: "\u7EE7\u7EED\u89C2\u770B",
  catalogContinueAudio: "\u7EE7\u7EED\u6536\u542C",
  catalogStartNovel: "\u5F00\u59CB\u9605\u8BFB",
  catalogStartManga: "\u5F00\u59CB\u7FFB\u770B",
  catalogStartVideo: "\u5F00\u59CB\u89C2\u770B",
  catalogStartAudio: "\u5F00\u59CB\u6536\u542C",
  catalogOrder: "\u6392\u5E8F",
  catalogOrderAsc: "\u6B63\u5E8F",
  catalogOrderDesc: "\u5012\u5E8F",
  catalogFilterNovel: "\u7B5B\u9009\u7AE0\u8282",
  catalogFilterManga: "\u7B5B\u9009\u8BDD",
  catalogFilterVideo: "\u7B5B\u9009\u5267\u96C6",
  catalogFilterAudio: "\u7B5B\u9009\u66F2\u76EE",
  catalogFilterPlaceholderNovel: "\u641C\u7D22\u7AE0\u8282",
  catalogFilterPlaceholderManga: "\u641C\u7D22\u8BDD",
  catalogFilterPlaceholderVideo: "\u641C\u7D22\u5267\u96C6",
  catalogFilterPlaceholderAudio: "\u641C\u7D22\u66F2\u76EE",
  catalogFilterEmptyNovel: "\u6CA1\u6709\u5339\u914D\u7684\u7AE0\u8282\u3002",
  catalogFilterEmptyManga: "\u6CA1\u6709\u5339\u914D\u7684\u8BDD\u3002",
  catalogFilterEmptyVideo: "\u6CA1\u6709\u5339\u914D\u7684\u5267\u96C6\u3002",
  catalogFilterEmptyAudio: "\u6CA1\u6709\u5339\u914D\u7684\u66F2\u76EE\u3002",
  catalogJumpProgress: "\u56DE\u5230\u8FDB\u5EA6",
  catalogExpand: "\u5C55\u5F00",
  catalogCollapse: "\u6536\u8D77",
  catalogBackToTop: "\u56DE\u5230\u9876\u90E8",
  catalogToc: "\u76EE\u5F55",
  catalogLoadedCountNovel: "\u5DF2\u52A0\u8F7D {count} \u7AE0",
  catalogLoadedCountManga: "\u5DF2\u52A0\u8F7D {count} \u8BDD",
  catalogLoadedCountVideo: "\u5DF2\u52A0\u8F7D {count} \u96C6",
  catalogLoadedCountAudio: "\u5DF2\u52A0\u8F7D {count} \u9996",
  catalogLoadedMoreNovel: "\u5DF2\u52A0\u8F7D {count} \u7AE0\u2026",
  catalogLoadedMoreManga: "\u5DF2\u52A0\u8F7D {count} \u8BDD\u2026",
  catalogLoadedMoreVideo: "\u5DF2\u52A0\u8F7D {count} \u96C6\u2026",
  catalogLoadedMoreAudio: "\u5DF2\u52A0\u8F7D {count} \u9996\u2026",
  novelFontSize: "\u5B57\u53F7",
  novelLoading: "\u6B63\u5728\u52A0\u8F7D\u6B63\u6587\u2026",
  novelEmpty: "\u8FD9\u4E00\u7AE0\u6CA1\u6709\u6B63\u6587\u3002",
  novelPrev: "\u4E0A\u4E00\u7AE0",
  novelNext: "\u4E0B\u4E00\u7AE0",
  novelToc: "\u76EE\u5F55",
  novelChapters: "\u7AE0\u8282",
  novelSettings: "\u8BBE\u7F6E",
  novelBackground: "\u80CC\u666F",
  novelTocClose: "\u5173\u95ED\u76EE\u5F55",
  novelSettingsClose: "\u5173\u95ED\u8BBE\u7F6E",
  tocJumpCurrentNovel: "\u5F53\u524D\u7AE0\u8282",
  tocJumpCurrentManga: "\u5F53\u524D\u8BDD",
  tocJumpCurrentVideo: "\u5F53\u524D\u96C6",
  tocJumpCurrentAudio: "\u5F53\u524D\u66F2\u76EE",
  novelTools: "\u9605\u8BFB\u5DE5\u5177",
  novelBookDetail: "\u4E66\u8BE6\u60C5",
  novelAddShelf: "\u52A0\u4E66\u67B6",
  novelOnShelf: "\u5DF2\u52A0\u67B6",
  novelNightMode: "\u591C\u95F4",
  novelDayMode: "\u65E5\u95F4",
  novelRailToc: "\u76EE\u5F55",
  novelRailSettings: "\u8BBE\u7F6E",
  mangaLoading: "\u6B63\u5728\u52A0\u8F7D\u56FE\u7247\u2026",
  mangaEmpty: "\u8FD9\u4E00\u8BDD\u6CA1\u6709\u56FE\u7247\u3002",
  mangaImageFailed: "\u7B2C {index} \u5F20\u56FE\u7247\u52A0\u8F7D\u5931\u8D25",
  mangaRetry: "\u91CD\u8BD5",
  mangaPage: "{current} / {total}",
  mangaPageEmpty: "\u8FD9\u4E00\u8BDD\u8FD8\u6CA1\u6709\u9875\u3002",
  mangaPageTool: "\u9875\u7801",
  mangaPageJump: "\u8DF3\u8F6C\u5230\u9875",
  mangaPageGo: "\u8DF3\u8F6C",
  mangaPageClose: "\u5173\u95ED\u9875\u7801",
  mangaEnd: "\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u8BDD\u3002",
  mangaPrev: "\u4E0A\u4E00\u8BDD",
  mangaNext: "\u4E0B\u4E00\u8BDD",
  mediaLoading: "\u6B63\u5728\u83B7\u53D6\u64AD\u653E\u5730\u5740\u2026",
  mediaEmpty: "\u6CA1\u6709\u53EF\u64AD\u653E\u5730\u5740\u3002",
  mediaLines: "\u64AD\u653E\u7EBF\u8DEF",
  mediaLine: "\u7EBF\u8DEF {index}",
  mediaSettings: "\u8BBE\u7F6E",
  mediaSettingsTitle: "\u64AD\u653E\u8BBE\u7F6E",
  mediaSettingsClose: "\u5173\u95ED\u8BBE\u7F6E",
  videoPrev: "\u4E0A\u4E00\u96C6",
  videoNext: "\u4E0B\u4E00\u96C6",
  audioPrev: "\u4E0A\u4E00\u9996",
  audioNext: "\u4E0B\u4E00\u9996",
  audioPlay: "\u64AD\u653E",
  audioPause: "\u6682\u505C",
  audioClose: "\u5173\u95ED",
  audioProgress: "\u64AD\u653E\u8FDB\u5EA6",
  audioBar: "\u6B63\u5728\u64AD\u653E",
  audioFallbackInitial: "\u58F0",
  chapterOf: "{current} / {total}",
  coverFallback: "\u9605",
  dateAt: "{month}\u6708{day}\u65E5 {hour}:{minute}"
};

// src/client/styles.ts
var PLUGIN_CSS = "taichi-dsh-media";
var STYLES = `
.tdm-root {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  min-width: 0;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-base);
  container-type: inline-size;
  container-name: tdm-root;
}

.tdm-activity-glyph {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  font-size: 15px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: 0;
  color: currentColor;
  user-select: none;
}

.tdm-activity-glyph--on {
  font-weight: 700;
}

.tdm-reader-surface--soft {
  background: var(--dsw-alias-bg-layer-1);
  border-radius: var(--dsw-radius-md, 8px);
  padding: 12px 16px 20px;
  box-sizing: border-box;
}

.tdm-reader-surface--dark {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 88%, var(--dsw-alias-bg-base));
  color: var(--dsw-alias-bg-base);
  border-radius: var(--dsw-radius-md, 8px);
  padding: 12px 16px 20px;
  box-sizing: border-box;
}

.tdm-reader-surface--dark .tdm-muted,
.tdm-reader-surface--dark .tdm-dimmed {
  color: color-mix(in srgb, var(--dsw-alias-bg-base) 72%, transparent);
}

.tdm-root--reader-chrome-off .tdm-toolbar {
  display: none;
}

.tdm-or-shell {
  --tdm-frame: 800px;
  --tdm-paper-ink: var(--dsw-alias-label-primary);
  position: absolute;
  inset: 0;
  overflow: hidden;
  box-sizing: border-box;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
}

.tdm-or-shell[data-paper="soft"] {
  --tdm-paper-ink: #333333;
  background: #eadebc;
}

.tdm-or-shell[data-paper="dark"] {
  --tdm-paper-ink: #c8c8c8;
  background: #1d1f21;
}

.tdm-or-shell[data-paper] .tdm-kr-bar {
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l2);
}

.tdm-or-shell[data-paper] .tdm-or-toc-drawer {
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
}

.tdm-or-shell[data-narrow="true"] {
  --tdm-frame: 100%;
}

.tdm-or-page {
  position: absolute;
  top: 52px;
  bottom: 0;
  left: 50%;
  width: min(var(--tdm-frame, 800px), 100%);
  max-width: 100%;
  transform: translateX(-50%);
  overflow-x: hidden;
  overflow-y: auto;
  box-sizing: border-box;
  background: transparent;
  color: var(--tdm-paper-ink);
  border: 0;
  padding-inline: 24px;
}

.tdm-or-shell[data-narrow="true"] .tdm-or-page {
  left: 0;
  width: 100%;
  max-width: 100%;
  top: 52px;
  bottom: 0;
  transform: none;
}

.tdm-or-page--wide {
  width: min(860px, 100%);
  max-width: 100%;
  padding: 12px 0 48px;
}

.tdm-or-page--flush {
  left: 0;
  width: 100%;
  max-width: 100%;
  transform: none;
  padding: 16px 20px 48px;
  box-sizing: border-box;
}

.tdm-or-shell[data-narrow="true"] .tdm-or-page--wide,
.tdm-or-shell[data-narrow="true"] .tdm-or-page--flush {
  padding-inline: 12px;
}

.tdm-player-tools {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 16px;
}

.tdm-or-column {
  width: 100%;
  max-width: 100%;
  margin: 0;
  padding: 48px 40px 96px;
  box-sizing: border-box;
}

.tdm-or-shell[data-narrow="true"] .tdm-or-column {
  padding: 28px 12px 72px;
}

.tdm-qd-rail {
  position: absolute;
  z-index: 4;
  top: 72px;
  right: max(10px, calc(50% - var(--tdm-frame) / 2 - 78px));
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  width: 58px;
  pointer-events: none;
}

.tdm-qd-rail__stack,
.tdm-qd-rail__btn,
.tdm-qd-rail__top {
  pointer-events: auto;
}

.tdm-qd-rail__stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
}

.tdm-qd-rail__btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 58px;
  min-height: 58px;
  margin: 0;
  padding: 8px 4px 6px;
  border: 0;
  border-radius: 8px;
  background: var(--tdm-qd-rail);
  color: var(--tdm-qd-rail-ink);
  box-shadow: var(--tdm-qd-shadow);
  font: inherit;
  font-family: var(--tdm-qd-font);
  cursor: pointer;
  transition: color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
}

.tdm-qd-rail__btn:hover,
.tdm-qd-rail__btn[aria-pressed="true"] {
  color: var(--tdm-qd-accent);
  transform: translateY(-1px);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
}

.tdm-qd-rail__icon {
  display: inline-flex;
  width: 20px;
  height: 20px;
  align-items: center;
  justify-content: center;
}

.tdm-qd-rail__label {
  max-width: 100%;
  font-size: 12px;
  line-height: 1.2;
  letter-spacing: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tdm-qd-rail__top {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  margin: 8px 0 0;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: var(--tdm-qd-rail);
  color: var(--tdm-qd-rail-ink);
  box-shadow: var(--tdm-qd-shadow);
  cursor: pointer;
  animation: tdm-qd-top-in 0.18s ease;
}

@keyframes tdm-qd-top-in {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (prefers-reduced-motion: reduce) {
  .tdm-qd-rail__top {
    animation: none;
  }
}

.tdm-qd-rail__top:hover {
  color: var(--tdm-qd-accent);
}

.tdm-qd-backdrop {
  position: absolute;
  inset: 0;
  z-index: 5;
  margin: 0;
  padding: 0;
  border: 0;
  background: rgba(0, 0, 0, 0.18);
  cursor: pointer;
}

.tdm-qd-drawer {
  position: absolute;
  z-index: 6;
  display: flex;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
  background: var(--tdm-qd-rail);
  color: var(--tdm-qd-ink);
  box-sizing: border-box;
  overflow: auto;
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.16);
}

.tdm-qd-drawer--toc {
  top: 0;
  bottom: 0;
  left: max(0px, calc(50% - var(--tdm-frame) / 2));
  width: min(360px, var(--tdm-frame));
}

.tdm-qd-drawer--settings {
  top: 72px;
  right: max(78px, calc(50% - var(--tdm-frame) / 2 + 12px));
  width: min(320px, calc(100% - 100px));
  max-height: calc(100% - 96px);
  border-radius: 10px;
}

.tdm-or-workspace,
.tdm-or-drawer {
  display: flex;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
  background: var(--tdm-qd-rail);
  color: var(--tdm-qd-ink);
  box-sizing: border-box;
  overflow: auto;
}

.tdm-or-workspace {
  position: absolute;
  z-index: 5;
  top: 0;
  bottom: 0;
  left: 50%;
  width: var(--tdm-frame, 800px);
  max-width: 100%;
  height: auto;
  transform: translateX(-50%);
  border: 1px solid rgba(0, 0, 0, 0.06);
}

.tdm-or-drawer {
  z-index: 8;
  box-shadow: 8px 0 24px rgba(0, 0, 0, 0.16);
  box-sizing: border-box;
}

.tdm-or-workspace__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 14px;
  border-bottom: 1px solid var(--dsw-alias-border-l2);
}

.tdm-or-toc-backdrop {
  position: absolute;
  inset: 0;
  z-index: 9;
  margin: 0;
  padding: 0;
  border: 0;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 24%, transparent);
  cursor: pointer;
}

.tdm-or-toc-drawer {
  position: absolute;
  z-index: 10;
  top: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  width: min(360px, 92%);
  min-width: 0;
  min-height: 0;
  box-sizing: border-box;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  border-left: 1px solid var(--dsw-alias-border-l2);
  box-shadow: -8px 0 24px color-mix(in srgb, var(--dsw-alias-label-primary) 12%, transparent);
  overflow: hidden;
}

.tdm-or-toc-drawer__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 14px;
  border-bottom: 1px solid var(--dsw-alias-border-l2);
}

.tdm-or-toc-drawer__title {
  margin: 0;
  font-size: 15px;
  font-weight: 650;
}

.tdm-or-panel,
.tdm-or-settings {
  display: flex;
  flex-direction: column;
  min-height: 0;
  flex: 1;
}

.tdm-or-panel__tools,
.tdm-or-settings {
  gap: 10px;
  padding: 12px 14px;
}

.tdm-or-panel__tools {
  display: flex;
  flex-direction: column;
  border-bottom: 1px solid var(--dsw-alias-border-l2);
}

.tdm-or-toc {
  list-style: none;
  margin: 0;
  padding: 0;
  overflow: auto;
  flex: 1;
  min-height: 0;
}

.tdm-or-toc__item {
  display: flex;
  gap: 8px;
  width: 100%;
  margin: 0;
  padding: 12px 14px;
  border: 0;
  border-bottom: 1px solid var(--dsw-alias-border-l3);
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.tdm-or-toc__item:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}

.tdm-or-toc__item[aria-current="true"] {
  font-weight: 700;
  color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
}

.tdm-or-settings__row {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
}

.tdm-or-settings__actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.tdm-or-settings__actions .tdm-field {
  flex: 1;
  min-width: 0;
}

.tdm-or-papers {
  display: flex;
  gap: 10px;
}

.tdm-or-paper {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: 2px solid color-mix(in srgb, var(--tdm-qd-ink) 18%, transparent);
  padding: 0;
  cursor: pointer;
}

.tdm-or-paper[data-tone="default"] {
  background: #f0ece3;
}

.tdm-or-paper[data-tone="soft"] {
  background: #eadebc;
}

.tdm-or-paper[data-tone="dark"] {
  background: #1d1f21;
}

.tdm-or-paper[aria-pressed="true"] {
  border-color: var(--dsw-alias-brand-primary);
}

.tdm-or-toc-drawer .tdm-or-settings {
  overflow: auto;
}

.tdm-or-shell > * {
  min-width: 0;
}

.tdm-or-mobile {
  position: sticky;
  bottom: 0;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: auto;
  padding: 8px 12px;
  border-top: 1px solid color-mix(in srgb, var(--tdm-qd-ink) 12%, transparent);
  background: color-mix(in srgb, var(--tdm-qd-paper) 92%, transparent);
  color: var(--tdm-qd-ink);
}

.tdm-or-mobile__nav {
  display: flex;
  align-items: center;
  gap: 8px;
}

.tdm-or-mobile__text {
  margin: 0;
  padding: 8px 10px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

.tdm-or-backdrop {
  z-index: 7;
  border: 0;
  margin: 0;
  padding: 0;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 28%, transparent);
  cursor: pointer;
}

.tdm-kr-hover {
  position: absolute;
  z-index: 6;
  top: 56px;
  bottom: 56px;
  width: 18px;
}

.tdm-kr-hover--left { left: 0; }
.tdm-kr-hover--right { right: 0; }

.tdm-or-shell[data-panel="toc"] .tdm-kr-hover--left,
.tdm-or-shell[data-panel="settings"] .tdm-kr-hover--right {
  top: 0;
  bottom: 0;
  width: min(380px, 92%);
}

.tdm-kr-drawer {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  min-height: 0;
  background: var(--tdm-qd-rail);
  color: var(--tdm-qd-ink);
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.16);
  box-sizing: border-box;
  overflow: auto;
}

.tdm-or-shell[data-chrome="true"] .tdm-kr-drawer {
  padding-top: 56px;
}

.tdm-kr-bar {
  position: absolute;
  z-index: 8;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  box-sizing: border-box;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  opacity: 0;
  pointer-events: none;
  transition: transform 0.18s ease, opacity 0.18s ease;
}

.tdm-kr-bar--top {
  top: 0;
  justify-content: space-between;
  border-bottom: 1px solid var(--dsw-alias-border-l2);
  transform: translateY(-100%);
}

.tdm-kr-bar__lead {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex: 1 1 auto;
}

.tdm-kr-bar__chapter {
  margin: 0;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 13px;
  font-weight: 500;
  color: var(--dsw-alias-label-tertiary);
}

.tdm-kr-bar__nav {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 0 0 auto;
  margin-left: auto;
}

.tdm-kr-bar--bottom {
  bottom: 0;
  justify-content: center;
  border-top: 1px solid var(--dsw-alias-border-l2);
  transform: translateY(100%);
}

.tdm-or-shell[data-chrome="true"] .tdm-kr-bar {
  opacity: 1;
  pointer-events: auto;
  transform: translateY(0);
}

.tdm-kr-titles {
  flex: 1 1 auto;
  min-width: 0;
}

.tdm-kr-titles__book,
.tdm-kr-titles__chapter {
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tdm-kr-titles__book {
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
}

.tdm-kr-titles__chapter {
  font-size: 14px;
  font-weight: 650;
}

.tdm-kr-tool {
  flex: 0 0 auto;
  margin: 0;
  padding: 6px 10px;
  border: 0;
  border-radius: var(--dsw-radius-md, 8px);
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 13px;
  cursor: pointer;
}

.tdm-kr-tool:hover,
.tdm-kr-tool[aria-pressed="true"] {
  color: var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-interactive-bg-hover);
}

.tdm-kr-tool:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.tdm-kr-progress {
  min-width: 4.5em;
  font-size: 13px;
  text-align: center;
  color: var(--dsw-alias-label-secondary);
}

.tdm-kr-sheet {
  z-index: 9;
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: auto;
  box-sizing: border-box;
  background: var(--tdm-qd-rail);
  color: var(--tdm-qd-ink);
  border-radius: 16px 16px 0 0;
  box-shadow: 0 -8px 28px rgba(0, 0, 0, 0.16);
}

.tdm-or-shell[data-narrow="true"] .tdm-kr-bar--top {
  overflow-x: auto;
}

.tdm-or-shell[data-narrow="true"] .tdm-kr-bar {
  padding-inline: 8px;
}

.tdm-or-shell[data-narrow="true"] .tdm-kr-tool {
  padding: 6px 8px;
}

@media (prefers-reduced-motion: reduce) {
  .tdm-kr-bar {
    transition: none;
  }
}

.tdm-book-card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 12px;
  background: var(--dsw-alias-bg-layer-1);
}

.tdm-book-card__row {
  display: grid;
  grid-template-columns: 125px minmax(0, 1fr);
  gap: 20px;
  align-items: start;
}

.tdm-book-card__main {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.tdm-book-card__name {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.3;
  overflow-wrap: anywhere;
}

.tdm-book-card__author {
  margin: 6px 0 0;
  font-size: 14px;
  color: var(--dsw-alias-label-secondary);
}

.tdm-book-card__meta {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px 16px;
  margin: 14px 0 0;
}

.tdm-book-card__meta div {
  min-width: 0;
}

.tdm-book-card__meta dt,
.tdm-book-card__label {
  margin: 0;
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary);
}

.tdm-book-card__meta dd {
  margin: 2px 0 0;
  font-size: 13px;
  color: var(--dsw-alias-label-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tdm-book-card__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.tdm-catalog-actions-slot {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.tdm-catalog-dock {
  display: none;
}

[data-tdm-sidebar-host] {
  display: none;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  min-height: 0;
  padding: 8px 6px;
  overflow: hidden;
  background: var(--dsw-specific-sidebar-fill, var(--dsw-alias-bg-base));
}

[data-tdm-sidebar-region] {
  position: relative;
  min-width: 0;
  min-height: 0;
}

[data-tdm-sidebar-host] {
  position: absolute;
  z-index: 20;
  inset: 0;
  display: none;
  min-width: 0;
  min-height: 0;
  padding: 8px 6px;
  overflow: hidden;
  background: var(--dsw-specific-sidebar-fill, var(--dsw-alias-bg-base));
}

html[data-tdm-active] [data-tdm-sidebar-host] {
  display: flex;
}

html[data-tdm-active] [data-slot="sidebar.quickSwitcher"],
html[data-tdm-active] [data-slot="sidebar.primaryNavigation"],
html[data-tdm-active] [data-dsh-sidebar-new-session],
html[data-tdm-active] [data-tdm-sidebar-hide] {
  display: none !important;
}

html[data-tdm-active] [data-tdm-sidebar-root] [data-sidebar-scrollport] {
  grid-template-rows: 8px max-content 2px minmax(0, 1fr);
}

[data-sidebar-collapsed] [data-tdm-sidebar-host] {
  display: none !important;
}

[data-tdm-nav] {
  display: flex;
  flex-direction: column;
  gap: 2px;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  height: 100%;
  padding: 8px 0;
  overflow: auto;
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  line-height: 22px;
}

[data-tdm-nav] button {
  appearance: none;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-height: 36px;
  padding: 7px 10px;
  border: 0;
  border-radius: var(--dsw-radius-md, 10px);
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  line-height: 22px;
  text-align: start;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
}

[data-tdm-nav] button:hover,
[data-tdm-nav] button[aria-current="page"] {
  background: var(--dsw-alias-interactive-bg-hover);
}

[data-tdm-nav] button[aria-current="page"] {
  color: var(--dsw-alias-brand-primary);
  font-weight: 650;
}

[data-tdm-nav] button:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}

[data-tdm-nav] svg {
  flex: none;
  width: 16px;
  height: 16px;
}

[data-tdm-nav] span {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tdm-shell {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  min-height: 0;
}

.tdm-main {
  display: flex;
  flex: 1;
  min-width: 0;
  min-height: 0;
}

.tdm-stage {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  min-height: 0;
}

.tdm-toolbar {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  padding: 12px 20px 0;
  min-height: 44px;
  box-sizing: border-box;
}

.tdm-toolbar__title {
  margin: 0;
  font-size: 16px;
  font-weight: 650;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
  min-width: 0;
  flex: 1 1 auto;
}

.tdm-toolbar--immerse .tdm-toolbar__title {
  font-size: 13px;
  font-weight: 500;
  color: var(--dsw-alias-label-secondary);
}

.tdm-toolbar--immerse-hide-title .tdm-toolbar__title {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.tdm-toolbar__actions {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
}

.tdm-body {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.tdm-page-slot {
  flex: 1;
  min-height: 0;
  min-width: 0;
  overflow: auto;
  /* Top spacing lives on .tdm-page so sticky headers can sit flush under the toolbar. */
  padding: 0 20px 24px;
  box-sizing: border-box;
}

.tdm-page-slot[hidden] {
  display: none;
}

.tdm-body > .ka-wrapper,
.tdm-keepalive.ka-wrapper {
  flex: 1;
  min-height: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.tdm-body > .ka-wrapper > .ka-content,
.tdm-keepalive.ka-wrapper > .ka-content {
  flex: 1;
  min-height: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.tdm-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 1100px;
  padding-top: 14px;
  box-sizing: border-box;
}

.tdm-page--narrow {
  max-width: 560px;
}

.tdm-page--reader {
  max-width: 40rem;
  margin-inline: auto;
  width: 100%;
}

.tdm-page--manga {
  max-width: 860px;
  width: 100%;
  margin-inline: auto;
}

.tdm-page--watch {
  max-width: none;
}

.tdm-page--listen {
  max-width: 720px;
}

.tdm-status {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
}


.tdm-muted {
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
}

.tdm-list-end {
  margin: 0;
  padding: 4px 0 2px;
  text-align: center;
}

.tdm-dimmed {
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
}

.tdm-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  min-height: 180px;
  padding: 28px 24px;
  border: 1px dashed var(--dsw-alias-border-l2);
  border-radius: 12px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 2%, transparent);
  box-sizing: border-box;
  color: var(--dsw-alias-label-tertiary);
}

.tdm-empty__icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
  color: var(--dsw-alias-label-secondary);
}

.tdm-empty__title {
  margin: 0;
  max-width: 36rem;
  text-align: center;
  font-size: 14px;
  line-height: 1.5;
}

.tdm-state {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: var(--dsw-alias-label-secondary);
}

.tdm-state--block {
  min-height: 120px;
}

.tdm-state--inline {
  min-height: 0;
  justify-content: flex-start;
}

.tdm-state--overlay {
  position: absolute;
  inset: 0;
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 72%, transparent);
  z-index: 1;
}

.tdm-state--error {
  color: var(--dsw-alias-state-error-primary);
}

.tdm-state__label {
  font-size: 14px;
  line-height: 1.5;
  text-align: center;
}

.tdm-fault {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin: 0;
  color: var(--dsw-alias-state-error-primary);
}

.tdm-tabs-row {
  display: flex;
  align-items: stretch;
  gap: 10px;
  min-width: 0;
}

.tdm-tabs-row__label {
  flex: 0 0 auto;
  align-self: center;
  min-width: 2em;
  font-size: 12px;
  font-weight: 650;
  letter-spacing: 0.02em;
  color: var(--dsw-alias-label-tertiary);
  user-select: none;
}

.tdm-tabs-row--secondary .tdm-tabs-row__label {
  font-weight: 500;
  color: var(--dsw-alias-label-dimmed);
}

.tdm-tabs {
  position: relative;
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 2px;
  flex: 1 1 auto;
  min-width: 0;
  max-width: 100%;
  overflow-x: auto;
  padding: 0 0 1px;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.tdm-tabs--primary {
  border-bottom: 1px solid var(--dsw-alias-border-l2);
}

.tdm-tabs--secondary {
  border-bottom: 0;
  gap: 4px;
  padding: 0;
}

.tdm-tabs::-webkit-scrollbar {
  display: none;
  width: 0;
  height: 0;
}

.tdm-tab {
  position: relative;
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  margin: 0;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  cursor: pointer;
  white-space: nowrap;
  transition: color 120ms ease, background-color 120ms ease, border-color 120ms ease;
}

.tdm-tab--primary {
  height: 34px;
  padding: 0 12px;
  border-radius: var(--dsw-radius-sm, 6px) var(--dsw-radius-sm, 6px) 0 0;
  font-size: 13px;
  line-height: 20px;
}

.tdm-tab--primary:hover:not(:disabled):not([aria-selected="true"]) {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}

.tdm-tab--primary[aria-selected="true"] {
  color: var(--dsw-alias-label-primary);
  font-weight: 650;
}

.tdm-tab--primary[aria-selected="true"]::after {
  content: "";
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: -1px;
  height: 2px;
  border-radius: 1px;
  background: var(--dsw-alias-label-primary);
}

.tdm-tab--secondary {
  height: 28px;
  padding: 0 10px;
  border-radius: 999px;
  font-size: 12px;
  line-height: 18px;
  border: 1px solid transparent;
  color: var(--dsw-alias-label-secondary);
}

.tdm-tab--secondary:hover:not(:disabled):not([aria-selected="true"]) {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}

.tdm-tab--secondary[aria-selected="true"] {
  color: var(--dsw-alias-brand-primary);
  font-weight: 600;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, transparent);
}

.tdm-tab:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.tdm-tab:focus-visible {
  outline: none;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;
}

.tdm-fixed-tabs {
  max-width: 100%;
  min-width: 0;
}

.tdm-fixed-tabs--grow {
  flex: 1 1 auto;
  min-width: 180px;
}

.tdm-fixed-tabs--compact {
  flex: 0 0 auto;
  width: max-content;
  max-width: 100%;
  min-width: 0;
}

.tdm-skeleton-list,
.tdm-skeleton-grid {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.tdm-skeleton-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(132px, 1fr));
  gap: 16px;
}

.tdm-skeleton-row {
  display: flex;
  gap: 12px;
  align-items: center;
}

.tdm-skeleton-lines,
.tdm-skeleton-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  min-width: 0;
}

.tdm-skeleton-block {
  border-radius: 6px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
  animation: tdm-pulse 1.2s ease-in-out infinite;
}

.tdm-skeleton-block--line {
  height: 12px;
}

.tdm-fade-in {
  animation: tdm-fade-in 0.28s ease-out;
}

.tdm-content-shell {
  position: relative;
  min-height: 80px;
}

.tdm-icon-btn {
  box-sizing: border-box;
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  width: 28px !important;
  min-width: 28px !important;
  max-width: 28px;
  height: 28px !important;
  min-height: 28px;
  max-height: 28px;
  padding: 0 !important;
  gap: 0 !important;
  aspect-ratio: 1 / 1;
  border-radius: var(--dsw-radius-sm, 6px) !important;
  flex-shrink: 0;
}

.tdm-icon-btn--md {
  width: 36px !important;
  min-width: 36px !important;
  max-width: 36px;
  height: 36px !important;
  min-height: 36px;
  max-height: 36px;
  border-radius: var(--dsw-radius-md, 8px) !important;
}

.tdm-icon-btn.tdm-icon-btn--liked {
  animation: tdm-pop 0.28s ease;
}

@keyframes tdm-pop {
  0% { transform: scale(1); }
  40% { transform: scale(1.14); }
  100% { transform: scale(1); }
}

.tdm-resume-mark {
  display: inline-flex;
  align-items: center;
  color: var(--dsw-alias-brand-primary);
}

@keyframes tdm-pulse {
  0%, 100% { opacity: 0.55; }
  50% { opacity: 1; }
}

@keyframes tdm-fade-in {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: none; }
}

.tdm-toolbar-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}

.tdm-toolbar-row .tdm-grow {
  flex: 1 1 220px;
  min-width: 0;
}

.tdm-select-all {
  display: inline-flex;
  gap: 8px;
  align-items: center;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  cursor: pointer;
  user-select: none;
}

.tdm-list-head {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  margin: 0 -8px;
  padding: 8px 8px 4px;
}

.tdm-selection-actions {
  flex: 1 1 220px;
  justify-content: flex-start;
}

.tdm-rules-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.tdm-rules-count {
  flex: 0 0 auto;
  white-space: nowrap;
}

.tdm-import-hint,
.tdm-detail-meta {
  margin: 0;
}

.tdm-kind-picker {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tdm-kind-picker__label {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}

.tdm-preview-list {
  margin: 0;
  padding-left: 18px;
  color: var(--dsw-alias-label-secondary);
}

.tdm-search-form {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.tdm-search-form .tdm-grow {
  flex: 1 1 220px;
  min-width: 0;
}

.tdm-cover {
  flex: 0 0 auto;
  overflow: hidden;
  display: grid;
  place-items: center;
  border-radius: var(--dsw-radius-sm, 6px);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
  color: var(--dsw-alias-label-tertiary);
}

.tdm-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.tdm-cover--fluid {
  width: 100%;
  height: auto;
  aspect-ratio: 3 / 4;
}

.tdm-cover--fluid.tdm-cover--video {
  aspect-ratio: 16 / 9;
}

.tdm-cover--fluid.tdm-cover--audio,
.tdm-cover--fluid.tdm-cover--square {
  aspect-ratio: 1 / 1;
}

.tdm-cover-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(132px, 100%), 1fr));
  gap: 16px;
}

.tdm-cover-grid--video {
  grid-template-columns: repeat(auto-fill, minmax(min(160px, 100%), 1fr));
}

.tdm-cover-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  border-radius: 8px;
}

.tdm-cover-card:hover .tdm-cover {
  outline: 1px solid var(--dsw-alias-border-l1);
}

.tdm-cover-card:focus-visible {
  outline: 2px solid var(--dsw-alias-label-primary);
  outline-offset: 2px;
}

.tdm-cover-card__title {
  font-weight: 650;
  font-size: 13px;
  line-height: 1.35;
  overflow-wrap: anywhere;
}

.tdm-row-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.tdm-row {
  display: flex;
  gap: 12px;
  align-items: center;
  width: 100%;
  margin: 0;
  padding: 10px 8px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  box-sizing: border-box;
}

.tdm-row:hover,
.tdm-row--static:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}

.tdm-row:focus-visible {
  outline: 2px solid var(--dsw-alias-label-primary);
  outline-offset: 1px;
}

.tdm-row--static {
  cursor: default;
}

.tdm-row--action {
  display: flex;
  gap: 8px;
  align-items: center;
  width: 100%;
  padding: 0;
  border-radius: 8px;
}

.tdm-row--action:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}

.tdm-row__hit {
  display: flex;
  gap: 12px;
  align-items: center;
  flex: 1 1 auto;
  min-width: 0;
  margin: 0;
  padding: 10px 8px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  box-sizing: border-box;
}

.tdm-row__hit:disabled {
  opacity: 0.72;
  cursor: progress;
}

.tdm-row__hit:focus-visible {
  outline: 2px solid var(--dsw-alias-label-primary);
  outline-offset: 1px;
}

.tdm-row__body {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.tdm-row__title {
  font-weight: 650;
  overflow-wrap: anywhere;
}

.tdm-row__meta {
  margin-top: 4px;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  overflow-wrap: anywhere;
}

.tdm-row__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  flex: 0 0 auto;
}

.tdm-chapter-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.tdm-chapter-list--grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0;
}

.tdm-chapter-list--grid > li {
  min-width: 0;
}

.tdm-chapter-list--grid .tdm-chapter {
  padding: 14px 8px;
  height: 100%;
  box-sizing: border-box;
}

.tdm-chapter-list--grid .tdm-chapter__title > span:first-child {
  font-variant-numeric: tabular-nums;
  opacity: 0.55;
  min-width: 1.6em;
}

.tdm-catalog-top-wrap {
  position: sticky;
  top: calc(100% - 72px);
  z-index: 5;
  display: flex;
  justify-content: flex-end;
  height: 0;
  margin: 0;
  pointer-events: none;
}

.tdm-catalog-top {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  margin: 0 4px 0 0;
  padding: 0;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  box-shadow: 0 4px 14px color-mix(in srgb, var(--dsw-alias-label-primary) 12%, transparent);
  cursor: pointer;
}

.tdm-catalog-top:hover {
  color: var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-interactive-bg-hover);
}

.tdm-catalog-top:focus-visible {
  outline: 2px solid var(--dsw-alias-label-primary);
  outline-offset: 2px;
}

.tdm-chapter {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 0;
  padding: 10px 8px;
  border: 0;
  border-bottom: 1px solid var(--dsw-alias-border-l3);
  border-radius: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.tdm-chapter__body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.tdm-chapter__title {
  display: flex;
  gap: 8px;
  min-width: 0;
}

.tdm-chapter__title > span:last-child {
  overflow-wrap: anywhere;
}

.tdm-chapter__time {
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary);
}

.tdm-chapter:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}

.tdm-chapter[aria-current="true"] {
  font-weight: 700;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, transparent);
}

.tdm-chapter:focus-visible {
  outline: 2px solid var(--dsw-alias-label-primary);
  outline-offset: -2px;
}

.tdm-section-title {
  margin: 0;
  font-size: 15px;
  font-weight: 650;
}

.tdm-catalog-hero {
  position: relative;
  display: flex;
  gap: 16px;
  align-items: flex-start;
}

.tdm-catalog-hero__meta {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tdm-catalog-hero__title {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.25;
  overflow-wrap: anywhere;
}

.tdm-catalog-hero__facts {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0;
}

.tdm-catalog-hero__facts p {
  margin: 0;
  font-size: 13px;
  color: var(--dsw-alias-label-secondary);
}

.tdm-catalog-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.tdm-catalog-toc {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tdm-catalog-toc__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.tdm-catalog-toc__count {
  margin: 0;
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary);
  flex: 0 0 auto;
}

.tdm-synopsis {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--dsw-alias-label-secondary);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.tdm-synopsis--clamp {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.tdm-synopsis-wrap {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
}


.tdm-field {
  font: inherit;
  color: inherit;
  background: var(--dsw-alias-bg-base);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  padding: 10px 12px;
  box-sizing: border-box;
  min-width: 0;
  width: 100%;
  resize: vertical;
}

.tdm-field:focus-visible {
  outline: 2px solid var(--dsw-alias-label-primary);
  outline-offset: 1px;
}

.tdm-field:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.tdm-field--line {
  flex: 1 1 220px;
  width: auto;
  min-width: 180px;
  resize: none;
}

.tdm-tabs-stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tdm-rules-list .tdm-tabs-stack {
  position: sticky;
  top: 0;
  z-index: 2;
  margin: 0 -8px;
  padding: 4px 8px 8px;
  background: var(--dsw-alias-bg-base);
}

.tdm-settings {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tdm-settings__group {
  margin: 0;
  padding: 0;
  border: 0;
}

.tdm-settings__legend {
  margin: 0 0 8px;
  padding: 0;
  font-weight: 650;
  font-size: 14px;
}

.tdm-settings__row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid var(--dsw-alias-border-l3);
}

.tdm-settings__row--stack {
  flex-direction: column;
  align-items: stretch;
}

.tdm-settings__row .tdm-fixed-tabs {
  flex: 1 1 220px;
  max-width: 100%;
}

.tdm-settings__row--stack .tdm-fixed-tabs {
  flex: 0 0 auto;
  width: 100%;
}

.tdm-settings__row:last-child {
  border-bottom: 0;
}

.tdm-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: var(--dsw-radius-sm, 6px);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
  font-size: 12px;
  line-height: 1.4;
  color: var(--dsw-alias-label-secondary);
}

.tdm-tag--warn {
  color: var(--dsw-alias-state-warn-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 12%, transparent);
}

.tdm-tag--ok {
  color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
}

.tdm-tag--error {
  color: var(--dsw-alias-state-error-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent);
}

.tdm-tag--busy {
  gap: 6px;
}

.tdm-test-tools,
.tdm-test-summary,
.tdm-selection-actions {
  align-items: center;
}

.tdm-test-summary {
  flex-wrap: wrap;
  gap: 4px 8px;
}

.tdm-test-summary .tdm-import-hint {
  margin-right: 4px;
}

.tdm-settings__hint {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
}

.tdm-settings__select {
  min-width: 56px;
  justify-content: center;
}

.tdm-source-row__test-msg {
  color: var(--dsw-alias-state-error-primary);
}

.tdm-source-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  padding: 10px 8px;
  margin: 0 -8px;
  border-radius: var(--dsw-radius-sm, 6px);
  border-bottom: 1px solid var(--dsw-alias-border-l3);
}

.tdm-source-row:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}

.tdm-source-row--off .tdm-source-row__main,
.tdm-source-row--off .tdm-source-row__tags {
  opacity: 0.55;
}

.tdm-source-row__main {
  flex: 1 1 180px;
  min-width: 0;
  transition: opacity 0.15s ease;
}

.tdm-source-row__meta {
  margin-top: 2px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  overflow-wrap: anywhere;
}

.tdm-source-row__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  transition: opacity 0.15s ease;
}

.tdm-source-row__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  flex: 1 1 auto;
  justify-content: flex-end;
}

.tdm-text-button {
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-weight: 650;
  text-align: left;
  cursor: pointer;
  overflow-wrap: anywhere;
}

.tdm-text-button:hover {
  text-decoration: underline;
}

.tdm-text-button:focus-visible {
  outline: 2px solid var(--dsw-alias-label-primary);
  outline-offset: 2px;
}

.tdm-check {
  width: 16px;
  height: 16px;
  margin: 0;
  flex: 0 0 auto;
}

.tdm-import,
.tdm-preview {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.tdm-preview {
  padding: 12px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md, 8px);
}

.tdm-rule-json {
  margin: 0;
  max-height: 240px;
  overflow: auto;
  padding: 10px 12px;
  border-radius: var(--dsw-radius-sm, 6px);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 4%, transparent);
  font-size: 12px;
  line-height: 1.5;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.tdm-read-tools {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.tdm-novel-title {
  margin: 12px 0 36px;
  font-size: 1.35em;
  font-weight: 700;
  line-height: 1.4;
  color: inherit;
  overflow-wrap: anywhere;
  text-align: left;
}

.tdm-novel-body {
  margin-top: 0;
  color: inherit;
  text-align: left;
  font-size: 1em;
}

.tdm-novel-body p {
  margin: 0 0 0.9em;
  text-indent: 2em;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.tdm-qd-chapter-nav {
  display: flex;
  justify-content: center;
  gap: 24px;
  margin-top: 40px;
  padding-top: 8px;
}

.tdm-qd-chapter-nav__btn {
  min-width: 120px;
  margin: 0;
  padding: 10px 22px;
  border: 1px solid color-mix(in srgb, var(--tdm-qd-ink) 18%, transparent);
  border-radius: 4px;
  background: transparent;
  color: var(--tdm-qd-ink);
  font: inherit;
  font-size: 14px;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease;
}

.tdm-qd-chapter-nav__btn:hover:not(:disabled) {
  color: var(--tdm-qd-accent);
  border-color: var(--tdm-qd-accent);
}

.tdm-qd-chapter-nav__btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.tdm-chapter-end {
  display: flex;
  justify-content: center;
  margin-top: 8px;
}

.tdm-page-slot--immerse:has(.tdm-or-shell) {
  position: relative;
  overflow: hidden;
  padding: 0;
  min-width: 0;
}

.tdm-or-shell[data-narrow="true"] .tdm-or-mobile {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}

.tdm-manga-flow {
  display: flex;
  flex-direction: column;
  gap: 3px;
  align-items: center;
  width: 100%;
}

.tdm-manga-flow img,
.tdm-manga-fail {
  width: 100%;
  max-width: 860px;
  height: auto;
  display: block;
}

.tdm-manga-fail {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  justify-content: center;
  min-height: 72px;
  padding: 12px;
  box-sizing: border-box;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
}

.tdm-manga-pager {
  position: sticky;
  top: calc(100% - 44px);
  z-index: 2;
  align-self: flex-end;
  height: 0;
  margin-bottom: 0;
}

.tdm-manga-pager span {
  display: inline-block;
  transform: translateY(-100%);
  padding: 4px 8px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 88%, transparent);
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.tdm-chapter-bridge {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
  max-width: 860px;
  margin-top: 8px;
  padding-top: 12px;
}

.tdm-chapter-bridge p {
  margin: 0;
}

.tdm-chapter-nav {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: 16px;
  align-items: center;
}

.tdm-media-stage {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px;
  border-radius: 12px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 88%, var(--dsw-alias-bg-base));
  color: var(--dsw-alias-bg-base);
}

.tdm-media-stage video {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  max-height: 70vh;
  object-fit: contain;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 92%, var(--dsw-alias-bg-base));
}

.tdm-immerse-title {
  margin: 0;
  font-size: 18px;
  font-weight: 650;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
}

.tdm-search-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
}

.tdm-page-slot--immerse .tdm-page {
  padding-top: 8px;
}

.tdm-shell--music .tdm-main {
  padding-bottom: 8px;
}

.tdm-music-bar {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 0 0 auto;
  min-height: 64px;
  padding: 8px 16px;
  border-top: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
  box-sizing: border-box;
}

.tdm-music-bar__meta {
  min-width: 0;
  flex: 0 1 180px;
}

.tdm-music-bar__title,
.tdm-music-bar__sub {
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tdm-music-bar__title {
  font-size: 13px;
  font-weight: 650;
}

.tdm-music-bar__sub {
  margin-top: 2px;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
}

.tdm-music-bar__transport {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: 0 0 auto;
}

.tdm-music-bar__seek {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1 1 auto;
  min-width: 0;
}

.tdm-music-bar__time {
  flex: 0 0 auto;
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-secondary);
}

.tdm-music-bar__range {
  flex: 1 1 auto;
  min-width: 0;
  width: 100%;
  accent-color: var(--dsw-alias-brand-primary);
}

.tdm-music-bar__line {
  flex: 0 0 auto;
  max-width: 120px;
  font: inherit;
  font-size: 12px;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-base);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md, 8px);
  padding: 4px 6px;
}

.tdm-music-bar__audio {
  position: absolute;
  width: 0;
  height: 0;
  opacity: 0;
  pointer-events: none;
}

.tdm-player-layout {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: stretch;
}

.tdm-player-main {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.tdm-episode-list {
  list-style: none;
  margin: 0;
  padding: 0;
  min-width: 0;
  max-height: 70vh;
  overflow: auto;
}

.tdm-next-emphasis {
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 35%, transparent);
}

@container tdm-root (min-width: 720px) {
  .tdm-chapter-list--grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 12px;
  }
}

@container tdm-root (min-width: 980px) {
  .tdm-player-layout--video {
    flex-direction: row;
    align-items: flex-start;
  }

  .tdm-player-layout--video .tdm-episode-list {
    flex: 0 0 280px;
    width: 280px;
  }

  .tdm-chapter-list--grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: 16px;
  }
}

.tdm-error-list {
  margin: 0;
  padding-left: 18px;
  color: var(--dsw-alias-state-error-primary);
}

.tdm-spin {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  line-height: 0;
  vertical-align: middle;
  transform-origin: center;
  animation: tdm-spin 0.9s linear infinite;
}

.tdm-spin svg {
  display: block;
}

@keyframes tdm-spin {
  to { transform: rotate(360deg); }
}

@media (prefers-reduced-motion: reduce) {
  .tdm-spin,
  .tdm-skeleton-block,
  .tdm-fade-in,
  .tdm-icon-btn.tdm-icon-btn--liked,
  .tdm-tab {
    animation: none;
    transition: none;
  }
}

@container tdm-root (max-width: 720px) {
  .tdm-page-slot {
    padding: 0 14px 20px;
  }

  .tdm-page {
    padding-top: 12px;
  }

  .tdm-toolbar {
    padding: 10px 14px 0;
  }

  .tdm-catalog-hero {
    grid-template-columns: 1fr;
    flex-direction: column;
  }

  .tdm-page-slot:not([hidden]):has(.tdm-page--catalog) {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    padding-bottom: 0;
  }

  .tdm-page--catalog {
    flex: 1 1 auto;
    min-height: 0;
    overflow: auto;
  }

  .tdm-page--catalog .tdm-catalog-actions-slot {
    display: none;
  }

  .tdm-music-bar {
    flex-wrap: wrap;
    gap: 8px;
    padding: 8px 12px calc(8px + env(safe-area-inset-bottom));
  }

  .tdm-music-bar__meta {
    flex: 1 1 auto;
  }

  .tdm-music-bar__seek {
    flex: 1 1 100%;
  }

  .tdm-catalog-dock {
    display: flex;
    flex: 0 0 auto;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
    padding: 10px 14px calc(10px + env(safe-area-inset-bottom));
    border-top: 1px solid var(--dsw-alias-border-l2);
    background: var(--dsw-alias-bg-base);
  }

  .tdm-catalog-top-wrap {
    top: calc(100% - 128px);
  }

  .tdm-book-card__meta {
    grid-template-columns: 1fr;
  }
}

@container tdm-root (max-width: 520px) {
  .tdm-cover-grid {
    grid-template-columns: repeat(auto-fill, minmax(min(108px, 100%), 1fr));
    gap: 12px;
  }
}
`;
function ensureStyles() {
  if (typeof document === "undefined") return () => {
  };
  let tag = document.querySelector(`style[data-plugin-css="${PLUGIN_CSS}"]`);
  if (!tag) {
    tag = document.createElement("style");
    tag.dataset.plugin = PLUGIN_CSS;
    tag.dataset.pluginCss = PLUGIN_CSS;
    document.head.appendChild(tag);
  }
  tag.textContent = STYLES;
  return () => tag?.remove();
}

// src/client/chapters.ts
function dedupeChapters(chapters) {
  const seen = /* @__PURE__ */ new Set();
  return chapters.filter((chapter) => {
    if (seen.has(chapter.url)) return false;
    seen.add(chapter.url);
    return true;
  });
}

// src/client/reader/use-fill-chapters.ts
var import_react2 = __toESM(require("react"), 1);
var MAX_EXTRA_PAGES = 50;
function useFillChapters(reader, updateRef) {
  const workKey2 = reader ? `${reader.work.sourceId}\0${reader.work.url}` : "";
  const shouldFill = Boolean(reader?.hasMore);
  import_react2.default.useEffect(() => {
    if (!reader || !shouldFill) return;
    let cancelled = false;
    const sourceId = reader.work.sourceId;
    const workUrl = reader.work.url;
    let page = reader.chapterPage;
    let chapters = reader.chapters;
    let hasMore = reader.hasMore;
    const publish = (snapshot, snapshotPage, snapshotMore) => {
      updateRef.current((current) => {
        if (current.work.sourceId !== sourceId || current.work.url !== workUrl) return current;
        const currentUrl = current.chapters[current.index]?.url;
        const found = currentUrl ? snapshot.findIndex((chapter) => chapter.url === currentUrl) : -1;
        return {
          ...current,
          chapters: snapshot,
          index: found >= 0 ? found : current.index,
          chapterPage: snapshotPage,
          hasMore: snapshotMore
        };
      });
    };
    void (async () => {
      let guard = 0;
      while (hasMore && !cancelled && guard < MAX_EXTRA_PAGES) {
        guard += 1;
        page += 1;
        try {
          const body = await api("/chapters", {
            method: "POST",
            body: JSON.stringify({ sourceId, url: workUrl, page })
          });
          if (cancelled) return;
          const next = body.chapters || [];
          if (next.length === 0) {
            hasMore = false;
          } else {
            chapters = dedupeChapters([...chapters, ...next]);
            hasMore = Boolean(body.hasMore);
          }
          publish(chapters, page, hasMore);
        } catch {
          if (!cancelled) publish(chapters, page, false);
          return;
        }
      }
      if (!cancelled && hasMore) publish(chapters, page, false);
    })();
    return () => {
      cancelled = true;
    };
  }, [workKey2, shouldFill]);
}

// src/client/routes.tsx
var import_react16 = __toESM(require("react"), 1);
var import_react_activation7 = __toESM(require_react_activation(), 1);

// src/client/pages/catalog.tsx
var import_react4 = __toESM(require("react"), 1);
var import_dsh_client_ui_primitives3 = require("@deepseek-ai/dsh-client-ui-primitives");

// src/client/session-cache.ts
function workKey(sourceId, url) {
  return `${sourceId}\0${url}`;
}
function chapterKey(sourceId, workUrl, chapterUrl) {
  return `${sourceId}\0${workUrl}\0${chapterUrl}`;
}
var catalogs = /* @__PURE__ */ new Map();
var novelProgress = /* @__PURE__ */ new Map();
var mangaProgress = /* @__PURE__ */ new Map();
var mediaProgress = /* @__PURE__ */ new Map();
function readCatalogSnapshot(sourceId, url) {
  return catalogs.get(workKey(sourceId, url)) || null;
}
function writeCatalogSnapshot(sourceId, url, snapshot) {
  catalogs.set(workKey(sourceId, url), snapshot);
}
function readNovelProgress(sourceId, workUrl, chapterUrl) {
  return novelProgress.get(chapterKey(sourceId, workUrl, chapterUrl)) || null;
}
function writeNovelProgress(sourceId, workUrl, chapterUrl, progress) {
  if (progress.scrollTop <= 0) {
    novelProgress.delete(chapterKey(sourceId, workUrl, chapterUrl));
    return;
  }
  novelProgress.set(chapterKey(sourceId, workUrl, chapterUrl), progress);
}
function readMangaProgress(sourceId, workUrl, chapterUrl) {
  return mangaProgress.get(chapterKey(sourceId, workUrl, chapterUrl)) || null;
}
function writeMangaProgress(sourceId, workUrl, chapterUrl, progress) {
  if (progress.pageIndex <= 0) {
    mangaProgress.delete(chapterKey(sourceId, workUrl, chapterUrl));
    return;
  }
  mangaProgress.set(chapterKey(sourceId, workUrl, chapterUrl), progress);
}
function readMediaProgress(sourceId, workUrl, chapterUrl) {
  return mediaProgress.get(chapterKey(sourceId, workUrl, chapterUrl)) || null;
}
function writeMediaProgress(sourceId, workUrl, chapterUrl, progress) {
  if (progress.line <= 0 && progress.currentTime <= 0) {
    mediaProgress.delete(chapterKey(sourceId, workUrl, chapterUrl));
    return;
  }
  mediaProgress.set(chapterKey(sourceId, workUrl, chapterUrl), {
    line: Math.max(0, progress.line),
    currentTime: Math.max(0, progress.currentTime)
  });
}

// src/client/types.ts
var KIND_KEY = {
  manga: "kindManga",
  novel: "kindNovel",
  video: "kindVideo",
  audio: "kindAudio"
};
var CATALOG_EMPTY_KEY = {
  novel: "catalogEmptyNovel",
  manga: "catalogEmptyManga",
  video: "catalogEmptyVideo",
  audio: "catalogEmptyAudio"
};
var CATALOG_RESUME_LATER_KEY = {
  novel: "catalogResumeLaterNovel",
  manga: "catalogResumeLaterManga",
  video: "catalogResumeLaterVideo",
  audio: "catalogResumeLaterAudio"
};
var CATALOG_FILTER_KEY = {
  novel: "catalogFilterNovel",
  manga: "catalogFilterManga",
  video: "catalogFilterVideo",
  audio: "catalogFilterAudio"
};
var CATALOG_FILTER_PLACEHOLDER_KEY = {
  novel: "catalogFilterPlaceholderNovel",
  manga: "catalogFilterPlaceholderManga",
  video: "catalogFilterPlaceholderVideo",
  audio: "catalogFilterPlaceholderAudio"
};
var CATALOG_FILTER_EMPTY_KEY = {
  novel: "catalogFilterEmptyNovel",
  manga: "catalogFilterEmptyManga",
  video: "catalogFilterEmptyVideo",
  audio: "catalogFilterEmptyAudio"
};
var CATALOG_LOADED_COUNT_KEY = {
  novel: "catalogLoadedCountNovel",
  manga: "catalogLoadedCountManga",
  video: "catalogLoadedCountVideo",
  audio: "catalogLoadedCountAudio"
};
var CATALOG_LOADED_MORE_KEY = {
  novel: "catalogLoadedMoreNovel",
  manga: "catalogLoadedMoreManga",
  video: "catalogLoadedMoreVideo",
  audio: "catalogLoadedMoreAudio"
};
var CATALOG_RESUME_MARKER_KEY = {
  novel: "catalogResumeMarkerNovel",
  manga: "catalogResumeMarkerManga",
  video: "catalogResumeMarkerVideo",
  audio: "catalogResumeMarkerAudio"
};
var TOC_JUMP_CURRENT_KEY = {
  novel: "tocJumpCurrentNovel",
  manga: "tocJumpCurrentManga",
  video: "tocJumpCurrentVideo",
  audio: "tocJumpCurrentAudio"
};
var LIBRARY_PROGRESS_KEY = {
  novel: "libraryProgressNovel",
  manga: "libraryProgressManga",
  video: "libraryProgressVideo",
  audio: "libraryProgressAudio"
};
var TITLE_KEY = {
  library: "titleLibrary",
  search: "titleSearch",
  novel: "titleNovel",
  manga: "titleManga",
  video: "titleVideo",
  audio: "titleAudio",
  rules: "titleRules",
  settings: "titleSettings",
  catalog: "titleCatalog",
  "read-novel": "titleReadNovel",
  "read-manga": "titleReadManga",
  "play-video": "titlePlayVideo",
  "play-audio": "titlePlayAudio"
};
var FONT_PX = {
  small: 18,
  medium: 22,
  large: 26
};
var LINE_HEIGHT = {
  compact: 1.6,
  normal: 1.9,
  relaxed: 2.3
};
var CONTENT_WIDTH = {
  narrow: 680,
  regular: 860,
  wide: 1080
};
function workFromHit(hit) {
  return {
    sourceId: hit.sourceId,
    sourceName: hit.sourceName,
    kind: hit.kind,
    url: hit.url,
    name: hit.name,
    author: hit.author,
    cover: hit.cover,
    host: hit.host,
    progressUrl: "",
    progressName: "",
    description: hit.description.trim() || void 0
  };
}

// src/client/ui.tsx
var import_react3 = __toESM(require("react"), 1);
var import_dsh_client_ui_primitives2 = require("@deepseek-ai/dsh-client-ui-primitives");
function Cover({
  src,
  title,
  width,
  height,
  className,
  fluid = false
}) {
  const { t } = useLocale();
  return /* @__PURE__ */ import_react3.default.createElement(
    "div",
    {
      className: ["tdm-cover", fluid ? "tdm-cover--fluid" : "", className || ""].filter(Boolean).join(" "),
      style: fluid ? void 0 : { width, height }
    },
    src ? /* @__PURE__ */ import_react3.default.createElement("img", { alt: "", src }) : /* @__PURE__ */ import_react3.default.createElement("span", { style: { fontSize: Math.max(14, Math.floor(width / 4)) } }, title.slice(0, 1) || t("coverFallback"))
  );
}
function Spinner({ size = 16, label }) {
  return /* @__PURE__ */ import_react3.default.createElement(
    "span",
    {
      className: "tdm-spin",
      style: { width: size, height: size },
      "aria-hidden": label ? void 0 : true,
      "aria-label": label,
      role: label ? "status" : void 0
    },
    /* @__PURE__ */ import_react3.default.createElement(import_dsh_client_ui_primitives2.IconLoadingOutlineRegular, { size })
  );
}
function StateView({
  tone,
  label,
  action,
  layout = "block"
}) {
  const Icon = tone === "loading" ? import_dsh_client_ui_primitives2.IconLoadingOutlineRegular : tone === "error" ? import_dsh_client_ui_primitives2.IconWarningOutlineRegular : import_dsh_client_ui_primitives2.IconArchiveOutlineRegular;
  const iconClass = tone === "loading" ? "tdm-spin" : void 0;
  return /* @__PURE__ */ import_react3.default.createElement(
    "div",
    {
      className: `tdm-state tdm-state--${tone} tdm-state--${layout}`,
      role: tone === "error" ? "alert" : "status",
      "aria-live": tone === "loading" ? "polite" : void 0,
      "aria-busy": tone === "loading" || void 0
    },
    /* @__PURE__ */ import_react3.default.createElement("span", { className: iconClass, "aria-hidden": "true" }, /* @__PURE__ */ import_react3.default.createElement(Icon, { size: layout === "inline" ? 16 : 22 })),
    /* @__PURE__ */ import_react3.default.createElement("span", { className: "tdm-state__label" }, label),
    action
  );
}
function EmptyState({
  title,
  action,
  icon = "archive"
}) {
  const Icon = icon === "search" ? import_dsh_client_ui_primitives2.IconSearchOutlineRegular : import_dsh_client_ui_primitives2.IconArchiveOutlineRegular;
  return /* @__PURE__ */ import_react3.default.createElement("div", { className: "tdm-empty", role: "status" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "tdm-empty__icon", "aria-hidden": "true" }, /* @__PURE__ */ import_react3.default.createElement(Icon, { size: 28 })), /* @__PURE__ */ import_react3.default.createElement("p", { className: "tdm-empty__title" }, title), action);
}
function Fault({ children }) {
  return /* @__PURE__ */ import_react3.default.createElement("div", { className: "tdm-fault", role: "alert" }, /* @__PURE__ */ import_react3.default.createElement(import_dsh_client_ui_primitives2.IconWarningOutlineRegular, { size: 16 }), /* @__PURE__ */ import_react3.default.createElement("span", null, children));
}
function SkeletonList({ rows = 4, plain = false, label }) {
  return /* @__PURE__ */ import_react3.default.createElement(
    "div",
    {
      className: "tdm-skeleton-list",
      "aria-hidden": label ? void 0 : true,
      role: label ? "status" : void 0,
      "aria-label": label
    },
    Array.from({ length: rows }, (_, index) => /* @__PURE__ */ import_react3.default.createElement("div", { key: index, className: "tdm-skeleton-row" }, plain ? null : /* @__PURE__ */ import_react3.default.createElement("div", { className: "tdm-skeleton-block", style: { width: 56, height: 76 } }), /* @__PURE__ */ import_react3.default.createElement("div", { className: "tdm-skeleton-lines" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "tdm-skeleton-block tdm-skeleton-block--line", style: { width: "62%" } }), /* @__PURE__ */ import_react3.default.createElement("div", { className: "tdm-skeleton-block tdm-skeleton-block--line", style: { width: plain ? "46%" : "40%" } }))))
  );
}
function SkeletonGrid({ cells = 8, tall = true }) {
  return /* @__PURE__ */ import_react3.default.createElement("div", { className: "tdm-skeleton-grid", "aria-hidden": "true" }, Array.from({ length: cells }, (_, index) => /* @__PURE__ */ import_react3.default.createElement("div", { key: index, className: "tdm-skeleton-card" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "tdm-skeleton-block", style: { width: "100%", height: tall ? 160 : 84 } }), /* @__PURE__ */ import_react3.default.createElement("div", { className: "tdm-skeleton-block tdm-skeleton-block--line", style: { width: "78%" } }))));
}
function FadeIn({ children, className }) {
  return /* @__PURE__ */ import_react3.default.createElement("div", { className: ["tdm-fade-in", className].filter(Boolean).join(" ") }, children);
}
function toSegmentedTabs(id, options) {
  return options.map((option) => ({
    value: option.value,
    label: option.label,
    id: `${id}-${option.value}`,
    panelId: `${id}-${option.value}-panel`
  }));
}
function FixedTabs({
  id,
  label,
  value,
  options,
  onChange,
  size = "sm",
  className
}) {
  if (options.length === 0) return null;
  if (options.length <= 3) {
    return /* @__PURE__ */ import_react3.default.createElement(
      import_dsh_client_ui_primitives2.SegmentedControl,
      {
        id,
        label,
        value,
        options,
        onChange,
        className: ["tdm-fixed-tabs", className].filter(Boolean).join(" ")
      }
    );
  }
  const items = toSegmentedTabs(id, options);
  return /* @__PURE__ */ import_react3.default.createElement(
    import_dsh_client_ui_primitives2.SegmentedTabs,
    {
      label,
      value,
      size,
      className: ["tdm-fixed-tabs", className].filter(Boolean).join(" "),
      items,
      onChange
    }
  );
}
function ScrollTabs({
  id,
  label,
  value,
  options,
  onChange,
  disabled = false,
  level = "primary",
  showLabel = false
}) {
  const listRef = import_react3.default.useRef(null);
  import_react3.default.useEffect(() => {
    const root = listRef.current;
    if (!root) return;
    const active = root.querySelector('[role="tab"][aria-selected="true"]');
    const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    active?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: reduce ? "auto" : "smooth" });
  }, [value]);
  import_react3.default.useEffect(() => {
    const root = listRef.current;
    if (!root) return;
    const onWheel = (event) => {
      if (root.scrollWidth <= root.clientWidth) return;
      const dominant = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      if (dominant === 0) return;
      const max = root.scrollWidth - root.clientWidth;
      const next = Math.min(max, Math.max(0, root.scrollLeft + dominant));
      if (next === root.scrollLeft) return;
      event.preventDefault();
      root.scrollLeft = next;
    };
    root.addEventListener("wheel", onWheel, { passive: false });
    return () => root.removeEventListener("wheel", onWheel);
  }, [options.length]);
  if (options.length === 0) return null;
  function onKeyDown(event, index) {
    let next = index;
    if (event.key === "ArrowLeft") next = (index - 1 + options.length) % options.length;
    else if (event.key === "ArrowRight") next = (index + 1) % options.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = options.length - 1;
    else return;
    event.preventDefault();
    const option = options[next];
    if (!option || option.disabled) return;
    onChange(option.value);
    listRef.current?.querySelectorAll('[role="tab"]').item(next)?.focus();
  }
  const tabs = /* @__PURE__ */ import_react3.default.createElement(
    "div",
    {
      className: level === "secondary" ? "tdm-tabs tdm-tabs--secondary" : "tdm-tabs tdm-tabs--primary",
      role: "tablist",
      "aria-label": label,
      id,
      ref: listRef
    },
    options.map((option, index) => {
      const selected = option.value === value;
      return /* @__PURE__ */ import_react3.default.createElement(
        "button",
        {
          key: option.value,
          type: "button",
          role: "tab",
          id: `${id}-${option.value}`,
          "aria-selected": selected,
          "aria-controls": `${id}-${option.value}-panel`,
          tabIndex: selected ? 0 : -1,
          disabled: disabled || option.disabled,
          className: level === "secondary" ? "tdm-tab tdm-tab--secondary" : "tdm-tab tdm-tab--primary",
          onClick: () => {
            if (!selected) onChange(option.value);
          },
          onKeyDown: (event) => onKeyDown(event, index)
        },
        option.label
      );
    })
  );
  if (!showLabel) return tabs;
  return /* @__PURE__ */ import_react3.default.createElement("div", { className: level === "secondary" ? "tdm-tabs-row tdm-tabs-row--secondary" : "tdm-tabs-row" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "tdm-tabs-row__label", "aria-hidden": "true" }, label), tabs);
}
function IconButton({
  icon,
  label,
  onClick,
  variant = "outline",
  size = "sm",
  disabled,
  busy,
  pressed,
  type = "button",
  className
}) {
  return /* @__PURE__ */ import_react3.default.createElement(
    import_dsh_client_ui_primitives2.Button,
    {
      type,
      variant,
      size,
      disabled: disabled || busy,
      "aria-label": label,
      "aria-pressed": pressed,
      "aria-busy": busy || void 0,
      title: label,
      className: [
        "tdm-icon-btn",
        size === "md" ? "tdm-icon-btn--md" : "",
        pressed ? "tdm-icon-btn--liked" : "",
        className || ""
      ].filter(Boolean).join(" "),
      icon: busy ? /* @__PURE__ */ import_react3.default.createElement(Spinner, { size: size === "md" ? 16 : 14 }) : icon,
      onClick
    }
  );
}
function FavoriteButton({
  active,
  busy,
  label,
  onClick
}) {
  return /* @__PURE__ */ import_react3.default.createElement(
    IconButton,
    {
      variant: active ? "primary" : "outline",
      label,
      busy,
      pressed: active,
      icon: /* @__PURE__ */ import_react3.default.createElement(import_dsh_client_ui_primitives2.IconArchiveOutlineRegular, { size: 14 }),
      onClick
    }
  );
}
function ResumeMark({ label }) {
  return /* @__PURE__ */ import_react3.default.createElement("span", { className: "tdm-resume-mark", title: label, "aria-label": label }, /* @__PURE__ */ import_react3.default.createElement(import_dsh_client_ui_primitives2.IconPlayOutlineRegular, { size: 12 }));
}

// src/client/pages/catalog.tsx
var CONTINUE_KEY = {
  novel: "catalogContinueNovel",
  manga: "catalogContinueManga",
  video: "catalogContinueVideo",
  audio: "catalogContinueAudio"
};
var START_KEY = {
  novel: "catalogStartNovel",
  manga: "catalogStartManga",
  video: "catalogStartVideo",
  audio: "catalogStartAudio"
};
function CatalogPage({
  shell,
  work,
  from,
  resume
}) {
  const { t } = useLocale();
  const snapshot = import_react4.default.useMemo(
    () => readCatalogSnapshot(work.sourceId, work.url),
    [work.sourceId, work.url]
  );
  const restoredThrough = import_react4.default.useRef(snapshot?.chapters ? snapshot.page : 0);
  const [chapters, setChapters] = import_react4.default.useState(() => snapshot?.chapters ?? null);
  const [page, setPage] = import_react4.default.useState(() => snapshot?.page ?? 1);
  const [hasMore, setHasMore] = import_react4.default.useState(() => snapshot?.hasMore ?? false);
  const [error, setError] = import_react4.default.useState(null);
  const [favorite, setFavorite] = import_react4.default.useState(() => snapshot?.favorite ?? false);
  const [busy, setBusy] = import_react4.default.useState(false);
  const [loadingMore, setLoadingMore] = import_react4.default.useState(false);
  const [order, setOrder] = import_react4.default.useState(() => snapshot?.order ?? "asc");
  const [query, setQuery] = import_react4.default.useState(() => snapshot?.query ?? "");
  const [synopsisOpen, setSynopsisOpen] = import_react4.default.useState(() => snapshot?.synopsisOpen ?? false);
  const [synopsisOverflow, setSynopsisOverflow] = import_react4.default.useState(false);
  const resumed = import_react4.default.useRef(false);
  const progressRef = import_react4.default.useRef(null);
  const synopsisRef = import_react4.default.useRef(null);
  const pageRef = import_react4.default.useRef(null);
  const scrollTopRef = import_react4.default.useRef(snapshot?.scrollTop ?? 0);
  const stateRef = import_react4.default.useRef({
    chapters: snapshot?.chapters ?? null,
    page: snapshot?.page ?? 1,
    hasMore: snapshot?.hasMore ?? false,
    order: snapshot?.order ?? "asc",
    query: snapshot?.query ?? "",
    synopsisOpen: snapshot?.synopsisOpen ?? false,
    favorite: snapshot?.favorite ?? false
  });
  const [jumpToken, setJumpToken] = import_react4.default.useState(0);
  const [showTop, setShowTop] = import_react4.default.useState(false);
  const [scrollReady, setScrollReady] = import_react4.default.useState(() => Boolean(snapshot?.chapters));
  stateRef.current = {
    chapters,
    page,
    hasMore,
    order,
    query,
    synopsisOpen,
    favorite
  };
  const persist = import_react4.default.useCallback(() => {
    const current = stateRef.current;
    writeCatalogSnapshot(work.sourceId, work.url, {
      chapters: current.chapters,
      page: current.page,
      hasMore: current.hasMore,
      order: current.order,
      query: current.query,
      synopsisOpen: current.synopsisOpen,
      scrollTop: scrollTopRef.current,
      favorite: current.favorite
    });
  }, [work.sourceId, work.url]);
  import_react4.default.useEffect(() => {
    api("/library", {
      method: "POST",
      body: JSON.stringify({ action: "visit", entry: work })
    }).catch(() => {
    });
  }, [work]);
  import_react4.default.useEffect(() => {
    let cancelled = false;
    api("/library").then((body) => {
      if (!cancelled) {
        setFavorite((body.favorites || []).some((item) => item.sourceId === work.sourceId && item.url === work.url));
      }
    }).catch(() => {
    });
    return () => {
      cancelled = true;
    };
  }, [work.sourceId, work.url]);
  import_react4.default.useEffect(() => {
    if (page <= restoredThrough.current) {
      setScrollReady(true);
      return;
    }
    let cancelled = false;
    setError(null);
    if (page === 1) setChapters(null);
    else setLoadingMore(true);
    api("/chapters", {
      method: "POST",
      body: JSON.stringify({ sourceId: work.sourceId, url: work.url, page })
    }).then((body) => {
      if (cancelled) return;
      const next = body.chapters || [];
      setChapters((current) => page === 1 ? next : dedupeChapters([...current || [], ...next]));
      setHasMore(Boolean(body.hasMore));
      setScrollReady(true);
    }).catch((err) => {
      if (!cancelled) {
        if (page === 1) setChapters([]);
        setHasMore(false);
        setError(err instanceof Error ? err.message : String(err));
        setScrollReady(true);
      }
    }).finally(() => {
      if (!cancelled) setLoadingMore(false);
    });
    return () => {
      cancelled = true;
    };
  }, [work.sourceId, work.url, page]);
  import_react4.default.useEffect(() => {
    if (!resume || resumed.current || !chapters || chapters.length === 0) return;
    const index = chapters.findIndex((chapter) => chapter.url === work.progressUrl);
    if (index < 0) return;
    resumed.current = true;
    shell.openChapter(work, chapters, index, from, { chapterPage: page, hasMore });
  }, [resume, chapters, work, from, shell, page, hasMore]);
  const description = work.description?.trim() || "";
  import_react4.default.useLayoutEffect(() => {
    const node = synopsisRef.current;
    if (!node || !description || synopsisOpen) return;
    setSynopsisOverflow(node.scrollHeight > node.clientHeight + 1);
  }, [description, synopsisOpen]);
  import_react4.default.useEffect(() => {
    if (!jumpToken) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    progressRef.current?.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
  }, [jumpToken]);
  const isNovel = work.kind === "novel";
  import_react4.default.useEffect(() => {
    const pageNode = pageRef.current;
    if (!pageNode) return;
    const slot = pageNode.closest(".tdm-page-slot");
    const targets = [pageNode, slot instanceof HTMLElement ? slot : null].filter((node) => Boolean(node));
    const onScroll = () => {
      const top = Math.max(0, ...targets.map((node) => node.scrollTop));
      scrollTopRef.current = top;
      setShowTop(top > 280);
    };
    targets.forEach((node) => node.addEventListener("scroll", onScroll, { passive: true }));
    onScroll();
    return () => {
      targets.forEach((node) => node.removeEventListener("scroll", onScroll));
    };
  }, [work.kind, chapters]);
  import_react4.default.useLayoutEffect(() => {
    if (!scrollReady) return;
    const target = scrollTopRef.current;
    if (target <= 0) return;
    const pageNode = pageRef.current;
    const slot = pageNode?.closest(".tdm-page-slot");
    if (pageNode) pageNode.scrollTop = target;
    if (slot instanceof HTMLElement) slot.scrollTop = target;
  }, [scrollReady, chapters]);
  import_react4.default.useEffect(() => () => {
    persist();
  }, [persist]);
  function scrollToTop() {
    const pageNode = pageRef.current;
    const slot = pageNode?.closest(".tdm-page-slot");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = reduce ? "auto" : "smooth";
    pageNode?.scrollTo({ top: 0, behavior });
    if (slot instanceof HTMLElement) slot.scrollTo({ top: 0, behavior });
    scrollTopRef.current = 0;
  }
  async function toggleFavorite() {
    setBusy(true);
    setError(null);
    const next = !favorite;
    setFavorite(next);
    try {
      if (!next) {
        await api("/library", {
          method: "POST",
          body: JSON.stringify({ action: "unfavorite", sourceId: work.sourceId, url: work.url })
        });
      } else {
        await api("/library", {
          method: "POST",
          body: JSON.stringify({ action: "favorite", entry: work })
        });
      }
    } catch (err) {
      setFavorite(!next);
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }
  function openAt(index) {
    if (!chapters || !chapters[index]) return;
    const chapter = chapters[index];
    persist();
    shell.openChapter(
      { ...work, progressUrl: chapter.url, progressName: chapter.name },
      chapters,
      index,
      from,
      { chapterPage: page, hasMore }
    );
  }
  const progressIndex = chapters?.findIndex((chapter) => chapter.url === work.progressUrl) ?? -1;
  const progressChapter = progressIndex >= 0 ? chapters?.[progressIndex] : void 0;
  const cover = work.kind === "video" ? { width: 200, height: 112 } : work.kind === "audio" ? { width: 140, height: 140 } : { width: 120, height: 168 };
  const showThumb = work.kind === "video" || work.kind === "manga";
  const needle = query.trim().toLowerCase();
  const listed = import_react4.default.useMemo(() => {
    if (!chapters) return [];
    const rows = chapters.map((chapter, index) => ({ chapter, index })).filter((item) => {
      if (!needle) return true;
      return item.chapter.name.toLowerCase().includes(needle) || item.chapter.time.toLowerCase().includes(needle);
    });
    return order === "asc" ? rows : [...rows].reverse();
  }, [chapters, needle, order]);
  const actionLabel = progressChapter ? t(CONTINUE_KEY[work.kind]) : t(START_KEY[work.kind]);
  const latestChapter = chapters && chapters.length > 0 ? chapters[chapters.length - 1] : void 0;
  const loadedLabel = chapters ? t(
    hasMore ? CATALOG_LOADED_MORE_KEY[work.kind] : CATALOG_LOADED_COUNT_KEY[work.kind],
    { count: chapters.length }
  ) : "";
  const actions = /* @__PURE__ */ import_react4.default.createElement("div", { className: "tdm-catalog-actions" }, /* @__PURE__ */ import_react4.default.createElement(
    import_dsh_client_ui_primitives3.Button,
    {
      variant: "primary",
      disabled: !chapters || chapters.length === 0,
      onClick: () => openAt(progressChapter ? progressIndex : 0)
    },
    actionLabel
  ), /* @__PURE__ */ import_react4.default.createElement(
    FavoriteButton,
    {
      active: favorite,
      busy,
      label: favorite ? t("catalogFavorited") : t("catalogFavorite"),
      onClick: () => void toggleFavorite()
    }
  ));
  return /* @__PURE__ */ import_react4.default.createElement(import_react4.default.Fragment, null, /* @__PURE__ */ import_react4.default.createElement("section", { ref: pageRef, className: "tdm-page tdm-page--catalog" }, showTop ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "tdm-catalog-top-wrap" }, /* @__PURE__ */ import_react4.default.createElement(
    "button",
    {
      type: "button",
      className: "tdm-catalog-top",
      "aria-label": t("catalogBackToTop"),
      title: t("catalogBackToTop"),
      onClick: scrollToTop
    },
    /* @__PURE__ */ import_react4.default.createElement(CatalogTopIcon, null)
  )) : null, isNovel ? /* @__PURE__ */ import_react4.default.createElement("section", { className: "tdm-book-card" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "tdm-book-card__row" }, /* @__PURE__ */ import_react4.default.createElement(Cover, { src: work.cover, title: work.name, width: 125, height: 180 }), /* @__PURE__ */ import_react4.default.createElement("div", { className: "tdm-book-card__main" }, /* @__PURE__ */ import_react4.default.createElement("h2", { className: "tdm-book-card__name" }, work.name), /* @__PURE__ */ import_react4.default.createElement("p", { className: "tdm-book-card__author" }, work.author || t("bookAuthorUnknown")), /* @__PURE__ */ import_react4.default.createElement("dl", { className: "tdm-book-card__meta" }, /* @__PURE__ */ import_react4.default.createElement("div", null, /* @__PURE__ */ import_react4.default.createElement("dt", null, t("bookSource")), /* @__PURE__ */ import_react4.default.createElement("dd", null, work.sourceName || "-")), /* @__PURE__ */ import_react4.default.createElement("div", null, /* @__PURE__ */ import_react4.default.createElement("dt", null, t("bookLatest")), /* @__PURE__ */ import_react4.default.createElement("dd", null, latestChapter?.name || "-")), /* @__PURE__ */ import_react4.default.createElement("div", null, /* @__PURE__ */ import_react4.default.createElement("dt", null, t("bookProgress")), /* @__PURE__ */ import_react4.default.createElement("dd", null, progressChapter?.name || "-"))))), description ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "tdm-synopsis-wrap" }, /* @__PURE__ */ import_react4.default.createElement("p", { className: "tdm-book-card__label" }, t("bookSynopsis")), /* @__PURE__ */ import_react4.default.createElement(
    "p",
    {
      ref: synopsisRef,
      className: synopsisOpen ? "tdm-synopsis" : "tdm-synopsis tdm-synopsis--clamp"
    },
    description
  ), synopsisOverflow || synopsisOpen ? /* @__PURE__ */ import_react4.default.createElement(import_dsh_client_ui_primitives3.Button, { variant: "ghost", size: "sm", onClick: () => setSynopsisOpen((current) => !current) }, synopsisOpen ? t("catalogCollapse") : t("catalogExpand")) : null) : null) : /* @__PURE__ */ import_react4.default.createElement("div", { className: "tdm-catalog-hero" }, /* @__PURE__ */ import_react4.default.createElement(Cover, { src: work.cover, title: work.name, width: cover.width, height: cover.height }), /* @__PURE__ */ import_react4.default.createElement("div", { className: "tdm-catalog-hero__meta" }, /* @__PURE__ */ import_react4.default.createElement("p", { className: "tdm-catalog-hero__title" }, work.name), /* @__PURE__ */ import_react4.default.createElement("div", { className: "tdm-catalog-hero__facts" }, work.author ? /* @__PURE__ */ import_react4.default.createElement("p", null, work.author) : null, /* @__PURE__ */ import_react4.default.createElement("p", null, [work.sourceName, t(KIND_KEY[work.kind])].filter(Boolean).join(" \xB7 "))), description ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "tdm-synopsis-wrap" }, /* @__PURE__ */ import_react4.default.createElement(
    "p",
    {
      ref: synopsisRef,
      className: synopsisOpen ? "tdm-synopsis" : "tdm-synopsis tdm-synopsis--clamp"
    },
    description
  ), synopsisOverflow || synopsisOpen ? /* @__PURE__ */ import_react4.default.createElement(import_dsh_client_ui_primitives3.Button, { variant: "ghost", size: "sm", onClick: () => setSynopsisOpen((current) => !current) }, synopsisOpen ? t("catalogCollapse") : t("catalogExpand")) : null) : null)), /* @__PURE__ */ import_react4.default.createElement("div", { className: "tdm-catalog-actions-slot" }, actions), error ? /* @__PURE__ */ import_react4.default.createElement(Fault, null, error) : null, chapters === null ? /* @__PURE__ */ import_react4.default.createElement(SkeletonList, { rows: 6 }) : chapters.length === 0 ? /* @__PURE__ */ import_react4.default.createElement(StateView, { tone: "empty", label: t(CATALOG_EMPTY_KEY[work.kind]) }) : /* @__PURE__ */ import_react4.default.createElement(FadeIn, null, /* @__PURE__ */ import_react4.default.createElement("div", { className: "tdm-catalog-toc" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "tdm-catalog-toc__head" }, /* @__PURE__ */ import_react4.default.createElement("h2", { className: "tdm-section-title" }, t("catalogToc")), /* @__PURE__ */ import_react4.default.createElement("p", { className: "tdm-catalog-toc__count" }, loadedLabel)), /* @__PURE__ */ import_react4.default.createElement("div", { className: "tdm-toolbar-row" }, /* @__PURE__ */ import_react4.default.createElement(
    FixedTabs,
    {
      id: "tdm-catalog-order",
      label: t("catalogOrder"),
      size: "sm",
      value: order,
      options: [
        { value: "asc", label: t("catalogOrderAsc") },
        { value: "desc", label: t("catalogOrderDesc") }
      ],
      onChange: setOrder
    }
  ), /* @__PURE__ */ import_react4.default.createElement(
    import_dsh_client_ui_primitives3.Input,
    {
      className: "tdm-grow",
      "aria-label": t(CATALOG_FILTER_KEY[work.kind]),
      placeholder: t(CATALOG_FILTER_PLACEHOLDER_KEY[work.kind]),
      value: query,
      onChange: (event) => setQuery(event.target.value)
    }
  ), /* @__PURE__ */ import_react4.default.createElement(
    import_dsh_client_ui_primitives3.Button,
    {
      variant: "outline",
      size: "sm",
      disabled: progressIndex < 0,
      onClick: () => {
        setQuery("");
        setOrder("asc");
        setJumpToken((token) => token + 1);
      }
    },
    t("catalogJumpProgress")
  )), listed.length === 0 ? /* @__PURE__ */ import_react4.default.createElement(StateView, { tone: "empty", label: t(CATALOG_FILTER_EMPTY_KEY[work.kind]) }) : /* @__PURE__ */ import_react4.default.createElement("ol", { className: "tdm-chapter-list tdm-chapter-list--grid" }, listed.map(({ chapter, index }) => {
    const current = index === progressIndex;
    const thumb = showThumb && chapter.cover ? { width: work.kind === "video" ? 72 : 40, height: work.kind === "video" ? 40 : 56 } : null;
    return /* @__PURE__ */ import_react4.default.createElement("li", { key: `${chapter.url}-${index}` }, /* @__PURE__ */ import_react4.default.createElement(
      "button",
      {
        ref: current ? progressRef : void 0,
        type: "button",
        className: "tdm-chapter",
        "aria-current": current ? "true" : void 0,
        onClick: () => openAt(index)
      },
      thumb ? /* @__PURE__ */ import_react4.default.createElement(Cover, { src: chapter.cover, title: chapter.name, width: thumb.width, height: thumb.height }) : null,
      /* @__PURE__ */ import_react4.default.createElement("span", { className: "tdm-chapter__body" }, /* @__PURE__ */ import_react4.default.createElement("span", { className: "tdm-chapter__title" }, /* @__PURE__ */ import_react4.default.createElement("span", { className: "tdm-dimmed" }, index + 1), /* @__PURE__ */ import_react4.default.createElement("span", null, chapter.name)), chapter.time ? /* @__PURE__ */ import_react4.default.createElement("span", { className: "tdm-chapter__time" }, chapter.time) : null),
      current ? /* @__PURE__ */ import_react4.default.createElement(ResumeMark, { label: t(CATALOG_RESUME_MARKER_KEY[work.kind]) }) : null
    ));
  })))), resume && work.progressUrl && chapters && progressIndex < 0 ? /* @__PURE__ */ import_react4.default.createElement(StateView, { tone: "loading", label: t(CATALOG_RESUME_LATER_KEY[work.kind]), layout: "inline" }) : null, hasMore ? /* @__PURE__ */ import_react4.default.createElement(
    import_dsh_client_ui_primitives3.Button,
    {
      variant: "outline",
      disabled: loadingMore,
      "aria-busy": loadingMore || void 0,
      icon: loadingMore ? /* @__PURE__ */ import_react4.default.createElement(Spinner, { size: 14 }) : void 0,
      onClick: () => setPage((current) => current + 1)
    },
    t("catalogLoadMore")
  ) : chapters && chapters.length > 0 && !loadingMore ? /* @__PURE__ */ import_react4.default.createElement("p", { className: "tdm-muted tdm-list-end" }, t("listNoMore")) : null), /* @__PURE__ */ import_react4.default.createElement("div", { className: "tdm-catalog-dock" }, actions));
}
function CatalogTopIcon() {
  return /* @__PURE__ */ import_react4.default.createElement("svg", { width: "18", height: "18", viewBox: "0 0 18 18", fill: "none", "aria-hidden": "true" }, /* @__PURE__ */ import_react4.default.createElement("path", { d: "M4.5 11.5 9 7l4.5 4.5", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round" }));
}

// src/client/pages/discover.tsx
var import_react5 = __toESM(require("react"), 1);
var import_react_activation = __toESM(require_react_activation(), 1);
var import_dsh_client_ui_primitives4 = require("@deepseek-ai/dsh-client-ui-primitives");
function DiscoverPage({ kind, shell, from }) {
  const { t } = useLocale();
  const [sources, setSources] = import_react5.default.useState(null);
  const [sourceId, setSourceId] = import_react5.default.useState("");
  const [groups, setGroups] = import_react5.default.useState([]);
  const [value, setValue] = import_react5.default.useState("");
  const [items, setItems] = import_react5.default.useState(null);
  const [page, setPage] = import_react5.default.useState(1);
  const [hasMore, setHasMore] = import_react5.default.useState(false);
  const [error, setError] = import_react5.default.useState(null);
  const [busy, setBusy] = import_react5.default.useState(false);
  const shellRef = import_react5.default.useRef(shell);
  shellRef.current = shell;
  const reloadSources = import_react5.default.useCallback(() => {
    let cancelled = false;
    api("/sources").then((body) => {
      if (cancelled) return;
      const usable = (body.sources || []).filter((source) => source.enabled && source.kind === kind && !source.browserRequired);
      const pending = shellRef.current.pendingDiscoverId;
      setSources(usable);
      setSourceId((current) => {
        if (pending && usable.some((source) => source.id === pending)) return pending;
        if (current && usable.some((source) => source.id === current)) return current;
        return usable[0]?.id || "";
      });
    }).catch((err) => {
      if (!cancelled) {
        setSources([]);
        setError(err instanceof Error ? err.message : String(err));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [kind]);
  import_react5.default.useEffect(() => reloadSources(), [reloadSources]);
  (0, import_react_activation.useActivate)(() => {
    reloadSources();
  });
  import_react5.default.useEffect(() => {
    if (!sources) return;
    const pending = shell.pendingDiscoverId;
    if (!pending) return;
    if (sources.some((source) => source.id === pending)) setSourceId(pending);
    shell.clearPendingDiscover();
  }, [sources, shell]);
  import_react5.default.useEffect(() => {
    if (!sourceId) {
      setGroups([]);
      setValue("");
      setItems(null);
      return;
    }
    let cancelled = false;
    setBusy(true);
    setError(null);
    setValue("");
    setItems(null);
    setPage(1);
    setHasMore(false);
    api("/discover-map", {
      method: "POST",
      body: JSON.stringify({ sourceId })
    }).then((body) => {
      if (cancelled) return;
      const next = body.groups || [];
      setGroups(next);
      setValue(next[0]?.pairs[0]?.value || "");
      if (next.length === 0) setItems([]);
    }).catch((err) => {
      if (!cancelled) {
        setGroups([]);
        setValue("");
        setItems([]);
        setError(err instanceof Error ? err.message : String(err));
      }
    }).finally(() => {
      if (!cancelled) setBusy(false);
    });
    return () => {
      cancelled = true;
    };
  }, [sourceId]);
  import_react5.default.useEffect(() => {
    if (!sourceId || !value) return;
    let cancelled = false;
    setBusy(true);
    setError(null);
    if (page === 1) setItems(null);
    api("/discover", {
      method: "POST",
      body: JSON.stringify({ sourceId, value, page })
    }).then((body) => {
      if (cancelled) return;
      const next = body.items || [];
      setItems((current) => page === 1 ? next : [...current || [], ...next]);
      setHasMore(Boolean(body.hasMore));
    }).catch((err) => {
      if (!cancelled) {
        if (page === 1) setItems([]);
        setHasMore(false);
        setError(err instanceof Error ? err.message : String(err));
      }
    }).finally(() => {
      if (!cancelled) setBusy(false);
    });
    return () => {
      cancelled = true;
    };
  }, [sourceId, value, page]);
  const options = groups.flatMap((group) => group.pairs.map((pair) => ({
    label: groups.length > 1 ? `${group.name} / ${pair.name}` : pair.name,
    value: pair.value
  })));
  const coverHeight = kind === "video" ? 84 : kind === "audio" ? 132 : 186;
  const tall = kind !== "video";
  if (sources === null) {
    return /* @__PURE__ */ import_react5.default.createElement(StateView, { tone: "loading", label: t("discoverLoadingSources", { kind: t(KIND_KEY[kind]) }) });
  }
  if (sources.length === 0) {
    return /* @__PURE__ */ import_react5.default.createElement(
      EmptyState,
      {
        title: t("discoverNoSources", { kind: t(KIND_KEY[kind]) }),
        action: /* @__PURE__ */ import_react5.default.createElement(import_dsh_client_ui_primitives4.Button, { variant: "primary", size: "sm", onClick: () => shell.go("rules") }, t("goRules"))
      }
    );
  }
  return /* @__PURE__ */ import_react5.default.createElement("section", { className: "tdm-page" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "tdm-tabs-stack" }, /* @__PURE__ */ import_react5.default.createElement(
    ScrollTabs,
    {
      id: "tdm-discover-source",
      label: t("discoverSource"),
      value: sourceId,
      level: "primary",
      disabled: busy && items === null,
      onChange: setSourceId,
      options: sources.map((source) => ({ value: source.id, label: source.name }))
    }
  ), options.length > 0 ? /* @__PURE__ */ import_react5.default.createElement(
    ScrollTabs,
    {
      id: "tdm-discover-category",
      label: t("discoverCategory"),
      value,
      level: "secondary",
      disabled: busy && items === null,
      onChange: (next) => {
        setValue(next);
        setPage(1);
      },
      options
    }
  ) : null), error ? /* @__PURE__ */ import_react5.default.createElement(Fault, null, error) : null, /* @__PURE__ */ import_react5.default.createElement("div", { className: "tdm-content-shell", id: `tdm-discover-source-${sourceId}-panel` }, busy && items === null ? /* @__PURE__ */ import_react5.default.createElement(SkeletonGrid, { cells: 8, tall }) : null, items && items.length === 0 && !error ? /* @__PURE__ */ import_react5.default.createElement(
    StateView,
    {
      tone: "empty",
      label: groups.length === 0 ? t("discoverNoMap") : t("discoverEmpty")
    }
  ) : null, items && items.length > 0 ? /* @__PURE__ */ import_react5.default.createElement(FadeIn, null, /* @__PURE__ */ import_react5.default.createElement("ul", { className: kind === "video" ? "tdm-cover-grid tdm-cover-grid--video" : "tdm-cover-grid" }, items.map((item, index) => /* @__PURE__ */ import_react5.default.createElement("li", { key: `${item.url}-${index}` }, /* @__PURE__ */ import_react5.default.createElement(
    "button",
    {
      type: "button",
      className: "tdm-cover-card",
      onClick: () => shell.openWork(workFromHit(item), from)
    },
    /* @__PURE__ */ import_react5.default.createElement(
      Cover,
      {
        src: item.cover,
        title: item.name,
        width: 140,
        height: coverHeight,
        fluid: true,
        className: kind === "video" ? "tdm-cover--video" : kind === "audio" ? "tdm-cover--audio" : void 0
      }
    ),
    /* @__PURE__ */ import_react5.default.createElement("span", { className: "tdm-cover-card__title" }, item.name),
    item.author ? /* @__PURE__ */ import_react5.default.createElement("span", { className: "tdm-muted" }, item.author) : null
  ))))) : null), hasMore ? /* @__PURE__ */ import_react5.default.createElement(
    import_dsh_client_ui_primitives4.Button,
    {
      variant: "outline",
      disabled: busy,
      "aria-busy": busy || void 0,
      icon: busy ? /* @__PURE__ */ import_react5.default.createElement(Spinner, { size: 14 }) : void 0,
      onClick: () => setPage((current) => current + 1)
    },
    t("discoverNextPage")
  ) : items && items.length > 0 && !busy ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "tdm-muted tdm-list-end" }, t("listNoMore")) : null);
}

// src/client/pages/library.tsx
var import_react6 = __toESM(require("react"), 1);
var import_react_activation2 = __toESM(require_react_activation(), 1);
var import_dsh_client_ui_primitives5 = require("@deepseek-ai/dsh-client-ui-primitives");
var MAX_CHAPTER_PAGES = 50;
function LibraryPage({ shell, from }) {
  const { t } = useLocale();
  const [tab, setTab] = import_react6.default.useState("favorites");
  const [favorites, setFavorites] = import_react6.default.useState(null);
  const [history, setHistory] = import_react6.default.useState(null);
  const [error, setError] = import_react6.default.useState(null);
  const [pendingKey, setPendingKey] = import_react6.default.useState(null);
  const [openingKey, setOpeningKey] = import_react6.default.useState(null);
  const [clearing, setClearing] = import_react6.default.useState(false);
  const [confirmClear, setConfirmClear] = import_react6.default.useState(false);
  const reload = import_react6.default.useCallback(() => {
    let cancelled = false;
    api("/library").then((body) => {
      if (cancelled) return;
      setFavorites(body.favorites);
      setHistory(body.history);
    }).catch((err) => {
      if (!cancelled) {
        setFavorites([]);
        setHistory([]);
        setError(err instanceof Error ? err.message : String(err));
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);
  import_react6.default.useEffect(() => reload(), [reload]);
  (0, import_react_activation2.useActivate)(() => {
    reload();
  });
  async function openEntry(entry) {
    const key = `${entry.sourceId}:${entry.url}`;
    if (openingKey) return;
    setOpeningKey(key);
    setError(null);
    try {
      const opened = await loadReaderChapters(entry);
      if (opened.chapters.length === 0) {
        throw new Error(t(CATALOG_EMPTY_KEY[entry.kind]));
      }
      shell.openChapter(
        {
          ...entry,
          progressUrl: opened.chapters[opened.index]?.url || entry.progressUrl,
          progressName: opened.chapters[opened.index]?.name || entry.progressName
        },
        opened.chapters,
        opened.index,
        from,
        { chapterPage: opened.chapterPage, hasMore: opened.hasMore }
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setOpeningKey(null);
    }
  }
  async function removeHistory(entry) {
    const key = `${entry.sourceId}:${entry.url}`;
    setPendingKey(key);
    setError(null);
    try {
      const body = await api("/library", {
        method: "POST",
        body: JSON.stringify({ action: "remove-history", sourceId: entry.sourceId, url: entry.url })
      });
      setFavorites(body.favorites);
      setHistory(body.history);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setPendingKey(null);
    }
  }
  async function clearHistory() {
    setClearing(true);
    setError(null);
    try {
      const body = await api("/library", {
        method: "POST",
        body: JSON.stringify({ action: "clear-history" })
      });
      setFavorites(body.favorites);
      setHistory(body.history);
      setConfirmClear(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setClearing(false);
    }
  }
  const rows = tab === "favorites" ? favorites : history;
  return /* @__PURE__ */ import_react6.default.createElement("section", { className: "tdm-page" }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "tdm-toolbar-row" }, /* @__PURE__ */ import_react6.default.createElement(
    FixedTabs,
    {
      id: "tdm-library-tab",
      label: t("libraryTabs"),
      value: tab,
      onChange: setTab,
      size: "sm",
      className: "tdm-fixed-tabs--compact",
      options: [
        { value: "favorites", label: t("libraryFavorites") },
        { value: "history", label: t("libraryHistory") }
      ]
    }
  ), tab === "history" && (history?.length || 0) > 0 ? /* @__PURE__ */ import_react6.default.createElement(
    IconButton,
    {
      variant: "outline",
      label: t("libraryClearHistory"),
      busy: clearing,
      icon: /* @__PURE__ */ import_react6.default.createElement(import_dsh_client_ui_primitives5.IconTrashOutlineRegular, { size: 14 }),
      onClick: () => setConfirmClear(true)
    }
  ) : null), error ? /* @__PURE__ */ import_react6.default.createElement(Fault, null, error) : null, /* @__PURE__ */ import_react6.default.createElement("div", { id: `tdm-library-tab-${tab}-panel`, role: "tabpanel", "aria-labelledby": `tdm-library-tab-${tab}` }, rows === null ? /* @__PURE__ */ import_react6.default.createElement(SkeletonList, { rows: 5 }) : rows.length === 0 ? /* @__PURE__ */ import_react6.default.createElement(
    EmptyState,
    {
      title: tab === "favorites" ? t("libraryEmptyFavorites") : t("libraryEmptyHistory"),
      icon: tab === "favorites" ? "archive" : "search",
      action: /* @__PURE__ */ import_react6.default.createElement(import_dsh_client_ui_primitives5.Button, { variant: "primary", size: "sm", onClick: () => shell.go("search") }, t("goSearch"))
    }
  ) : /* @__PURE__ */ import_react6.default.createElement(FadeIn, null, /* @__PURE__ */ import_react6.default.createElement("ul", { className: "tdm-row-list" }, rows.map((entry) => {
    const key = `${entry.sourceId}:${entry.url}`;
    const rowBusy = pendingKey === key;
    const opening = openingKey === key;
    return /* @__PURE__ */ import_react6.default.createElement("li", { key }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "tdm-row tdm-row--action" }, /* @__PURE__ */ import_react6.default.createElement(
      "button",
      {
        type: "button",
        className: "tdm-row__hit",
        disabled: Boolean(openingKey),
        "aria-busy": opening || void 0,
        onClick: () => void openEntry(entry)
      },
      /* @__PURE__ */ import_react6.default.createElement(Cover, { src: entry.cover, title: entry.name, width: 56, height: 76 }),
      /* @__PURE__ */ import_react6.default.createElement("span", { className: "tdm-row__body" }, /* @__PURE__ */ import_react6.default.createElement("span", { className: "tdm-row__title" }, entry.name), /* @__PURE__ */ import_react6.default.createElement("span", { className: "tdm-row__meta" }, t(KIND_KEY[entry.kind]), " \xB7 ", entry.sourceName || t("libraryUnknownSource"), entry.progressName ? ` \xB7 ${t(LIBRARY_PROGRESS_KEY[entry.kind], { name: entry.progressName })}` : ""), /* @__PURE__ */ import_react6.default.createElement("span", { className: "tdm-dimmed" }, formatWhen(entry.openedAt, t))),
      opening ? /* @__PURE__ */ import_react6.default.createElement(Spinner, { size: 16, label: t("loading") }) : null
    ), tab === "history" ? /* @__PURE__ */ import_react6.default.createElement("div", { className: "tdm-row__actions" }, /* @__PURE__ */ import_react6.default.createElement(
      IconButton,
      {
        variant: "ghost",
        label: t("libraryDeleteHistory"),
        busy: rowBusy,
        icon: /* @__PURE__ */ import_react6.default.createElement(import_dsh_client_ui_primitives5.IconTrashOutlineRegular, { size: 14 }),
        onClick: () => void removeHistory(entry)
      }
    )) : null));
  })))), /* @__PURE__ */ import_react6.default.createElement(
    import_dsh_client_ui_primitives5.Modal,
    {
      open: confirmClear,
      onClose: () => {
        if (!clearing) setConfirmClear(false);
      },
      title: t("libraryClearTitle"),
      closeLabel: t("close"),
      tone: "warning",
      description: t("libraryClearDescription"),
      footer: /* @__PURE__ */ import_react6.default.createElement(import_react6.default.Fragment, null, /* @__PURE__ */ import_react6.default.createElement(import_dsh_client_ui_primitives5.Button, { variant: "ghost", disabled: clearing, onClick: () => setConfirmClear(false) }, t("cancel")), /* @__PURE__ */ import_react6.default.createElement(
        import_dsh_client_ui_primitives5.Button,
        {
          variant: "primary",
          disabled: clearing,
          icon: clearing ? /* @__PURE__ */ import_react6.default.createElement(Spinner, { size: 14 }) : void 0,
          onClick: () => void clearHistory()
        },
        t("libraryClearConfirm")
      ))
    }
  ));
}
async function loadReaderChapters(work) {
  let page = 1;
  let chapters = [];
  let hasMore = false;
  let index = -1;
  const target = work.progressUrl;
  for (let guard = 0; guard < MAX_CHAPTER_PAGES; guard += 1) {
    const body = await api("/chapters", {
      method: "POST",
      body: JSON.stringify({ sourceId: work.sourceId, url: work.url, page })
    });
    const next = body.chapters || [];
    chapters = dedupeChapters([...chapters, ...next]);
    hasMore = Boolean(body.hasMore) && next.length > 0;
    if (target) {
      index = chapters.findIndex((chapter) => chapter.url === target);
      if (index >= 0) break;
    }
    if (!target || !hasMore) break;
    page += 1;
  }
  return {
    chapters,
    index: index >= 0 ? index : 0,
    chapterPage: page,
    hasMore
  };
}
function formatWhen(iso, t) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return t("dateAt", {
    month: date.getMonth() + 1,
    day: date.getDate(),
    hour: String(date.getHours()).padStart(2, "0"),
    minute: String(date.getMinutes()).padStart(2, "0")
  });
}

// src/client/pages/reader-novel.tsx
var import_react10 = __toESM(require("react"), 1);
var import_react_activation3 = __toESM(require_react_activation(), 1);

// src/client/reader/chrome.tsx
var import_react8 = __toESM(require("react"), 1);
var import_dsh_client_ui_primitives7 = require("@deepseek-ai/dsh-client-ui-primitives");

// src/client/reader/panels.tsx
var import_react7 = __toESM(require("react"), 1);
var import_dsh_client_ui_primitives6 = require("@deepseek-ai/dsh-client-ui-primitives");
var RATES = ["0.75", "1", "1.25", "1.5", "2"];
function TocPanel({
  chapters,
  index,
  kind,
  onJump
}) {
  const { t } = useLocale();
  const currentRef = import_react7.default.useRef(null);
  const [query, setQuery] = import_react7.default.useState("");
  const [order, setOrder] = import_react7.default.useState("asc");
  const [focusToken, setFocusToken] = import_react7.default.useState(0);
  const needle = query.trim().toLowerCase();
  const rows = import_react7.default.useMemo(() => {
    const listed = chapters.map((chapter, chapterIndex) => ({ chapter, chapterIndex })).filter((item) => !needle || item.chapter.name.toLowerCase().includes(needle));
    return order === "asc" ? listed : [...listed].reverse();
  }, [chapters, needle, order]);
  import_react7.default.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    currentRef.current?.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
  }, [index, order, focusToken, needle]);
  return /* @__PURE__ */ import_react7.default.createElement("div", { className: "tdm-or-panel" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "tdm-or-panel__tools" }, /* @__PURE__ */ import_react7.default.createElement(
    FixedTabs,
    {
      id: "tdm-or-toc-order",
      label: t("catalogOrder"),
      size: "sm",
      value: order,
      options: [
        { value: "asc", label: t("catalogOrderAsc") },
        { value: "desc", label: t("catalogOrderDesc") }
      ],
      onChange: setOrder
    }
  ), /* @__PURE__ */ import_react7.default.createElement(
    import_dsh_client_ui_primitives6.Input,
    {
      "aria-label": t(CATALOG_FILTER_PLACEHOLDER_KEY[kind]),
      placeholder: t(CATALOG_FILTER_PLACEHOLDER_KEY[kind]),
      value: query,
      onChange: (event) => setQuery(event.target.value)
    }
  ), /* @__PURE__ */ import_react7.default.createElement(
    import_dsh_client_ui_primitives6.Button,
    {
      variant: "outline",
      size: "sm",
      onClick: () => {
        setQuery("");
        setOrder("asc");
        setFocusToken((token) => token + 1);
      }
    },
    t(TOC_JUMP_CURRENT_KEY[kind])
  )), rows.length === 0 ? /* @__PURE__ */ import_react7.default.createElement(StateView, { tone: "empty", label: t(CATALOG_FILTER_EMPTY_KEY[kind]) }) : /* @__PURE__ */ import_react7.default.createElement("ol", { className: "tdm-or-toc" }, rows.map(({ chapter, chapterIndex }) => {
    const current = chapterIndex === index;
    return /* @__PURE__ */ import_react7.default.createElement("li", { key: `${chapter.url}-${chapterIndex}` }, /* @__PURE__ */ import_react7.default.createElement(
      "button",
      {
        ref: current ? currentRef : void 0,
        type: "button",
        className: "tdm-or-toc__item",
        "aria-current": current ? "true" : void 0,
        onClick: () => onJump(chapterIndex)
      },
      /* @__PURE__ */ import_react7.default.createElement("span", { className: "tdm-dimmed" }, chapterIndex + 1),
      /* @__PURE__ */ import_react7.default.createElement("span", null, chapter.name)
    ));
  })));
}
function NovelSettingsPanel({ shell }) {
  const { t } = useLocale();
  const fontOptions = [
    { value: "small", label: t("settingsFontSmall") },
    { value: "medium", label: t("settingsFontMedium") },
    { value: "large", label: t("settingsFontLarge") }
  ];
  const lineOptions = [
    { value: "compact", label: t("settingsLineCompact") },
    { value: "normal", label: t("settingsLineNormal") },
    { value: "relaxed", label: t("settingsLineRelaxed") }
  ];
  const widthOptions = [
    { value: "narrow", label: t("settingsWidthNarrow") },
    { value: "regular", label: t("settingsWidthRegular") },
    { value: "wide", label: t("settingsWidthWide") }
  ];
  const papers = [
    { value: "default", label: t("settingsBgDefault") },
    { value: "soft", label: t("settingsBgSoft") },
    { value: "dark", label: t("settingsBgDark") }
  ];
  return /* @__PURE__ */ import_react7.default.createElement("div", { className: "tdm-or-settings" }, /* @__PURE__ */ import_react7.default.createElement("label", { className: "tdm-or-settings__row" }, /* @__PURE__ */ import_react7.default.createElement("span", null, t("novelFontSize")), /* @__PURE__ */ import_react7.default.createElement(
    FixedTabs,
    {
      id: "tdm-or-font",
      label: t("novelFontSize"),
      size: "sm",
      value: shell.settings.fontSize,
      options: fontOptions,
      onChange: (value) => {
        void shell.updateSettings({ fontSize: value });
      }
    }
  )), /* @__PURE__ */ import_react7.default.createElement("label", { className: "tdm-or-settings__row" }, /* @__PURE__ */ import_react7.default.createElement("span", null, t("settingsLineHeight")), /* @__PURE__ */ import_react7.default.createElement(
    FixedTabs,
    {
      id: "tdm-or-line",
      label: t("settingsLineHeight"),
      size: "sm",
      value: shell.settings.lineHeight,
      options: lineOptions,
      onChange: (value) => {
        void shell.updateSettings({ lineHeight: value });
      }
    }
  )), /* @__PURE__ */ import_react7.default.createElement("label", { className: "tdm-or-settings__row" }, /* @__PURE__ */ import_react7.default.createElement("span", null, t("settingsContentWidth")), /* @__PURE__ */ import_react7.default.createElement(
    FixedTabs,
    {
      id: "tdm-or-width",
      label: t("settingsContentWidth"),
      size: "sm",
      value: shell.settings.contentWidth,
      options: widthOptions,
      onChange: (value) => {
        void shell.updateSettings({ contentWidth: value });
      }
    }
  )), /* @__PURE__ */ import_react7.default.createElement("div", { className: "tdm-or-settings__row" }, /* @__PURE__ */ import_react7.default.createElement("span", null, t("novelBackground")), /* @__PURE__ */ import_react7.default.createElement("div", { className: "tdm-or-papers", role: "group", "aria-label": t("novelBackground") }, papers.map((paper) => /* @__PURE__ */ import_react7.default.createElement(
    "button",
    {
      key: paper.value,
      type: "button",
      className: "tdm-or-paper",
      "data-tone": paper.value,
      "aria-label": paper.label,
      "aria-pressed": shell.settings.readingBackground === paper.value,
      title: paper.label,
      onClick: () => {
        void shell.updateSettings({ readingBackground: paper.value });
      }
    }
  )))));
}
function MangaPagePanel({
  pageIndex,
  pageCount,
  onJump
}) {
  const { t } = useLocale();
  const [draft, setDraft] = import_react7.default.useState(String(pageIndex + 1));
  import_react7.default.useEffect(() => {
    setDraft(String(pageIndex + 1));
  }, [pageIndex]);
  function commit() {
    if (pageCount <= 0) return;
    const parsed = Number.parseInt(draft, 10);
    if (!Number.isFinite(parsed)) {
      setDraft(String(pageIndex + 1));
      return;
    }
    const next = Math.min(pageCount, Math.max(1, parsed)) - 1;
    setDraft(String(next + 1));
    onJump(next);
  }
  return /* @__PURE__ */ import_react7.default.createElement("div", { className: "tdm-or-settings" }, /* @__PURE__ */ import_react7.default.createElement("p", { className: "tdm-muted", style: { margin: "0 0 12px" } }, pageCount > 0 ? t("mangaPage", { current: pageIndex + 1, total: pageCount }) : t("mangaPageEmpty")), /* @__PURE__ */ import_react7.default.createElement("label", { className: "tdm-or-settings__row" }, /* @__PURE__ */ import_react7.default.createElement("span", null, t("mangaPageJump")), /* @__PURE__ */ import_react7.default.createElement("div", { className: "tdm-or-settings__actions" }, /* @__PURE__ */ import_react7.default.createElement(
    import_dsh_client_ui_primitives6.Input,
    {
      className: "tdm-field tdm-field--line",
      type: "number",
      min: 1,
      max: Math.max(1, pageCount),
      inputMode: "numeric",
      disabled: pageCount <= 0,
      "aria-label": t("mangaPageJump"),
      value: draft,
      onChange: (event) => setDraft(event.target.value),
      onKeyDown: (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          commit();
        }
      }
    }
  ), /* @__PURE__ */ import_react7.default.createElement(import_dsh_client_ui_primitives6.Button, { variant: "primary", size: "sm", disabled: pageCount <= 0, onClick: commit }, t("mangaPageGo")))));
}
function PlaybackRatePanel({ shell }) {
  const { t } = useLocale();
  const rateValue = String(shell.settings.playbackRate);
  const rate = RATES.includes(rateValue) ? rateValue : "1";
  const rateOptions = RATES.map((item) => ({
    value: item,
    label: Number(item).toFixed(2).replace(/\.00$/, "").replace(/(\.\d)0$/, "$1")
  }));
  return /* @__PURE__ */ import_react7.default.createElement("div", { className: "tdm-or-settings" }, /* @__PURE__ */ import_react7.default.createElement("label", { className: "tdm-or-settings__row" }, /* @__PURE__ */ import_react7.default.createElement("span", null, t("settingsRate")), /* @__PURE__ */ import_react7.default.createElement(
    FixedTabs,
    {
      id: "tdm-or-rate",
      label: t("settingsRate"),
      size: "sm",
      value: rate,
      options: rateOptions,
      onChange: (value) => {
        void shell.updateSettings({ playbackRate: Number(value) });
      }
    }
  )));
}

// src/client/reader/chrome.tsx
function ReaderChrome({
  title,
  chapters,
  index,
  kind,
  prevLabel,
  nextLabel,
  tocLabel,
  settingsLabel,
  settingsTitle,
  settingsCloseLabel,
  settingsContent,
  panel,
  onBack,
  onPrev,
  onNext,
  onToggleToc,
  onToggleSettings,
  onClosePanel,
  onJump
}) {
  const { t } = useLocale();
  const tocOpen = panel === "toc";
  const canSettings = Boolean(onToggleSettings && settingsContent);
  const settingsOpen = canSettings && panel === "settings";
  const chaptersLabel = tocLabel || t("novelChapters");
  const settingsButtonLabel = settingsLabel || t("novelSettings");
  const settingsHeading = settingsTitle || settingsButtonLabel;
  const settingsClose = settingsCloseLabel || t("novelSettingsClose");
  import_react8.default.useEffect(() => {
    function onKey(event) {
      const target = event.target;
      if (target instanceof HTMLElement && target.closest('input, textarea, [contenteditable="true"]')) return;
      if (event.key === "Escape" && panel) {
        event.preventDefault();
        onClosePanel();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        onNext();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [panel, onClosePanel, onPrev, onNext]);
  return /* @__PURE__ */ import_react8.default.createElement(import_react8.default.Fragment, null, /* @__PURE__ */ import_react8.default.createElement("header", { className: "tdm-kr-bar tdm-kr-bar--top" }, /* @__PURE__ */ import_react8.default.createElement("div", { className: "tdm-kr-bar__lead" }, /* @__PURE__ */ import_react8.default.createElement(
    IconButton,
    {
      variant: "outline",
      label: t("readerBack"),
      icon: /* @__PURE__ */ import_react8.default.createElement(import_dsh_client_ui_primitives7.IconChevronLeftOutlineRegular, { size: 14 }),
      onClick: onBack
    }
  ), /* @__PURE__ */ import_react8.default.createElement("p", { className: "tdm-kr-bar__chapter", title }, title)), /* @__PURE__ */ import_react8.default.createElement("div", { className: "tdm-kr-bar__nav" }, /* @__PURE__ */ import_react8.default.createElement(
    "button",
    {
      type: "button",
      className: "tdm-kr-tool",
      disabled: index <= 0,
      onClick: onPrev
    },
    prevLabel
  ), /* @__PURE__ */ import_react8.default.createElement(
    "button",
    {
      type: "button",
      className: "tdm-kr-tool",
      disabled: index >= chapters.length - 1,
      onClick: onNext
    },
    nextLabel
  ), /* @__PURE__ */ import_react8.default.createElement(
    "button",
    {
      type: "button",
      className: "tdm-kr-tool",
      "aria-pressed": tocOpen,
      onClick: onToggleToc
    },
    chaptersLabel
  ), canSettings ? /* @__PURE__ */ import_react8.default.createElement(
    "button",
    {
      type: "button",
      className: "tdm-kr-tool",
      "aria-pressed": settingsOpen,
      onClick: onToggleSettings
    },
    settingsButtonLabel
  ) : null)), panel && (tocOpen || settingsOpen) ? /* @__PURE__ */ import_react8.default.createElement(import_react8.default.Fragment, null, /* @__PURE__ */ import_react8.default.createElement(
    "button",
    {
      type: "button",
      className: "tdm-or-toc-backdrop",
      "aria-label": settingsOpen ? settingsClose : t("novelTocClose"),
      onClick: onClosePanel
    }
  ), /* @__PURE__ */ import_react8.default.createElement(
    "aside",
    {
      className: "tdm-or-toc-drawer",
      "aria-label": settingsOpen ? settingsHeading : t("novelToc")
    },
    /* @__PURE__ */ import_react8.default.createElement("header", { className: "tdm-or-toc-drawer__head" }, /* @__PURE__ */ import_react8.default.createElement("h2", { className: "tdm-or-toc-drawer__title" }, settingsOpen ? settingsHeading : t("novelToc")), /* @__PURE__ */ import_react8.default.createElement(import_dsh_client_ui_primitives7.Button, { variant: "ghost", size: "sm", onClick: onClosePanel }, settingsOpen ? settingsClose : t("novelTocClose"))),
    settingsOpen ? settingsContent : /* @__PURE__ */ import_react8.default.createElement(TocPanel, { chapters, index, kind, onJump })
  )) : null);
}

// src/client/reader/use-narrow.ts
var import_react9 = __toESM(require("react"), 1);
var NARROW_MAX = 720;
function useNarrowReader() {
  const [narrow, setNarrow] = import_react9.default.useState(false);
  import_react9.default.useLayoutEffect(() => {
    const shell = document.querySelector(".tdm-or-shell");
    const slot = shell?.closest(".tdm-page-slot");
    const target = slot instanceof HTMLElement ? slot : shell;
    if (!(target instanceof HTMLElement)) return;
    const update = () => setNarrow(target.clientWidth < NARROW_MAX);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(target);
    return () => observer.disconnect();
  }, []);
  return narrow;
}

// src/client/pages/reader-novel.tsx
function NovelReader({
  shell,
  work,
  chapters,
  index,
  from
}) {
  const { t } = useLocale();
  const narrow = useNarrowReader();
  const rootRef = import_react10.default.useRef(null);
  const scrollMemory = import_react10.default.useRef(0);
  const chapter = chapters[index];
  const chapterUrl = chapter?.url || "";
  const [items, setItems] = import_react10.default.useState(null);
  const [error, setError] = import_react10.default.useState(null);
  const [panel, setPanel] = import_react10.default.useState(null);
  const chapterTitle = chapter?.name || work.name;
  const paper = shell.settings.readingBackground;
  const shellStyle = narrow ? {} : { ["--tdm-frame"]: `${CONTENT_WIDTH[shell.settings.contentWidth]}px` };
  const columnStyle = {
    fontSize: FONT_PX[shell.settings.fontSize],
    lineHeight: LINE_HEIGHT[shell.settings.lineHeight]
  };
  const togglePanel = import_react10.default.useCallback((name) => {
    setPanel((current) => current === name ? null : name);
  }, []);
  const persistScroll = import_react10.default.useCallback(() => {
    if (!chapterUrl) return;
    writeNovelProgress(work.sourceId, work.url, chapterUrl, { scrollTop: scrollMemory.current });
  }, [work.sourceId, work.url, chapterUrl]);
  import_react10.default.useEffect(() => {
    if (!chapter) return;
    let cancelled = false;
    setItems(null);
    setError(null);
    api("/content", {
      method: "POST",
      body: JSON.stringify({ sourceId: work.sourceId, url: chapter.url })
    }).then((body) => {
      if (!cancelled) setItems(body.items || []);
    }).catch((err) => {
      if (!cancelled) setError(err instanceof Error ? err.message : String(err));
    });
    api("/library", {
      method: "POST",
      body: JSON.stringify({
        action: "open",
        entry: { ...work, progressUrl: chapter.url, progressName: chapter.name }
      })
    }).catch(() => {
    });
    return () => {
      cancelled = true;
    };
  }, [work, chapter]);
  import_react10.default.useEffect(() => {
    const saved = chapterUrl ? readNovelProgress(work.sourceId, work.url, chapterUrl)?.scrollTop || 0 : 0;
    scrollMemory.current = saved;
    const scroller = scrollerOf(rootRef.current);
    if (!scroller) return;
    scroller.scrollTop = saved;
    const onScroll = () => {
      scrollMemory.current = scroller.scrollTop;
    };
    scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      persistScroll();
      scroller.removeEventListener("scroll", onScroll);
    };
  }, [chapterUrl, work.sourceId, work.url, persistScroll]);
  import_react10.default.useEffect(() => {
    if (!items) return;
    const scroller = scrollerOf(rootRef.current);
    if (!scroller) return;
    if (scrollMemory.current > 0) scroller.scrollTop = scrollMemory.current;
  }, [items]);
  (0, import_react_activation3.useUnactivate)(() => {
    persistScroll();
    setPanel(null);
  });
  import_react10.default.useEffect(() => () => {
    persistScroll();
  }, [persistScroll]);
  const shift = import_react10.default.useCallback((delta) => {
    const next = index + delta;
    if (!chapters[next]) return;
    persistScroll();
    setPanel(null);
    shell.openChapter(work, chapters, next, from);
  }, [index, chapters, shell, work, from, persistScroll]);
  const jumpTo = import_react10.default.useCallback((next) => {
    setPanel(null);
    if (next === index) return;
    persistScroll();
    shell.openChapter(work, chapters, next, from);
  }, [index, chapters, shell, work, from, persistScroll]);
  return /* @__PURE__ */ import_react10.default.createElement(
    "article",
    {
      ref: rootRef,
      className: "tdm-or-shell",
      "data-narrow": narrow ? "true" : "false",
      "data-chrome": "true",
      "data-panel": panel || "",
      "data-paper": paper,
      style: shellStyle
    },
    /* @__PURE__ */ import_react10.default.createElement(
      ReaderChrome,
      {
        title: chapterTitle,
        chapters,
        index,
        kind: "novel",
        prevLabel: t("novelPrev"),
        nextLabel: t("novelNext"),
        settingsContent: /* @__PURE__ */ import_react10.default.createElement(NovelSettingsPanel, { shell }),
        panel,
        onBack: () => shell.back(),
        onPrev: () => shift(-1),
        onNext: () => shift(1),
        onToggleToc: () => togglePanel("toc"),
        onToggleSettings: () => togglePanel("settings"),
        onClosePanel: () => setPanel(null),
        onJump: jumpTo
      }
    ),
    /* @__PURE__ */ import_react10.default.createElement("div", { className: "tdm-or-page" }, error ? /* @__PURE__ */ import_react10.default.createElement(Fault, null, error) : null, items === null && !error ? /* @__PURE__ */ import_react10.default.createElement(StateView, { tone: "loading", label: t("novelLoading") }) : null, items && items.length === 0 ? /* @__PURE__ */ import_react10.default.createElement(StateView, { tone: "empty", label: t("novelEmpty") }) : null, items && items.length > 0 ? /* @__PURE__ */ import_react10.default.createElement(FadeIn, null, /* @__PURE__ */ import_react10.default.createElement("div", { className: "tdm-or-column", style: columnStyle }, /* @__PURE__ */ import_react10.default.createElement("h2", { className: "tdm-novel-title" }, chapterTitle), /* @__PURE__ */ import_react10.default.createElement("div", { className: "tdm-novel-body" }, items.map((paragraph, paragraphIndex) => /* @__PURE__ */ import_react10.default.createElement("p", { key: paragraphIndex }, paragraph))))) : null)
  );
}
function scrollerOf(node) {
  const page = node?.querySelector(".tdm-or-page");
  if (page instanceof HTMLElement) return page;
  const scroller = node?.closest(".tdm-page-slot");
  return scroller instanceof HTMLElement ? scroller : null;
}

// src/client/pages/reader-manga.tsx
var import_react11 = __toESM(require("react"), 1);
var import_react_activation4 = __toESM(require_react_activation(), 1);
var import_dsh_client_ui_primitives8 = require("@deepseek-ai/dsh-client-ui-primitives");
function MangaReader({
  shell,
  work,
  chapters,
  index,
  from
}) {
  const { t } = useLocale();
  const narrow = useNarrowReader();
  const chapter = chapters[index];
  const nextChapter = chapters[index + 1];
  const articleRef = import_react11.default.useRef(null);
  const pageIndexRef = import_react11.default.useRef(0);
  const chapterUrl = chapter?.url || "";
  const [items, setItems] = import_react11.default.useState(null);
  const [error, setError] = import_react11.default.useState(null);
  const [broken, setBroken] = import_react11.default.useState({});
  const [retries, setRetries] = import_react11.default.useState({});
  const [pageIndex, setPageIndex] = import_react11.default.useState(0);
  const [panel, setPanel] = import_react11.default.useState(null);
  const chapterTitle = chapter?.name || work.name;
  pageIndexRef.current = pageIndex;
  const persistPage = import_react11.default.useCallback(() => {
    if (!chapterUrl) return;
    writeMangaProgress(work.sourceId, work.url, chapterUrl, { pageIndex: pageIndexRef.current });
  }, [work.sourceId, work.url, chapterUrl]);
  import_react11.default.useEffect(() => {
    if (!chapter) return;
    let cancelled = false;
    const saved = readMangaProgress(work.sourceId, work.url, chapter.url)?.pageIndex || 0;
    setItems(null);
    setError(null);
    setBroken({});
    setRetries({});
    setPageIndex(saved);
    pageIndexRef.current = saved;
    setPanel(null);
    api("/content", {
      method: "POST",
      body: JSON.stringify({ sourceId: work.sourceId, url: chapter.url })
    }).then((body) => {
      if (!cancelled) setItems(body.items || []);
    }).catch((err) => {
      if (!cancelled) setError(err instanceof Error ? err.message : String(err));
    });
    api("/library", {
      method: "POST",
      body: JSON.stringify({
        action: "open",
        entry: { ...work, progressUrl: chapter.url, progressName: chapter.name }
      })
    }).catch(() => {
    });
    return () => {
      cancelled = true;
      persistPage();
    };
  }, [work, chapter, persistPage]);
  import_react11.default.useEffect(() => {
    const root = articleRef.current?.querySelector(".tdm-or-page");
    if (!(root instanceof HTMLElement)) return;
    if (!items || items.length === 0) {
      root.scrollTop = 0;
      return;
    }
    const target = Math.min(pageIndexRef.current, items.length - 1);
    const node = root.querySelector(`[data-manga-page="${target}"]`);
    if (node instanceof HTMLElement) {
      node.scrollIntoView({ block: "start" });
    } else {
      root.scrollTop = 0;
    }
  }, [chapterUrl, items]);
  import_react11.default.useEffect(() => {
    const root = articleRef.current?.querySelector(".tdm-or-page");
    const flow = articleRef.current?.querySelector(".tdm-manga-flow");
    if (!(root instanceof HTMLElement) || !flow || !items || items.length === 0) return;
    const pages = flow.querySelectorAll("[data-manga-page]");
    if (pages.length === 0) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];
      if (!visible) return;
      const next = Number(visible.target.dataset.mangaPage);
      if (!Number.isNaN(next)) setPageIndex(next);
    }, { root, threshold: [0.35, 0.6] });
    pages.forEach((page) => observer.observe(page));
    return () => observer.disconnect();
  }, [items, broken, retries]);
  (0, import_react_activation4.useUnactivate)(() => {
    persistPage();
    setPanel(null);
  });
  import_react11.default.useEffect(() => () => {
    persistPage();
  }, [persistPage]);
  const shift = import_react11.default.useCallback((delta) => {
    const next = index + delta;
    if (!chapters[next]) return;
    persistPage();
    setPanel(null);
    shell.openChapter(work, chapters, next, from);
  }, [index, chapters, shell, work, from, persistPage]);
  const jumpTo = import_react11.default.useCallback((next) => {
    setPanel(null);
    if (next === index) return;
    persistPage();
    shell.openChapter(work, chapters, next, from);
  }, [index, chapters, shell, work, from, persistPage]);
  const jumpToPage = import_react11.default.useCallback((nextPage) => {
    const root = articleRef.current?.querySelector(".tdm-or-page");
    if (!(root instanceof HTMLElement)) return;
    const total = items?.length || 0;
    if (total <= 0) return;
    const target = Math.min(total - 1, Math.max(0, nextPage));
    setPageIndex(target);
    pageIndexRef.current = target;
    const node = root.querySelector(`[data-manga-page="${target}"]`);
    if (node instanceof HTMLElement) {
      node.scrollIntoView({ block: "start" });
    }
    setPanel(null);
  }, [items]);
  function retry(imageIndex) {
    setBroken((current) => ({ ...current, [imageIndex]: false }));
    setRetries((current) => ({ ...current, [imageIndex]: (current[imageIndex] || 0) + 1 }));
  }
  const togglePanel = import_react11.default.useCallback((name) => {
    setPanel((current) => current === name ? null : name);
  }, []);
  return /* @__PURE__ */ import_react11.default.createElement(
    "article",
    {
      ref: articleRef,
      className: "tdm-or-shell",
      "data-narrow": narrow ? "true" : "false",
      "data-chrome": "true",
      "data-panel": panel || ""
    },
    /* @__PURE__ */ import_react11.default.createElement(
      ReaderChrome,
      {
        title: chapterTitle,
        chapters,
        index,
        kind: "manga",
        prevLabel: t("mangaPrev"),
        nextLabel: t("mangaNext"),
        tocLabel: t("catalogToc"),
        settingsLabel: t("mangaPageTool"),
        settingsTitle: t("mangaPageJump"),
        settingsCloseLabel: t("mangaPageClose"),
        settingsContent: /* @__PURE__ */ import_react11.default.createElement(
          MangaPagePanel,
          {
            pageIndex,
            pageCount: items?.length || 0,
            onJump: jumpToPage
          }
        ),
        panel,
        onBack: () => shell.back(),
        onPrev: () => shift(-1),
        onNext: () => shift(1),
        onToggleToc: () => togglePanel("toc"),
        onToggleSettings: () => togglePanel("settings"),
        onClosePanel: () => setPanel(null),
        onJump: jumpTo
      }
    ),
    /* @__PURE__ */ import_react11.default.createElement("div", { className: "tdm-or-page tdm-or-page--wide" }, items && items.length > 0 ? /* @__PURE__ */ import_react11.default.createElement("div", { className: "tdm-manga-pager", "aria-live": "polite" }, /* @__PURE__ */ import_react11.default.createElement("span", null, t("mangaPage", { current: pageIndex + 1, total: items.length }))) : null, error ? /* @__PURE__ */ import_react11.default.createElement(Fault, null, error) : null, items === null && !error ? /* @__PURE__ */ import_react11.default.createElement(StateView, { tone: "loading", label: t("mangaLoading") }) : null, items && items.length === 0 ? /* @__PURE__ */ import_react11.default.createElement(StateView, { tone: "empty", label: t("mangaEmpty") }) : null, items && items.length > 0 ? /* @__PURE__ */ import_react11.default.createElement(FadeIn, null, /* @__PURE__ */ import_react11.default.createElement("div", { className: "tdm-manga-flow" }, items.map((src, imageIndex) => broken[imageIndex] ? /* @__PURE__ */ import_react11.default.createElement("div", { key: `${src}-${imageIndex}`, className: "tdm-manga-fail", "data-manga-page": imageIndex }, /* @__PURE__ */ import_react11.default.createElement(
      StateView,
      {
        tone: "error",
        label: t("mangaImageFailed", { index: imageIndex + 1 }),
        layout: "inline"
      }
    ), /* @__PURE__ */ import_react11.default.createElement(import_dsh_client_ui_primitives8.Button, { variant: "outline", size: "sm", onClick: () => retry(imageIndex) }, t("mangaRetry"))) : /* @__PURE__ */ import_react11.default.createElement(
      "img",
      {
        key: `${src}-${retries[imageIndex] || 0}`,
        "data-manga-page": imageIndex,
        alt: "",
        src,
        onError: () => setBroken((current) => ({ ...current, [imageIndex]: true }))
      }
    ))), /* @__PURE__ */ import_react11.default.createElement("section", { className: "tdm-chapter-bridge", "aria-label": t("mangaNext") }, /* @__PURE__ */ import_react11.default.createElement("p", { className: "tdm-muted" }, chapterTitle), nextChapter ? /* @__PURE__ */ import_react11.default.createElement("p", { className: "tdm-row__title" }, nextChapter.name) : /* @__PURE__ */ import_react11.default.createElement("p", { className: "tdm-muted" }, t("mangaEnd")), nextChapter ? /* @__PURE__ */ import_react11.default.createElement(import_dsh_client_ui_primitives8.Button, { variant: "primary", onClick: () => shift(1) }, t("mangaNext")) : null)) : null)
  );
}

// src/client/pages/rules.tsx
var import_react12 = __toESM(require("react"), 1);
var import_react_activation5 = __toESM(require_react_activation(), 1);
var import_dsh_client_ui_primitives9 = require("@deepseek-ai/dsh-client-ui-primitives");
var KINDS = ["manga", "novel", "video", "audio"];
var STATUSES = ["all", "enabled", "disabled", "script", "unsupported"];
var TEST_STATUSES = ["test-ok", "test-fail", "test-skip"];
function RulesPage({ shell }) {
  const { t, pushToast } = useLocale();
  const [sources, setSources] = import_react12.default.useState(null);
  const [loadError, setLoadError] = import_react12.default.useState(null);
  const [filter, setFilter] = import_react12.default.useState("all");
  const [status, setStatus] = import_react12.default.useState("all");
  const [query, setQuery] = import_react12.default.useState("");
  const [text, setText] = import_react12.default.useState("");
  const [kind, setKind] = import_react12.default.useState("");
  const [pending, setPending] = import_react12.default.useState(null);
  const [importError, setImportError] = import_react12.default.useState(null);
  const [importBusy, setImportBusy] = import_react12.default.useState(false);
  const [actionBusy, setActionBusy] = import_react12.default.useState(false);
  const [busyIds, setBusyIds] = import_react12.default.useState(() => /* @__PURE__ */ new Set());
  const [detailLoading, setDetailLoading] = import_react12.default.useState(false);
  const [kindBusy, setKindBusy] = import_react12.default.useState(false);
  const [scriptOpen, setScriptOpen] = import_react12.default.useState(false);
  const [importOpen, setImportOpen] = import_react12.default.useState(false);
  const [selected, setSelected] = import_react12.default.useState([]);
  const [deleteIds, setDeleteIds] = import_react12.default.useState(null);
  const [detail, setDetail] = import_react12.default.useState(null);
  const [testBusy, setTestBusy] = import_react12.default.useState(false);
  const [testResults, setTestResults] = import_react12.default.useState(null);
  const [settingsOpen, setSettingsOpen] = import_react12.default.useState(false);
  const [testKeyword, setTestKeyword] = import_react12.default.useState(shell.settings.testKeyword);
  const [settingsBusy, setSettingsBusy] = import_react12.default.useState(false);
  const [settingsError, setSettingsError] = import_react12.default.useState(null);
  const importTouched = import_react12.default.useRef(false);
  const loadGen = import_react12.default.useRef(0);
  const detailGen = import_react12.default.useRef(0);
  const kindGen = import_react12.default.useRef(0);
  const testGen = import_react12.default.useRef(0);
  const fileRef = import_react12.default.useRef(null);
  const textRef = import_react12.default.useRef(null);
  const explain = import_react12.default.useCallback((err) => {
    if (err instanceof ApiError && err.code) {
      if (err.code === "UNSUPPORTED_TYPE") {
        const type = err.message.match(/\d+/)?.[0] ?? "";
        const translated2 = t("errUNSUPPORTED_TYPE", { type });
        if (translated2 !== "errUNSUPPORTED_TYPE") return translated2;
      }
      const key = `err${err.code}`;
      const translated = t(key);
      if (translated !== key) return translated;
    }
    return err instanceof Error ? err.message : String(err);
  }, [t]);
  const rejectionText = import_react12.default.useCallback((item) => {
    let reason = item.reason;
    if (item.code === "UNSUPPORTED_TYPE") {
      const type = item.reason.match(/\d+/)?.[0] ?? "";
      const translated = t("errUNSUPPORTED_TYPE", { type });
      if (translated !== "errUNSUPPORTED_TYPE") reason = translated;
    } else if (item.code) {
      const key = `err${item.code}`;
      const translated = t(key);
      if (translated !== key) reason = translated;
    }
    return t("rulesRejected", { name: item.name, reason });
  }, [t]);
  const load = import_react12.default.useCallback(() => {
    const gen = ++loadGen.current;
    api("/sources").then((body) => {
      if (gen !== loadGen.current) return;
      setSources(Array.isArray(body.sources) ? body.sources : []);
      setLoadError(null);
    }).catch((err) => {
      if (gen !== loadGen.current) return;
      setLoadError(explain(err));
    });
  }, [explain]);
  import_react12.default.useEffect(() => {
    load();
  }, [load]);
  (0, import_react_activation5.useActivate)(() => {
    load();
  });
  import_react12.default.useEffect(() => {
    if (importTouched.current || sources === null || pending) return;
    setImportOpen(sources.length === 0);
  }, [sources, pending]);
  import_react12.default.useEffect(() => {
    if (!sources) return;
    const ids = new Set(sources.map((source) => source.id));
    setSelected((current) => current.filter((id) => ids.has(id)));
    setTestResults((current) => {
      if (!current) return current;
      let changed = false;
      const next = {};
      for (const [id, value] of Object.entries(current)) {
        if (!ids.has(id)) {
          changed = true;
          continue;
        }
        next[id] = value;
      }
      if (!changed && Object.keys(next).length === Object.keys(current).length) return current;
      return Object.keys(next).length > 0 ? next : null;
    });
  }, [sources]);
  import_react12.default.useEffect(() => {
    setSelected([]);
  }, [filter, status, query]);
  import_react12.default.useEffect(() => {
    if (!testResults && TEST_STATUSES.includes(status)) setStatus("all");
  }, [testResults, status]);
  function openImport() {
    importTouched.current = true;
    setImportOpen(true);
    window.setTimeout(() => textRef.current?.focus(), 0);
  }
  function collapseImport() {
    importTouched.current = true;
    setImportOpen(false);
  }
  function openSettings() {
    setTestKeyword(shell.settings.testKeyword);
    setSettingsError(null);
    setSettingsOpen(true);
  }
  async function saveSettings() {
    const next = testKeyword.trim();
    setSettingsBusy(true);
    setSettingsError(null);
    try {
      await shell.updateSettings({ testKeyword: next });
      setSettingsOpen(false);
    } catch (err) {
      setSettingsError(err instanceof Error ? err.message : String(err));
    } finally {
      setSettingsBusy(false);
    }
  }
  function shownKind(item) {
    return item.kind ?? (kind || null);
  }
  function previewLine(item) {
    const picked = shownKind(item);
    const parts = [item.name];
    parts.push(picked ? t(KIND_KEY[picked]) : t("rulesPendingKind"));
    if (item.hasScript) parts.push(t("rulesHasScript"));
    if (item.browserRequired) parts.push(t("rulesUnsupported"));
    if (item.replacing) parts.push(t("rulesWillReplace"));
    if (item.willAdd) parts.push(t("rulesWillAdd"));
    return parts.join(" \xB7 ");
  }
  async function submitImport(confirmed, sourceText = text) {
    const payload = sourceText.replace(/^\uFEFF/, "");
    importTouched.current = true;
    setImportOpen(true);
    setText(payload);
    setImportBusy(true);
    setImportError(null);
    try {
      const body = await api("/sources/import", {
        method: "POST",
        body: JSON.stringify({ text: payload, kind: kind || void 0, confirmed })
      });
      const waiting = body.needsConfirm || body.needsKind;
      if (Array.isArray(body.sources)) {
        setSources(body.sources);
        setLoadError(null);
      }
      const updated = body.updated || 0;
      const created = body.saved.length - updated;
      if (body.saved.length > 0) {
        if (updated > 0 && created > 0) pushToast(t("rulesSavedMixed", { created, updated }), "success");
        else if (updated > 0) pushToast(t("rulesUpdated", { count: updated }), "success");
        else pushToast(t("rulesSaved", { count: body.saved.length }), "success");
      } else if (!waiting && body.rejected.length === 0) {
        pushToast(t("rulesNothingSaved"));
      }
      if (!waiting && body.rejected.length === 0 && body.saved.length > 0) {
        setText("");
        setKind("");
        setPending(null);
        setScriptOpen(false);
      } else {
        setPending(waiting || body.rejected.length > 0 ? body : null);
        setScriptOpen(Boolean(body.needsConfirm && !confirmed));
        if (waiting || body.rejected.length > 0) setImportOpen(true);
      }
    } catch (err) {
      setImportError(explain(err));
      setImportOpen(true);
    } finally {
      setImportBusy(false);
    }
  }
  async function runBatch(action, ids) {
    const singleName = ids.length === 1 ? (sources || []).find((source) => source.id === ids[0])?.name || ids[0] : "";
    setActionBusy(true);
    try {
      const body = await api("/sources/batch", {
        method: "POST",
        body: JSON.stringify({ action, ids })
      });
      setSources(body.sources);
      setLoadError(null);
      setSelected((current) => current.filter((id) => !ids.includes(id)));
      setDeleteIds(null);
      if (detail && ids.includes(detail.summary.id) && action === "delete") setDetail(null);
      if (action === "delete" && ids.length === 1) {
        pushToast(t("rulesDeleted", { name: singleName }), "success");
      } else {
        const key = action === "enable" ? "rulesBatchEnabled" : action === "disable" ? "rulesBatchDisabled" : "rulesBatchDeleted";
        pushToast(t(key, { count: ids.length }), "success");
      }
    } catch (err) {
      pushToast(explain(err));
      load();
    } finally {
      setActionBusy(false);
    }
  }
  const patchSource = import_react12.default.useCallback((id, patch) => {
    setSources((current) => {
      if (!current) return current;
      let changed = false;
      const next = current.map((item) => {
        if (item.id !== id) return item;
        const merged = { ...item, ...patch };
        if (merged.enabled === item.enabled && merged.kind === item.kind && merged.name === item.name && merged.host === item.host && merged.author === item.author && merged.hasScript === item.hasScript && merged.browserRequired === item.browserRequired) return item;
        changed = true;
        return merged;
      });
      return changed ? next : current;
    });
  }, []);
  const markBusy = import_react12.default.useCallback((id, busy) => {
    setBusyIds((current) => {
      const has = current.has(id);
      if (busy === has) return current;
      const next = new Set(current);
      if (busy) next.add(id);
      else next.delete(id);
      return next;
    });
  }, []);
  const toggle = import_react12.default.useCallback(async (source, enabled) => {
    markBusy(source.id, true);
    patchSource(source.id, { enabled });
    try {
      const body = await api("/sources/enabled", {
        method: "POST",
        body: JSON.stringify({ id: source.id, enabled })
      });
      const confirmed = body.sources.find((item) => item.id === source.id);
      if (confirmed) patchSource(source.id, { enabled: confirmed.enabled });
      else setSources(body.sources);
      setLoadError(null);
    } catch (err) {
      patchSource(source.id, { enabled: !enabled });
      pushToast(explain(err));
    } finally {
      markBusy(source.id, false);
    }
  }, [explain, markBusy, patchSource, pushToast]);
  const selectSource = import_react12.default.useCallback((id, next) => {
    setSelected((current) => {
      const has = current.includes(id);
      if (next === has) return current;
      return next ? [...current, id] : current.filter((item) => item !== id);
    });
  }, []);
  const requestDelete = import_react12.default.useCallback((id) => {
    setDeleteIds([id]);
  }, []);
  const openDiscover = import_react12.default.useCallback((source) => {
    setDetail(null);
    shell.openDiscover(source.kind, source.id);
  }, [shell]);
  const runTest = import_react12.default.useCallback(async (ids) => {
    const unique = [...new Set(ids)];
    if (unique.length === 0) {
      pushToast(t("rulesTestNeedSelect"));
      return;
    }
    const gen = ++testGen.current;
    setTestBusy(true);
    const merged = {};
    setTestResults((current) => {
      Object.assign(merged, current || {});
      for (const id of unique) merged[id] = "running";
      return { ...merged };
    });
    try {
      const chunks = [];
      for (let index = 0; index < unique.length; index += 40) chunks.push(unique.slice(index, index + 40));
      for (const chunk of chunks) {
        if (gen !== testGen.current) return;
        const body = await api("/sources/test", {
          method: "POST",
          body: JSON.stringify({ ids: chunk })
        });
        for (const result of body.results) merged[result.id] = result;
        setTestResults({ ...merged });
      }
      if (gen !== testGen.current) return;
      const values = unique.map((id) => merged[id]);
      const ok = values.filter((item) => typeof item === "object" && item.status === "ok").length;
      const fail = values.filter((item) => typeof item === "object" && item.status === "fail").length;
      const skip = values.filter((item) => typeof item === "object" && item.status === "skip").length;
      setSelected(unique.filter((id) => {
        const item = merged[id];
        return typeof item === "object" && (item.status === "fail" || item.status === "skip");
      }));
      pushToast(t("rulesTestDone", { ok, fail, skip }), "success");
    } catch (err) {
      if (gen !== testGen.current) return;
      setTestResults((current) => {
        if (!current) return current;
        const next = { ...current };
        for (const id of unique) {
          if (next[id] === "running") delete next[id];
        }
        return Object.keys(next).length > 0 ? next : null;
      });
      pushToast(explain(err));
    } finally {
      if (gen === testGen.current) setTestBusy(false);
    }
  }, [explain, pushToast, t]);
  const clearTestResults = import_react12.default.useCallback(() => {
    testGen.current += 1;
    setTestBusy(false);
    setTestResults(null);
    setStatus((current) => TEST_STATUSES.includes(current) ? "all" : current);
  }, []);
  const openDetail = import_react12.default.useCallback(async (source) => {
    const gen = ++detailGen.current;
    setDetail({ summary: source, rule: null });
    setDetailLoading(true);
    try {
      const body = await api("/sources/rule", {
        method: "POST",
        body: JSON.stringify({ id: source.id })
      });
      if (gen !== detailGen.current) return;
      setDetail(body);
    } catch (err) {
      if (gen !== detailGen.current) return;
      setDetail((current) => current && current.summary.id === source.id ? null : current);
      pushToast(explain(err));
    } finally {
      if (gen === detailGen.current) setDetailLoading(false);
    }
  }, [explain, pushToast]);
  async function changeKind(source, next) {
    if (next === source.kind) return;
    const gen = ++kindGen.current;
    setKindBusy(true);
    try {
      const body = await api("/sources/kind", {
        method: "POST",
        body: JSON.stringify({ id: source.id, kind: next })
      });
      if (gen !== kindGen.current) return;
      setSources(body.sources);
      setLoadError(null);
      const updated = body.sources.find((item) => item.id === source.id);
      setDetail((current) => current && current.summary.id === source.id ? { ...current, summary: updated || { ...current.summary, kind: next }, rule: current.rule ? { ...current.rule, contentType: contentTypeOf(next) } : current.rule } : current);
      pushToast(t("rulesKindChanged", { name: source.name, kind: t(KIND_KEY[next]) }), "success");
    } catch (err) {
      if (gen !== kindGen.current) return;
      pushToast(explain(err));
    } finally {
      if (gen === kindGen.current) setKindBusy(false);
    }
  }
  async function exportSelected(ids) {
    setActionBusy(true);
    try {
      const body = await api("/sources/export", {
        method: "POST",
        body: JSON.stringify({ ids })
      });
      const blob = new Blob([`${JSON.stringify(body.rules, null, 2)}
`], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "rules.json";
      link.rel = "noopener";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 2e3);
      pushToast(t("rulesExported", { count: body.rules.length }), "success");
    } catch (err) {
      pushToast(explain(err));
    } finally {
      setActionBusy(false);
    }
  }
  function onFile(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const raw = typeof reader.result === "string" ? reader.result : "";
      importTouched.current = true;
      setImportOpen(true);
      void submitImport(false, raw);
    };
    reader.onerror = () => {
      pushToast(t("rulesFileError"));
    };
    reader.readAsText(file);
  }
  const list = sources ?? [];
  const needle = query.trim().toLowerCase();
  const searched = list.filter((source) => {
    if (!needle) return true;
    return [source.name, source.host, source.author].some((value) => (value || "").toLowerCase().includes(needle));
  });
  const kindMatched = searched.filter((source) => filter === "all" || source.kind === filter);
  const testStatusOf = import_react12.default.useCallback((id) => {
    const value = testResults?.[id];
    if (!value) return null;
    return typeof value === "string" ? value : value.status;
  }, [testResults]);
  const visible = kindMatched.filter((source) => {
    if (status === "enabled") return source.enabled;
    if (status === "disabled") return !source.enabled;
    if (status === "script") return source.hasScript;
    if (status === "unsupported") return source.browserRequired;
    if (status === "test-ok") return testStatusOf(source.id) === "ok";
    if (status === "test-fail") return testStatusOf(source.id) === "fail";
    if (status === "test-skip") return testStatusOf(source.id) === "skip";
    return true;
  });
  const kindCounts = countBy(searched, (source) => source.kind);
  const filterOptions = [
    { value: "all", label: t("rulesCountLabel", { label: t("kindAll"), count: searched.length }) },
    ...KINDS.map((item) => ({
      value: item,
      label: t("rulesCountLabel", { label: t(KIND_KEY[item]), count: kindCounts[item] || 0 })
    }))
  ];
  const testedIds = kindMatched.filter((source) => {
    const statusValue = testStatusOf(source.id);
    return statusValue === "ok" || statusValue === "fail" || statusValue === "skip";
  });
  const statusCounts = {
    all: kindMatched.length,
    enabled: kindMatched.filter((source) => source.enabled).length,
    disabled: kindMatched.filter((source) => !source.enabled).length,
    script: kindMatched.filter((source) => source.hasScript).length,
    unsupported: kindMatched.filter((source) => source.browserRequired).length,
    "test-ok": kindMatched.filter((source) => testStatusOf(source.id) === "ok").length,
    "test-fail": kindMatched.filter((source) => testStatusOf(source.id) === "fail").length,
    "test-skip": kindMatched.filter((source) => testStatusOf(source.id) === "skip").length
  };
  const statusLabels = {
    all: t("rulesStatusAll"),
    enabled: t("rulesEnabled"),
    disabled: t("rulesDisabled"),
    script: t("rulesHasScript"),
    unsupported: t("rulesUnsupported"),
    "test-ok": t("rulesTestOk"),
    "test-fail": t("rulesTestFail"),
    "test-skip": t("rulesTestSkip")
  };
  const statusOptions = [
    ...STATUSES.map((item) => ({
      value: item,
      label: t("rulesCountLabel", { label: statusLabels[item], count: statusCounts[item] })
    })),
    ...testResults ? TEST_STATUSES.map((item) => ({
      value: item,
      label: t("rulesCountLabel", { label: statusLabels[item], count: statusCounts[item] })
    })) : []
  ];
  const allVisibleSelected = visible.length > 0 && visible.every((source) => selected.includes(source.id));
  const someVisibleSelected = visible.some((source) => selected.includes(source.id));
  const scriptItems = (pending?.preview || []).filter((item) => item.hasScript);
  const deleteNames = (deleteIds || []).map((id) => list.find((source) => source.id === id)?.name || id);
  const needsKindFirst = Boolean(pending?.needsKind && !kind);
  const importDisabled = importBusy || text.trim() === "" || needsKindFirst;
  const testSummary = testResults ? {
    ok: Object.values(testResults).filter((item) => typeof item === "object" && item.status === "ok").length,
    fail: Object.values(testResults).filter((item) => typeof item === "object" && item.status === "fail").length,
    skip: Object.values(testResults).filter((item) => typeof item === "object" && item.status === "skip").length,
    running: Object.values(testResults).filter((item) => item === "running").length
  } : null;
  const unavailableIds = testedIds.filter((source) => {
    const value = testStatusOf(source.id);
    return value === "fail" || value === "skip";
  }).map((source) => source.id);
  const selectAllRef = import_react12.default.useCallback((node) => {
    if (node) node.indeterminate = someVisibleSelected && !allVisibleSelected;
  }, [someVisibleSelected, allVisibleSelected]);
  function kindPicker(id) {
    return /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-kind-picker" }, /* @__PURE__ */ import_react12.default.createElement("span", { className: "tdm-kind-picker__label", id: `${id}-label` }, t("rulesKindGroup")), /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-tabs tdm-tabs--primary", role: "tablist", "aria-labelledby": `${id}-label`, id }, KINDS.map((item, index) => /* @__PURE__ */ import_react12.default.createElement(
      "button",
      {
        key: item,
        type: "button",
        role: "tab",
        tabIndex: kind === item || !kind && index === 0 ? 0 : -1,
        "aria-selected": kind === item,
        className: "tdm-tab tdm-tab--primary",
        onClick: () => setKind(item),
        onKeyDown: (event) => {
          if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
          event.preventDefault();
          const at = kind ? KINDS.indexOf(kind) : index;
          const next = event.key === "ArrowRight" ? KINDS[(at + 1) % KINDS.length] : KINDS[(at - 1 + KINDS.length) % KINDS.length];
          setKind(next);
          const root = event.currentTarget.parentElement;
          const tabs = root ? [...root.querySelectorAll('[role="tab"]')] : [];
          tabs[KINDS.indexOf(next)]?.focus();
        }
      },
      t(KIND_KEY[item])
    ))));
  }
  return /* @__PURE__ */ import_react12.default.createElement("section", { className: "tdm-page" }, /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-import" }, /* @__PURE__ */ import_react12.default.createElement(
    "input",
    {
      ref: fileRef,
      type: "file",
      accept: ".json,application/json,text/plain,.txt",
      hidden: true,
      onChange: onFile
    }
  ), !importOpen ? /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-toolbar-row" }, /* @__PURE__ */ import_react12.default.createElement(import_dsh_client_ui_primitives9.Button, { variant: "primary", onClick: openImport }, t("rulesImportShow")), /* @__PURE__ */ import_react12.default.createElement(import_dsh_client_ui_primitives9.Button, { variant: "outline", disabled: importBusy, onClick: () => fileRef.current?.click() }, t("rulesImportFile")), /* @__PURE__ */ import_react12.default.createElement(import_dsh_client_ui_primitives9.Button, { variant: "outline", onClick: openSettings }, t("rulesSettings"))) : /* @__PURE__ */ import_react12.default.createElement(import_react12.default.Fragment, null, /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-toolbar-row" }, /* @__PURE__ */ import_react12.default.createElement("h2", { className: "tdm-section-title" }, t("rulesImport")), /* @__PURE__ */ import_react12.default.createElement(import_dsh_client_ui_primitives9.Button, { variant: "outline", size: "sm", onClick: openSettings }, t("rulesSettings")), /* @__PURE__ */ import_react12.default.createElement(import_dsh_client_ui_primitives9.Button, { variant: "outline", size: "sm", onClick: collapseImport }, t("rulesImportHide"))), /* @__PURE__ */ import_react12.default.createElement(
    "textarea",
    {
      ref: textRef,
      className: "tdm-field",
      value: text,
      onChange: (event) => {
        const next = event.target.value;
        setText(next);
        setPending(null);
        setScriptOpen(false);
        setImportError(null);
        setKind("");
      },
      placeholder: t("rulesImportPlaceholder"),
      "aria-label": t("rulesImportLabel"),
      rows: 3
    }
  ), /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-read-tools" }, /* @__PURE__ */ import_react12.default.createElement(
    import_dsh_client_ui_primitives9.Button,
    {
      variant: "primary",
      disabled: importDisabled,
      icon: importBusy ? /* @__PURE__ */ import_react12.default.createElement(Spinner, { size: 14 }) : void 0,
      onClick: () => {
        if (pending?.needsConfirm && !scriptOpen) {
          setScriptOpen(true);
          return;
        }
        void submitImport(pending?.needsConfirm === true);
      }
    },
    pending?.needsConfirm ? t("rulesImportConfirm") : t("rulesImportAction")
  ), /* @__PURE__ */ import_react12.default.createElement(import_dsh_client_ui_primitives9.Button, { variant: "outline", disabled: importBusy, onClick: () => fileRef.current?.click() }, t("rulesImportFile"))), needsKindFirst ? /* @__PURE__ */ import_react12.default.createElement("p", { className: "tdm-muted tdm-import-hint" }, t("rulesNeedKind")) : null, pending && (pending.preview.length > 0 || pending.rejected.length > 0 || pending.needsKind) ? /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-preview" }, pending.needsKind ? kindPicker("tdm-rules-kind") : null, pending.preview.length > 0 ? /* @__PURE__ */ import_react12.default.createElement("ul", { className: "tdm-preview-list" }, pending.preview.slice(0, 12).map((item, index) => /* @__PURE__ */ import_react12.default.createElement("li", { key: `${item.name}-${index}` }, previewLine(item))), pending.preview.length > 12 ? /* @__PURE__ */ import_react12.default.createElement("li", null, t("rulesMorePreview", { count: pending.preview.length - 12 })) : null) : null, pending.rejected.length > 0 ? /* @__PURE__ */ import_react12.default.createElement("ul", { className: "tdm-error-list" }, pending.rejected.map((item, index) => /* @__PURE__ */ import_react12.default.createElement("li", { key: `${item.name}-${index}` }, rejectionText(item)))) : null) : null, importError ? /* @__PURE__ */ import_react12.default.createElement(Fault, null, importError) : null)), /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-rules-list" }, /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-toolbar-row" }, /* @__PURE__ */ import_react12.default.createElement(
    import_dsh_client_ui_primitives9.Input,
    {
      className: "tdm-field tdm-field--line tdm-grow",
      value: query,
      placeholder: t("rulesSearchPlaceholder"),
      "aria-label": t("rulesSearchLabel"),
      onChange: (event) => setQuery(event.target.value)
    }
  ), sources ? /* @__PURE__ */ import_react12.default.createElement("span", { className: "tdm-muted tdm-rules-count" }, t("rulesSourceCount", { count: sources.length })) : null), /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-tabs-stack" }, /* @__PURE__ */ import_react12.default.createElement(
    ScrollTabs,
    {
      id: "tdm-rules-filter",
      label: t("rulesFilter"),
      value: filter,
      onChange: setFilter,
      options: filterOptions,
      level: "primary"
    }
  ), /* @__PURE__ */ import_react12.default.createElement(
    ScrollTabs,
    {
      id: "tdm-rules-status",
      label: t("rulesStatus"),
      value: status,
      onChange: setStatus,
      options: statusOptions,
      level: "secondary"
    }
  )), selected.length === 0 ? /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-read-tools tdm-test-tools" }, /* @__PURE__ */ import_react12.default.createElement(
    import_dsh_client_ui_primitives9.Button,
    {
      size: "sm",
      variant: "outline",
      disabled: testBusy || actionBusy || visible.length === 0,
      icon: testBusy ? /* @__PURE__ */ import_react12.default.createElement(Spinner, { size: 14 }) : void 0,
      onClick: () => void runTest(visible.map((source) => source.id))
    },
    testBusy ? t("rulesTesting") : t("rulesTestVisible")
  )) : null, testSummary ? /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-read-tools tdm-test-summary" }, /* @__PURE__ */ import_react12.default.createElement("p", { className: "tdm-muted tdm-import-hint" }, testBusy && testSummary.running > 0 ? t("rulesTesting") : t("rulesTestDone", { ok: testSummary.ok, fail: testSummary.fail, skip: testSummary.skip })), /* @__PURE__ */ import_react12.default.createElement(
    import_dsh_client_ui_primitives9.Button,
    {
      size: "sm",
      variant: "ghost",
      disabled: testBusy || testSummary.fail === 0,
      onClick: () => setStatus("test-fail")
    },
    t("rulesTestShowFail")
  ), /* @__PURE__ */ import_react12.default.createElement(
    import_dsh_client_ui_primitives9.Button,
    {
      size: "sm",
      variant: "ghost",
      disabled: testBusy || !testResults,
      onClick: clearTestResults
    },
    t("rulesTestClear")
  ), unavailableIds.length > 0 ? /* @__PURE__ */ import_react12.default.createElement(
    import_dsh_client_ui_primitives9.Button,
    {
      size: "sm",
      variant: "ghost",
      disabled: testBusy || actionBusy,
      onClick: () => setDeleteIds(unavailableIds)
    },
    t("rulesDeleteUnavailable")
  ) : null) : null, loadError && sources ? /* @__PURE__ */ import_react12.default.createElement(Fault, null, loadError) : null, sources === null && loadError ? /* @__PURE__ */ import_react12.default.createElement(
    StateView,
    {
      tone: "error",
      label: loadError,
      action: /* @__PURE__ */ import_react12.default.createElement(import_dsh_client_ui_primitives9.Button, { size: "sm", variant: "outline", onClick: () => load() }, t("rulesRetry"))
    }
  ) : null, sources === null && !loadError ? /* @__PURE__ */ import_react12.default.createElement(SkeletonList, { rows: 4, plain: true, label: t("rulesLoading") }) : null, sources && visible.length === 0 ? /* @__PURE__ */ import_react12.default.createElement(
    EmptyState,
    {
      title: sources.length === 0 ? t("rulesEmptyAll") : query || status !== "all" ? t("rulesEmptyFilter") : t("rulesEmptyKind"),
      action: sources.length === 0 ? /* @__PURE__ */ import_react12.default.createElement(import_dsh_client_ui_primitives9.Button, { variant: "primary", size: "sm", onClick: openImport }, t("rulesImportShow")) : void 0
    }
  ) : null, sources && visible.length > 0 ? /* @__PURE__ */ import_react12.default.createElement(FadeIn, null, /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-list-head" }, /* @__PURE__ */ import_react12.default.createElement("label", { className: "tdm-select-all" }, /* @__PURE__ */ import_react12.default.createElement(
    "input",
    {
      ref: selectAllRef,
      className: "tdm-check",
      type: "checkbox",
      checked: allVisibleSelected,
      "aria-label": t("rulesSelectAll"),
      onChange: () => {
        setSelected((current) => {
          const visibleIds = visible.map((source) => source.id);
          if (allVisibleSelected) return current.filter((id) => !visibleIds.includes(id));
          return [.../* @__PURE__ */ new Set([...current, ...visibleIds])];
        });
      }
    }
  ), /* @__PURE__ */ import_react12.default.createElement("span", null, t("rulesSelectAll"))), selected.length > 0 ? /* @__PURE__ */ import_react12.default.createElement(import_react12.default.Fragment, null, /* @__PURE__ */ import_react12.default.createElement("span", { className: "tdm-muted" }, t("rulesSelected", { count: selected.length })), /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-read-tools tdm-selection-actions" }, /* @__PURE__ */ import_react12.default.createElement(
    import_dsh_client_ui_primitives9.Button,
    {
      size: "sm",
      variant: "outline",
      disabled: testBusy || actionBusy,
      icon: testBusy ? /* @__PURE__ */ import_react12.default.createElement(Spinner, { size: 14 }) : void 0,
      onClick: () => void runTest(selected)
    },
    testBusy ? t("rulesTesting") : t("rulesTest")
  ), /* @__PURE__ */ import_react12.default.createElement(
    import_dsh_client_ui_primitives9.Button,
    {
      size: "sm",
      variant: "ghost",
      disabled: actionBusy || testBusy,
      onClick: () => void runBatch("enable", selected)
    },
    t("rulesEnableSelected")
  ), /* @__PURE__ */ import_react12.default.createElement(
    import_dsh_client_ui_primitives9.Button,
    {
      size: "sm",
      variant: "ghost",
      disabled: actionBusy || testBusy,
      onClick: () => void runBatch("disable", selected)
    },
    t("rulesDisableSelected")
  ), /* @__PURE__ */ import_react12.default.createElement(
    import_dsh_client_ui_primitives9.Button,
    {
      size: "sm",
      variant: "ghost",
      disabled: actionBusy || testBusy,
      onClick: () => void exportSelected(selected)
    },
    t("rulesExport")
  ), /* @__PURE__ */ import_react12.default.createElement(
    import_dsh_client_ui_primitives9.Button,
    {
      size: "sm",
      variant: "ghost",
      disabled: actionBusy || testBusy,
      onClick: () => setDeleteIds(selected)
    },
    t("delete")
  ))) : null), /* @__PURE__ */ import_react12.default.createElement("ul", { className: "tdm-row-list" }, visible.map((source) => /* @__PURE__ */ import_react12.default.createElement(
    SourceRow,
    {
      key: source.id,
      source,
      selected: selected.includes(source.id),
      showKind: filter === "all",
      busy: busyIds.has(source.id),
      actionsDisabled: actionBusy || testBusy,
      testState: testResults?.[source.id] || null,
      onSelect: selectSource,
      onOpen: openDetail,
      onToggle: toggle,
      onDelete: requestDelete,
      onDiscover: openDiscover,
      t
    }
  )))) : null), /* @__PURE__ */ import_react12.default.createElement(
    import_dsh_client_ui_primitives9.Modal,
    {
      open: settingsOpen,
      onClose: () => {
        if (!settingsBusy) setSettingsOpen(false);
      },
      title: t("rulesSettingsTitle"),
      closeLabel: t("close"),
      footer: /* @__PURE__ */ import_react12.default.createElement(import_react12.default.Fragment, null, /* @__PURE__ */ import_react12.default.createElement(import_dsh_client_ui_primitives9.Button, { variant: "ghost", disabled: settingsBusy, onClick: () => setSettingsOpen(false) }, t("cancel")), /* @__PURE__ */ import_react12.default.createElement(
        import_dsh_client_ui_primitives9.Button,
        {
          variant: "primary",
          disabled: settingsBusy,
          icon: settingsBusy ? /* @__PURE__ */ import_react12.default.createElement(Spinner, { size: 14 }) : void 0,
          onClick: () => void saveSettings()
        },
        t("rulesSettingsSave")
      ))
    },
    /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-settings" }, /* @__PURE__ */ import_react12.default.createElement("label", { className: "tdm-settings__row tdm-settings__row--stack" }, /* @__PURE__ */ import_react12.default.createElement("span", null, t("settingsTestKeyword")), /* @__PURE__ */ import_react12.default.createElement(
      import_dsh_client_ui_primitives9.Input,
      {
        className: "tdm-field tdm-field--line",
        value: testKeyword,
        placeholder: t("settingsTestKeywordPlaceholder"),
        "aria-label": t("settingsTestKeywordLabel"),
        disabled: settingsBusy,
        onChange: (event) => setTestKeyword(event.target.value),
        onKeyDown: (event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            void saveSettings();
          }
        }
      }
    ), /* @__PURE__ */ import_react12.default.createElement("p", { className: "tdm-muted tdm-settings__hint" }, t("settingsTestKeywordHint"))), settingsError ? /* @__PURE__ */ import_react12.default.createElement(Fault, null, settingsError) : null)
  ), /* @__PURE__ */ import_react12.default.createElement(
    import_dsh_client_ui_primitives9.Modal,
    {
      open: scriptOpen,
      onClose: () => {
        if (!importBusy) setScriptOpen(false);
      },
      title: t("rulesScriptTitle"),
      closeLabel: t("close"),
      tone: "warning",
      description: t("rulesScriptWarning"),
      footer: /* @__PURE__ */ import_react12.default.createElement(import_react12.default.Fragment, null, /* @__PURE__ */ import_react12.default.createElement(import_dsh_client_ui_primitives9.Button, { variant: "ghost", disabled: importBusy, onClick: () => setScriptOpen(false) }, t("cancel")), /* @__PURE__ */ import_react12.default.createElement(
        import_dsh_client_ui_primitives9.Button,
        {
          variant: "primary",
          disabled: importBusy || needsKindFirst,
          icon: importBusy ? /* @__PURE__ */ import_react12.default.createElement(Spinner, { size: 14 }) : void 0,
          onClick: () => void submitImport(true)
        },
        t("rulesImportConfirm")
      ))
    },
    /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-preview" }, pending?.needsKind ? kindPicker("tdm-rules-kind-modal") : null, needsKindFirst ? /* @__PURE__ */ import_react12.default.createElement("p", { className: "tdm-muted tdm-import-hint" }, t("rulesNeedKind")) : null, scriptItems.length > 0 ? /* @__PURE__ */ import_react12.default.createElement("ul", { className: "tdm-preview-list" }, scriptItems.slice(0, 12).map((item, index) => /* @__PURE__ */ import_react12.default.createElement("li", { key: `${item.name}-${index}` }, previewLine(item))), scriptItems.length > 12 ? /* @__PURE__ */ import_react12.default.createElement("li", null, t("rulesMorePreview", { count: scriptItems.length - 12 })) : null) : null)
  ), /* @__PURE__ */ import_react12.default.createElement(
    import_dsh_client_ui_primitives9.Modal,
    {
      open: Boolean(deleteIds),
      onClose: () => {
        if (!actionBusy) setDeleteIds(null);
      },
      title: t("rulesDeleteTitle"),
      closeLabel: t("close"),
      tone: "warning",
      description: deleteIds && deleteIds.length === 1 ? t("rulesDeleteDescription", { name: deleteNames[0] || "" }) : t("rulesDeleteMany", { count: deleteIds?.length || 0 }),
      footer: /* @__PURE__ */ import_react12.default.createElement(import_react12.default.Fragment, null, /* @__PURE__ */ import_react12.default.createElement(import_dsh_client_ui_primitives9.Button, { variant: "ghost", disabled: actionBusy, onClick: () => setDeleteIds(null) }, t("cancel")), /* @__PURE__ */ import_react12.default.createElement(
        import_dsh_client_ui_primitives9.Button,
        {
          variant: "primary",
          disabled: actionBusy || !deleteIds?.length,
          icon: actionBusy ? /* @__PURE__ */ import_react12.default.createElement(Spinner, { size: 14 }) : void 0,
          onClick: () => deleteIds && void runBatch("delete", deleteIds)
        },
        t("rulesDeleteConfirm")
      ))
    }
  ), /* @__PURE__ */ import_react12.default.createElement(
    import_dsh_client_ui_primitives9.Modal,
    {
      open: Boolean(detail),
      onClose: () => {
        detailGen.current += 1;
        setDetailLoading(false);
        setDetail(null);
      },
      title: detail?.summary.name || t("rulesDetail"),
      closeLabel: t("close"),
      footer: /* @__PURE__ */ import_react12.default.createElement(import_dsh_client_ui_primitives9.Button, { variant: "ghost", onClick: () => {
        detailGen.current += 1;
        setDetailLoading(false);
        setDetail(null);
      } }, t("close"))
    },
    detail ? /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-preview" }, detail.summary.host || detail.summary.author ? /* @__PURE__ */ import_react12.default.createElement("p", { className: "tdm-muted tdm-detail-meta" }, [detail.summary.host, detail.summary.author].filter(Boolean).join(" \xB7 ")) : null, /* @__PURE__ */ import_react12.default.createElement(
      ScrollTabs,
      {
        id: "tdm-rules-detail-kind",
        label: t("rulesKindGroup"),
        value: detail.summary.kind,
        onChange: (next) => void changeKind(detail.summary, next),
        options: KINDS.map((item) => ({ value: item, label: t(KIND_KEY[item]) })),
        disabled: kindBusy || detailLoading,
        level: "primary",
        showLabel: true
      }
    ), detail.summary.enabled && !detail.summary.browserRequired ? /* @__PURE__ */ import_react12.default.createElement(import_dsh_client_ui_primitives9.Button, { size: "sm", variant: "outline", onClick: () => {
      const target = detail.summary;
      setDetail(null);
      shell.openDiscover(target.kind, target.id);
    } }, t("rulesGoDiscover")) : null, detail.rule ? /* @__PURE__ */ import_react12.default.createElement("pre", { className: "tdm-rule-json" }, JSON.stringify(detail.rule, null, 2)) : /* @__PURE__ */ import_react12.default.createElement(Spinner, { size: 16, label: t("loading") })) : null
  ));
}
var SourceRow = import_react12.default.memo(function SourceRow2({
  source,
  selected,
  showKind,
  busy,
  actionsDisabled,
  testState,
  onSelect,
  onOpen,
  onToggle,
  onDelete,
  onDiscover,
  t
}) {
  const meta = [source.host, source.author].filter(Boolean).join(" \xB7 ");
  const testStatus = !testState ? null : typeof testState === "string" ? testState : testState.status;
  const testMessage = testState && typeof testState === "object" ? testState.message : void 0;
  const testHits = testState && typeof testState === "object" ? testState.hits : void 0;
  const testLabel = testStatus === "running" ? t("rulesTestRunning") : testStatus === "ok" ? t("rulesTestOk") : testStatus === "fail" ? t("rulesTestFail") : testStatus === "skip" ? t("rulesTestSkip") : null;
  return /* @__PURE__ */ import_react12.default.createElement("li", { className: source.enabled ? "tdm-source-row" : "tdm-source-row tdm-source-row--off" }, /* @__PURE__ */ import_react12.default.createElement(
    "input",
    {
      className: "tdm-check",
      type: "checkbox",
      checked: selected,
      "aria-label": t("rulesSelect", { name: source.name }),
      onChange: (event) => onSelect(source.id, event.target.checked)
    }
  ), /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-source-row__main" }, /* @__PURE__ */ import_react12.default.createElement("button", { type: "button", className: "tdm-text-button", onClick: () => void onOpen(source) }, source.name), meta ? /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-source-row__meta" }, meta) : null, testMessage ? /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-source-row__meta tdm-source-row__test-msg" }, testMessage) : null), /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-source-row__tags" }, showKind ? /* @__PURE__ */ import_react12.default.createElement("span", { className: "tdm-tag" }, t(KIND_KEY[source.kind])) : null, source.hasScript ? /* @__PURE__ */ import_react12.default.createElement("span", { className: "tdm-tag" }, t("rulesHasScript")) : null, source.browserRequired ? /* @__PURE__ */ import_react12.default.createElement("span", { className: "tdm-tag tdm-tag--warn" }, t("rulesUnsupported")) : null, testLabel ? /* @__PURE__ */ import_react12.default.createElement(
    "span",
    {
      className: testStatus === "ok" ? "tdm-tag tdm-tag--ok" : testStatus === "fail" ? "tdm-tag tdm-tag--error" : testStatus === "running" ? "tdm-tag tdm-tag--busy" : "tdm-tag",
      title: testHits != null ? `${testHits}` : testMessage
    },
    testStatus === "running" ? /* @__PURE__ */ import_react12.default.createElement(Spinner, { size: 12 }) : null,
    testLabel,
    testStatus === "ok" && testHits != null ? ` ${testHits}` : null
  ) : null), /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-source-row__actions" }, source.enabled && !source.browserRequired ? /* @__PURE__ */ import_react12.default.createElement(import_dsh_client_ui_primitives9.Button, { size: "sm", variant: "ghost", onClick: () => onDiscover(source) }, t("rulesGoDiscover")) : null, /* @__PURE__ */ import_react12.default.createElement(
    import_dsh_client_ui_primitives9.Switch,
    {
      checked: source.enabled,
      disabled: busy || actionsDisabled,
      label: `${t(source.enabled ? "rulesEnabled" : "rulesDisabled")} ${source.name}`,
      onChange: (enabled) => void onToggle(source, enabled)
    }
  ), /* @__PURE__ */ import_react12.default.createElement(
    IconButton,
    {
      variant: "ghost",
      label: t("rulesDeleteNamed", { name: source.name }),
      disabled: actionsDisabled,
      icon: /* @__PURE__ */ import_react12.default.createElement(import_dsh_client_ui_primitives9.IconTrashOutlineRegular, { size: 14 }),
      onClick: () => onDelete(source.id)
    }
  )));
});
function countBy(sources, pick) {
  const counts = {};
  for (const source of sources) {
    const key = pick(source);
    counts[key] = (counts[key] || 0) + 1;
  }
  return counts;
}
function contentTypeOf(kind) {
  if (kind === "manga") return 0;
  if (kind === "novel") return 1;
  if (kind === "video") return 2;
  return 3;
}

// src/client/pages/search.tsx
var import_react13 = __toESM(require("react"), 1);
var import_dsh_client_ui_primitives10 = require("@deepseek-ai/dsh-client-ui-primitives");
var SCOPES = ["all", "novel", "manga", "video", "audio"];
var ORDER = ["novel", "manga", "video", "audio"];
function SearchPage({ shell, from }) {
  const { t } = useLocale();
  const [keyword, setKeyword] = import_react13.default.useState("");
  const [scope, setScope] = import_react13.default.useState(shell.settings.defaultSearchKind);
  const [groups, setGroups] = import_react13.default.useState(null);
  const [errors, setErrors] = import_react13.default.useState([]);
  const [page, setPage] = import_react13.default.useState(1);
  const [hasMore, setHasMore] = import_react13.default.useState(false);
  const [busy, setBusy] = import_react13.default.useState(false);
  const [error, setError] = import_react13.default.useState(null);
  async function runSearch(nextPage = 1) {
    const text = keyword.trim();
    if (!text) {
      setError(t("searchNeedKeyword"));
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const body = await api("/search", {
        method: "POST",
        body: JSON.stringify({ keyword: text, kind: scope === "all" ? void 0 : scope, page: nextPage })
      });
      setGroups((current) => nextPage === 1 || !current ? body.groups : mergeGroups(current, body.groups));
      setErrors((current) => nextPage === 1 ? body.errors || [] : [...current, ...body.errors || []]);
      setHasMore(Boolean(body.hasMore));
      setPage(nextPage);
    } catch (err) {
      if (nextPage === 1) setGroups(null);
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }
  const visible = scope === "all" ? ORDER : ORDER.filter((kind) => kind === scope);
  const scopeOptions = SCOPES.map((item) => ({
    value: item,
    label: item === "all" ? t("kindAll") : t(KIND_KEY[item])
  }));
  const searching = busy && page === 1;
  const resultCount = groups ? visible.reduce((total, kind) => total + (groups[kind]?.length || 0), 0) : 0;
  return /* @__PURE__ */ import_react13.default.createElement("section", { className: "tdm-page" }, /* @__PURE__ */ import_react13.default.createElement(
    "form",
    {
      className: "tdm-search-form",
      onSubmit: (event) => {
        event.preventDefault();
        void runSearch(1);
      }
    },
    /* @__PURE__ */ import_react13.default.createElement(
      import_dsh_client_ui_primitives10.Input,
      {
        className: "tdm-grow",
        "aria-label": t("searchKeyword"),
        value: keyword,
        onChange: (event) => setKeyword(event.target.value),
        placeholder: t("searchPlaceholder"),
        disabled: busy,
        icon: /* @__PURE__ */ import_react13.default.createElement(import_dsh_client_ui_primitives10.IconSearchOutlineRegular, { size: 14 })
      }
    ),
    /* @__PURE__ */ import_react13.default.createElement(
      IconButton,
      {
        type: "submit",
        variant: "primary",
        label: t("searchSubmit"),
        busy: searching,
        disabled: busy,
        icon: /* @__PURE__ */ import_react13.default.createElement(import_dsh_client_ui_primitives10.IconSearchOutlineRegular, { size: 14 })
      }
    )
  ), /* @__PURE__ */ import_react13.default.createElement(
    FixedTabs,
    {
      id: "tdm-search-scope",
      label: t("searchScope"),
      value: scope,
      onChange: setScope,
      className: "tdm-fixed-tabs--compact",
      options: scopeOptions
    }
  ), error ? /* @__PURE__ */ import_react13.default.createElement(Fault, null, error) : null, groups === null && !busy ? /* @__PURE__ */ import_react13.default.createElement(EmptyState, { title: t("searchHint"), icon: "search" }) : null, searching ? /* @__PURE__ */ import_react13.default.createElement(SkeletonList, { rows: 4 }) : null, groups && !searching ? /* @__PURE__ */ import_react13.default.createElement(FadeIn, null, visible.map((kind) => {
    const rows = groups[kind] || [];
    return /* @__PURE__ */ import_react13.default.createElement("div", { key: kind, id: `tdm-search-scope-${scope}-panel`, className: "tdm-search-group" }, /* @__PURE__ */ import_react13.default.createElement("h2", { className: "tdm-section-title" }, t("searchGroupCount", { kind: t(KIND_KEY[kind]), count: rows.length })), rows.length === 0 ? /* @__PURE__ */ import_react13.default.createElement(StateView, { tone: "empty", label: t("searchEmptyGroup"), layout: "inline" }) : /* @__PURE__ */ import_react13.default.createElement("ul", { className: "tdm-row-list" }, rows.map((hit, index) => /* @__PURE__ */ import_react13.default.createElement("li", { key: `${hit.sourceId}-${hit.url}-${index}` }, /* @__PURE__ */ import_react13.default.createElement(
      "button",
      {
        type: "button",
        className: "tdm-row",
        onClick: () => shell.openWork(workFromHit(hit), from)
      },
      /* @__PURE__ */ import_react13.default.createElement(Cover, { src: hit.cover, title: hit.name, width: 48, height: 64 }),
      /* @__PURE__ */ import_react13.default.createElement("span", { className: "tdm-row__body" }, /* @__PURE__ */ import_react13.default.createElement("span", { className: "tdm-row__title" }, hit.name), /* @__PURE__ */ import_react13.default.createElement("span", { className: "tdm-row__meta" }, [hit.author, hit.sourceName, hit.chapter].filter(Boolean).join(" \xB7 ")))
    )))));
  })) : null, errors.length > 0 ? /* @__PURE__ */ import_react13.default.createElement("ul", { className: "tdm-error-list", "aria-live": "polite" }, errors.map((item, index) => /* @__PURE__ */ import_react13.default.createElement("li", { key: `${item.sourceName}-${index}` }, t("searchSourceError", { source: item.sourceName, message: item.message })))) : null, hasMore ? /* @__PURE__ */ import_react13.default.createElement(
    import_dsh_client_ui_primitives10.Button,
    {
      variant: "outline",
      disabled: busy,
      "aria-busy": busy || void 0,
      icon: busy ? /* @__PURE__ */ import_react13.default.createElement(Spinner, { size: 14 }) : void 0,
      onClick: () => void runSearch(page + 1)
    },
    t("searchNextPage")
  ) : resultCount > 0 && !busy ? /* @__PURE__ */ import_react13.default.createElement("p", { className: "tdm-muted tdm-list-end" }, t("listNoMore")) : null);
}
function mergeGroups(current, next) {
  const merged = { ...current };
  for (const kind of ORDER) merged[kind] = [...current[kind] || [], ...next?.[kind] || []];
  return merged;
}

// src/client/pages/settings.tsx
var import_react14 = __toESM(require("react"), 1);
var import_dsh_client_ui_primitives11 = require("@deepseek-ai/dsh-client-ui-primitives");
var CONCURRENCY_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8];
function SettingsPage({ shell }) {
  const { t } = useLocale();
  const { settings } = shell;
  const [error, setError] = import_react14.default.useState(null);
  const [concurrencyOpen, setConcurrencyOpen] = import_react14.default.useState(false);
  async function patch(next) {
    setError(null);
    try {
      await shell.updateSettings(next);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    }
  }
  const scopeOptions = [
    { value: "all", label: t("kindAll") },
    { value: "novel", label: t(KIND_KEY.novel) },
    { value: "manga", label: t(KIND_KEY.manga) },
    { value: "video", label: t(KIND_KEY.video) },
    { value: "audio", label: t(KIND_KEY.audio) }
  ];
  const concurrencyItems = CONCURRENCY_OPTIONS.map((value) => ({
    id: String(value),
    label: String(value)
  }));
  return /* @__PURE__ */ import_react14.default.createElement("section", { className: "tdm-page tdm-page--narrow" }, /* @__PURE__ */ import_react14.default.createElement("div", { className: "tdm-settings" }, /* @__PURE__ */ import_react14.default.createElement("fieldset", { className: "tdm-settings__group" }, /* @__PURE__ */ import_react14.default.createElement("legend", { className: "tdm-settings__legend" }, t("settingsSearch")), /* @__PURE__ */ import_react14.default.createElement("div", { className: "tdm-settings__row" }, /* @__PURE__ */ import_react14.default.createElement("span", null, t("settingsConcurrency")), /* @__PURE__ */ import_react14.default.createElement(
    import_dsh_client_ui_primitives11.Menu,
    {
      open: concurrencyOpen,
      onClose: () => setConcurrencyOpen(false),
      selectedId: String(settings.concurrency),
      align: "end",
      side: "bottom",
      portal: true,
      items: concurrencyItems,
      onSelect: (id) => {
        setConcurrencyOpen(false);
        void patch({ concurrency: Number(id) });
      },
      anchor: /* @__PURE__ */ import_react14.default.createElement(
        import_dsh_client_ui_primitives11.Button,
        {
          type: "button",
          variant: "outline",
          size: "sm",
          className: "tdm-settings__select",
          "aria-label": t("settingsConcurrencyLabel"),
          "aria-haspopup": "menu",
          "aria-expanded": concurrencyOpen,
          onClick: () => setConcurrencyOpen((current) => !current)
        },
        settings.concurrency
      )
    }
  )), /* @__PURE__ */ import_react14.default.createElement("div", { className: "tdm-settings__row tdm-settings__row--stack" }, /* @__PURE__ */ import_react14.default.createElement("span", null, t("settingsDefaultKind")), /* @__PURE__ */ import_react14.default.createElement(
    FixedTabs,
    {
      id: "tdm-settings-scope",
      label: t("settingsDefaultKind"),
      value: settings.defaultSearchKind,
      options: scopeOptions,
      onChange: (value) => void patch({ defaultSearchKind: value })
    }
  ))), /* @__PURE__ */ import_react14.default.createElement("fieldset", { className: "tdm-settings__group" }, /* @__PURE__ */ import_react14.default.createElement("legend", { className: "tdm-settings__legend" }, t("settingsData")), /* @__PURE__ */ import_react14.default.createElement("p", { className: "tdm-status" }, t("settingsDataHint")), /* @__PURE__ */ import_react14.default.createElement("p", { className: "tdm-muted", style: { marginTop: 8, overflowWrap: "anywhere" } }, shell.dataDir || t("settingsDataFallback")))), error ? /* @__PURE__ */ import_react14.default.createElement(Fault, null, error) : null);
}

// src/client/pages/player-video.tsx
var import_react15 = __toESM(require("react"), 1);
var import_react_activation6 = __toESM(require_react_activation(), 1);
function VideoPlayer({
  shell,
  work,
  chapters,
  index,
  from
}) {
  const { t } = useLocale();
  return /* @__PURE__ */ import_react15.default.createElement(
    MediaPlayer,
    {
      shell,
      work,
      chapters,
      index,
      from,
      prevLabel: t("videoPrev"),
      nextLabel: t("videoNext")
    }
  );
}
function MediaPlayer({
  shell,
  work,
  chapters,
  index,
  from,
  prevLabel,
  nextLabel
}) {
  const { t } = useLocale();
  const narrow = useNarrowReader();
  const chapter = chapters[index];
  const chapterUrl = chapter?.url || "";
  const media = import_react15.default.useRef(null);
  const lineRef = import_react15.default.useRef(0);
  const timeRef = import_react15.default.useRef(0);
  const [items, setItems] = import_react15.default.useState(null);
  const [line, setLine] = import_react15.default.useState(0);
  const [error, setError] = import_react15.default.useState(null);
  const [panel, setPanel] = import_react15.default.useState(null);
  const aliveRef = import_react15.default.useRef(true);
  const chapterTitle = chapter?.name || work.name;
  lineRef.current = line;
  const persistProgress = import_react15.default.useCallback(() => {
    if (!chapterUrl) return;
    const node = media.current;
    const currentTime = node && Number.isFinite(node.currentTime) ? node.currentTime : timeRef.current;
    timeRef.current = currentTime;
    writeMediaProgress(work.sourceId, work.url, chapterUrl, {
      line: lineRef.current,
      currentTime
    });
  }, [work.sourceId, work.url, chapterUrl]);
  import_react15.default.useEffect(() => {
    if (!chapter) return;
    let cancelled = false;
    const saved = readMediaProgress(work.sourceId, work.url, chapter.url);
    setItems(null);
    setLine(saved?.line || 0);
    lineRef.current = saved?.line || 0;
    timeRef.current = saved?.currentTime || 0;
    setError(null);
    setPanel(null);
    api("/content", {
      method: "POST",
      body: JSON.stringify({ sourceId: work.sourceId, url: chapter.url })
    }).then((body) => {
      if (!cancelled) setItems(body.items || []);
    }).catch((err) => {
      if (!cancelled) setError(err instanceof Error ? err.message : String(err));
    });
    api("/library", {
      method: "POST",
      body: JSON.stringify({
        action: "open",
        entry: { ...work, progressUrl: chapter.url, progressName: chapter.name }
      })
    }).catch(() => {
    });
    return () => {
      cancelled = true;
      persistProgress();
    };
  }, [work, chapter, persistProgress]);
  const src = items?.[line] || "";
  import_react15.default.useEffect(() => {
    if (media.current) media.current.playbackRate = shell.settings.playbackRate;
  }, [shell.settings.playbackRate, src]);
  (0, import_react_activation6.useActivate)(() => {
    aliveRef.current = true;
    const node = media.current;
    if (node) void node.play().catch(() => {
    });
  });
  (0, import_react_activation6.useUnactivate)(() => {
    aliveRef.current = false;
    persistProgress();
    media.current?.pause();
    setPanel(null);
  });
  import_react15.default.useEffect(() => () => {
    persistProgress();
  }, [persistProgress]);
  const openIndex = import_react15.default.useCallback((nextIndex) => {
    const next = chapters[nextIndex];
    if (!next) return;
    persistProgress();
    setPanel(null);
    shell.openChapter({ ...work, progressUrl: next.url, progressName: next.name }, chapters, nextIndex, from);
  }, [chapters, shell, work, from, persistProgress]);
  const shift = import_react15.default.useCallback((delta) => {
    openIndex(index + delta);
  }, [openIndex, index]);
  const jumpTo = import_react15.default.useCallback((next) => {
    if (next === index) {
      setPanel(null);
      return;
    }
    openIndex(next);
  }, [openIndex, index]);
  const restoreTime = import_react15.default.useCallback((node) => {
    const target = timeRef.current;
    if (target > 0 && Number.isFinite(node.duration) && node.duration > 0) {
      node.currentTime = Math.min(target, Math.max(0, node.duration - 0.25));
    }
    node.playbackRate = shell.settings.playbackRate;
    if (aliveRef.current) {
      void node.play().catch(() => {
      });
    } else {
      node.pause();
    }
  }, [shell.settings.playbackRate]);
  const lineOptions = (items || []).map((_, itemIndex) => ({
    value: String(itemIndex),
    label: t("mediaLine", { index: itemIndex + 1 })
  }));
  const lines = items && items.length > 1 ? items.length <= 5 ? /* @__PURE__ */ import_react15.default.createElement(
    FixedTabs,
    {
      id: "tdm-media-line",
      label: t("mediaLines"),
      size: "sm",
      value: String(line),
      options: lineOptions,
      onChange: (value) => {
        persistProgress();
        timeRef.current = 0;
        setLine(Number(value));
      }
    }
  ) : /* @__PURE__ */ import_react15.default.createElement(
    ScrollTabs,
    {
      id: "tdm-media-line-tabs",
      label: t("mediaLines"),
      value: String(line),
      options: lineOptions,
      onChange: (value) => {
        persistProgress();
        timeRef.current = 0;
        setLine(Number(value));
      }
    }
  ) : null;
  const togglePanel = import_react15.default.useCallback((name) => {
    setPanel((current) => current === name ? null : name);
  }, []);
  const stage = src ? /* @__PURE__ */ import_react15.default.createElement(FadeIn, null, /* @__PURE__ */ import_react15.default.createElement("div", { className: "tdm-media-stage" }, /* @__PURE__ */ import_react15.default.createElement(
    "video",
    {
      key: src,
      ref: (node) => {
        media.current = node;
      },
      src,
      controls: true,
      autoPlay: true,
      onTimeUpdate: (event) => {
        timeRef.current = event.currentTarget.currentTime;
      },
      onPause: () => {
        persistProgress();
      },
      onLoadedMetadata: (event) => {
        restoreTime(event.currentTarget);
      }
    }
  ))) : null;
  return /* @__PURE__ */ import_react15.default.createElement(
    "article",
    {
      className: "tdm-or-shell",
      "data-narrow": narrow ? "true" : "false",
      "data-chrome": "true",
      "data-panel": panel || ""
    },
    /* @__PURE__ */ import_react15.default.createElement(
      ReaderChrome,
      {
        title: chapterTitle,
        chapters,
        index,
        kind: "video",
        prevLabel,
        nextLabel,
        tocLabel: t("catalogToc"),
        settingsLabel: t("mediaSettings"),
        settingsTitle: t("mediaSettingsTitle"),
        settingsCloseLabel: t("mediaSettingsClose"),
        settingsContent: /* @__PURE__ */ import_react15.default.createElement(PlaybackRatePanel, { shell }),
        panel,
        onBack: () => shell.back(),
        onPrev: () => shift(-1),
        onNext: () => shift(1),
        onToggleToc: () => togglePanel("toc"),
        onToggleSettings: () => togglePanel("settings"),
        onClosePanel: () => setPanel(null),
        onJump: jumpTo
      }
    ),
    /* @__PURE__ */ import_react15.default.createElement("div", { className: "tdm-or-page tdm-or-page--flush" }, error ? /* @__PURE__ */ import_react15.default.createElement(Fault, null, error) : null, items === null && !error ? /* @__PURE__ */ import_react15.default.createElement(StateView, { tone: "loading", label: t("mediaLoading") }) : null, items && items.length === 0 ? /* @__PURE__ */ import_react15.default.createElement(StateView, { tone: "empty", label: t("mediaEmpty") }) : null, stage, lines ? /* @__PURE__ */ import_react15.default.createElement("div", { className: "tdm-player-tools" }, lines) : null)
  );
}

// src/client/routes.tsx
function primaryPath(page) {
  return `/${page}`;
}
function catalogCacheId(work) {
  return `catalog:${work.sourceId}:${work.url}`;
}
function readerCacheId(work) {
  return `reader:${work.sourceId}:${work.url}`;
}
function isCatalogState(value) {
  if (!value || typeof value !== "object") return false;
  const state = value;
  return Boolean(state.work && state.work.sourceId && state.work.url && state.from);
}
function isReadState(value) {
  if (!value || typeof value !== "object") return false;
  const state = value;
  return Boolean(state.work && state.work.sourceId && state.work.url && Array.isArray(state.chapters) && state.from);
}
function sameWork(left, right) {
  return left.sourceId === right.sourceId && left.url === right.url;
}
function CachedPage({
  cacheKey,
  immerse = false,
  children
}) {
  const slot = immerse ? "tdm-page-slot tdm-page-slot--immerse" : "tdm-page-slot";
  return /* @__PURE__ */ import_react16.default.createElement(
    import_react_activation7.KeepAlive,
    {
      cacheKey,
      name: cacheKey,
      saveScrollPosition: true,
      wrapperProps: { className: "tdm-keepalive" }
    },
    /* @__PURE__ */ import_react16.default.createElement("div", { className: slot }, children)
  );
}
function CatalogRoute({ shell }) {
  const location = useLocation();
  if (!isCatalogState(location.state)) return /* @__PURE__ */ import_react16.default.createElement(Navigate, { to: "/library", replace: true });
  const state = location.state;
  return /* @__PURE__ */ import_react16.default.createElement(CachedPage, { cacheKey: catalogCacheId(state.work) }, /* @__PURE__ */ import_react16.default.createElement(CatalogPage, { shell, work: state.work, from: state.from, resume: state.resume }));
}
function ReadRoute({ shell }) {
  const location = useLocation();
  if (!isReadState(location.state)) return /* @__PURE__ */ import_react16.default.createElement(Navigate, { to: "/library", replace: true });
  const state = location.state;
  if (state.work.kind === "audio") {
    return /* @__PURE__ */ import_react16.default.createElement(
      Navigate,
      {
        to: "/catalog",
        replace: true,
        state: { work: state.work, from: state.from, resume: false }
      }
    );
  }
  const reader = state.work.kind === "manga" ? /* @__PURE__ */ import_react16.default.createElement(MangaReader, { shell, work: state.work, chapters: state.chapters, index: state.index, from: state.from }) : state.work.kind === "video" ? /* @__PURE__ */ import_react16.default.createElement(VideoPlayer, { shell, work: state.work, chapters: state.chapters, index: state.index, from: state.from }) : /* @__PURE__ */ import_react16.default.createElement(NovelReader, { shell, work: state.work, chapters: state.chapters, index: state.index, from: state.from });
  return /* @__PURE__ */ import_react16.default.createElement(CachedPage, { cacheKey: readerCacheId(state.work), immerse: true }, reader);
}
function AppRoutes({ shell }) {
  return /* @__PURE__ */ import_react16.default.createElement(Routes, null, /* @__PURE__ */ import_react16.default.createElement(Route, { path: "/library", element: /* @__PURE__ */ import_react16.default.createElement(CachedPage, { cacheKey: "library" }, /* @__PURE__ */ import_react16.default.createElement(LibraryPage, { shell, from: "library" })) }), /* @__PURE__ */ import_react16.default.createElement(Route, { path: "/search", element: /* @__PURE__ */ import_react16.default.createElement(CachedPage, { cacheKey: "search" }, /* @__PURE__ */ import_react16.default.createElement(SearchPage, { shell, from: "search" })) }), /* @__PURE__ */ import_react16.default.createElement(Route, { path: "/novel", element: /* @__PURE__ */ import_react16.default.createElement(CachedPage, { cacheKey: "novel" }, /* @__PURE__ */ import_react16.default.createElement(DiscoverPage, { kind: "novel", shell, from: "novel" })) }), /* @__PURE__ */ import_react16.default.createElement(Route, { path: "/manga", element: /* @__PURE__ */ import_react16.default.createElement(CachedPage, { cacheKey: "manga" }, /* @__PURE__ */ import_react16.default.createElement(DiscoverPage, { kind: "manga", shell, from: "manga" })) }), /* @__PURE__ */ import_react16.default.createElement(Route, { path: "/video", element: /* @__PURE__ */ import_react16.default.createElement(CachedPage, { cacheKey: "video" }, /* @__PURE__ */ import_react16.default.createElement(DiscoverPage, { kind: "video", shell, from: "video" })) }), /* @__PURE__ */ import_react16.default.createElement(Route, { path: "/audio", element: /* @__PURE__ */ import_react16.default.createElement(CachedPage, { cacheKey: "audio" }, /* @__PURE__ */ import_react16.default.createElement(DiscoverPage, { kind: "audio", shell, from: "audio" })) }), /* @__PURE__ */ import_react16.default.createElement(Route, { path: "/rules", element: /* @__PURE__ */ import_react16.default.createElement(CachedPage, { cacheKey: "rules" }, /* @__PURE__ */ import_react16.default.createElement(RulesPage, { shell })) }), /* @__PURE__ */ import_react16.default.createElement(Route, { path: "/settings", element: /* @__PURE__ */ import_react16.default.createElement(CachedPage, { cacheKey: "settings" }, /* @__PURE__ */ import_react16.default.createElement(SettingsPage, { shell })) }), /* @__PURE__ */ import_react16.default.createElement(Route, { path: "/catalog", element: /* @__PURE__ */ import_react16.default.createElement(CatalogRoute, { shell }) }), /* @__PURE__ */ import_react16.default.createElement(Route, { path: "/read", element: /* @__PURE__ */ import_react16.default.createElement(ReadRoute, { shell }) }), /* @__PURE__ */ import_react16.default.createElement(Route, { path: "*", element: /* @__PURE__ */ import_react16.default.createElement(Navigate, { to: "/library", replace: true }) }));
}

// src/client/pages/music-bar.tsx
var import_react17 = __toESM(require("react"), 1);
var import_dsh_client_ui_primitives12 = require("@deepseek-ai/dsh-client-ui-primitives");
function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const whole = Math.floor(seconds);
  const minutes = Math.floor(whole / 60);
  const remain = whole % 60;
  return `${minutes}:${String(remain).padStart(2, "0")}`;
}
function PauseIcon() {
  return /* @__PURE__ */ import_react17.default.createElement("svg", { width: "14", height: "14", viewBox: "0 0 14 14", "aria-hidden": "true" }, /* @__PURE__ */ import_react17.default.createElement("rect", { x: "2.5", y: "2", width: "3", height: "10", rx: "0.5", fill: "currentColor" }), /* @__PURE__ */ import_react17.default.createElement("rect", { x: "8.5", y: "2", width: "3", height: "10", rx: "0.5", fill: "currentColor" }));
}
function CloseIcon() {
  return /* @__PURE__ */ import_react17.default.createElement("svg", { width: "14", height: "14", viewBox: "0 0 14 14", "aria-hidden": "true" }, /* @__PURE__ */ import_react17.default.createElement("path", { d: "M3 3l8 8M11 3L3 11", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" }));
}
function MusicBar({ shell }) {
  const session = shell.nowPlaying;
  if (!session) return null;
  const chapter = session.chapters[session.index];
  return /* @__PURE__ */ import_react17.default.createElement(
    MusicBarBody,
    {
      key: `${session.work.sourceId}\0${session.work.url}\0${chapter?.url || session.index}`,
      shell,
      session
    }
  );
}
function MusicBarBody({
  shell,
  session
}) {
  const { t } = useLocale();
  const { work, chapters, index } = session;
  const chapter = chapters[index];
  const chapterUrl = chapter?.url || "";
  const media = import_react17.default.useRef(null);
  const lineRef = import_react17.default.useRef(0);
  const timeRef = import_react17.default.useRef(0);
  const [items, setItems] = import_react17.default.useState(null);
  const [line, setLine] = import_react17.default.useState(0);
  const [error, setError] = import_react17.default.useState(null);
  const [paused, setPaused] = import_react17.default.useState(false);
  const [currentTime, setCurrentTime] = import_react17.default.useState(0);
  const [duration, setDuration] = import_react17.default.useState(0);
  lineRef.current = line;
  const persistProgress = import_react17.default.useCallback(() => {
    if (!chapterUrl) return;
    const node = media.current;
    const time = node && Number.isFinite(node.currentTime) ? node.currentTime : timeRef.current;
    timeRef.current = time;
    writeMediaProgress(work.sourceId, work.url, chapterUrl, {
      line: lineRef.current,
      currentTime: time
    });
  }, [work.sourceId, work.url, chapterUrl]);
  const workRef = import_react17.default.useRef(work);
  workRef.current = work;
  const chapterName = chapter?.name || "";
  import_react17.default.useEffect(() => {
    if (!chapterUrl) return;
    let cancelled = false;
    const saved = readMediaProgress(work.sourceId, work.url, chapterUrl);
    setItems(null);
    setLine(saved?.line || 0);
    lineRef.current = saved?.line || 0;
    timeRef.current = saved?.currentTime || 0;
    setCurrentTime(saved?.currentTime || 0);
    setDuration(0);
    setPaused(false);
    setError(null);
    const entry = workRef.current;
    api("/content", {
      method: "POST",
      body: JSON.stringify({ sourceId: work.sourceId, url: chapterUrl })
    }).then((body) => {
      if (!cancelled) setItems(body.items || []);
    }).catch((err) => {
      if (!cancelled) setError(err instanceof Error ? err.message : String(err));
    });
    api("/library", {
      method: "POST",
      body: JSON.stringify({
        action: "open",
        entry: { ...entry, progressUrl: chapterUrl, progressName: chapterName }
      })
    }).catch(() => {
    });
    return () => {
      cancelled = true;
      persistProgress();
    };
  }, [work.sourceId, work.url, chapterUrl, chapterName, persistProgress]);
  const src = items?.[line] || "";
  import_react17.default.useEffect(() => {
    if (media.current) media.current.playbackRate = shell.settings.playbackRate;
  }, [shell.settings.playbackRate, src]);
  const restoreTime = import_react17.default.useCallback((node) => {
    const target = timeRef.current;
    if (target > 0 && Number.isFinite(node.duration) && node.duration > 0) {
      node.currentTime = Math.min(target, Math.max(0, node.duration - 0.25));
    }
    node.playbackRate = shell.settings.playbackRate;
    setDuration(Number.isFinite(node.duration) ? node.duration : 0);
    void node.play().catch(() => {
      setPaused(true);
    });
  }, [shell.settings.playbackRate]);
  const chapterTitle = chapter?.name || work.name;
  const status = error ? error : items === null ? t("mediaLoading") : items.length === 0 ? t("mediaEmpty") : work.name;
  const atStart = index <= 0;
  const atEnd = index >= chapters.length - 1;
  function toggle() {
    const node = media.current;
    if (!node || !src) return;
    if (node.paused) void node.play().catch(() => {
    });
    else node.pause();
  }
  function shift(delta) {
    persistProgress();
    shell.shiftNowPlaying(delta);
  }
  function chooseLine(value) {
    persistProgress();
    timeRef.current = 0;
    setCurrentTime(0);
    setLine(Number(value));
  }
  function close() {
    persistProgress();
    media.current?.pause();
    shell.clearNowPlaying();
  }
  return /* @__PURE__ */ import_react17.default.createElement("div", { className: "tdm-music-bar", role: "region", "aria-label": t("audioBar") }, /* @__PURE__ */ import_react17.default.createElement(Cover, { src: work.cover, title: work.name || t("audioFallbackInitial"), width: 44, height: 44 }), /* @__PURE__ */ import_react17.default.createElement("div", { className: "tdm-music-bar__meta" }, /* @__PURE__ */ import_react17.default.createElement("p", { className: "tdm-music-bar__title" }, chapterTitle), /* @__PURE__ */ import_react17.default.createElement("p", { className: "tdm-music-bar__sub" }, status)), /* @__PURE__ */ import_react17.default.createElement("div", { className: "tdm-music-bar__transport" }, /* @__PURE__ */ import_react17.default.createElement(
    IconButton,
    {
      label: t("audioPrev"),
      disabled: atStart,
      icon: /* @__PURE__ */ import_react17.default.createElement(import_dsh_client_ui_primitives12.IconChevronLeftOutlineRegular, { size: 14 }),
      onClick: () => shift(-1)
    }
  ), /* @__PURE__ */ import_react17.default.createElement(
    IconButton,
    {
      label: paused || !src ? t("audioPlay") : t("audioPause"),
      disabled: !src,
      icon: paused || !src ? /* @__PURE__ */ import_react17.default.createElement(import_dsh_client_ui_primitives12.IconPlayOutlineRegular, { size: 14 }) : /* @__PURE__ */ import_react17.default.createElement(PauseIcon, null),
      onClick: toggle
    }
  ), /* @__PURE__ */ import_react17.default.createElement(
    IconButton,
    {
      label: t("audioNext"),
      disabled: atEnd,
      icon: /* @__PURE__ */ import_react17.default.createElement(import_dsh_client_ui_primitives12.IconChevronRightOutlineRegular, { size: 14 }),
      onClick: () => shift(1)
    }
  )), /* @__PURE__ */ import_react17.default.createElement("div", { className: "tdm-music-bar__seek" }, /* @__PURE__ */ import_react17.default.createElement("span", { className: "tdm-music-bar__time" }, formatTime(currentTime)), /* @__PURE__ */ import_react17.default.createElement(
    "input",
    {
      className: "tdm-music-bar__range",
      type: "range",
      min: 0,
      max: duration || 0,
      step: 0.1,
      value: Math.min(currentTime, duration || 0),
      "aria-label": t("audioProgress"),
      disabled: !src || duration <= 0,
      onChange: (event) => {
        const time = Number(event.target.value);
        const node = media.current;
        if (node) node.currentTime = time;
        timeRef.current = time;
        setCurrentTime(time);
      }
    }
  ), /* @__PURE__ */ import_react17.default.createElement("span", { className: "tdm-music-bar__time" }, formatTime(duration))), items && items.length > 1 ? /* @__PURE__ */ import_react17.default.createElement(
    "select",
    {
      className: "tdm-music-bar__line",
      "aria-label": t("mediaLines"),
      value: String(line),
      onChange: (event) => chooseLine(event.target.value)
    },
    items.map((_, itemIndex) => /* @__PURE__ */ import_react17.default.createElement("option", { key: itemIndex, value: String(itemIndex) }, t("mediaLine", { index: itemIndex + 1 })))
  ) : null, /* @__PURE__ */ import_react17.default.createElement(IconButton, { label: t("audioClose"), icon: /* @__PURE__ */ import_react17.default.createElement(CloseIcon, null), onClick: close }), src ? /* @__PURE__ */ import_react17.default.createElement(
    "audio",
    {
      className: "tdm-music-bar__audio",
      key: src,
      ref: (node) => {
        media.current = node;
      },
      src,
      autoPlay: true,
      onTimeUpdate: (event) => {
        timeRef.current = event.currentTarget.currentTime;
        setCurrentTime(event.currentTarget.currentTime);
      },
      onDurationChange: (event) => {
        const next = event.currentTarget.duration;
        setDuration(Number.isFinite(next) ? next : 0);
      },
      onPlay: () => setPaused(false),
      onPause: (event) => {
        if (event.currentTarget !== media.current) return;
        persistProgress();
        setPaused(true);
      },
      onEnded: () => {
        persistProgress();
        if (index < chapters.length - 1) shell.shiftNowPlaying(1);
        else setPaused(true);
      },
      onLoadedMetadata: (event) => {
        restoreTime(event.currentTarget);
      }
    }
  ) : null);
}

// src/client/index.tsx
var KIND_PAGES = ["novel", "manga", "video", "audio"];
function isKindPage(page) {
  return KIND_PAGES.includes(page);
}
var DEFAULT_SETTINGS = {
  concurrency: 4,
  defaultSearchKind: "all",
  fontSize: "medium",
  readingBackground: "default",
  lineHeight: "normal",
  contentWidth: "regular",
  playbackRate: 1,
  testKeyword: "\u6D4B\u8BD5"
};
var NS = "taichi-dsh-media";
var REQUIRED_PRIMITIVES = [
  "Button",
  "Input",
  "Menu",
  "Modal",
  "Switch",
  "Toast",
  "SegmentedTabs",
  "SegmentedControl",
  "IconSearchOutlineRegular",
  "IconListPenOutlineRegular",
  "IconBrowseOutlineRegular",
  "IconPlayOutlineRegular",
  "IconMicrophoneOutlineRegular",
  "IconCodeOutlineRegular",
  "IconSettingsOutlineRegular",
  "IconChevronLeftOutlineRegular",
  "IconChevronRightOutlineRegular",
  "IconLoadingOutlineRegular",
  "IconWarningOutlineRegular",
  "IconArchiveOutlineRegular",
  "IconTrashOutlineRegular"
];
var PRIMARY_PAGES = ["library", "search", "novel", "manga", "video", "audio", "rules", "settings"];
function navItems() {
  return [
    { id: "library", labelKey: "navLibrary", Icon: primitives.IconArchiveOutlineRegular },
    { id: "search", labelKey: "navSearch", Icon: primitives.IconSearchOutlineRegular },
    { id: "novel", labelKey: "navNovel", Icon: primitives.IconListPenOutlineRegular },
    { id: "manga", labelKey: "navManga", Icon: primitives.IconBrowseOutlineRegular },
    { id: "video", labelKey: "navVideo", Icon: primitives.IconPlayOutlineRegular },
    { id: "audio", labelKey: "navAudio", Icon: primitives.IconMicrophoneOutlineRegular },
    { id: "rules", labelKey: "navRules", Icon: primitives.IconCodeOutlineRegular },
    { id: "settings", labelKey: "navSettings", Icon: primitives.IconSettingsOutlineRegular }
  ];
}
var PANEL_ID = "taichi-dsh-media";
function missingPrimitives(mod) {
  return REQUIRED_PRIMITIVES.filter((name) => mod[name] === void 0);
}
function dropIdsLater(dropById, ids) {
  if (ids.length === 0) return;
  window.setTimeout(() => {
    ids.forEach((id) => {
      void dropById(id);
    });
  }, 0);
}
function workCacheIds(work) {
  return [catalogCacheId(work), readerCacheId(work)];
}
function sessionKind(pathname, state) {
  if (pathname === "/catalog" && isCatalogState(state)) return state.work.kind;
  if (pathname === "/read" && isReadState(state)) return state.work.kind;
  return null;
}
function primaryFromPath(pathname) {
  const page = pathname.replace(/^\//, "");
  return PRIMARY_PAGES.includes(page) ? page : null;
}
function MediaShell({ sidebarHost }) {
  const { t } = useLocale();
  const navigate = useNavigate();
  const location = useLocation();
  const { dropById } = (0, import_react_activation8.useAliveController)();
  const [settings, setSettings] = import_react18.default.useState(DEFAULT_SETTINGS);
  const [dataDir, setDataDir] = import_react18.default.useState("");
  const [pendingDiscoverId, setPendingDiscoverId] = import_react18.default.useState(null);
  const [nowPlaying, setNowPlaying] = import_react18.default.useState(null);
  const locationRef = import_react18.default.useRef(location);
  locationRef.current = location;
  const navigateRef = import_react18.default.useRef(navigate);
  navigateRef.current = navigate;
  const dropRef = import_react18.default.useRef(dropById);
  dropRef.current = dropById;
  const parksRef = import_react18.default.useRef({});
  const nowPlayingRef = import_react18.default.useRef(null);
  nowPlayingRef.current = nowPlaying;
  const fillRef = import_react18.default.useRef(() => {
  });
  const fillAudioRef = import_react18.default.useRef(() => {
  });
  const readState = location.pathname === "/read" && isReadState(location.state) ? location.state : null;
  const catalogState = location.pathname === "/catalog" && isCatalogState(location.state) ? location.state : null;
  fillRef.current = (recipe) => {
    const current = locationRef.current;
    if (current.pathname !== "/read" || !isReadState(current.state)) return;
    const next = recipe(current.state);
    if (next === current.state) return;
    parksRef.current[next.work.kind] = { pathname: "/read", state: next };
    navigateRef.current("/read", { replace: true, state: next });
  };
  fillAudioRef.current = (recipe) => {
    const current = nowPlayingRef.current;
    if (!current) return;
    const next = recipe(current);
    if (next === current) return;
    nowPlayingRef.current = next;
    setNowPlaying(next);
  };
  useFillChapters(readState, fillRef);
  useFillChapters(nowPlaying, fillAudioRef);
  import_react18.default.useEffect(() => {
    let cancelled = false;
    api("/settings").then((body) => {
      if (cancelled || !body.settings) return;
      setSettings(body.settings);
      setDataDir(body.dataDir || "");
    }).catch(() => {
    });
    return () => {
      cancelled = true;
    };
  }, []);
  const shell = import_react18.default.useMemo(() => ({
    settings,
    dataDir,
    pendingDiscoverId,
    async updateSettings(patch) {
      const body = await api("/settings", {
        method: "POST",
        body: JSON.stringify(patch)
      });
      setSettings(body.settings);
      if (body.dataDir) setDataDir(body.dataDir);
    },
    openWork(work, from, resume = false) {
      const previous = parksRef.current[work.kind];
      const state = { work, from, resume };
      parksRef.current[work.kind] = { pathname: "/catalog", state };
      navigateRef.current("/catalog", { state });
      if (previous && !sameWork(previous.state.work, work)) {
        dropIdsLater(dropRef.current, workCacheIds(previous.state.work));
      }
    },
    nowPlaying,
    openChapter(work, chapters, index, from, opts) {
      if (work.kind === "audio") {
        const previous2 = parksRef.current.audio;
        const current = nowPlayingRef.current;
        const base2 = current && sameWork(current.work, work) ? current : null;
        const chapterPage2 = opts?.chapterPage ?? (base2 ? base2.chapterPage : 1);
        const hasMore2 = opts?.hasMore ?? (base2 ? base2.hasMore : false);
        const nextChapters2 = base2 ? base2.chapters.length >= chapters.length ? base2.chapters : dedupeChapters([...base2.chapters, ...chapters]) : chapters;
        const targetUrl2 = chapters[index]?.url;
        const found2 = targetUrl2 ? nextChapters2.findIndex((chapter2) => chapter2.url === targetUrl2) : -1;
        const nextIndex2 = found2 >= 0 ? found2 : Math.min(index, Math.max(0, nextChapters2.length - 1));
        const chapter = nextChapters2[nextIndex2];
        const state2 = {
          work: chapter ? { ...work, progressUrl: chapter.url, progressName: chapter.name } : work,
          chapters: nextChapters2,
          index: nextIndex2,
          from,
          chapterPage: chapterPage2,
          hasMore: hasMore2
        };
        nowPlayingRef.current = state2;
        setNowPlaying(state2);
        parksRef.current.audio = {
          pathname: "/catalog",
          state: { work: state2.work, from, resume: false }
        };
        if (previous2 && !sameWork(previous2.state.work, work)) {
          dropIdsLater(dropRef.current, workCacheIds(previous2.state.work));
        }
        return;
      }
      const previous = parksRef.current[work.kind];
      const loc = locationRef.current;
      const live = loc.pathname === "/read" && isReadState(loc.state) && sameWork(loc.state.work, work) ? loc.state : null;
      const parked = previous?.pathname === "/read" && sameWork(previous.state.work, work) ? previous.state : null;
      const base = live || parked;
      const chapterPage = opts?.chapterPage ?? (base ? base.chapterPage : 1);
      const hasMore = opts?.hasMore ?? (base ? base.hasMore : false);
      const nextChapters = base ? base.chapters.length >= chapters.length ? base.chapters : dedupeChapters([...base.chapters, ...chapters]) : chapters;
      const targetUrl = chapters[index]?.url;
      const found = targetUrl ? nextChapters.findIndex((chapter) => chapter.url === targetUrl) : -1;
      const nextIndex = found >= 0 ? found : Math.min(index, Math.max(0, nextChapters.length - 1));
      const state = { work, chapters: nextChapters, index: nextIndex, from, chapterPage, hasMore };
      parksRef.current[work.kind] = { pathname: "/read", state };
      navigateRef.current("/read", { state });
      if (previous && !sameWork(previous.state.work, work)) {
        dropIdsLater(dropRef.current, workCacheIds(previous.state.work));
      }
    },
    clearNowPlaying() {
      nowPlayingRef.current = null;
      setNowPlaying(null);
    },
    shiftNowPlaying(delta) {
      const current = nowPlayingRef.current;
      if (!current) return;
      const nextIndex = current.index + delta;
      const chapter = current.chapters[nextIndex];
      if (!chapter) return;
      const state = {
        ...current,
        index: nextIndex,
        work: { ...current.work, progressUrl: chapter.url, progressName: chapter.name }
      };
      nowPlayingRef.current = state;
      setNowPlaying(state);
      parksRef.current.audio = {
        pathname: "/catalog",
        state: { work: state.work, from: state.from, resume: false }
      };
    },
    jumpNowPlaying(index) {
      const current = nowPlayingRef.current;
      if (!current || index === current.index) return;
      const chapter = current.chapters[index];
      if (!chapter) return;
      const state = {
        ...current,
        index,
        work: { ...current.work, progressUrl: chapter.url, progressName: chapter.name }
      };
      nowPlayingRef.current = state;
      setNowPlaying(state);
      parksRef.current.audio = {
        pathname: "/catalog",
        state: { work: state.work, from: state.from, resume: false }
      };
    },
    back() {
      const loc = locationRef.current;
      if (loc.pathname === "/catalog" && isCatalogState(loc.state)) {
        const { work, from } = loc.state;
        delete parksRef.current[work.kind];
        navigateRef.current(primaryPath(from));
        dropIdsLater(dropRef.current, workCacheIds(work));
        return;
      }
      if (loc.pathname === "/read" && isReadState(loc.state)) {
        const state = { work: loc.state.work, from: loc.state.from, resume: false };
        parksRef.current[state.work.kind] = { pathname: "/catalog", state };
        navigateRef.current("/catalog", { state });
      }
    },
    go(page) {
      const loc = locationRef.current;
      const kind = sessionKind(loc.pathname, loc.state);
      if (kind && page === kind) return;
      if (isKindPage(page)) {
        const kept = parksRef.current[page];
        if (kept) {
          navigateRef.current(kept.pathname, { state: kept.state });
          return;
        }
      }
      navigateRef.current(primaryPath(page));
    },
    openDiscover(kind, sourceId) {
      const previous = parksRef.current[kind];
      delete parksRef.current[kind];
      setPendingDiscoverId(sourceId);
      navigateRef.current(primaryPath(kind));
      if (previous) dropIdsLater(dropRef.current, workCacheIds(previous.state.work));
    },
    clearPendingDiscover() {
      setPendingDiscoverId(null);
    }
  }), [settings, dataDir, pendingDiscoverId, nowPlaying]);
  const primary = catalogState || readState ? null : primaryFromPath(location.pathname);
  const railCurrent = primary ?? catalogState?.work.kind ?? readState?.work.kind ?? null;
  const immerse = Boolean(readState);
  const heading = catalogState ? catalogState.work.name : readState ? readState.chapters[readState.index]?.name || readState.work.name : t(TITLE_KEY[primary || "library"]);
  const toolbarClass = [
    "tdm-toolbar",
    immerse ? "tdm-toolbar--immerse" : "",
    readState ? "tdm-toolbar--immerse-hide-title" : ""
  ].filter(Boolean).join(" ");
  const rootClass = [
    "tdm-root",
    immerse ? "tdm-root--reader-chrome-off" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ import_react18.default.createElement(import_react18.default.Fragment, null, sidebarHost ? (0, import_react_dom.createPortal)(
    /* @__PURE__ */ import_react18.default.createElement(MediaNav, { railCurrent, onGo: (id) => shell.go(id) }),
    sidebarHost
  ) : null, /* @__PURE__ */ import_react18.default.createElement("div", { className: rootClass, "data-taichi-dsh-media": "" }, /* @__PURE__ */ import_react18.default.createElement("div", { className: nowPlaying ? "tdm-shell tdm-shell--music" : "tdm-shell" }, /* @__PURE__ */ import_react18.default.createElement("header", { className: toolbarClass }, primary === null ? /* @__PURE__ */ import_react18.default.createElement(
    IconButton,
    {
      variant: "outline",
      label: t("back"),
      icon: /* @__PURE__ */ import_react18.default.createElement(primitives.IconChevronLeftOutlineRegular, { size: 14 }),
      onClick: () => shell.back()
    }
  ) : null, /* @__PURE__ */ import_react18.default.createElement("h1", { className: "tdm-toolbar__title" }, heading)), /* @__PURE__ */ import_react18.default.createElement("div", { className: "tdm-main" }, /* @__PURE__ */ import_react18.default.createElement("div", { className: "tdm-stage" }, /* @__PURE__ */ import_react18.default.createElement("div", { className: "tdm-body" }, /* @__PURE__ */ import_react18.default.createElement(AppRoutes, { shell })))), /* @__PURE__ */ import_react18.default.createElement(MusicBar, { shell }))));
}
function MediaNav({
  railCurrent,
  onGo
}) {
  const { t } = useLocale();
  return /* @__PURE__ */ import_react18.default.createElement("nav", { "data-tdm-nav": "", "aria-label": t("navAria") }, navItems().map((item) => {
    const selected = railCurrent === item.id;
    return /* @__PURE__ */ import_react18.default.createElement(
      "button",
      {
        key: item.id,
        type: "button",
        "aria-label": t(item.labelKey),
        "aria-current": selected ? "page" : void 0,
        onClick: () => onGo(item.id)
      },
      /* @__PURE__ */ import_react18.default.createElement(item.Icon, { size: 16 }),
      /* @__PURE__ */ import_react18.default.createElement("span", null, t(item.labelKey))
    );
  }));
}
function subscribePanel(controller) {
  return (listener) => controller.layout()?.panelInfo?.subscribe?.(listener) ?? (() => {
  });
}
function panelSnapshot(controller) {
  return () => controller.layout()?.panelInfo?.getSnapshot?.().activePanelId ?? null;
}
function Page({ controller, t }) {
  const openLocal = import_react18.default.useSyncExternalStore(controller.subscribe, () => controller.getSnapshot().open);
  const panel = import_react18.default.useSyncExternalStore(subscribePanel(controller), panelSnapshot(controller));
  const open = openLocal || panel === PANEL_ID;
  const [sidebarHost, setSidebarHost] = import_react18.default.useState(null);
  import_react18.default.useLayoutEffect(() => {
    ensureStyles();
  }, []);
  import_react18.default.useEffect(() => {
    const syncHost = () => setSidebarHost(document.querySelector(HOST_SELECTOR));
    syncHost();
    const observer = new MutationObserver(syncHost);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);
  if (!open) return null;
  return /* @__PURE__ */ import_react18.default.createElement(LocaleProvider, { t }, /* @__PURE__ */ import_react18.default.createElement(import_react_activation8.AliveScope, null, /* @__PURE__ */ import_react18.default.createElement(MemoryRouter, { initialEntries: ["/library"] }, /* @__PURE__ */ import_react18.default.createElement(MediaShell, { sidebarHost }))));
}
function ActivityButton({
  controller,
  t,
  bindTip
}) {
  const selected = import_react18.default.useSyncExternalStore(controller.subscribe, () => controller.getSnapshot().open);
  const openPage = () => {
    document.dispatchEvent(new Event("dsh-activity-home"));
    document.dispatchEvent(new CustomEvent("dsh-activity-sidebar", { detail: { mode: "expanded" } }));
    controller.layout()?.selectPanel?.(PANEL_ID);
    controller.open();
  };
  const props = {
    type: "button",
    "data-dsh-activity": "",
    "aria-label": t("brand"),
    "aria-current": selected ? "page" : void 0,
    "data-selected": selected ? "true" : "false",
    onClick: openPage
  };
  const buttonProps = typeof bindTip === "function" ? bindTip(props) : props;
  return /* @__PURE__ */ import_react18.default.createElement("button", { ...buttonProps }, /* @__PURE__ */ import_react18.default.createElement("span", { "data-dsh-activity-glyph": "", key: selected ? "on" : "off" }, /* @__PURE__ */ import_react18.default.createElement(ActivityGlyph, { selected })));
}
function ActivityGlyph({ selected }) {
  return /* @__PURE__ */ import_react18.default.createElement(
    "span",
    {
      className: selected ? "tdm-activity-glyph tdm-activity-glyph--on" : "tdm-activity-glyph",
      "aria-hidden": true
    },
    "\u9605"
  );
}
var inject = ["slots", "locale"];
function apply(ctx) {
  const gaps = missingPrimitives(primitives);
  if (gaps.length > 0) {
    console.error(`[taichi-dsh-media] missing primitives: ${gaps.join(", ")}`);
    return;
  }
  const state = { open: false };
  let cached = { open: state.open };
  const listeners = /* @__PURE__ */ new Set();
  const publish = () => {
    cached = { open: state.open };
    for (const listener of listeners) listener();
  };
  const controller = {
    open: () => {
      state.open = true;
      publish();
    },
    close: () => {
      state.open = false;
      publish();
    },
    layout: () => ctx.get?.("layout"),
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getSnapshot: () => cached
  };
  const t = ctx.locale.bind(NS);
  ctx.effect(() => {
    ctx.locale.register(NS, { zh, en });
  }, "taichi-dsh-media: dictionaries");
  ctx.effect(() => ensureStyles(), "taichi-dsh-media: styles");
  ctx.effect(() => {
    const home = () => {
      controller.close();
      ctx.get?.("layout")?.selectPanel?.(null);
    };
    document.addEventListener("dsh-activity-home", home);
    return () => document.removeEventListener("dsh-activity-home", home);
  }, "taichi-dsh-media: home");
  ctx.slots.inject("shell.activity.main", () => ctx.slots.register({
    name: "shell.activity.main",
    id: PANEL_ID,
    order: 40,
    locale: NS,
    inject: () => ({ controller, t })
  }, (props) => /* @__PURE__ */ import_react18.default.createElement(
    ActivityButton,
    {
      controller: props.controller,
      t: props.t,
      bindTip: props.bindTip
    }
  )));
  ctx.effect(() => seatSidebar(controller), "taichi-dsh-media: sidebar");
  ctx.slots.inject("main", () => ctx.slots.register({
    name: "main",
    key: PANEL_ID,
    locale: NS,
    inject: () => ({ controller, t })
  }, (props) => /* @__PURE__ */ import_react18.default.createElement(Page, { controller: props.controller, t: props.t })));
}
/*! Bundled license information:

react-is/cjs/react-is.development.js:
  (** @license React v16.13.1
   * react-is.development.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

@remix-run/router/dist/router.js:
  (**
   * @remix-run/router v1.23.4
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)

react-router/dist/index.js:
  (**
   * React Router v6.30.6
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)

react-router-dom/dist/index.js:
  (**
   * React Router DOM v6.30.6
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)
*/
return module.exports;
}});
