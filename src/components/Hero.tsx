import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowRight } from "lucide-react";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="topo-pattern" aria-hidden="true" />
      <div className="hero-layout page-width">
        <div className="hero-copy">
          <motion.p
            className="eyebrow hero-eyebrow"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <span className="eyebrow-dot" />
            A future rooted in learning
          </motion.p>
          <motion.h1
            id="hero-title"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
          >
            Hello, I&apos;m
            <span>Mili Das.</span>
          </motion.h1>
          <motion.p
            className="hero-tagline"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.3 }}
          >
            An Aspiring Geography Educator <i aria-hidden="true">·</i> Lifelong Learner{" "}
            <i aria-hidden="true">·</i> Future Education Professional
          </motion.p>
          <motion.p
            className="hero-intro"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.42 }}
          >
            I am a final-year B.A. B.Ed. student specializing in Geography at the Regional Institute
            of Education, Bhubaneswar. I am passionate about education, geographical exploration,
            and creating meaningful learning experiences. My academic journey and teaching
            experiences continue to shape my vision of becoming an inspiring and responsible
            educator.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.55 }}
          >
            <a className="button button-primary" href="#about">
              Explore my journey <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a className="button button-text" href="#achievements">
              View achievements <ArrowDownRight size={17} aria-hidden="true" />
            </a>
          </motion.div>
          <div className="hero-footnote">
            <span className="footnote-line" />
            Based in Kharagpur, West Bengal
          </div>
        </div>

        <motion.div
          className="hero-portrait-area"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="portrait-frame">
            <img
              className="hero-portrait"
              src="/assets/mili-das-profile.jpg"
              alt="Mili Das, aspiring Geography educator"
              fetchPriority="high"
              decoding="async"
              width="768"
              height="1024"
            />
            <div className="portrait-caption">
              <span className="caption-label">Curiosity, wherever it leads.</span>
              <span className="caption-coordinate">22.35° N &nbsp;·&nbsp; 87.32° E</span>
            </div>
          </div>
          <div className="portrait-stamp" aria-label="Geography honours, final year">
            <span>GEOGRAPHY</span>
            <strong>Hons.</strong>
            <span>FINAL YEAR</span>
          </div>
          <span className="portrait-index" aria-hidden="true">
            FIG. 01 — THE EDUCATOR
          </span>
        </motion.div>
      </div>

      <a className="scroll-cue" href="#about" aria-label="Scroll to About">
        <span>Scroll to discover</span>
        <span className="scroll-cue-line" />
      </a>
      <div className="hero-side-note" aria-hidden="true">
        LEARNING &nbsp; · &nbsp; LANDSCAPES &nbsp; · &nbsp; PEOPLE
      </div>
    </section>
  );
}
