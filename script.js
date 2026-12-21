const params = new URLSearchParams(window.location.search);
var id = params.get("id") || "UCX6OQ3DkcsbYNE6H8uQQuVA";
var url = `https://backend.mixerno.space/api/youtube/estv3/`; 

const chart = new Highcharts.chart({
	chart: {
		renderTo: "chart",
		type: "line",
		zoomType: "x",
		backgroundColor: "transparent",
		plotBorderColor: "transparent",
		height: "-11px",
		animation: false,
		style: {
			fontFamily: "Roboto",
		},
	},
	title: {
		text: "",
	},
	xAxis: {
		type: "datetime",
		tickPixelInterval: 500,
		labels: {
			style: {
				color: "#AAAAAA",
			},
		},
		gridLineColor: "#9E9E9E",
		lineColor: "#9E9E9E",
		minorGridLineColor: "#858585",
		tickColor: "#858585",
		title: {
			style: {
				color: "#858585",
			},
		},
	},
	yAxis: {
		title: {
			text: "",
		},
		labels: {
			style: {
				color: "#AAAAAA",
			},
			formatter: function() {
				function abbreviate(count, withAbbr = true, decimals = 2) {
					if (String(count)[0] === "0") {
						if (count === 0) return "0";
						else return count.toFixed(decimals);
					}

					let neg = false;
					if (String(count)[0] == "-") {
						neg = true;
						count = ~Number(count) + 1;
					}

					const COUNT_ABBRS = ["", "K", "M", "B"];
					const i =
						count === 0 ? count : Math.floor(Math.log(count) / Math.log(1000));
					let result = parseFloat(
						(count / Math.pow(1000, i)).toFixed(decimals)
					).toString();
					if (withAbbr) result += `${COUNT_ABBRS[i]}`;
					if (neg) result = `-${result}`;
					return result;
				}

				return abbreviate(this.value);
			},
		},
		gridLineColor: "#3D3D3D",
		lineColor: "#3D3D3D",
		minorGridLineColor: "#3D3D3D",
		tickColor: "#3D3D3D",
		opposite: true,
	},
	credits: {
		enabled: false,
	},
	tooltip: {
		shared: true,
		formatter: function() {
			// @ts-ignore
			var index = this.points[0].series.xData.indexOf(this.x);
			// @ts-ignore
			var lastY = this.points[0].series.yData[index - 1];
			// @ts-ignore
			var dif = this.y - lastY;
			var r =
				// @ts-ignore
				Highcharts.dateFormat("%A %b %e, %H:%M:%S", new Date(this.x)) +
				'<br><span style="color:black">\u25CF </span>' +
				// @ts-ignore
				this.points[0].series.name +
				": <b>" +
				// @ts-ignore
				Highcharts.numberFormat(this.y, 0);
			if (dif < 0) {
				r +=
					'<span style="color:#ff0000;font-weight:bold;"> (' +
					Highcharts.numberFormat(dif, 0) +
					")</span>";
			}
			if (dif > 0) {
				r +=
					'<span style="color:#00bb00;font-weight:bold;"> (+' +
					Highcharts.numberFormat(dif, 0) +
					")</span>";
			}
			return r;
		},
	},
	series: [
		{
			showInLegend: false,
			name: "",
			marker: { enabled: false },
			color: "#3FABCD",
			lineColor: "#3FABCD",
			lineWidth: 2,
		},
	],
});

