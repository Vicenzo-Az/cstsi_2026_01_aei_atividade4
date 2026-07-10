import { useEffect, useImperativeHandle, useRef, forwardRef } from "react";
import { animate, createScope } from "animejs";
import AnimationCard from "./AnimationCard.jsx";

// Animação 1) CSS + ease-functions
// Anima translateX, rotate e borderRadius usando easings nativos do
// animejs v4 (nomes sem o prefixo "ease", ex: 'outElastic', 'inOutQuad').
const CssAnimation = forwardRef(function CssAnimation(_, ref) {
  const root = useRef(null);
  const scope = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    scope.current = createScope({ root }).add(() => {
      animationRef.current = animate(".css-box", {
        translateX: [
          { to: -100 },
          { to: 100, ease: "outElastic(1, .6)" },
          { to: -100 },
        ],
        rotate: [{ to: "0turn" }, { to: "2turn" }],
        borderRadius: [{ to: "0%" }, { to: "50%" }, { to: "0%" }],
        duration: 2000,
        alternate: true,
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
      number={1}
      title="CSS + Ease Functions"
      description="Animação em propriedades CSS (translateX, rotate, borderRadius) usando ease-functions nativas da biblioteca (ex: outElastic)."
    >
      <div ref={root} className="css-stage">
        <div className="css-box" />
      </div>
    </AnimationCard>
  );
});

export default CssAnimation;
