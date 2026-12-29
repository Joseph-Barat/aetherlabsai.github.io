(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 38051, e => {
    e.v({
        accordion: "gQe3UG_accordion",
        body: "gQe3UG_body",
        bullet: "gQe3UG_bullet",
        bulletItem: "gQe3UG_bulletItem",
        bulletText: "gQe3UG_bulletText",
        bullets: "gQe3UG_bullets",
        container: "gQe3UG_container",
        description: "gQe3UG_description",
        expandable: "gQe3UG_expandable",
        expandableInner: "gQe3UG_expandableInner",
        header: "gQe3UG_header",
        iconWrap: "gQe3UG_iconWrap",
        image: "gQe3UG_image",
        imageWrap: "gQe3UG_imageWrap",
        integrations: "gQe3UG_integrations",
        integrationsLabel: "gQe3UG_integrationsLabel",
        label: "gQe3UG_label",
        logo: "gQe3UG_logo",
        logos: "gQe3UG_logos",
        text: "gQe3UG_text"
    })
}
, 143079, e => {
    e.v({
        content: "OGV4na_content",
        cta: "OGV4na_cta",
        description: "OGV4na_description",
        gallery: "OGV4na_gallery",
        heading: "OGV4na_heading",
        layout: "OGV4na_layout",
        nav: "OGV4na_nav",
        navMobile: "OGV4na_navMobile",
        navPrev: "OGV4na_navPrev",
        section: "OGV4na_section",
        slot: "OGV4na_slot",
        title: "OGV4na_title"
    })
}
, 43453, e => {
    "use strict";
    var t = e.i(843476)
      , a = e.i(271645)
      , l = e.i(522016)
      , r = e.i(381376);
    function n() {
        return (0,
        t.jsxs)("svg", {
            viewBox: "0 0 16 16",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "0.666667",
            strokeLinecap: "square",
            "aria-hidden": !0,
            focusable: "false",
            className: r.default.icon,
            children: [(0,
            t.jsx)("path", {
                d: "M2.667 8H13.667"
            }), (0,
            t.jsx)("path", {
                d: "M9.333 3.667L13.667 8L9.333 12.333"
            })]
        })
    }
    function i(e) {
        let {className: a} = e
          , i = [r.default.button, a].filter(Boolean).join(" ");
        if (void 0 !== e.href) {
            let {className: a, href: r, ...s} = e;
            return (0,
            t.jsx)(l.default, {
                href: r,
                className: i,
                ...s,
                children: (0,
                t.jsx)(n, {})
            })
        }
        let {className: s, type: o="button", ...c} = e;
        return (0,
        t.jsx)("button", {
            type: o,
            className: i,
            ...c,
            children: (0,
            t.jsx)(n, {})
        })
    }
    e.i(93792);
    var s = e.i(117967)
      , o = e.i(30995)
      , c = e.i(312637)
      , d = e.i(143079);
    e.s(["CaseGallery", 0, function({title: e, description: l, cases: r, cta: n, className: u}) {
        let[f,h] = (0,
        a.useState)(0)
          , [m,x] = (0,
        a.useState)(!1)
          , [g,p] = (0,
        a.useState)(null)
          , [v,b] = (0,
        a.useState)(null)
          , [j,_] = (0,
        a.useState)(null)
          , N = (0,
        a.useRef)(null)
          , y = (0,
        a.useRef)(null)
          , w = r.length
          , C = w > 1
          , W = (0,
        a.useRef)(null)
          , k = (0,
        a.useRef)(null)
          , I = (0,
        a.useRef)(0)
          , L = (0,
        a.useRef)(null)
          , $ = (0,
        a.useRef)(!1)
          , M = (0,
        a.useRef)(!1)
          , S = (0,
        a.useRef)(null);
        if ((0,
        a.useEffect)( () => {
            let e = W.current;
            if (!e)
                return;
            let t = () => x(e.scrollWidth > e.clientWidth + 1);
            t();
            let a = new ResizeObserver(t);
            return a.observe(e),
            () => a.disconnect()
        }
        , []),
        (0,
        a.useEffect)( () => {
            if (null === j)
                return;
            let e = requestAnimationFrame( () => _(null));
            return () => cancelAnimationFrame(e)
        }
        , [j]),
        (0,
        a.useEffect)( () => () => {
            N.current && clearTimeout(N.current),
            null !== y.current && cancelAnimationFrame(y.current)
        }
        , []),
        (0,
        a.useEffect)( () => {
            let e = W.current;
            if (!e || !m)
                return;
            let t = () => {
                null !== S.current && cancelAnimationFrame(S.current),
                S.current = requestAnimationFrame( () => {
                    let t = e.scrollWidth / w;
                    if (t <= 0)
                        return;
                    let a = Math.max(0, Math.min(w - 1, Math.round(e.scrollLeft / t)));
                    h(e => e === a ? e : a)
                }
                )
            }
            ;
            return e.addEventListener("scroll", t, {
                passive: !0
            }),
            () => {
                e.removeEventListener("scroll", t),
                null !== S.current && cancelAnimationFrame(S.current)
            }
        }
        , [m, w]),
        0 === w)
            return null;
        let G = e => {
            let t = W.current;
            if (t && t.scrollWidth > t.clientWidth + 1)
                return void (t.scrollLeft + t.clientWidth >= t.scrollWidth - 1 ? t.scrollTo({
                    left: 0,
                    behavior: "smooth"
                }) : t.scrollBy({
                    left: t.clientWidth,
                    behavior: "smooth"
                }));
            let a = "number" == typeof e ? e : (f + 1) % w;
            a === f || (p(f),
            h(a),
            N.current && clearTimeout(N.current),
            N.current = setTimeout( () => {
                _(f),
                p(null)
            }
            , 600))
        }
          , q = e => {
            let t = W.current;
            if (t && t.scrollWidth > t.clientWidth + 1)
                return void (t.scrollLeft <= 0 ? t.scrollTo({
                    left: t.scrollWidth,
                    behavior: "smooth"
                }) : t.scrollBy({
                    left: -t.clientWidth,
                    behavior: "smooth"
                }));
            let a = "number" == typeof e ? e : (f - 1 + w) % w;
            a !== f && (b(a),
            null !== y.current && cancelAnimationFrame(y.current),
            y.current = requestAnimationFrame( () => {
                y.current = requestAnimationFrame( () => {
                    y.current = null,
                    h(a),
                    b(null)
                }
                )
            }
            ))
        }
          , T = () => {
            let e = W.current;
            if (!e)
                return;
            if (e.style.scrollSnapType = "",
            e.style.cursor = "",
            null !== L.current) {
                try {
                    e.releasePointerCapture(L.current)
                } catch {}
                L.current = null
            }
            let t = e.scrollWidth / w;
            if (t > 0) {
                let a = Math.max(0, Math.min(w - 1, Math.round(e.scrollLeft / t)));
                e.scrollTo({
                    left: a * t,
                    behavior: "smooth"
                })
            }
        }
          , R = e => {
            M.current ? e.preventDefault() : G()
        }
          , V = e => {
            ("Enter" === e.key || " " === e.key) && (e.preventDefault(),
            G())
        }
        ;
        return (0,
        t.jsx)("section", {
            className: [d.default.section, "full", u].filter(Boolean).join(" "),
            onKeyDown: e => {
                let t = e.target;
                (!t || "INPUT" !== t.tagName && "TEXTAREA" !== t.tagName && !t.isContentEditable) && ("ArrowRight" === e.key ? (e.preventDefault(),
                C && G()) : "ArrowLeft" === e.key && (e.preventDefault(),
                C && q()))
            }
            ,
            children: (0,
            t.jsxs)("div", {
                className: `grid ${d.default.layout}`,
                children: [(0,
                t.jsxs)("div", {
                    className: d.default.content,
                    children: [(0,
                    t.jsxs)("div", {
                        className: d.default.heading,
                        children: [(0,
                        t.jsxs)("div", {
                            className: d.default.nav,
                            children: [(0,
                            t.jsx)(i, {
                                "aria-label": "Previous case study",
                                onClick: () => q(),
                                disabled: !C,
                                className: d.default.navPrev
                            }), (0,
                            t.jsx)(i, {
                                "aria-label": "Next case study",
                                onClick: () => G(),
                                disabled: !C
                            })]
                        }), (0,
                        t.jsx)("h2", {
                            className: `l ${d.default.title}`,
                            children: e
                        })]
                    }), (0,
                    t.jsx)("p", {
                        className: `xs ${d.default.description}`,
                        children: l
                    }), n ? (0,
                    t.jsx)(s.f, {
                        href: n.href,
                        className: d.default.cta,
                        ...(0,
                        c.a)(n.isExternal),
                        children: n.label
                    }) : null]
                }), (0,
                t.jsx)("div", {
                    ref: W,
                    className: d.default.gallery,
                    tabIndex: 0,
                    role: "region",
                    "aria-roledescription": "carousel",
                    "aria-label": "Case studies",
                    onPointerDown: e => {
                        k.current = e.clientX,
                        M.current = !1,
                        $.current = !1;
                        let t = W.current;
                        m && t && "mouse" === e.pointerType && ($.current = !0,
                        I.current = t.scrollLeft,
                        L.current = e.pointerId,
                        t.setPointerCapture(e.pointerId),
                        t.style.scrollSnapType = "none",
                        t.style.cursor = "grabbing")
                    }
                    ,
                    onPointerMove: e => {
                        if (null === k.current)
                            return;
                        let t = e.clientX - k.current;
                        if (Math.abs(t) > 8 && (M.current = !0),
                        $.current) {
                            let e = W.current;
                            e && (e.scrollLeft = I.current - t)
                        }
                    }
                    ,
                    onPointerUp: e => {
                        if (null === k.current)
                            return;
                        let t = e.clientX - k.current;
                        if (k.current = null,
                        $.current) {
                            $.current = !1,
                            T();
                            return
                        }
                        !m && t >= 50 && C && G()
                    }
                    ,
                    onPointerCancel: () => {
                        k.current = null,
                        $.current && ($.current = !1,
                        T())
                    }
                    ,
                    children: r.map( (e, a) => {
                        let l = (e => {
                            if (e === v)
                                return "entering";
                            if (e === g)
                                return "exiting";
                            let t = ((e - f) % w + w) % w;
                            if (0 === t)
                                return "current";
                            if (1 === t)
                                return "peek";
                            if (2 === t)
                                return "peek-far";
                            let a = t;
                            return a > w / 2 && (a -= w),
                            a < 0 ? "before" : "after"
                        }
                        )(a)
                          , r = "current" === l
                          , n = ("peek" === l || "peek-far" === l) && !m
                          , i = !!m || r;
                        return (0,
                        t.jsxs)("div", {
                            className: d.default.slot,
                            "data-pos": l,
                            "data-settling": a === j ? "true" : void 0,
                            "aria-hidden": !m && !r && !n,
                            ...n ? {
                                role: "button",
                                tabIndex: 0,
                                onClick: R,
                                onKeyDown: V
                            } : {},
                            children: [(0,
                            t.jsx)(o.GalleryCard, {
                                image: e.image,
                                title: e.caseTitle,
                                description: e.caseDescription,
                                logo: e.caseLogo,
                                href: i ? e.caseHref : void 0,
                                isExternal: e.caseIsExternal,
                                animate: !1
                            }), n ? (0,
                            t.jsx)("span", {
                                className: "srOnly",
                                children: ", show case study"
                            }) : null]
                        }, a)
                    }
                    )
                }), (0,
                t.jsxs)("div", {
                    className: d.default.navMobile,
                    children: [(0,
                    t.jsx)(i, {
                        "aria-label": "Previous case study",
                        onClick: () => q(),
                        disabled: !C,
                        className: d.default.navPrev
                    }), (0,
                    t.jsx)(i, {
                        "aria-label": "Next case study",
                        onClick: () => G(),
                        disabled: !C
                    })]
                })]
            })
        })
    }
    ], 43453)
}
, 681757, e => {
    e.v({
        animate: "Mf9pXG_animate",
        card: "Mf9pXG_card",
        cardDescription: "Mf9pXG_cardDescription",
        cardHighlight: "Mf9pXG_cardHighlight",
        cardIn: "Mf9pXG_cardIn",
        cards: "Mf9pXG_cards",
        container: "Mf9pXG_container",
        content: "Mf9pXG_content",
        grid: "Mf9pXG_grid",
        heading: "Mf9pXG_heading",
        logo: "Mf9pXG_logo",
        navigation: "Mf9pXG_navigation",
        section: "Mf9pXG_section",
        solutionHeading: "Mf9pXG_solutionHeading",
        solutionMark: "Mf9pXG_solutionMark",
        solutionTitle: "Mf9pXG_solutionTitle",
        word: "Mf9pXG_word",
        wordIn: "Mf9pXG_wordIn"
    })
}
, 320887, e => {
    "use strict";
    var t = e.i(843476)
      , a = e.i(325164)
      , l = e.i(271645);
    e.i(484749);
    var r = e.i(679015)
      , n = e.i(681757);
    function i({logo: e}) {
        return "object" == typeof e && null !== e && "src"in e && "string" == typeof e.src ? (0,
        t.jsx)(a.default, {
            src: e.src,
            alt: e.alt,
            width: e.width,
            height: e.height,
            className: n.default.logo
        }) : (0,
        t.jsx)("span", {
            className: n.default.logo,
            children: e
        })
    }
    function s({card: e}) {
        return e.logo?.src ? (0,
        t.jsx)(i, {
            logo: e.logo
        }) : e.highlight ? (0,
        t.jsx)("p", {
            className: `l ${n.default.cardHighlight}`,
            children: e.highlight
        }) : null
    }
    e.s(["ClientSolution", 0, function({title: e, clients: a, defaultActiveIndex: o=0, className: c}) {
        let d = Math.min(Math.max(o, 0), a.length - 1)
          , [u,f] = (0,
        l.useState)(d)
          , h = a[u]
          , m = (0,
        l.useRef)(null)
          , [x,g] = (0,
        l.useState)(!1);
        if ((0,
        l.useEffect)( () => {
            let e = m.current;
            if (!e)
                return;
            let t = new IntersectionObserver( ([e]) => {
                e?.isIntersecting && (g(!0),
                t.disconnect())
            }
            ,{
                rootMargin: "0px 0px -20% 0px"
            });
            return t.observe(e),
            () => t.disconnect()
        }
        , []),
        !h)
            return null;
        let p = h.title?.split(" ") ?? []
          , v = a.length > 1 && a.every(e => e.name);
        return (0,
        t.jsx)("section", {
            className: [n.default.section, "full", c].filter(Boolean).join(" "),
            children: (0,
            t.jsx)("div", {
                className: `grid ${n.default.grid}`,
                children: (0,
                t.jsxs)("div", {
                    className: n.default.container,
                    children: [(0,
                    t.jsx)("h2", {
                        className: `l ${n.default.heading}`,
                        children: e
                    }), (0,
                    t.jsxs)("div", {
                        ref: m,
                        className: n.default.content,
                        children: [p.length > 0 && (0,
                        t.jsxs)("header", {
                            className: n.default.solutionHeading,
                            children: [(0,
                            t.jsx)("span", {
                                "aria-hidden": !0,
                                className: n.default.solutionMark
                            }), (0,
                            t.jsx)("p", {
                                className: `s ${n.default.solutionTitle} ${x ? n.default.animate : ""}`,
                                children: p.map( (e, a) => (0,
                                t.jsxs)(l.Fragment, {
                                    children: [a > 0 ? " " : null, (0,
                                    t.jsx)("span", {
                                        className: n.default.word,
                                        style: {
                                            "--word-index": a
                                        },
                                        children: e
                                    })]
                                }, a))
                            }, u)]
                        }), (0,
                        t.jsxs)("div", {
                            className: `${n.default.cards} ${x ? n.default.animate : ""}`,
                            children: [(0,
                            t.jsxs)("article", {
                                className: n.default.card,
                                style: {
                                    "--card-index": 0
                                },
                                children: [(0,
                                t.jsx)(i, {
                                    logo: h.brand.logo
                                }), (0,
                                t.jsx)("p", {
                                    className: `xs ${n.default.cardDescription}`,
                                    children: h.brand.description
                                })]
                            }), (0,
                            t.jsxs)("article", {
                                className: n.default.card,
                                style: {
                                    "--card-index": 1
                                },
                                children: [(0,
                                t.jsx)(s, {
                                    card: h.solution
                                }), (0,
                                t.jsx)("p", {
                                    className: `xs ${n.default.cardDescription}`,
                                    children: h.solution.description
                                })]
                            }), (0,
                            t.jsxs)("article", {
                                className: n.default.card,
                                style: {
                                    "--card-index": 2
                                },
                                children: [(0,
                                t.jsx)(s, {
                                    card: h.outcome
                                }), (0,
                                t.jsx)("p", {
                                    className: `xs ${n.default.cardDescription}`,
                                    children: h.outcome.description
                                })]
                            })]
                        }, u)]
                    }), v && (0,
                    t.jsx)(r.f, {
                        className: n.default.navigation,
                        "aria-label": "Clients",
                        value: String(u),
                        items: a.map( (e, t) => ({
                            value: String(t),
                            label: e.name ?? ""
                        })),
                        onChange: e => f(Number(e))
                    })]
                })
            })
        })
    }
    ])
}
, 697227, e => {
    e.v({
        backdrop: "Rgq27W_backdrop",
        bg: "Rgq27W_bg",
        bgWrap: "Rgq27W_bgWrap",
        card: "Rgq27W_card",
        content: "Rgq27W_content",
        ctas: "Rgq27W_ctas",
        description: "Rgq27W_description",
        grid: "Rgq27W_grid",
        icon: "Rgq27W_icon",
        iconWrap: "Rgq27W_iconWrap",
        inView: "Rgq27W_inView",
        section: "Rgq27W_section",
        text: "Rgq27W_text",
        title: "Rgq27W_title"
    })
}
, 179935, e => {
    "use strict";
    var t = e.i(843476)
      , a = e.i(325164)
      , l = e.i(271645);
    e.i(93792);
    var r = e.i(117967)
      , n = e.i(312637)
      , i = e.i(697227);
    e.s(["FeatureCTA", 0, function({icon: e, title: s, description: o, ctas: c, background: d, anchorId: u, className: f}) {
        let h = (0,
        l.useRef)(null)
          , [m,x] = (0,
        l.useState)( () => "u" < typeof IntersectionObserver);
        return (0,
        l.useEffect)( () => {
            let e = h.current;
            if (!e || "u" < typeof IntersectionObserver)
                return;
            let t = new IntersectionObserver(e => {
                for (let t of e)
                    t.isIntersecting ? x(!0) : t.boundingClientRect.top > 0 && x(!1)
            }
            ,{
                threshold: .25
            });
            return t.observe(e),
            () => t.disconnect()
        }
        , []),
        (0,
        t.jsx)("section", {
            ref: h,
            id: u,
            className: [i.default.section, "full", m && i.default.inView, f].filter(Boolean).join(" "),
            "data-theme": "light",
            children: (0,
            t.jsx)("div", {
                className: `grid ${i.default.grid}`,
                children: (0,
                t.jsxs)("div", {
                    className: i.default.backdrop,
                    children: [d && (0,
                    t.jsx)("div", {
                        className: i.default.bgWrap,
                        "aria-hidden": !0,
                        children: (0,
                        t.jsx)(a.default, {
                            src: d.src,
                            alt: d.alt,
                            fill: !0,
                            sizes: "(min-width: 1024px) 90vw, 100vw",
                            className: i.default.bg,
                            priority: !1
                        })
                    }), (0,
                    t.jsxs)("div", {
                        className: i.default.card,
                        children: [(0,
                        t.jsx)("div", {
                            className: i.default.iconWrap,
                            "aria-hidden": !0,
                            children: e.src.toLowerCase().endsWith(".svg") ? (0,
                            t.jsx)("img", {
                                src: e.src,
                                alt: e.alt,
                                className: i.default.icon
                            }) : (0,
                            t.jsx)(a.default, {
                                src: e.src,
                                alt: e.alt,
                                fill: !0,
                                sizes: "131px",
                                className: i.default.icon
                            })
                        }), (0,
                        t.jsxs)("div", {
                            className: i.default.content,
                            children: [(0,
                            t.jsxs)("div", {
                                className: i.default.text,
                                children: [(0,
                                t.jsx)("h2", {
                                    className: `s ${i.default.title}`,
                                    children: s
                                }), (0,
                                t.jsx)("p", {
                                    className: `xs ${i.default.description}`,
                                    children: o
                                })]
                            }), (0,
                            t.jsx)("div", {
                                className: i.default.ctas,
                                children: c.map( (e, a) => (0,
                                t.jsx)(r.f, {
                                    href: e.href,
                                    "aria-label": (0,
                                    n._)(e.label, s),
                                    ...(0,
                                    n.a)(e.isExternal),
                                    children: e.label
                                }, `${e.label}-${a}`))
                            })]
                        })]
                    })]
                })
            })
        })
    }
    ])
}
, 511331, e => {
    e.v({
        card: "fPWskW_card",
        dot: "fPWskW_dot",
        dotActive: "fPWskW_dotActive",
        frame: "fPWskW_frame",
        frameFooter: "fPWskW_frameFooter",
        frameLogoArea: "fPWskW_frameLogoArea",
        gradientLeft: "fPWskW_gradientLeft",
        gradientRight: "fPWskW_gradientRight",
        logo: "fPWskW_logo",
        logoWrap: "fPWskW_logoWrap",
        pagination: "fPWskW_pagination",
        slide: "fPWskW_slide",
        slideActive: "fPWskW_slideActive",
        slideDescription: "fPWskW_slideDescription",
        slideFooter: "fPWskW_slideFooter",
        slideInactive: "fPWskW_slideInactive",
        slideLabel: "fPWskW_slideLabel",
        toggles: "fPWskW_toggles",
        togglesDesktop: "fPWskW_togglesDesktop",
        togglesMobile: "fPWskW_togglesMobile",
        topLabel: "fPWskW_topLabel",
        track: "fPWskW_track",
        trackDragging: "fPWskW_trackDragging",
        trackJumping: "fPWskW_trackJumping",
        viewport: "fPWskW_viewport"
    })
}
, 327125, e => {
    "use strict";
    var t = e.i(843476)
      , a = e.i(271645);
    e.i(484749);
    var l = e.i(679015);
    e.i(859818);
    var r = e.i(616806)
      , n = e.i(511331);
    let i = (e, t) => (e % t + t) % t
      , s = e => e > 1 ? e : 0;
    e.s(["LogoSlider", 0, function({tabs: e, label: o, slides: c, className: d}) {
        let[u,f] = (0,
        a.useState)(0)
          , [h,m] = (0,
        a.useState)( () => s((e ? e[0]?.slides : c)?.length ?? 0))
          , [x,g] = (0,
        a.useState)(!1)
          , [p,v] = (0,
        a.useState)(0)
          , [b,j] = (0,
        a.useState)(!1)
          , _ = (0,
        a.useRef)(null)
          , N = (0,
        a.useRef)(null)
          , y = (0,
        a.useRef)(!1)
          , w = e ? e[u]?.slides ?? e[0]?.slides ?? [] : c ?? []
          , C = w.length
          , W = C > 1
          , k = C ? i(h, C) : 0
          , I = W ? h : k
          , L = w[k]
          , $ = !!L?.description
          , M = Array.from({
            length: W ? 3 : 1
        }, (e, t) => w.map( (e, a) => ({
            slide: e,
            index: a,
            copy: t
        }))).flat()
          , S = t => {
            f(t),
            g(!0),
            m(s(e?.[t]?.slides.length ?? 0))
        }
          , G = (0,
        a.useCallback)(e => {
            W && m(t => {
                let a = Math.max(0, Math.min(3 * C - 1, t + e));
                return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? C + i(a, C) : a
            }
            )
        }
        , [W, C]);
        (0,
        a.useEffect)( () => {
            if (!x)
                return;
            let e = 0
              , t = requestAnimationFrame( () => {
                e = requestAnimationFrame( () => g(!1))
            }
            );
            return () => {
                cancelAnimationFrame(t),
                cancelAnimationFrame(e)
            }
        }
        , [x]);
        let q = (0,
        a.useRef)({
            step: G
        });
        (0,
        a.useEffect)( () => {
            q.current = {
                step: G
            }
        }
        , [G]);
        let T = () => {
            null !== _.current && (p > 40 ? G(-1) : p < -40 && G(1),
            _.current = null,
            j(!1),
            v(0))
        }
        ;
        return (0,
        a.useEffect)( () => {
            let e = N.current;
            if (!e)
                return;
            let t = new IntersectionObserver( ([e]) => {
                y.current = e?.isIntersecting ?? !1
            }
            ,{
                threshold: .3
            });
            return t.observe(e),
            () => t.disconnect()
        }
        , []),
        (0,
        a.useEffect)( () => {
            let e = e => {
                if (!y.current)
                    return;
                let t = e.target;
                t?.closest("input, textarea, select, [contenteditable='true']") || ("ArrowLeft" === e.key ? (e.preventDefault(),
                q.current.step(-1)) : "ArrowRight" === e.key && (e.preventDefault(),
                q.current.step(1)))
            }
            ;
            return window.addEventListener("keydown", e),
            () => window.removeEventListener("keydown", e)
        }
        , []),
        (0,
        t.jsxs)("section", {
            ref: N,
            className: [n.default.card, d].filter(Boolean).join(" "),
            "aria-roledescription": "carousel",
            "data-theme": "light",
            children: [e ? (0,
            t.jsxs)(t.Fragment, {
                children: [(0,
                t.jsx)(l.f, {
                    className: `${n.default.toggles} ${n.default.togglesDesktop}`,
                    "aria-label": "Filter clients",
                    items: e.map( (e, t) => ({
                        value: String(t),
                        label: e.label
                    })),
                    value: String(u),
                    onChange: e => S(Number(e))
                }), (0,
                t.jsx)(r.f, {
                    className: n.default.togglesMobile,
                    "aria-label": "Filter clients",
                    items: e.map( (e, t) => ({
                        value: String(t),
                        label: e.label
                    })),
                    value: String(u),
                    onChange: e => S(Number(e))
                })]
            }) : o ? (0,
            t.jsx)("p", {
                className: `xxs ${n.default.topLabel}`,
                children: o
            }) : null, (0,
            t.jsxs)("div", {
                className: n.default.viewport,
                onPointerDown: e => {
                    _.current = e.clientX,
                    j(!0),
                    e.currentTarget.setPointerCapture(e.pointerId)
                }
                ,
                onPointerMove: e => {
                    null !== _.current && v(e.clientX - _.current)
                }
                ,
                onPointerUp: T,
                onPointerCancel: T,
                children: [L && (0,
                t.jsxs)("div", {
                    className: n.default.frame,
                    "aria-hidden": "true",
                    children: [(0,
                    t.jsx)("div", {
                        className: n.default.frameLogoArea
                    }), (0,
                    t.jsxs)("div", {
                        className: n.default.frameFooter,
                        children: [(0,
                        t.jsx)("p", {
                            className: [$ ? "micro" : "xxs", n.default.slideLabel].join(" "),
                            children: L.label
                        }), $ && (0,
                        t.jsx)("p", {
                            className: `micro ${n.default.slideDescription}`,
                            children: L.description
                        })]
                    })]
                }), (0,
                t.jsx)("ul", {
                    className: [n.default.track, b ? n.default.trackDragging : null, x ? n.default.trackJumping : null].filter(Boolean).join(" "),
                    style: {
                        "--active-index": I,
                        "--drag-offset": `${p}px`
                    },
                    onTransitionEnd: e => {
                        e.target !== e.currentTarget || "transform" !== e.propertyName || !W || h >= C && h < 2 * C || (g(!0),
                        m(C + k))
                    }
                    ,
                    children: M.map( ({slide: e, copy: a}, l) => {
                        let r = l === I
                          , i = r && !!e.description;
                        return (0,
                        t.jsxs)("li", {
                            className: [n.default.slide, r ? n.default.slideActive : n.default.slideInactive].join(" "),
                            "aria-hidden": !r,
                            children: [(0,
                            t.jsx)("figure", {
                                className: n.default.logoWrap,
                                children: (0,
                                t.jsx)("span", {
                                    role: "img",
                                    "aria-label": e.alt,
                                    className: n.default.logo,
                                    style: {
                                        "--logo-src": `url("${e.src}")`,
                                        "--logo-aspect": `${e.width} / ${e.height}`
                                    }
                                })
                            }), (0,
                            t.jsxs)("div", {
                                className: n.default.slideFooter,
                                children: [(0,
                                t.jsx)("p", {
                                    className: [r && !i ? "xxs" : "micro", n.default.slideLabel].join(" "),
                                    children: e.label
                                }), i && (0,
                                t.jsx)("p", {
                                    className: `micro ${n.default.slideDescription}`,
                                    children: e.description
                                })]
                            })]
                        }, `${a}-${e.src}`)
                    }
                    )
                }), (0,
                t.jsx)("span", {
                    className: n.default.gradientLeft,
                    "aria-hidden": !0
                }), (0,
                t.jsx)("span", {
                    className: n.default.gradientRight,
                    "aria-hidden": !0
                })]
            }), (0,
            t.jsx)("div", {
                className: n.default.pagination,
                role: "tablist",
                "aria-label": "Slide pagination",
                children: w.map( (e, a) => (0,
                t.jsx)("button", {
                    type: "button",
                    role: "tab",
                    "aria-selected": a === k,
                    "aria-label": `Go to slide ${a + 1}`,
                    className: [n.default.dot, a === k ? n.default.dotActive : null].filter(Boolean).join(" "),
                    onClick: () => {
                        m(e => W ? e - i(e, C) + a : a)
                    }
                }, `dot-${e.src}`))
            })]
        })
    }
    ])
}
, 576778, e => {
    e.v({
        item: "lyuK7q_item",
        label: "lyuK7q_label",
        logo: "lyuK7q_logo",
        logoStripScroll: "lyuK7q_logoStripScroll",
        section: "lyuK7q_section",
        sectionLabeled: "lyuK7q_sectionLabeled",
        track: "lyuK7q_track",
        viewport: "lyuK7q_viewport"
    })
}
, 726631, e => {
    "use strict";
    var t = e.i(843476)
      , a = e.i(271645)
      , l = e.i(576778);
    e.s(["LogoStrip", 0, function({logos: e, label: r, className: n}) {
        let i = Array.from({
            length: Math.max(4, Math.ceil(12 / Math.max(e.length, 1)))
        }, () => e).flat()
          , s = (0,
        a.useRef)(null)
          , [o,c] = (0,
        a.useState)(null);
        (0,
        a.useEffect)( () => {
            let e = s.current;
            if (!e)
                return;
            let t = () => {
                let t = e.scrollWidth / 2;
                t > 0 && c(t / 60)
            }
            ;
            t();
            let a = new ResizeObserver(t);
            return a.observe(e),
            () => a.disconnect()
        }
        , [i.length]);
        let d = o ? {
            "--logo-strip-duration": `${o}s`
        } : void 0;
        return (0,
        t.jsxs)("section", {
            className: [l.default.section, r ? l.default.sectionLabeled : null, "full", n].filter(Boolean).join(" "),
            children: [r && (0,
            t.jsx)("p", {
                className: `xs ${l.default.label}`,
                children: r
            }), (0,
            t.jsx)("div", {
                className: l.default.viewport,
                children: (0,
                t.jsxs)("ul", {
                    ref: s,
                    className: l.default.track,
                    style: d,
                    children: [i.map( (e, a) => (0,
                    t.jsx)("li", {
                        className: l.default.item,
                        style: {
                            "--logo-src": `url("${e.src}")`,
                            "--logo-aspect": `${e.width} / ${e.height}`
                        },
                        children: (0,
                        t.jsx)("span", {
                            className: l.default.logo,
                            role: "img",
                            "aria-label": e.alt
                        })
                    }, `a-${a}`)), i.map( (e, a) => (0,
                    t.jsx)("li", {
                        className: l.default.item,
                        "aria-hidden": !0,
                        style: {
                            "--logo-src": `url("${e.src}")`,
                            "--logo-aspect": `${e.width} / ${e.height}`
                        },
                        children: (0,
                        t.jsx)("span", {
                            className: l.default.logo
                        })
                    }, `b-${a}`))]
                })
            })]
        })
    }
    ])
}
, 789723, e => {
    e.v({
        layout: "EglMBW_layout",
        section: "EglMBW_section"
    })
}
, 454401, e => {
    "use strict";
    var t = e.i(843476)
      , a = e.i(271645)
      , l = e.i(325164)
      , r = e.i(38051);
    function n({label: e, description: s, bullets: o, integrationsLabel: c="Integrations:", integrations: d, image: u, defaultOpen: f=!1, open: h, onOpenChange: m, className: x}) {
        let[g,p] = (0,
        a.useState)(f)
          , [v,b] = (0,
        a.useState)(!1)
          , [j,_] = (0,
        a.useState)(!1)
          , N = void 0 !== h
          , y = N ? h : g
          , w = (0,
        a.useId)()
          , C = e => {
            N || p(e),
            m?.(e)
        }
        ;
        return (0,
        t.jsxs)("article", {
            className: [r.default.accordion, x].filter(Boolean).join(" "),
            "data-state": y ? "open" : "closed",
            "data-theme": y || v || j ? "dark" : void 0,
            children: [(0,
            t.jsxs)("header", {
                className: r.default.header,
                role: "button",
                tabIndex: 0,
                "aria-expanded": y,
                "aria-controls": w,
                onClick: () => {
                    C(!y)
                }
                ,
                onMouseEnter: () => b(!0),
                onMouseLeave: () => b(!1),
                onFocus: () => _(!0),
                onBlur: () => _(!1),
                onKeyDown: e => {
                    ("Enter" === e.key || " " === e.key) && (e.preventDefault(),
                    C(!y))
                }
                ,
                children: [(0,
                t.jsx)("span", {
                    className: `s ${r.default.label}`,
                    children: e
                }), (0,
                t.jsx)("span", {
                    className: r.default.iconWrap,
                    "aria-hidden": !0,
                    children: (0,
                    t.jsx)(i, {})
                })]
            }), (0,
            t.jsx)("div", {
                className: r.default.expandable,
                id: w,
                children: (0,
                t.jsx)("div", {
                    className: r.default.expandableInner,
                    children: (0,
                    t.jsxs)("div", {
                        className: r.default.body,
                        children: [(0,
                        t.jsxs)("div", {
                            className: r.default.container,
                            children: [(0,
                            t.jsxs)("div", {
                                className: r.default.text,
                                children: [(0,
                                t.jsx)("p", {
                                    className: `s ${r.default.description}`,
                                    children: s
                                }), (0,
                                t.jsx)("ul", {
                                    className: r.default.bullets,
                                    children: o.map( (e, a) => (0,
                                    t.jsxs)("li", {
                                        className: r.default.bulletItem,
                                        children: [(0,
                                        t.jsx)("span", {
                                            className: r.default.bullet,
                                            "aria-hidden": !0
                                        }), (0,
                                        t.jsx)("span", {
                                            className: `xs ${r.default.bulletText}`,
                                            children: e
                                        })]
                                    }, `${e}-${a}`))
                                })]
                            }), d && d.length > 0 ? (0,
                            t.jsxs)("div", {
                                className: r.default.integrations,
                                children: [(0,
                                t.jsx)("span", {
                                    className: `xs ${r.default.integrationsLabel}`,
                                    children: c
                                }), (0,
                                t.jsx)("div", {
                                    className: r.default.logos,
                                    children: d.map(e => (0,
                                    t.jsx)(l.default, {
                                        src: e.src,
                                        alt: e.alt,
                                        width: e.width,
                                        height: e.height,
                                        className: r.default.logo
                                    }, e.src))
                                })]
                            }) : null]
                        }), (0,
                        t.jsx)("div", {
                            className: r.default.imageWrap,
                            children: (0,
                            t.jsx)(l.default, {
                                src: u.src,
                                alt: u.alt,
                                width: u.width,
                                height: u.height,
                                sizes: "(min-width: 1024px) 50vw, 100vw",
                                className: r.default.image
                            })
                        })]
                    })
                })
            })]
        })
    }
    function i() {
        return (0,
        t.jsx)("svg", {
            viewBox: "0 0 31.25 31.25",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.25",
            strokeLinecap: "round",
            "aria-hidden": !0,
            focusable: "false",
            children: (0,
            t.jsx)("path", {
                d: "M22.5049 15.6258H8.74504M15.625 22.5057V8.74577M30.625 15.625C30.625 23.9092 23.9092 30.625 15.625 30.625C7.34073 30.625 0.625 23.9092 0.625 15.625C0.625 7.34073 7.34073 0.625 15.625 0.625C23.9092 0.625 30.625 7.34073 30.625 15.625Z"
            })
        })
    }
    var s = e.i(789723);
    e.s(["SectionAccordionFeature", 0, function({items: e, defaultOpenIndex: l=0, className: r}) {
        let[i,o] = (0,
        a.useState)(l);
        return (0,
        t.jsx)("section", {
            className: [s.default.section, "full", r].filter(Boolean).join(" "),
            children: (0,
            t.jsx)("div", {
                className: s.default.layout,
                children: e.map( (e, a) => (0,
                t.jsx)(n, {
                    ...e,
                    open: i === a,
                    onOpenChange: e => {
                        o(e ? a : -1)
                    }
                }, a))
            })
        })
    }
    ], 454401)
}
, 868682, e => {
    e.v({
        card: "xOPB-W_card",
        cardsRow: "xOPB-W_cardsRow",
        cardsRowPackage: "xOPB-W_cardsRowPackage",
        layout: "xOPB-W_layout",
        logoCarousel: "xOPB-W_logoCarousel",
        section: "xOPB-W_section",
        tray: "xOPB-W_tray",
        trayInView: "xOPB-W_trayInView",
        wideCard: "xOPB-W_wideCard"
    })
}
, 921982, e => {
    "use strict";
    var t = e.i(843476)
      , a = e.i(271645);
    e.i(93792);
    var l = e.i(117967)
      , r = e.i(312637)
      , n = e.i(205400);
    function i({title: e, description: a, cta: s, version: o="with-gap", className: c}) {
        return (0,
        t.jsx)("section", {
            className: [n.default.section, "full", c].filter(Boolean).join(" "),
            "data-version": o,
            children: (0,
            t.jsx)("div", {
                className: `grid ${n.default.layout}`,
                children: (0,
                t.jsxs)("div", {
                    className: n.default.content,
                    children: [(0,
                    t.jsx)("h2", {
                        className: `l ${n.default.title}`,
                        children: e
                    }), a && (0,
                    t.jsx)("p", {
                        className: `xs ${n.default.body}`,
                        children: a
                    }), s && (0,
                    t.jsx)(l.f, {
                        href: s.href,
                        className: n.default.cta,
                        "aria-label": (0,
                        r._)(s.label, e),
                        ...(0,
                        r.a)(s.isExternal),
                        children: s.label
                    })]
                })
            })
        })
    }
    var s = e.i(325164)
      , o = e.i(212178)
      , c = e.i(904085);
    let d = [{
        label: "Call Answered",
        icon: ["M52.5 30C52.5 17.574 42.427 7.5 30 7.5V5C43.807 5 55 16.193 55 30C55 43.807 43.807 55 30 55C16.193 55 5 43.807 5 30C5 20.182 10.659 11.689 18.888 7.599L20.001 9.838C12.589 13.521 7.5 21.168 7.5 30C7.5 42.427 17.574 52.5 30 52.5C42.427 52.5 52.5 42.427 52.5 30Z", "M43.266 30C43.266 22.674 37.328 16.736 30.002 16.736V14.236C38.708 14.236 45.766 21.294 45.766 30C45.766 38.706 38.708 45.764 30.002 45.764C21.296 45.764 14.238 38.706 14.238 30C14.238 27.655 14.751 25.426 15.672 23.423L17.944 24.467C17.17 26.149 16.738 28.023 16.738 30C16.738 37.325 22.677 43.264 30.002 43.264C37.328 43.264 43.266 37.325 43.266 30Z", "M34.032 30C34.032 27.775 32.229 25.972 30.004 25.972V23.472C33.61 23.472 36.532 26.394 36.532 30C36.532 33.605 33.61 36.527 30.004 36.527C26.399 36.527 23.477 33.605 23.477 30H25.977C25.977 32.224 27.78 34.027 30.004 34.027C32.229 34.027 34.032 32.224 34.032 30Z"]
    }, {
        label: "Lead Qualified",
        icon: ["M27.5 20C31.642 20 35 23.358 35 27.5C35 31.642 31.642 35 27.5 35C23.358 35 20 31.642 20 27.5C20 23.358 23.358 20 27.5 20Z", "M52.5 12.913V32.5C52.5 44.927 42.427 55 30 55C17.574 55 7.5 44.927 7.5 32.5V12.913L30 3.647L52.5 12.913ZM27.5 17.5C21.977 17.5 17.5 21.977 17.5 27.5C17.5 33.023 21.977 37.5 27.5 37.5C29.811 37.5 31.935 36.712 33.628 35.396L39.116 40.884L40.884 39.116L35.396 33.628C36.712 31.935 37.5 29.811 37.5 27.5C37.5 21.977 33.023 17.5 27.5 17.5Z"]
    }, {
        label: "Appointment Booked",
        icon: ["M37.5 7.5H31.25V9.409C41.618 9.977 50.115 17.564 52.073 27.5H55V30H52.415C52.466 30.619 52.5 31.243 52.5 31.875V50H55V52.5H5V50H7.5V31.875C7.5 31.243 7.534 30.619 7.585 30H5V27.5H7.927C9.885 17.564 18.382 9.977 28.75 9.409V0H37.5V7.5ZM10.09 30C10.033 30.618 10 31.243 10 31.875V50H21.25V30H10.09ZM23.75 50H36.25V30H23.75V50ZM38.75 50H50V31.875C50 31.243 49.967 30.618 49.91 30H38.75V50Z"]
    }, {
        label: "Throughput",
        icon: ["M27.5 52.5H7.5V32.5H27.5V52.5Z", "M52.5 52.5H32.5V7.5H52.5V52.5Z", "M27.5 27.5H7.5V7.5H27.5V27.5Z"]
    }, {
        label: "Sequencer",
        icon: ["M27.5 52.5H7.5V32.5H27.5V52.5Z", "M55.884 26.616L54.116 28.384L45 19.268V45H42.5V19.268L33.384 28.384L31.616 26.616L43.75 14.482L55.884 26.616Z", "M27.5 27.5H7.5V7.5H27.5V27.5Z"]
    }]
      , u = {
        shift: 1400,
        fill: 1800
    }
      , f = {
        shift: "fill",
        fill: "shift"
    };
    var h = e.i(788136);
    let m = [315, 369, 423, 477]
      , x = [792, 846, 900, 954]
      , g = "Caller"
      , p = "555-0142"
      , v = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#%&*";
    function b(e) {
        let t = "";
        for (let a = 0; a < e; a += 1)
            t += v[Math.floor(Math.random() * v.length)];
        return t
    }
    let j = [{
        private: !1,
        scramble: !1,
        hidden: !1,
        ms: 1400
    }, {
        private: !0,
        scramble: !1,
        hidden: !1,
        ms: 1100
    }, {
        private: !0,
        scramble: !0,
        hidden: !1,
        ms: 900
    }, {
        private: !0,
        scramble: !0,
        hidden: !0,
        ms: 2e3
    }, {
        private: !1,
        scramble: !1,
        hidden: !0,
        ms: 0
    }]
      , _ = j.length - 1
      , N = 1e4 - j.reduce( (e, t) => e + t.ms, 0);
    var y = e.i(342855);
    let w = [{
        label: "Transfer to a human",
        y: 475.5
    }, {
        label: "After-hours answering",
        y: 621.83
    }]
      , C = [547.2]
      , W = [!0, !1]
      , k = [1, 0, 1, 0]
      , I = {
        privacy: function({className: e}) {
            let l = (0,
            a.useRef)(null)
              , r = (0,
            a.useId)()
              , n = (0,
            o.f)()
              , [i,s] = (0,
            a.useState)(!1)
              , [c,d] = (0,
            a.useState)(0);
            (0,
            a.useEffect)( () => {
                let e = l.current;
                if (!e)
                    return;
                let t = new IntersectionObserver( ([e]) => s(!!e?.isIntersecting),{
                    threshold: .3
                });
                return t.observe(e),
                () => t.disconnect()
            }
            , []),
            (0,
            a.useEffect)( () => {
                if (!i || n)
                    return;
                let e = c === _ ? N : j[c]?.ms
                  , t = window.setTimeout( () => d(e => (e + 1) % j.length), e);
                return () => window.clearTimeout(t)
            }
            , [i, n, c]);
            let u = n ? j[_] : j[c] ?? j[0]
              , f = !!u?.scramble
              , [v,y] = (0,
            a.useState)(null);
            return (0,
            a.useEffect)( () => {
                if (!f)
                    return;
                let e = window.setInterval( () => y({
                    name: b(g.length),
                    amount: b(p.length)
                }), 60);
                return () => {
                    window.clearInterval(e),
                    y(null)
                }
            }
            , [f]),
            (0,
            t.jsxs)("svg", {
                ref: l,
                className: [h.default.root, e].filter(Boolean).join(" "),
                "data-private": u?.private || void 0,
                "data-hidden": u?.hidden || void 0,
                viewBox: "0 0 1200 900",
                role: "img",
                "aria-labelledby": r,
                children: [(0,
                t.jsx)("title", {
                    id: r,
                    children: "A transaction moves onto a private chain, and its counterparty and amount are hidden"
                }), (0,
                t.jsx)("rect", {
                    className: h.default.background,
                    width: "1200",
                    height: "900"
                }), (0,
                t.jsxs)("g", {
                    className: h.default.art,
                    children: [(0,
                    t.jsx)("rect", {
                        className: h.default.ring,
                        x: "151",
                        y: "151",
                        width: "898",
                        height: "598",
                        rx: "86",
                        strokeWidth: "2"
                    }), (0,
                    t.jsxs)("g", {
                        className: h.default.label,
                        children: [(0,
                        t.jsx)("rect", {
                            className: h.default.labelMask,
                            x: "457",
                            y: "123",
                            width: "287",
                            height: "54"
                        }), (0,
                        t.jsx)("path", {
                            className: h.default.labelIcon,
                            transform: "translate(491 129.5)",
                            fillRule: "evenodd",
                            clipRule: "evenodd",
                            d: "M20 3.333C16.318 3.333 13.333 6.318 13.333 10V15H6.667V36.667H33.333V15H26.667V10C26.667 6.318 23.682 3.333 20 3.333ZM25 15V10C25 7.239 22.762 5 20 5C17.239 5 15 7.239 15 10V15H25ZM20.833 22.5V29.167H19.167V22.5H20.833Z"
                        }), (0,
                        t.jsx)("text", {
                            className: h.default.labelText,
                            x: "541",
                            y: "149.5",
                            fontSize: "28.917",
                            children: "Live call"
                        })]
                    }), (0,
                    t.jsx)("rect", {
                        className: h.default.card,
                        x: "151",
                        y: "151",
                        width: "898",
                        height: "598",
                        rx: "49",
                        strokeWidth: "2"
                    }), (0,
                    t.jsxs)("g", {
                        className: h.default.content,
                        children: [(0,
                        t.jsx)("rect", {
                            className: h.default.bounds,
                            x: "150",
                            y: "150",
                            width: "900",
                            height: "600"
                        }), (0,
                        t.jsx)("text", {
                            className: h.default.text,
                            x: "210",
                            y: "243",
                            fontSize: "40",
                            children: "Inbound"
                        }), (0,
                        t.jsx)("rect", {
                            x: "210",
                            y: "404",
                            width: "80",
                            height: "80",
                            rx: "5",
                            fill: "#0b53bf"
                        }), (0,
                        t.jsx)("image", {
                            href: "/images/voice/phone.svg",
                            x: "210.83",
                            y: "404.83",
                            width: "78.33",
                            height: "78.33"
                        }), (0,
                        t.jsx)("text", {
                            className: `${h.default.text} ${h.default.clearName}`,
                            x: "315",
                            y: "444",
                            fontSize: "68",
                            children: v?.name ?? g
                        }), (0,
                        t.jsx)("text", {
                            className: `${h.default.text} ${h.default.clearAmount}`,
                            x: "990",
                            y: "444",
                            fontSize: "68",
                            textAnchor: "end",
                            children: v?.amount ?? p
                        }), (0,
                        t.jsx)("text", {
                            className: `${h.default.text} ${h.default.hiddenCurrency}`,
                            x: "774",
                            y: "444",
                            fontSize: "68",
                            textAnchor: "end",
                            children: "$"
                        }), [...m, ...x].map( (e, a) => (0,
                        t.jsx)("rect", {
                            className: h.default.dot,
                            "data-index": a,
                            x: e,
                            y: "426",
                            width: "36",
                            height: "36"
                        }, e)), (0,
                        t.jsx)("line", {
                            className: h.default.divider,
                            x1: "210",
                            y1: "555.44",
                            x2: "990",
                            y2: "555.44",
                            strokeWidth: "2.88"
                        }), (0,
                        t.jsx)("text", {
                            className: `${h.default.text} ${h.default.mono}`,
                            x: "210",
                            y: "657",
                            fontSize: "36",
                            children: "call_0142"
                        })]
                    })]
                })]
            })
        },
        settings: function({className: e}) {
            let l = (0,
            a.useRef)(null)
              , r = (0,
            a.useId)()
              , n = (0,
            o.f)()
              , [i,s] = (0,
            a.useState)(W)
              , [c,d] = (0,
            a.useState)(!1)
              , [u,f] = (0,
            a.useState)(!1);
            (0,
            a.useEffect)( () => {
                let e = l.current;
                if (!e)
                    return;
                let t = new IntersectionObserver( ([e]) => d(!!e?.isIntersecting),{
                    threshold: .3
                });
                return t.observe(e),
                () => t.disconnect()
            }
            , []),
            (0,
            a.useEffect)( () => {
                if (!c || n || u)
                    return;
                let e = 0
                  , t = window.setInterval( () => {
                    let t = k[e % k.length] ?? 0;
                    s(e => e.map( (e, a) => a === t ? !e : e)),
                    e += 1
                }
                , 1500);
                return () => window.clearInterval(t)
            }
            , [c, n, u]);
            let h = e => {
                f(!0),
                s(t => t.map( (t, a) => a === e ? !t : t))
            }
            ;
            return (0,
            t.jsxs)("svg", {
                ref: l,
                className: [y.default.root, e].filter(Boolean).join(" "),
                viewBox: "0 0 1200 900",
                role: "group",
                "aria-labelledby": r,
                children: [(0,
                t.jsx)("title", {
                    id: r,
                    children: "Agent settings"
                }), (0,
                t.jsx)("rect", {
                    className: y.default.background,
                    width: "1200",
                    height: "900"
                }), (0,
                t.jsxs)("g", {
                    className: y.default.art,
                    children: [(0,
                    t.jsx)("rect", {
                        className: y.default.card,
                        x: "151",
                        y: "151",
                        width: "898",
                        height: "603",
                        rx: "49",
                        strokeWidth: "2"
                    }), (0,
                    t.jsxs)("g", {
                        className: y.default.icon,
                        transform: "translate(210 213.69)",
                        strokeWidth: "2.5",
                        "aria-hidden": "true",
                        children: [(0,
                        t.jsx)("path", {
                            d: "M30 6.25L51.25 18.125V41.875L30 53.75L8.75 41.875V18.125L30 6.25Z"
                        }), (0,
                        t.jsx)("circle", {
                            cx: "30",
                            cy: "30",
                            r: "8.75"
                        })]
                    }), (0,
                    t.jsx)("text", {
                        className: y.default.text,
                        x: "286",
                        y: "243.69",
                        fontSize: "45",
                        "aria-hidden": "true",
                        children: "Agent Settings"
                    }), C.map(e => (0,
                    t.jsx)("line", {
                        className: y.default.divider,
                        x1: "210",
                        y1: e,
                        x2: "990",
                        y2: e,
                        strokeWidth: "2.94"
                    }, e)), w.map( (e, a) => (0,
                    t.jsxs)("g", {
                        className: y.default.row,
                        transform: `translate(0 ${e.y})`,
                        role: "switch",
                        "aria-checked": i[a],
                        "aria-label": e.label,
                        tabIndex: 0,
                        "data-checked": i[a] || void 0,
                        onClick: () => h(a),
                        onKeyDown: e => {
                            (" " === e.key || "Enter" === e.key) && (e.preventDefault(),
                            h(a))
                        }
                        ,
                        children: [(0,
                        t.jsx)("rect", {
                            className: y.default.hit,
                            x: "150",
                            y: "-73",
                            width: "900",
                            height: "146"
                        }), (0,
                        t.jsx)("text", {
                            className: y.default.text,
                            x: "210",
                            y: "0",
                            fontSize: "40",
                            "aria-hidden": "true",
                            children: e.label
                        }), (0,
                        t.jsx)("rect", {
                            className: y.default.focusRing,
                            x: "885.125",
                            y: "-36.073",
                            width: "112.875",
                            height: "72.146",
                            rx: "20",
                            strokeWidth: "3"
                        }), (0,
                        t.jsx)("rect", {
                            className: y.default.track,
                            x: "893.125",
                            y: "-28.073",
                            width: "96.875",
                            height: "56.146",
                            rx: "12",
                            strokeWidth: "2.5"
                        }), (0,
                        t.jsx)("rect", {
                            className: y.default.knob,
                            x: "904.698",
                            y: "-16.5",
                            width: "33",
                            height: "33",
                            rx: "7.5"
                        })]
                    }, e.label))]
                })]
            })
        },
        monitoring: function({className: e}) {
            let l = (0,
            a.useRef)(null)
              , r = (0,
            a.useId)()
              , n = (0,
            o.f)()
              , [i,s] = (0,
            a.useState)(!1)
              , [h,m] = (0,
            a.useState)(0)
              , [x,g] = (0,
            a.useState)("shift");
            (0,
            a.useEffect)( () => {
                let e = l.current;
                if (!e)
                    return;
                let t = new IntersectionObserver( ([e]) => s(!!e?.isIntersecting),{
                    threshold: .3
                });
                return t.observe(e),
                () => t.disconnect()
            }
            , []),
            (0,
            a.useEffect)( () => {
                if (!i || n)
                    return;
                let e = window.setTimeout( () => {
                    let e = f[x];
                    "shift" === e && m(e => e + 1),
                    g(e)
                }
                , u[x]);
                return () => window.clearTimeout(e)
            }
            , [i, n, x]);
            let p = "fill" === x
              , v = [h - 1, h, h + 1, h + 2].filter(e => e >= 0);
            return (0,
            t.jsxs)("svg", {
                ref: l,
                className: [c.default.root, e].filter(Boolean).join(" "),
                viewBox: "0 0 1200 900",
                role: "img",
                "aria-labelledby": r,
                children: [(0,
                t.jsx)("title", {
                    id: r,
                    children: "A feed of calls completing one after another"
                }), (0,
                t.jsx)("rect", {
                    className: c.default.background,
                    width: "1200",
                    height: "900"
                }), (0,
                t.jsx)("g", {
                    className: c.default.art,
                    children: (0,
                    t.jsx)("g", {
                        transform: "translate(150 231)",
                        children: v.map(e => {
                            let a = e - h
                              , l = d[e % d.length] ?? d[0];
                            return (0,
                            t.jsxs)("g", {
                                className: c.default.row,
                                "data-slot": a,
                                "data-filling": 1 === a && p || void 0,
                                children: [(0,
                                t.jsx)("line", {
                                    className: c.default.connectorLine,
                                    x1: "85",
                                    y1: "182",
                                    x2: "85",
                                    y2: "256",
                                    strokeWidth: "3",
                                    strokeDasharray: "9.25 9.25"
                                }), (0,
                                t.jsx)("rect", {
                                    className: c.default.connectorCover,
                                    x: "81",
                                    y: "180",
                                    width: "8",
                                    height: "78"
                                }), (0,
                                t.jsx)("rect", {
                                    className: c.default.squareBacking,
                                    width: "170",
                                    height: "170",
                                    rx: "20"
                                }), (0,
                                t.jsx)("rect", {
                                    className: c.default.square,
                                    x: "1",
                                    y: "1",
                                    width: "168",
                                    height: "168",
                                    rx: "19",
                                    strokeWidth: "2"
                                }), (0,
                                t.jsx)("path", {
                                    className: c.default.progress,
                                    d: "M85 1H150A19 19 0 0 1 169 20V150A19 19 0 0 1 150 169H20A19 19 0 0 1 1 150V20A19 19 0 0 1 20 1Z",
                                    pathLength: 1,
                                    strokeWidth: "2"
                                }), (0,
                                t.jsx)("g", {
                                    className: c.default.icon,
                                    transform: "translate(55 55)",
                                    children: l.icon.map(e => (0,
                                    t.jsx)("path", {
                                        d: e,
                                        fillRule: "evenodd",
                                        clipRule: "evenodd"
                                    }, e))
                                }), (0,
                                t.jsx)("text", {
                                    className: c.default.text,
                                    x: "240",
                                    y: "50.53",
                                    fontSize: "45",
                                    children: l.label
                                }), (0,
                                t.jsx)("text", {
                                    className: `${c.default.text} ${c.default.meta}`,
                                    x: "240",
                                    y: "111.6",
                                    fontSize: "40",
                                    children: "1 min ago"
                                }), (0,
                                t.jsx)("text", {
                                    className: `${c.default.text} ${c.default.date}`,
                                    x: "918",
                                    y: "50.53",
                                    fontSize: "40",
                                    textAnchor: "end",
                                    children: "Oct 15"
                                })]
                            }, e)
                        }
                        )
                    })
                })]
            })
        }
    };
    function L({name: e, className: a}) {
        let l = I[e];
        return l ? (0,
        t.jsx)(l, {
            className: a
        }) : null
    }
    function $(e) {
        return "string" == typeof e && e in I
    }
    var M = e.i(720875);
    function S({image: e, graphic: a, title: l, description: r, className: n}) {
        let i = $(a);
        return (0,
        t.jsxs)("article", {
            className: [M.default.card, n].filter(Boolean).join(" "),
            children: [i ? (0,
            t.jsx)("figure", {
                className: M.default.media,
                children: (0,
                t.jsx)(L, {
                    name: a,
                    className: M.default.graphic
                })
            }) : e?.src ? (0,
            t.jsx)("figure", {
                className: M.default.media,
                children: (0,
                t.jsx)(s.default, {
                    src: e.src,
                    alt: e.alt,
                    width: e.width ?? 4e3,
                    height: e.height ?? 3e3,
                    sizes: "(min-width: 1024px) 50vw, 100vw",
                    className: M.default.image,
                    draggable: !1
                })
            }) : null, (0,
            t.jsxs)("div", {
                className: M.default.body,
                children: [(0,
                t.jsx)("p", {
                    className: `xs ${M.default.title}`,
                    children: l
                }), (0,
                t.jsx)("p", {
                    className: `xs ${M.default.description}`,
                    children: r
                })]
            })]
        })
    }
    var G = e.i(575002);
    function q({logo: e, title: a, cta: n, className: i}) {
        return (0,
        t.jsxs)("article", {
            className: [G.default.card, i].filter(Boolean).join(" "),
            children: [(0,
            t.jsx)(s.default, {
                src: e.src,
                alt: e.alt,
                width: e.width,
                height: e.height,
                className: G.default.logo
            }), (0,
            t.jsxs)("div", {
                className: G.default.content,
                children: [(0,
                t.jsx)("h3", {
                    className: `s ${G.default.title}`,
                    children: a
                }), n && (0,
                t.jsx)(l.f, {
                    href: n.href,
                    "aria-label": (0,
                    r._)(n.label, a),
                    ...(0,
                    r.a)(n.isExternal),
                    children: n.label
                })]
            })]
        })
    }
    function T(e, t) {
        return t ? -e.scrollLeft : e.scrollLeft
    }
    function R(e) {
        if (!e || "none" === e)
            return "none";
        let t = e.trim().split(/\s+/)
          , a = 2 === t.length ? t[1] : t[0];
        return "center" === a || "end" === a ? a : "start"
    }
    var V = new WeakMap;
    function E(e, t, a="smooth") {
        let l = V.get(e)
          , r = l?.pages ?? function(e) {
            let t = e.getBoundingClientRect()
              , a = getComputedStyle(e)
              , l = "rtl" === a.direction
              , r = parseFloat(a.scrollPaddingInlineStart) || 0
              , n = parseFloat(a.scrollPaddingInlineEnd) || 0
              , i = Math.max(e.scrollWidth - e.clientWidth, 0)
              , s = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT)
              , o = []
              , c = s.nextNode();
            for (; c; ) {
                let a = c
                  , d = getComputedStyle(a)
                  , u = R(d.scrollSnapAlign);
                if ("none" !== u) {
                    let s = function(e, t, a, l, r, n, i, s=getComputedStyle(t)) {
                        let o = t.getBoundingClientRect()
                          , c = (i ? l.right - o.right : o.left - l.left) + T(e, i)
                          , d = parseFloat(s.scrollMarginInlineStart) || 0
                          , u = parseFloat(s.scrollMarginInlineEnd) || 0
                          , f = c - d
                          , h = c + t.clientWidth + u
                          , m = e.clientWidth;
                        switch (a) {
                        case "end":
                            return h - m + n;
                        case "center":
                            return (f + h) / 2 - m / 2;
                        default:
                            return f - r
                        }
                    }(e, a, u, t, r, n, l, d);
                    o.push({
                        el: a,
                        align: u,
                        x: Math.min(Math.max(s, 0), i)
                    })
                }
                c = s.nextNode()
            }
            return o.sort( (e, t) => e.x - t.x),
            o.reduce( (e, t) => ((0 === e.length || Math.abs(e[e.length - 1].x - t.x) > 1) && e.push(t),
            e), [])
        }(e)
          , n = l?.rtl ?? "rtl" === getComputedStyle(e).direction;
        if (r.length) {
            let l = function(e, t, a) {
                if ("next" === a) {
                    for (let a = 0; a < e.length; a++)
                        if (e[a].x > t + 1 && e[a].el.isConnected)
                            return e[a]
                } else
                    for (let a = e.length - 1; a >= 0; a--)
                        if (e[a].x < t - 1 && e[a].el.isConnected)
                            return e[a];
                return null
            }(r, T(e, n), t);
            if (!l)
                return;
            l.el.scrollIntoView({
                block: "nearest",
                inline: l.align,
                behavior: a
            });
            return
        }
        let i = .85 * e.clientWidth * ("next" === t ? 1 : -1);
        e.scrollBy({
            left: n ? -i : i,
            behavior: a
        })
    }
    var P = "--blossom-"
      , F = {
        prev: `${P}prev`,
        next: `${P}next`,
        gotoPrefix: `${P}goto-`
    };
    function B(e, t, a={}) {
        e?.dispatchEvent(new CustomEvent("command",{
            bubbles: !1,
            detail: {
                command: t,
                ...a
            }
        }))
    }
    function H(e) {
        return "auto" === e || "smooth" === e || "instant" === e ? e : void 0
    }
    var A = Symbol.for("blossom-carousel.navigation.registry");
    function O(e) {
        let t = e[A];
        t && (t.count--,
        t.count <= 0 && (e.removeEventListener("command", t.handler),
        delete e[A]))
    }
    var U = !1;
    Symbol.for("blossom-carousel.navigation.observers");
    var Q = new Map
      , D = (0,
    a.forwardRef)( ({children: l, as: r="div", repeat: n=!1, load: i="conditional", ...s}, o) => {
        var c, d;
        let u = (0,
        a.useRef)(null)
          , f = (0,
        a.useRef)(null);
        return s.id && (c = s.id,
        d = function e(t) {
            let l = 0;
            return a.Children.forEach(t, t => {
                var r;
                if (!(0,
                a.isValidElement)(t))
                    return;
                (r = t.props) && "object" == typeof r && "data-blossom-slide"in r && l++;
                let n = t.props?.children;
                void 0 !== n && (l += e(n))
            }
            ),
            l
        }(l),
        Q.set(c, d)),
        (0,
        a.useEffect)( () => {
            let t = u.current;
            if (!t)
                return;
            let a = function(e) {
                U || typeof document > "u" || (U = !0,
                "u" > typeof HTMLButtonElement && "commandForElement"in HTMLButtonElement.prototype || document.addEventListener("click", e => {
                    let t = e.target?.closest?.("button[commandfor]");
                    if (!t)
                        return;
                    let a = t.getAttribute("commandfor")
                      , l = t.getAttribute("command");
                    a && l && document.getElementById(a)?.dispatchEvent(new CustomEvent("command",{
                        bubbles: !1,
                        detail: {
                            command: l,
                            source: t
                        }
                    }))
                }
                ));
                let t = e[A];
                if (t)
                    return t.count++,
                    () => O(e);
                let a = t => {
                    let a, l = t.detail, r = t.command ?? l?.command;
                    "string" == typeof r && r.startsWith(P) && function(e, t, a) {
                        if (t === F.prev)
                            E(e, "prev", a);
                        else if (t === F.next)
                            E(e, "next", a);
                        else if (t.startsWith(F.gotoPrefix)) {
                            let l, r = Number.parseInt(t.slice(F.gotoPrefix.length), 10);
                            if (Number.isNaN(r) || r < 0)
                                return;
                            let n = V.get(e)?.markers[r]
                              , i = n?.el.isConnected ? n : void 0
                              , s = i?.el ?? Array.from(e.querySelectorAll("[data-blossom-slide]"))[r];
                            if (!s)
                                return;
                            let o = i?.align ?? ("none" === (l = R(getComputedStyle(s).scrollSnapAlign)) ? "start" : l);
                            s.scrollIntoView({
                                block: "nearest",
                                inline: o,
                                behavior: a
                            })
                        }
                    }(e, r, (a = t.detail,
                    H(a?.behavior) || (H((t.source ?? a?.source ?? null)?.getAttribute?.("data-blossom-behavior")) ?? "smooth")))
                }
                ;
                return e.addEventListener("command", a),
                e[A] = {
                    count: 1,
                    handler: a
                },
                () => O(e)
            }(t);
            if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches && "always" !== i)
                return a;
            let l = !1;
            return e.A(990760).then( ({Blossom: e}) => {
                if (l || !u.current)
                    return;
                let t = e(u.current, {
                    repeat: n
                });
                f.current = t,
                t.init()
            }
            ),
            () => {
                a(),
                l = !0,
                f.current?.destroy(),
                f.current = null
            }
        }
        , [n, i]),
        (0,
        a.useImperativeHandle)(o, () => {
            var e;
            return {
                ...(e = () => u.current,
                {
                    prev: t => B(e(), F.prev, t),
                    next: t => B(e(), F.next, t),
                    goTo: (t, a) => B(e(), `${F.gotoPrefix}${t}`, a)
                }),
                get element() {
                    return u.current
                }
            }
        }
        , []),
        (0,
        t.jsx)(r, {
            ref: u,
            "blossom-carousel": "true",
            ...s,
            children: l
        })
    }
    );
    D.displayName = "BlossomCarousel",
    (0,
    a.createContext)(null),
    F.gotoPrefix;
    var Y = e.i(177479);
    function X({logos: e, className: l}) {
        let r = (0,
        a.useRef)(null)
          , n = Array.from({
            length: Math.max(1, Math.ceil(22 / Math.max(e.length, 1)))
        }, () => e).flat();
        return ((0,
        a.useEffect)( () => {
            let e = r.current?.element;
            if (!e || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
                return;
            let t = 0
              , a = null
              , l = !1
              , n = e.scrollLeft
              , i = e.scrollLeft
              , s = Array.from(e.children).map(e => ({
                slide: e,
                tile: e.firstElementChild,
                center: 0,
                scale: 1,
                offset: 0
            }))
              , o = r => {
                t = requestAnimationFrame(o);
                let c = null === a ? 0 : Math.min(r - a, 100) / 1e3;
                a = r,
                e.scrollLeft !== i ? n = e.scrollLeft : l || (n += 18 * c,
                e.scrollTo({
                    left: n,
                    behavior: "instant"
                })),
                i = e.scrollLeft,
                ( () => {
                    let e, t = s[0];
                    if (!t)
                        return;
                    let a = window.innerWidth / 2
                      , l = t.tile.offsetWidth
                      , r = t.slide.getBoundingClientRect().width - l;
                    for (let e of s) {
                        let t = e.slide.getBoundingClientRect();
                        e.center = t.left + t.width / 2;
                        let l = Math.min(Math.abs(e.center - a) / Math.max(a, 1), 1);
                        e.scale = .59 + (1 - .59) * Math.cos(l * Math.PI / 2)
                    }
                    let n = [...s].sort( (e, t) => e.center - t.center);
                    for (let t of n) {
                        let a = e ? l * (e.scale + t.scale) / 2 + r : 0;
                        t.offset = e ? e.offset + a - (t.center - e.center) : 0,
                        e = t
                    }
                    let i = n.findIndex(e => e.center >= a)
                      , o = n[i]
                      , c = n[i - 1]
                      , d = e?.offset ?? 0;
                    for (let e of (o && (d = c ? c.offset + (a - c.center) / (o.center - c.center || 1) * (o.offset - c.offset) : o.offset),
                    s))
                        e.tile.style.scale = String(e.scale),
                        e.tile.style.translate = `${e.offset - d}px 0`
                }
                )()
            }
              , c = new IntersectionObserver( ([e]) => {
                cancelAnimationFrame(t),
                t = 0,
                e?.isIntersecting && (a = null,
                t = requestAnimationFrame(o))
            }
            );
            c.observe(e);
            let d = () => {
                l = !0
            }
              , u = () => {
                l = !1
            }
            ;
            return e.addEventListener("pointerdown", d),
            window.addEventListener("pointerup", u),
            window.addEventListener("pointercancel", u),
            () => {
                c.disconnect(),
                cancelAnimationFrame(t),
                e.removeEventListener("pointerdown", d),
                window.removeEventListener("pointerup", u),
                window.removeEventListener("pointercancel", u)
            }
        }
        , [n.length]),
        e.length) ? (0,
        t.jsx)(D, {
            ref: r,
            as: "ul",
            repeat: !0,
            className: [Y.default.track, l].filter(Boolean).join(" "),
            children: n.map( (a, l) => (0,
            t.jsx)("li", {
                className: Y.default.item,
                "aria-hidden": l >= e.length || void 0,
                children: (0,
                t.jsxs)("div", {
                    className: Y.default.tile,
                    children: [(0,
                    t.jsx)(s.default, {
                        src: a.src,
                        alt: "",
                        width: 64,
                        height: 64,
                        draggable: !1,
                        className: Y.default.logo
                    }), a.alt ? (0,
                    t.jsx)("span", {
                        className: `micro ${Y.default.label}`,
                        children: a.alt
                    }) : null]
                })
            }, l))
        }) : null
    }
    var J = e.i(768872);
    function z({number: e, title: a, description: l, className: r}) {
        return (0,
        t.jsxs)("article", {
            className: [J.default.card, r].filter(Boolean).join(" "),
            children: [(0,
            t.jsx)("p", {
                className: `xxl ${J.default.number}`,
                children: e
            }), (0,
            t.jsxs)("div", {
                className: J.default.body,
                children: [(0,
                t.jsx)("p", {
                    className: `xs ${J.default.title}`,
                    children: a
                }), (0,
                t.jsx)("p", {
                    className: `xs ${J.default.description}`,
                    children: l
                })]
            })]
        })
    }
    var Z = e.i(817389);
    function K() {
        return (0,
        t.jsx)("svg", {
            viewBox: "0 0 14 11",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.5",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": !0,
            focusable: "false",
            children: (0,
            t.jsx)("path", {
                d: "M1 5.5 5 9.5 13 1.5"
            })
        })
    }
    function ee({icon: e, title: a, description: n, features: i, cta: o, className: c}) {
        return (0,
        t.jsxs)("article", {
            className: [Z.default.card, c].filter(Boolean).join(" "),
            children: [(0,
            t.jsxs)("div", {
                className: Z.default.body,
                children: [(0,
                t.jsxs)("div", {
                    className: Z.default.head,
                    children: [(0,
                    t.jsx)("span", {
                        "aria-hidden": !0,
                        className: Z.default.icon,
                        children: "object" == typeof e && null !== e && "src"in e && "string" == typeof e.src ? e.src.toLowerCase().endsWith(".svg") ? (0,
                        t.jsx)("span", {
                            className: Z.default.iconMask,
                            style: {
                                "--icon-mask": `url(${e.src})`
                            }
                        }) : (0,
                        t.jsx)(s.default, {
                            src: e.src,
                            alt: e.alt,
                            width: 80,
                            height: 80
                        }) : null == e || "boolean" == typeof e || "string" == typeof e || "number" == typeof e || "object" == typeof e && "$$typeof"in e ? e : null
                    }), (0,
                    t.jsx)("h3", {
                        className: `m ${Z.default.title}`,
                        children: a
                    })]
                }), (0,
                t.jsx)("p", {
                    className: `xs ${Z.default.description}`,
                    children: n
                }), i && i.length > 0 && (0,
                t.jsx)("ul", {
                    className: Z.default.list,
                    children: i.map(e => (0,
                    t.jsxs)("li", {
                        className: Z.default.item,
                        children: [(0,
                        t.jsx)("span", {
                            "aria-hidden": !0,
                            className: Z.default.check,
                            children: (0,
                            t.jsx)(K, {})
                        }), (0,
                        t.jsx)("span", {
                            className: `xs ${Z.default.itemText}`,
                            children: e
                        })]
                    }, e))
                })]
            }), (0,
            t.jsx)("div", {
                className: Z.default.footer,
                children: (0,
                t.jsx)(l.f, {
                    href: o.href,
                    "aria-label": (0,
                    r._)(o.label, a),
                    ...(0,
                    r.a)(o.isExternal),
                    children: o.label
                })
            })]
        })
    }
    var et = e.i(172789);
    function ea() {
        return (0,
        t.jsx)("svg", {
            viewBox: "0 0 14 11",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.5",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": !0,
            focusable: "false",
            children: (0,
            t.jsx)("path", {
                d: "M1 5.5 5 9.5 13 1.5"
            })
        })
    }
    function el({title: e, description: a, features: l, className: r}) {
        return (0,
        t.jsxs)("article", {
            className: [et.default.card, r].filter(Boolean).join(" "),
            children: [(0,
            t.jsx)("h3", {
                className: `m ${et.default.title}`,
                children: e
            }), (0,
            t.jsxs)("div", {
                className: et.default.body,
                children: [(0,
                t.jsx)("div", {
                    className: et.default.descriptionColumn,
                    children: (0,
                    t.jsx)("p", {
                        className: `xs ${et.default.description}`,
                        children: a
                    })
                }), l && l.length > 0 && (0,
                t.jsx)("ul", {
                    className: et.default.list,
                    children: l.map(e => (0,
                    t.jsxs)("li", {
                        className: et.default.item,
                        children: [(0,
                        t.jsx)("span", {
                            "aria-hidden": !0,
                            className: et.default.check,
                            children: (0,
                            t.jsx)(ea, {})
                        }), (0,
                        t.jsx)("span", {
                            className: `xs ${et.default.itemText}`,
                            children: e
                        })]
                    }, e))
                })]
            })]
        })
    }
    var er = e.i(619250);
    function en({value: e, label: a, className: l}) {
        return (0,
        t.jsxs)("article", {
            className: [er.default.card, l].filter(Boolean).join(" "),
            children: [(0,
            t.jsx)("p", {
                className: `xxl ${er.default.value}`,
                children: e
            }), (0,
            t.jsx)("p", {
                className: `m ${er.default.label}`,
                children: a
            })]
        })
    }
    let ei = (0,
    e.i(770703).default)( () => e.A(100140).then(e => e.LottieIconPlayer), {
        loadableGenerated: {
            modules: [85493]
        },
        ssr: !1
    });
    function es(e) {
        return (0,
        t.jsx)(ei, {
            ...e
        })
    }
    var eo = e.i(942979);
    function ec({title: e, cta: a, icon: n, lottie: i, className: o}) {
        let c = [eo.default.card, o].filter(Boolean).join(" ");
        return (0,
        t.jsx)("article", {
            className: c,
            children: (0,
            t.jsxs)("div", {
                className: eo.default.inner,
                children: [(0,
                t.jsxs)("div", {
                    className: eo.default.header,
                    children: [(0,
                    t.jsx)("p", {
                        className: `s ${eo.default.title}`,
                        children: e
                    }), a.href ? (0,
                    t.jsx)(l.f, {
                        href: a.href,
                        "aria-label": (0,
                        r._)(a.label, e),
                        ...(0,
                        r.a)(a.isExternal),
                        children: a.label
                    }) : (0,
                    t.jsx)(l.f, {
                        children: a.label
                    })]
                }), (0,
                t.jsx)("div", {
                    className: eo.default.icon,
                    "aria-hidden": !i || !i.ariaLabel || void 0,
                    children: i ? (0,
                    t.jsx)(es, {
                        src: i.src,
                        ariaLabel: i.ariaLabel
                    }) : "object" == typeof n && null !== n && "src"in n && "string" == typeof n.src ? (0,
                    t.jsx)(s.default, {
                        src: n.src,
                        alt: n.alt,
                        width: n.width ?? 120,
                        height: n.height ?? 120
                    }) : null == n || "boolean" == typeof n || "string" == typeof n || "number" == typeof n || "object" == typeof n && "$$typeof"in n ? n : null
                })]
            })
        })
    }
    var ed = e.i(104768);
    function eu({title: e, description: a, icon: n, lottie: i, graphic: o, cta: c, className: d}) {
        let u = $(o);
        return (0,
        t.jsxs)("article", {
            className: [ed.default.card, d].filter(Boolean).join(" "),
            "data-graphic": u || void 0,
            children: [u ? (0,
            t.jsx)("figure", {
                className: ed.default.media,
                children: (0,
                t.jsx)(L, {
                    name: o,
                    className: ed.default.graphic
                })
            }) : i ? (0,
            t.jsx)("div", {
                className: ed.default.iconWrap,
                "aria-hidden": !i.ariaLabel || void 0,
                children: (0,
                t.jsx)(es, {
                    src: i.src,
                    ariaLabel: i.ariaLabel
                })
            }) : n && (0,
            t.jsx)("div", {
                className: ed.default.iconWrap,
                "aria-hidden": !0,
                children: "object" == typeof n && null !== n && "src"in n && "string" == typeof n.src ? n.src.toLowerCase().endsWith(".svg") ? (0,
                t.jsxs)(t.Fragment, {
                    children: [(0,
                    t.jsx)("img", {
                        src: n.src,
                        alt: n.alt,
                        className: ed.default.icon
                    }), (0,
                    t.jsx)("span", {
                        className: ed.default.iconMask,
                        style: {
                            "--icon-mask": `url(${n.src})`
                        }
                    })]
                }) : (0,
                t.jsx)(s.default, {
                    src: n.src,
                    alt: n.alt,
                    fill: !0,
                    sizes: "120px",
                    className: ed.default.icon
                }) : n
            }), (0,
            t.jsxs)("div", {
                className: ed.default.content,
                children: [(0,
                t.jsxs)("div", {
                    className: ed.default.text,
                    children: [(0,
                    t.jsx)("p", {
                        className: `xs ${ed.default.title}`,
                        children: e
                    }), (0,
                    t.jsx)("p", {
                        className: `xs ${ed.default.description}`,
                        children: a
                    })]
                }), c && (0,
                t.jsx)(l.f, {
                    href: c.href,
                    className: ed.default.cta,
                    "aria-label": (0,
                    r._)(c.label, e),
                    ...(0,
                    r.a)(c.isExternal),
                    children: c.label
                })]
            })]
        })
    }
    var ef = e.i(868682);
    function eh(e) {
        switch (e.variant) {
        case "number":
            return e.cards.map(e => (0,
            t.jsx)(z, {
                number: e.number,
                title: e.title,
                description: e.description,
                className: ef.default.card
            }, e.number));
        case "stats":
            return e.cards.map(e => (0,
            t.jsx)(en, {
                value: e.value,
                label: e.label,
                className: ef.default.card
            }, e.label));
        case "titleTextCta":
            return e.cards.map(e => (0,
            t.jsx)(eu, {
                title: e.title,
                description: e.description,
                icon: e.icon,
                lottie: e.lottie,
                graphic: e.graphic ?? void 0,
                cta: e.cta,
                className: ef.default.card
            }, e.title));
        case "comparison":
            return e.cards.map(e => (0,
            t.jsx)(S, {
                image: e.image ?? void 0,
                graphic: e.graphic ?? void 0,
                title: e.title,
                description: e.description,
                className: ef.default.card
            }, e.title));
        case "textCta":
            return e.cards.map(e => (0,
            t.jsx)(ec, {
                title: e.title,
                icon: e.icon,
                lottie: e.lottie,
                cta: e.cta,
                className: ef.default.card
            }, e.title));
        case "logo":
            return e.cards.map(e => (0,
            t.jsx)(q, {
                logo: e.logo,
                title: e.title,
                cta: e.cta,
                className: ef.default.card
            }, e._key));
        case "package":
            return e.cards.map(e => (0,
            t.jsx)(ee, {
                icon: e.icon,
                title: e.title,
                description: e.description,
                features: e.features,
                cta: e.cta,
                className: ef.default.card
            }, e.title))
        }
    }
    e.s(["SectionCards", 0, function(e) {
        let {title: l, description: r, cta: n, showHeader: s=!0, logos: o, className: c} = e
          , d = (0,
        a.useRef)(null)
          , [u,f] = (0,
        a.useState)( () => "u" < typeof IntersectionObserver);
        (0,
        a.useEffect)( () => {
            let e = d.current;
            if (!e || u || "u" < typeof IntersectionObserver)
                return;
            let t = new IntersectionObserver(e => {
                for (let a of e)
                    if (a.isIntersecting) {
                        f(!0),
                        t.disconnect();
                        break
                    }
            }
            ,{
                threshold: 0,
                rootMargin: "0px 0px -15% 0px"
            });
            return t.observe(e),
            () => t.disconnect()
        }
        , [u]);
        let h = [ef.default.tray, u ? ef.default.trayInView : ""].filter(Boolean).join(" ")
          , m = "package" === e.variant ? e.wideCard : void 0;
        return (0,
        t.jsxs)("section", {
            className: [ef.default.section, "full", c].filter(Boolean).join(" "),
            children: [s && (0,
            t.jsx)(i, {
                title: l ?? "",
                description: r,
                cta: n,
                version: "without-gap"
            }), o?.length ? (0,
            t.jsx)(X, {
                logos: o,
                className: ef.default.logoCarousel
            }) : null, (0,
            t.jsx)("div", {
                className: ef.default.layout,
                children: (0,
                t.jsxs)("div", {
                    ref: d,
                    className: h,
                    children: [(0,
                    t.jsx)("div", {
                        className: [ef.default.cardsRow, "package" === e.variant ? ef.default.cardsRowPackage : ""].filter(Boolean).join(" "),
                        children: (0,
                        t.jsx)(eh, {
                            ...e
                        })
                    }), m && (0,
                    t.jsx)(el, {
                        title: m.title,
                        description: m.description,
                        features: m.features,
                        className: ef.default.wideCard
                    })]
                })
            })]
        })
    }
    ], 921982)
}
, 685620, e => {
    e.v({
        root: "Y6inFG_root"
    })
}
, 204174, e => {
    "use strict";
    var t = e.i(843476)
      , a = e.i(271645)
      , l = e.i(921982)
      , r = e.i(588294)
      , n = e.i(642257)
      , i = e.i(685620);
    e.s(["SectionCardsTabbedText", 0, function({cards: e, tabbedText: s, className: o}) {
        let c = (0,
        a.useRef)(null)
          , d = (0,
        n.useThemeOverride)();
        return ((0,
        a.useEffect)( () => {
            let e = c.current;
            if (!e)
                return;
            let t = new IntersectionObserver( ([e]) => d(e?.isIntersecting ? "dark" : null),{
                rootMargin: "-50% 0px -50% 0px"
            });
            return t.observe(e),
            () => {
                t.disconnect(),
                d(null)
            }
        }
        , [d]),
        e || s) ? (0,
        t.jsxs)("div", {
            ref: c,
            className: [i.default.root, "full", o].filter(Boolean).join(" "),
            children: [e ? (0,
            t.jsx)(l.SectionCards, {
                ...e
            }) : null, s ? (0,
            t.jsx)(r.TabbedText, {
                ...s
            }) : null]
        }) : null
    }
    ], 204174)
}
, 795789, e => {
    "use strict";
    var t = e.i(843476)
      , a = e.i(325164)
      , l = e.i(271645)
      , r = e.i(37132);
    let n = "(max-width: 1023.98px)"
      , i = e => {
        let t = window.matchMedia(n);
        return t.addEventListener("change", e),
        () => t.removeEventListener("change", e)
    }
      , s = () => window.matchMedia(n).matches
      , o = () => !1
      , c = e => e.width && e.height ? {
        width: e.width,
        height: e.height
    } : {
        width: Math.round(100 * e.ratio),
        height: 100
    };
    e.s(["CaseLogosBoard", 0, function({tiles: e, resting: n}) {
        let[d,u] = (0,
        l.useState)(null)
          , [f,h] = (0,
        l.useState)(0)
          , m = (0,
        l.useSyncExternalStore)(i, s, o)
          , x = n ? [n, ...e] : e
          , g = +!!n
          , p = d ?? (m ? f : 0)
          , v = x[p] ?? x[0]
          , [b,j] = (0,
        l.useState)(!1)
          , _ = (0,
        l.useRef)(null)
          , [N,y] = (0,
        l.useState)(!1)
          , w = Array.from(new Map((b || m && N ? x : [x[0], v]).map(e => e.background).filter(e => !!e).map(e => [e.src, e])).values());
        return (0,
        l.useEffect)( () => {
            let e = _.current;
            if (!e)
                return;
            let t = new IntersectionObserver( ([e]) => {
                e?.isIntersecting && (y(!0),
                t.disconnect())
            }
            ,{
                threshold: .4
            });
            return t.observe(e),
            () => t.disconnect()
        }
        , []),
        (0,
        l.useEffect)( () => {
            if (!m || !N || null !== d || x.length < 2)
                return;
            let e = window.setInterval( () => h(e => (e + 1) % x.length), 4e3);
            return () => window.clearInterval(e)
        }
        , [m, N, d, x.length]),
        (0,
        t.jsxs)("div", {
            className: r.default.container,
            onMouseEnter: () => j(!0),
            onFocus: () => j(!0),
            children: [(0,
            t.jsx)("ul", {
                ref: _,
                className: r.default.tiles,
                onMouseLeave: e => {
                    e.currentTarget.contains(document.activeElement) || u(null)
                }
                ,
                children: e.map( (e, l) => {
                    let n = l + g;
                    return (0,
                    t.jsx)("li", {
                        className: r.default.tile,
                        children: (0,
                        t.jsx)("button", {
                            type: "button",
                            className: r.default.tileButton,
                            "aria-label": `${e.alt} — ${e.value}, ${e.caption}`,
                            onMouseEnter: () => u(n),
                            onFocus: () => u(n),
                            onBlur: () => u(null),
                            onClick: () => u(n),
                            children: e.markup ? (0,
                            t.jsx)("span", {
                                "aria-hidden": !0,
                                className: r.default.tileLogo,
                                style: {
                                    "--case-logos-logo-ratio": `${e.ratio}`
                                },
                                dangerouslySetInnerHTML: {
                                    __html: e.markup
                                }
                            }) : (0,
                            t.jsx)(a.default, {
                                src: e.src,
                                alt: "",
                                ...c(e),
                                sizes: "(min-width: 1024px) 126px, 70px",
                                className: r.default.tileLogo,
                                style: {
                                    "--case-logos-logo-ratio": `${e.ratio}`
                                }
                            })
                        })
                    }, e.id)
                }
                )
            }), (0,
            t.jsxs)("article", {
                className: r.default.feature,
                "data-theme": "dark",
                children: [w.map(e => (0,
                t.jsx)(a.default, {
                    src: e.src,
                    alt: "",
                    width: e.width,
                    height: e.height,
                    sizes: "(min-width: 1024px) 343px, 100vw",
                    className: r.default.featureBackground,
                    "data-active": e.src === v.background?.src || void 0,
                    "aria-hidden": !0
                }, e.src)), v.featureMarkup ? (0,
                t.jsx)("span", {
                    role: "img",
                    "aria-label": v.alt,
                    className: `${r.default.featureLogo} ${r.default.featureLogoInline}`,
                    style: {
                        "--case-logos-logo-ratio": `${v.featureRatio}`
                    },
                    dangerouslySetInnerHTML: {
                        __html: v.featureMarkup
                    }
                }, `logo-${p}`) : (0,
                t.jsx)(a.default, {
                    src: v.src,
                    alt: v.alt,
                    ...c(v),
                    sizes: "(min-width: 1024px) 126px, 90px",
                    className: r.default.featureLogo
                }, `logo-${p}`), (0,
                t.jsxs)("div", {
                    className: r.default.featureText,
                    children: [(0,
                    t.jsx)("p", {
                        className: `xxl ${r.default.featureValue}${/ /.test(v.value) ? " ae-longValue" : ""}`,
                        children: v.value
                    }), (0,
                    t.jsx)("p", {
                        className: `xxs ${r.default.featureCaption}`,
                        children: v.caption
                    })]
                }, `text-${p}`)]
            })]
        })
    }
    ])
}
, 37132, e => {
    e.v({
        caseLogosSwapIn: "VyIsOa_caseLogosSwapIn",
        container: "VyIsOa_container",
        feature: "VyIsOa_feature",
        featureBackground: "VyIsOa_featureBackground",
        featureCaption: "VyIsOa_featureCaption",
        featureLogo: "VyIsOa_featureLogo",
        featureLogoInline: "VyIsOa_featureLogoInline",
        featureText: "VyIsOa_featureText",
        featureValue: "VyIsOa_featureValue",
        layout: "VyIsOa_layout",
        section: "VyIsOa_section",
        tile: "VyIsOa_tile",
        tileButton: "VyIsOa_tileButton",
        tileLogo: "VyIsOa_tileLogo",
        tiles: "VyIsOa_tiles"
    })
}
, 153460, e => {
    e.v({
        canvas: "gVHohq_canvas",
        configCardEnter: "gVHohq_configCardEnter",
        container: "gVHohq_container",
        controls: "gVHohq_controls",
        description: "gVHohq_description",
        feature: "gVHohq_feature",
        featurePos1: "gVHohq_featurePos1",
        featurePos2: "gVHohq_featurePos2",
        featurePos3: "gVHohq_featurePos3",
        featureTitle: "gVHohq_featureTitle",
        featuresScroller: "gVHohq_featuresScroller",
        featuresTrack: "gVHohq_featuresTrack",
        grid: "gVHohq_grid",
        inView: "gVHohq_inView",
        intro: "gVHohq_intro",
        introCta: "gVHohq_introCta",
        media: "gVHohq_media",
        mediaIcon: "gVHohq_mediaIcon",
        mediaImage: "gVHohq_mediaImage",
        mediaMark: "gVHohq_mediaMark",
        navigation: "gVHohq_navigation",
        option: "gVHohq_option",
        optionPos1: "gVHohq_optionPos1",
        optionPos2: "gVHohq_optionPos2",
        optionPos3: "gVHohq_optionPos3",
        optionPos4: "gVHohq_optionPos4",
        optionPos5: "gVHohq_optionPos5",
        optionPos6: "gVHohq_optionPos6",
        options: "gVHohq_options",
        pattern: "gVHohq_pattern",
        section: "gVHohq_section",
        title: "gVHohq_title"
    })
}
, 785945, e => {
    "use strict";
    var t = e.i(843476)
      , a = e.i(325164)
      , l = e.i(271645);
    e.i(231253);
    var r = e.i(259839)
      , n = e.i(8323);
    function i({label: e, active: a=!1, className: l, type: r="button", role: s="switch", ...o}) {
        let c = "tab" === s;
        return (0,
        t.jsx)("button", {
            type: r,
            role: s,
            "aria-checked": c ? void 0 : a,
            "aria-selected": c ? a : void 0,
            "data-state": a ? "active" : "inactive",
            className: [n.default.toggle, "micro", l].filter(Boolean).join(" "),
            ...o,
            children: (0,
            t.jsx)("span", {
                className: n.default.label,
                children: e
            })
        })
    }
    var s = e.i(312637)
      , o = e.i(153460);
    let c = [o.default.featurePos1, o.default.featurePos2, o.default.featurePos3]
      , d = [o.default.optionPos1, o.default.optionPos2, o.default.optionPos3, o.default.optionPos4, o.default.optionPos5, o.default.optionPos6];
    function u() {
        return (0,
        t.jsxs)("svg", {
            className: o.default.mediaMark,
            viewBox: "0 0 131 131",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1",
            "aria-hidden": !0,
            focusable: "false",
            children: [(0,
            t.jsx)("ellipse", {
                cx: "65.5",
                cy: "65.5",
                rx: "65",
                ry: "40"
            }), (0,
            t.jsx)("ellipse", {
                cx: "65.5",
                cy: "65.5",
                rx: "40",
                ry: "65"
            })]
        })
    }
    e.s(["SectionConfigurator", 0, function({title: e, description: n, cta: f, tabs: h, defaultActiveIndex: m=0, className: x}) {
        let g = Math.min(Math.max(m, 0), Math.max(h.length - 1, 0))
          , [p,v] = (0,
        l.useState)(g)
          , [b,j] = (0,
        l.useState)(g)
          , [_,N] = (0,
        l.useState)(!1)
          , [y,w] = (0,
        l.useState)( () => "u" < typeof IntersectionObserver)
          , C = h[b]
          , W = (0,
        l.useRef)(null)
          , k = (0,
        l.useRef)(null)
          , I = (0,
        l.useRef)(null)
          , L = (0,
        l.useRef)(!1)
          , {offsets: $, setOffsets: M, onPointerDown: S, onPointerMove: G, onPointerEnd: q} = function(e, t) {
            let[a,r] = (0,
            l.useState)({})
              , n = (0,
            l.useRef)(null)
              , i = (0,
            l.useRef)({});
            (0,
            l.useEffect)( () => {
                let e = i.current;
                return () => {
                    for (let t in e) {
                        let a = e[t];
                        a && cancelAnimationFrame(a.frame)
                    }
                }
            }
            , []);
            let s = (0,
            l.useCallback)( (l, r) => {
                if (!t.current)
                    return;
                let s = e.current;
                if (!s)
                    return;
                let o = l.currentTarget
                  , c = i.current[r];
                c && (cancelAnimationFrame(c.frame),
                delete i.current[r],
                delete o.dataset.inertia);
                let d = a[r] ?? {
                    x: 0,
                    y: 0
                }
                  , u = o.getBoundingClientRect()
                  , f = s.getBoundingClientRect();
                n.current = {
                    key: r,
                    pointerId: l.pointerId,
                    startX: l.clientX,
                    startY: l.clientY,
                    origX: d.x,
                    origY: d.y,
                    naturalLeft: u.left - f.left - d.x,
                    naturalTop: u.top - f.top - d.y,
                    elementWidth: u.width,
                    elementHeight: u.height,
                    element: o,
                    lastSampleX: l.clientX,
                    lastSampleY: l.clientY,
                    lastSampleT: l.timeStamp || performance.now(),
                    velocityX: 0,
                    velocityY: 0
                },
                o.setPointerCapture(l.pointerId),
                o.dataset.dragging = "true"
            }
            , [e, t, a])
              , o = (0,
            l.useCallback)(t => {
                let a = n.current;
                if (!a || a.pointerId !== t.pointerId)
                    return;
                let l = e.current;
                if (!l)
                    return;
                let i = t.clientX - a.startX
                  , s = t.clientY - a.startY
                  , o = a.origX + i
                  , c = a.origY + s
                  , d = l.getBoundingClientRect()
                  , u = a.naturalLeft + o
                  , f = a.naturalTop + c
                  , h = d.width - a.elementWidth
                  , m = d.height - a.elementHeight;
                u < 0 ? o -= u : u > h && (o -= u - h),
                f < 0 ? c -= f : f > m && (c -= f - m);
                let x = t.timeStamp || performance.now()
                  , g = x - a.lastSampleT;
                if (g > 0) {
                    let e = (t.clientX - a.lastSampleX) / g
                      , l = (t.clientY - a.lastSampleY) / g;
                    a.velocityX = .4 * a.velocityX + .6 * e,
                    a.velocityY = .4 * a.velocityY + .6 * l,
                    a.lastSampleX = t.clientX,
                    a.lastSampleY = t.clientY,
                    a.lastSampleT = x
                }
                r(e => ({
                    ...e,
                    [a.key]: {
                        x: o,
                        y: c
                    }
                }))
            }
            , [e])
              , c = (0,
            l.useCallback)(t => {
                let a = n.current;
                if (!a || a.pointerId !== t.pointerId)
                    return;
                try {
                    a.element.releasePointerCapture(t.pointerId)
                } catch {}
                delete a.element.dataset.dragging,
                n.current = null;
                let l = e.current;
                if (!l)
                    return;
                let s = .45 * a.velocityX
                  , o = .45 * a.velocityY;
                if (.04 > Math.hypot(s, o))
                    return;
                let c = l.getBoundingClientRect().width - a.elementWidth
                  , d = l.getBoundingClientRect().height - a.elementHeight
                  , u = a.naturalLeft
                  , f = a.naturalTop
                  , h = a.origX + (t.clientX - a.startX)
                  , m = a.origY + (t.clientY - a.startY)
                  , x = u + h
                  , g = f + m;
                x < 0 ? h -= x : x > c && (h -= x - c),
                g < 0 ? m -= g : g > d && (m -= g - d);
                let p = a.key
                  , v = a.element;
                v.dataset.inertia = "true";
                let b = performance.now()
                  , j = e => {
                    let t = Math.min(e - b, 32);
                    b = e,
                    h += s * t,
                    m += o * t,
                    x = u + h,
                    g = f + m,
                    x < 0 ? (h -= x,
                    s = 0) : x > c && (h -= x - c,
                    s = 0),
                    g < 0 ? (m -= g,
                    o = 0) : g > d && (m -= g - d,
                    o = 0);
                    let a = Math.exp(-.004 * t);
                    if (s *= a,
                    o *= a,
                    r(e => ({
                        ...e,
                        [p]: {
                            x: h,
                            y: m
                        }
                    })),
                    .01 > Math.hypot(s, o)) {
                        delete v.dataset.inertia,
                        delete i.current[p];
                        return
                    }
                    i.current[p] = {
                        frame: requestAnimationFrame(j),
                        element: v
                    }
                }
                ;
                i.current[p] = {
                    frame: requestAnimationFrame(j),
                    element: v
                }
            }
            , [e]);
            return {
                offsets: a,
                setOffsets: r,
                onPointerDown: s,
                onPointerMove: o,
                onPointerEnd: c
            }
        }(k, L);
        (0,
        l.useEffect)( () => () => {
            null !== I.current && window.clearTimeout(I.current)
        }
        , []);
        let T = (0,
        l.useCallback)(e => {
            e !== p && (v(e),
            M({}),
            N(!0),
            null !== I.current && window.clearTimeout(I.current),
            I.current = window.setTimeout( () => {
                j(e),
                N(!1),
                I.current = null
            }
            , 220))
        }
        , [p]);
        (0,
        l.useEffect)( () => {
            let e = window.matchMedia("(min-width: 1024px)")
              , t = () => {
                L.current = e.matches
            }
            ;
            return t(),
            e.addEventListener("change", t),
            () => e.removeEventListener("change", t)
        }
        , []),
        (0,
        l.useEffect)( () => {
            let e = W.current;
            if (!e || "u" < typeof IntersectionObserver)
                return;
            let t = new IntersectionObserver(e => {
                for (let t of e)
                    w(t.isIntersecting)
            }
            ,{
                threshold: .25
            });
            return t.observe(e),
            () => t.disconnect()
        }
        , []);
        let R = (e, t) => {
            let a = $[e]
              , l = {
                "--enter-delay": `${90 * t}ms`
            };
            return a ? {
                ...l,
                "--drag-x": `${a.x}px`,
                "--drag-y": `${a.y}px`
            } : l
        }
        ;
        return (0,
        t.jsx)("section", {
            ref: W,
            className: [o.default.section, "full", y && o.default.inView, x].filter(Boolean).join(" "),
            children: (0,
            t.jsx)("div", {
                className: `grid ${o.default.grid}`,
                children: (0,
                t.jsxs)("div", {
                    ref: k,
                    className: o.default.container,
                    "data-theme": "dark",
                    "data-nav-theme": "dark",
                    "data-exiting": _ ? "true" : void 0,
                    children: [(0,
                    t.jsx)("div", {
                        className: o.default.pattern,
                        "aria-hidden": !0
                    }), (0,
                    t.jsxs)("div", {
                        className: o.default.intro,
                        children: [(0,
                        t.jsx)("h2", {
                            className: `${o.default.title} l`,
                            children: e
                        }), (0,
                        t.jsx)("p", {
                            className: `${o.default.description} xs`,
                            children: n
                        }), f && (0,
                        t.jsx)("div", {
                            "data-theme": "dark",
                            className: o.default.introCta,
                            children: (0,
                            t.jsx)(r.f, {
                                href: f.href,
                                ...(0,
                                s.a)(f.isExternal),
                                children: f.label
                            })
                        })]
                    }), (0,
                    t.jsxs)("div", {
                        className: o.default.controls,
                        children: [(0,
                        t.jsx)("nav", {
                            className: o.default.navigation,
                            role: "tablist",
                            "aria-label": "Configurator categories",
                            children: h.map( (e, a) => {
                                let l = a === p;
                                return (0,
                                t.jsx)(i, {
                                    role: "tab",
                                    active: l,
                                    tabIndex: l ? 0 : -1,
                                    label: e.label,
                                    onClick: () => T(a)
                                }, e.label)
                            }
                            )
                        }), (0,
                        t.jsxs)("div", {
                            className: o.default.canvas,
                            children: [(0,
                            t.jsx)("div", {
                                className: o.default.featuresScroller,
                                children: (0,
                                t.jsx)("div", {
                                    className: o.default.featuresTrack,
                                    children: C?.features.map( (e, l) => {
                                        let r = `${b}-feature-${l}`;
                                        return (0,
                                        t.jsxs)("article", {
                                            className: `${o.default.feature} ${c[l] ?? ""}`,
                                            style: R(r, l),
                                            onPointerDown: e => S(e, r),
                                            onPointerMove: G,
                                            onPointerUp: q,
                                            onPointerCancel: q,
                                            children: [(0,
                                            t.jsx)("p", {
                                                className: `${o.default.featureTitle} micro`,
                                                children: e.title
                                            }), (0,
                                            t.jsxs)("div", {
                                                className: o.default.media,
                                                "data-empty": e.image ? void 0 : "true",
                                                children: [e.image && (0,
                                                t.jsx)(a.default, {
                                                    src: e.image.src,
                                                    alt: e.image.alt,
                                                    fill: !0,
                                                    sizes: "(min-width: 1024px) 240px, 230px",
                                                    className: o.default.mediaImage,
                                                    draggable: !1
                                                }), e.icon ? (0,
                                                t.jsx)(a.default, {
                                                    src: e.icon.src,
                                                    alt: e.icon.alt,
                                                    width: 0,
                                                    height: 0,
                                                    sizes: "100px",
                                                    className: o.default.mediaIcon,
                                                    draggable: !1,
                                                    "aria-hidden": !e.icon.alt || void 0
                                                }) : (0,
                                                t.jsx)(u, {})]
                                            })]
                                        }, r)
                                    }
                                    )
                                })
                            }), C?.options && C.options.length > 0 && (0,
                            t.jsx)("div", {
                                className: o.default.options,
                                "aria-hidden": !0,
                                children: C.options.map( (e, a) => {
                                    let l = C?.features.length ?? 0
                                      , r = `${b}-option-${a}`;
                                    return (0,
                                    t.jsx)("span", {
                                        className: `${o.default.option} ${d[a] ?? ""} micro`,
                                        style: R(r, l),
                                        onPointerDown: e => S(e, r),
                                        onPointerMove: G,
                                        onPointerUp: q,
                                        onPointerCancel: q,
                                        children: e
                                    }, r)
                                }
                                )
                            })]
                        })]
                    })]
                })
            })
        })
    }
    ], 785945)
}
, 902390, e => {
    e.v({
        description: "n6aDQW_description",
        errorMessage: "n6aDQW_errorMessage",
        fields: "n6aDQW_fields",
        footer: "n6aDQW_footer",
        form: "n6aDQW_form",
        formCard: "n6aDQW_formCard",
        formFootnote: "n6aDQW_formFootnote",
        formIntro: "n6aDQW_formIntro",
        header: "n6aDQW_header",
        input: "n6aDQW_input",
        intro: "n6aDQW_intro",
        layout: "n6aDQW_layout",
        logoStrip: "n6aDQW_logoStrip",
        optionNote: "n6aDQW_optionNote",
        row: "n6aDQW_row",
        section: "n6aDQW_section",
        submit: "n6aDQW_submit",
        successMessage: "n6aDQW_successMessage",
        title: "n6aDQW_title"
    })
}
, 108180, e => {
    "use strict";
    var t = e.i(843476)
      , a = e.i(618566)
      , l = e.i(271645);
    e.i(231253);
    var r = e.i(259839)
      , n = e.i(234328);
    function i({options: e, placeholder: a="Select the option", className: r, value: o, defaultValue: c, onChange: d, ...u}) {
        let f = void 0 !== o
          , [h,m] = (0,
        l.useState)("string" == typeof c ? c : "")
          , x = f ? o : h;
        return (0,
        t.jsxs)("div", {
            className: [n.default.dropdown, r].filter(Boolean).join(" "),
            "data-state": x ? "active" : "normal",
            children: [(0,
            t.jsxs)("select", {
                className: `xs ${n.default.select}`,
                value: x,
                onChange: e => {
                    f || m(e.target.value),
                    d?.(e)
                }
                ,
                ...u,
                children: [(0,
                t.jsx)("option", {
                    value: "",
                    disabled: !0,
                    children: a
                }), e.map(e => (0,
                t.jsx)("option", {
                    value: e.value,
                    children: e.label
                }, e.value))]
            }), (0,
            t.jsx)("span", {
                className: n.default.icon,
                "aria-hidden": !0,
                children: (0,
                t.jsx)(s, {})
            })]
        })
    }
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
    var o = e.i(902390);
    function c({field: e, invalid: a, describedBy: l, onSelect: r}) {
        return "select" === e.kind ? (0,
        t.jsx)(i, {
            name: e.name,
            placeholder: e.placeholder,
            options: e.options,
            "aria-label": e.label,
            required: e.required,
            "aria-invalid": a || void 0,
            "aria-describedby": l,
            onChange: e => r?.(e.target.value)
        }) : "textarea" === e.kind ? (0,
        t.jsx)("textarea", {
            className: `${o.default.input} xs`,
            name: e.name,
            placeholder: e.placeholder,
            required: e.required,
            "aria-invalid": a || void 0,
            "aria-describedby": l,
            "aria-label": e.label,
            rows: 4
        }) : (0,
        t.jsx)("input", {
            className: `${o.default.input} xs`,
            type: e.inputType ?? "text",
            name: e.name,
            placeholder: e.placeholder,
            autoComplete: e.autoComplete,
            required: e.required,
            "aria-invalid": a || void 0,
            "aria-describedby": l,
            "aria-label": e.label
        })
    }
    e.s(["SectionLearnMoreForm", 0, function({formFootnote: e, submitLabel: n="Submit", variants: i, localeVariant: s, thankYouHref: d, successMessage: u, errorMessage: f, optionNotes: h}) {
        let[m,x] = (0,
        l.useState)("idle")
          , [g,p] = (0,
        l.useState)({})
          , [v,b] = (0,
        l.useState)({
            names: [],
            message: "",
            attempt: 0
        })
          , j = (0,
        l.useId)()
          , _ = (0,
        a.useRouter)()
          , N = (0,
        a.useSearchParams)()
          , y = (0,
        l.useMemo)( () => {
            let e = N.get("variant")?.toLowerCase() ?? null
              , t = (s ? i.find(e => e.name === s.toLowerCase()) : void 0) ?? i.find(e => null === e.name) ?? i[0];
            return e ? i.find(t => t.name === e) ?? t : t
        }
        , [N, i, s]);
        if (!y)
            return null;
        let {portalId: w, formId: C, fields: W} = y;
        async function k(e) {
            if (e.preventDefault(),
            "submitting" === m)
                return;
            let t = e.currentTarget
              , a = new FormData(t)
              , l = !1
              , r = W.flatMap(e => {
                let a = t.elements.namedItem(e.name);
                if (!(a instanceof HTMLInputElement || a instanceof HTMLTextAreaElement || a instanceof HTMLSelectElement))
                    return [];
                let r = e.required && "" === a.value.trim();
                return l ||= r,
                r || a.validity.typeMismatch ? [a] : []
            }
            );
            if (b(e => ({
                names: r.map(e => e.name),
                message: l ? "Please fill in all required fields." : "Please check the highlighted fields.",
                attempt: e.attempt + 1
            })),
            r.length > 0) {
                x("idle"),
                r[0]?.focus();
                return
            }
            let n = Array.from(a.entries()).filter( ([,e]) => "string" == typeof e && "" !== e.trim()).map( ([e,t]) => ({
                name: e,
                value: String(t)
            }))
              , i = function() {
                if ("u" < typeof document)
                    return;
                let e = "hubspotutk=";
                return document.cookie.split("; ").find(t => t.startsWith(e))?.slice(e.length) || void 0
            }();
            x("submitting");
            try {
                let e = await fetch(`https://api.hsforms.com/submissions/v3/integration/submit/${w}/${C}`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        fields: n,
                        context: {
                            ...i ? {
                                hutk: i
                            } : {},
                            pageUri: window.location.href,
                            pageName: document.title
                        }
                    })
                });
                if (!e.ok)
                    throw Error(`HubSpot ${e.status}`);
                x("success"),
                t.reset(),
                _.push(d)
            } catch (e) {
                console.error("[SectionLearnMore] HubSpot form submit failed", e),
                x("error")
            }
        }
        function I(e) {
            return `${C}:${e.name}`
        }
        function L(e) {
            return v.names.includes(e) ? {
                invalid: !0,
                describedBy: j
            } : {
                invalid: !1
            }
        }
        let $ = function(e) {
            let t = [];
            for (let a = 0; a < e.length; a++) {
                let l = e[a];
                if (!l)
                    continue;
                let r = e[a + 1];
                "text" === l.kind && r?.kind === "text" && "firstname" === l.name && "lastname" === r.name ? (t.push([l, r]),
                a++) : t.push([l])
            }
            return t
        }(W);
        return "success" === m ? (0,
        t.jsx)("p", {
            className: `xxs ${o.default.successMessage}`,
            role: "status",
            children: u || "Thanks — we'll be in touch soon."
        }) : (0,
        t.jsxs)("form", {
            className: o.default.form,
            onSubmit: k,
            onInput: e => {
                var t;
                return t = e.target.name,
                void b(e => e.names.includes(t) ? {
                    ...e,
                    names: e.names.filter(e => e !== t)
                } : e)
            }
            ,
            noValidate: !0,
            children: [(0,
            t.jsx)("div", {
                className: o.default.fields,
                children: $.map( (e, a) => {
                    if (2 === e.length)
                        return (0,
                        t.jsx)("div", {
                            className: o.default.row,
                            children: e.map(e => (0,
                            t.jsx)(c, {
                                field: e,
                                ...L(e.name)
                            }, e.name))
                        }, `row-${a}`);
                    let r = e[0];
                    if (!r)
                        return null;
                    let n = function(e) {
                        let t = g[I(e)];
                        if (!t)
                            return null;
                        let a = h?.find(a => a.fieldName.toLowerCase() === e.name.toLowerCase() && a.optionValue === t);
                        return a?.note ?? null
                    }(r);
                    return (0,
                    t.jsxs)(l.Fragment, {
                        children: [(0,
                        t.jsx)(c, {
                            field: r,
                            ...L(r.name),
                            onSelect: e => {
                                p(t => ({
                                    ...t,
                                    [I(r)]: e
                                }))
                            }
                        }), n && (0,
                        t.jsx)("p", {
                            className: `xs ${o.default.optionNote}`,
                            role: "status",
                            children: n
                        })]
                    }, r.name)
                }
                )
            }), (0,
            t.jsxs)("div", {
                className: o.default.footer,
                children: [(0,
                t.jsx)("p", {
                    className: `xxs ${o.default.formFootnote}`,
                    children: e
                }), v.names.length > 0 && (0,
                t.jsx)("p", {
                    id: j,
                    className: `micro ${o.default.errorMessage}`,
                    role: "alert",
                    children: v.message
                }, v.attempt), "error" === m && 0 === v.names.length && (0,
                t.jsx)("p", {
                    className: `micro ${o.default.errorMessage}`,
                    role: "alert",
                    children: f || "Something went wrong. Please try again."
                }), (0,
                t.jsx)(r.f, {
                    type: "submit",
                    disabled: "submitting" === m,
                    className: o.default.submit,
                    children: n
                })]
            })]
        }, C)
    }
    ], 108180)
}
, 525708, e => {
    e.v({
        bg: "uutCYG_bg",
        bgWrap: "uutCYG_bgWrap",
        container: "uutCYG_container",
        dot: "uutCYG_dot",
        dotActive: "uutCYG_dotActive",
        dots: "uutCYG_dots",
        dragging: "uutCYG_dragging",
        grid: "uutCYG_grid",
        scroller: "uutCYG_scroller",
        section: "uutCYG_section",
        snapOff: "uutCYG_snapOff",
        statCard: "uutCYG_statCard",
        statCardPrimary: "uutCYG_statCardPrimary",
        statCardSecondary: "uutCYG_statCardSecondary",
        statLabel: "uutCYG_statLabel",
        statLabelSecondary: "uutCYG_statLabelSecondary",
        statSource: "uutCYG_statSource",
        statValue: "uutCYG_statValue",
        statValueSecondary: "uutCYG_statValueSecondary",
        statsGrid: "uutCYG_statsGrid",
        statsGridInView: "uutCYG_statsGridInView",
        title: "uutCYG_title",
        titleHighlight: "uutCYG_titleHighlight",
        titleLead: "uutCYG_titleLead",
        top: "uutCYG_top",
        topCta: "uutCYG_topCta"
    })
}
, 986658, e => {
    "use strict";
    var t = e.i(843476)
      , a = e.i(325164)
      , l = e.i(271645);
    e.i(231253);
    var r = e.i(259839);
    e.i(93792);
    var n = e.i(117967)
      , i = e.i(312637)
      , s = e.i(525708);
    function o(e, t, a) {
        let l = e.toFixed(t);
        return "," === a ? l.replace(".", ",") : l
    }
    function c({value: e, className: a, active: r}) {
        let n = (0,
        l.useMemo)( () => (function(e) {
            let t = e.match(/^(\D*)([\d.,]+)(.*)$/);
            if (!t)
                return null;
            let a = t[1] ?? ""
              , l = t[2] ?? ""
              , r = t[3] ?? ""
              , n = l.includes(".")
              , i = l.includes(",") && !n ? "," : "."
              , s = l.split(i)
              , o = (s[0] ?? "").split("," === i ? "." : ",").join("")
              , c = s[1] ?? ""
              , d = c.length
              , u = parseFloat(`${o}${c ? "." + c : ""}`);
            return Number.isFinite(u) ? {
                prefix: a,
                suffix: r,
                target: u,
                decimals: d,
                decimalSep: i
            } : null
        }
        )(e), [e])
          , [i,s] = (0,
        l.useState)( () => n ? `${n.prefix}${o(0, n.decimals, n.decimalSep)}${n.suffix}` : e)
          , d = (0,
        l.useRef)(null)
          , u = (0,
        l.useRef)(!1);
        return (0,
        l.useEffect)( () => {
            if (!r || !n || u.current)
                return;
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                u.current = !0,
                d.current = requestAnimationFrame( () => s(e));
                return
            }
            u.current = !0;
            let t = performance.now()
              , {prefix: a, suffix: l, target: i, decimals: c, decimalSep: f} = n
              , h = r => {
                let n = Math.min(1, (r - t) / 1600)
                  , u = n >= 1;
                s(u ? e : `${a}${o(i * (1 - Math.pow(1 - n, 3)), c, f)}${l}`),
                u || (d.current = requestAnimationFrame(h))
            }
            ;
            return d.current = requestAnimationFrame(h),
            () => {
                null !== d.current && cancelAnimationFrame(d.current)
            }
        }
        , [r, n, e]),
        (0,
        t.jsx)("p", {
            className: a,
            children: n ? i : e
        })
    }
    e.s(["SectionStats", 0, function({title: e, highlight: o, cta: d, primary: u, secondary: f, background: h, className: m}) {
        let x = (0,
        l.useRef)(null)
          , g = (0,
        l.useRef)(null)
          , [p,v] = (0,
        l.useState)(0)
          , [b,j] = (0,
        l.useState)( () => "u" < typeof IntersectionObserver)
          , _ = f ?? []
          , N = _.length > 0
          , y = N ? 2 : Math.max(1, u.length);
        return (0,
        l.useEffect)( () => {
            let e = g.current;
            if (!e || b || "u" < typeof IntersectionObserver)
                return;
            let t = new IntersectionObserver(e => {
                for (let a of e)
                    if (a.isIntersecting) {
                        j(!0),
                        t.disconnect();
                        break
                    }
            }
            ,{
                threshold: .25
            });
            return t.observe(e),
            () => t.disconnect()
        }
        , [b]),
        (0,
        l.useEffect)( () => {
            let e = x.current;
            if (!e)
                return;
            let t = () => {
                let t = e.scrollWidth - e.clientWidth;
                t <= 0 || y < 2 ? v(0) : v(Math.round(e.scrollLeft / t * (y - 1)))
            }
            ;
            return e.addEventListener("scroll", t, {
                passive: !0
            }),
            () => e.removeEventListener("scroll", t)
        }
        , [y]),
        (0,
        l.useEffect)( () => {
            let e = x.current;
            if (!e)
                return;
            let t = null
              , a = 0
              , l = 0
              , r = !1
              , n = null
              , i = () => {
                null !== n && (window.clearTimeout(n),
                n = null),
                e.removeEventListener("scrollend", i),
                s.default.snapOff && e.classList.remove(s.default.snapOff)
            }
              , o = n => {
                "touch" === n.pointerType || 0 !== n.button || !(e.scrollWidth <= e.clientWidth) && (t = n.pointerId,
                a = n.clientX,
                l = e.scrollLeft,
                r = !1,
                e.setPointerCapture(n.pointerId),
                i(),
                s.default.snapOff && e.classList.add(s.default.snapOff),
                s.default.dragging && e.classList.add(s.default.dragging))
            }
              , c = n => {
                if (t !== n.pointerId)
                    return;
                let i = n.clientX - a;
                Math.abs(i) > 3 && (r = !0),
                e.scrollLeft = l - i
            }
              , d = a => {
                if (t !== a.pointerId)
                    return;
                e.hasPointerCapture(a.pointerId) && e.releasePointerCapture(a.pointerId),
                t = null,
                s.default.dragging && e.classList.remove(s.default.dragging);
                let l = e.scrollWidth - e.clientWidth
                  , r = l > 0 && y > 1 ? l * Math.round(e.scrollLeft / l * (y - 1)) / (y - 1) : 0;
                l <= 0 || 1 > Math.abs(r - e.scrollLeft) ? i() : (e.addEventListener("scrollend", i),
                n = window.setTimeout(i, 600),
                e.scrollTo({
                    left: r,
                    behavior: "smooth"
                }))
            }
              , u = e => {
                r && (e.preventDefault(),
                e.stopPropagation(),
                r = !1)
            }
            ;
            return e.addEventListener("pointerdown", o),
            e.addEventListener("pointermove", c),
            e.addEventListener("pointerup", d),
            e.addEventListener("pointercancel", d),
            e.addEventListener("click", u, !0),
            () => {
                e.removeEventListener("pointerdown", o),
                e.removeEventListener("pointermove", c),
                e.removeEventListener("pointerup", d),
                e.removeEventListener("pointercancel", d),
                e.removeEventListener("click", u, !0),
                e.removeEventListener("scrollend", i),
                null !== n && window.clearTimeout(n)
            }
        }
        , [y]),
        (0,
        t.jsx)("section", {
            ref: g,
            className: [s.default.section, "full", m].filter(Boolean).join(" "),
            children: (0,
            t.jsx)("div", {
                className: `grid ${s.default.grid}`,
                children: (0,
                t.jsxs)("div", {
                    className: s.default.container,
                    "data-nav-theme": "dark",
                    children: [h && (0,
                    t.jsx)("div", {
                        className: s.default.bgWrap,
                        "aria-hidden": !0,
                        children: (0,
                        t.jsx)(a.default, {
                            src: h.src,
                            alt: h.alt,
                            fill: !0,
                            sizes: "(min-width: 1280px) 90vw, 100vw",
                            className: s.default.bg,
                            priority: !1
                        })
                    }), (0,
                    t.jsxs)("div", {
                        className: s.default.top,
                        "data-theme": "dark",
                        children: [(0,
                        t.jsxs)("h2", {
                            className: `${s.default.title} m`,
                            children: [(0,
                            t.jsx)("span", {
                                className: s.default.titleLead,
                                children: e
                            }), " ", (0,
                            t.jsx)("span", {
                                className: s.default.titleHighlight,
                                children: o
                            })]
                        }), (0,
                        t.jsx)("div", {
                            className: s.default.topCta,
                            "data-theme": "dark",
                            children: (0,
                            t.jsx)(r.f, {
                                href: d.href,
                                ...(0,
                                i.a)(d.isExternal),
                                children: d.label
                            })
                        })]
                    }), (0,
                    t.jsx)("div", {
                        className: s.default.scroller,
                        ref: x,
                        children: (0,
                        t.jsxs)("div", {
                            className: `${s.default.statsGrid} ${b ? s.default.statsGridInView : ""}`,
                            "data-layout": N ? "split" : "primaryOnly",
                            "data-primary": u.length,
                            children: [u.map( (e, a) => (0,
                            t.jsxs)("article", {
                                className: `${s.default.statCard} ${s.default.statCardPrimary}`,
                                "data-page": a,
                                children: [(0,
                                t.jsxs)("p", {
                                    className: `${s.default.statLabel} micro`,
                                    children: [e.label, e.labelSecondary && (0,
                                    t.jsx)("span", {
                                        className: s.default.statLabelSecondary,
                                        children: e.labelSecondary
                                    })]
                                }), (0,
                                t.jsx)(c, {
                                    value: e.value,
                                    className: `${s.default.statValue} xxl`,
                                    active: b
                                }), (0,
                                t.jsx)(n.f, {
                                    href: e.source.href,
                                    className: s.default.statSource,
                                    ...(0,
                                    i.a)(e.source.isExternal),
                                    children: e.source.label
                                })]
                            }, `primary-${e.label}`)), _.map( (e, a) => (0,
                            t.jsxs)("article", {
                                className: `${s.default.statCard} ${s.default.statCardSecondary}`,
                                "data-page": a,
                                children: [(0,
                                t.jsxs)("p", {
                                    className: `${s.default.statLabel} micro`,
                                    children: [e.label, e.labelSecondary && (0,
                                    t.jsx)("span", {
                                        className: s.default.statLabelSecondary,
                                        children: e.labelSecondary
                                    })]
                                }), (0,
                                t.jsx)(c, {
                                    value: e.value,
                                    className: `${s.default.statValue} ${s.default.statValueSecondary} l`,
                                    active: b
                                })]
                            }, `secondary-${e.label}`))]
                        })
                    }), y > 1 && (0,
                    t.jsx)("div", {
                        className: s.default.dots,
                        role: "tablist",
                        "aria-label": "Stats pagination",
                        "data-theme": "dark",
                        children: Array.from({
                            length: y
                        }, (e, a) => (0,
                        t.jsx)("button", {
                            type: "button",
                            role: "tab",
                            "aria-selected": p === a,
                            "aria-label": `Go to stats page ${a + 1}`,
                            tabIndex: p === a ? 0 : -1,
                            className: `${s.default.dot} ${p === a ? s.default.dotActive : ""}`,
                            onClick: () => (e => {
                                let t = x.current;
                                if (!t)
                                    return;
                                let a = t.scrollWidth - t.clientWidth
                                  , l = y > 1 ? a * e / (y - 1) : 0;
                                t.scrollTo({
                                    left: l,
                                    behavior: "smooth"
                                })
                            }
                            )(a)
                        }, `page-${a}`))
                    })]
                })
            })
        })
    }
    ])
}
, 834903, e => {
    e.v({
        frame: "_0Z_wIG_frame",
        iframe: "_0Z_wIG_iframe",
        layout: "_0Z_wIG_layout",
        section: "_0Z_wIG_section"
    })
}
, 888243, e => {
    "use strict";
    var t = e.i(843476)
      , a = e.i(271645)
      , l = e.i(834903);
    e.s(["SectionVideo", 0, function({vimeoUrl: e, title: r="Video", loop: n=!1, muted: i=!1, className: s}) {
        let o, c = (o = e.match(/vimeo\.com\/(?:video\/)?(\d+)/),
        o?.[1] ?? null), [d,u] = (0,
        a.useState)(!1), f = (0,
        a.useRef)(null);
        if ((0,
        a.useEffect)( () => {
            let e = () => {
                u(!0),
                null !== f.current && window.clearTimeout(f.current),
                f.current = window.setTimeout( () => {
                    u(!1)
                }
                , 150)
            }
            ;
            return window.addEventListener("scroll", e, {
                passive: !0
            }),
            () => {
                window.removeEventListener("scroll", e),
                null !== f.current && window.clearTimeout(f.current)
            }
        }
        , []),
        !c)
            return null;
        let h = new URLSearchParams;
        n && h.set("loop", "1"),
        i && h.set("muted", "1");
        let m = h.toString()
          , x = `https://player.vimeo.com/video/${c}${m ? `?${m}` : ""}`;
        return (0,
        t.jsx)("section", {
            className: [l.default.section, "full", s].filter(Boolean).join(" "),
            children: (0,
            t.jsx)("div", {
                className: l.default.layout,
                children: (0,
                t.jsx)("figure", {
                    className: l.default.frame,
                    children: (0,
                    t.jsx)("iframe", {
                        src: x,
                        title: r,
                        className: l.default.iframe,
                        "data-scrolling": d ? "true" : void 0,
                        allow: "autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media",
                        allowFullScreen: !0
                    })
                })
            })
        })
    }
    ])
}
, 234238, e => {
    e.v({
        content: "caMsvW_content",
        cta: "caMsvW_cta",
        description: "caMsvW_description",
        header: "caMsvW_header",
        image: "caMsvW_image",
        layout: "caMsvW_layout",
        media: "caMsvW_media",
        section: "caMsvW_section",
        title: "caMsvW_title"
    })
}
, 702092, e => {
    "use strict";
    var t = e.i(843476)
      , a = e.i(325164)
      , l = e.i(271645);
    e.i(93792);
    var r = e.i(117967);
    e.i(484749);
    var n = e.i(679015)
      , i = e.i(312637)
      , s = e.i(234238);
    e.s(["SwitchFeature", 0, function({title: e, description: o, options: c, defaultActiveIndex: d=0, imageSide: u="left", cta: f, className: h}) {
        let[m,x] = (0,
        l.useState)(d)
          , g = (0,
        l.useRef)(null)
          , p = function(e) {
            if (e.media)
                return e.media;
            if (e.image)
                return {
                    ...e.image,
                    kind: "image"
                };
            throw Error("SwitchFeature option requires media or image.")
        }(c[m]);
        return (0,
        l.useEffect)( () => {
            "video" === p.kind && g.current && g.current.load()
        }
        , [p]),
        (0,
        t.jsx)("section", {
            className: [s.default.section, "full", h].filter(Boolean).join(" "),
            "data-image-side": u,
            children: (0,
            t.jsxs)("div", {
                className: `grid ${s.default.layout}`,
                children: [(0,
                t.jsxs)("div", {
                    className: s.default.content,
                    children: [(0,
                    t.jsxs)("div", {
                        className: s.default.header,
                        children: [(0,
                        t.jsx)("h2", {
                            className: `s ${s.default.title}`,
                            children: e
                        }), (0,
                        t.jsx)("p", {
                            className: `s ${s.default.description}`,
                            children: o
                        })]
                    }), f && (0,
                    t.jsx)(r.f, {
                        href: f.href,
                        className: s.default.cta,
                        ...(0,
                        i.a)(f.isExternal),
                        children: f.label
                    })]
                }), (0,
                t.jsxs)("div", {
                    className: s.default.media,
                    children: ["video" === p.kind ? (0,
                    t.jsx)("video", {
                        ref: g,
                        className: s.default.image,
                        src: p.src,
                        poster: p.poster,
                        "aria-label": p.alt,
                        autoPlay: !0,
                        loop: !0,
                        muted: !0,
                        playsInline: !0
                    }, p.src) : (0,
                    t.jsx)(a.default, {
                        src: p.src,
                        alt: p.alt,
                        width: p.width,
                        height: p.height,
                        sizes: "(min-width: 1024px) 50vw, 100vw",
                        className: s.default.image
                    }), (0,
                    t.jsx)(n.f, {
                        items: [{
                            value: "0",
                            label: c[0].label
                        }, {
                            value: "1",
                            label: c[1].label
                        }],
                        value: String(m),
                        onChange: e => x(+("1" === e))
                    })]
                })]
            })
        })
    }
    ])
}
, 826569, e => {
    e.v({
        caseCard: "bnCTGq_caseCard",
        content: "bnCTGq_content",
        cta: "bnCTGq_cta",
        heading: "bnCTGq_heading",
        image: "bnCTGq_image",
        intro: "bnCTGq_intro",
        layout: "bnCTGq_layout",
        media: "bnCTGq_media",
        section: "bnCTGq_section",
        subtitle: "bnCTGq_subtitle",
        tab: "bnCTGq_tab",
        tabBodyWrap: "bnCTGq_tabBodyWrap",
        tabDescription: "bnCTGq_tabDescription",
        tabHeader: "bnCTGq_tabHeader",
        tabIcon: "bnCTGq_tabIcon",
        tabIconImage: "bnCTGq_tabIconImage",
        tabTitle: "bnCTGq_tabTitle",
        tabWrap: "bnCTGq_tabWrap",
        tabs: "bnCTGq_tabs",
        title: "bnCTGq_title"
    })
}
, 820887, e => {
    "use strict";
    var t = e.i(843476)
      , a = e.i(325164)
      , l = e.i(271645);
    e.i(93792);
    var r = e.i(117967)
      , n = e.i(522016)
      , i = e.i(312637)
      , s = e.i(479878);
    function o({title: e, description: l, logo: r, logoFill: c, href: d, isExternal: u, linkable: f=!0}) {
        let h = [s.default.logo, c && s.default.logoFill].filter(Boolean).join(" ")
          , m = [s.default.logoImage, c && s.default.logoImageFill].filter(Boolean).join(" ")
          , x = (0,
        t.jsxs)(t.Fragment, {
            children: [(0,
            t.jsx)("div", {
                className: h,
                "aria-hidden": !0,
                children: r && ("object" == typeof r && null !== r && "src"in r && "string" == typeof r.src ? (0,
                t.jsx)(a.default, {
                    src: r.src,
                    alt: r.alt,
                    width: r.width ?? 24,
                    height: r.height ?? 24,
                    className: m
                }) : r)
            }), (0,
            t.jsxs)("div", {
                className: s.default.text,
                children: [(0,
                t.jsx)("p", {
                    className: `xxs ${s.default.title}`,
                    children: e
                }), (0,
                t.jsx)("p", {
                    className: `xxs ${s.default.description}`,
                    children: l
                })]
            })]
        });
        return d && f ? (0,
        t.jsx)(n.default, {
            href: d,
            className: `${s.default.row} ${s.default.rowLink}`,
            ...(0,
            i.a)(u),
            children: x
        }) : (0,
        t.jsx)("div", {
            className: s.default.row,
            children: x
        })
    }
    function c({label: e="CASE STUDY", title: a, description: l, logo: r, logoFill: d, rows: u, href: f, isExternal: h, className: m}) {
        let x = [s.default.card, m].filter(Boolean).join(" ")
          , g = (0,
        t.jsxs)(t.Fragment, {
            children: [(0,
            t.jsxs)("div", {
                className: s.default.label,
                children: [(0,
                t.jsx)("span", {
                    className: s.default.labelDot,
                    "aria-hidden": !0
                }), (0,
                t.jsx)("p", {
                    className: `micro ${s.default.labelText}`,
                    children: e
                })]
            }), (0,
            t.jsx)("hr", {
                className: s.default.divider
            }), (u ?? [{
                title: a ?? "",
                description: l ?? "",
                logo: r,
                logoFill: d
            }]).map( (e, a) => (0,
            t.jsx)(o, {
                ...e,
                linkable: !f
            }, `${e.title}-${a}`))]
        });
        return f ? (0,
        t.jsx)(n.default, {
            href: f,
            className: x,
            ...(0,
            i.a)(h),
            children: g
        }) : (0,
        t.jsx)("article", {
            className: x,
            children: g
        })
    }
    var d = e.i(826569);
    function u({icon: e}) {
        return e ? "object" == typeof e && null !== e && "src"in e && "string" == typeof e.src ? (0,
        t.jsx)(a.default, {
            src: e.src,
            alt: e.alt ?? "",
            width: e.width ?? 24,
            height: e.height ?? 24,
            className: d.default.tabIconImage
        }) : (0,
        t.jsx)(t.Fragment, {
            children: e
        }) : null
    }
    e.s(["TabbedGallery", 0, function({title: e, subtitle: n, tabs: s, image: o, cta: f, caseCard: h, imageSide: m="right", defaultActiveIndex: x=0, className: g}) {
        let p = Math.min(Math.max(x, 0), s.length - 1)
          , [v,b] = (0,
        l.useState)(p)
          , j = (0,
        l.useRef)(null)
          , _ = (0,
        l.useRef)(null)
          , N = (0,
        l.useRef)(null)
          , y = (0,
        l.useRef)(null)
          , w = (0,
        l.useRef)(0)
          , C = (0,
        l.useRef)(null)
          , W = (0,
        l.useRef)(!1)
          , k = (0,
        l.useRef)(!1)
          , I = () => {
            let e = j.current;
            if (e && (e.style.scrollSnapType = "",
            e.style.cursor = "",
            null !== C.current)) {
                try {
                    e.releasePointerCapture(C.current)
                } catch {}
                C.current = null
            }
        }
          , L = () => {
            y.current = null,
            W.current && (W.current = !1,
            I())
        }
        ;
        return (0,
        l.useEffect)( () => {
            let e = () => {
                N.current = null
            }
            ;
            return window.addEventListener("resize", e),
            () => window.removeEventListener("resize", e)
        }
        , []),
        (0,
        t.jsx)("section", {
            className: [d.default.section, "full", g].filter(Boolean).join(" "),
            "data-image-side": m,
            children: (0,
            t.jsxs)("div", {
                className: `grid ${d.default.layout}`,
                children: [(0,
                t.jsxs)("div", {
                    className: d.default.content,
                    children: [(0,
                    t.jsxs)("div", {
                        className: d.default.intro,
                        children: [(0,
                        t.jsxs)("header", {
                            className: d.default.heading,
                            children: [(0,
                            t.jsx)("h2", {
                                className: `m ${d.default.title}`,
                                children: e
                            }), (0,
                            t.jsx)("p", {
                                className: `s ${d.default.subtitle}`,
                                children: n
                            })]
                        }), f ? (0,
                        t.jsx)(r.f, {
                            href: f.href,
                            className: d.default.cta,
                            ...(0,
                            i.a)(f.isExternal),
                            children: f.label
                        }) : null]
                    }), (0,
                    t.jsx)("ul", {
                        ref: j,
                        className: d.default.tabs,
                        onScroll: () => {
                            null === _.current && (_.current = requestAnimationFrame( () => {
                                _.current = null,
                                ( () => {
                                    let e = j.current;
                                    if (!e)
                                        return;
                                    N.current || (N.current = ( () => {
                                        let e = j.current;
                                        if (!e)
                                            return null;
                                        let t = Array.from(e.children)
                                          , a = t[0];
                                        if (!a)
                                            return null;
                                        let l = a.offsetLeft;
                                        return t.map(e => e.offsetLeft - l)
                                    }
                                    )());
                                    let t = N.current;
                                    if (!t)
                                        return;
                                    let {scrollLeft: a} = e
                                      , l = 0
                                      , r = 1 / 0;
                                    t.forEach( (e, t) => {
                                        let n = Math.abs(e - a);
                                        n < r && (r = n,
                                        l = t)
                                    }
                                    ),
                                    b(e => e === l ? e : l)
                                }
                                )()
                            }
                            ))
                        }
                        ,
                        onPointerDown: e => {
                            if ("mouse" !== e.pointerType)
                                return;
                            let t = j.current;
                            t && !(t.scrollWidth <= t.clientWidth + 1) && (y.current = e.clientX,
                            w.current = t.scrollLeft,
                            C.current = e.pointerId,
                            W.current = !0,
                            k.current = !1,
                            t.setPointerCapture(e.pointerId),
                            t.style.scrollSnapType = "none",
                            t.style.cursor = "grabbing")
                        }
                        ,
                        onPointerMove: e => {
                            if (!W.current || null === y.current)
                                return;
                            let t = e.clientX - y.current;
                            Math.abs(t) > 8 && (k.current = !0);
                            let a = j.current;
                            a && (a.scrollLeft = w.current - t)
                        }
                        ,
                        onPointerUp: () => {
                            W.current && (y.current = null,
                            W.current = !1,
                            I())
                        }
                        ,
                        onPointerCancel: L,
                        onPointerLeave: L,
                        children: s.map( (e, a) => {
                            let l = a === v;
                            return (0,
                            t.jsx)("li", {
                                className: d.default.tabWrap,
                                children: (0,
                                t.jsxs)("article", {
                                    className: d.default.tab,
                                    "data-open": l ? "" : void 0,
                                    role: "button",
                                    tabIndex: 0,
                                    "aria-expanded": l,
                                    onClick: () => {
                                        if (k.current) {
                                            k.current = !1;
                                            return
                                        }
                                        b(a)
                                    }
                                    ,
                                    onKeyDown: e => {
                                        ("Enter" === e.key || " " === e.key) && (e.preventDefault(),
                                        b(a))
                                    }
                                    ,
                                    children: [(0,
                                    t.jsxs)("header", {
                                        className: d.default.tabHeader,
                                        children: [(0,
                                        t.jsx)("span", {
                                            className: d.default.tabIcon,
                                            "aria-hidden": !0,
                                            children: (0,
                                            t.jsx)(u, {
                                                icon: e.icon
                                            })
                                        }), (0,
                                        t.jsx)("span", {
                                            className: `xs ${d.default.tabTitle}`,
                                            children: e.title
                                        })]
                                    }), (0,
                                    t.jsx)("div", {
                                        className: d.default.tabBodyWrap,
                                        children: (0,
                                        t.jsx)("p", {
                                            className: `xs ${d.default.tabDescription}`,
                                            children: e.description
                                        })
                                    })]
                                })
                            }, `${e.title}-${a}`)
                        }
                        )
                    }), h ? (0,
                    t.jsx)(c, {
                        ...h,
                        className: d.default.caseCard
                    }) : null]
                }), (0,
                t.jsx)("div", {
                    className: d.default.media,
                    children: (0,
                    t.jsx)(a.default, {
                        src: o.src,
                        alt: o.alt,
                        width: o.width,
                        height: o.height,
                        sizes: "(min-width: 1024px) 50vw, 100vw",
                        className: d.default.image,
                        draggable: !1
                    })
                })]
            })
        })
    }
    ], 820887)
}
, 437777, e => {
    e.v({
        author: "UswNQG_author",
        authorLogo: "UswNQG_authorLogo",
        authorLogoImage: "UswNQG_authorLogoImage",
        authorName: "UswNQG_authorName",
        authorRole: "UswNQG_authorRole",
        authorText: "UswNQG_authorText",
        intro: "UswNQG_intro",
        introBody: "UswNQG_introBody",
        layout: "UswNQG_layout",
        quote: "UswNQG_quote",
        quoteText: "UswNQG_quoteText",
        section: "UswNQG_section",
        tabBody: "UswNQG_tabBody",
        tabImage: "UswNQG_tabImage",
        tabImageImg: "UswNQG_tabImageImg",
        tabItem: "UswNQG_tabItem",
        tabLink: "UswNQG_tabLink",
        tabText: "UswNQG_tabText",
        tabTitle: "UswNQG_tabTitle",
        tabs: "UswNQG_tabs",
        title: "UswNQG_title"
    })
}
, 588294, e => {
    "use strict";
    var t = e.i(843476)
      , a = e.i(325164)
      , l = e.i(271645)
      , r = e.i(866797);
    function n({logos: e, className: l}) {
        return e.length ? (0,
        t.jsx)("ul", {
            className: [r.default.logos, l].filter(Boolean).join(" "),
            children: e.map( (e, l) => (0,
            t.jsx)("li", {
                className: r.default.tile,
                children: e.markup ? (0,
                t.jsx)("span", {
                    role: "img",
                    "aria-label": e.alt,
                    className: r.default.logoInline,
                    dangerouslySetInnerHTML: {
                        __html: e.markup
                    }
                }) : (0,
                t.jsx)(a.default, {
                    src: e.src,
                    alt: e.alt,
                    width: e.width,
                    height: e.height,
                    className: r.default.logo
                })
            }, `${l}-${e.src}`))
        }) : null
    }
    var i = e.i(312637)
      , s = e.i(437777);
    function o({tab: e}) {
        let l = e.author
          , r = l?.logo?.src
          , n = !!(l?.name || l?.role || r);
        return (0,
        t.jsxs)(t.Fragment, {
            children: [(0,
            t.jsx)("blockquote", {
                className: `xs ${s.default.quote}`,
                children: (0,
                t.jsx)("p", {
                    className: s.default.quoteText,
                    children: e.description
                })
            }), n ? (0,
            t.jsxs)("footer", {
                className: s.default.author,
                children: [r ? (0,
                t.jsx)("span", {
                    className: s.default.authorLogo,
                    children: (0,
                    t.jsx)(a.default, {
                        src: r,
                        alt: l?.logo?.alt ?? "",
                        width: 40,
                        height: 40,
                        className: s.default.authorLogoImage
                    })
                }) : null, (0,
                t.jsxs)("span", {
                    className: `xxs ${s.default.authorText}`,
                    children: [l?.name ? (0,
                    t.jsx)("span", {
                        className: s.default.authorName,
                        children: l.name
                    }) : null, l?.role ? (0,
                    t.jsx)("span", {
                        className: s.default.authorRole,
                        children: l.role
                    }) : null]
                })]
            }) : null]
        })
    }
    e.s(["TabbedText", 0, function({title: e, description: r, tabs: c, className: d}) {
        let[u,f] = (0,
        l.useState)(-1)
          , h = (0,
        l.useRef)([])
          , m = (0,
        l.useRef)(null)
          , x = (0,
        l.useRef)(-1);
        return (0,
        l.useEffect)( () => {
            let e = m.current;
            if (!e)
                return;
            let t = () => {
                e.style.setProperty("--intro-height", `${e.offsetHeight}px`)
            }
            ;
            t();
            let a = new ResizeObserver(t);
            return a.observe(e),
            () => a.disconnect()
        }
        , []),
        (0,
        l.useEffect)( () => {
            let e = () => {
                let e = window.innerHeight / 2
                  , t = -1;
                h.current.forEach( (a, l) => {
                    if (!a)
                        return;
                    let r = a.getBoundingClientRect();
                    e >= r.top && e <= r.bottom && (t = l)
                }
                ),
                t !== x.current && (x.current = t),
                f(t)
            }
            ;
            return e(),
            window.addEventListener("scroll", e, {
                passive: !0
            }),
            window.addEventListener("resize", e),
            () => {
                window.removeEventListener("scroll", e),
                window.removeEventListener("resize", e)
            }
        }
        , []),
        (0,
        t.jsx)("section", {
            id: "security",
            className: [s.default.section, "full", d].filter(Boolean).join(" "),
            children: (0,
            t.jsxs)("div", {
                className: `grid ${s.default.layout}`,
                children: [(0,
                t.jsxs)("header", {
                    ref: m,
                    className: s.default.intro,
                    children: [(0,
                    t.jsx)("h2", {
                        className: `l ${s.default.title}`,
                        children: e
                    }), (0,
                    t.jsx)("p", {
                        className: `xs ${s.default.introBody}`,
                        children: r
                    })]
                }), (0,
                t.jsx)("ul", {
                    className: s.default.tabs,
                    children: c.map( (e, l) => {
                        let r = l === u
                          , c = e.cardType ?? "default"
                          , d = "quote" === c;
                        return (0,
                        t.jsx)("li", {
                            ref: e => {
                                h.current[l] = e
                            }
                            ,
                            className: s.default.tabItem,
                            "data-card-type": c,
                            "data-active": r || void 0,
                            "data-theme": r ? "dark" : void 0,
                            children: d ? (0,
                            t.jsx)(o, {
                                tab: e
                            }) : "image" === c ? (0,
                            t.jsxs)(t.Fragment, {
                                children: [e.imageSrc ? (0,
                                t.jsx)("span", {
                                    className: s.default.tabImage,
                                    children: (0,
                                    t.jsx)(a.default, {
                                        src: e.imageSrc,
                                        alt: e.image?.alt ?? "",
                                        width: 352,
                                        height: 352,
                                        sizes: "176px",
                                        className: s.default.tabImageImg
                                    })
                                }) : null, (0,
                                t.jsxs)("span", {
                                    className: s.default.tabText,
                                    children: [(0,
                                    t.jsx)("span", {
                                        className: `xs ${s.default.tabTitle}`,
                                        children: e.title
                                    }), (0,
                                    t.jsx)("span", {
                                        className: `xxs ${s.default.tabBody}`,
                                        children: e.description
                                    }), e.linkedin ? (0,
                                    t.jsx)("a", {
                                        href: e.linkedin,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        "aria-label": (0,
                                        i._)("LinkedIn", e.title),
                                        className: `xxs ${s.default.tabLink}`,
                                        children: "LinkedIn"
                                    }) : null]
                                })]
                            }) : "logos" === c ? (0,
                            t.jsxs)(t.Fragment, {
                                children: [(0,
                                t.jsxs)("span", {
                                    className: `xs ${s.default.tabText}`,
                                    children: [(0,
                                    t.jsx)("span", {
                                        className: s.default.tabTitle,
                                        children: e.title
                                    }), (0,
                                    t.jsx)("span", {
                                        className: s.default.tabBody,
                                        children: e.description
                                    })]
                                }), e.logos?.length ? (0,
                                t.jsx)(n, {
                                    logos: e.logos
                                }) : null]
                            }) : (0,
                            t.jsxs)(t.Fragment, {
                                children: ["date" === c && e.date ? (0,
                                t.jsx)("span", {
                                    className: `xs ${s.default.tabBody}`,
                                    children: e.date
                                }) : null, (0,
                                t.jsx)("span", {
                                    className: `xs ${s.default.tabTitle}`,
                                    children: e.title
                                }), (0,
                                t.jsx)("span", {
                                    className: `xs ${s.default.tabBody}`,
                                    children: e.description
                                })]
                            })
                        }, `${l}-${e.title ?? e.author?.name ?? ""}`)
                    }
                    )
                })]
            })
        })
    }
    ], 588294)
}
, 205400, e => {
    e.v({
        body: "CU_oSW_body",
        content: "CU_oSW_content",
        cta: "CU_oSW_cta",
        layout: "CU_oSW_layout",
        section: "CU_oSW_section",
        title: "CU_oSW_title"
    })
}
, 381376, e => {
    e.v({
        button: "HdsHZq_button",
        icon: "HdsHZq_icon"
    })
}
, 481386, e => {
    e.v({
        button: "aQBEXa_button",
        icon: "aQBEXa_icon",
        indicator: "aQBEXa_indicator"
    })
}
, 332179, e => {
    e.v({
        iconInner: "JkyMrW_iconInner",
        iconWrap: "JkyMrW_iconWrap"
    })
}
, 695887, e => {
    "use strict";
    var t = e.i(843476)
      , a = e.i(88653)
      , l = e.i(846932)
      , r = e.i(271645)
      , n = e.i(522016)
      , i = e.i(481386);
    function s(e) {
        let {icon: a, className: l} = e
          , r = [i.default.button, l].filter(Boolean).join(" ");
        if (void 0 !== e.href) {
            let {icon: l, className: s, href: o, ...c} = e;
            return (0,
            t.jsxs)(n.default, {
                href: o,
                className: r,
                ...c,
                children: [(0,
                t.jsx)("span", {
                    "aria-hidden": !0,
                    className: i.default.icon,
                    children: a
                }), (0,
                t.jsx)("span", {
                    "aria-hidden": !0,
                    className: i.default.indicator
                })]
            })
        }
        let {icon: s, className: o, type: c="button", ...d} = e;
        return (0,
        t.jsxs)("button", {
            type: c,
            className: r,
            ...d,
            children: [(0,
            t.jsx)("span", {
                "aria-hidden": !0,
                className: i.default.icon,
                children: a
            }), (0,
            t.jsx)("span", {
                "aria-hidden": !0,
                className: i.default.indicator
            })]
        })
    }
    var o = e.i(332179);
    function c() {
        return (0,
        t.jsx)("svg", {
            viewBox: "0 0 20 20",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "0.833",
            strokeLinecap: "square",
            "aria-hidden": !0,
            focusable: "false",
            children: (0,
            t.jsx)("path", {
                d: "M10 2.917v13.75M4.583 11.667 10 17.083l5.417-5.416"
            })
        })
    }
    function d() {
        return (0,
        t.jsx)("svg", {
            viewBox: "0 0 20 20",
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
    function u() {
        return (0,
        t.jsxs)("svg", {
            viewBox: "0 0 20 20",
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
    e.s(["CardDownloadAction", 0, function(e) {
        let[n,i] = (0,
        r.useState)(!1)
          , f = (0,
        r.useRef)(null);
        if ((0,
        r.useEffect)( () => () => {
            f.current && clearTimeout(f.current)
        }
        , []),
        "copy" === e.action) {
            let {copyText: r, label: c} = e
              , h = async () => {
                if ("u" > typeof navigator && navigator.clipboard)
                    try {
                        await navigator.clipboard.writeText(r),
                        i(!0),
                        f.current && clearTimeout(f.current),
                        f.current = setTimeout( () => i(!1), 2e3)
                    } catch {}
            }
              , m = (0,
            t.jsx)("span", {
                className: o.default.iconWrap,
                children: (0,
                t.jsx)(a.f, {
                    mode: "popLayout",
                    initial: !1,
                    children: (0,
                    t.jsx)(l.f.span, {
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
                        children: n ? (0,
                        t.jsx)(u, {}) : (0,
                        t.jsx)(d, {})
                    }, n ? "check" : "copy")
                })
            });
            return (0,
            t.jsx)(s, {
                "aria-label": n ? `Copied ${c}` : `Copy ${c}`,
                "aria-live": "polite",
                icon: m,
                onClick: h
            })
        }
        let {href: h, label: m} = e
          , x = async () => {
            try {
                let e = await fetch(h);
                if (!e.ok)
                    throw Error(`Download failed: ${e.status}`);
                let t = await e.blob()
                  , a = URL.createObjectURL(t)
                  , l = function(e, t) {
                    try {
                        let t = new URL(e,window.location.href).pathname.split("/").filter(Boolean).pop();
                        if (t)
                            return decodeURIComponent(t)
                    } catch {}
                    return t
                }(h, m)
                  , r = document.createElement("a");
                r.href = a,
                r.download = l,
                document.body.appendChild(r),
                r.click(),
                document.body.removeChild(r),
                URL.revokeObjectURL(a)
            } catch {
                window.open(h, "_blank", "noopener,noreferrer")
            }
        }
        ;
        return (0,
        t.jsx)(s, {
            "aria-label": `Download ${m}`,
            icon: (0,
            t.jsx)(c, {}),
            onClick: x
        })
    }
    ], 695887)
}
, 5790, e => {
    e.v({
        card: "_8FJUqG_card",
        cardNumberDescription: "_8FJUqG_cardNumberDescription",
        chain: "_8FJUqG_chain",
        chainLogo: "_8FJUqG_chainLogo",
        chainLogoImage: "_8FJUqG_chainLogoImage",
        chainName: "_8FJUqG_chainName",
        chains: "_8FJUqG_chains",
        chainsScrollbar: "_8FJUqG_chainsScrollbar",
        chainsScrollbarThumb: "_8FJUqG_chainsScrollbarThumb",
        chainsScroller: "_8FJUqG_chainsScroller",
        chainsTrack: "_8FJUqG_chainsTrack",
        chainsViewport: "_8FJUqG_chainsViewport",
        description: "_8FJUqG_description",
        descriptionLabel: "_8FJUqG_descriptionLabel",
        descriptionText: "_8FJUqG_descriptionText",
        divider: "_8FJUqG_divider",
        header: "_8FJUqG_header",
        info: "_8FJUqG_info",
        infoIcon: "_8FJUqG_infoIcon",
        label: "_8FJUqG_label",
        labelSecondary: "_8FJUqG_labelSecondary",
        meta: "_8FJUqG_meta",
        stat: "_8FJUqG_stat",
        value: "_8FJUqG_value"
    })
}
, 455062, e => {
    "use strict";
    var t = e.i(843476)
      , a = e.i(271645)
      , l = e.i(5790)
      , r = e.i(325164);
    function n({chain: e}) {
        var a;
        return (0,
        t.jsxs)("li", {
            className: l.default.chain,
            children: [(0,
            t.jsx)("span", {
                className: l.default.chainLogo,
                "aria-hidden": !0,
                children: e.logo ? "object" == typeof (a = e.logo) && null !== a && "src"in a && "string" == typeof a.src ? (0,
                t.jsx)(r.default, {
                    src: e.logo.src,
                    alt: e.logo.alt ?? "",
                    width: e.logo.width ?? 40,
                    height: e.logo.height ?? 40,
                    className: l.default.chainLogoImage
                }) : e.logo : null
            }), (0,
            t.jsx)("p", {
                className: `xxs ${l.default.chainName}`,
                children: e.name
            })]
        })
    }
    e.s(["CardStatsChainsMarquee", 0, function({chains: e, label: r}) {
        let i = (0,
        a.useRef)(null)
          , s = (0,
        a.useRef)(null)
          , o = (0,
        a.useRef)(null)
          , c = (0,
        a.useRef)(null);
        return (0,
        a.useEffect)( () => {
            let e = i.current
              , t = s.current
              , a = o.current
              , l = c.current;
            if (!e || !t || !a || !l)
                return;
            let r = window.matchMedia("(prefers-reduced-motion: reduce)").matches
              , n = 0
              , d = 0
              , u = 0
              , f = 0
              , h = 0
              , m = () => {
                let t = e.clientHeight
                  , a = r ? e.scrollHeight : n;
                if (t <= 0 || a <= 0)
                    return;
                let i = Math.min(t, Math.max(24, t / a * t))
                  , s = Math.min(1, Math.max(0, r ? e.scrollTop / Math.max(1, e.scrollHeight - t) : ((e.scrollTop - n) % n + n) % n / n));
                l.style.setProperty("--chains-thumb-height", `${i}px`),
                l.style.setProperty("--chains-thumb-offset", `${s * (t - i)}px`)
            }
              , x = () => {
                let l = Number.parseFloat(getComputedStyle(t).rowGap) || 0;
                n = a.getBoundingClientRect().height + l,
                !r && n > 0 && (e.scrollTop = n,
                u = d = e.scrollTop,
                f = d),
                m()
            }
            ;
            x();
            let g = new ResizeObserver(x);
            g.observe(a),
            g.observe(e);
            let p = () => {
                r || (( () => {
                    if (n <= 0)
                        return;
                    let t = e.scrollTop
                      , a = t >= 2 * n ? -n : t < n ? n : 0;
                    a && (e.scrollTop = t + a,
                    d += a,
                    u += a,
                    f = e.scrollTop)
                }
                )(),
                Math.abs(e.scrollTop - f) > 1 && (u = d = e.scrollTop),
                f = e.scrollTop),
                m()
            }
            ;
            if (e.addEventListener("scroll", p, {
                passive: !0
            }),
            r)
                return () => {
                    g.disconnect(),
                    e.removeEventListener("scroll", p)
                }
                ;
            let v = 0
              , b = t => {
                let a = v ? Math.min((t - v) / 1e3, .05) : 0;
                v = t,
                u += 20 * a,
                e.scrollTop = d += (u - d) * (1 - Math.pow(.9, 60 * a)),
                f = e.scrollTop,
                h = requestAnimationFrame(b)
            }
              , j = () => {
                h && (cancelAnimationFrame(h),
                h = 0,
                u = d)
            }
              , _ = new IntersectionObserver( ([e]) => {
                e?.isIntersecting ? h || (v = 0,
                h = requestAnimationFrame(b)) : j()
            }
            ,{
                threshold: 0
            });
            _.observe(e);
            let N = t => {
                t.preventDefault();
                let a = u - d + (1 === t.deltaMode ? 16 * t.deltaY : 2 === t.deltaMode ? t.deltaY * e.clientHeight : t.deltaY);
                u = d + Math.max(-400, Math.min(400, a))
            }
            ;
            return e.addEventListener("wheel", N, {
                passive: !1
            }),
            () => {
                j(),
                _.disconnect(),
                g.disconnect(),
                e.removeEventListener("scroll", p),
                e.removeEventListener("wheel", N)
            }
        }
        , []),
        (0,
        t.jsxs)("div", {
            className: l.default.chainsScroller,
            children: [(0,
            t.jsx)("div", {
                className: l.default.chainsViewport,
                ref: i,
                "data-lenis-prevent-wheel": "",
                role: "group",
                "aria-label": r,
                tabIndex: 0,
                children: (0,
                t.jsxs)("div", {
                    className: l.default.chainsTrack,
                    ref: s,
                    children: [(0,
                    t.jsx)("ul", {
                        className: l.default.chains,
                        ref: o,
                        children: e.map( (e, a) => (0,
                        t.jsx)(n, {
                            chain: e
                        }, `${e.name}-${a}`))
                    }), Array.from({
                        length: 2
                    }, (a, r) => (0,
                    t.jsx)("ul", {
                        className: l.default.chains,
                        "aria-hidden": "true",
                        children: e.map( (e, a) => (0,
                        t.jsx)(n, {
                            chain: e
                        }, `${e.name}-${a}`))
                    }, `copy-${r}`))]
                })
            }), (0,
            t.jsx)("span", {
                className: l.default.chainsScrollbar,
                "aria-hidden": !0,
                children: (0,
                t.jsx)("span", {
                    className: l.default.chainsScrollbarThumb,
                    ref: c
                })
            })]
        })
    }
    ], 455062)
}
, 982460, e => {
    e.v({
        card: "mj4ICG_card",
        description: "mj4ICG_description",
        logo: "mj4ICG_logo",
        logoImage: "mj4ICG_logoImage",
        row: "mj4ICG_row",
        text: "mj4ICG_text",
        title: "mj4ICG_title"
    })
}
, 479878, e => {
    e.v({
        card: "_5ic5RW_card",
        description: "_5ic5RW_description",
        divider: "_5ic5RW_divider",
        label: "_5ic5RW_label",
        labelDot: "_5ic5RW_labelDot",
        labelText: "_5ic5RW_labelText",
        logo: "_5ic5RW_logo",
        logoFill: "_5ic5RW_logoFill",
        logoImage: "_5ic5RW_logoImage",
        logoImageFill: "_5ic5RW_logoImageFill",
        row: "_5ic5RW_row",
        rowLink: "_5ic5RW_rowLink",
        text: "_5ic5RW_text",
        title: "_5ic5RW_title"
    })
}
, 720875, e => {
    e.v({
        body: "_0ZkIzW_body",
        card: "_0ZkIzW_card",
        description: "_0ZkIzW_description",
        graphic: "_0ZkIzW_graphic",
        image: "_0ZkIzW_image",
        media: "_0ZkIzW_media",
        title: "_0ZkIzW_title"
    })
}
, 234328, e => {
    e.v({
        dropdown: "fvi3yW_dropdown",
        icon: "fvi3yW_icon",
        select: "fvi3yW_select"
    })
}
, 662034, e => {
    e.v({
        card: "VS-MIG_card",
        caseCard: "VS-MIG_caseCard",
        caseCardInView: "VS-MIG_caseCardInView",
        caseCardStatic: "VS-MIG_caseCardStatic",
        caseCardWrap: "VS-MIG_caseCardWrap",
        galleryCardFadeUp: "VS-MIG_galleryCardFadeUp",
        image: "VS-MIG_image",
        inner: "VS-MIG_inner"
    })
}
, 30995, e => {
    "use strict";
    var t = e.i(843476)
      , a = e.i(325164)
      , l = e.i(271645)
      , r = e.i(522016)
      , n = e.i(312637)
      , i = e.i(982460);
    function s({title: e, description: l, logo: o, href: c, isExternal: d, className: u}) {
        let f = [i.default.card, u].filter(Boolean).join(" ")
          , h = (0,
        t.jsxs)("div", {
            className: i.default.row,
            children: [(0,
            t.jsx)("div", {
                className: i.default.logo,
                "aria-hidden": !0,
                children: o ? "object" == typeof o && null !== o && "src"in o && "string" == typeof o.src ? (0,
                t.jsx)(a.default, {
                    src: o.src,
                    alt: o.alt,
                    width: o.width ?? 23,
                    height: o.height ?? 20,
                    className: i.default.logoImage
                }) : o : (0,
                t.jsx)(a.default, {
                    src: "/logos/temporary_case_logo.svg",
                    alt: "",
                    width: 23,
                    height: 20,
                    className: i.default.logoImage
                })
            }), (0,
            t.jsxs)("div", {
                className: i.default.text,
                children: [(0,
                t.jsx)("p", {
                    className: `micro ${i.default.title}`,
                    children: e
                }), (0,
                t.jsx)("p", {
                    className: `micro ${i.default.description}`,
                    children: l
                })]
            })]
        });
        return c ? (0,
        t.jsx)(r.default, {
            href: c,
            className: f,
            "data-theme": "light",
            ...(0,
            n.a)(d),
            children: h
        }) : (0,
        t.jsx)("article", {
            className: f,
            "data-theme": "light",
            children: h
        })
    }
    var o = e.i(662034);
    e.s(["GalleryCard", 0, function({image: e, title: r, description: n, logo: i, href: c, isExternal: d, align: u="top-right", animate: f=!0, className: h}) {
        let m = (0,
        l.useRef)(null)
          , [x,g] = (0,
        l.useState)( () => !f || "u" < typeof IntersectionObserver);
        (0,
        l.useEffect)( () => {
            if (!f)
                return;
            let e = m.current;
            if (!e || x || "u" < typeof IntersectionObserver)
                return;
            let t = new IntersectionObserver(e => {
                for (let a of e)
                    if (a.isIntersecting) {
                        g(!0),
                        t.disconnect();
                        break
                    }
            }
            ,{
                threshold: 0,
                rootMargin: "0px 0px -20% 0px"
            });
            return t.observe(e),
            () => t.disconnect()
        }
        , [f, x]);
        let p = [o.default.card, h].filter(Boolean).join(" ")
          , v = [f ? o.default.caseCard : o.default.caseCardStatic, f && x ? o.default.caseCardInView : ""].filter(Boolean).join(" ");
        return (0,
        t.jsxs)("article", {
            className: p,
            children: [(0,
            t.jsx)(a.default, {
                src: e.src,
                alt: e.alt,
                width: e.width ?? 1308,
                height: e.height ?? 1260,
                sizes: "(min-width: 1024px) 50vw, 100vw",
                className: o.default.image
            }), (0,
            t.jsx)("div", {
                className: o.default.inner,
                "data-align": u,
                children: (0,
                t.jsx)("div", {
                    ref: m,
                    className: o.default.caseCardWrap,
                    children: (0,
                    t.jsx)(s, {
                        title: r,
                        description: n,
                        logo: i,
                        href: c,
                        isExternal: d,
                        className: v
                    })
                })
            })]
        })
    }
    ], 30995)
}
, 575002, e => {
    e.v({
        card: "zAGQna_card",
        content: "zAGQna_content",
        logo: "zAGQna_logo",
        title: "zAGQna_title"
    })
}
, 177479, e => {
    e.v({
        item: "o877rG_item",
        label: "o877rG_label",
        logo: "o877rG_logo",
        tile: "o877rG_tile",
        track: "o877rG_track"
    })
}
, 768872, e => {
    e.v({
        body: "_6dcb9q_body",
        card: "_6dcb9q_card",
        description: "_6dcb9q_description",
        number: "_6dcb9q_number",
        title: "_6dcb9q_title"
    })
}
, 817389, e => {
    e.v({
        body: "Ajnyxa_body",
        card: "Ajnyxa_card",
        check: "Ajnyxa_check",
        description: "Ajnyxa_description",
        footer: "Ajnyxa_footer",
        head: "Ajnyxa_head",
        icon: "Ajnyxa_icon",
        iconMask: "Ajnyxa_iconMask",
        item: "Ajnyxa_item",
        itemText: "Ajnyxa_itemText",
        list: "Ajnyxa_list",
        title: "Ajnyxa_title"
    })
}
, 172789, e => {
    e.v({
        body: "_1eCQGa_body",
        card: "_1eCQGa_card",
        check: "_1eCQGa_check",
        description: "_1eCQGa_description",
        descriptionColumn: "_1eCQGa_descriptionColumn",
        item: "_1eCQGa_item",
        itemText: "_1eCQGa_itemText",
        list: "_1eCQGa_list",
        title: "_1eCQGa_title"
    })
}
, 904085, e => {
    e.v({
        art: "OJ7fFq_art",
        background: "OJ7fFq_background",
        connectorCover: "OJ7fFq_connectorCover",
        connectorFlow: "OJ7fFq_connectorFlow",
        connectorLine: "OJ7fFq_connectorLine",
        date: "OJ7fFq_date",
        icon: "OJ7fFq_icon",
        meta: "OJ7fFq_meta",
        progress: "OJ7fFq_progress",
        root: "OJ7fFq_root",
        row: "OJ7fFq_row",
        square: "OJ7fFq_square",
        squareBacking: "OJ7fFq_squareBacking",
        text: "OJ7fFq_text"
    })
}
, 788136, e => {
    e.v({
        art: "h-RFuW_art",
        background: "h-RFuW_background",
        bounds: "h-RFuW_bounds",
        card: "h-RFuW_card",
        clearAmount: "h-RFuW_clearAmount",
        clearName: "h-RFuW_clearName",
        content: "h-RFuW_content",
        divider: "h-RFuW_divider",
        dot: "h-RFuW_dot",
        hiddenCurrency: "h-RFuW_hiddenCurrency",
        label: "h-RFuW_label",
        labelIcon: "h-RFuW_labelIcon",
        labelMask: "h-RFuW_labelMask",
        labelText: "h-RFuW_labelText",
        mono: "h-RFuW_mono",
        ring: "h-RFuW_ring",
        root: "h-RFuW_root",
        text: "h-RFuW_text"
    })
}
, 342855, e => {
    e.v({
        art: "lf6T_q_art",
        background: "lf6T_q_background",
        card: "lf6T_q_card",
        divider: "lf6T_q_divider",
        focusRing: "lf6T_q_focusRing",
        hit: "lf6T_q_hit",
        icon: "lf6T_q_icon",
        knob: "lf6T_q_knob",
        root: "lf6T_q_root",
        row: "lf6T_q_row",
        text: "lf6T_q_text",
        track: "lf6T_q_track"
    })
}
, 619250, e => {
    e.v({
        card: "uXXGJq_card",
        label: "uXXGJq_label",
        value: "uXXGJq_value"
    })
}
, 866797, e => {
    e.v({
        logo: "_4Q9Z3a_logo",
        logoInline: "_4Q9Z3a_logoInline",
        logos: "_4Q9Z3a_logos",
        tile: "_4Q9Z3a_tile"
    })
}
, 942979, e => {
    e.v({
        card: "yJYu-a_card",
        header: "yJYu-a_header",
        icon: "yJYu-a_icon",
        inner: "yJYu-a_inner",
        title: "yJYu-a_title"
    })
}
, 104768, e => {
    e.v({
        card: "lwPYtW_card",
        content: "lwPYtW_content",
        cta: "lwPYtW_cta",
        description: "lwPYtW_description",
        graphic: "lwPYtW_graphic",
        icon: "lwPYtW_icon",
        iconMask: "lwPYtW_iconMask",
        iconWrap: "lwPYtW_iconWrap",
        media: "lwPYtW_media",
        text: "lwPYtW_text",
        title: "lwPYtW_title"
    })
}
, 8323, e => {
    e.v({
        label: "_7RE-tq_label",
        toggle: "_7RE-tq_toggle"
    })
}
]);

/* AetherLabs: "Turn every call into revenue" tabs + dot-grid chart (runs after React hydrates) */
(function () {
    var COLS = 16, ROWS = 11;
    // the row (0 = top) the line reaches in each column; a jump fills the cells in between
    var PATTERNS = [
        [10, 9, 8, 8, 7, 7, 7, 5, 5, 5, 3, 3, 3, 3, 2, 2],
        [10, 10, 9, 9, 8, 7, 7, 6, 5, 5, 4, 4, 3, 2, 2, 1],
        [10, 10, 10, 9, 9, 9, 8, 8, 7, 7, 6, 5, 4, 3, 1, 0]
    ];
    function owned(el) {
        return el && Object.keys(el).some(function (k) { return k.indexOf('__react') === 0; });
    }
    // wait until React has hydrated the chart and the rest of the page below it
    function hydrated() {
        return owned(document.querySelector('#aether-revenue .ae-chartGrid')) && owned(document.querySelector('footer'));
    }
    function init() {
        var root = document.getElementById('aether-revenue');
        if (!root || root.dataset.ready) return;
        root.dataset.ready = '1';
        var grid = root.querySelector('.ae-chartGrid');
        var chart = root.querySelector('.ae-chart');
        var labelText = root.querySelector('.ae-chartLabelText');
        var labels = (chart.getAttribute('data-labels') || '').split('|');
        var tabs = [].slice.call(root.querySelectorAll('.bnCTGq_tab'));
        var cells = [];
        for (var i = 0; i < COLS * ROWS; i++) {
            var c = document.createElement('span');
            c.className = 'ae-cell';
            grid.appendChild(c);
            cells.push(c);
        }
        var timers = [], current = 0, seen = false;
        function path(p) {
            var out = [];
            for (var col = 0; col < COLS; col++) {
                var from = col ? p[col - 1] - 1 : p[0];
                if (from < p[col]) from = p[col];
                for (var r = from; r >= p[col]; r--) out.push(r * COLS + col);
            }
            return out;
        }
        function draw(idx) {
            timers.forEach(clearTimeout); timers = [];
            cells.forEach(function (c) { c.classList.remove('on'); });
            labelText.textContent = labels[idx] || '';
            chart.setAttribute('aria-label', (labels[idx] || '') + ' growing over time');
            path(PATTERNS[idx]).forEach(function (n, k) {
                timers.push(setTimeout(function () { cells[n].classList.add('on'); }, 220 + k * 55));
            });
        }
        function open(idx) {
            if (idx === current) return;
            current = idx;
            tabs.forEach(function (t, i) {
                if (i === idx) t.setAttribute('data-open', ''); else t.removeAttribute('data-open');
                t.setAttribute('aria-expanded', i === idx ? 'true' : 'false');
            });
            if (seen) draw(idx);
        }
        tabs.forEach(function (t, i) {
            t.addEventListener('click', function () { open(i); });
            t.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); }
            });
        });
        new IntersectionObserver(function (es, io) {
            if (es[0].isIntersecting) { seen = true; draw(current); io.disconnect(); }
        }, { threshold: 0.35 }).observe(grid);
    }
    (function wait(n) {
        if (hydrated()) setTimeout(init, 100);
        else if (n < 200) setTimeout(function () { wait(n + 1); }, 50);
    })(0);
})();