(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 40981, t => {
    "use strict";
    var e = t.i(43476)
      , a = t.i(63178)
      , r = t.i(71645)
      , i = t.i(31195)
      , s = t.i(29228)
      , n = t.i(55706)
      , o = t.i(85183)
      , c = t.i(93230)
      , l = t.i(72526)
      , d = t.i(34239)
      , u = t.i(85664)
      , h = t.i(52874)
      , m = t.i(66540);
    t.s(["default", 0, function({chartData: t=[], counterName: f="Counter"}) {
        let {resolvedTheme: x} = (0,
        a.useTheme)()
          , g = "dark" === x
          , b = g ? "#5DADE2" : "#ff2c2c"
          , p = f.charAt(0).toUpperCase() + f.slice(1)
          , y = (0,
        r.useMemo)( () => (0,
        u.withDiffs)(t, ["y"]), [t])
          , j = (0,
        r.useMemo)( () => (0,
        u.computeRange)(y.map(t => t.y)), [y]);
        return (0,
        e.jsx)("div", {
            className: "w-full h-full",
            children: (0,
            e.jsx)(i.ResponsiveContainer, {
                width: "100%",
                height: "100%",
                children: (0,
                e.jsxs)(s.LineChart, {
                    data: y,
                    margin: {
                        top: 8,
                        right: 14,
                        bottom: 0,
                        left: 8
                    },
                    accessibilityLayer: !1,
                    children: [(0,
                    e.jsx)(l.CartesianGrid, {
                        strokeDasharray: "4 4",
                        vertical: !1,
                        stroke: g ? u.CHART_GRID.dark : u.CHART_GRID.light
                    }), (0,
                    e.jsx)(o.XAxis, {
                        dataKey: "x",
                        type: "number",
                        domain: ["dataMin", "dataMax"],
                        scale: "time",
                        tickFormatter: t => (0,
                        m.default)(t).format("h:mm:ss A"),
                        tick: (0,
                        u.axisTickStyle)(g),
                        tickMargin: 8,
                        axisLine: !1,
                        tickLine: {
                            stroke: g ? u.CHART_GRID.dark : u.CHART_GRID.light
                        }
                    }), (0,
                    e.jsx)(c.YAxis, {
                        domain: [j.min, j.max],
                        tickFormatter: t => (0,
                        h.default)(t, !0),
                        tick: (0,
                        u.axisTickStyle)(g),
                        axisLine: !1,
                        tickLine: !1,
                        width: 44
                    }), (0,
                    e.jsx)(d.Tooltip, {
                        content: (0,
                        e.jsx)(u.ChartTooltip, {
                            colorValueByDiff: !0,
                            labelFormatter: (t, a) => (0,
                            e.jsxs)(e.Fragment, {
                                children: [(0,
                                m.default)(t).format("ddd, h:mm:ss A"), (0,
                                e.jsx)(u.DiffBadge, {
                                    diff: a[0]?.payload?.yDiff,
                                    abbreviate: !0
                                })]
                            })
                        }),
                        cursor: {
                            stroke: b,
                            strokeWidth: 1,
                            strokeDasharray: "3 3"
                        }
                    }), (0,
                    e.jsx)(n.Line, {
                        type: "monotone",
                        dataKey: "y",
                        name: p,
                        stroke: b,
                        strokeWidth: 2,
                        dot: !1,
                        connectNulls: !0,
                        activeDot: {
                            r: 5,
                            strokeWidth: 2,
                            stroke: b,
                            fill: g ? "#131d29" : "#fff"
                        }
                    })]
                })
            })
        })
    }
    ])
}
, 77969, t => {
    "use strict";
    var e = t.i(43476)
      , a = t.i(21373)
      , r = t.i(71645)
      , i = t.i(34584)
      , s = t.i(66702)
      , n = t.i(40981);
    t.s(["default", 0, function({media: t, id: o, data: c, mediaData: l, docker: d}) {
        let[u,h] = (0,
        r.useState)(!1)
          , [m,f] = (0,
        r.useState)({})
          , [x,g] = (0,
        r.useState)(!1)
          , [b,p] = (0,
        r.useState)(!1)
          , [y,j] = (0,
        r.useState)([])
          , k = (0,
        r.useCallback)( (t, e) => {
            if (!t || !l?.countersAPI)
                return null;
            if (e && t.counters)
                return {
                    success: !0,
                    data: {
                        ...t,
                        counters: t.counters
                    }
                };
            if (!e && t.table) {
                let e = {}
                  , a = {};
                return l.countersAPI.forEach(r => {
                    let i = 0
                      , s = 0;
                    "subscriberCount" === r ? (i = t.est_sub || 0,
                    s = t.API_sub || 0) : "viewCount" === r ? "channel" === l.type ? (i = t.table[0]?.count || 0,
                    s = t.table[0]?.count || 0) : (i = t.est_sub || 0,
                    s = t.API_sub || 0) : "videoCount" === r ? (i = t.table[1]?.count || 0,
                    s = t.table[1]?.count || 0) : "likeCount" === r ? (i = t.table[0]?.count || 0,
                    s = t.table[0]?.count || 0) : "commentCount" === r && (i = t.table[1]?.count || 0,
                    s = t.table[1]?.count || 0),
                    e[r] = i,
                    a[r] = s
                }
                ),
                {
                    success: !0,
                    data: {
                        ...t,
                        counters: {
                            estimation: e,
                            api: a
                        }
                    }
                }
            }
            return null
        }
        , [l?.countersAPI, l?.type])
          , [v,w] = (0,
        r.useState)( () => k(c?.data, d))
          , C = (0,
        r.useCallback)( () => {
            let t = u && m.counter
              , e = 1;
            if (t && ("0" === t || "1" === t || "2" === t) && (e = parseInt(t)),
            !v?.data || !l?.countersAPI)
                return c?.data?.estimatedStatistics?.[e]?.count || 0;
            let a = l.countersAPI[e];
            return v.data.counters?.estimation ? v.data.counters.estimation[a] || 0 : v.data.estimatedStatistics && v.data.estimatedStatistics[e]?.count || 0
        }
        , [u, m.counter, v, l?.countersAPI, c?.data?.estimatedStatistics]);
        return (0,
        r.useEffect)( () => {
            if (v?.data && u) {
                let t = C()
                  , e = new Date().getTime();
                j(a => {
                    let r = [...a, {
                        x: e,
                        y: t
                    }];
                    return r.length > 24e3 ? r.slice(12e3) : r
                }
                )
            }
        }
        , [v, u, C]),
        (0,
        r.useEffect)( () => {
            h(!0)
        }
        , []),
        (0,
        r.useEffect)( () => {
            if (!u)
                return;
            let t = Object.fromEntries(new URLSearchParams(window.location.search).entries());
            "true" === t.fullscreen && g(!0),
            "true" === t.graph && p(!0),
            f(t)
        }
        , [u]),
        (0,
        r.useEffect)( () => {
            if (!u)
                return;
            let e = setInterval(async () => {
                if (!navigator.onLine)
                    return void console.log("Connection Offline");
                try {
                    let e = `https://api.socialcounts.org/${t}/${o}?embed=true`
                      , a = await fetch(e)
                      , r = await a.json();
                    if (r) {
                        let t = k(r, d);
                        t && w(t)
                    }
                } catch (t) {
                    console.error("Failed to fetch live data:", t)
                }
            }
            , 1500);
            return () => {
                clearInterval(e)
            }
        }
        , [t, o, u, d, k]),
        (0,
        e.jsx)(e.Fragment, {
            children: b ? (0,
            e.jsxs)(e.Fragment, {
                children: [(0,
                e.jsx)(a.default, {
                    id: "215c95313283ba96",
                    children: "html,body,#__next{width:100vw!important;height:100vh!important;margin:0!important;padding:0!important;overflow:hidden!important}*{box-sizing:border-box}"
                }), (0,
                e.jsx)("div", {
                    className: "jsx-215c95313283ba96 w-full h-screen bg-white dark:bg-gray-800",
                    children: (0,
                    e.jsx)(n.default, {
                        chartData: y,
                        counterName: ( () => {
                            if (!l?.counters)
                                return "Counter";
                            let t = u && m.counter
                              , e = 1;
                            return t && ("0" === t || "1" === t || "2" === t) && (e = parseInt(t)),
                            l.counters[e] || "Counter"
                        }
                        )()
                    })
                })]
            }) : x ? (0,
            e.jsxs)(e.Fragment, {
                children: [(0,
                e.jsx)(a.default, {
                    id: "4ee6a9a0c9b150c7",
                    children: "html,body,#__next{width:100vw!important;height:100dvh!important;margin:0!important;padding:0!important;position:fixed!important;top:0!important;left:0!important;overflow:hidden!important}*{box-sizing:border-box}@media (width<=768px){html,body,#__next{height:100svh!important;position:fixed!important;inset:0!important}}"
                }), (0,
                e.jsx)("div", {
                    className: "jsx-4ee6a9a0c9b150c7 w-screen h-screen flex items-center justify-center bg-white dark:bg-gray-800",
                    children: (0,
                    e.jsx)("div", {
                        className: "jsx-4ee6a9a0c9b150c7 text-center px-4",
                        children: (0,
                        e.jsx)("div", {
                            className: "jsx-4ee6a9a0c9b150c7 text-4xl md:text-6xl font-bold text-gray-900 dark:text-gray-100 tracking-tight",
                            children: (0,
                            e.jsx)(s.default, {
                                value: C(),
                                media: t,
                                id: o
                            })
                        })
                    })
                })]
            }) : (0,
            e.jsx)("div", {
                className: "w-full max-w-lg mx-auto bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700",
                children: (0,
                e.jsx)("a", {
                    href: `https://socialcounts.org/${t}/${o}`,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "block hover:opacity-90 transition-opacity duration-300",
                    children: (0,
                    e.jsxs)("div", {
                        className: "flex",
                        children: [(0,
                        e.jsx)(i.default, {
                            src: c?.data?.pfp || c?.data?.banner || "/socialcounts.png",
                            alt: c?.data?.title || "Profile",
                            width: 96,
                            height: 96,
                            className: "w-24 h-24 rounded-l-lg border-2 border-gray-300 dark:border-gray-700 object-cover",
                            priority: !0
                        }), (0,
                        e.jsxs)("div", {
                            className: "flex-1 h-24 bg-gray-50 dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 rounded-r-lg flex flex-col justify-center px-4",
                            children: [(0,
                            e.jsx)("h3", {
                                className: "text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1 truncate max-w-[250px]",
                                children: c?.data?.title || "Loading..."
                            }), (0,
                            e.jsx)("div", {
                                className: "text-2xl font-bold text-gray-900 dark:text-gray-100 tracking-tight",
                                children: (0,
                                e.jsx)(s.default, {
                                    value: C(),
                                    media: t,
                                    id: o
                                })
                            })]
                        })]
                    })
                })
            })
        })
    }
    ])
}
, 15499, t => {
    t.v(e => Promise.all(["static/chunks/3vsjc9sjac45-.js"].map(e => t.l(e))).then( () => e(30546)))
}
]);
