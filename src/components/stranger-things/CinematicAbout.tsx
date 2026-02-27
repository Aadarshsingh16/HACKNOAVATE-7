"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const CAMPUS_IMAGE = "/upsidedown.webp";

export function CinematicAbout() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const heroRef = useRef<HTMLDivElement>(null);
    const topStripRef = useRef<HTMLDivElement>(null);
    const bottomStripRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        if (!heroRef.current) return;

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: heroRef.current,
                start: "top top",
                // 300% gives: 0-1 Open, 1-2 Content, 2-3 Close
                end: "+=300%",
                scrub: 1.2,
                pin: true,
                anticipatePin: 1,
                pinSpacing: true,
            },
        });

        // ── PHASE 1 (0→1): Strips fly apart
        tl.to(topStripRef.current, {
            yPercent: -100,
            ease: "power2.inOut",
            duration: 1,
        }, 0)
            .to(bottomStripRef.current, {
                yPercent: 100,
                ease: "power2.inOut",
                duration: 1,
            }, 0)

            // ── PHASE 2 (0.6→1.4): Content fades in/stays/fades out
            .fromTo(contentRef.current,
                { opacity: 0, y: 25 },
                { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" },
                0.6
            )
            .to(contentRef.current, {
                opacity: 0,
                y: -25,
                duration: 0.4,
                ease: "power2.in",
            }, 1.6)

            // ── PHASE 3 (2→3): Strips Close back (Transition to next page)
            .to(topStripRef.current, {
                yPercent: 0,
                ease: "power2.inOut",
                duration: 1,
            }, 2)
            .to(bottomStripRef.current, {
                yPercent: 0,
                ease: "power2.inOut",
                duration: 1,
            }, 2);
        // After this the ScrollTrigger pin simply releases and
        // the next section scrolls in normally — no black gap.

    }, { scope: sectionRef });

    return (
        <div ref={sectionRef} className="w-full">
            <div ref={heroRef} style={{ height: "100vh" }}>
                <div
                    className="relative w-full"
                    style={{ height: "100vh", overflow: "hidden", background: "#080101" }}
                >
                    {/* ── BACKGROUND IMAGE ── */}
                    <div className="absolute inset-0 z-0">
                        <img
                            src={CAMPUS_IMAGE}
                            alt="ABESIT Campus"
                            className="w-full h-full object-cover"
                            style={{ objectPosition: "center 50%" }}
                        />
                        <div className="absolute inset-0" style={{ background: "rgba(5,1,1,0.65)" }} />
                    </div>

                    {/* ── CONTENT (fades in over image) ── */}
                    <div
                        ref={contentRef}
                        className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 pointer-events-none"
                        style={{ opacity: 0 }}
                    >
                        <div style={{ maxWidth: "780px", textAlign: "center" }}>
                            <p style={{
                                fontFamily: "'DM Mono', monospace",
                                fontSize: "0.6rem",
                                letterSpacing: "0.6em",
                                textTransform: "uppercase",
                                color: "#c0392b",
                                fontWeight: 600,
                                marginBottom: "1.2rem",
                            }}>
                                Ghaziabad, Uttar Pradesh · India
                            </p>
                            <div style={{
                                width: "90px", height: "1px",
                                background: "linear-gradient(to right, transparent, #c0392b, transparent)",
                                margin: "0 auto 2.5rem",
                            }} />
                            <h3 style={{
                                fontFamily: "'Bebas Neue', Impact, sans-serif",
                                fontSize: "clamp(2.2rem, 5.5vw, 4.5rem)",
                                letterSpacing: "0.07em",
                                color: "#fff",
                                marginBottom: "1.6rem",
                                lineHeight: 1,
                            }}>
                                A Legacy of Excellence
                            </h3>
                            <p style={{
                                fontFamily: "'Playfair Display', Georgia, serif",
                                fontSize: "clamp(0.95rem, 1.8vw, 1.2rem)",
                                lineHeight: 1.85,
                                color: "rgba(255,255,255,0.88)",
                                marginBottom: "1.4rem",
                            }}>
                                ABES Institute of Technology (ABESIT), affiliated with Dr. A.P.J. Abdul
                                Kalam Technical University, Lucknow, is a premier technical institution
                                located in Ghaziabad, Uttar Pradesh.
                            </p>
                            <p style={{
                                fontFamily: "'Playfair Display', Georgia, serif",
                                fontStyle: "italic",
                                fontSize: "clamp(0.88rem, 1.5vw, 1.05rem)",
                                lineHeight: 1.9,
                                color: "rgba(255,255,255,0.5)",
                            }}>
                                Since its establishment in 2007, the institute has focused on delivering
                                quality technical education while fostering innovation, research, and
                                industry-oriented learning.
                            </p>
                            <div style={{ display: "flex", gap: "10px", justifyContent: "center", marginTop: "2.8rem" }}>
                                {[false, true, false].map((wide, i) => (
                                    <span key={i} style={{
                                        display: "block", borderRadius: "999px",
                                        background: "#c0392b",
                                        boxShadow: "0 0 10px rgba(192,57,43,0.5)",
                                        width: wide ? "40px" : "8px", height: "8px",
                                    }} />
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* ══ TOP BLACK STRIP — "ABOUT" at its bottom edge ══ */}
                    <div
                        ref={topStripRef}
                        className="absolute inset-x-0 top-0 z-20 flex flex-col justify-end"
                        style={{
                            height: "50%",
                            background: "linear-gradient(to bottom, #080101 0%, #150202 100%)",
                            overflow: "hidden"
                        }}
                    >
                        <span style={{
                            position: "absolute", top: "1.75rem", left: "2rem",
                            fontFamily: "'DM Mono', monospace", fontSize: "0.58rem",
                            letterSpacing: "0.45em", textTransform: "uppercase",
                            color: "rgba(255,255,255,0.3)",
                        }}>Welcome to</span>
                        <span style={{
                            position: "absolute", top: "1.75rem", right: "2rem",
                            fontFamily: "'DM Mono', monospace", fontSize: "0.58rem",
                            letterSpacing: "0.45em", textTransform: "uppercase",
                            color: "rgba(255,255,255,0.3)",
                        }}>Est. 2007</span>

                        <div style={{ width: "100%", textAlign: "center", marginBottom: "-0.06em" }}>
                            <span style={{
                                display: "block",
                                fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
                                fontSize: "clamp(4.5rem, 17vw, 15rem)",
                                lineHeight: 0.82,
                                letterSpacing: "0.02em",
                                color: "transparent",
                                backgroundImage: `url(${CAMPUS_IMAGE})`,
                                backgroundSize: "cover",
                                backgroundPosition: "center 50%",
                                backgroundAttachment: "fixed",
                                WebkitBackgroundClip: "text",
                                backgroundClip: "text",
                                WebkitTextStroke: "1.5px rgba(255,255,255,0.2)",
                            }}>ABOUT</span>
                        </div>
                    </div>

                    {/* ══ BOTTOM BLACK STRIP — "ABESIT" at its top edge ══ */}
                    <div
                        ref={bottomStripRef}
                        className="absolute inset-x-0 bottom-0 z-20 flex flex-col justify-start"
                        style={{
                            height: "50%",
                            background: "#150202",
                            overflow: "hidden"
                        }}
                    >
                        <div style={{ width: "100%", textAlign: "center", marginTop: "-0.06em" }}>
                            <span style={{
                                display: "block",
                                fontFamily: "'Bebas Neue', 'Anton', Impact, sans-serif",
                                fontSize: "clamp(4.5rem, 17vw, 15rem)",
                                lineHeight: 0.82,
                                letterSpacing: "0.02em",
                                color: "transparent",
                                backgroundImage: `url(${CAMPUS_IMAGE})`,
                                backgroundSize: "cover",
                                backgroundPosition: "center 50%",
                                backgroundAttachment: "fixed",
                                WebkitBackgroundClip: "text",
                                backgroundClip: "text",
                                WebkitTextStroke: "1.5px rgba(255,255,255,0.2)",
                            }}>ABESIT</span>
                        </div>


                    </div>

                </div>
            </div>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@400;500&family=Playfair+Display:ital,wght@0,400;1,400&display=swap');
                .about-scroll-bar {
                    width: 1px; height: 34px;
                    background: linear-gradient(to bottom, rgba(255,255,255,0.35), transparent);
                    animation: asbPulse 2s ease-in-out infinite;
                }
                @keyframes asbPulse {
                    0%,100% { opacity:0.2; }
                    50%     { opacity:0.8; }
                }
            `}</style>
        </div>
    );
}