/* AetherLabs voice orb: WebGL shader supplied by AetherLabs, driven by the playing agent's audio */
window.__aeOrb = (function () {
    var VERT = `#version 300 es
precision highp float;
in vec2 uv; in vec3 position; out vec2 vUv;
void main(){ vUv = vec2(1.0 - uv.x, uv.y); gl_Position = vec4(position, 1.0); }`;
    var FRAG = `#version 300 es
precision highp float;
in vec2 vUv; out vec4 outColor;
uniform float uTime, uCircleSize, uAlpha, uExposure, uContrast, uSaturation;
uniform float uNoiseSpeed, uNoiseAmplitude, uNoiseScale, uSphereScale, uSpherePower;
uniform float uRingColorOpacity, uFbmScale, uFbmPower, uFbmAmplitude, uFbmSpeed;
uniform vec4 uAudioAverage, uAudioAverageInput, uCumulativeAudio;
uniform vec3 uColor;
uniform float uGradAngle, uShadowY, uShadowBlur;
uniform sampler2D uTexture;
uniform vec2 uResolution, uTextureResolution;
uniform float uUseTexture;

vec2 getCoverUv(vec2 uv, vec2 cRes, vec2 tRes){
  float ca = cRes.x/cRes.y, ta = tRes.x/tRes.y;
  vec2 sc = vec2(1.0);
  if (ca > ta) sc.y = ta/ca; else sc.x = ca/ta;
  return (uv - 0.5)*sc + 0.5;
}
vec4 permute4(vec4 x){ return mod(((x*34.0)+1.0)*x, 289.0); }
vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314*r; }
float snoise(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g  = step(x0.yzx, x0.xyz);
  vec3 l  = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.xxx*2.0;
  vec3 x3 = x0 - 1.0 + C.xxx*3.0;
  i = mod(i, 289.0);
  vec4 p = permute4(permute4(permute4(
    i.z + vec4(0.0, i1.z, i2.z, 1.0)) +
    i.y + vec4(0.0, i1.y, i2.y, 1.0)) +
    i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 1.0/7.0;
  vec3 ns = n_*D.wyz - D.xzx;
  vec4 j  = p - 49.0*floor(p*ns.z*ns.z);
  vec4 x_ = floor(j*ns.z);
  vec4 y_ = floor(j - 7.0*x_);
  vec4 x  = x_*ns.x + ns.yyyy;
  vec4 y  = y_*ns.x + ns.yyyy;
  vec4 h  = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)), 0.0);
  m = m*m;
  return 42.0*dot(m*m, vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
float random2d(in vec2 st){ return fract(sin(dot(st, vec2(12.9898, 78.233))) * 43758.5453123); }
float noise2d(in vec2 st){
  vec2 i = floor(st); vec2 f = fract(st);
  float a = random2d(i), b = random2d(i + vec2(1.0,0.0));
  float c = random2d(i + vec2(0.0,1.0)), d = random2d(i + vec2(1.0,1.0));
  vec2 u = f*f*(3.0 - 2.0*f);
  return mix(a,b,u.x) + (c-a)*u.y*(1.0-u.x) + (d-b)*u.x*u.y;
}
float fbm(in vec2 st){
  float v = 0.0; float a = 0.5; vec2 shift = vec2(100.0);
  mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
  for (int i = 0; i < 4; ++i){ v += a*noise2d(st); st = rot*st*2.0 + shift; a *= 0.5; }
  return v;
}
vec3 applyContrast(vec3 c, float v){ return clamp(0.5 + (1.0+v)*(c-0.5), vec3(0.0), vec3(1.0)); }
vec3 applySaturation(vec3 rgb, float adj){
  vec3 W = vec3(0.2125, 0.7154, 0.0721);
  return mix(vec3(dot(rgb, W)), rgb, adj);
}

void main(){
  vec2 uv = vec2(1.0 - vUv.x, vUv.y);

  // sphere distortion
  vec2 uvDot = (uv - 0.5)*2.0;
  float d = pow(sqrt(1.0 - clamp(dot(uvDot, uvDot), 0.0, 1.0)), uSpherePower);
  vec3 normals = vec3(uvDot, d);
  uvDot /= (vec2(d) + vec2(1.0)) * (1.0 / vec2(uSphereScale));
  uv = (uvDot + 1.0)*0.5;

  // FBM domain warp (audio shifts the motion)
  float fbmTime2 = uTime*(uFbmSpeed*0.5) + uCumulativeAudio.x*0.25;
  vec2 fbmUv = uv*uFbmScale;
  vec2 q = vec2(fbm(fbmUv), fbm(fbmUv + vec2(1.0)));
  vec2 r = vec2(fbm(fbmUv + q + vec2(91.3, .55)  + 0.15*fbmTime2),
                fbm(fbmUv + q - vec2(45.33, 1.2) + 0.126*fbmTime2));
  float f = fbm(fbmUv + r);
  float ffbm = mix(0.8, 0.66, clamp((f*f)*uFbmPower, 0.0, 1.0));
  ffbm = mix(ffbm, 0.0, clamp(length(q), 0.0, 1.0));
  ffbm = mix(ffbm, 1.0, clamp(length(r.x), 0.0, 1.0));

  // simplex displacement (audio boosts it)
  float noiseTime1 = uTime*uNoiseSpeed*0.5 + uCumulativeAudio.z*0.1;
  float noiseTime2 = uTime*uNoiseSpeed;
  vec2 noiseDisp = vec2(snoise(vec3(vUv*uNoiseScale, noiseTime1)),
                        snoise(vec3(vUv*uNoiseScale + vec2(54.0), noiseTime2)));
  noiseDisp *= 1.0 + uAudioAverage.z*0.25;

  uv += normals.xy*(ffbm - 0.5)*uFbmAmplitude;
  uv += noiseDisp*uNoiseAmplitude;

  // CSS-style linear-gradient(angle, white 0%, colour 100%), drawn on the animated uv so it flows with the orb
  vec2 gdir = vec2(sin(uGradAngle), -cos(uGradAngle));
  vec2 spos = vec2(uv.x, 1.0 - uv.y) - 0.5;
  float gt = clamp(dot(spos, gdir)/(abs(gdir.x) + abs(gdir.y)) + 0.5, 0.0, 1.0);
  vec3 gradient = mix(vec3(1.0), uColor, gt);
  // orb .webp circles: use the image itself (distorted by the same animation); ellipse circles keep the gradient design
  vec3 texColor = texture(uTexture, getCoverUv(uv, uResolution, uTextureResolution)).rgb;
  gradient = mix(gradient, texColor, uUseTexture);

  // audio-reactive ring highlight
  float innerRadius = 0.25;
  float noiseScale = 0.65 + uAudioAverage.x*0.4;
  vec2 ringUv = (vUv - 0.5)*2.0*(1.0/uCircleSize)*0.75;
  float ang = atan(ringUv.y, ringUv.x);
  float len = length(ringUv);
  float ringTime = (-uTime*0.5) - uCumulativeAudio.a*0.2;
  ringUv.x += 1.0 + uAudioAverage.y*1.5 - uAudioAverageInput.y*2.5;
  float n0 = snoise(vec3(ringUv*noiseScale, ringTime*0.5))*0.5 + 0.5;
  float cl = cos(ang + ringTime*2.0)*0.5 + 0.5;
  cl *= smoothstep(1.0, mix(innerRadius, 1.0, n0*0.5), len);
  cl *= pow(smoothstep(innerRadius, mix(innerRadius, 1.0, n0*0.75), len), 2.0);
  cl = clamp(pow(cl*min(uAudioAverage.a*4.0 + uAudioAverageInput.x*4.0, 1.0), 3.0), 0.0, 1.0);

  vec3 color = gradient + vec3(cl)*uRingColorOpacity;
  color = applySaturation(color, uSaturation);
  color = applyContrast(color, uContrast);
  color = (1.0 + uExposure)*color;

  // inset shadow: box-shadow 0 Ypx Bpx 3px #FDFAFA inset (measured for a 204px circle, scaled to any size)
  vec2 sp = (vUv - 0.5)*2.0 - vec2(0.0, -uShadowY/102.0);
  float dIn = (1.0 - length(sp))*102.0;                 // px distance inside the edge
  float sigma = uShadowBlur*0.5;
  float sAlpha = 1.0/(1.0 + exp(-1.702*(3.0 - dIn)/sigma));
  color = mix(color, vec3(0.992, 0.980, 0.980), sAlpha*(1.0 - uUseTexture));
  color = clamp(color, 0.0, 1.0);
  outColor = vec4(color*uAlpha, uAlpha);
}`;
    function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16) / 255; }); }
    // fallback look if an orb image cannot be used as a texture
    var COLORS = {
        yellow: { angle: 244, color: rgb('#F0CC00'), shadowY: 0, blur: 17.3 },
        lightblue: { angle: 360, color: rgb('#78ABFF'), shadowY: 2, blur: 15.3 },
        red: { angle: 244, color: rgb('#FF3A3D'), shadowY: 2, blur: 15.3 },
        blue: { angle: 244, color: rgb('#0057E9'), shadowY: 2, blur: 15.3 }
    };
    var ogl, renderer, gl, program, mesh, canvas, loading;
    var active = null, readBands = null, raf = null, last = 0, time = 0, smooth = [0, 0, 0, 0], tex = {}, energy = 0, shown = null;
    function load() {
        // the animation is optional: audio works without it
        return loading || (loading = import('https://cdn.jsdelivr.net/npm/ogl@1.0.11/src/index.js').then(function (m) {
            var r = new m.Renderer({ width: 132, height: 132, dpr: Math.min(Math.max(window.devicePixelRatio || 1, 2), 3), alpha: true, premultipliedAlpha: true, antialias: false });
            if (!r.isWebgl2) throw new Error('WebGL2 unavailable');
            renderer = r; gl = r.gl; canvas = gl.canvas; canvas.className = 'ae-orbCanvas';
            var c = COLORS.lightblue;
            var U = {
                uTime: 0, uCircleSize: 1, uAlpha: 1,
                uAudioAverage: [0, 0, 0, 0], uAudioAverageInput: [0, 0, 0, 0], uCumulativeAudio: [0, 0, 0, 0],
                uSphereScale: 0.9, uSpherePower: 1.1, uNoiseSpeed: 0.42, uNoiseAmplitude: 0.10, uNoiseScale: 0.65,
                uRingColorOpacity: 0.12, uFbmScale: 3.25, uFbmPower: 2.75, uFbmAmplitude: 0.38, uFbmSpeed: 6.0,
                uExposure: 0, uContrast: 0, uSaturation: 1,
                uTexture: new m.Texture(gl, { image: new Uint8Array([0, 0, 0, 255]), width: 1, height: 1, generateMipmaps: false }),
                uResolution: [1, 1], uTextureResolution: [1, 1], uUseTexture: 0,
                uColor: c.color, uGradAngle: c.angle * Math.PI / 180, uShadowY: c.shadowY, uShadowBlur: c.blur
            };
            Object.keys(U).forEach(function (k) { U[k] = { value: U[k] }; });
            program = new m.Program(gl, { vertex: VERT, fragment: FRAG, uniforms: U, transparent: true, depthTest: false, depthWrite: false });
            mesh = new m.Mesh(gl, { geometry: new m.Triangle(gl), program: program });
            ogl = m;
        }).catch(function (e) { console.warn('Orb animation unavailable', e); }));
    }
    function loadTex(url, cb) {
        if (tex[url]) { if (cb) cb(tex[url]); return; }
        var img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = function () {
            try { tex[url] = { tex: new ogl.Texture(gl, { image: img, generateMipmaps: true }), w: img.naturalWidth, h: img.naturalHeight }; } catch (e) { return; }
            if (cb) cb(tex[url]);
        };
        img.src = url;
    }
    function look(e) {
        var u = program.uniforms;
        u.uUseTexture.value = e ? 1 : 0;
        if (e) { u.uTexture.value = e.tex; u.uTextureResolution.value = [e.w, e.h]; }
    }
    function tick(now) {
        if (!active) { raf = null; return; }
        // at rest 30 frames a second are plenty
        if (!readBands && energy < 0.05 && now - last < 30) { raf = requestAnimationFrame(tick); return; }
        // resting orbs drift slowly in their own colours; a playing one speeds up and glows a little more
        energy += ((readBands ? 1 : 0) - energy) * 0.07;
        time += Math.min((now - last) / 1000, 0.05) * (0.7 + 0.7 * energy); last = now;
        // no analysis available: gentle synthetic pulse
        var raw = !readBands ? [0.04, 0.04, 0.03, 0.02] : readBands() || [0.25 + 0.15 * Math.sin(time * 3), 0.25 + 0.15 * Math.sin(time * 2.3 + 1), 0.2 + 0.1 * Math.sin(time * 4 + 2), 0.25 + 0.1 * Math.sin(time * 2.7)];
        smooth = smooth.map(function (v, i) { var t = Math.min(raw[i] * 3, 1); return v + (t - v) * (t > v ? 0.55 : 0.08); });
        var u = program.uniforms;
        u.uTime.value = time;
        u.uSaturation.value = 1 + 0.2 * energy; u.uContrast.value = 0.06 * energy;
        u.uAudioAverage.value = u.uAudioAverageInput.value = u.uCumulativeAudio.value = smooth;
        renderer.render({ scene: mesh });
        raf = requestAnimationFrame(tick);
    }
    return {
        preload: function (urls) { load().then(function () { if (ogl) urls.forEach(function (u) { loadTex(u); }); }); },
        levels: function () { return smooth; },
        attach: function (host, url, colorKey, bands) {
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            readBands = bands || null;          // no bands: at rest
            if (active === host) return;
            active = host;
            load().then(function () {
                if (!ogl || active !== host) return;
                loadTex(url, function (e) {
                    if (active !== host) return;
                    var c = COLORS[colorKey] || COLORS.lightblue, u = program.uniforms, size = host.offsetWidth || 132;
                    var same = shown === url && canvas.classList.contains('is-on');   // same agent, next copy of the slide: no fade
                    shown = url; look(e);
                    renderer.setSize(size, size);
                    u.uColor.value = c.color; u.uGradAngle.value = c.angle * Math.PI / 180;
                    u.uShadowY.value = c.shadowY; u.uShadowBlur.value = c.blur;
                    if (!same) canvas.classList.remove('is-on');
                    host.insertBefore(canvas, host.querySelector('.ae-orbPlay'));
                    if (!same) requestAnimationFrame(function () { requestAnimationFrame(function () { if (active === host) canvas.classList.add('is-on'); }); });
                    if (raf === null) { last = performance.now(); raf = requestAnimationFrame(tick); }
                });
            });
        },
        detach: function () {
            active = null; readBands = null; shown = null; smooth = [0, 0, 0, 0];
            if (!canvas) return;
            canvas.classList.remove('is-on');
            setTimeout(function () { if (!active && canvas.parentNode) canvas.parentNode.removeChild(canvas); }, 400);
        }
    };
})();

