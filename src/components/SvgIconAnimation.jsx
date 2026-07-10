import { useEffect, useImperativeHandle, useRef, forwardRef } from "react";
import { animate, createTimeline, createScope, utils } from "animejs";
import AnimationCard from "./AnimationCard.jsx";

// Animação 2) Elemento SVG
// Desenha o anel (stroke-dashoffset) e depois anima o polígono (rotate,
// scale e fill) numa timeline encadeada.
const SvgIconAnimation = forwardRef(function SvgIconAnimation(_, ref) {
  const root = useRef(null);
  const scope = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    scope.current = createScope({ root }).add(() => {
      const ring = utils.$(".icon-ring")[0];
      const length = ring.getTotalLength();
      utils.set(ring, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });

      animationRef.current = createTimeline({
        loop: true,
        autoplay: false,
      })
        .add(".icon-ring", {
          strokeDashoffset: [length, 0],
          duration: 1200,
          ease: "outQuad",
        })
        .add(
          ".icon-star",
          {
            rotate: 360,
            scale: [0.7, 1.2, 1],
            fill: ["#de5f41", "#f0b429", "#de5f41"],
            duration: 1800,
            ease: "inOutQuad",
          },
          "-=800",
        );
    });

    return () => scope.current.revert();
  }, []);

  useImperativeHandle(ref, () => ({
    play: () => animationRef.current?.play(),
    pause: () => animationRef.current?.pause(),
    resume: () => animationRef.current?.resume(),
  }));

  return (
    <AnimationCard
      number={2}
      title="Elemento SVG"
      description="O ícone reage com desenho do traço (stroke), rotação, escala e variação de cor via Anime.js."
    >
      <div ref={root} className="svg-stage">
        <svg className="svg-icon" viewBox="0 0 160 160" aria-label="Ícone animado">
          <circle className="icon-ring" cx="80" cy="80" r="56" />
          <polygon
            className="icon-star"
            points="80,30 93,64 130,64 100,86 111,122 80,101 49,122 60,86 30,64 67,64"
          />
        </svg>
      </div>
    </AnimationCard>
  );
});

export default SvgIconAnimation;
