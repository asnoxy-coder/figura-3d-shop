// Presents the collection intro and its animated, interactive 3D gallery.
import FigureStage from "../FigureStage/FigureStage";
import "./Hero.css";
import { useRef } from "react";
import figures from "../../data/figures";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Hero() {
    const figuresCount = figures.length;
    const rootRef = useRef(null);

    // Selectors inside useGSAP are scoped to rootRef,
    // and animations are cleaned up automatically on unmount.
    useGSAP(() => {
        const mm = gsap.matchMedia();

        // With reduced motion enabled, nothing animates and all content is visible at once.
        mm.add("(prefers-reduced-motion: no-preference)", () => {
            // 1. Intro text appears once on load, one element after another.
            gsap.timeline({ defaults: { ease: "power3.out" } })
                .from(".hero-label", { y: 20, opacity: 0, duration: 0.6 })
                .from(".hero-title__inner", { yPercent: 110, duration: 0.9, stagger: 0.12 }, "-=0.3")
                .from(".hero-subtitle", { y: 24, opacity: 0, duration: 0.7 }, "-=0.5")
                .from(".hero-button", { y: 24, opacity: 0, duration: 0.7 }, "-=0.5")
                .from(".hero-scroll", { opacity: 0, duration: 0.6 }, "-=0.2");

            // 2. On scroll, the intro text slides up and fades out.
            gsap.to(".hero-text", {
                y: -80,
                opacity: 0.15,
                ease: "none",
                scrollTrigger: {
                    trigger: ".hero-intro",
                    start: "top top",
                    end: "bottom top",
                    scrub: true,
                },
            });

            // 3. The figures fade in when their section scrolls into view.
            gsap.from(".hero-stage .figure-stage", {
                y: 80,
                opacity: 0,
                duration: 1.1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".hero-stage",
                    start: "top 65%",
                    once: true,
                },
            });
        });
    }, { scope: rootRef });

    return (
        <section id="hero" ref={rootRef}>
            {/* First screen: intro text */}
            <div className="hero-intro">
                <div className="hero-text">
                    <span className="hero-label">First collection · {figuresCount} figures</span>
                    <h1 className="hero-title">
                        <span className="hero-title__line"><span className="hero-title__inner">Figures</span></span>
                        <span className="hero-title__line"><span className="hero-title__inner">that come alive</span></span>
                    </h1>
                    <p className="hero-subtitle">Spin every model in 3D and pick your favorite</p>
                    <a href="#catalog" className="hero-button">View catalog →</a>
                </div>
                <a href="#stage" className="hero-scroll" aria-label="Scroll to the figures">
                    <span>Scroll down</span>
                    <span className="hero-scroll__line" aria-hidden="true"></span>
                </a>
            </div>

            {/* Second screen: rotating figures */}
            <div className="hero-stage" id="stage">
                <FigureStage />
            </div>
        </section>
    );
}