/* AetherLabs hero test: voice agent card (built after React hydrates the hero) */
(function () {
    var AUDIO = 'https://aetherlabsai.com/';
    var CATS = ['Trades', 'Sales', 'Multilingual'];
    var AGENTS = [
        { name: 'Marble Installation', cat: 0, orb: '/images/orbs/marble-original.webp', audio: 'marble-audio-2.mp3', color: 'lightblue', still: true },
        { name: 'Electrical', cat: 0, orb: '/images/orbs/electrical.webp', audio: 'electrical.mp3', color: 'blue' },
        { name: 'Sales', cat: 1, orb: '/images/orbs/sales.webp', audio: 'sales-ava.mp3', color: 'red' },
        { name: 'Multilingual', cat: 2, orb: '/images/orbs/multilingual-orange.webp', audio: 'kiril.mp3', color: 'yellow' }
    ];
    var N = AGENTS.length;
    var PLAY = '<svg class="ae-play" viewBox="0 0 16 16" fill="currentColor"><path d="M5.6 4.4v7.2L11.6 8z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>' +
               '<svg class="ae-pause" viewBox="0 0 16 16" fill="currentColor"><rect x="3.5" y="2.5" width="3" height="11" rx=".8"/><rect x="9.5" y="2.5" width="3" height="11" rx=".8"/></svg>';
    function owned(el) {
        return el && Object.keys(el).some(function (k) { return k.indexOf('__react') === 0; });
    }
    function mk(tag, cls, attrs) {
        var e = document.createElement(tag);
        if (cls) e.className = cls;
        for (var k in attrs || {}) e.setAttribute(k, attrs[k]);
        return e;
    }
    function build(host) {
        var card = mk('section', 'fPWskW_card ae-heroCard', { 'aria-roledescription': 'carousel', 'aria-label': 'Hear our AI voice agents', 'data-theme': 'light' });

        var group = mk('div', 'gzUyQW_group fPWskW_toggles fPWskW_togglesDesktop', { role: 'radiogroup', 'aria-label': 'Agent type', 'data-ready': 'true' });
        var toggles = CATS.map(function (c, i) {
            var b = mk('button', 'xwMMUG_toggle xxs gzUyQW_item', { type: 'button', role: 'radio', 'aria-label': c });
            b.innerHTML = '<span class="xwMMUG_label"></span><span aria-hidden="true" class="xwMMUG_indicator"></span>';
            b.firstChild.textContent = c;
            group.appendChild(b);
            return b;
        });
        card.appendChild(group);

        var viewport = mk('div', 'fPWskW_viewport');
        var frame = mk('div', 'fPWskW_frame', { 'aria-hidden': 'true' });
        frame.innerHTML = '<div class="fPWskW_frameLogoArea"></div><div class="fPWskW_frameFooter"><p class="xxs fPWskW_slideLabel"></p></div>';
        var frameLabel = frame.querySelector('p');
        var track = mk('ul', 'fPWskW_track');
        var slides = [];
        for (var copy = 0; copy < 5; copy++) {
            AGENTS.forEach(function (a, ai) {
                var li = mk('li', 'fPWskW_slide fPWskW_slideInactive', { 'aria-hidden': 'true' });
                var fig = mk('figure', 'fPWskW_logoWrap');
                var orb = mk('button', 'ae-orb', { type: 'button', 'aria-label': 'Play the ' + a.name + ' agent' });
                var img = mk('img', '', { alt: '', draggable: 'false', src: a.orb });
                var play = mk('span', 'ae-orbPlay', { 'aria-hidden': 'true' });
                play.innerHTML = PLAY;
                orb.appendChild(img); orb.appendChild(play); fig.appendChild(orb); li.appendChild(fig);
                var foot = mk('div', 'fPWskW_slideFooter');
                var lab = mk('p', 'micro fPWskW_slideLabel'); lab.textContent = a.name;
                foot.appendChild(lab); li.appendChild(foot);
                li._agent = ai; li._orb = orb; li._label = lab;
                track.appendChild(li);
                slides.push(li);
            });
        }
        viewport.appendChild(frame);
        // the track fades out at the sides through a mask, so a neighbour is never cut by a hard edge
        var lane = mk('div', 'ae-lane');
        lane.appendChild(track);
        viewport.appendChild(lane);
        card.appendChild(viewport);

        var pag = mk('div', 'fPWskW_pagination', { role: 'tablist', 'aria-label': 'Agents' });
        var dots = AGENTS.map(function (a, i) {
            var d = mk('button', 'fPWskW_dot', { type: 'button', role: 'tab', 'aria-label': a.name });
            pag.appendChild(d);
            return d;
        });
        card.appendChild(pag);
        host.appendChild(card);

        var audio, cors = true, ctx = null, analyser, gain, freq, fade = 0;
        var playing = null, idx = 2 * N, ready = false;
        function makeAudio() {
            audio = new Audio();
            if (cors) audio.crossOrigin = 'anonymous';
            audio.preload = 'none';
            audio.addEventListener('ended', stop);
        }
        // route the voice through an analyser (moves the orb) and a gain (fades it on scroll)
        function connect() {
            if (!cors || ctx) { if (ctx && ctx.state === 'suspended') ctx.resume(); return; }
            var C = window.AudioContext || window.webkitAudioContext;
            if (!C) return;
            ctx = new C();
            analyser = ctx.createAnalyser(); analyser.fftSize = 512; analyser.smoothingTimeConstant = 0.8;
            freq = new Uint8Array(analyser.frequencyBinCount);
            gain = ctx.createGain();
            ctx.createMediaElementSource(audio).connect(analyser);
            analyser.connect(gain); gain.connect(ctx.destination);
            if (ctx.state === 'suspended') ctx.resume();
        }
        function bands() {
            if (!cors || !analyser) return null;
            analyser.getByteFrequencyData(freq);
            var len = freq.length, a = Math.floor(len * 0.06), b = Math.floor(len * 0.40), lo = 0, mi = 0, hi = 0, tot = 0;
            for (var i = 0; i < len; i++) { var v = freq[i] / 255; tot += v; if (i < a) lo += v; else if (i < b) mi += v; else hi += v; }
            return [lo / a, mi / (b - a), hi / (len - b), tot / len];
        }
        function setVolume() {
            if (gain && cors) gain.gain.value = 1 - fade; else audio.volume = 1 - fade;
        }
        function stop() {
            var orb = playing;
            playing = null;
            audio.pause();
            if (!orb) return;
            orb.classList.remove('is-playing');
            orb.setAttribute('aria-label', 'Play the ' + AGENTS[orb.parentNode.parentNode._agent].name + ' agent');
            rest();
        }
        // the agent in the middle keeps moving gently while nothing plays; nothing is drawn once the card is out of view
        function rest() {
            if (!ready || playing) return;
            var li = slides[idx], a = AGENTS[li._agent], box = card.getBoundingClientRect();
            if (a.still || fade >= 1 || box.bottom < 0 || box.top > window.innerHeight) window.__aeOrb.detach();   // still: only moves while its call plays
            else window.__aeOrb.attach(li._orb, a.orb, a.color, null);
        }
        function toggle(li) {
            var orb = li._orb, a = AGENTS[li._agent];
            if (playing === orb) { stop(); return; }
            stop();
            playing = orb;
            orb.classList.add('is-playing');
            orb.setAttribute('aria-label', 'Pause the ' + a.name + ' agent');
            window.__aeOrb.attach(orb, a.orb, a.color, bands);
            start(orb, AUDIO + a.audio);
        }
        function start(orb, url) {
            audio.src = url;
            try { connect(); } catch (e) { console.warn(e); }
            setVolume();
            audio.play().catch(function (e) {
                if (playing !== orb || e.name === 'AbortError') return;
                // the audio host may refuse analysis: retry as plain audio, the orb then pulses on its own
                if (cors && e.name !== 'NotAllowedError') { cors = false; makeAudio(); start(orb, url); } else stop();
            });
        }
        makeAudio();
        (window.requestIdleCallback || function (f) { setTimeout(f, 1500); })(function () {
            window.__aeOrb.preload(AGENTS.map(function (a) { return a.orb; }));
            ready = true; rest();
        });

        // leave with the hero text: desktop reads the hero's own progress, phones start later because the card sits lower
        var wide = window.matchMedia('(min-width: 1024px)'), calm = window.matchMedia('(prefers-reduced-motion: reduce)'), queued = false;
        function syncFade() {
            queued = false;
            if (wide.matches || calm.matches) {
                card.style.removeProperty('--ae-fade');
                fade = parseFloat(getComputedStyle(card).getPropertyValue('--phase-0')) || 0;
            } else {
                var top = host.getBoundingClientRect().top + card.offsetTop, h = card.offsetHeight;
                fade = Math.min(1, Math.max(0, (72 - top) / (h * 0.7)));
                card.style.setProperty('--ae-fade', fade);
            }
            card.classList.toggle('is-gone', fade >= 1);
            if (playing) {
                setVolume();
                if (fade >= 1 || card.getBoundingClientRect().bottom < 0) stop();
            } else rest();
        }
        function queueFade() {
            // two frames, so the hero has written its progress for this scroll position first
            if (!queued) { queued = true; requestAnimationFrame(function () { requestAnimationFrame(syncFade); }); }
        }
        // the hero writes --phase-0 in its own frame, so follow the write itself rather than guess when it lands
        var hero = host.closest('section');
        if (hero) new MutationObserver(syncFade).observe(hero, { attributes: true, attributeFilter: ['style'] });
        window.addEventListener('scroll', queueFade, { passive: true });
        window.addEventListener('resize', queueFade);

        function magnet(cat) {
            var b = toggles[cat];
            group.style.setProperty('--magnet-x', b.offsetLeft + 'px');
            group.style.setProperty('--magnet-y', b.offsetTop + 'px');
            group.style.setProperty('--magnet-width', b.offsetWidth + 'px');
            group.style.setProperty('--magnet-height', b.offsetHeight + 'px');
            group.style.setProperty('--magnet-opacity', '1');
        }
        var labelTimer;
        function render() {
            var ai = ((idx % N) + N) % N, a = AGENTS[ai];
            track.style.setProperty('--active-index', idx);
            slides.forEach(function (li, i) {
                var on = i === idx;
                li.className = 'fPWskW_slide ' + (on ? 'fPWskW_slideActive' : 'fPWskW_slideInactive');
                li.setAttribute('aria-hidden', on ? 'false' : 'true');
                li._orb.tabIndex = on ? 0 : -1;
            });
            // cross-fade the name while the agents slide
            if (frameLabel._name !== a.name) {
                var first = !frameLabel._name;
                frameLabel._name = a.name;
                clearTimeout(labelTimer);
                if (first) frameLabel.textContent = a.name;
                else {
                    frameLabel.classList.add('is-swapping');
                    labelTimer = setTimeout(function () { frameLabel.textContent = a.name; frameLabel.classList.remove('is-swapping'); }, 200);
                }
            }
            dots.forEach(function (d, i) {
                d.className = 'fPWskW_dot' + (i === ai ? ' fPWskW_dotActive' : '');
                d.setAttribute('aria-selected', i === ai ? 'true' : 'false');
            });
            toggles.forEach(function (b, i) {
                var on = i === a.cat;
                b.setAttribute('aria-checked', on ? 'true' : 'false');
                b.setAttribute('data-state', on ? 'active' : 'inactive');
                b.tabIndex = on ? 0 : -1;
            });
            magnet(a.cat);
            rest();
        }
        function go(i) {
            if (i === idx) return;
            stop();
            idx = i;
            render();
        }
        // keep the loop endless: once a slide has settled, jump unseen to the same agent in the middle copy
        track.addEventListener('transitionend', function (e) {
            if (e.target !== track || playing || (idx >= 2 * N && idx < 3 * N)) return;
            track.classList.add('fPWskW_trackJumping');
            idx = 2 * N + ((idx % N) + N) % N;
            render();
            void track.offsetWidth;
            track.classList.remove('fPWskW_trackJumping');
        });
        // shortest way round to agent ai
        function goAgent(ai) {
            var cur = ((idx % N) + N) % N, d = ai - cur;
            if (d > N / 2) d -= N;
            if (d < -N / 2) d += N;
            go(idx + d);
        }
        toggles.forEach(function (b, c) {
            b.addEventListener('click', function () {
                for (var i = 0; i < N; i++) if (AGENTS[i].cat === c) { goAgent(i); return; }
            });
        });
        dots.forEach(function (d, i) { d.addEventListener('click', function () { goAgent(i); }); });

        // drag / swipe and clicks on slides
        var startX = null, dx = 0, moved = false;
        viewport.addEventListener('pointerdown', function (e) {
            startX = e.clientX; dx = 0; moved = false;
        });
        window.addEventListener('pointermove', function (e) {
            if (startX === null) return;
            dx = e.clientX - startX;
            if (Math.abs(dx) > 6) {
                moved = true;
                track.classList.add('fPWskW_trackDragging');
                track.style.setProperty('--drag-offset', dx + 'px');
            }
        });
        function release() {
            if (startX === null) return;
            startX = null;
            track.classList.remove('fPWskW_trackDragging');
            track.style.setProperty('--drag-offset', '0px');
            if (moved && Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
        }
        window.addEventListener('pointerup', release);
        window.addEventListener('pointercancel', function () { dx = 0; release(); });
        slides.forEach(function (li, i) {
            li.addEventListener('click', function () {
                if (moved) return;
                if (i === idx) toggle(li); else go(i);
            });
        });
        card.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowRight') { go(idx + 1); e.preventDefault(); }
            if (e.key === 'ArrowLeft') { go(idx - 1); e.preventDefault(); }
        });
        window.addEventListener('resize', function () { magnet(AGENTS[((idx % N) + N) % N].cat); });
        render();
        syncFade();
    }
    (function wait(n) {
        var host = document.querySelector('.S230Kq_heroInner');
        if (host && owned(host) && owned(document.querySelector('footer'))) {
            setTimeout(function () { if (!host.querySelector('.ae-heroCard')) build(host); }, 100);
        } else if (n < 200) setTimeout(function () { wait(n + 1); }, 50);
    })(0);
})();

