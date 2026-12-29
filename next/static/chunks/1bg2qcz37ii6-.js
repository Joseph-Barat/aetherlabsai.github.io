(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 808386, e => {
    e.v({
        banner: "_4b9IVa_banner",
        blur: "_4b9IVa_blur",
        section: "_4b9IVa_section"
    })
}
, 61410, e => {
    "use strict";
    var t = e.i(843476)
      , n = e.i(271645)
      , r = e.i(618566);
    e.i(780130);
    var a = e.i(164406)
      , i = e.i(522016);
    e.i(231253);
    var o = e.i(259839)
      , l = e.i(585852);
    function s() {
        return (0,
        t.jsxs)("svg", {
            viewBox: "0 0 80 80",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.5",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": !0,
            focusable: "false",
            children: [(0,
            t.jsx)("circle", {
                cx: "40",
                cy: "40",
                r: "28"
            }), (0,
            t.jsx)("path", {
                d: "m30 40 7 7 13-14"
            })]
        })
    }
    function c({title: e="Terms & Conditions", descriptionLead: n="Before you continue, please read and agree to the ", descriptionConnector: r=" and ", descriptionTrail: a=".", links: u=[{
        label: "Terms of Service",
        href: "#"
    }, {
        label: "Community Agreement",
        href: "#"
    }], description: f, buttonLabel: d="Agree to terms", onAgree: h, className: m}) {
        let p = [l.default.wrapper, m].filter(Boolean).join(" ");
        return (0,
        t.jsx)("aside", {
            className: p,
            role: "region",
            "aria-label": e,
            children: (0,
            t.jsxs)("article", {
                className: l.default.card,
                children: [(0,
                t.jsx)("span", {
                    className: l.default.icon,
                    "aria-hidden": !0,
                    children: (0,
                    t.jsx)(s, {})
                }), (0,
                t.jsxs)("div", {
                    className: l.default.body,
                    children: [(0,
                    t.jsx)("p", {
                        className: `xs ${l.default.title}`,
                        children: e
                    }), void 0 !== f ? (0,
                    t.jsx)("div", {
                        className: `xs ${l.default.description}`,
                        children: f
                    }) : (0,
                    t.jsxs)("p", {
                        className: `xs ${l.default.description}`,
                        children: [n, (0,
                        t.jsx)(i.default, {
                            href: u[0].href,
                            className: l.default.link,
                            children: u[0].label
                        }), r, (0,
                        t.jsx)(i.default, {
                            href: u[1].href,
                            className: l.default.link,
                            children: u[1].label
                        }), a]
                    }), (0,
                    t.jsx)(o.f, {
                        className: l.default.button,
                        onClick: h,
                        type: "button",
                        children: d
                    })]
                })]
            })
        })
    }
    var u = e.i(557241)
      , f = e.i(808386)
      , d = e.i(172089);
    function h() {
        let e = document.documentElement
          , t = document.body;
        e.style.overflow = "",
        t.style.overflow = "",
        e.style.touchAction = "";
        let n = window.__lenis;
        n?.start(),
        n?.resize()
    }
    e.s(["SectionCookieBannerClient", 0, function({hiddenPaths: e=[], ...i}) { return null; /* AetherLabs: visitors are not asked to agree to terms on arrival */
        let o = (0,
        r.usePathname)()
          , l = !!o && e.includes(o)
          , [s,m] = (0,
        n.useState)(!1);
        return ((0,
        n.useEffect)( () => {
            if (!s) {
                if (document.cookie.split("; ").includes(`${d.B}=${d.H}`)) {
                    document.querySelector("[data-terms-pending]")?.removeAttribute("data-terms-pending"),
                    m(!0);
                    return
                }
                if (!l) {
                    let e, t;
                    return e = document.documentElement,
                    t = document.body,
                    e.style.overflow = "hidden",
                    t.style.overflow = "hidden",
                    e.style.touchAction = "none",
                    window.__lenis?.stop(),
                    h
                }
            }
        }
        , [s, l]),
        s || l) ? null : (0,
        t.jsxs)("section", {
            className: f.default.section,
            "aria-label": "Cookie consent",
            "data-theme": "light",
            children: [(0,
            t.jsx)("div", {
                className: f.default.blur,
                "aria-hidden": !0
            }), (0,
            t.jsx)(c, {
                ...i,
                onAgree: () => {
                    document.cookie = `${d.B}=${d.H}; max-age=${d.s}; path=/; SameSite=Lax`,
                    document.documentElement.setAttribute("data-cookie-consent", "agreed"),
                    m(!0),
                    window.setTimeout( () => {
                        document.querySelector("[data-terms-pending]")?.removeAttribute("data-terms-pending")
                    }
                    , 50),
                    requestAnimationFrame( () => window.setTimeout( () => {
                        window.dispatchEvent(new Event(d.z));
                        try {
                            window.dispatchEvent(new Event(u.MIXPANEL_ENABLE_EVENT)),
                            a.mixpanel.track("Agree To Terms")
                        } catch {}
                    }
                    ))
                }
                ,
                className: f.default.banner
            })]
        })
    }
    ], 61410)
}
, 317148, e => {
    e.v({
        banner: "_ygZQq_banner",
        languageBannerIn: "_ygZQq_languageBannerIn",
        section: "_ygZQq_section"
    })
}
, 281943, e => {
    "use strict";
    let t;
    var n = e.i(843476)
      , r = e.i(271645)
      , a = e.i(618566)
      , i = e.i(861745)
      , o = r["use".trim()]
      , l = e.i(247167);
    function s(e) {
        let t;
        return ("object" == typeof e ? null == e.host && null == e.hostname : !/^[a-z]+:/i.test(e)) && (null == (t = "object" == typeof e ? e.pathname : e) || !!t.startsWith("/"))
    }
    function c(e, t) {
        return e.replace(RegExp(`^${t}`), "") || "/"
    }
    function u(e, t) {
        return t === e || t.startsWith(`${e}/`)
    }
    function f(e, t, n) {
        return "string" == typeof e ? e : e[t] || n
    }
    function d(e) {
        let t = function() {
            try {
                return "true" === l.default.env._next_intl_trailing_slash
            } catch {
                return !1
            }
        }()
          , [n,...r] = e.split("#")
          , a = r.join("#")
          , i = n;
        if ("/" !== i) {
            let e = i.endsWith("/");
            t && !e ? i += "/" : !t && e && (i = i.slice(0, -1))
        }
        return a && (i += "#" + a),
        i
    }
    function h(e, t) {
        let n, r = d(e), a = d(t);
        return (n = r.replace(/\/\[\[(\.\.\.[^\]]+)\]\]/g, "(?:/(.*))?").replace(/\[\[(\.\.\.[^\]]+)\]\]/g, "(?:/(.*))?").replace(/\[(\.\.\.[^\]]+)\]/g, "(.+)").replace(/\[([^\]]+)\]/g, "([^/]+)"),
        RegExp(`^${n}$`)).test(a)
    }
    function m(e, t) {
        return "never" !== t.mode && t.prefixes?.[e] || "/" + e
    }
    function p(e) {
        return e.includes("[[...")
    }
    function g(e) {
        return e.includes("[...")
    }
    function x(e) {
        return e.includes("[")
    }
    function b(e, t) {
        let n = e.split("/")
          , r = t.split("/")
          , a = Math.max(n.length, r.length);
        for (let e = 0; e < a; e++) {
            let t = n[e]
              , a = r[e];
            if (!t && a)
                return -1;
            if (t && !a)
                return 1;
            if (t || a) {
                if (!x(t) && x(a))
                    return -1;
                if (x(t) && !x(a))
                    return 1;
                if (!g(t) && g(a))
                    return -1;
                if (g(t) && !g(a))
                    return 1;
                if (!p(t) && p(a))
                    return -1;
                if (p(t) && !p(a))
                    return 1
            }
        }
        return 0
    }
    var y = e.i(522016);
    function v(e) {
        let t = new URLSearchParams;
        for (let[n,r] of Object.entries(e))
            Array.isArray(r) ? r.forEach(e => {
                t.append(n, String(e))
            }
            ) : t.set(n, String(r));
        return "?" + t.toString()
    }
    function j(e, t, n, r) {
        if (!e || r === n || null == r || !t)
            return;
        let a = function(e, t=window.location.pathname) {
            return "/" === e ? t : t.replace(e, "")
        }(t)
          , {name: i, ...o} = e;
        o.path || (o.path = "" !== a ? a : "/");
        let l = `${i}=${r};`;
        for (let[e,t] of Object.entries(o))
            l += `${"maxAge" === e ? "max-age" : e}`,
            "boolean" != typeof t && (l += "=" + t),
            l += ";";
        document.cookie = l
    }
    var k = (0,
    r.forwardRef)(function({href: e, locale: t, localeCookie: r, onClick: o, prefetch: l, ...s}, c) {
        let u = (0,
        i.X)()
          , f = null != t && t !== u
          , d = (0,
        a.usePathname)();
        return f && (l = !1),
        (0,
        n.jsx)(y.default, {
            ref: c,
            href: e,
            hrefLang: f ? t : void 0,
            onClick: function(e) {
                j(r, d, u, t),
                o && o(e)
            },
            prefetch: l,
            ...s
        })
    });
    let w = {
        KR: "ko",
        JP: "ja"
    };
    function _(e) {
        return "true" === e || "1" === e
    }
    let {Link: E, redirect: C, usePathname: L, useRouter: P, getPathname: N} = function(e) {
        let {Link: t, config: l, getPathname: p, ...g} = function(e, t) {
            var i, l, c;
            let u = {
                ...i = t || {},
                localePrefix: "object" == typeof (c = i.localePrefix) ? c : {
                    mode: c || "always"
                },
                localeCookie: !!((l = i.localeCookie) ?? 1) && {
                    name: "NEXT_LOCALE",
                    sameSite: "lax",
                    ..."object" == typeof l && l
                },
                localeDetection: i.localeDetection ?? !0,
                alternateLinks: i.alternateLinks ?? !0
            }
              , h = u.pathnames
              , p = (0,
            r.forwardRef)(function({href: t, locale: r, ...a}, i) {
                let l, c;
                "object" == typeof t ? (l = t.pathname,
                c = t.params) : l = t;
                let f = s(t)
                  , d = e()
                  , m = "function" == typeof d.then ? o(d) : d
                  , p = f ? g({
                    locale: r || m,
                    href: null == h ? l : {
                        pathname: l,
                        params: c
                    },
                    forcePrefix: null != r || void 0
                }) : l;
                return (0,
                n.jsx)(k, {
                    ref: i,
                    href: "object" == typeof t ? {
                        ...t,
                        pathname: p
                    } : p,
                    locale: r,
                    localeCookie: u.localeCookie,
                    ...a
                })
            });
            function g(e) {
                let t, {forcePrefix: n, href: r, locale: a} = e;
                return null == h ? "object" == typeof r ? (t = r.pathname,
                r.query && (t += v(r.query))) : t = r : t = function({pathname: e, locale: t, params: n, pathnames: r, query: a}) {
                    function i(e) {
                        let i, o = r[e];
                        return o ? (i = f(o, t, e),
                        n && Object.entries(n).forEach( ([e,t]) => {
                            let n, r;
                            Array.isArray(t) ? (n = `(\\[)?\\[...${e}\\](\\])?`,
                            r = t.map(e => String(e)).join("/")) : (n = `\\[${e}\\]`,
                            r = String(t)),
                            i = i.replace(RegExp(n, "g"), r)
                        }
                        ),
                        i = new URL(i = i.replace(/\[\[\.\.\..+\]\]/g, ""),"http://l").pathname) : i = e,
                        i = d(i),
                        a && (i += v(a)),
                        i
                    }
                    if ("string" == typeof e)
                        return i(e);
                    {
                        let {pathname: t, ...n} = e;
                        return {
                            ...n,
                            pathname: i(t)
                        }
                    }
                }({
                    locale: a,
                    ..."string" == typeof r ? {
                        pathname: r
                    } : r,
                    pathnames: u.pathnames
                }),
                function(e, t, n, r) {
                    var a, i;
                    let o, l, {mode: c} = n.localePrefix;
                    if (void 0 !== r)
                        o = r;
                    else if (s(e)) {
                        let e = n.domains?.find(e => e.locales.includes(t))
                          , r = e?.localePrefix || c;
                        "always" === r ? o = !0 : "as-needed" === r && (o = e ? t !== e.defaultLocale : t !== n.defaultLocale)
                    }
                    return o ? (a = m(t, n.localePrefix),
                    i = e,
                    l = a,
                    /^\/(\?.*)?$/.test(i) && (i = i.slice(1)),
                    l += i) : e
                }(t, a, u, n)
            }
            function x(e) {
                return function(t, ...n) {
                    return e(g(t), ...n)
                }
            }
            return {
                config: u,
                Link: p,
                redirect: x(a.redirect),
                permanentRedirect: x(a.permanentRedirect),
                getPathname: g
            }
        }(i.X, e);
        return {
            ...g,
            Link: t,
            usePathname: function() {
                let e, t, n = (e = (0,
                a.usePathname)(),
                t = (0,
                i.X)(),
                (0,
                r.useMemo)( () => {
                    if (!e)
                        return e;
                    let n = e
                      , r = m(t, l.localePrefix);
                    if (u(r, e))
                        n = c(e, r);
                    else if ("never" !== l.localePrefix.mode && l.localePrefix.prefixes) {
                        let r = "/" + t;
                        u(r, e) && (n = c(e, r))
                    }
                    return n
                }
                , [l.localePrefix, t, e])), o = (0,
                i.X)();
                return (0,
                r.useMemo)( () => n && l.pathnames ? function(e, t, n) {
                    let r = Object.keys(n).sort(b)
                      , a = decodeURI(t);
                    for (let t of r) {
                        let r = n[t];
                        if ("string" == typeof r) {
                            if (h(r, a))
                                return t
                        } else if (h(f(r, e, t), a))
                            return t
                    }
                    return t
                }(o, n, l.pathnames) : n, [o, n])
            },
            useRouter: function() {
                let e = (0,
                a.useRouter)()
                  , t = (0,
                i.X)()
                  , n = (0,
                a.usePathname)();
                return (0,
                r.useMemo)( () => {
                    function r(e) {
                        return function(r, a) {
                            let {locale: i, ...o} = a || {}
                              , s = [p({
                                href: r,
                                locale: i || t,
                                forcePrefix: null != i || void 0
                            })];
                            Object.keys(o).length > 0 && s.push(o),
                            j(l.localeCookie, n, t, i),
                            e(...s)
                        }
                    }
                    return {
                        ...e,
                        push: r(e.push),
                        replace: r(e.replace),
                        prefetch: r(e.prefetch)
                    }
                }
                , [t, n, e])
            },
            getPathname: p
        }
    }({
        locales: (t = ["en"],
        _(l.default.env.NEXT_PUBLIC_ENABLE_KO) && t.push("ko"),
        _("true") && t.push("ja"),
        t),
        defaultLocale: "en",
        localePrefix: "as-needed",
        localeDetection: !1,
        alternateLinks: !1
    });
    var S = e.i(172089);
    e.i(231253);
    var T = e.i(259839)
      , A = e.i(358627);
    function $() {
        return (0,
        n.jsxs)("svg", {
            viewBox: "0 0 80 80",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "0.5",
            strokeLinecap: "square",
            "aria-hidden": !0,
            focusable: "false",
            children: [(0,
            n.jsx)("path", {
                d: "M71.6667 40C71.6667 57.489 57.489 71.6667 40 71.6667C22.511 71.6667 8.33333 57.489 8.33333 40C8.33333 22.511 22.511 8.33333 40 8.33333C57.489 8.33333 71.6667 22.511 71.6667 40Z"
            }), (0,
            n.jsx)("path", {
                d: "M40 71.6667C32.6362 71.6667 26.6667 57.489 26.6667 40C26.6667 22.511 32.6362 8.33333 40 8.33333C47.3637 8.33333 53.3333 22.511 53.3333 40C53.3333 57.489 47.3637 71.6667 40 71.6667Z"
            }), (0,
            n.jsx)("path", {
                d: "M71.5 40H8.5"
            })]
        })
    }
    function R() {
        return (0,
        n.jsxs)("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.5",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": !0,
            focusable: "false",
            children: [(0,
            n.jsx)("path", {
                d: "M6 6 18 18"
            }), (0,
            n.jsx)("path", {
                d: "M18 6 6 18"
            })]
        })
    }
    function q({message: e="You are viewing our website for the United States but it looks like you're in Spain", buttonLabel: t="Visit our Spain site", href: r="#", onCtaClick: a, onDismiss: i, dismissLabel: o="Dismiss", className: l}) {
        let s = [A.default.wrapper, l].filter(Boolean).join(" ");
        return (0,
        n.jsx)("aside", {
            className: s,
            role: "region",
            "aria-label": e,
            children: (0,
            n.jsxs)("article", {
                className: A.default.card,
                children: [i && (0,
                n.jsx)("button", {
                    type: "button",
                    className: A.default.close,
                    onClick: i,
                    "aria-label": o,
                    children: (0,
                    n.jsx)(R, {})
                }), (0,
                n.jsx)("span", {
                    className: A.default.icon,
                    "aria-hidden": !0,
                    children: (0,
                    n.jsx)($, {})
                }), (0,
                n.jsxs)("div", {
                    className: A.default.body,
                    children: [(0,
                    n.jsx)("p", {
                        className: `xs ${A.default.message}`,
                        children: e
                    }), (0,
                    n.jsx)(T.f, {
                        className: A.default.button,
                        href: r,
                        onClick: a,
                        children: t
                    })]
                })]
            })
        })
    }
    var W = e.i(317148);
    let B = "localeSuggestionDismissed"
      , M = "preferredLocale"
      , K = "languageSuggestionSeen";
    function I(e) {
        return document.cookie.split("; ").find(t => t.startsWith(`${e}=`))?.split("=")[1]
    }
    e.s(["LanguageSuggestion", 0, function({locales: e, current: t, entries: a}) {
        let i = L()
          , [o,l] = (0,
        r.useState)(null);
        if ((0,
        r.useEffect)( () => {
            let n;
            if (e.length < 2 || I(B) || I(M) || sessionStorage.getItem(K))
                return;
            let r = !1
              , i = async () => {
                try {
                    let n = await fetch("/api/geo", {
                        headers: {
                            accept: "application/json"
                        }
                    });
                    if (!n.ok)
                        return;
                    let {country: i} = await n.json()
                      , o = i ? w[i.toUpperCase()] ?? null : null;
                    if (r || !o || o === t || !e.includes(o))
                        return;
                    let s = a.find(e => e.language === o);
                    if (!s)
                        return;
                    sessionStorage.setItem(K, "1"),
                    l({
                        locale: o,
                        entry: s
                    })
                } catch {}
            }
              , o = () => {
                n = setTimeout(i, 1e3)
            }
            ;
            if (I(S.B) === S.H)
                return o(),
                () => {
                    r = !0,
                    n && clearTimeout(n)
                }
                ;
            let s = () => o();
            return window.addEventListener(S.z, s, {
                once: !0
            }),
            () => {
                r = !0,
                n && clearTimeout(n),
                window.removeEventListener(S.z, s)
            }
        }
        , [e, t, a]),
        !o)
            return null;
        let {locale: s, entry: c} = o
          , u = `/${s}${"/" === i ? "" : i}`;
        return (0,
        n.jsx)("section", {
            className: W.default.section,
            "aria-label": "Language suggestion",
            "data-theme": "light",
            children: (0,
            n.jsx)(q, {
                message: c.message,
                buttonLabel: c.ctaLabel,
                href: u,
                onCtaClick: () => {
                    document.cookie = `${M}=${s}; path=/; max-age=31536000; samesite=lax`,
                    l(null)
                }
                ,
                onDismiss: () => {
                    document.cookie = `${B}=1; path=/; max-age=31536000; samesite=lax`,
                    l(null)
                }
                ,
                className: W.default.banner
            })
        })
    }
    ], 281943)
}
, 937751, e => {
    "use strict";
    var t = e.i(843476)
      , n = e.i(846932)
      , r = e.i(947414)
      , a = e.i(674008)
      , i = e.i(876859)
      , o = e.i(347834)
      , l = e.i(965566);
    function s(e, t) {
        [...t].reverse().forEach(n => {
            let r = e.getVariant(n);
            r && (0,
            o.f)(e, r),
            e.variantChildren && e.variantChildren.forEach(e => {
                s(e, t)
            }
            )
        }
        )
    }
    function c() {
        let e = !1
          , t = new Set
          , n = {
            subscribe: e => (t.add(e),
            () => void t.delete(e)),
            start(n, r) {
                (0,
                l.k)(e, "controls.start() should only be called after a component has mounted. Consider calling within a useEffect hook.");
                let a = [];
                return t.forEach(e => {
                    a.push((0,
                    i.f)(e, n, {
                        transitionOverride: r
                    }))
                }
                ),
                Promise.all(a)
            },
            set: n => ((0,
            l.k)(e, "controls.set() should only be called after a component has mounted. Consider calling within a useEffect hook."),
            t.forEach(e => {
                var t, r;
                t = e,
                Array.isArray(r = n) ? s(t, r) : "string" == typeof r ? s(t, [r]) : (0,
                o.f)(t, r)
            }
            )),
            stop() {
                t.forEach(e => {
                    e.values.forEach(e => e.stop())
                }
                )
            },
            mount: () => (e = !0,
            () => {
                e = !1,
                n.stop()
            }
            )
        };
        return n
    }
    var u = e.i(618566)
      , f = e.i(271645);
    e.s(["PageTransition", 0, function({children: e}) {
        let i, o = (0,
        u.useRouter)(), l = (0,
        u.usePathname)(), s = (i = (0,
        r.f)(c),
        (0,
        a.f)(i.mount, []),
        i), d = (0,
        f.useRef)(null), h = (0,
        f.useRef)(l), m = (0,
        f.useRef)(!0);
        return (0,
        f.useEffect)( () => {
            if (m.current) {
                m.current = !1;
                return
            }
            if (l !== h.current) {
                if (h.current = l,
                "/" === l)
                    return void s.set({
                        opacity: 1,
                        y: 0
                    });
                s.set({
                    opacity: 0,
                    y: 24
                }),
                s.start({
                    opacity: 1,
                    y: 0,
                    transition: {
                        duration: 1.1,
                        ease: [.22, 1, .36, 1]
                    }
                })
            }
        }
        , [l, s]),
        (0,
        f.useEffect)( () => {
            let e = e => {
                let t;
                if (e.defaultPrevented || 0 !== e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
                    return;
                let n = e.target;
                if (!(n instanceof Element))
                    return;
                let r = n.closest("a[href]");
                if (!r || r.target && "_self" !== r.target || r.hasAttribute("download") || void 0 !== r.dataset.noTransition)
                    return;
                let a = r.getAttribute("href");
                if (!(!a || a.startsWith("#") || a.startsWith("mailto:") || a.startsWith("tel:") || a.startsWith("javascript:"))) {
                    try {
                        t = new URL(r.href,window.location.href)
                    } catch {
                        return
                    }
                    if (t.origin === window.location.origin && (t.pathname !== window.location.pathname || t.search !== window.location.search)) {
                        if ("/" === t.pathname) {
                            e.preventDefault(),
                            o.push(t.pathname + t.search + t.hash);
                            return
                        }
                        e.preventDefault(),
                        e.stopPropagation(),
                        e.stopImmediatePropagation(),
                        d.current = t.pathname + t.search + t.hash,
                        s.start({
                            opacity: 0,
                            transition: {
                                duration: .25,
                                ease: "easeOut"
                            }
                        }).then( () => {
                            if (d.current) {
                                let e = d.current;
                                d.current = null,
                                o.push(e)
                            }
                        }
                        )
                    }
                }
            }
            ;
            return document.addEventListener("click", e, !0),
            () => document.removeEventListener("click", e, !0)
        }
        , [s, o]),
        (0,
        t.jsx)(n.f.div, {
            initial: !1,
            animate: s,
            children: e
        })
    }
    ], 937751)
}
, 231253, e => {
    "use strict";
    e.i(259839),
    e.s([])
}
, 585852, e => {
    e.v({
        body: "_95T2qG_body",
        button: "_95T2qG_button",
        card: "_95T2qG_card",
        description: "_95T2qG_description",
        icon: "_95T2qG_icon",
        link: "_95T2qG_link",
        title: "_95T2qG_title",
        wrapper: "_95T2qG_wrapper"
    })
}
, 358627, e => {
    e.v({
        body: "K20gMW_body",
        button: "K20gMW_button",
        card: "K20gMW_card",
        close: "K20gMW_close",
        icon: "K20gMW_icon",
        message: "K20gMW_message",
        wrapper: "K20gMW_wrapper"
    })
}
]);
