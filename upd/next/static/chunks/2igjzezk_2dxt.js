(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 325164, e => {
    "use strict";
    var t = e.i(605500);
    e.s(["default", () => t.Image])
}
, 90317, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var a = {
        bindSnapshot: function() {
            return u
        },
        createAsyncLocalStorage: function() {
            return s
        },
        createSnapshot: function() {
            return c
        },
        getOrCreateGlobalAsyncLocalStorage: function() {
            return d
        }
    };
    for (var n in a)
        Object.defineProperty(r, n, {
            enumerable: !0,
            get: a[n]
        });
    let l = Error("Invariant: AsyncLocalStorage accessed in runtime where it is not available");
    class i {
        disable() {
            throw l
        }
        getStore() {}
        run() {
            throw l
        }
        exit() {
            throw l
        }
        enterWith() {
            throw l
        }
        static bind(e) {
            return e
        }
    }
    let o = "u" > typeof globalThis && globalThis.AsyncLocalStorage;
    function s() {
        return o ? new o : new i
    }
    function d(e) {
        let t = Symbol.for(`@next/${e}@16.4.6`)
          , r = globalThis;
        return r[t] ??= s()
    }
    function u(e) {
        return o ? o.bind(e) : i.bind(e)
    }
    function c() {
        return o ? o.snapshot() : function(e, ...t) {
            return e(...t)
        }
    }
}
, 242344, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }),
    Object.defineProperty(r, "workAsyncStorageInstance", {
        enumerable: !0,
        get: function() {
            return a
        }
    });
    let a = (0,
    e.r(90317).getOrCreateGlobalAsyncLocalStorage)("work-async-storage")
}
, 563599, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }),
    Object.defineProperty(r, "workAsyncStorage", {
        enumerable: !0,
        get: function() {
            return a.workAsyncStorageInstance
        }
    });
    let a = e.r(242344)
}
, 770703, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }),
    Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function() {
            return n
        }
    });
    let a = e.r(555682)._(e.r(869093));
    function n(e, t) {
        let r = {};
        "function" == typeof e && (r.loader = e);
        let n = {
            ...r,
            ...t
        };
        return (0,
        a.default)({
            ...n,
            modules: n.loadableGenerated?.modules
        })
    }
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
        value: !0
    }),
    Object.assign(r.default, r),
    t.exports = r.default)
}
, 309885, (e, t, r) => {
    "use strict";
    function a(e) {
        return e.split("/").map(e => encodeURIComponent(e)).join("/")
    }
    Object.defineProperty(r, "__esModule", {
        value: !0
    }),
    Object.defineProperty(r, "encodeURIPath", {
        enumerable: !0,
        get: function() {
            return a
        }
    })
}
, 667585, (e, t, r) => {
    "use strict";
    e.i(247167),
    Object.defineProperty(r, "__esModule", {
        value: !0
    }),
    Object.defineProperty(r, "BailoutToCSRForNextDynamic", {
        enumerable: !0,
        get: function() {
            return i
        }
    });
    let a = e.r(271645)
      , n = e.r(174080);
    e.r(132061);
    let l = e.r(349354).createReactBrowserBailoutReason.bind(null, "next/dynamic");
    function i({children: e}) {
        return (0,
        a.use)((0,
        n.browser)(l)),
        e
    }
}
, 869093, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }),
    Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function() {
            return d
        }
    });
    let a = e.r(843476)
      , n = e.r(271645)
      , l = e.r(667585)
      , i = e.r(652157);
    function o(e) {
        return {
            default: e && "default"in e ? e.default : e
        }
    }
    let s = {
        loader: () => Promise.resolve(o( () => null)),
        loading: null,
        ssr: !0
    }
      , d = function(e) {
        let t = {
            ...s,
            ...e
        }
          , r = (0,
        n.lazy)( () => t.loader().then(o))
          , d = t.loading;
        function u(e) {
            let o = d ? (0,
            a.jsx)(d, {
                isLoading: !0,
                pastDelay: !0,
                error: null
            }) : null
              , s = !t.ssr || !!t.loading
              , u = s ? n.Suspense : n.Fragment
              , c = t.ssr ? (0,
            a.jsxs)(a.Fragment, {
                children: ["u" < typeof window ? (0,
                a.jsx)(i.PreloadChunks, {
                    moduleIds: t.modules
                }) : null, (0,
                a.jsx)(r, {
                    ...e
                })]
            }) : (0,
            a.jsx)(l.BailoutToCSRForNextDynamic, {
                children: (0,
                a.jsx)(r, {
                    ...e
                })
            });
            return (0,
            a.jsx)(u, {
                ...s ? {
                    fallback: o
                } : {},
                children: c
            })
        }
        return u.displayName = "LoadableComponent",
        u
    }
}
, 652157, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }),
    Object.defineProperty(r, "PreloadChunks", {
        enumerable: !0,
        get: function() {
            return s
        }
    });
    let a = e.r(843476)
      , n = e.r(174080)
      , l = e.r(563599)
      , i = e.r(309885)
      , o = e.r(543369);
    function s({moduleIds: e}) {
        if ("u" > typeof window)
            return null;
        let t = l.workAsyncStorage.getStore();
        if (void 0 === t)
            return null;
        let r = [];
        if (t.reactLoadableManifest && e) {
            let a = t.reactLoadableManifest;
            for (let t of e) {
                if (!a[t])
                    continue;
                let e = a[t].files;
                r.push(...e)
            }
        }
        if (0 === r.length)
            return null;
        let d = (0,
        o.getAssetTokenQuery)();
        return (0,
        a.jsx)(a.Fragment, {
            children: r.map(e => {
                let r = `${t.assetPrefix}/upd/next/${(0,
                i.encodeURIPath)(e)}${d}`;
                return e.endsWith(".css") ? (0,
                a.jsx)("link", {
                    precedence: "dynamic",
                    href: r,
                    rel: "stylesheet",
                    as: "style",
                    nonce: t.nonce
                }, e) : ((0,
                n.preload)(r, {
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
, 349354, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var a = {
        createReactBrowserBailoutReason: function() {
            return i
        },
        getReactBrowserBailoutReason: function() {
            return o
        },
        isNextBrowserBailoutError: function() {
            return s
        }
    };
    for (var n in a)
        Object.defineProperty(r, n, {
            enumerable: !0,
            get: a[n]
        });
    let l = Symbol.for("next.browser-bailout-reason");
    function i(e) {
        return {
            $$typeof: l,
            reason: e
        }
    }
    function o(e) {
        let t = e?.cause;
        return t?.$$typeof === l ? t.reason : void 0
    }
    function s(e) {
        return void 0 !== o(e)
    }
}
, 307452, e => {
    "use strict";
    var t = e.i(770703);
    let r = (0,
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
      , n = (0,
    t.default)( () => e.A(303592).then(e => e.BarStat), {
        loadableGenerated: {
            modules: [408936]
        }
    })
      , l = (0,
    t.default)( () => e.A(330645).then(e => e.Bubble), {
        loadableGenerated: {
            modules: [330670]
        }
    })
      , i = (0,
    t.default)( () => e.A(548668).then(e => e.Chord), {
        loadableGenerated: {
            modules: [531]
        }
    })
      , o = (0,
    t.default)( () => e.A(494980).then(e => e.Combo), {
        loadableGenerated: {
            modules: [998812]
        }
    })
      , s = (0,
    t.default)( () => e.A(18653).then(e => e.DualLine), {
        loadableGenerated: {
            modules: [997879]
        }
    })
      , d = (0,
    t.default)( () => e.A(299673).then(e => e.Heatmap), {
        loadableGenerated: {
            modules: [346813]
        }
    })
      , u = (0,
    t.default)( () => e.A(267623).then(e => e.Line), {
        loadableGenerated: {
            modules: [783652]
        }
    })
      , c = (0,
    t.default)( () => e.A(839429).then(e => e.LineComparison), {
        loadableGenerated: {
            modules: [527207]
        }
    })
      , h = (0,
    t.default)( () => e.A(812904).then(e => e.LineNumber), {
        loadableGenerated: {
            modules: [376393]
        }
    })
      , m = (0,
    t.default)( () => e.A(156911).then(e => e.Pie), {
        loadableGenerated: {
            modules: [647687]
        }
    })
      , f = (0,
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
    e.s(["Area", 0, r, "Bar", 0, a, "BarStat", 0, n, "Bubble", 0, l, "Chord", 0, i, "Combo", 0, o, "DualLine", 0, s, "Heatmap", 0, d, "Line", 0, u, "LineComparison", 0, c, "LineNumber", 0, h, "Pie", 0, m, "Sankey", 0, f, "Scatter", 0, p])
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
      , r = e.i(271645)
      , a = e.i(731353);
    function n() {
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
    e.s(["GraphInfo", 0, function({text: e, size: l="m"}) {
        let i = (0,
        r.useId)()
          , o = (0,
        r.useRef)(null)
          , s = (0,
        r.useCallback)( () => {
            let e = o.current;
            if (!e)
                return;
            e.style.removeProperty("--info-tooltip-shift");
            let t = document.documentElement.clientWidth;
            e.style.setProperty("--info-tooltip-available", `${t - 16}px`),
            e.dataset.measuring = "";
            let r = e.getBoundingClientRect();
            delete e.dataset.measuring;
            let a = 0
              , n = r.right - (t - 8);
            n > 0 && (a = -n);
            let l = r.left + a;
            l < 8 && (a += 8 - l),
            e.style.setProperty("--info-tooltip-shift", `${Math.round(a)}px`)
        }
        , []);
        return (0,
        r.useEffect)( () => {
            s();
            let e = 0
              , t = () => {
                cancelAnimationFrame(e),
                e = requestAnimationFrame(s)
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
        , [s, e, l]),
        (0,
        t.jsxs)("span", {
            className: a.default.info,
            onPointerEnter: s,
            onFocusCapture: s,
            children: [(0,
            t.jsx)("button", {
                type: "button",
                className: [a.default.infoButton, "s" === l && a.default.infoButtonSmall].filter(Boolean).join(" "),
                "aria-label": "More information",
                "aria-describedby": i,
                children: (0,
                t.jsx)(n, {})
            }), (0,
            t.jsx)("span", {
                id: i,
                ref: o,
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
        let[e,r] = (0,
        t.useState)(!1);
        return (0,
        t.useEffect)( () => {
            let e = window.matchMedia("(prefers-reduced-motion: reduce)")
              , t = () => r(e.matches);
            return t(),
            e.addEventListener("change", t),
            () => e.removeEventListener("change", t)
        }
        , []),
        e
    }
    ])
}
, 654385, e => {
    e.v({
        copy: "A1wHjq_copy",
        ctaWrapper: "A1wHjq_ctaWrapper",
        description: "A1wHjq_description",
        heroHomeEnter: "A1wHjq_heroHomeEnter",
        image: "A1wHjq_image",
        inner: "A1wHjq_inner",
        logoStrip: "A1wHjq_logoStrip",
        overlay: "A1wHjq_overlay",
        section: "A1wHjq_section",
        title: "A1wHjq_title"
    })
}
, 514600, e => {
    e.v({
        brandLayer: "J-764G_brandLayer",
        ctaWrapper: "J-764G_ctaWrapper",
        desktop: "J-764G_desktop",
        heroContent: "J-764G_heroContent",
        heroCopy: "J-764G_heroCopy",
        heroDescription: "J-764G_heroDescription",
        heroInner: "J-764G_heroInner",
        heroScrollEnter: "J-764G_heroScrollEnter",
        heroStage: "J-764G_heroStage",
        heroTitle: "J-764G_heroTitle",
        image: "J-764G_image",
        imageOverlay: "J-764G_imageOverlay",
        logoStrip: "J-764G_logoStrip",
        logoStripWrap: "J-764G_logoStripWrap",
        mobile: "J-764G_mobile",
        mobileOutro: "J-764G_mobileOutro",
        outroDot: "J-764G_outroDot",
        outroDotTravel: "J-764G_outroDotTravel",
        outroIndicator: "J-764G_outroIndicator",
        outroLine: "J-764G_outroLine",
        outroLineDesktop: "J-764G_outroLineDesktop",
        outroLineDesktopFill: "J-764G_outroLineDesktopFill",
        outroLineFill: "J-764G_outroLineFill",
        outroLineFillReveal: "J-764G_outroLineFillReveal",
        outroText: "J-764G_outroText",
        outroTitle: "J-764G_outroTitle",
        scrollTrack: "J-764G_scrollTrack",
        section: "J-764G_section",
        sticky: "J-764G_sticky"
    })
}
, 724714, e => {
    "use strict";
    var t = e.i(843476)
      , r = e.i(325164)
      , a = e.i(271645)
      , n = e.i(726631);
    e.i(231253);
    var l = e.i(259839)
      , i = e.i(312637)
      , o = e.i(654385);
    function s({title: e, description: a, cta: d, background: u, logos: c, logosLabel: h="Trusted by", className: m}) {
        let f = [o.default.section, m].filter(Boolean).join(" ");
        return (0,
        t.jsxs)("section", {
            className: f,
            "data-theme": "dark",
            children: [(0,
            t.jsx)(r.default, {
                src: u.src,
                alt: u.alt,
                width: u.width ?? 2880,
                height: u.height ?? 1800,
                sizes: "100vw",
                className: o.default.image,
                priority: !0,
                fetchPriority: "high"
            }), (0,
            t.jsx)("div", {
                className: o.default.overlay,
                "aria-hidden": !0
            }), (0,
            t.jsxs)("div", {
                className: o.default.inner,
                children: [(0,
                t.jsxs)("div", {
                    className: o.default.copy,
                    children: [(0,
                    t.jsx)("h1", {
                        className: `xl ${o.default.title}`,
                        children: e
                    }), (0,
                    t.jsx)("p", {
                        className: `xs ${o.default.description}`,
                        children: a
                    }), (0,
                    t.jsx)("div", {
                        className: o.default.ctaWrapper,
                        "data-theme": "dark",
                        children: (0,
                        t.jsx)(l.f, {
                            href: d.href,
                            "aria-label": (0,
                            i._)(d.label, e),
                            ...(0,
                            i.a)(d.isExternal),
                            children: d.label
                        })
                    })]
                }), (0,
                t.jsx)(n.LogoStrip, {
                    logos: c,
                    label: h,
                    className: o.default.logoStrip
                })]
            })]
        })
    }
    var d = e.i(514600);
    e.s(["SectionHeroScroll", 0, function({title: e, description: o, cta: u, background: c, logos: h, logosLabel: m="Trusted by", outro: f, className: p}) {
        let v = (0,
        a.useRef)(null)
          , y = (0,
        a.useRef)(null)
          , g = (0,
        a.useRef)(null)
          , x = (0,
        a.useRef)(null);
        (0,
        a.useEffect)( () => {
            let e = v.current;
            if (!e)
                return;
            let t = window.matchMedia("(min-width: 1024px)")
              , r = window.matchMedia("(prefers-reduced-motion: reduce)")
              , a = "u" > typeof CSS && CSS.supports("animation-timeline: view()")
              , n = 0
              , l = !1
              , i = 0
              , o = !1
              , s = !0
              , d = 15
              , u = 400
              , c = 120
              , h = window.innerWidth
              , m = window.innerHeight
              , f = (e, t, r) => e + (t - e) * r
              , p = e => {
                if (e === s)
                    return;
                s = e;
                let t = y.current;
                t && (e ? t.setAttribute("data-nav-theme", "dark") : t.removeAttribute("data-nav-theme"))
            }
              , w = () => {
                let t = getComputedStyle(e);
                d = parseFloat(t.getPropertyValue("--hero-dot-size")) || 15,
                u = parseFloat(t.getPropertyValue("--hero-mid-size")) || 400;
                let r = x.current;
                c = r ? r.getBoundingClientRect().height : 120,
                h = window.innerWidth,
                m = window.innerHeight
            }
              , b = () => {
                let t, r, a, n = e.getBoundingClientRect(), l = .5 * m + d / 2, i = Math.max(0, Math.min(Math.max(1, n.height - l), -n.top)), o = .35 * m, s = o + .55 * m, v = Math.min(1, Math.max(0, i / o)), y = Math.min(1, Math.max(0, (i - o) / (s - o))), g = Math.max(0, Math.min(d / 2 + c, i - s)), x = Math.max(0, Math.min(1, (g - d / 2) / c));
                if (y <= .5) {
                    let e = y / .5;
                    t = f(h, u, e),
                    r = f(m, u, e)
                } else {
                    let e = (y - .5) / .5;
                    t = f(u, d, e),
                    r = f(u, d, e)
                }
                a = y <= .05 ? y / .05 * 10 : y <= .47 ? 10 : y <= .5 ? (1 - (y - .47) / .03) * 10 : 0,
                e.style.setProperty("--phase-0", String(v)),
                e.style.setProperty("--phase-a", String(y)),
                e.style.setProperty("--line-shift", `${g}px`),
                e.style.setProperty("--line-progress", String(x)),
                e.style.setProperty("--mask-w", `${t}px`),
                e.style.setProperty("--mask-h", `${r}px`),
                e.style.setProperty("--mask-radius", `${a}px`),
                p(i < o)
            }
              , j = () => {
                n || (n = requestAnimationFrame( () => {
                    b(),
                    n = 0
                }
                ))
            }
              , S = () => {
                w(),
                j()
            }
              , _ = () => {
                let e = g.current;
                if (!e)
                    return;
                let t = e.getBoundingClientRect()
                  , r = window.innerHeight
                  , a = .9 * r
                  , n = Math.max(1, a - .35 * r)
                  , l = Math.max(0, Math.min(1, (a - t.top) / n));
                e.style.setProperty("--mobile-progress", String(l))
            }
              , L = () => {
                i || (i = requestAnimationFrame( () => {
                    _(),
                    i = 0
                }
                ))
            }
              , M = () => {
                let n = t.matches && !r.matches
                  , i = !t.matches && !r.matches && !a;
                n && !l ? (w(),
                window.addEventListener("scroll", j, {
                    passive: !0
                }),
                window.addEventListener("resize", S, {
                    passive: !0
                }),
                l = !0,
                b()) : !n && l && (window.removeEventListener("scroll", j),
                window.removeEventListener("resize", S),
                l = !1,
                e.style.removeProperty("--phase-0"),
                e.style.removeProperty("--phase-a"),
                e.style.removeProperty("--line-shift"),
                e.style.removeProperty("--line-progress"),
                e.style.removeProperty("--mask-w"),
                e.style.removeProperty("--mask-h"),
                e.style.removeProperty("--mask-radius"),
                p(!0)),
                i && !o ? (window.addEventListener("scroll", L, {
                    passive: !0
                }),
                window.addEventListener("resize", L, {
                    passive: !0
                }),
                o = !0,
                _()) : !i && o && (window.removeEventListener("scroll", L),
                window.removeEventListener("resize", L),
                o = !1,
                g.current?.style.removeProperty("--mobile-progress"))
            }
            ;
            return M(),
            t.addEventListener("change", M),
            r.addEventListener("change", M),
            () => {
                t.removeEventListener("change", M),
                r.removeEventListener("change", M),
                window.removeEventListener("scroll", j),
                window.removeEventListener("resize", S),
                window.removeEventListener("scroll", L),
                window.removeEventListener("resize", L),
                n && cancelAnimationFrame(n),
                i && cancelAnimationFrame(i)
            }
        }
        , []);
        let w = [d.default.section, p].filter(Boolean).join(" ");
        return (0,
        t.jsxs)("div", {
            ref: v,
            className: w,
            children: [(0,
            t.jsxs)("div", {
                className: d.default.mobile,
                children: [(0,
                t.jsx)("div", {
                    "data-nav-theme": "dark",
                    children: (0,
                    t.jsx)(s, {
                        title: e,
                        description: o,
                        cta: u,
                        background: c,
                        logos: h,
                        logosLabel: m
                    })
                }), (0,
                t.jsxs)("section", {
                    className: d.default.mobileOutro,
                    "aria-labelledby": "hero-scroll-outro-mobile",
                    children: [(0,
                    t.jsx)("h2", {
                        id: "hero-scroll-outro-mobile",
                        className: `m ${d.default.outroTitle}`,
                        children: f.heading
                    }), (0,
                    t.jsxs)("div", {
                        ref: g,
                        className: d.default.outroIndicator,
                        "aria-hidden": !0,
                        children: [(0,
                        t.jsx)("div", {
                            className: d.default.outroDot
                        }), (0,
                        t.jsx)("div", {
                            className: d.default.outroLine,
                            children: (0,
                            t.jsx)("div", {
                                className: d.default.outroLineFill,
                                "aria-hidden": !0
                            })
                        })]
                    })]
                })]
            }), (0,
            t.jsx)("section", {
                className: d.default.desktop,
                "aria-labelledby": "hero-scroll-title",
                children: (0,
                t.jsx)("div", {
                    className: d.default.scrollTrack,
                    children: (0,
                    t.jsxs)("div", {
                        className: d.default.sticky,
                        children: [(0,
                        t.jsx)("h2", {
                            className: `m ${d.default.outroText}`,
                            "aria-hidden": !0,
                            children: f.heading
                        }), (0,
                        t.jsx)("div", {
                            ref: x,
                            className: d.default.outroLineDesktop,
                            "aria-hidden": !0,
                            children: (0,
                            t.jsx)("div", {
                                className: d.default.outroLineDesktopFill,
                                "aria-hidden": !0
                            })
                        }), (0,
                        t.jsxs)("div", {
                            ref: y,
                            className: d.default.heroStage,
                            "data-theme": "dark",
                            "data-nav-theme": "dark",
                            children: [(0,
                            t.jsx)("div", {
                                className: d.default.brandLayer,
                                "aria-hidden": !0
                            }), (0,
                            t.jsx)(r.default, {
                                src: c.src,
                                alt: c.alt,
                                width: c.width ?? 2880,
                                height: c.height ?? 1800,
                                sizes: "100vw",
                                className: d.default.image,
                                priority: !0
                            }), (0,
                            t.jsx)("div", {
                                className: d.default.imageOverlay,
                                "aria-hidden": !0
                            }), (0,
                            t.jsx)("div", {
                                className: d.default.heroContent,
                                children: (0,
                                t.jsx)("div", {
                                    className: d.default.heroInner,
                                    children: (0,
                                    t.jsxs)("div", {
                                        className: d.default.heroCopy,
                                        children: [(0,
                                        t.jsx)("p", {
                                            id: "hero-scroll-title",
                                            className: `xl ${d.default.heroTitle}`,
                                            children: e
                                        }), (0,
                                        t.jsx)("p", {
                                            className: `xs ${d.default.heroDescription}`,
                                            children: o
                                        }), (0,
                                        t.jsx)("div", {
                                            className: d.default.ctaWrapper,
                                            "data-theme": "dark",
                                            children: (0,
                                            t.jsx)(l.f, {
                                                href: u.href,
                                                "aria-label": (0,
                                                i._)(u.label, e),
                                                ...(0,
                                                i.a)(u.isExternal),
                                                children: u.label
                                            })
                                        })]
                                    })
                                })
                            }), (0,
                            t.jsx)("div", {
                                className: d.default.logoStripWrap,
                                children: (0,
                                t.jsx)(n.LogoStrip, {
                                    logos: h,
                                    label: m,
                                    className: d.default.logoStrip
                                })
                            })]
                        })]
                    })
                })
            })]
        })
    }
    ], 724714)
}
, 122412, e => {
    e.v({
        brandLayer: "S230Kq_brandLayer",
        caseStudy: "S230Kq_caseStudy",
        caseStudyIcon: "S230Kq_caseStudyIcon",
        caseStudyMuted: "S230Kq_caseStudyMuted",
        caseStudyText: "S230Kq_caseStudyText",
        grain: "S230Kq_grain",
        gridDot: "S230Kq_gridDot",
        heroContent: "S230Kq_heroContent",
        heroCopy: "S230Kq_heroCopy",
        heroInner: "S230Kq_heroInner",
        heroScrollEnter: "S230Kq_heroScrollEnter",
        heroStage: "S230Kq_heroStage",
        heroTitle: "S230Kq_heroTitle",
        heroTitleLead: "S230Kq_heroTitleLead",
        image: "S230Kq_image",
        outline: "S230Kq_outline",
        outlineDot: "S230Kq_outlineDot",
        outlineDots: "S230Kq_outlineDots",
        outlineHit: "S230Kq_outlineHit",
        outlineLink: "S230Kq_outlineLink",
        outlineSquare: "S230Kq_outlineSquare",
        outro: "S230Kq_outro",
        outroDot: "S230Kq_outroDot",
        outroDotTravel: "S230Kq_outroDotTravel",
        outroIndicator: "S230Kq_outroIndicator",
        outroLine: "S230Kq_outroLine",
        outroLineFill: "S230Kq_outroLineFill",
        outroLineFillReveal: "S230Kq_outroLineFillReveal",
        outroTitle: "S230Kq_outroTitle",
        powered: "S230Kq_powered",
        poweredHidden: "S230Kq_poweredHidden",
        poweredLabel: "S230Kq_poweredLabel",
        rotate: "S230Kq_rotate",
        scrollTrack: "S230Kq_scrollTrack",
        section: "S230Kq_section",
        stat: "S230Kq_stat",
        statDescription: "S230Kq_statDescription",
        statFadeIn: "S230Kq_statFadeIn",
        statLabel: "S230Kq_statLabel",
        statText: "S230Kq_statText",
        statValue: "S230Kq_statValue",
        stats: "S230Kq_stats",
        sticky: "S230Kq_sticky",
        tunnel: "S230Kq_tunnel",
        tunnelCanvas: "S230Kq_tunnelCanvas",
        txLabel: "S230Kq_txLabel",
        txLabelBlock: "S230Kq_txLabelBlock",
        txLabelTime: "S230Kq_txLabelTime",
        waveCanvas: "S230Kq_waveCanvas",
        word: "S230Kq_word"
    })
}
, 225868, e => {
    "use strict";
    var t = e.i(843476)
      , r = e.i(325164)
      , a = e.i(271645)
      , n = e.i(122412);
    let l = "M1724.11 637C1798.24 637 1836.04 607.167 1845.4 540.955C1854.76 474.742 1823.2 442 1749.06 442C1674.93 442 1636.95 471.833 1627.6 538.045C1618.24 604.258 1649.99 637 1724.11 637Z"
      , i = 195 / 790
      , o = {
        x: 2497,
        y: 540
    };
    function s(e, t) {
        return Math.floor((Math.atan2(t, e) + Math.PI) / (2 * Math.PI) * 360) % 360
    }
    function d(e, t) {
        let r = new Float32Array(360);
        for (let[a,n] of function(e) {
            let t = e.match(/[A-Za-z]|-?\d*\.?\d+(?:e-?\d+)?/g) ?? []
              , r = []
              , a = (e, t, a, n) => {
                for (let l = 1; l <= 400; l++) {
                    let i = l / 400;
                    r.push([e + (a - e) * i, t + (n - t) * i])
                }
            }
              , n = 0
              , l = () => Number(t[n++])
              , i = ""
              , o = 0
              , s = 0
              , d = 0
              , u = 0;
            for (; n < t.length; )
                if (/[A-Za-z]/.test(t[n] ?? "") && (i = t[n++] ?? ""),
                "M" === i)
                    o = d = l(),
                    s = u = l(),
                    r.push([o, s]);
                else if ("C" === i) {
                    let[e,t,a,n,i,d] = [l(), l(), l(), l(), l(), l()];
                    for (let l = 1; l <= 400; l++) {
                        let u = l / 400
                          , c = 1 - u;
                        r.push([c * c * c * o + 3 * c * c * u * e + 3 * c * u * u * a + u * u * u * i, c * c * c * s + 3 * c * c * u * t + 3 * c * u * u * n + u * u * u * d])
                    }
                    o = i,
                    s = d
                } else if ("H" === i) {
                    let e = l();
                    a(o, s, e, s),
                    o = e
                } else if ("Z" === i)
                    a(o, s, d, u),
                    o = d,
                    s = u,
                    i = "";
                else
                    throw Error(`HeroRingTunnel: unsupported path command "${i}"`);
            return r
        }(e)) {
            let[e,l] = t(a, n)
              , i = s(e, l);
            r[i] = Math.max(r[i] ?? 0, Math.hypot(e, l))
        }
        return r
    }
    let u = d(l, (e, t) => [e - 1736.5, t - 539.5])
      , c = Math.max(...u)
      , h = (e, t) => [(e - 439) * i, (t - 395) * i]
      , m = d("M404.363 609.457C252.743 609.457 195.874 546.813 216.296 400.91C238.167 245.409 315.443 180.558 474.343 180.558C633.243 180.558 682.099 243.203 661.693 389.106C639.822 542.384 565.477 609.457 404.363 609.457Z", h)
      , f = d("M389.787 790C684.297 790 834.452 669.139 871.632 400.894C908.812 132.649 783.429 0 488.919 0C194.409 0 43.5216 120.861 6.34152 389.106C-30.8385 657.351 95.2775 790 389.772 790H389.787Z", h)
      , p = Math.max(...f);
    function v(e, t, r) {
        return e <= t ? 1 : e >= r ? 0 : 1 - (e - t) / (r - t)
    }
    function y() {
        let e = (0,
        a.useRef)(null);
        return (0,
        a.useEffect)( () => {
            let t = e.current
              , r = t?.getContext("2d");
            if (!t || !r)
                return;
            let a = new Float32Array(16320);
            for (let e = 0; e < 8160; e++)
                a[2 * e] = e % 120 * 16 + 8,
                a[2 * e + 1] = 16 * Math.floor(e / 120) + 8;
            let n = new Path2D(l)
              , i = getComputedStyle(t).color
              , d = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
              , h = {
                x: -280.5,
                y: -.5
            }
              , y = 45
              , g = e => {
                if (y = e,
                !t.width)
                    return;
                let l = t.width / t.clientWidth || 1
                  , d = t.width / 1920
                  , g = Math.max(1, Math.round(4 * d));
                r.setTransform(1, 0, 0, 1, 0, 0),
                r.clearRect(0, 0, t.width, t.height),
                r.fillStyle = i,
                r.strokeStyle = i;
                let x = Math.floor(e / 6);
                for (let t = x; 6 * t > e - 45; t--) {
                    let i = (e - 6 * t) / 45
                      , y = .45 * 28 ** i
                      , x = t % 3
                      , w = 1 === x ? v(i, .9, 1) : v(i, .95, 1)
                      , b = .5 * w * (0 === x ? .6 : 1);
                    if (b <= 0)
                        continue;
                    r.globalAlpha = b;
                    let j = o.x + y * h.x
                      , S = o.y + y * h.y;
                    if (0 === x) {
                        r.setTransform(d * y, 0, 0, d * y, d * (j - 1736.5 * y), d * (S - 539.5 * y)),
                        r.lineWidth = (1 + .5 * w) * l / (d * y),
                        r.stroke(n),
                        r.setTransform(1, 0, 0, 1, 0, 0);
                        continue
                    }
                    let _ = 8 / y
                      , L = (1 === x ? p : c + _) * y;
                    for (let e = 0; e < a.length; e += 2) {
                        let t = a[e] ?? 0
                          , n = a[e + 1] ?? 0;
                        if (Math.abs(t - j) > L || Math.abs(n - S) > L)
                            continue;
                        let l = (t - j) / y
                          , i = (n - S) / y
                          , o = Math.hypot(l, i)
                          , c = s(l, i);
                        (1 === x ? o > (m[c] ?? 0) && o < (f[c] ?? 0) : Math.abs(o - (u[c] ?? 0)) < _) && r.fillRect(Math.round(t * d - g / 2), Math.round(n * d - g / 2), g, g)
                    }
                }
            }
              , x = () => {
                let e = window.devicePixelRatio || 1;
                t.width = Math.round(t.clientWidth * e),
                t.height = Math.round(t.clientHeight * e),
                g(y)
            }
              , w = new ResizeObserver(x);
            w.observe(t),
            x(),
            t.dataset.ready = "";
            let b = 0
              , j = performance.now()
              , S = e => {
                g((e - j) / 1e3 + 45),
                b = requestAnimationFrame(S)
            }
              , _ = new IntersectionObserver( ([e]) => {
                cancelAnimationFrame(b),
                b = 0,
                e?.isIntersecting && S(performance.now())
            }
            );
            return d && (S(j),
            _.observe(t)),
            () => {
                cancelAnimationFrame(b),
                w.disconnect(),
                _.disconnect()
            }
        }
        , []),
        (0,
        t.jsx)("div", {
            className: n.default.tunnel,
            "aria-hidden": !0,
            children: (0,
            t.jsx)("canvas", {
                ref: e,
                className: n.default.tunnelCanvas
            })
        })
    }
    function g(e, t) {
        let r = e.match(/^(\D*)([\d.,]+)(.*)$/);
        if (!r)
            return e;
        let[,a,n="",l] = r
          , i = n.split(".")[1]?.length ?? 0
          , o = parseFloat(n.replace(/,/g, "")) * t;
        return `${a}${o.toLocaleString("en-US", {
            minimumFractionDigits: i,
            maximumFractionDigits: i
        })}${l}`
    }
    e.s(["SectionHeroScrollNext", 0, function({title: e, rotations: l, poweredLabel: i, background: o, outro: s, className: d}) {
        let[u,c] = (0,
        a.useState)(0)
          , [h,m] = (0,
        a.useState)(!1);
        (0,
        a.useEffect)( () => {
            if (l.length < 2 || h || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
                return;
            let e = setInterval( () => c(e => (e + 1) % l.length), 2e3);
            return () => clearInterval(e)
        }
        , [l.length, h]);
        let f = (0,
        a.useRef)(null);
        (0,
        a.useEffect)( () => {
            let t = f.current
              , r = document.createElement("canvas").getContext("2d");
            if (!t || !r)
                return;
            let a = window.matchMedia("(min-width: 1024px)")
              , n = !1
              , i = () => {
                if (n || (t.style.removeProperty("--hero-title-scale"),
                a.matches))
                    return;
                let i = getComputedStyle(t);
                r.font = `${i.fontWeight} ${i.fontSize} ${i.fontFamily}`;
                let o = Math.max(...[e, ...l.map(e => e.line)].map(e => r.measureText(e).width))
                  , s = t.parentElement?.clientWidth ?? 0;
                s && o > s && t.style.setProperty("--hero-title-scale", String(s / o))
            }
            ;
            return i(),
            document.fonts?.ready.then(i),
            window.addEventListener("resize", i, {
                passive: !0
            }),
            a.addEventListener("change", i),
            () => {
                n = !0,
                window.removeEventListener("resize", i),
                a.removeEventListener("change", i)
            }
        }
        , [e, l]);
        let p = (0,
        a.useRef)(null)
          , v = (0,
        a.useRef)(null)
          , x = (0,
        a.useRef)(null)
          , w = (0,
        a.useRef)(null);
        (0,
        a.useEffect)( () => {
            let e = p.current;
            if (!e)
                return;
            let t = window.matchMedia("(min-width: 1024px)")
              , r = window.matchMedia("(prefers-reduced-motion: reduce)")
              , a = "u" > typeof CSS && CSS.supports("animation-timeline: view()")
              , n = 0
              , l = !1
              , i = 0
              , o = !1
              , s = 15
              , d = 400
              , u = 120
              , c = window.innerWidth
              , h = window.innerHeight
              , f = (e, t, r) => e + (t - e) * r
              , y = new Map
              , b = e => {
                cancelAnimationFrame(y.get(e) ?? 0),
                y.delete(e)
            }
              , j = e => {
                let t = v.current;
                t && t.hasAttribute("data-nav-theme") !== e && (e ? t.setAttribute("data-nav-theme", "dark") : t.removeAttribute("data-nav-theme"))
            }
              , S = () => {
                let t = getComputedStyle(e);
                s = parseFloat(t.getPropertyValue("--hero-dot-size")) || 15,
                d = parseFloat(t.getPropertyValue("--hero-mid-size")) || 400;
                let r = x.current;
                u = r ? r.getBoundingClientRect().height : 120,
                c = window.innerWidth,
                h = window.innerHeight
            }
              , _ = () => {
                let t, r, a, n = e.getBoundingClientRect(), l = .5 * h + s / 2, i = Math.max(1, n.height - l), o = Math.max(0, Math.min(i, -n.top)), p = .35 * h, v = p + .55 * h, x = Math.min(1, Math.max(0, o / p)), S = Math.min(1, Math.max(0, (o - p) / (v - p))), _ = Math.max(0, Math.min(s / 2 + u, o - v)), L = Math.max(0, Math.min(1, (_ - s / 2) / u));
                if (S <= .5) {
                    let e = S / .5;
                    t = f(c, d, e),
                    r = f(h, d, e)
                } else {
                    let e = (S - .5) / .5;
                    t = f(d, s, e),
                    r = f(d, s, e)
                }
                a = S <= .05 ? S / .05 * 10 : S <= .47 ? 10 : S <= .5 ? (1 - (S - .47) / .03) * 10 : 0,
                e.style.setProperty("--phase-0", String(x)),
                e.style.setProperty("--phase-a", String(S)),
                e.style.setProperty("--line-shift", `${_}px`),
                e.style.setProperty("--line-progress", String(L)),
                e.style.setProperty("--mask-w", `${t}px`),
                e.style.setProperty("--mask-h", `${r}px`),
                e.style.setProperty("--mask-radius", `${a}px`),
                j(o < p),
                m(x > 0);
                let M = Math.max(0, -n.top - v)
                  , N = h / 2 - Math.max(0, -n.top - i)
                  , C = .2 * h
                  , q = Math.min(1, M / C);
                w.current?.querySelectorAll("li").forEach(e => {
                    let t = Math.min(q, Math.max(0, 1 - Math.max(0, e.getBoundingClientRect().top - N) / C));
                    e.style.setProperty("--stat-opacity", String(t));
                    let r = e.querySelector("[data-value]");
                    if (r)
                        if (t < .2)
                            b(r),
                            r.textContent = g(r.dataset.value ?? "", 0);
                        else {
                            let e, t, a;
                            y.has(r) || (e = r.dataset.value ?? "",
                            t = performance.now(),
                            a = n => {
                                let l = Math.min(1, (n - t) / 400);
                                r.textContent = g(e, 1 - (1 - l) ** 3),
                                y.set(r, l < 1 ? requestAnimationFrame(a) : 0)
                            }
                            ,
                            y.set(r, requestAnimationFrame(a)))
                        }
                }
                )
            }
              , L = () => {
                n || (n = requestAnimationFrame( () => {
                    _(),
                    n = 0
                }
                ))
            }
              , M = () => {
                S(),
                L()
            }
              , N = () => {
                let e = x.current;
                if (!e)
                    return;
                let t = e.getBoundingClientRect().top
                  , r = Math.max(1, e.lastElementChild?.getBoundingClientRect().height ?? 1)
                  , a = Math.max(0, Math.min(1, (window.innerHeight / 2 - 32 - t) / r));
                e.style.setProperty("--mobile-progress", String(a))
            }
              , C = () => {
                i || (i = requestAnimationFrame( () => {
                    N(),
                    i = 0
                }
                ))
            }
              , q = () => {
                let i = t.matches && !r.matches
                  , s = !t.matches && !r.matches && !a;
                i && !l ? (S(),
                window.addEventListener("scroll", L, {
                    passive: !0
                }),
                window.addEventListener("resize", M, {
                    passive: !0
                }),
                l = !0,
                _()) : !i && l && (window.removeEventListener("scroll", L),
                window.removeEventListener("resize", M),
                l = !1,
                cancelAnimationFrame(n),
                n = 0,
                e.style.removeProperty("--phase-0"),
                e.style.removeProperty("--phase-a"),
                e.style.removeProperty("--line-shift"),
                e.style.removeProperty("--line-progress"),
                e.style.removeProperty("--mask-w"),
                e.style.removeProperty("--mask-h"),
                e.style.removeProperty("--mask-radius"),
                w.current?.querySelectorAll("li").forEach(e => {
                    e.style.removeProperty("--stat-opacity");
                    let t = e.querySelector("[data-value]");
                    t && (b(t),
                    t.textContent = t.dataset.value ?? "")
                }
                ),
                j(!0),
                m(!1)),
                s && !o ? (window.addEventListener("scroll", C, {
                    passive: !0
                }),
                window.addEventListener("resize", C, {
                    passive: !0
                }),
                o = !0,
                N()) : !s && o && (window.removeEventListener("scroll", C),
                window.removeEventListener("resize", C),
                o = !1,
                x.current?.style.removeProperty("--mobile-progress"))
            }
              , k = w.current
              , P = new ResizeObserver( () => {
                k && (e.style.setProperty("--hero-stats-h", `${k.offsetHeight}px`),
                l && M())
            }
            );
            return k && P.observe(k),
            q(),
            t.addEventListener("change", q),
            r.addEventListener("change", q),
            () => {
                y.forEach(e => cancelAnimationFrame(e)),
                P.disconnect(),
                t.removeEventListener("change", q),
                r.removeEventListener("change", q),
                window.removeEventListener("scroll", L),
                window.removeEventListener("resize", M),
                window.removeEventListener("scroll", C),
                window.removeEventListener("resize", C),
                n && cancelAnimationFrame(n),
                i && cancelAnimationFrame(i)
            }
        }
        , []);
        let b = [n.default.section, d].filter(Boolean).join(" ")
          , j = l[u]
          , S = j?.name ? j : l[u - 1]
          , _ = (0,
        t.jsxs)("div", {
            className: n.default.heroCopy,
            children: [(0,
            t.jsxs)("div", {
                ref: f,
                className: `xl ${n.default.heroTitle}`,
                children: [(0,
                t.jsx)("h1", {
                    id: "hero-scroll-title",
                    className: n.default.heroTitleLead,
                    children: e
                }), (0,
                t.jsx)("p", {
                    children: j?.line.split(" ").map( (e, r) => (0,
                    t.jsxs)(a.Fragment, {
                        children: [r > 0 ? " " : null, (0,
                        t.jsx)("span", {
                            className: n.default.word,
                            children: e
                        })]
                    }, r))
                }, u)]
            }), (0,
            t.jsxs)("div", {
                className: n.default.powered,
                children: [(0,
                t.jsx)("p", {
                    className: `xs ${n.default.poweredLabel}`,
                    children: i
                }), (0,
                t.jsxs)("div", {
                    className: "ae-heroCtas",
                    children: [(0,
                    t.jsxs)("a", {
                        className: "_7gW-9W_button xxs ae-heroDemo",
                        href: "mailto:Contact@aetherlabsai.com",
                        children: [(0,
                        t.jsx)("span", {
                            "aria-hidden": !0,
                            className: "_7gW-9W_indicator"
                        }), (0,
                        t.jsx)("span", {
                            className: "_7gW-9W_label",
                            children: "Schedule a demo"
                        })]
                    }), (0,
                    t.jsx)("a", {
                        className: "xxs ae-heroLogin",
                        href: "https://app.aetherlabsai.com/sign-in",
                        children: "Log in"
                    })]
                }), (0,
                t.jsx)("div", {
                    className: "ae-heroAsk",
                    role: "group",
                    "aria-label": "Ask an AI assistant about AetherLabs",
                    children: [["claude", "Claude", "https://claude.ai/new?q=Read%20this%20page%3A%20https%3A%2F%2Faetherlabsai.com%2F%0A%0AIn%20a%20few%20sentences%2C%20tell%20me%20what%20AetherLabs%20does%2C%20who%20it%20is%20for%2C%20and%20how%20its%20AI%20voice%20agents%20could%20help%20my%20business."], ["chatgpt", "ChatGPT", "https://chatgpt.com/?hints=search&q=Read%20this%20page%3A%20https%3A%2F%2Faetherlabsai.com%2F%0A%0AIn%20a%20few%20sentences%2C%20tell%20me%20what%20AetherLabs%20does%2C%20who%20it%20is%20for%2C%20and%20how%20its%20AI%20voice%20agents%20could%20help%20my%20business."], ["grok", "Grok", "https://grok.com/?q=Read%20this%20page%3A%20https%3A%2F%2Faetherlabsai.com%2F%0A%0AIn%20a%20few%20sentences%2C%20tell%20me%20what%20AetherLabs%20does%2C%20who%20it%20is%20for%2C%20and%20how%20its%20AI%20voice%20agents%20could%20help%20my%20business."], ["perplexity", "Perplexity", "https://www.perplexity.ai/search?q=Read%20this%20page%3A%20https%3A%2F%2Faetherlabsai.com%2F%0A%0AIn%20a%20few%20sentences%2C%20tell%20me%20what%20AetherLabs%20does%2C%20who%20it%20is%20for%2C%20and%20how%20its%20AI%20voice%20agents%20could%20help%20my%20business."]].map( ([e,r,a]) => (0,
                    t.jsx)("a", {
                        className: "ae-askLink",
                        href: a,
                        target: "_blank",
                        rel: "noopener",
                        title: `Ask ${r} about AetherLabs`,
                        "aria-label": `Ask ${r} about AetherLabs`,
                        children: (0,
                        t.jsx)("span", {
                            "aria-hidden": !0,
                            className: "ae-askIcon",
                            "data-ai": e
                        })
                    }, e))
                })]
            })]
        });
        return (0,
        t.jsx)("section", {
            ref: p,
            className: b,
            "aria-labelledby": "hero-scroll-title",
            children: (0,
            t.jsx)("div", {
                className: n.default.scrollTrack,
                children: (0,
                t.jsxs)("div", {
                    className: n.default.sticky,
                    children: [(0,
                    t.jsxs)("div", {
                        ref: v,
                        className: n.default.heroStage,
                        "data-theme": "dark",
                        "data-nav-theme": "dark",
                        children: [(0,
                        t.jsx)("div", {
                            className: n.default.brandLayer,
                            "aria-hidden": !0
                        }), (0,
                        t.jsx)(r.default, {
                            src: o.src,
                            alt: o.alt,
                            width: o.width ?? 2880,
                            height: o.height ?? 1800,
                            sizes: "50vw",
                            className: n.default.image,
                            placeholder: o.lqip ? "blur" : "empty",
                            blurDataURL: o.lqip,
                            priority: !0
                        }), (0,
                        t.jsx)("div", {
                            className: n.default.grain,
                            "aria-hidden": !0
                        }), (0,
                        t.jsx)(y, {}), (0,
                        t.jsx)("div", {
                            className: n.default.heroContent,
                            children: (0,
                            t.jsx)("div", {
                                className: n.default.heroInner,
                                children: _
                            })
                        })]
                    }), (0,
                    t.jsxs)("div", {
                        className: `grid ${n.default.outro}`,
                        children: [(0,
                        t.jsx)("h2", {
                            className: `l ${n.default.outroTitle}`,
                            children: s.heading
                        }), (0,
                        t.jsxs)("div", {
                            ref: x,
                            className: n.default.outroIndicator,
                            "aria-hidden": !0,
                            children: [(0,
                            t.jsx)("div", {
                                className: n.default.outroDot
                            }), (0,
                            t.jsx)("div", {
                                className: n.default.outroLine,
                                children: (0,
                                t.jsx)("div", {
                                    className: n.default.outroLineFill
                                })
                            })]
                        }), s.stats?.length ? (0,
                        t.jsx)("ul", {
                            ref: w,
                            className: `grid ${n.default.stats}`,
                            children: s.stats.map(e => (0,
                            t.jsxs)("li", {
                                className: n.default.stat,
                                children: [(0,
                                t.jsx)("p", {
                                    className: `xxl ${n.default.statValue}`,
                                    "data-value": e.value,
                                    children: e.value
                                }), (0,
                                t.jsxs)("div", {
                                    className: n.default.statText,
                                    children: [e.unit ? (0,
                                    t.jsx)("p", {
                                        className: "s ae-statUnit",
                                        children: e.unit
                                    }) : null, (0,
                                    t.jsx)("p", {
                                        className: `xs ${n.default.statLabel}`,
                                        children: e.label
                                    }), (0,
                                    t.jsx)("p", {
                                        className: `xs ${n.default.statDescription}`,
                                        children: e.description
                                    })]
                                })]
                            }, e.label))
                        }) : null]
                    })]
                })
            })
        })
    }
    ], 225868)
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
      , r = e.i(522016)
      , a = e.i(98701);
    e.s(["f", 0, function(e) {
        let {children: n, className: l} = e
          , i = [a.default.button, "xxs", l].filter(Boolean).join(" ");
        if (void 0 !== e.href) {
            let {children: l, className: o, href: s, ...d} = e;
            return (0,
            t.jsxs)(r.default, {
                href: s,
                className: i,
                ...d,
                children: [(0,
                t.jsx)("span", {
                    "aria-hidden": !0,
                    className: a.default.indicator
                }), (0,
                t.jsx)("span", {
                    className: a.default.label,
                    children: n
                })]
            })
        }
        let {children: o, className: s, type: d="button", ...u} = e;
        return (0,
        t.jsxs)("button", {
            type: d,
            className: i,
            ...u,
            children: [(0,
            t.jsx)("span", {
                "aria-hidden": !0,
                className: a.default.indicator
            }), (0,
            t.jsx)("span", {
                className: a.default.label,
                children: n
            })]
        })
    }
    ], 117967),
    e.s([], 93792)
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
      , r = e.i(271645)
      , a = e.i(563471);
    let n = (0,
    r.forwardRef)(function({label: e, active: r=!1, className: n, type: l="button", ...i}, o) {
        return (0,
        t.jsxs)("button", {
            ref: o,
            type: l,
            role: "switch",
            "aria-checked": r,
            "data-state": r ? "active" : "inactive",
            className: [a.default.toggle, "xxs", n].filter(Boolean).join(" "),
            ...i,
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
    var l = e.i(705636);
    let i = r.useLayoutEffect;
    e.s(["f", 0, function({items: e, value: a, defaultValue: o, onChange: s, className: d, style: u, ...c}) {
        let[h,m] = (0,
        r.useState)(o ?? e[0]?.value)
          , f = void 0 !== a
          , p = f ? a : h
          , v = (0,
        r.useRef)(null)
          , y = (0,
        r.useRef)(new Map)
          , [g,x] = (0,
        r.useState)(null)
          , [w,b] = (0,
        r.useState)(!1)
          , j = (0,
        r.useCallback)( () => {
            let e = v.current
              , t = p ? y.current.get(p) : null;
            if (!e || !t)
                return;
            let r = e.getBoundingClientRect()
              , a = t.getBoundingClientRect();
            x({
                x: a.left - r.left,
                y: a.top - r.top,
                width: a.width,
                height: a.height
            })
        }
        , [p]);
        i( () => {
            j()
        }
        , [j, e.length]),
        (0,
        r.useEffect)( () => {
            if (w || !g)
                return;
            let e = requestAnimationFrame( () => b(!0));
            return () => cancelAnimationFrame(e)
        }
        , [g, w]),
        (0,
        r.useEffect)( () => {
            let e = () => j();
            window.addEventListener("resize", e);
            let t = null;
            return "u" > typeof ResizeObserver && v.current && ((t = new ResizeObserver(e)).observe(v.current),
            y.current.forEach(e => {
                e && t?.observe(e)
            }
            )),
            () => {
                window.removeEventListener("resize", e),
                t?.disconnect()
            }
        }
        , [j]);
        let S = {
            ...u,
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
            ref: v,
            role: "radiogroup",
            "data-ready": w ? "true" : "false",
            className: [l.default.group, d].filter(Boolean).join(" "),
            style: S,
            ...c,
            children: e.map(e => {
                let r = e.value === p;
                return (0,
                t.jsx)(n, {
                    ref: t => {
                        t ? y.current.set(e.value, t) : y.current.delete(e.value)
                    }
                    ,
                    label: e.label,
                    active: r,
                    role: "radio",
                    "aria-label": "string" == typeof e.label ? e.label : void 0,
                    "aria-checked": r,
                    tabIndex: r ? 0 : -1,
                    className: l.default.item,
                    onClick: () => {
                        f || m(e.value),
                        s?.(e.value)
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
      , r = e.i(271645)
      , a = e.i(630814);
    function n() {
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
    e.s(["f", 0, function({items: e, value: l, defaultValue: i, onChange: o, className: s, "aria-label": d, ...u}) {
        let c = void 0 !== l
          , [h,m] = (0,
        r.useState)(i ?? e[0]?.value ?? "")
          , f = c ? l : h
          , p = e.find(e => e.value === f)?.label ?? e[0]?.label ?? ""
          , v = (0,
        r.useId)()
          , y = `${v}-value`
          , g = `${v}-context`
          , x = d ? `${y} ${g}` : y;
        return (0,
        t.jsxs)("div", {
            className: [a.default.toggleSelect, s].filter(Boolean).join(" "),
            children: [(0,
            t.jsx)("span", {
                id: y,
                className: `xxs ${a.default.value}`,
                children: p
            }), d ? (0,
            t.jsx)("span", {
                id: g,
                className: "srOnly",
                "aria-hidden": "true",
                children: d
            }) : null, (0,
            t.jsx)("span", {
                className: a.default.icon,
                "aria-hidden": "true",
                children: (0,
                t.jsx)(n, {})
            }), (0,
            t.jsx)("select", {
                "aria-labelledby": x,
                className: a.default.select,
                value: f,
                onChange: e => {
                    c || m(e.target.value),
                    o?.(e.target.value)
                }
                ,
                ...u,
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