/* AetherLabs picture gallery beside "Call Analytics Dashboard" */
(function () {
    var SLIDES = [
        { title: 'Overview', text: 'Your main dashboard', src: '/images/gallery/overview.webp', icon: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>' },
        { title: 'Calls', text: 'Every call in one list', src: '/images/gallery/calls.webp', icon: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>' },
        { title: 'Appointments', text: 'Bookings from your calls', src: '/images/gallery/appointments.webp', icon: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4"/>' },
        { title: 'Analytics', text: 'How your calls perform', src: '/images/gallery/analytics.webp', icon: '<path d="M3 3v16a2 2 0 0 0 2 2h16M8 17v-3M13 17V6M18 17v-7"/>' }
    ];
    var ARROW = '<svg class="HdsHZq_icon" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8h12M9.5 3.5 14 8l-4.5 4.5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    function owned(el) {
        return el && Object.keys(el).some(function (k) { return k.indexOf('__react') === 0; });
    }
    function mk(tag, cls, attrs) {
        var e = document.createElement(tag);
        if (cls) e.className = cls;
        for (var k in attrs || {}) e.setAttribute(k, attrs[k]);
        return e;
    }
    function build(layout) {
        var content = layout.querySelector('.CU_oSW_content'), n = SLIDES.length, front = 0, timer = null;
        var wide = window.matchMedia('(min-width: 1024px)');

        var gallery = mk('div', 'OGV4na_gallery ae-gallery', { role: 'group', 'aria-roledescription': 'carousel', 'aria-label': 'Call analytics pictures' });
        var slots = SLIDES.map(function (s, i) {
            var slot = mk('div', 'OGV4na_slot'), card = mk('article', 'VS-MIG_card');
            var pic = s.src ? mk('img', 'VS-MIG_image', { src: s.src, alt: 'AetherLabs web app, ' + s.title + ' page', loading: 'lazy', draggable: 'false' }) : mk('div', 'VS-MIG_image ae-standin', { 'data-tone': i % 4 });
            card.appendChild(pic);
            var inner = mk('div', 'VS-MIG_inner'), wrap = mk('div', 'VS-MIG_caseCardWrap');
            var label = mk('div', 'mj4ICG_card VS-MIG_caseCardStatic', { 'data-theme': 'light' });
            label.innerHTML = '<div class="mj4ICG_row"><div class="mj4ICG_logo"><svg class="ae-pageicon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + s.icon + '</svg></div><div class="mj4ICG_text"><p class="micro mj4ICG_title"></p><p class="micro mj4ICG_description"></p></div></div>';
            label.querySelector('.mj4ICG_title').textContent = s.title;
            label.querySelector('.mj4ICG_description').textContent = s.text;
            wrap.appendChild(label); inner.appendChild(wrap); card.appendChild(inner); slot.appendChild(card);
            slot.addEventListener('click', function () {
                var d = (i - front + n) % n;
                if (wide.matches && (d === 1 || d === 2)) step(d);
            });
            gallery.appendChild(slot);
            return slot;
        });

        function place() {
            slots.forEach(function (s, i) {
                var d = (i - front + n) % n;
                s.dataset.pos = d === 0 ? 'current' : d === 1 ? 'peek' : d === 2 ? 'peek-far' : 'before';
                if (wide.matches && d) s.setAttribute('aria-hidden', 'true'); else s.removeAttribute('aria-hidden');
            });
        }
        // finish a running move at once, so quick clicks never pile up
        function settle() {
            if (!timer) return;
            clearTimeout(timer); timer = null;
            slots.forEach(function (s) { if (s.dataset.pos === 'exiting') s.dataset.settling = 'true'; });
            place();
            void gallery.offsetWidth;
            slots.forEach(function (s) { delete s.dataset.settling; });
        }
        function step(d) {
            if (!wide.matches) {
                var w = slots[1].offsetLeft - slots[0].offsetLeft, at = Math.round(gallery.scrollLeft / w);
                gallery.scrollTo({ left: ((at + d + n) % n) * w, behavior: 'smooth' });
                return;
            }
            settle();
            if (d > 0) {
                var out = [];
                for (var k = 0; k < d; k++) out.push(slots[(front + k) % n]);
                front = (front + d) % n;
                place();
                out.forEach(function (s) { s.dataset.pos = 'exiting'; });
                timer = setTimeout(settle, 620);
            } else {
                front = (front - 1 + n) % n;
                slots[front].dataset.pos = 'entering';
                void gallery.offsetWidth;
                place();
            }
        }
        function nav(cls) {
            var box = mk('div', cls);
            [[-1, 'Previous picture', ' OGV4na_navPrev'], [1, 'Next picture', '']].forEach(function (b) {
                var btn = mk('button', 'HdsHZq_button' + b[2], { type: 'button', 'aria-label': b[1] });
                btn.innerHTML = ARROW;
                btn.addEventListener('click', function () { step(b[0]); });
                box.appendChild(btn);
            });
            return box;
        }
        // drag with the mouse: right = next picture, left = previous one
        var drag = null, moved = false;
        gallery.addEventListener('pointerdown', function (e) {
            moved = false;
            if (e.button || !e.isPrimary || (!wide.matches && e.pointerType !== 'mouse')) return;
            if (wide.matches) settle();
            drag = { id: e.pointerId, x: e.clientX, left: gallery.scrollLeft, wide: wide.matches, slot: slots[front] };
        });
        gallery.addEventListener('pointermove', function (e) {
            if (!drag || e.pointerId !== drag.id) return;
            var dx = e.clientX - drag.x;
            if (!moved) {
                if (Math.abs(dx) <= 8) return;
                moved = true;
                drag.left = gallery.scrollLeft;
                gallery.setPointerCapture(drag.id);
                gallery.dataset.dragging = 'true';
            }
            if (drag.wide) drag.slot.style.right = -(dx > 0 ? dx : dx / 4) + 'px';
            else gallery.scrollLeft = drag.left - dx;
        });
        // slide to a picture by hand; the browser's own smooth scroll can stop halfway after a mouse drag
        function glide(to) {
            var from = gallery.scrollLeft, t0 = performance.now();
            (function tick() {
                if (drag && moved) return;
                var p = Math.min(1, (performance.now() - t0) / 350);
                gallery.scrollLeft = from + (to - from) * (1 - Math.pow(1 - p, 3));
                if (p < 1) requestAnimationFrame(tick); else delete gallery.dataset.dragging;
            })();
        }
        function drop(e) {
            if (!drag || e.pointerId !== drag.id) return;
            var d = drag, dx = e.type === 'pointerup' ? e.clientX - d.x : 0;
            drag = null;
            if (!moved) return;
            if (d.wide) {
                void gallery.offsetWidth;
                delete gallery.dataset.dragging;
                d.slot.style.right = '';
                if (wide.matches && Math.abs(dx) >= 50) step(dx > 0 ? 1 : -1);
            } else {
                var w = slots[1].offsetLeft - slots[0].offsetLeft, from = Math.round(d.left / w);
                var to = Math.abs(dx) >= 50 ? from + (dx < 0 ? 1 : -1) : from;
                to = Math.max(0, Math.min(n - 1, to)) * w;
                glide(to);
                
            }
        }
        gallery.addEventListener('pointerup', drop);
        gallery.addEventListener('pointercancel', drop);
        // letting go after a drag must not also count as a click
        gallery.addEventListener('click', function (e) {
            if (moved) { moved = false; e.stopPropagation(); e.preventDefault(); }
        }, true);
        content.insertBefore(nav('OGV4na_nav'), content.firstChild);
        layout.appendChild(gallery);
        layout.appendChild(nav('OGV4na_navMobile'));
        place();
        wide.addEventListener('change', function () { settle(); gallery.scrollLeft = 0; place(); });
    }
    (function wait(t) {
        var layout = document.querySelector('.Y6inFG_root > .xOPB-W_section .CU_oSW_layout');
        if (owned(layout) && owned(document.querySelector('footer'))) {
            setTimeout(function () { if (!layout.querySelector('.ae-gallery')) build(layout); }, 100);
        } else if (t < 200) setTimeout(function () { wait(t + 1); }, 50);
    })(0);
})();

/*AE-DASH-START*/
/* AetherLabs interactive dashboard demo + features box above the three cards (made-up data only) */
(function () {
    'use strict';
    var KEYS = ['b', 'q', 'f', 't', 'o'];
    var OUT = {
        b: { label: 'Appointment booked', tone: 'green' }, q: { label: 'Lead qualified', tone: 'blue' },
        f: { label: 'Follow-up needed', tone: 'amber' }, t: { label: 'Transferred to human', tone: 'amber' },
        o: { label: 'Other / no action', tone: 'neutral' }
    };
    var AVG = 298; // seconds per answered call
    // 555-01xx numbers are reserved for fiction
    var CALLS = [
        { n: '(555) 555-0142', r: 'Furnace not heating', d: 134, o: 'b', s: 'The furnace stopped blowing warm air. A technician visit was booked for 9:00 AM tomorrow.', x: [['Agent', 'Thanks for calling Acme. How can I help?'], ['Caller', 'Our furnace stopped blowing warm air.'], ['Agent', 'I can book a technician. Does tomorrow at 9 work?']] },
        { n: '(555) 555-0117', r: 'Install quote', d: 312, o: 'q', s: 'Wants a quote for a new system in a three-bedroom home. Details were sent to the sales team.', x: [['Caller', 'How much would a new system cost?'], ['Agent', 'I can get you a quote. How big is the home?'], ['Caller', 'Three bedrooms, about 1,800 square feet.']] },
        { n: '(555) 555-0163', r: 'Billing question', d: 96, o: 't', s: 'Asked about a charge on the last invoice. The call was passed to the office with full context.', x: [['Caller', 'I have a question about my invoice.'], ['Agent', 'Let me connect you with our office team.'], ['Agent', 'I have passed your details along.']] },
        { n: '(555) 555-0128', r: 'Maintenance tune-up', d: 187, o: 'b', s: 'Booked a yearly tune-up for Thursday at 2:00 PM and asked for a text reminder.', x: [['Caller', 'I need my yearly tune-up.'], ['Agent', 'Thursday at 2 is open. Shall I book it?'], ['Caller', 'Perfect, thank you.']] },
        { n: '(555) 555-0195', r: 'AC repair', d: 241, o: 'f', s: 'The AC is noisy but still cooling. Wants a call back after checking the work schedule.', x: [['Caller', 'My AC is making a loud noise.'], ['Agent', 'Is it still cooling the house?'], ['Caller', 'Yes. Can you call me back later?']] },
        { n: '(555) 555-0109', r: 'Opening hours', d: 48, o: 'o', s: 'Asked about weekend opening hours. The agent answered and no action was needed.', x: [['Caller', 'Are you open on Saturday?'], ['Agent', 'Yes, from 8 in the morning until 4.'], ['Caller', 'Great, thanks.']] },
        { n: '(555) 555-0174', r: 'No cooling, emergency', d: 205, o: 'b', s: 'No cooling with a baby at home. A same-day emergency visit was booked for 4:30 PM.', x: [['Caller', 'We have no cooling and a baby at home.'], ['Agent', 'I will treat this as an emergency.'], ['Agent', 'A technician can be there at 4:30 today.']] },
        { n: '(555) 555-0151', r: 'Install quote', d: 268, o: 'q', s: 'Comparing prices for a heat pump. Shared a budget and asked for an email estimate.', x: [['Caller', 'I am comparing heat pump prices.'], ['Agent', 'Happy to help. Do you have a budget in mind?'], ['Caller', 'I do. Can you email me an estimate?']] },
        { n: '(555) 555-0136', r: 'AC repair', d: 173, o: 'b', s: 'The AC is leaking water. A repair visit was booked for Friday at 11:00 AM.', x: [['Caller', 'Water is leaking from my AC.'], ['Agent', 'I can send someone on Friday at 11.'], ['Caller', 'Yes, please book that.']] }
    ];
    var I = {
        Overview: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
        Calls: '<path d="M22 16.920v3a2 2 0 0 1-2.180 2 19.800 19.800 0 0 1-8.630-3.070 19.500 19.500 0 0 1-6-6 19.800 19.800 0 0 1-3.070-8.670A2 2 0 0 1 4.110 2h3a2 2 0 0 1 2 1.720c.13.96.36 1.900.7 2.810a2 2 0 0 1-.45 2.110L8.090 9.910a16 16 0 0 0 6 6l1.270-1.270a2 2 0 0 1 2.110-.45c.91.34 1.850.57 2.810.7A2 2 0 0 1 22 16.920z"/>',
        Calendar: '<path d="M8 2v4M16 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"/><rect x="3" y="4" width="18" height="18" rx="2"/>',
        bell: '<path d="M10.300 21a1.940 1.940 0 0 0 3.400 0M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>',
        fold: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M16 15l-3-3 3-3"/>',
        Leads: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.870M16 3.130a4 4 0 0 1 0 7.750"/>',
        Appointments: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4"/>',
        Analytics: '<path d="M3 3v18h18M8 17v-4M13 17V6M18 17V9"/>',
        moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
        sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.930 4.930l1.410 1.410M17.660 17.660l1.410 1.410M2 12h2M20 12h2M6.340 17.660l-1.410 1.410M19.070 4.930l-1.410 1.410"/>',
        sound: '<path d="M11 4.700a.7.7 0 0 0-1.200-.5L6.400 7.600A1.400 1.400 0 0 1 5.400 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.400a1.400 1.400 0 0 1 1 .4l3.400 3.400a.7.7 0 0 0 1.200-.5zM16 9a5 5 0 0 1 0 6M19.400 18.400a9 9 0 0 0 0-12.700"/>',
        search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.300-4.300"/>', filter: '<path d="M3 6h18M7 12h10M10 18h4"/>', down: '<path d="m6 9 6 6 6-6"/>',
        save: '<path d="M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5"/>', info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>', out: '<path d="M7 7h10v10M7 17 17 7"/>',
        dots: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>', back: '<path d="M3 12a9 9 0 1 0 9-9 9.750 9.750 0 0 0-6.740 2.740L3 8M3 3v5h5"/>', fwd: '<path d="M21 12a9 9 0 1 1-9-9c2.520 0 4.930 1 6.740 2.740L21 8M21 3v5h-5"/>',
        play: '<path fill="currentColor" d="m6 3 14 9-14 9z"/>', incoming: '<path d="M16 2v6h6M22 2l-6 6"/><path d="M22 16.920v3a2 2 0 0 1-2.180 2 19.800 19.800 0 0 1-8.630-3.070 19.500 19.500 0 0 1-6-6 19.800 19.800 0 0 1-3.070-8.670A2 2 0 0 1 4.110 2h3a2 2 0 0 1 2 1.720c.13.96.36 1.900.7 2.810a2 2 0 0 1-.45 2.110L8.090 9.910a16 16 0 0 0 6 6l1.270-1.270a2 2 0 0 1 2.110-.45c.91.34 1.850.57 2.810.7A2 2 0 0 1 22 16.920z"/>',
        x: '<path d="M18 6 6 18M6 6l12 12"/>'
    };
    function icon(k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[k] + '</svg>'; }
    function int(v) { return Math.round(v).toLocaleString('en-US'); }
    function dur(s) { s = Math.round(s); return (s >= 60 ? Math.floor(s / 60) + 'm ' : '') + String(s % 60).padStart(s >= 60 ? 2 : 1, '0') + 's'; }
    function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }
    var FMT = { int: int, pct: function (v) { return Math.round(v) + '%'; }, dur: dur };

    // 30 uneven days that always add up to the month's totals
    var TOTAL = { b: 208, q: 187, f: 93, t: 88, o: 326, miss: 63 };
    var DAYS = (function () {
        var seed = 11, out = [];
        function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
        for (var i = 0; i < 30; i++) {
            var date = new Date(); date.setHours(12, 0, 0, 0); date.setDate(date.getDate() - 29 + i);
            out.push({ date: date, w: (date.getDay() % 6 === 0 ? 30 : 58) * (.68 + rnd() * .64) });
        }
        // a few busier weekdays, one of them clearly, so the ordinary days sit lower on the chart
        [[8, 80], [17, 112], [24, 86]].forEach(function (b) { var i = b[0]; while (out[i].date.getDay() % 6 === 0) i++; out[i].w = b[1]; });
        Object.keys(TOTAL).forEach(function (k) {
            var w = out.map(function (d) { return (k === 'miss' ? d.o : d.w) * (.8 + rnd() * .4); }), all = w.reduce(function (a, b) { return a + b; }), run = 0, done = 0;
            out.forEach(function (d, i) { run += w[i]; var upto = Math.round(run / all * TOTAL[k]); d[k] = upto - done; done = upto; });
        });
        return out;
    })();
    function tot(d) { return d.b + d.q + d.f + d.t + d.o; }
    function ans(d) { return tot(d) - d.miss; }
    var M = { // one value per day
        calls: tot, answered: ans, minutes: function (d) { return ans(d) * 7227 / 1455; }, leads: function (d) { return d.b + d.q + d.f; }
    };

    function build(tray, cards) {
        var S = { bucket: 'day', day: null, hi: null, open: null };
        var list = CALLS.map(function (c, i) { return { c: c, ago: [2, 9, 16, 28, 41, 55, 72, 96, 121][i] }; });
        var START = Date.now(), NEW = 2;
        // the latest bookings, as the bell lists them: call, day of the visit, time
        function nextDay(n) { var d = new Date(START + 864e5); while (n != null && d.getDay() !== n) d.setDate(d.getDate() + 1); return d; }
        function bellHtml() {
            return '<div class="aed-notes" role="group" aria-label="Notifications" inert><div><b>Notifications</b><small>' + NEW + ' new appointments booked</small></div>' + [[0, null, '9:00 AM'], [3, 4, '2:00 PM'], [8, 5, '11:00 AM']].map(function (b, i) {
                var r = list[b[0]];
                return '<p><i' + (i < NEW ? ' class="is-new"' : '') + '></i><span>Appointment booked for ' + nextDay(b[1]).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }) + ' at ' + b[2] + '<small>' + r.c.n + ' · called ' + when(r).toLocaleString('en-US', { weekday: 'short', hour: 'numeric', minute: '2-digit' }) + '</small></span></p>';
            }).join('') + '</div>';
        }

        var row = document.createElement('div');
        row.className = 'aed-dashRow';
        row.innerHTML =
            '<div class="aed-dash"><div class="aed-app" data-mode="dark" role="group" aria-label="Interactive demo of the AetherLabs dashboard, with demo data">' +
                '<div class="aed-side"><div class="aed-brand"><img src="/images/voice/app-logo.jpg" alt=""><span>AetherLabs</span><i>' + icon('fold') + '</i></div><div class="aed-find" aria-hidden="true">' + icon('search') + '<span>Search</span><kbd>Ctrl K</kbd></div><div class="aed-menu">Menu</div>' +
                '<div class="aed-nav" aria-hidden="true">' + ['Overview', 'Calls', 'Calendar', 'Leads', 'Appointments', 'Analytics'].map(function (v) {
                    return '<div class="aed-item' + (v === 'Overview' ? ' is-here' : '') + '">' + icon(v) + '<span>' + v + '</span>' + (v === 'Calendar' ? '<em class="aed-new">' + NEW + '</em>' : '') + '</div>';
                }).join('') + '</div><div class="aed-note">Demo data · AetherLabs</div></div>' +
                '<div class="aed-panel"><div class="aed-head"><b class="aed-title">Dashboard</b><span class="aed-pick" aria-hidden="true">Last 30 days' + icon('down') + '</span><span class="aed-sound" aria-hidden="true">' + icon('sound') + '</span>' +
                    '<button type="button" class="aed-mode" aria-label="Switch between dark and light">' + icon('sun') + '</button><i class="aed-rule"></i><button type="button" class="aed-bell" aria-expanded="false" aria-label="Notifications, ' + NEW + ' new">' + icon('bell') + '<em class="aed-new">' + NEW + '</em></button><span class="aed-co"><i>AC</i><span>Acme</span></span></div>' +
                    '<div class="aed-main"></div><aside class="aed-sheet" inert></aside>' + bellHtml() + '</div>' +
            '</div></div>' +
            '<div class="aed-feats"><p class="xxs aed-featsLabel">Every call, <span>on the record</span></p>' +
                '<div class="aed-featsTop"><p class="aed-featsNum">24/7</p><p class="xxs aed-featsSub">calls answered and logged in one place</p></div>' +
                '<div class="aed-featList"></div></div>';
        tray.insertBefore(row, cards);
        var app = row.querySelector('.aed-app'), main = row.querySelector('.aed-main'), sheet = row.querySelector('.aed-sheet'), bell = row.querySelector('.aed-bell'), notes = row.querySelector('.aed-notes');
        function ring(on) { notes.classList.toggle('is-open', on); notes.inert = !on; bell.setAttribute('aria-expanded', on); }
        function $(s) { return main.querySelector(s); }
        function $$(s) { return [].slice.call(main.querySelectorAll(s)); }
        function days() { // days, or groups of seven like the real chart
            if (S.bucket === 'day') return DAYS;
            var out = [];
            for (var i = 0; i < 30; i += 7) out.push(DAYS.slice(i, i + 7).reduce(function (a, d) {
                if (!a) return Object.assign({}, d);
                KEYS.concat('miss').forEach(function (k) { a[k] += d[k]; }); a.end = d.date; return a;
            }, null));
            return out;
        }
        function sum(k, ds) { return (ds || days()).reduce(function (a, d) { return a + (M[k] ? M[k](d) : d[k]); }, 0); }
        function dayName(d) { return (d.date || d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); }

        /* ---- numbers ---- */
        function kpis() { // label, number, format, small line, explanation
            var n = sum('calls'), a = sum('answered'), v = sum('b');
            return [['Calls answered', a, 'int', pct(a, n) + '% of ' + int(n) + ' calls'],
                ['Minutes on calls', sum('minutes'), 'int', 'Avg ' + dur(AVG) + ' per call', 'Total time your AI agent spent talking with callers in this period.'],
                ['Lead → booking', pct(v, sum('leads')), 'pct', 'of leads booked', 'Out of all the leads in this period, the share that booked an appointment.'],
                ['Appointments', v, 'int', 'Booked on ' + pct(v, a) + '% of calls']];
        }
        /* ---- pieces ---- */
        function kpiHtml() {
            return '<div class="aed-kpis" data-part="kpis">' + kpis().map(function (k) {
                return '<div class="aed-kpi"><span>' + k[0] + (k[4] ? '<i title="' + k[4] + '">' + icon('info') + '</i>' : '') + '</span><b></b><small></small></div>';
            }).join('') + '</div>';
        }
        function chartHtml() {
            return '<div class="aed-card aed-chart" data-part="chart"><div class="aed-seg"><button type="button" data-bucket="day">Day</button><button type="button" data-bucket="week">Week</button></div><p class="aed-chartTitle"></p><h4><b class="aed-total"></b> <small class="aed-unit"></small></h4>' +
                '<div class="aed-plotWrap"><div class="aed-axis"></div><div class="aed-plot"><div class="aed-gridl"><i></i><i></i><i></i></div><div class="aed-marks"></div><div class="aed-tip"></div></div></div><div class="aed-dates"></div>' +
                '<div class="aed-legend">' + KEYS.map(function (k) { return '<span><i data-c="' + k + '"></i>' + OUT[k].label + '</span>'; }).join('') + '</div></div>';
        }
        function sideHtml() {
            return '<div class="aed-card aed-outs" data-part="side"><span class="aed-btn" aria-hidden="true">View all' + icon('out') + '</span><p class="aed-sideTitle">Call outcomes</p><h4><b class="aed-done"></b> <small>calls with a result</small></h4><div class="aed-strip">' + KEYS.map(function (k) { return '<i data-c="' + k + '" data-k="' + k + '"></i>'; }).join('') + '</div><ul>' +
                KEYS.map(function (k) { return '<li data-k="' + k + '"><div><i data-c="' + k + '"></i><span>' + OUT[k].label + '</span><em></em></div><u><i data-c="' + k + '"></i></u></li>'; }).join('') + '</ul></div>';
        }
        function rows() { return list.slice(0, 2); }
        function when(r) { return new Date(START - r.ago * 6e4); }
        function clock(d) { return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }); }
        function full(d) { return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); }
        function rowsHtml() {
            return rows().map(function (r, i) {
                return '<button type="button" class="aed-row" data-r="' + i + '"><span class="aed-who"><i>' + icon('incoming') + '</i><b>' + r.c.n + '</b></span><span class="aed-reason">' + r.c.r + '</span><span class="aed-dur">' + dur(r.c.d) + '</span><span><em class="aed-badge" data-tone="' + OUT[r.c.o].tone + '">' + OUT[r.c.o].label + '</em></span><span class="aed-date">' + full(when(r)) + ' <small>' + clock(when(r)) + '</small></span><span class="aed-dots">' + icon('dots') + '</span></button>';
            }).join('');
        }
        function tableHtml() {
            return '<div class="aed-card aed-table" data-part="table"><div class="aed-tableHead"><p>Recent calls</p><small class="aed-sample">Demo data</small><div class="aed-tools" aria-hidden="true"><span class="aed-btn aed-box">' + icon('search') + 'Search</span><span class="aed-btn">' + icon('filter') + 'Filter</span><span class="aed-btn">' + icon('save') + 'Export</span></div></div>' +
                '<div class="aed-row aed-cols" aria-hidden="true"><span>Caller</span><span class="aed-reason">Reason</span><span class="aed-dur">Duration</span><span>Outcome</span><span class="aed-date">Date</span><span class="aed-dots">Action</span></div><div class="aed-rows">' + rowsHtml() + '</div></div>';
        }

        /* ---- drawing ---- */
        function draw() {
            main.innerHTML = kpiHtml() + '<div class="aed-mid">' + chartHtml() + sideHtml() + '</div>' + tableHtml();
            fill(); marks(true); segs();
        }
        function segs() { app.querySelectorAll('[data-bucket]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.bucket === S.bucket); }); }
        function fill() { // numbers
            var ks = kpis();
            $$('.aed-kpi').forEach(function (el, i) {
                var k = ks[i];
                el.querySelector('b').textContent = FMT[k[2]](k[1]);
                el.querySelector('small').textContent = k[3];
            });
            side();
        }
        function side() {
            var n = sum('calls'); $('.aed-done').textContent = int(n - sum('o'));
            KEYS.forEach(function (k) {
                var v = sum(k), li = $('li[data-k=' + k + ']');
                $('.aed-strip [data-k=' + k + ']').style.flexGrow = v;
                li.querySelector('em').innerHTML = int(v) + ' <b>(' + pct(v, n) + '%)</b>';
                li.querySelector('u i').style.width = pct(v, n) + '%';
            });
        }
        function scale(v) { var m = Math.max.apply(0, v), step = [2, 4, 5, 8, 10, 15, 20, 30, 40, 50, 60, 80, 100, 125, 150, 200, 250, 300, 400, 500, 600].find(function (s) { return s * 4 >= m; }) || 1000; return step * 4; }
        function marks(grow) { // stacked outcomes, or one small card's number per day
            var ds = days(), vals = ds.map(tot), top = scale(vals), box = $('.aed-marks');
            $('.aed-chartTitle').textContent = 'Call volume';
            $('.aed-total').textContent = int(sum('calls'));
            $('.aed-unit').textContent = 'calls · last 30 days';
            $('.aed-axis').innerHTML = [4, 3, 2, 1, 0].map(function (i) { return '<span>' + top / 4 * i + '</span>'; }).join('');
            var slim = $('.aed-plot').clientWidth < 330, every = S.bucket === 'week' ? 1 : slim ? 7 : 5;
            $('.aed-dates').innerHTML = ds.map(function (d, i) { return (ds.length - 1 - i) % every ? '' : '<span style="left:' + (i + .5) / ds.length * 100 + '%">' + dayName(d) + '</span>'; }).join('');
            if (box.children.length !== ds.length || grow) box.innerHTML = ds.map(function (d, i) {
                return '<div class="aed-bar"><div style="--i:' + i + '">' + KEYS.slice().reverse().map(function (s) { return '<i data-c="' + s + '" data-k="' + s + '"></i>'; }).join('') + '</div></div>';
            }).join('');
            ds.forEach(function (d, i) {
                var bar = box.children[i].firstChild; bar.style.height = vals[i] / top * 100 + '%';
                KEYS.slice().reverse().forEach(function (s, j) { bar.children[j].style.flexGrow = d[s]; });
            });
            box.classList.toggle('is-grow', !!grow); box.dataset.bucket = S.bucket;
        }
        function setDay(i) {
            if (S.day === i) return;
            S.day = i;
            var plot = $('.aed-plot'), tip = $('.aed-tip'), ds = days();
            plot.classList.toggle('has-day', i != null);
            $$('.aed-bar').forEach(function (b, j) { b.classList.toggle('is-on', j === i); });
            if (i == null) return;
            var d = ds[i], w = plot.clientWidth, px = (i + .5) / ds.length * w;
            var title = S.bucket === 'day' ? d.date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) : dayName(d) + ' – ' + dayName(d.end || d.date);
            tip.innerHTML = '<b>' + title + '</b>' + KEYS.map(function (k) { return [k, OUT[k].label, int(d[k])]; }).concat([['', 'Total', int(tot(d))]]).map(function (a) { return '<span>' + (a[0] ? '<i data-c="' + a[0] + '"></i>' : '') + a[1] + '<em>' + a[2] + '</em></span>'; }).join('');
            var tw = tip.offsetWidth;
            tip.style.transform = 'translateX(' + Math.round(px + 12 + tw > w ? Math.max(0, px - tw - 12) : px + 12) + 'px)';
        }
        function setHi(k) { S.hi = k; if (k) main.dataset.hi = k; else delete main.dataset.hi; }

        /* ---- call details ---- */
        var sheetT;
        function openSheet(r) {
            clearTimeout(sheetT);
            if (S.open === r) return;
            ring(false);
            S.open = r;
            var c = r.c, at = 2;
            function mmss(s) { return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
            sheet.innerHTML = '<button type="button" class="aed-x" aria-label="Close call details">' + icon('x') + '</button><b>' + c.n + '</b><small>' + c.r + '</small><em class="aed-badge" data-tone="' + OUT[c.o].tone + '">' + OUT[c.o].label + '</em>' +
                '<div class="aed-facts">' + [['Date', full(when(r))], ['Time', clock(when(r))], ['Duration', dur(c.d)], ['Direction', 'Inbound']].map(function (f) { return '<div><small>' + f[0] + '</small>' + f[1] + '</div>'; }).join('') + '</div>' +
                '<h5>Summary</h5><p>' + c.s + '</p><h5>Recording</h5><div class="aed-player" aria-hidden="true"><i>' + icon('play') + '</i><div><u></u><small>0:00<span>' + mmss(c.d) + '</span></small></div><p>' + icon('back') + '10s&nbsp;&nbsp; 10s' + icon('fwd') + '<b>1×</b>' + icon('save') + '</p></div>' +
                '<h5>Transcript</h5><div class="aed-talk">' + c.x.map(function (l) { var t = mmss(at); at += 3 + Math.round(l[1].length / 11); return '<div data-who="' + l[0] + '"><small>' + (l[0] === 'Agent' ? 'AI agent' : 'Caller') + ' · ' + t + '</small><p>' + l[1] + '</p></div>'; }).join('') + '</div>';
            sheet.inert = false; sheet.classList.add('is-open');
            $$('.aed-row').forEach(function (b) { b.classList.toggle('is-open', list[b.dataset.r] === r); });
        }
        function closeSheet() {
            clearTimeout(sheetT);
            if (!S.open) return;
            var back = sheet.contains(document.activeElement) && $('.aed-row.is-open');
            S.open = null; sheet.classList.remove('is-open'); sheet.inert = true;
            $$('.aed-row.is-open').forEach(function (b) { b.classList.remove('is-open'); });
            if (back) back.focus({ preventScroll: true });
        }
        function later(fn, ms) { clearTimeout(sheetT); sheetT = setTimeout(fn, ms); }

        function bucket(b) { if (b === S.bucket) return; setDay(null); S.bucket = b; marks(true); segs(); }

        /* ---- pointer, touch and keyboard ---- */
        var mouse = function (e) { return e.pointerType === 'mouse'; };
        var lastType = '';
        app.addEventListener('pointerdown', function (e) { lastType = e.pointerType; });
        document.addEventListener('pointerdown', function (e) { if (!e.target.closest || !e.target.closest('.aed-bell, .aed-notes')) ring(false); });
        app.addEventListener('click', function (e) {
            var b = e.target.closest('button'); if (!b) return;
            if (b.dataset.bucket) bucket(b.dataset.bucket);
            else if (b.classList.contains('aed-mode')) { var dark = app.dataset.mode !== 'dark'; app.dataset.mode = dark ? 'dark' : 'light'; b.innerHTML = icon(dark ? 'sun' : 'moon'); }
            else if (b === bell) { closeSheet(); ring(!notes.classList.contains('is-open')); }
            else if (b.classList.contains('aed-x')) closeSheet();
            else if (b.dataset.r) {
                openSheet(list[b.dataset.r]);
                if (!e.detail) sheet.querySelector('.aed-x').focus({ preventScroll: true }); // opened from the keyboard
            }
        });
        app.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeSheet(); ring(false); } });
        function onPlot(e) {
            var p = e.target.closest('.aed-plot');
            if (!p) { if (mouse(e)) setDay(null); return; }
            var b = p.getBoundingClientRect(), f = Math.min(.9999, Math.max(0, (e.clientX - b.left) / b.width));
            setDay(Math.floor(f * days().length));
        }
        main.addEventListener('pointermove', onPlot);
        main.addEventListener('pointerdown', onPlot);
        main.addEventListener('pointerover', function (e) {
            var k = e.target.closest('.aed-outs [data-k]'), r = e.target.closest('.aed-row');
            setHi(k ? k.dataset.k : null);
            if (!mouse(e)) return;
            if (r) later(function () { openSheet(list[r.dataset.r]); }, S.open ? 60 : 160); else if (S.open) later(closeSheet, 260); else clearTimeout(sheetT);
        });
        sheet.addEventListener('pointerenter', function () { clearTimeout(sheetT); });
        app.addEventListener('pointerleave', function (e) { if (mouse(e)) { setDay(null); setHi(null); later(closeSheet, 260); } });

        /* ---- features box ---- */
        var FEATS = [ // title, line, part of the demo to light up, extra
            ['Call tracking', 'Every call and its outcome, day by day.', 'chart'],
            ['Recordings & transcripts', 'Listen back to any call and read what was said.', 'table', function () { openSheet(rows()[0]); }],
            ['Lead capture', 'Every caller’s details and reason, saved for you.', 'both', function () { setHi('q'); }],
            ['Appointment booking', 'Booked straight into your calendar.', 'both', function () { setHi('b'); }],
            ['Performance at a glance', 'Calls, minutes and bookings, always up to date.', 'kpis']
        ];
        var feats = row.querySelector('.aed-featList'), spotT;
        feats.innerHTML = FEATS.map(function (f, i) { return '<button type="button" class="aed-feat" data-f="' + i + '"><span class="xs">' + f[0].replace('&', '&amp;') + '</span><span class="aed-featText"><span class="xxs">' + f[1] + '</span></span></button>'; }).join('');
        function light(i) { [].forEach.call(feats.children, function (b, j) { b.classList.toggle('is-on', j === i); }); }
        function spot(i) {
            var f = FEATS[i];
            light(i); closeSheet(); setHi(null); setDay(null);
            app.dataset.spot = f[2];
            if (f[3]) f[3]();
        }
        function unspot() {
            clearTimeout(spotT);
            if (!app.dataset.spot) return;
            delete app.dataset.spot; closeSheet(); setHi(null); light(-1);
        }
        feats.addEventListener('pointerover', function (e) {
            var b = e.target.closest('.aed-feat'); if (!b || !mouse(e) || b.classList.contains('is-on')) return;
            clearTimeout(spotT); spotT = setTimeout(function () { spot(+b.dataset.f); }, 90);
        });
        feats.addEventListener('pointerleave', function (e) { if (mouse(e)) unspot(); });
        feats.addEventListener('click', function (e) { var b = e.target.closest('.aed-feat'); if (!b) return; clearTimeout(spotT); spot(+b.dataset.f); });
        feats.addEventListener('focusout', function (e) { if (!feats.contains(e.relatedTarget) && !feats.matches(':hover')) unspot(); });
        app.addEventListener('pointerdown', function () { unspot(); }, true);

        draw();
    }

    function owned(el) { return el && Object.keys(el).some(function (k) { return k.indexOf('__react') === 0; }); }
    (function wait(t) {
        var cards = document.querySelector('.Y6inFG_root > .xOPB-W_section .xOPB-W_cardsRow');
        if (owned(cards) && owned(document.querySelector('footer'))) {
            setTimeout(function () { if (!cards.parentNode.querySelector('.aed-dashRow')) build(cards.parentNode, cards); }, 100);
        } else if (t < 1200) setTimeout(function () { wait(t + 1); }, 50);
    })(0);
})();
/*AE-DASH-END*/

