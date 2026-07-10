import { useRef } from "react";
import CssAnimation from "./components/CssAnimation.jsx";
import SvgIconAnimation from "./components/SvgIconAnimation.jsx";
import MotionPathAnimation from "./components/MotionPathAnimation.jsx";
import MorphAnimation from "./components/MorphAnimation.jsx";

export default function App() {
  const cssRef = useRef(null);
  const svgRef = useRef(null);
  const motionRef = useRef(null);
  const morphRef = useRef(null);

  const allRefs = () => [cssRef, svgRef, motionRef, morphRef];

  const playAll = () => allRefs().forEach((r) => r.current?.play());
  const pauseAll = () => allRefs().forEach((r) => r.current?.pause());
  const resumeAll = () => allRefs().forEach((r) => r.current?.resume());

  return (
    <main className="page">
      <header className="hero">
        <h1>
          Atividade 4 <span>Anime.js v4 + React</span>
        </h1>
        <p>Quatro animações: CSS + easing, SVG, Motion Path e Morph.</p>
        <div className="controls-hint">
          <button className="btn-play" onClick={playAll}>
            ▶ Iniciar Animações
          </button>
          <button className="btn-pause" onClick={pauseAll}>
            ⏸ Pausar
          </button>
          <button className="btn-resume" onClick={resumeAll}>
            ⏩ Retomar
          </button>
        </div>
      </header>

      <section className="grid">
        <CssAnimation ref={cssRef} />
        <SvgIconAnimation ref={svgRef} />
        <MotionPathAnimation ref={motionRef} />
        <MorphAnimation ref={morphRef} />
      </section>

      <footer className="credits">
        Construído com React 19 + Vite + animejs v4 (svg.createMotionPath e svg.morphTo).
      </footer>
    </main>
  );
}
