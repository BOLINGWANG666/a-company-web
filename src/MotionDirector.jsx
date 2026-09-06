import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function MotionDirector({ route }) {
  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const words = gsap.utils.toArray(".js-reveal-word");
        if (words.length > 0) {
          gsap.fromTo(
            words,
            { opacity: 0.14 },
            {
              opacity: 1,
              stagger: 0.025,
              ease: "none",
              scrollTrigger: {
                trigger: ".js-word-reveal",
                start: "top 80%",
                end: "bottom 45%",
                scrub: 0.8
              }
            }
          );
        }
      });

      media.add(
        "(min-width: 960px) and (prefers-reduced-motion: no-preference)",
        () => {
          const section = document.querySelector(".js-process-section");
          const title = document.querySelector(".js-process-pin");
          if (!section || !title) return;

          ScrollTrigger.create({
            trigger: section,
            start: "top 112px",
            end: "bottom bottom-=120",
            pin: title,
            pinSpacing: false
          });

          gsap.utils.toArray(".js-process-stage").forEach((stage) => {
            const image = stage.querySelector(".process-stage__image");
            if (!image) return;
            gsap.fromTo(
              image,
              { scale: 0.88, opacity: 0.46 },
              {
                scale: 1,
                opacity: 1,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: stage,
                  start: "top 78%",
                  end: "center 48%",
                  scrub: 0.7
                }
              }
            );
          });
        }
      );

      return () => media.revert();
    },
    { dependencies: [route], revertOnUpdate: true }
  );

  return null;
}
