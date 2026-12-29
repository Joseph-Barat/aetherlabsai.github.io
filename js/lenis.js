/* Lenis smooth scroll, extracted unchanged from the site's bundle (_next/static/chunks/1w_m9srgi2yn9.js) */
(function () {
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
    window.Lenis = h;
})();
