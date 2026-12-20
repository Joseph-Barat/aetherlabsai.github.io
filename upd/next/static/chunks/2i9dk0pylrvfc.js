(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 88653, e => {
    "use strict";
    var t = e.i(843476)
      , r = e.i(271645)
      , i = e.i(231178)
      , n = e.i(947414)
      , o = e.i(674008)
      , a = e.i(821476)
      , s = e.i(772846)
      , l = r
      , u = e.i(737806);
    function d(e, t) {
        if ("function" == typeof e)
            return e(t);
        null != e && (e.current = t)
    }
    class c extends l.Component {
        getSnapshotBeforeUpdate(e) {
            let t = this.props.childRef.current;
            if ((0,
            s.f)(t) && e.isPresent && !this.props.isPresent && !1 !== this.props.pop) {
                let e = t.offsetParent
                  , r = (0,
                s.f)(e) && e.offsetWidth || 0
                  , i = (0,
                s.f)(e) && e.offsetHeight || 0
                  , n = getComputedStyle(t)
                  , o = this.props.sizeRef.current;
                o.height = parseFloat(n.height),
                o.width = parseFloat(n.width),
                o.top = t.offsetTop,
                o.left = t.offsetLeft,
                o.right = r - o.width - o.left,
                o.bottom = i - o.height - o.top,
                o.direction = n.direction
            }
            return null
        }
        componentDidUpdate() {}
        render() {
            return this.props.children
        }
    }
    function f({children: e, isPresent: i, anchorX: n, anchorY: o, root: a, pop: s}) {
        let p = (0,
        l.useId)()
          , m = (0,
        l.useRef)(null)
          , h = (0,
        l.useRef)({
            width: 0,
            height: 0,
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            direction: "ltr"
        })
          , {nonce: g} = (0,
        l.useContext)(u.f)
          , y = function(...e) {
            return r.useCallback(function(...e) {
                return t => {
                    let r = !1
                      , i = e.map(e => {
                        let i = d(e, t);
                        return r || "function" != typeof i || (r = !0),
                        i
                    }
                    );
                    if (r)
                        return () => {
                            for (let t = 0; t < i.length; t++) {
                                let r = i[t];
                                "function" == typeof r ? r() : d(e[t], null)
                            }
                        }
                }
            }(...e), e)
        }(m, e.props?.ref ?? e?.ref);
        return (0,
        l.useInsertionEffect)( () => {
            let {width: e, height: t, top: r, left: l, right: u, bottom: d, direction: c} = h.current;
            if (i || !1 === s || !m.current || !e || !t)
                return;
            let f = "rtl" === c
              , y = "left" === n ? f ? `right: ${u}` : `left: ${l}` : f ? `left: ${l}` : `right: ${u}`
              , b = "bottom" === o ? `bottom: ${d}` : `top: ${r}`;
            m.current.dataset.motionPopId = p;
            let v = document.createElement("style");
            g && (v.nonce = g);
            let x = a ?? document.head;
            return x.appendChild(v),
            v.sheet && v.sheet.insertRule(`
          [data-motion-pop-id="${p}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${t}px !important;
            ${y}px !important;
            ${b}px !important;
          }
        `),
            () => {
                m.current?.removeAttribute("data-motion-pop-id"),
                x.contains(v) && x.removeChild(v)
            }
        }
        , [i]),
        (0,
        t.jsx)(c, {
            isPresent: i,
            childRef: m,
            sizeRef: h,
            pop: s,
            children: !1 === s ? e : l.cloneElement(e, {
                ref: y
            })
        })
    }
    let p = ({children: e, initial: i, isPresent: o, onExitComplete: s, custom: l, presenceAffectsLayout: u, mode: d, anchorX: c, anchorY: p, root: h}) => {
        let g = (0,
        n.f)(m)
          , y = (0,
        r.useId)()
          , b = !0
          , v = (0,
        r.useMemo)( () => (b = !1,
        {
            id: y,
            initial: i,
            isPresent: o,
            custom: l,
            onExitComplete: e => {
                for (let t of (g.set(e, !0),
                g.values()))
                    if (!t)
                        return;
                s && s()
            }
            ,
            register: e => (g.set(e, !1),
            () => g.delete(e))
        }), [o, g, s]);
        return u && b && (v = {
            ...v
        }),
        (0,
        r.useMemo)( () => {
            g.forEach( (e, t) => g.set(t, !1))
        }
        , [o]),
        r.useEffect( () => {
            o || g.size || !s || s()
        }
        , [o]),
        e = (0,
        t.jsx)(f, {
            pop: "popLayout" === d,
            isPresent: o,
            anchorX: c,
            anchorY: p,
            root: h,
            children: e
        }),
        (0,
        t.jsx)(a.f.Provider, {
            value: v,
            children: e
        })
    }
    ;
    function m() {
        return new Map
    }
    var h = e.i(464978);
    let g = e => e.key || "";
    function y(e) {
        let t = [];
        return r.Children.forEach(e, e => {
            (0,
            r.isValidElement)(e) && t.push(e)
        }
        ),
        t
    }
    e.s(["f", 0, ({children: e, custom: a, initial: s=!0, onExitComplete: l, presenceAffectsLayout: u=!0, mode: d="sync", propagate: c=!1, anchorX: f="left", anchorY: m="top", root: b}) => {
        let[v,x] = (0,
        h.f)(c)
          , w = (0,
        r.useMemo)( () => y(e), [e])
          , C = c && !v ? [] : w.map(g)
          , _ = (0,
        r.useRef)(!0)
          , j = (0,
        r.useRef)(w)
          , S = (0,
        n.f)( () => new Map)
          , P = (0,
        r.useRef)(new Set)
          , [E,M] = (0,
        r.useState)(w)
          , [O,R] = (0,
        r.useState)(w);
        (0,
        o.f)( () => {
            _.current = !1,
            j.current = w;
            for (let e = 0; e < O.length; e++) {
                let t = g(O[e]);
                C.includes(t) ? (S.delete(t),
                P.current.delete(t)) : !0 !== S.get(t) && S.set(t, !1)
            }
        }
        , [O, C.length, C.join("-")]);
        let I = [];
        if (w !== E) {
            let e = [...w];
            for (let t = 0; t < O.length; t++) {
                let r = O[t]
                  , i = g(r);
                C.includes(i) || (e.splice(t, 0, r),
                I.push(r))
            }
            return "wait" === d && I.length && (e = I),
            R(y(e)),
            M(w),
            null
        }
        let {forceRender: $} = (0,
        r.useContext)(i.f);
        return (0,
        t.jsx)(t.Fragment, {
            children: O.map(e => {
                let r = g(e)
                  , i = (!c || !!v) && (w === O || C.includes(r));
                return (0,
                t.jsx)(p, {
                    isPresent: i,
                    initial: (!_.current || !!s) && void 0,
                    custom: a,
                    presenceAffectsLayout: u,
                    mode: d,
                    root: b,
                    onExitComplete: i ? void 0 : () => {
                        if (P.current.has(r) || !S.has(r))
                            return;
                        P.current.add(r),
                        S.set(r, !0);
                        let e = !0;
                        S.forEach(t => {
                            t || (e = !1)
                        }
                        ),
                        e && ($?.(),
                        R(j.current),
                        c && x?.(),
                        l && l())
                    }
                    ,
                    anchorX: f,
                    anchorY: m,
                    children: e
                }, r)
            }
            )
        })
    }
    ], 88653)
}
, 605500, (e, t, r) => {
    "use strict";
    e.i(247167),
    Object.defineProperty(r, "__esModule", {
        value: !0
    }),
    Object.defineProperty(r, "Image", {
        enumerable: !0,
        get: function() {
            return v
        }
    });
    let i = e.r(555682)
      , n = e.r(190809)
      , o = e.r(843476)
      , a = n._(e.r(271645))
      , s = i._(e.r(174080))
      , l = i._(e.r(325633))
      , u = e.r(908927)
      , d = e.r(65856)
      , c = e.r(49381)
      , f = i._(e.r(665933))
      , p = e.r(818581);
    function m(e, t, r, i, n, o, a) {
        let s = e?.src;
        e && e["data-loaded-src"] !== s && (e["data-loaded-src"] = s,
        ("decode"in e ? e.decode() : Promise.resolve()).catch( () => {}
        ).then( () => {
            if (e.parentElement && e.isConnected) {
                if ("empty" !== t && n(!0),
                r?.current) {
                    let t = new Event("load");
                    Object.defineProperty(t, "target", {
                        writable: !1,
                        value: e
                    });
                    let i = !1
                      , n = !1;
                    r.current({
                        ...t,
                        nativeEvent: t,
                        currentTarget: e,
                        target: e,
                        isDefaultPrevented: () => i,
                        isPropagationStopped: () => n,
                        persist: () => {}
                        ,
                        preventDefault: () => {
                            i = !0,
                            t.preventDefault()
                        }
                        ,
                        stopPropagation: () => {
                            n = !0,
                            t.stopPropagation()
                        }
                    })
                }
                i?.current && i.current(e)
            }
        }
        ))
    }
    function h(e) {
        return a.use ? {
            fetchPriority: e
        } : {
            fetchpriority: e
        }
    }
    "u" < typeof window && (globalThis.__NEXT_IMAGE_IMPORTED = !0);
    let g = "u" < typeof window ? a.useEffect : a.useLayoutEffect
      , y = (0,
    a.forwardRef)( ({src: e, srcSet: t, sizes: r, height: i, width: n, decoding: s, className: l, style: u, fetchPriority: d, placeholder: c, loading: f, unoptimized: y, fill: b, onLoadRef: v, onLoadingCompleteRef: x, setBlurComplete: w, setShowAltText: C, sizesInput: _, onLoad: j, onError: S, ...P}, E) => {
        let M = (0,
        a.useRef)(!1)
          , O = (0,
        a.useRef)(null);
        g( () => {
            let {current: e} = M
              , {current: t} = O;
            e || null === t || (S && (t.src = t.src),
            t.complete && m(t, c, v, x, w, y, _),
            M.current = !0)
        }
        , [e, c, v, x, S, y, _]);
        let R = (0,
        p.useMergedRef)(E, O);
        return (0,
        o.jsx)("img", {
            ...P,
            ...h(d),
            loading: f,
            width: n,
            height: i,
            decoding: s,
            "data-nimg": b ? "fill" : "1",
            className: l,
            style: u,
            sizes: r,
            srcSet: t,
            src: e,
            ref: R,
            onLoad: e => {
                m(e.currentTarget, c, v, x, w, y, _)
            }
            ,
            onError: e => {
                C(!0),
                "empty" !== c && w(!0),
                S && S(e)
            }
        })
    }
    );
    function b({isAppRouter: e, imgAttributes: t}) {
        let r = {
            as: "image",
            imageSrcSet: t.srcSet,
            imageSizes: t.sizes,
            crossOrigin: t.crossOrigin,
            referrerPolicy: t.referrerPolicy,
            ...h(t.fetchPriority)
        };
        return e && s.default.preload ? (s.default.preload(t.src, r),
        null) : (0,
        o.jsx)(l.default, {
            children: (0,
            o.jsx)("link", {
                rel: "preload",
                href: t.srcSet ? void 0 : t.src,
                ...r
            }, "__nimg-" + t.src + t.srcSet + t.sizes)
        })
    }
    let v = (0,
    a.forwardRef)( (e, t) => {
        let r = (0,
        a.useContext)(d.RouterContext)
          , i = (0,
        c.useImageConfig)()
          , {onLoad: n, onLoadingComplete: s} = e
          , l = (0,
        a.useRef)(n);
        (0,
        a.useEffect)( () => {
            l.current = n
        }
        , [n]);
        let p = (0,
        a.useRef)(s);
        (0,
        a.useEffect)( () => {
            p.current = s
        }
        , [s]);
        let[m,h] = (0,
        a.useState)(!1)
          , [g,v] = (0,
        a.useState)(!1)
          , {props: x, meta: w} = (0,
        u.getImgProps)(e, {
            defaultLoader: f.default,
            imgConf: i,
            blurComplete: m,
            showAltText: g
        });
        return (0,
        o.jsxs)(o.Fragment, {
            children: [(0,
            o.jsx)(y, {
                ...x,
                unoptimized: w.unoptimized,
                placeholder: w.placeholder,
                fill: w.fill,
                onLoadRef: l,
                onLoadingCompleteRef: p,
                setBlurComplete: h,
                setShowAltText: v,
                sizesInput: e.sizes,
                ref: t
            }), w.preload ? (0,
            o.jsx)(b, {
                isAppRouter: !r,
                imgAttributes: x
            }) : null]
        })
    }
    );
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
        value: !0
    }),
    Object.assign(r.default, r),
    t.exports = r.default)
}
, 49381, (e, t, r) => {
    "use strict";
    e.i(247167),
    Object.defineProperty(r, "__esModule", {
        value: !0
    }),
    Object.defineProperty(r, "useImageConfig", {
        enumerable: !0,
        get: function() {
            return s
        }
    });
    let i = e.r(271645)
      , n = e.r(987690)
      , o = e.r(918556)
      , a = {
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [32, 48, 64, 96, 128, 256, 384],
        qualities: [75],
        path: "/upd/next/image/",
        loader: "custom",
        dangerouslyAllowSVG: !0,
        unoptimized: !1
    };
    function s() {
        let e = (0,
        i.useContext)(o.ImageConfigContext);
        return (0,
        n.prepareImageConfig)(a, e)
    }
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
        value: !0
    }),
    Object.assign(r.default, r),
    t.exports = r.default)
}
, 908927, (e, t, r) => {
    "use strict";
    e.i(247167),
    Object.defineProperty(r, "__esModule", {
        value: !0
    }),
    Object.defineProperty(r, "getImgProps", {
        enumerable: !0,
        get: function() {
            return l
        }
    });
    let i = e.r(543369)
      , n = e.r(488143)
      , o = ["-moz-initial", "fill", "none", "scale-down", void 0];
    function a(e) {
        return void 0 !== e.default
    }
    function s(e) {
        return void 0 === e ? e : "number" == typeof e ? Number.isFinite(e) ? e : 0 / 0 : "string" == typeof e && /^[0-9]+$/.test(e) ? parseInt(e, 10) : 0 / 0
    }
    function l({src: e, sizes: t, unoptimized: r=!1, priority: u=!1, preload: d=!1, loading: c, className: f, quality: p, width: m, height: h, fill: g=!1, style: y, overrideSrc: b, onLoad: v, onLoadingComplete: x, placeholder: w="empty", blurDataURL: C, fetchPriority: _, decoding: j="async", layout: S, objectFit: P, objectPosition: E, lazyBoundary: M, lazyRoot: O, ...R}, I) {
        var $;
        let z, L, {imgConf: T, showAltText: W, blurComplete: A, defaultLoader: k} = I;
        if (void 0 === k)
            throw Error("images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config");
        let B = R.loader || k;
        delete R.loader,
        delete R.srcSet;
        let N = "__next_img_default"in B;
        if (N) {
            if ("custom" === T.loader)
                throw Error(`Image with src "${e}" is missing "loader" prop.
Read more: https://nextjs.org/docs/messages/next-image-missing-loader`)
        } else {
            let e = B;
            B = t => {
                let {config: r, ...i} = t;
                return e(i)
            }
        }
        if (S) {
            "fill" === S && (g = !0);
            let e = {
                intrinsic: {
                    maxWidth: "100%",
                    height: "auto"
                },
                responsive: {
                    width: "100%",
                    height: "auto"
                }
            }[S];
            e && (y = {
                ...y,
                ...e
            });
            let r = {
                responsive: "100vw",
                fill: "100vw"
            }[S];
            r && !t && (t = r)
        }
        let D = ""
          , Z = s(m)
          , F = s(h);
        if (($ = e) && "object" == typeof $ && (a($) || void 0 !== $.src)) {
            let t = a(e) ? e.default : e;
            if (!t.src)
                throw Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include src. Received ${JSON.stringify(t)}`);
            if (!t.height || !t.width)
                throw Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include height and width. Received ${JSON.stringify(t)}`);
            if (z = t.blurWidth,
            L = t.blurHeight,
            C = C || t.blurDataURL,
            D = t.src,
            !g)
                if (Z || F) {
                    if (Z && !F) {
                        let e = Z / t.width;
                        F = Math.round(t.height * e)
                    } else if (!Z && F) {
                        let e = F / t.height;
                        Z = Math.round(t.width * e)
                    }
                } else
                    Z = t.width,
                    F = t.height
        }
        let U = !u && !d && ("lazy" === c || void 0 === c);
        (!(e = "string" == typeof e ? e : D) || e.startsWith("data:") || e.startsWith("blob:")) && (r = !0,
        U = !1),
        T.unoptimized && (r = !0),
        N && !T.dangerouslyAllowSVG && e.split("?", 1)[0].endsWith(".svg") && (r = !0);
        let q = s(p)
          , G = Object.assign(g ? {
            position: "absolute",
            height: "100%",
            width: "100%",
            left: 0,
            top: 0,
            right: 0,
            bottom: 0,
            objectFit: P,
            objectPosition: E
        } : {}, W ? {} : {
            color: "transparent"
        }, y)
          , H = A || "empty" === w ? null : "blur" === w ? `url("data:image/svg+xml;charset=utf-8,${(0,
        n.getImageBlurSvg)({
            widthInt: Z,
            heightInt: F,
            blurWidth: z,
            blurHeight: L,
            blurDataURL: C || "",
            objectFit: G.objectFit
        })}")` : `url("${w}")`
          , V = o.includes(G.objectFit) ? "fill" === G.objectFit ? "100% 100%" : "cover" : G.objectFit
          , Y = H ? {
            backgroundSize: V,
            backgroundPosition: G.objectPosition || "50% 50%",
            backgroundRepeat: "no-repeat",
            backgroundImage: H
        } : {}
          , J = function({config: e, src: t, unoptimized: r, width: n, quality: o, sizes: a, loader: s}) {
            if (r) {
                if (t.startsWith("/") && !t.startsWith("//")) {
                    let e = (0,
                    i.getDeploymentId)();
                    if (t.includes("/upd/next/static/immutable") && !(0,
                    i.getAssetToken)())
                        e = void 0;
                    else if (e) {
                        let r = t.indexOf("?");
                        if (-1 !== r) {
                            let i = new URLSearchParams(t.slice(r + 1));
                            i.get("dpl") || (i.append("dpl", e),
                            t = t.slice(0, r) + "?" + i.toString())
                        } else
                            t += `?dpl=${e}`
                    }
                }
                return {
                    src: t,
                    srcSet: void 0,
                    sizes: void 0
                }
            }
            let {widths: l, kind: u} = function({deviceSizes: e, allSizes: t}, r, i) {
                if (i) {
                    let r = /(^|\s)(1?\d?\d)vw/g
                      , n = [];
                    for (let e; e = r.exec(i); )
                        n.push(parseInt(e[2]));
                    if (n.length) {
                        let r = .01 * Math.min(...n);
                        return {
                            widths: t.filter(t => t >= e[0] * r),
                            kind: "w"
                        }
                    }
                    return {
                        widths: t,
                        kind: "w"
                    }
                }
                return "number" != typeof r ? {
                    widths: e,
                    kind: "w"
                } : {
                    widths: [...new Set([r, 2 * r].map(e => t.find(t => t >= e) || t[t.length - 1]))],
                    kind: "x"
                }
            }(e, n, a)
              , d = l.length - 1;
            return {
                sizes: a || "w" !== u ? a : "100vw",
                srcSet: l.map( (r, i) => `${s({
                    config: e,
                    src: t,
                    quality: o,
                    width: r
                })} ${"w" === u ? r : i + 1}${u}`).join(", "),
                src: s({
                    config: e,
                    src: t,
                    quality: o,
                    width: l[d]
                })
            }
        }({
            config: T,
            src: e,
            unoptimized: r,
            width: Z,
            quality: q,
            sizes: t,
            loader: B
        })
          , X = U ? "lazy" : c;
        return {
            props: {
                ...R,
                loading: X,
                fetchPriority: _,
                width: Z,
                height: F,
                decoding: j,
                className: f,
                style: {
                    ...G,
                    ...Y
                },
                sizes: J.sizes,
                srcSet: J.srcSet,
                src: b || J.src
            },
            meta: {
                unoptimized: r,
                preload: d || u,
                placeholder: w,
                fill: g
            }
        }
    }
}
, 325633, (e, t, r) => {
    "use strict";
    e.i(247167),
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var i = {
        default: function() {
            return h
        },
        defaultHead: function() {
            return c
        }
    };
    for (var n in i)
        Object.defineProperty(r, n, {
            enumerable: !0,
            get: i[n]
        });
    let o = e.r(555682)
      , a = e.r(190809)
      , s = e.r(843476)
      , l = a._(e.r(271645))
      , u = o._(e.r(898879))
      , d = e.r(742732);
    function c() {
        return [(0,
        s.jsx)("meta", {
            charSet: "utf-8"
        }, "charset"), (0,
        s.jsx)("meta", {
            name: "viewport",
            content: "width=device-width"
        }, "viewport")]
    }
    function f(e, t) {
        return "string" == typeof t || "number" == typeof t ? e : t.type === l.default.Fragment ? e.concat(l.default.Children.toArray(t.props.children).reduce( (e, t) => "string" == typeof t || "number" == typeof t ? e : e.concat(t), [])) : e.concat(t)
    }
    let p = ["name", "httpEquiv", "charSet", "itemProp"];
    function m(e) {
        let t, r, i, n;
        return e.reduce(f, []).reverse().concat(c().reverse()).filter((t = new Set,
        r = new Set,
        i = new Set,
        n = {},
        e => {
            let o = !0
              , a = !1;
            if (e.key && "number" != typeof e.key && e.key.indexOf("$") > 0) {
                a = !0;
                let r = e.key.slice(e.key.indexOf("$") + 1);
                t.has(r) ? o = !1 : t.add(r)
            }
            switch (e.type) {
            case "title":
            case "base":
                r.has(e.type) ? o = !1 : r.add(e.type);
                break;
            case "meta":
                for (let t = 0, r = p.length; t < r; t++) {
                    let r = p[t];
                    if (e.props.hasOwnProperty(r))
                        if ("charSet" === r)
                            i.has(r) ? o = !1 : i.add(r);
                        else {
                            let t = e.props[r]
                              , i = n[r] || new Set;
                            ("name" !== r || !a) && i.has(t) ? o = !1 : (i.add(t),
                            n[r] = i)
                        }
                }
            }
            return o
        }
        )).reverse().map( (e, t) => {
            let r = e.key || t;
            return l.default.cloneElement(e, {
                key: r
            })
        }
        )
    }
    let h = function({children: e}) {
        let t = (0,
        l.useContext)(d.HeadManagerContext);
        return (0,
        s.jsx)(u.default, {
            reduceComponentsToState: m,
            headManager: t,
            children: e
        })
    };
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
        value: !0
    }),
    Object.assign(r.default, r),
    t.exports = r.default)
}
, 488143, (e, t, r) => {
    "use strict";
    function i({widthInt: e, heightInt: t, blurWidth: r, blurHeight: n, blurDataURL: o, objectFit: a}) {
        let s = r ? 40 * r : e
          , l = n ? 40 * n : t
          , u = s && l ? `viewBox='0 0 ${s} ${l}'` : "";
        return `%3Csvg xmlns='http://www.w3.org/2000/svg' ${u}%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='${u ? "none" : "contain" === a ? "xMidYMid" : "cover" === a ? "xMidYMid slice" : "none"}' style='filter: url(%23b);' href='${o}'/%3E%3C/svg%3E`
    }
    Object.defineProperty(r, "__esModule", {
        value: !0
    }),
    Object.defineProperty(r, "getImageBlurSvg", {
        enumerable: !0,
        get: function() {
            return i
        }
    })
}
, 918556, (e, t, r) => {
    "use strict";
    e.i(247167),
    Object.defineProperty(r, "__esModule", {
        value: !0
    }),
    Object.defineProperty(r, "ImageConfigContext", {
        enumerable: !0,
        get: function() {
            return o
        }
    });
    let i = e.r(555682)._(e.r(271645))
      , n = e.r(987690)
      , o = i.default.createContext(n.imageConfigDefault)
}
, 987690, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var i = {
        VALID_LOADERS: function() {
            return o
        },
        imageConfigDefault: function() {
            return u
        },
        prepareImageConfig: function() {
            return l
        }
    };
    for (var n in i)
        Object.defineProperty(r, n, {
            enumerable: !0,
            get: i[n]
        });
    let o = ["default", "imgix", "cloudinary", "akamai", "custom"]
      , a = {}
      , s = new WeakMap;
    function l(e, t) {
        let r = e ?? a
          , i = t ?? a
          , n = s.get(r);
        if (n) {
            let e = n.get(i);
            if (e)
                return e
        }
        let o = e || t || u
          , l = [...o.deviceSizes].sort( (e, t) => e - t)
          , d = [...o.imageSizes]
          , c = {
            deviceSizes: l,
            imageSizes: d,
            allSizes: [...l, ...d].sort( (e, t) => e - t),
            qualities: void 0 === o.qualities ? void 0 : [...o.qualities].sort( (e, t) => e - t),
            path: o.path,
            loader: o.loader,
            dangerouslyAllowSVG: o.dangerouslyAllowSVG,
            unoptimized: o.unoptimized,
            domains: o.domains,
            remotePatterns: o.remotePatterns,
            localPatterns: "u" < typeof window && void 0 !== t ? t.localPatterns : o.localPatterns,
            output: o.output
        };
        return n || (n = new WeakMap,
        s.set(r, n)),
        n.set(i, c),
        c
    }
    let u = {
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [32, 48, 64, 96, 128, 256, 384],
        path: "/upd/next/image",
        loader: "default",
        loaderFile: "",
        domains: [],
        disableStaticImages: !1,
        minimumCacheTTL: 14400,
        formats: ["image/webp"],
        maximumDiskCacheSize: void 0,
        maximumRedirects: 3,
        maximumResponseBody: 5e7,
        dangerouslyAllowLocalIP: !1,
        dangerouslyAllowSVG: !1,
        contentSecurityPolicy: "script-src 'none'; frame-src 'none'; sandbox;",
        contentDispositionType: "attachment",
        localPatterns: void 0,
        remotePatterns: [],
        qualities: [75],
        unoptimized: !1,
        customCacheHandler: !1
    }
}
, 65856, (e, t, r) => {
    "use strict";
    e.i(247167),
    Object.defineProperty(r, "__esModule", {
        value: !0
    }),
    Object.defineProperty(r, "RouterContext", {
        enumerable: !0,
        get: function() {
            return i
        }
    });
    let i = (e.r(555682)._(e.r(271645))).default.createContext(null)
}
, 898879, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }),
    Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function() {
            return s
        }
    });
    let i = e.r(271645)
      , n = "u" < typeof window
      , o = n ? () => {}
    : i.useLayoutEffect
      , a = n ? () => {}
    : i.useEffect;
    function s(e) {
        let {headManager: t, reduceComponentsToState: r} = e;
        function s() {
            if (t && t.mountedInstances) {
                let e = i.Children.toArray(Array.from(t.mountedInstances).filter(Boolean));
                t.updateHead(r(e))
            }
        }
        return n && (t?.mountedInstances?.add(e.children),
        s()),
        o( () => (t?.mountedInstances?.add(e.children),
        () => {
            t?.mountedInstances?.delete(e.children)
        }
        )),
        o( () => (t && (t._pendingUpdate = s),
        () => {
            t && (t._pendingUpdate = s)
        }
        )),
        a( () => (t && t._pendingUpdate && (t._pendingUpdate(),
        t._pendingUpdate = null),
        () => {
            t && t._pendingUpdate && (t._pendingUpdate(),
            t._pendingUpdate = null)
        }
        )),
        null
    }
}
, 917299, e => {
    "use strict";
    var t = e.i(843476)
      , r = e.i(271645)
      , i = e.i(88653)
      , n = e.i(846932)
      , o = e.i(91158);
    function a() {
        return (0,
        t.jsx)("svg", {
            viewBox: "0 0 32 32",
            width: "32",
            height: "32",
            fill: "none",
            "aria-hidden": !0,
            focusable: "false",
            children: (0,
            t.jsx)("g", {
                transform: "translate(4 4) scale(0.97921)",
                children: (0,
                t.jsx)("path", {
                    fill: "currentColor",
                    d: "M12.2549 0C19.023 0.000118478 24.5096 5.48674 24.5098 12.2549C24.5096 19.023 19.023 24.5096 12.2549 24.5098C5.48674 24.5096 0.000118481 19.023 0 12.2549C0.000118543 5.48675 5.48675 0.00011854 12.2549 0ZM12.2549 1C6.03903 1.00012 1.00012 6.03903 1 12.2549C1.00012 18.4707 6.03903 23.5096 12.2549 23.5098C18.4707 23.5096 23.5096 18.4707 23.5098 12.2549C23.5096 6.03903 18.4707 1.00012 12.2549 1ZM11.9004 7.00391C12.0957 6.80864 12.4122 6.80864 12.6074 7.00391L17.5059 11.9014C17.5473 11.9428 17.5777 11.9909 17.6016 12.041C17.605 12.0482 17.6092 12.0551 17.6123 12.0625C17.6882 12.2443 17.6537 12.4616 17.5059 12.6094L12.6074 17.5068C12.4122 17.7021 12.0957 17.7021 11.9004 17.5068C11.7051 17.3116 11.7051 16.9951 11.9004 16.7998L15.9434 12.7549H7.35547C7.07933 12.7549 6.85547 12.531 6.85547 12.2549C6.85547 11.9787 7.07933 11.7549 7.35547 11.7549H15.9434L11.9004 7.71094C11.7051 7.51568 11.7051 7.19917 11.9004 7.00391Z"
                })
            })
        })
    }
    function s() {
        return (0,
        t.jsx)("svg", {
            viewBox: "0 0 32 32",
            width: "32",
            height: "32",
            fill: "none",
            "aria-hidden": !0,
            focusable: "false",
            children: (0,
            t.jsx)("g", {
                transform: "translate(4 4) scale(0.97971)",
                children: (0,
                t.jsx)("path", {
                    fill: "currentColor",
                    d: "M12.249 0C19.0136 0.000164188 24.4969 5.48445 24.4971 12.249C24.4969 19.0136 19.0136 24.4969 12.249 24.4971C5.48445 24.4969 0.000164184 19.0136 0 12.249C0.000124085 5.48442 5.48442 0.000124089 12.249 0ZM12.249 1C6.03671 1.00012 1.00012 6.03671 1 12.249C1.00016 18.4613 6.03673 23.4969 12.249 23.4971C18.4613 23.4969 23.4969 18.4613 23.4971 12.249C23.4969 6.03673 18.4613 1.00016 12.249 1ZM16.1514 7.65625C16.2977 7.42217 16.6057 7.35092 16.8398 7.49707C17.074 7.6434 17.1453 7.95139 16.999 8.18555L10.8154 18.0791C10.733 18.211 10.5943 18.2977 10.4395 18.3125C10.2845 18.3272 10.1313 18.2683 10.0254 18.1543L6.31543 14.1592C6.12753 13.9568 6.13944 13.64 6.3418 13.4521C6.54409 13.2647 6.86006 13.2765 7.04785 13.4785L10.3135 16.9961L16.1514 7.65625Z"
                })
            })
        })
    }
    function l({placeholder: e="Your e-mailaddress", value: u, defaultValue: d, onValueChange: c, onSubmit: f, state: p="default", errorMessage: m="Invalid e-mailaddress", successMessage: h="You’re subscribed!", submitLabel: g="Subscribe", showSubmitLabel: y=!1, className: b, id: v, "aria-label": x, ...w}) {
        let C = (0,
        r.useId)()
          , _ = v ?? `field-newsletter-${C}`
          , j = `${_}-message`
          , S = void 0 !== u
          , [P,E] = (0,
        r.useState)(d ?? "")
          , M = S ? u : P
          , O = "error" === p
          , R = "success" === p
          , I = g?.trim() || "Subscribe"
          , $ = [o.default.field, O ? o.default.fieldError : "", R ? o.default.fieldSuccess : "", b].filter(Boolean).join(" ");
        return (0,
        t.jsxs)("form", {
            className: $,
            onSubmit: e => {
                e.preventDefault(),
                f?.(M)
            }
            ,
            noValidate: !0,
            "aria-live": "polite",
            children: [(0,
            t.jsxs)("div", {
                className: o.default.row,
                children: [R ? (0,
                t.jsx)("p", {
                    className: `xxs-article ${o.default.message}`,
                    children: h
                }) : (0,
                t.jsx)("input", {
                    ...w,
                    id: _,
                    type: "email",
                    autoComplete: "email",
                    "aria-label": x ?? e,
                    className: `xxs-article ${o.default.input}`,
                    placeholder: e,
                    value: M,
                    onChange: e => {
                        let t = e.target.value;
                        S || E(t),
                        c?.(t)
                    }
                    ,
                    "aria-invalid": O || void 0,
                    "aria-describedby": O ? j : void 0
                }), (0,
                t.jsxs)("button", {
                    type: "submit",
                    className: y ? o.default.submitButton : o.default.iconButton,
                    "aria-label": R ? h : y ? void 0 : I,
                    disabled: R,
                    children: [y && !R && (0,
                    t.jsx)("span", {
                        className: `xxs-article ${o.default.submitText}`,
                        children: g
                    }), (0,
                    t.jsx)("span", {
                        className: o.default.iconSlot,
                        "aria-hidden": !0,
                        children: (0,
                        t.jsx)(i.f, {
                            mode: "popLayout",
                            initial: !1,
                            children: (0,
                            t.jsx)(n.f.span, {
                                className: o.default.iconInner,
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
                                children: R ? (0,
                                t.jsx)(s, {}) : (0,
                                t.jsx)(a, {})
                            }, R ? "check" : "arrow")
                        })
                    })]
                })]
            }), O && (0,
            t.jsx)("p", {
                id: j,
                className: `micro ${o.default.errorMessage}`,
                role: "alert",
                children: m
            })]
        })
    }
    let u = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    e.s(["FooterNewsletterForm", 0, function({id: e, placeholder: i, successMessage: n, errorMessage: o, submitLabel: a, className: s}) {
        let[d,c] = (0,
        r.useState)("")
          , [f,p] = (0,
        r.useState)("default")
          , m = async e => {
            if ("success" !== f) {
                if (!u.test(e.trim()))
                    return void p("error");
                try {
                    let t = await fetch("/api/newsletter", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            email: e
                        })
                    });
                    p(t.ok ? "success" : "error")
                } catch {
                    p("error")
                }
            }
        }
        ;
        return (0,
        t.jsx)(l, {
            id: e,
            name: "email",
            required: !0,
            value: d,
            onValueChange: e => {
                c(e),
                "error" === f && p("default")
            }
            ,
            onSubmit: m,
            placeholder: i,
            successMessage: n,
            errorMessage: o,
            submitLabel: a,
            state: f,
            className: s
        })
    }
    ], 917299)
}
, 430432, e => {
    e.v({
        root: "qyHDAW_root",
        rootTertiary: "qyHDAW_rootTertiary"
    })
}
, 642257, e => {
    "use strict";
    var t = e.i(843476)
      , r = e.i(271645)
      , i = e.i(430432);
    let n = r.useLayoutEffect
      , o = (0,
    r.createContext)( () => {}
    );
    e.s(["ThemeWrapper", 0, function({colorMode: e, background: a="primary", children: s}) {
        let[l,u] = (0,
        r.useState)(null)
          , [d,c] = (0,
        r.useState)(!1)
          , f = l ?? e
          , p = (0,
        r.useCallback)(e => {
            e && c(!0),
            u(e)
        }
        , []);
        n( () => {
            if (!d)
                return;
            let e = document.documentElement;
            return e.dataset.themeTransition = "",
            () => {
                delete e.dataset.themeTransition
            }
        }
        , [d]),
        n( () => {
            let e = document.documentElement;
            e.dataset.theme = f,
            "tertiary" === a ? e.dataset.bg = "tertiary" : delete e.dataset.bg
        }
        , [f, a]);
        let m = "tertiary" === a ? `${i.default.root} ${i.default.rootTertiary}` : i.default.root;
        return (0,
        t.jsx)(o.Provider, {
            value: p,
            children: (0,
            t.jsx)("div", {
                "data-theme": f,
                "data-theme-transition": d ? "" : void 0,
                className: m,
                children: s
            })
        })
    }
    , "useThemeOverride", 0, function() {
        return (0,
        r.useContext)(o)
    }
    ])
}
, 91158, e => {
    e.v({
        errorMessage: "_vEZMW_errorMessage",
        field: "_vEZMW_field",
        fieldError: "_vEZMW_fieldError",
        fieldSuccess: "_vEZMW_fieldSuccess",
        iconButton: "_vEZMW_iconButton",
        iconInner: "_vEZMW_iconInner",
        iconSlot: "_vEZMW_iconSlot",
        input: "_vEZMW_input",
        message: "_vEZMW_message",
        row: "_vEZMW_row",
        submitButton: "_vEZMW_submitButton",
        submitText: "_vEZMW_submitText"
    })
}
, 665933, e => {
    "use strict";
    e.s(["default", 0, function({src: e, width: t, quality: r}) {
        if (!e.startsWith("https://cdn.sanity.io"))
            return e;
        let i = new URL(e)
          , n = Number(i.searchParams.get("w"))
          , o = Number(i.searchParams.get("h"));
        return i.searchParams.set("w", String(t)),
        n > 0 && o > 0 && i.searchParams.set("h", String(Math.round(o / n * t))),
        i.searchParams.set("q", String(r ?? 75)),
        i.searchParams.has("auto") || i.searchParams.set("auto", "format"),
        i.toString()
    }
    ])
}
]);
