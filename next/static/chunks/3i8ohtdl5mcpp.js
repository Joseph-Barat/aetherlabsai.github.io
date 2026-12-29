(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 903206, (e, t, r) => {
    "use strict";
    var i, n, o, s, a, c, h, u, l, p, d, f, _, g, m, v, y = {
        DEBUG: !1,
        LIB_VERSION: "2.79.0"
    }, b = "__mp_targeting", k = "__mp_recorder", E = "mixpanel-targeting-BBMVbgJF.js";
    if ("u" < typeof window) {
        var S = {
            hostname: ""
        };
        T = {
            crypto: {
                randomUUID: function() {
                    throw Error("unsupported")
                }
            },
            navigator: {
                userAgent: "",
                onLine: !0
            },
            document: {
                createElement: function() {
                    return {}
                },
                location: S,
                referrer: ""
            },
            screen: {
                width: 0,
                height: 0
            },
            location: S,
            addEventListener: function() {},
            removeEventListener: function() {},
            dispatchEvent: function() {},
            CustomEvent: function() {}
        }
    } else
        T = window;
    var T, w, C, P, I = T.setImmediate, B = Object.prototype.toString, x = void 0 !== I ? function(e) {
        return I(e)
    }
    : setTimeout;
    try {
        Object.defineProperty({}, "x", {}),
        w = function(e, t, r, i) {
            return Object.defineProperty(e, t, {
                value: r,
                writable: !0,
                configurable: !1 !== i
            })
        }
    } catch (e) {
        w = function(e, t, r) {
            return e[t] = r,
            e
        }
    }
    function H(e, t) {
        P.add(e, t),
        C || (C = x(P.drain))
    }
    function A(e) {
        var t, r = typeof e;
        return null !== e && ("object" === r || "function" === r) && (t = e.then),
        "function" == typeof t && t
    }
    function O() {
        for (var e = 0; e < this.chain.length; e++)
            !function(e, t, r) {
                var i, n;
                try {
                    !1 === t ? r.reject(e.msg) : (i = !0 === t ? e.msg : t.call(void 0, e.msg)) === r.promise ? r.reject(TypeError("Promise-chain cycle")) : (n = A(i)) ? n.call(i, r.resolve, r.reject) : r.resolve(i)
                } catch (e) {
                    r.reject(e)
                }
            }(this, 1 === this.state ? this.chain[e].success : this.chain[e].failure, this.chain[e]);
        this.chain.length = 0
    }
    function M(e) {
        var t, r = this;
        if (!r.triggered) {
            r.triggered = !0,
            r.def && (r = r.def);
            try {
                (t = A(e)) ? H(function() {
                    var i = new R(r);
                    try {
                        t.call(e, function() {
                            M.apply(i, arguments)
                        }, function() {
                            L.apply(i, arguments)
                        })
                    } catch (e) {
                        L.call(i, e)
                    }
                }) : (r.msg = e,
                r.state = 1,
                r.chain.length > 0 && H(O, r))
            } catch (e) {
                L.call(new R(r), e)
            }
        }
    }
    function L(e) {
        var t = this;
        !t.triggered && (t.triggered = !0,
        t.def && (t = t.def),
        t.msg = e,
        t.state = 2,
        t.chain.length > 0 && H(O, t))
    }
    function N(e, t, r, i) {
        for (var n = 0; n < t.length; n++)
            !function(n) {
                e.resolve(t[n]).then(function(e) {
                    r(n, e)
                }, i)
            }(n)
    }
    function R(e) {
        this.def = e,
        this.triggered = !1
    }
    function F(e) {
        this.promise = e,
        this.state = 0,
        this.triggered = !1,
        this.chain = [],
        this.msg = void 0
    }
    function D(e) {
        if ("function" != typeof e)
            throw TypeError("Not a function");
        if (0 !== this.__NPO__)
            throw TypeError("Not a promise");
        this.__NPO__ = 1;
        var t = new F(this);
        this.then = function(e, r) {
            var i = {
                success: "function" != typeof e || e,
                failure: "function" == typeof r && r
            };
            return i.promise = new this.constructor(function(e, t) {
                if ("function" != typeof e || "function" != typeof t)
                    throw TypeError("Not a function");
                i.resolve = e,
                i.reject = t
            }
            ),
            t.chain.push(i),
            0 !== t.state && H(O, t),
            i.promise
        }
        ,
        this.catch = function(e) {
            return this.then(void 0, e)
        }
        ;
        try {
            e.call(void 0, function(e) {
                M.call(t, e)
            }, function(e) {
                L.call(t, e)
            })
        } catch (e) {
            L.call(t, e)
        }
    }
    P = function() {
        var e, t, r;
        function i(e, t) {
            this.fn = e,
            this.self = t,
            this.next = void 0
        }
        return {
            add: function(n, o) {
                r = new i(n,o),
                t ? t.next = r : e = r,
                t = r,
                r = void 0
            },
            drain: function() {
                var r = e;
                for (e = t = C = void 0; r; )
                    r.fn.call(r.self),
                    r = r.next
            }
        }
    }();
    var U = w({}, "constructor", D, !1);
    D.prototype = U,
    w(U, "__NPO__", 0, !1),
    w(D, "resolve", function(e) {
        return e && "object" == typeof e && 1 === e.__NPO__ ? e : new this(function(t, r) {
            if ("function" != typeof t || "function" != typeof r)
                throw TypeError("Not a function");
            t(e)
        }
        )
    }),
    w(D, "reject", function(e) {
        return new this(function(t, r) {
            if ("function" != typeof t || "function" != typeof r)
                throw TypeError("Not a function");
            r(e)
        }
        )
    }),
    w(D, "all", function(e) {
        var t = this;
        return "[object Array]" !== B.call(e) ? t.reject(TypeError("Not an array")) : 0 === e.length ? t.resolve([]) : new t(function(r, i) {
            if ("function" != typeof r || "function" != typeof i)
                throw TypeError("Not a function");
            var n = e.length
              , o = Array(n)
              , s = 0;
            N(t, e, function(e, t) {
                o[e] = t,
                ++s === n && r(o)
            }, i)
        }
        )
    }),
    w(D, "race", function(e) {
        var t = this;
        return "[object Array]" !== B.call(e) ? t.reject(TypeError("Not an array")) : new t(function(r, i) {
            if ("function" != typeof r || "function" != typeof i)
                throw TypeError("Not a function");
            N(t, e, function(e, t) {
                r(t)
            }, i)
        }
        )
    }),
    g = "u" > typeof Promise && -1 !== Promise.toString().indexOf("[native code]") ? Promise : D;
    var q = Array.prototype
      , $ = Function.prototype
      , j = Object.prototype
      , G = q.slice
      , V = j.toString
      , z = j.hasOwnProperty
      , K = T.console
      , W = T.navigator
      , Y = T.document
      , X = T.opera
      , Q = T.screen
      , J = W.userAgent
      , Z = $.bind
      , ee = q.forEach
      , et = q.indexOf
      , er = q.map
      , ei = Array.isArray
      , en = {}
      , eo = {
        trim: function(e) {
            return e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "")
        }
    }
      , es = {
        log: function() {
            if (y.DEBUG && !eo.isUndefined(K) && K)
                try {
                    K.log.apply(K, arguments)
                } catch (e) {
                    eo.each(arguments, function(e) {
                        K.log(e)
                    })
                }
        },
        warn: function() {
            if (y.DEBUG && !eo.isUndefined(K) && K) {
                var e = ["Mixpanel warning:"].concat(eo.toArray(arguments));
                try {
                    K.warn.apply(K, e)
                } catch (t) {
                    eo.each(e, function(e) {
                        K.warn(e)
                    })
                }
            }
        },
        error: function() {
            if (y.DEBUG && !eo.isUndefined(K) && K) {
                var e = ["Mixpanel error:"].concat(eo.toArray(arguments));
                try {
                    K.error.apply(K, e)
                } catch (t) {
                    eo.each(e, function(e) {
                        K.error(e)
                    })
                }
            }
        },
        critical: function() {
            if (!eo.isUndefined(K) && K) {
                var e = ["Mixpanel error:"].concat(eo.toArray(arguments));
                try {
                    K.error.apply(K, e)
                } catch (t) {
                    eo.each(e, function(e) {
                        K.error(e)
                    })
                }
            }
        }
    }
      , ea = function(e, t) {
        return function() {
            return arguments[0] = "[" + t + "] " + arguments[0],
            e.apply(es, arguments)
        }
    }
      , ec = function(e) {
        return {
            log: ea(es.log, e),
            warn: ea(es.warn, e),
            error: ea(es.error, e),
            critical: ea(es.critical, e)
        }
    }
      , eh = function(e) {
        return function() {
            try {
                return e.apply(this, arguments)
            } catch (e) {
                es.critical("Implementation error. Please turn on debug and contact support@mixpanel.com."),
                y.DEBUG && es.critical(e)
            }
        }
    }
      , eu = function(e) {
        var t = e.prototype;
        for (var r in t)
            "function" == typeof t[r] && (t[r] = eh(t[r]))
    };
    eo.bind = function(e, t) {
        var r, i;
        if (Z && e.bind === Z)
            return Z.apply(e, G.call(arguments, 1));
        if (!eo.isFunction(e))
            throw TypeError();
        return r = G.call(arguments, 2),
        i = function() {
            if (!(this instanceof i))
                return e.apply(t, r.concat(G.call(arguments)));
            var n = {};
            n.prototype = e.prototype;
            var o = new n;
            n.prototype = null;
            var s = e.apply(o, r.concat(G.call(arguments)));
            return Object(s) === s ? s : o
        }
    }
    ,
    eo.each = function(e, t, r) {
        if (null != e) {
            if (ee && e.forEach === ee)
                e.forEach(t, r);
            else if (e.length === +e.length) {
                for (var i = 0, n = e.length; i < n; i++)
                    if (i in e && t.call(r, e[i], i, e) === en)
                        return
            } else
                for (var o in e)
                    if (z.call(e, o) && t.call(r, e[o], o, e) === en)
                        return
        }
    }
    ,
    eo.extend = function(e) {
        return eo.each(G.call(arguments, 1), function(t) {
            for (var r in t)
                void 0 !== t[r] && (e[r] = t[r])
        }),
        e
    }
    ,
    eo.isArray = ei || function(e) {
        return "[object Array]" === V.call(e)
    }
    ,
    eo.isFunction = function(e) {
        return "function" == typeof e
    }
    ,
    eo.isArguments = function(e) {
        return !!(e && z.call(e, "callee"))
    }
    ,
    eo.toArray = function(e) {
        return e ? e.toArray ? e.toArray() : eo.isArray(e) || eo.isArguments(e) ? G.call(e) : eo.values(e) : []
    }
    ,
    eo.map = function(e, t, r) {
        if (er && e.map === er)
            return e.map(t, r);
        var i = [];
        return eo.each(e, function(e) {
            i.push(t.call(r, e))
        }),
        i
    }
    ,
    eo.keys = function(e) {
        var t = [];
        return null === e || eo.each(e, function(e, r) {
            t[t.length] = r
        }),
        t
    }
    ,
    eo.values = function(e) {
        var t = [];
        return null === e || eo.each(e, function(e) {
            t[t.length] = e
        }),
        t
    }
    ,
    eo.include = function(e, t) {
        var r = !1;
        return null === e ? r : et && e.indexOf === et ? -1 != e.indexOf(t) : (eo.each(e, function(e) {
            if (r || (r = e === t))
                return en
        }),
        r)
    }
    ,
    eo.includes = function(e, t) {
        return -1 !== e.indexOf(t)
    }
    ,
    eo.inherit = function(e, t) {
        return e.prototype = new t,
        e.prototype.constructor = e,
        e.superclass = t.prototype,
        e
    }
    ,
    eo.isObject = function(e) {
        return e === Object(e) && !eo.isArray(e)
    }
    ,
    eo.isEmptyObject = function(e) {
        if (eo.isObject(e)) {
            for (var t in e)
                if (z.call(e, t))
                    return !1;
            return !0
        }
        return !1
    }
    ,
    eo.isUndefined = function(e) {
        return void 0 === e
    }
    ,
    eo.isString = function(e) {
        return "[object String]" == V.call(e)
    }
    ,
    eo.isDate = function(e) {
        return "[object Date]" == V.call(e)
    }
    ,
    eo.isNumber = function(e) {
        return "[object Number]" == V.call(e)
    }
    ,
    eo.isElement = function(e) {
        return !!(e && 1 === e.nodeType)
    }
    ,
    eo.encodeDates = function(e) {
        return eo.each(e, function(t, r) {
            eo.isDate(t) ? e[r] = eo.formatDate(t) : eo.isObject(t) && (e[r] = eo.encodeDates(t))
        }),
        e
    }
    ,
    eo.timestamp = function() {
        return Date.now = Date.now || function() {
            return +new Date
        }
        ,
        Date.now()
    }
    ,
    eo.formatDate = function(e) {
        function t(e) {
            return e < 10 ? "0" + e : e
        }
        return e.getUTCFullYear() + "-" + t(e.getUTCMonth() + 1) + "-" + t(e.getUTCDate()) + "T" + t(e.getUTCHours()) + ":" + t(e.getUTCMinutes()) + ":" + t(e.getUTCSeconds())
    }
    ,
    eo.strip_empty_properties = function(e) {
        var t = {};
        return eo.each(e, function(e, r) {
            eo.isString(e) && e.length > 0 && (t[r] = e)
        }),
        t
    }
    ,
    eo.truncate = function(e, t) {
        var r;
        return "string" == typeof e ? r = e.slice(0, t) : eo.isArray(e) ? (r = [],
        eo.each(e, function(e) {
            r.push(eo.truncate(e, t))
        })) : eo.isObject(e) ? (r = {},
        eo.each(e, function(e, i) {
            r[i] = eo.truncate(e, t)
        })) : r = e,
        r
    }
    ,
    eo.JSONEncode = function(e) {
        var t = function(e) {
            var t = /[\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g
              , r = {
                "\b": "\\b",
                "	": "\\t",
                "\n": "\\n",
                "\f": "\\f",
                "\r": "\\r",
                '"': '\\"',
                "\\": "\\\\"
            };
            return t.lastIndex = 0,
            t.test(e) ? '"' + e.replace(t, function(e) {
                var t = r[e];
                return "string" == typeof t ? t : "\\u" + ("0000" + e.charCodeAt(0).toString(16)).slice(-4)
            }) + '"' : '"' + e + '"'
        }
          , r = function(e, i) {
            var n = ""
              , o = 0
              , s = ""
              , a = ""
              , c = 0
              , h = n
              , u = []
              , l = i[e];
            switch (l && "object" == typeof l && "function" == typeof l.toJSON && (l = l.toJSON(e)),
            typeof l) {
            case "string":
                return t(l);
            case "number":
                return isFinite(l) ? String(l) : "null";
            case "boolean":
            case "null":
                return String(l);
            case "object":
                if (!l)
                    return "null";
                if (n += "    ",
                u = [],
                "[object Array]" === V.apply(l)) {
                    for (c = l.length,
                    o = 0; o < c; o += 1)
                        u[o] = r(o, l) || "null";
                    return a = 0 === u.length ? "[]" : n ? "[\n" + n + u.join(",\n" + n) + "\n" + h + "]" : "[" + u.join(",") + "]",
                    n = h,
                    a
                }
                for (s in l)
                    z.call(l, s) && (a = r(s, l)) && u.push(t(s) + (n ? ": " : ":") + a);
                return a = 0 === u.length ? "{}" : n ? "{" + u.join(",") + h + "}" : "{" + u.join(",") + "}",
                n = h,
                a
            }
        };
        return r("", {
            "": e
        })
    }
    ,
    a = {
        '"': '"',
        "\\": "\\",
        "/": "/",
        b: "\b",
        f: "\f",
        n: "\n",
        r: "\r",
        t: "	"
    },
    c = function(e) {
        var t = SyntaxError(e);
        throw t.at = i,
        t.text = o,
        t
    }
    ,
    h = function(e) {
        return e && e !== n && c("Expected '" + e + "' instead of '" + n + "'"),
        n = o.charAt(i),
        i += 1,
        n
    }
    ,
    u = function() {
        var e, t = "";
        for ("-" === n && (t = "-",
        h("-")); n >= "0" && n <= "9"; )
            t += n,
            h();
        if ("." === n)
            for (t += "."; h() && n >= "0" && n <= "9"; )
                t += n;
        if ("e" === n || "E" === n)
            for (t += n,
            h(),
            ("-" === n || "+" === n) && (t += n,
            h()); n >= "0" && n <= "9"; )
                t += n,
                h();
        if (isFinite(e = +t))
            return e;
        c("Bad number")
    }
    ,
    l = function() {
        var e, t, r, i = "";
        if ('"' === n)
            for (; h(); ) {
                if ('"' === n)
                    return h(),
                    i;
                if ("\\" === n)
                    if (h(),
                    "u" === n) {
                        for (t = 0,
                        r = 0; t < 4 && isFinite(e = parseInt(h(), 16)); t += 1)
                            r = 16 * r + e;
                        i += String.fromCharCode(r)
                    } else if ("string" == typeof a[n])
                        i += a[n];
                    else
                        break;
                else
                    i += n
            }
        c("Bad string")
    }
    ,
    p = function() {
        for (; n && n <= " "; )
            h()
    }
    ,
    d = function() {
        switch (n) {
        case "t":
            return h("t"),
            h("r"),
            h("u"),
            h("e"),
            !0;
        case "f":
            return h("f"),
            h("a"),
            h("l"),
            h("s"),
            h("e"),
            !1;
        case "n":
            return h("n"),
            h("u"),
            h("l"),
            h("l"),
            null
        }
        c('Unexpected "' + n + '"')
    }
    ,
    f = function() {
        var e = [];
        if ("[" === n) {
            if (h("["),
            p(),
            "]" === n)
                return h("]"),
                e;
            for (; n; ) {
                if (e.push(s()),
                p(),
                "]" === n)
                    return h("]"),
                    e;
                h(","),
                p()
            }
        }
        c("Bad array")
    }
    ,
    _ = function() {
        var e, t = {};
        if ("{" === n) {
            if (h("{"),
            p(),
            "}" === n)
                return h("}"),
                t;
            for (; n; ) {
                if (e = l(),
                p(),
                h(":"),
                Object.hasOwnProperty.call(t, e) && c('Duplicate key "' + e + '"'),
                t[e] = s(),
                p(),
                "}" === n)
                    return h("}"),
                    t;
                h(","),
                p()
            }
        }
        c("Bad object")
    }
    ,
    s = function() {
        switch (p(),
        n) {
        case "{":
            return _();
        case "[":
            return f();
        case '"':
            return l();
        case "-":
            return u();
        default:
            return n >= "0" && n <= "9" ? u() : d()
        }
    }
    ,
    eo.JSONDecode = function(e) {
        var t;
        return o = e,
        i = 0,
        n = " ",
        t = s(),
        p(),
        n && c("Syntax error"),
        t
    }
    ,
    eo.base64Encode = function(e) {
        var t, r, i, n, o, s, a = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", c = 0, h = 0, u = "", l = [];
        if (!e)
            return e;
        e = eo.utf8Encode(e);
        do
            t = e.charCodeAt(c++),
            r = (s = t << 16 | e.charCodeAt(c++) << 8 | e.charCodeAt(c++)) >> 18 & 63,
            i = s >> 12 & 63,
            n = s >> 6 & 63,
            o = 63 & s,
            l[h++] = a.charAt(r) + a.charAt(i) + a.charAt(n) + a.charAt(o);
        while (c < e.length)switch (u = l.join(""),
        e.length % 3) {
        case 1:
            u = u.slice(0, -2) + "==";
            break;
        case 2:
            u = u.slice(0, -1) + "="
        }
        return u
    }
    ,
    eo.utf8Encode = function(e) {
        e = (e + "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
        var t, r, i, n = "", o = 0;
        for (t = r = 0,
        o = e.length,
        i = 0; i < o; i++) {
            var s = e.charCodeAt(i)
              , a = null;
            s < 128 ? r++ : a = s > 127 && s < 2048 ? String.fromCharCode(s >> 6 | 192, 63 & s | 128) : String.fromCharCode(s >> 12 | 224, s >> 6 & 63 | 128, 63 & s | 128),
            null !== a && (r > t && (n += e.substring(t, r)),
            n += a,
            t = r = i + 1)
        }
        return r > t && (n += e.substring(t, e.length)),
        n
    }
    ,
    eo.UUID = function() {
        try {
            return T.crypto.randomUUID()
        } catch (r) {
            for (var e = Array(36), t = 0; t < 36; t++)
                e[t] = Math.floor(16 * Math.random());
            return e[14] = 4,
            e[19] = e[19] &= -5,
            e[19] = e[19] |= 8,
            e[8] = e[13] = e[18] = e[23] = "-",
            eo.map(e, function(e) {
                return e.toString(16)
            }).join("")
        }
    }
    ;
    var el = ["ahrefsbot", "ahrefssiteaudit", "amazonbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "facebookexternal", "petalbot", "pinterest", "screaming frog", "yahoo! slurp", "yandex", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleweblight", "mediapartners-google", "storebot-google"];
    eo.isBlockedUA = function(e) {
        var t;
        for (e = e.toLowerCase(),
        t = 0; t < el.length; t++)
            if (-1 !== e.indexOf(el[t]))
                return !0;
        return !1
    }
    ,
    eo.HTTPBuildQuery = function(e, t) {
        var r, i, n = [];
        return eo.isUndefined(t) && (t = "&"),
        eo.each(e, function(e, t) {
            r = encodeURIComponent(e.toString()),
            i = encodeURIComponent(t),
            n[n.length] = i + "=" + r
        }),
        n.join(t)
    }
    ,
    eo.getQueryParam = function(e, t) {
        var r = RegExp("[\\?&]" + (t = t.replace(/[[]/g, "\\[").replace(/[\]]/g, "\\]")) + "=([^&#]*)").exec(e);
        if (null === r || r && "string" != typeof r[1] && r[1].length)
            return "";
        var i = r[1];
        try {
            i = decodeURIComponent(i)
        } catch (e) {
            es.error("Skipping decoding for malformed query param: " + i)
        }
        return i.replace(/\+/g, " ")
    }
    ,
    eo.cookie = {
        get: function(e) {
            for (var t = e + "=", r = Y.cookie.split(";"), i = 0; i < r.length; i++) {
                for (var n = r[i]; " " == n.charAt(0); )
                    n = n.substring(1, n.length);
                if (0 === n.indexOf(t))
                    return decodeURIComponent(n.substring(t.length, n.length))
            }
            return null
        },
        parse: function(e) {
            var t;
            try {
                t = eo.JSONDecode(eo.cookie.get(e)) || {}
            } catch (e) {}
            return t
        },
        set_seconds: function(e, t, r, i, n, o, s) {
            var a = ""
              , c = ""
              , h = "";
            if (s)
                a = "; domain=" + s;
            else if (i) {
                var u = eC(Y.location.hostname);
                a = u ? "; domain=." + u : ""
            }
            if (r) {
                var l = new Date;
                l.setTime(l.getTime() + 1e3 * r),
                c = "; expires=" + l.toGMTString()
            }
            o && (n = !0,
            h = "; SameSite=None"),
            n && (h += "; secure"),
            Y.cookie = e + "=" + encodeURIComponent(t) + c + "; path=/" + a + h
        },
        set: function(e, t, r, i, n, o, s) {
            var a = ""
              , c = ""
              , h = "";
            if (s)
                a = "; domain=" + s;
            else if (i) {
                var u = eC(Y.location.hostname);
                a = u ? "; domain=." + u : ""
            }
            if (r) {
                var l = new Date;
                l.setTime(l.getTime() + 24 * r * 36e5),
                c = "; expires=" + l.toGMTString()
            }
            o && (n = !0,
            h = "; SameSite=None"),
            n && (h += "; secure");
            var p = e + "=" + encodeURIComponent(t) + c + "; path=/" + a + h;
            return Y.cookie = p,
            p
        },
        remove: function(e, t, r) {
            eo.cookie.set(e, "", -1, t, !1, !1, r)
        }
    };
    var ep = function(e) {
        var t = !0;
        try {
            var r = "__mplss_" + eE(8);
            e.setItem(r, "xyz"),
            "xyz" !== e.getItem(r) && (t = !1),
            e.removeItem(r)
        } catch (e) {
            t = !1
        }
        return t
    }
      , ed = null
      , ef = function(e, t) {
        return null === ed || t ? ed = ep(e) : ed
    }
      , e_ = null;
    function eg(e, t, r) {
        var i = function(e) {
            es.error(t + " error: " + e)
        };
        return {
            is_supported: function(i) {
                var n = r(e, i);
                return n || es.error(t + " unsupported"),
                n
            },
            error: i,
            get: function(t) {
                try {
                    return e.getItem(t)
                } catch (e) {
                    i(e)
                }
                return null
            },
            parse: function(t) {
                try {
                    return eo.JSONDecode(e.getItem(t)) || {}
                } catch (e) {}
                return null
            },
            set: function(t, r) {
                try {
                    e.setItem(t, r)
                } catch (e) {
                    i(e)
                }
            },
            remove: function(t) {
                try {
                    e.removeItem(t)
                } catch (e) {
                    i(e)
                }
            }
        }
    }
    var em = function() {
        try {
            return T.localStorage
        } catch (e) {
            return null
        }
    };
    eo.localStorage = eg(em(), "localStorage", ef),
    eo.sessionStorage = eg(function() {
        try {
            return T.sessionStorage
        } catch (e) {
            return null
        }
    }(), "sessionStorage", function(e, t) {
        return null === e_ || t ? e_ = ep(e) : e_
    }),
    eo.register_event = function() {
        function e(t) {
            return t && (t.preventDefault = e.preventDefault,
            t.stopPropagation = e.stopPropagation),
            t
        }
        return e.preventDefault = function() {
            this.returnValue = !1
        }
        ,
        e.stopPropagation = function() {
            this.cancelBubble = !0
        }
        ,
        function(t, r, i, n, o) {
            if (!t)
                return void es.error("No valid element provided to register_event");
            if (t.addEventListener && !n)
                t.addEventListener(r, i, !!o);
            else {
                var s, a, c, h = "on" + r, u = t[h];
                t[h] = (s = t,
                a = i,
                c = u,
                function(t) {
                    if (t = t || e(T.event)) {
                        var r, i, n = !0;
                        return eo.isFunction(c) && (r = c(t)),
                        i = a.call(s, t),
                        (!1 === r || !1 === i) && (n = !1),
                        n
                    }
                }
                )
            }
        }
    }();
    var ev = RegExp('^(\\w*)\\[(\\w+)([=~\\|\\^\\$\\*]?)=?"?([^\\]"]*)"?\\]$');
    eo.dom_query = function() {
        function e(e) {
            return e.all ? e.all : e.getElementsByTagName("*")
        }
        var t = /[\t\r\n]/g;
        function r(r) {
            if (!Y.getElementsByTagName)
                return [];
            var i = r.split(" ")
              , n = [Y];
            for (f = 0; f < i.length; f++) {
                if ((u = i[f].replace(/^\s+/, "").replace(/\s+$/, "")).indexOf("#") > -1) {
                    b = (l = u.split("#"))[0];
                    var o = l[1]
                      , s = Y.getElementById(o);
                    if (!s || b && s.nodeName.toLowerCase() != b)
                        return [];
                    n = [s];
                    continue
                }
                if (u.indexOf(".") > -1) {
                    b = (l = u.split("."))[0];
                    var a, c = l[1];
                    for (b || (b = "*"),
                    p = [],
                    d = 0,
                    _ = 0; _ < n.length; _++)
                        for (m = "*" == b ? e(n[_]) : n[_].getElementsByTagName(b),
                        g = 0; g < m.length; g++)
                            p[d++] = m[g];
                    for (_ = 0,
                    n = [],
                    v = 0; _ < p.length; _++)
                        p[_].className && eo.isString(p[_].className) && (a = p[_],
                        (" " + a.className + " ").replace(t, " ").indexOf(" " + c + " ") >= 0) && (n[v++] = p[_]);
                    continue
                }
                var h = u.match(ev);
                if (h) {
                    var u, l, p, d, f, _, g, m, v, y, b = h[1], k = h[2], E = h[3], S = h[4];
                    for (b || (b = "*"),
                    p = [],
                    d = 0,
                    _ = 0; _ < n.length; _++)
                        for (m = "*" == b ? e(n[_]) : n[_].getElementsByTagName(b),
                        g = 0; g < m.length; g++)
                            p[d++] = m[g];
                    switch (n = [],
                    v = 0,
                    E) {
                    case "=":
                        y = function(e) {
                            return e.getAttribute(k) == S
                        }
                        ;
                        break;
                    case "~":
                        y = function(e) {
                            return e.getAttribute(k).match(RegExp("\\b" + S + "\\b"))
                        }
                        ;
                        break;
                    case "|":
                        y = function(e) {
                            return e.getAttribute(k).match(RegExp("^" + S + "-?"))
                        }
                        ;
                        break;
                    case "^":
                        y = function(e) {
                            return 0 === e.getAttribute(k).indexOf(S)
                        }
                        ;
                        break;
                    case "$":
                        y = function(e) {
                            return e.getAttribute(k).lastIndexOf(S) == e.getAttribute(k).length - S.length
                        }
                        ;
                        break;
                    case "*":
                        y = function(e) {
                            return e.getAttribute(k).indexOf(S) > -1
                        }
                        ;
                        break;
                    default:
                        y = function(e) {
                            return e.getAttribute(k)
                        }
                    }
                    for (_ = 0,
                    n = [],
                    v = 0; _ < p.length; _++)
                        y(p[_]) && (n[v++] = p[_]);
                    continue
                }
                for (b = u,
                p = [],
                d = 0,
                _ = 0; _ < n.length; _++)
                    for (m = n[_].getElementsByTagName(b),
                    g = 0; g < m.length; g++)
                        p[d++] = m[g];
                n = p
            }
            return n
        }
        return function(e) {
            return eo.isElement(e) ? [e] : eo.isObject(e) && !eo.isUndefined(e.length) ? e : r.call(this, e)
        }
    }();
    var ey = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id", "utm_source_platform", "utm_campaign_id", "utm_creative_format", "utm_marketing_tactic"]
      , eb = ["dclid", "fbclid", "gclid", "ko_click_id", "li_fat_id", "msclkid", "sccid", "ttclid", "twclid", "wbraid"];
    eo.info = {
        campaignParams: function(e) {
            var t = ""
              , r = {};
            return eo.each(ey, function(i) {
                (t = eo.getQueryParam(Y.URL, i)).length ? r[i] = t : void 0 !== e && (r[i] = e)
            }),
            r
        },
        clickParams: function() {
            var e = ""
              , t = {};
            return eo.each(eb, function(r) {
                (e = eo.getQueryParam(Y.URL, r)).length && (t[r] = e)
            }),
            t
        },
        marketingParams: function() {
            return eo.extend(eo.info.campaignParams(), eo.info.clickParams())
        },
        searchEngine: function(e) {
            return 0 === e.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === e.search("https?://(.*)bing.com") ? "bing" : 0 === e.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === e.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null
        },
        searchInfo: function(e) {
            var t = eo.info.searchEngine(e)
              , r = {};
            if (null !== t) {
                r.$search_engine = t;
                var i = eo.getQueryParam(e, "yahoo" != t ? "q" : "p");
                i.length && (r.mp_keyword = i)
            }
            return r
        },
        browser: function(e, t, r) {
            if (t = t || "",
            r || eo.includes(e, " OPR/"))
                return eo.includes(e, "Mini") ? "Opera Mini" : "Opera";
            if (/(BlackBerry|PlayBook|BB10)/i.test(e))
                return "BlackBerry";
            if (eo.includes(e, "IEMobile") || eo.includes(e, "WPDesktop"))
                return "Internet Explorer Mobile";
            if (eo.includes(e, "SamsungBrowser/"))
                return "Samsung Internet";
            if (eo.includes(e, "Edge") || eo.includes(e, "Edg/"))
                return "Microsoft Edge";
            else if (eo.includes(e, "FBIOS"))
                return "Facebook Mobile";
            else if (eo.includes(e, "Whale/"))
                return "Whale Browser";
            else if (eo.includes(e, "Chrome"))
                return "Chrome";
            else if (eo.includes(e, "CriOS"))
                return "Chrome iOS";
            else if (eo.includes(e, "UCWEB") || eo.includes(e, "UCBrowser"))
                return "UC Browser";
            else if (eo.includes(e, "FxiOS"))
                return "Firefox iOS";
            else if (eo.includes(t, "Apple"))
                return eo.includes(e, "Mobile") ? "Mobile Safari" : "Safari";
            else if (eo.includes(e, "Android"))
                return "Android Mobile";
            else if (eo.includes(e, "Konqueror"))
                return "Konqueror";
            else if (eo.includes(e, "Firefox"))
                return "Firefox";
            else if (eo.includes(e, "MSIE") || eo.includes(e, "Trident/"))
                return "Internet Explorer";
            else if (eo.includes(e, "Gecko"))
                return "Mozilla";
            else
                return ""
        },
        browserVersion: function(e, t, r) {
            var i = {
                "Internet Explorer Mobile": /rv:(\d+(\.\d+)?)/,
                "Microsoft Edge": /Edge?\/(\d+(\.\d+)?)/,
                Chrome: /Chrome\/(\d+(\.\d+)?)/,
                "Chrome iOS": /CriOS\/(\d+(\.\d+)?)/,
                "UC Browser": /(UCBrowser|UCWEB)\/(\d+(\.\d+)?)/,
                Safari: /Version\/(\d+(\.\d+)?)/,
                "Mobile Safari": /Version\/(\d+(\.\d+)?)/,
                Opera: /(Opera|OPR)\/(\d+(\.\d+)?)/,
                Firefox: /Firefox\/(\d+(\.\d+)?)/,
                "Firefox iOS": /FxiOS\/(\d+(\.\d+)?)/,
                Konqueror: /Konqueror:(\d+(\.\d+)?)/,
                BlackBerry: /BlackBerry (\d+(\.\d+)?)/,
                "Android Mobile": /android\s(\d+(\.\d+)?)/,
                "Samsung Internet": /SamsungBrowser\/(\d+(\.\d+)?)/,
                "Internet Explorer": /(rv:|MSIE )(\d+(\.\d+)?)/,
                Mozilla: /rv:(\d+(\.\d+)?)/,
                "Whale Browser": /Whale\/(\d+(\.\d+)?)/
            }[eo.info.browser(e, t, r)];
            if (void 0 === i)
                return null;
            var n = e.match(i);
            return n ? parseFloat(n[n.length - 2]) : null
        },
        os: function() {
            if (/Windows/i.test(J))
                return /Phone/.test(J) || /WPDesktop/.test(J) ? "Windows Phone" : "Windows";
            if (/(iPhone|iPad|iPod)/.test(J))
                return "iOS";
            if (/Android/.test(J))
                return "Android";
            if (/(BlackBerry|PlayBook|BB10)/i.test(J))
                return "BlackBerry";
            if (/Mac/i.test(J))
                return "Mac OS X";
            else if (/Linux/.test(J))
                return "Linux";
            else if (/CrOS/.test(J))
                return "Chrome OS";
            else
                return ""
        },
        device: function(e) {
            if (/Windows Phone/i.test(e) || /WPDesktop/.test(e))
                return "Windows Phone";
            if (/iPad/.test(e))
                return "iPad";
            if (/iPod/.test(e))
                return "iPod Touch";
            if (/iPhone/.test(e))
                return "iPhone";
            if (/(BlackBerry|PlayBook|BB10)/i.test(e))
                return "BlackBerry";
            else if (/Android/.test(e))
                return "Android";
            else
                return ""
        },
        referringDomain: function(e) {
            var t = e.split("/");
            return t.length >= 3 ? t[2] : ""
        },
        currentUrl: function() {
            return T.location.href
        },
        properties: function(e) {
            return "object" != typeof e && (e = {}),
            eo.extend(eo.strip_empty_properties({
                $os: eo.info.os(),
                $browser: eo.info.browser(J, W.vendor, X),
                $referrer: Y.referrer,
                $referring_domain: eo.info.referringDomain(Y.referrer),
                $device: eo.info.device(J)
            }), {
                $current_url: eo.info.currentUrl(),
                $browser_version: eo.info.browserVersion(J, W.vendor, X),
                $screen_height: Q.height,
                $screen_width: Q.width,
                mp_lib: "web",
                $lib_version: y.LIB_VERSION,
                $insert_id: eE(),
                time: eo.timestamp() / 1e3
            }, eo.strip_empty_properties(e))
        },
        people_properties: function() {
            return eo.extend(eo.strip_empty_properties({
                $os: eo.info.os(),
                $browser: eo.info.browser(J, W.vendor, X)
            }), {
                $browser_version: eo.info.browserVersion(J, W.vendor, X)
            })
        },
        mpPageViewProperties: function() {
            return eo.strip_empty_properties({
                current_page_title: Y.title,
                current_domain: T.location.hostname,
                current_url_path: T.location.pathname,
                current_url_protocol: T.location.protocol,
                current_url_search: T.location.search
            })
        }
    };
    var ek = function(e, t) {
        var r = null
          , i = [];
        return function(n) {
            var o = this;
            return i.push(n),
            r || (r = new g(function(n) {
                setTimeout(function() {
                    var t = e.apply(o, [i]);
                    r = null,
                    i = [],
                    n(t)
                }, t)
            }
            )),
            r
        }
    }
      , eE = function(e) {
        var t = Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10);
        return e ? t.substring(0, e) : t
    }
      , eS = function() {
        return "00-" + eo.UUID().replace(/-/g, "") + "-" + eo.UUID().replace(/-/g, "").substring(0, 16) + "-01"
    }
      , eT = /[a-z0-9][a-z0-9-]*\.[a-z]+$/i
      , ew = /[a-z0-9][a-z0-9-]+\.[a-z.]{2,6}$/i
      , eC = function(e) {
        var t = ew
          , r = e.split(".")
          , i = r[r.length - 1];
        (i.length > 4 || "com" === i || "org" === i) && (t = eT);
        var n = e.match(t);
        return n ? n[0] : ""
    }
      , eP = function() {
        var e = T.navigator.onLine;
        return eo.isUndefined(e) || e
    }
      , eI = function() {}
      , eB = function(e, t) {
        for (var r = !1, i = 0; i < t.length; i++)
            if (e.match(t[i])) {
                r = !0;
                break
            }
        return r
    }
      , ex = null
      , eH = null;
    "u" > typeof JSON && (ex = JSON.stringify,
    eH = JSON.parse),
    ex = ex || eo.JSONEncode,
    eH = eH || eo.JSONDecode,
    eo.info = eo.info,
    eo.info.browser = eo.info.browser,
    eo.info.browserVersion = eo.info.browserVersion,
    eo.info.device = eo.info.device,
    eo.info.properties = eo.info.properties,
    eo.isBlockedUA = eo.isBlockedUA,
    eo.isEmptyObject = eo.isEmptyObject,
    eo.isObject = eo.isObject,
    eo.JSONDecode = eo.JSONDecode,
    eo.JSONEncode = eo.JSONEncode,
    eo.toArray = eo.toArray,
    eo.NPO = D;
    var eA = "change"
      , eO = "click"
      , eM = "hashchange"
      , eL = "load"
      , eN = "mp_locationchange"
      , eR = "popstate"
      , eF = "scrollend"
      , eD = "scroll"
      , eU = "submit"
      , eq = "visibilitychange"
      , e$ = ["clientX", "clientY", "offsetX", "offsetY", "pageX", "pageY", "screenX", "screenY", "x", "y"]
      , ej = ["mp-include"]
      , eG = ["mp-no-track"]
      , eV = eG.concat(["mp-sensitive"])
      , ez = ["aria-label", "aria-labelledby", "aria-describedby", "href", "name", "role", "title", "type"]
      , eK = {
        button: !0,
        checkbox: !0,
        combobox: !0,
        grid: !0,
        link: !0,
        listbox: !0,
        menu: !0,
        menubar: !0,
        menuitem: !0,
        menuitemcheckbox: !0,
        menuitemradio: !0,
        navigation: !0,
        option: !0,
        radio: !0,
        radiogroup: !0,
        searchbox: !0,
        slider: !0,
        spinbutton: !0,
        switch: !0,
        tab: !0,
        tablist: !0,
        textbox: !0,
        tree: !0,
        treegrid: !0,
        treeitem: !0
    }
      , eW = {
        base: !0,
        head: !0,
        html: !0,
        link: !0,
        meta: !0,
        script: !0,
        style: !0,
        title: !0,
        br: !0,
        hr: !0,
        wbr: !0,
        noscript: !0,
        picture: !0,
        source: !0,
        template: !0,
        track: !0
    }
      , eY = {
        article: !0,
        div: !0,
        h1: !0,
        h2: !0,
        h3: !0,
        h4: !0,
        h5: !0,
        h6: !0,
        p: !0,
        section: !0,
        span: !0
    }
      , eX = ["onclick", "onmousedown", "onmouseup", "onpointerdown", "onpointerup", "ontouchend", "ontouchstart"]
      , eQ = ec("autocapture");
    function eJ(e) {
        for (var t = {}, r = eZ(e).split(" "), i = 0; i < r.length; i++) {
            var n = r[i];
            n && (t[n] = !0)
        }
        return t
    }
    function eZ(e) {
        switch (typeof e.className) {
        case "string":
            return e.className;
        case "object":
            return e.className.baseVal || e.getAttribute("class") || "";
        default:
            return ""
        }
    }
    function e0(e, t, r, i, n, o) {
        var s = {
            $classes: eZ(e).split(" "),
            $tag_name: e.tagName.toLowerCase()
        }
          , a = e.id;
        a && (s.$id = a),
        e9(e, t, n, o) && eo.each(ez.concat(i), function(t) {
            if (e.hasAttribute(t) && !r[t]) {
                var i = e.getAttribute(t);
                e8(i) && (s["$attr-" + t] = i)
            }
        });
        for (var c = 1, h = 1, u = e; u = function(e) {
            if (e.previousElementSibling)
                return e.previousElementSibling;
            do
                e = e.previousSibling;
            while (e && !e5(e))return e
        }(u); )
            c++,
            u.tagName === e.tagName && h++;
        return s.$nth_child = c,
        s.$nth_of_type = h,
        s
    }
    function e1(e, t, r, i) {
        var n = "";
        return e9(e, t, r, i) && e.childNodes && e.childNodes.length && eo.each(e.childNodes, function(e) {
            e4(e) && e.textContent && (n += eo.trim(e.textContent).split(/(\s+)/).filter(e8).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255))
        }),
        eo.trim(n)
    }
    function e2(e, t, r, i) {
        if (r)
            try {
                if (!r(e, t))
                    return !1
            } catch (e) {
                return eQ.critical("Error while checking element in allowElementCallback", e),
                !1
            }
        if (!i.length)
            return !0;
        for (var n = 0; n < i.length; n++) {
            var o = i[n];
            try {
                if (e.matches(o))
                    return !0
            } catch (e) {
                eQ.critical("Error while checking selector: " + o, e)
            }
        }
        return !1
    }
    function e3(e, t, r, i) {
        if (r)
            try {
                if (r(e, t))
                    return !0
            } catch (e) {
                return eQ.critical("Error while checking element in blockElementCallback", e),
                !0
            }
        if (i && i.length)
            for (n = 0; n < i.length; n++) {
                var n, o = i[n];
                try {
                    if (e.matches(o))
                        return !0
                } catch (e) {
                    eQ.critical("Error while checking selector: " + o, e)
                }
            }
        var s = eJ(e);
        for (n = 0; n < eG.length; n++)
            if (s[eG[n]])
                return !0;
        return !1
    }
    function e5(e) {
        return e && 1 === e.nodeType
    }
    function e6(e, t) {
        return e && e.tagName && e.tagName.toLowerCase() === t.toLowerCase()
    }
    function e4(e) {
        return e && 3 === e.nodeType
    }
    function e9(e, t, r, i) {
        if (!e2(e, t, r, i))
            return !1;
        for (var n, o, s, a = e; a.parentNode && !e6(a, "body"); a = a.parentNode) {
            var c = eJ(a);
            for (s = 0; s < eV.length; s++)
                if (c[eV[s]])
                    return !1
        }
        var h = eJ(e);
        for (s = 0; s < ej.length; s++)
            if (h[ej[s]])
                return !0;
        if (e6(e, "input") || e6(e, "select") || e6(e, "textarea") || "true" === e.getAttribute("contenteditable"))
            return !1;
        var u = e.type || "";
        if ("string" == typeof u)
            switch (u.toLowerCase()) {
            case "hidden":
            case "password":
                return !1
            }
        return !("string" == typeof (o = ((n = e).name || n.id || "").toString().toLowerCase()) && /^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(o.replace(/[^a-zA-Z0-9]/g, "")))
    }
    function e8(e) {
        if (null === e || eo.isUndefined(e))
            return !1;
        if ("string" == typeof e && (e = eo.trim(e),
        /^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$/.test((e || "").replace(/[- ]/g, "")) || /(^\d{3}-?\d{2}-?\d{4}$)/.test(e)))
            return !1;
        return !0
    }
    function e7(e) {
        var t = "onscrollend"in T
          , r = eh(e)
          , i = eF;
        if (!t) {
            var n = null;
            r = eh(function() {
                clearTimeout(n),
                n = setTimeout(e, 100)
            }),
            i = eD
        }
        return {
            listener: r,
            eventType: i
        }
    }
    function te(e) {
        var t, r = e.tagName.toLowerCase();
        return !!("button" === r || "input" === r || "select" === r || "textarea" === r || "details" === r || "dialog" === r || e.isContentEditable || e.onclick || e.onmousedown || e.onmouseup || e.ontouchstart || e.ontouchend || function(e) {
            for (var t = 0; t < eX.length; t++)
                if (e.hasAttribute(eX[t]))
                    return !0;
            return !1
        }(e)) || !!((t = e.getAttribute("role")) && eK[t.trim().split(/\s+/)[0].toLowerCase()] || "a" === r && e.hasAttribute("href") || e.hasAttribute("tabindex"))
    }
    function tt(e) {
        if (!e || !e.tagName)
            return !0;
        var t = e.tagName.toLowerCase();
        if (eW[t])
            return !0;
        if (te(e))
            return !1;
        for (var r = e.parentElement, i = 0; r && i < 5; ) {
            if (te(r))
                return !1;
            if (r.getRootNode && r.getRootNode() !== Y) {
                var n = r.getRootNode();
                if (n.host && te(n.host))
                    return !1
            }
            r = r.parentElement,
            i++
        }
        return !!eY[t]
    }
    function tr(e) {
        return "composedPath"in e ? e.composedPath() : []
    }
    function ti(e) {
        var t = tr(e);
        return t && t.length > 0 ? t[0] : e.target || e.srcElement
    }
    function tn() {
        this.clicks = []
    }
    function to(e, t) {
        this.changeCallback = e || function() {}
        ,
        this.observerConfig = t,
        this.observedShadowRoots = null,
        this.shadowObservers = []
    }
    tn.prototype.isRageClick = function(e, t) {
        var r = (t = t || {}).threshold_px || 30
          , i = t.timeout_ms || 1e3
          , n = t.click_count || 4;
        if (t.interactive_elements_only) {
            var o = ti(e);
            if (!o || tt(o))
                return !1
        }
        var s = Date.now()
          , a = e.pageX
          , c = e.pageY
          , h = this.clicks[this.clicks.length - 1];
        if (h && s - h.timestamp < i && Math.sqrt(Math.pow(a - h.x, 2) + Math.pow(c - h.y, 2)) < r) {
            if (this.clicks.push({
                x: a,
                y: c,
                timestamp: s
            }),
            this.clicks.length >= n)
                return this.clicks = [],
                !0
        } else
            this.clicks = [{
                x: a,
                y: c,
                timestamp: s
            }];
        return !1
    }
    ,
    to.prototype.getEventTarget = function(e) {
        if (this.observedShadowRoots)
            return ti(e)
    }
    ,
    to.prototype.observeFromEvent = function(e) {
        if (this.observedShadowRoots)
            for (var t = tr(e), r = 0; r < t.length; r++) {
                var i = t[r];
                i && i.shadowRoot && this.observeShadowRoot(i.shadowRoot)
            }
    }
    ,
    to.prototype.observeShadowRoot = function(e) {
        if (!(!this.observedShadowRoots || this.observedShadowRoots.has(e))) {
            var t = this;
            try {
                this.observedShadowRoots.add(e);
                var r = new window.MutationObserver(function() {
                    t.changeCallback()
                }
                );
                r.observe(e, this.observerConfig),
                this.shadowObservers.push(r)
            } catch (e) {
                eQ.critical("Error while observing shadow root", e)
            }
        }
    }
    ,
    to.prototype.start = function() {
        if (!this.observedShadowRoots) {
            if (!("u" > typeof WeakSet))
                return void eQ.critical("Shadow DOM observation unavailable: WeakSet not supported");
            this.observedShadowRoots = new WeakSet
        }
    }
    ,
    to.prototype.stop = function() {
        if (this.observedShadowRoots) {
            for (var e = 0; e < this.shadowObservers.length; e++)
                try {
                    this.shadowObservers[e].disconnect()
                } catch (e) {
                    eQ.critical("Error while disconnecting shadow DOM observer", e)
                }
            this.shadowObservers = [],
            this.observedShadowRoots = null
        }
    }
    ;
    var ts = [eA, "input", eU, "select", "toggle"]
      , ta = [eF]
      , tc = [eM]
      , th = {
        characterData: !0,
        childList: !0,
        subtree: !0,
        attributes: !0,
        attributeFilter: ["style", "class", "hidden", "checked", "selected", "value", "display", "visibility"]
    };
    function tu(e) {
        this.eventListeners = [],
        this.mutationObserver = null,
        this.shadowDOMObserver = null,
        this.isTracking = !1,
        this.lastChangeEventTimestamp = 0,
        this.pendingClicks = [],
        this.onDeadClickCallback = e,
        this.processingActive = !1,
        this.processingTimeout = null
    }
    tu.prototype.addClick = function(e) {
        var t = this.shadowDOMObserver && this.shadowDOMObserver.getEventTarget(e);
        return t || (t = e.target || e.srcElement),
        !(!t || tt(t)) && (this.shadowDOMObserver && this.shadowDOMObserver.observeFromEvent(e),
        this.pendingClicks.push({
            element: t,
            event: e,
            timestamp: Date.now()
        }),
        !0)
    }
    ,
    tu.prototype.trackClick = function(e, t) {
        if (!this.isTracking)
            return !1;
        var r = this.addClick(e);
        return r && this.triggerProcessing(t),
        r
    }
    ,
    tu.prototype.getDeadClicks = function(e) {
        if (0 === this.pendingClicks.length)
            return [];
        var t = e.timeout_ms
          , r = Date.now()
          , i = this.pendingClicks.slice();
        this.pendingClicks = [];
        for (var n = [], o = 0; o < i.length; o++) {
            var s = i[o];
            r - s.timestamp >= t ? this.hasChangesAfter(s.timestamp) || n.push(s) : this.pendingClicks.push(s)
        }
        return n
    }
    ,
    tu.prototype.hasChangesAfter = function(e) {
        return this.lastChangeEventTimestamp >= e - 100
    }
    ,
    tu.prototype.recordChangeEvent = function() {
        this.lastChangeEventTimestamp = Date.now()
    }
    ,
    tu.prototype.triggerProcessing = function(e) {
        this.processingActive || (this.processingActive = !0,
        this.processRecursively(e))
    }
    ,
    tu.prototype.processRecursively = function(e) {
        if (!this.isTracking || !this.onDeadClickCallback) {
            this.processingActive = !1;
            return
        }
        var t = e.timeout_ms
          , r = this;
        this.processingTimeout = setTimeout(function() {
            if (r.processingActive) {
                for (var t = r.getDeadClicks(e), i = 0; i < t.length; i++)
                    r.onDeadClickCallback(t[i].event);
                r.pendingClicks.length > 0 ? r.processRecursively(e) : r.processingActive = !1
            }
        }, t)
    }
    ,
    tu.prototype.startTracking = function() {
        if (!this.isTracking) {
            this.isTracking = !0;
            var e = this;
            ts.forEach(function(t) {
                var r = function() {
                    e.recordChangeEvent()
                };
                document.addEventListener(t, r, {
                    capture: !0,
                    passive: !0
                }),
                e.eventListeners.push({
                    target: document,
                    event: t,
                    handler: r,
                    options: {
                        capture: !0,
                        passive: !0
                    }
                })
            }),
            tc.forEach(function(t) {
                var r = function() {
                    e.recordChangeEvent()
                };
                window.addEventListener(t, r),
                e.eventListeners.push({
                    target: window,
                    event: t,
                    handler: r
                })
            }),
            ta.forEach(function(t) {
                var r = function() {
                    e.recordChangeEvent()
                };
                window.addEventListener(t, r, {
                    passive: !0
                }),
                e.eventListeners.push({
                    target: window,
                    event: t,
                    handler: r,
                    options: {
                        passive: !0
                    }
                })
            });
            var t = function() {
                e.recordChangeEvent()
            };
            if (document.addEventListener("selectionchange", t),
            e.eventListeners.push({
                target: document,
                event: "selectionchange",
                handler: t
            }),
            window.MutationObserver)
                try {
                    this.mutationObserver = new window.MutationObserver(function() {
                        e.recordChangeEvent()
                    }
                    ),
                    this.mutationObserver.observe(document.body || document.documentElement, th)
                } catch (e) {
                    eQ.critical("Error while setting up mutation observer", e)
                }
            if (window.customElements)
                try {
                    this.shadowDOMObserver = new to(function() {
                        e.recordChangeEvent()
                    }
                    ,th),
                    this.shadowDOMObserver.start()
                } catch (e) {
                    eQ.critical("Error while setting up shadow DOM observer", e),
                    this.shadowDOMObserver = null
                }
        }
    }
    ,
    tu.prototype.stopTracking = function() {
        if (this.isTracking) {
            this.isTracking = !1,
            this.pendingClicks = [],
            this.lastChangeEventTimestamp = 0,
            this.processingActive = !1,
            this.processingTimeout && (clearTimeout(this.processingTimeout),
            this.processingTimeout = null);
            for (var e = 0; e < this.eventListeners.length; e++) {
                var t = this.eventListeners[e];
                try {
                    t.target.removeEventListener(t.event, t.handler, t.options)
                } catch (e) {
                    eQ.critical("Error while removing event listener", e)
                }
            }
            if (this.eventListeners = [],
            this.mutationObserver) {
                try {
                    this.mutationObserver.disconnect()
                } catch (e) {
                    eQ.critical("Error while disconnecting mutation observer", e)
                }
                this.mutationObserver = null
            }
            if (this.shadowDOMObserver) {
                try {
                    this.shadowDOMObserver.stop()
                } catch (e) {
                    eQ.critical("Error while stopping shadow DOM observer", e)
                }
                this.shadowDOMObserver = null
            }
        }
    }
    ;
    var tl = "autocapture"
      , tp = "full-url"
      , td = "allow_selectors"
      , tf = "allow_url_regexes"
      , t_ = "block_attrs"
      , tg = "block_element_callback"
      , tm = "block_selectors"
      , tv = "block_url_regexes"
      , ty = "capture_extra_attrs"
      , tb = "capture_text_content"
      , tk = "scroll_capture_all"
      , tE = "scroll_depth_percent_checkpoints"
      , tS = "click"
      , tT = "dead_click"
      , tw = "input"
      , tC = "pageview"
      , tP = "rage_click"
      , tI = "scroll"
      , tB = "page_leave"
      , tx = "submit"
      , tH = {};
    tH[td] = [],
    tH[tf] = [],
    tH[t_] = [],
    tH[tg] = null,
    tH[tm] = [],
    tH[tv] = [],
    tH[ty] = [],
    tH[tb] = !1,
    tH[tk] = !1,
    tH[tE] = [25, 50, 75, 100],
    tH[tS] = !0,
    tH[tT] = !0,
    tH[tw] = !0,
    tH[tC] = tp,
    tH[tP] = !0,
    tH[tI] = !0,
    tH[tB] = !1,
    tH[tx] = !0;
    var tA = {
        $mp_autocapture: !0
    }
      , tO = "$mp_click"
      , tM = "$mp_dead_click"
      , tL = "$mp_rage_click"
      , tN = function(e) {
        this.mp = e,
        this.maxScrollViewDepth = 0,
        this.hasTrackedScrollSession = !1,
        this.previousScrollHeight = 0
    };
    tN.prototype.init = function() {
        !function() {
            try {
                return !!Y.createElement("div").matches
            } catch (e) {
                return !1
            }
        }() ? eQ.critical("Autocapture unavailable: missing required DOM APIs") : (this.initPageListeners(),
        this.initPageviewTracking(),
        this.initClickTracking(),
        this.initDeadClickTracking(),
        this.initInputTracking(),
        this.initScrollTracking(),
        this.initSubmitTracking(),
        this.initRageClickTracking(),
        this.initPageLeaveTracking())
    }
    ,
    tN.prototype.getFullConfig = function() {
        var e = this.mp.get_config(tl);
        return e ? eo.isObject(e) ? eo.extend({}, tH, e) : tH : {}
    }
    ,
    tN.prototype.getConfig = function(e) {
        return this.getFullConfig()[e]
    }
    ,
    tN.prototype.currentUrlBlocked = function() {
        var e = eo.info.currentUrl()
          , t = this.getConfig(tf) || [];
        if (t.length)
            try {
                return !eB(e, t)
            } catch (e) {
                return eQ.critical("Error while checking block URL regexes: ", e),
                !0
            }
        var r = this.getConfig(tv) || [];
        if (!r || !r.length)
            return !1;
        try {
            return eB(e, r)
        } catch (e) {
            return eQ.critical("Error while checking block URL regexes: ", e),
            !0
        }
    }
    ,
    tN.prototype.pageviewTrackingConfig = function() {
        return this.mp.get_config(tl) ? this.getConfig(tC) : this.mp.get_config("track_pageview")
    }
    ,
    tN.prototype.trackDomEvent = function(e, t) {
        if (!this.currentUrlBlocked()) {
            var r = this.mp.is_recording_heatmap_data() && (t === tO && !this.getConfig(tS) || t === tL && !this._getClickTrackingConfig(tP) || t === tM && !this._getClickTrackingConfig(tT))
              , i = function(e, t) {
                var r = t.allowElementCallback
                  , i = t.allowSelectors || []
                  , n = t.blockAttrs || []
                  , o = t.blockElementCallback
                  , s = t.blockSelectors || []
                  , a = t.captureTextContent || !1
                  , c = t.captureExtraAttrs || []
                  , h = t.capturedForHeatMap || !1
                  , u = {};
                eo.each(n, function(e) {
                    u[e] = !0
                });
                var l = null
                  , p = void 0 === e.target ? e.srcElement : e.target;
                if (e4(p) && (p = p.parentNode),
                function(e, t) {
                    if (!e || e6(e, "html") || !e5(e))
                        return !1;
                    switch (e.tagName.toLowerCase()) {
                    case "form":
                        return t.type === eU;
                    case "input":
                        if (-1 === ["button", "submit"].indexOf(e.getAttribute("type")))
                            return t.type === eA;
                        return t.type === eO;
                    case "select":
                    case "textarea":
                        return t.type === eA;
                    default:
                        return t.type === eO
                    }
                }(p, e) && e2(p, e, r, i) && !e3(p, e, o, s)) {
                    for (var d = [p], f = p; f.parentNode && !e6(f, "body"); )
                        d.push(f.parentNode),
                        f = f.parentNode;
                    var _, g = [], m = !1;
                    if (eo.each(d, function(t) {
                        var n = e9(t, e, r, i);
                        u.href || "a" !== t.tagName.toLowerCase() || (_ = t.getAttribute("href"),
                        _ = n && e8(_) && _),
                        e3(t, e, o, s) && (m = !0),
                        g.push(e0(t, e, u, c, r, i))
                    }, this),
                    !m) {
                        var v = Y.documentElement;
                        if (l = {
                            $event_type: e.type,
                            $host: T.location.host,
                            $pathname: T.location.pathname,
                            $elements: g,
                            $el_attr__href: _,
                            $viewportHeight: Math.max(v.clientHeight, T.innerHeight || 0),
                            $viewportWidth: Math.max(v.clientWidth, T.innerWidth || 0),
                            $pageHeight: Y.body.offsetHeight || 0,
                            $pageWidth: Y.body.offsetWidth || 0
                        },
                        eo.each(c, function(e) {
                            if (!u[e] && p.hasAttribute(e)) {
                                var t = p.getAttribute(e);
                                e8(t) && (l["$el_attr__" + e] = t)
                            }
                        }),
                        a && (y = e1(p, e, r, i)) && y.length && (l.$el_text = y),
                        e.type === eO && (eo.each(e$, function(t) {
                            t in e && (l["$" + t] = e[t])
                        }),
                        h && (l.$captured_for_heatmap = !0),
                        p = function(e) {
                            for (var t = e.target, r = e.composedPath(), i = 0; i < r.length; i++) {
                                var n = r[i];
                                if (e6(n, "a") || e6(n, "button") || e6(n, "input") || e6(n, "select") || n.getAttribute && "button" === n.getAttribute("role")) {
                                    t = n;
                                    break
                                }
                                if (n === t)
                                    break
                            }
                            return t
                        }(e)),
                        a) {
                            var y = e1(p, e, r, i);
                            y && y.length && (l.$el_text = y)
                        }
                        if (p) {
                            if (!e2(p, e, r, i) || e3(p, e, o, s))
                                return null;
                            var b = e0(p, e, u, c, r, i);
                            l.$target = b,
                            l.$el_classes = b.$classes,
                            eo.extend(l, eo.strip_empty_properties({
                                $el_id: b.$id,
                                $el_tag_name: b.$tag_name
                            }))
                        }
                    }
                }
                return l
            }(e, {
                allowElementCallback: this.getConfig("allow_element_callback"),
                allowSelectors: this.getConfig(td),
                blockAttrs: this.getConfig(t_),
                blockElementCallback: this.getConfig(tg),
                blockSelectors: this.getConfig(tm),
                captureExtraAttrs: this.getConfig(ty),
                captureTextContent: this.getConfig(tb),
                capturedForHeatMap: r
            });
            i && (eo.extend(i, tA),
            this.mp.track(t, i))
        }
    }
    ,
    tN.prototype.initPageListeners = function() {
        if (T.removeEventListener(eR, this.listenerPopstate),
        T.removeEventListener(eM, this.listenerHashchange),
        this.pageviewTrackingConfig() || this.getConfig(tB) || this.mp.get_config("record_heatmap_data")) {
            this.listenerPopstate = function() {
                T.dispatchEvent(new Event(eN))
            }
            ,
            this.listenerHashchange = function() {
                T.dispatchEvent(new Event(eN))
            }
            ,
            T.addEventListener(eR, this.listenerPopstate),
            T.addEventListener(eM, this.listenerHashchange);
            var e = T.history.pushState;
            "function" == typeof e && (T.history.pushState = function(t, r, i) {
                e.call(T.history, t, r, i),
                T.dispatchEvent(new Event(eN))
            }
            );
            var t = T.history.replaceState;
            "function" == typeof t && (T.history.replaceState = function(e, r, i) {
                t.call(T.history, e, r, i),
                T.dispatchEvent(new Event(eN))
            }
            )
        }
    }
    ,
    tN.prototype._getClickTrackingConfig = function(e) {
        var t = this.getConfig(e);
        return t ? !0 === t ? {} : "object" == typeof t ? t : {} : null
    }
    ,
    tN.prototype._trackPageLeave = function(e, t, r) {
        if (!this.hasTrackedScrollSession && (this.getConfig(tB) || this.mp.is_recording_heatmap_data())) {
            this.hasTrackedScrollSession = !0;
            var i = Math.max(Y.documentElement.clientHeight, T.innerHeight || 0)
              , n = Math.round(Math.max(this.maxScrollViewDepth - i, 0) / (r - i) * 100)
              , o = Math.round(i / r * 100);
            r <= i && (n = 100,
            o = 100);
            var s = eo.extend({
                $max_scroll_view_depth: this.maxScrollViewDepth,
                $max_scroll_percentage: n,
                $fold_line_percentage: o,
                $scroll_height: r,
                $event_type: e.type,
                $current_url: t || eo.info.currentUrl(),
                $viewportHeight: i,
                $viewportWidth: Math.max(Y.documentElement.clientWidth, T.innerWidth || 0),
                $captured_for_heatmap: this.mp.is_recording_heatmap_data()
            }, tA);
            this.mp.track("$mp_page_leave", s, {
                transport: "sendBeacon"
            })
        }
    }
    ,
    tN.prototype._initScrollDepthTracking = function() {
        if (T.removeEventListener(eD, this.listenerScrollDepth),
        T.removeEventListener(eF, this.listenerScrollDepth),
        this.mp.get_config("record_heatmap_data")) {
            eQ.log("Initializing scroll depth tracking"),
            this.maxScrollViewDepth = Math.max(Y.documentElement.clientHeight, T.innerHeight || 0);
            var e = e7((function() {
                if (!this.currentUrlBlocked()) {
                    var e = Math.max(Y.documentElement.clientHeight, T.innerHeight || 0) + T.scrollY;
                    e > this.maxScrollViewDepth && (this.maxScrollViewDepth = e),
                    this.previousScrollHeight = Y.body.scrollHeight
                }
            }
            ).bind(this));
            this.listenerScrollDepth = e.listener,
            T.addEventListener(e.eventType, this.listenerScrollDepth)
        }
    }
    ,
    tN.prototype.initClickTracking = function() {
        T.removeEventListener(eO, this.listenerClick),
        (this.getConfig(tS) || this.mp.get_config("record_heatmap_data")) && (eQ.log("Initializing click tracking"),
        this.listenerClick = (function(e) {
            (this.getConfig(tS) || this.mp.is_recording_heatmap_data()) && this.trackDomEvent(e, tO)
        }
        ).bind(this),
        T.addEventListener(eO, this.listenerClick))
    }
    ,
    tN.prototype.initDeadClickTracking = function() {
        this._getClickTrackingConfig(tT) || this.mp.get_config("record_heatmap_data") ? (eQ.log("Initializing dead click tracking"),
        this._deadClickTracker || (this._deadClickTracker = new tu((function(e) {
            this.trackDomEvent(e, tM)
        }
        ).bind(this)),
        this._deadClickTracker.startTracking()),
        this.listenerDeadClick || (this.listenerDeadClick = (function(e) {
            var t = this._getClickTrackingConfig(tT);
            if ((t || this.mp.is_recording_heatmap_data()) && !this.currentUrlBlocked()) {
                var r = t || {};
                r.timeout_ms || (r.timeout_ms = 500),
                this._deadClickTracker.trackClick(e, r)
            }
        }
        ).bind(this),
        T.addEventListener(eO, this.listenerDeadClick))) : this.stopDeadClickTracking()
    }
    ,
    tN.prototype.initInputTracking = function() {
        T.removeEventListener(eA, this.listenerChange),
        this.getConfig(tw) && (eQ.log("Initializing input tracking"),
        this.listenerChange = (function(e) {
            this.getConfig(tw) && this.trackDomEvent(e, "$mp_input_change")
        }
        ).bind(this),
        T.addEventListener(eA, this.listenerChange))
    }
    ,
    tN.prototype.initPageviewTracking = function() {
        if (T.removeEventListener(eN, this.listenerLocationchange),
        this.pageviewTrackingConfig() || this.mp.get_config("record_heatmap_data")) {
            eQ.log("Initializing pageview tracking");
            var e = ""
              , t = !1;
            (this.pageviewTrackingConfig() || this.mp.is_recording_heatmap_data()) && !this.currentUrlBlocked() && (t = this.mp.track_pageview(tA)),
            t && (e = eo.info.currentUrl()),
            this.listenerLocationchange = eh((function() {
                if (!this.currentUrlBlocked()) {
                    var t = eo.info.currentUrl()
                      , r = !1
                      , i = t.split("#")[0].split("?")[0] !== e.split("#")[0].split("?")[0]
                      , n = this.pageviewTrackingConfig();
                    !n && this.mp.is_recording_heatmap_data() && (n = tp),
                    n === tp ? r = t !== e : "url-with-path-and-query-string" === n ? r = t.split("#")[0] !== e.split("#")[0] : "url-with-path" === n && (r = i),
                    r && (this.mp.track_pageview(tA) && (e = t),
                    i && (this.lastScrollCheckpoint = 0,
                    eQ.log("Path change: re-initializing scroll depth checkpoints")))
                }
            }
            ).bind(this)),
            T.addEventListener(eN, this.listenerLocationchange)
        }
    }
    ,
    tN.prototype.initRageClickTracking = function() {
        T.removeEventListener(eO, this.listenerRageClick),
        (this._getClickTrackingConfig(tP) || this.mp.get_config("record_heatmap_data")) && (eQ.log("Initializing rage click tracking"),
        this._rageClickTracker || (this._rageClickTracker = new tn),
        this.listenerRageClick = (function(e) {
            var t = this._getClickTrackingConfig(tP);
            (t || this.mp.is_recording_heatmap_data()) && !this.currentUrlBlocked() && this._rageClickTracker.isRageClick(e, t) && this.trackDomEvent(e, tL)
        }
        ).bind(this),
        T.addEventListener(eO, this.listenerRageClick))
    }
    ,
    tN.prototype.initScrollTracking = function() {
        if (T.removeEventListener(eF, this.listenerScroll),
        T.removeEventListener(eD, this.listenerScroll),
        this.getConfig(tI)) {
            eQ.log("Initializing scroll tracking"),
            this.lastScrollCheckpoint = 0;
            var e = e7((function() {
                if (this.getConfig(tI) && !this.currentUrlBlocked()) {
                    var e = this.getConfig(tk)
                      , t = (this.getConfig(tE) || []).slice().sort(function(e, t) {
                        return e - t
                    })
                      , r = T.scrollY
                      , i = eo.extend({
                        $scroll_top: r
                    }, tA);
                    try {
                        var n = Y.body.scrollHeight
                          , o = Math.round(r / (n - T.innerHeight) * 100);
                        if (i.$scroll_height = n,
                        i.$scroll_percentage = o,
                        o > this.lastScrollCheckpoint)
                            for (var s = 0; s < t.length; s++) {
                                var a = t[s];
                                o >= a && this.lastScrollCheckpoint < a && (i.$scroll_checkpoint = a,
                                this.lastScrollCheckpoint = a,
                                e = !0)
                            }
                    } catch (e) {
                        eQ.critical("Error while calculating scroll percentage", e)
                    }
                    e && this.mp.track("$mp_scroll", i)
                }
            }
            ).bind(this));
            this.listenerScroll = e.listener,
            T.addEventListener(e.eventType, this.listenerScroll)
        }
    }
    ,
    tN.prototype.initSubmitTracking = function() {
        T.removeEventListener(eU, this.listenerSubmit),
        this.getConfig(tx) && (eQ.log("Initializing submit tracking"),
        this.listenerSubmit = (function(e) {
            this.getConfig(tx) && this.trackDomEvent(e, "$mp_submit")
        }
        ).bind(this),
        T.addEventListener(eU, this.listenerSubmit))
    }
    ,
    tN.prototype.initPageLeaveTracking = function() {
        if (Y.removeEventListener(eq, this.listenerPageLeaveVisibilitychange),
        T.removeEventListener(eN, this.listenerPageLeaveLocationchange),
        T.removeEventListener(eL, this.listenerPageLoad),
        this.getConfig(tB) || this.mp.get_config("record_heatmap_data")) {
            eQ.log("Initializing page visibility tracking."),
            this._initScrollDepthTracking();
            var e = eo.info.currentUrl();
            this.listenerPageLoad = (function() {
                this.previousScrollHeight = Y.body.scrollHeight
            }
            ).bind(this),
            T.addEventListener(eL, this.listenerPageLoad),
            this.listenerPageLeaveLocationchange = eh((function(t) {
                if (!this.currentUrlBlocked()) {
                    var r = eo.info.currentUrl();
                    r !== e && (this._trackPageLeave(t, e, this.previousScrollHeight),
                    e = r,
                    this.maxScrollViewDepth = Math.max(Y.documentElement.clientHeight, T.innerHeight || 0),
                    this.previousScrollHeight = Y.body.scrollHeight,
                    this.hasTrackedScrollSession = !1)
                }
            }
            ).bind(this)),
            T.addEventListener(eN, this.listenerPageLeaveLocationchange),
            this.listenerPageLeaveVisibilitychange = (function(t) {
                Y.hidden && this._trackPageLeave(t, e, this.previousScrollHeight)
            }
            ).bind(this),
            Y.addEventListener(eq, this.listenerPageLeaveVisibilitychange)
        }
    }
    ,
    tN.prototype.stopDeadClickTracking = function() {
        this.listenerDeadClick && (T.removeEventListener(eO, this.listenerDeadClick),
        this.listenerDeadClick = null),
        this._deadClickTracker && (this._deadClickTracker.stopTracking(),
        this._deadClickTracker = null)
    }
    ,
    eu(tN);
    var tR = function(e, t) {
        return T[b] && "function" == typeof T[b].then || (T[b] = new Promise(function(r) {
            e(t, r)
        }
        ).then(function() {
            var e = T[b];
            if (e && "function" == typeof e.then)
                return e;
            throw Error("targeting failed to load")
        }).catch(function(e) {
            throw delete T[b],
            e
        })),
        T[b]
    }
      , tF = function(e, t, r) {
        this.dbName = e,
        this.storeName = t,
        this.version = r.version,
        this.storeNamesInDb = r.storeNames,
        this.dbPromise = null
    };
    tF.prototype._openDb = function() {
        var e = this.dbName
          , t = this.version
          , r = this.storeNamesInDb;
        return new g(function(i, n) {
            var o = T.indexedDB.open(e, t);
            o.onerror = function() {
                n(o.error)
            }
            ,
            o.onsuccess = function() {
                i(o.result)
            }
            ,
            o.onupgradeneeded = function(e) {
                var t = e.target.result;
                r.forEach(function(e) {
                    t.objectStoreNames.contains(e) || t.createObjectStore(e)
                })
            }
        }
        )
    }
    ,
    tF.prototype.init = function() {
        return T.indexedDB ? (this.dbPromise || (this.dbPromise = this._openDb()),
        this.dbPromise.then(function(e) {
            return e instanceof T.IDBDatabase ? g.resolve() : g.reject(e)
        })) : g.reject("indexedDB is not supported in this browser")
    }
    ,
    tF.prototype.isInitialized = function() {
        return !!this.dbPromise
    }
    ,
    tF.prototype.makeTransaction = function(e, t) {
        var r = this.storeName
          , i = function(i) {
            return new g(function(n, o) {
                var s = i.transaction(r, e);
                s.oncomplete = function() {
                    n(s)
                }
                ,
                s.onabort = s.onerror = function() {
                    o(s.error)
                }
                ,
                t(s.objectStore(r))
            }
            )
        };
        return this.dbPromise.then(i).catch((function(e) {
            return e && "InvalidStateError" === e.name ? (this.dbPromise = this._openDb(),
            this.dbPromise.then(i)) : g.reject(e)
        }
        ).bind(this))
    }
    ,
    tF.prototype.setItem = function(e, t) {
        return this.makeTransaction("readwrite", function(r) {
            r.put(t, e)
        })
    }
    ,
    tF.prototype.getItem = function(e) {
        var t;
        return this.makeTransaction("readonly", function(r) {
            t = r.get(e)
        }).then(function() {
            return t.result
        })
    }
    ,
    tF.prototype.removeItem = function(e) {
        return this.makeTransaction("readwrite", function(t) {
            t.delete(e)
        })
    }
    ,
    tF.prototype.getAll = function() {
        var e;
        return this.makeTransaction("readonly", function(t) {
            e = t.getAll()
        }).then(function() {
            return e.result
        })
    }
    ;
    var tD = ec("flags")
      , tU = "mixpanelFlags"
      , tq = {
        version: 1,
        storeNames: [tU]
    }
      , t$ = Object.freeze({
        NETWORK_ONLY: "networkOnly",
        NETWORK_FIRST: "networkFirst",
        PERSISTENCE_UNTIL_NETWORK_SUCCESS: "persistenceUntilNetworkSuccess"
    })
      , tj = [t$.NETWORK_ONLY, t$.NETWORK_FIRST, t$.PERSISTENCE_UNTIL_NETWORK_SUCCESS]
      , tG = function(e, t, r) {
        this.idb = new tF("mixpanelFlagsDb",tU,tq),
        this.persistenceConfig = e,
        this.persistedVariantsKey = "persisted_variants_for_" + t,
        this.isGloballyDisabled = r || function() {
            return !1
        }
    };
    tG.prototype.getPolicy = function() {
        return this.isGloballyDisabled() || !this._isConfigValid() ? t$.NETWORK_ONLY : this.persistenceConfig.variantLookupPolicy
    }
    ,
    tG.prototype.getTtlMs = function() {
        if (!this._isConfigValid())
            return 864e5;
        var e = this.persistenceConfig.persistenceTtlMs;
        return null == e ? 864e5 : e
    }
    ,
    tG.prototype._isConfigValid = function() {
        var e = this.persistenceConfig;
        return !!e && (-1 === tj.indexOf(e.variantLookupPolicy) ? (tD.error("Invalid variantLookupPolicy:", e.variantLookupPolicy),
        !1) : void 0 === e.persistenceTtlMs || null === e.persistenceTtlMs || !(e.persistenceTtlMs <= 0) || (tD.error("If provided, persistenceTtlMs must be a positive number. Provided value:", e.persistenceTtlMs),
        !1))
    }
    ,
    tG.prototype.loadFlagsFromStorage = function(e) {
        var t = eo.bind(function() {
            return this.clear().then(function() {
                return null
            }).catch(function() {
                return null
            })
        }, this);
        if (this.getPolicy() === t$.NETWORK_ONLY)
            return t();
        var r = this.getTtlMs();
        return this.idb.init().then(eo.bind(function() {
            return this.idb.getItem(this.persistedVariantsKey)
        }, this)).then(eo.bind(function(i) {
            if (!i)
                return tD.log("No persisted variants found in IndexedDB"),
                null;
            if (r && Date.now() - i.persistedAt >= r)
                return tD.log("Persisted variants are expiring"),
                null;
            if (!e || i.distinctId !== e.distinct_id)
                return tD.log("Persisted variants found, but for a different distinct_id so clearing."),
                t();
            var n = new Map;
            return eo.each(i.flagVariants, function(e, t) {
                n.set(t, {
                    key: e.variant_key,
                    value: e.variant_value,
                    experiment_id: e.experiment_id,
                    is_experiment_active: e.is_experiment_active,
                    is_qa_tester: e.is_qa_tester,
                    variant_source: "persistence",
                    persisted_at_in_ms: i.persistedAt,
                    ttl_in_ms: r
                })
            }),
            tD.log("Loaded", n.size, "variants from IndexedDB for distinct_id", i.distinctId),
            {
                flags: n,
                pendingFirstTimeEvents: i.pendingFirstTimeEvents || {},
                persistedAtMs: i.persistedAt,
                ttlMs: r
            }
        }, this)).catch(eo.bind(function(e) {
            return tD.error("Failed to load persisted variants from IndexedDB, so clearing", e),
            t()
        }, this))
    }
    ,
    tG.prototype.save = function(e, t, r) {
        if (this.getPolicy() === t$.NETWORK_ONLY)
            return Promise.resolve();
        var i = {};
        t.forEach(function(e, t) {
            i[t] = {
                variant_key: e.key,
                variant_value: e.value,
                experiment_id: e.experiment_id,
                is_experiment_active: e.is_experiment_active,
                is_qa_tester: e.is_qa_tester
            }
        });
        var n = {
            persistedAt: Date.now(),
            distinctId: e && e.distinct_id,
            context: e,
            flagVariants: i,
            pendingFirstTimeEvents: r || {}
        };
        return this.idb.init().then(eo.bind(function() {
            return this.idb.setItem(this.persistedVariantsKey, n)
        }, this)).then(function() {
            tD.log("Saved", t.size, "variants to IndexedDB for distinct_id", n.distinctId)
        }).catch(function(e) {
            tD.error("Failed to persist variants to IndexedDB:", e)
        })
    }
    ,
    tG.prototype.clear = function() {
        return this.isGloballyDisabled() ? Promise.resolve() : this.idb.init().then(eo.bind(function() {
            return this.idb.removeItem(this.persistedVariantsKey)
        }, this)).then(function() {
            tD.log("Cleared persisted variants from IndexedDB")
        }).catch(function(e) {
            tD.error("Failed to clear persisted variants from IndexedDB:", e)
        })
    }
    ;
    var tV = ec("flags")
      , tz = "flags"
      , tK = "context"
      , tW = {};
    tW[tK] = {};
    var tY = function(e) {
        return eo.isObject(e) ? eo.extend({}, e, {
            variant_source: "fallback"
        }) : {
            value: e,
            variant_source: "fallback"
        }
    }
      , tX = function(e) {
        this.fetch = T.fetch,
        this.getFullApiRoute = e.getFullApiRoute,
        this.getMpConfig = e.getConfigFunc,
        this.setMpConfig = e.setConfigFunc,
        this.getMpProperty = e.getPropertyFunc,
        this.track = e.trackingFunc,
        this.loadExtraBundle = e.loadExtraBundle || function() {}
        ,
        this.targetingSrc = e.targetingSrc || ""
    };
    function tQ(e) {
        return null != e
    }
    tX.prototype.init = function() {
        return this.minApisSupported() ? (this.flags = null,
        this.trackedFeatures = new Set,
        this.pendingFirstTimeEvents = {},
        this.activatedFirstTimeEvents = {},
        this._loadedPersistedAtMs = null,
        this._loadedTtlMs = null,
        this.persistence = new tG(this.getConfig("persistence"),this.getMpConfig("token"),eo.bind(function() {
            return this.getMpConfig("disable_persistence")
        }, this)),
        this.persistenceLoadedPromise = this.persistence.loadFlagsFromStorage(this._buildContext()).then(eo.bind(function(e) {
            e && (this.flags = e.flags,
            this.pendingFirstTimeEvents = e.pendingFirstTimeEvents,
            this._loadedPersistedAtMs = e.persistedAtMs,
            this._loadedTtlMs = e.ttlMs)
        }, this)),
        this.persistenceLoadedPromise.then(eo.bind(function() {
            return this.fetchFlags()
        }, this)).catch(function() {
            tV.error("Error initializing feature flags")
        })) : void tV.critical("Feature Flags unavailable: missing minimum required APIs")
    }
    ,
    tX.prototype._buildContext = function() {
        return eo.extend({
            distinct_id: this.getMpProperty("distinct_id"),
            device_id: this.getMpProperty("$device_id")
        }, this.getConfig(tK))
    }
    ,
    tX.prototype.reset = function() {
        return this.persistence ? (this.flags = null,
        this.pendingFirstTimeEvents = {},
        this.activatedFirstTimeEvents = {},
        this.trackedFeatures = new Set,
        this.fetchPromise = null,
        this._fetchInProgressStartTime = null,
        this._loadedPersistedAtMs = null,
        this._loadedTtlMs = null,
        this.persistence.clear().then(eo.bind(function() {
            return this.fetchFlags()
        }, this)).catch(function() {
            tV.error("Error during flags reset")
        })) : Promise.resolve()
    }
    ,
    tX.prototype.getFullConfig = function() {
        var e = this.getMpConfig(tz);
        return e ? eo.isObject(e) ? eo.extend({}, tW, e) : tW : {}
    }
    ,
    tX.prototype.getConfig = function(e) {
        return this.getFullConfig()[e]
    }
    ,
    tX.prototype.isSystemEnabled = function() {
        return !!this.getMpConfig(tz)
    }
    ,
    tX.prototype.updateContext = function(e, t) {
        if (!this.isSystemEnabled())
            return tV.critical("Feature Flags not enabled, cannot update context"),
            Promise.resolve();
        var r = this.getMpConfig(tz);
        eo.isObject(r) || (r = {});
        var i = t && t.replace ? {} : this.getConfig(tK);
        r[tK] = eo.extend({}, i, e);
        var n = {};
        return n[tz] = r,
        this.setMpConfig(n),
        this.fetchFlags().catch(function() {
            tV.error("Error fetching flags during updateContext")
        })
    }
    ,
    tX.prototype.areFlagsReady = function() {
        return this.isSystemEnabled() || tV.error("Feature Flags not enabled"),
        !!this.flags
    }
    ,
    tX.prototype.fetchFlags = function() {
        if (!this.isSystemEnabled())
            return Promise.resolve();
        var e = this._buildContext()
          , t = e.distinct_id
          , r = eS();
        tV.log("Fetching flags for distinct ID: " + t);
        var i = new URLSearchParams;
        i.set("context", JSON.stringify(e)),
        i.set("token", this.getMpConfig("token")),
        i.set("mp_lib", "web"),
        i.set("$lib_version", y.LIB_VERSION);
        var n = this.getFullApiRoute() + "?" + i.toString();
        return this._fetchInProgressStartTime = Date.now(),
        this.fetchPromise = this.fetch.call(T, n, {
            method: "GET",
            headers: {
                Authorization: "Basic " + btoa(this.getMpConfig("token") + ":"),
                traceparent: r
            }
        }).then((function(e) {
            return this.markFetchComplete(),
            e.json()
        }
        ).bind(this)).then((function(t) {
            var i = t.flags;
            if (!i)
                throw Error("No flags in API response");
            var n = new Map
              , o = {};
            eo.each(i, function(e, t) {
                var r = !1
                  , i = t + ":";
                if (eo.each(this.activatedFirstTimeEvents, function(e, t) {
                    t.startsWith(i) && (r = !0)
                }),
                r) {
                    var o = this.flags && this.flags.get(t);
                    o && n.set(t, o)
                } else
                    n.set(t, {
                        key: e.variant_key,
                        value: e.variant_value,
                        experiment_id: e.experiment_id,
                        is_experiment_active: e.is_experiment_active,
                        is_qa_tester: e.is_qa_tester,
                        variant_source: "network"
                    })
            }, this);
            var s = t.pending_first_time_events;
            s && s.length > 0 && eo.each(s, function(e) {
                var t = e.flag_key
                  , r = t + ":" + e.first_time_event_hash;
                this.activatedFirstTimeEvents[r] || (o[r] = {
                    flag_key: t,
                    flag_id: e.flag_id,
                    project_id: e.project_id,
                    first_time_event_hash: e.first_time_event_hash,
                    event_name: e.event_name,
                    property_filters: e.property_filters,
                    pending_variant: e.pending_variant
                })
            }, this),
            this.activatedFirstTimeEvents && eo.each(this.activatedFirstTimeEvents, function(e, t) {
                var r = t.split(":")[0];
                e && !n.has(r) && this.flags && this.flags.has(r) && n.set(r, this.flags.get(r))
            }, this),
            this.flags = n,
            this.trackedFeatures = new Set,
            this.pendingFirstTimeEvents = o,
            this._loadedPersistedAtMs = null,
            this._loadedTtlMs = null,
            this._traceparent = r,
            this._loadTargetingIfNeeded(),
            this.persistence.save(e, this.flags, this.pendingFirstTimeEvents)
        }
        ).bind(this)).catch((function(e) {
            throw this._fetchInProgressStartTime && this.markFetchComplete(),
            tV.error(e),
            e
        }
        ).bind(this)),
        this.fetchPromise
    }
    ,
    tX.prototype.loadFlags = function() {
        return this.isSystemEnabled() ? this.trackedFeatures ? this._fetchInProgressStartTime ? this.fetchPromise : this.fetchFlags() : (tV.error("loadFlags called before init"),
        Promise.resolve()) : Promise.resolve()
    }
    ,
    tX.prototype.markFetchComplete = function() {
        this._fetchInProgressStartTime ? (this._fetchStartTime = this._fetchInProgressStartTime,
        this._fetchCompleteTime = Date.now(),
        this._fetchLatency = this._fetchCompleteTime - this._fetchStartTime,
        this._fetchInProgressStartTime = null) : tV.error("Fetch in progress started time not set, cannot mark fetch complete")
    }
    ,
    tX.prototype._loadTargetingIfNeeded = function() {
        var e = !1;
        eo.each(this.pendingFirstTimeEvents, function(t) {
            t.property_filters && !eo.isEmptyObject(t.property_filters) && (e = !0)
        }),
        e && this.getTargeting().then(function() {
            tV.log("targeting loaded for property filter evaluation")
        })
    }
    ,
    tX.prototype.getTargeting = function() {
        return tR(this.loadExtraBundle.bind(this), this.targetingSrc).catch((function(e) {
            tV.error("Failed to load targeting: " + e)
        }
        ).bind(this))
    }
    ,
    tX.prototype.checkFirstTimeEvents = function(e, t) {
        !this.pendingFirstTimeEvents || eo.isEmptyObject(this.pendingFirstTimeEvents) || (T[b] && eo.isFunction(T[b].then) ? T[b].then((function(r) {
            this._processFirstTimeEventCheck(e, t, r)
        }
        ).bind(this)).catch((function() {
            this._processFirstTimeEventCheck(e, t, null)
        }
        ).bind(this)) : this._processFirstTimeEventCheck(e, t, null))
    }
    ,
    tX.prototype._processFirstTimeEventCheck = function(e, t, r) {
        eo.each(this.pendingFirstTimeEvents, function(i, n) {
            if (!this.activatedFirstTimeEvents[n]) {
                var o, s = i.flag_key;
                if (!r && i.property_filters && !eo.isEmptyObject(i.property_filters))
                    return void tV.warn('Skipping event check for "' + s + '" - property filters require targeting library');
                if (r) {
                    var a = {
                        event_name: i.event_name,
                        property_filters: i.property_filters
                    };
                    o = r.eventMatchesCriteria(e, t, a)
                } else
                    o = {
                        matches: e === i.event_name,
                        error: null
                    };
                if (o.error)
                    return void tV.error('Error checking first-time event for flag "' + s + '": ' + o.error);
                if (o.matches) {
                    tV.log('First-time event matched for flag "' + s + '": ' + e);
                    var c = {
                        key: i.pending_variant.variant_key,
                        value: i.pending_variant.variant_value,
                        experiment_id: i.pending_variant.experiment_id,
                        is_experiment_active: i.pending_variant.is_experiment_active
                    };
                    this.flags.set(s, c),
                    this.trackedFeatures.delete(s),
                    this.activatedFirstTimeEvents[n] = !0,
                    this.recordFirstTimeEvent(i.flag_id, i.project_id, i.first_time_event_hash)
                }
            }
        }, this)
    }
    ,
    tX.prototype.getFirstTimeEventApiRoute = function(e) {
        return this.getFullApiRoute() + "/" + e + "/first-time-events"
    }
    ,
    tX.prototype.recordFirstTimeEvent = function(e, t, r) {
        var i = this.getMpProperty("distinct_id")
          , n = eS()
          , o = new URLSearchParams;
        o.set("mp_lib", "web"),
        o.set("$lib_version", y.LIB_VERSION);
        var s = this.getFirstTimeEventApiRoute(e) + "?" + o.toString();
        tV.log("Recording first-time event for flag: " + e),
        this.fetch.call(T, s, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: "Basic " + btoa(this.getMpConfig("token") + ":"),
                traceparent: n
            },
            body: JSON.stringify({
                distinct_id: i,
                project_id: t,
                first_time_event_hash: r
            })
        }).catch(function(t) {
            tV.error("Failed to record first-time event for flag " + e + ": " + t)
        })
    }
    ,
    tX.prototype.getVariant = function(e, t) {
        if (!this.persistenceLoadedPromise)
            return new Promise(function(e) {
                tV.critical("Feature Flags not initialized"),
                e(tY(t))
            }
            );
        var r = this.persistence.getPolicy();
        return this.persistenceLoadedPromise.then(eo.bind(function() {
            if (r === t$.PERSISTENCE_UNTIL_NETWORK_SUCCESS)
                return this.areFlagsReady() && !this._loadedPersistenceIsStale() ? this.getVariantSync(e, t) : this.fetchPromise ? this.fetchPromise.then(eo.bind(function() {
                    return this.getVariantSync(e, t)
                }, this)).catch(function(e) {
                    return tV.error(e),
                    tY(t)
                }) : tY(t);
            var i = eo.bind(function() {
                return this.getVariantSync(e, t)
            }, this);
            return this.fetchPromise ? this.fetchPromise.then(i).catch(i) : tY(t)
        }, this))
    }
    ,
    tX.prototype._loadedPersistenceIsStale = function() {
        return !!this._loadedPersistedAtMs && !!this._loadedTtlMs && Date.now() - this._loadedPersistedAtMs >= this._loadedTtlMs
    }
    ,
    tX.prototype.getVariantSync = function(e, t) {
        if (this._loadedPersistenceIsStale())
            return tV.log('Loaded persisted variants are past TTL so returning fallback for "' + e + '"'),
            tY(t);
        if (!this.areFlagsReady())
            return tV.log("Flags not loaded yet"),
            tY(t);
        var r = this.flags.get(e);
        return r ? (this.trackFeatureCheck(e, r),
        r) : (tV.log('No flag found: "' + e + '"'),
        tY(t))
    }
    ,
    tX.prototype.getAllVariants = function() {
        if (!this.persistenceLoadedPromise)
            return tV.critical("Feature Flags not initialized"),
            Promise.resolve(new Map);
        var e = this.persistence.getPolicy();
        return this.persistenceLoadedPromise.then(eo.bind(function() {
            if (e === t$.PERSISTENCE_UNTIL_NETWORK_SUCCESS)
                return this.areFlagsReady() && !this._loadedPersistenceIsStale() ? this.getAllVariantsSync() : this.fetchPromise ? this.fetchPromise.then(eo.bind(function() {
                    return this.getAllVariantsSync()
                }, this)).catch(function(e) {
                    return tV.error(e),
                    new Map
                }) : new Map;
            var t = eo.bind(this.getAllVariantsSync, this);
            return this.fetchPromise ? this.fetchPromise.then(t).catch(t) : new Map
        }, this))
    }
    ,
    tX.prototype.getAllVariantsSync = function() {
        return this._loadedPersistenceIsStale() ? (tV.log("Loaded persisted variants are past TTL so returning empty Map"),
        new Map) : this.flags || new Map
    }
    ,
    tX.prototype.getVariantValue = function(e, t) {
        return this.getVariant(e, {
            value: t
        }).then(function(e) {
            return e.value
        }).catch(function(e) {
            return tV.error(e),
            t
        })
    }
    ,
    tX.prototype.getFeatureData = function(e, t) {
        return tV.critical("mixpanel.flags.get_feature_data() is deprecated and will be removed in a future release. Use mixpanel.flags.get_variant_value() instead."),
        this.getVariantValue(e, t)
    }
    ,
    tX.prototype.getVariantValueSync = function(e, t) {
        return this.getVariantSync(e, {
            value: t
        }).value
    }
    ,
    tX.prototype.isEnabled = function(e, t) {
        return this.getVariantValue(e).then((function() {
            return this.isEnabledSync(e, t)
        }
        ).bind(this)).catch(function(e) {
            return tV.error(e),
            t
        })
    }
    ,
    tX.prototype.isEnabledSync = function(e, t) {
        t = t || !1;
        var r = this.getVariantValueSync(e, t);
        return !0 !== r && !1 !== r && (tV.error('Feature flag "' + e + '" value: ' + r + " is not a boolean; returning fallback value: " + t),
        r = t),
        r
    }
    ,
    tX.prototype.trackFeatureCheck = function(e, t) {
        if (!this.trackedFeatures.has(e)) {
            this.trackedFeatures.add(e);
            var r = {
                "Experiment name": e,
                "Variant name": t.key,
                $experiment_type: "feature_flag",
                "Variant fetch start time": tQ(this._fetchStartTime) ? new Date(this._fetchStartTime).toISOString() : null,
                "Variant fetch complete time": tQ(this._fetchCompleteTime) ? new Date(this._fetchCompleteTime).toISOString() : null,
                "Variant fetch latency (ms)": this._fetchLatency,
                "Variant fetch traceparent": this._traceparent
            };
            tQ(t.experiment_id) && (r.$experiment_id = t.experiment_id),
            tQ(t.is_experiment_active) && (r.$is_experiment_active = t.is_experiment_active),
            tQ(t.is_qa_tester) && (r.$is_qa_tester = t.is_qa_tester),
            tQ(t.variant_source) && (r.$variant_source = t.variant_source),
            tQ(t.persisted_at_in_ms) && (r.$persisted_at_in_ms = t.persisted_at_in_ms),
            tQ(t.ttl_in_ms) && (r.$ttl_in_ms = t.ttl_in_ms),
            this.track("$experiment_started", r)
        }
    }
    ,
    tX.prototype.whenReady = function() {
        return this.fetchPromise ? this.fetchPromise : Promise.resolve()
    }
    ,
    tX.prototype.minApisSupported = function() {
        return !!this.fetch && "u" > typeof Promise && "u" > typeof Map && "u" > typeof Set
    }
    ,
    eu(tX),
    tX.prototype.are_flags_ready = tX.prototype.areFlagsReady,
    tX.prototype.get_variant = tX.prototype.getVariant,
    tX.prototype.get_variant_sync = tX.prototype.getVariantSync,
    tX.prototype.get_all_variants = tX.prototype.getAllVariants,
    tX.prototype.get_all_variants_sync = tX.prototype.getAllVariantsSync,
    tX.prototype.get_variant_value = tX.prototype.getVariantValue,
    tX.prototype.get_variant_value_sync = tX.prototype.getVariantValueSync,
    tX.prototype.is_enabled = tX.prototype.isEnabled,
    tX.prototype.is_enabled_sync = tX.prototype.isEnabledSync,
    tX.prototype.load_flags = tX.prototype.loadFlags,
    tX.prototype.update_context = tX.prototype.updateContext,
    tX.prototype.when_ready = tX.prototype.whenReady,
    tX.prototype.get_feature_data = tX.prototype.getFeatureData,
    tX.prototype.getTargeting = tX.prototype.getTargeting;
    var tJ = "mixpanelRecordingRegistry"
      , tZ = {
        version: 1,
        storeNames: ["mixpanelRecordingEvents", tJ]
    }
      , t0 = function(e) {
        var t = Date.now();
        return !e || t > e.maxExpires || t > e.idleExpires
    }
      , t1 = function(e, t) {
        if (!eo.isArray(e))
            return e && t.critical("record_allowed_iframe_origins must be an array of origin strings, cross-origin recording will be disabled."),
            [];
        for (var r = [], i = 0; i < e.length; i++)
            try {
                var n = new URL(e[i]).origin;
                if ("null" === n) {
                    t.critical(e[i] + " has an opaque origin. Skipping this entry.");
                    continue
                }
                r.push(n)
            } catch (r) {
                t.critical(e[i] + " is not a valid origin URL. Skipping this entry.")
            }
        return r
    }
      , t2 = ec("recorder")
      , t3 = "mp_iframe_handshake_request"
      , t5 = "mp_iframe_handshake_response"
      , t6 = function(e) {
        this.mixpanelInstance = e.mixpanelInstance,
        this.getMpConfig = e.getConfigFunc,
        this.getTabId = e.getTabIdFunc,
        this.reportError = e.reportErrorFunc,
        this.getDistinctId = e.getDistinctIdFunc,
        this.loadExtraBundle = e.loadExtraBundle,
        this.recorderSrc = e.recorderSrc,
        this.targetingSrc = e.targetingSrc,
        this.libBasePath = e.libBasePath,
        this._recorder = null,
        this._parentReplayId = null,
        this._parentFrameRetryInterval = null
    };
    t6.prototype.shouldLoadRecorder = function() {
        if (this.getMpConfig("disable_persistence"))
            return es.log("Load recorder check skipped due to disable_persistence config"),
            g.resolve(!1);
        var e = new tF("mixpanelBrowserDb",tJ,tZ)
          , t = this.getTabId();
        return e.init().then(function() {
            return e.getAll()
        }).then(function(e) {
            for (var r = 0; r < e.length; r++)
                if (t0(e[r]) || e[r].tabId === t)
                    return !0;
            return !1
        }).catch(eo.bind(function(e) {
            return this.reportError("Error checking recording registry", e),
            !1
        }, this))
    }
    ,
    t6.prototype.checkAndStartSessionRecording = function(e, t) {
        if (!T.MutationObserver)
            return es.critical("Browser does not support MutationObserver; skipping session recording"),
            g.resolve();
        var r = eo.bind(function(e) {
            return new g(eo.bind(function(t) {
                var r = eh(eo.bind(function() {
                    this._recorder = this._recorder || new T[k](this.mixpanelInstance),
                    this._recorder.resumeRecording(e),
                    t()
                }, this));
                if (eo.isUndefined(T[k])) {
                    var i = this.recorderSrc || this.libBasePath + "mixpanel-recorder-P6SEnnPV.js";
                    this.loadExtraBundle(i, r)
                } else
                    r()
            }, this))
        }, this)
          , i = t1(this.getMpConfig("record_allowed_iframe_origins"), t2);
        if (i.length > 0 && (this._setupParentFrameListener(i),
        T.parent !== T))
            return this._setupChildFrameListener(i, r),
            this._sendParentFrameRequestWithRetry(i),
            g.resolve();
        var n = eo.isUndefined(t) ? this.getMpConfig("record_sessions_percent") : t
          , o = n > 0 && 100 * Math.random() <= n;
        return e || o ? r(!0) : this.shouldLoadRecorder().then(eo.bind(function(e) {
            return e ? r(!1) : g.resolve()
        }, this))
    }
    ,
    t6.prototype.isRecording = function() {
        if (!this._recorder || !eo.isFunction(this._recorder.isRecording))
            return !1;
        try {
            return this._recorder.isRecording()
        } catch (e) {
            return this.reportError("Error checking if recording is active", e),
            !1
        }
    }
    ,
    t6.prototype.startRecordingOnEvent = function(e, t) {
        var r = this.isRecording()
          , i = this.getMpConfig("recording_event_triggers");
        if (!r && i) {
            var n = i[e];
            if (n && "number" == typeof n.percentage) {
                var o = n.percentage
                  , s = n.property_filters;
                if (s && !eo.isEmptyObject(s)) {
                    var a = this.targetingSrc || this.libBasePath + E;
                    tR(this.loadExtraBundle, a).then((function(r) {
                        try {
                            r.eventMatchesCriteria(e, t, {
                                event_name: e,
                                property_filters: s
                            }).matches && this.checkAndStartSessionRecording(!1, o)
                        } catch (e) {
                            es.critical("Could not parse recording event trigger properties logic:", e)
                        }
                    }
                    ).bind(this)).catch(function(e) {
                        es.critical("Failed to load targeting library:", e)
                    })
                } else
                    this.checkAndStartSessionRecording(!1, o)
            }
        }
    }
    ,
    t6.prototype.stopSessionRecording = function() {
        return this._recorder ? this._recorder.stopRecording() : g.resolve()
    }
    ,
    t6.prototype.pauseSessionRecording = function() {
        return this._recorder ? this._recorder.pauseRecording() : g.resolve()
    }
    ,
    t6.prototype.resumeSessionRecording = function() {
        return this._recorder ? this._recorder.resumeRecording() : g.resolve()
    }
    ,
    t6.prototype.isRecordingHeatmapData = function() {
        return this.getSessionReplayId() && this.getMpConfig("record_heatmap_data")
    }
    ,
    t6.prototype.getSessionRecordingProperties = function() {
        var e = {}
          , t = this.getSessionReplayId();
        return t && (e.$mp_replay_id = t),
        e
    }
    ,
    t6.prototype.getSessionReplayUrl = function() {
        var e = null
          , t = this.getSessionReplayId();
        return t && (e = "https://mixpanel.com/projects/replay-redirect?" + eo.HTTPBuildQuery({
            replay_id: t,
            distinct_id: this.getDistinctId(),
            token: this.getMpConfig("token")
        })),
        e
    }
    ,
    t6.prototype.getSessionReplayId = function() {
        if (this._parentReplayId)
            return this._parentReplayId;
        var e = null;
        return this._recorder && (e = this._recorder.replayId),
        e || null
    }
    ,
    t6.prototype.getRecorder = function() {
        return this._recorder
    }
    ,
    t6.prototype._setupChildFrameListener = function(e, t) {
        if (!this._childFrameMessageHandler) {
            var r = this;
            this._childFrameMessageHandler = function(i) {
                if (-1 !== e.indexOf(i.origin)) {
                    var n = i.data;
                    n && n.type === t5 && n.token === r.getMpConfig("token") && n.replayId && (r._parentReplayId = n.replayId,
                    n.distinctId && r.mixpanelInstance.identify(n.distinctId),
                    r._parentFrameRetryActive = !1,
                    T.removeEventListener("message", r._childFrameMessageHandler),
                    r._childFrameMessageHandler = null,
                    t(!0))
                }
            }
            ,
            T.addEventListener("message", this._childFrameMessageHandler)
        }
    }
    ,
    t6.prototype._sendParentFrameRequest = function(e) {
        var t = {};
        t.type = t3,
        t.token = this.getMpConfig("token");
        for (var r = 0; r < e.length; r++)
            try {
                T.parent.postMessage(t, e[r])
            } catch (e) {}
    }
    ,
    t6.prototype._sendParentFrameRequestWithRetry = function(e) {
        var t = this
          , r = 0
          , i = 50;
        this._parentFrameRetryActive = !0,
        this._sendParentFrameRequest(e),
        !function n() {
            setTimeout(function() {
                !t._parentFrameRetryActive || t._parentReplayId || ++r >= 10 || (t._sendParentFrameRequest(e),
                i *= 2,
                n())
            }, i)
        }()
    }
    ,
    t6.prototype._setupParentFrameListener = function(e) {
        if (!this._parentFrameMessageHandler) {
            var t = this;
            this._parentFrameMessageHandler = function(r) {
                if (-1 !== e.indexOf(r.origin)) {
                    var i = r.data;
                    if (i && i.type === t3 && i.token === t.getMpConfig("token")) {
                        var n = t.getSessionReplayId();
                        if (n) {
                            var o = {};
                            o.type = t5,
                            o.token = t.getMpConfig("token"),
                            o.replayId = n,
                            o.distinctId = t.getDistinctId(),
                            r.source.postMessage(o, r.origin)
                        }
                    }
                }
            }
            ,
            T.addEventListener("message", this._parentFrameMessageHandler)
        }
    }
    ,
    eu(t6);
    var t4 = function() {};
    t4.prototype.create_properties = function() {}
    ,
    t4.prototype.event_handler = function() {}
    ,
    t4.prototype.after_track_handler = function() {}
    ,
    t4.prototype.init = function(e) {
        return this.mp = e,
        this
    }
    ,
    t4.prototype.track = function(e, t, r, i) {
        var n = this
          , o = eo.dom_query(e);
        return 0 === o.length ? void es.error("The DOM query (" + e + ") returned 0 elements") : (eo.each(o, function(e) {
            eo.register_event(e, this.override_event, function(e) {
                var o = {}
                  , s = n.create_properties(r, this)
                  , a = n.mp.get_config("track_links_timeout");
                n.event_handler(e, this, o),
                window.setTimeout(n.track_callback(i, s, o, !0), a),
                n.mp.track(t, s, n.track_callback(i, s, o))
            })
        }, this),
        !0)
    }
    ,
    t4.prototype.track_callback = function(e, t, r, i) {
        i = i || !1;
        var n = this;
        return function() {
            r.callback_fired || (r.callback_fired = !0,
            e && !1 === e(i, t) || n.after_track_handler(t, r, i))
        }
    }
    ,
    t4.prototype.create_properties = function(e, t) {
        return "function" == typeof e ? e(t) : eo.extend({}, e)
    }
    ;
    var t9 = function() {
        this.override_event = "click"
    };
    eo.inherit(t9, t4),
    t9.prototype.create_properties = function(e, t) {
        var r = t9.superclass.create_properties.apply(this, arguments);
        return t.href && (r.url = t.href),
        r
    }
    ,
    t9.prototype.event_handler = function(e, t, r) {
        r.new_tab = 2 === e.which || e.metaKey || e.ctrlKey || "_blank" === t.target,
        r.href = t.href,
        r.new_tab || e.preventDefault()
    }
    ,
    t9.prototype.after_track_handler = function(e, t) {
        t.new_tab || setTimeout(function() {
            window.location = t.href
        }, 0)
    }
    ;
    var t8 = function() {
        this.override_event = "submit"
    };
    eo.inherit(t8, t4),
    t8.prototype.event_handler = function(e, t, r) {
        r.element = t,
        e.preventDefault()
    }
    ,
    t8.prototype.after_track_handler = function(e, t) {
        setTimeout(function() {
            t.element.submit()
        }, 0)
    }
    ;
    var t7 = ec("lock")
      , re = function(e, t) {
        t = t || {},
        this.storageKey = e,
        this.storage = t.storage || em(),
        this.pollIntervalMS = t.pollIntervalMS || 100,
        this.timeoutMS = t.timeoutMS || 2e3,
        this.promiseImpl = t.promiseImpl || g
    };
    re.prototype.withLock = function(e, t) {
        return new this.promiseImpl(eo.bind(function(r, i) {
            var n = t || new Date().getTime() + "|" + Math.random()
              , o = new Date().getTime()
              , s = this.storageKey
              , a = this.pollIntervalMS
              , c = this.timeoutMS
              , h = this.storage
              , u = s + ":X"
              , l = s + ":Y"
              , p = s + ":Z"
              , d = function(e) {
                if (new Date().getTime() - o > c) {
                    t7.error("Timeout waiting for mutex on " + s + "; clearing lock. [" + n + "]"),
                    h.removeItem(p),
                    h.removeItem(l),
                    g();
                    return
                }
                setTimeout(function() {
                    try {
                        e()
                    } catch (e) {
                        i(e)
                    }
                }, a * (Math.random() + .1))
            }
              , f = function(e, t) {
                e() ? t() : d(function() {
                    f(e, t)
                })
            }
              , _ = function() {
                var e = h.getItem(l);
                return (!e || e === n) && (h.setItem(l, n),
                h.getItem(l) === n || (ef(h, !0) || i(Error("localStorage support dropped while acquiring lock")),
                !1))
            }
              , g = function() {
                h.setItem(u, n),
                f(_, function() {
                    h.getItem(u) === n ? m() : d(function() {
                        h.getItem(l) !== n ? g() : f(function() {
                            return !h.getItem(p)
                        }, m)
                    })
                })
            }
              , m = function() {
                h.setItem(p, "1");
                var t = function() {
                    h.removeItem(p),
                    h.getItem(l) === n && h.removeItem(l),
                    h.getItem(u) === n && h.removeItem(u)
                };
                e().then(function(e) {
                    t(),
                    r(e)
                }).catch(function(e) {
                    t(),
                    i(e)
                })
            };
            try {
                if (ef(h, !0))
                    g();
                else
                    throw Error("localStorage support check failed")
            } catch (e) {
                i(e)
            }
        }, this))
    }
    ;
    var rt = function(e) {
        this.storage = e || em()
    };
    rt.prototype.init = function() {
        return this.storage ? g.resolve() : g.reject(Error("localStorage is not available"))
    }
    ,
    rt.prototype.isInitialized = function() {
        return !0
    }
    ,
    rt.prototype.setItem = function(e, t) {
        return new g(eo.bind(function(r, i) {
            try {
                this.storage.setItem(e, ex(t))
            } catch (e) {
                i(e)
            }
            r()
        }, this))
    }
    ,
    rt.prototype.getItem = function(e) {
        return new g(eo.bind(function(t, r) {
            var i;
            try {
                i = eH(this.storage.getItem(e))
            } catch (e) {
                r(e)
            }
            t(i)
        }, this))
    }
    ,
    rt.prototype.removeItem = function(e) {
        return new g(eo.bind(function(t, r) {
            try {
                this.storage.removeItem(e)
            } catch (e) {
                r(e)
            }
            t()
        }, this))
    }
    ;
    var rr = ec("batch")
      , ri = function(e, t) {
        t = t || {},
        this.storageKey = e,
        this.usePersistence = t.usePersistence,
        this.usePersistence && (this.queueStorage = t.queueStorage || new rt,
        this.lock = new re(e,{
            storage: t.sharedLockStorage,
            timeoutMS: t.sharedLockTimeoutMS
        })),
        this.reportError = t.errorReporter || eo.bind(rr.error, rr),
        this.pid = t.pid || null,
        this.memQueue = [],
        this.initialized = !1,
        t.enqueueThrottleMs ? this.enqueuePersisted = ek(eo.bind(this._enqueuePersisted, this), t.enqueueThrottleMs) : this.enqueuePersisted = eo.bind(function(e) {
            return this._enqueuePersisted([e])
        }, this)
    };
    ri.prototype.ensureInit = function() {
        return this.initialized || !this.usePersistence ? g.resolve() : this.queueStorage.init().then(eo.bind(function() {
            this.initialized = !0
        }, this)).catch(eo.bind(function(e) {
            this.reportError("Error initializing queue persistence. Disabling persistence", e),
            this.initialized = !0,
            this.usePersistence = !1
        }, this))
    }
    ,
    ri.prototype.enqueue = function(e, t) {
        var r = {
            id: eE(),
            flushAfter: new Date().getTime() + 2 * t,
            payload: e
        };
        return this.usePersistence ? this.enqueuePersisted(r) : (this.memQueue.push(r),
        g.resolve(!0))
    }
    ,
    ri.prototype._enqueuePersisted = function(e) {
        var t = eo.bind(function() {
            return this.ensureInit().then(eo.bind(function() {
                return this.readFromStorage()
            }, this)).then(eo.bind(function(t) {
                return this.saveToStorage(t.concat(e))
            }, this)).then(eo.bind(function(t) {
                return t && (this.memQueue = this.memQueue.concat(e)),
                t
            }, this)).catch(eo.bind(function(t) {
                return this.reportError("Error enqueueing items", t, e),
                !1
            }, this))
        }, this);
        return this.lock.withLock(t, this.pid).catch(eo.bind(function(e) {
            return this.reportError("Error acquiring storage lock", e),
            !1
        }, this))
    }
    ,
    ri.prototype.fillBatch = function(e) {
        var t = this.memQueue.slice(0, e);
        return this.usePersistence && t.length < e ? this.ensureInit().then(eo.bind(function() {
            return this.readFromStorage()
        }, this)).then(eo.bind(function(r) {
            if (r.length) {
                var i = {};
                eo.each(t, function(e) {
                    i[e.id] = !0
                });
                for (var n = 0; n < r.length; n++) {
                    var o = r[n];
                    if (new Date().getTime() > o.flushAfter && !i[o.id] && (o.orphaned = !0,
                    t.push(o),
                    t.length >= e))
                        break
                }
            }
            return t
        }, this)) : g.resolve(t)
    }
    ;
    var rn = function(e, t) {
        var r = [];
        return eo.each(e, function(e) {
            e.id && !t[e.id] && r.push(e)
        }),
        r
    };
    ri.prototype.removeItemsByID = function(e) {
        var t = {};
        if (eo.each(e, function(e) {
            t[e] = !0
        }),
        this.memQueue = rn(this.memQueue, t),
        !this.usePersistence)
            return g.resolve(!0);
        var r = eo.bind(function() {
            return this.ensureInit().then(eo.bind(function() {
                return this.readFromStorage()
            }, this)).then(eo.bind(function(e) {
                return e = rn(e, t),
                this.saveToStorage(e)
            }, this)).then(eo.bind(function() {
                return this.readFromStorage()
            }, this)).then(eo.bind(function(e) {
                for (var r = 0; r < e.length; r++) {
                    var i = e[r];
                    if (i.id && t[i.id])
                        throw Error("Item not removed from storage")
                }
                return !0
            }, this)).catch(eo.bind(function(t) {
                return this.reportError("Error removing items", t, e),
                !1
            }, this))
        }, this);
        return this.lock.withLock(r, this.pid).catch(eo.bind(function(e) {
            return this.reportError("Error acquiring storage lock", e),
            !ef(this.lock.storage, !0) && r().then(eo.bind(function(e) {
                return e || this.queueStorage.removeItem(this.storageKey).then(function() {
                    return e
                })
            }, this)).catch(eo.bind(function(e) {
                return this.reportError("Error clearing queue", e),
                !1
            }, this))
        }, this))
    }
    ;
    var ro = function(e, t) {
        var r = [];
        return eo.each(e, function(e) {
            var i = e.id;
            if (i in t) {
                var n = t[i];
                null !== n && (e.payload = n,
                r.push(e))
            } else
                r.push(e)
        }),
        r
    };
    ri.prototype.updatePayloads = function(e) {
        return (this.memQueue = ro(this.memQueue, e),
        this.usePersistence) ? this.lock.withLock(eo.bind(function() {
            return this.ensureInit().then(eo.bind(function() {
                return this.readFromStorage()
            }, this)).then(eo.bind(function(t) {
                return t = ro(t, e),
                this.saveToStorage(t)
            }, this)).catch(eo.bind(function(t) {
                return this.reportError("Error updating items", e, t),
                !1
            }, this))
        }, this), this.pid).catch(eo.bind(function(e) {
            return this.reportError("Error acquiring storage lock", e),
            !1
        }, this)) : g.resolve(!0)
    }
    ,
    ri.prototype.readFromStorage = function() {
        return this.ensureInit().then(eo.bind(function() {
            return this.queueStorage.getItem(this.storageKey)
        }, this)).then(eo.bind(function(e) {
            return e && !eo.isArray(e) && (this.reportError("Invalid storage entry:", e),
            e = null),
            e || []
        }, this)).catch(eo.bind(function(e) {
            return this.reportError("Error retrieving queue", e),
            []
        }, this))
    }
    ,
    ri.prototype.saveToStorage = function(e) {
        return this.ensureInit().then(eo.bind(function() {
            return this.queueStorage.setItem(this.storageKey, e)
        }, this)).then(function() {
            return !0
        }).catch(eo.bind(function(e) {
            return this.reportError("Error saving queue", e),
            !1
        }, this))
    }
    ,
    ri.prototype.clear = function() {
        return (this.memQueue = [],
        this.usePersistence) ? this.ensureInit().then(eo.bind(function() {
            return this.queueStorage.removeItem(this.storageKey)
        }, this)) : g.resolve()
    }
    ;
    var rs = ec("batch")
      , ra = function(e, t) {
        this.errorReporter = t.errorReporter,
        this.queue = new ri(e,{
            errorReporter: eo.bind(this.reportError, this),
            queueStorage: t.queueStorage,
            sharedLockStorage: t.sharedLockStorage,
            sharedLockTimeoutMS: t.sharedLockTimeoutMS,
            usePersistence: t.usePersistence,
            enqueueThrottleMs: t.enqueueThrottleMs
        }),
        this.libConfig = t.libConfig,
        this.sendRequest = t.sendRequestFunc,
        this.beforeSendHook = t.beforeSendHook,
        this.stopAllBatching = t.stopAllBatchingFunc,
        this.batchSize = this.libConfig.batch_size,
        this.flushInterval = this.libConfig.batch_flush_interval_ms,
        this.stopped = !this.libConfig.batch_autostart,
        this.consecutiveRemovalFailures = 0,
        this.itemIdsSentSuccessfully = {},
        this.flushOnlyOnInterval = t.flushOnlyOnInterval || !1,
        this._flushPromise = null
    };
    function rc(e, t) {
        ry(!0, e, t)
    }
    function rh(e, t) {
        ry(!1, e, t)
    }
    function ru(e, t) {
        return "1" === rv(e, t)
    }
    function rl(e, t) {
        if (function(e) {
            if (e && e.ignoreDnt)
                return !1;
            var t = e && e.window || T
              , r = t.navigator || {}
              , i = !1;
            return eo.each([r.doNotTrack, r.msDoNotTrack, t.doNotTrack], function(e) {
                eo.includes([!0, 1, "1", "yes"], e) && (i = !0)
            }),
            i
        }(t))
            return es.warn('This browser has "Do Not Track" enabled. This will prevent the Mixpanel SDK from sending any data. To ignore the "Do Not Track" browser setting, initialize the Mixpanel instance with the config "ignore_dnt: true"'),
            !0;
        var r = "0" === rv(e, t);
        return r && es.warn("You are opted out of Mixpanel tracking. This will prevent the Mixpanel SDK from sending any data."),
        r
    }
    function rp(e) {
        return rb(e, function(e) {
            return this.get_config(e)
        })
    }
    function rd(e) {
        return rb(e, function(e) {
            return this._get_config(e)
        })
    }
    function rf(e) {
        return rb(e, function(e) {
            return this._get_config(e)
        })
    }
    function r_(e, t) {
        rg(t = t || {}).remove(rm(e, t), !!t.crossSubdomainCookie, t.cookieDomain)
    }
    function rg(e) {
        return "localStorage" === (e = e || {}).persistenceType ? eo.localStorage : eo.cookie
    }
    function rm(e, t) {
        return ((t = t || {}).persistencePrefix || "__mp_opt_in_out_") + e
    }
    function rv(e, t) {
        return rg(t).get(rm(e, t))
    }
    function ry(e, t, r) {
        eo.isString(t) && t.length ? (rg(r = r || {}).set(rm(t, r), +!!e, eo.isNumber(r.cookieExpiration) ? r.cookieExpiration : null, !!r.crossSubdomainCookie, !!r.secureCookie, !!r.crossSiteCookie, r.cookieDomain),
        r.track && e && r.track(r.trackEventName || "$opt_in", r.trackProperties, {
            send_immediately: !0
        })) : es.error("gdpr." + (e ? "optIn" : "optOut") + " called with an invalid token")
    }
    function rb(e, t) {
        return function() {
            var r = !1;
            try {
                var i = t.call(this, "token")
                  , n = t.call(this, "ignore_dnt")
                  , o = t.call(this, "opt_out_tracking_persistence_type")
                  , s = t.call(this, "opt_out_tracking_cookie_prefix")
                  , a = t.call(this, "window");
                i && (r = rl(i, {
                    ignoreDnt: n,
                    persistenceType: o,
                    persistencePrefix: s,
                    window: a
                }))
            } catch (e) {
                es.error("Unexpected error when checking tracking opt-out status: " + e)
            }
            if (!r)
                return e.apply(this, arguments);
            var c = arguments[arguments.length - 1];
            "function" == typeof c && c(0)
        }
    }
    ra.prototype.enqueue = function(e) {
        return this.queue.enqueue(e, this.flushInterval)
    }
    ,
    ra.prototype.start = function() {
        return this.stopped = !1,
        this.consecutiveRemovalFailures = 0,
        this.flush()
    }
    ,
    ra.prototype.stop = function() {
        this.stopped = !0,
        this.timeoutID && (clearTimeout(this.timeoutID),
        this.timeoutID = null)
    }
    ,
    ra.prototype.clear = function() {
        return this.queue.clear()
    }
    ,
    ra.prototype.resetBatchSize = function() {
        this.batchSize = this.libConfig.batch_size
    }
    ,
    ra.prototype.resetFlush = function() {
        this.scheduleFlush(this.libConfig.batch_flush_interval_ms)
    }
    ,
    ra.prototype.scheduleFlush = function(e) {
        this.flushInterval = e,
        this.stopped || (this.timeoutID = setTimeout(eo.bind(function() {
            this.stopped || (this._flushPromise = this.flush())
        }, this), this.flushInterval))
    }
    ,
    ra.prototype.sendRequestPromise = function(e, t) {
        return new g(eo.bind(function(r) {
            this.sendRequest(e, t, r)
        }, this))
    }
    ,
    ra.prototype.flush = function(e) {
        if (this.requestInProgress)
            return rs.log("Flush: Request already in progress"),
            g.resolve();
        this.requestInProgress = !0,
        e = e || {};
        var t = this.libConfig.batch_request_timeout_ms
          , r = new Date().getTime()
          , i = this.batchSize;
        return this.queue.fillBatch(i).then(eo.bind(function(n) {
            var o = n.length === i
              , s = []
              , a = {};
            if (eo.each(n, function(e) {
                var t = e.payload;
                if (this.beforeSendHook && !e.orphaned && (t = this.beforeSendHook(t)),
                t) {
                    t.event && t.properties && (t.properties = eo.extend({}, t.properties, {
                        mp_sent_by_lib_version: y.LIB_VERSION
                    }));
                    var r = !0
                      , i = e.id;
                    i ? (this.itemIdsSentSuccessfully[i] || 0) > 5 && (this.reportError("[dupe] item ID sent too many times, not sending", {
                        item: e,
                        batchSize: n.length,
                        timesSent: this.itemIdsSentSuccessfully[i]
                    }),
                    r = !1) : this.reportError("[dupe] found item with no ID", {
                        item: e
                    }),
                    r && s.push(t)
                }
                a[e.id] = t
            }, this),
            s.length < 1)
                return this.requestInProgress = !1,
                this.resetFlush(),
                g.resolve();
            var c = eo.bind(function() {
                return this.queue.removeItemsByID(eo.map(n, function(e) {
                    return e.id
                })).then(eo.bind(function(e) {
                    return (eo.each(n, eo.bind(function(e) {
                        var t = e.id;
                        t ? (this.itemIdsSentSuccessfully[t] = this.itemIdsSentSuccessfully[t] || 0,
                        this.itemIdsSentSuccessfully[t]++,
                        this.itemIdsSentSuccessfully[t] > 5 && this.reportError("[dupe] item ID sent too many times", {
                            item: e,
                            batchSize: n.length,
                            timesSent: this.itemIdsSentSuccessfully[t]
                        })) : this.reportError("[dupe] found item with no ID while removing", {
                            item: e
                        })
                    }, this)),
                    e) ? (this.consecutiveRemovalFailures = 0,
                    this.flushOnlyOnInterval && !o) ? (this.resetFlush(),
                    g.resolve()) : this.flush() : (++this.consecutiveRemovalFailures > 5 ? (this.reportError("Too many queue failures; disabling batching system."),
                    this.stopAllBatching()) : this.resetFlush(),
                    g.resolve())
                }, this))
            }, this)
              , h = eo.bind(function(o) {
                this.requestInProgress = !1;
                try {
                    if (e.unloading)
                        return this.queue.updatePayloads(a);
                    if (eo.isObject(o) && "timeout" === o.error && new Date().getTime() - r >= t)
                        return this.reportError("Network timeout; retrying"),
                        this.flush();
                    if (eo.isObject(o) && (o.httpStatusCode >= 500 || 429 === o.httpStatusCode || o.httpStatusCode <= 0 && !eP() || "timeout" === o.error)) {
                        var s = 2 * this.flushInterval;
                        return o.retryAfter && (s = 1e3 * parseInt(o.retryAfter, 10) || s),
                        s = Math.min(6e5, s),
                        this.reportError("Error; retry in " + s + " ms"),
                        this.scheduleFlush(s),
                        g.resolve()
                    } else {
                        if (!eo.isObject(o) || 413 !== o.httpStatusCode)
                            return c();
                        if (!(n.length > 1))
                            return this.reportError("Single-event request too large; dropping", n),
                            this.resetBatchSize(),
                            c();
                        var h = Math.max(1, Math.floor(i / 2));
                        return this.batchSize = Math.min(this.batchSize, h, n.length - 1),
                        this.reportError("413 response; reducing batch size to " + this.batchSize),
                        this.resetFlush(),
                        g.resolve()
                    }
                } catch (e) {
                    this.reportError("Error handling API response", e),
                    this.resetFlush()
                }
            }, this)
              , u = {
                method: "POST",
                verbose: !0,
                ignore_json_errors: !0,
                timeout_ms: t
            };
            return e.unloading && (u.transport = "sendBeacon"),
            rs.log("MIXPANEL REQUEST:", s),
            this.sendRequestPromise(s, u).then(h)
        }, this)).catch(eo.bind(function(e) {
            this.reportError("Error flushing request queue", e),
            this.resetFlush()
        }, this))
    }
    ,
    ra.prototype.reportError = function(e, t) {
        if (rs.error.apply(rs.error, arguments),
        this.errorReporter)
            try {
                t instanceof Error || (t = Error(e)),
                this.errorReporter(e, t)
            } catch (e) {
                rs.error(e)
            }
    }
    ;
    var rk = "$set"
      , rE = "$set_once"
      , rS = "$unset"
      , rT = "$add"
      , rw = "$append"
      , rC = "$union"
      , rP = "$remove"
      , rI = {
        set_action: function(e, t) {
            var r = {}
              , i = {};
            return eo.isObject(e) ? eo.each(e, function(e, t) {
                this._is_reserved_property(t) || (i[t] = e)
            }, this) : i[e] = t,
            r[rk] = i,
            r
        },
        unset_action: function(e) {
            var t = {}
              , r = [];
            return eo.isArray(e) || (e = [e]),
            eo.each(e, function(e) {
                this._is_reserved_property(e) || r.push(e)
            }, this),
            t[rS] = r,
            t
        },
        set_once_action: function(e, t) {
            var r = {}
              , i = {};
            return eo.isObject(e) ? eo.each(e, function(e, t) {
                this._is_reserved_property(t) || (i[t] = e)
            }, this) : i[e] = t,
            r[rE] = i,
            r
        },
        union_action: function(e, t) {
            var r = {}
              , i = {};
            return eo.isObject(e) ? eo.each(e, function(e, t) {
                this._is_reserved_property(t) || (i[t] = eo.isArray(e) ? e : [e])
            }, this) : i[e] = eo.isArray(t) ? t : [t],
            r[rC] = i,
            r
        },
        append_action: function(e, t) {
            var r = {}
              , i = {};
            return eo.isObject(e) ? eo.each(e, function(e, t) {
                this._is_reserved_property(t) || (i[t] = e)
            }, this) : i[e] = t,
            r[rw] = i,
            r
        },
        remove_action: function(e, t) {
            var r = {}
              , i = {};
            return eo.isObject(e) ? eo.each(e, function(e, t) {
                this._is_reserved_property(t) || (i[t] = e)
            }, this) : i[e] = t,
            r[rP] = i,
            r
        },
        delete_action: function() {
            var e = {};
            return e.$delete = "",
            e
        }
    }
      , rB = function() {};
    eo.extend(rB.prototype, rI),
    rB.prototype._init = function(e, t, r) {
        this._mixpanel = e,
        this._group_key = t,
        this._group_id = r
    }
    ,
    rB.prototype.set = rf(function(e, t, r) {
        var i = this.set_action(e, t);
        return eo.isObject(e) && (r = t),
        this._send_request(i, r)
    }),
    rB.prototype.set_once = rf(function(e, t, r) {
        var i = this.set_once_action(e, t);
        return eo.isObject(e) && (r = t),
        this._send_request(i, r)
    }),
    rB.prototype.unset = rf(function(e, t) {
        var r = this.unset_action(e);
        return this._send_request(r, t)
    }),
    rB.prototype.union = rf(function(e, t, r) {
        eo.isObject(e) && (r = t);
        var i = this.union_action(e, t);
        return this._send_request(i, r)
    }),
    rB.prototype.delete = rf(function(e) {
        var t = this.delete_action();
        return this._send_request(t, e)
    }),
    rB.prototype.remove = rf(function(e, t, r) {
        var i = this.remove_action(e, t);
        return this._send_request(i, r)
    }),
    rB.prototype._send_request = function(e, t) {
        e.$group_key = this._group_key,
        e.$group_id = this._group_id,
        e.$token = this._get_config("token");
        var r = eo.encodeDates(e);
        return this._mixpanel._track_or_batch({
            type: "groups",
            data: r,
            endpoint: this._mixpanel.get_api_host("groups") + "/" + this._get_config("api_routes").groups,
            batcher: this._mixpanel.request_batchers.groups
        }, t)
    }
    ,
    rB.prototype._is_reserved_property = function(e) {
        return "$group_key" === e || "$group_id" === e
    }
    ,
    rB.prototype._get_config = function(e) {
        return this._mixpanel.get_config(e)
    }
    ,
    rB.prototype.toString = function() {
        return this._mixpanel.toString() + ".group." + this._group_key + "." + this._group_id
    }
    ,
    rB.prototype.remove = rB.prototype.remove,
    rB.prototype.set = rB.prototype.set,
    rB.prototype.set_once = rB.prototype.set_once,
    rB.prototype.union = rB.prototype.union,
    rB.prototype.unset = rB.prototype.unset,
    rB.prototype.toString = rB.prototype.toString;
    var rx = function() {};
    eo.extend(rx.prototype, rI),
    rx.prototype._init = function(e) {
        this._mixpanel = e
    }
    ,
    rx.prototype.set = rd(function(e, t, r) {
        var i = this.set_action(e, t);
        return eo.isObject(e) && (r = t),
        this._get_config("save_referrer") && this._mixpanel.persistence.update_referrer_info(document.referrer),
        i[rk] = eo.extend({}, eo.info.people_properties(), i[rk]),
        this._send_request(i, r)
    }),
    rx.prototype.set_once = rd(function(e, t, r) {
        var i = this.set_once_action(e, t);
        return eo.isObject(e) && (r = t),
        this._send_request(i, r)
    }),
    rx.prototype.unset = rd(function(e, t) {
        var r = this.unset_action(e);
        return this._send_request(r, t)
    }),
    rx.prototype.increment = rd(function(e, t, r) {
        var i = {}
          , n = {};
        return eo.isObject(e) ? (eo.each(e, function(e, t) {
            if (!this._is_reserved_property(t))
                if (isNaN(parseFloat(e)))
                    return void es.error("Invalid increment value passed to mixpanel.people.increment - must be a number");
                else
                    n[t] = e
        }, this),
        r = t) : (eo.isUndefined(t) && (t = 1),
        n[e] = t),
        i[rT] = n,
        this._send_request(i, r)
    }),
    rx.prototype.append = rd(function(e, t, r) {
        eo.isObject(e) && (r = t);
        var i = this.append_action(e, t);
        return this._send_request(i, r)
    }),
    rx.prototype.remove = rd(function(e, t, r) {
        eo.isObject(e) && (r = t);
        var i = this.remove_action(e, t);
        return this._send_request(i, r)
    }),
    rx.prototype.union = rd(function(e, t, r) {
        eo.isObject(e) && (r = t);
        var i = this.union_action(e, t);
        return this._send_request(i, r)
    }),
    rx.prototype.track_charge = rd(function() {
        es.error("mixpanel.people.track_charge() is deprecated and no longer has any effect.")
    }),
    rx.prototype.clear_charges = function(e) {
        return this.set("$transactions", [], e)
    }
    ,
    rx.prototype.delete_user = function() {
        if (!this._identify_called())
            return void es.error("mixpanel.people.delete_user() requires you to call identify() first");
        var e = {
            $delete: this._mixpanel.get_distinct_id()
        };
        return this._send_request(e)
    }
    ,
    rx.prototype.toString = function() {
        return this._mixpanel.toString() + ".people"
    }
    ,
    rx.prototype._send_request = function(e, t) {
        e.$token = this._get_config("token"),
        e.$distinct_id = this._mixpanel.get_distinct_id();
        var r = this._mixpanel.get_property("$device_id")
          , i = this._mixpanel.get_property("$user_id")
          , n = this._mixpanel.get_property("$had_persisted_distinct_id");
        r && (e.$device_id = r),
        i && (e.$user_id = i),
        n && (e.$had_persisted_distinct_id = n);
        var o = eo.encodeDates(e);
        return this._identify_called() ? this._mixpanel._track_or_batch({
            type: "people",
            data: o,
            endpoint: this._mixpanel.get_api_host("people") + "/" + this._get_config("api_routes").engage,
            batcher: this._mixpanel.request_batchers.people
        }, t) : (this._enqueue(e),
        eo.isUndefined(t) || t(this._get_config("verbose") ? {
            status: -1,
            error: null
        } : -1),
        eo.truncate(o, 255))
    }
    ,
    rx.prototype._get_config = function(e) {
        return this._mixpanel.get_config(e)
    }
    ,
    rx.prototype._identify_called = function() {
        return !0 === this._mixpanel._flags.identify_called
    }
    ,
    rx.prototype._enqueue = function(e) {
        rk in e ? this._mixpanel.persistence._add_to_people_queue(rk, e) : rE in e ? this._mixpanel.persistence._add_to_people_queue(rE, e) : rS in e ? this._mixpanel.persistence._add_to_people_queue(rS, e) : rT in e ? this._mixpanel.persistence._add_to_people_queue(rT, e) : rw in e ? this._mixpanel.persistence._add_to_people_queue(rw, e) : rP in e ? this._mixpanel.persistence._add_to_people_queue(rP, e) : rC in e ? this._mixpanel.persistence._add_to_people_queue(rC, e) : es.error("Invalid call to _enqueue():", e)
    }
    ,
    rx.prototype._flush_one_queue = function(e, t, r, i) {
        var n = this
          , o = eo.extend({}, this._mixpanel.persistence.load_queue(e))
          , s = o;
        !eo.isUndefined(o) && eo.isObject(o) && !eo.isEmptyObject(o) && (n._mixpanel.persistence._pop_from_people_queue(e, o),
        n._mixpanel.persistence.save(),
        i && (s = i(o)),
        t.call(n, s, function(t, i) {
            0 === t && n._mixpanel.persistence._add_to_people_queue(e, o),
            eo.isUndefined(r) || r(t, i)
        }))
    }
    ,
    rx.prototype._flush = function(e, t, r, i, n, o, s) {
        var a = this;
        this._flush_one_queue(rk, this.set, e),
        this._flush_one_queue(rE, this.set_once, i),
        this._flush_one_queue(rS, this.unset, o, function(e) {
            return eo.keys(e)
        }),
        this._flush_one_queue(rT, this.increment, t),
        this._flush_one_queue(rC, this.union, n);
        var c = this._mixpanel.persistence.load_queue(rw);
        if (!eo.isUndefined(c) && eo.isArray(c) && c.length)
            for (var h, u = function(e, t) {
                0 === e && a._mixpanel.persistence._add_to_people_queue(rw, h),
                eo.isUndefined(r) || r(e, t)
            }, l = c.length - 1; l >= 0; l--)
                h = (c = this._mixpanel.persistence.load_queue(rw)).pop(),
                a._mixpanel.persistence.save(),
                eo.isEmptyObject(h) || a.append(h, u);
        var p = this._mixpanel.persistence.load_queue(rP);
        if (!eo.isUndefined(p) && eo.isArray(p) && p.length)
            for (var d, f = function(e, t) {
                0 === e && a._mixpanel.persistence._add_to_people_queue(rP, d),
                eo.isUndefined(s) || s(e, t)
            }, _ = p.length - 1; _ >= 0; _--)
                d = (p = this._mixpanel.persistence.load_queue(rP)).pop(),
                a._mixpanel.persistence.save(),
                eo.isEmptyObject(d) || a.remove(d, f)
    }
    ,
    rx.prototype._is_reserved_property = function(e) {
        return "$distinct_id" === e || "$token" === e || "$device_id" === e || "$user_id" === e || "$had_persisted_distinct_id" === e
    }
    ,
    rx.prototype.set = rx.prototype.set,
    rx.prototype.set_once = rx.prototype.set_once,
    rx.prototype.unset = rx.prototype.unset,
    rx.prototype.increment = rx.prototype.increment,
    rx.prototype.append = rx.prototype.append,
    rx.prototype.remove = rx.prototype.remove,
    rx.prototype.union = rx.prototype.union,
    rx.prototype.track_charge = rx.prototype.track_charge,
    rx.prototype.clear_charges = rx.prototype.clear_charges,
    rx.prototype.delete_user = rx.prototype.delete_user,
    rx.prototype.toString = rx.prototype.toString;
    var rH = "__mps"
      , rA = "__mpso"
      , rO = "__mpus"
      , rM = "__mpa"
      , rL = "__mpap"
      , rN = "__mpr"
      , rR = "__mpu"
      , rF = "$people_distinct_id"
      , rD = "__alias"
      , rU = "__timers"
      , rq = [rH, rA, rO, rM, rL, rN, rR, rF, rD, rU]
      , r$ = function(e) {
        this.props = {},
        this.campaign_params_saved = !1,
        e.persistence_name ? this.name = "mp_" + e.persistence_name : this.name = "mp_" + e.token + "_mixpanel";
        var t = e.persistence;
        "cookie" !== t && "localStorage" !== t && (es.critical("Unknown persistence type " + t + "; falling back to cookie"),
        t = e.persistence = "cookie"),
        "localStorage" === t && eo.localStorage.is_supported() ? this.storage = eo.localStorage : this.storage = eo.cookie,
        this.load(),
        this.update_config(e),
        this.upgrade(),
        this.save()
    };
    r$.prototype.properties = function() {
        var e = {};
        return this.load(),
        eo.each(this.props, function(t, r) {
            eo.include(rq, r) || (e[r] = t)
        }),
        e
    }
    ,
    r$.prototype.load = function() {
        if (!this.disabled) {
            var e = this.storage.parse(this.name);
            e && (this.props = eo.extend({}, e))
        }
    }
    ,
    r$.prototype.upgrade = function() {
        var e, t;
        this.storage === eo.localStorage ? (e = eo.cookie.parse(this.name),
        eo.cookie.remove(this.name),
        eo.cookie.remove(this.name, !0),
        e && this.register_once(e)) : this.storage === eo.cookie && (t = eo.localStorage.parse(this.name),
        eo.localStorage.remove(this.name),
        t && this.register_once(t))
    }
    ,
    r$.prototype.save = function() {
        this.disabled || this.storage.set(this.name, ex(this.props), this.expire_days, this.cross_subdomain, this.secure, this.cross_site, this.cookie_domain)
    }
    ,
    r$.prototype.load_prop = function(e) {
        return this.load(),
        this.props[e]
    }
    ,
    r$.prototype.remove = function() {
        this.storage.remove(this.name, !1, this.cookie_domain),
        this.storage.remove(this.name, !0, this.cookie_domain)
    }
    ,
    r$.prototype.clear = function() {
        this.remove(),
        this.props = {}
    }
    ,
    r$.prototype.register_once = function(e, t, r) {
        return !!eo.isObject(e) && (void 0 === t && (t = "None"),
        this.expire_days = void 0 === r ? this.default_expiry : r,
        this.load(),
        eo.each(e, function(e, r) {
            this.props.hasOwnProperty(r) && this.props[r] !== t || (this.props[r] = e)
        }, this),
        this.save(),
        !0)
    }
    ,
    r$.prototype.register = function(e, t) {
        return !!eo.isObject(e) && (this.expire_days = void 0 === t ? this.default_expiry : t,
        this.load(),
        eo.extend(this.props, e),
        this.save(),
        !0)
    }
    ,
    r$.prototype.unregister = function(e) {
        this.load(),
        e in this.props && (delete this.props[e],
        this.save())
    }
    ,
    r$.prototype.update_search_keyword = function(e) {
        this.register(eo.info.searchInfo(e))
    }
    ,
    r$.prototype.update_referrer_info = function(e) {
        this.register_once({
            $initial_referrer: e || "$direct",
            $initial_referring_domain: eo.info.referringDomain(e) || "$direct"
        }, "")
    }
    ,
    r$.prototype.get_referrer_info = function() {
        return eo.strip_empty_properties({
            $initial_referrer: this.props.$initial_referrer,
            $initial_referring_domain: this.props.$initial_referring_domain
        })
    }
    ,
    r$.prototype.update_config = function(e) {
        this.default_expiry = this.expire_days = e.cookie_expiration,
        this.set_disabled(e.disable_persistence),
        this.set_cookie_domain(e.cookie_domain),
        this.set_cross_site(e.cross_site_cookie),
        this.set_cross_subdomain(e.cross_subdomain_cookie),
        this.set_secure(e.secure_cookie)
    }
    ,
    r$.prototype.set_disabled = function(e) {
        this.disabled = e,
        this.disabled ? this.remove() : this.save()
    }
    ,
    r$.prototype.set_cookie_domain = function(e) {
        e !== this.cookie_domain && (this.remove(),
        this.cookie_domain = e,
        this.save())
    }
    ,
    r$.prototype.set_cross_site = function(e) {
        e !== this.cross_site && (this.cross_site = e,
        this.remove(),
        this.save())
    }
    ,
    r$.prototype.set_cross_subdomain = function(e) {
        e !== this.cross_subdomain && (this.cross_subdomain = e,
        this.remove(),
        this.save())
    }
    ,
    r$.prototype.get_cross_subdomain = function() {
        return this.cross_subdomain
    }
    ,
    r$.prototype.set_secure = function(e) {
        e !== this.secure && (this.secure = !!e,
        this.remove(),
        this.save())
    }
    ,
    r$.prototype._add_to_people_queue = function(e, t) {
        var r = this._get_queue_key(e)
          , i = t[e]
          , n = this._get_or_create_queue(rk)
          , o = this._get_or_create_queue(rE)
          , s = this._get_or_create_queue(rS)
          , a = this._get_or_create_queue(rT)
          , c = this._get_or_create_queue(rC)
          , h = this._get_or_create_queue(rP, [])
          , u = this._get_or_create_queue(rw, []);
        r === rH ? (eo.extend(n, i),
        this._pop_from_people_queue(rT, i),
        this._pop_from_people_queue(rC, i),
        this._pop_from_people_queue(rS, i)) : r === rA ? (eo.each(i, function(e, t) {
            t in o || (o[t] = e)
        }),
        this._pop_from_people_queue(rS, i)) : r === rO ? eo.each(i, function(e) {
            eo.each([n, o, a, c], function(t) {
                e in t && delete t[e]
            }),
            eo.each(u, function(t) {
                e in t && delete t[e]
            }),
            s[e] = !0
        }) : r === rM ? (eo.each(i, function(e, t) {
            t in n ? n[t] += e : (t in a || (a[t] = 0),
            a[t] += e)
        }, this),
        this._pop_from_people_queue(rS, i)) : r === rR ? (eo.each(i, function(e, t) {
            eo.isArray(e) && (t in c || (c[t] = []),
            eo.each(e, function(e) {
                eo.include(c[t], e) || c[t].push(e)
            }))
        }),
        this._pop_from_people_queue(rS, i)) : r === rN ? (h.push(i),
        this._pop_from_people_queue(rw, i)) : r === rL && (u.push(i),
        this._pop_from_people_queue(rS, i)),
        es.log("MIXPANEL PEOPLE REQUEST (QUEUED, PENDING IDENTIFY):"),
        es.log(t),
        this.save()
    }
    ,
    r$.prototype._pop_from_people_queue = function(e, t) {
        var r = this.props[this._get_queue_key(e)];
        eo.isUndefined(r) || eo.each(t, function(t, i) {
            e === rw || e === rP ? eo.each(r, function(e) {
                e[i] === t && delete e[i]
            }) : delete r[i]
        }, this)
    }
    ,
    r$.prototype.load_queue = function(e) {
        return this.load_prop(this._get_queue_key(e))
    }
    ,
    r$.prototype._get_queue_key = function(e) {
        return e === rk ? rH : e === rE ? rA : e === rS ? rO : e === rT ? rM : e === rw ? rL : e === rP ? rN : e === rC ? rR : void es.error("Invalid queue:", e)
    }
    ,
    r$.prototype._get_or_create_queue = function(e, t) {
        var r = this._get_queue_key(e);
        return t = eo.isUndefined(t) ? {} : t,
        this.props[r] || (this.props[r] = t)
    }
    ,
    r$.prototype.set_event_timer = function(e, t) {
        var r = this.load_prop(rU) || {};
        r[e] = t,
        this.props[rU] = r,
        this.save()
    }
    ,
    r$.prototype.remove_event_timer = function(e) {
        var t = (this.load_prop(rU) || {})[e];
        return eo.isUndefined(t) || (delete this.props[rU][e],
        this.save()),
        t
    }
    ;
    var rj = function(e, t) {
        throw Error(e + " not available in this build.")
    }
      , rG = "mixpanel"
      , rV = "base64"
      , rz = "$device:"
      , rK = T.XMLHttpRequest && "withCredentials"in new XMLHttpRequest
      , rW = !rK && -1 === J.indexOf("MSIE") && -1 === J.indexOf("Mozilla")
      , rY = null;
    W.sendBeacon && (rY = function() {
        return W.sendBeacon.apply(W, arguments)
    }
    );
    var rX = {
        track: "track/",
        engage: "engage/",
        groups: "groups/",
        record: "record/",
        flags: "flags/",
        settings: "settings/"
    }
      , rQ = {
        api_host: "https://api-js.mixpanel.com",
        api_hosts: {},
        api_routes: rX,
        api_extra_query_params: {},
        api_method: "POST",
        api_transport: "XHR",
        api_payload_format: rV,
        app_host: "https://mixpanel.com",
        autocapture: !1,
        cdn: "https://cdn.mxpnl.com",
        cross_site_cookie: !1,
        cross_subdomain_cookie: !0,
        error_reporter: eI,
        flags: !1,
        persistence: "cookie",
        persistence_name: "",
        cookie_domain: "",
        cookie_name: "",
        loaded: eI,
        mp_loader: null,
        track_marketing: !0,
        track_pageview: !1,
        skip_first_touch_marketing: !1,
        store_google: !0,
        stop_utm_persistence: !1,
        save_referrer: !0,
        test: !1,
        verbose: !1,
        img: !1,
        debug: !1,
        track_links_timeout: 300,
        cookie_expiration: 365,
        upgrade: !1,
        disable_persistence: !1,
        disable_cookie: !1,
        secure_cookie: !1,
        ip: !0,
        opt_out_tracking_by_default: !1,
        opt_out_persistence_by_default: !1,
        opt_out_tracking_persistence_type: "localStorage",
        opt_out_tracking_cookie_prefix: null,
        property_blacklist: [],
        xhr_headers: {},
        ignore_dnt: !1,
        batch_requests: !0,
        batch_size: 50,
        batch_flush_interval_ms: 5e3,
        batch_request_timeout_ms: 9e4,
        batch_autostart: !0,
        hooks: {},
        record_allowed_iframe_origins: [],
        record_block_class: RegExp("^(mp-block|fs-exclude|amp-block|rr-block|ph-no-capture)$"),
        record_block_selector: "img, video, audio",
        record_canvas: !1,
        record_collect_fonts: !1,
        record_console: !0,
        record_heatmap_data: !1,
        recording_event_triggers: {},
        record_idle_timeout_ms: 18e5,
        record_mask_inputs: !0,
        record_max_ms: 864e5,
        record_min_ms: 0,
        record_network: !1,
        record_network_options: {},
        record_sessions_percent: 0,
        recorder_src: null,
        targeting_src: null,
        lib_base_path: "https://cdn.mxpnl.com/libs/",
        remote_settings_mode: "disabled"
    }
      , rJ = !1
      , rZ = function() {}
      , r0 = function(e, t, r) {
        var i, n = r === rG ? v : v[r];
        if (n && 0 === m)
            i = n;
        else {
            if (n && !eo.isArray(n))
                return void es.error("You have already initialized " + r);
            i = new rZ
        }
        if (i._cached_groups = {},
        i._init(e, t, r),
        i.people = new rx,
        i.people._init(i),
        !i.get_config("skip_first_touch_marketing")) {
            var o = eo.info.campaignParams(null)
              , s = {}
              , a = !1;
            eo.each(o, function(e, t) {
                s["initial_" + t] = e,
                e && (a = !0)
            }),
            a && i.people.set_once(s)
        }
        y.DEBUG = y.DEBUG || i.get_config("debug");
        var c = 0 === m ? "module" : "snippet";
        return T.dispatchEvent(new T.CustomEvent("$mp_sdk_to_extension_event",{
            detail: {
                instance: i,
                source: c,
                token: e,
                name: r,
                info: eo.info
            }
        })),
        !eo.isUndefined(n) && eo.isArray(n) && (i._execute_array.call(i.people, n.people),
        i._execute_array(n)),
        i
    };
    rZ.prototype.init = function(e, t, r) {
        if (eo.isUndefined(r))
            return void this.report_error("You must name your new library: init(token, config, name)");
        if (r === rG)
            return void this.report_error("You must initialize the main mixpanel object right after you include the Mixpanel js snippet");
        var i = r0(e, t, r);
        return v[r] = i,
        i._loaded(),
        i
    }
    ,
    rZ.prototype._init = function(e, t, r) {
        t = t || {},
        this.__loaded = !0,
        this.config = {};
        var i = {};
        if ("api_payload_format"in t || (t.api_host || rQ.api_host).match(/\.mixpanel\.com/) && (i.api_payload_format = "json"),
        this.hooks = {},
        this.set_config(eo.extend({}, rQ, i, t, {
            name: r,
            token: e,
            callback_fn: (r === rG ? r : rG + "." + r) + "._jsc"
        })),
        this.recorderManager = new t6({
            mixpanelInstance: this,
            getConfigFunc: eo.bind(this.get_config, this),
            setConfigFunc: eo.bind(this.set_config, this),
            getTabIdFunc: eo.bind(this.get_tab_id, this),
            reportErrorFunc: eo.bind(this.report_error, this),
            getDistinctIdFunc: eo.bind(this.get_distinct_id, this),
            recorderSrc: this.get_config("recorder_src"),
            targetingSrc: this.get_config("targeting_src"),
            libBasePath: this.get_config("lib_base_path"),
            loadExtraBundle: rj
        }),
        this._jsc = eI,
        this.__dom_loaded_queue = [],
        this.__request_queue = [],
        this.__disabled_events = [],
        this._flags = {
            disable_all_events: !1,
            identify_called: !1
        },
        this._remote_settings_strict_disabled = !1,
        this.request_batchers = {},
        this._batch_requests = this.get_config("batch_requests"),
        this._batch_requests)
            if (eo.localStorage.is_supported(!0) && rK) {
                if (this.init_batchers(),
                rY && T.addEventListener) {
                    var n = eo.bind(function() {
                        this.request_batchers.events.stopped || this.request_batchers.events.flush({
                            unloading: !0
                        })
                    }, this);
                    T.addEventListener("pagehide", function(e) {
                        e.persisted && n()
                    }),
                    T.addEventListener("visibilitychange", function() {
                        "hidden" === Y.visibilityState && n()
                    })
                }
            } else
                this._batch_requests = !1,
                es.log("Turning off Mixpanel request-queueing; needs XHR and localStorage support"),
                eo.each(this.get_batcher_configs(), function(e) {
                    es.log("Clearing batch queue " + e.queue_key),
                    eo.localStorage.remove(e.queue_key)
                });
        this.persistence = this.cookie = new r$(this.config),
        this.unpersisted_superprops = {},
        this._gdpr_init();
        var o = eo.UUID();
        this.get_distinct_id() || this.register_once({
            distinct_id: rz + o,
            $device_id: o
        }, ""),
        this.flags = new tX({
            getFullApiRoute: eo.bind(function() {
                return this.get_api_host("flags") + "/" + this.get_config("api_routes").flags
            }, this),
            getConfigFunc: eo.bind(this.get_config, this),
            setConfigFunc: eo.bind(this.set_config, this),
            getPropertyFunc: eo.bind(this.get_property, this),
            trackingFunc: eo.bind(this.track, this),
            loadExtraBundle: rj,
            targetingSrc: this.get_config("targeting_src") || this.get_config("lib_base_path") + E
        }),
        this.flags.init(),
        this.flags = this.flags,
        this._init_tab_id();
        var s = this.get_config("remote_settings_mode");
        "strict" === s || "fallback" === s ? this.__session_recording_init_promise = this._fetch_remote_settings(s).then(eo.bind(function() {
            return this._check_and_start_session_recording()
        }, this)) : this.__session_recording_init_promise = this._check_and_start_session_recording(),
        this.autocapture = new tN(this),
        this.autocapture.init()
    }
    ,
    rZ.prototype._init_tab_id = function() {
        if (this.get_config("disable_persistence"))
            es.log("Tab ID initialization skipped due to disable_persistence config");
        else if (eo.sessionStorage.is_supported())
            try {
                var e = this.get_config("name") + "_" + this.get_config("token")
                  , t = "mp_tab_id_" + e
                  , r = "mp_gen_new_tab_id_" + e;
                (eo.sessionStorage.get(r) || !eo.sessionStorage.get(t)) && eo.sessionStorage.set(t, "$tab-" + eo.UUID()),
                eo.sessionStorage.set(r, "1"),
                this.tab_id = eo.sessionStorage.get(t),
                T.addEventListener("beforeunload", function() {
                    eo.sessionStorage.remove(r)
                })
            } catch (e) {
                this.report_error("Error initializing tab id", e)
            }
        else
            this.report_error("Session storage is not supported, cannot keep track of unique tab ID.")
    }
    ,
    rZ.prototype.get_tab_id = function() {
        return this.tab_id || null
    }
    ,
    rZ.prototype._check_and_start_session_recording = rp(function(e) {
        return this.recorderManager.checkAndStartSessionRecording(e)
    }),
    rZ.prototype._start_recording_on_event = eh(function(e, t) {
        this.__session_recording_init_promise && this.__session_recording_init_promise.then(eo.bind(function() {
            if (!this._remote_settings_strict_disabled)
                return this.recorderManager.startRecordingOnEvent(e, t)
        }, this))
    }),
    rZ.prototype.start_session_recording = function() {
        return this._check_and_start_session_recording(!0)
    }
    ,
    rZ.prototype.stop_session_recording = function() {
        return this.recorderManager.stopSessionRecording()
    }
    ,
    rZ.prototype.pause_session_recording = function() {
        return this.recorderManager.pauseSessionRecording()
    }
    ,
    rZ.prototype.resume_session_recording = function() {
        return this.recorderManager.resumeSessionRecording()
    }
    ,
    rZ.prototype.is_recording_heatmap_data = function() {
        return this.recorderManager.isRecordingHeatmapData()
    }
    ,
    rZ.prototype.get_session_recording_properties = function() {
        return this.recorderManager.getSessionRecordingProperties()
    }
    ,
    rZ.prototype.get_session_replay_url = function() {
        return this.recorderManager.getSessionReplayUrl()
    }
    ,
    rZ.prototype.__get_recorder = function() {
        return this.recorderManager.getRecorder()
    }
    ,
    rZ.prototype.__get_recording_init_promise = function() {
        return this.__session_recording_init_promise
    }
    ,
    rZ.prototype._loaded = function() {
        if (this.get_config("loaded")(this),
        this._set_default_superprops(),
        this.people.set_once(this.persistence.get_referrer_info()),
        this.get_config("store_google") && this.get_config("stop_utm_persistence")) {
            var e = eo.info.campaignParams(null);
            eo.each(e, (function(e, t) {
                this.unregister(t)
            }
            ).bind(this))
        }
    }
    ,
    rZ.prototype._set_default_superprops = function() {
        this.persistence.update_search_keyword(Y.referrer),
        this.get_config("store_google") && !this.get_config("stop_utm_persistence") && this.register(eo.info.campaignParams()),
        this.get_config("save_referrer") && this.persistence.update_referrer_info(Y.referrer)
    }
    ,
    rZ.prototype._dom_loaded = function() {
        eo.each(this.__dom_loaded_queue, function(e) {
            this._track_dom.apply(this, e)
        }, this),
        this.has_opted_out_tracking() || eo.each(this.__request_queue, function(e) {
            this._send_request.apply(this, e)
        }, this),
        delete this.__dom_loaded_queue,
        delete this.__request_queue
    }
    ,
    rZ.prototype._track_dom = function(e, t) {
        if (this.get_config("img"))
            return this.report_error("You can't use DOM tracking functions with img = true."),
            !1;
        if (!rJ)
            return this.__dom_loaded_queue.push([e, t]),
            !1;
        var r = new e().init(this);
        return r.track.apply(r, t)
    }
    ,
    rZ.prototype._prepare_callback = function(e, t) {
        if (eo.isUndefined(e))
            return null;
        if (rK)
            return function(r) {
                e(r, t)
            }
            ;
        var r = this._jsc
          , i = "" + Math.floor(1e8 * Math.random())
          , n = this.get_config("callback_fn") + "[" + i + "]";
        return r[i] = function(n) {
            delete r[i],
            e(n, t)
        }
        ,
        n
    }
    ,
    rZ.prototype._send_request = function(e, t, r, i) {
        var n = !0;
        if (rW)
            return this.__request_queue.push(arguments),
            n;
        var o = {
            method: this.get_config("api_method"),
            transport: this.get_config("api_transport"),
            verbose: this.get_config("verbose")
        }
          , s = null;
        !i && (eo.isFunction(r) || "string" == typeof r) && (i = r,
        r = null),
        r = eo.extend(o, r || {}),
        rK || (r.method = "GET");
        var a = "POST" === r.method
          , c = rY && a && "sendbeacon" === r.transport.toLowerCase()
          , h = r.verbose;
        t.verbose && (h = !0),
        this.get_config("test") && (t.test = 1),
        h && (t.verbose = 1),
        this.get_config("img") && (t.img = 1),
        !rK && (i ? t.callback = i : (h || this.get_config("test")) && (t.callback = "(function(){})")),
        t.ip = +!!this.get_config("ip"),
        t._ = new Date().getTime().toString(),
        a && (s = "data=" + encodeURIComponent(t.data),
        delete t.data),
        eo.extend(t, this.get_config("api_extra_query_params")),
        e += "?" + eo.HTTPBuildQuery(t);
        var u = this;
        if ("img"in t) {
            var l = Y.createElement("img");
            l.src = e,
            Y.body.appendChild(l)
        } else if (c) {
            try {
                n = rY(e, s)
            } catch (e) {
                u.report_error(e),
                n = !1
            }
            try {
                i && i(+!!n)
            } catch (e) {
                u.report_error(e)
            }
        } else if (rK)
            try {
                var p = new XMLHttpRequest;
                p.open(r.method, e, !0);
                var d = this.get_config("xhr_headers");
                if (a && (d["Content-Type"] = "application/x-www-form-urlencoded"),
                eo.each(d, function(e, t) {
                    p.setRequestHeader(t, e)
                }),
                r.timeout_ms && void 0 !== p.timeout) {
                    p.timeout = r.timeout_ms;
                    var f = new Date().getTime()
                }
                p.withCredentials = !0,
                p.onreadystatechange = function() {
                    if (4 === p.readyState) {
                        if (200 === p.status) {
                            if (i)
                                if (h) {
                                    try {
                                        e = eo.JSONDecode(p.responseText)
                                    } catch (t) {
                                        if (u.report_error(t),
                                        !r.ignore_json_errors)
                                            return;
                                        e = p.responseText
                                    }
                                    i(e)
                                } else
                                    i(Number(p.responseText))
                        } else if (t = p.timeout && !p.status && new Date().getTime() - f >= p.timeout ? "timeout" : "Bad HTTP status: " + p.status + " " + p.statusText,
                        u.report_error(t),
                        i)
                            if (h) {
                                var e, t, n = p.responseHeaders || {};
                                i({
                                    status: 0,
                                    httpStatusCode: p.status,
                                    error: t,
                                    retryAfter: n["Retry-After"]
                                })
                            } else
                                i(0)
                    }
                }
                ,
                p.send(s)
            } catch (e) {
                u.report_error(e),
                n = !1
            }
        else {
            var _ = Y.createElement("script");
            _.type = "text/javascript",
            _.async = !0,
            _.defer = !0,
            _.src = e;
            var g = Y.getElementsByTagName("script")[0];
            g.parentNode.insertBefore(_, g)
        }
        return n
    }
    ,
    rZ.prototype._fetch_remote_settings = function(e) {
        var t = this
          , r = function() {
            "strict" === e && (t.set_config({
                record_sessions_percent: 0
            }),
            t._remote_settings_strict_disabled = !0)
        };
        if (!T.AbortController)
            return es.critical("Remote settings unavailable: missing minimum required APIs"),
            r(),
            Promise.resolve();
        var i = this.get_api_host("settings") + "/" + this.get_config("api_routes").settings
          , n = {
            $lib_version: y.LIB_VERSION,
            mp_lib: "web",
            sdk_config: "1"
        }
          , o = eo.HTTPBuildQuery(n)
          , s = new AbortController
          , a = setTimeout(function() {
            s.abort()
        }, 500)
          , c = {
            method: "GET",
            headers: {
                Authorization: "Basic " + btoa(t.get_config("token") + ":")
            },
            signal: s.signal
        };
        return T.fetch(i + "?" + o, c).then(function(e) {
            if (clearTimeout(a),
            !e.ok) {
                es.critical("Network response was not ok"),
                r();
                return
            }
            return e.json()
        }).then(function(e) {
            if (e && e.sdk_config && e.sdk_config.config) {
                var i = e.sdk_config.config
                  , n = {};
                eo.each(i, function(e, t) {
                    rQ.hasOwnProperty(t) && (n[t] = e)
                }),
                eo.isEmptyObject(n) ? (es.critical("No valid config keys found in remote settings."),
                r()) : t.set_config(n)
            } else
                r()
        }).catch(function(e) {
            clearTimeout(a),
            es.critical("Failed to fetch remote settings", e),
            r()
        })
    }
    ,
    rZ.prototype._execute_array = function(e) {
        var t, r = [], i = [], n = [];
        eo.each(e, function(e) {
            e && (t = e[0],
            eo.isArray(t) ? n.push(e) : "function" == typeof e ? e.call(this) : eo.isArray(e) && "alias" === t ? r.push(e) : eo.isArray(e) && -1 !== t.indexOf("track") && "function" == typeof this[t] ? n.push(e) : i.push(e))
        }, this);
        var o = function(e, t) {
            eo.each(e, function(e) {
                if (eo.isArray(e[0])) {
                    var r = t;
                    eo.each(e, function(e) {
                        r = r[e[0]].apply(r, e.slice(1))
                    })
                } else
                    this[e[0]].apply(this, e.slice(1))
            }, t)
        };
        o(r, this),
        o(i, this),
        o(n, this)
    }
    ,
    rZ.prototype.are_batchers_initialized = function() {
        return !!this.request_batchers.events
    }
    ,
    rZ.prototype.get_batcher_configs = function() {
        var e = "__mpq_" + this.get_config("token");
        return this._batcher_configs = this._batcher_configs || {
            events: {
                type: "events",
                api_name: "track",
                queue_key: e + "_ev"
            },
            people: {
                type: "people",
                api_name: "engage",
                queue_key: e + "_pp"
            },
            groups: {
                type: "groups",
                api_name: "groups",
                queue_key: e + "_gr"
            }
        },
        this._batcher_configs
    }
    ,
    rZ.prototype.init_batchers = function() {
        if (!this.are_batchers_initialized()) {
            var e = eo.bind(function(e) {
                return new ra(e.queue_key,{
                    libConfig: this.config,
                    errorReporter: this.get_config("error_reporter"),
                    sendRequestFunc: eo.bind(function(t, r, i) {
                        var n = this.get_config("api_routes");
                        this._send_request(this.get_api_host(e.api_name) + "/" + n[e.api_name], this._encode_data_for_request(t), r, this._prepare_callback(i, t))
                    }, this),
                    beforeSendHook: eo.bind(function(t) {
                        var r = this._run_hook("before_send_" + e.type, t);
                        return r ? r[0] : null
                    }, this),
                    stopAllBatchingFunc: eo.bind(this.stop_batch_senders, this),
                    usePersistence: !0
                })
            }, this)
              , t = this.get_batcher_configs();
            this.request_batchers = {
                events: e(t.events),
                people: e(t.people),
                groups: e(t.groups)
            }
        }
        this.get_config("batch_autostart") && this.start_batch_senders()
    }
    ,
    rZ.prototype.start_batch_senders = function() {
        this._batchers_were_started = !0,
        this.are_batchers_initialized() && (this._batch_requests = !0,
        eo.each(this.request_batchers, function(e) {
            e.start()
        }))
    }
    ,
    rZ.prototype.stop_batch_senders = function() {
        this._batch_requests = !1,
        eo.each(this.request_batchers, function(e) {
            e.stop(),
            e.clear()
        })
    }
    ,
    rZ.prototype.push = function(e) {
        this._execute_array([e])
    }
    ,
    rZ.prototype.enable = function(e) {
        var t, r, i, n;
        if (void 0 === e)
            this._flags.disable_all_events = !1;
        else {
            for (i = 0,
            t = {},
            r = []; i < e.length; i++)
                t[e[i]] = !0;
            for (n = 0; n < this.__disabled_events.length; n++)
                t[this.__disabled_events[n]] || r.push(this.__disabled_events[n]);
            this.__disabled_events = r
        }
    }
    ,
    rZ.prototype.disable = function(e) {
        void 0 === e ? this._flags.disable_all_events = !0 : this.__disabled_events = this.__disabled_events.concat(e)
    }
    ,
    rZ.prototype._encode_data_for_request = function(e) {
        var t = ex(e);
        return this.get_config("api_payload_format") === rV && (t = eo.base64Encode(t)),
        {
            data: t
        }
    }
    ,
    rZ.prototype._track_or_batch = function(e, t) {
        var r = eo.truncate(e.data, 255)
          , i = e.endpoint
          , n = e.batcher
          , o = e.should_send_immediately
          , s = e.send_request_options || {};
        t = t || eI;
        var a = !0
          , c = eo.bind(function() {
            return (!s.skip_hooks && (r = this._run_hook("before_send_" + e.type, r)) && (r = r[0]),
            r) ? (es.log("MIXPANEL REQUEST:"),
            es.log(r),
            this._send_request(i, this._encode_data_for_request(r), s, this._prepare_callback(t, r))) : null
        }, this);
        return this._batch_requests && !o ? n.enqueue(r).then(function(e) {
            e ? t(1, r) : c()
        }) : a = c(),
        a && r
    }
    ,
    rZ.prototype.track = rp(function(e, t, r, i) {
        if (!(r && r.skip_hooks)) {
            if (null === (n = this._run_hook("before_track", e, t)))
                return;
            e = n[0],
            t = n[1]
        }
        i || "function" != typeof r || (i = r,
        r = null);
        var n, o = (r = r || {}).transport;
        o && (r.transport = o);
        var s = r.send_immediately;
        if ("function" != typeof i && (i = eI),
        eo.isUndefined(e))
            return void this.report_error("No event name provided to mixpanel.track");
        if (this._event_is_disabled(e))
            return void i(0);
        (t = eo.extend({}, t)).token = this.get_config("token");
        var a = this.persistence.remove_event_timer(e);
        if (!eo.isUndefined(a)) {
            var c = new Date().getTime() - a;
            t.$duration = parseFloat((c / 1e3).toFixed(3))
        }
        this._set_default_superprops();
        var h = this.get_config("track_marketing") ? eo.info.marketingParams() : {};
        t = eo.extend({}, eo.info.properties({
            mp_loader: this.get_config("mp_loader")
        }), h, this.persistence.properties(), this.unpersisted_superprops, this.get_session_recording_properties(), t);
        var u = this.get_config("property_blacklist");
        eo.isArray(u) ? eo.each(u, function(e) {
            delete t[e]
        }) : this.report_error("Invalid value for property_blacklist config: " + u),
        this._start_recording_on_event(e, t);
        var l = {
            event: e,
            properties: t
        };
        return n = this._track_or_batch({
            type: "events",
            data: l,
            endpoint: this.get_api_host("events") + "/" + this.get_config("api_routes").track,
            batcher: this.request_batchers.events,
            should_send_immediately: s,
            send_request_options: r
        }, i),
        this.flags && this.flags.checkFirstTimeEvents && this.flags.checkFirstTimeEvents(e, t),
        n
    }),
    rZ.prototype.set_group = rp(function(e, t, r) {
        eo.isArray(t) || (t = [t]);
        var i = {};
        return i[e] = t,
        this.register(i),
        this.people.set(e, t, r)
    }),
    rZ.prototype.add_group = rp(function(e, t, r) {
        var i = this.get_property(e)
          , n = {};
        return void 0 === i ? (n[e] = [t],
        this.register(n)) : -1 === i.indexOf(t) && (i.push(t),
        n[e] = i,
        this.register(n)),
        this.people.union(e, t, r)
    }),
    rZ.prototype.remove_group = rp(function(e, t, r) {
        var i = this.get_property(e);
        if (void 0 !== i) {
            var n = i.indexOf(t);
            n > -1 && (i.splice(n, 1),
            this.register({
                group_key: i
            })),
            0 === i.length && this.unregister(e)
        }
        return this.people.remove(e, t, r)
    }),
    rZ.prototype.track_with_groups = rp(function(e, t, r, i) {
        var n = eo.extend({}, t || {});
        return eo.each(r, function(e, t) {
            null != e && (n[t] = e)
        }),
        this.track(e, n, i)
    }),
    rZ.prototype._create_map_key = function(e, t) {
        return e + "_" + JSON.stringify(t)
    }
    ,
    rZ.prototype._remove_group_from_cache = function(e, t) {
        delete this._cached_groups[this._create_map_key(e, t)]
    }
    ,
    rZ.prototype.get_group = function(e, t) {
        var r = this._create_map_key(e, t)
          , i = this._cached_groups[r];
        return (void 0 === i || i._group_key !== e || i._group_id !== t) && ((i = new rB)._init(this, e, t),
        this._cached_groups[r] = i),
        i
    }
    ,
    rZ.prototype.track_pageview = rp(function(e, t) {
        "object" != typeof e && (e = {});
        var r = (t = t || {}).event_name || "$mp_web_page_view"
          , i = eo.extend(eo.info.mpPageViewProperties(), eo.info.campaignParams(), eo.info.clickParams())
          , n = eo.extend({}, i, e);
        return this.is_recording_heatmap_data() && (n.$captured_for_heatmap = !0),
        this.track(r, n)
    }),
    rZ.prototype.track_links = function() {
        return this._track_dom.call(this, t9, arguments)
    }
    ,
    rZ.prototype.track_forms = function() {
        return this._track_dom.call(this, t8, arguments)
    }
    ,
    rZ.prototype.time_event = function(e) {
        eo.isUndefined(e) ? this.report_error("No event name provided to mixpanel.time_event") : this._event_is_disabled(e) || this.persistence.set_event_timer(e, new Date().getTime())
    }
    ;
    var r1 = {
        persistent: !0
    }
      , r2 = function(e) {
        var t;
        return t = eo.isObject(e) ? e : eo.isUndefined(e) ? {} : {
            days: e
        },
        eo.extend({}, r1, t)
    };
    rZ.prototype.register = function(e, t) {
        var r = this._run_hook("before_register", e, t);
        if (null !== r) {
            e = r[0];
            var i = r2(t = r[1]);
            i.persistent ? this.persistence.register(e, i.days) : eo.extend(this.unpersisted_superprops, e)
        }
    }
    ,
    rZ.prototype.register_once = function(e, t, r) {
        var i = this._run_hook("before_register_once", e, t, r);
        if (null !== i) {
            e = i[0],
            t = i[1];
            var n = r2(r = i[2]);
            n.persistent ? this.persistence.register_once(e, t, n.days) : (void 0 === t && (t = "None"),
            eo.each(e, function(e, r) {
                this.unpersisted_superprops.hasOwnProperty(r) && this.unpersisted_superprops[r] !== t || (this.unpersisted_superprops[r] = e)
            }, this))
        }
    }
    ,
    rZ.prototype.unregister = function(e, t) {
        var r = this._run_hook("before_unregister", e, t);
        null !== r && (e = r[0],
        (t = r2(t = r[1])).persistent ? this.persistence.unregister(e) : delete this.unpersisted_superprops[e])
    }
    ,
    rZ.prototype._register_single = function(e, t) {
        var r = {};
        r[e] = t,
        this.register(r)
    }
    ,
    rZ.prototype.identify = function(e, t, r, i, n, o, s, a) {
        var c = this._run_hook("before_identify", e);
        if (null === c)
            return -1;
        e = c[0];
        var h = this.get_distinct_id();
        if (e && h !== e) {
            if ("string" == typeof e && 0 === e.indexOf(rz))
                return this.report_error("distinct_id cannot have $device: prefix"),
                -1;
            this.register({
                $user_id: e
            })
        }
        this.get_property("$device_id") || this.register_once({
            $had_persisted_distinct_id: !0,
            $device_id: h
        }, ""),
        e !== h && e !== this.get_property(rD) && (this.unregister(rD),
        this.register({
            distinct_id: e
        })),
        this._flags.identify_called = !0,
        this.people._flush(t, r, i, n, o, s, a),
        e !== h && this.track("$identify", {
            distinct_id: e,
            $anon_distinct_id: h
        }, {
            skip_hooks: !0
        }),
        e !== h && this.flags.fetchFlags().catch(function() {
            es.error("[flags] Error fetching flags during identify")
        })
    }
    ,
    rZ.prototype.reset = function() {
        this.stop_session_recording(),
        this.persistence.clear(),
        this._flags.identify_called = !1;
        var e = eo.UUID();
        this.register_once({
            distinct_id: rz + e,
            $device_id: e
        }, ""),
        this._check_and_start_session_recording(),
        this.flags.reset()
    }
    ,
    rZ.prototype.get_distinct_id = function() {
        return this.get_property("distinct_id")
    }
    ,
    rZ.prototype.alias = function(e, t) {
        if (e === this.get_property(rF))
            return this.report_error("Attempting to create alias for existing People user - aborting."),
            -2;
        var r = this;
        return (eo.isUndefined(t) && (t = this.get_distinct_id()),
        e !== t) ? (this._register_single(rD, e),
        this.track("$create_alias", {
            alias: e,
            distinct_id: t
        }, {
            skip_hooks: !0
        }, function() {
            r.identify(e)
        })) : (this.report_error("alias matches current distinct_id - skipping api call."),
        this.identify(e),
        -1)
    }
    ,
    rZ.prototype.name_tag = function(e) {
        this._register_single("mp_name_tag", e)
    }
    ,
    rZ.prototype.set_config = function(e) {
        eo.isObject(e) && (eo.extend(this.config, e),
        e.batch_size && eo.each(this.request_batchers, function(e) {
            e.resetBatchSize()
        }),
        this.get_config("persistence_name") || (this.config.persistence_name = this.config.cookie_name),
        this.get_config("disable_persistence") || (this.config.disable_persistence = this.config.disable_cookie),
        this.persistence && this.persistence.update_config(this.config),
        y.DEBUG = y.DEBUG || this.get_config("debug"),
        ("autocapture"in e || "record_heatmap_data"in e) && this.autocapture && this.autocapture.init(),
        eo.isObject(e.hooks) && (this.hooks = {},
        eo.each(e.hooks, function(e, t) {
            if (eo.isFunction(e))
                this.hooks[t] = [e];
            else if (eo.isArray(e)) {
                this.hooks[t] = [];
                for (var r = 0; r < e.length; r++)
                    eo.isFunction(e[r]) || es.critical("Invalid hook added. Hook is not a function"),
                    this.hooks[t].push(e[r])
            } else
                es.critical("Invalid hooks added. Ensure that the hook values passed into config.hooks are functions or arrays of functions.")
        }, this)))
    }
    ,
    rZ.prototype.get_config = function(e) {
        return this.config[e]
    }
    ,
    rZ.prototype._run_hook = function(e) {
        var t = G.call(arguments, 1);
        return eo.each(this.hooks[e], function(r) {
            if (null === t)
                return null;
            var i = r.apply(this, t);
            void 0 === i ? (this.report_error(e + " hook did not return a valid value"),
            t = null) : (eo.isArray(i) || (i = [i]),
            t.splice.apply(t, [0, i.length].concat(i)))
        }, this),
        t
    }
    ,
    rZ.prototype.get_property = function(e) {
        return this.persistence.load_prop([e])
    }
    ,
    rZ.prototype.get_api_host = function(e) {
        return this.get_config("api_hosts")[e] || this.get_config("api_host")
    }
    ,
    rZ.prototype.toString = function() {
        var e = this.get_config("name");
        return e !== rG && (e = rG + "." + e),
        e
    }
    ,
    rZ.prototype._event_is_disabled = function(e) {
        return eo.isBlockedUA(J) || this._flags.disable_all_events || eo.include(this.__disabled_events, e)
    }
    ,
    rZ.prototype._gdpr_init = function() {
        "localStorage" === this.get_config("opt_out_tracking_persistence_type") && eo.localStorage.is_supported() && (!this.has_opted_in_tracking() && this.has_opted_in_tracking({
            persistence_type: "cookie"
        }) && this.opt_in_tracking({
            enable_persistence: !1
        }),
        !this.has_opted_out_tracking() && this.has_opted_out_tracking({
            persistence_type: "cookie"
        }) && this.opt_out_tracking({
            clear_persistence: !1
        }),
        this.clear_opt_in_out_tracking({
            persistence_type: "cookie",
            enable_persistence: !1
        })),
        this.has_opted_out_tracking() ? this._gdpr_update_persistence({
            clear_persistence: !0
        }) : !this.has_opted_in_tracking() && (this.get_config("opt_out_tracking_by_default") || eo.cookie.get("mp_optout")) && (eo.cookie.remove("mp_optout"),
        this.opt_out_tracking({
            clear_persistence: this.get_config("opt_out_persistence_by_default")
        }))
    }
    ,
    rZ.prototype._gdpr_update_persistence = function(e) {
        var t;
        if (e && e.clear_persistence)
            t = !0;
        else {
            if (!e || !e.enable_persistence)
                return;
            t = !1
        }
        this.get_config("disable_persistence") || this.persistence.disabled === t || this.persistence.set_disabled(t),
        t ? (this.stop_batch_senders(),
        this.stop_session_recording()) : this._batchers_were_started && this.start_batch_senders()
    }
    ,
    rZ.prototype._gdpr_call_func = function(e, t) {
        return t = eo.extend({
            track: eo.bind(this.track, this),
            persistence_type: this.get_config("opt_out_tracking_persistence_type"),
            cookie_prefix: this.get_config("opt_out_tracking_cookie_prefix"),
            cookie_expiration: this.get_config("cookie_expiration"),
            cross_site_cookie: this.get_config("cross_site_cookie"),
            cross_subdomain_cookie: this.get_config("cross_subdomain_cookie"),
            cookie_domain: this.get_config("cookie_domain"),
            secure_cookie: this.get_config("secure_cookie"),
            ignore_dnt: this.get_config("ignore_dnt")
        }, t),
        eo.localStorage.is_supported() || (t.persistence_type = "cookie"),
        e(this.get_config("token"), {
            track: t.track,
            trackEventName: t.track_event_name,
            trackProperties: t.track_properties,
            persistenceType: t.persistence_type,
            persistencePrefix: t.cookie_prefix,
            cookieDomain: t.cookie_domain,
            cookieExpiration: t.cookie_expiration,
            crossSiteCookie: t.cross_site_cookie,
            crossSubdomainCookie: t.cross_subdomain_cookie,
            secureCookie: t.secure_cookie,
            ignoreDnt: t.ignore_dnt
        })
    }
    ,
    rZ.prototype.opt_in_tracking = function(e) {
        e = eo.extend({
            enable_persistence: !0
        }, e),
        this._gdpr_call_func(rc, e),
        this._gdpr_update_persistence(e)
    }
    ,
    rZ.prototype.opt_out_tracking = function(e) {
        (e = eo.extend({
            clear_persistence: !0,
            delete_user: !0
        }, e)).delete_user && this.people && this.people._identify_called() && (this.people.delete_user(),
        this.people.clear_charges()),
        this._gdpr_call_func(rh, e),
        this._gdpr_update_persistence(e)
    }
    ,
    rZ.prototype.has_opted_in_tracking = function(e) {
        return this._gdpr_call_func(ru, e)
    }
    ,
    rZ.prototype.has_opted_out_tracking = function(e) {
        return this._gdpr_call_func(rl, e)
    }
    ,
    rZ.prototype.clear_opt_in_out_tracking = function(e) {
        e = eo.extend({
            enable_persistence: !0
        }, e),
        this._gdpr_call_func(r_, e),
        this._gdpr_update_persistence(e)
    }
    ,
    rZ.prototype.report_error = function(e, t) {
        es.error.apply(es.error, arguments);
        try {
            t || e instanceof Error || (e = Error(e)),
            this.get_config("error_reporter")(e, t)
        } catch (e) {
            es.error(e)
        }
    }
    ,
    rZ.prototype.add_hook = function(e, t) {
        this.hooks[e] || (this.hooks[e] = []),
        this.hooks[e].push(t)
    }
    ,
    rZ.prototype.remove_hook = function(e, t) {
        var r;
        this.hooks[e] && (-1 !== (r = this.hooks[e].indexOf(t)) ? this.hooks[e].splice(r, 1) : es.log("remove_hook failed. Matching hook was not found"))
    }
    ,
    rZ.prototype.init = rZ.prototype.init,
    rZ.prototype.reset = rZ.prototype.reset,
    rZ.prototype.enable = rZ.prototype.enable,
    rZ.prototype.disable = rZ.prototype.disable,
    rZ.prototype.time_event = rZ.prototype.time_event,
    rZ.prototype.track = rZ.prototype.track,
    rZ.prototype.track_links = rZ.prototype.track_links,
    rZ.prototype.track_forms = rZ.prototype.track_forms,
    rZ.prototype.track_pageview = rZ.prototype.track_pageview,
    rZ.prototype.register = rZ.prototype.register,
    rZ.prototype.register_once = rZ.prototype.register_once,
    rZ.prototype.unregister = rZ.prototype.unregister,
    rZ.prototype.identify = rZ.prototype.identify,
    rZ.prototype.alias = rZ.prototype.alias,
    rZ.prototype.name_tag = rZ.prototype.name_tag,
    rZ.prototype.set_config = rZ.prototype.set_config,
    rZ.prototype.get_config = rZ.prototype.get_config,
    rZ.prototype.get_api_host = rZ.prototype.get_api_host,
    rZ.prototype.get_property = rZ.prototype.get_property,
    rZ.prototype.get_distinct_id = rZ.prototype.get_distinct_id,
    rZ.prototype.toString = rZ.prototype.toString,
    rZ.prototype.opt_out_tracking = rZ.prototype.opt_out_tracking,
    rZ.prototype.opt_in_tracking = rZ.prototype.opt_in_tracking,
    rZ.prototype.has_opted_out_tracking = rZ.prototype.has_opted_out_tracking,
    rZ.prototype.has_opted_in_tracking = rZ.prototype.has_opted_in_tracking,
    rZ.prototype.clear_opt_in_out_tracking = rZ.prototype.clear_opt_in_out_tracking,
    rZ.prototype.get_group = rZ.prototype.get_group,
    rZ.prototype.set_group = rZ.prototype.set_group,
    rZ.prototype.add_group = rZ.prototype.add_group,
    rZ.prototype.remove_group = rZ.prototype.remove_group,
    rZ.prototype.add_hook = rZ.prototype.add_hook,
    rZ.prototype.remove_hook = rZ.prototype.remove_hook,
    rZ.prototype.track_with_groups = rZ.prototype.track_with_groups,
    rZ.prototype.start_batch_senders = rZ.prototype.start_batch_senders,
    rZ.prototype.stop_batch_senders = rZ.prototype.stop_batch_senders,
    rZ.prototype.start_session_recording = rZ.prototype.start_session_recording,
    rZ.prototype.stop_session_recording = rZ.prototype.stop_session_recording,
    rZ.prototype.pause_session_recording = rZ.prototype.pause_session_recording,
    rZ.prototype.resume_session_recording = rZ.prototype.resume_session_recording,
    rZ.prototype.get_session_recording_properties = rZ.prototype.get_session_recording_properties,
    rZ.prototype.get_session_replay_url = rZ.prototype.get_session_replay_url,
    rZ.prototype.get_tab_id = rZ.prototype.get_tab_id,
    rZ.prototype.DEFAULT_API_ROUTES = rX,
    rZ.prototype.__get_recorder = rZ.prototype.__get_recorder,
    rZ.prototype.__get_recording_init_promise = rZ.prototype.__get_recording_init_promise,
    r$.prototype.properties = r$.prototype.properties,
    r$.prototype.update_search_keyword = r$.prototype.update_search_keyword,
    r$.prototype.update_referrer_info = r$.prototype.update_referrer_info,
    r$.prototype.get_cross_subdomain = r$.prototype.get_cross_subdomain,
    r$.prototype.clear = r$.prototype.clear;
    var r3 = {}
      , r5 = function() {
        eo.each(r3, function(e, t) {
            t !== rG && (v[t] = e)
        }),
        v._ = eo
    };
    rj = function(e, t) {
        var r = document.createElement("script");
        r.type = "text/javascript",
        r.async = !0,
        r.onload = t,
        r.src = e,
        document.head.appendChild(r)
    }
    ,
    m = 0,
    (v = new rZ).init = function(e, t, r) {
        if (r)
            return v[r] || (v[r] = r3[r] = r0(e, t, r),
            v[r]._loaded()),
            v[r];
        var i = v;
        r3[rG] ? i = r3[rG] : e && ((i = r0(e, t, rG))._loaded(),
        r3[rG] = i),
        v = i,
        1 === m && (T[rG] = v),
        r5()
    }
    ,
    v.init(),
    function() {
        function e() {
            e.done || (e.done = !0,
            rJ = !0,
            rW = !1,
            eo.each(r3, function(e) {
                e._dom_loaded()
            }))
        }
        if (Y.addEventListener)
            "complete" === Y.readyState ? e() : Y.addEventListener("DOMContentLoaded", e, !1);
        else if (Y.attachEvent) {
            Y.attachEvent("onreadystatechange", e);
            var t = !1;
            try {
                t = null === T.frameElement
            } catch (e) {}
            Y.documentElement.doScroll && t && function t() {
                try {
                    Y.documentElement.doScroll("left")
                } catch (e) {
                    setTimeout(t, 1);
                    return
                }
                e()
            }()
        }
        eo.register_event(T, "load", e, !0)
    }(),
    t.exports = v
}
, 861745, e => {
    "use strict";
    var t, r, i = e.i(271645);
    function n(e, t) {
        let r = t && t.cache ? t.cache : h
          , i = t && t.serializer ? t.serializer : a;
        return (t && t.strategy ? t.strategy : function(e, t) {
            var r, i;
            let n = 1 === e.length ? o : s;
            return r = t.cache.create(),
            i = t.serializer,
            n.bind(this, e, r, i)
        }
        )(e, {
            cache: r,
            serializer: i
        })
    }
    function o(e, t, r, i) {
        let n = null == i || "number" == typeof i || "boolean" == typeof i ? i : r(i)
          , o = t.get(n);
        return void 0 === o && (o = e.call(this, i),
        t.set(n, o)),
        o
    }
    function s(e, t, r) {
        let i = Array.prototype.slice.call(arguments, 3)
          , n = r(i)
          , o = t.get(n);
        return void 0 === o && (o = e.apply(this, i),
        t.set(n, o)),
        o
    }
    let a = function() {
        return JSON.stringify(arguments)
    };
    var c = class {
        constructor() {
            this.cache = Object.create(null)
        }
        get(e) {
            return this.cache[e]
        }
        set(e, t) {
            this.cache[e] = t
        }
    }
    ;
    let h = {
        create: function() {
            return new c
        }
    }
      , u = {
        variadic: function(e, t) {
            var r, i;
            return r = t.cache.create(),
            i = t.serializer,
            s.bind(this, e, r, i)
        },
        monadic: function(e, t) {
            var r, i;
            return r = t.cache.create(),
            i = t.serializer,
            o.bind(this, e, r, i)
        }
    };
    var l = ((t = l || {}).MISSING_MESSAGE = "MISSING_MESSAGE",
    t.MISSING_FORMAT = "MISSING_FORMAT",
    t.ENVIRONMENT_FALLBACK = "ENVIRONMENT_FALLBACK",
    t.INSUFFICIENT_PATH = "INSUFFICIENT_PATH",
    t.INVALID_MESSAGE = "INVALID_MESSAGE",
    t.INVALID_KEY = "INVALID_KEY",
    t.FORMATTING_ERROR = "FORMATTING_ERROR",
    t);
    function p(e, t) {
        var r, i;
        return r = (...t) => new e(...t),
        i = t,
        n(r, {
            cache: {
                create: () => ({
                    get: e => i[e],
                    set(e, t) {
                        i[e] = t
                    }
                })
            },
            strategy: u.variadic
        })
    }
    let d = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g
      , f = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i
      , _ = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g
      , g = /^(@+)?(\+|#+)?[rs]?$/g
      , m = /(\*)(0+)|(#+)(0+)|(0+)/g
      , v = /^(0+)$/;
    function y(e) {
        let t = {};
        return "r" === e[e.length - 1] ? t.roundingPriority = "morePrecision" : "s" === e[e.length - 1] && (t.roundingPriority = "lessPrecision"),
        e.replace(g, function(e, r, i) {
            return "string" != typeof i ? (t.minimumSignificantDigits = r.length,
            t.maximumSignificantDigits = r.length) : "+" === i ? t.minimumSignificantDigits = r.length : "#" === r[0] ? t.maximumSignificantDigits = r.length : (t.minimumSignificantDigits = r.length,
            t.maximumSignificantDigits = r.length + ("string" == typeof i ? i.length : 0)),
            ""
        }),
        t
    }
    function b(e) {
        switch (e) {
        case "sign-auto":
            return {
                signDisplay: "auto"
            };
        case "sign-accounting":
        case "()":
            return {
                currencySign: "accounting"
            };
        case "sign-always":
        case "+!":
            return {
                signDisplay: "always"
            };
        case "sign-accounting-always":
        case "()!":
            return {
                signDisplay: "always",
                currencySign: "accounting"
            };
        case "sign-except-zero":
        case "+?":
            return {
                signDisplay: "exceptZero"
            };
        case "sign-accounting-except-zero":
        case "()?":
            return {
                signDisplay: "exceptZero",
                currencySign: "accounting"
            };
        case "sign-never":
        case "+_":
            return {
                signDisplay: "never"
            }
        }
    }
    function k(e) {
        let t = b(e);
        return t || {}
    }
    let E = ((r = {})[r.EXPECT_ARGUMENT_CLOSING_BRACE = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE",
    r[r.EMPTY_ARGUMENT = 2] = "EMPTY_ARGUMENT",
    r[r.MALFORMED_ARGUMENT = 3] = "MALFORMED_ARGUMENT",
    r[r.EXPECT_ARGUMENT_TYPE = 4] = "EXPECT_ARGUMENT_TYPE",
    r[r.INVALID_ARGUMENT_TYPE = 5] = "INVALID_ARGUMENT_TYPE",
    r[r.EXPECT_ARGUMENT_STYLE = 6] = "EXPECT_ARGUMENT_STYLE",
    r[r.INVALID_NUMBER_SKELETON = 7] = "INVALID_NUMBER_SKELETON",
    r[r.INVALID_DATE_TIME_SKELETON = 8] = "INVALID_DATE_TIME_SKELETON",
    r[r.EXPECT_NUMBER_SKELETON = 9] = "EXPECT_NUMBER_SKELETON",
    r[r.EXPECT_DATE_TIME_SKELETON = 10] = "EXPECT_DATE_TIME_SKELETON",
    r[r.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE",
    r[r.EXPECT_SELECT_ARGUMENT_OPTIONS = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS",
    r[r.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE",
    r[r.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE",
    r[r.EXPECT_SELECT_ARGUMENT_SELECTOR = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR",
    r[r.EXPECT_PLURAL_ARGUMENT_SELECTOR = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR",
    r[r.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT",
    r[r.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT",
    r[r.INVALID_PLURAL_ARGUMENT_SELECTOR = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR",
    r[r.DUPLICATE_PLURAL_ARGUMENT_SELECTOR = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR",
    r[r.DUPLICATE_SELECT_ARGUMENT_SELECTOR = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR",
    r[r.MISSING_OTHER_CLAUSE = 22] = "MISSING_OTHER_CLAUSE",
    r[r.INVALID_TAG = 23] = "INVALID_TAG",
    r[r.INVALID_TAG_NAME = 25] = "INVALID_TAG_NAME",
    r[r.UNMATCHED_CLOSING_TAG = 26] = "UNMATCHED_CLOSING_TAG",
    r[r.UNCLOSED_TAG = 27] = "UNCLOSED_TAG",
    r);
    function S(e) {
        return !!(e && "object" == typeof e && 0 === e.type)
    }
    function T(e) {
        return !!(e && "object" == typeof e && 1 === e.type)
    }
    let w = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/
      , C = {
        "001": ["H", "h"],
        419: ["h", "H", "hB", "hb"],
        AC: ["H", "h", "hb", "hB"],
        AD: ["H", "hB"],
        AE: ["h", "hB", "hb", "H"],
        AF: ["H", "hb", "hB", "h"],
        AG: ["h", "hb", "H", "hB"],
        AI: ["H", "h", "hb", "hB"],
        AL: ["h", "H", "hB"],
        AM: ["H", "hB"],
        AO: ["H", "hB"],
        AR: ["h", "H", "hB", "hb"],
        AS: ["h", "H"],
        AT: ["H", "hB"],
        AU: ["h", "hb", "H", "hB"],
        AW: ["H", "hB"],
        AX: ["H"],
        AZ: ["H", "hB", "h"],
        BA: ["H", "hB", "h"],
        BB: ["h", "hb", "H", "hB"],
        BD: ["h", "hB", "H"],
        BE: ["H", "hB"],
        BF: ["H", "hB"],
        BG: ["H", "hB", "h"],
        BH: ["h", "hB", "hb", "H"],
        BI: ["H", "h"],
        BJ: ["H", "hB"],
        BL: ["H", "hB"],
        BM: ["h", "hb", "H", "hB"],
        BN: ["hb", "hB", "h", "H"],
        BO: ["h", "H", "hB", "hb"],
        BQ: ["H"],
        BR: ["H", "hB"],
        BS: ["h", "hb", "H", "hB"],
        BT: ["h", "H"],
        BW: ["H", "h", "hb", "hB"],
        BY: ["H", "h"],
        BZ: ["H", "h", "hb", "hB"],
        CA: ["h", "hb", "H", "hB"],
        CC: ["H", "h", "hb", "hB"],
        CD: ["hB", "H"],
        CF: ["H", "h", "hB"],
        CG: ["H", "hB"],
        CH: ["H", "hB", "h"],
        CI: ["H", "hB"],
        CK: ["H", "h", "hb", "hB"],
        CL: ["h", "H", "hB", "hb"],
        CM: ["H", "h", "hB"],
        CN: ["H", "hB", "hb", "h"],
        CO: ["h", "H", "hB", "hb"],
        CP: ["H"],
        CR: ["h", "H", "hB", "hb"],
        CU: ["h", "H", "hB", "hb"],
        CV: ["H", "hB"],
        CW: ["H", "hB"],
        CX: ["H", "h", "hb", "hB"],
        CY: ["h", "H", "hb", "hB"],
        CZ: ["H"],
        DE: ["H", "hB"],
        DG: ["H", "h", "hb", "hB"],
        DJ: ["h", "H"],
        DK: ["H"],
        DM: ["h", "hb", "H", "hB"],
        DO: ["h", "H", "hB", "hb"],
        DZ: ["h", "hB", "hb", "H"],
        EA: ["H", "h", "hB", "hb"],
        EC: ["h", "H", "hB", "hb"],
        EE: ["H", "hB"],
        EG: ["h", "hB", "hb", "H"],
        EH: ["h", "hB", "hb", "H"],
        ER: ["h", "H"],
        ES: ["H", "hB", "h", "hb"],
        ET: ["hB", "hb", "h", "H"],
        FI: ["H"],
        FJ: ["h", "hb", "H", "hB"],
        FK: ["H", "h", "hb", "hB"],
        FM: ["h", "hb", "H", "hB"],
        FO: ["H", "h"],
        FR: ["H", "hB"],
        GA: ["H", "hB"],
        GB: ["H", "h", "hb", "hB"],
        GD: ["h", "hb", "H", "hB"],
        GE: ["H", "hB", "h"],
        GF: ["H", "hB"],
        GG: ["H", "h", "hb", "hB"],
        GH: ["h", "H"],
        GI: ["H", "h", "hb", "hB"],
        GL: ["H", "h"],
        GM: ["h", "hb", "H", "hB"],
        GN: ["H", "hB"],
        GP: ["H", "hB"],
        GQ: ["H", "hB", "h", "hb"],
        GR: ["h", "H", "hb", "hB"],
        GS: ["H", "h", "hb", "hB"],
        GT: ["h", "H", "hB", "hb"],
        GU: ["h", "hb", "H", "hB"],
        GW: ["H", "hB"],
        GY: ["h", "hb", "H", "hB"],
        HK: ["h", "hB", "hb", "H"],
        HN: ["h", "H", "hB", "hb"],
        HR: ["H", "hB"],
        HU: ["H", "h"],
        IC: ["H", "h", "hB", "hb"],
        ID: ["H"],
        IE: ["H", "h", "hb", "hB"],
        IL: ["H", "hB"],
        IM: ["H", "h", "hb", "hB"],
        IN: ["h", "H"],
        IO: ["H", "h", "hb", "hB"],
        IQ: ["h", "hB", "hb", "H"],
        IR: ["hB", "H"],
        IS: ["H"],
        IT: ["H", "hB"],
        JE: ["H", "h", "hb", "hB"],
        JM: ["h", "hb", "H", "hB"],
        JO: ["h", "hB", "hb", "H"],
        JP: ["H", "K", "h"],
        KE: ["hB", "hb", "H", "h"],
        KG: ["H", "h", "hB", "hb"],
        KH: ["hB", "h", "H", "hb"],
        KI: ["h", "hb", "H", "hB"],
        KM: ["H", "h", "hB", "hb"],
        KN: ["h", "hb", "H", "hB"],
        KP: ["h", "H", "hB", "hb"],
        KR: ["h", "H", "hB", "hb"],
        KW: ["h", "hB", "hb", "H"],
        KY: ["h", "hb", "H", "hB"],
        KZ: ["H", "hB"],
        LA: ["H", "hb", "hB", "h"],
        LB: ["h", "hB", "hb", "H"],
        LC: ["h", "hb", "H", "hB"],
        LI: ["H", "hB", "h"],
        LK: ["H", "h", "hB", "hb"],
        LR: ["h", "hb", "H", "hB"],
        LS: ["h", "H"],
        LT: ["H", "h", "hb", "hB"],
        LU: ["H", "h", "hB"],
        LV: ["H", "hB", "hb", "h"],
        LY: ["h", "hB", "hb", "H"],
        MA: ["H", "h", "hB", "hb"],
        MC: ["H", "hB"],
        MD: ["H", "hB"],
        ME: ["H", "hB", "h"],
        MF: ["H", "hB"],
        MG: ["H", "h"],
        MH: ["h", "hb", "H", "hB"],
        MK: ["H", "h", "hb", "hB"],
        ML: ["H"],
        MM: ["hB", "hb", "H", "h"],
        MN: ["H", "h", "hb", "hB"],
        MO: ["h", "hB", "hb", "H"],
        MP: ["h", "hb", "H", "hB"],
        MQ: ["H", "hB"],
        MR: ["h", "hB", "hb", "H"],
        MS: ["H", "h", "hb", "hB"],
        MT: ["H", "h"],
        MU: ["H", "h"],
        MV: ["H", "h"],
        MW: ["h", "hb", "H", "hB"],
        MX: ["h", "H", "hB", "hb"],
        MY: ["hb", "hB", "h", "H"],
        MZ: ["H", "hB"],
        NA: ["h", "H", "hB", "hb"],
        NC: ["H", "hB"],
        NE: ["H"],
        NF: ["H", "h", "hb", "hB"],
        NG: ["H", "h", "hb", "hB"],
        NI: ["h", "H", "hB", "hb"],
        NL: ["H", "hB"],
        NO: ["H", "h"],
        NP: ["H", "h", "hB"],
        NR: ["H", "h", "hb", "hB"],
        NU: ["H", "h", "hb", "hB"],
        NZ: ["h", "hb", "H", "hB"],
        OM: ["h", "hB", "hb", "H"],
        PA: ["h", "H", "hB", "hb"],
        PE: ["h", "H", "hB", "hb"],
        PF: ["H", "h", "hB"],
        PG: ["h", "H"],
        PH: ["h", "hB", "hb", "H"],
        PK: ["h", "hB", "H"],
        PL: ["H", "h"],
        PM: ["H", "hB"],
        PN: ["H", "h", "hb", "hB"],
        PR: ["h", "H", "hB", "hb"],
        PS: ["h", "hB", "hb", "H"],
        PT: ["H", "hB"],
        PW: ["h", "H"],
        PY: ["h", "H", "hB", "hb"],
        QA: ["h", "hB", "hb", "H"],
        RE: ["H", "hB"],
        RO: ["H", "hB"],
        RS: ["H", "hB", "h"],
        RU: ["H"],
        RW: ["H", "h"],
        SA: ["h", "hB", "hb", "H"],
        SB: ["h", "hb", "H", "hB"],
        SC: ["H", "h", "hB"],
        SD: ["h", "hB", "hb", "H"],
        SE: ["H"],
        SG: ["h", "hb", "H", "hB"],
        SH: ["H", "h", "hb", "hB"],
        SI: ["H", "hB"],
        SJ: ["H"],
        SK: ["H"],
        SL: ["h", "hb", "H", "hB"],
        SM: ["H", "h", "hB"],
        SN: ["H", "h", "hB"],
        SO: ["h", "H"],
        SR: ["H", "hB"],
        SS: ["h", "hb", "H", "hB"],
        ST: ["H", "hB"],
        SV: ["h", "H", "hB", "hb"],
        SX: ["H", "h", "hb", "hB"],
        SY: ["h", "hB", "hb", "H"],
        SZ: ["h", "hb", "H", "hB"],
        TA: ["H", "h", "hb", "hB"],
        TC: ["h", "hb", "H", "hB"],
        TD: ["h", "H", "hB"],
        TF: ["H", "h", "hB"],
        TG: ["H", "hB"],
        TH: ["H", "h"],
        TJ: ["H", "h"],
        TL: ["H", "hB", "hb", "h"],
        TM: ["H", "h"],
        TN: ["h", "hB", "hb", "H"],
        TO: ["h", "H"],
        TR: ["H", "hB"],
        TT: ["h", "hb", "H", "hB"],
        TW: ["hB", "hb", "h", "H"],
        TZ: ["hB", "hb", "H", "h"],
        UA: ["H", "hB", "h"],
        UG: ["hB", "hb", "H", "h"],
        UM: ["h", "hb", "H", "hB"],
        US: ["h", "hb", "H", "hB"],
        UY: ["h", "H", "hB", "hb"],
        UZ: ["H", "hB", "h"],
        VA: ["H", "h", "hB"],
        VC: ["h", "hb", "H", "hB"],
        VE: ["h", "H", "hB", "hb"],
        VG: ["h", "hb", "H", "hB"],
        VI: ["h", "hb", "H", "hB"],
        VN: ["H", "h"],
        VU: ["h", "H"],
        WF: ["H", "hB"],
        WS: ["h", "H"],
        XK: ["H", "hB", "h"],
        YE: ["h", "hB", "hb", "H"],
        YT: ["H", "hB"],
        ZA: ["H", "h", "hb", "hB"],
        ZM: ["h", "hb", "H", "hB"],
        ZW: ["H", "h"],
        "af-ZA": ["H", "h", "hB", "hb"],
        "ar-001": ["h", "hB", "hb", "H"],
        "ca-ES": ["H", "h", "hB"],
        "en-001": ["h", "hb", "H", "hB"],
        "en-HK": ["h", "hb", "H", "hB"],
        "en-IL": ["H", "h", "hb", "hB"],
        "en-MY": ["h", "hb", "H", "hB"],
        "es-BR": ["H", "h", "hB", "hb"],
        "es-ES": ["H", "h", "hB", "hb"],
        "es-GQ": ["H", "h", "hB", "hb"],
        "fr-CA": ["H", "h", "hB"],
        "gl-ES": ["H", "h", "hB"],
        "gu-IN": ["hB", "hb", "h", "H"],
        "hi-IN": ["hB", "h", "H"],
        "it-CH": ["H", "h", "hB"],
        "it-IT": ["H", "h", "hB"],
        "kn-IN": ["hB", "h", "H"],
        "ku-SY": ["H", "hB"],
        "ml-IN": ["hB", "h", "H"],
        "mr-IN": ["hB", "hb", "h", "H"],
        "pa-IN": ["hB", "hb", "h", "H"],
        "ta-IN": ["hB", "h", "hb", "H"],
        "te-IN": ["hB", "h", "H"],
        "zu-ZA": ["H", "hB", "hb", "h"]
    }
      , P = RegExp(`^${w.source}*`)
      , I = RegExp(`${w.source}*$`);
    function B(e, t) {
        return {
            start: e,
            end: t
        }
    }
    let x = !!Object.fromEntries
      , H = !!String.prototype.trimStart
      , A = !!String.prototype.trimEnd
      , O = x ? Object.fromEntries : function(e) {
        let t = {};
        for (let[r,i] of e)
            t[r] = i;
        return t
    }
      , M = H ? function(e) {
        return e.trimStart()
    }
    : function(e) {
        return e.replace(P, "")
    }
      , L = A ? function(e) {
        return e.trimEnd()
    }
    : function(e) {
        return e.replace(I, "")
    }
      , N = RegExp("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
    var R = class {
        constructor(e, t={}) {
            this.message = e,
            this.position = {
                offset: 0,
                line: 1,
                column: 1
            },
            this.ignoreTag = !!t.ignoreTag,
            this.locale = t.locale,
            this.requiresOtherClause = !!t.requiresOtherClause,
            this.shouldParseSkeletons = !!t.shouldParseSkeletons
        }
        parse() {
            if (0 !== this.offset())
                throw Error("parser can only be used once");
            if (this.message.length > 0) {
                let e = this.message.charCodeAt(0);
                if (35 !== e && 39 !== e && 60 !== e && 123 !== e && 125 !== e) {
                    let e = function(e) {
                        if (0 === e.length)
                            return null;
                        let t = 1
                          , r = 1;
                        for (let i = 0; i < e.length; ) {
                            let n = e.charCodeAt(i);
                            switch (n) {
                            case 35:
                            case 39:
                            case 60:
                            case 123:
                            case 125:
                                return null
                            }
                            if (10 === n)
                                t++,
                                r = 1,
                                i++;
                            else if (r++,
                            n >= 55296 && n <= 56319 && i + 1 < e.length) {
                                let t = e.charCodeAt(i + 1);
                                i += t >= 56320 && t <= 57343 ? 2 : 1
                            } else
                                i++
                        }
                        return {
                            offset: e.length,
                            line: t,
                            column: r
                        }
                    }(this.message);
                    if (e) {
                        let t = this.clonePosition();
                        return this.position = e,
                        {
                            val: [{
                                type: 0,
                                value: this.message,
                                location: B(t, this.clonePosition())
                            }],
                            err: null
                        }
                    }
                }
            }
            return this.parseMessage(0, "", !1)
        }
        parseMessage(e, t, r) {
            let i = [];
            for (; !this.isEOF(); ) {
                let n = this.char();
                if (123 === n) {
                    let t = this.parseArgument(e, r);
                    if (t.err)
                        return t;
                    i.push(t.val)
                } else if (125 === n && e > 0)
                    break;
                else if (35 === n && ("plural" === t || "selectordinal" === t)) {
                    let e = this.clonePosition();
                    this.bump(),
                    i.push({
                        type: 7,
                        location: B(e, this.clonePosition())
                    })
                } else if (60 !== n || this.ignoreTag || 47 !== this.peek())
                    if (60 === n && !this.ignoreTag && F(this.peek() || 0)) {
                        let r = this.parseTag(e, t);
                        if (r.err)
                            return r;
                        i.push(r.val)
                    } else {
                        let r = this.parseLiteral(e, t);
                        if (r.err)
                            return r;
                        i.push(r.val)
                    }
                else if (!r)
                    return this.error(26, B(this.clonePosition(), this.clonePosition()));
                else
                    break
            }
            return {
                val: i,
                err: null
            }
        }
        parseTag(e, t) {
            let r = this.clonePosition();
            this.bump();
            let i = this.parseTagName();
            if (this.bumpSpace(),
            this.bumpIf("/>"))
                return {
                    val: {
                        type: 0,
                        value: `<${i}/>`,
                        location: B(r, this.clonePosition())
                    },
                    err: null
                };
            if (!this.bumpIf(">"))
                return this.error(23, B(r, this.clonePosition()));
            {
                let n = this.parseMessage(e + 1, t, !0);
                if (n.err)
                    return n;
                let o = n.val
                  , s = this.clonePosition();
                if (!this.bumpIf("</"))
                    return this.error(27, B(r, this.clonePosition()));
                {
                    if (this.isEOF() || !F(this.char()))
                        return this.error(23, B(s, this.clonePosition()));
                    let e = this.clonePosition();
                    return i !== this.parseTagName() ? this.error(26, B(e, this.clonePosition())) : (this.bumpSpace(),
                    this.bumpIf(">")) ? {
                        val: {
                            type: 8,
                            value: i,
                            children: o,
                            location: B(r, this.clonePosition())
                        },
                        err: null
                    } : this.error(23, B(s, this.clonePosition()))
                }
            }
        }
        parseTagName() {
            var e;
            let t = this.offset();
            for (this.bump(); !this.isEOF() && (45 === (e = this.char()) || 46 === e || e >= 48 && e <= 57 || 95 === e || e >= 97 && e <= 122 || e >= 65 && e <= 90 || 183 == e || e >= 192 && e <= 214 || e >= 216 && e <= 246 || e >= 248 && e <= 893 || e >= 895 && e <= 8191 || e >= 8204 && e <= 8205 || e >= 8255 && e <= 8256 || e >= 8304 && e <= 8591 || e >= 11264 && e <= 12271 || e >= 12289 && e <= 55295 || e >= 63744 && e <= 64975 || e >= 65008 && e <= 65533 || e >= 65536 && e <= 983039); )
                this.bump();
            return this.message.slice(t, this.offset())
        }
        parseLiteral(e, t) {
            let r = this.clonePosition()
              , i = "";
            for (; ; ) {
                let r = this.tryParseQuote(t);
                if (r) {
                    i += r;
                    continue
                }
                let n = this.tryParseUnquoted(e, t);
                if (n) {
                    i += n;
                    continue
                }
                let o = this.tryParseLeftAngleBracket();
                if (o) {
                    i += o;
                    continue
                }
                break
            }
            return {
                val: {
                    type: 0,
                    value: i,
                    location: B(r, this.clonePosition())
                },
                err: null
            }
        }
        tryParseLeftAngleBracket() {
            var e;
            return this.isEOF() || 60 !== this.char() || !this.ignoreTag && (F(e = this.peek() || 0) || 47 === e) ? null : (this.bump(),
            "<")
        }
        tryParseQuote(e) {
            if (this.isEOF() || 39 !== this.char())
                return null;
            switch (this.peek()) {
            case 39:
                return this.bump(),
                this.bump(),
                "'";
            case 123:
            case 60:
            case 62:
            case 125:
                break;
            case 35:
                if ("plural" === e || "selectordinal" === e)
                    break;
                return null;
            default:
                return null
            }
            this.bump();
            let t = [this.char()];
            for (this.bump(); !this.isEOF(); ) {
                let e = this.char();
                if (39 === e)
                    if (39 === this.peek())
                        t.push(39),
                        this.bump();
                    else {
                        this.bump();
                        break
                    }
                else
                    t.push(e);
                this.bump()
            }
            return String.fromCodePoint(...t)
        }
        tryParseUnquoted(e, t) {
            if (this.isEOF())
                return null;
            let r = this.char();
            return 60 === r || 123 === r || 35 === r && ("plural" === t || "selectordinal" === t) || 125 === r && e > 0 ? null : (this.bump(),
            String.fromCodePoint(r))
        }
        parseArgument(e, t) {
            let r = this.clonePosition();
            if (this.bump(),
            this.bumpSpace(),
            this.isEOF())
                return this.error(1, B(r, this.clonePosition()));
            if (125 === this.char())
                return this.bump(),
                this.error(2, B(r, this.clonePosition()));
            let i = this.parseIdentifierIfPossible().value;
            if (!i)
                return this.error(3, B(r, this.clonePosition()));
            if (this.bumpSpace(),
            this.isEOF())
                return this.error(1, B(r, this.clonePosition()));
            switch (this.char()) {
            case 125:
                return this.bump(),
                {
                    val: {
                        type: 1,
                        value: i,
                        location: B(r, this.clonePosition())
                    },
                    err: null
                };
            case 44:
                if (this.bump(),
                this.bumpSpace(),
                this.isEOF())
                    return this.error(1, B(r, this.clonePosition()));
                return this.parseArgumentOptions(e, t, i, r);
            default:
                return this.error(3, B(r, this.clonePosition()))
            }
        }
        parseIdentifierIfPossible() {
            var e;
            let t = this.clonePosition()
              , r = this.offset()
              , i = (e = this.message,
            N.lastIndex = r,
            N.exec(e)[1] ?? "")
              , n = r + i.length;
            return this.bumpTo(n),
            {
                value: i,
                location: B(t, this.clonePosition())
            }
        }
        parseArgumentOptions(e, t, r, i) {
            let n = this.clonePosition()
              , o = this.parseIdentifierIfPossible().value
              , s = this.clonePosition();
            switch (o) {
            case "":
                return this.error(4, B(n, s));
            case "number":
            case "date":
            case "time":
                {
                    this.bumpSpace();
                    let e = null;
                    if (this.bumpIf(",")) {
                        this.bumpSpace();
                        let t = this.clonePosition()
                          , r = this.parseSimpleArgStyleIfPossible();
                        if (r.err)
                            return r;
                        let i = L(r.val);
                        if (0 === i.length)
                            return this.error(6, B(this.clonePosition(), this.clonePosition()));
                        e = {
                            style: i,
                            styleLocation: B(t, this.clonePosition())
                        }
                    }
                    let t = this.tryParseArgumentClose(i);
                    if (t.err)
                        return t;
                    let n = B(i, this.clonePosition());
                    if (e && e.style.startsWith("::")) {
                        let t = M(e.style.slice(2));
                        if ("number" === o) {
                            let i = this.parseNumberSkeletonFromString(t, e.styleLocation);
                            if (i.err)
                                return i;
                            return {
                                val: {
                                    type: 2,
                                    value: r,
                                    location: n,
                                    style: i.val
                                },
                                err: null
                            }
                        }
                        {
                            let i;
                            if (0 === t.length)
                                return this.error(10, n);
                            let s = t;
                            return this.locale && (s = function(e, t) {
                                let r = "";
                                for (let i = 0; i < e.length; i++) {
                                    let n = e.charAt(i);
                                    if ("j" === n) {
                                        let o = 0;
                                        for (; i + 1 < e.length && e.charAt(i + 1) === n; )
                                            o++,
                                            i++;
                                        let s = 1 + (1 & o)
                                          , a = o < 2 ? 1 : 3 + (o >> 1)
                                          , c = function(e) {
                                            let t, r = e.hourCycle;
                                            if (void 0 === r && e.hourCycles && e.hourCycles.length && (r = e.hourCycles[0]),
                                            r)
                                                switch (r) {
                                                case "h24":
                                                    return "k";
                                                case "h23":
                                                    return "H";
                                                case "h12":
                                                    return "h";
                                                case "h11":
                                                    return "K";
                                                default:
                                                    throw Error("Invalid hourCycle")
                                                }
                                            let i = e.language;
                                            return "root" !== i && (t = e.maximize().region),
                                            (C[t || ""] || C[i || ""] || C[`${i}-001`] || C["001"])[0]
                                        }(t);
                                        for (("H" == c || "k" == c) && (a = 0); a-- > 0; )
                                            r += "a";
                                        for (; s-- > 0; )
                                            r = c + r
                                    } else
                                        "J" === n ? r += "H" : r += n
                                }
                                return r
                            }(t, this.locale)),
                            {
                                val: {
                                    type: "date" === o ? 3 : 4,
                                    value: r,
                                    location: n,
                                    style: {
                                        type: 1,
                                        pattern: s,
                                        location: e.styleLocation,
                                        parsedOptions: this.shouldParseSkeletons ? (i = {},
                                        s.replace(d, e => {
                                            let t = e.length;
                                            switch (e[0]) {
                                            case "G":
                                                i.era = 4 === t ? "long" : 5 === t ? "narrow" : "short";
                                                break;
                                            case "y":
                                                i.year = 2 === t ? "2-digit" : "numeric";
                                                break;
                                            case "Y":
                                            case "u":
                                            case "U":
                                            case "r":
                                                throw RangeError("`Y/u/U/r` (year) patterns are not supported, use `y` instead");
                                            case "q":
                                            case "Q":
                                                throw RangeError("`q/Q` (quarter) patterns are not supported");
                                            case "M":
                                            case "L":
                                                i.month = ["numeric", "2-digit", "short", "long", "narrow"][t - 1];
                                                break;
                                            case "w":
                                            case "W":
                                                throw RangeError("`w/W` (week) patterns are not supported");
                                            case "d":
                                                i.day = ["numeric", "2-digit"][t - 1];
                                                break;
                                            case "D":
                                            case "F":
                                            case "g":
                                                throw RangeError("`D/F/g` (day) patterns are not supported, use `d` instead");
                                            case "E":
                                                i.weekday = 4 === t ? "long" : 5 === t ? "narrow" : "short";
                                                break;
                                            case "e":
                                                if (t < 4)
                                                    throw RangeError("`e..eee` (weekday) patterns are not supported");
                                                i.weekday = ["short", "long", "narrow", "short"][t - 4];
                                                break;
                                            case "c":
                                                if (t < 4)
                                                    throw RangeError("`c..ccc` (weekday) patterns are not supported");
                                                i.weekday = ["short", "long", "narrow", "short"][t - 4];
                                                break;
                                            case "a":
                                                i.hour12 = !0;
                                                break;
                                            case "b":
                                            case "B":
                                                throw RangeError("`b/B` (period) patterns are not supported, use `a` instead");
                                            case "h":
                                                i.hourCycle = "h12",
                                                i.hour = ["numeric", "2-digit"][t - 1];
                                                break;
                                            case "H":
                                                i.hourCycle = "h23",
                                                i.hour = ["numeric", "2-digit"][t - 1];
                                                break;
                                            case "K":
                                                i.hourCycle = "h11",
                                                i.hour = ["numeric", "2-digit"][t - 1];
                                                break;
                                            case "k":
                                                i.hourCycle = "h24",
                                                i.hour = ["numeric", "2-digit"][t - 1];
                                                break;
                                            case "j":
                                            case "J":
                                            case "C":
                                                throw RangeError("`j/J/C` (hour) patterns are not supported, use `h/H/K/k` instead");
                                            case "m":
                                                i.minute = ["numeric", "2-digit"][t - 1];
                                                break;
                                            case "s":
                                                i.second = ["numeric", "2-digit"][t - 1];
                                                break;
                                            case "S":
                                            case "A":
                                                throw RangeError("`S/A` (second) patterns are not supported, use `s` instead");
                                            case "z":
                                                i.timeZoneName = t < 4 ? "short" : "long";
                                                break;
                                            case "Z":
                                            case "O":
                                            case "v":
                                            case "V":
                                            case "X":
                                            case "x":
                                                throw RangeError("`Z/O/v/V/X/x` (timeZone) patterns are not supported, use `z` instead")
                                            }
                                            return ""
                                        }
                                        ),
                                        i) : {}
                                    }
                                },
                                err: null
                            }
                        }
                    }
                    return {
                        val: {
                            type: "number" === o ? 2 : "date" === o ? 3 : 4,
                            value: r,
                            location: n,
                            style: e?.style ?? null
                        },
                        err: null
                    }
                }
            case "plural":
            case "selectordinal":
            case "select":
                {
                    let n = this.clonePosition();
                    if (this.bumpSpace(),
                    !this.bumpIf(","))
                        return this.error(12, B(n, {
                            ...n
                        }));
                    this.bumpSpace();
                    let s = this.parseIdentifierIfPossible()
                      , a = 0;
                    if ("select" !== o && "offset" === s.value) {
                        if (!this.bumpIf(":"))
                            return this.error(13, B(this.clonePosition(), this.clonePosition()));
                        this.bumpSpace();
                        let e = this.tryParseDecimalInteger(13, 14);
                        if (e.err)
                            return e;
                        this.bumpSpace(),
                        s = this.parseIdentifierIfPossible(),
                        a = e.val
                    }
                    let c = this.tryParsePluralOrSelectOptions(e, o, t, s);
                    if (c.err)
                        return c;
                    let h = this.tryParseArgumentClose(i);
                    if (h.err)
                        return h;
                    let u = B(i, this.clonePosition());
                    if ("select" === o)
                        return {
                            val: {
                                type: 5,
                                value: r,
                                options: O(c.val),
                                location: u
                            },
                            err: null
                        };
                    return {
                        val: {
                            type: 6,
                            value: r,
                            options: O(c.val),
                            offset: a,
                            pluralType: "plural" === o ? "cardinal" : "ordinal",
                            location: u
                        },
                        err: null
                    }
                }
            default:
                return this.error(5, B(n, s))
            }
        }
        tryParseArgumentClose(e) {
            return this.isEOF() || 125 !== this.char() ? this.error(1, B(e, this.clonePosition())) : (this.bump(),
            {
                val: !0,
                err: null
            })
        }
        parseSimpleArgStyleIfPossible() {
            let e = 0
              , t = this.clonePosition();
            for (; !this.isEOF(); )
                switch (this.char()) {
                case 39:
                    {
                        this.bump();
                        let e = this.clonePosition();
                        if (!this.bumpUntil("'"))
                            return this.error(11, B(e, this.clonePosition()));
                        this.bump();
                        break
                    }
                case 123:
                    e += 1,
                    this.bump();
                    break;
                case 125:
                    if (!(e > 0))
                        return {
                            val: this.message.slice(t.offset, this.offset()),
                            err: null
                        };
                    e -= 1;
                    break;
                default:
                    this.bump()
                }
            return {
                val: this.message.slice(t.offset, this.offset()),
                err: null
            }
        }
        parseNumberSkeletonFromString(e, t) {
            let r = [];
            try {
                r = function(e) {
                    if (0 === e.length)
                        throw Error("Number skeleton cannot be empty");
                    let t = e.split(f).filter(e => e.length > 0)
                      , r = [];
                    for (let e of t) {
                        let t = e.split("/");
                        if (0 === t.length)
                            throw Error("Invalid number skeleton");
                        let[i,...n] = t;
                        for (let e of n)
                            if (0 === e.length)
                                throw Error("Invalid number skeleton");
                        r.push({
                            stem: i,
                            options: n
                        })
                    }
                    return r
                }(e)
            } catch {
                return this.error(7, t)
            }
            return {
                val: {
                    type: 0,
                    tokens: r,
                    location: t,
                    parsedOptions: this.shouldParseSkeletons ? function(e) {
                        let t = {};
                        for (let r of e) {
                            switch (r.stem) {
                            case "percent":
                            case "%":
                                t.style = "percent";
                                continue;
                            case "%x100":
                                t.style = "percent",
                                t.scale = 100;
                                continue;
                            case "currency":
                                t.style = "currency",
                                t.currency = r.options[0];
                                continue;
                            case "group-off":
                            case ",_":
                                t.useGrouping = !1;
                                continue;
                            case "precision-integer":
                            case ".":
                                t.maximumFractionDigits = 0;
                                continue;
                            case "measure-unit":
                            case "unit":
                                t.style = "unit",
                                t.unit = r.options[0].replace(/^(.*?)-/, "");
                                continue;
                            case "compact-short":
                            case "K":
                                t.notation = "compact",
                                t.compactDisplay = "short";
                                continue;
                            case "compact-long":
                            case "KK":
                                t.notation = "compact",
                                t.compactDisplay = "long";
                                continue;
                            case "scientific":
                                t = {
                                    ...t,
                                    notation: "scientific",
                                    ...r.options.reduce( (e, t) => ({
                                        ...e,
                                        ...k(t)
                                    }), {})
                                };
                                continue;
                            case "engineering":
                                t = {
                                    ...t,
                                    notation: "engineering",
                                    ...r.options.reduce( (e, t) => ({
                                        ...e,
                                        ...k(t)
                                    }), {})
                                };
                                continue;
                            case "notation-simple":
                                t.notation = "standard";
                                continue;
                            case "unit-width-narrow":
                                t.currencyDisplay = "narrowSymbol",
                                t.unitDisplay = "narrow";
                                continue;
                            case "unit-width-short":
                                t.currencyDisplay = "code",
                                t.unitDisplay = "short";
                                continue;
                            case "unit-width-full-name":
                                t.currencyDisplay = "name",
                                t.unitDisplay = "long";
                                continue;
                            case "unit-width-iso-code":
                                t.currencyDisplay = "symbol";
                                continue;
                            case "scale":
                                t.scale = parseFloat(r.options[0]);
                                continue;
                            case "rounding-mode-floor":
                                t.roundingMode = "floor";
                                continue;
                            case "rounding-mode-ceiling":
                                t.roundingMode = "ceil";
                                continue;
                            case "rounding-mode-down":
                                t.roundingMode = "trunc";
                                continue;
                            case "rounding-mode-up":
                                t.roundingMode = "expand";
                                continue;
                            case "rounding-mode-half-even":
                                t.roundingMode = "halfEven";
                                continue;
                            case "rounding-mode-half-down":
                                t.roundingMode = "halfTrunc";
                                continue;
                            case "rounding-mode-half-up":
                                t.roundingMode = "halfExpand";
                                continue;
                            case "integer-width":
                                if (r.options.length > 1)
                                    throw RangeError("integer-width stems only accept a single optional option");
                                r.options[0].replace(m, function(e, r, i, n, o, s) {
                                    if (r)
                                        t.minimumIntegerDigits = i.length;
                                    else if (n && o)
                                        throw Error("We currently do not support maximum integer digits");
                                    else if (s)
                                        throw Error("We currently do not support exact integer digits");
                                    return ""
                                });
                                continue
                            }
                            if (v.test(r.stem)) {
                                t.minimumIntegerDigits = r.stem.length;
                                continue
                            }
                            if (_.test(r.stem)) {
                                if (r.options.length > 1)
                                    throw RangeError("Fraction-precision stems only accept a single optional option");
                                r.stem.replace(_, function(e, r, i, n, o, s) {
                                    return "*" === i ? t.minimumFractionDigits = r.length : n && "#" === n[0] ? t.maximumFractionDigits = n.length : o && s ? (t.minimumFractionDigits = o.length,
                                    t.maximumFractionDigits = o.length + s.length) : (t.minimumFractionDigits = r.length,
                                    t.maximumFractionDigits = r.length),
                                    ""
                                });
                                let e = r.options[0];
                                "w" === e ? t = {
                                    ...t,
                                    trailingZeroDisplay: "stripIfInteger"
                                } : e && (t = {
                                    ...t,
                                    ...y(e)
                                });
                                continue
                            }
                            if (g.test(r.stem)) {
                                t = {
                                    ...t,
                                    ...y(r.stem)
                                };
                                continue
                            }
                            let e = b(r.stem);
                            e && (t = {
                                ...t,
                                ...e
                            });
                            let i = function(e) {
                                let t;
                                if ("E" === e[0] && "E" === e[1] ? (t = {
                                    notation: "engineering"
                                },
                                e = e.slice(2)) : "E" === e[0] && (t = {
                                    notation: "scientific"
                                },
                                e = e.slice(1)),
                                t) {
                                    let r = e.slice(0, 2);
                                    if ("+!" === r ? (t.signDisplay = "always",
                                    e = e.slice(2)) : "+?" === r && (t.signDisplay = "exceptZero",
                                    e = e.slice(2)),
                                    !v.test(e))
                                        throw Error("Malformed concise eng/scientific notation");
                                    t.minimumIntegerDigits = e.length
                                }
                                return t
                            }(r.stem);
                            i && (t = {
                                ...t,
                                ...i
                            })
                        }
                        return t
                    }(r) : {}
                },
                err: null
            }
        }
        tryParsePluralOrSelectOptions(e, t, r, i) {
            let n = !1
              , o = []
              , s = new Set
              , {value: a, location: c} = i;
            for (; ; ) {
                if (0 === a.length) {
                    let e = this.clonePosition();
                    if ("select" !== t && this.bumpIf("=")) {
                        let t = this.tryParseDecimalInteger(16, 19);
                        if (t.err)
                            return t;
                        c = B(e, this.clonePosition()),
                        a = this.message.slice(e.offset, this.offset())
                    } else
                        break
                }
                if (s.has(a))
                    return this.error("select" === t ? 21 : 20, c);
                "other" === a && (n = !0),
                this.bumpSpace();
                let i = this.clonePosition();
                if (!this.bumpIf("{"))
                    return this.error("select" === t ? 17 : 18, B(this.clonePosition(), this.clonePosition()));
                let h = this.parseMessage(e + 1, t, r);
                if (h.err)
                    return h;
                let u = this.tryParseArgumentClose(i);
                if (u.err)
                    return u;
                o.push([a, {
                    value: h.val,
                    location: B(i, this.clonePosition())
                }]),
                s.add(a),
                this.bumpSpace(),
                {value: a, location: c} = this.parseIdentifierIfPossible()
            }
            return 0 === o.length ? this.error("select" === t ? 15 : 16, B(this.clonePosition(), this.clonePosition())) : this.requiresOtherClause && !n ? this.error(22, B(this.clonePosition(), this.clonePosition())) : {
                val: o,
                err: null
            }
        }
        tryParseDecimalInteger(e, t) {
            let r = 1
              , i = this.clonePosition();
            this.bumpIf("+") || this.bumpIf("-") && (r = -1);
            let n = !1
              , o = 0;
            for (; !this.isEOF(); ) {
                let e = this.char();
                if (e >= 48 && e <= 57)
                    n = !0,
                    o = 10 * o + (e - 48),
                    this.bump();
                else
                    break
            }
            let s = B(i, this.clonePosition());
            return n ? Number.isSafeInteger(o *= r) ? {
                val: o,
                err: null
            } : this.error(t, s) : this.error(e, s)
        }
        offset() {
            return this.position.offset
        }
        isEOF() {
            return this.offset() === this.message.length
        }
        clonePosition() {
            return {
                offset: this.position.offset,
                line: this.position.line,
                column: this.position.column
            }
        }
        char() {
            let e = this.position.offset;
            if (e >= this.message.length)
                throw Error("out of bound");
            let t = this.message.codePointAt(e);
            if (void 0 === t)
                throw Error(`Offset ${e} is at invalid UTF-16 code unit boundary`);
            return t
        }
        error(e, t) {
            return {
                val: null,
                err: {
                    kind: e,
                    message: this.message,
                    location: t
                }
            }
        }
        bump() {
            if (this.isEOF())
                return;
            let e = this.char();
            10 === e ? (this.position.line += 1,
            this.position.column = 1,
            this.position.offset += 1) : (this.position.column += 1,
            this.position.offset += e < 65536 ? 1 : 2)
        }
        bumpIf(e) {
            if (this.message.startsWith(e, this.offset())) {
                for (let t = 0; t < e.length; t++)
                    this.bump();
                return !0
            }
            return !1
        }
        bumpUntil(e) {
            let t = this.offset()
              , r = this.message.indexOf(e, t);
            return r >= 0 ? (this.bumpTo(r),
            !0) : (this.bumpTo(this.message.length),
            !1)
        }
        bumpTo(e) {
            if (this.offset() > e)
                throw Error(`targetOffset ${e} must be greater than or equal to the current offset ${this.offset()}`);
            for (e = Math.min(e, this.message.length); ; ) {
                let t = this.offset();
                if (t === e)
                    break;
                if (t > e)
                    throw Error(`targetOffset ${e} is at invalid UTF-16 code unit boundary`);
                if (this.bump(),
                this.isEOF())
                    break
            }
        }
        bumpSpace() {
            for (var e; !this.isEOF() && ((e = this.char()) >= 9 && e <= 13 || 32 === e || 133 === e || e >= 8206 && e <= 8207 || 8232 === e || 8233 === e); )
                this.bump()
        }
        peek() {
            if (this.isEOF())
                return null;
            let e = this.char()
              , t = this.offset();
            return this.message.charCodeAt(t + (e >= 65536 ? 2 : 1)) ?? null
        }
    }
    ;
    function F(e) {
        return e >= 97 && e <= 122 || e >= 65 && e <= 90
    }
    function D(e, t={}) {
        let r = new R(e,t = {
            shouldParseSkeletons: !0,
            requiresOtherClause: !0,
            ...t
        }).parse();
        if (r.err) {
            let e = SyntaxError(E[r.err.kind]);
            throw e.location = r.err.location,
            e.originalMessage = r.err.message,
            e
        }
        return t?.captureLocation || function e(t) {
            t.forEach(t => {
                if (delete t.location,
                5 === t.type || 6 === t.type)
                    for (let r in t.options)
                        delete t.options[r].location,
                        e(t.options[r].value);
                else
                    2 === t.type && S(t.style) || (3 === t.type || 4 === t.type) && T(t.style) ? delete t.style.location : 8 === t.type && e(t.children)
            }
            )
        }(r.val),
        r.val
    }
    var U = class extends Error {
        constructor(e, t, r) {
            super(e),
            this.code = t,
            this.originalMessage = r
        }
        toString() {
            return `[formatjs Error: ${this.code}] ${this.message}`
        }
    }
      , q = class extends U {
        constructor(e, t, r, i) {
            super(`Invalid values for "${e}": "${t}". Options are "${Object.keys(r).join('", "')}"`, "INVALID_VALUE", i)
        }
    }
      , $ = class extends U {
        constructor(e, t, r) {
            super(`Value for "${e}" must be of type ${t}`, "INVALID_VALUE", r)
        }
    }
      , j = class extends U {
        constructor(e, t) {
            super(`The intl string context variable "${e}" was not provided to the string "${t}"`, "MISSING_VALUE", t)
        }
    }
    ;
    function G(e) {
        return {
            create: () => ({
                get: t => e[t],
                set(t, r) {
                    e[t] = r
                }
            })
        }
    }
    function V(e) {
        return function(...e) {
            return e.filter(Boolean).join(".")
        }(e.namespace, e.key)
    }
    function z(e) {
        console.error(e)
    }
    (class e {
        constructor(t, r=e.defaultLocale, i, o) {
            var s;
            if (this.formatterCache = {
                number: {},
                dateTime: {},
                pluralRules: {}
            },
            this.format = e => {
                let t = this.formatToParts(e);
                if (1 === t.length)
                    return t[0].value;
                let r = t.reduce( (e, t) => (e.length && 0 === t.type && "string" == typeof e[e.length - 1] ? e[e.length - 1] += t.value : e.push(t.value),
                e), []);
                return r.length <= 1 ? r[0] || "" : r
            }
            ,
            this.formatToParts = e => (function e(t, r, i, n, o, s, a) {
                if (1 === t.length && 0 === t[0].type)
                    return [{
                        type: 0,
                        value: t[0].value
                    }];
                let c = [];
                for (let h of t) {
                    if (0 === h.type) {
                        c.push({
                            type: 0,
                            value: h.value
                        });
                        continue
                    }
                    if (7 === h.type) {
                        "number" == typeof s && c.push({
                            type: 0,
                            value: i.getNumberFormat(r).format(s)
                        });
                        continue
                    }
                    let {value: t} = h;
                    if (!(o && t in o))
                        throw new j(t,a);
                    let u = o[t];
                    if (1 === h.type) {
                        u && "string" != typeof u && "number" != typeof u && "bigint" != typeof u || (u = "string" == typeof u || "number" == typeof u || "bigint" == typeof u ? String(u) : ""),
                        c.push({
                            type: +("string" != typeof u),
                            value: u
                        });
                        continue
                    }
                    if (3 === h.type) {
                        let e = "string" == typeof h.style ? n.date[h.style] : T(h.style) ? h.style.parsedOptions : void 0;
                        c.push({
                            type: 0,
                            value: i.getDateTimeFormat(r, e).format(u)
                        });
                        continue
                    }
                    if (4 === h.type) {
                        let e = "string" == typeof h.style ? n.time[h.style] : T(h.style) ? h.style.parsedOptions : n.time.medium;
                        c.push({
                            type: 0,
                            value: i.getDateTimeFormat(r, e).format(u)
                        });
                        continue
                    }
                    if (2 === h.type) {
                        let e = "string" == typeof h.style ? n.number[h.style] : S(h.style) ? h.style.parsedOptions : void 0;
                        if (e && e.scale) {
                            let t = e.scale || 1;
                            if ("bigint" == typeof u) {
                                if (!Number.isInteger(t))
                                    throw TypeError(`Cannot apply fractional scale ${t} to bigint value. Scale must be an integer when formatting bigint.`);
                                u *= BigInt(t)
                            } else
                                u *= t
                        }
                        c.push({
                            type: 0,
                            value: i.getNumberFormat(r, e).format(u)
                        });
                        continue
                    }
                    if (8 === h.type) {
                        let {children: t, value: u} = h
                          , l = o[u];
                        if ("function" != typeof l)
                            throw new $(u,"function",a);
                        let p = l(e(t, r, i, n, o, s).map(e => e.value));
                        Array.isArray(p) || (p = [p]),
                        c.push(...p.map(e => ({
                            type: +("string" != typeof e),
                            value: e
                        })))
                    }
                    if (5 === h.type) {
                        let t = u
                          , s = (Object.prototype.hasOwnProperty.call(h.options, t) ? h.options[t] : void 0) || h.options.other;
                        if (!s)
                            throw new q(h.value,u,Object.keys(h.options),a);
                        c.push(...e(s.value, r, i, n, o));
                        continue
                    }
                    if (6 === h.type) {
                        let t = `=${u}`
                          , s = Object.prototype.hasOwnProperty.call(h.options, t) ? h.options[t] : void 0;
                        if (!s) {
                            if (!Intl.PluralRules)
                                throw new U(`Intl.PluralRules is not available in this environment.
Try polyfilling it using "@formatjs/intl-pluralrules"
`,"MISSING_INTL_API",a);
                            let e = "bigint" == typeof u ? Number(u) : u
                              , t = i.getPluralRules(r, {
                                type: h.pluralType
                            }).select(e - (h.offset || 0));
                            s = (Object.prototype.hasOwnProperty.call(h.options, t) ? h.options[t] : void 0) || h.options.other
                        }
                        if (!s)
                            throw new q(h.value,u,Object.keys(h.options),a);
                        let l = "bigint" == typeof u ? Number(u) : u;
                        c.push(...e(s.value, r, i, n, o, l - (h.offset || 0)));
                        continue
                    }
                }
                return c.length < 2 ? c : c.reduce( (e, t) => {
                    let r = e[e.length - 1];
                    return r && 0 === r.type && 0 === t.type ? r.value += t.value : e.push(t),
                    e
                }
                , [])
            }
            )(this.ast, this.locales, this.formatters, this.formats, e, void 0, this.message),
            this.resolvedOptions = () => ({
                locale: this.resolvedLocale?.toString() || Intl.NumberFormat.supportedLocalesOf(this.locales)[0]
            }),
            this.getAst = () => this.ast,
            this.locales = r,
            this.resolvedLocale = e.resolveLocale(r),
            "string" == typeof t) {
                if (this.message = t,
                !e.__parse)
                    throw TypeError("IntlMessageFormat.__parse must be set to process `message` of type `string`");
                let {...r} = o || {};
                this.ast = e.__parse(t, {
                    ...r,
                    locale: this.resolvedLocale
                })
            } else
                this.ast = t;
            if (!Array.isArray(this.ast))
                throw TypeError("A message must be provided as a String or AST.");
            this.formats = (s = e.formats,
            i ? Object.keys(s).reduce( (e, t) => {
                var r, n;
                return e[t] = (r = s[t],
                (n = i[t]) ? {
                    ...r,
                    ...n,
                    ...Object.keys(r).reduce( (e, t) => (e[t] = {
                        ...r[t],
                        ...n[t]
                    },
                    e), {})
                } : r),
                e
            }
            , {
                ...s
            }) : s),
            this.formatters = o && o.formatters || function(e={
                number: {},
                dateTime: {},
                pluralRules: {}
            }) {
                return {
                    getNumberFormat: n( (...e) => new Intl.NumberFormat(...e), {
                        cache: G(e.number),
                        strategy: u.variadic
                    }),
                    getDateTimeFormat: n( (...e) => new Intl.DateTimeFormat(...e), {
                        cache: G(e.dateTime),
                        strategy: u.variadic
                    }),
                    getPluralRules: n( (...e) => new Intl.PluralRules(...e), {
                        cache: G(e.pluralRules),
                        strategy: u.variadic
                    })
                }
            }(this.formatterCache)
        }
        static{this.memoizedDefaultLocale = null
        }static get defaultLocale() {
            return e.memoizedDefaultLocale || (e.memoizedDefaultLocale = new Intl.NumberFormat().resolvedOptions().locale),
            e.memoizedDefaultLocale
        }
        static{this.resolveLocale = e => {
            if (void 0 === Intl.Locale)
                return;
            let t = Intl.NumberFormat.supportedLocalesOf(e);
            return new Intl.Locale(t.length > 0 ? t[0] : "string" == typeof e ? e : e[0])
        }
        }static{this.__parse = D
        }static{this.formats = {
            number: {
                integer: {
                    maximumFractionDigits: 0
                },
                currency: {
                    style: "currency"
                },
                percent: {
                    style: "percent"
                }
            },
            date: {
                short: {
                    month: "numeric",
                    day: "numeric",
                    year: "2-digit"
                },
                medium: {
                    month: "short",
                    day: "numeric",
                    year: "numeric"
                },
                long: {
                    month: "long",
                    day: "numeric",
                    year: "numeric"
                },
                full: {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric"
                }
            },
            time: {
                short: {
                    hour: "numeric",
                    minute: "numeric"
                },
                medium: {
                    hour: "numeric",
                    minute: "numeric",
                    second: "numeric"
                },
                long: {
                    hour: "numeric",
                    minute: "numeric",
                    second: "numeric",
                    timeZoneName: "short"
                },
                full: {
                    hour: "numeric",
                    minute: "numeric",
                    second: "numeric",
                    timeZoneName: "short"
                }
            }
        }
        }
    }
    );
    var K = e.i(843476);
    let W = (0,
    i.createContext)(void 0);
    e.s(["R", 0, function({children: e, formats: t, getMessageFallback: r, locale: n, messages: o, now: s, onError: a, timeZone: c}) {
        let h = (0,
        i.useContext)(W)
          , u = (0,
        i.useMemo)( () => h?.cache || {
            dateTime: {},
            number: {},
            message: {},
            relativeTime: {},
            pluralRules: {},
            list: {},
            displayNames: {}
        }, [n, h?.cache])
          , l = (0,
        i.useMemo)( () => h?.formatters || {
            getDateTimeFormat: p(Intl.DateTimeFormat, u.dateTime),
            getNumberFormat: p(Intl.NumberFormat, u.number),
            getPluralRules: p(Intl.PluralRules, u.pluralRules),
            getRelativeTimeFormat: p(Intl.RelativeTimeFormat, u.relativeTime),
            getListFormat: p(Intl.ListFormat, u.list),
            getDisplayNames: p(Intl.DisplayNames, u.displayNames)
        }, [u, h?.formatters])
          , d = (0,
        i.useMemo)( () => ({
            ...function({formats: e, getMessageFallback: t, messages: r, onError: i, ...n}) {
                return {
                    ...n,
                    formats: e || void 0,
                    messages: r || void 0,
                    onError: i || z,
                    getMessageFallback: t || V
                }
            }({
                locale: n,
                formats: void 0 === t ? h?.formats : t,
                getMessageFallback: r || h?.getMessageFallback,
                messages: void 0 === o ? h?.messages : o,
                now: s || h?.now,
                onError: a || h?.onError,
                timeZone: c || h?.timeZone
            }),
            formatters: l,
            cache: u
        }), [u, t, l, r, n, o, s, a, h, c]);
        return (0,
        K.jsx)(W.Provider, {
            value: d,
            children: e
        })
    }
    , "X", 0, function() {
        return function() {
            let e = (0,
            i.useContext)(W);
            if (!e)
                throw Error(void 0);
            return e
        }().locale
    }
    ], 861745)
}
, 172089, e => {
    "use strict";
    e.s(["z", 0, "consent-agreed", "s", 0, 31536e3, "B", 0, "optimism-cookie-consent", "H", 0, "agreed"])
}
, 557241, 780130, 164406, e => {
    "use strict";
    var t = e.i(843476)
      , r = e.i(271645)
      , i = e.i(618566)
      , n = e.i(903206);
    e.s([], 780130);
    var o = n;
    e.s(["mixpanel", () => o.default], 164406);
    var o = n
      , s = e.i(172089)
      , o = n;
    function a({enabled: e}) {
        return (0,
        r.useEffect)( () => {
            if (e)
                return document.addEventListener("click", t, {
                    capture: !0
                }),
                () => {
                    document.removeEventListener("click", t, {
                        capture: !0
                    })
                }
                ;
            function t(e) {
                let t, r = e.target;
                if (!(r instanceof Element))
                    return;
                let i = r.closest("a[href], button");
                if (!i)
                    return;
                let n = i instanceof HTMLAnchorElement ? i.href : void 0;
                o.default.track("Button Click", {
                    button_name: (t = i.getAttribute("aria-label")) ? t.trim() : i.textContent?.replace(/\s+/g, " ").trim() || "(unnamed)",
                    page_section: i.closest("footer") ? "Footer" : i.closest("nav, header") ? "Nav" : "Content",
                    page_url: window.location.href,
                    ...n ? {
                        destination_url: n
                    } : {}
                })
            }
        }
        , [e]),
        null
    }
    let c = "mixpanel:enable"
      , h = "__mixpanelInitialized";
    function u(e) {
        if (!e)
            return;
        let t = window;
        t[h] || (t[h] = !0,
        o.default.init(e, {
            debug: !1,
            track_pageview: !1,
            persistence: "localStorage",
            record_sessions_percent: 10,
            record_heatmap_data: !0
        }))
    }
    function l({enabled: e}) {
        let t = (0,
        i.usePathname)()
          , n = (0,
        i.useSearchParams)();
        return (0,
        r.useEffect)( () => {
            if (!e || !t)
                return;
            let r = n?.toString()
              , i = r ? `${t}?${r}` : t;
            o.default.track("Page View", {
                path: t,
                url: i
            })
        }
        , [e, t, n]),
        null
    }
    e.s(["MIXPANEL_ENABLE_EVENT", 0, c, "Mixpanel", 0, function({token: e}) {
        let[i,n] = (0,
        r.useState)(!1);
        return (0,
        r.useEffect)( () => {
            let t = !1;
            if (!("u" < typeof document) && document.cookie.split("; ").some(e => e === `${s.B}=${s.H}`))
                return u(e),
                queueMicrotask( () => {
                    t || n(!0)
                }
                ),
                () => {
                    t = !0
                }
                ;
            let r = () => {
                u(e),
                n(!0)
            }
            ;
            return window.addEventListener(c, r),
            () => {
                t = !0,
                window.removeEventListener(c, r)
            }
        }
        , [e]),
        (0,
        t.jsxs)(t.Fragment, {
            children: [(0,
            t.jsx)(r.Suspense, {
                fallback: null,
                children: (0,
                t.jsx)(l, {
                    enabled: i
                })
            }), (0,
            t.jsx)(a, {
                enabled: i
            })]
        })
    }
    ], 557241)
}
]);
