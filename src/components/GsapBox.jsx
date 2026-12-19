import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useRef, useState } from "react";
import {
    ArrowDownIcon,
    ArrowRightIcon,
    ArrowUpRightIcon,
    AtomIcon,
    BookOpenIcon,
    BooksIcon,
    CursorIcon,
    DeviceMobileCameraIcon,
    LightningIcon,
    PaletteIcon,
    RocketLaunchIcon,
    ScanIcon,
    SlidersHorizontalIcon,
    SpeedometerIcon,
    SpiralIcon,
} from "@phosphor-icons/react";
import Footer from "./Footer";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const PANEL_LABELS = ["Motion Graphics", "Fluid Animation", "Dynamic Effects"];

const featureStats = [
    { value: "React 19", label: "Component-driven interface", color: "from-blue-400 to-cyan-400" },
    { value: "GSAP 3", label: "Timeline-based animation", color: "from-purple-400 to-pink-400" },
    { value: "ScrollTrigger", label: "Scroll-linked scenes", color: "from-emerald-400 to-green-400" },
    { value: "Responsive", label: "Designed for every screen", color: "from-pink-400 to-rose-400" },
];

export function GsapBox() {
    const rootRef = useRef(null);
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const outerScrollerRef = useRef(null);
    const horizontalContainerRef = useRef(null);
    const horizontalTriggerRef = useRef(null);
    const activeIndexRef = useRef(0);
    const [activeSection, setActiveSection] = useState(0);

    const scrollToPanel = (index) => {
        const panels = horizontalContainerRef.current?.children;
        if (!panels?.length) return;

        const safeIndex = Math.max(0, Math.min(index, panels.length - 1));
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const trigger = horizontalTriggerRef.current;

        if (reducedMotion || !trigger) {
            panels[safeIndex]?.scrollIntoView({
                behavior: reducedMotion ? "auto" : "smooth",
                block: "start",
            });
            return;
        }

        const progress = safeIndex / Math.max(1, panels.length - 1);
        const targetY = trigger.start + (trigger.end - trigger.start) * progress;
        window.scrollTo({ top: targetY, behavior: "smooth" });
    };

    useGSAP(
        () => {
            const prefersReducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)",
            ).matches;

            if (prefersReducedMotion) {
                return () => {
                    horizontalTriggerRef.current = null;
                };
            }

            const titleSplit = titleRef.current
                ? new SplitText(titleRef.current, { type: "words, chars" })
                : null;

            if (titleSplit?.chars?.length) {
                gsap.from(titleSplit.chars, {
                    y: 70,
                    rotateX: -75,
                    opacity: 0,
                    filter: "blur(8px)",
                    stagger: 0.025,
                    duration: 1.15,
                    ease: "power3.out",
                    delay: 0.15,
                });
            }

            if (subtitleRef.current) {
                gsap.from(subtitleRef.current, {
                    y: 24,
                    opacity: 0,
                    duration: 0.8,
                    delay: 0.55,
                    ease: "power2.out",
                });
            }

            const panels = Array.from(
                horizontalContainerRef.current?.children ?? [],
            );
            const panelCount = panels.length;

            if (panelCount > 1 && outerScrollerRef.current && horizontalContainerRef.current) {
                const progressBar = rootRef.current?.querySelector(".scroll-progress");

                const horizontalTween = gsap.to(panels, {
                    xPercent: -100 * (panelCount - 1),
                    ease: "none",
                    scrollTrigger: {
                        trigger: outerScrollerRef.current,
                        pin: true,
                        scrub: 1,
                        end: () =>
                            `+=${Math.max(
                                1,
                                horizontalContainerRef.current.scrollWidth - window.innerWidth,
                            )}`,
                        snap: {
                            snapTo: 1 / (panelCount - 1),
                            duration: 0.35,
                            delay: 0.08,
                            ease: "power1.inOut",
                        },
                        onUpdate: (self) => {
                            const nextIndex = Math.round(
                                self.progress * (panelCount - 1),
                            );

                            if (activeIndexRef.current !== nextIndex) {
                                activeIndexRef.current = nextIndex;
                                setActiveSection(nextIndex);
                            }

                            if (progressBar) {
                                progressBar.style.transform = `scaleX(${self.progress})`;
                                progressBar.setAttribute(
                                    "aria-valuenow",
                                    String(Math.round(self.progress * 100)),
                                );
                            }
                        },
                        onRefresh: (self) => {
                            if (progressBar) {
                                progressBar.style.transform = `scaleX(${self.progress})`;
                                progressBar.setAttribute(
                                    "aria-valuenow",
                                    String(Math.round(self.progress * 100)),
                                );
                            }
                        },
                    },
                });

                horizontalTriggerRef.current = horizontalTween.scrollTrigger;

                panels.forEach((panel) => {
                    const content = panel.querySelector(".section-content");
                    const backgroundShape = panel.querySelector(".bg-shape");
                    const floatingElements = panel.querySelectorAll(".floating-element");
                    const sectionNumber = panel.querySelector(".section-number");

                    if (content) {
                        gsap.from(content, {
                            y: 48,
                            opacity: 0,
                            scale: 0.96,
                            duration: 0.85,
                            ease: "power3.out",
                            scrollTrigger: {
                                trigger: panel,
                                containerAnimation: horizontalTween,
                                start: "left 72%",
                                toggleActions: "play none none reverse",
                            },
                        });
                    }

                    if (backgroundShape) {
                        gsap.from(backgroundShape, {
                            scale: 0.65,
                            opacity: 0,
                            duration: 1.2,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: panel,
                                containerAnimation: horizontalTween,
                                start: "left 65%",
                            },
                        });
                    }

                    if (sectionNumber) {
                        gsap.from(sectionNumber, {
                            y: 32,
                            opacity: 0,
                            duration: 0.7,
                            ease: "power2.out",
                            scrollTrigger: {
                                trigger: panel,
                                containerAnimation: horizontalTween,
                                start: "left 65%",
                            },
                        });
                    }

                    floatingElements.forEach((element, index) => {
                        gsap.to(element, {
                            y: index % 2 === 0 ? 18 : -18,
                            x: index % 2 === 0 ? -8 : 8,
                            duration: 2.8 + index * 0.35,
                            repeat: -1,
                            yoyo: true,
                            ease: "sine.inOut",
                            delay: index * 0.15,
                        });
                    });
                });
            }

            const statCards = rootRef.current?.querySelectorAll(".stat-card") ?? [];
            if (statCards.length) {
                gsap.from(statCards, {
                    y: 28,
                    opacity: 0,
                    duration: 0.7,
                    stagger: 0.12,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: ".stats-grid",
                        start: "top 82%",
                        once: true,
                    },
                });
            }

            ScrollTrigger.refresh();

            return () => {
                titleSplit?.revert();
                horizontalTriggerRef.current = null;
                document.documentElement.style.removeProperty("--scroll-progress");
            };
        },
        { scope: rootRef },
    );

    return (
        <div
            ref={rootRef}
            className="relative isolate overflow-x-clip bg-[#05070d] text-white"
        >
            {/* Intro */}
            <section
                id="home"
                aria-labelledby="hero-title"
                className="relative flex min-h-[92svh] flex-col items-center justify-center overflow-hidden px-5 pb-20 pt-36 text-center sm:px-8"
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden"
                >
                    <div className="absolute -left-40 top-12 h-96 w-96 rounded-full bg-blue-600/15 blur-[120px]" />
                    <div className="absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-purple-600/15 blur-[130px]" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.07),transparent_38%)]" />
                    <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                </div>

                <div className="relative z-10 mx-auto w-full max-w-6xl">
                    <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[0.07] px-4 py-2 text-xs font-semibold tracking-[0.18em] text-cyan-200 sm:text-sm">
                        <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_16px_rgba(103,232,249,0.9)]" />
                        MOTION DESIGN, REIMAGINED
                    </div>

                    <h1
                        id="hero-title"
                        ref={titleRef}
                        className="mx-auto max-w-5xl text-5xl font-black leading-[1.03] tracking-[-0.06em] sm:text-7xl lg:text-8xl xl:text-9xl"
                    >
                        Heavy Motion
                        <span className="block bg-gradient-to-r from-blue-300 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
                            Design
                        </span>
                    </h1>

                    <p
                        ref={subtitleRef}
                        className="mx-auto mt-8 max-w-2xl text-base leading-8 text-slate-300 sm:text-xl"
                    >
                        A hands-on showcase of expressive motion, scroll-driven
                        storytelling, and fluid interactions built with React and GSAP.
                    </p>

                    <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
                        <a
                            href="#features"
                            className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-4 text-base font-semibold shadow-lg shadow-cyan-950/40 transition duration-300 hover:-translate-y-1 hover:shadow-cyan-500/20"
                        >
                            Explore the experience
                            <ArrowRightIcon
                                size={20}
                                weight="bold"
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </a>
                        <a
                            href="https://gsap.com/docs/v3/"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/[0.04] px-7 py-4 text-base font-semibold text-slate-100 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/[0.08]"
                        >
                            <BookOpenIcon size={20} weight="duotone" />
                            Read GSAP docs
                        </a>
                    </div>

                    <div className="mt-20 flex flex-col items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
                        <span>Scroll to discover</span>
                        <ArrowDownIcon size={18} className="animate-bounce text-cyan-300" />
                    </div>
                </div>
            </section>

            {/* Horizontal experience */}
            <section
                id="features"
                ref={outerScrollerRef}
                aria-label="Motion design features"
                className="relative overflow-hidden"
            >
                <div
                    className="scroll-progress-shell fixed left-0 top-0 z-[120] h-1 w-full bg-white/10"
                    aria-hidden="false"
                >
                    <div
                        className="scroll-progress h-full w-full origin-left scale-x-0 bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400"
                        role="progressbar"
                        aria-label="Feature presentation progress"
                        aria-valuemin="0"
                        aria-valuemax="100"
                        aria-valuenow="0"
                    />
                </div>

                <div className="pointer-events-none fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-4 md:flex lg:right-8">
                    {PANEL_LABELS.map((label, index) => (
                        <button
                            key={label}
                            type="button"
                            onClick={() => scrollToPanel(index)}
                            aria-label={`Go to ${label}`}
                            aria-pressed={activeSection === index}
                            className={`pointer-events-auto h-3 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300 ${
                                activeSection === index
                                    ? "w-10 bg-gradient-to-r from-blue-400 to-cyan-300"
                                    : "w-3 bg-slate-600 hover:bg-slate-400"
                            }`}
                        />
                    ))}
                </div>

                <div
                    ref={horizontalContainerRef}
                    className="horizontal-panels flex w-[300%] overflow-hidden"
                >
                    {/* Panel 1 */}
                    <section
                        aria-labelledby="motion-graphics-title"
                        className="horizontal-panel relative flex min-h-screen w-1/3 shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-[#0b1322] to-slate-950 px-5 py-20 sm:px-10"
                    >
                        <div aria-hidden="true" className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.2)_1px,transparent_1px)] [background-size:48px_48px]" />
                        <div aria-hidden="true" className="bg-shape absolute -right-20 top-16 h-72 w-72 rounded-full bg-cyan-500/15 blur-[90px] sm:h-96 sm:w-96" />
                        <div aria-hidden="true" className="floating-element absolute left-[12%] top-[20%] h-4 w-4 rounded-full bg-cyan-300/60 blur-[1px]" />
                        <div aria-hidden="true" className="floating-element absolute bottom-[18%] right-[14%] h-8 w-8 rounded-full border border-blue-300/40" />

                        <div className="section-content relative z-10 mx-auto w-full max-w-5xl text-center">
                            <div className="section-number pointer-events-none absolute -right-2 -top-20 text-7xl font-black tracking-tighter text-white/[0.05] sm:-right-8 sm:-top-28 sm:text-[11rem]">
                                01
                            </div>
                            <span className="inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/[0.07] px-4 py-2 text-xs font-semibold tracking-[0.16em] text-cyan-200">
                                VISUAL STORYTELLING
                            </span>
                            <h2
                                id="motion-graphics-title"
                                className="mt-7 text-4xl font-black leading-tight tracking-[-0.05em] sm:text-6xl lg:text-8xl"
                            >
                                <span className="bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">
                                    Motion
                                </span>{" "}
                                Graphics
                            </h2>
                            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-xl">
                                Turn static layouts into living compositions with layered
                                movement, precise timing, and visual depth.
                            </p>

                            <div className="mt-10 flex flex-wrap justify-center gap-3">
                                <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-200">
                                    <LightningIcon size={19} className="text-cyan-300" />
                                    Timeline control
                                </div>
                                <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-200">
                                    <PaletteIcon size={19} className="text-blue-300" />
                                    Layered visuals
                                </div>
                                <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-200">
                                    <SpeedometerIcon size={19} className="text-violet-300" />
                                    Tuned transitions
                                </div>
                            </div>

                            <a
                                href="https://gsap.com/docs/v3/GSAP/"
                                target="_blank"
                                rel="noreferrer"
                                className="group mt-10 inline-flex items-center gap-3 rounded-full border border-cyan-300/25 bg-cyan-300/[0.08] px-7 py-4 font-semibold text-cyan-100 transition hover:border-cyan-200/50 hover:bg-cyan-300/[0.14]"
                            >
                                Explore GSAP
                                <ArrowUpRightIcon size={19} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                            </a>
                        </div>
                    </section>

                    {/* Panel 2 */}
                    <section
                        aria-labelledby="fluid-animation-title"
                        className="horizontal-panel relative flex min-h-screen w-1/3 shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br from-[#110d1c] via-[#171027] to-[#090b14] px-5 py-20 sm:px-10"
                    >
                        <div aria-hidden="true" className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:24px_24px]" />
                        <div aria-hidden="true" className="bg-shape absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-fuchsia-500/15 blur-[100px] sm:h-[28rem] sm:w-[28rem]" />
                        <div aria-hidden="true" className="floating-element absolute right-[15%] top-[18%] h-7 w-7 rounded-full border border-fuchsia-200/40" />
                        <div aria-hidden="true" className="floating-element absolute bottom-[15%] left-[14%] h-5 w-5 rounded-full bg-purple-300/50 blur-[2px]" />

                        <div className="section-content relative z-10 mx-auto w-full max-w-5xl text-center">
                            <div className="section-number pointer-events-none absolute -right-2 -top-20 text-7xl font-black tracking-tighter text-white/[0.05] sm:-right-8 sm:-top-28 sm:text-[11rem]">
                                02
                            </div>
                            <span className="inline-flex rounded-full border border-fuchsia-300/20 bg-fuchsia-300/[0.07] px-4 py-2 text-xs font-semibold tracking-[0.16em] text-fuchsia-200">
                                MOTION SYSTEMS
                            </span>
                            <h2
                                id="fluid-animation-title"
                                className="mt-7 text-4xl font-black leading-tight tracking-[-0.05em] sm:text-6xl lg:text-8xl"
                            >
                                <span className="bg-gradient-to-r from-fuchsia-300 to-rose-300 bg-clip-text text-transparent">
                                    Fluid
                                </span>{" "}
                                Animation
                            </h2>
                            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-xl">
                                Build a coherent motion language with reusable timing,
                                responsive choreography, and transitions that feel natural.
                            </p>

                            <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 text-left sm:grid-cols-3">
                                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur">
                                    <AtomIcon size={30} className="mb-4 text-fuchsia-300" />
                                    <h3 className="font-semibold text-white">Precision</h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-400">
                                        Control easing, staggering, and duration.
                                    </p>
                                </div>
                                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur">
                                    <SpiralIcon size={30} className="mb-4 text-blue-300" />
                                    <h3 className="font-semibold text-white">Continuity</h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-400">
                                        Connect multiple scenes into one story.
                                    </p>
                                </div>
                                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur">
                                    <SlidersHorizontalIcon size={30} className="mb-4 text-cyan-300" />
                                    <h3 className="font-semibold text-white">Control</h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-400">
                                        Keep motion deliberate and easy to tune.
                                    </p>
                                </div>
                            </div>

                            <a
                                href="https://gsap.com/docs/v3/Plugins/ScrollTrigger/"
                                target="_blank"
                                rel="noreferrer"
                                className="group mt-9 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-fuchsia-600 to-rose-600 px-7 py-4 font-semibold text-white shadow-lg shadow-fuchsia-950/40 transition hover:-translate-y-1 hover:shadow-fuchsia-500/20"
                            >
                                Learn about ScrollTrigger
                                <ArrowUpRightIcon size={19} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                            </a>
                        </div>
                    </section>

                    {/* Panel 3 */}
                    <section
                        aria-labelledby="dynamic-effects-title"
                        className="horizontal-panel relative flex min-h-screen w-1/3 shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br from-[#071714] via-[#08121a] to-[#05070d] px-5 py-20 sm:px-10"
                    >
                        <div aria-hidden="true" className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(135deg,rgba(255,255,255,.4)_1px,transparent_1px)] [background-size:34px_34px]" />
                        <div aria-hidden="true" className="bg-shape absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400/10 blur-[100px] sm:h-[30rem] sm:w-[30rem]" />
                        <div aria-hidden="true" className="floating-element absolute right-[12%] top-[18%] h-4 w-4 rounded-full bg-emerald-200/60" />
                        <div aria-hidden="true" className="floating-element absolute bottom-[16%] left-[12%] h-10 w-10 rounded-full border border-blue-200/30" />

                        <div className="section-content relative z-10 mx-auto w-full max-w-5xl text-center">
                            <div className="section-number pointer-events-none absolute -right-2 -top-20 text-7xl font-black tracking-tighter text-white/[0.05] sm:-right-8 sm:-top-28 sm:text-[11rem]">
                                03
                            </div>
                            <span className="inline-flex rounded-full border border-emerald-300/20 bg-emerald-300/[0.07] px-4 py-2 text-xs font-semibold tracking-[0.16em] text-emerald-200">
                                INTERACTIVE EXPERIENCE
                            </span>
                            <h2
                                id="dynamic-effects-title"
                                className="mt-7 text-4xl font-black leading-tight tracking-[-0.05em] sm:text-6xl lg:text-8xl"
                            >
                                <span className="bg-gradient-to-r from-emerald-300 to-sky-300 bg-clip-text text-transparent">
                                    Dynamic
                                </span>{" "}
                                Effects
                            </h2>
                            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-xl">
                                Bring the interface to life with motion that responds to
                                scrolling, pointer movement, and touch-friendly layouts.
                            </p>

                            <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center justify-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur sm:flex-row sm:flex-wrap sm:gap-6 sm:p-7">
                                <span className="inline-flex items-center gap-2 text-sm text-slate-200 sm:text-base">
                                    <CursorIcon size={20} className="text-emerald-300" />
                                    Pointer input
                                </span>
                                <span className="inline-flex items-center gap-2 text-sm text-slate-200 sm:text-base">
                                    <DeviceMobileCameraIcon size={20} className="text-sky-300" />
                                    Touch layouts
                                </span>
                                <span className="inline-flex items-center gap-2 text-sm text-slate-200 sm:text-base">
                                    <ScanIcon size={20} className="text-cyan-300" />
                                    Scroll scenes
                                </span>
                            </div>

                            <a
                                href="#contact"
                                className="group mt-9 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-emerald-600 to-sky-600 px-7 py-4 font-semibold text-white shadow-lg shadow-emerald-950/40 transition hover:-translate-y-1 hover:shadow-emerald-500/20"
                            >
                                Continue to the end
                                <ArrowRightIcon size={19} className="transition-transform group-hover:translate-x-1" />
                            </a>
                        </div>
                    </section>
                </div>
            </section>

            {/* Project details and contact */}
            <section
                id="contact"
                aria-labelledby="contact-title"
                className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
            >
                <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                    <div className="absolute -left-20 top-20 h-80 w-80 rounded-full bg-blue-500/10 blur-[110px]" />
                    <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-violet-500/10 blur-[120px]" />
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                </div>

                <div className="relative z-10 mx-auto max-w-6xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex rounded-full border border-blue-300/20 bg-blue-300/[0.07] px-4 py-2 text-xs font-semibold tracking-[0.16em] text-blue-200">
                            BUILT TO EXPLORE
                        </span>
                        <h2
                            id="contact-title"
                            className="mt-7 text-4xl font-black leading-tight tracking-[-0.05em] sm:text-6xl lg:text-7xl"
                        >
                            Make every interaction{" "}
                            <span className="bg-gradient-to-r from-blue-300 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
                                feel alive.
                            </span>
                        </h2>
                        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-xl">
                            Explore the source, experiment with the motion system, and
                            adapt the components to your next interface.
                        </p>
                        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                            <a
                                href="https://github.com/pvronin/HeavyMotion_React"
                                target="_blank"
                                rel="noreferrer"
                                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-950/40 transition hover:-translate-y-1 hover:shadow-blue-500/20"
                            >
                                <RocketLaunchIcon size={20} weight="duotone" />
                                View project on GitHub
                                <ArrowUpRightIcon size={18} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                            </a>
                            <a
                                href="#home"
                                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/[0.04] px-7 py-4 font-semibold text-slate-100 transition hover:border-white/30 hover:bg-white/[0.08]"
                            >
                                Back to top
                                <ArrowUpRightIcon size={18} className="-rotate-45" />
                            </a>
                        </div>
                    </div>

                    <div className="stats-grid mt-20 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {featureStats.map((stat) => (
                            <div
                                key={stat.value}
                                className="stat-card rounded-2xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06] sm:p-7"
                            >
                                <div className={`bg-gradient-to-r ${stat.color} bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl`}>
                                    {stat.value}
                                </div>
                                <p className="mt-3 text-sm leading-6 text-slate-400">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-20 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-8 text-center sm:flex-row sm:text-left">
                        <div>
                            <h3 className="text-lg font-semibold text-white">Keep exploring.</h3>
                            <p className="mt-1 text-sm text-slate-400">
                                Source code and project updates are available on GitHub.
                            </p>
                        </div>
                        <a
                            href="https://github.com/pvronin/HeavyMotion_React"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-300/40 hover:text-cyan-200"
                        >
                            <BooksIcon size={18} />
                            Open repository
                            <ArrowUpRightIcon size={16} />
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
