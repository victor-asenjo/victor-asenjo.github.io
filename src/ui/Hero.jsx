import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, DownloadSimple, EnvelopeSimple, GithubLogo, LinkedinLogo } from "@phosphor-icons/react";
import { links } from "../content";
import { barcelonaSky } from "../sky";

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Madrid", hour: "2-digit", minute: "2-digit",
});

export default function Hero() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const timer = setInterval(tick, 10000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);
  const sky = now && barcelonaSky(now);
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  return (
    <section id="top" className="horizon" ref={ref}
      data-phase={sky?.phase} data-season={sky?.season}
      style={{ "--travel": sky?.travel, "--lift": sky?.lift }}>
      <motion.picture aria-hidden="true" style={{ y: reduced ? 0 : y }}>
        <source media="(orientation: portrait), (max-width: 700px)" srcSet="/horizon-portrait.webp" />
        <img src="/horizon.webp" alt="" fetchpriority="high" />
      </motion.picture>
      <div className="wrap horizon-inner">
        <div className="intro-copy">
          <div className="location">
            <img src="/portrait.webp" alt="Víctor Asenjo" width="44" height="44" />
            Barcelona, Spain <time>{now && clock.format(now)}</time>
          </div>
          <h1>Víctor Asenjo</h1>
          <p>Lead Software Engineer at Clarivate.<br />Professor at UPC. Independent app developer.</p>
          <div className="intro-actions">
            <a href="#apps" className="btn btn-primary">View work <ArrowDown size={17} weight="bold" /></a>
            <a href={`/${links.cv}`} download className="btn">Download CV <DownloadSimple size={17} weight="bold" /></a>
          </div>
        </div>
        <div className="horizon-foot">
          <a href="#apps"><ArrowDown size={18} /> Scroll to explore</a>
          <div>
            <a href={links.github} aria-label="GitHub"><GithubLogo size={23} /></a>
            <a href={links.linkedin} aria-label="LinkedIn"><LinkedinLogo size={23} /></a>
            <a href={`mailto:${links.email}`} aria-label="Email Víctor"><EnvelopeSimple size={23} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
