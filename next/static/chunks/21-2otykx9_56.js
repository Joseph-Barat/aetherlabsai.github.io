(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 934537, e => {
    "use strict";
    var t, n, a = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/, r = (t = function(e) {
        return a.test(e) || 111 === e.charCodeAt(0) && 110 === e.charCodeAt(1) && 91 > e.charCodeAt(2)
    }
    ,
    n = Object.create(null),
    function(e) {
        return void 0 === n[e] && (n[e] = t(e)),
        n[e]
    }
    );
    e.s(["default", 0, r], 934537)
}
, 522016, (e, t, n) => {
    "use strict";
    e.i(247167),
    Object.defineProperty(n, "__esModule", {
        value: !0
    });
    var a = {
        default: function() {
            return g
        },
        useLinkStatus: function() {
            return v
        }
    };
    for (var r in a)
        Object.defineProperty(n, r, {
            enumerable: !0,
            get: a[r]
        });
    let l = e.r(190809)
      , o = e.r(843476)
      , i = l._(e.r(271645))
      , s = e.r(195057)
      , u = e.r(8372)
      , c = e.r(818581)
      , d = e.r(718967)
      , f = e.r(405550)
      , p = e.r(388540)
      , m = e.r(91949)
      , h = e.r(573668)
      , x = e.r(509396);
    function g(t) {
        var n;
        let a, r, l, [g,v] = (0,
        i.useOptimistic)(m.IDLE_LINK_STATUS), y = (0,
        i.useRef)(null), {href: L, as: C, children: k, prefetch: j=null, passHref: H, replace: S, shallow: N, scroll: F, onClick: P, onMouseEnter: w, onTouchStart: B, legacyBehavior: _=!1, onNavigate: I, transitionTypes: M, ref: E, unstable_dynamicOnHover: T, ...A} = t;
        a = k,
        _ && ("string" == typeof a || "number" == typeof a) && (a = (0,
        o.jsx)("a", {
            children: a
        }));
        let O = i.default.useContext(u.AppRouterContext)
          , G = !1 !== j
          , R = !1 === j ? "none" : !0 === j ? "full" : "auto"
          , $ = "none" !== R ? "auto" === R ? x.FetchStrategy.PPR : x.FetchStrategy.Full : x.FetchStrategy.PPR
          , U = "string" == typeof (n = C || L) ? n : (0,
        s.formatUrl)(n);
        if (_) {
            if (a?.$$typeof === Symbol.for("react.lazy"))
                throw Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag.");
            r = i.default.Children.only(a)
        }
        let W = _ ? r && "object" == typeof r && r.ref : E, z, D = i.default.useCallback(e => (null !== O && (y.current = (0,
        m.mountLinkInstance)(e, U, O, $, G, v, z)),
        () => {
            y.current && ((0,
            m.unmountLinkForCurrentNavigation)(y.current),
            y.current = null),
            (0,
            m.unmountPrefetchableInstance)(e)
        }
        ), [G, U, O, $, v, z]), q = {
            ref: (0,
            c.useMergedRef)(D, W),
            onClick(t) {
                _ || "function" != typeof P || P(t),
                _ && r.props && "function" == typeof r.props.onClick && r.props.onClick(t),
                !O || t.defaultPrevented || function(t, n, a, r, l, o, i, s="none") {
                    if ("u" > typeof window) {
                        let u, {nodeName: c} = t.currentTarget;
                        if ("A" === c.toUpperCase() && ((u = t.currentTarget.getAttribute("target")) && "_self" !== u || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey || t.nativeEvent && 2 === t.nativeEvent.which) || t.currentTarget.hasAttribute("download"))
                            return;
                        if (!(0,
                        h.isLocalURL)(n)) {
                            r && (t.preventDefault(),
                            location.replace(n));
                            return
                        }
                        if (t.preventDefault(),
                        o) {
                            let e = !1;
                            if (o({
                                preventDefault: () => {
                                    e = !0
                                }
                            }),
                            e)
                                return
                        }
                        let {navigate: d} = e.r(132916);
                        d(n, r ? "replace" : "push", !1 === l ? p.ScrollBehavior.NoScroll : p.ScrollBehavior.Default, a.current, i, s)
                    }
                }(t, U, y, S, F, I, M, R)
            },
            onMouseEnter(e) {
                _ || "function" != typeof w || w(e),
                _ && r.props && "function" == typeof r.props.onMouseEnter && r.props.onMouseEnter(e),
                O && G && (0,
                m.onNavigationIntent)(e.currentTarget, !0 === T)
            },
            onTouchStart: function(e) {
                _ || "function" != typeof B || B(e),
                _ && r.props && "function" == typeof r.props.onTouchStart && r.props.onTouchStart(e),
                O && G && (0,
                m.onNavigationIntent)(e.currentTarget, !0 === T)
            }
        };
        return (0,
        d.isAbsoluteUrl)(U) ? q.href = U : _ && !H && ("a" !== r.type || "href"in r.props) || (q.href = (0,
        f.addBasePath)(U)),
        l = _ ? i.default.cloneElement(r, q) : (0,
        o.jsx)("a", {
            ...A,
            ...q,
            children: a
        }),
        (0,
        o.jsx)(b.Provider, {
            value: g,
            children: l
        })
    }
    let b = (0,
    i.createContext)(m.IDLE_LINK_STATUS)
      , v = () => (0,
    i.useContext)(b);
    ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", {
        value: !0
    }),
    Object.assign(n.default, n),
    t.exports = n.default)
}
, 818581, (e, t, n) => {
    "use strict";
    Object.defineProperty(n, "__esModule", {
        value: !0
    }),
    Object.defineProperty(n, "useMergedRef", {
        enumerable: !0,
        get: function() {
            return r
        }
    });
    let a = e.r(271645);
    function r(e, t) {
        let n = (0,
        a.useRef)(null)
          , r = (0,
        a.useRef)(null);
        return (0,
        a.useCallback)(a => {
            if (null === a) {
                let e = n.current;
                e && (n.current = null,
                e());
                let t = r.current;
                t && (r.current = null,
                t())
            } else
                e && (n.current = l(e, a)),
                t && (r.current = l(t, a))
        }
        , [e, t])
    }
    function l(e, t) {
        if ("function" != typeof e)
            return e.current = t,
            () => {
                e.current = null
            }
            ;
        {
            let n = e(t);
            return "function" == typeof n ? n : () => e(null)
        }
    }
    ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", {
        value: !0
    }),
    Object.assign(n.default, n),
    t.exports = n.default)
}
, 195057, (e, t, n) => {
    "use strict";
    e.i(247167),
    Object.defineProperty(n, "__esModule", {
        value: !0
    });
    var a = {
        formatUrl: function() {
            return i
        },
        formatWithValidation: function() {
            return u
        },
        urlObjectKeys: function() {
            return s
        }
    };
    for (var r in a)
        Object.defineProperty(n, r, {
            enumerable: !0,
            get: a[r]
        });
    let l = e.r(190809)._(e.r(998183))
      , o = /https?|ftp|gopher|file/;
    function i(e) {
        let {auth: t, hostname: n} = e
          , a = e.protocol || ""
          , r = e.pathname || ""
          , i = e.hash || ""
          , s = e.query || ""
          , u = !1;
        t = t ? encodeURIComponent(t).replace(/%3A/i, ":") + "@" : "",
        e.host ? u = t + e.host : n && (u = t + (~n.indexOf(":") ? `[${n}]` : n),
        e.port && (u += ":" + e.port)),
        s && "object" == typeof s && (s = String(l.urlQueryToSearchParams(s)));
        let c = e.search || s && `?${s}` || "";
        return a && !a.endsWith(":") && (a += ":"),
        e.slashes || (!a || o.test(a)) && !1 !== u ? (u = "//" + (u || ""),
        r && "/" !== r[0] && (r = "/" + r)) : u || (u = ""),
        i && "#" !== i[0] && (i = "#" + i),
        c && "?" !== c[0] && (c = "?" + c),
        r = r.replace(/[?#]/g, encodeURIComponent),
        c = c.replace("#", "%23"),
        `${a}${u}${r}${c}${i}`
    }
    let s = ["auth", "hash", "host", "hostname", "href", "path", "pathname", "port", "protocol", "query", "search", "slashes"];
    function u(e) {
        return i(e)
    }
}
, 573668, (e, t, n) => {
    "use strict";
    Object.defineProperty(n, "__esModule", {
        value: !0
    }),
    Object.defineProperty(n, "isLocalURL", {
        enumerable: !0,
        get: function() {
            return l
        }
    });
    let a = e.r(718967)
      , r = e.r(652817);
    function l(e) {
        if (!(0,
        a.isAbsoluteUrl)(e))
            return !0;
        try {
            let t = (0,
            a.getLocationOrigin)()
              , n = new URL(e,t);
            return n.origin === t && (0,
            r.hasBasePath)(n.pathname)
        } catch (e) {
            return !1
        }
    }
}
, 718967, (e, t, n) => {
    "use strict";
    e.i(247167),
    Object.defineProperty(n, "__esModule", {
        value: !0
    });
    var a = {
        DecodeError: function() {
            return g
        },
        MiddlewareNotFoundError: function() {
            return L
        },
        MissingStaticPage: function() {
            return y
        },
        NormalizeError: function() {
            return b
        },
        PageNotFoundError: function() {
            return v
        },
        SP: function() {
            return h
        },
        ST: function() {
            return x
        },
        WEB_VITALS: function() {
            return l
        },
        execOnce: function() {
            return o
        },
        getDisplayName: function() {
            return d
        },
        getLocationOrigin: function() {
            return u
        },
        getURL: function() {
            return c
        },
        isAbsoluteUrl: function() {
            return s
        },
        isResSent: function() {
            return f
        },
        loadGetInitialProps: function() {
            return m
        },
        normalizeRepeatedSlashes: function() {
            return p
        },
        stringifyError: function() {
            return C
        }
    };
    for (var r in a)
        Object.defineProperty(n, r, {
            enumerable: !0,
            get: a[r]
        });
    let l = ["CLS", "FCP", "INP", "LCP", "TTFB"];
    function o(e) {
        let t, n = !1;
        return (...a) => (n || (n = !0,
        t = e(...a)),
        t)
    }
    let i = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/
      , s = e => {
        let t = e.charCodeAt(0);
        return !!(t >= 65 && t <= 90 || t >= 97 && t <= 122) && i.test(e)
    }
    ;
    function u() {
        let {protocol: e, hostname: t, port: n} = window.location;
        return `${e}//${t}${n ? ":" + n : ""}`
    }
    function c() {
        let {href: e} = window.location
          , t = u();
        return e.substring(t.length)
    }
    function d(e) {
        return "string" == typeof e ? e : e.displayName || e.name || "Unknown"
    }
    function f(e) {
        return e.finished || e.headersSent
    }
    function p(e) {
        let t = e.split("?");
        return t[0].replace(/\\/g, "/").replace(/\/\/+/g, "/") + (t[1] ? `?${t.slice(1).join("?")}` : "")
    }
    async function m(e, t) {
        let n = t.res || t.ctx && t.ctx.res;
        if (!e.getInitialProps)
            return t.ctx && t.Component ? {
                pageProps: await m(t.Component, t.ctx)
            } : {};
        let a = await e.getInitialProps(t);
        if (n && f(n))
            return a;
        if (!a)
            throw Error(`"${d(e)}.getInitialProps()" should resolve to an object. But found "${a}" instead.`);
        return a
    }
    let h = "u" > typeof performance
      , x = h && ["mark", "measure", "getEntriesByName"].every(e => "function" == typeof performance[e]);
    class g extends Error {
    }
    class b extends Error {
    }
    class v extends Error {
        constructor(e) {
            super(),
            this.code = "ENOENT",
            this.name = "PageNotFoundError",
            this.message = `Cannot find module for page: ${e}`
        }
    }
    class y extends Error {
        constructor(e, t) {
            super(),
            this.message = `Failed to load static file for page: ${e} ${t}`
        }
    }
    class L extends Error {
        constructor() {
            super(),
            this.code = "ENOENT",
            this.message = "Cannot find the middleware module"
        }
    }
    function C(e) {
        return JSON.stringify({
            message: e.message,
            stack: e.stack
        })
    }
}
, 84367, e => {
    e.v({
        bar: "HGB-Fa_bar",
        center: "HGB-Fa_center",
        contextualContent: "HGB-Fa_contextualContent",
        contextualIcon: "HGB-Fa_contextualIcon",
        contextualText: "HGB-Fa_contextualText",
        contextualWord: "HGB-Fa_contextualWord",
        contextualWordIn: "HGB-Fa_contextualWordIn",
        ctaSlot: "HGB-Fa_ctaSlot",
        header: "HGB-Fa_header",
        inner: "HGB-Fa_inner",
        logo: "HGB-Fa_logo",
        logoMark: "HGB-Fa_logoMark",
        menuButton: "HGB-Fa_menuButton",
        menuIcon: "HGB-Fa_menuIcon",
        menuLineBottom: "HGB-Fa_menuLineBottom",
        menuLineMid: "HGB-Fa_menuLineMid",
        menuLineTop: "HGB-Fa_menuLineTop",
        mobileCopyright: "HGB-Fa_mobileCopyright",
        mobileItemIcon: "HGB-Fa_mobileItemIcon",
        mobileNavItem: "HGB-Fa_mobileNavItem",
        mobileNavLink: "HGB-Fa_mobileNavLink",
        mobileNavList: "HGB-Fa_mobileNavList",
        mobilePanel: "HGB-Fa_mobilePanel",
        mobileShell: "HGB-Fa_mobileShell",
        mobileSubpanel: "HGB-Fa_mobileSubpanel",
        mobileSubpanelItem: "HGB-Fa_mobileSubpanelItem",
        mobileSubpanelLink: "HGB-Fa_mobileSubpanelLink",
        mobileSubpanelList: "HGB-Fa_mobileSubpanelList",
        navItem: "HGB-Fa_navItem",
        navLink: "HGB-Fa_navLink",
        navList: "HGB-Fa_navList",
        navPill: "HGB-Fa_navPill",
        navSlot: "HGB-Fa_navSlot",
        openPanelFootnote: "HGB-Fa_openPanelFootnote",
        openPanelItem: "HGB-Fa_openPanelItem",
        openPanelLink: "HGB-Fa_openPanelLink",
        openPanelList: "HGB-Fa_openPanelList",
        panelContent: "HGB-Fa_panelContent",
        panelHost: "HGB-Fa_panelHost",
        plusHorizontal: "HGB-Fa_plusHorizontal",
        "style-solid": "HGB-Fa_style-solid",
        "style-transparent": "HGB-Fa_style-transparent"
    })
}
, 48205, e => {
    "use strict";
    var t = e.i(843476)
      , n = e.i(271645);
    let a = (0,
    n.createContext)(null)
      , r = {
        banner: null,
        bannerIcon: null,
        contextualSlot: null
    };
    e.s(["HeaderConfigProvider", 0, function({children: e}) {
        let[l,o] = (0,
        n.useState)(r)
          , i = (0,
        n.useMemo)( () => ({
            banner: l.banner,
            bannerIcon: l.bannerIcon,
            contextualSlot: l.contextualSlot,
            setConfig: e => o(e),
            clearConfig: () => o(r)
        }), [l.banner, l.bannerIcon, l.contextualSlot]);
        return (0,
        t.jsx)(a.Provider, {
            value: i,
            children: e
        })
    }
    , "SetHeaderConfigClient", 0, function({banner: e=null, bannerIcon: t=null, contextualSlot: r=null}) {
        let l = (0,
        n.useContext)(a);
        return (0,
        n.useLayoutEffect)( () => {
            if (l)
                return l.setConfig({
                    banner: e,
                    bannerIcon: t,
                    contextualSlot: r
                }),
                () => l.clearConfig()
        }
        , [l, e, t, r]),
        null
    }
    , "useHeaderConfig", 0, function() {
        let e = (0,
        n.useContext)(a);
        return e ? {
            banner: e.banner,
            bannerIcon: e.bannerIcon,
            contextualSlot: e.contextualSlot
        } : r
    }
    ])
}
, 288781, e => {
    "use strict";
    var t = e.i(843476)
      , n = e.i(522016)
      , a = e.i(618566)
      , r = e.i(271645)
      , l = e.i(312637)
      , o = e.i(259839)
      , i = e.i(84367);
    let s = [{
        label: "Product",
        href: "#product"
    }, {
        label: "Industries",
        href: "#industries"
    }, {
        label: "Case Studies",
        href: "#case-studies"
    }, {
        label: "Company",
        href: "#company"
    }];
    function u() {
        return (0,
        t.jsx)("svg", {
            width: "258",
            height: "40",
            viewBox: "0 0 258 40",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            role: "img",
            "aria-label": "AetherLabs",
            className: i.default.logoMark,
            children: (0,
            t.jsx)("path", {
                d: "M32.5195 3.05981C35.8766 -0.70842 41.6528 -1.0416 45.4209 2.31567C49.1219 5.61362 49.5063 11.2431 46.3369 15.0129C46.328 15.0361 46.3206 15.0598 46.3115 15.0823L38.9316 23.3528L26.7178 27.678L23.9189 32.5129L27.9902 36.967H31.5527L32.9521 39.0022H22.2646L23.4102 36.967H26.082L20.3564 32.8948V30.8596L11.832 39.0022H6.48828L20.3564 25.7698L2.79883 37.4758V33.2766L14.6309 25.0061L2.79883 30.8596V26.7874L24.1729 17.4993L22.6465 12.0286V17.7542L19.8477 18.7717L20.2295 11.3918L16.4121 20.8079H13.9951L18.1934 11.1379L11.832 20.426L9.0332 19.2805L16.4121 9.99243L6.48828 18.7717L3.81641 17.7542L13.9951 9.6106L0 16.7366V12.0286L16.4121 3.37622L27.6084 8.46606L30.1943 5.66919L32.5195 3.05981ZM33.8428 32.5129L38.041 36.967H42.3672L43.5117 39.0022H34.8604L36.0059 37.4758L30.2803 32.5129L30.7891 27.9329L36.7686 25.7698L33.8428 32.5129ZM39.5684 6.48853L33.5889 5.08911C33.5889 5.08911 34.3523 14.7579 39.5684 14.7581C44.7805 14.7581 45.5466 5.10432 45.5479 5.08911L39.5684 6.48853ZM38.4258 7.83716V10.6868L35.627 7.12427L38.4258 7.83716ZM40.9668 10.6868V7.83716L43.7656 7.12427L40.9668 10.6868ZM51.0883 39H45.8468L57.6241 6.27273H63.329L75.1064 39H69.8649L60.6124 12.2173H60.3567L51.0883 39ZM51.9672 26.1839H68.97V30.3388H51.9672V26.1839ZM85.1323 39.4954C82.714 39.4954 80.6312 38.9787 78.8841 37.9453C77.1476 36.9013 75.8052 35.4364 74.8571 33.5508C73.9196 31.6545 73.4508 29.4332 73.4508 26.8871C73.4508 24.3729 73.9196 22.157 74.8571 20.2393C75.8052 18.3217 77.1263 16.8249 78.8202 15.7489C80.5247 14.6729 82.5169 14.1349 84.7967 14.1349C86.1817 14.1349 87.524 14.364 88.8237 14.8221C90.1234 15.2802 91.29 15.9993 92.3234 16.9794C93.3567 17.9595 94.1717 19.2326 94.7683 20.7987C95.3649 22.354 95.6632 24.245 95.6632 26.4716V28.1655H76.1515V24.5859H90.981C90.981 23.3288 90.7253 22.2156 90.214 21.2461C89.7026 20.266 88.9835 19.4936 88.0567 18.929C87.1405 18.3643 86.0645 18.082 84.8287 18.082C83.4863 18.082 82.3145 18.4123 81.3131 19.0728C80.3223 19.7227 79.5552 20.5749 79.0119 21.6296C78.4792 22.6737 78.2129 23.8082 78.2129 25.0334V27.8299C78.2129 29.4705 78.5006 30.8661 79.0758 32.0167C79.6618 33.1673 80.4768 34.0462 81.5208 34.6534C82.5648 35.25 83.7846 35.5483 85.1802 35.5483C86.0858 35.5483 86.9114 35.4205 87.6572 35.1648C88.4029 34.8984 89.0474 34.5043 89.5908 33.9822C90.1341 33.4602 90.5496 32.8157 90.8372 32.0486L95.3596 32.8636C94.9974 34.1953 94.3475 35.3619 93.41 36.3633C92.4832 37.354 91.3166 38.1264 89.9104 38.6804C88.5148 39.2237 86.9221 39.4954 85.1323 39.4954ZM107.922 14.4545V18.2898H94.515V14.4545H107.922ZM98.1105 8.57386H102.889V31.793C102.889 32.7198 103.027 33.4176 103.304 33.8864C103.581 34.3445 103.938 34.6587 104.375 34.8292C104.822 34.989 105.307 35.0689 105.829 35.0689C106.212 35.0689 106.548 35.0423 106.836 34.989C107.123 34.9357 107.347 34.8931 107.507 34.8611L108.37 38.8082C108.093 38.9148 107.699 39.0213 107.187 39.1278C106.676 39.245 106.037 39.3089 105.27 39.3196C104.013 39.3409 102.841 39.1172 101.754 38.6484C100.667 38.1797 99.7885 37.4553 99.1173 36.4751C98.4461 35.495 98.1105 34.2646 98.1105 32.7837V8.57386ZM114.013 24.4261V39H109.235V6.27273H113.949V18.4496H114.253C114.828 17.1285 115.707 16.0792 116.89 15.3015C118.072 14.5238 119.617 14.1349 121.524 14.1349C123.207 14.1349 124.677 14.4812 125.934 15.1737C127.202 15.8661 128.182 16.8995 128.875 18.2738C129.578 19.6374 129.929 21.342 129.929 23.3874V39H125.151V23.9627C125.151 22.1623 124.688 20.7667 123.761 19.7759C122.834 18.7745 121.545 18.2738 119.894 18.2738C118.765 18.2738 117.753 18.5135 116.858 18.9929C115.973 19.4723 115.276 20.1754 114.764 21.1023C114.264 22.0185 114.013 23.1264 114.013 24.4261ZM142.384 39.4954C139.966 39.4954 137.883 38.9787 136.136 37.9453C134.4 36.9013 133.057 35.4364 132.109 33.5508C131.172 31.6545 130.703 29.4332 130.703 26.8871C130.703 24.3729 131.172 22.157 132.109 20.2393C133.057 18.3217 134.378 16.8249 136.072 15.7489C137.777 14.6729 139.769 14.1349 142.049 14.1349C143.434 14.1349 144.776 14.364 146.076 14.8221C147.375 15.2802 148.542 15.9993 149.575 16.9794C150.609 17.9595 151.424 19.2326 152.02 20.7987C152.617 22.354 152.915 24.245 152.915 26.4716V28.1655H133.403V24.5859H148.233C148.233 23.3288 147.977 22.2156 147.466 21.2461C146.955 20.266 146.235 19.4936 145.309 18.929C144.392 18.3643 143.316 18.082 142.081 18.082C140.738 18.082 139.566 18.4123 138.565 19.0728C137.574 19.7227 136.807 20.5749 136.264 21.6296C135.731 22.6737 135.465 23.8082 135.465 25.0334V27.8299C135.465 29.4705 135.753 30.8661 136.328 32.0167C136.914 33.1673 137.729 34.0462 138.773 34.6534C139.817 35.25 141.037 35.5483 142.432 35.5483C143.338 35.5483 144.163 35.4205 144.909 35.1648C145.655 34.8984 146.299 34.5043 146.843 33.9822C147.386 33.4602 147.802 32.8157 148.089 32.0486L152.612 32.8636C152.249 34.1953 151.599 35.3619 150.662 36.3633C149.735 37.354 148.569 38.1264 147.162 38.6804C145.767 39.2237 144.174 39.4954 142.384 39.4954ZM153.717 39V14.4545H158.335V18.3537H158.59C159.038 17.0327 159.826 15.994 160.956 15.2376C162.095 14.4705 163.385 14.087 164.823 14.087C165.121 14.087 165.473 14.0977 165.877 14.119C166.293 14.1403 166.618 14.1669 166.852 14.1989V18.7692C166.66 18.7159 166.32 18.6573 165.829 18.5934C165.339 18.5188 164.849 18.4815 164.359 18.4815C163.23 18.4815 162.223 18.7212 161.339 19.2006C160.465 19.6694 159.773 20.3246 159.262 21.1662C158.75 21.9972 158.495 22.9453 158.495 24.0107V39H153.717ZM166.871 39V6.27273H171.808V34.7493H186.638V39H166.871ZM194.531 39.5433C192.975 39.5433 191.569 39.2557 190.312 38.6804C189.055 38.0945 188.059 37.2475 187.324 36.1396C186.599 35.0316 186.237 33.6733 186.237 32.0646C186.237 30.6797 186.503 29.5398 187.036 28.6449C187.569 27.75 188.288 27.0415 189.193 26.5195C190.099 25.9975 191.111 25.6033 192.229 25.337C193.348 25.0707 194.488 24.8683 195.649 24.7298C197.119 24.5593 198.313 24.4208 199.229 24.3143C200.145 24.1971 200.811 24.0107 201.226 23.755C201.642 23.4993 201.849 23.0838 201.849 22.5085V22.3967C201.849 21.0011 201.455 19.9197 200.667 19.1527C199.889 18.3857 198.728 18.0021 197.183 18.0021C195.575 18.0021 194.307 18.359 193.38 19.0728C192.464 19.7759 191.83 20.5589 191.478 21.4219L186.988 20.3991C187.521 18.9077 188.298 17.7038 189.321 16.7876C190.354 15.8608 191.542 15.1896 192.885 14.7741C194.227 14.348 195.639 14.1349 197.119 14.1349C198.099 14.1349 199.138 14.2521 200.235 14.4865C201.343 14.7102 202.377 15.1257 203.336 15.733C204.305 16.3402 205.099 17.2085 205.717 18.3377C206.335 19.4563 206.643 20.9105 206.643 22.7003V39H201.977V35.6442H201.786C201.477 36.2621 201.013 36.8693 200.395 37.4659C199.777 38.0625 198.984 38.5579 198.014 38.9521C197.045 39.3462 195.884 39.5433 194.531 39.5433ZM195.569 35.7081C196.89 35.7081 198.02 35.4471 198.957 34.9251C199.905 34.4031 200.624 33.7212 201.114 32.8796C201.615 32.0273 201.865 31.1165 201.865 30.147V26.983C201.695 27.1534 201.365 27.3132 200.875 27.4624C200.395 27.6009 199.847 27.7234 199.229 27.8299C198.611 27.9258 198.009 28.0163 197.423 28.1016C196.837 28.1761 196.347 28.2401 195.953 28.2933C195.026 28.4105 194.179 28.6076 193.412 28.8846C192.656 29.1616 192.048 29.5611 191.59 30.0831C191.143 30.5945 190.919 31.2763 190.919 32.1286C190.919 33.3111 191.356 34.206 192.229 34.8132C193.103 35.4098 194.216 35.7081 195.569 35.7081ZM208.891 39V6.27273H213.669V18.4336H213.957C214.234 17.9222 214.633 17.331 215.155 16.6598C215.677 15.9886 216.402 15.4027 217.329 14.902C218.255 14.3906 219.481 14.1349 221.004 14.1349C222.986 14.1349 224.754 14.6357 226.309 15.6371C227.865 16.6385 229.085 18.082 229.969 19.9677C230.864 21.8533 231.311 24.1225 231.311 26.7752C231.311 29.4279 230.869 31.7024 229.985 33.5987C229.101 35.4844 227.886 36.9386 226.341 37.9613C224.797 38.9734 223.033 39.4794 221.052 39.4794C219.56 39.4794 218.341 39.229 217.393 38.7283C216.455 38.2276 215.72 37.6417 215.187 36.9705C214.655 36.2994 214.244 35.7028 213.957 35.1808H213.557V39H208.891ZM213.573 26.7273C213.573 28.4531 213.824 29.9659 214.324 31.2656C214.825 32.5653 215.549 33.5827 216.498 34.3178C217.446 35.0423 218.607 35.4045 219.981 35.4045C221.409 35.4045 222.602 35.0263 223.561 34.2699C224.52 33.5028 225.244 32.4641 225.734 31.1538C226.235 29.8434 226.485 28.3679 226.485 26.7273C226.485 25.108 226.24 23.6538 225.75 22.3647C225.271 21.0756 224.546 20.0582 223.577 19.3125C222.618 18.5668 221.419 18.1939 219.981 18.1939C218.596 18.1939 217.424 18.5508 216.466 19.2646C215.518 19.9783 214.798 20.9744 214.308 22.2528C213.818 23.5312 213.573 25.0227 213.573 26.7273ZM250.57 20.4471L246.239 21.2141C246.058 20.6602 245.77 20.1328 245.376 19.6321C244.993 19.1314 244.471 18.7212 243.81 18.4016C243.15 18.082 242.324 17.9222 241.333 17.9222C239.98 17.9222 238.851 18.2259 237.945 18.8331C237.04 19.4297 236.587 20.2021 236.587 21.1502C236.587 21.9705 236.891 22.631 237.498 23.1317C238.105 23.6325 239.085 24.0426 240.438 24.3622L244.337 25.2571C246.596 25.7791 248.279 26.5835 249.387 27.6701C250.495 28.7567 251.049 30.1683 251.049 31.9048C251.049 33.375 250.623 34.6854 249.771 35.8359C248.929 36.9759 247.752 37.8707 246.239 38.5206C244.737 39.1705 242.995 39.4954 241.014 39.4954C238.265 39.4954 236.022 38.9094 234.286 37.7376C232.549 36.555 231.484 34.8771 231.09 32.7038L235.708 32.0007C235.996 33.2045 236.587 34.1154 237.482 34.7333C238.377 35.3406 239.543 35.6442 240.982 35.6442C242.548 35.6442 243.799 35.3192 244.737 34.6694C245.674 34.0089 246.143 33.2045 246.143 32.2564C246.143 31.4893 245.855 30.8448 245.28 30.3228C244.716 29.8008 243.847 29.4066 242.675 29.1403L238.521 28.2294C236.23 27.7074 234.536 26.8764 233.439 25.7365C232.352 24.5966 231.809 23.1531 231.809 21.4059C231.809 19.957 232.214 18.6893 233.023 17.6026C233.833 16.516 234.952 15.669 236.379 15.0618C237.807 14.4439 239.442 14.1349 241.285 14.1349C243.938 14.1349 246.026 14.7102 247.549 15.8608C249.073 17.0007 250.08 18.5295 250.57 20.4471Z",
                fill: "currentColor"
            })
        })
    }
    function c() {
        return (0,
        t.jsxs)("svg", {
            viewBox: "0 0 20 20",
            role: "img",
            "aria-hidden": !0,
            focusable: "false",
            className: i.default.menuIcon,
            children: [(0,
            t.jsx)("line", {
                className: i.default.menuLineTop,
                x1: "3",
                y1: "6",
                x2: "17",
                y2: "6",
                stroke: "currentColor",
                strokeWidth: "1",
                strokeLinecap: "round"
            }), (0,
            t.jsx)("line", {
                className: i.default.menuLineMid,
                x1: "3",
                y1: "10",
                x2: "17",
                y2: "10",
                stroke: "currentColor",
                strokeWidth: "1",
                strokeLinecap: "round"
            }), (0,
            t.jsx)("line", {
                className: i.default.menuLineBottom,
                x1: "3",
                y1: "14",
                x2: "17",
                y2: "14",
                stroke: "currentColor",
                strokeWidth: "1",
                strokeLinecap: "round"
            })]
        })
    }
    function d({expanded: e=!1}) {
        return (0,
        t.jsxs)("svg", {
            viewBox: "0 0 16 16",
            role: "img",
            "aria-hidden": !0,
            focusable: "false",
            className: i.default.mobileItemIcon,
            "data-expanded": e || void 0,
            children: [(0,
            t.jsx)("line", {
                className: i.default.plusVertical,
                x1: "8",
                y1: "2.5",
                x2: "8",
                y2: "13.5",
                stroke: "currentColor",
                strokeWidth: "1",
                strokeLinecap: "round"
            }), (0,
            t.jsx)("line", {
                className: i.default.plusHorizontal,
                x1: "2.5",
                y1: "8",
                x2: "13.5",
                y2: "8",
                stroke: "currentColor",
                strokeWidth: "1",
                strokeLinecap: "round"
            })]
        })
    }
    function f() {
        return (0,
        t.jsx)("svg", {
            viewBox: "0 0 16 16",
            role: "img",
            "aria-hidden": !0,
            focusable: "false",
            className: i.default.mobileItemIcon,
            children: (0,
            t.jsx)("path", {
                d: "M2.5 8h11M9 3.5 13.5 8 9 12.5",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1",
                strokeLinecap: "round",
                strokeLinejoin: "round"
            })
        })
    }
    function p({navItems: e=s, contextualText: m, contextualHref: h, contextualIsExternal: x, contextualDownload: g, contextualIcon: b, contextualSlot: v, cta: y, style: L="solid", state: C="cta", logo: k, logoHref: j="/", menuLabel: H="Open menu", copyright: S=`\xa9 ${new Date().getFullYear()} AetherLabs. All rights reserved.`, colorMode: N="light", className: F}) {
        let P, w, B, [_,I] = (0,
        r.useState)("open" === C), [M,E] = (0,
        r.useState)(null), [T,A] = (0,
        r.useState)(null), [O,G] = (0,
        r.useState)(!1), R = (0,
        r.useRef)(null), $ = (0,
        a.usePathname)(), [U,W] = (0,
        r.useState)(C), [z,D] = (0,
        r.useState)($);
        C !== U && (W(C),
        I("open" === C)),
        $ !== z && (D($),
        "open" !== C && (I(!1),
        A(null)));
        let q = "cta" === C && (!!m || !!v)
          , Z = "cta" === C && !!v
          , K = q && !v
          , V = e.some(e => e.panel)
          , Y = _ ? "open" : C
          , X = "open" === C
          , J = X ? e.findIndex(e => e.panel) : -1
          , Q = null !== M && !!e[M]?.panel
          , ee = J >= 0 ? J : Q ? M : null
          , et = null !== M && J < 0
          , en = null !== ee && ee >= 0 ? "panel" : K && !et ? "contextual" : "empty"
          , ea = V || "empty" !== en;
        (0,
        r.useEffect)( () => {
            if (!_)
                return;
            let e = e => {
                "Escape" === e.key && I(!1)
            }
            ;
            return window.addEventListener("keydown", e),
            () => window.removeEventListener("keydown", e)
        }
        , [_]),
        (0,
        r.useEffect)( () => {
            if (O)
                return;
            let e = requestAnimationFrame( () => {
                requestAnimationFrame( () => G(!0))
            }
            );
            return () => cancelAnimationFrame(e)
        }
        , [O]);
        let er = _ || null !== M || X
          , el = (0,
        r.useRef)(er);
        (0,
        r.useEffect)( () => {
            el.current = er
        }
        , [er]);
        let eo = (0,
        r.useRef)(0);
        return (0,
        r.useEffect)( () => {
            let e = R.current;
            if (!e)
                return;
            let t = window.scrollY
              , n = !1
              , a = () => {
                if (n = !1,
                el.current) {
                    t = window.scrollY;
                    return
                }
                let a = Math.max(0, window.scrollY)
                  , r = a - t;
                t = a;
                let l = e.offsetHeight;
                eo.current = a <= 0 ? 0 : Math.min(l, Math.max(0, eo.current + r)),
                e.style.setProperty("--header-offset", `${-eo.current}px`)
            }
              , r = () => {
                n || (n = !0,
                requestAnimationFrame(a))
            }
            ;
            return window.addEventListener("scroll", r, {
                passive: !0
            }),
            () => window.removeEventListener("scroll", r)
        }
        , []),
        (0,
        r.useEffect)( () => {
            if (!er)
                return;
            let e = R.current;
            e && (eo.current = 0,
            e.style.setProperty("--header-offset", "0px"))
        }
        , [er]),
        (0,
        t.jsx)("header", {
            ref: R,
            className: [i.default.header, i.default[`style-${L}`], F].filter(Boolean).join(" "),
            "data-site-header": "",
            "data-style": L,
            "data-state": Y,
            "data-theme": N,
            suppressHydrationWarning: !0,
            children: (0,
            t.jsxs)("div", {
                className: i.default.inner,
                children: [(0,
                t.jsxs)("div", {
                    className: i.default.mobileShell,
                    children: [(0,
                    t.jsxs)("div", {
                        className: i.default.bar,
                        "data-header-bar": "",
                        children: [(0,
                        t.jsx)(n.default, {
                            href: j,
                            className: i.default.logo,
                            "aria-label": "AetherLabs — home",
                            onClick: () => I(!1),
                            children: k ?? (0,
                            t.jsx)(u, {})
                        }), (0,
                        t.jsx)("button", {
                            type: "button",
                            className: i.default.menuButton,
                            "aria-label": _ ? "Close menu" : H,
                            "aria-expanded": _,
                            onClick: () => I(e => !e),
                            children: (0,
                            t.jsx)(c, {})
                        })]
                    }), (0,
                    t.jsxs)("div", {
                        className: i.default.mobilePanel,
                        "aria-hidden": !_,
                        inert: !_,
                        children: [(0,
                        t.jsx)("ul", {
                            className: i.default.mobileNavList,
                            children: e.map( (e, a) => {
                                let r = T === a
                                  , o = !!e.panel;
                                return (0,
                                t.jsxs)("li", {
                                    className: i.default.mobileNavItem,
                                    "data-expanded": r || void 0,
                                    children: [o ? (0,
                                    t.jsxs)("button", {
                                        type: "button",
                                        className: `xxs ${i.default.mobileNavLink}`,
                                        "aria-expanded": r,
                                        tabIndex: _ ? void 0 : -1,
                                        onClick: () => A(e => e === a ? null : a),
                                        children: [(0,
                                        t.jsx)("span", {
                                            children: e.label
                                        }), (0,
                                        t.jsx)(d, {
                                            expanded: r
                                        })]
                                    }) : e.href ? (0,
                                    t.jsxs)(n.default, {
                                        href: e.href,
                                        className: `xxs ${i.default.mobileNavLink}`,
                                        tabIndex: _ ? void 0 : -1,
                                        onClick: () => I(!1),
                                        ...(0,
                                        l.a)(e.isExternal),
                                        children: [(0,
                                        t.jsx)("span", {
                                            children: e.label
                                        }), (0,
                                        t.jsx)(f, {})]
                                    }) : (0,
                                    t.jsxs)("span", {
                                        className: `xxs ${i.default.mobileNavLink}`,
                                        children: [(0,
                                        t.jsx)("span", {
                                            children: e.label
                                        }), (0,
                                        t.jsx)(f, {})]
                                    }), o && (0,
                                    t.jsx)("div", {
                                        className: i.default.mobileSubpanel,
                                        "aria-hidden": !r,
                                        inert: !r,
                                        children: (0,
                                        t.jsx)("ul", {
                                            className: i.default.mobileSubpanelList,
                                            children: e.panel.items.map(e => (0,
                                            t.jsx)("li", {
                                                className: i.default.mobileSubpanelItem,
                                                children: !e.href ? (0,
                                                t.jsx)("span", {
                                                    className: `xxs ${i.default.mobileSubpanelLink}`,
                                                    children: e.label
                                                }) : (0,
                                                t.jsx)(n.default, {
                                                    href: e.href,
                                                    className: `xxs ${i.default.mobileSubpanelLink}`,
                                                    tabIndex: _ && r ? void 0 : -1,
                                                    onClick: () => I(!1),
                                                    ...(0,
                                                    l.a)(e.isExternal),
                                                    children: e.label
                                                })
                                            }, e.label))
                                        })
                                    })]
                                }, e.label)
                            }
                            )
                        }), S && (0,
                        t.jsx)("p", {
                            className: `micro ${i.default.mobileCopyright}`,
                            children: S.split(/(?<=\.)\s+/).filter(Boolean).map( (e, n, a) => (0,
                            t.jsxs)("span", {
                                children: [e, n < a.length - 1 && (0,
                                t.jsx)("br", {})]
                            }, e))
                        })]
                    })]
                }), (0,
                t.jsxs)("div", {
                    className: i.default.center,
                    onMouseLeave: () => {
                        X || E(null)
                    }
                    ,
                    children: [e.length > 0 && (0,
                    t.jsxs)("nav", {
                        className: i.default.navPill,
                        "aria-label": "Primary",
                        "data-header-bar": "",
                        children: [(0,
                        t.jsx)("ul", {
                            className: i.default.navList,
                            children: e.map( (e, a) => (0,
                            t.jsx)("li", {
                                className: i.default.navItem,
                                "data-has-panel": !!e.panel,
                                "data-active": ee === a ? "true" : void 0,
                                onMouseEnter: () => {
                                    X || E(a)
                                }
                                ,
                                children: e.href ? (0,
                                t.jsx)(n.default, {
                                    href: e.href,
                                    className: `xxs ${i.default.navLink}`,
                                    "aria-haspopup": e.panel ? "true" : void 0,
                                    "data-nav-index": a,
                                    onFocus: e => {
                                        X || e.currentTarget.matches(":focus-visible") && E(a)
                                    }
                                    ,
                                    ...(0,
                                    l.a)(e.isExternal),
                                    children: e.label
                                }) : (0,
                                t.jsx)("button", {
                                    type: "button",
                                    className: `xxs ${i.default.navLink}`,
                                    "aria-haspopup": e.panel ? "true" : void 0,
                                    "aria-expanded": ee === a,
                                    "data-nav-index": a,
                                    onFocus: e => {
                                        X || e.currentTarget.matches(":focus-visible") && E(a)
                                    }
                                    ,
                                    children: e.label
                                })
                            }, e.label))
                        }), Z && (0,
                        t.jsx)("div", {
                            className: i.default.navSlot,
                            children: v
                        })]
                    }), ea && (0,
                    t.jsxs)("div", {
                        className: i.default.panelHost,
                        "data-mode": en,
                        "data-active-index": ee ?? -1,
                        "data-animations-ready": O ? "true" : void 0,
                        "aria-live": "polite",
                        children: [K && (P = (m ?? "").split(" "),
                        w = (0,
                        t.jsx)("p", {
                            className: `xxs ${i.default.contextualText}`,
                            children: P.map( (e, n) => (0,
                            t.jsxs)(r.Fragment, {
                                children: [n > 0 ? " " : null, (0,
                                t.jsx)("span", {
                                    className: i.default.contextualWord,
                                    style: {
                                        "--word-index": n
                                    },
                                    children: e
                                })]
                            }, n))
                        }, m),
                        B = b ? (0,
                        t.jsx)("span", {
                            className: i.default.contextualIcon,
                            children: b
                        }) : null,
                        h ? h.startsWith("#") ? (0,
                        t.jsxs)("a", {
                            href: h,
                            className: i.default.contextualContent,
                            children: [B, w]
                        }) : (0,
                        t.jsxs)(n.default, {
                            href: h,
                            className: i.default.contextualContent,
                            ...(0,
                            l.a)(x),
                            ...void 0 !== g ? {
                                download: g
                            } : {},
                            children: [B, w]
                        }) : (0,
                        t.jsxs)("div", {
                            className: i.default.contextualContent,
                            children: [B, w]
                        })), V && e.map( (e, a) => e.panel ? (0,
                        t.jsx)("div", {
                            className: i.default.panelContent,
                            "data-panel-index": a,
                            children: (0,
                            t.jsx)("ul", {
                                className: i.default.openPanelList,
                                children: e.panel.items.map(e => (0,
                                t.jsx)("li", {
                                    className: i.default.openPanelItem,
                                    children: !e.href ? (0,
                                    t.jsx)("span", {
                                        className: `xxs ${i.default.openPanelLink}`,
                                        children: e.label
                                    }) : (0,
                                    t.jsx)(n.default, {
                                        href: e.href,
                                        className: `xxs ${i.default.openPanelLink}`,
                                        ...(0,
                                        l.a)(e.isExternal),
                                        children: e.label
                                    })
                                }, e.label))
                            })
                        }, e.label) : null), V && (0,
                        t.jsx)("p", {
                            className: `micro ${i.default.openPanelFootnote}`,
                            "aria-hidden": "panel" !== en,
                            children: (null !== ee && ee >= 0 && e[ee]?.panel?.footnote || "").split(/(?<=\.)\s+/).filter(Boolean).map( (e, n, a) => (0,
                            t.jsxs)("span", {
                                children: [e, n < a.length - 1 && (0,
                                t.jsx)("br", {})]
                            }, e))
                        })]
                    })]
                }), y && (0,
                t.jsxs)("div", {
                    className: i.default.ctaSlot,
                    children: [(0,
                    t.jsx)("span", {
                        className: "HGB-Fa_loginPill",
                        children: (0,
                        t.jsx)("a", {
                            className: `xxs ${i.default.navLink} HGB-Fa_loginLink`,
                            href: "https://app.aetherlabsai.com/sign-in",
                            children: "Log in"
                        })
                    }), (0,
                    t.jsx)(o.f, {
                        href: y.href,
                        ...(0,
                        l.a)(y.isExternal),
                        children: y.label
                    })]
                })]
            })
        })
    }
    var m = e.i(48205);
    let h = r.useLayoutEffect;
    function x() {
        return h( () => {
            let e = document.documentElement
              , t = document.querySelector("header[data-site-header]");
            if (!t)
                return;
            let n = null
              , a = 0
              , r = 0
              , l = new Set
              , o = () => {
                n?.disconnect(),
                n = null,
                l = new Set
            }
              , i = () => {
                o();
                let a = e.dataset.theme ?? "light";
                if ("light" !== a) {
                    t.dataset.theme = a;
                    return
                }
                let r = Array.from(document.querySelectorAll('[data-nav-theme="dark"]'));
                if (0 === r.length) {
                    t.dataset.theme = "light";
                    return
                }
                let i = t.querySelectorAll("[data-header-bar]")
                  , s = 0;
                for (let e of i) {
                    let t = e.getBoundingClientRect();
                    t.height > 0 && (s = Math.max(s, (t.top + t.bottom) / 2))
                }
                let u = s || t.getBoundingClientRect().bottom
                  , c = window.innerHeight
                  , d = Math.max(0, c - Math.max(0, u))
                  , f = Math.max(0, c - d);
                for (let e of r) {
                    let t = e.getBoundingClientRect();
                    t.bottom > 0 && t.top < f && l.add(e)
                }
                let p = () => {
                    t.dataset.theme = l.size > 0 ? "dark" : "light"
                }
                ;
                p(),
                n = new IntersectionObserver(e => {
                    for (let t of e)
                        t.isIntersecting ? l.add(t.target) : l.delete(t.target);
                    p()
                }
                ,{
                    rootMargin: `0px 0px -${d}px 0px`,
                    threshold: 0
                }),
                r.forEach(e => n.observe(e))
            }
              , s = () => {
                r && cancelAnimationFrame(r),
                r = requestAnimationFrame( () => {
                    r = requestAnimationFrame(i)
                }
                )
            }
            ;
            i(),
            s();
            let u = () => {
                a && cancelAnimationFrame(a),
                a = requestAnimationFrame(i)
            }
            ;
            window.addEventListener("resize", u);
            let c = new MutationObserver( () => i());
            c.observe(e, {
                attributes: !0,
                attributeFilter: ["data-theme"]
            });
            let d = new MutationObserver(s);
            return d.observe(document.body, {
                attributes: !0,
                attributeFilter: ["data-nav-theme"],
                subtree: !0
            }),
            () => {
                window.removeEventListener("resize", u),
                a && cancelAnimationFrame(a),
                r && cancelAnimationFrame(r),
                c.disconnect(),
                d.disconnect(),
                o()
            }
        }
        , [(0,
        a.usePathname)()]),
        null
    }
    e.s(["SiteHeaderClient", 0, function({navItems: e, cta: n, copyright: a}) {
        let {banner: r, bannerIcon: l, contextualSlot: o} = (0,
        m.useHeaderConfig)()
          , i = r?.text
          , s = r?.file?.url
          , u = r?.anchor?.trim()
          , c = s ?? (u ? `#${u.replace(/^#/, "")}` : r?.url)
          , d = c ? /^https?:\/\//i.test(c) : void 0
          , f = s ? r?.file?.originalFilename ?? !0 : void 0;
        return (0,
        t.jsxs)(t.Fragment, {
            children: [(0,
            t.jsx)(p, {
                state: o || i ? "cta" : "default",
                navItems: e.length ? e : void 0,
                contextualText: o ? void 0 : i,
                contextualHref: o ? void 0 : c,
                contextualIsExternal: o ? void 0 : d,
                contextualDownload: o ? void 0 : f,
                contextualIcon: o ? void 0 : l,
                contextualSlot: o,
                cta: n,
                copyright: a
            }), (0,
            t.jsx)(x, {})]
        })
    }
    ], 288781)
}
, 492439, e => {
    e.v({
        button: "_7gW-9W_button",
        indicator: "_7gW-9W_indicator",
        label: "_7gW-9W_label"
    })
}
, 259839, e => {
    "use strict";
    var t = e.i(843476)
      , n = e.i(522016)
      , a = e.i(492439);
    e.s(["f", 0, function(e) {
        let {children: r, className: l} = e
          , o = [a.default.button, "xxs", l].filter(Boolean).join(" ");
        if (void 0 !== e.href) {
            let {children: l, className: i, href: s, ...u} = e;
            return (0,
            t.jsxs)(n.default, {
                href: s,
                className: o,
                ...u,
                children: [(0,
                t.jsx)("span", {
                    "aria-hidden": !0,
                    className: a.default.indicator
                }), (0,
                t.jsx)("span", {
                    className: a.default.label,
                    children: r
                })]
            })
        }
        let {children: i, className: s, type: u="button", ...c} = e;
        return (0,
        t.jsxs)("button", {
            type: u,
            className: o,
            ...c,
            children: [(0,
            t.jsx)("span", {
                "aria-hidden": !0,
                className: a.default.indicator
            }), (0,
            t.jsx)("span", {
                className: a.default.label,
                children: r
            })]
        })
    }
    ])
}
, 312637, e => {
    "use strict";
    e.s(["_", 0, function(e, t) {
        let n = t?.replace(/\s+/g, " ").trim();
        if (n && !e.toLowerCase().includes(n.toLowerCase()))
            return `${e}: ${n}`
    }
    , "a", 0, function(e) {
        return e ? {
            target: "_blank",
            rel: "noopener noreferrer"
        } : void 0
    }
    ])
}
]);
