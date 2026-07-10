import { useEffect, useImperativeHandle, useRef, forwardRef } from "react";
import { animate, svg, createScope } from "animejs";
import AnimationCard from "./AnimationCard.jsx";

// Animação 3) Motion Path
// Requisito do professor: usar svg.createMotionPath() (API SVG do animejs v4)
// em vez do antigo anime.path() da v3.
// svg.createMotionPath(path) retorna { translateX, translateY, rotate },
// prontos para serem espalhados (spread) dentro de animate().
const MotionPathAnimation = forwardRef(function MotionPathAnimation(_, ref) {
  const root = useRef(null);
  const scope = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    scope.current = createScope({ root }).add(() => {
      animationRef.current = animate(".path-mover", {
        ...svg.createMotionPath(".motion-path"),
        ease: "inOutSine",
        duration: 4000,
        loop: true,
        autoplay: false,
      });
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
      number={3}
      title="Motion Path"
      description="O marcador percorre o caminho SVG usando svg.createMotionPath(), que calcula posição (x, y) e rotação automaticamente ao longo do trajeto."
      wide
    >
      <div ref={root} className="path-stage">
        <svg className="motion-svg" viewBox="0 0 620 220" aria-label="Motion path">
          <path
            className="motion-path"
            d="M 20 180 C 120 20, 250 20, 320 120 S 520 220, 600 40"
          />
          <g className="path-mover">
            <circle className="path-core" cx="0" cy="0" r="9" />
            <path className="path-nose" d="M -4 -8 L 15 0 L -4 8 Z" />
          </g>
        </svg>
      </div>
    </AnimationCard>
  );
});

export default MotionPathAnimation;
