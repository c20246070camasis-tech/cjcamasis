import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const progressBar = document.querySelector("#progressBar");
if (progressBar) {
    gsap.fromTo(progressBar, {
        scaleX: 0
    }, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
            trigger: "body",
            start: "top top",
            end: "bottom bottom",
            scrub: true
        }
    });
}

const introMotion = gsap.matchMedia();


introMotion.add("(prefers-reduced-motion: no-preference)", () => {
    const intro = gsap.timeline({
        defaults: {
            duration: 0.8,
            ease: "power2.out"
        }
    });

    const navLinks = gsap.utils.toArray(".site-nav a");
    const panels = gsap.utils.toArray(".section-card");

    if (navLinks.length) {
        intro.from(navLinks, { y: -20, autoAlpha: 0, stagger: 0.08 });
    }
    if (panels.length) {
        intro.from(panels, { y: 24, autoAlpha: 0, stagger: 0.12 }, navLinks.length ? "-=0.35" : 0);
    }

    const replayButton = document.querySelector("#replayBtn");
    const replayIntro = () => intro.restart();
    replayButton?.addEventListener("click", replayIntro);

    gsap.utils.toArray(".reveal").forEach((element) => {
        gsap.fromTo(element, {
            autoAlpha: 0,
            y: 36
        }, {
            autoAlpha: 1,
            y: 0,
            duration: 0.75,
            ease: "power2.out",
            scrollTrigger: {
                trigger: element,
                start: "top 86%",
                toggleActions: "play none none reverse"
            }
        });
    });

    return () => replayButton?.removeEventListener("click", replayIntro);
});

introMotion.add("(prefers-reduced-motion: reduce)", () => {
    gsap.set([".site-nav a", ".section-card", ".reveal"], {
        autoAlpha: 1,
        clearProps: "transform"
    });
    gsap.set("#progressBar", { scaleX: 0 });
});
window.addEventListener("load", () => {
    ScrollTrigger.refresh();
});