/* cookie notice: added once React has taken over the page */
(function wait(t) {
    var f = document.querySelector('footer');
    if (f && Object.keys(f).some(function (k) { return k.indexOf('__react') === 0; })) {
        var s = document.createElement('script'); s.src = '/js/cookie-notice.js'; document.body.appendChild(s);
    } else if (t < 1200) setTimeout(function () { wait(t + 1); }, 50);
})(0);

/* "Security" in the menu moves to the Infrastructure security section, from this page or from another one (/#security) */
(function () {
    function spot() { // the cards sit in the middle of the screen when they fit, otherwise the section starts under the menu
        var box = document.querySelector('#security .UswNQG_layout').getBoundingClientRect(), room = window.innerHeight - box.height;
        return Math.round(window.scrollY + box.top - Math.max(100, room / 2));
    }
    function move(now, again) {
        var l = window.__lenis, y = spot();
        if (!l) { window.scrollTo(0, y); return; }
        l.start();
        l.scrollTo(y, now ? { immediate: true, force: true } : { duration: again ? .5 : 1.6, easing: function (t) { return 1 - Math.pow(1 - t, 4); }, onComplete: function () {
            if (!again && Math.abs(spot() - window.scrollY) > 4) move(false, true); // pictures loaded on the way moved it
        } });
    }
    window.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('a[href="#security"]');
        if (!a || e.metaKey || e.ctrlKey || e.shiftKey || !document.getElementById('security')) return;
        e.preventDefault(); e.stopPropagation();
        var close = document.querySelector('header button[aria-label="Close menu"]');
        if (close) close.click();
        else a.dispatchEvent(new MouseEvent('mouseout', { bubbles: true, relatedTarget: document.body })); // folds the open menu away
        a.blur();
        setTimeout(move, close ? 120 : 0);
    }, true);
    if (location.hash !== '#security') return;
    var taken = false, tries = 0;
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (n) { window.addEventListener(n, function () { taken = true; }, { passive: true, once: true }); });
    (function settle() { // the page is still filling in above the section, so hold the place until it is steady
        if (taken || tries++ > 40) return;
        if (window.__lenis && document.querySelector('.aed-dashRow') && Math.abs(spot() - window.scrollY) > 4) move(true);
        setTimeout(settle, 150);
    })();
})();

