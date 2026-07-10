import { useEffect, useImperativeHandle, useRef, forwardRef } from "react";
import { animate, svg, createTimeline, createScope } from "animejs";
import AnimationCard from "./AnimationCard.jsx";

// Animação 4) Morph
// Requisito do professor: usar svg.morphTo() (API SVG do animejs v4).
// morphTo() não recebe strings de "d" soltas: ele recebe um alvo (elemento
// ou seletor) que já possui um "d"/"points" e devolve um valor dinâmico para
// a propriedade `d` do path que está sendo animado. Por isso os formatos B e
// C existem como <path> ocultos (opacity: 0) só para servir de alvo do morph.
const shapeB =
  "M 150 25 C 232 40 275 85 255 140 C 235 200 190 205 150 190 C 95 220 45 180 50 120 C 56 70 95 35 150 25 Z";
const shapeC =
  "M 150 22 C 220 20 268 72 276 125 C 283 180 232 217 170 200 C 140 236 71 212 45 166 C 20 120 38 63 90 36 Z";

const MorphAnimation = forwardRef(function MorphAnimation(_, ref) {
  const root = useRef(null);
  const scope = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    scope.current = createScope({ root }).add(() => {
      animationRef.current = createTimeline({
        loop: true,
        alternate: true,
        autoplay: false,
      })
        .add(".morph-path", {
          d: svg.morphTo(".morph-target-b"),
          duration: 1800,
          ease: "inOutSine",
        })
        .add(".morph-path", {
          d: svg.morphTo(".morph-target-c"),
          duration: 1800,
          ease: "inOutSine",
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
      number={4}
      title="Morph"
      description="O path visível se transforma continuamente entre três formas usando svg.morphTo(), que interpola os pontos de um path para o outro."
      wide
    >
      <div ref={root} className="morph-stage">
        <svg className="morph-svg" viewBox="0 0 300 220" aria-label="Morph de path">
          <path
            className="morph-path"
            d="M 150 35 C 210 35 255 75 255 130 C 255 180 215 205 150 205 C 85 205 45 180 45 130 C 45 75 90 35 150 35 Z"
          />
          {/* Paths-alvo ocultos: servem apenas de referência de forma para o svg.morphTo() */}
          <path className="morph-target-b" d={shapeB} style={{ opacity: 0 }} />
          <path className="morph-target-c" d={shapeC} style={{ opacity: 0 }} />
        </svg>
      </div>
    </AnimationCard>
  );
});

export default MorphAnimation;
