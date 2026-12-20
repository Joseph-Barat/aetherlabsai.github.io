(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 990760, e => {
    e.v(t => Promise.all(["static/chunks/1tosnkkf009wi.js"].map(t => e.l(t))).then( () => t(208480)))
}
, 325164, e => {
    "use strict";
    var t = e.i(605500);
    e.s(["default", () => t.Image])
}
, 90317, (e, t, n) => {
    "use strict";
    Object.defineProperty(n, "__esModule", {
        value: !0
    });
    var a = {
        bindSnapshot: function() {
            return c
        },
        createAsyncLocalStorage: function() {
            return o
        },
        createSnapshot: function() {
            return d
        },
        getOrCreateGlobalAsyncLocalStorage: function() {
            return u
        }
    };
    for (var s in a)
        Object.defineProperty(n, s, {
            enumerable: !0,
            get: a[s]
        });
    let r = Error("Invariant: AsyncLocalStorage accessed in runtime where it is not available");
    class l {
        disable() {
            throw r
        }
        getStore() {}
        run() {
            throw r
        }
        exit() {
            throw r
        }
        enterWith() {
            throw r
        }
        static bind(e) {
            return e
        }
    }
    let i = "u" > typeof globalThis && globalThis.AsyncLocalStorage;
    function o() {
        return i ? new i : new l
    }
    function u(e) {
        let t = Symbol.for(`@next/${e}@16.4.6`)
          , n = globalThis;
        return n[t] ??= o()
    }
    function c(e) {
        return i ? i.bind(e) : l.bind(e)
    }
    function d() {
        return i ? i.snapshot() : function(e, ...t) {
            return e(...t)
        }
    }
}
, 242344, (e, t, n) => {
    "use strict";
    Object.defineProperty(n, "__esModule", {
        value: !0
    }),
    Object.defineProperty(n, "workAsyncStorageInstance", {
        enumerable: !0,
        get: function() {
            return a
        }
    });
    let a = (0,
    e.r(90317).getOrCreateGlobalAsyncLocalStorage)("work-async-storage")
}
, 563599, (e, t, n) => {
    "use strict";
    Object.defineProperty(n, "__esModule", {
        value: !0
    }),
    Object.defineProperty(n, "workAsyncStorage", {
        enumerable: !0,
        get: function() {
            return a.workAsyncStorageInstance
        }
    });
    let a = e.r(242344)
}
, 770703, (e, t, n) => {
    "use strict";
    Object.defineProperty(n, "__esModule", {
        value: !0
    }),
    Object.defineProperty(n, "default", {
        enumerable: !0,
        get: function() {
            return s
        }
    });
    let a = e.r(555682)._(e.r(869093));
    function s(e, t) {
        let n = {};
        "function" == typeof e && (n.loader = e);
        let s = {
            ...n,
            ...t
        };
        return (0,
        a.default)({
            ...s,
            modules: s.loadableGenerated?.modules
        })
    }
    ("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", {
        value: !0
    }),
    Object.assign(n.default, n),
    t.exports = n.default)
}
, 309885, (e, t, n) => {
    "use strict";
    function a(e) {
        return e.split("/").map(e => encodeURIComponent(e)).join("/")
    }
    Object.defineProperty(n, "__esModule", {
        value: !0
    }),
    Object.defineProperty(n, "encodeURIPath", {
        enumerable: !0,
        get: function() {
            return a
        }
    })
}
, 667585, (e, t, n) => {
    "use strict";
    e.i(247167),
    Object.defineProperty(n, "__esModule", {
        value: !0
    }),
    Object.defineProperty(n, "BailoutToCSRForNextDynamic", {
        enumerable: !0,
        get: function() {
            return l
        }
    });
    let a = e.r(271645)
      , s = e.r(174080);
    e.r(132061);
    let r = e.r(349354).createReactBrowserBailoutReason.bind(null, "next/dynamic");
    function l({children: e}) {
        return (0,
        a.use)((0,
        s.browser)(r)),
        e
    }
}
, 869093, (e, t, n) => {
    "use strict";
    Object.defineProperty(n, "__esModule", {
        value: !0
    }),
    Object.defineProperty(n, "default", {
        enumerable: !0,
        get: function() {
            return u
        }
    });
    let a = e.r(843476)
      , s = e.r(271645)
      , r = e.r(667585)
      , l = e.r(652157);
    function i(e) {
        return {
            default: e && "default"in e ? e.default : e
        }
    }
    let o = {
        loader: () => Promise.resolve(i( () => null)),
        loading: null,
        ssr: !0
    }
      , u = function(e) {
        let t = {
            ...o,
            ...e
        }
          , n = (0,
        s.lazy)( () => t.loader().then(i))
          , u = t.loading;
        function c(e) {
            let i = u ? (0,
            a.jsx)(u, {
                isLoading: !0,
                pastDelay: !0,
                error: null
            }) : null
              , o = !t.ssr || !!t.loading
              , c = o ? s.Suspense : s.Fragment
              , d = t.ssr ? (0,
            a.jsxs)(a.Fragment, {
                children: ["u" < typeof window ? (0,
                a.jsx)(l.PreloadChunks, {
                    moduleIds: t.modules
                }) : null, (0,
                a.jsx)(n, {
                    ...e
                })]
            }) : (0,
            a.jsx)(r.BailoutToCSRForNextDynamic, {
                children: (0,
                a.jsx)(n, {
                    ...e
                })
            });
            return (0,
            a.jsx)(c, {
                ...o ? {
                    fallback: i
                } : {},
                children: d
            })
        }
        return c.displayName = "LoadableComponent",
        c
    }
}
, 652157, (e, t, n) => {
    "use strict";
    Object.defineProperty(n, "__esModule", {
        value: !0
    }),
    Object.defineProperty(n, "PreloadChunks", {
        enumerable: !0,
        get: function() {
            return o
        }
    });
    let a = e.r(843476)
      , s = e.r(174080)
      , r = e.r(563599)
      , l = e.r(309885)
      , i = e.r(543369);
    function o({moduleIds: e}) {
        if ("u" > typeof window)
            return null;
        let t = r.workAsyncStorage.getStore();
        if (void 0 === t)
            return null;
        let n = [];
        if (t.reactLoadableManifest && e) {
            let a = t.reactLoadableManifest;
            for (let t of e) {
                if (!a[t])
                    continue;
                let e = a[t].files;
                n.push(...e)
            }
        }
        if (0 === n.length)
            return null;
        let u = (0,
        i.getAssetTokenQuery)();
        return (0,
        a.jsx)(a.Fragment, {
            children: n.map(e => {
                let n = `${t.assetPrefix}/upd/next/${(0,
                l.encodeURIPath)(e)}${u}`;
                return e.endsWith(".css") ? (0,
                a.jsx)("link", {
                    precedence: "dynamic",
                    href: n,
                    rel: "stylesheet",
                    as: "style",
                    nonce: t.nonce
                }, e) : ((0,
                s.preload)(n, {
                    as: "script",
                    fetchPriority: "low",
                    nonce: t.nonce
                }),
                null)
            }
            )
        })
    }
}
, 349354, (e, t, n) => {
    "use strict";
    Object.defineProperty(n, "__esModule", {
        value: !0
    });
    var a = {
        createReactBrowserBailoutReason: function() {
            return l
        },
        getReactBrowserBailoutReason: function() {
            return i
        },
        isNextBrowserBailoutError: function() {
            return o
        }
    };
    for (var s in a)
        Object.defineProperty(n, s, {
            enumerable: !0,
            get: a[s]
        });
    let r = Symbol.for("next.browser-bailout-reason");
    function l(e) {
        return {
            $$typeof: r,
            reason: e
        }
    }
    function i(e) {
        let t = e?.cause;
        return t?.$$typeof === r ? t.reason : void 0
    }
    function o(e) {
        return void 0 !== i(e)
    }
}
, 390290, e => {
    e.v(t => Promise.all(["static/chunks/42do37or3jrmu.css", "static/chunks/3tgzgr7-n5pmy.js", "static/chunks/3ssadk3eg3_ns.js"].map(t => e.l(t))).then( () => t(641429)))
}
, 748801, e => {
    e.v(t => Promise.all(["static/chunks/42do37or3jrmu.css", "static/chunks/1kh3irqh2kbwn.js", "static/chunks/3ssadk3eg3_ns.js"].map(t => e.l(t))).then( () => t(48873)))
}
, 303592, e => {
    e.v(t => Promise.all(["static/chunks/2q1bpiz6ya-ch.js", "static/chunks/3ssadk3eg3_ns.js", "static/chunks/42do37or3jrmu.css"].map(t => e.l(t))).then( () => t(408936)))
}
, 330645, e => {
    e.v(t => Promise.all(["static/chunks/3jdgh5to_f0_5.js", "static/chunks/3ssadk3eg3_ns.js", "static/chunks/1lolfonhatpf1.js", "static/chunks/42do37or3jrmu.css"].map(t => e.l(t))).then( () => t(330670)))
}
, 548668, e => {
    e.v(t => Promise.all(["static/chunks/0se4gyu0cy7tk.js", "static/chunks/3ssadk3eg3_ns.js", "static/chunks/2xrjzp8li-q3j.js", "static/chunks/42do37or3jrmu.css"].map(t => e.l(t))).then( () => t(531)))
}
, 494980, e => {
    e.v(t => Promise.all(["static/chunks/42do37or3jrmu.css", "static/chunks/450xayh8q-b31.js", "static/chunks/3ssadk3eg3_ns.js"].map(t => e.l(t))).then( () => t(998812)))
}
, 18653, e => {
    e.v(t => Promise.all(["static/chunks/42do37or3jrmu.css", "static/chunks/08rg0ionxdv-x.js", "static/chunks/3ssadk3eg3_ns.js"].map(t => e.l(t))).then( () => t(997879)))
}
, 299673, e => {
    e.v(t => Promise.all(["static/chunks/42do37or3jrmu.css", "static/chunks/3tnlfct0_mxiy.js", "static/chunks/3ssadk3eg3_ns.js"].map(t => e.l(t))).then( () => t(346813)))
}
, 267623, e => {
    e.v(t => Promise.all(["static/chunks/17iy7et00qta_.js", "static/chunks/3ssadk3eg3_ns.js", "static/chunks/1lolfonhatpf1.js", "static/chunks/42do37or3jrmu.css"].map(t => e.l(t))).then( () => t(783652)))
}
, 839429, e => {
    e.v(t => Promise.all(["static/chunks/15wgqn-qljl7x.js", "static/chunks/3ssadk3eg3_ns.js", "static/chunks/42do37or3jrmu.css"].map(t => e.l(t))).then( () => t(527207)))
}
, 812904, e => {
    e.v(t => Promise.all(["static/chunks/15hij_6_0e_wx.js", "static/chunks/3ssadk3eg3_ns.js", "static/chunks/42do37or3jrmu.css"].map(t => e.l(t))).then( () => t(376393)))
}
, 156911, e => {
    e.v(t => Promise.all(["static/chunks/42do37or3jrmu.css", "static/chunks/01brqpyco_q04.js", "static/chunks/3ssadk3eg3_ns.js"].map(t => e.l(t))).then( () => t(647687)))
}
, 138272, e => {
    e.v(t => Promise.all(["static/chunks/2c6k9g0khlonk.js", "static/chunks/3ssadk3eg3_ns.js", "static/chunks/2xrjzp8li-q3j.js", "static/chunks/42do37or3jrmu.css"].map(t => e.l(t))).then( () => t(913469)))
}
, 814968, e => {
    e.v(t => Promise.all(["static/chunks/42do37or3jrmu.css", "static/chunks/24phu97u7oasg.css", "static/chunks/1kcgj886_64_o.js", "static/chunks/3ssadk3eg3_ns.js"].map(t => e.l(t))).then( () => t(464941)))
}
, 307452, e => {
    "use strict";
    var t = e.i(770703);
    let n = (0,
    t.default)( () => e.A(390290).then(e => e.Area), {
        loadableGenerated: {
            modules: [641429]
        }
    })
      , a = (0,
    t.default)( () => e.A(748801).then(e => e.Bar), {
        loadableGenerated: {
            modules: [48873]
        }
    })
      , s = (0,
    t.default)( () => e.A(303592).then(e => e.BarStat), {
        loadableGenerated: {
            modules: [408936]
        }
    })
      , r = (0,
    t.default)( () => e.A(330645).then(e => e.Bubble), {
        loadableGenerated: {
            modules: [330670]
        }
    })
      , l = (0,
    t.default)( () => e.A(548668).then(e => e.Chord), {
        loadableGenerated: {
            modules: [531]
        }
    })
      , i = (0,
    t.default)( () => e.A(494980).then(e => e.Combo), {
        loadableGenerated: {
            modules: [998812]
        }
    })
      , o = (0,
    t.default)( () => e.A(18653).then(e => e.DualLine), {
        loadableGenerated: {
            modules: [997879]
        }
    })
      , u = (0,
    t.default)( () => e.A(299673).then(e => e.Heatmap), {
        loadableGenerated: {
            modules: [346813]
        }
    })
      , c = (0,
    t.default)( () => e.A(267623).then(e => e.Line), {
        loadableGenerated: {
            modules: [783652]
        }
    })
      , d = (0,
    t.default)( () => e.A(839429).then(e => e.LineComparison), {
        loadableGenerated: {
            modules: [527207]
        }
    })
      , f = (0,
    t.default)( () => e.A(812904).then(e => e.LineNumber), {
        loadableGenerated: {
            modules: [376393]
        }
    })
      , h = (0,
    t.default)( () => e.A(156911).then(e => e.Pie), {
        loadableGenerated: {
            modules: [647687]
        }
    })
      , m = (0,
    t.default)( () => e.A(138272).then(e => e.Sankey), {
        loadableGenerated: {
            modules: [913469]
        }
    })
      , p = (0,
    t.default)( () => e.A(814968).then(e => e.Scatter), {
        loadableGenerated: {
            modules: [464941]
        }
    });
    e.s(["Area", 0, n, "Bar", 0, a, "BarStat", 0, s, "Bubble", 0, r, "Chord", 0, l, "Combo", 0, i, "DualLine", 0, o, "Heatmap", 0, u, "Line", 0, c, "LineComparison", 0, d, "LineNumber", 0, f, "Pie", 0, h, "Sankey", 0, m, "Scatter", 0, p])
}
, 731353, e => {
    e.v({
        info: "KGA0Gq_info",
        infoButton: "KGA0Gq_infoButton",
        infoButtonSmall: "KGA0Gq_infoButtonSmall",
        infoTooltip: "KGA0Gq_infoTooltip"
    })
}
, 306446, e => {
    "use strict";
    var t = e.i(843476)
      , n = e.i(271645)
      , a = e.i(731353);
    function s() {
        return (0,
        t.jsxs)("svg", {
            viewBox: "0 0 20 20",
            fill: "none",
            "aria-hidden": !0,
            focusable: "false",
            children: [(0,
            t.jsx)("g", {
                transform: "translate(2.0833 2.0833) scale(0.95)",
                children: (0,
                t.jsx)("path", {
                    d: "M7.08333 7.08333H8.33333V11.25M16.25 8.33333C16.25 12.7056 12.7056 16.25 8.33333 16.25C3.96108 16.25 0.416667 12.7056 0.416667 8.33333C0.416667 3.96108 3.96108 0.416667 8.33333 0.416667C12.7056 0.416667 16.25 3.96108 16.25 8.33333Z",
                    stroke: "currentColor",
                    strokeWidth: "0.833333",
                    strokeLinecap: "square"
                })
            }), (0,
            t.jsx)("g", {
                transform: "translate(9.6875 6.7708) scale(0.75)",
                children: (0,
                t.jsx)("path", {
                    d: "M0.208333 0.104167H0.104167V0.208333V0.625V0.729167H0.208333H0.625H0.729167V0.625V0.208333V0.104167H0.625H0.208333Z",
                    fill: "currentColor",
                    stroke: "currentColor",
                    strokeWidth: "0.208333"
                })
            })]
        })
    }
    e.s(["GraphInfo", 0, function({text: e, size: r="m"}) {
        let l = (0,
        n.useId)()
          , i = (0,
        n.useRef)(null)
          , o = (0,
        n.useCallback)( () => {
            let e = i.current;
            if (!e)
                return;
            e.style.removeProperty("--info-tooltip-shift");
            let t = document.documentElement.clientWidth;
            e.style.setProperty("--info-tooltip-available", `${t - 16}px`),
            e.dataset.measuring = "";
            let n = e.getBoundingClientRect();
            delete e.dataset.measuring;
            let a = 0
              , s = n.right - (t - 8);
            s > 0 && (a = -s);
            let r = n.left + a;
            r < 8 && (a += 8 - r),
            e.style.setProperty("--info-tooltip-shift", `${Math.round(a)}px`)
        }
        , []);
        return (0,
        n.useEffect)( () => {
            o();
            let e = 0
              , t = () => {
                cancelAnimationFrame(e),
                e = requestAnimationFrame(o)
            }
            ;
            return window.addEventListener("resize", t, {
                passive: !0
            }),
            () => {
                cancelAnimationFrame(e),
                window.removeEventListener("resize", t)
            }
        }
        , [o, e, r]),
        (0,
        t.jsxs)("span", {
            className: a.default.info,
            onPointerEnter: o,
            onFocusCapture: o,
            children: [(0,
            t.jsx)("button", {
                type: "button",
                className: [a.default.infoButton, "s" === r && a.default.infoButtonSmall].filter(Boolean).join(" "),
                "aria-label": "More information",
                "aria-describedby": l,
                children: (0,
                t.jsx)(s, {})
            }), (0,
            t.jsx)("span", {
                id: l,
                ref: i,
                role: "tooltip",
                className: `${a.default.infoTooltip} micro`,
                children: e
            })]
        })
    }
    ])
}
, 212178, e => {
    "use strict";
    var t = e.i(271645);
    e.s(["f", 0, function() {
        let[e,n] = (0,
        t.useState)(!1);
        return (0,
        t.useEffect)( () => {
            let e = window.matchMedia("(prefers-reduced-motion: reduce)")
              , t = () => n(e.matches);
            return t(),
            e.addEventListener("change", t),
            () => e.removeEventListener("change", t)
        }
        , []),
        e
    }
    ])
}
, 98701, e => {
    e.v({
        button: "yhfYWa_button",
        indicator: "yhfYWa_indicator",
        label: "yhfYWa_label"
    })
}
, 93792, 117967, e => {
    "use strict";
    var t = e.i(843476)
      , n = e.i(522016)
      , a = e.i(98701);
    e.s(["f", 0, function(e) {
        let {children: s, className: r} = e
          , l = [a.default.button, "xxs", r].filter(Boolean).join(" ");
        if (void 0 !== e.href) {
            let {children: r, className: i, href: o, ...u} = e;
            return (0,
            t.jsxs)(n.default, {
                href: o,
                className: l,
                ...u,
                children: [(0,
                t.jsx)("span", {
                    "aria-hidden": !0,
                    className: a.default.indicator
                }), (0,
                t.jsx)("span", {
                    className: a.default.label,
                    children: s
                })]
            })
        }
        let {children: i, className: o, type: u="button", ...c} = e;
        return (0,
        t.jsxs)("button", {
            type: u,
            className: l,
            ...c,
            children: [(0,
            t.jsx)("span", {
                "aria-hidden": !0,
                className: a.default.indicator
            }), (0,
            t.jsx)("span", {
                className: a.default.label,
                children: s
            })]
        })
    }
    ], 117967),
    e.s([], 93792)
}
, 735677, e => {
    e.v({
        field: "_5pRyuW_field",
        icon: "_5pRyuW_icon",
        iconInner: "_5pRyuW_iconInner",
        value: "_5pRyuW_value"
    })
}
, 735699, e => {
    "use strict";
    var t = e.i(843476)
      , n = e.i(88653)
      , a = e.i(846932)
      , s = e.i(271645)
      , r = e.i(735677);
    function l() {
        return (0,
        t.jsx)("svg", {
            viewBox: "0 0 20 20",
            width: "20",
            height: "20",
            fill: "none",
            stroke: "currentColor",
            strokeLinecap: "square",
            "aria-hidden": !0,
            focusable: "false",
            children: (0,
            t.jsx)("path", {
                d: "M13.5 6.5V0.5H0.5V13.5H6.5M6.5 6.5H19.5V19.5H6.5V6.5Z"
            })
        })
    }
    function i() {
        return (0,
        t.jsxs)("svg", {
            viewBox: "0 0 20 20",
            width: "20",
            height: "20",
            fill: "none",
            stroke: "currentColor",
            strokeLinecap: "square",
            "aria-hidden": !0,
            focusable: "false",
            children: [(0,
            t.jsx)("path", {
                d: "M10 19.5C15.2467 19.5 19.5 15.2467 19.5 10C19.5 4.75329 15.2467 0.5 10 0.5C4.75329 0.5 0.5 4.75329 0.5 10C0.5 15.2467 4.75329 19.5 10 19.5Z"
            }), (0,
            t.jsx)("path", {
                d: "M6.75 12.04L8.85 14.3L13.85 6.71"
            })]
        })
    }
    e.s(["FieldCopy", 0, function({value: e, copyLabel: o="Copy", copiedLabel: u="Copied", resetDelay: c=2e3, onCopy: d, className: f, ...h}) {
        let[m,p] = (0,
        s.useState)(!1)
          , j = (0,
        s.useRef)(null);
        (0,
        s.useEffect)( () => () => {
            j.current && clearTimeout(j.current)
        }
        , []);
        let b = async () => {
            if ("u" > typeof navigator && navigator.clipboard)
                try {
                    await navigator.clipboard.writeText(e),
                    p(!0),
                    d?.(e),
                    j.current && clearTimeout(j.current),
                    j.current = setTimeout( () => p(!1), c)
                } catch {}
        }
          , g = [r.default.field, m ? r.default.success : "", f].filter(Boolean).join(" ");
        return (0,
        t.jsxs)("button", {
            type: "button",
            className: g,
            onClick: b,
            "aria-label": m ? u : `${o} ${e}`,
            "aria-live": "polite",
            ...h,
            children: [(0,
            t.jsx)("span", {
                className: `xxs-article ${r.default.value}`,
                children: e
            }), (0,
            t.jsx)("span", {
                className: r.default.icon,
                "aria-hidden": !0,
                children: (0,
                t.jsx)(n.f, {
                    mode: "popLayout",
                    initial: !1,
                    children: (0,
                    t.jsx)(a.f.span, {
                        className: r.default.iconInner,
                        initial: {
                            opacity: 0,
                            scale: .25,
                            filter: "blur(4px)"
                        },
                        animate: {
                            opacity: 1,
                            scale: 1,
                            filter: "blur(0px)"
                        },
                        exit: {
                            opacity: 0,
                            scale: .25,
                            filter: "blur(4px)"
                        },
                        transition: {
                            type: "spring",
                            duration: .3,
                            bounce: 0
                        },
                        children: m ? (0,
                        t.jsx)(i, {}) : (0,
                        t.jsx)(l, {})
                    }, m ? "check" : "copy")
                })
            })]
        })
    }
    ])
}
, 100140, e => {
    e.v(t => Promise.all(["static/chunks/0ys6hrh1cz2-3.js", "static/chunks/1tfn5zvkgg0-n.css"].map(t => e.l(t))).then( () => t(85493)))
}
, 563471, e => {
    e.v({
        indicator: "xwMMUG_indicator",
        label: "xwMMUG_label",
        toggle: "xwMMUG_toggle"
    })
}
, 705636, e => {
    e.v({
        group: "gzUyQW_group",
        item: "gzUyQW_item"
    })
}
, 484749, 679015, e => {
    "use strict";
    var t = e.i(843476)
      , n = e.i(271645)
      , a = e.i(563471);
    let s = (0,
    n.forwardRef)(function({label: e, active: n=!1, className: s, type: r="button", ...l}, i) {
        return (0,
        t.jsxs)("button", {
            ref: i,
            type: r,
            role: "switch",
            "aria-checked": n,
            "data-state": n ? "active" : "inactive",
            className: [a.default.toggle, "xxs", s].filter(Boolean).join(" "),
            ...l,
            children: [(0,
            t.jsx)("span", {
                className: a.default.label,
                children: e
            }), (0,
            t.jsx)("span", {
                "aria-hidden": !0,
                className: a.default.indicator
            })]
        })
    });
    var r = e.i(705636);
    let l = n.useLayoutEffect;
    e.s(["f", 0, function({items: e, value: a, defaultValue: i, onChange: o, className: u, style: c, ...d}) {
        let[f,h] = (0,
        n.useState)(i ?? e[0]?.value)
          , m = void 0 !== a
          , p = m ? a : f
          , j = (0,
        n.useRef)(null)
          , b = (0,
        n.useRef)(new Map)
          , [g,v] = (0,
        n.useState)(null)
          , [k,y] = (0,
        n.useState)(!1)
          , x = (0,
        n.useCallback)( () => {
            let e = j.current
              , t = p ? b.current.get(p) : null;
            if (!e || !t)
                return;
            let n = e.getBoundingClientRect()
              , a = t.getBoundingClientRect();
            v({
                x: a.left - n.left,
                y: a.top - n.top,
                width: a.width,
                height: a.height
            })
        }
        , [p]);
        l( () => {
            x()
        }
        , [x, e.length]),
        (0,
        n.useEffect)( () => {
            if (k || !g)
                return;
            let e = requestAnimationFrame( () => y(!0));
            return () => cancelAnimationFrame(e)
        }
        , [g, k]),
        (0,
        n.useEffect)( () => {
            let e = () => x();
            window.addEventListener("resize", e);
            let t = null;
            return "u" > typeof ResizeObserver && j.current && ((t = new ResizeObserver(e)).observe(j.current),
            b.current.forEach(e => {
                e && t?.observe(e)
            }
            )),
            () => {
                window.removeEventListener("resize", e),
                t?.disconnect()
            }
        }
        , [x]);
        let _ = {
            ...c,
            ...g ? {
                "--magnet-x": `${g.x}px`,
                "--magnet-y": `${g.y}px`,
                "--magnet-width": `${g.width}px`,
                "--magnet-height": `${g.height}px`,
                "--magnet-opacity": 1
            } : null
        };
        return (0,
        t.jsx)("div", {
            ref: j,
            role: "radiogroup",
            "data-ready": k ? "true" : "false",
            className: [r.default.group, u].filter(Boolean).join(" "),
            style: _,
            ...d,
            children: e.map(e => {
                let n = e.value === p;
                return (0,
                t.jsx)(s, {
                    ref: t => {
                        t ? b.current.set(e.value, t) : b.current.delete(e.value)
                    }
                    ,
                    label: e.label,
                    active: n,
                    role: "radio",
                    "aria-label": "string" == typeof e.label ? e.label : void 0,
                    "aria-checked": n,
                    tabIndex: n ? 0 : -1,
                    className: r.default.item,
                    onClick: () => {
                        m || h(e.value),
                        o?.(e.value)
                    }
                }, e.value)
            }
            )
        })
    }
    ], 679015),
    e.s([], 484749)
}
, 630814, e => {
    e.v({
        icon: "_1T1_kG_icon",
        select: "_1T1_kG_select",
        toggleSelect: "_1T1_kG_toggleSelect",
        value: "_1T1_kG_value"
    })
}
, 859818, 616806, e => {
    "use strict";
    var t = e.i(843476)
      , n = e.i(271645)
      , a = e.i(630814);
    function s() {
        return (0,
        t.jsx)("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.5",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": !0,
            focusable: "false",
            children: (0,
            t.jsx)("path", {
                d: "M6 9l6 6 6-6"
            })
        })
    }
    e.s(["f", 0, function({items: e, value: r, defaultValue: l, onChange: i, className: o, "aria-label": u, ...c}) {
        let d = void 0 !== r
          , [f,h] = (0,
        n.useState)(l ?? e[0]?.value ?? "")
          , m = d ? r : f
          , p = e.find(e => e.value === m)?.label ?? e[0]?.label ?? ""
          , j = (0,
        n.useId)()
          , b = `${j}-value`
          , g = `${j}-context`
          , v = u ? `${b} ${g}` : b;
        return (0,
        t.jsxs)("div", {
            className: [a.default.toggleSelect, o].filter(Boolean).join(" "),
            children: [(0,
            t.jsx)("span", {
                id: b,
                className: `xxs ${a.default.value}`,
                children: p
            }), u ? (0,
            t.jsx)("span", {
                id: g,
                className: "srOnly",
                "aria-hidden": "true",
                children: u
            }) : null, (0,
            t.jsx)("span", {
                className: a.default.icon,
                "aria-hidden": "true",
                children: (0,
                t.jsx)(s, {})
            }), (0,
            t.jsx)("select", {
                "aria-labelledby": v,
                className: a.default.select,
                value: m,
                onChange: e => {
                    d || h(e.target.value),
                    i?.(e.target.value)
                }
                ,
                ...c,
                children: e.map(e => (0,
                t.jsx)("option", {
                    value: e.value,
                    children: e.label
                }, e.value))
            })]
        })
    }
    ], 616806),
    e.s([], 859818)
}
]);