/* "Hear a demo", "AI Voice Agents" and "Multilingual Agents" go to the voice agent player in the hero, from this page or another one (/#hear) */
(function () {
    function spot() { // on wide screens the player sits next to the headline, so the top of the page shows it
        var c = document.querySelector('.ae-heroCard');
        if (!c || window.innerWidth > 1024) return 0;
        return Math.max(0, Math.round(window.scrollY + c.getBoundingClientRect().top - 90));
    }
    function move(now) {
        var l = window.__lenis, y = spot();
        if (!l) { window.scrollTo(0, y); return; }
        l.start();
        l.scrollTo(y, now ? { immediate: true, force: true } : { duration: 1.6, easing: function (t) { return 1 - Math.pow(1 - t, 4); } });
    }
    window.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('a[href$="/#hear"]');
        if (!a || e.metaKey || e.ctrlKey || e.shiftKey || !document.querySelector('.ae-heroCard')) return;
        e.preventDefault(); e.stopPropagation(); a.blur(); move();
    }, true);
    if (location.hash !== '#hear') return;
    var taken = false, tries = 0;
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (n) { window.addEventListener(n, function () { taken = true; }, { passive: true, once: true }); });
    (function settle() {
        if (taken || tries++ > 40) return;
        if (window.__lenis && document.querySelector('.ae-heroCard') && Math.abs(spot() - window.scrollY) > 4) move(true);
        setTimeout(settle, 150);
    })();
})();
