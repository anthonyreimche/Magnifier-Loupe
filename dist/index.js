//#region src/model.ts
var e = [
	1,
	2,
	4,
	8
], t = 1.5, n = 1024;
function r(t) {
	if (!Number.isFinite(t)) return 0;
	let n = 0;
	for (let r = 1; r < e.length; r++) Math.abs(e[r] - t) < Math.abs(e[n] - t) && (n = r);
	return n;
}
function i(t, n) {
	return e[Math.min(e.length - 1, Math.max(0, r(t) + n))];
}
var a = (e) => `${Math.round(e * 100)}%`;
function o(e, t) {
	return Math.min(480, Math.max(120, (Number.isFinite(e) ? e : 240) + t * 40));
}
function s(e) {
	return e.ctrlKey || e.metaKey || e.altKey === e.shiftKey ? null : e.altKey ? "magnification" : "diameter";
}
function c(e, r, i) {
	return Math.min(n, Math.ceil(e * i / r * t));
}
function l(e, t, n) {
	return Math.min(e, Math.floor(1022 * t / n));
}
var u = (e, t) => e * t;
function d(e, t, n, r) {
	let i = r / 2;
	return {
		dx: i + (e.x - t.x) * n,
		dy: i + (e.y - t.y) * n,
		dw: e.width * n,
		dh: e.height * n
	};
}
function f(e, t, n, r) {
	if (t <= 0 || n <= 0 || e.width <= 0 || e.height <= 0) return null;
	let i = Math.min(e.width / t, e.height / n), a = e.left + (e.width - t * i) / 2, o = e.top + (e.height - n * i) / 2, s = (r.x - a) / i, c = (r.y - o) / i;
	return s < 0 || c < 0 || s > t || c > n ? null : {
		x: s,
		y: c
	};
}
var p = (e, t) => e.x >= t.x && e.y >= t.y && e.x < t.x + t.w && e.y < t.y + t.h;
function m(e, t) {
	let n = t.span / 2, r = Math.max(0, t.centre.x - n), i = Math.max(0, t.centre.y - n), a = Math.min(t.frameWidth, t.centre.x + n), o = Math.min(t.frameHeight, t.centre.y + n);
	return e.x <= r && e.y <= i && e.x + e.width >= a && e.y + e.height >= o;
}
var h = 50, g = 250;
function _() {
	let e = 0, t = -Infinity;
	return (n, r) => {
		if (r - t > g && (e = 0), t = r, e += Math.abs(n.deltaX) > Math.abs(n.deltaY) ? n.deltaX : n.deltaY, Math.abs(e) < h) return 0;
		let i = e < 0 ? 1 : -1;
		return e = 0, i;
	};
}
//#endregion
//#region src/rt.ts
var v, y;
function b(e) {
	y = e, v = e.react;
}
//#endregion
//#region src/ids.ts
var x = "magnifier-loupe", ee = `${x}.develop-overlay`, te = `${x}.develop-toolbar`, ne = `${x}.library-toolbar`, S = `${x}.toggle`, C = `${x}.park`, w = `${x}.magnify-more`, T = `${x}.magnify-less`, E = "magnification", D = "diameter", O = null, k = null, A = {
	develop: null,
	library: null
};
function j() {
	if (!O) throw Error("[magnifier-loupe] loupeStore() called before activate()");
	return O;
}
function M() {
	let t = y.settings.get(E, 2);
	return e.includes(t) ? t : 2;
}
function N() {
	let e = y.settings.get(D, 240);
	return Number.isFinite(e) ? Math.min(480, Math.max(120, e)) : 240;
}
function re() {
	A.develop = null, A.library = null, O = y.stores.create((e, t) => ({
		on: !1,
		magnification: M(),
		diameter: N(),
		parked: {
			develop: null,
			library: null
		},
		toggle: () => e({ on: !t().on }),
		setParked: (n, r) => e({ parked: {
			...t().parked,
			[n]: r
		} }),
		stepMagnification: (e) => y.settings.set(E, i(t().magnification, e)),
		stepDiameter: (e) => y.settings.set(D, o(t().diameter, e))
	}));
	let e = O;
	k = y.settings.onChange(() => e.setState({
		magnification: M(),
		diameter: N()
	}));
}
function ie() {
	k?.(), k = null, O = null;
}
function P(e, t) {
	A[e] = t;
}
function F() {
	let e = y.navigation.current();
	return e === "library" ? "library" : e === "develop" && y.stores.useDevelopStore.getState().photoId ? "develop" : null;
}
function ae() {
	F() && j().getState().toggle();
}
function oe() {
	let e = F(), t = j().getState();
	e && t.on && (t.parked[e] ? t.setParked(e, null) : A[e] && t.setParked(e, A[e]));
}
function I(e) {
	let t = j().getState();
	t.on && F() && t.stepMagnification(e);
}
//#endregion
//#region src/input.ts
function se(e) {
	return (e.target instanceof Element ? e.target : null)?.closest(".sl-floating-panel, [role='dialog'], [role='menu'], [role='listbox']") ? null : {
		x: e.clientX,
		y: e.clientY
	};
}
function L(e) {
	let t = e.getBoundingClientRect(), n = y.develop.framePoint(e, t.right, t.top).x - y.develop.framePoint(e, t.left, t.top).x;
	return t.width > 0 && n > 0 ? t.width / n : 1;
}
var R = null, z = /* @__PURE__ */ new Set();
function B(e) {
	R = e;
	for (let t of z) t(e);
}
var V = (e) => B(se(e)), H = (e) => {
	e.relatedTarget || B(null);
}, U = () => B(null);
function ce() {
	return window.addEventListener("pointermove", V, {
		capture: !0,
		passive: !0
	}), window.addEventListener("pointerdown", V, {
		capture: !0,
		passive: !0
	}), document.addEventListener("mouseout", H, !0), window.addEventListener("blur", U), () => {
		window.removeEventListener("pointermove", V, !0), window.removeEventListener("pointerdown", V, !0), document.removeEventListener("mouseout", H, !0), window.removeEventListener("blur", U), R = null, z.clear();
	};
}
function W(e) {
	return z.add(e), e(R), () => void z.delete(e);
}
function G(e, t = "first") {
	let n = _(), r = t === "first", i = (t) => {
		if (!r && t.defaultPrevented) return;
		let i = s(t);
		if (!i || !e({
			x: t.clientX,
			y: t.clientY
		})) return;
		t.preventDefault(), t.stopPropagation();
		let a = n(t, t.timeStamp);
		if (a === 0) return;
		let o = j().getState();
		i === "magnification" ? o.stepMagnification(a) : o.stepDiameter(a);
	};
	return window.addEventListener("wheel", i, {
		capture: r,
		passive: !1
	}), () => window.removeEventListener("wheel", i, r);
}
//#endregion
//#region src/Lens.tsx
function K(e, t, n, r = "srgb") {
	let i = Math.max(1, Math.round(t.diameter * t.dpr * t.uiZoom));
	e.width !== i && (e.width = i), e.height !== i && (e.height = i);
	let a = e.getContext("2d", { colorSpace: r });
	if (!a || (a.clearRect(0, 0, i, i), !n)) return;
	let o = u(t.zoom, t.uiZoom);
	a.imageSmoothingEnabled = o < 2;
	let { dx: s, dy: c, dw: l, dh: f } = d(n.rect, n.centre, o, i);
	a.drawImage(n.image, s, c, l, f);
}
function q(e, t, n) {
	t ? (e.style.display = "block", e.style.transform = `translate(${t.x - n / 2}px, ${t.y - n / 2}px)`) : e.style.display = "none";
}
function J(e) {
	let { diameter: t, magnification: n, parked: r, onDrag: i } = e, { tokens: o } = y.ui, { HandleRing: s } = y.develop, c = y.i18n.useT(), l = t / 2, u = v.useRef(null), [d, f] = v.useState(!1);
	v.useEffect(() => {
		r || (u.current = null, f(!1));
	}, [r]);
	let p = (e) => {
		e.button === 0 && (e.preventDefault(), e.stopPropagation(), e.currentTarget.setPointerCapture?.(e.pointerId), u.current = {
			id: e.pointerId,
			x: e.clientX,
			y: e.clientY
		}, f(!0));
	}, m = (e) => {
		let t = u.current;
		if (!t || t.id !== e.pointerId) return;
		let n = e.currentTarget.ownerSVGElement ?? e.currentTarget, r = y.develop.framePoint(n, t.x, t.y), a = y.develop.framePoint(n, e.clientX, e.clientY);
		i({
			x: a.x - r.x,
			y: a.y - r.y
		}), t.x = e.clientX, t.y = e.clientY;
	}, h = (e) => {
		u.current?.id === e.pointerId && (u.current = null, f(!1), e.currentTarget.releasePointerCapture?.(e.pointerId));
	};
	return /* @__PURE__ */ v.createElement("div", {
		ref: e.lensRef,
		"data-loupe-lens": "",
		style: {
			position: "absolute",
			left: 0,
			top: 0,
			width: t,
			height: t,
			display: "none",
			pointerEvents: "none",
			willChange: "transform"
		}
	}, /* @__PURE__ */ v.createElement("canvas", {
		key: e.colorSpace ?? "srgb",
		ref: e.canvasRef,
		style: {
			display: "block",
			width: "100%",
			height: "100%",
			borderRadius: "50%",
			background: o.surface0
		}
	}), /* @__PURE__ */ v.createElement("svg", {
		width: t,
		height: t,
		style: {
			position: "absolute",
			left: 0,
			top: 0,
			overflow: "visible",
			pointerEvents: "none"
		}
	}, /* @__PURE__ */ v.createElement(s, {
		"data-loupe-grip": "",
		at: {
			x: l,
			y: l
		},
		radius: l,
		hot: d,
		cursor: d ? "panning" : "pan",
		title: c("Drag to move the loupe"),
		...r ? {
			onPointerDown: p,
			onPointerMove: m,
			onPointerUp: h,
			onPointerCancel: h
		} : {}
	})), /* @__PURE__ */ v.createElement("span", {
		"data-loupe-badge": "",
		style: {
			position: "absolute",
			left: "50%",
			bottom: 8,
			transform: "translateX(-50%)",
			padding: "1px 5px",
			borderRadius: 3,
			fontSize: o.textXs,
			lineHeight: 1.4,
			background: o.surface0,
			color: o.textPrimary,
			whiteSpace: "nowrap"
		}
	}, a(n)));
}
//#endregion
//#region src/DevelopLoupe.tsx
function le() {
	return j()((e) => e.on) ? /* @__PURE__ */ v.createElement(ue, null) : null;
}
function ue() {
	let e = j(), t = e((e) => e.magnification), n = e((e) => e.diameter), r = e((e) => e.parked.develop), i = e((e) => e.setParked), { rect: a, imageRect: o, nonce: s, region: c, zoomScale: u } = y.develop.useDevelopOverlay(), d = c ? `${c.x} ${c.y} ${c.width} ${c.height}` : "", f = l(n, t * u, window.devicePixelRatio || 1), [p, m] = v.useState("srgb"), h = v.useRef(null), g = v.useRef(null), _ = v.useRef(null), b = v.useRef({
		rect: a,
		imageRect: o,
		diameter: f,
		magnification: t,
		zoomScale: u,
		parkedAt: r
	});
	b.current = {
		rect: a,
		imageRect: o,
		diameter: f,
		magnification: t,
		zoomScale: u,
		parkedAt: r
	};
	let [x] = v.useState(() => de(() => b.current, m));
	return v.useEffect(() => {
		let e = h.current, t = g.current;
		if (e && t) return x.start(e, t, _);
	}, [x]), v.useEffect(() => x.changed(), [x, p]), v.useEffect(() => x.stale(), [x, d]), v.useEffect(() => x.changed(), [
		x,
		s,
		a,
		o,
		f,
		t,
		u,
		r
	]), /* @__PURE__ */ v.createElement("div", {
		ref: h,
		"data-loupe-root": "",
		style: {
			position: "absolute",
			inset: 0,
			pointerEvents: "none",
			overflow: "hidden"
		}
	}, /* @__PURE__ */ v.createElement(J, {
		diameter: f,
		magnification: t,
		parked: !!r,
		colorSpace: p,
		lensRef: g,
		canvasRef: _,
		onDrag: (e) => {
			let t = b.current.parkedAt;
			t && i("develop", {
				x: t.x + e.x,
				y: t.y + e.y
			});
		}
	}));
}
function de(e, t) {
	let n = null, r = null, i = null, a = 0, o = -1, s = -1, l = "", u = !1, d = 0, f = () => {
		let t = e();
		if (t.parkedAt) return t.parkedAt;
		if (!r || !n || !t.rect) return null;
		let i = y.develop.framePoint(n.root, r.x, r.y);
		return p(i, t.rect) ? i : null;
	}, h = (t) => {
		let n = e().imageRect;
		return n && n.w > 0 && n.h > 0 ? {
			x: (t.x - n.x) / n.w,
			y: (t.y - n.y) / n.h
		} : null;
	};
	function g() {
		if (d = 0, !n) return;
		let t = e(), r = f();
		if (P("develop", r), q(n.lens, r, t.diameter), !r) return;
		let a = h(r), o = window.devicePixelRatio || 1, s = {
			diameter: t.diameter,
			zoom: t.magnification * t.zoomScale,
			uiZoom: L(n.root),
			dpr: o
		}, c = i && a ? {
			image: i.bitmap,
			rect: i.rect,
			centre: {
				x: a.x * i.frameWidth,
				y: a.y * i.frameHeight
			},
			colorSpace: i.colorSpace
		} : null, l = n.canvas.current;
		l && K(l, s, c, c?.colorSpace), a && _(a, o);
	}
	function _(r, d) {
		let f = y.develop.captureRegion;
		if (!f || u || !i && s === a) return;
		let p = e();
		if (i && o === a) {
			let e = p.diameter * d / (p.magnification * p.zoomScale), t = {
				centre: {
					x: r.x * i.frameWidth,
					y: r.y * i.frameHeight
				},
				span: e,
				frameWidth: i.frameWidth,
				frameHeight: i.frameHeight
			};
			if (m(i.rect, t)) return;
		}
		let h = c(p.diameter, p.magnification * p.zoomScale, d), g = `${a} ${h} ${r.x} ${r.y}`;
		if (g === l) return;
		l = g;
		let _ = a, b = r.x >= 0 && r.x <= 1 && r.y >= 0 && r.y <= 1;
		u = !0, f({
			x: r.x,
			y: r.y,
			width: h,
			height: h
		}).then((e) => {
			n ? (i?.bitmap.close(), i = e, o = _, !e && b && (s = _), e && t(e.colorSpace)) : e?.bitmap.close();
		}, (e) => console.warn("[magnifier-loupe] couldn't draw the patch:", e)).finally(() => {
			u = !1, v();
		});
	}
	function v() {
		!d && n && (d = requestAnimationFrame(g));
	}
	function b(e) {
		r = e, v();
	}
	function x(t) {
		if (!n) return !1;
		let r = e();
		if (!r.parkedAt) return !!f();
		let i = y.develop.framePoint(n.root, t.x, t.y);
		return Math.hypot(i.x - r.parkedAt.x, i.y - r.parkedAt.y) <= r.diameter / 2;
	}
	return {
		start(e, t, r) {
			n = {
				root: e,
				lens: t,
				canvas: r
			};
			let o = [
				W(b),
				G(x, "after-canvas"),
				y.stores.useDevelopStore.subscribe((e, t) => {
					e.photoId !== t.photoId && (i?.bitmap.close(), i = null), (e.photoId !== t.photoId || e.params !== t.params || e.paramBag !== t.paramBag || e.previewParams !== t.previewParams || e.previewParamBag !== t.previewParamBag || e.histogram !== t.histogram || e.sourceSize !== t.sourceSize || e.showClipping !== t.showClipping || e.proof !== t.proof) && (a++, v());
				})
			];
			return v(), () => {
				for (let e of o) e();
				d && cancelAnimationFrame(d), d = 0, n = null, i?.bitmap.close(), i = null, P("develop", null);
			};
		},
		changed() {
			v();
		},
		stale() {
			a++, v();
		}
	};
}
//#endregion
//#region src/LibraryLoupe.tsx
function fe() {
	let e = j()((e) => e.on), t = y.navigation.useCurrent() === "library";
	return e && t ? y.reactDom.createPortal(/* @__PURE__ */ v.createElement(pe, null), document.body) : null;
}
function pe() {
	let e = j(), t = e((e) => e.magnification), n = e((e) => e.diameter), r = e((e) => e.parked.library), i = e((e) => e.setParked), a = v.useRef(null), o = v.useRef(null), s = v.useRef(null), c = v.useRef({
		diameter: n,
		magnification: t,
		parkedAt: r
	});
	c.current = {
		diameter: n,
		magnification: t,
		parkedAt: r
	};
	let [l] = v.useState(() => X(() => c.current));
	return v.useEffect(() => {
		let e = a.current, t = o.current, n = s.current;
		if (e && t && n) return l.start(e, t, n);
	}, [l]), v.useEffect(() => l.changed(), [
		l,
		n,
		t,
		r
	]), /* @__PURE__ */ v.createElement("div", {
		ref: a,
		"data-loupe-root": "",
		style: {
			position: "fixed",
			inset: 0,
			zIndex: 40,
			pointerEvents: "none",
			overflow: "hidden"
		}
	}, /* @__PURE__ */ v.createElement(J, {
		diameter: n,
		magnification: t,
		parked: !!r,
		lensRef: o,
		canvasRef: s,
		onDrag: (e) => {
			let t = c.current.parkedAt;
			t && i("library", {
				x: t.x + e.x,
				y: t.y + e.y
			});
		}
	}));
}
function Y(e) {
	let t = (document.elementFromPoint?.(e.x, e.y))?.closest("[data-photo-id]")?.querySelector("img");
	if (!t || !t.complete || t.naturalWidth <= 0) return null;
	let n = f(t.getBoundingClientRect(), t.naturalWidth, t.naturalHeight, e);
	return n && {
		image: t,
		rect: {
			x: 0,
			y: 0,
			width: t.naturalWidth,
			height: t.naturalHeight
		},
		centre: n,
		colorSpace: "srgb"
	};
}
function X(e) {
	let t = null, n = null, r = 0, i = (e, t) => y.develop.framePoint(e, t.x, t.y), a = (e, t) => {
		let n = e.getBoundingClientRect(), r = L(e);
		return {
			x: n.left + t.x * r,
			y: n.top + t.y * r
		};
	};
	function o() {
		if (r = 0, !t) return;
		let { root: o } = t, s = e(), c = s.parkedAt ? a(o, s.parkedAt) : n, l = c && Y(c), u = s.parkedAt ?? (l && c ? i(o, c) : null);
		if (P("library", u), q(t.lens, u, s.diameter), !u) return;
		let d = {
			diameter: s.diameter,
			zoom: s.magnification,
			uiZoom: L(o),
			dpr: window.devicePixelRatio || 1
		};
		K(t.canvas, d, l ?? null);
	}
	function s() {
		!r && t && (r = requestAnimationFrame(o));
	}
	function c(n) {
		if (!t) return !1;
		let r = e();
		if (!r.parkedAt) return !!Y(n);
		let a = i(t.root, n);
		return Math.hypot(a.x - r.parkedAt.x, a.y - r.parkedAt.y) <= r.diameter / 2;
	}
	return {
		start(e, i, a) {
			t = {
				root: e,
				lens: i,
				canvas: a
			};
			let o = () => s(), l = [
				W((e) => {
					n = e, s();
				}),
				G(c),
				y.stores.useCatalogStore.subscribe((e, t) => {
					e.photos !== t.photos && s();
				}),
				() => window.removeEventListener("scroll", o, !0),
				() => document.removeEventListener("load", o, !0)
			];
			return window.addEventListener("scroll", o, {
				capture: !0,
				passive: !0
			}), document.addEventListener("load", o, !0), s(), () => {
				for (let e of l) e();
				r && cancelAnimationFrame(r), r = 0, t = null, P("library", null);
			};
		},
		changed() {
			s();
		}
	};
}
//#endregion
//#region src/Toolbar.tsx
function Z(e) {
	let t = (e) => y.keybindings.getBinding(e), n = t(S), r = t(C), i = t(w), a = t(T);
	return [
		n ? e("Magnifier loupe ({key}): a closer look at the photo under the pointer", { key: n }) : e("Magnifier loupe: a closer look at the photo under the pointer"),
		i && a ? e("Magnification: Alt+wheel, {more} and {less}", {
			more: i,
			less: a
		}) : e("Magnification: Alt+wheel"),
		e("Size: Shift+wheel"),
		r ? e("Park it where it is ({key}), then drag its ring to move it", { key: r }) : e("Park it where it is, then drag its ring to move it")
	].join("\n");
}
function me() {
	let e = j()((e) => e.on), t = j()((e) => e.toggle), n = y.i18n.useT(), { StatusButton: r } = y.ui;
	return /* @__PURE__ */ v.createElement(r, {
		onClick: t,
		title: Z(n),
		"aria-label": n("Toggle magnifier loupe"),
		pressed: e
	}, n("Loupe"));
}
function he() {
	let e = j()((e) => e.on), t = j()((e) => e.toggle), n = y.i18n.useT(), { ToolbarButton: r } = y.ui;
	return /* @__PURE__ */ v.createElement(r, {
		onClick: t,
		title: Z(n),
		"aria-label": n("Toggle magnifier loupe"),
		active: e
	}, n("Loupe"));
}
//#endregion
//#region src/index.tsx
function ge() {
	return /* @__PURE__ */ v.createElement(v.Fragment, null, /* @__PURE__ */ v.createElement(he, null), /* @__PURE__ */ v.createElement(fe, null));
}
var Q = null, $ = null;
function _e(e) {
	b(e), re(), $ = ce(), Q = e, e.registerSlot({
		id: ee,
		slot: "develop-canvas-overlay",
		component: le,
		order: 200
	}), e.registerSlot({
		id: te,
		slot: "develop-toolbar",
		component: me
	}), e.registerSlot({
		id: ne,
		slot: "library-toolbar",
		component: ge
	}), e.registerKeybinding({
		id: S,
		label: "Magnifier loupe",
		category: "General",
		defaultCombo: "`",
		handler: ae
	}), e.registerKeybinding({
		id: C,
		label: "Park or free the loupe",
		category: "General",
		defaultCombo: "Shift+`",
		handler: oe
	}), e.registerKeybinding({
		id: w,
		label: "Loupe: more magnification",
		category: "General",
		defaultCombo: "Alt+=",
		handler: () => I(1)
	}), e.registerKeybinding({
		id: T,
		label: "Loupe: less magnification",
		category: "General",
		defaultCombo: "Alt+-",
		handler: () => I(-1)
	});
}
function ve() {
	Q && (Q = null, $?.(), $ = null, ie());
}
//#endregion
export { x as EXTENSION_ID, _e as activate, ve as deactivate };

//# sourceMappingURL=index.js.map