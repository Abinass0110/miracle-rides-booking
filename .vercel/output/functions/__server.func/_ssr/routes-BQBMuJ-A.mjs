import { o as __toESM } from "../_runtime.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { i as cn, n as Input, r as Label, t as Button } from "./label-DttnHG--.mjs";
import { a as Menu, c as ChevronDown, d as ArrowRight, i as MessageCircle, l as Check, n as Users, o as MapPin, r as Phone, s as ChevronUp, t as X, u as CalendarDays } from "../_libs/lucide-react.mjs";
import { a as SelectItemIndicator, c as SelectPortal, d as SelectSeparator$1, f as SelectTrigger$1, i as SelectItem$1, l as SelectScrollDownButton$1, m as SelectViewport, n as SelectContent$1, o as SelectItemText, p as SelectValue$1, r as SelectIcon, s as SelectLabel$1, t as Select$1, u as SelectScrollUpButton$1 } from "../_libs/@radix-ui/react-select~routes-BQBMuJ-A+[...].mjs";
import { n as string, t as object } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BQBMuJ-A.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var hero_road_default = "/assets/hero-road-DdDaktMd.jpg";
var coach_van_default = "/assets/coach-van-dN40ql6Z.jpg";
var eicher_van_default = "/assets/eicher-van-5Dk9cUlP.jpg";
var car_default = "/assets/car-dl9BHPbP.jpg";
var tata_sumo_default = "/assets/tata-sumo-COCJ9OpA.jpg";
var Select = Select$1;
var SelectValue = SelectValue$1;
var SelectTrigger = import_react.forwardRef(({ className, size = "default", children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectTrigger$1, {
	ref,
	"data-size": size,
	className: cn("flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background cursor-pointer data-[size=sm]:h-8 data-[placeholder]:text-muted-foreground focus:outline-hidden focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectIcon, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 opacity-50" })
	})]
}));
SelectTrigger.displayName = SelectTrigger$1.displayName;
var SelectScrollUpButton = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton$1, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-4 w-4" })
}));
SelectScrollUpButton.displayName = SelectScrollUpButton$1.displayName;
var SelectScrollDownButton = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton$1, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4" })
}));
SelectScrollDownButton.displayName = SelectScrollDownButton$1.displayName;
var SelectContent = import_react.forwardRef(({ className, children, position = "popper", ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent$1, {
	ref,
	className: cn("relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-select-content-transform-origin)", position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", className),
	position,
	...props,
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectViewport, {
			className: cn("p-1", position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"),
			children
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton, {})
	]
}) }));
SelectContent.displayName = SelectContent$1.displayName;
var SelectLabel = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectLabel$1, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", className),
	...props
}));
SelectLabel.displayName = SelectLabel$1.displayName;
var SelectItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem$1, {
	ref,
	className: cn("relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm focus:outline-hidden focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemText, { children })]
}));
SelectItem.displayName = SelectItem$1.displayName;
var SelectSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSeparator$1, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
SelectSeparator.displayName = SelectSeparator$1.displayName;
/** WhatsApp number that receives bookings, with India country code. */
var WHATSAPP_NUMBER = "919360828279";
var DISPLAY_PHONE = "+91 93608 28279";
var VEHICLES = [
	{
		id: "aaron",
		name: "AARON",
		type: "Coach Van",
		seats: 22
	},
	{
		id: "princy",
		name: "PRINCY",
		type: "Eicher Van",
		seats: 20
	},
	{
		id: "nk",
		name: "NK",
		type: "Car",
		seats: 5
	},
	{
		id: "gk-lithanya-sri",
		name: "GK LITHANYA SRI",
		type: "Tata Sumo",
		seats: 10
	}
];
function findVehicle(id) {
	return VEHICLES.find((v) => v.id === id);
}
var bookingSchema = object({
	name: string().trim().min(1, "Please enter your name").max(80, "Name is too long"),
	phone: string().trim().regex(/^\+?[0-9][0-9\s-]{8,16}$/, "Enter a valid phone number"),
	pickup: string().trim().min(1, "Enter the pickup place").max(120, "Too long"),
	destination: string().trim().min(1, "Enter the destination").max(120, "Too long"),
	date: string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a travel date"),
	time: string().regex(/^\d{2}:\d{2}$/, "Choose a pickup time"),
	passengers: string().trim().regex(/^\d{1,3}$/, "Enter the number of passengers").transform(Number).refine((n) => n >= 1, "At least 1 passenger"),
	vehicleId: string().refine((id) => findVehicle(id) !== void 0, "Choose a vehicle")
}).superRefine((val, ctx) => {
	const vehicle = findVehicle(val.vehicleId);
	if (vehicle && val.passengers > vehicle.seats) ctx.addIssue({
		code: "custom",
		path: ["passengers"],
		message: `${vehicle.name} has only ${vehicle.seats} seats`
	});
});
var MONTHS = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec"
];
function formatDate(iso) {
	const [y, m, d] = iso.split("-");
	const month = MONTHS[Number(m) - 1] ?? m ?? "";
	return `${Number(d)} ${month} ${y ?? ""}`;
}
function formatTime(hhmm) {
	const [h, m] = hhmm.split(":");
	const hour = Number(h);
	const suffix = hour >= 12 ? "PM" : "AM";
	return `${hour % 12 === 0 ? 12 : hour % 12}:${m ?? "00"} ${suffix}`;
}
function buildBookingMessage(b) {
	const vehicle = findVehicle(b.vehicleId);
	const vehicleLine = vehicle ? `${vehicle.name} – ${vehicle.type} (${vehicle.seats} seats)` : b.vehicleId;
	return [
		"*New Booking – MIRACLE RIDES*",
		"",
		`Name: ${b.name}`,
		`Phone: ${b.phone}`,
		`Pickup: ${b.pickup}`,
		`Destination: ${b.destination}`,
		`Date: ${formatDate(b.date)}`,
		`Time: ${formatTime(b.time)}`,
		`Passengers: ${b.passengers}`,
		`Vehicle: ${vehicleLine}`
	].join("\n");
}
function buildWhatsAppUrl(message) {
	return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
var VEHICLE_IMAGES = {
	aaron: coach_van_default,
	princy: eicher_van_default,
	nk: car_default,
	"gk-lithanya-sri": tata_sumo_default
};
var NAV = [
	{
		href: "#home",
		label: "Home"
	},
	{
		href: "#vehicles",
		label: "Vehicles"
	},
	{
		href: "#booking",
		label: "Booking"
	},
	{
		href: "#contact",
		label: "Contact"
	},
	{
		href: "/login",
		label: "Sign in"
	}
];
var EMPTY = {
	name: "",
	phone: "",
	pickup: "",
	destination: "",
	date: "",
	time: "",
	passengers: "",
	vehicleId: ""
};
function Logo() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href: "#home",
		className: "flex items-center gap-2.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: "/favicon.svg",
			alt: "",
			width: 36,
			height: 36,
			className: "h-9 w-9 rounded-xl"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-display text-lg font-extrabold tracking-wide text-primary-deep",
			children: "MIRACLE RIDES"
		})]
	});
}
function Header() {
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "hidden items-center gap-8 md:flex",
					"aria-label": "Main",
					children: [NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: item.href,
						className: "text-sm font-semibold text-muted-foreground transition-colors hover:text-primary",
						children: item.label
					}, item.href)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						className: "rounded-full px-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#booking",
							children: "Book Now"
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "inline-flex h-10 w-10 items-center justify-center rounded-lg text-primary-deep md:hidden",
					"aria-label": open ? "Close menu" : "Open menu",
					"aria-expanded": open,
					onClick: () => setOpen((v) => !v),
					children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-6 w-6" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-6 w-6" })
				})
			]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
			className: "border-t border-border bg-background px-4 py-3 md:hidden",
			"aria-label": "Mobile",
			children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: item.href,
				onClick: () => setOpen(false),
				className: "block rounded-lg px-3 py-3 text-base font-semibold text-foreground hover:bg-accent",
				children: item.label
			}, item.href))
		})]
	});
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "home",
		className: "relative isolate overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: hero_road_default,
				alt: "A van travelling on a hill road at sunrise",
				fetchPriority: "high",
				width: 1600,
				height: 900,
				className: "absolute inset-0 -z-20 h-full w-full object-cover"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 -z-10 bg-gradient-hero" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32 lg:py-40",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 bg-primary-foreground/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary-foreground backdrop-blur-sm",
						children: "Vans & cars for every trip"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-6 max-w-2xl text-4xl font-extrabold leading-tight text-primary-foreground sm:text-5xl lg:text-6xl",
						children: "Travel together with MIRACLE RIDES"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-xl text-base text-primary-foreground/85 sm:text-lg",
						children: "Choose from four vehicles seating 5 to 22 passengers and send your trip details straight to us on WhatsApp."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "lg",
							className: "h-12 rounded-full bg-primary-foreground px-7 text-base font-bold text-primary hover:bg-primary-foreground/90",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "#booking",
								children: ["Book a Ride ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "lg",
							variant: "outline",
							className: "h-12 rounded-full border-primary-foreground/50 bg-transparent px-7 text-base font-bold text-primary-foreground hover:bg-primary-foreground/15 hover:text-primary-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#vehicles",
								children: "See Vehicles"
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
						className: "mt-12 grid max-w-md grid-cols-3 gap-4 text-primary-foreground",
						children: [
							["4", "Vehicles"],
							["5–22", "Seats"],
							["WhatsApp", "Booking"]
						].map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-l-2 border-primary-foreground/40 pl-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "font-display text-xl font-bold sm:text-2xl",
								children: value
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-xs uppercase tracking-wider text-primary-foreground/75",
								children: label
							})]
						}, label))
					})
				]
			})
		]
	});
}
function SectionHeading({ eyebrow, title, text }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-2xl text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-bold uppercase tracking-[0.2em] text-primary",
				children: eyebrow
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-3 text-3xl font-extrabold text-primary-deep sm:text-4xl",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-muted-foreground",
				children: text
			})
		]
	});
}
function Vehicles({ onBook }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "vehicles",
		className: "py-20 sm:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Our Vehicles",
				title: "Pick the right ride for your group",
				text: "From a small family trip to a full group tour, there is a vehicle for you."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4",
				children: VEHICLES.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elegant",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative aspect-[4/3] overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: VEHICLE_IMAGES[v.id],
							alt: `${v.name} – ${v.type}`,
							loading: "lazy",
							width: 1e3,
							height: 750,
							className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-background/95 px-3 py-1 text-xs font-bold text-primary-deep shadow-soft",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-3.5 w-3.5 text-primary" }),
								" ",
								v.seats,
								" seats"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-1 flex-col p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold uppercase tracking-widest text-primary",
								children: v.type
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-1 text-xl font-bold text-primary-deep",
								children: v.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 flex-1 text-sm text-muted-foreground",
								children: [
									"Seats up to ",
									v.seats,
									" passengers."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								className: "mt-5 w-full rounded-full",
								onClick: () => onBook(v.id),
								children: ["Book ", v.name]
							})
						]
					})]
				}, v.id))
			})]
		})
	});
}
function Field({ id, label, error, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: id,
				className: "text-sm font-semibold text-primary-deep",
				children: label
			}),
			children,
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				id: `${id}-error`,
				role: "alert",
				className: "text-xs font-medium text-destructive",
				children: error
			})
		]
	});
}
var inputClass = "h-11 rounded-xl bg-background text-base md:text-sm";
function Booking({ form, setForm }) {
	const [errors, setErrors] = (0, import_react.useState)({});
	const [today, setToday] = (0, import_react.useState)(void 0);
	const [sentUrl, setSentUrl] = (0, import_react.useState)(null);
	const [saveError, setSaveError] = (0, import_react.useState)(null);
	const [isSaving, setIsSaving] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const d = /* @__PURE__ */ new Date();
		const pad = (n) => String(n).padStart(2, "0");
		setToday(`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`);
	}, []);
	const update = (key, value) => {
		setForm((prev) => ({
			...prev,
			[key]: value
		}));
		setErrors((prev) => {
			if (!prev[key]) return prev;
			const next = { ...prev };
			delete next[key];
			return next;
		});
	};
	const onSubmit = async (e) => {
		e.preventDefault();
		const result = bookingSchema.safeParse(form);
		if (!result.success) {
			const next = {};
			for (const issue of result.error.issues) {
				const key = issue.path[0];
				if (key && !next[key]) next[key] = issue.message;
			}
			if (today && form.date && form.date < today && !next.date) next.date = "Choose today or a later date";
			setErrors(next);
			setSentUrl(null);
			return;
		}
		if (today && result.data.date < today) {
			setErrors({ date: "Choose today or a later date" });
			setSentUrl(null);
			return;
		}
		setErrors({});
		setSaveError(null);
		setSentUrl(null);
		setIsSaving(true);
		const url = buildWhatsAppUrl(buildBookingMessage(result.data));
		const whatsappWindow = window.open("about:blank", "_blank");
		try {
			const { saveBooking } = await import("./firebase-BL5RgE5I.mjs");
			await saveBooking(result.data);
			setSentUrl(url);
			if (whatsappWindow && !whatsappWindow.closed) whatsappWindow.location.href = url;
		} catch {
			if (whatsappWindow && !whatsappWindow.closed) whatsappWindow.close();
			setSaveError("We couldn't save your booking. Please try again; WhatsApp was not opened.");
		} finally {
			setIsSaving(false);
		}
	};
	const describe = (id, key) => errors[key] ? {
		"aria-invalid": true,
		"aria-describedby": `${id}-error`
	} : {};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "booking",
		className: "bg-secondary py-20 sm:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:items-start",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-bold uppercase tracking-[0.2em] text-primary",
					children: "Booking"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 text-3xl font-extrabold text-primary-deep sm:text-4xl",
					children: "Book your ride in a minute"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-muted-foreground",
					children: "Fill in your trip details and tap the button. WhatsApp opens with your booking ready to send to us."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-8 space-y-4",
					children: [
						{
							icon: MapPin,
							text: "Tell us your pickup and destination"
						},
						{
							icon: CalendarDays,
							text: "Choose your date, time and vehicle"
						},
						{
							icon: MessageCircle,
							text: "Send the booking on WhatsApp"
						}
					].map(({ icon: Icon, text }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-3 text-sm font-semibold text-primary-deep",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-background text-primary shadow-soft",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
						}), text]
					}, text))
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit,
				noValidate: true,
				"aria-label": "Booking form",
				className: "rounded-3xl border border-border bg-card p-6 shadow-elegant sm:p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-5 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								id: "name",
								label: "Customer name",
								error: errors.name,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "name",
									autoComplete: "name",
									maxLength: 80,
									placeholder: "Your full name",
									className: inputClass,
									value: form.name,
									onChange: (e) => update("name", e.target.value),
									...describe("name", "name")
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								id: "phone",
								label: "Phone number",
								error: errors.phone,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "phone",
									type: "tel",
									inputMode: "tel",
									autoComplete: "tel",
									maxLength: 17,
									placeholder: "10-digit mobile number",
									className: inputClass,
									value: form.phone,
									onChange: (e) => update("phone", e.target.value),
									...describe("phone", "phone")
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								id: "pickup",
								label: "Pickup location",
								error: errors.pickup,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "pickup",
									maxLength: 120,
									placeholder: "Where should we pick you up?",
									className: inputClass,
									value: form.pickup,
									onChange: (e) => update("pickup", e.target.value),
									...describe("pickup", "pickup")
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								id: "destination",
								label: "Destination",
								error: errors.destination,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "destination",
									maxLength: 120,
									placeholder: "Where are you going?",
									className: inputClass,
									value: form.destination,
									onChange: (e) => update("destination", e.target.value),
									...describe("destination", "destination")
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								id: "date",
								label: "Travel date",
								error: errors.date,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "date",
									type: "date",
									min: today,
									className: inputClass,
									value: form.date,
									onChange: (e) => update("date", e.target.value),
									...describe("date", "date")
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								id: "time",
								label: "Pickup time",
								error: errors.time,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "time",
									type: "time",
									className: inputClass,
									value: form.time,
									onChange: (e) => update("time", e.target.value),
									...describe("time", "time")
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								id: "passengers",
								label: "Passengers",
								error: errors.passengers,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "passengers",
									type: "number",
									inputMode: "numeric",
									min: 1,
									max: 22,
									placeholder: "Number of people",
									className: inputClass,
									value: form.passengers,
									onChange: (e) => update("passengers", e.target.value),
									...describe("passengers", "passengers")
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								id: "vehicle",
								label: "Vehicle",
								error: errors.vehicleId,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: form.vehicleId,
									onValueChange: (v) => update("vehicleId", v),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										id: "vehicle",
										className: `${inputClass} px-3`,
										...describe("vehicle", "vehicleId"),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Choose a vehicle" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: VEHICLES.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
										value: v.id,
										children: [
											v.name,
											" – ",
											v.type,
											" (",
											v.seats,
											" seats)"
										]
									}, v.id)) })]
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "submit",
						size: "lg",
						className: "mt-7 h-12 w-full rounded-full bg-gradient-primary text-base font-bold shadow-elegant hover:opacity-95",
						disabled: isSaving,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), isSaving ? "Saving booking..." : "Save & Send on WhatsApp"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-center text-xs text-muted-foreground",
						children: "Submitting saves your trip details to our booking database before opening WhatsApp."
					}),
					saveError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "mt-4 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive",
						children: saveError
					}),
					sentUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						role: "status",
						className: "mt-4 rounded-xl bg-accent px-4 py-3 text-sm text-accent-foreground",
						children: [
							"Booking saved. WhatsApp should now be open. If it did not open, ",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: sentUrl,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "font-bold underline underline-offset-2",
								children: "tap here to open WhatsApp"
							}),
							"."
						]
					})
				]
			})]
		})
	});
}
function Contact() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "contact",
		className: "py-20 sm:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-6xl px-4 sm:px-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "overflow-hidden rounded-3xl bg-gradient-primary px-6 py-12 text-center shadow-elegant sm:px-12 sm:py-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground/80",
						children: "Contact"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 text-3xl font-extrabold text-primary-foreground sm:text-4xl",
						children: "Talk to MIRACLE RIDES"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-auto mt-3 max-w-xl text-primary-foreground/85",
						children: "Call us or message us on WhatsApp for bookings and questions."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 font-display text-2xl font-bold text-primary-foreground sm:text-3xl",
						children: DISPLAY_PHONE
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-wrap justify-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "lg",
							className: "h-12 rounded-full bg-primary-foreground px-7 text-base font-bold text-primary hover:bg-primary-foreground/90",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `https://wa.me/${WHATSAPP_NUMBER}`,
								target: "_blank",
								rel: "noopener noreferrer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" }), " Chat on WhatsApp"]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "lg",
							variant: "outline",
							className: "h-12 rounded-full border-primary-foreground/50 bg-transparent px-7 text-base font-bold text-primary-foreground hover:bg-primary-foreground/15 hover:text-primary-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `tel:+${WHATSAPP_NUMBER}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-5 w-5" }), " Call Us"]
							})
						})]
					})
				]
			})
		})
	});
}
function Index() {
	const [form, setForm] = (0, import_react.useState)(EMPTY);
	const bookVehicle = (id) => {
		setForm((prev) => ({
			...prev,
			vehicleId: id
		}));
		document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vehicles, { onBook: bookVehicle }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Booking, {
					form,
					setForm
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Contact, {})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-border py-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted-foreground",
						children: [
							"© ",
							2026,
							" MIRACLE RIDES. All rights reserved."
						]
					})]
				})
			})
		]
	});
}
//#endregion
export { Index as component };
