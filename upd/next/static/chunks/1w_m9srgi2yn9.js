(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 175696, t => {
    "use strict";
    var e = t.i(861745)
      , i = t.i(843476);
    t.s(["default", 0, function({locale: t, ...s}) {
        if (!t)
            throw Error(void 0);
        return (0,
        i.jsx)(e.R, {
            locale: t,
            ...s
        })
    }
    ])
}
, 808341, (t, e, i) => {
    "use strict";
    Object.defineProperty(i, "__esModule", {
        value: !0
    });
    var s = {
        cancelIdleCallback: function() {
            return r
        },
        requestIdleCallback: function() {
            return n
        }
    };
    for (var o in s)
        Object.defineProperty(i, o, {
            enumerable: !0,
            get: s[o]
        });
    let n = "u" > typeof self && self.requestIdleCallback && self.requestIdleCallback.bind(window) || function(t) {
        let e = Date.now();
        return self.setTimeout(function() {
            t({
                didTimeout: !1,
                timeRemaining: function() {
                    return Math.max(0, 50 - (Date.now() - e))
                }
            })
        }, 1)
    }
      , r = "u" > typeof self && self.cancelIdleCallback && self.cancelIdleCallback.bind(window) || function(t) {
        return clearTimeout(t)
    }
    ;
    ("function" == typeof i.default || "object" == typeof i.default && null !== i.default) && void 0 === i.default.__esModule && (Object.defineProperty(i.default, "__esModule", {
        value: !0
    }),
    Object.assign(i.default, i),
    e.exports = i.default)
}
, 479520, (t, e, i) => {
    "use strict";
    Object.defineProperty(i, "__esModule", {
        value: !0
    });
    var s = {
        default: function() {
            return y
        },
        handleClientScriptLoad: function() {
            return g
        },
        initScriptLoader: function() {
            return w
        }
    };
    for (var o in s)
        Object.defineProperty(i, o, {
            enumerable: !0,
            get: s[o]
        });
    let n = t.r(555682)
      , r = t.r(190809)
      , l = t.r(843476)
      , a = n._(t.r(174080))
      , h = r._(t.r(271645))
      , c = t.r(742732)
      , d = t.r(922737)
      , u = t.r(808341)
      , p = t.r(519083)
      , m = new Map
      , f = new Set
      , v = t => {
        let {src: e, id: i, onLoad: s= () => {}
        , onReady: o=null, dangerouslySetInnerHTML: n, children: r="", strategy: l="afterInteractive", onError: h, stylesheets: c} = t
          , u = i || e;
        if (u && f.has(u))
            return;
        if (m.has(e)) {
            f.add(u),
            m.get(e).then(s, h);
            return
        }
        let p = () => {
            o && o(),
            f.add(u)
        }
          , v = document.createElement("script")
          , g = new Promise( (t, e) => {
            v.addEventListener("load", function(e) {
                t(),
                s && s.call(this, e),
                p()
            }),
            v.addEventListener("error", function(t) {
                e(t)
            })
        }
        ).catch(function(t) {
            h && h(t)
        });
        n ? (v.innerHTML = n.__html || "",
        p()) : r ? (v.textContent = "string" == typeof r ? r : Array.isArray(r) ? r.join("") : "",
        p()) : e && (v.src = e,
        m.set(e, g)),
        (0,
        d.setAttributesFromProps)(v, t),
        "worker" === l && v.setAttribute("type", "text/partytown"),
        v.setAttribute("data-nscript", l),
        c && (t => {
            if (a.default.preinit)
                return t.forEach(t => {
                    a.default.preinit(t, {
                        as: "style"
                    })
                }
                );
            if ("u" > typeof window) {
                let e = document.head;
                t.forEach(t => {
                    let i = document.createElement("link");
                    i.type = "text/css",
                    i.rel = "stylesheet",
                    i.href = t,
                    e.appendChild(i)
                }
                )
            }
        }
        )(c),
        document.body.appendChild(v)
    }
    ;
    function g(t) {
        let {strategy: e="afterInteractive"} = t;
        "lazyOnload" === e ? window.addEventListener("load", () => {
            (0,
            u.requestIdleCallback)( () => v(t))
        }
        ) : v(t)
    }
    function w(t) {
        t.forEach(g),
        [...document.querySelectorAll('[data-nscript="beforeInteractive"]'), ...document.querySelectorAll('[data-nscript="beforePageRender"]')].forEach(t => {
            let e = t.id || t.getAttribute("src");
            f.add(e)
        }
        )
    }
    function S(t) {
        let {id: e, src: i="", onLoad: s= () => {}
        , onReady: o=null, strategy: n="afterInteractive", onError: r, stylesheets: d, ...m} = t
          , {updateScripts: g, scripts: w, getIsSsr: S, appDir: y, nonce: E} = (0,
        h.useContext)(c.HeadManagerContext);
        E = m.nonce || E;
        let _ = (0,
        h.useRef)(!1);
        (0,
        h.useEffect)( () => {
            let t = e || i;
            _.current || (o && t && f.has(t) && o(),
            _.current = !0)
        }
        , [o, e, i]);
        let b = (0,
        h.useRef)(!1);
        if ((0,
        h.useEffect)( () => {
            if (!b.current) {
                if ("afterInteractive" === n)
                    v(t);
                else
                    "lazyOnload" === n && ("complete" === document.readyState ? (0,
                    u.requestIdleCallback)( () => v(t)) : window.addEventListener("load", () => {
                        (0,
                        u.requestIdleCallback)( () => v(t))
                    }
                    ));
                b.current = !0
            }
        }
        , [t, n]),
        ("beforeInteractive" === n || "worker" === n) && (g ? (w[n] = (w[n] || []).concat([{
            id: e,
            src: i,
            onLoad: s,
            onReady: o,
            onError: r,
            ...m,
            nonce: E
        }]),
        g(w)) : S && S() ? f.add(e || i) : S && !S() && v({
            ...t,
            nonce: E
        })),
        y) {
            if (d && d.forEach(t => {
                a.default.preinit(t, {
                    as: "style"
                })
            }
            ),
            "beforeInteractive" === n)
                if (!i)
                    return m.dangerouslySetInnerHTML && (m.children = m.dangerouslySetInnerHTML.__html,
                    delete m.dangerouslySetInnerHTML),
                    (0,
                    l.jsx)("script", {
                        nonce: E,
                        dangerouslySetInnerHTML: {
                            __html: `(self.__next_s=self.__next_s||[]).push(${(0,
                            p.htmlEscapeJsonString)(JSON.stringify([0, {
                                ...m,
                                id: e
                            }]))})`
                        }
                    });
                else
                    return a.default.preload(i, m.integrity ? {
                        as: "script",
                        integrity: m.integrity,
                        nonce: E,
                        crossOrigin: m.crossOrigin
                    } : {
                        as: "script",
                        nonce: E,
                        crossOrigin: m.crossOrigin
                    }),
                    (0,
                    l.jsx)("script", {
                        nonce: E,
                        dangerouslySetInnerHTML: {
                            __html: `(self.__next_s=self.__next_s||[]).push(${(0,
                            p.htmlEscapeJsonString)(JSON.stringify([i, {
                                ...m,
                                id: e
                            }]))})`
                        }
                    });
            "afterInteractive" === n && i && a.default.preload(i, m.integrity ? {
                as: "script",
                integrity: m.integrity,
                nonce: E,
                crossOrigin: m.crossOrigin
            } : {
                as: "script",
                nonce: E,
                crossOrigin: m.crossOrigin
            })
        }
        return null
    }
    Object.defineProperty(S, "__nextScript", {
        value: !0
    });
    let y = S;
    ("function" == typeof i.default || "object" == typeof i.default && null !== i.default) && void 0 === i.default.__esModule && (Object.defineProperty(i.default, "__esModule", {
        value: !0
    }),
    Object.assign(i.default, i),
    e.exports = i.default)
}
, 519083, (t, e, i) => {
    "use strict";
    Object.defineProperty(i, "__esModule", {
        value: !0
    });
    var s = {
        ESCAPE_REGEX: function() {
            return r
        },
        htmlEscapeAttributeString: function() {
            return c
        },
        htmlEscapeJsonString: function() {
            return h
        }
    };
    for (var o in s)
        Object.defineProperty(i, o, {
            enumerable: !0,
            get: s[o]
        });
    let n = {
        "&": "\\u0026",
        ">": "\\u003e",
        "<": "\\u003c",
        "\u2028": "\\u2028",
        "\u2029": "\\u2029"
    }
      , r = /[&><\u2028\u2029]/g
      , l = {
        "&": "&amp;",
        '"': "&quot;",
        "'": "&#39;",
        "<": "&lt;",
        ">": "&gt;"
    }
      , a = /[&"'<>]/g;
    function h(t) {
        return t.replace(r, t => n[t])
    }
    function c(t) {
        return t.replace(a, t => l[t])
    }
}
, 618566, (t, e, i) => {
    e.exports = t.r(976562)
}
, 438422, t => {
    "use strict";
    var e = t.i(271645)
      , i = t.i(172089);
    let s = "__googleAnalyticsInitialized";
    function o(t) {
        let e = window;
        if (e[s])
            return;
        e[s] = !0,
        e.dataLayer = e.dataLayer || [],
        e.gtag = function() {
            e.dataLayer.push(arguments)
        }
        ,
        e.gtag("js", new Date),
        e.gtag("config", t);
        let i = document.createElement("script");
        i.async = !0,
        i.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(t)}`,
        document.body.appendChild(i)
    }
    t.s(["GoogleAnalytics", 0, function({measurementId: t}) {
        return (0,
        e.useEffect)( () => {
            if (!t)
                return;
            if (!("u" < typeof document) && document.cookie.split("; ").some(t => t === `${i.B}=${i.H}`))
                return void o(t);
            let e = () => o(t);
            return window.addEventListener(i.z, e),
            () => window.removeEventListener(i.z, e)
        }
        , [t]),
        null
    }
    ])
}
, 648573, t => {
    "use strict";
    var e = t.i(271645)
      , i = t.i(172089);
    let s = "hs-script-loader"
      , o = "__hubSpotTrackingInitialized";
    function n(t) {
        let e = window;
        if (e[o] || document.getElementById(s))
            return;
        e[o] = !0;
        let i = document.createElement("script");
        i.id = s,
        i.type = "text/javascript",
        i.async = !0,
        i.defer = !0,
        i.src = `https://js.hs-scripts.com/${t}.js`,
        document.body.appendChild(i)
    }
    t.s(["HubSpotTracking", 0, function({portalId: t}) {
        return (0,
        e.useEffect)( () => {
            if (!t)
                return;
            if (!("u" < typeof document) && document.cookie.split("; ").some(t => t === `${i.B}=${i.H}`))
                return void n(t);
            let e = () => n(t);
            return window.addEventListener(i.z, e),
            () => window.removeEventListener(i.z, e)
        }
        , [t]),
        null
    }
    ])
}
, 19640, t => {
    "use strict";
    var e = t.i(271645)
      , i = t.i(172089);
    let s = "9344538"
      , o = "__linkedInInsightInitialized";
    function n() {
        let t = window;
        if (t[o])
            return;
        if (t[o] = !0,
        t._linkedin_partner_id = s,
        t._linkedin_data_partner_ids = t._linkedin_data_partner_ids || [],
        t._linkedin_data_partner_ids.push(s),
        !t.lintrk) {
            let e = (t, i) => {
                e.q.push([t, i])
            }
            ;
            e.q = [],
            t.lintrk = e
        }
        let e = document.createElement("script");
        e.type = "text/javascript",
        e.async = !0,
        e.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
        let i = document.getElementsByTagName("script")[0];
        i?.parentNode?.insertBefore(e, i)
    }
    t.s(["LinkedInInsight", 0, function() {
        return (0,
        e.useEffect)( () => {
            if (!("u" < typeof document) && document.cookie.split("; ").some(t => t === `${i.B}=${i.H}`))
                return void n();
            let t = () => n();
            return window.addEventListener(i.z, t),
            () => window.removeEventListener(i.z, t)
        }
        , []),
        null
    }
    ])
}
, 203296, t => {
    "use strict";
    function e(t, e, i) {
        return Math.max(t, Math.min(e, i))
    }
    var i = class {
        isRunning = !1;
        value = 0;
        from = 0;
        to = 0;
        currentTime = 0;
        lerp;
        duration;
        easing;
        onUpdate;
        advance(t) {
            if (!this.isRunning)
                return;
            let i = !1;
            if (this.duration && this.easing) {
                this.currentTime += t;
                let s = e(0, this.currentTime / this.duration, 1)
                  , o = (i = s >= 1) ? 1 : this.easing(s);
                this.value = this.from + (this.to - this.from) * o
            } else if (this.lerp) {
                var s, o, n, r;
                this.value = (s = this.value,
                o = this.to,
                n = 60 * this.lerp,
                (1 - (r = 1 - Math.exp(-n * t))) * s + r * o),
                Math.round(this.value) === this.to && (this.value = this.to,
                i = !0)
            } else
                this.value = this.to,
                i = !0;
            i && this.stop(),
            this.onUpdate?.(this.value, i)
        }
        stop() {
            this.isRunning = !1
        }
        fromTo(t, e, {lerp: i, duration: s, easing: o, onStart: n, onUpdate: r}) {
            this.from = this.value = t,
            this.to = e,
            this.lerp = i,
            this.duration = s,
            this.easing = o,
            this.currentTime = 0,
            this.isRunning = !0,
            n?.(),
            this.onUpdate = r
        }
    }
      , s = class {
        constructor(t, e, {autoResize: i=!0, debounce: s=250}={}) {
            if (this.wrapper = t,
            this.content = e,
            i) {
                var o;
                let t;
                this.debouncedResize = (o = this.resize,
                function(...e) {
                    let i = this;
                    clearTimeout(t),
                    t = setTimeout( () => {
                        t = void 0,
                        o.apply(i, e)
                    }
                    , s)
                }
                ),
                this.wrapper instanceof Window ? window.addEventListener("resize", this.debouncedResize, !1) : (this.wrapperResizeObserver = new ResizeObserver(this.debouncedResize),
                this.wrapperResizeObserver.observe(this.wrapper)),
                this.contentResizeObserver = new ResizeObserver(this.debouncedResize),
                this.contentResizeObserver.observe(this.content)
            }
            this.resize()
        }
        width = 0;
        height = 0;
        scrollHeight = 0;
        scrollWidth = 0;
        debouncedResize;
        wrapperResizeObserver;
        contentResizeObserver;
        destroy() {
            this.wrapperResizeObserver?.disconnect(),
            this.contentResizeObserver?.disconnect(),
            this.wrapper === window && this.debouncedResize && window.removeEventListener("resize", this.debouncedResize, !1)
        }
        resize = () => {
            this.onWrapperResize(),
            this.onContentResize()
        }
        ;
        onWrapperResize = () => {
            this.wrapper instanceof Window ? (this.width = window.innerWidth,
            this.height = window.innerHeight) : (this.width = this.wrapper.clientWidth,
            this.height = this.wrapper.clientHeight)
        }
        ;
        onContentResize = () => {
            this.wrapper instanceof Window ? (this.scrollHeight = this.content.scrollHeight,
            this.scrollWidth = this.content.scrollWidth) : (this.scrollHeight = this.wrapper.scrollHeight,
            this.scrollWidth = this.wrapper.scrollWidth)
        }
        ;
        get limit() {
            return {
                x: this.scrollWidth - this.width,
                y: this.scrollHeight - this.height
            }
        }
    }
      , o = class {
        events = {};
        emit(t, ...e) {
            let i = this.events[t] || [];
            for (let t = 0, s = i.length; t < s; t++)
                i[t]?.(...e)
        }
        on(t, e) {
            return this.events[t]?.push(e) || (this.events[t] = [e]),
            () => {
                this.events[t] = this.events[t]?.filter(t => e !== t)
            }
        }
        off(t, e) {
            this.events[t] = this.events[t]?.filter(t => e !== t)
        }
        destroy() {
            this.events = {}
        }
    }
      , n = 100 / 6
      , r = {
        passive: !1
    }
      , l = class {
        constructor(t, e={
            wheelMultiplier: 1,
            touchMultiplier: 1
        }) {
            this.element = t,
            this.options = e,
            window.addEventListener("resize", this.onWindowResize, !1),
            this.onWindowResize(),
            this.element.addEventListener("wheel", this.onWheel, r),
            this.element.addEventListener("touchstart", this.onTouchStart, r),
            this.element.addEventListener("touchmove", this.onTouchMove, r),
            this.element.addEventListener("touchend", this.onTouchEnd, r)
        }
        touchStart = {
            x: 0,
            y: 0
        };
        lastDelta = {
            x: 0,
            y: 0
        };
        window = {
            width: 0,
            height: 0
        };
        emitter = new o;
        on(t, e) {
            return this.emitter.on(t, e)
        }
        destroy() {
            this.emitter.destroy(),
            window.removeEventListener("resize", this.onWindowResize, !1),
            this.element.removeEventListener("wheel", this.onWheel, r),
            this.element.removeEventListener("touchstart", this.onTouchStart, r),
            this.element.removeEventListener("touchmove", this.onTouchMove, r),
            this.element.removeEventListener("touchend", this.onTouchEnd, r)
        }
        onTouchStart = t => {
            let {clientX: e, clientY: i} = t.targetTouches ? t.targetTouches[0] : t;
            this.touchStart.x = e,
            this.touchStart.y = i,
            this.lastDelta = {
                x: 0,
                y: 0
            },
            this.emitter.emit("scroll", {
                deltaX: 0,
                deltaY: 0,
                event: t
            })
        }
        ;
        onTouchMove = t => {
            let {clientX: e, clientY: i} = t.targetTouches ? t.targetTouches[0] : t
              , s = -(e - this.touchStart.x) * this.options.touchMultiplier
              , o = -(i - this.touchStart.y) * this.options.touchMultiplier;
            this.touchStart.x = e,
            this.touchStart.y = i,
            this.lastDelta = {
                x: s,
                y: o
            },
            this.emitter.emit("scroll", {
                deltaX: s,
                deltaY: o,
                event: t
            })
        }
        ;
        onTouchEnd = t => {
            this.emitter.emit("scroll", {
                deltaX: this.lastDelta.x,
                deltaY: this.lastDelta.y,
                event: t
            })
        }
        ;
        onWheel = t => {
            let {deltaX: e, deltaY: i, deltaMode: s} = t
              , o = 1 === s ? n : 2 === s ? this.window.width : 1
              , r = 1 === s ? n : 2 === s ? this.window.height : 1;
            e *= o,
            i *= r,
            e *= this.options.wheelMultiplier,
            i *= this.options.wheelMultiplier,
            this.emitter.emit("scroll", {
                deltaX: e,
                deltaY: i,
                event: t
            })
        }
        ;
        onWindowResize = () => {
            this.window = {
                width: window.innerWidth,
                height: window.innerHeight
            }
        }
    }
      , a = t => Math.min(1, 1.001 - Math.pow(2, -10 * t))
      , h = class {
        _isScrolling = !1;
        _isStopped = !1;
        _isLocked = !1;
        _preventNextNativeScrollEvent = !1;
        _resetVelocityTimeout = null;
        __rafID = null;
        isTouching;
        time = 0;
        userData = {};
        lastVelocity = 0;
        velocity = 0;
        direction = 0;
        options;
        targetScroll;
        animatedScroll;
        animate = new i;
        emitter = new o;
        dimensions;
        virtualScroll;
        constructor({wrapper: t=window, content: e=document.documentElement, eventsTarget: i=t, smoothWheel: o=!0, syncTouch: n=!1, syncTouchLerp: r=.075, touchInertiaExponent: h=1.7, duration: c, easing: d, lerp: u=.1, infinite: p=!1, orientation: m="vertical", gestureOrientation: f="horizontal" === m ? "both" : "vertical", touchMultiplier: v=1, wheelMultiplier: g=1, autoResize: w=!0, prevent: S, virtualScroll: y, overscroll: E=!0, autoRaf: _=!1, anchors: b=!1, autoToggle: T=!1, allowNestedScroll: z=!1, __experimental__naiveDimensions: L=!1}={}) {
            window.lenisVersion = "1.3.14",
            t && t !== document.documentElement || (t = window),
            "number" == typeof c && "function" != typeof d ? d = a : "function" == typeof d && "number" != typeof c && (c = 1),
            this.options = {
                wrapper: t,
                content: e,
                eventsTarget: i,
                smoothWheel: o,
                syncTouch: n,
                syncTouchLerp: r,
                touchInertiaExponent: h,
                duration: c,
                easing: d,
                lerp: u,
                infinite: p,
                gestureOrientation: f,
                orientation: m,
                touchMultiplier: v,
                wheelMultiplier: g,
                autoResize: w,
                prevent: S,
                virtualScroll: y,
                overscroll: E,
                autoRaf: _,
                anchors: b,
                autoToggle: T,
                allowNestedScroll: z,
                __experimental__naiveDimensions: L
            },
            this.dimensions = new s(t,e,{
                autoResize: w
            }),
            this.updateClassName(),
            this.targetScroll = this.animatedScroll = this.actualScroll,
            this.options.wrapper.addEventListener("scroll", this.onNativeScroll, !1),
            this.options.wrapper.addEventListener("scrollend", this.onScrollEnd, {
                capture: !0
            }),
            this.options.anchors && this.options.wrapper === window && this.options.wrapper.addEventListener("click", this.onClick, !1),
            this.options.wrapper.addEventListener("pointerdown", this.onPointerDown, !1),
            this.virtualScroll = new l(i,{
                touchMultiplier: v,
                wheelMultiplier: g
            }),
            this.virtualScroll.on("scroll", this.onVirtualScroll),
            this.options.autoToggle && this.rootElement.addEventListener("transitionend", this.onTransitionEnd, {
                passive: !0
            }),
            this.options.autoRaf && (this.__rafID = requestAnimationFrame(this.raf))
        }
        destroy() {
            this.emitter.destroy(),
            this.options.wrapper.removeEventListener("scroll", this.onNativeScroll, !1),
            this.options.wrapper.removeEventListener("scrollend", this.onScrollEnd, {
                capture: !0
            }),
            this.options.wrapper.removeEventListener("pointerdown", this.onPointerDown, !1),
            this.options.anchors && this.options.wrapper === window && this.options.wrapper.removeEventListener("click", this.onClick, !1),
            this.virtualScroll.destroy(),
            this.dimensions.destroy(),
            this.cleanUpClassName(),
            this.__rafID && cancelAnimationFrame(this.__rafID)
        }
        on(t, e) {
            return this.emitter.on(t, e)
        }
        off(t, e) {
            return this.emitter.off(t, e)
        }
        onScrollEnd = t => {
            t instanceof CustomEvent || "smooth" !== this.isScrolling && !1 !== this.isScrolling || t.stopPropagation()
        }
        ;
        dispatchScrollendEvent = () => {
            this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{
                bubbles: this.options.wrapper === window,
                detail: {
                    lenisScrollEnd: !0
                }
            }))
        }
        ;
        onTransitionEnd = t => {
            if (t.propertyName.includes("overflow")) {
                let t = this.isHorizontal ? "overflow-x" : "overflow-y";
                ["hidden", "clip"].includes(getComputedStyle(this.rootElement)[t]) ? this.internalStop() : this.internalStart()
            }
        }
        ;
        setScroll(t) {
            this.isHorizontal ? this.options.wrapper.scrollTo({
                left: t,
                behavior: "instant"
            }) : this.options.wrapper.scrollTo({
                top: t,
                behavior: "instant"
            })
        }
        onClick = t => {
            let e = t.composedPath().find(t => t instanceof HTMLAnchorElement && t.getAttribute("href")?.includes("#"));
            if (e) {
                let t = e.getAttribute("href");
                if (t) {
                    let e = "object" == typeof this.options.anchors && this.options.anchors ? this.options.anchors : void 0
                      , i = `#${t.split("#")[1]}`;
                    this.scrollTo(i, e)
                }
            }
        }
        ;
        onPointerDown = t => {
            1 === t.button && this.reset()
        }
        ;
        onVirtualScroll = t => {
            if ("function" == typeof this.options.virtualScroll && !1 === this.options.virtualScroll(t))
                return;
            let {deltaX: e, deltaY: i, event: s} = t;
            if (this.emitter.emit("virtual-scroll", {
                deltaX: e,
                deltaY: i,
                event: s
            }),
            s.ctrlKey || s.lenisStopPropagation)
                return;
            let o = s.type.includes("touch")
              , n = s.type.includes("wheel");
            this.isTouching = "touchstart" === s.type || "touchmove" === s.type;
            let r = 0 === e && 0 === i;
            if (this.options.syncTouch && o && "touchstart" === s.type && r && !this.isStopped && !this.isLocked)
                return void this.reset();
            let l = "vertical" === this.options.gestureOrientation && 0 === i || "horizontal" === this.options.gestureOrientation && 0 === e;
            if (r || l)
                return;
            let a = s.composedPath();
            a = a.slice(0, a.indexOf(this.rootElement));
            let h = this.options.prevent;
            if (a.find(t => t instanceof HTMLElement && ("function" == typeof h && h?.(t) || t.hasAttribute?.("data-lenis-prevent") || o && t.hasAttribute?.("data-lenis-prevent-touch") || n && t.hasAttribute?.("data-lenis-prevent-wheel") || this.options.allowNestedScroll && this.checkNestedScroll(t, {
                deltaX: e,
                deltaY: i
            }))))
                return;
            if (this.isStopped || this.isLocked) {
                s.cancelable && s.preventDefault();
                return
            }
            if (!(this.options.syncTouch && o || this.options.smoothWheel && n)) {
                this.isScrolling = "native",
                this.animate.stop(),
                s.lenisStopPropagation = !0;
                return
            }
            let c = i;
            "both" === this.options.gestureOrientation ? c = Math.abs(i) > Math.abs(e) ? i : e : "horizontal" === this.options.gestureOrientation && (c = e),
            (!this.options.overscroll || this.options.infinite || this.options.wrapper !== window && this.limit > 0 && (this.animatedScroll > 0 && this.animatedScroll < this.limit || 0 === this.animatedScroll && i > 0 || this.animatedScroll === this.limit && i < 0)) && (s.lenisStopPropagation = !0),
            s.cancelable && s.preventDefault();
            let d = o && this.options.syncTouch
              , u = o && "touchend" === s.type;
            u && (c = Math.sign(this.velocity) * Math.pow(Math.abs(this.velocity), this.options.touchInertiaExponent)),
            this.scrollTo(this.targetScroll + c, {
                programmatic: !1,
                ...d ? {
                    lerp: u ? this.options.syncTouchLerp : 1
                } : {
                    lerp: this.options.lerp,
                    duration: this.options.duration,
                    easing: this.options.easing
                }
            })
        }
        ;
        resize() {
            this.dimensions.resize(),
            this.animatedScroll = this.targetScroll = this.actualScroll,
            this.emit()
        }
        emit() {
            this.emitter.emit("scroll", this)
        }
        onNativeScroll = () => {
            if (null !== this._resetVelocityTimeout && (clearTimeout(this._resetVelocityTimeout),
            this._resetVelocityTimeout = null),
            this._preventNextNativeScrollEvent) {
                this._preventNextNativeScrollEvent = !1;
                return
            }
            if (!1 === this.isScrolling || "native" === this.isScrolling) {
                let t = this.animatedScroll;
                this.animatedScroll = this.targetScroll = this.actualScroll,
                this.lastVelocity = this.velocity,
                this.velocity = this.animatedScroll - t,
                this.direction = Math.sign(this.animatedScroll - t),
                this.isStopped || (this.isScrolling = "native"),
                this.emit(),
                0 !== this.velocity && (this._resetVelocityTimeout = setTimeout( () => {
                    this.lastVelocity = this.velocity,
                    this.velocity = 0,
                    this.isScrolling = !1,
                    this.emit()
                }
                , 400))
            }
        }
        ;
        reset() {
            this.isLocked = !1,
            this.isScrolling = !1,
            this.animatedScroll = this.targetScroll = this.actualScroll,
            this.lastVelocity = this.velocity = 0,
            this.animate.stop()
        }
        start() {
            if (this.isStopped) {
                if (this.options.autoToggle)
                    return void this.rootElement.style.removeProperty("overflow");
                this.internalStart()
            }
        }
        internalStart() {
            this.isStopped && (this.reset(),
            this.isStopped = !1,
            this.emit())
        }
        stop() {
            if (!this.isStopped) {
                if (this.options.autoToggle)
                    return void this.rootElement.style.setProperty("overflow", "clip");
                this.internalStop()
            }
        }
        internalStop() {
            this.isStopped || (this.reset(),
            this.isStopped = !0,
            this.emit())
        }
        raf = t => {
            let e = t - (this.time || t);
            this.time = t,
            this.animate.advance(.001 * e),
            this.options.autoRaf && (this.__rafID = requestAnimationFrame(this.raf))
        }
        ;
        scrollTo(t, {offset: i=0, immediate: s=!1, lock: o=!1, duration: n=this.options.duration, easing: r=this.options.easing, lerp: l=this.options.lerp, onStart: h, onComplete: c, force: d=!1, programmatic: u=!0, userData: p}={}) {
            if (!this.isStopped && !this.isLocked || d) {
                if ("string" == typeof t && ["top", "left", "start", "#"].includes(t))
                    t = 0;
                else if ("string" == typeof t && ["bottom", "right", "end"].includes(t))
                    t = this.limit;
                else {
                    let e;
                    if ("string" == typeof t ? (e = document.querySelector(t)) || ("#top" === t ? t = 0 : console.warn("Lenis: Target not found", t)) : t instanceof HTMLElement && t?.nodeType && (e = t),
                    e) {
                        if (this.options.wrapper !== window) {
                            let t = this.rootElement.getBoundingClientRect();
                            i -= this.isHorizontal ? t.left : t.top
                        }
                        let s = e.getBoundingClientRect();
                        t = (this.isHorizontal ? s.left : s.top) + this.animatedScroll
                    }
                }
                if ("number" == typeof t) {
                    if (t += i,
                    t = Math.round(t),
                    this.options.infinite) {
                        if (u) {
                            this.targetScroll = this.animatedScroll = this.scroll;
                            let e = t - this.animatedScroll;
                            e > this.limit / 2 ? t -= this.limit : e < -this.limit / 2 && (t += this.limit)
                        }
                    } else
                        t = e(0, t, this.limit);
                    if (t === this.targetScroll) {
                        h?.(this),
                        c?.(this);
                        return
                    }
                    if (this.userData = p ?? {},
                    s) {
                        this.animatedScroll = this.targetScroll = t,
                        this.setScroll(this.scroll),
                        this.reset(),
                        this.preventNextNativeScrollEvent(),
                        this.emit(),
                        c?.(this),
                        this.userData = {},
                        requestAnimationFrame( () => {
                            this.dispatchScrollendEvent()
                        }
                        );
                        return
                    }
                    u || (this.targetScroll = t),
                    "number" == typeof n && "function" != typeof r ? r = a : "function" == typeof r && "number" != typeof n && (n = 1),
                    this.animate.fromTo(this.animatedScroll, t, {
                        duration: n,
                        easing: r,
                        lerp: l,
                        onStart: () => {
                            o && (this.isLocked = !0),
                            this.isScrolling = "smooth",
                            h?.(this)
                        }
                        ,
                        onUpdate: (t, e) => {
                            this.isScrolling = "smooth",
                            this.lastVelocity = this.velocity,
                            this.velocity = t - this.animatedScroll,
                            this.direction = Math.sign(this.velocity),
                            this.animatedScroll = t,
                            this.setScroll(this.scroll),
                            u && (this.targetScroll = t),
                            e || this.emit(),
                            e && (this.reset(),
                            this.emit(),
                            c?.(this),
                            this.userData = {},
                            requestAnimationFrame( () => {
                                this.dispatchScrollendEvent()
                            }
                            ),
                            this.preventNextNativeScrollEvent())
                        }
                    })
                }
            }
        }
        preventNextNativeScrollEvent() {
            this._preventNextNativeScrollEvent = !0,
            requestAnimationFrame( () => {
                this._preventNextNativeScrollEvent = !1
            }
            )
        }
        checkNestedScroll(t, {deltaX: e, deltaY: i}) {
            let s, o, n, r, l, a, h, c, d, u, p, m, f, v, g = Date.now(), w = t._lenis ??= {}, S = this.options.gestureOrientation;
            if (g - (w.time ?? 0) > 2e3) {
                w.time = Date.now();
                let e = window.getComputedStyle(t);
                w.computedStyle = e;
                let i = e.overflowX
                  , d = e.overflowY;
                if (s = ["auto", "overlay", "scroll"].includes(i),
                o = ["auto", "overlay", "scroll"].includes(d),
                w.hasOverflowX = s,
                w.hasOverflowY = o,
                !s && !o || "vertical" === S && !o || "horizontal" === S && !s)
                    return !1;
                l = t.scrollWidth,
                a = t.scrollHeight,
                h = t.clientWidth,
                c = t.clientHeight,
                n = l > h,
                r = a > c,
                w.isScrollableX = n,
                w.isScrollableY = r,
                w.scrollWidth = l,
                w.scrollHeight = a,
                w.clientWidth = h,
                w.clientHeight = c
            } else
                n = w.isScrollableX,
                r = w.isScrollableY,
                s = w.hasOverflowX,
                o = w.hasOverflowY,
                l = w.scrollWidth,
                a = w.scrollHeight,
                h = w.clientWidth,
                c = w.clientHeight;
            if (!s && !o || !n && !r || "vertical" === S && (!o || !r) || "horizontal" === S && (!s || !n) || ("horizontal" === S ? d = "x" : "vertical" === S ? d = "y" : (0 !== e && s && n && (d = "x"),
            0 !== i && o && r && (d = "y")),
            !d))
                return !1;
            if ("x" === d)
                u = t.scrollLeft,
                p = l - h,
                m = e,
                f = s,
                v = n;
            else {
                if ("y" !== d)
                    return !1;
                u = t.scrollTop,
                p = a - c,
                m = i,
                f = o,
                v = r
            }
            return (m > 0 ? u < p : u > 0) && f && v
        }
        get rootElement() {
            return this.options.wrapper === window ? document.documentElement : this.options.wrapper
        }
        get limit() {
            return this.options.__experimental__naiveDimensions ? this.isHorizontal ? this.rootElement.scrollWidth - this.rootElement.clientWidth : this.rootElement.scrollHeight - this.rootElement.clientHeight : this.dimensions.limit[this.isHorizontal ? "x" : "y"]
        }
        get isHorizontal() {
            return "horizontal" === this.options.orientation
        }
        get actualScroll() {
            let t = this.options.wrapper;
            return this.isHorizontal ? t.scrollX ?? t.scrollLeft : t.scrollY ?? t.scrollTop
        }
        get scroll() {
            var t;
            return this.options.infinite ? (this.animatedScroll % (t = this.limit) + t) % t : this.animatedScroll
        }
        get progress() {
            return 0 === this.limit ? 1 : this.scroll / this.limit
        }
        get isScrolling() {
            return this._isScrolling
        }
        set isScrolling(t) {
            this._isScrolling !== t && (this._isScrolling = t,
            this.updateClassName())
        }
        get isStopped() {
            return this._isStopped
        }
        set isStopped(t) {
            this._isStopped !== t && (this._isStopped = t,
            this.updateClassName())
        }
        get isLocked() {
            return this._isLocked
        }
        set isLocked(t) {
            this._isLocked !== t && (this._isLocked = t,
            this.updateClassName())
        }
        get isSmooth() {
            return "smooth" === this.isScrolling
        }
        get className() {
            let t = "lenis";
            return this.options.autoToggle && (t += " lenis-autoToggle"),
            this.isStopped && (t += " lenis-stopped"),
            this.isLocked && (t += " lenis-locked"),
            this.isScrolling && (t += " lenis-scrolling"),
            "smooth" === this.isScrolling && (t += " lenis-smooth"),
            t
        }
        updateClassName() {
            this.cleanUpClassName(),
            this.rootElement.className = `${this.rootElement.className} ${this.className}`.trim()
        }
        cleanUpClassName() {
            this.rootElement.className = this.rootElement.className.replace(/lenis(-\w+)?/g, "").trim()
        }
    }
      , c = t.i(618566)
      , d = t.i(271645);
    t.s(["SmoothScroll", 0, function() {
        let t = (0,
        c.usePathname)()
          , e = t?.startsWith("/studio") ?? !1
          , i = (0,
        d.useRef)(!0);
        return (0,
        d.useEffect)( () => {
            if (e || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
                return;
            let t = new h({
                lerp: .13,
                smoothWheel: !0,
                wheelMultiplier: 1.1,
                touchMultiplier: 1.1,
                syncTouch: !1,
                autoRaf: !0
            });
            window.__lenis = t;
            let i = 0
              , s = new ResizeObserver( () => {
                i || (i = requestAnimationFrame( () => {
                    i = 0,
                    t.resize()
                }
                ))
            }
            );
            s.observe(document.body);
            let o = !1;
            return document.fonts?.ready.then( () => {
                o || t.resize()
            }
            ),
            () => {
                o = !0,
                i && cancelAnimationFrame(i),
                s.disconnect(),
                t.destroy(),
                delete window.__lenis
            }
        }
        , [e]),
        (0,
        d.useEffect)( () => {
            if (e)
                return;
            if (i.current) {
                i.current = !1;
                return
            }
            let t = window.__lenis;
            if (!t)
                return void window.scrollTo(0, 0);
            t.stop(),
            t.scrollTo(0, {
                immediate: !0,
                force: !0
            });
            let s = requestAnimationFrame( () => {
                s = requestAnimationFrame( () => {
                    t.resize(),
                    t.start()
                }
                )
            }
            );
            return () => {
                cancelAnimationFrame(s),
                t.start()
            }
        }
        , [t, e]),
        null
    }
    ], 203296)
}
]);
